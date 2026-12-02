import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Cargando from '../components/atoms/Cargando.jsx';

// =====================================================
// RUTA PROTEGIDA: solo deja ver la pagina si hay sesion
// y, si se pide, si el usuario tiene el rol correcto.
//   <RutaProtegida>                  -> cualquier usuario con sesion
//   <RutaProtegida roles={['ADMIN']}> -> solo el administrador
// Aunque alguien escriba la URL a mano, lo manda a otra pagina.
// (La API de Spring Boot tambien revisa el token: es doble proteccion.)
// =====================================================
function RutaProtegida({ children, roles }) {
  const { usuario, cargando } = useAuth();
  const ubicacion = useLocation();

  // todavia no sabemos si hay sesion (se esta revisando el token)
  if (cargando === true) {
    return <Cargando texto="Revisando tu sesión..." />;
  }

  // sin sesion -> al login, recordando a donde queria ir
  if (usuario === null) {
    return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />;
  }

  // con sesion, pero sin el rol que pide la pagina
  if (roles && !roles.includes(usuario.rol)) {
    return <Navigate to="/no-autorizado" replace />;
  }

  return children;
}

export default RutaProtegida;
