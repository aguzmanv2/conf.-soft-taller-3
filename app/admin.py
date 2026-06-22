from django.contrib import admin

from app.models import Contacto


@admin.register(Contacto)
class ContactoAdmin(admin.ModelAdmin):
    list_display = ("nombres", "apellidos", "telefono", "edad", "correo_electronico", "created_at")
    search_fields = ("nombres", "apellidos", "telefono", "correo_electronico")
    list_filter = ("edad",)
