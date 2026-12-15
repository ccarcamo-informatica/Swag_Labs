import { defineConfig } from 'allure';
import dotenv from 'dotenv';

dotenv.config();

const appName = process.env.APP_NAME || 'Sistema QA';
const appVersion = process.env.APP_VERSION ? ` v${process.env.APP_VERSION}` : '';

export default defineConfig({
  name: `Reporte Ejecutivo QA - ${appName}${appVersion}`,
  output: './reporte-gerencia',
  plugins: {
    awesome: {
      options: {
        reportName: `Reporte QA - ${appName}${appVersion}`,
        singleFile: true,
        reportLanguage: 'es',
        theme: 'light', // Puedes cambiar a 'dark' o 'auto' si prefieres
      },
    },
  },
});