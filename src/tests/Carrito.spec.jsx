import { render, screen, fireEvent } from '@testing-library/react';
import Carrito from '../components/organisms/Carrito.jsx';

// Pruebas del componente Carrito (lo que se muestra en el DOM)
describe('Componente Carrito', () => {
  test('muestra la cantidad, el total y el botón X avisa qué producto quitar', () => {
    const carritoMock = [
      { id: 1, nombre: 'Producto A', precio: 10000 },
      { id: 2, nombre: 'Producto B', precio: 5990 }
    ];
    const onEliminarMock = jest.fn();

    const { container } = render(
      <Carrito carrito={carritoMock} mensaje="" onEliminar={onEliminarMock} onVaciar={() => {}} />
    );

    expect(container.querySelector('#cantidadCarrito')).toHaveTextContent('2');
    expect(container.querySelector('#totalCarrito')).toHaveTextContent('$15.990');
    expect(container.querySelectorAll('#listaCarrito li')).toHaveLength(2);

    // click en la X del segundo producto (posicion 1)
    fireEvent.click(screen.getByRole('button', { name: 'Quitar Producto B' }));
    expect(onEliminarMock).toHaveBeenCalledWith(1);
  });

  test('vacío muestra un aviso y el botón "Vaciar carrito" llama a onVaciar', () => {
    const onVaciarMock = jest.fn();

    render(<Carrito carrito={[]} mensaje="Carrito vaciado" onEliminar={() => {}} onVaciar={onVaciarMock} />);

    expect(screen.getByText('Tu carrito está vacío')).toBeInTheDocument();
    expect(screen.getByText('Carrito vaciado')).toBeInTheDocument(); // el mensaje llega por props

    fireEvent.click(screen.getByRole('button', { name: 'Vaciar carrito' }));
    expect(onVaciarMock).toHaveBeenCalledTimes(1);
  });
});
