import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LoginResponse, RolUsuario, UsuarioSesion } from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = 'http://localhost:3000/api/auth';
  private readonly authKey = 'citaControlUsuario';
  private readonly tokenKey = 'citaControlToken';
  private readonly usuarioSignal = signal<UsuarioSesion | null>(this.leerUsuario());

  readonly usuarioActual = this.usuarioSignal.asReadonly();

  constructor(private readonly http: HttpClient) {}

  async login(usuario: string, clave: string): Promise<boolean> {
    try {
      const respuesta = await firstValueFrom(this.http.post<LoginResponse>(`${this.apiUrl}/login`, {
        usuario: usuario.trim().toLowerCase(),
        clave,
      }));

      sessionStorage.setItem(this.authKey, JSON.stringify(respuesta.usuario));
      sessionStorage.setItem(this.tokenKey, respuesta.token);
      this.usuarioSignal.set(respuesta.usuario);
      return true;
    } catch (error) {
      throw new Error(this.obtenerMensajeError(error));
    }
  }

  logout(): void {
    sessionStorage.removeItem(this.authKey);
    sessionStorage.removeItem(this.tokenKey);
    this.usuarioSignal.set(null);
  }

  estaAutenticado(): boolean {
    return this.usuarioSignal() !== null;
  }

  tieneRol(roles: readonly RolUsuario[]): boolean {
    const usuario = this.usuarioSignal();
    return !!usuario && roles.includes(usuario.rol);
  }

  obtenerRutaInicial(): string {
    const rol = this.usuarioSignal()?.rol;
    if (rol === 'ADMIN') return '/admin';
    if (rol === 'MEDICO') return '/medico';
    if (rol === 'RECEPCION') return '/recepcion';
    return '/login';
  }

  private leerUsuario(): UsuarioSesion | null {
    const valor = sessionStorage.getItem(this.authKey);
    if (!valor) return null;

    try {
      return JSON.parse(valor) as UsuarioSesion;
    } catch {
      sessionStorage.removeItem(this.authKey);
      sessionStorage.removeItem(this.tokenKey);
      return null;
    }
  }

  private obtenerMensajeError(error: unknown): string {
    const posible = error as { error?: { error?: string }, message?: string };
    return posible.error?.error || posible.message || 'No se pudo iniciar sesión. Verifique la API y las credenciales.';
  }
}
