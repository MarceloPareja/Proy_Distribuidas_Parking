import enum


class EstadoTicket(str, enum.Enum):
    ACTIVO = "activo"
    PAGADO = "pagado"
    ANULADO = "anulado"