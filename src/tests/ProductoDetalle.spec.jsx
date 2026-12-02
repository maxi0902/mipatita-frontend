import { screen, fireEvent } from '@testing-library/react';
import ProductoDetalle from '../pages/ProductoDetalle.jsx';
import productosService from '../services/productosService.js';
import { dibujar, PRODUCTOS, errorDeApi } from './utilidades.jsx';

// Pruebas de la RUTA DINAMICA /productos/:id
describe('Página ProductoDetalle (ruta dinámica /productos/:id)', () => {
  test('lee el id de la URL, pide ese producto y lo puede agregar al carrito', async () => {
    jest.spyOn(productosService, 'obtenerProducto').mockResolvedValue(PRODUCTOS[1]);
    const onAgregarMock = jest.fn();

    // la URL es /productos/2 -> useParams entrega id = "2"
    dibujar(<ProductoDetalle onAgregar={onAgregarMock} />, { ruta: '/productos/2', patron: '/productos/:id' });

    expect(await screen.findByRole('heading', { name: 'Comida Adulto Mock' })).toBeInTheDocument();
    expect(productosService.obtenerProducto).toHaveBeenCalledWith('2');
    expect(screen.getByText('$2.000')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Agregar al carrito' }));
    expect(onAgregarMock).toHaveBeenCalledWith(PRODUCTOS[1]);
    expect(screen.getByText('Comida Adulto Mock se agregó al carrito 🐾')).toBeInTheDocument();
  });

  test('si el producto no existe (404) muestra un aviso', async () => {
    jest.spyOn(productosService, 'obtenerProducto').mockRejectedValue(errorDeApi(404, { mensaje: 'No existe' }));

    dibujar(<ProductoDetalle onAgregar={() => {}} />, { ruta: '/productos/999', patron: '/productos/:id' });

    expect(await screen.findByText('Este producto no existe.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toHaveAttribute('href', '/productos');
  });
});
