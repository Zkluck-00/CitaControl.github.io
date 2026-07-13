const { medicosPorEspecialidad, estados, prioridades, tiposSangre, seguros } = require('../data/catalogos');

const LIMITES = Object.freeze({
  nombre: 60,
  dni: 8,
  telefono: 9,
  correo: 80,
  alergias: 80,
  antecedentes: 120,
  contactoEmergencia: 60,
  telefonoEmergencia: 9,
  motivo: 300,
});

function hoyLocalISO() {
  const ahora = new Date();
  const offset = ahora.getTimezoneOffset();
  return new Date(ahora.getTime() - offset * 60000).toISOString().split('T')[0];
}

function normalizarTexto(texto) {
  return String(texto || '').trim().replace(/\s+/g, ' ').toUpperCase();
}

function validarFormatoId(id) {
  const numero = Number(id);
  return Number.isInteger(numero) && numero > 0 ? numero : null;
}

function validarRegistro(registro) {
  const errores = [];
  const regexNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?: [A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/;
  const regexDni = /^\d{8}$/;
  const regexTelefono = /^9\d{8}$/;
  const regexCorreoGmail = /^[a-z0-9._-]{5,70}@gmail\.com$/;
  const regexTextoMedico = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 .,;:\-()/]+$/;

  if (!registro || typeof registro !== 'object') return ['El registro enviado no tiene formato válido.'];

  const paciente = registro.paciente || {};
  const camposObligatorios = [
    ['nombre', paciente.nombre], ['dni', paciente.dni], ['edad', paciente.edad], ['genero', paciente.genero],
    ['telefono', paciente.telefono], ['correo', paciente.correo], ['tipoSangre', paciente.tipoSangre], ['seguro', paciente.seguro],
    ['contactoEmergencia', paciente.contactoEmergencia], ['telefonoEmergencia', paciente.telefonoEmergencia],
    ['especialidad', registro.especialidad], ['medico', registro.medico], ['fecha', registro.fecha], ['hora', registro.hora],
    ['prioridad', registro.prioridad], ['estado', registro.estado], ['motivo', registro.motivo],
  ];

  camposObligatorios.forEach(([campo, valor]) => {
    if (valor === undefined || valor === null || String(valor).trim() === '') errores.push(`El campo ${campo} es obligatorio.`);
  });

  const nombre = String(paciente.nombre || '').trim().replace(/\s+/g, ' ');
  const contacto = String(paciente.contactoEmergencia || '').trim().replace(/\s+/g, ' ');
  const alergias = String(paciente.alergias || 'Ninguna').trim();
  const antecedentes = String(paciente.antecedentes || 'Ninguno').trim();
  const motivo = String(registro.motivo || '').trim();
  const correo = String(paciente.correo || '').trim().toLowerCase();

  if (nombre && (nombre.length < 3 || nombre.length > LIMITES.nombre || !regexNombre.test(nombre))) {
    errores.push(`El nombre debe tener entre 3 y ${LIMITES.nombre} caracteres y solo letras/espacios.`);
  }
  if (contacto && (contacto.length < 3 || contacto.length > LIMITES.contactoEmergencia || !regexNombre.test(contacto))) {
    errores.push(`El contacto de emergencia debe tener entre 3 y ${LIMITES.contactoEmergencia} caracteres y solo letras/espacios.`);
  }
  if (paciente.dni && !regexDni.test(String(paciente.dni))) errores.push('El DNI debe contener exactamente 8 números.');
  if (paciente.telefono && !regexTelefono.test(String(paciente.telefono))) errores.push('El teléfono debe tener exactamente 9 dígitos y empezar con 9.');
  if (paciente.telefonoEmergencia && !regexTelefono.test(String(paciente.telefonoEmergencia))) errores.push('El teléfono de emergencia debe tener exactamente 9 dígitos y empezar con 9.');
  if (correo && (correo.length > LIMITES.correo || !regexCorreoGmail.test(correo))) errores.push(`El correo debe ser Gmail, terminar en @gmail.com y tener máximo ${LIMITES.correo} caracteres.`);

  const edad = Number(paciente.edad);
  if (!Number.isInteger(edad) || edad < 1 || edad > 120) errores.push('La edad debe ser un número entero entre 1 y 120.');

  [
    ['alergias', alergias, LIMITES.alergias],
    ['antecedentes', antecedentes, LIMITES.antecedentes],
    ['motivo/observaciones', motivo, LIMITES.motivo],
  ].forEach(([nombreCampo, valor, limite]) => {
    if (String(valor).length > Number(limite)) errores.push(`El campo ${nombreCampo} no debe superar ${limite} caracteres.`);
    if (String(valor) && !regexTextoMedico.test(String(valor))) errores.push(`El campo ${nombreCampo} no acepta símbolos como ?, @, #, $, %, &, *, < o >.`);
  });
  if (motivo && motivo.length < 10) errores.push('El motivo debe tener mínimo 10 caracteres.');

  if (registro.fecha && registro.fecha < hoyLocalISO()) errores.push('La fecha de cita no puede ser pasada.');
  if (registro.hora && (registro.hora < '07:00' || registro.hora > '20:00')) errores.push('La hora debe estar dentro del horario de atención: 07:00 a 20:00.');
  if (registro.fecha && registro.hora) {
    const fechaHora = new Date(`${registro.fecha}T${registro.hora}:00`);
    if (Number.isNaN(fechaHora.getTime())) errores.push('La fecha u hora no tiene formato válido.');
    if (registro.fecha === hoyLocalISO() && fechaHora <= new Date()) errores.push('No se puede registrar una cita en una hora que ya pasó.');
  }

  if (registro.especialidad && !medicosPorEspecialidad.has(registro.especialidad)) errores.push('La especialidad seleccionada no existe.');
  if (registro.especialidad && registro.medico && !medicosPorEspecialidad.get(registro.especialidad)?.includes(registro.medico)) errores.push('El médico no pertenece a la especialidad seleccionada.');
  if (registro.estado && !estados.includes(registro.estado)) errores.push('El estado no es válido.');
  if (registro.prioridad && !prioridades.includes(registro.prioridad)) errores.push('La prioridad no es válida.');
  if (paciente.tipoSangre && !tiposSangre.includes(paciente.tipoSangre)) errores.push('El tipo de sangre no es válido.');
  if (paciente.seguro && !seguros.includes(paciente.seguro)) errores.push('El seguro médico no es válido.');

  return errores;
}

function limpiarRegistro(registro) {
  return {
    nombre: normalizarTexto(registro.paciente.nombre),
    dni: String(registro.paciente.dni).replace(/\D/g, '').slice(0, LIMITES.dni),
    edad: Number(registro.paciente.edad),
    genero: String(registro.paciente.genero).trim(),
    telefono: String(registro.paciente.telefono).replace(/\D/g, '').slice(0, LIMITES.telefono),
    correo: String(registro.paciente.correo).trim().toLowerCase().slice(0, LIMITES.correo),
    tipo_sangre: String(registro.paciente.tipoSangre).trim(),
    seguro_medico: String(registro.paciente.seguro).trim(),
    alergias: normalizarTexto(registro.paciente.alergias || 'NINGUNA').slice(0, LIMITES.alergias),
    antecedentes: normalizarTexto(registro.paciente.antecedentes || 'NINGUNO').slice(0, LIMITES.antecedentes),
    contacto_emergencia: normalizarTexto(registro.paciente.contactoEmergencia).slice(0, LIMITES.contactoEmergencia),
    telefono_emergencia: String(registro.paciente.telefonoEmergencia).replace(/\D/g, '').slice(0, LIMITES.telefonoEmergencia),
    especialidad: String(registro.especialidad).trim(),
    medico: String(registro.medico).trim(),
    fecha: String(registro.fecha).trim(),
    hora: String(registro.hora).trim(),
    prioridad: String(registro.prioridad).trim(),
    estado: String(registro.estado).trim(),
    observaciones: normalizarTexto(registro.motivo).slice(0, LIMITES.motivo),
  };
}

function mapearFila(row) {
  return {
    id: row.id,
    paciente: {
      nombre: row.nombre,
      dni: row.dni,
      edad: Number(row.edad),
      genero: row.genero,
      telefono: row.telefono,
      correo: row.correo,
      tipoSangre: row.tipo_sangre,
      seguro: row.seguro_medico ?? row.seguro,
      alergias: row.alergias,
      antecedentes: row.antecedentes,
      contactoEmergencia: row.contacto_emergencia,
      telefonoEmergencia: row.telefono_emergencia,
    },
    especialidad: row.especialidad,
    medico: row.medico,
    fecha: row.fecha instanceof Date ? row.fecha.toISOString().split('T')[0] : String(row.fecha),
    hora: String(row.hora).slice(0, 5),
    prioridad: row.prioridad,
    estado: row.estado,
    motivo: row.observaciones ?? row.motivo,
    creadoEn: row.creado_en instanceof Date ? row.creado_en.toISOString() : (row.creado_en || ''),
    actualizadoEn: row.actualizado_en instanceof Date ? row.actualizado_en.toISOString() : (row.actualizado_en || ''),
  };
}

module.exports = { hoyLocalISO, validarFormatoId, validarRegistro, limpiarRegistro, mapearFila, LIMITES };
