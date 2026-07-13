import { Component, OnInit, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-recepcion-panel',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './recepcion-panel.component.html',
})
export class RecepcionPanelComponent implements OnInit {
  resumen = computed(() => this.patientService.resumen());
  pendientes = computed(() => this.patientService.registros().filter((item) => item.estado === 'Pendiente').slice(0, 6));
  mensaje = '';

  constructor(private readonly patientService: PatientService) {}

  async ngOnInit(): Promise<void> {
    try {
      await this.patientService.cargarInicial();
    } catch (error) {
      this.mensaje = error instanceof Error ? error.message : 'No se pudo cargar la API.';
    }
  }
}
