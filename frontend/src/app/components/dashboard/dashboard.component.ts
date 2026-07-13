import { Component, OnInit, computed } from '@angular/core';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  resumen = computed(() => this.patientService.resumen());
  recientes = computed(() => this.patientService.registros().slice(-5).reverse());

  constructor(private readonly patientService: PatientService) {}

  async ngOnInit(): Promise<void> {
    try {
      await this.patientService.cargarInicial();
    } catch (error) {
      console.warn('No se pudo cargar la API de pacientes.', error);
    }
  }
}
