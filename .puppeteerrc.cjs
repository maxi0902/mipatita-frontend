// Configuracion de puppeteer
// Puppeteer descarga un Chrome solo para pruebas (Chrome for Testing).
// Karma lo usa para abrir el navegador, asi funciona en cualquier PC
// aunque no tenga Google Chrome instalado.
// La version "headless shell" no la necesitamos, asi que no se descarga.
module.exports = {
  'chrome-headless-shell': {
    skipDownload: true
  }
};
