import axios from 'axios';
import { leerToken } from '../utils/sesion.js';

// direccion de la API REST hecha con Spring Boot (proyecto mipatita-backend)
export const URL_API = 'http://localhost:8080/api';

// =====================================================
// Cliente AXIOS: todas las peticiones a Spring Boot pasan por aca.
// Asi la direccion de la API y el token se configuran en un solo lugar.
// =====================================================
const api = axios.create({
  baseURL: URL_API,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000 // si la API no responde en 10 segundos, se cancela
});

// INTERCEPTOR: se ejecuta ANTES de cada peticion.
// Si hay sesion, agrega el token en el encabezado:
//   Authorization: Bearer <token>
// Con eso Spring Boot sabe quien es y que rol tiene.
export function agregarToken(config) {
  const token = leerToken();
  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }
  return config;
}

api.interceptors.request.use(agregarToken);

// Saca un texto entendible de un error de Axios.
// Spring Boot responde los errores como { mensaje, errores }.
export function mensajeDeError(error, porDefecto = 'No se pudo conectar con el servidor. Revisa que la API esté encendida.') {
  const respuesta = error && error.response;
  if (respuesta && respuesta.data && respuesta.data.mensaje) {
    return respuesta.data.mensaje;
  }
  if (respuesta && respuesta.status === 403) {
    return 'No tienes permiso para hacer esto.';
  }
  return porDefecto;
}

export default api;

// Errores de cada campo que manda Spring Boot cuando responde 400:
// { errores: { nombre: "El nombre es obligatorio." } } -> se muestran bajo cada campo
export function erroresDeCampos(error) {
  const respuesta = error && error.response;
  if (respuesta && respuesta.status === 400 && respuesta.data && respuesta.data.errores) {
    return respuesta.data.errores;
  }
  return {};
}
