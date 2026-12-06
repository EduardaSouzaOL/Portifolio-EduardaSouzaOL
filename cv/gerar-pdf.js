// Gera o currículo em PDF a partir de cv/curriculo.html (precisa do Playwright).
//   node cv/gerar-pdf.js                      -> curriculo-eduarda-souza.pdf (versão do site, sem telefone)
//   CV_TELEFONE="(81) ..." CV_SAIDA=/caminho/cv.pdf node cv/gerar-pdf.js
//                                             -> versão para candidaturas, com telefone (não versionar)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'curriculo.html'), { waitUntil: 'networkidle' });
  if (process.env.CV_TELEFONE) {
    await p.evaluate(t => { document.getElementById('telefone').textContent = ' | ' + t; }, process.env.CV_TELEFONE);
  }
  const saida = process.env.CV_SAIDA || path.join(__dirname, '..', 'curriculo-eduarda-souza.pdf');
  await p.pdf({ path: saida, format: 'A4', preferCSSPageSize: true, printBackground: true });
  await b.close();
})();
