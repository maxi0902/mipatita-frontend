import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import productosService from '../services/productosService.js';
import { PRODUCTOS } from './utilidades.jsx';

// Prueba del FLUJO DEL USUARIO en la app completa
// (navegacion + estado compartido entre Navbar y Productos)
describe('App completa (flujo del usuario)', () => {
  test('el usuario entra a Productos, agrega un producto y el contador del Navbar sube a 1', async () => {
    jest.spyOn(productosService, 'obtenerProductos').mockResolvedValue(PRODUCTOS);

    // MemoryRouter es un router "de mentira" para las pruebas (parte en "/")
    render(
      <MemoryRouter initialEntries={['/']}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>
    );

    // 1) parte en el Inicio con el carrito en 0
    expect(screen.getByText('Bienvenido a MiPatita Shop')).toBeInTheDocument();
    expect(document.getElementById('contadorNavbar')).toHaveTextContent('0');

    // 2) hace click en "Productos" en el menu
    fireEvent.click(screen.getByRole('link', { name: 'Productos' }));

    // 3) espera que carguen los productos y aprieta el primer "Agregar al carrito"
    const botones = await screen.findAllByRole('button', { name: 'Agregar al carrito' });
    fireEvent.click(botones[0]);

    // 4) el estado de App cambio y se actualizaron DOS componentes distintos
    expect(document.getElementById('contadorNavbar')).toHaveTextContent('1');  // Navbar
    expect(document.getElementById('cantidadCarrito')).toHaveTextContent('1'); // Carrito
    expect(screen.getByText('Comida Cachorro Mock se agregó al carrito 🐾')).toBeInTheDocument();

    // 5) el carrito tambien quedo guardado en localStorage
    expect(localStorage.getItem('carritoMiPatita')).toContain('Comida Cachorro Mock');
  });
});
