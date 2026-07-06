import uuid
from datetime import datetime, timedelta

from app.clients.base_client import BaseHttpClient
from app.core.config import settings
from app.utils.enums import CategoriaZona
from app.utils.exceptions import ServicioExternoException
from app.utils.tarifas import mapear_categoria_zona


class ZonasClient(BaseHttpClient):
    def __init__(self):
        super().__init__(base_url=settings.ZONAS_URL)
        self._zonas_cache: list[dict] | None = None
        self._zonas_cache_expira: datetime | None = None
        self._ZONAS_CACHE_TTL = timedelta(minutes=5)

    async def obtener_espacios(self, token: str | None = None) -> list[dict]:
        """ModuloZonas no expone GET /api/v1/espacios/{id} (da 405 —
        esa ruta solo existe para PUT/DELETE/POST). Traemos todos y
        filtramos en memoria, igual que con las zonas (camino B)."""
        response = await self.get("/api/v1/espacios/", token)
        response.raise_for_status()
        return response.json()

    async def obtener_espacio(self, id_espacio: uuid.UUID, token: str | None = None) -> dict | None:
        espacios = await self.obtener_espacios(token)
        return next(
            (e for e in espacios if e["id"] == str(id_espacio)), None
        )

    async def verificar_espacio_disponible(self, id_espacio: uuid.UUID, token: str | None = None) -> bool:
        espacio = await self.obtener_espacio(id_espacio, token)
        if espacio is None:
            return False
        return espacio.get("estado") == "DISPONIBLE"

    async def obtener_zonas(self, token: str | None = None) -> list[dict]:
        ahora = datetime.utcnow()
        if self._zonas_cache is not None and self._zonas_cache_expira > ahora:
            return self._zonas_cache

        response = await self.get("/api/v1/zonas/", token)
        response.raise_for_status()

        self._zonas_cache = response.json()
        self._zonas_cache_expira = ahora + self._ZONAS_CACHE_TTL
        return self._zonas_cache

    async def obtener_categoria_zona(self, id_zona: uuid.UUID | str, token: str | None = None) -> CategoriaZona:
        zonas = await self.obtener_zonas(token)
        zona = next((z for z in zonas if z["id"] == str(id_zona)), None)
        if zona is None:
            raise ServicioExternoException(
                f"No se encontró la zona {id_zona} en ModuloZonas"
            )
        return mapear_categoria_zona(zona["tipo"])