const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const pacienteRoutes = require('./routes/paciente.routes');
const reporteRoutes = require('./routes/reporte.routes');
const authRoutes = require('./routes/auth.routes');
const { errorHandler, asyncHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:4200' }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/salud', asyncHandler(async (req, res) => {
  await pool.query('SELECT 1');
  res.status(200).json({ ok: true, mensaje: 'API CitaControl conectada a PostgreSQL' });
}));

app.use('/api/auth', authRoutes);
app.use('/api/pacientes', pacienteRoutes);
app.use('/api/reportes', reporteRoutes);

app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada.' }));
app.use(errorHandler);

module.exports = app;
