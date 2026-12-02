import api from './api.js';

// =====================================================
// Servicio de usuarios (todas estas rutas necesitan el token)
//   GET /api/usuarios/me -> mis datos (sin contrasena)
//   PUT /api/usuarios/me -> cambiar mi nombre, telefono y direccion
//   GET /api/usuarios    -> lista de clientes (solo ADMIN)
// =====================================================

const usuariosService = {
  obtenerMiPerfil: async function () {
    const respuesta = await api.get('/usuarios/me');
    return respuesta.data;
  },

  actualizarMiPerfil: async function (datos) {
    const respuesta = await api.put('/usuarios/me', datos);
    return respuesta.data;
  },

  listarClientes: async function () {
    const respuesta = await api.get('/usuarios');
    return respuesta.data;
  }
};

export default usuariosService;
