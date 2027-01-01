# Changelog

## 1.1.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.
- The card shows faster the first time after an update, away from home above all: Home Assistant now sends the files of the integration compressed, 30 KB instead of 90 KB

## 1.0.2 - 2026-12-27

### Fixes
- **Header**: the car of the picture is a new, more detailed green one.
- **Header**: the whole picture is redrawn with more detail, by day and by night: the solar roof, the shop, the chargers and the cars plugged in. A free point is shown by its lit bay; when none is free, a car stands there.
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.0.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.
- The keyboard focus stays on its button when the card is drawn again.

## 1.0.0 - 2026-12-23

### Features
- **Public charging stations around a place in France**, from the national register: free points, power, connectors, price, opening hours, accessible spaces, height limit.
- **Nearest free point** with its distance, minimum power and connectors to choose, several places.
- **Charging Stations Card** (`custom:charging-stations-card`): the stations, and the plan of each with one bay per point.
- **Charging Stations Mini Card** (`custom:charging-stations-mini-card`), with a zoom to the full card.
- Illustrated header where the charger lights up while a point is free, night with a dark theme, 22 languages.
