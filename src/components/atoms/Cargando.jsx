import { Spinner } from 'react-bootstrap';

// ATOMO: ruedita de carga + texto (mientras llega la respuesta de la API)
// props:
//   - texto: lo que se muestra al lado de la ruedita
function Cargando({ texto }) {
  return (
    <div className="text-center my-4" role="status">
      <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}

export default Cargando;
