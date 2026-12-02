import { Row, Col } from 'react-bootstrap';
import ProductoCard from '../molecules/ProductoCard.jsx';

// ORGANISMO: un titulo + una grilla de tarjetas de productos
// Lo usamos 2 veces en la pagina Productos (cachorros y adultos),
// solo cambian los props que le mandamos.
// props:
//   - titulo:    texto del titulo de la seccion
//   - productos: arreglo con los productos de esta seccion
//   - onAgregar: funcion que se llama al agregar un producto
function SeccionProductos({ titulo, productos, onAgregar }) {
  return (
    <section className="seccion-productos mb-5">
      <h3 className="titulo-seccion">{titulo}</h3>

      {/* Grilla de React-Bootstrap (Row + Col):
          celular = 1 columna (xs=12)
          tablet  = 2 columnas (sm=6)
          pantalla grande = 3 columnas (xl=4) */}
      <Row className="g-4">
        {productos.map((producto) => (
          <Col xs={12} sm={6} xl={4} key={producto.id}>
            <ProductoCard producto={producto} mostrarBoton={true} onAgregar={onAgregar} />
          </Col>
        ))}
      </Row>
    </section>
  );
}

export default SeccionProductos;
