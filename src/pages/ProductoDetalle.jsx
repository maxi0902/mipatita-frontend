import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Row, Col, Image, Button, Alert, Badge } from 'react-bootstrap';
import productosService from '../services/productosService.js';
import Precio from '../components/atoms/Precio.jsx';
import Cargando from '../components/atoms/Cargando.jsx';

// PAGINA: detalle de un producto -> RUTA DINAMICA /productos/:id
// El :id cambia segun el producto (/productos/1, /productos/2, ...)
// props:
//   - onAgregar: funcion de App para agregar el producto al carrito
function ProductoDetalle({ onAgregar }) {
  // useParams lee la parte variable de la URL: /productos/3 -> id = "3"
  const { id } = useParams();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [agregado, setAgregado] = useState(false);

  // se ejecuta al abrir la pagina y cada vez que cambia el id de la URL
  useEffect(() => {
    setCargando(true);
    setError('');
    setAgregado(false);

    productosService.obtenerProducto(id)
      .then((datos) => {
        setProducto(datos);
      })
      .catch((err) => {
        if (err.response && err.response.status === 404) {
          setError('Este producto no existe.');
        } else {
          setError('No se pudo cargar el producto.');
        }
      })
      .finally(() => {
        setCargando(false);
      });
  }, [id]);

  function agregar() {
    onAgregar(producto);
    setAgregado(true);
  }

  if (cargando === true) {
    return <Cargando texto="Cargando producto..." />;
  }

  if (error !== '') {
    return (
      <section className="text-center">
        <Alert variant="warning">{error}</Alert>
        <Link to="/productos" className="btn btn-patita">Volver al catálogo</Link>
      </section>
    );
  }

  return (
    <Row as="article" className="g-4 align-items-center">
      {/* celular: foto arriba y datos abajo | desde tablet: lado a lado (5 + 7) */}
      <Col xs={12} md={5}>
        <Image src={producto.imagen} alt={producto.nombre} fluid rounded className="imagen-detalle" />
      </Col>

      <Col xs={12} md={7}>
        <p className="categoria">{producto.categoria}</p>
        <h2>{producto.nombre}</h2>
        <p>{producto.descripcion}</p>
        <p>
          <Badge bg="secondary" className="me-2">
            {producto.seccion === 'cachorros' ? 'Cachorros y gatos' : 'Adultos'}
          </Badge>
          {producto.destacado === true && <Badge bg="warning" text="dark">Destacado</Badge>}
        </p>

        <Precio valor={producto.precio} />

        <div className="d-flex flex-wrap gap-2">
          <Button variant="patita" onClick={agregar}>Agregar al carrito</Button>
          <Link to="/productos" className="btn btn-outline-secondary">Volver al catálogo</Link>
        </div>

        {agregado === true && (
          <Alert variant="success" className="mt-3 mb-0">{producto.nombre} se agregó al carrito 🐾</Alert>
        )}
      </Col>
    </Row>
  );
}

export default ProductoDetalle;
