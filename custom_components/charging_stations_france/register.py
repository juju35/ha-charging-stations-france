"""The national register of the charging points: its columns, its rows, read piece by piece."""

from __future__ import annotations

import csv
import io
import json
import math
import re
from collections.abc import Iterator
from datetime import datetime
from typing import Any

FREE, BUSY, OUT, UNKNOWN = "free", "busy", "out", "unknown"
CONNECTORS = {
    "ccs": ("prise_type_combo_ccs",),
    "type_2": ("prise_type_2",),
    "chademo": ("prise_type_chademo",),
    "ef": ("prise_type_ef",),
}
# The coordinates of schema 2, then those of schema 3.
_LATITUDE = ("consolidated_latitude", "station_latitude", "latitude")
_LONGITUDE = ("consolidated_longitude", "station_longitude", "longitude")
_POWER = ("puissance_nominale", "puissance_nominale_kw")
_DAYS = ("mo", "tu", "we", "th", "fr", "sa", "su")
_DAY = f"(?:{'|'.join(_DAYS)})"
_RULE = re.compile(rf"((?:{_DAY}(?:\s*-\s*{_DAY})?[\s,]*)*)(\d{{1,2}}):(\d{{2}})\s*-\s*(\d{{1,2}}):(\d{{2}})")

# A field between quotes, and its closing quote when it has one: a quote inside a bare field (5" cable) opens nothing.
_QUOTED = re.compile(rb'(?:^|,)"[^"]*(?:""[^"]*)*("?)')
MAX_ROW = 1 << 16

type Row = dict[str, str]


def _unfinished(row: bytes) -> bool:
    """Whether a line break of a row is between quotes: the next line belongs to it."""
    return b'"' in row and any(not found[1] for found in _QUOTED.finditer(row))


class CsvPieces:
    """Rows of a CSV file received in pieces: only the unfinished row is kept between two of them."""

    def __init__(self) -> None:
        self._rest = b""
        self._columns: list[str] = []

    def feed(self, piece: bytes, last: bool = False) -> Iterator[Row]:
        """The rows completed by a piece."""
        lines = (self._rest + piece).splitlines(keepends=True)
        whole: list[bytes] = []
        start = at = 0
        while at < len(lines):
            if not last and not lines[at].endswith(b"\n"):
                break
            row = b"".join(lines[start : at + 1])
            at += 1
            if not _unfinished(row):
                whole.append(row)
                start = at
            elif len(row) > MAX_ROW:
                # A quote that nothing closes: its line alone is lost, not the rest of the file.
                start = at = start + 1
        self._rest = b"" if last else b"".join(lines[start:])
        for values in csv.reader(io.StringIO(b"".join(whole).decode("utf-8", "replace"), newline="")):
            if not values:
                continue
            if self._columns:
                yield dict(zip(self._columns, values, strict=False))
            else:
                self._columns = [name.strip().lstrip("\ufeff") for name in values]

    @property
    def columns(self) -> list[str]:
        """The names of the columns, once read."""
        return self._columns


def distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Kilometres between two places, as the crow flies."""
    a, b = math.radians(lat1), math.radians(lat2)
    half = math.sin((b - a) / 2) ** 2 + math.cos(a) * math.cos(b) * math.sin(math.radians(lon2 - lon1) / 2) ** 2
    return 12742 * math.asin(math.sqrt(half))


def _number(text: str | None) -> float | None:
    try:
        value = float((text or "").replace(",", "."))
    except ValueError:
        return None
    return value if math.isfinite(value) else None


def _first(row: Row, names: tuple[str, ...]) -> float | None:
    return next((value for name in names if (value := _number(row.get(name))) is not None), None)


def _yes(row: Row, name: str) -> bool:
    return (row.get(name) or "").strip().lower() in ("true", "1", "oui", "vrai")


def _place(row: Row) -> tuple[float, float] | None:
    """Latitude and longitude of a row."""
    lat, lon = _first(row, _LATITUDE), _first(row, _LONGITUDE)
    if lat is None or lon is None:
        try:
            lon, lat = (float(value) for value in json.loads(row.get("coordonneesXY") or "null"))
        except (TypeError, ValueError):
            return None
    return (lat, lon) if abs(lat) <= 90 and abs(lon) <= 180 else None


def _power(row: Row) -> float | None:
    """Kilowatts; some networks write watts."""
    value = _first(row, _POWER)
    if not value or value < 0:
        return None
    return round(value / 1000 if value > 2000 else value, 1)


def _height(row: Row) -> float | None:
    """The highest vehicle, in metres: a number in schema 3, a sentence before."""
    if value := _number(row.get("gabarit_hauteur_max_m")):
        return value
    text = row.get("restriction_gabarit") or ""
    found = re.search(r"\b(\d)\s*(?:[.,]|m(?:[eè]tres?)?\s*)(\d{1,2})\b", text, re.IGNORECASE)
    value = float(f"{found[1]}.{found[2]}") if found else None
    return value if value and 1.5 <= value <= 5 else None


def _accessible(row: Row) -> bool:
    text = (row.get("accessibilite_pmr") or "").lower()
    return ("accessible" in text or "réservé" in text) and not text.startswith("non") and "inconnu" not in text


def point_id(text: str | None) -> str:
    """The number of a point, the same way in both files."""
    return re.sub(r"[\s*]", "", text or "").upper()


def parse(row: Row, latitude: float, longitude: float, radius: float) -> dict[str, Any] | None:
    """What is kept of a row within `radius` km, as it is stored; None elsewhere."""
    # Most rows are far away: nothing else is read of them.
    if not (place := _place(row)) or distance(latitude, longitude, *place) > radius:
        return None
    if not (key := point_id(row.get("id_pdc_itinerance"))):
        return None

    def text(name: str) -> str:
        return " ".join((row.get(name) or "").split())

    station = point_id(row.get("id_station_itinerance"))
    if len(station) < 5:  # "Non concerné", or nothing
        station = f"{place[0]:.4f},{place[1]:.4f}"
    return {
        "id": key,
        "station": station,
        "name": text("nom_station") or text("nom_enseigne") or text("adresse_station"),
        "operator": text("nom_enseigne") or text("nom_operateur"),
        "address": text("adresse_station"),
        "latitude": place[0],
        "longitude": place[1],
        "power": _power(row),
        "connectors": [name for name, columns in CONNECTORS.items() if any(_yes(row, column) for column in columns)],
        "gratis": _yes(row, "gratuit"),
        "card": _yes(row, "paiement_cb"),
        "price": text("tarification")[:60],
        "reserved": text("condition_acces").lower().startswith("accès réservé"),
        "hours": text("horaires"),
        "accessible": _accessible(row),
        "max_height": _height(row),
    }


def parse_state(row: Row) -> tuple[str, str, datetime | None]:
    """The number of a point, its state, and when it was so."""
    working, taken = (row.get("etat_pdc") or "").strip(), (row.get("occupation_pdc") or "").strip()
    status = {"libre": FREE, "occupe": BUSY, "reserve": BUSY}.get(taken, UNKNOWN)
    if working == "hors_service":
        status = OUT
    try:
        when = datetime.fromisoformat((row.get("horodatage") or "").strip())
    except ValueError:
        when = None
    return point_id(row.get("id_pdc_itinerance")), status, when


def _days(text: str) -> set[int]:
    """The days of a rule: Mo-Fr, or Mo,We,Fr."""
    days: set[int] = set()
    for first, last in re.findall(rf"({_DAY})(?:\s*-\s*({_DAY}))?", text):
        start = _DAYS.index(first)
        length = (_DAYS.index(last) - start) % 7 if last else 0
        days |= {(start + i) % 7 for i in range(length + 1)}
    return days


def opening(hours: str, now: datetime) -> dict[str, Any]:
    """Whether a station is open: `open` is None when its hours are not clear, `closes` is the hour it closes."""
    text = hours.lower().strip()
    if "24/7" in text:
        return {"open": True, "always_open": True, "closes": None}
    week: list[tuple[int, int]] = []  # in minutes since Monday
    days = set(range(7))
    for names, h1, m1, h2, m2 in _RULE.findall(text):
        days = _days(names) or days
        start, end = int(h1) * 60 + int(m1), int(h2) * 60 + int(m2)
        if end <= start:
            end += 1440
        week += [(day * 1440 + start, day * 1440 + end + (end % 1440 == 1439)) for day in days]
    if not week:
        return {"open": None, "always_open": False, "closes": None}
    minute = now.weekday() * 1440 + now.hour * 60 + now.minute
    end = minute
    # From one range to the next that touches it: 14:00-24:00, then 00:00-02:00.
    for _ in range(9):
        later = [b + shift for a, b in week for shift in (0, 10080, -10080) if a + shift <= end < b + shift]
        if not later:
            break
        end = max(later)
    always = end - minute > 1440 * 7
    closes = None if end == minute or end - minute > 1440 else f"{end // 60 % 24:02}:{end % 60:02}"
    return {"open": end > minute, "always_open": always, "closes": closes}
