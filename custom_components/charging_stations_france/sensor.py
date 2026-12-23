"""Sensors: the free points around a place, the nearest one, the stations."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.const import UnitOfLength
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import MAX_STATIONS
from .coordinator import ChargingConfigEntry
from .entity import ChargingEntity
from .register import UNKNOWN


async def async_setup_entry(
    hass: HomeAssistant, entry: ChargingConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    coordinator = entry.runtime_data
    async_add_entities(
        [
            FreePointsSensor(coordinator, "free_points"),
            NearestFreeSensor(coordinator, "nearest_free"),
            StationsSensor(coordinator, "stations"),
        ]
    )


class ChargingSensor(ChargingEntity, SensorEntity):
    """A sensor computed from the stations."""

    _attr_state_class = SensorStateClass.MEASUREMENT

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self._compute()

    @callback
    def _handle_coordinator_update(self) -> None:
        self._compute()
        super()._handle_coordinator_update()

    def _compute(self) -> None:
        self._show(self.coordinator.stations())

    def _show(self, stations: list[dict[str, Any]]) -> None:
        raise NotImplementedError


class FreePointsSensor(ChargingSensor):
    """How many points are free; the stations, for the card, are not recorded in the database."""

    _unrecorded_attributes = frozenset({"stations", "states_read"})

    def _show(self, stations: list[dict[str, Any]]) -> None:
        read = self.coordinator.states_read
        known = any(point["status"] != UNKNOWN for station in stations for point in station["points"])
        self._attr_native_value = sum(station["free"] for station in stations) if known else None
        self._attr_extra_state_attributes = {
            "stations": stations[:MAX_STATIONS],
            "ready": self.coordinator.points is not None,
            "states_read": read.isoformat() if read else None,
        }


class NearestFreeSensor(ChargingSensor):
    """How far the nearest free point is, in an open station."""

    _attr_device_class = SensorDeviceClass.DISTANCE
    _attr_native_unit_of_measurement = UnitOfLength.KILOMETERS
    _attr_suggested_display_precision = 1

    def _show(self, stations: list[dict[str, Any]]) -> None:
        nearest = next((station for station in stations if station["free"] and station["open"] is not False), None)
        self._attr_native_value = nearest["distance"] if nearest else None
        keys = ("name", "operator", "address", "latitude", "longitude", "free", "price")
        self._attr_extra_state_attributes = {key: nearest[key] for key in keys} if nearest else {}


class StationsSensor(ChargingSensor):
    """How many stations there are."""

    def _show(self, stations: list[dict[str, Any]]) -> None:
        self._attr_native_value = len(stations) if self.coordinator.points is not None else None
