import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const testDir = defineBddConfig({
  features: 'features/*.feature',
  steps: 'steps/*.ts',
});

export default defineConfig({
  testDir,
  workers: 1,
  reporter: [
    ['html', { open: 'never' }],
    [
      'allure-playwright',
      {
        outputFolder: 'allure-results',
        detail: false, // Mantiene el reporte limpio ocultando sub-acciones técnicas
        environmentInfo: {
          Sistema: process.env.APP_NAME || 'No definido',
          Version: process.env.APP_VERSION || 'No definida',
          URL_Ambiente: process.env.APP_URL || 'No definida',
          Ejecutado_por: process.env.QA_TESTER_NAME || 'No definido',
          Navegador: 'Chromium',
        },
      },
    ],
  ],
  use: {
    baseURL: process.env.APP_URL,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    launchOptions: {
      args: ['--disable-gpu', '--disable-dev-shm-usage'],
    },
  },
});