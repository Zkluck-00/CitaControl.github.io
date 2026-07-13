import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CitaMedica, ReporteItem, ResumenPacientes } from '../models/paciente.model';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly apiUrl = 'http://localhost:3000/api/pacientes';
  private readonly registrosSignal = signal<CitaMedica[]>([]);

  readonly registros = this.registrosSignal.asReadonly();

  readonly medicosPorEspecialidad = new Map<string, string[]>([
    ['Medicina General', ['Dra. Ana Salazar', 'Dr. Carlos Medina']],
    ['Pediatría', ['Dra. Lucía Paredes', 'Dr. Mario Chávez']],
    ['Psicología', ['Lic. Valeria Rojas', 'Lic. Diego Flores']],
    ['Odontología', ['Dra. Karla Benites', 'Dr. Renato Campos']],
    ['Cardiología', ['Dr. Fernando Torres', 'Dra. Patricia Ruiz']],
    ['Ginecología', ['Dra. Elena Sánchez', 'Dra. Camila Vera']],
    ['Dermatología', ['Dr. Joaquín Silva', 'Dra. Mónica Guerra']],
  ]);

  constructor(private readonly http: HttpClient) {}

  async listar(): Promise<CitaMedica[]> {
    try {
      const registros = await firstValueFrom(this.http.get<CitaMedica[]>(this.apiUrl));
      this.registrosSignal.set([...registros]);
      return registros;
    } catch (error) {
      throw new Error(this.obtenerMensajeError(error));
    }
  }

  async cargarInicial(): Promise<void> {
    await this.listar();
  }

  async obtener(id: number): Promise<CitaMedica> {
    try {
      return await firstValueFrom(this.http.get<CitaMedica>(`${this.apiUrl}/${id}`));
    } catch (error) {
      throw new Error(this.obtenerMensajeError(error));
    }
  }

  async crear(registro: Omit<CitaMedica, 'id' | 'creadoEn' | 'actualizadoEn'>): Promise<void> {
    try {
      await firstValueFrom(this.http.post<CitaMedica>(this.apiUrl, registro));
      await this.listar();
    } catch (error) {
      throw new Error(this.obtenerMensajeError(error));
    }
  }

  async agregar(registro: Omit<CitaMedica, 'id' | 'creadoEn' | 'actualizadoEn'>): Promise<void> {
    await this.crear(registro);
  }

  async actualizar(id: number, registro: Omit<CitaMedica, 'id' | 'creadoEn' | 'actualizadoEn'>): Promise<void> {
    try {
      await firstValueFrom(this.http.put<CitaMedica>(`${this.apiUrl}/${id}`, registro));
      await this.listar();
    } catch (error) {
      throw new Error(this.obtenerMensajeError(error));
    }
  }

  async eliminar(id: number): Promise<void> {
    try {
      await firstValueFrom(this.http.delete<void>(`${this.apiUrl}/${id}`));
      await this.listar();
    } catch (error) {
      throw new Error(this.obtenerMensajeError(error));
    }
  }

  async cambiarEstado(id: number, estado: string): Promise<void> {
    try {
      await firstValueFrom(this.http.patch<CitaMedica>(`${this.apiUrl}/${id}/estado`, { estado }));
      await this.listar();
    } catch (error) {
      throw new Error(this.obtenerMensajeError(error));
    }
  }

  obtenerEspecialidades(): string[] {
    return Array.from(this.medicosPorEspecialidad.keys());
  }

  obtenerMedicos(especialidad: string): string[] {
    return this.medicosPorEspecialidad.get(especialidad) ?? [];
  }

  buscar(termino: string, estado: string): CitaMedica[] {
    const texto = termino.trim().toLowerCase();
    return this.registrosSignal().filter((registro) => {
      const coincideTexto = !texto || [
        registro.paciente.nombre,
        registro.paciente.dni,
        registro.paciente.correo,
        registro.paciente.telefono,
        registro.especialidad,
        registro.medico,
        registro.motivo,
        registro.paciente.seguro,
      ].some((valor) => valor.toLowerCase().includes(texto));
      const coincideEstado = !estado || registro.estado === estado;
      return coincideTexto && coincideEstado;
    });
  }

  existeDni(dni: string, idIgnorado?: number): boolean {
    return this.registrosSignal().some((registro) => registro.paciente.dni === dni && registro.id !== idIgnorado);
  }

  existeChoqueHorario(medico: string, fecha: string, hora: string, idIgnorado?: number): boolean {
    return this.registrosSignal().some((registro) =>
      registro.medico === medico && registro.fecha === fecha && registro.hora === hora && registro.estado !== 'Cancelada' && registro.id !== idIgnorado,
    );
  }

  obtenerPorId(id: number): CitaMedica | undefined {
    return this.registrosSignal().find((registro) => registro.id === id);
  }

  resumen(): ResumenPacientes {
    const registros = this.registrosSignal();
    return {
      total: registros.length,
      pendientes: registros.filter((item) => item.estado === 'Pendiente').length,
      urgentes: registros.filter((item) => item.prioridad === 'Urgente').length,
      atendidos: registros.filter((item) => item.estado === 'Atendida').length,
    };
  }

  reportePor(campo: 'especialidad' | 'seguro' | 'estado'): ReporteItem[] {
    const conteo = new Map<string, number>();
    this.registrosSignal().forEach((registro) => {
      const clave = campo === 'seguro' ? registro.paciente.seguro : registro[campo];
      conteo.set(clave, (conteo.get(clave) ?? 0) + 1);
    });
    return Array.from(conteo.entries()).map(([nombre, cantidad]) => ({ nombre, cantidad }));
  }

  exportarJson(): string {
    return JSON.stringify(this.registrosSignal(), null, 2);
  }

  calcularCodigoPrioridad(prioridad: string): number {
    const base = prioridad === 'Urgente' ? 4 : prioridad === 'Preferente' ? 2 : 1;
    return base << 1;
  }

  private obtenerMensajeError(error: unknown): string {
    const posible = error as { error?: { error?: string }, message?: string };
    return posible.error?.error || posible.message || 'No se pudo procesar la operación. Revise la API y los datos ingresados.';
  }
}
