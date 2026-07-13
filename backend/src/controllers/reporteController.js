const pool = require('../config/db');

async function resumen(req, res) {
  const resumenBase = await pool.query(`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE estado='Pendiente')::int AS pendientes,
      COUNT(*) FILTER (WHERE prioridad='Urgente')::int AS urgentes,
      COUNT(*) FILTER (WHERE estado='Atendida')::int AS atendidos
    FROM pacientes`);

  const agruparPor = async (columna) => {
    const columnas = { especialidad: 'especialidad', seguro: 'seguro_medico', estado: 'estado' };
    const campo = columnas[columna];
    const { rows } = await pool.query(`SELECT ${campo} AS nombre, COUNT(*)::int AS cantidad FROM pacientes GROUP BY ${campo} ORDER BY cantidad DESC, nombre ASC`);
    return rows;
  };

  res.status(200).json({
    total: resumenBase.rows[0].total,
    pendientes: resumenBase.rows[0].pendientes,
    urgentes: resumenBase.rows[0].urgentes,
    atendidos: resumenBase.rows[0].atendidos,
    porEspecialidad: await agruparPor('especialidad'),
    porSeguro: await agruparPor('seguro'),
    porEstado: await agruparPor('estado'),
  });
}

module.exports = { resumen };
