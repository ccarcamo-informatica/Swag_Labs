import { defineConfig } from '@playwright/test';
import { defineBddConfig, cucumberReporter } from 'playwright-bdd';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const testDir = defineBddConfig({
  features: 'features/*.feature',
  steps: 'steps/*.ts',
});

export default defineConfig({
  testDir,
  reporter: [
    ['html', { open: 'never' }], // Mantiene el reporte técnico de Playwright
    cucumberReporter('json', {
      outputFile: 'cucumber-report/results.json', // Genera los datos para Gerencia
    }),
  ],
  use: {
    baseURL: process.env.APP_URL,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
});