import { Row, Col } from 'react-bootstrap';
import FormularioContacto from '../components/organisms/FormularioContacto.jsx';

// PAGINA: Contacto
function Contacto() {
  return (
    <Row as="section" id="contacto" className="justify-content-center">
      {/* el formulario no ocupa todo el ancho en pantallas grandes */}
      <Col xs={12} md={10} lg={8}>
        <h2 className="text-center">Contáctanos 🐾</h2>
        <p className="text-center mb-4">
          Si tienes alguna duda, sugerencia o quieres saber más sobre
          MiPatita Shop, puedes enviarnos un mensaje a través del siguiente formulario.
        </p>

        <FormularioContacto />
      </Col>
    </Row>
  );
}

export default Contacto;
