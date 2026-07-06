import uuid

from app.clients.base_client import BaseHttpClient
from app.core.config import settings
from app.utils.enums import CategoriaVehiculo
from app.utils.exceptions import VehiculoNoEncontradoException
from app.utils.tarifas import mapear_categoria_vehiculo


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

    async def obtener_categoria_vehiculo(self, id_vehiculo: uuid.UUID) -> CategoriaVehiculo:
        """Trae el vehículo y mapea su campo `tipo` (Auto/Camioneta/Motocicleta,
        la columna discriminadora STI) a CategoriaVehiculo (MOTO vs AUTO_CAMIONETA)."""
        vehiculo = await self.obtener_vehiculo(id_vehiculo)
        if vehiculo is None:
            raise VehiculoNoEncontradoException(id_vehiculo)
        return mapear_categoria_vehiculo(vehiculo["tipo"])