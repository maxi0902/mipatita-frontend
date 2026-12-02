import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Navbar as BarraBootstrap, Nav, NavDropdown, Container, Badge } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext.jsx';

// ORGANISMO: encabezado + menu de navegacion (Navbar de React-Bootstrap)
// props:
//   - cantidadCarrito: numero de productos que hay en el carrito
// La sesion (usuario, esAdmin) la lee del AuthContext con useAuth().
function Navbar({ cantidadCarrito }) {
  const { usuario, esAdmin, cerrarSesion } = useAuth();
  const navegar = useNavigate();

  // estado para abrir y cerrar el menu en celulares (boton hamburguesa)
  const [menuAbierto, setMenuAbierto] = useState(false);

  function cerrarMenu() {
    setMenuAbierto(false);
  }

  function salir() {
    cerrarSesion();
    cerrarMenu();
    navegar('/');
  }

  return (
    <header>
      <div className="encabezado text-center py-4 px-3">
        <h1>MiPatita Shop 🐾</h1>
        <p className="mb-0">Artículos para Mascotas 🐾</p>
      </div>

      {/* expand="lg": desde 992px el menu se ve completo,
          en celulares y tablets se esconde detras del boton hamburguesa.
          expanded + onToggle: el estado menuAbierto decide si se ve o no */}
      <BarraBootstrap
        expand="lg"
        variant="dark"
        className="menu-principal"
        expanded={menuAbierto}
        onToggle={setMenuAbierto}
      >
        <Container>
          <BarraBootstrap.Brand as={Link} to="/" className="fw-bold" onClick={cerrarMenu}>
            🐾 MiPatita
          </BarraBootstrap.Brand>

          <BarraBootstrap.Toggle aria-controls="menu-navegacion" label="Abrir menú" aria-expanded={menuAbierto} />

          <BarraBootstrap.Collapse id="menu-navegacion">
            {/* NavLink le pone la clase "active" al link de la pagina actual */}
            <Nav as="ul" className="mx-auto">
              <Nav.Item as="li">
                <Nav.Link as={NavLink} to="/" end onClick={cerrarMenu}>Inicio</Nav.Link>
              </Nav.Item>
              <Nav.Item as="li">
                <Nav.Link as={NavLink} to="/productos" onClick={cerrarMenu}>Productos</Nav.Link>
              </Nav.Item>
              <Nav.Item as="li">
                <Nav.Link as={NavLink} to="/nosotros" onClick={cerrarMenu}>Nosotros</Nav.Link>
              </Nav.Item>
              <Nav.Item as="li">
                <Nav.Link as={NavLink} to="/contacto" onClick={cerrarMenu}>Contáctanos</Nav.Link>
              </Nav.Item>
            </Nav>

            {/* parte de la sesion: cambia segun si hay usuario o no */}
            <Nav className="me-lg-2 menu-sesion">
              {usuario === null ? (
                <Nav.Link as={NavLink} to="/login" onClick={cerrarMenu}>Iniciar sesión</Nav.Link>
              ) : (
                <NavDropdown title={'👤 ' + usuario.nombre.split(' ')[0]} id="menu-usuario" align="end">
                  <NavDropdown.Item as={Link} to="/mi-cuenta" onClick={cerrarMenu}>Mi cuenta</NavDropdown.Item>
                  {esAdmin && (
                    <NavDropdown.Item as={Link} to="/admin" onClick={cerrarMenu}>Panel de administración</NavDropdown.Item>
                  )}
                  <NavDropdown.Divider />
                  <NavDropdown.Item as="button" onClick={salir}>Cerrar sesión</NavDropdown.Item>
                </NavDropdown>
              )}
            </Nav>

            {/* es un link (lleva a otra pagina) con forma de boton */}
            <Link to="/productos" className="btn btn-carrito" onClick={cerrarMenu}>
              🛒 Carrito <Badge bg="light" text="dark" id="contadorNavbar">{cantidadCarrito}</Badge>
            </Link>
          </BarraBootstrap.Collapse>
        </Container>
      </BarraBootstrap>
    </header>
  );
}

export default Navbar;
