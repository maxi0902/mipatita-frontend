import {
  agregarProducto, eliminarProducto, calcularTotal, formatearPrecio, guardarCarrito, cargarCarrito
} from '../utils/carrito.js';

// Pruebas de la LOGICA DEL CARRITO (utils/carrito.js): funciones puras, sin pantalla
describe('Lógica del carrito (utils/carrito.js)', () => {
  // productos de prueba: datos simulados, no usamos los reales
  const productoA = { id: 1, nombre: 'Producto A', precio: 10000 };
  const productoB = { id: 2, nombre: 'Producto B', precio: 5990 };

  test('calcularTotal suma los precios de todos los productos', () => {
    expect(calcularTotal([productoA, productoB])).toBe(15990); // 10000 + 5990
    expect(calcularTotal([])).toBe(0);                          // carrito vacio
  });

  test('agregarProducto y eliminarProducto devuelven un carrito nuevo sin cambiar el original', () => {
    const carritoOriginal = [productoA];

    const carritoConB = agregarProducto(carritoOriginal, productoB);
    expect(carritoConB).toHaveLength(2);
    expect(carritoOriginal).toHaveLength(1); // el original NO cambio (inmutabilidad)

    const carritoSinA = eliminarProducto(carritoConB, 0);
    expect(carritoSinA).toEqual([productoB]);
    expect(carritoConB).toHaveLength(2);
  });

  test('formatearPrecio usa el formato chileno con signo $ y punto de miles', () => {
    expect(formatearPrecio(22990)).toBe('$22.990');
    expect(formatearPrecio(1500000)).toBe('$1.500.000');
  });

  test('guardarCarrito y cargarCarrito usan el localStorage del navegador', () => {
    expect(cargarCarrito()).toEqual([]); // sin nada guardado -> carrito vacio

    guardarCarrito([productoA]);
    expect(localStorage.getItem('carritoMiPatita')).toContain('Producto A');
    expect(cargarCarrito()).toEqual([productoA]);
  });
});
