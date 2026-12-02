import { Link } from 'react-router-dom';
import { Alert } from 'react-bootstrap';

// PAGINA: se muestra cuando alguien CON sesion entra a una pagina
// que no es para su rol (por ejemplo, un cliente que escribe /admin a mano)
function NoAutorizado() {
  return (
    <section className="text-center">
      <h2>Acceso no autorizado 🔒</h2>
      <Alert variant="danger" className="d-inline-block">
        Tu cuenta no tiene permiso para ver esta página.
      </Alert>
      <p>
        <Link to="/" className="btn btn-patita">Volver al inicio</Link>
      </p>
    </section>
  );
}

export default NoAutorizado;
