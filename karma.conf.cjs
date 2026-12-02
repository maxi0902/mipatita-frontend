// =====================================================================
// CONFIGURACION DE KARMA
// Karma es el "corredor" de pruebas: abre un navegador real, le carga
// nuestras pruebas y Jasmine las ejecuta. Despues muestra los resultados
// en la terminal, en el navegador y genera el reporte de cobertura.
//
// Comandos:
//   npm test             -> abre el navegador y se queda mirando cambios
//   npm run test:una-vez -> corre todo una vez y se cierra
// =====================================================================

// ---------------------------------------------------------------------
// Navegador
// Usamos el Chrome que descarga puppeteer (Chrome for Testing).
// Asi todos los del grupo abren el mismo navegador al probar,
// tengan o no Google Chrome instalado en su computador.
// ---------------------------------------------------------------------
process.env.CHROME_BIN = require('puppeteer').executablePath();

// karma usa una funcion antigua de Node y aparece un aviso (DeprecationWarning).
// No es un error de nuestro proyecto, asi que lo ocultamos para que la terminal se vea limpia.
process.noDeprecation = true;

module.exports = function (config) {
  config.set({
    // 1) FRAMEWORKS
    // jasmine: para escribir las pruebas (describe, it, expect, spyOn)
    // webpack: para juntar nuestros archivos .jsx y que el navegador los entienda
    frameworks: ['jasmine', 'webpack'],

    plugins: [
      require('karma-jasmine'),
      require('karma-webpack'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage')
    ],

    // 2) ARCHIVOS
    // las pruebas estan en src/tests y terminan en .spec.js o .spec.jsx
    // las imagenes de public/assets se sirven para que no salgan errores 404
    files: [
      { pattern: 'src/tests/**/*.spec.js', watched: false },
      { pattern: 'src/tests/**/*.spec.jsx', watched: false },
      { pattern: 'public/assets/*', watched: false, included: false, served: true }
    ],

    // cuando un componente pide "/assets/Comida1.jpg" karma lo busca en public/assets
    proxies: {
      '/assets/': '/base/public/assets/'
    },

    // 3) PREPROCESADORES
    // antes de mandar las pruebas al navegador pasan por webpack
    preprocessors: {
      'src/tests/**/*.spec.js': ['webpack'],
      'src/tests/**/*.spec.jsx': ['webpack']
    },

    // 4) WEBPACK + BABEL
    // Babel transforma el JSX y el JavaScript moderno.
    // El plugin "istanbul" marca nuestro codigo para medir la cobertura.
    webpack: {
      mode: 'development',
      devtool: 'inline-source-map',
      resolve: {
        extensions: ['.js', '.jsx']
      },
      module: {
        rules: [
          {
            test: /\.(js|jsx)$/,
            exclude: /node_modules/,
            use: {
              loader: 'babel-loader',
              options: {
                presets: [
                  ['@babel/preset-env', { targets: { chrome: '110' } }],
                  ['@babel/preset-react', { runtime: 'automatic' }]
                ],
                plugins: [
                  // no medimos la cobertura de las pruebas, solo del codigo de la app
                  ['istanbul', { exclude: ['src/tests/**'] }]
                ]
              }
            }
          }
        ]
      }
    },

    // 5) REPORTES
    // progress: muestra el avance en la terminal
    // kjhtml:   muestra los resultados de Jasmine en la ventana del navegador
    // coverage: genera el reporte de cobertura en la carpeta coverage/
    reporters: ['progress', 'kjhtml', 'coverage'],

    coverageReporter: {
      dir: 'coverage/',
      reporters: [
        { type: 'html', subdir: 'html' },  // abrir coverage/html/index.html
        { type: 'text-summary' }           // resumen en la terminal
      ]
    },

    client: {
      clearContext: false, // deja los resultados de Jasmine visibles en el navegador
      jasmine: {
        random: false      // las pruebas corren siempre en el mismo orden (1 al 10)
      }
    },

    // 6) NAVEGADOR Y EJECUCION
    browsers: ['Chrome'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,  // si guardamos un archivo, las pruebas se vuelven a ejecutar
    singleRun: false  // el navegador se queda abierto
  });
};
