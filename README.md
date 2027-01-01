# ha-charging-stations-france

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-charging-stations-france/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-charging-stations-france/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-charging-stations-france/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-charging-stations-france/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-charging-stations-france/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-charging-stations-france/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-charging-stations-france)](https://github.com/juju35/ha-charging-stations-france/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-charging-stations-france/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/custom_components/charging_stations_france/brand/icon.png" alt="Charging Stations France" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-charging-stations-france">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center">
  <a href="https://transport.data.gouv.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/images/transport-data-gouv-dark.svg"><img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/images/transport-data-gouv.svg" alt="transport.data.gouv.fr" height="48"></picture></a>
</p>

Home Assistant integration for the **public charging stations** around a place in France: which points are free right now, their power, price and opening hours, from the national register of the charging points. With a **Lovelace card** that shows each station, down to the plan of its bays.

No account and no key; several places can be followed.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-charging-stations-france&category=integration)

| Card | Type | What it shows |
|---|---|---|
| [Charging Stations](#charging-stations) | `custom:charging-stations-card` | The stations, the nearest first: free points by connector and power, price, hours. A tap shows the station from above, one bay per point. |
| [Charging Stations mini](#charging-stations-mini) | `custom:charging-stations-mini-card` | The nearest station with a free point under the banner, with a zoom to the full card. |

| Card | Mini card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/card.png" alt="Four stations around home" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/mini.png" alt="Mini card" width="400"> |

## Features

- **Free, in use, out of order**: the state of each point, near real time, for the networks that publish it
- **The nearest free point**, in an open station, with its distance, as sensors for your automations
- **What charges your car**: a minimum power and the connectors you can use
- Several places: home, work, the holidays
- Set up from the interface, 22 languages, no account and no key

### Charging Stations

- The stations around the place, the nearest first: free points by connector and power, price, opening hours
- Bank card, free of charge or reserved access, accessible spaces and height limit
- A tap opens a station: its plan seen from above, one bay per point, in the colour of its state
- **Directions** in one tap
- Illustrated header, by day or by night with a dark theme, with a lit bay while a point is free and a car there when none is; `prefers-reduced-motion` honoured

### Charging Stations mini

- The nearest station with a free point, under the same banner
- A button opens the full card

## Prerequisites

- Home Assistant 2025.8 or later
- Internet access to `transport.data.gouv.fr`
- A place **in France**, overseas included

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-charging-stations-france&category=integration)

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-charging-stations-france` — Type: **Integration**
3. Open **Charging Stations France** and click **Install**
4. Restart Home Assistant

### Manual

1. Download `charging_stations_france.zip` from the [latest release](https://github.com/juju35/ha-charging-stations-france/releases/latest)
2. Extract it to `/config/custom_components/charging_stations_france/`
3. Restart Home Assistant and add the **Charging Stations France** integration
<!-- ha-marketplace:exclude-end -->

## Configuration

[![Add integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=charging_stations_france)

**Settings → Devices & services → Add integration → Charging Stations France**, once per place. Everything can be changed later with **Configure**.

| Option | Default | Description |
|---|---|---|
| Place and radius | home, 5 km | Drawn on the map, up to 50 km |
| Minimum power | 0 kW | Leaves the slower points out |
| Connectors | all | CCS, Type 2, CHAdeMO, Type E/F |
| Minutes between two readings | 15 | 10 to 60. The file of the whole country is read each time it has changed, about 10 MB |

The first reading of the register, more than 100 MB, takes a few minutes in the background; the card says so meanwhile.

### Entities

| Entity | State | Attributes |
|---|---|---|
| Free charging points | how many, in all the stations | `stations`, `ready`, `states_read` |
| Nearest free point | km | `name`, `operator`, `address`, `latitude`, `longitude`, `free`, `price` |
| Charging stations | how many | |

`stations` holds the 60 nearest ones, for the card, and is not recorded in the database.

### Automation

```yaml
triggers:
  - trigger: numeric_state
    entity_id: sensor.car_battery
    below: 20
actions:
  - action: notify.notify
    data:
      title: "{{ states('sensor.home_free_charging_points') }} free charging points"
      message: >-
        {{ state_attr('sensor.home_nearest_free_point', 'name') }},
        {{ states('sensor.home_nearest_free_point') }} km
```

### Card

The integration serves the card and adds it to **Settings → Dashboards → Resources** (`/charging_stations_france/charging-stations-card.js`); with dashboard resources in YAML mode it is loaded on every page instead. There is nothing to copy to `/local/community/`.

#### Card types

| Card | Type |
|---|---|
| Charging Stations France | `custom:charging-stations-card` |
| Charging Stations France mini | `custom:charging-stations-mini-card` |

#### Visual editor

Edit a dashboard, click **Add card** and search for **Charging Stations France**. Every option is there, for both cards.

#### Minimal

```yaml
type: custom:charging-stations-card
```

```yaml
type: custom:charging-stations-mini-card
```

#### Options reference

| Option | Card | Type | Default | Description |
|---|---|---|---|---|
| `device` | both | string | the first place | The place to show |
| `stations` | both | number | `5` | How many stations are shown (1 to 20) |
| `only_free` | both | boolean | `false` | Only the open stations with a free point |
| `title` | both | string | `Charging Stations France`, translated | Title of the header |
| `illustration_theme` | both | string | `auto` | `auto` (night with a dark theme), `day` or `night` |
| `animations` | both | boolean | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |

"Both": the mini card uses the option in its opened view, and its visual editor offers it too.

### Diagnostics

To report a problem, download the diagnostics from **Settings → Devices & services → Charging Stations France → ⋮ → Download diagnostics** and attach them to the issue (they are cleared of what is private).

## Screenshots

Four stations around home:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/card.png" alt="Four stations around home" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/card-dark.png" alt="Four stations around home, dark" width="400"> |

A station from above:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/station.png" alt="A station from above" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/station-dark.png" alt="A station from above, dark" width="400"> |

Everything is taken:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/full.png" alt="Everything is taken" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/full-dark.png" alt="Everything is taken, dark" width="400"> |

On a narrow column:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/narrow.png" alt="On a narrow column" width="280"> | <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/narrow-dark.png" alt="On a narrow column, dark" width="280"> |

### Mini card

Mini card:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/mini.png" alt="Mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/mini-dark.png" alt="Mini card, dark" width="400"> |

Mini card, nothing free:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/mini-full.png" alt="Mini card, nothing free" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/mini-full-dark.png" alt="Mini card, nothing free, dark" width="400"> |

### Animations

The lit bay in the header, while a point is free, and the current in the cables:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/charging.gif" alt="The lit bay in the header, while a point is free, and the current in the cables" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-charging-stations-france/main/screenshots/charging-dark.gif" alt="The lit bay in the header, while a point is free, and the current in the cables, dark" width="400"> |

With `prefers-reduced-motion`, everything stays still.

## How it works

- **The register** (static file) is read once a week, as it comes: only the points within your radius are kept, in Home Assistant's storage. Nothing about your place is sent: the file of the whole country is the only thing asked for
- **The states** (dynamic file) are read every 15 minutes, only if the file has changed
- **Not every network publishes the state of its points**: those are shown as « Unknown state ». A state older than 30 days is unknown too
- If the states cannot be read, the last ones are kept for an hour, then the stations stay without them
- Names, prices and hours are what the operators declare; prices are free text and may be missing
- The places followed each read both files: a few of them is fine, dozens is not
- Data: [national base of the charging points for electric vehicles](https://transport.data.gouv.fr/) (IRVE), consolidated by transport.data.gouv.fr, under the French Open Licence 2.0 (Etalab). This project is not affiliated with it. The stations of the screenshots are fictional.

To debug:

```yaml
logger:
  logs:
    custom_components.charging_stations_france: debug
```

## Development

```bash
pip install -r requirements_test.txt && pytest
node --test test/*.test.mjs
python scripts/screenshots.py   # README captures (Playwright + ffmpeg)
```

The card is one classic script, `custom_components/charging_stations_france/frontend/charging-stations-card.js`, without a build. The screenshots are rendered by the **Screenshots** workflow on each pull request and committed to its branch by the screenshots bot.

### Releasing

1. Bump the version in `custom_components/charging_stations_france/manifest.json`, `const.py` and `CHARGING_STATIONS_CARD_VERSION` in the card
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-charging-stations-france/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it creates the tag and the GitHub release with the changelog sections as notes

## Translations

The integration and the card follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português | `pt` |
| Português (Brasil) | `pt-BR` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-charging-stations-france/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
