export interface Paciente {
  nombre: string;
  dni: string;
  edad: number;
  genero: string;
  telefono: string;
  correo: string;
  tipoSangre: string;
  seguro: string;
  alergias: string;
  antecedentes: string;
  contactoEmergencia: string;
  telefonoEmergencia: string;
}

export interface CitaMedica {
  id: number;
  paciente: Paciente;
  especialidad: string;
  medico: string;
  fecha: string;
  hora: string;
  prioridad: 'Normal' | 'Preferente' | 'Urgente' | string;
  estado: 'Pendiente' | 'Confirmada' | 'En atención' | 'Atendida' | 'Cancelada' | string;
  motivo: string;
  creadoEn: string;
  actualizadoEn?: string;
}

export interface ResumenPacientes {
  total: number;
  pendientes: number;
  urgentes: number;
  atendidos: number;
}

export interface ReporteItem {
  nombre: string;
  cantidad: number;
}
