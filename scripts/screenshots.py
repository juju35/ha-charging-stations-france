#!/usr/bin/env python3
"""Render the README captures of the Charging Stations France cards (light and dark, PNG and GIF).

The card file is loaded in a bare page with a mock `hass` (neutral, made-up data) and the Home Assistant theme
variables, then captured with Playwright. Animations are frozen for the stills and stepped frame by frame for the
GIF, so a render is byte-identical from one run to the next.

    python scripts/screenshots.py            # Chromium from `playwright install chromium`
    CHROME_PATH=/usr/bin/google-chrome python scripts/screenshots.py
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import Page, sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CARD = ROOT / "custom_components" / "charging_stations_france" / "frontend" / "charging-stations-card.js"
OUT = ROOT / "screenshots"

THEMES = {
    "light": {
        "page": "#f2f2f2",
        "vars": {
            "--card-background-color": "#ffffff",
            "--primary-text-color": "#212121",
            "--secondary-text-color": "#5e5e5e",
            "--secondary-background-color": "#f3f3f3",
            "--divider-color": "rgba(0, 0, 0, 0.12)",
        },
    },
    "dark": {
        "page": "#111111",
        "vars": {
            "--card-background-color": "#1c1c1c",
            "--primary-text-color": "#e1e1e1",
            "--secondary-text-color": "#9b9b9b",
            "--secondary-background-color": "#282828",
            "--divider-color": "rgba(225, 225, 225, 0.12)",
        },
    },
}

NOW = "2026-12-16T11:00:00+00:00"


FREE, BUSY, BROKEN, UNKNOWN = "free", "busy", "out", "unknown"


def points(connector: str, power: float, *states: str) -> list[dict]:
    return [{"connectors": connector.split(), "power": power, "status": status} for status in states]


def station(key: str, name: str, operator: str, distance: float, rows: list[dict], **more) -> dict:
    return {
        "id": key,
        "name": name,
        "operator": operator,
        "address": "1 Market Street",
        "latitude": 47.2,
        "longitude": -1.55,
        "distance": distance,
        "points": rows,
        "free": sum(row["status"] == FREE for row in rows),
        "open": True,
        "always_open": False,
        "closes": None,
        **more,
    }


STATIONS = [
    station(
        "A",
        "Market Hall car park",
        "Voltaic",
        0.85,
        points("ccs", 150, FREE, BUSY, FREE, FREE) + points("type_2", 22, BUSY, FREE) + points("chademo", 50, BROKEN),
        always_open=True,
        price="0.45 €/kWh",
        card=True,
        accessible=1,
        max_height=2.1,
    ),
    station(
        "B",
        "South station",
        "County network",
        1.9,
        points("type_2", 22, *[BUSY] * 6) + points("ccs", 50, BUSY),
        always_open=True,
        price="0.33 €/kWh",
    ),
    station(
        "C",
        "North shopping centre",
        "Borneo",
        3.4,
        points("ccs", 300, FREE, BUSY, FREE, FREE, BUSY, FREE, BUSY, BROKEN),
        closes="21:00",
        price="0.39 €/kWh",
        card=True,
    ),
    station("D", "Town hall annex", "Town", 4.2, points("type_2", 7, UNKNOWN, UNKNOWN), always_open=True, gratis=True),
]


def hass_state(scene: str, dark: bool) -> dict:
    """A mock `hass` with the sensors of a place."""
    rows = (
        STATIONS
        if scene != "full"
        else [
            {
                **s,
                "free": 0,
                "points": [{**p, "status": BUSY if p["status"] == FREE else p["status"]} for p in s["points"]],
            }
            for s in STATIONS
        ]
    )
    free = sum(row["free"] for row in rows)
    nearest = next((row for row in rows if row["free"]), None)
    states = {
        "sensor.free_points": {
            "state": str(free),
            "attributes": {"stations": rows, "ready": True, "states_read": "2026-12-16T10:57:00+00:00"},
        },
        "sensor.nearest_free": {"state": str(nearest["distance"]) if nearest else "unknown", "attributes": {}},
        "sensor.stations": {"state": str(len(rows)), "attributes": {}},
    }
    return {
        "language": "en",
        "locale": {"language": "en"},
        "config": {"time_zone": "Europe/Paris"},
        "themes": {"darkMode": dark},
        "devices": {"d": {"name": "Home"}},
        "entities": {
            entity: {
                "entity_id": entity,
                "platform": "charging_stations_france",
                "translation_key": entity.split(".")[1],
                "device_id": "d",
            }
            for entity in states
        },
        "states": states,
    }


CONFIGS: dict[str, dict] = {}
# name -> (card type, scene, width, actions)
SCENES = {
    "card": ("charging-stations-card", "free", 440, []),
    "station": ("charging-stations-card", "free", 440, ["[data-act=open]"]),
    "full": ("charging-stations-card", "full", 440, []),
    "narrow": ("charging-stations-card", "free", 300, []),
    "mini": ("charging-stations-mini-card", "free", 440, []),
    "mini-full": ("charging-stations-mini-card", "full", 440, []),
}
GIFS = {"charging": ("charging-stations-mini-card", "free", 440, [])}

FREEZE = """(t) => {
  const roots = [document];
  const walk = (node) => {
    if (!node.shadowRoot) return;
    roots.push(node.shadowRoot);
    node.shadowRoot.querySelectorAll('*').forEach(walk);
  };
  document.querySelectorAll('*').forEach(walk);
  for (const root of roots) for (const a of root.getAnimations()) { a.pause(); a.currentTime = t; }
}"""


def ha_elements() -> str:
    """Stand-ins for <ha-card> and <ha-icon>, with the icons the card names."""
    icons = json.loads((ROOT / "scripts" / "icons.json").read_text(encoding="utf-8"))
    return (
        f"const ICONS = {json.dumps(icons)};"
        """
customElements.define('ha-card', class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML =
      '<style>:host{display:block;background:var(--card-background-color);border-radius:12px;' +
      'border:1px solid var(--divider-color);color:var(--primary-text-color);overflow:hidden}</style><slot></slot>';
  }
});
customElements.define('ha-icon', class extends HTMLElement {
  static get observedAttributes() { return ["icon"]; }
  attributeChangedCallback() { if (this.isConnected) this.connectedCallback(); }
  connectedCallback() {
    const path = ICONS[this.getAttribute('icon').slice(4)] || '';
    this.attachShadow({ mode: 'open' }).innerHTML =
      '<style>:host{display:inline-flex}</style><svg viewBox="0 0 24 24" style="width:var(--mdc-icon-size,24px);' +
      'height:var(--mdc-icon-size,24px);fill:currentColor"><path d="' + path + '"/></svg>';
  }
});"""
    )


def page_html(theme: dict, width: int) -> str:
    scripts = f"<script>{ha_elements()}</script><script>{CARD.read_text(encoding='utf-8')}</script>"
    variables = "".join(f"{k}:{v};" for k, v in theme["vars"].items())
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
html,body{{margin:0;background:{theme["page"]};font-family:Roboto,sans-serif}}
#frame{{display:inline-block;padding:16px;background:{theme["page"]};{variables}}}
#frame>*{{display:block;width:{width}px}}
</style></head><body><div id="frame"></div>{scripts}</body></html>"""


def mount(page: Page, kind: str, scene: str, width: int, dark: bool) -> None:
    theme = THEMES["dark" if dark else "light"]
    # A new document each time: the card's script declares names that cannot be declared twice.
    page.goto("about:blank")
    page.set_content(page_html(theme, width))
    page.evaluate(
        """([kind, hass, config]) => {
          const card = document.createElement(kind);
          card.setConfig(config);
          document.getElementById('frame').appendChild(card);
          card.hass = hass;
        }""",
        [kind, hass_state(scene, dark), CONFIGS.get(scene, {})],
    )
    page.wait_for_timeout(50)


def act(page: Page, selectors: list[str]) -> None:
    for selector in selectors:
        page.locator(f"#frame > * >> {selector}").first.click()
        page.wait_for_timeout(50)


def stills(page: Page) -> list[str]:
    written = []
    for name, (kind, scene, width, actions) in SCENES.items():
        for dark in (False, True):
            mount(page, kind, scene, width, dark)
            act(page, actions)
            page.evaluate(FREEZE, 0)
            file = OUT / f"{name}{'-dark' if dark else ''}.png"
            page.locator("#frame").screenshot(path=str(file), animations="disabled")
            written.append(file.name)
    return written


def gifs(page: Page) -> list[str]:
    written = []
    frames, period = 40, 4000  # one loop of the animation, in ms
    for name, (kind, scene, width, actions) in GIFS.items():
        for dark in (False, True):
            mount(page, kind, scene, width, dark)
            act(page, actions)
            with tempfile.TemporaryDirectory() as tmp:
                for i in range(frames):
                    page.evaluate(FREEZE, i * period / frames)
                    page.locator("#frame").screenshot(path=f"{tmp}/f{i:03d}.png")
                file = OUT / f"{name}{'-dark' if dark else ''}.gif"
                fps = frames * 1000 / period
                palette = f"{tmp}/palette.png"
                subprocess.run(
                    [
                        "ffmpeg",
                        "-loglevel",
                        "error",
                        "-y",
                        "-framerate",
                        str(fps),
                        "-i",
                        f"{tmp}/f%03d.png",
                        "-vf",
                        "palettegen=stats_mode=diff",
                        palette,
                    ],
                    check=True,
                )
                subprocess.run(
                    [
                        "ffmpeg",
                        "-loglevel",
                        "error",
                        "-y",
                        "-framerate",
                        str(fps),
                        "-i",
                        f"{tmp}/f%03d.png",
                        "-i",
                        palette,
                        "-lavfi",
                        "paletteuse=dither=none",
                        "-loop",
                        "0",
                        "-fflags",
                        "+bitexact",
                        str(file),
                    ],
                    check=True,
                )
            written.append(file.name)
    return written


def main() -> int:
    if not shutil.which("ffmpeg"):
        print("ffmpeg is required for the GIF captures", file=sys.stderr)
        return 1
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROME_PATH") or None,
            args=["--disable-partial-raster", "--font-render-hinting=none", "--disable-lcd-text"],
        )
        page = browser.new_page(device_scale_factor=2, timezone_id="Europe/Paris", locale="en-US")
        page.clock.set_fixed_time(NOW)
        written = stills(page) + gifs(page)
        browser.close()
    expected = set(written)
    for stale in OUT.iterdir():
        if stale.name not in expected:
            stale.unlink()
    print(json.dumps(sorted(written)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
