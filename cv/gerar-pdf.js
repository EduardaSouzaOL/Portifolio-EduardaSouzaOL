// Gera os currículos em PDF a partir dos HTML de cv/ (precisa do Playwright).
//   node cv/gerar-pdf.js
//     -> curriculo-eduarda-souza.pdf (desenvolvimento) e curriculo-eduarda-souza-projetos.pdf (gestão de projetos),
//        versões do site, sem telefone.
//   CV_TELEFONE="(81) ..." CV_PASTA=/caminho/fora/do/repo node cv/gerar-pdf.js
//     -> mesmas versões com telefone, para candidaturas. Não versionar.
const { chromium } = require('playwright');
const path = require('path');
const versoes = [
  ['curriculo.html', 'curriculo-eduarda-souza.pdf'],
  ['curriculo-projetos.html', 'curriculo-eduarda-souza-projetos.pdf'],
];
(async () => {
  const b = await chromium.launch();
  const pasta = process.env.CV_PASTA || path.join(__dirname, '..');
  for (const [html, pdf] of versoes) {
    const p = await b.newPage();
    await p.goto('file://' + path.join(__dirname, html), { waitUntil: 'networkidle' });
    if (process.env.CV_TELEFONE) {
      await p.evaluate(t => { document.getElementById('telefone').textContent = ' | ' + t; }, process.env.CV_TELEFONE);
    }
    await p.pdf({ path: path.join(pasta, pdf), format: 'A4', preferCSSPageSize: true, printBackground: true });
    await p.close();
  }
  await b.close();
})();
