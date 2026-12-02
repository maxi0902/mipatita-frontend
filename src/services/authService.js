import api from './api.js';

// =====================================================
// Servicio de autenticacion
//   POST /api/auth/login    -> { token, usuario }
//   POST /api/auth/registro -> { token, usuario }  (crea un CLIENTE)
// La contrasena viaja solo al iniciar sesion o registrarse:
// la API nunca la devuelve.
// =====================================================

const authService = {
  login: async function (correo, password) {
    const respuesta = await api.post('/auth/login', { correo, password });
    return respuesta.data;
  },

  registrar: async function (datos) {
    const respuesta = await api.post('/auth/registro', datos);
    return respuesta.data;
  }
};

export default authService;
