from django.db import IntegrityError
from django.test import TestCase

from app.models import Contacto


class ContactoModelTests(TestCase):
    def setUp(self):
        self.contacto_data = {
            "nombres": "Ana",
            "apellidos": "Perez",
            "telefono": "0991234567",
            "edad": 25,
            "correo_electronico": "ana@example.com",
        }

    def test_str_returns_full_name(self):
        contacto = Contacto.objects.create(**self.contacto_data)

        self.assertEqual(str(contacto), "Ana Perez")

    def test_correo_electronico_must_be_unique(self):
        Contacto.objects.create(**self.contacto_data)

        with self.assertRaises(IntegrityError):
            Contacto.objects.create(
                nombres="Ana",
                apellidos="Gomez",
                telefono="0987654321",
                edad=30,
                correo_electronico="ana@example.com",
            )

    def test_ordering_is_newest_first(self):
        primero = Contacto.objects.create(
            nombres="Carlos",
            apellidos="Lopez",
            telefono="0981111111",
            edad=40,
            correo_electronico="carlos@example.com",
        )
        segundo = Contacto.objects.create(
            nombres="Laura",
            apellidos="Diaz",
            telefono="0982222222",
            edad=32,
            correo_electronico="laura@example.com",
        )

        contactos = list(Contacto.objects.all())

        self.assertEqual(contactos[0], segundo)
        self.assertEqual(contactos[1], primero)
