import { Link } from 'react-router-dom';
import { Card, Button } from 'react-bootstrap';
import Precio from '../atoms/Precio.jsx';

// MOLECULA: tarjeta de un producto (Card de React-Bootstrap)
// props:
//   - producto:     objeto con nombre, categoria, descripcion, precio e imagen
//   - mostrarBoton: true para mostrar el boton "Agregar al carrito"
//   - onAgregar:    funcion del padre que se llama al apretar el boton
function ProductoCard({ producto, mostrarBoton, onAgregar }) {
  // cuando se aprieta el boton le avisamos al componente padre
  function manejarClick() {
    onAgregar(producto);
  }

  return (
    <Card as="article" className="h-100 tarjeta-producto">
      <Card.Img variant="top" src={producto.imagen} alt={producto.nombre} />

      <Card.Body className="d-flex flex-column text-center">
        <p className="categoria">{producto.categoria}</p>
        {/* el nombre lleva al detalle: ruta dinamica /productos/:id */}
        <Card.Title as="h4" className="h5">
          <Link to={'/productos/' + producto.id} className="enlace-producto">{producto.nombre}</Link>
        </Card.Title>
        <Card.Text>{producto.descripcion}</Card.Text>

        <Precio valor={producto.precio} />

        {/* el boton solo se muestra si nos mandan mostrarBoton = true */}
        {mostrarBoton === true && (
          <Button variant="patita" className="mt-auto" onClick={manejarClick}>
            Agregar al carrito
          </Button>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProductoCard;
