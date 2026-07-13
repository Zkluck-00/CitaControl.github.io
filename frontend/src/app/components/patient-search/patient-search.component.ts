import { Component, OnInit, Signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FilterPatientsPipe } from '../../pipes/filter-patients.pipe';
import { PatientService } from '../../services/patient.service';
import { CitaMedica } from '../../models/paciente.model';

@Component({
  selector: 'app-patient-search',
  standalone: true,
  imports: [FormsModule, RouterLink, FilterPatientsPipe],
  templateUrl: './patient-search.component.html',
})
export class PatientSearchComponent implements OnInit {
  termino = '';
  estado = '';
  registros!: Signal<CitaMedica[]>;
  mensaje = '';

  constructor(private readonly patientService: PatientService) {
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
}
