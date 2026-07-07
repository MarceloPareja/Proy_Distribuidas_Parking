from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, Depends
from fastapi.responses import JSONResponse
from fastapi.security import HTTPBearer

from app.api.v1.router import api_router
from app.core.config import settings
from app.utils.exceptions import (
    EspacioNoDisponibleException,
    EspacioOcupadoException,
    EstadoInvalidoException,
    ServicioExternoException,
    TicketNoEncontradoException,
    VehiculoNoEncontradoException,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: las tablas se crean vía Alembic, no aquí.
    # Aquí se podrían inicializar recursos si se necesitan.
    yield
    # Shutdown: liberar recursos si aplica


security_scheme = HTTPBearer()

app = FastAPI(
    title="API de Gestión de Tickets",
    version="1.0.0",
    lifespan=lifespan,
    description="API para la gestión de tickets de estacionamiento.",
)

app.include_router(api_router, prefix=settings.API_V1_PREFIX)


# ---------- Exception handlers globales ----------
# Traducen las excepciones de dominio (definidas en utils/exceptions.py)
# a respuestas HTTP, sin ensuciar los endpoints con try/except.

@app.exception_handler(TicketNoEncontradoException)
async def ticket_no_encontrado_handler(request: Request, exc: TicketNoEncontradoException):
    return JSONResponse(status_code=404, content={"detail": str(exc)})


@app.exception_handler(VehiculoNoEncontradoException)
async def vehiculo_no_encontrado_handler(request: Request, exc: VehiculoNoEncontradoException):
    return JSONResponse(status_code=404, content={"detail": str(exc)})


@app.exception_handler(EspacioNoDisponibleException)
async def espacio_no_disponible_handler(request: Request, exc: EspacioNoDisponibleException):
    return JSONResponse(status_code=409, content={"detail": str(exc)})


@app.exception_handler(EspacioOcupadoException)
async def espacio_ocupado_handler(request: Request, exc: EspacioOcupadoException):
    return JSONResponse(status_code=409, content={"detail": str(exc)})


@app.exception_handler(EstadoInvalidoException)
async def estado_invalido_handler(request: Request, exc: EstadoInvalidoException):
    return JSONResponse(status_code=400, content={"detail": str(exc)})


@app.exception_handler(ServicioExternoException)
async def servicio_externo_handler(request: Request, exc: ServicioExternoException):
    return JSONResponse(status_code=502, content={"detail": str(exc)})


@app.get("/health", tags=["Health"])
async def health_check():
    return {"status": "ok", "service": settings.APP_NAME}