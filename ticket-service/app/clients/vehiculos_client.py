import uuid

from app.clients.base_client import BaseHttpClient
from app.core.config import settings
from app.utils.enums import CategoriaVehiculo
from app.utils.exceptions import VehiculoNoEncontradoException
from app.utils.tarifas import mapear_categoria_vehiculo


class VehiculosClient(BaseHttpClient):
    def __init__(self):
        super().__init__(base_url=settings.VEHICULOS_URL)

    async def obtener_vehiculo(self, placa: str) -> dict | None:
        """GatewayController expone GET /vehiculos/:placa — por PLACA,
        no por id_vehiculo (confirmado: la descripción del endpoint es
        'preflight para tickets')."""
        response = await self.get(f"/api/gateway/vehiculos/{placa}")
        response.raise_for_status()
        data = response.json()

        if not data.get("registrado", False):
            return None
        return data

    async def verificar_vehiculo(self, placa: str) -> bool:
        vehiculo = await self.obtener_vehiculo(placa)
        return vehiculo is not None

    async def obtener_categoria_vehiculo(self, placa: str) -> CategoriaVehiculo:
        vehiculo = await self.obtener_vehiculo(placa)
        if vehiculo is None:
            raise VehiculoNoEncontradoException(
                f"El vehículo con placa {placa} no existe o no está registrado"
            )
        # ⚠️ PENDIENTE DE CONFIRMAR: solo vimos el shape de la respuesta
        # cuando registrado=false ({"registrado": false}). No hemos visto
        # todavía cómo viene cuando SÍ encuentra el vehículo, así que no
        # tenemos 100% certeza de que el campo se llame "tipo" aquí.
        return mapear_categoria_vehiculo(vehiculo["tipo"])
    
    async def obtener_vehiculo_por_id(self, id_vehiculo: uuid.UUID) -> dict | None:
        """DEPRECATED tras el cambio a placa — se deja documentado
        pero ya no se usa en el flujo de tickets."""
        raise NotImplementedError("Usa obtener_vehiculo(placa) en su lugar")