import { render } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

// =====================================================
// Ayudas para las pruebas (no es un archivo de pruebas)
// =====================================================

// SESION FALSA (mock): reemplaza al AuthProvider real.
// Asi cada prueba decide si hay usuario y que rol tiene, sin llamar a la API.
export function sesionFalsa(usuario = null, cambios = {}) {
  return {
    usuario,
    cargando: false,
    esAdmin: usuario !== null && usuario.rol === 'ADMIN',
    iniciarSesion: jest.fn(),
    registrarse: jest.fn(),
    cerrarSesion: jest.fn(),
    actualizarUsuario: jest.fn(),
    ...cambios
  };
}

// muestra en pantalla la URL actual: sirve para revisar a donde nos mando una pagina
function RutaActual() {
  const ubicacion = useLocation();
  return <p>Ruta actual: {ubicacion.pathname}</p>;
}

// Dibuja un componente dentro de un router de prueba y con una sesion falsa.
//   ruta:   URL con la que parte (ej: '/productos/2')
//   patron: si viene, el componente va en esa ruta (ej: '/productos/:id')
//           y cualquier otra URL muestra "Ruta actual: ..."
export function dibujar(componente, { sesion = sesionFalsa(), ruta = '/', patron } = {}) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <AuthContext.Provider value={sesion}>
        {patron ? (
          <Routes>
            <Route path={patron} element={componente} />
            <Route path="*" element={<RutaActual />} />
          </Routes>
        ) : (
          componente
        )}
      </AuthContext.Provider>
    </MemoryRouter>
  );
}

// usuarios de prueba (datos inventados)
export const CLIENTE = {
  id: 2, nombre: 'Ana Cliente', correo: 'ana@correo.cl', rol: 'CLIENTE', telefono: null, direccion: null
};
export const ADMIN = {
  id: 1, nombre: 'Beto Admin', correo: 'beto@correo.cl', rol: 'ADMIN', telefono: null, direccion: null
};

// productos de prueba (datos inventados, no son los de la base de datos)
export const PRODUCTOS = [
  {
    id: 1, nombre: 'Comida Cachorro Mock', categoria: 'Comidas Secas', descripcion: 'Producto falso para cachorros',
    precio: 1000, imagen: '/assets/Comida1.jpg', seccion: 'cachorros', destacado: true
  },
  {
    id: 2, nombre: 'Comida Adulto Mock', categoria: 'Comida Adultos', descripcion: 'Producto falso para adultos',
    precio: 2000, imagen: '/assets/Comida3.jpg', seccion: 'adultos', destacado: false
  }
];

// error parecido al que entrega Axios cuando Spring Boot responde con un codigo de error
export function errorDeApi(status, data = {}) {
  const error = new Error('Request failed with status code ' + status);
  error.response = { status, data };
  return error;
}
