const pacienteModel = require('../models/pacienteModel');
const { estados } = require('../data/catalogos');
const { validarFormatoId, validarRegistro, limpiarRegistro } = require('../utils/validaciones');

async function listar(req, res) {
  const registros = await pacienteModel.listar({ q: req.query.q, estado: req.query.estado });
  res.status(200).json(registros);
}

async function obtener(req, res) {
  const id = validarFormatoId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID no válido.' });
  const registro = await pacienteModel.obtenerPorId(id);
  if (!registro) return res.status(404).json({ error: 'Registro no encontrado.' });
  return res.status(200).json(registro);
}

async function crear(req, res) {
  const errores = validarRegistro(req.body);
  if (errores.length) return res.status(400).json({ error: errores.join(' ') });
  const registro = await pacienteModel.crear(limpiarRegistro(req.body));
  return res.status(201).json(registro);
}

async function actualizar(req, res) {
  const id = validarFormatoId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID no válido.' });
  const errores = validarRegistro(req.body);
  if (errores.length) return res.status(400).json({ error: errores.join(' ') });
  const registro = await pacienteModel.actualizar(id, limpiarRegistro(req.body));
  if (!registro) return res.status(404).json({ error: 'Registro no encontrado.' });
  return res.status(200).json(registro);
}

async function cambiarEstado(req, res) {
  const id = validarFormatoId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID no válido.' });
  const estado = String(req.body.estado || '').trim();
  if (!estados.includes(estado)) return res.status(400).json({ error: 'Estado no válido.' });
  const registro = await pacienteModel.cambiarEstado(id, estado);
  if (!registro) return res.status(404).json({ error: 'Registro no encontrado.' });
  return res.status(200).json(registro);
}

async function eliminar(req, res) {
  const id = validarFormatoId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID no válido.' });
  const eliminado = await pacienteModel.eliminar(id);
  if (!eliminado) return res.status(404).json({ error: 'Registro no encontrado.' });
  return res.status(204).send();
}

module.exports = { listar, obtener, crear, actualizar, cambiarEstado, eliminar };
