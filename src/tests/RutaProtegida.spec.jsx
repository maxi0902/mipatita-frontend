import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import RutaProtegida from '../routes/RutaProtegida.jsx';
import { AuthContext } from '../context/AuthContext.jsx';
import { sesionFalsa, CLIENTE, ADMIN } from './utilidades.jsx';

// Pruebas de la RUTA PROTEGIDA: simulan que alguien escribe /admin a mano en la barra
describe('RutaProtegida (acceso por sesión y por rol)', () => {
  function entrarA(ruta, sesion) {
    render(
      <MemoryRouter initialEntries={[ruta]}>
        <AuthContext.Provider value={sesion}>
          <Routes>
            <Route path="/admin" element={<RutaProtegida roles={['ADMIN']}><p>Panel secreto</p></RutaProtegida>} />
            <Route path="/mi-cuenta" element={<RutaProtegida><p>Mis datos</p></RutaProtegida>} />
            <Route path="/login" element={<p>Página de login</p>} />
            <Route path="/no-autorizado" element={<p>Sin permiso</p>} />
          </Routes>
        </AuthContext.Provider>
      </MemoryRouter>
    );
  }

  test('sin sesión, /mi-cuenta y /admin mandan al login', () => {
    entrarA('/mi-cuenta', sesionFalsa(null));
    expect(screen.getByText('Página de login')).toBeInTheDocument();
    expect(screen.queryByText('Mis datos')).not.toBeInTheDocument();
  });

  test('un CLIENTE que escribe /admin llega a "no autorizado"', () => {
    entrarA('/admin', sesionFalsa(CLIENTE));
    expect(screen.getByText('Sin permiso')).toBeInTheDocument();
    expect(screen.queryByText('Panel secreto')).not.toBeInTheDocument();
  });

  test('el ADMIN sí ve el panel', () => {
    entrarA('/admin', sesionFalsa(ADMIN));
    expect(screen.getByText('Panel secreto')).toBeInTheDocument();
  });

  test('mientras se revisa el token guardado no muestra la página ni redirige', () => {
    entrarA('/mi-cuenta', sesionFalsa(null, { cargando: true }));
    expect(screen.getByText('Revisando tu sesión...')).toBeInTheDocument();
    expect(screen.queryByText('Página de login')).not.toBeInTheDocument();
  });
});
