"""The integration: its stations, what is kept, the failures, the settings."""

from __future__ import annotations

from datetime import timedelta

from homeassistant.config_entries import SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed

from custom_components.charging_stations_france import api
from custom_components.charging_stations_france.const import DOMAIN
from custom_components.charging_stations_france.diagnostics import async_get_config_entry_diagnostics

from .conftest import HOME, POINTS, STATES, point, state, table


async def _setup(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done(wait_background_tasks=True)


def _state(hass: HomeAssistant, key: str = "free_charging_points"):
    return hass.states.get(f"sensor.home_{key}")


async def test_stations(hass: HomeAssistant, service, entry) -> None:
    await _setup(hass, entry)
    assert _state(hass).state == "1"
    hall, south = _state(hass).attributes["stations"]
    assert (hall["name"], hall["free"], hall["accessible"], hall["always_open"]) == ("Market Hall", 1, 3, True)
    assert [p["status"] for p in hall["points"]] == ["free", "busy", "out"]
    assert [p["power"] for p in hall["points"]] == [150, 22, 150]
    assert (south["name"], south["points"][0]["status"]) == ("South station", "unknown")
    assert _state(hass, "charging_stations").state == "2"
    assert float(_state(hass, "nearest_free_point").state) == hall["distance"]
    assert _state(hass, "nearest_free_point").attributes["name"] == "Market Hall"


async def test_every_station_is_counted(hass: HomeAssistant, aioclient_mock, entry) -> None:
    keys = [f"FRXYZE{i}" for i in range(80)]
    aioclient_mock.get(api.REGISTER_URL, text=table([point(key, f"FRXYZP{key}") for key in keys]))
    aioclient_mock.get(api.STATES_URL, text=table([state(key) for key in keys]))
    await _setup(hass, entry)
    assert (_state(hass).state, _state(hass, "charging_stations").state) == ("80", "80")
    # The card receives the nearest ones only.
    assert len(_state(hass).attributes["stations"]) == 60


async def test_the_register_is_kept(hass: HomeAssistant, service, entry) -> None:
    await _setup(hass, entry)
    await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done(wait_background_tasks=True)
    asked = [str(call[1]) for call in service.mock_calls]
    assert asked.count(api.REGISTER_URL) == 1
    # Another radius: read again.
    hass.config_entries.async_update_entry(entry, options={**entry.data, "location": {**HOME, "radius": 1000}})
    await hass.async_block_till_done(wait_background_tasks=True)
    assert [str(call[1]) for call in service.mock_calls].count(api.REGISTER_URL) == 2
    assert _state(hass, "charging_stations").state == "1"
    # A week later: read again.
    entry.runtime_data._register_next = dt_util.utcnow()
    await entry.runtime_data.async_refresh()
    await hass.async_block_till_done(wait_background_tasks=True)
    assert [str(call[1]) for call in service.mock_calls].count(api.REGISTER_URL) == 3


async def test_removed_with_its_file(hass: HomeAssistant, service, entry, hass_storage) -> None:
    await _setup(hass, entry)
    key = f"{DOMAIN}.{entry.entry_id}"
    assert len(hass_storage[key]["data"]["points"]) == 4
    await hass.config_entries.async_remove(entry.entry_id)
    assert key not in hass_storage


async def test_unchanged_states(hass: HomeAssistant, service, entry) -> None:
    await _setup(hass, entry)
    service.clear_requests()
    service.get(api.STATES_URL, status=304)
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(minutes=16))
    await hass.async_block_till_done(wait_background_tasks=True)
    assert service.mock_calls[0][3]["If-None-Match"] == '"1"'
    assert _state(hass).state == "1"


async def test_states_out_of_reach(hass: HomeAssistant, service, entry) -> None:
    await _setup(hass, entry)
    service.clear_requests()
    service.get(api.STATES_URL, status=503)
    coordinator = entry.runtime_data
    await coordinator.async_refresh()
    assert _state(hass).state == "1"
    coordinator.states_read -= timedelta(hours=2)
    await coordinator.async_refresh()
    await hass.async_block_till_done()
    # The stations stay, their state is unknown.
    assert _state(hass).state == "unknown"
    assert len(_state(hass).attributes["stations"]) == 2


async def test_register_out_of_reach(hass: HomeAssistant, aioclient_mock, entry) -> None:
    aioclient_mock.get(api.REGISTER_URL, text="<html>maintenance</html>")
    await _setup(hass, entry)
    assert _state(hass).attributes["ready"] is False
    assert _state(hass, "charging_stations").state == "unknown"
    aioclient_mock.clear_requests()
    aioclient_mock.get(api.REGISTER_URL, text=table(POINTS))
    aioclient_mock.get(api.STATES_URL, text=table(STATES))
    await entry.runtime_data.async_refresh()
    assert len(aioclient_mock.mock_calls) == 0
    entry.runtime_data._register_next = dt_util.utcnow()
    await entry.runtime_data.async_refresh()
    await hass.async_block_till_done(wait_background_tasks=True)
    assert _state(hass).state == "1"


async def test_the_latest_state_wins_and_an_old_one_says_nothing(hass: HomeAssistant, aioclient_mock, entry) -> None:
    now = dt_util.utcnow()
    rows = [
        state("FRXYZE1", "occupe", when=now.isoformat()),
        state("FRXYZE1", "libre", when=(now - timedelta(hours=1)).isoformat()),
        state("FRXYZE2", "libre", when=(now - timedelta(days=40)).isoformat()),
        state("FRXYZE3", "libre", when=now.replace(tzinfo=None).isoformat()),
    ]
    aioclient_mock.get(api.REGISTER_URL, text=table(POINTS))
    aioclient_mock.get(api.STATES_URL, text=table(rows))
    await _setup(hass, entry)
    assert [p["status"] for p in _state(hass).attributes["stations"][0]["points"]] == ["busy", "unknown", "free"]


async def test_what_charges_the_car(hass: HomeAssistant, service) -> None:
    data = {"location": HOME, "min_power": 50, "connectors": ["ccs"], "interval": 15}
    await _setup(hass, MockConfigEntry(domain=DOMAIN, title="Home", data=data))
    assert [len(s["points"]) for s in _state(hass).attributes["stations"]] == [2, 1]


async def test_config_and_options(hass: HomeAssistant, service) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    choices = {"min_power": 0, "connectors": [], "interval": 15}
    abroad = {"location": {"latitude": 40.7, "longitude": -74, "radius": 3000}, **choices}
    result = await hass.config_entries.flow.async_configure(result["flow_id"], abroad)
    assert result["errors"] == {"base": "not_in_france"}
    here = {"location": {**HOME, "radius": 90000}, **choices}
    result = await hass.config_entries.flow.async_configure(result["flow_id"], here)
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "47.200, -1.550"
    assert result["data"]["location"]["radius"] == 50000
    await hass.async_block_till_done(wait_background_tasks=True)

    again = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    again = await hass.config_entries.flow.async_configure(again["flow_id"], here)
    assert again["reason"] == "already_configured"

    entry = result["result"]
    options = await hass.config_entries.options.async_init(entry.entry_id)
    options = await hass.config_entries.options.async_configure(options["flow_id"], abroad)
    assert options["errors"] == {"base": "not_in_france"}
    await hass.config_entries.options.async_configure(options["flow_id"], {**here, "min_power": 100, "interval": 30})
    await hass.async_block_till_done(wait_background_tasks=True)
    assert entry.runtime_data.min_power == 100
    assert entry.runtime_data.update_interval == timedelta(minutes=30)


async def test_diagnostics_do_not_tell_where(hass: HomeAssistant, service, entry) -> None:
    await _setup(hass, entry)
    text = str(await async_get_config_entry_diagnostics(hass, entry))
    assert "47.2" not in text and "Market" not in text
    assert "'free': 1" in text
