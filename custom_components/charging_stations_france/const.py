"""Constants for the Charging Stations France integration."""

from __future__ import annotations

from datetime import timedelta
from typing import Final

DOMAIN: Final = "charging_stations_france"
VERSION: Final = "1.0.0"

# The Lovelace card served by the integration.
CARD_URL: Final = f"/{DOMAIN}/charging-stations-card.js"
CARD_FILE: Final = "charging-stations-card.js"

CONF_MIN_POWER: Final = "min_power"
CONF_CONNECTORS: Final = "connectors"
CONF_INTERVAL: Final = "interval"
DEFAULT_INTERVAL: Final = 15
DEFAULT_RADIUS: Final = 5000
MAX_RADIUS: Final = 50000

# The register is a file of the whole country: read once a week, or an hour after a failure.
REGISTER_INTERVAL: Final = timedelta(days=7)
REGISTER_RETRY: Final = timedelta(hours=1)
# A state the network has not confirmed for that long says nothing any more.
STATE_MAX_AGE: Final = timedelta(days=30)
# States kept when the service cannot be read.
STATES_KEPT: Final = timedelta(hours=1)
# What the card receives at most.
MAX_STATIONS: Final = 60
