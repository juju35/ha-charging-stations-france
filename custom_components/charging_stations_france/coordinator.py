"""Data update coordinator: the points around a place, kept on the disk, and their state."""

from __future__ import annotations

import logging
from datetime import datetime, timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_LATITUDE, CONF_LOCATION, CONF_LONGITUDE, CONF_RADIUS
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .api import ApiError, IrveApi
from .const import (
    CONF_CONNECTORS,
    CONF_INTERVAL,
    CONF_MIN_POWER,
    DEFAULT_INTERVAL,
    DOMAIN,
    MAX_STATIONS,
    REGISTER_INTERVAL,
    REGISTER_RETRY,
    STATES_KEPT,
)
from .register import FREE, UNKNOWN, distance, opening

_LOGGER = logging.getLogger(__name__)

type ChargingConfigEntry = ConfigEntry[ChargingCoordinator]


def store(hass: HomeAssistant, entry: ConfigEntry) -> Store[dict[str, Any]]:
    """Where the points of a place are kept."""
    return Store(hass, 1, f"{DOMAIN}.{entry.entry_id}")


class ChargingCoordinator(DataUpdateCoordinator[dict[str, str]]):
    """Reads the states every quarter of an hour, and the register once a week, in the background."""

    config_entry: ChargingConfigEntry

    def __init__(self, hass: HomeAssistant, entry: ChargingConfigEntry) -> None:
        settings = {**entry.data, **entry.options}
        minutes = int(settings.get(CONF_INTERVAL, DEFAULT_INTERVAL))
        super().__init__(
            hass, _LOGGER, config_entry=entry, name=entry.title, update_interval=timedelta(minutes=minutes)
        )
        place = settings[CONF_LOCATION]
        self.latitude: float = place[CONF_LATITUDE]
        self.longitude: float = place[CONF_LONGITUDE]
        self.radius: float = place[CONF_RADIUS] / 1000
        self.min_power = float(settings.get(CONF_MIN_POWER, 0))
        self.connectors = set(settings.get(CONF_CONNECTORS, []))
        self.api = IrveApi(async_get_clientsession(hass))
        self.points: list[dict[str, Any]] | None = None
        self.states_read: datetime | None = None
        self._register_next = dt_util.utcnow()
        self._reading = False
        self._failed = False
        self._store = store(hass, entry)

    @property
    def _place(self) -> list[float]:
        return [self.latitude, self.longitude, self.radius]

    async def _async_setup(self) -> None:
        kept = await self._store.async_load()
        if kept and kept["place"] == self._place:
            self.points = kept["points"]
            if read := dt_util.parse_datetime(kept["read"]):
                self._register_next = read + REGISTER_INTERVAL
        # A station opens or closes between two readings.
        self.config_entry.async_on_unload(
            async_track_time_change(self.hass, self._clock, minute=list(range(0, 60, 5)), second=1)
        )

    @callback
    def _clock(self, _now: datetime) -> None:
        self.async_update_listeners()

    async def _async_read_register(self) -> None:
        """Some minutes: Home Assistant does not wait for it."""
        try:
            points = await self.api.async_register(self.latitude, self.longitude, self.radius)
        except ApiError as err:
            _LOGGER.warning("The register of the charging points could not be read, next try in an hour: %s", err)
            self._register_next = dt_util.utcnow() + REGISTER_RETRY
            return
        finally:
            self._reading = False
        now = dt_util.utcnow()
        self.points = points
        self._register_next = now + REGISTER_INTERVAL
        self.api.forget()
        await self._store.async_save({"place": self._place, "read": now.isoformat(), "points": points})
        await self.async_refresh()

    async def _async_update_data(self) -> dict[str, str]:
        now = dt_util.utcnow()
        if now >= self._register_next and not self._reading:
            self._reading = True
            self.config_entry.async_create_background_task(self.hass, self._async_read_register(), f"{DOMAIN} register")
        states = self.data or {}
        if not self.points:
            return states
        try:
            changed = await self.api.async_states({point["id"] for point in self.points}, now)
        except ApiError as err:
            # The stations are still worth showing, without their state after a while.
            if not self._failed:
                _LOGGER.warning("The state of the charging points could not be read: %s", err)
            self._failed = True
            if self.states_read and now - self.states_read < STATES_KEPT:
                return states
            self.api.forget()
            return {}
        self._failed = False
        self.states_read = now
        return states if changed is None else changed

    def stations(self) -> list[dict[str, Any]]:
        """The stations with their points, the nearest first."""
        found: dict[str, dict[str, Any]] = {}
        now = dt_util.now()
        for point in self.points or []:
            if (point["power"] or 0) < self.min_power:
                continue
            if self.connectors and not self.connectors & set(point["connectors"]):
                continue
            station = found.get(point["station"])
            if station is None:
                away = distance(self.latitude, self.longitude, point["latitude"], point["longitude"])
                station = found[point["station"]] = {
                    "id": point["station"],
                    **{key: point[key] for key in ("name", "operator", "address", "latitude", "longitude")},
                    **{key: point[key] for key in ("gratis", "card", "price", "reserved", "max_height")},
                    **opening(point["hours"], now),
                    "distance": round(away, 2),
                    "accessible": 0,
                    "free": 0,
                    "points": [],
                }
            status = self.data.get(point["id"], UNKNOWN)
            station["points"].append({"connectors": point["connectors"], "power": point["power"], "status": status})
            station["free"] += status == FREE
            station["accessible"] += point["accessible"]
        return sorted(found.values(), key=lambda station: station["distance"])[:MAX_STATIONS]
