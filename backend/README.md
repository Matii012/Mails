# Backend - Aplicación de Envío Masivo de Emails

Este es el backend de la aplicación para envío masivo de emails con gestión de pacientes y plantillas.

## Características

- Envío masivo de emails usando Gmail
- Gestión de pacientes y coberturas
- Sistema de plantillas de email
- Gestión de etiquetas
- Exportación a Excel
- API REST completa

## Tecnologías

- Node.js
- Express.js
- Nodemailer
- CORS
- XLSX

## Configuración Local

1. Instalar dependencias:
```bash
npm install
```

2. Crear archivo `.env` basado en `.env.example`:
```bash
cp .env.example .env
```

3. Configurar variables de entorno en `.env`:
```
PORT=4000
GMAIL_USER=tu_email@gmail.com
GMAIL_PASS=tu_app_password_de_gmail
```

4. Ejecutar en desarrollo:
```bash
npm run dev
```

## Despliegue en Railway

### Paso 1: Preparar el repositorio
1. Asegúrate de que todos los archivos estén en tu repositorio Git
2. Haz commit de los cambios:
```bash
git add .
git commit -m "Preparar backend para Railway"
git push
```

### Paso 2: Crear proyecto en Railway
1. Ve a [railway.app](https://railway.app)
2. Inicia sesión con GitHub
3. Haz clic en "New Project"
4. Selecciona "Deploy from GitHub repo"
5. Elige tu repositorio
6. Selecciona la carpeta `backend` como directorio raíz

### Paso 3: Configurar variables de entorno
En el dashboard de Railway, ve a la pestaña "Variables" y agrega:

- `GMAIL_USER`: Tu dirección de Gmail
- `GMAIL_PASS`: Tu contraseña de aplicación de Gmail

**Importante**: Para Gmail, necesitas generar una contraseña de aplicación:
1. Ve a [Google Account Settings](https://myaccount.google.com/apppasswords)
2. Genera una nueva contraseña de aplicación
3. Usa esa contraseña en `GMAIL_PASS`

### Paso 4: Desplegar
1. Railway detectará automáticamente que es un proyecto Node.js
2. Usará el archivo `railway.json` para la configuración
3. El despliegue comenzará automáticamente
4. Una vez completado, obtendrás una URL pública

## API Endpoints

### Emails
- `POST /api/send-mails` - Enviar emails masivos

### Pacientes
- `GET /api/pacientes` - Obtener pacientes (con filtro opcional por cobertura)
- `POST /api/pacientes` - Crear nuevo paciente
- `POST /api/responder` - Marcar respuesta de paciente
- `GET /api/exportar` - Exportar pacientes sin respuesta a Excel

### Etiquetas
- `GET /api/etiquetas` - Obtener todas las etiquetas
- `POST /api/etiquetas` - Crear nueva etiqueta

### Plantillas
- `GET /api/plantillas` - Obtener todas las plantillas
- `POST /api/plantillas` - Crear nueva plantilla
- `PUT /api/plantillas/:id` - Actualizar plantilla
- `DELETE /api/plantillas/:id` - Eliminar plantilla

## Estructura del Proyecto

```
backend/
├── index.js           # Archivo principal del servidor
├── package.json       # Dependencias y scripts
├── railway.json       # Configuración de Railway
├── .env.example       # Ejemplo de variables de entorno
└── README.md         # Este archivo
```

## Notas de Seguridad

- Las credenciales de Gmail están configuradas como variables de entorno
- Nunca subas el archivo `.env` al repositorio
- Usa contraseñas de aplicación de Gmail, no tu contraseña personal
- Railway maneja automáticamente HTTPS en producción

## Soporte

Si tienes problemas con el despliegue:
1. Revisa los logs en el dashboard de Railway
2. Verifica que las variables de entorno estén configuradas correctamente
3. Asegúrate de que la contraseña de aplicación de Gmail sea válida