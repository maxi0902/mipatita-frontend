import { screen, fireEvent } from '@testing-library/react';
import Registro from '../pages/Registro.jsx';
import { dibujar, sesionFalsa, errorDeApi } from './utilidades.jsx';

// Pruebas de la pagina para crear una cuenta
describe('Página Registro', () => {
  function llenar(datos) {
    fireEvent.change(screen.getByLabelText('Nombre:'), { target: { value: datos.nombre } });
    fireEvent.change(screen.getByLabelText('Correo:'), { target: { value: datos.correo } });
    fireEvent.change(screen.getByLabelText('Contraseña:'), { target: { value: datos.password } });
    fireEvent.change(screen.getByLabelText('Repite la contraseña:'), { target: { value: datos.confirmacion } });
  }

  test('si las contraseñas no coinciden muestra el error y no crea la cuenta', () => {
    const sesion = sesionFalsa(null);
    dibujar(<Registro />, { sesion });

    llenar({ nombre: 'Ana', correo: 'ana@correo.cl', password: 'patita2026', confirmacion: 'patita2025' });
    fireEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }));

    expect(screen.getByText('Las contraseñas no coinciden.')).toBeInTheDocument();
    expect(sesion.registrarse).not.toHaveBeenCalled();
  });

  test('con datos válidos llama a registrarse (sin mandar la confirmación) y va a Mi cuenta', async () => {
    const sesion = sesionFalsa(null, { registrarse: jest.fn().mockResolvedValue({ nombre: 'Ana', rol: 'CLIENTE' }) });
    dibujar(<Registro />, { sesion, ruta: '/registro', patron: '/registro' });

    llenar({ nombre: 'Ana', correo: 'ana@correo.cl', password: 'patita2026', confirmacion: 'patita2026' });
    fireEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }));

    expect(await screen.findByText('Ruta actual: /mi-cuenta')).toBeInTheDocument();
    expect(sesion.registrarse).toHaveBeenCalledWith({ nombre: 'Ana', correo: 'ana@correo.cl', password: 'patita2026' });
  });

  test('si el correo ya existe (409) muestra el mensaje de Spring Boot', async () => {
    const sesion = sesionFalsa(null, {
      registrarse: jest.fn().mockRejectedValue(errorDeApi(409, { mensaje: 'Ese correo ya tiene una cuenta.' }))
    });
    dibujar(<Registro />, { sesion });

    llenar({ nombre: 'Ana', correo: 'ana@correo.cl', password: 'patita2026', confirmacion: 'patita2026' });
    fireEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }));

    expect(await screen.findByText('Ese correo ya tiene una cuenta.')).toBeInTheDocument();
  });
});
