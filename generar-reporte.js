const report = require('multiple-cucumber-html-reporter');
const fs = require('fs');

if (!fs.existsSync('cucumber-report/results.json')) {
  console.error('No se encontró cucumber-report/results.json. Ejecuta las pruebas primero.');
  process.exit(1);
}

report.generate({
  jsonDir: 'cucumber-report',
  reportPath: 'reporte-gerencia',
  openReportInBrowser: true, // Abre el reporte automáticamente al terminar
  pageTitle: 'Reporte Ejecutivo de Calidad QA',
  reportName: 'Resumen de Ejecución Automatizada - BDD',
  displayDuration: true,
  metadata: {
    browser: {
      name: 'chrome',
      version: 'Última versión',
    },
    device: 'Equipo de Ejecución QA',
    platform: {
      name: 'Windows',
      version: '11',
    },
  },
  customData: {
    title: 'Información de la Ejecución',
    data: [
      { label: 'Proyecto', value: 'Automatización Web BDD' },
      { label: 'Ambiente', value: process.env.APP_URL || 'QA / Pre-Producción' },
      { label: 'Fecha de Ejecución', value: new Date().toLocaleString('es-CL') },
    ],
  },
});