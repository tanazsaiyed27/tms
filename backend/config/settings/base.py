from pathlib import Path
import environ

BASE_DIR = Path(__file__).resolve().parent.parent.parent

env = environ.Env(
    DEBUG=(bool, False),
    DB_PORT=(str, "1433"),
    DB_USER=(str, ""),
    DB_PASSWORD=(str, ""),
    DB_TRUSTED_CONNECTION=(str, "no"),
    DB_DRIVER=(str, "ODBC Driver 18 for SQL Server"),
    DB_EXTRA_PARAMS=(str, ""),
)

# Read .env if present (in local/dev; in prod, real env vars can override)
environ.Env.read_env(BASE_DIR / ".env")

# Register 'mssql' so env.db() parses mssql:// URLs cleanly
environ.Env.DB_SCHEMES["mssql"] = "mssql"

DATABASES = {
    "default": env.db(
        "DATABASE_URL",
        default=f"mssql://{env('DB_USER')}:{env('DB_PASSWORD')}@{env('DB_HOST')}:{env('DB_PORT')}/{env('DB_NAME')}",
    )
}

DATABASES["default"].update({
    "ENGINE": "mssql",
    "Trusted_Connection": env("DB_TRUSTED_CONNECTION"),
    "OPTIONS": {
        "driver": env("DB_DRIVER"),
        "connection_retries": 5,
        "connection_retry_backoff_time": 5,
    },
})

if env("DB_EXTRA_PARAMS"):
    DATABASES["default"]["OPTIONS"]["extra_params"] = env("DB_EXTRA_PARAMS")