function manejarErrorPostgres(error) {
  if (error.code === '23505') {
    const restriccion = String(error.constraint || '').toLowerCase();
    const detalle = String(error.detail || '').toLowerCase();
    if (restriccion.includes('dni') || detalle.includes('dni')) return 'Ya existe un paciente registrado con ese DNI.';
    if (restriccion.includes('medico') || detalle.includes('medico')) return 'El médico ya tiene una cita registrada en esa fecha y hora.';
    return 'El registro ya existe en la base de datos.';
  }
  if (error.code === '23514') return 'La base de datos rechazó el registro porque no cumple una regla de validación.';
  if (error.code === '22P02') return 'Formato de dato no válido para PostgreSQL.';
  if (error.code === 'ECONNREFUSED') return 'No se pudo conectar con PostgreSQL. Verifique que el servicio esté iniciado.';
  return 'Error interno controlado. Revise los datos e inténtelo nuevamente.';
}

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function errorHandler(error, req, res, next) {
  console.error(error);
  res.status(500).json({ error: manejarErrorPostgres(error) });
}

module.exports = { asyncHandler, errorHandler, manejarErrorPostgres };
