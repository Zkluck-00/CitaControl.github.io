const { buscarUsuario, listarUsuariosPublicos } = require('../data/usuarios');

function login(req, res) {
  const { usuario, clave } = req.body || {};

  if (!usuario || !clave) {
    return res.status(400).json({ error: 'Debe ingresar usuario y contraseña.' });
  }

  const encontrado = buscarUsuario(usuario, clave);
  if (!encontrado) {
    return res.status(401).json({ error: 'Credenciales incorrectas.' });
  }

  const { clave: clavePrivada, ...usuarioSeguro } = encontrado;
  const tokenDemo = Buffer.from(`${usuarioSeguro.usuario}:${usuarioSeguro.rol}:${Date.now()}`).toString('base64');

  return res.status(200).json({
    token: tokenDemo,
    usuario: usuarioSeguro,
  });
}

function usuarios(req, res) {
  return res.status(200).json(listarUsuariosPublicos());
}

module.exports = { login, usuarios };
