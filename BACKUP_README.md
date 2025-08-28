# Sistema de Backup y Restauración

Este directorio contiene scripts y documentación para realizar y restaurar backups de la aplicación de mails.

## Archivos disponibles

- **create_backup.ps1**: Script para crear un nuevo backup
- **restore_backup.ps1**: Script para restaurar un backup existente
- **como_restaurar_backup.md**: Guía detallada para restaurar manualmente

## Cómo crear un backup

Para crear un nuevo backup de la aplicación, ejecute el siguiente comando en PowerShell:

```powershell
.\create_backup.ps1
```

Esto creará un nuevo directorio con el formato `backup_YYYY-MM-DD_HH-MM-SS` que contendrá todos los archivos necesarios de la aplicación.

## Cómo restaurar un backup

### Opción 1: Usando el script de restauración

Para restaurar un backup usando el script automatizado:

```powershell
# Para ver la lista de backups disponibles
.\restore_backup.ps1 -ListBackups

# Para restaurar interactivamente (seleccionando de la lista)
.\restore_backup.ps1

# Para restaurar un backup específico
.\restore_backup.ps1 -backupDir "backup_2025-08-26_23-29-59"

# Para restaurar en una ubicación diferente
.\restore_backup.ps1 -backupDir "backup_2025-08-26_23-29-59" -DestinationDir "C:\nueva\ubicacion"
```

### Opción 2: Restauración manual

Para instrucciones detalladas sobre cómo restaurar manualmente, consulte el archivo:

```
como_restaurar_backup.md
```

## Después de la restauración

Una vez restaurada la aplicación, siga estos pasos para iniciarla:

1. **Iniciar el frontend**:
   ```
   cd frontend
   npm install
   npm start
   ```

2. **Iniciar el backend** (en otra terminal):
   ```
   cd backend
   npm install
   node index.js
   ```

3. **Acceder a la aplicación**:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:4000

## Solución de problemas

Si encuentra problemas durante la restauración:

1. Asegúrese de que tiene los permisos necesarios para escribir en los directorios de destino.
2. Verifique que los puertos 3000 y 4000 estén disponibles.
3. Asegúrese de tener Node.js instalado correctamente.
4. Si hay errores de dependencias, intente eliminar las carpetas `node_modules` y vuelva a ejecutar `npm install`.