export type RolUsuario = 'ADMIN' | 'RECEPCION' | 'MEDICO';

export interface UsuarioSesion {
  id: number;
  usuario: string;
  nombre: string;
  rol: RolUsuario;
}

export interface LoginResponse {
  token: string;
  usuario: UsuarioSesion;
}
