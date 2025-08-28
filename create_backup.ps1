# Script para crear backup de la aplicación

# Obtener fecha y hora actual en formato yyyy-MM-dd_HH-mm-ss
$timestamp = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"

# Definir nombre del directorio de backup
$backupDir = "backup_$timestamp"

# Crear directorio de backup
Write-Host "Creando directorio de backup: $backupDir"
New-Item -ItemType Directory -Path $backupDir

# Copiar archivos y directorios principales
Write-Host "Copiando archivos y directorios..."
Copy-Item -Path "frontend", "backend", "package.json", "package-lock.json", "README.md" -Destination $backupDir -Recurse

# Crear archivo de información del backup
$backupInfo = @"
# Backup de la Aplicación de Mails

## Información del Backup

- **Fecha y hora del backup:** $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")
- **Directorio de backup:** $backupDir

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

```powershell
# Desde el directorio principal de la aplicación
Copy-Item -Path "$backupDir\frontend\*" -Destination "frontend" -Recurse -Force
Copy-Item -Path "$backupDir\backend\*" -Destination "backend" -Recurse -Force
Copy-Item -Path "$backupDir\package.json" -Destination "."
Copy-Item -Path "$backupDir\package-lock.json" -Destination "."
Copy-Item -Path "$backupDir\README.md" -Destination "."
```

### Opción 2: Restaurar en una nueva ubicación

```powershell
# Crear un nuevo directorio para la restauración
$nuevaUbicacion = "c:\ruta\a\nueva\ubicacion"
New-Item -Path $nuevaUbicacion -ItemType Directory -Force

# Copiar todos los archivos del backup
Copy-Item -Path "$backupDir\*" -Destination $nuevaUbicacion -Recurse
```

### Iniciar la aplicación después de restaurar

Para el frontend:
```
cd frontend
npm install
npm start
```

Para el backend (en otra terminal):
```
cd backend
npm install
node index.js
```

### Verificación
- Frontend disponible en: http://localhost:3000
- Backend disponible en: http://localhost:4000
"@

# Guardar información del backup en un archivo
Set-Content -Path "$backupDir\BACKUP_INFO.md" -Value $backupInfo

Write-Host "Backup completado exitosamente en: $backupDir"
Write-Host "Se ha creado un archivo BACKUP_INFO.md con detalles del backup."