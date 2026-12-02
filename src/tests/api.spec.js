import { agregarToken, mensajeDeError, erroresDeCampos, URL_API } from '../services/api.js';
import { guardarToken } from '../utils/sesion.js';
import { errorDeApi } from './utilidades.jsx';

// Pruebas del cliente Axios (services/api.js)
describe('Cliente Axios (services/api.js)', () => {
  test('apunta a la API de Spring Boot y el interceptor agrega el token solo si hay sesión', () => {
    expect(URL_API).toBe('http://localhost:8080/api');

    // sin sesion: la peticion sale sin el encabezado Authorization
    const sinSesion = agregarToken({ headers: {} });
    expect(sinSesion.headers.Authorization).toBeUndefined();

    // con sesion: se agrega "Bearer <token>"
    guardarToken('token-de-prueba');
    const conSesion = agregarToken({ headers: {} });
    expect(conSesion.headers.Authorization).toBe('Bearer token-de-prueba');
  });

  test('saca el mensaje y los errores por campo que responde Spring Boot', () => {
    const error400 = errorDeApi(400, { mensaje: 'Hay campos con errores.', errores: { precio: 'El precio debe ser mayor que 0.' } });
    expect(mensajeDeError(error400)).toBe('Hay campos con errores.');
    expect(erroresDeCampos(error400)).toEqual({ precio: 'El precio debe ser mayor que 0.' });

    // 403 sin mensaje y un error sin respuesta (API apagada)
    expect(mensajeDeError(errorDeApi(403))).toBe('No tienes permiso para hacer esto.');
    expect(mensajeDeError(new Error('Network Error'))).toContain('No se pudo conectar con el servidor');
    expect(erroresDeCampos(new Error('Network Error'))).toEqual({});
  });
});
