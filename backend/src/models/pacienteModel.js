const pool = require('../config/db');
const { mapearFila } = require('../utils/validaciones');

const SELECT_PACIENTE = `
  SELECT
    id, nombre, dni, edad, genero, telefono, correo, tipo_sangre, seguro_medico,
    prioridad, estado, alergias, antecedentes, especialidad, medico, fecha, hora,
    contacto_emergencia, telefono_emergencia, observaciones,
    NULL::timestamptz AS creado_en,
    NULL::timestamptz AS actualizado_en
  FROM pacientes`;

async function listar({ q = '', estado = '' } = {}) {
  const termino = String(q || '').toLowerCase().trim();
  const estadoFiltro = String(estado || '').trim();
  const valores = [];
  const filtros = [];

  if (termino) {
    valores.push(`%${termino}%`);
    filtros.push(`(
      LOWER(nombre) LIKE $${valores.length} OR dni LIKE $${valores.length} OR LOWER(correo) LIKE $${valores.length}
      OR telefono LIKE $${valores.length} OR LOWER(especialidad) LIKE $${valores.length}
      OR LOWER(medico) LIKE $${valores.length} OR LOWER(observaciones) LIKE $${valores.length}
      OR LOWER(seguro_medico) LIKE $${valores.length}
    )`);
  }

  if (estadoFiltro) {
    valores.push(estadoFiltro);
    filtros.push(`estado = $${valores.length}`);
  }

  const where = filtros.length ? `WHERE ${filtros.join(' AND ')}` : '';
  const { rows } = await pool.query(`${SELECT_PACIENTE} ${where} ORDER BY fecha ASC, hora ASC, id DESC`, valores);
  return rows.map(mapearFila);
}

async function obtenerPorId(id) {
  const { rows } = await pool.query(`${SELECT_PACIENTE} WHERE id = $1`, [id]);
  return rows.length ? mapearFila(rows[0]) : null;
}

async function crear(data) {
  const sql = `
    INSERT INTO pacientes (
      nombre, dni, edad, genero, telefono, correo, tipo_sangre, seguro_medico, prioridad, estado,
      alergias, antecedentes, especialidad, medico, fecha, hora, contacto_emergencia,
      telefono_emergencia, observaciones
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19
    ) RETURNING *`;
  const valores = [
    data.nombre, data.dni, data.edad, data.genero, data.telefono, data.correo, data.tipo_sangre,
    data.seguro_medico, data.prioridad, data.estado, data.alergias, data.antecedentes,
    data.especialidad, data.medico, data.fecha, data.hora, data.contacto_emergencia,
    data.telefono_emergencia, data.observaciones,
  ];
  const { rows } = await pool.query(sql, valores);
  return mapearFila(rows[0]);
}

async function actualizar(id, data) {
  const sql = `
    UPDATE pacientes SET
      nombre=$1, dni=$2, edad=$3, genero=$4, telefono=$5, correo=$6, tipo_sangre=$7,
      seguro_medico=$8, prioridad=$9, estado=$10, alergias=$11, antecedentes=$12,
      especialidad=$13, medico=$14, fecha=$15, hora=$16, contacto_emergencia=$17,
      telefono_emergencia=$18, observaciones=$19
    WHERE id=$20 RETURNING *`;
  const valores = [
    data.nombre, data.dni, data.edad, data.genero, data.telefono, data.correo, data.tipo_sangre,
    data.seguro_medico, data.prioridad, data.estado, data.alergias, data.antecedentes,
    data.especialidad, data.medico, data.fecha, data.hora, data.contacto_emergencia,
    data.telefono_emergencia, data.observaciones, id,
  ];
  const { rows } = await pool.query(sql, valores);
  return rows.length ? mapearFila(rows[0]) : null;
}

async function cambiarEstado(id, estado) {
  const { rows } = await pool.query('UPDATE pacientes SET estado=$1 WHERE id=$2 RETURNING *', [estado, id]);
  return rows.length ? mapearFila(rows[0]) : null;
}

async function eliminar(id) {
  const resultado = await pool.query('DELETE FROM pacientes WHERE id=$1', [id]);
  return resultado.rowCount > 0;
}

module.exports = { listar, obtenerPorId, crear, actualizar, cambiarEstado, eliminar };
