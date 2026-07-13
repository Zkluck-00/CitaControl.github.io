import { Component, OnInit, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-medico-panel',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './medico-panel.component.html',
})
export class MedicoPanelComponent implements OnInit {
  mensaje = '';
  pacientesPorAtender = computed(() => this.patientService.registros().filter((item) => ['Pendiente', 'Confirmada', 'En atención'].includes(item.estado)));
  atendidos = computed(() => this.patientService.registros().filter((item) => item.estado === 'Atendida').length);

  constructor(private readonly patientService: PatientService) {}

  async ngOnInit(): Promise<void> {
    try {
      await this.patientService.cargarInicial();
    } catch (error) {
      this.mensaje = error instanceof Error ? error.message : 'No se pudo cargar la API.';
    }
  }

  async cambiarEstado(id: number, estado: string): Promise<void> {
    this.mensaje = '';
    try {
      await this.patientService.cambiarEstado(id, estado);
    } catch (error) {
      this.mensaje = error instanceof Error ? error.message : 'No se pudo actualizar el estado del paciente.';
    }
  }
}
