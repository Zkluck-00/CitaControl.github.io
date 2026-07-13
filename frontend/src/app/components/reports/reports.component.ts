import { Component, OnInit, computed } from '@angular/core';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  templateUrl: './reports.component.html',
})
export class ReportsComponent implements OnInit {
  porEspecialidad = computed(() => this.patientService.reportePor('especialidad'));
  porSeguro = computed(() => this.patientService.reportePor('seguro'));
  porEstado = computed(() => this.patientService.reportePor('estado'));
  mensaje = '';

  constructor(private readonly patientService: PatientService) {}

  async ngOnInit(): Promise<void> {
    try {
      await this.patientService.cargarInicial();
    } catch (error) {
      console.warn('No se pudo cargar la API de pacientes.', error);
      this.mensaje = error instanceof Error ? error.message : 'No se pudo cargar la API.';
    }
  }

  descargarJson(): void {
    const contenido = this.patientService.exportarJson();
    const blob = new Blob([contenido], { type: 'application/json' });
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(blob);
    enlace.download = 'pacientes-citacontrol.json';
    enlace.click();
    URL.revokeObjectURL(enlace.href);
  }
}
