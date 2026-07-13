const medicosPorEspecialidad = new Map([
  ['Medicina General', ['Dra. Ana Salazar', 'Dr. Carlos Medina']],
  ['Pediatría', ['Dra. Lucía Paredes', 'Dr. Mario Chávez']],
  ['Psicología', ['Lic. Valeria Rojas', 'Lic. Diego Flores']],
  ['Odontología', ['Dra. Karla Benites', 'Dr. Renato Campos']],
  ['Cardiología', ['Dr. Fernando Torres', 'Dra. Patricia Ruiz']],
  ['Ginecología', ['Dra. Elena Sánchez', 'Dra. Camila Vera']],
  ['Dermatología', ['Dr. Joaquín Silva', 'Dra. Mónica Guerra']],
]);

const estados = ['Pendiente', 'Confirmada', 'En atención', 'Atendida', 'Cancelada'];
const prioridades = ['Normal', 'Preferente', 'Urgente'];
const tiposSangre = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const seguros = ['SIS', 'EsSalud', 'Privado', 'Sin seguro'];

module.exports = { medicosPorEspecialidad, estados, prioridades, tiposSangre, seguros };
