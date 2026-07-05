from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
    )

    # ---------- App ----------
    APP_NAME: str = "ticket-service"
    API_V1_PREFIX: str = "/api/v1"
    ENVIRONMENT: str = "development"  # development | production

    # ---------- Base de datos ----------
    DB_HOST: str
    DB_PORT: int = 5432
    DB_NAME: str
    DB_USER: str
    DB_PASSWORD: str

    @property
    def DATABASE_URL(self) -> str:
        return (
            f"postgresql+asyncpg://{self.DB_USER}:{self.DB_PASSWORD}"
            f"@{self.DB_HOST}:{self.DB_PORT}/{self.DB_NAME}"
        )

    # ---------- Reglas de negocio ----------
    TARIFA_ESPACIO: float  # valor por hora
    TARIFA_HORA_MINIMA: float = 1.0  # cobro mínimo en horas

    # ---------- URLs de otros microservicios ----------
    ZONAS_URL: str
    VEHICULOS_URL: str
    USUARIOS_URL: str

    # ---------- Timeouts de clients HTTP ----------
    HTTP_CLIENT_TIMEOUT: float = 5.0


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()