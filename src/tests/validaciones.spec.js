import {
  validarCorreo, validarMensaje, validarPassword, validarConfirmacion, validarTelefono,
  validarProducto, hayErrores
} from '../utils/validaciones.js';

// Pruebas de las REGLAS DE LOS FORMULARIOS (utils/validaciones.js)
// Cada funcion devuelve "" si esta bien, o el texto del error.
describe('Validaciones de los formularios (utils/validaciones.js)', () => {
  test('validarCorreo (contacto) solo acepta @duoc.cl, @profesor.duoc.cl y @gmail.com', () => {
    expect(validarCorreo('alumno@duoc.cl')).toBe('');
    expect(validarCorreo('profe@profesor.duoc.cl')).toBe('');
    expect(validarCorreo('Persona@Gmail.com')).toBe(''); // no importan las mayusculas

    expect(validarCorreo('')).toBe('El correo es obligatorio.');
    expect(validarCorreo('persona@hotmail.com')).toBe('Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com');
    expect(validarCorreo('sinarroba.cl')).toContain('Escribe un correo válido');
  });

  test('validarMensaje exige escribir algo y no pasar los 500 caracteres', () => {
    expect(validarMensaje('')).toBe('Escribe tu mensaje.');
    expect(validarMensaje('     ')).toBe('Escribe tu mensaje.'); // solo espacios tampoco sirve
    expect(validarMensaje('a'.repeat(501))).toBe('El mensaje no puede tener más de 500 caracteres.');
    expect(validarMensaje('Hola, ¿tienen comida para gatos?')).toBe('');
  });

  test('validarPassword pide entre 8 y 64 caracteres con letras y números', () => {
    expect(validarPassword('')).toBe('La contraseña es obligatoria.');
    expect(validarPassword('abc12')).toBe('La contraseña debe tener al menos 8 caracteres.');
    expect(validarPassword('solamenteletras')).toBe('La contraseña debe tener letras y números.');
    expect(validarPassword('12345678')).toBe('La contraseña debe tener letras y números.');
    expect(validarPassword('patita2026')).toBe('');
  });

  test('validarConfirmacion revisa que las dos contraseñas sean iguales', () => {
    expect(validarConfirmacion('patita2026', '')).toBe('Repite la contraseña.');
    expect(validarConfirmacion('patita2026', 'patita2025')).toBe('Las contraseñas no coinciden.');
    expect(validarConfirmacion('patita2026', 'patita2026')).toBe('');
  });

  test('validarTelefono es opcional, pero si se escribe necesita entre 8 y 15 números', () => {
    expect(validarTelefono('')).toBe('');               // vacio esta permitido
    expect(validarTelefono('+56 9 1234 5678')).toBe('');
    expect(validarTelefono('123')).toContain('entre 8 y 15 números');
    expect(validarTelefono('fono-casa')).toContain('entre 8 y 15 números');
  });

  test('validarProducto marca cada campo malo y hayErrores dice si se puede guardar', () => {
    const vacio = { nombre: '', categoria: '', descripcion: '', precio: '', imagen: '', seccion: '' };
    const errores = validarProducto(vacio);
    expect(errores.nombre).toBe('El nombre es obligatorio.');
    expect(errores.precio).toBe('El precio es obligatorio.');
    expect(errores.seccion).toBe('Elige una sección.');
    expect(hayErrores(errores)).toBe(true);

    // precio negativo o con decimales no sirve
    expect(validarProducto({ ...vacio, precio: '-5' }).precio).toBe('El precio debe ser un número entero mayor que 0.');
    expect(validarProducto({ ...vacio, precio: '10.5' }).precio).toBe('El precio debe ser un número entero mayor que 0.');

    const bueno = {
      nombre: 'Snack Dental', categoria: 'Snacks', descripcion: 'Limpia los dientes.',
      precio: '4990', imagen: '/assets/Comida5.jpg', seccion: 'adultos'
    };
    expect(hayErrores(validarProducto(bueno))).toBe(false);
  });
});
