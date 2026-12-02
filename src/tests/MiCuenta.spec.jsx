import { screen, fireEvent } from '@testing-library/react';
import MiCuenta from '../pages/MiCuenta.jsx';
import usuariosService from '../services/usuariosService.js';
import { dibujar, sesionFalsa, CLIENTE } from './utilidades.jsx';

// Pruebas de la pagina privada Mi cuenta
describe('Página MiCuenta', () => {
  test('muestra los datos del cliente con sesión y valida el teléfono', () => {
    dibujar(<MiCuenta />, { sesion: sesionFalsa(CLIENTE) });

    expect(screen.getByText('ana@correo.cl')).toBeInTheDocument();
    expect(screen.getByText('Cliente')).toBeInTheDocument();
    expect(screen.getByLabelText('Nombre:')).toHaveValue('Ana Cliente'); // el formulario parte con sus datos

    fireEvent.change(screen.getByLabelText('Teléfono (opcional):'), { target: { value: '12' } });
    expect(screen.getByText(/entre 8 y 15 números/)).toBeInTheDocument();
  });

  test('guarda los cambios con PUT /usuarios/me y actualiza la sesión', async () => {
    const actualizado = { ...CLIENTE, telefono: '+56 9 1234 5678' };
    jest.spyOn(usuariosService, 'actualizarMiPerfil').mockResolvedValue(actualizado);
    const sesion = sesionFalsa(CLIENTE);
    dibujar(<MiCuenta />, { sesion });

    fireEvent.change(screen.getByLabelText('Teléfono (opcional):'), { target: { value: '+56 9 1234 5678' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));

    expect(await screen.findByText('Tus datos se guardaron correctamente.')).toBeInTheDocument();
    expect(usuariosService.actualizarMiPerfil).toHaveBeenCalledWith({
      nombre: 'Ana Cliente', telefono: '+56 9 1234 5678', direccion: ''
    });
    expect(sesion.actualizarUsuario).toHaveBeenCalledWith(actualizado);
  });
});
