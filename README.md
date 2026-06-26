# CRUD de Contactos

Proyecto Django para gestión de contactos con API REST, interfaz web y despliegue con Docker.

## Requisitos

- Python 3.12+
- Docker y Docker Compose
- PostgreSQL si vas a ejecutar el proyecto de forma local

## Instalación local

1. Clona el repositorio.
2. Crea y activa un entorno virtual:

```powershell
python -m venv .venv
.venv\Scripts\activate
```

3. Instala dependencias:

```powershell
pip install -r requirements.txt
```

4. Configura el archivo `.env` con tus credenciales de PostgreSQL local.

5. Ejecuta las migraciones:

```powershell
python manage.py makemigrations
python manage.py migrate
```

6. Inicia el servidor:

```powershell
python manage.py runserver
```

7. Abre la aplicación en:

```text
http://127.0.0.1:8000/
```

## Ejecución con Docker

1. Asegúrate de tener Docker Desktop en ejecución.
2. Construye y levanta los contenedores:

```powershell
docker compose up -d --build
```

3. Verifica los contenedores activos:

```powershell
docker ps
```

4. Abre la aplicación en:

```text
http://localhost:8000/
```

5. Para detener todo:

```powershell
docker compose down
```

## Pruebas

Ejecuta las pruebas del modelo con:

```powershell
python manage.py test app.tests
```

## GitHub Actions

El workflow de CI realiza:

- instalación de dependencias
- ejecución de pruebas
- construcción de la imagen Docker
- guardado de la imagen como artifact

## Estructura general

- `app/`: aplicación Django
- `project/`: configuración del proyecto
- `.github/workflows/ci.yml`: pipeline de integración continua
- `Dockerfile`: imagen base para Django
- `docker-compose.yml`: orquestación de servicios
