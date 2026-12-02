import os
import unittest
from unittest.mock import MagicMock, patch

# Configurar token de prueba antes de importar main.py
os.environ.setdefault("MERCADOPAGO_ACCESS_TOKEN", "TEST-unit-test-token")
os.environ.setdefault("MERCADOPAGO_ENVIRONMENT", "test")

import main  # noqa: E402


class TestEcoPlantasBackend(unittest.TestCase):
    def test_app_metadata(self):
        self.assertEqual(main.app.title, "EcoPlantas - Vivero y Plantas Ornamentales")

    def test_checkout_request_model(self):
        req = main.CheckoutRequest(
            items=[main.Item(title="Monstera Deliciosa", quantity=2, unit_price=85000.0)]
        )
        self.assertEqual(len(req.items), 1)
        self.assertEqual(req.items[0].title, "Monstera Deliciosa")
        self.assertEqual(req.items[0].quantity, 2)
        self.assertEqual(req.items[0].unit_price, 85000.0)

    def test_create_preference_success(self):
        fake_pref = MagicMock()
        fake_pref.create.return_value = {
            "status": 201,
            "response": {
                "id": "pref-12345",
                "sandbox_init_point": "https://sandbox.mercadopago.com.co/checkout/v1/redirect?pref_id=pref-12345",
            },
        }
        with patch.object(main.sdk, "preference", return_value=fake_pref):
            req = main.CheckoutRequest(
                items=[main.Item(title="Suculenta Echeveria", quantity=1, unit_price=25000.0)]
            )
            result = main.create_preference(req)
            self.assertEqual(result["preference_id"], "pref-12345")
            self.assertIn("sandbox.mercadopago.com", result["init_point"])


if __name__ == "__main__":
    unittest.main()
