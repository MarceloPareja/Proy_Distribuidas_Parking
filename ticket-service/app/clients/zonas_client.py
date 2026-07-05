import uuid

from app.clients.base_client import BaseHttpClient
from app.core.config import settings


class ZonasClient(BaseHttpClient):
    def __init__(self):
        super().__init__(base_url=settings.ZONAS_URL)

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