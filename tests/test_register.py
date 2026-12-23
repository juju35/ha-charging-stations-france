"""Reading of the files: pieces, columns, odd values, opening hours."""

from __future__ import annotations

from datetime import datetime

import pytest

from custom_components.charging_stations_france.register import (
    MAX_ROW,
    CsvPieces,
    distance,
    opening,
    parse,
    parse_state,
)

from .conftest import POINTS, point, table


@pytest.mark.parametrize("size", [1, 7, 64, 100000])
def test_pieces_of_any_size(size: int) -> None:
    data = ("\ufeff" + table(POINTS)).encode()
    file, rows = CsvPieces(), []
    for start in range(0, len(data), size):
        rows += file.feed(data[start : start + size])
    rows += file.feed(b"", last=True)
    assert [row["id_pdc_itinerance"] for row in rows] == [row["id_pdc_itinerance"] for row in POINTS]
    assert rows[3]["nom_station"] == "South\nstation"


@pytest.mark.parametrize("size", [50, 100000])
@pytest.mark.parametrize("bad", ['1,5" cable', '1,"never closed'])
def test_a_stray_quote_does_not_hold_the_file(bad: str, size: int) -> None:
    data = ("id,name\n" + bad + "\n" + "".join(f'{i},"name, {i}"\n' for i in range(2, 9000))).encode()
    file, ids = CsvPieces(), []
    for start in range(0, len(data), size):
        ids += [row["id"] for row in file.feed(data[start : start + size])]
        assert len(file._rest) <= MAX_ROW + size
    ids += [row["id"] for row in file.feed(b"", last=True)]
    # At worst the line itself is lost, or the few that its quote swallows.
    assert ids[-1] == "8999"
    assert len(ids) >= 8995


def test_last_line_without_a_break() -> None:
    file = CsvPieces()
    assert list(file.feed(b"a,b\n1,\xc3\xa9")) == []
    assert list(file.feed(b"", last=True)) == [{"a": "1", "b": "é"}]


def _parse(**more):
    return parse(point("FRXYZE1", **more), 47.2, -1.55, 5)


def test_schema_2() -> None:
    found = _parse()
    assert (found["power"], found["connectors"], found["max_height"]) == (150, ["ccs"], 2.1)
    assert (found["card"], found["gratis"], found["accessible"], found["price"]) == (True, False, True, "0,45 €/kWh")


def test_schema_3() -> None:
    found = _parse(
        coordonneesXY="",
        station_latitude="47.21",
        station_longitude="-1.55",
        puissance_nominale="",
        puissance_nominale_kw="22.08",
        gabarit_hauteur_max_m="1.9",
    )
    assert (found["latitude"], found["power"], found["max_height"]) == (47.21, 22.1, 1.9)


@pytest.mark.parametrize(
    ("text", "height"),
    [("2m10 max", 2.1), ("hauteur 1,90 m", 1.9), ("1 rue 12", None), ("inconnu", None), ("9.99", None)],
)
def test_height_in_a_sentence(text: str, height: float | None) -> None:
    assert _parse(restriction_gabarit=text)["max_height"] == height


def test_odd_values() -> None:
    assert _parse(puissance_nominale="22000")["power"] == 22
    assert _parse(puissance_nominale="n/a")["power"] is None
    assert _parse(accessibilite_pmr="Non accessible")["accessible"] is False
    assert _parse(accessibilite_pmr="Accessibilité inconnue")["accessible"] is False
    assert _parse(id_station_itinerance="")["station"] == "47.2010,-1.5510"
    for place in ("[1]", "nowhere", "[500, 500]", "null", '["a", "b"]'):
        assert _parse(coordonneesXY=place) is None
    assert parse(point(""), 47.2, -1.55, 5) is None


def test_distance() -> None:
    assert distance(48.8566, 2.3522, 45.764, 4.8357) == pytest.approx(391.5, abs=1)


@pytest.mark.parametrize(
    ("working", "taken", "status"),
    [
        ("en_service", "libre", "free"),
        ("en_service", "occupe", "busy"),
        ("en_service", "reserve", "busy"),
        ("hors_service", "libre", "out"),
        ("inconnu", "inconnu", "unknown"),
        ("", "", "unknown"),
    ],
)
def test_state(working: str, taken: str, status: str) -> None:
    row = {"id_pdc_itinerance": "fr*xyz*e1", "etat_pdc": working, "occupation_pdc": taken, "horodatage": "x"}
    assert parse_state(row) == ("FRXYZE1", status, None)


WEDNESDAY = datetime(2026, 12, 23, 13, 0)


@pytest.mark.parametrize(
    ("hours", "is_open", "always", "closes"),
    [
        ("24/7", True, True, None),
        ("Mo-Su 00:00-23:59", True, True, None),
        ("00:00-24:00", True, True, None),
        ("Mo-Fr 08:00-12:00,Mo-Fr 14:00-18:00", False, False, None),
        ("Mo-Fr 08:00-12:00,14:00-18:00", False, False, None),
        ("Mo,We,Fr 08:00-19:30", True, False, "19:30"),
        ("Th 08:00-18:00", False, False, None),
        ("Sa-We 08:00-02:00", True, False, "02:00"),
        ("Tu 14:00-13:30", True, False, "13:30"),
        ("sur demande", None, False, None),
        ("", None, False, None),
    ],
)
def test_opening(hours: str, is_open: bool | None, always: bool, closes: str | None) -> None:
    assert opening(hours, WEDNESDAY) == {"open": is_open, "always_open": always, "closes": closes}


def test_sunday_night_to_monday() -> None:
    assert opening("Su 20:00-04:00", datetime(2026, 12, 28, 1, 0))["closes"] == "04:00"
