import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';

// organismos que se ven en todas las paginas
import Navbar from './components/organisms/Navbar.jsx';
import Footer from './components/organisms/Footer.jsx';

// paginas
import Inicio from './pages/Inicio.jsx';
import Productos from './pages/Productos.jsx';
import ProductoDetalle from './pages/ProductoDetalle.jsx';
import Nosotros from './pages/Nosotros.jsx';
import Contacto from './pages/Contacto.jsx';
import Login from './pages/Login.jsx';
import Registro from './pages/Registro.jsx';
import MiCuenta from './pages/MiCuenta.jsx';
import NoAutorizado from './pages/NoAutorizado.jsx';
import NoEncontrada from './pages/NoEncontrada.jsx';
import AdminPanel from './pages/admin/AdminPanel.jsx';
import ProductoFormulario from './pages/admin/ProductoFormulario.jsx';

// componente que protege las paginas privadas
import RutaProtegida from './routes/RutaProtegida.jsx';

// funciones con la logica del carrito
import { agregarProducto, eliminarProducto, cargarCarrito, guardarCarrito } from './utils/carrito.js';

// =====================================================
// App: componente principal
// Arma la estructura de todas las paginas (Navbar + contenido + Footer)
// y guarda el ESTADO DEL CARRITO.
// El carrito vive aca porque lo necesitan 2 componentes distintos:
//   - Navbar   -> para mostrar cuantos productos hay
//   - Productos -> para mostrar el carrito y agregar productos
// =====================================================
function App() {
  // estado del carrito: parte con lo que estaba guardado en localStorage
  const [carrito, setCarrito] = useState(cargarCarrito());

  // cada vez que el carrito cambia, lo guardamos en localStorage
  // (asi no se pierde si se recarga la pagina)
  useEffect(() => {
    guardarCarrito(carrito);
  }, [carrito]);

  // agrega un producto (esta funcion se la pasamos por props a Productos)
  function agregarAlCarrito(producto) {
    const nuevoCarrito = agregarProducto(carrito, producto);
    setCarrito(nuevoCarrito);
  }

  // quita el producto que esta en esa posicion del carrito
  function eliminarDelCarrito(posicion) {
    const nuevoCarrito = eliminarProducto(carrito, posicion);
    setCarrito(nuevoCarrito);
  }

  // deja el carrito vacio
  function vaciarCarrito() {
    setCarrito([]);
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar cantidadCarrito={carrito.length} />

      <Container as="main" className="flex-grow-1 my-4">
        <div className="contenido-principal">
          {/* segun la URL se muestra una pagina u otra */}
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route
              path="/productos"
              element={
                <Productos
                  carrito={carrito}
                  onAgregar={agregarAlCarrito}
                  onEliminar={eliminarDelCarrito}
                  onVaciar={vaciarCarrito}
                />
              }
            />
            {/* RUTA DINAMICA: :id cambia segun el producto (/productos/1, /productos/2...) */}
            <Route path="/productos/:id" element={<ProductoDetalle onAgregar={agregarAlCarrito} />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />

            {/* RUTA PRIVADA: solo con sesion iniciada */}
            <Route
              path="/mi-cuenta"
              element={
                <RutaProtegida>
                  <MiCuenta />
                </RutaProtegida>
              }
            />

            {/* RUTAS PRIVADAS SOLO PARA EL ADMIN (un CLIENTE va a /no-autorizado) */}
            <Route
              path="/admin"
              element={
                <RutaProtegida roles={['ADMIN']}>
                  <AdminPanel />
                </RutaProtegida>
              }
            />
            <Route
              path="/admin/productos/nuevo"
              element={
                <RutaProtegida roles={['ADMIN']}>
                  <ProductoFormulario />
                </RutaProtegida>
              }
            />
            <Route
              path="/admin/productos/:id/editar"
              element={
                <RutaProtegida roles={['ADMIN']}>
                  <ProductoFormulario />
                </RutaProtegida>
              }
            />

            <Route path="/no-autorizado" element={<NoAutorizado />} />
            {/* cualquier otra URL -> pagina 404 */}
            <Route path="*" element={<NoEncontrada />} />
          </Routes>
        </div>
      </Container>

      <Footer />
    </div>
  );
}

export default App;
