# Charging Stations France Integration — Agent Context

## Purpose
Follows the public charging points around a place in France, and ships its own Lovelace cards.

## Architecture

```
custom_components/charging_stations_france/
├── __init__.py       # The public charging stations around a place in France, from the national register, without any account
├── api.py            # Client of the national base of the charging points (IRVE), on transport.data.gouv.fr, without any account
├── config_flow.py    # Config flow and options: a place and how far around it, what charges the car, how often to look
├── const.py          # Constants for the Charging Stations France integration
├── coordinator.py    # Data update coordinator: the points around a place, kept on the disk, and their state
├── diagnostics.py    # Diagnostics: the settings and the counts; the place, and what tells where it is, stay out
├── entity.py         # Base entity: one service device per place
├── frontend.py       # Serve the Charging Stations France card and load it on every dashboard
├── register.py       # The national register of the charging points: its columns, its rows, read piece by piece
├── sensor.py         # Sensors: the free points around a place, the nearest one, the stations
├── icons.json / strings.json / translations/*.json / brand/
└── frontend/charging-stations-card.js   # Vanilla JS cards, one classic script, no build
```

## Rules
- The place is never sent, logged or put in the diagnostics.
- Neither file is ever whole in memory or on the disk: rows go through `CsvPieces`, out of the event loop.
- The texts of the register go to the card escaped; coordinates go through `Number()`.
- The card finds the entities by `translation_key` in the entity registry: a renamed key breaks it.
- The data and its traps are in « Data sources » of the repository's `CLAUDE.md`.

## Release
The version is in `manifest.json`, `const.py` and the card; see `CLAUDE.md`.
