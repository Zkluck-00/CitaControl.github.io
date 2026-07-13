import { Component, OnInit, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CitaMedica } from '../../models/paciente.model';
import { AuthService } from '../../services/auth.service';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-patient-history',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './patient-history.component.html',
})
export class PatientHistoryComponent implements OnInit {
  registros!: Signal<CitaMedica[]>;
  mensaje = '';

  constructor(
    private readonly patientService: PatientService,
    private readonly authService: AuthService,
  ) {
    this.registros = this.patientService.registros;
  }

  async ngOnInit(): Promise<void> {
    try {
      await this.patientService.cargarInicial();
    } catch (error) {
      console.warn('No se pudo cargar la API de pacientes.', error);
      this.mensaje = error instanceof Error ? error.message : 'No se pudo cargar la API.';
    }
  }

  esAdmin(): boolean {
    return this.authService.tieneRol(['ADMIN']);
  }

  puedeAtender(): boolean {
    return this.authService.tieneRol(['MEDICO', 'ADMIN']);
  }

  async cambiarEstado(id: number, estado: string): Promise<void> {
    try {
      await this.patientService.cambiarEstado(id, estado);
    } catch (error) {
      this.mensaje = error instanceof Error ? error.message : 'No se pudo actualizar el estado.';
    }
  }

  async eliminar(id: number): Promise<void> {
    const confirmar = confirm('¿Desea eliminar este registro?');
    if (!confirmar) return;
    try {
      await this.patientService.eliminar(id);
    } catch (error) {
      this.mensaje = error instanceof Error ? error.message : 'No se pudo eliminar el registro.';
    }
  }
}
