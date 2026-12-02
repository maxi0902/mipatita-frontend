// =====================================================
// Configuracion de JEST (las pruebas unitarias)
// Se ejecuta con:  npm test
// Cobertura con:   npm run test:cobertura
// =====================================================
module.exports = {
  // jsdom = un navegador "de mentira" para dibujar los componentes de React
  testEnvironment: 'jsdom',

  // archivo que se carga antes de cada prueba (agrega toBeInTheDocument, etc.)
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],

  // las pruebas son los archivos .spec.js y .spec.jsx de src/tests
  testMatch: ['<rootDir>/src/tests/**/*.spec.{js,jsx}'],

  // si un componente importa un .css, Jest lo cambia por un objeto vacio
  moduleNameMapper: {
    '\\.css$': '<rootDir>/src/tests/mocks/estiloMock.js'
  },

  // de que archivos se mide la cobertura
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/main.jsx', '!src/setupTests.js', '!src/tests/**'],
  coverageReporters: ['text', 'text-summary', 'html']
};
