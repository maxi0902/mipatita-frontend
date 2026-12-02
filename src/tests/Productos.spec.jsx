import { screen, within } from '@testing-library/react';
import Productos from '../pages/Productos.jsx';
import productosService from '../services/productosService.js';
import { dibujar, PRODUCTOS } from './utilidades.jsx';

// Pruebas de la pagina Productos usando un MOCK del servicio
describe('Página Productos (con servicio simulado)', () => {
  function dibujarProductos() {
    dibujar(<Productos carrito={[]} onAgregar={() => {}} onEliminar={() => {}} onVaciar={() => {}} />);
  }

  test('muestra los productos que entrega el servicio, cada uno en su sección', async () => {
    // MOCK: jest.spyOn reemplaza la funcion real (que llama a Spring Boot con Axios)
    // por una falsa que responde al tiro con nuestros productos de prueba.
    jest.spyOn(productosService, 'obtenerProductos').mockResolvedValue(PRODUCTOS);

    dibujarProductos();

    // mientras la promesa no termina se ve el texto de carga
    expect(screen.getByText('Cargando productos...')).toBeInTheDocument();

    // findByText ESPERA a que el componente se actualice con los datos (useEffect + useState)
    expect(await screen.findByText('Comida Cachorro Mock')).toBeInTheDocument();
    expect(productosService.obtenerProductos).toHaveBeenCalledTimes(1);

    // cada producto quedo en la seccion que le corresponde
    const secciones = document.querySelectorAll('.seccion-productos');
    expect(secciones).toHaveLength(2);
    expect(within(secciones[0]).getByText('Comida Cachorro Mock')).toBeInTheDocument();
    expect(within(secciones[0]).queryByText('Comida Adulto Mock')).not.toBeInTheDocument();
    expect(within(secciones[1]).getByText('Comida Adulto Mock')).toBeInTheDocument();
  });

  test('si la API no responde, avisa con un mensaje de error', async () => {
    jest.spyOn(productosService, 'obtenerProductos').mockRejectedValue(new Error('Network Error'));

    dibujarProductos();

    expect(await screen.findByText(/No se pudieron cargar los productos/)).toBeInTheDocument();
  });
});
