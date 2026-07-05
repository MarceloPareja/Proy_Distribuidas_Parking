import uuid

from app.clients.base_client import BaseHttpClient
from app.core.config import settings


class VehiculosClient(BaseHttpClient):
    def __init__(self):
        super().__init__(base_url=settings.VEHICULOS_URL)

    async def verificar_vehiculo(self, id_vehiculo: uuid.UUID) -> bool:
        response = await self.get(f"/api/gateway/vehiculos/{id_vehiculo}")

        if response.status_code == 404:
            return False
        response.raise_for_status()
        return True

    async def obtener_vehiculo(self, id_vehiculo: uuid.UUID) -> dict | None:
        response = await self.get(f"/api/gateway/vehiculos/{id_vehiculo}")
        if response.status_code == 404:
            return None
        response.raise_for_status()
        return response.json()