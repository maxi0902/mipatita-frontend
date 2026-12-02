import { render, screen, fireEvent } from '@testing-library/react';
import FormularioContacto from '../components/organisms/FormularioContacto.jsx';

// Pruebas del formulario de contacto (estado + validaciones en el DOM)
describe('Componente FormularioContacto', () => {
  test('si se envía vacío muestra los 4 errores y marca los campos en rojo', () => {
    const { container } = render(<FormularioContacto />);

    expect(container.querySelectorAll('.is-invalid')).toHaveLength(0); // antes de enviar, nada en rojo

    fireEvent.click(screen.getByRole('button', { name: 'Enviar Mensaje' }));

    expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('El correo es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('Selecciona o escribe el tipo de mascota.')).toBeInTheDocument();
    expect(screen.getByText('Escribe tu mensaje.')).toBeInTheDocument();

    // isInvalid de React-Bootstrap pone la clase is-invalid (borde rojo)
    expect(container.querySelectorAll('.is-invalid')).toHaveLength(4);
    expect(screen.getByLabelText('Nombre:')).toHaveClass('is-invalid');
    expect(screen.queryByText(/Mensaje enviado/)).not.toBeInTheDocument();
  });

  test('con datos correctos muestra el mensaje de éxito y limpia los campos', () => {
    render(<FormularioContacto />);

    // el usuario escribe en cada campo (se busca por el texto del <label>)
    fireEvent.change(screen.getByLabelText('Nombre:'), { target: { value: 'Camila' } });
    fireEvent.change(screen.getByLabelText('Correo:'), { target: { value: 'camila@duoc.cl' } });
    fireEvent.change(screen.getByLabelText('Tipo de mascota:'), { target: { value: 'Gato' } });
    fireEvent.change(screen.getByLabelText('Mensaje:'), { target: { value: '¿Tienen arena para gatos?' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar Mensaje' }));

    expect(screen.getByText('¡Mensaje enviado! 🐾 Te responderemos pronto.')).toBeInTheDocument();
    expect(screen.getByLabelText('Nombre:')).toHaveValue('');
  });
});
