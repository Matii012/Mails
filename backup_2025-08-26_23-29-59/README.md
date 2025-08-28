# Backend para envío masivo de mails

Este backend utiliza Express y Nodemailer para enviar mails, gestionar etiquetas, segmentar por cobertura y exportar pacientes sin respuesta a XLSX.

## Comandos principales

- Instalar dependencias:
  ```bash
  npm install
  ```
- Iniciar servidor:
  ```bash
  node index.js
  ```

## Configuración

1. Renombra los datos de usuario y contraseña en el archivo `index.js` por tus credenciales de Gmail o SMTP.
2. Asegúrate de permitir el acceso a aplicaciones menos seguras en tu cuenta de correo o utiliza una contraseña de aplicación.

## Endpoints principales

- `POST /api/send-mails` — Envío masivo de mails personalizados
- `POST /api/etiquetas` — Crear nueva etiqueta
- `GET /api/etiquetas` — Obtener etiquetas
- `GET /api/exportar` — Exportar pacientes sin respuesta a XLSX
- `POST /api/pacientes` — Registrar paciente
- `POST /api/responder` — Marcar paciente como respondido
- `GET /api/pacientes?cobertura=...` — Filtrar pacientes por cobertura

---

# Frontend

El frontend está basado en React + TypeScript (PWA). Ejecuta:

```bash
cd frontend
npm start
```

para iniciar la aplicación web.

---

# Notas
- Personaliza los estilos y la lógica en el frontend para una experiencia moderna y atractiva.
- El backend es solo de ejemplo, puedes mejorarlo según tus necesidades.
