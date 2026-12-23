"""Client of the national base of the charging points (IRVE), on transport.data.gouv.fr, without any account."""

from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator, Callable
from datetime import datetime, timedelta
from typing import Any

from aiohttp import ClientError, ClientSession, ClientTimeout

from .const import STATE_MAX_AGE
from .register import UNKNOWN, CsvPieces, Row, parse, parse_state

REGISTER_URL = "https://transport.data.gouv.fr/resources/84013/download"
STATES_URL = "https://transport.data.gouv.fr/resources/84098/download"
# The register weighs more than 100 MB: slow is fine, stuck is not.
TIMEOUT = ClientTimeout(total=1800, sock_connect=30, sock_read=60)
PIECE = 1 << 20


class ApiError(Exception):
    """The service could not be read."""


class IrveApi:
    """Reads both files as they come: neither is ever whole in memory, nor on the disk."""

    def __init__(self, session: ClientSession) -> None:
        self._session = session
        self._etag: str | None = None

    async def _async_pieces(self, url: str, headers: dict[str, str]) -> AsyncIterator[bytes | None]:
        """The pieces of a file; None first when it has not changed."""
        try:
            async with self._session.get(url, headers=headers, timeout=TIMEOUT) as response:
                if response.status == 304:
                    yield None
                    return
                if response.status != 200:
                    raise ApiError(f"HTTP {response.status}")
                self._received = response.headers.get("ETag")
                async for piece in response.content.iter_chunked(PIECE):
                    yield piece
        except (ClientError, TimeoutError) as err:
            raise ApiError(type(err).__name__) from err

    async def _async_rows(self, url: str, keep: Callable[[Row], None], headers: dict[str, str] | None = None) -> bool:
        """Gives every row to `keep`, out of the event loop; False when the file has not changed."""
        loop = asyncio.get_running_loop()
        file = CsvPieces()

        def read(piece: bytes, last: bool = False) -> None:
            for row in file.feed(piece, last):
                keep(row)

        async for piece in self._async_pieces(url, headers or {}):
            if piece is None:
                return False
            await loop.run_in_executor(None, read, piece)
        await loop.run_in_executor(None, read, b"", True)
        if "id_pdc_itinerance" not in file.columns:
            raise ApiError("unexpected answer")
        return True

    async def async_register(self, latitude: float, longitude: float, radius: float) -> list[dict[str, Any]]:
        """The points within `radius` km of a place."""
        points: dict[str, dict[str, Any]] = {}

        def keep(row: Row) -> None:
            if point := parse(row, latitude, longitude, radius):
                points[point["id"]] = point

        await self._async_rows(REGISTER_URL, keep)
        return list(points.values())

    async def async_states(self, wanted: set[str], now: datetime) -> dict[str, str] | None:
        """The state of the points wanted; None when nothing has changed since the last time."""
        latest: dict[str, tuple[datetime, str]] = {}
        oldest = now - STATE_MAX_AGE

        def keep(row: Row) -> None:
            key, status, when = parse_state(row)
            if key not in wanted:
                return
            when = when or now
            if when.tzinfo is None:
                when = when.replace(tzinfo=now.tzinfo)
            if key not in latest or when >= latest[key][0]:
                latest[key] = (when, status)

        if not await self._async_rows(STATES_URL, keep, {"If-None-Match": self._etag} if self._etag else None):
            return None
        self._etag = self._received
        return {
            key: status if oldest <= when <= now + timedelta(days=1) else UNKNOWN
            for key, (when, status) in latest.items()
        }

    def forget(self) -> None:
        """The next reading of the states is a whole one."""
        self._etag = None
