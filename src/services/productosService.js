import api from './api.js';

// =====================================================
// Servicio de productos: el CRUD completo contra la API de Spring Boot.
//   GET    /api/productos        -> listar   (publico)
//   GET    /api/productos/{id}   -> uno      (publico)
//   POST   /api/productos        -> crear    (solo ADMIN)
//   PUT    /api/productos/{id}   -> editar   (solo ADMIN)
//   DELETE /api/productos/{id}   -> eliminar (solo ADMIN)
//
// Lo dejamos dentro de un objeto para que en las pruebas podamos
// reemplazar cada funcion con un MOCK usando jest.spyOn.
// =====================================================

const productosService = {
  obtenerProductos: async function () {
    const respuesta = await api.get('/productos');
    return respuesta.data;
  },

  obtenerProducto: async function (id) {
    const respuesta = await api.get('/productos/' + id);
    return respuesta.data;
  },

  crearProducto: async function (producto) {
    const respuesta = await api.post('/productos', producto);
    return respuesta.data;
  },

  actualizarProducto: async function (id, producto) {
    const respuesta = await api.put('/productos/' + id, producto);
    return respuesta.data;
  },

  eliminarProducto: async function (id) {
    await api.delete('/productos/' + id);
  }
};

export default productosService;
