from django.db import models


class Contacto(models.Model):
    nombres = models.CharField(max_length=120)
    apellidos = models.CharField(max_length=120)
    telefono = models.CharField(max_length=20)
    edad = models.PositiveIntegerField()
    correo_electronico = models.EmailField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "contactos"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.nombres} {self.apellidos}"
