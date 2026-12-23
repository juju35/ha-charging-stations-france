"""Base entity: one service device per place."""

from __future__ import annotations

from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN
from .coordinator import ChargingCoordinator


class ChargingEntity(CoordinatorEntity[ChargingCoordinator]):
    """An entity of a place."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: ChargingCoordinator, key: str) -> None:
        super().__init__(coordinator)
        entry = coordinator.config_entry
        self._attr_translation_key = key
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title,
            manufacturer="transport.data.gouv.fr",
            entry_type=DeviceEntryType.SERVICE,
            configuration_url="https://transport.data.gouv.fr/",
        )
