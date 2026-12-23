"""Fixtures: both files of the national base, shaped like the real ones."""

from __future__ import annotations

import csv
import io
from typing import Any

import pytest
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.charging_stations_france import api
from custom_components.charging_stations_france.const import DOMAIN

HOME = {"latitude": 47.2, "longitude": -1.55, "radius": 5000}


def point(key: str, station: str = "FRXYZPHALL", **more: Any) -> dict[str, Any]:
    """A row of the register, schema 2.3."""
    return {
        "nom_operateur": "Voltaic SAS",
        "nom_enseigne": "Voltaic",
        "id_station_itinerance": station,
        "nom_station": "Market Hall",
        "adresse_station": "1 rue du Marché, 44000 Ville",
        "coordonneesXY": "[-1.551, 47.201]",
        "id_pdc_itinerance": key,
        "puissance_nominale": "150",
        "prise_type_ef": "false",
        "prise_type_2": "FALSE",
        "prise_type_combo_ccs": "true",
        "prise_type_chademo": "0",
        "gratuit": "",
        "paiement_cb": "true",
        "tarification": "0,45 €/kWh",
        "condition_acces": "Accès libre",
        "horaires": "24/7",
        "accessibilite_pmr": "Accessible mais non réservé PMR",
        "restriction_gabarit": "Hauteur maximale 2.10 m",
        **more,
    }


def state(key: str, taken: str = "libre", working: str = "en_service", when: str | None = None) -> dict[str, str]:
    return {
        "id_pdc_itinerance": key,
        "etat_pdc": working,
        "occupation_pdc": taken,
        "horodatage": when or dt_util.utcnow().isoformat(),
    }


def table(rows: list[dict[str, Any]]) -> str:
    out = io.StringIO()
    writer = csv.DictWriter(out, list(dict.fromkeys(key for row in rows for key in row)))
    writer.writeheader()
    writer.writerows(rows)
    return out.getvalue()


SOUTH = {"nom_station": "South\nstation", "coordonneesXY": "[-1.56, 47.18]", "horaires": "Mo-Su 00:00-23:59"}
POINTS = [
    point("FRXYZE1"),
    point("FRXYZE2", puissance_nominale="22000", prise_type_combo_ccs="false", prise_type_2="true"),
    point("FRXYZE3"),
    point("FRXYZE4", "FRXYZPSOUTH", **SOUTH),
    point("FRXYZE5", "FRXYZPFAR", coordonneesXY="[2.35, 48.85]"),
    point("FRXYZE6", "FRXYZPNOWHERE", coordonneesXY=""),
]
STATES = [state("FR*XYZ*E1"), state("FRXYZE2", "occupe"), state("FRXYZE3", "libre", "hors_service"), state("FRXYZE5")]


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Load custom_components/ in every test."""
    yield


@pytest.fixture
def service(aioclient_mock: AiohttpClientMocker) -> AiohttpClientMocker:
    aioclient_mock.get(api.REGISTER_URL, text=table(POINTS))
    aioclient_mock.get(api.STATES_URL, text=table(STATES), headers={"ETag": '"1"'})
    return aioclient_mock


@pytest.fixture
def entry() -> MockConfigEntry:
    data = {"location": HOME, "min_power": 0, "connectors": [], "interval": 15}
    return MockConfigEntry(domain=DOMAIN, title="Home", data=data)
