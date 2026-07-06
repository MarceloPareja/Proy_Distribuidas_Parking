from app.utils.enums import (
    CategoriaVehiculo, CategoriaZona, TipoVehiculoExterno, TipoZonaExterno,
)
from app.utils.exceptions import ServicioExternoException

def mapear_categoria_vehiculo(tipo_externo: str) -> CategoriaVehiculo:
    if tipo_externo == TipoVehiculoExterno.MOTOCICLETA.value:
        return CategoriaVehiculo.MOTO
    if tipo_externo in (TipoVehiculoExterno.AUTO.value, TipoVehiculoExterno.CAMIONETA.value):
        return CategoriaVehiculo.AUTO_CAMIONETA
    raise ServicioExternoException(f"Tipo de vehículo no reconocido para tarifas: {tipo_externo}")

def mapear_categoria_zona(tipo_externo: str) -> CategoriaZona:
    if tipo_externo == TipoZonaExterno.VIP.value:
        return CategoriaZona.VIP
    return CategoriaZona.ESTANDAR