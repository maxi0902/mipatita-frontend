import { screen, fireEvent } from '@testing-library/react';
import Login from '../pages/Login.jsx';
import { dibujar, sesionFalsa, errorDeApi } from './utilidades.jsx';

// Pruebas de la pagina de inicio de sesion
describe('Página Login', () => {
  function escribirYEntrar(correo, password) {
    fireEvent.change(screen.getByLabelText('Correo:'), { target: { value: correo } });
    fireEvent.change(screen.getByLabelText('Contraseña:'), { target: { value: password } });
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));
  }

  test('el formulario tiene label, placeholder y autocomplete en cada campo', () => {
    dibujar(<Login />);

    const correo = screen.getByLabelText('Correo:');
    expect(correo).toHaveAttribute('type', 'email');
    expect(correo).toHaveAttribute('placeholder', 'nombre@correo.cl');
    expect(correo).toHaveAttribute('autocomplete', 'username');
    expect(screen.getByLabelText('Contraseña:')).toHaveAttribute('autocomplete', 'current-password');
  });

  test('si se envía vacío muestra los errores y NO llama a la API', () => {
    const sesion = sesionFalsa(null);
    dibujar(<Login />, { sesion });

    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(screen.getByText('El correo es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument();
    expect(sesion.iniciarSesion).not.toHaveBeenCalled();
  });

  test('con datos correctos inicia sesión y el ADMIN llega al panel /admin', async () => {
    // mock: iniciarSesion responde como si Spring Boot aceptara el login
    const sesion = sesionFalsa(null, { iniciarSesion: jest.fn().mockResolvedValue({ nombre: 'Beto', rol: 'ADMIN' }) });
    dibujar(<Login />, { sesion, ruta: '/login', patron: '/login' });

    escribirYEntrar('beto@correo.cl', 'clave1234');

    expect(await screen.findByText('Ruta actual: /admin')).toBeInTheDocument();
    expect(sesion.iniciarSesion).toHaveBeenCalledWith('beto@correo.cl', 'clave1234');
  });

  test('si Spring Boot responde 401 muestra su mensaje de error', async () => {
    const sesion = sesionFalsa(null, {
      iniciarSesion: jest.fn().mockRejectedValue(errorDeApi(401, { mensaje: 'Correo o contraseña incorrectos.' }))
    });
    dibujar(<Login />, { sesion });

    escribirYEntrar('ana@correo.cl', 'equivocada1');

    expect(await screen.findByText('Correo o contraseña incorrectos.')).toBeInTheDocument();
  });
});
