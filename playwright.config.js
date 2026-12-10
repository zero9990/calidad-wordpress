// Configuración de Playwright para evaluar el sitio WordPress del IESTP Jorge Basadre.
// BASE_URL: sitio a evaluar · SALIDA: carpeta donde se guardan las evidencias de la corrida.
const { defineConfig } = require('@playwright/test');

const SALIDA = process.env.SALIDA || 'evidencias/corrida';

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,
  workers: 1,               // una petición a la vez: el servidor es compartido
  retries: 0,
  reporter: [
    ['html', { outputFolder: `${SALIDA}/e2e-html`, open: 'never' }],
    ['json', { outputFile: `${SALIDA}/e2e-resultados.json` }],
    ['list'],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'http://3.137.215.217/76089070_multisitio2/',
    screenshot: 'on',
    trace: 'retain-on-failure',
    locale: 'es-PE',
  },
});
