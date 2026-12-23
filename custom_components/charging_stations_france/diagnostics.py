"""Diagnostics: the settings and the counts; the place, and what tells where it is, stay out."""

from __future__ import annotations

from collections import Counter
from typing import Any

from homeassistant.core import HomeAssistant

from .coordinator import ChargingConfigEntry


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: ChargingConfigEntry) -> dict[str, Any]:
    """Return diagnostics for a config entry."""
    coordinator = entry.runtime_data
    points = coordinator.points or []
    return {
        "radius": coordinator.radius,
        "min_power": coordinator.min_power,
        "connectors": sorted(coordinator.connectors),
        "ready": coordinator.points is not None,
        "states_read": coordinator.states_read.isoformat() if coordinator.states_read else None,
        "points": len(points),
        "states": dict(Counter(coordinator.data.values())),
        "hours": sorted({point["hours"] for point in points}),
        "powers": sorted({point["power"] or 0 for point in points}),
    }
