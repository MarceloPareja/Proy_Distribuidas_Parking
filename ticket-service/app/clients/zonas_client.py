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

    async def verificar_espacio_disponible(self, id_espacio: uuid.UUID) -> bool:
        response = await self.get(f"/api/v1/espacios/{id_espacio}")

        if response.status_code == 404:
            return False
        response.raise_for_status()

        espacio = response.json()
        return espacio.get("estado") == "DISPONIBLE"

    async def obtener_espacio(self, id_espacio: uuid.UUID) -> dict | None:
        """Útil si más adelante quieres mostrar datos del espacio
        (código, tipo) en la respuesta del ticket."""
        response = await self.get(f"/api/v1/espacios/{id_espacio}")
        if response.status_code == 404:
            return None
        response.raise_for_status()
        return response.json()

    async def obtener_zonas(self) -> list[dict]:
        """Trae todas las zonas con su `tipo`. Cacheado 5 min porque
        ModuloZonas no tiene un GET por id de zona (camino B) y las
        zonas casi no cambian."""
        ahora = datetime.utcnow()
        if self._zonas_cache is not None and self._zonas_cache_expira > ahora:
            return self._zonas_cache

        response = await self.get("/api/v1/zonas/")
        response.raise_for_status()

        self._zonas_cache = response.json()
        self._zonas_cache_expira = ahora + self._ZONAS_CACHE_TTL
        return self._zonas_cache

    async def obtener_categoria_zona(self, id_zona: uuid.UUID | str) -> CategoriaZona:
        """A partir del `idZona` que viene en la respuesta de /espacios/{id}
        (el EspacioResponseDTO solo trae idZona/nombreZona, no la zona
        anidada), busca esa zona en /api/v1/zonas/ y mapea su `tipo`
        a CategoriaZona (VIP vs ESTANDAR)."""
        zonas = await self.obtener_zonas()
        zona = next((z for z in zonas if z["id"] == str(id_zona)), None)
        if zona is None:
            raise ServicioExternoException(
                f"No se encontró la zona {id_zona} en ModuloZonas"
            )
        return mapear_categoria_zona(zona["tipo"])