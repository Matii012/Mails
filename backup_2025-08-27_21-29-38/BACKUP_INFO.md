# Backup de la Aplicación de Mails

## Información del Backup

- **Fecha y hora del backup:** 2025-08-27 21:31:11
- **Directorio de backup:** backup_2025-08-27_21-29-38

## Contenido del Backup

- **Frontend:** Aplicación React con TypeScript
  - Componentes principales
  - Estilos CSS
  - Configuración

- **Backend:** Servidor Node.js
  - API para envío de mails
  - Gestión de pacientes y coberturas

- **Archivos de configuración:**
  - package.json
  - package-lock.json
  - README.md

## Instrucciones para restaurar

### Opción 1: Restaurar sobre la instalación actual

`powershell
# Desde el directorio principal de la aplicación
Copy-Item -Path "backup_2025-08-27_21-29-38\frontend\*" -Destination "frontend" -Recurse -Force
Copy-Item -Path "backup_2025-08-27_21-29-38\backend\*" -Destination "backend" -Recurse -Force
Copy-Item -Path "backup_2025-08-27_21-29-38\package.json" -Destination "."
Copy-Item -Path "backup_2025-08-27_21-29-38\package-lock.json" -Destination "."
Copy-Item -Path "backup_2025-08-27_21-29-38\README.md" -Destination "."
`

### Opción 2: Restaurar en una nueva ubicación

`powershell
# Crear un nuevo directorio para la restauración
 = "c:\ruta\a\nueva\ubicacion"
New-Item -Path  -ItemType Directory -Force

# Copiar todos los archivos del backup
Copy-Item -Path "backup_2025-08-27_21-29-38\*" -Destination  -Recurse
`

### Iniciar la aplicación después de restaurar

Para el frontend:
`
cd frontend
npm install
npm start
`

Para el backend (en otra terminal):
`
cd backend
npm install
node index.js
`

### Verificación
- Frontend disponible en: http://localhost:3000
- Backend disponible en: http://localhost:4000
