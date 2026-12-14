const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const os = require('os');
require('dotenv').config();

function obtenerArchivosHtml(dir) {
  let resultados = [];
  if (!fs.existsSync(dir)) return resultados;
  for (const archivo of fs.readdirSync(dir)) {
    const rutaCompleta = path.join(dir, archivo);
    if (fs.statSync(rutaCompleta).isDirectory()) {
      resultados = resultados.concat(obtenerArchivosHtml(rutaCompleta));
    } else if (rutaCompleta.endsWith('.html')) {
      resultados.push(rutaCompleta);
    }
  }
  return resultados;
}

(async () => {
  const jsonPath = path.resolve('cucumber-report', 'results.json');
  if (!fs.existsSync(jsonPath)) {
    console.error('No se encontró cucumber-report/results.json. Ejecuta las pruebas primero.');
    process.exit(1);
  }

  const testerName = process.env.QA_TESTER_NAME || 'Equipo QA';
  const perfilActivo = process.env.PERFIL_NUM ? `Perfil ${process.env.PERFIL_NUM}` : 'Perfil 1';
  const osUser = os.userInfo().username;

  if (osUser && osUser !== testerName) {
    let rawJson = fs.readFileSync(jsonPath, 'utf-8');
    const jsonUserRegex = new RegExp(`\\b${osUser}\\b`, 'gi');
    rawJson = rawJson.replace(jsonUserRegex, testerName);
    fs.writeFileSync(jsonPath, rawJson, 'utf-8');
  }

  const report = await import('multiple-cucumber-html-reporter');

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
      testCycle: `Ejecutado por: ${testerName} (${perfilActivo})`,
      release: process.env.APP_VERSION || '1.0.0',
    },
  });

  await new Promise((resolve) => setTimeout(resolve, 300));

  const reportDir = path.resolve('reporte-gerencia');
  const archivosHtml = obtenerArchivosHtml(reportDir);

  const hideTechnicalCardsScript = `
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      const labels = ['USUARIO', 'VERSIÓN DE NODE', 'VERSIÓN DEL INFORME', 'ARQUITECTURA'];
      document.querySelectorAll('div, span, p, td, th').forEach(el => {
        if (labels.includes(el.textContent.trim().toUpperCase())) {
          const card = el.closest('div[class]')?.parentElement;
          if (card) card.style.display = 'none';
        }
      });
    });
  </script>
  </head>`;

  for (const archivoHtml of archivosHtml) {
    let html = fs.readFileSync(archivoHtml, 'utf-8');

    if (osUser && osUser !== testerName) {
      const htmlUserRegex = new RegExp(`\\b${osUser}\\b`, 'gi');
      html = html.replace(htmlUserRegex, `${testerName} - (${perfilActivo})`);
    }

    html = html.replace('</head>', hideTechnicalCardsScript);
    fs.writeFileSync(archivoHtml, html, 'utf-8');
  }

  const indexHtmlPath = path.join(reportDir, 'index.html');
  exec(`start "" "${indexHtmlPath}"`);
})();