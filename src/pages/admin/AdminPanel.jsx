import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Tabs, Tab, Table, Button, Alert, Modal, Badge, Image } from 'react-bootstrap';
import productosService from '../../services/productosService.js';
import usuariosService from '../../services/usuariosService.js';
import { mensajeDeError } from '../../services/api.js';
import { formatearPrecio } from '../../utils/carrito.js';
import Cargando from '../../components/atoms/Cargando.jsx';

// PAGINA PRIVADA (solo ADMIN): panel de administracion
//   - pestaña Productos: lista con Editar y Eliminar (+ boton Nuevo producto)
//   - pestaña Clientes: lista de clientes registrados (sin contrasenas)
function AdminPanel() {
  const ubicacion = useLocation();
  const navegar = useNavigate();

  const [productos, setProductos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // aviso verde: llega desde el formulario ("Producto creado") o despues de eliminar
  const [aviso, setAviso] = useState(ubicacion.state && ubicacion.state.aviso ? ubicacion.state.aviso : '');

  // producto que se quiere eliminar (null = la ventana de confirmacion esta cerrada)
  const [productoAEliminar, setProductoAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  // el aviso que llego desde el formulario se muestra una sola vez:
  // se borra del historial para que no vuelva a salir al recargar
  useEffect(() => {
    if (ubicacion.state && ubicacion.state.aviso) {
      navegar(ubicacion.pathname, { replace: true, state: null });
    }
  }, []);

  // al abrir el panel se piden los productos y los clientes a la API (las dos a la vez)
  useEffect(() => {
    Promise.all([productosService.obtenerProductos(), usuariosService.listarClientes()])
      .then(([listaProductos, listaClientes]) => {
        setProductos(listaProductos);
        setClientes(listaClientes);
      })
      .catch((err) => {
        setError(mensajeDeError(err));
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  async function confirmarEliminar() {
    setEliminando(true);
    try {
      await productosService.eliminarProducto(productoAEliminar.id); // DELETE /api/productos/{id}
      // sacamos el producto de la lista sin volver a pedirla
      setProductos(productos.filter((producto) => producto.id !== productoAEliminar.id));
      setAviso('Se eliminó "' + productoAEliminar.nombre + '".');
      setError('');
    } catch (err) {
      setError(mensajeDeError(err));
    }
    setEliminando(false);
    setProductoAEliminar(null);
  }

  if (cargando === true) {
    return <Cargando texto="Cargando el panel..." />;
  }

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h2 className="mb-0">Panel de administración 🛠️</h2>
        <Link to="/admin/productos/nuevo" className="btn btn-patita">+ Nuevo producto</Link>
      </div>

      {aviso !== '' && <Alert variant="success" dismissible closeLabel="Cerrar aviso" onClose={() => setAviso('')}>{aviso}</Alert>}
      {error !== '' && <Alert variant="danger">{error}</Alert>}

      <Tabs defaultActiveKey="productos" id="pestanas-admin" className="mb-3">
        <Tab eventKey="productos" title={'Productos (' + productos.length + ')'}>
          {/* responsive: en celular la tabla se puede deslizar hacia el lado */}
          <Table striped hover responsive className="align-middle tabla-admin">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Sección</th>
                <th>Precio</th>
                <th>Destacado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-muted">No hay productos. Crea el primero.</td>
                </tr>
              )}
              {productos.map((producto) => (
                <tr key={producto.id}>
                  <td><Image src={producto.imagen} alt={producto.nombre} className="miniatura" rounded /></td>
                  <td>
                    <strong>{producto.nombre}</strong>
                    <div className="small text-muted">{producto.categoria}</div>
                  </td>
                  <td>{producto.seccion === 'cachorros' ? 'Cachorros' : 'Adultos'}</td>
                  <td>{formatearPrecio(producto.precio)}</td>
                  <td>{producto.destacado ? <Badge bg="warning" text="dark">Sí</Badge> : 'No'}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Link
                        to={'/admin/productos/' + producto.id + '/editar'}
                        className="btn btn-sm btn-outline-primary"
                        aria-label={'Editar ' + producto.nombre}
                      >
                        Editar
                      </Link>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => setProductoAEliminar(producto)}
                        aria-label={'Eliminar ' + producto.nombre}
                      >
                        Eliminar
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>

        <Tab eventKey="clientes" title={'Clientes (' + clientes.length + ')'}>
          <Table striped responsive className="align-middle">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Dirección</th>
              </tr>
            </thead>
            <tbody>
              {clientes.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center text-muted">Todavía no hay clientes registrados.</td>
                </tr>
              )}
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.nombre}</td>
                  <td>{cliente.correo}</td>
                  <td>{cliente.telefono || '—'}</td>
                  <td>{cliente.direccion || '—'}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>
      </Tabs>

      {/* ventana para confirmar antes de borrar (no se puede deshacer) */}
      <Modal show={productoAEliminar !== null} onHide={() => setProductoAEliminar(null)} centered>
        <Modal.Header closeButton closeLabel="Cerrar">
          <Modal.Title>Eliminar producto</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Seguro que quieres eliminar <strong>{productoAEliminar ? productoAEliminar.nombre : ''}</strong>?
          Esta acción no se puede deshacer.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setProductoAEliminar(null)}>Cancelar</Button>
          <Button variant="danger" onClick={confirmarEliminar} disabled={eliminando}>
            {eliminando ? 'Eliminando...' : 'Sí, eliminar'}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AdminPanel;
