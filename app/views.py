import json

from django.http import HttpResponse, JsonResponse
from django.shortcuts import get_object_or_404, render
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_http_methods

from app.models import Contacto
from app.serializers import ContactoSerializer


@ensure_csrf_cookie
def contactos_page(request):
    contactos = Contacto.objects.all()
    serializer = ContactoSerializer(contactos, many=True)
    return render(
        request,
        "app/contactos.html",
        {
            "contactos": serializer.data,
        },
    )


@require_http_methods(["GET", "POST"])
def contactos_api(request):
    if request.method == "GET":
        contactos = Contacto.objects.all()
        serializer = ContactoSerializer(contactos, many=True)
        return JsonResponse({"results": serializer.data})

    payload = json.loads(request.body or "{}")
    serializer = ContactoSerializer(data=payload)
    if serializer.is_valid():
        contacto = serializer.save()
        return JsonResponse(
            {
                "message": "Contacto creado correctamente.",
                "contacto": ContactoSerializer(contacto).data,
            },
            status=201,
        )
    return JsonResponse({"errors": serializer.errors}, status=400)


@require_http_methods(["GET", "PUT", "PATCH", "DELETE"])
def contacto_detail(request, pk):
    contacto = get_object_or_404(Contacto, pk=pk)

    if request.method == "GET":
        return JsonResponse({"contacto": ContactoSerializer(contacto).data})

    if request.method in ["PUT", "PATCH"]:
        payload = json.loads(request.body or "{}")
        serializer = ContactoSerializer(
            contacto,
            data=payload,
            partial=request.method == "PATCH",
        )
        if serializer.is_valid():
            contacto = serializer.save()
            return JsonResponse(
                {
                    "message": "Contacto actualizado correctamente.",
                    "contacto": ContactoSerializer(contacto).data,
                }
            )
        return JsonResponse({"errors": serializer.errors}, status=400)

    contacto.delete()
    return HttpResponse(status=204)
