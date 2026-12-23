"""Config flow and options: a place and how far around it, what charges the car, how often to look."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components.zone import async_active_zone
from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.const import CONF_LATITUDE, CONF_LOCATION, CONF_LONGITUDE, CONF_RADIUS
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.selector import (
    LocationSelector,
    LocationSelectorConfig,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
)

from .const import (
    CONF_CONNECTORS,
    CONF_INTERVAL,
    CONF_MIN_POWER,
    DEFAULT_INTERVAL,
    DEFAULT_RADIUS,
    DOMAIN,
    MAX_RADIUS,
)

# Latitudes then longitudes: the mainland and Corsica, the West Indies, Guiana, Réunion, Mayotte.
FRANCE = (
    (41.2, 51.2, -5.3, 9.7),
    (14.3, 18.2, -63.2, -60.8),
    (2.0, 5.9, -54.7, -51.6),
    (-21.5, -20.8, 55.1, 55.9),
    (-13.1, -12.6, 44.9, 45.4),
)
NAMES = {"ccs": "CCS", "type_2": "Type 2", "chademo": "CHAdeMO", "ef": "Type E/F"}


def _in_france(place: dict[str, float]) -> bool:
    lat, lon = place[CONF_LATITUDE], place[CONF_LONGITUDE]
    return any(south <= lat <= north and west <= lon <= east for south, north, west, east in FRANCE)


def _title(hass: HomeAssistant, place: dict[str, float]) -> str:
    """The zone the place is in, or its coordinates."""
    zone = async_active_zone(hass, place[CONF_LATITUDE], place[CONF_LONGITUDE])
    return zone.name if zone else f"{place[CONF_LATITUDE]:.3f}, {place[CONF_LONGITUDE]:.3f}"


def _clean(user_input: dict[str, Any]) -> dict[str, Any]:
    place = user_input[CONF_LOCATION]
    radius = min(max(place.get(CONF_RADIUS, DEFAULT_RADIUS), 200), MAX_RADIUS)
    return {**user_input, CONF_LOCATION: {**place, CONF_RADIUS: radius}}


def _schema(current: dict[str, Any]) -> vol.Schema:
    def number(low: int, high: int, unit: str | None = None) -> NumberSelector:
        config = NumberSelectorConfig(min=low, max=high, step=1, mode=NumberSelectorMode.BOX)
        if unit:
            config["unit_of_measurement"] = unit
        return NumberSelector(config)

    connectors = [SelectOptionDict(value=key, label=name) for key, name in NAMES.items()]
    return vol.Schema(
        {
            vol.Required(CONF_LOCATION, default=current[CONF_LOCATION]): LocationSelector(
                LocationSelectorConfig(radius=True)
            ),
            vol.Required(CONF_MIN_POWER, default=current.get(CONF_MIN_POWER, 0)): number(0, 1000, "kW"),
            vol.Optional(CONF_CONNECTORS, default=current.get(CONF_CONNECTORS, [])): SelectSelector(
                SelectSelectorConfig(options=connectors, multiple=True)
            ),
            vol.Required(CONF_INTERVAL, default=current.get(CONF_INTERVAL, DEFAULT_INTERVAL)): number(10, 60),
        }
    )


class ChargingStationsConfigFlow(ConfigFlow, domain=DOMAIN):
    """One entry per place."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors = {}
        if user_input is not None:
            place = user_input[CONF_LOCATION]
            if _in_france(place):
                await self.async_set_unique_id(f"{place[CONF_LATITUDE]:.3f},{place[CONF_LONGITUDE]:.3f}")
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title=_title(self.hass, place), data=_clean(user_input))
            errors["base"] = "not_in_france"
        home = {
            CONF_LATITUDE: self.hass.config.latitude,
            CONF_LONGITUDE: self.hass.config.longitude,
            CONF_RADIUS: DEFAULT_RADIUS,
        }
        schema = _schema({CONF_LOCATION: home, **(user_input or {})})
        return self.async_show_form(step_id="user", data_schema=schema, errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return ChargingStationsOptionsFlow()


class ChargingStationsOptionsFlow(OptionsFlow):
    """The same choices."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors = {}
        if user_input is not None:
            if _in_france(user_input[CONF_LOCATION]):
                return self.async_create_entry(data=_clean(user_input))
            errors["base"] = "not_in_france"
        current = {**self.config_entry.data, **self.config_entry.options, **(user_input or {})}
        return self.async_show_form(step_id="init", data_schema=_schema(current), errors=errors)
