import { screen, fireEvent, waitFor } from '@testing-library/react';
import AdminPanel from '../pages/admin/AdminPanel.jsx';
import productosService from '../services/productosService.js';
import usuariosService from '../services/usuariosService.js';
import { dibujar, sesionFalsa, ADMIN, CLIENTE, PRODUCTOS } from './utilidades.jsx';

// Pruebas del panel de administracion (servicios simulados con jest.spyOn)
describe('Página AdminPanel', () => {
  beforeEach(() => {
    jest.spyOn(productosService, 'obtenerProductos').mockResolvedValue(PRODUCTOS);
    jest.spyOn(usuariosService, 'listarClientes').mockResolvedValue([CLIENTE]);
  });

  test('muestra la tabla de productos y la cantidad de clientes registrados', async () => {
    dibujar(<AdminPanel />, { sesion: sesionFalsa(ADMIN) });

    expect(await screen.findByText('Comida Cachorro Mock')).toBeInTheDocument();
    expect(screen.getByText('Comida Adulto Mock')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Productos (2)' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Clientes (1)' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Editar Comida Adulto Mock' })).toHaveAttribute('href', '/admin/productos/2/editar');
  });

  test('eliminar pide confirmación, llama a la API con el id y quita la fila', async () => {
    jest.spyOn(productosService, 'eliminarProducto').mockResolvedValue();
    dibujar(<AdminPanel />, { sesion: sesionFalsa(ADMIN) });

    fireEvent.click(await screen.findByRole('button', { name: 'Eliminar Comida Cachorro Mock' }));

    // aparece la ventana (Modal) y todavia NO se borro nada
    expect(screen.getByText('Eliminar producto')).toBeInTheDocument();
    expect(productosService.eliminarProducto).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Sí, eliminar' }));

    expect(await screen.findByText('Se eliminó "Comida Cachorro Mock".')).toBeInTheDocument();
    expect(productosService.eliminarProducto).toHaveBeenCalledWith(1);
    await waitFor(() => {
      expect(screen.queryByRole('button', { name: 'Eliminar Comida Cachorro Mock' })).not.toBeInTheDocument();
    });
  });
});
