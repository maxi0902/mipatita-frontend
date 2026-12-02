import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar as BarraBootstrap, Nav, Container, Badge } from 'react-bootstrap';

// ORGANISMO: encabezado + menu de navegacion (Navbar de React-Bootstrap)
// props:
//   - cantidadCarrito: numero de productos que hay en el carrito
function Navbar({ cantidadCarrito }) {
  // estado para abrir y cerrar el menu en celulares (boton hamburguesa)
  const [menuAbierto, setMenuAbierto] = useState(false);

  function cerrarMenu() {
    setMenuAbierto(false);
  }

  return (
    <header>
      <div className="encabezado text-center py-4 px-3">
        <h1>MiPatita Shop 🐾</h1>
        <p className="mb-0">Artículos para Mascotas 🐾</p>
      </div>

      {/* expand="md": desde tablet (768px) el menu se ve completo,
          en celulares se esconde detras del boton hamburguesa.
          expanded + onToggle: el estado menuAbierto decide si se ve o no */}
      <BarraBootstrap
        expand="md"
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
