import { screen, fireEvent } from '@testing-library/react';
import Navbar from '../components/organisms/Navbar.jsx';
import { dibujar, sesionFalsa, ADMIN } from './utilidades.jsx';

// Pruebas del Navbar: props (contador), estado (menu) y contexto (sesion)
describe('Componente Navbar', () => {
  test('sin sesión muestra "Iniciar sesión" y el contador del carrito que llega por props', () => {
    dibujar(<Navbar cantidadCarrito={3} />, { sesion: sesionFalsa(null) });

    expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/login');
    expect(document.getElementById('contadorNavbar')).toHaveTextContent('3');
  });

  test('el botón hamburguesa abre y cierra el menú (estado menuAbierto)', () => {
    dibujar(<Navbar cantidadCarrito={0} />);
    const boton = screen.getByRole('button', { name: 'Abrir menú' });

    expect(boton).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(boton);
    expect(boton).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(boton);
    expect(boton).toHaveAttribute('aria-expanded', 'false');
  });

  test('el ADMIN ve su nombre, el panel de administración y puede cerrar sesión', () => {
    const sesion = sesionFalsa(ADMIN);
    dibujar(<Navbar cantidadCarrito={0} />, { sesion });

    expect(screen.queryByRole('link', { name: 'Iniciar sesión' })).not.toBeInTheDocument();

    // abre el menu del usuario (NavDropdown)
    fireEvent.click(screen.getByRole('button', { name: '👤 Beto' }));
    expect(screen.getByRole('link', { name: 'Panel de administración' })).toHaveAttribute('href', '/admin');

    fireEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }));
    expect(sesion.cerrarSesion).toHaveBeenCalledTimes(1);
  });
});
