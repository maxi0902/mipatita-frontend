// =====================================================
// Donde se guarda el token de la sesion (JWT)
// El token lo entrega Spring Boot al iniciar sesion.
// Lo guardamos en el localStorage para que la sesion siga
// abierta aunque se recargue la pagina.
// =====================================================

const CLAVE_TOKEN = 'tokenMiPatita';

export function guardarToken(token) {
  localStorage.setItem(CLAVE_TOKEN, token);
}

// devuelve el token o null si no hay sesion
export function leerToken() {
  return localStorage.getItem(CLAVE_TOKEN);
}

export function borrarToken() {
  localStorage.removeItem(CLAVE_TOKEN);
}
