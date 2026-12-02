import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService.js';
import usuariosService from '../services/usuariosService.js';
import { guardarToken, leerToken, borrarToken } from '../utils/sesion.js';

// =====================================================
// CONTEXTO DE SESION
// Guarda quien inicio sesion para que CUALQUIER componente lo pueda leer
// (Navbar, Mi cuenta, rutas protegidas...) sin pasarlo por props
// de componente en componente.
// =====================================================
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // usuario con sesion: { id, nombre, correo, rol, telefono, direccion } o null si no hay sesion
  const [usuario, setUsuario] = useState(null);

  // true mientras revisamos si habia una sesion guardada
  const [cargando, setCargando] = useState(true);

  // al abrir la pagina: si hay un token guardado, le preguntamos a Spring Boot
  // quien es. Si el token vencio o alguien lo cambio, Spring responde 401
  // y borramos el token.
  useEffect(() => {
    if (leerToken() === null) {
      setCargando(false);
      return;
    }

    usuariosService.obtenerMiPerfil()
      .then((datos) => {
        setUsuario(datos);
      })
      .catch(() => {
        borrarToken();
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  // login: Spring revisa el correo y la contrasena y devuelve el token
  async function iniciarSesion(correo, password) {
    const respuesta = await authService.login(correo, password);
    guardarToken(respuesta.token);
    setUsuario(respuesta.usuario);
    return respuesta.usuario;
  }

  // registro: crea la cuenta (rol CLIENTE) y deja la sesion abierta
  async function registrarse(datos) {
    const respuesta = await authService.registrar(datos);
    guardarToken(respuesta.token);
    setUsuario(respuesta.usuario);
    return respuesta.usuario;
  }

  function cerrarSesion() {
    borrarToken();
    setUsuario(null);
  }

  const valor = {
    usuario,
    cargando,
    esAdmin: usuario !== null && usuario.rol === 'ADMIN',
    iniciarSesion,
    registrarse,
    cerrarSesion,
    actualizarUsuario: setUsuario
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

// hook para leer la sesion desde cualquier componente: const { usuario } = useAuth();
export function useAuth() {
  return useContext(AuthContext);
}
