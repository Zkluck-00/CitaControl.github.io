import { Component, OnInit, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './admin-panel.component.html',
})
export class AdminPanelComponent implements OnInit {
  resumen = computed(() => this.patientService.resumen());
  porEspecialidad = computed(() => this.patientService.reportePor('especialidad'));
  mensaje = '';

  readonly roles = [
    { nombre: 'Recepción', acceso: 'Registrar pacientes, buscar registros y actualizar datos de admisión.' },
    { nombre: 'Médico', acceso: 'Revisar historial, atender pacientes y cambiar estados clínicos.' },
    { nombre: 'Administrador', acceso: 'Ver reportes, controlar indicadores y acceder a todos los módulos.' },
  ];

  constructor(private readonly patientService: PatientService) {}

  async ngOnInit(): Promise<void> {
    try {
      await this.patientService.cargarInicial();
    } catch (error) {
      this.mensaje = error instanceof Error ? error.message : 'No se pudo cargar la API.';
    }
  }
}
