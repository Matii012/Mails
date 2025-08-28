# Script para restaurar backup de la aplicación

param (
    [Parameter(Mandatory=$false)]
    [string]$backupDir = "",
    
    [Parameter(Mandatory=$false)]
    [switch]$ListBackups,
    
    [Parameter(Mandatory=$false)]
    [string]$DestinationDir = ""
)

# Función para listar todos los backups disponibles
function List-Backups {
    $backups = Get-ChildItem -Directory | Where-Object { $_.Name -match "backup_\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}" } | Sort-Object LastWriteTime -Descending
    
    if ($backups.Count -eq 0) {
        Write-Host "No se encontraron backups en el directorio actual."
        return
    }
    
    Write-Host "Backups disponibles:"
    for ($i = 0; $i -lt $backups.Count; $i++) {
        Write-Host "[$i] $($backups[$i].Name) ($(Get-Date $backups[$i].LastWriteTime -Format 'yyyy-MM-dd HH:mm:ss'))"
    }
    
    return $backups
}

# Si se solicita listar los backups
if ($ListBackups) {
    List-Backups
    exit
}

# Si no se especificó un directorio de backup, mostrar los disponibles y pedir selección
if ([string]::IsNullOrEmpty($backupDir)) {
    $backups = List-Backups
    
    if ($backups.Count -eq 0) {
        exit
    }
    
    $selection = Read-Host "Seleccione el número del backup a restaurar (0-$($backups.Count - 1))"
    
    if ($selection -match "^\d+$" -and [int]$selection -ge 0 -and [int]$selection -lt $backups.Count) {
        $backupDir = $backups[[int]$selection].Name
    } else {
        Write-Host "Selección inválida. Saliendo..."
        exit
    }
}

# Verificar que el directorio de backup existe
if (-not (Test-Path $backupDir -PathType Container)) {
    Write-Host "Error: El directorio de backup '$backupDir' no existe."
    exit
}

# Determinar el directorio de destino
if ([string]::IsNullOrEmpty($DestinationDir)) {
    $DestinationDir = Get-Location
} else {
    # Crear el directorio de destino si no existe
    if (-not (Test-Path $DestinationDir -PathType Container)) {
        New-Item -Path $DestinationDir -ItemType Directory -Force | Out-Null
    }
}

# Confirmar la restauración
Write-Host "Se restaurará el backup '$backupDir' en '$DestinationDir'"
$confirmation = Read-Host "¿Desea continuar? (S/N)"

if ($confirmation -ne "S" -and $confirmation -ne "s") {
    Write-Host "Restauración cancelada."
    exit
}

# Restaurar los archivos
Write-Host "Restaurando archivos..."

# Crear directorios si no existen
if (-not (Test-Path "$DestinationDir\frontend" -PathType Container)) {
    New-Item -Path "$DestinationDir\frontend" -ItemType Directory -Force | Out-Null
}

if (-not (Test-Path "$DestinationDir\backend" -PathType Container)) {
    New-Item -Path "$DestinationDir\backend" -ItemType Directory -Force | Out-Null
}

# Copiar archivos
Copy-Item -Path "$backupDir\frontend\*" -Destination "$DestinationDir\frontend" -Recurse -Force
Copy-Item -Path "$backupDir\backend\*" -Destination "$DestinationDir\backend" -Recurse -Force
Copy-Item -Path "$backupDir\package.json" -Destination "$DestinationDir" -Force
Copy-Item -Path "$backupDir\package-lock.json" -Destination "$DestinationDir" -Force
Copy-Item -Path "$backupDir\README.md" -Destination "$DestinationDir" -Force

Write-Host "Restauración completada exitosamente."
Write-Host ""
Write-Host "Para iniciar la aplicación:"
Write-Host "1. Frontend: cd frontend && npm install && npm start"
Write-Host "2. Backend: cd backend && npm install && node index.js"
Write-Host ""
Write-Host "Frontend disponible en: http://localhost:3000"
Write-Host "Backend disponible en: http://localhost:4000"