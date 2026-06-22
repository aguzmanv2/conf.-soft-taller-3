from django.urls import path

from app.views import contacto_detail, contactos_api, contactos_page

urlpatterns = [
    path("", contactos_page, name="contactos-page"),
    path("api/contactos/", contactos_api, name="contactos-api"),
    path("api/contactos/<int:pk>/", contacto_detail, name="contacto-detail"),
]
