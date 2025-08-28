# Guía para Restaurar el Backup de la Aplicación de Mails

## Pasos para la Restauración

### Opción 1: Restaurar desde el directorio de backup existente

1. **Ubicar el directorio de backup**
   - El backup se encuentra en: `c:\Users\matia\Desktop\mails\backup_2025-08-26_23-29-59`

2. **Restaurar los archivos**
   - Si deseas restaurar sobre la instalación actual:
     ```powershell
     # Desde el directorio principal de la aplicación
     Copy-Item -Path "backup_2025-08-26_23-29-59\frontend\*" -Destination "frontend" -Recurse -Force
     Copy-Item -Path "backup_2025-08-26_23-29-59\backend\*" -Destination "backend" -Recurse -Force
     Copy-Item -Path "backup_2025-08-26_23-29-59\package.json" -Destination "."
     Copy-Item -Path "backup_2025-08-26_23-29-59\package-lock.json" -Destination "."
     Copy-Item -Path "backup_2025-08-26_23-29-59\README.md" -Destination "."
     ```

   - Si deseas restaurar en una nueva ubicación:
     ```powershell
     # Crear un nuevo directorio para la restauración
     $nuevaUbicacion = "c:\ruta\a\nueva\ubicacion"
     New-Item -Path $nuevaUbicacion -ItemType Directory -Force
     
     # Copiar todos los archivos del backup
     Copy-Item -Path "c:\Users\matia\Desktop\mails\backup_2025-08-26_23-29-59\*" -Destination $nuevaUbicacion -Recurse
     ```

3. **Instalar dependencias y ejecutar la aplicación**
   - Para el frontend:
     ```
     cd frontend
     npm install
     npm start
     ```

   - Para el backend (en otra terminal):
     ```
     cd backend
     npm install
     node index.js
     ```

### Opción 2: Restaurar desde otros backups

Si tienes otros backups creados con el script `create_backup.ps1`, el proceso es similar:

1. Identifica el directorio de backup que deseas restaurar (tendrá un formato como `backup_YYYY-MM-DD_HH-MM-SS`)
2. Sigue los mismos pasos de la Opción 1, reemplazando el nombre del directorio de backup.

## Verificación de la Restauración

1. El frontend debería estar disponible en: `http://localhost:3000`
2. El backend debería estar disponible en: `http://localhost:4000`
3. Verifica que puedas:
   - Ver la lista de pacientes
   - Enviar emails
   - Gestionar plantillas
   - Administrar coberturas

## Solución de Problemas

Si encuentras problemas durante la restauración:

1. **Errores de dependencias**:
   - Asegúrate de ejecutar `npm install` en ambos directorios (frontend y backend)
   - Verifica que estés usando la versión correcta de Node.js

2. **Errores de puerto**:
   - Verifica que los puertos 3000 (frontend) y 4000 (backend) estén disponibles
   - Si hay conflictos, puedes modificar los puertos en los archivos de configuración

3. **Problemas de permisos**:
   - Asegúrate de tener permisos de escritura en los directorios de destino

Para cualquier otra dificultad, consulta la documentación original del proyecto o contacta al desarrollador.