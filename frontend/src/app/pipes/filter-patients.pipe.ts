import { Pipe, PipeTransform } from '@angular/core';
import { CitaMedica } from '../models/paciente.model';

@Pipe({
  name: 'filterPatients',
  standalone: true,
})
export class FilterPatientsPipe implements PipeTransform {
  transform(registros: CitaMedica[], termino: string, estado: string): CitaMedica[] {
    const texto = termino.trim().toLowerCase();

    return registros.filter((registro) => {
      const coincideTexto = !texto || [
        registro.paciente.nombre,
        registro.paciente.dni,
        registro.paciente.correo,
        registro.especialidad,
        registro.medico,
        registro.motivo,
      ].some((valor) => valor.toLowerCase().includes(texto));

      const coincideEstado = !estado || registro.estado === estado;
      return coincideTexto && coincideEstado;
    });
  }
}
