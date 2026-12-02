import api from '../services/api.js';
import productosService from '../services/productosService.js';

// MOCK DE AXIOS: reemplazamos el cliente Axios (services/api.js) por uno falso.
// Asi la prueba NO necesita que Spring Boot este encendido: solo revisamos
// que el servicio pida la URL correcta y devuelva lo que responde la "API".
jest.mock('../services/api.js', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() }
}));

describe('Servicio de productos (CRUD con Axios simulado)', () => {
  test('obtenerProductos hace GET /productos y devuelve los datos de la respuesta', async () => {
    // la "API" falsa responde como lo haria Axios: { data: [...] }
    api.get.mockResolvedValue({ data: [{ id: 1, nombre: 'Producto falso' }] });

    const productos = await productosService.obtenerProductos();

    expect(api.get).toHaveBeenCalledWith('/productos');
    expect(productos).toEqual([{ id: 1, nombre: 'Producto falso' }]);
  });

  test('crear, actualizar y eliminar usan POST, PUT y DELETE con la URL correcta', async () => {
    const producto = { nombre: 'Snack', precio: 4990 };
    api.post.mockResolvedValue({ data: { id: 9, ...producto } });
    api.put.mockResolvedValue({ data: { id: 9, ...producto } });
    api.delete.mockResolvedValue({ status: 204 });

    const creado = await productosService.crearProducto(producto);
    await productosService.actualizarProducto(9, producto);
    await productosService.eliminarProducto(9);

    expect(creado.id).toBe(9);
    expect(api.post).toHaveBeenCalledWith('/productos', producto);
    expect(api.put).toHaveBeenCalledWith('/productos/9', producto);
    expect(api.delete).toHaveBeenCalledWith('/productos/9');
  });
});
