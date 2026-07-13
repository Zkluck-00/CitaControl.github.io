import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { CitaMedica } from '../../models/paciente.model';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './patient-form.component.html',
})
export class PatientFormComponent implements OnInit {
  idEdicion?: number;
  mensaje = '';
  guardando = false;
  intentadoGuardar = false;
  fechaMinima = new Date().toISOString().split('T')[0];
  especialidades: string[] = [];
  medicosDisponibles: string[] = [];

  readonly limites = {
    nombre: 60,
    dni: 8,
    edad: 3,
    telefono: 9,
    correo: 80,
    alergias: 80,
    antecedentes: 120,
    contactoEmergencia: 60,
    telefonoEmergencia: 9,
    motivo: 300,
  };

  form = this.formularioVacio();
  errores: Record<string, string> = {};

  constructor(
    private readonly patientService: PatientService,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
  ) {}

  async ngOnInit(): Promise<void> {
    this.especialidades = this.patientService.obtenerEspecialidades();
    try {
      await this.patientService.cargarInicial();
    } catch (error) {
      this.mensaje = error instanceof Error ? error.message : 'No se pudo cargar la API de pacientes.';
    }

    const parametro = this.route.snapshot.paramMap.get('id');
    const id = Number(parametro);
    if (parametro && parametro !== 'nuevo' && Number.isInteger(id) && id > 0) {
      try {
        const registro = await this.patientService.obtener(id);
        this.idEdicion = id;
        this.cargarRegistro(registro);
      } catch (error) {
        this.mensaje = error instanceof Error ? error.message : 'No se encontró el registro solicitado.';
      }
    }
  }

  actualizarMedicos(): void {
    this.medicosDisponibles = this.patientService.obtenerMedicos(this.form.especialidad);
    if (!this.medicosDisponibles.includes(this.form.medico)) this.form.medico = '';
    this.validarEnVivo();
  }

  sanitizarCampo(campo: keyof typeof this.form, valorCrudo: unknown = this.form[campo]): void {
    const valor = String(valorCrudo ?? '');

    if (campo === 'dni') {
      this.form.dni = this.soloNumeros(valor, this.limites.dni);
    }

    if (campo === 'edad') {
      const edadLimpia = this.soloNumeros(valor, this.limites.edad);
      this.form.edad = edadLimpia ? Number(edadLimpia) : 0;
    }

    if (campo === 'telefono') {
      this.form.telefono = this.soloNumeros(valor, this.limites.telefono);
    }

    if (campo === 'telefonoEmergencia') {
      this.form.telefonoEmergencia = this.soloNumeros(valor, this.limites.telefonoEmergencia);
    }

    if (campo === 'nombre') {
      this.form.nombre = this.soloLetras(valor, this.limites.nombre);
    }

    if (campo === 'contactoEmergencia') {
      this.form.contactoEmergencia = this.soloLetras(valor, this.limites.contactoEmergencia);
    }

    if (campo === 'correo') {
      this.form.correo = this.sanitizarCorreo(valor, this.limites.correo);
    }

    if (campo === 'alergias') {
      this.form.alergias = this.textoMedico(valor, this.limites.alergias);
    }

    if (campo === 'antecedentes') {
      this.form.antecedentes = this.textoMedico(valor, this.limites.antecedentes);
    }

    if (campo === 'motivo') {
      this.form.motivo = this.textoMedico(valor, this.limites.motivo);
    }

    this.validarEnVivo();
  }

  validarEnVivo(): void {
    if (!this.intentadoGuardar) return;
    this.errores = this.obtenerErrores();
  }

  async guardar(): Promise<void> {
    this.intentadoGuardar = true;
    this.mensaje = '';
    this.errores = this.obtenerErrores();

    const primerError = Object.values(this.errores)[0];
    if (primerError) {
      this.mensaje = primerError;
      return;
    }

    this.guardando = true;
    try {
      const registro = this.construirRegistro();
      if (this.idEdicion) {
        await this.patientService.actualizar(this.idEdicion, registro);
      } else {
        await this.patientService.agregar(registro);
      }
      await this.router.navigate(['/lista']);
    } catch (error) {
      this.mensaje = error instanceof Error ? error.message : 'Ocurrió un error controlado al guardar.';
    } finally {
      this.guardando = false;
    }
  }

  limpiar(): void {
    this.form = this.formularioVacio();
    this.medicosDisponibles = [];
    this.mensaje = '';
    this.errores = {};
    this.intentadoGuardar = false;
  }

  private formularioVacio() {
    return {
      nombre: '', dni: '', edad: 0, genero: '', telefono: '', correo: '', tipoSangre: '', seguro: '', prioridad: '',
      alergias: '', antecedentes: '', especialidad: '', medico: '', fecha: '', hora: '', contactoEmergencia: '',
      telefonoEmergencia: '', motivo: '', estado: 'Pendiente',
    };
  }

  private cargarRegistro(registro: CitaMedica): void {
    this.form = {
      nombre: registro.paciente.nombre,
      dni: registro.paciente.dni,
      edad: registro.paciente.edad,
      genero: registro.paciente.genero,
      telefono: registro.paciente.telefono,
      correo: registro.paciente.correo,
      tipoSangre: registro.paciente.tipoSangre,
      seguro: registro.paciente.seguro,
      prioridad: registro.prioridad,
      alergias: registro.paciente.alergias,
      antecedentes: registro.paciente.antecedentes,
      especialidad: registro.especialidad,
      medico: registro.medico,
      fecha: registro.fecha,
      hora: registro.hora,
      contactoEmergencia: registro.paciente.contactoEmergencia,
      telefonoEmergencia: registro.paciente.telefonoEmergencia,
      motivo: registro.motivo,
      estado: registro.estado,
    };
    this.actualizarMedicos();
    this.form.medico = registro.medico;
  }

  private construirRegistro(): Omit<CitaMedica, 'id' | 'creadoEn' | 'actualizadoEn'> {
    return {
      paciente: {
        nombre: this.normalizar(this.form.nombre),
        dni: this.form.dni.trim(),
        edad: Number(this.form.edad),
        genero: this.form.genero,
        telefono: this.form.telefono.trim(),
        correo: this.form.correo.trim().toLowerCase(),
        tipoSangre: this.form.tipoSangre,
        seguro: this.form.seguro,
        alergias: this.normalizar(this.form.alergias || 'Ninguna'),
        antecedentes: this.normalizar(this.form.antecedentes || 'Ninguno'),
        contactoEmergencia: this.normalizar(this.form.contactoEmergencia),
        telefonoEmergencia: this.form.telefonoEmergencia.trim(),
      },
      especialidad: this.form.especialidad,
      medico: this.form.medico,
      fecha: this.form.fecha,
      hora: this.form.hora,
      prioridad: this.form.prioridad,
      estado: this.form.estado,
      motivo: this.normalizar(this.form.motivo),
    };
  }

  private obtenerErrores(): Record<string, string> {
    const errores: Record<string, string> = {};
    const regexNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?: [A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/;
    const regexDni = /^\d{8}$/;
    const regexTelefono = /^9\d{8}$/;
    const regexCorreoGmail = /^[a-z0-9._-]{5,70}@gmail\.com$/;
    const regexTextoMedico = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 .,;:\-()/]+$/;
    const camposTexto = ['alergias', 'antecedentes', 'motivo'] as const;

    const requerido = (campo: string, valor: unknown, mensaje: string) => {
      if (valor === undefined || valor === null || String(valor).trim() === '') errores[campo] = mensaje;
    };

    requerido('nombre', this.form.nombre, 'Ingrese el nombre completo del paciente.');
    requerido('dni', this.form.dni, 'Ingrese el DNI del paciente.');
    requerido('edad', this.form.edad, 'Ingrese la edad del paciente.');
    requerido('genero', this.form.genero, 'Seleccione el género.');
    requerido('telefono', this.form.telefono, 'Ingrese el teléfono del paciente.');
    requerido('correo', this.form.correo, 'Ingrese el correo electrónico.');
    requerido('tipoSangre', this.form.tipoSangre, 'Seleccione el tipo de sangre.');
    requerido('seguro', this.form.seguro, 'Seleccione el seguro médico.');
    requerido('prioridad', this.form.prioridad, 'Seleccione la prioridad.');
    requerido('estado', this.form.estado, 'Seleccione el estado.');
    requerido('especialidad', this.form.especialidad, 'Seleccione la especialidad.');
    requerido('medico', this.form.medico, 'Seleccione el médico.');
    requerido('fecha', this.form.fecha, 'Seleccione la fecha de la cita.');
    requerido('hora', this.form.hora, 'Seleccione la hora de la cita.');
    requerido('contactoEmergencia', this.form.contactoEmergencia, 'Ingrese el contacto de emergencia.');
    requerido('telefonoEmergencia', this.form.telefonoEmergencia, 'Ingrese el teléfono de emergencia.');
    requerido('motivo', this.form.motivo, 'Ingrese el motivo, síntomas u observaciones.');

    if (!errores['nombre']) {
      const nombre = this.form.nombre.trim();
      if (nombre.length < 3 || nombre.length > this.limites.nombre || !regexNombre.test(nombre)) {
        errores['nombre'] = `El nombre debe tener entre 3 y ${this.limites.nombre} caracteres y solo letras/espacios.`;
      }
    }

    if (!errores['contactoEmergencia']) {
      const contacto = this.form.contactoEmergencia.trim();
      if (contacto.length < 3 || contacto.length > this.limites.contactoEmergencia || !regexNombre.test(contacto)) {
        errores['contactoEmergencia'] = `El contacto de emergencia debe tener entre 3 y ${this.limites.contactoEmergencia} caracteres y solo letras/espacios.`;
      }
    }

    if (!errores['dni'] && !regexDni.test(this.form.dni)) errores['dni'] = 'El DNI debe contener exactamente 8 números.';
    if (!errores['dni'] && this.patientService.existeDni(this.form.dni, this.idEdicion)) errores['dni'] = 'Ya existe un paciente registrado con ese DNI.';

    const edad = Number(this.form.edad);
    if (!errores['edad'] && (!Number.isInteger(edad) || edad < 1 || edad > 120)) errores['edad'] = 'La edad debe ser un número entero entre 1 y 120.';

    if (!errores['telefono'] && !regexTelefono.test(this.form.telefono)) errores['telefono'] = 'El teléfono debe tener exactamente 9 dígitos y empezar con 9.';
    if (!errores['telefonoEmergencia'] && !regexTelefono.test(this.form.telefonoEmergencia)) errores['telefonoEmergencia'] = 'El teléfono de emergencia debe tener exactamente 9 dígitos y empezar con 9.';
    if (!errores['correo'] && (this.form.correo.length > this.limites.correo || !regexCorreoGmail.test(this.form.correo.trim().toLowerCase()))) {
      errores['correo'] = `El correo debe ser Gmail, terminar en @gmail.com y tener máximo ${this.limites.correo} caracteres.`;
    }

    camposTexto.forEach((campo) => {
      const valor = String(this.form[campo] || '').trim();
      if (!valor && campo !== 'motivo') return;
      const limite = this.limites[campo];
      if (valor.length > limite) errores[campo] = `El campo ${this.nombreCampo(campo)} no debe superar ${limite} caracteres.`;
      if (valor && !regexTextoMedico.test(valor)) errores[campo] = `El campo ${this.nombreCampo(campo)} no acepta símbolos como ?, @, #, $, %, &, *, < o >.`;
    });

    if (!errores['motivo'] && this.form.motivo.trim().length < 10) errores['motivo'] = 'El motivo debe tener mínimo 10 caracteres.';

    if (!errores['fecha'] && this.form.fecha < this.fechaMinima) errores['fecha'] = 'La fecha no puede ser anterior al día actual.';
    if (!errores['hora'] && (this.form.hora < '07:00' || this.form.hora > '20:00')) errores['hora'] = 'La hora debe estar dentro del horario de atención: 07:00 a 20:00.';

    if (!errores['fecha'] && !errores['hora'] && this.form.fecha && this.form.hora) {
      const fechaHora = new Date(`${this.form.fecha}T${this.form.hora}:00`);
      if (Number.isNaN(fechaHora.getTime())) errores['fecha'] = 'La fecha u hora no tiene formato válido.';
      if (this.form.fecha === this.fechaMinima && fechaHora <= new Date()) errores['hora'] = 'No se puede registrar una cita en una hora que ya pasó.';
      if (this.patientService.existeChoqueHorario(this.form.medico, this.form.fecha, this.form.hora, this.idEdicion)) errores['hora'] = 'El médico ya tiene una cita en esa fecha y hora.';
    }

    return errores;
  }

  private nombreCampo(campo: string): string {
    const nombres: Record<string, string> = { alergias: 'alergias', antecedentes: 'antecedentes', motivo: 'motivo/observaciones' };
    return nombres[campo] ?? campo;
  }

  private soloNumeros(valor: string, maximo: number): string {
    return valor.replace(/\D/g, '').slice(0, maximo);
  }

  private soloLetras(valor: string, maximo: number): string {
    return valor.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]/g, '').replace(/\s+/g, ' ').slice(0, maximo);
  }

  private sanitizarCorreo(valor: string, maximo: number): string {
    const limpio = valor.toLowerCase().replace(/[^a-z0-9._@-]/g, '');
    const partes = limpio.split('@');
    const usuario = partes.shift() ?? '';
    const dominio = partes.join('').replace(/@/g, '');
    return dominio ? `${usuario}@${dominio}`.slice(0, maximo) : usuario.slice(0, maximo);
  }

  private textoMedico(valor: string, maximo: number): string {
    return valor.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 .,;:\-()/]/g, '').replace(/\s+/g, ' ').slice(0, maximo);
  }

  private normalizar(texto: string): string {
    return texto.trim().replace(/\s+/g, ' ').toUpperCase();
  }
}
