import { Card } from 'react-bootstrap';

// MOLECULA: tarjeta con un integrante del equipo
// props:
//   - nombre: nombre del integrante
//   - rol:    lo que hizo en el proyecto
//   - icono:  emoji que se muestra arriba
function TarjetaIntegrante({ nombre, rol, icono }) {
  return (
    <Card className="h-100 text-center tarjeta-integrante">
      <Card.Body>
        <p className="icono-integrante">{icono}</p>
        <Card.Title as="h4" className="h6 mb-1">{nombre}</Card.Title>
        <Card.Text className="small text-muted">{rol}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default TarjetaIntegrante;
