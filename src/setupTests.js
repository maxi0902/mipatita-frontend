// Se ejecuta antes de cada archivo de pruebas.

// agrega comparaciones para el DOM: toBeInTheDocument, toHaveClass, toHaveValue...
import '@testing-library/jest-dom';

// React Router usa TextEncoder, que el navegador de pruebas (jsdom) no trae
import { TextEncoder, TextDecoder } from 'node:util';

Object.assign(globalThis, { TextEncoder, TextDecoder });

// cada prueba parte con el localStorage limpio (carrito y token)
beforeEach(() => {
  localStorage.clear();
});

// y despues de cada prueba se devuelven las funciones reales que se espiaron con jest.spyOn
afterEach(() => {
  jest.restoreAllMocks();
});
