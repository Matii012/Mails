const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');
const XLSX = require('xlsx');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Datos simulados en memoria
let pacientes = [];
let etiquetas = ['General'];

// Configuración de transporte global para Gmail
// Usa variables de entorno para mayor seguridad
const GMAIL_USER = 'matias.macropsicologia@gmail.com';
const GMAIL_PASS = 'jtnmwwovnovahnuq';
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// Endpoint para enviar mails masivos
app.post('/api/send-mails', async (req, res) => {
  const { emails, subject, message, etiqueta, cobertura } = req.body;
  let results = [];
  // Firma HTML a agregar automáticamente
  const firmaHTML = '<br><img width="420" height="268" src="https://ci3.googleusercontent.com/mail-sig/AIorK4xtRAiMk0cLJMT5ODGU71EuEC569eP5YBH1ECq-Z1uscAtR60g3ZFXToppbI3_x-79ZMXa_s0A" class="CToWUd a6T" data-bit="iit" tabindex="0">';
  for (let email of emails) {
    try {
      await transporter.sendMail({
        from: GMAIL_USER,
        to: email,
        subject,
        html: message + firmaHTML
      });
      results.push({ email, status: 'enviado' });
    } catch (err) {
      results.push({ email, status: 'error', error: err.message });
    }
  }
  res.json({ results });
});

// Endpoint para crear nueva etiqueta
app.post('/api/etiquetas', (req, res) => {
  const { etiqueta } = req.body;
  if (!etiquetas.includes(etiqueta)) {
    etiquetas.push(etiqueta);
  }
  res.json({ etiquetas });
});

// Endpoint para obtener etiquetas
app.get('/api/etiquetas', (req, res) => {
  res.json({ etiquetas });
});

// Endpoint para exportar pacientes sin respuesta a XLSX
app.get('/api/exportar', (req, res) => {
  const sinRespuesta = pacientes.filter(p => !p.respuesta);
  const ws = XLSX.utils.json_to_sheet(sinRespuesta);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'PacientesSinRespuesta');
  const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  res.setHeader('Content-Disposition', 'attachment; filename="sin_respuesta.xlsx"');
  res.type('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.send(buffer);
});

// Endpoint para registrar pacientes y su cobertura
app.post('/api/pacientes', (req, res) => {
  const { nombre, email, cobertura, etiqueta } = req.body;
  pacientes.push({ nombre, email, cobertura, etiqueta, respuesta: false });
  res.json({ pacientes });
});

// Endpoint para marcar respuesta de paciente
app.post('/api/responder', (req, res) => {
  const { email } = req.body;
  pacientes = pacientes.map(p => p.email === email ? { ...p, respuesta: true } : p);
  res.json({ pacientes });
});

// Endpoint para filtrar por cobertura
app.get('/api/pacientes', (req, res) => {
  const { cobertura } = req.query;
  const filtrados = cobertura ? pacientes.filter(p => p.cobertura === cobertura) : pacientes;
  res.json({ pacientes: filtrados });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor backend escuchando en puerto ${PORT}`));
