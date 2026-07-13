const usuarios = [
  {
    id: 1,
    usuario: 'admin',
    clave: 'Admin123',
    nombre: 'Administrador del sistema',
    rol: 'ADMIN',
  },
  {
    id: 2,
    usuario: 'recepcion',
    clave: 'Recep123',
    nombre: 'Personal de recepción',
    rol: 'RECEPCION',
  },
  {
    id: 3,
    usuario: 'medico',
    clave: 'Medico123',
    nombre: 'Médico responsable',
    rol: 'MEDICO',
  },
];

function buscarUsuario(usuario, clave) {
  const usuarioNormalizado = String(usuario || '').trim().toLowerCase();
  return usuarios.find((item) => item.usuario === usuarioNormalizado && item.clave === clave) || null;
}

function listarUsuariosPublicos() {
  return usuarios.map(({ clave, ...usuario }) => usuario);
}

module.exports = { buscarUsuario, listarUsuariosPublicos };
