const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
require('dotenv').config();

(async () => {
  if (!fs.existsSync('cucumber-report/results.json')) {
    console.error('No se encontró cucumber-report/results.json. Ejecuta las pruebas primero.');
    process.exit(1);
  }

  const report = await import('multiple-cucumber-html-reporter');

  // 1. Espera (await) a que termine de generar el reporte completamente
  await report.generate({
    jsonDir: 'cucumber-report',
    reportPath: 'reporte-gerencia',
    openReportInBrowser: false,
    pageTitle: 'Reporte Ejecutivo de Calidad QA',
    reportName: 'Resumen de Ejecución Automatizada - BDD',
    language: 'es',
    displayDuration: true,
    hideMetadata: true,
    customData: {
      projectName: process.env.APP_NAME || 'Automatización Web BDD',
      environment: process.env.APP_URL || 'QA / Pre-Producción',
      testCycle: `Ejecutado por: ${process.env.QA_TESTER_NAME || 'Equipo QA'}`,
      release: process.env.APP_VERSION || '1.0.0',
    },
  });

  // Pequeña espera para que Windows libere el bloqueo del archivo
  await new Promise((resolve) => setTimeout(resolve, 300));

  // 2. Oculta la segunda fila del resumen (Usuario Windows, Node, Versión del informe, Arquitectura)
  const indexHtmlPath = path.resolve('reporte-gerencia', 'index.html');
  if (fs.existsSync(indexHtmlPath)) {
    let html = fs.readFileSync(indexHtmlPath, 'utf-8');
    const hideSecondRowScript = `
    <script>
      window.addEventListener('DOMContentLoaded', () => {
        const labels = ['USUARIO', 'VERSIÓN DE NODE', 'VERSIÓN DEL INFORME', 'ARQUITECTURA'];
        document.querySelectorAll('div, span, p').forEach(el => {
          if (labels.includes(el.textContent.trim().toUpperCase())) {
            const card = el.closest('div[class]')?.parentElement;
            if (card) card.style.display = 'none';
          }
        });
      });
    </script>
    </head>`;

    html = html.replace('</head>', hideSecondRowScript);
    fs.writeFileSync(indexHtmlPath, html, 'utf-8');
  }

  // 3. Abre el reporte ya limpio en el navegador
  exec(`start "" "${indexHtmlPath}"`);
})();