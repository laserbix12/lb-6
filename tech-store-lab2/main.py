import os
import logging
from urllib.parse import urlparse

from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import mercadopago

logger = logging.getLogger(__name__)

app = FastAPI(title="EcoPlantas - Vivero y Plantas Ornamentales")

# Montar la carpeta estática para servir el frontend
app.mount("/static", StaticFiles(directory="static"), name="static")

# El token se configura en el entorno y no se guarda en el código fuente.
ACCESS_TOKEN = os.getenv("MERCADOPAGO_ACCESS_TOKEN")
if not ACCESS_TOKEN:
    raise RuntimeError("Configura la variable de entorno MERCADOPAGO_ACCESS_TOKEN.")

PAYMENT_ENVIRONMENT = os.getenv("MERCADOPAGO_ENVIRONMENT", "test").lower()
if PAYMENT_ENVIRONMENT not in {"test", "production"}:
    raise RuntimeError("MERCADOPAGO_ENVIRONMENT debe ser 'test' o 'production'.")

sdk = mercadopago.SDK(ACCESS_TOKEN)
PUBLIC_BASE_URL = os.getenv("PUBLIC_BASE_URL", "").rstrip("/")

if PUBLIC_BASE_URL:
    parsed_base_url = urlparse(PUBLIC_BASE_URL)
    if parsed_base_url.scheme != "https" or not parsed_base_url.netloc:
        raise RuntimeError("PUBLIC_BASE_URL debe ser una URL pública válida con HTTPS.")

class Item(BaseModel):
    title: str
    quantity: int
    unit_price: float

class CheckoutRequest(BaseModel):
    items: list[Item]

@app.post("/api/create-preference")
def create_preference(data: CheckoutRequest):
    items_list = [
        {
            "title": item.title,
            "quantity": item.quantity,
            "unit_price": item.unit_price,
            "currency_id": "COP"
        }
        for item in data.items
    ]

    preference_data = {"items": items_list}

    # La guía usa localhost para los retornos de prueba. auto_return se reserva
    # para una URL pública HTTPS, como requiere Mercado Pago.
    return_base_url = PUBLIC_BASE_URL or "http://localhost:8000"
    preference_data["back_urls"] = {
        "success": f"{return_base_url}/static/index.html?status=success",
        "failure": f"{return_base_url}/static/index.html?status=failure",
        "pending": f"{return_base_url}/static/index.html?status=pending"
    }
    if PUBLIC_BASE_URL:
        preference_data["auto_return"] = "approved"

    preference_response = sdk.preference().create(preference_data)

    if preference_response.get("status") not in [200, 201]:
        response_body = preference_response.get("response", {})
        provider_status = preference_response.get("status")
        provider_error = {
            "status": provider_status,
            "error": response_body.get("error"),
            "message": response_body.get("message", "Mercado Pago rechazó la preferencia."),
            "causes": response_body.get("cause", [])
        }
        logger.error("Mercado Pago rechazó la preferencia: %s", provider_error)
        if provider_status == 403:
            provider_error["next_step"] = (
                "Confirma que el Access Token pertenece a las Credenciales de Prueba "
                "de la misma aplicación Checkout Pro y que las credenciales estén activadas. "
                "No uses la Public Key ni un token de producción."
            )
        raise HTTPException(status_code=502, detail=provider_error)

    preference = preference_response.get("response", {})
    init_point_key = "sandbox_init_point" if PAYMENT_ENVIRONMENT == "test" else "init_point"
    init_point = preference.get(init_point_key)
    if not init_point:
        raise HTTPException(
            status_code=502,
            detail=(
                f"Mercado Pago no devolvió '{init_point_key}'. "
                "Confirma que el Access Token corresponda al entorno configurado."
            )
        )

    return {
        "init_point": init_point,
        "preference_id": preference.get("id")
    }