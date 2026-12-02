import { screen, fireEvent } from '@testing-library/react';
import ProductoCard from '../components/molecules/ProductoCard.jsx';
import { dibujar } from './utilidades.jsx';

// Pruebas del componente ProductoCard (props y eventos)
describe('Componente ProductoCard', () => {
  // producto de prueba (mock de datos) para no depender de la base de datos
  const productoMock = {
    id: 99,
    nombre: 'Snack de Prueba',
    categoria: 'Snacks',
    descripcion: 'Producto inventado solo para la prueba',
    precio: 12990,
    imagen: '/assets/Comida5.jpg',
    seccion: 'adultos',
    destacado: false
  };

  test('muestra los datos que recibe por props', () => {
    dibujar(<ProductoCard producto={productoMock} mostrarBoton={true} onAgregar={() => {}} />);

    expect(screen.getByText('Snack de Prueba')).toBeInTheDocument();
    expect(screen.getByText('Snacks')).toBeInTheDocument();
    expect(screen.getByText('Producto inventado solo para la prueba')).toBeInTheDocument();
    expect(screen.getByText('$12.990')).toBeInTheDocument();          // precio con formato chileno
    expect(screen.getByAltText('Snack de Prueba')).toBeInTheDocument(); // imagen con texto alternativo
  });

  test('al hacer click en "Agregar al carrito" llama a onAgregar con el producto', () => {
    // MOCK de funcion: jest.fn() recuerda si la llamaron y con que datos
    const onAgregarMock = jest.fn();

    dibujar(<ProductoCard producto={productoMock} mostrarBoton={true} onAgregar={onAgregarMock} />);
    fireEvent.click(screen.getByRole('button', { name: 'Agregar al carrito' }));

    expect(onAgregarMock).toHaveBeenCalledTimes(1);
    expect(onAgregarMock).toHaveBeenCalledWith(productoMock);
  });

  test('sin mostrarBoton no hay botón, y el nombre lleva al detalle /productos/:id', () => {
    dibujar(<ProductoCard producto={productoMock} mostrarBoton={false} />);

    expect(screen.queryByRole('button', { name: 'Agregar al carrito' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Snack de Prueba' })).toHaveAttribute('href', '/productos/99');
  });
});
