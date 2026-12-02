import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider, useAuth } from '../context/AuthContext.jsx';
import authService from '../services/authService.js';
import usuariosService from '../services/usuariosService.js';
import { guardarToken, leerToken } from '../utils/sesion.js';
import { errorDeApi } from './utilidades.jsx';

// componente de prueba que USA el contexto, como lo haria el Navbar
function Consumidor() {
  const { usuario, cargando, iniciarSesion, cerrarSesion } = useAuth();
  if (cargando) {
    return <p>Revisando...</p>;
  }
  return (
    <div>
      <p>{usuario ? 'Hola ' + usuario.nombre : 'Sin sesión'}</p>
      <button onClick={() => iniciarSesion('ana@correo.cl', 'patita2026')}>Entrar</button>
      <button onClick={cerrarSesion}>Salir</button>
    </div>
  );
}

// Pruebas del AuthContext: donde se guarda el token y quien inicio sesion
describe('AuthContext (sesión y token)', () => {
  test('iniciarSesion guarda el token en localStorage y cerrarSesion lo borra', async () => {
    jest.spyOn(authService, 'login').mockResolvedValue({
      token: 'token-falso', usuario: { nombre: 'Ana', rol: 'CLIENTE' }
    });

    render(<AuthProvider><Consumidor /></AuthProvider>);
    expect(screen.getByText('Sin sesión')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(await screen.findByText('Hola Ana')).toBeInTheDocument();
    expect(authService.login).toHaveBeenCalledWith('ana@correo.cl', 'patita2026');
    expect(leerToken()).toBe('token-falso');

    fireEvent.click(screen.getByRole('button', { name: 'Salir' }));
    expect(screen.getByText('Sin sesión')).toBeInTheDocument();
    expect(leerToken()).toBeNull();
  });

  test('si el token guardado ya no sirve (401), lo borra al abrir la página', async () => {
    guardarToken('token-vencido');
    jest.spyOn(usuariosService, 'obtenerMiPerfil').mockRejectedValue(errorDeApi(401));

    render(<AuthProvider><Consumidor /></AuthProvider>);

    expect(screen.getByText('Revisando...')).toBeInTheDocument();
    expect(await screen.findByText('Sin sesión')).toBeInTheDocument();
    expect(usuariosService.obtenerMiPerfil).toHaveBeenCalledTimes(1);
    expect(leerToken()).toBeNull();
  });
});
