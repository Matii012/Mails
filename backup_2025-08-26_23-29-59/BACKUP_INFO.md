# Backup de la Aplicación de Mails

## Información del Backup

- **Fecha y hora del backup:** 2025-08-26 23:29:59
- **Directorio de backup:** backup_2025-08-26_23-29-59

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

## Cambios recientes

- Modificación de colores de texto a tonos más oscuros
- Oscurecimiento de botones en la interfaz

## Instrucciones para restaurar

Para restaurar este backup, copie todos los archivos de este directorio a la ubicación deseada y ejecute:

```
cd frontend
npm install
npm start
```

En otra terminal:

```
cd backend
npm install
node index.js
```