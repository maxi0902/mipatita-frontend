import { screen, fireEvent } from '@testing-library/react';
import ProductoFormulario from '../pages/admin/ProductoFormulario.jsx';
import productosService from '../services/productosService.js';
import { dibujar, sesionFalsa, ADMIN, PRODUCTOS, errorDeApi } from './utilidades.jsx';

// Pruebas del formulario de productos (crear y editar)
describe('Página ProductoFormulario', () => {
  const NUEVO = { ruta: '/admin/productos/nuevo', patron: '/admin/productos/nuevo', sesion: sesionFalsa(ADMIN) };

  function llenarFormulario() {
    fireEvent.change(screen.getByLabelText('Nombre:'), { target: { value: 'Snack Dental' } });
    fireEvent.change(screen.getByLabelText('Categoría:'), { target: { value: 'Snacks y Premios' } });
    fireEvent.change(screen.getByLabelText('Descripción:'), { target: { value: 'Limpia los dientes.' } });
    fireEvent.change(screen.getByLabelText('Precio (CLP):'), { target: { value: '4990' } });
    fireEvent.change(screen.getByLabelText('Sección:'), { target: { value: 'adultos' } });
    fireEvent.change(screen.getByLabelText('Imagen:'), { target: { value: '/assets/Comida5.jpg' } });
    fireEvent.click(screen.getByLabelText('Mostrar en destacados'));
  }

  test('vacío muestra un error en cada campo y no llama a la API', () => {
    const crear = jest.spyOn(productosService, 'crearProducto');
    dibujar(<ProductoFormulario />, NUEVO);

    fireEvent.click(screen.getByRole('button', { name: 'Crear producto' }));

    expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('El precio es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('Elige una sección.')).toBeInTheDocument();
    expect(screen.getByLabelText('Nombre:')).toHaveClass('is-invalid');
    expect(crear).not.toHaveBeenCalled();
  });

  test('con datos válidos crea el producto (precio como número) y vuelve al panel', async () => {
    const crear = jest.spyOn(productosService, 'crearProducto').mockResolvedValue({ id: 10 });
    dibujar(<ProductoFormulario />, NUEVO);

    llenarFormulario();
    fireEvent.click(screen.getByRole('button', { name: 'Crear producto' }));

    expect(await screen.findByText('Ruta actual: /admin')).toBeInTheDocument();
    expect(crear).toHaveBeenCalledWith({
      nombre: 'Snack Dental',
      categoria: 'Snacks y Premios',
      descripcion: 'Limpia los dientes.',
      precio: 4990,
      imagen: '/assets/Comida5.jpg',
      seccion: 'adultos',
      destacado: true
    });
  });

  test('al editar carga el producto de la URL y muestra los errores que devuelve Spring (400)', async () => {
    jest.spyOn(productosService, 'obtenerProducto').mockResolvedValue(PRODUCTOS[0]);
    jest.spyOn(productosService, 'actualizarProducto').mockRejectedValue(
      errorDeApi(400, { mensaje: 'Hay campos con errores.', errores: { nombre: 'Ese nombre no está permitido.' } })
    );
    dibujar(<ProductoFormulario />, {
      ruta: '/admin/productos/1/editar', patron: '/admin/productos/:id/editar', sesion: sesionFalsa(ADMIN)
    });

    // el formulario parte lleno con los datos del producto 1
    expect(await screen.findByDisplayValue('Comida Cachorro Mock')).toBeInTheDocument();
    expect(productosService.obtenerProducto).toHaveBeenCalledWith('1');

    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));

    expect(await screen.findByText('Ese nombre no está permitido.')).toBeInTheDocument();
    expect(screen.getByText('Hay campos con errores.')).toBeInTheDocument();
  });
});
