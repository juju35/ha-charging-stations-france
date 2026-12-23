"""The public charging stations around a place in France, from the national register, without any account."""

from __future__ import annotations

from homeassistant.const import Platform
from homeassistant.core import CoreState, HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN
from .coordinator import ChargingConfigEntry, ChargingCoordinator, store
from .frontend import async_register_resource, async_remove_resource, async_setup_frontend

PLATFORMS: list[Platform] = [Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Serve the card and load it on every dashboard."""
    await async_setup_frontend(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ChargingConfigEntry) -> bool:
    """Set up a place."""
    if hass.state is CoreState.running:
        # async_setup runs once per start: when the last entry was removed (which drops the card resource) and one is
        # added again, the resource has to come back without a restart.
        await async_register_resource(hass)
    coordinator = ChargingCoordinator(hass, entry)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator
    entry.async_on_unload(entry.add_update_listener(_options_updated))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def _options_updated(hass: HomeAssistant, entry: ChargingConfigEntry) -> None:
    hass.config_entries.async_schedule_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ChargingConfigEntry) -> bool:
    """Unload a place."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def async_remove_entry(hass: HomeAssistant, entry: ChargingConfigEntry) -> None:
    """Forget the points of the place, and drop the card resource with the last one."""
    await store(hass, entry).async_remove()
    if not [other for other in hass.config_entries.async_entries(DOMAIN) if other.entry_id != entry.entry_id]:
        await async_remove_resource(hass)
