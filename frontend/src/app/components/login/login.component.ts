import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  usuario = '';
  clave = '';
  mensaje = '';
  cargando = false;

  readonly credencialesDemo = [
    { rol: 'Administrador', usuario: 'admin', clave: 'Admin123', descripcion: 'Reportes, control general y acceso completo.' },
    { rol: 'Recepción', usuario: 'recepcion', clave: 'Recep123', descripcion: 'Registro, búsqueda y actualización de pacientes.' },
    { rol: 'Médico', usuario: 'medico', clave: 'Medico123', descripcion: 'Atención, historial y cambio de estado clínico.' },
  ];

  constructor(private readonly authService: AuthService, private readonly router: Router) {}

  async ingresar(): Promise<void> {
    this.mensaje = '';
    this.cargando = true;

    try {
      await this.authService.login(this.usuario, this.clave);
      await this.router.navigate([this.authService.obtenerRutaInicial()]);
    } catch (error) {
      this.mensaje = error instanceof Error ? error.message : 'Usuario o contraseña incorrectos.';
    } finally {
      this.cargando = false;
    }
  }

  usarCredencial(usuario: string, clave: string): void {
    this.usuario = usuario;
    this.clave = clave;
    this.mensaje = '';
  }
}
