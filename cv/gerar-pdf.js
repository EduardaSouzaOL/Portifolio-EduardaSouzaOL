// Gera curriculo-eduarda-souza.pdf a partir de cv/curriculo.html (precisa do Playwright).
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'curriculo.html'), { waitUntil: 'networkidle' });
  await p.pdf({ path: path.join(__dirname, '..', 'curriculo-eduarda-souza.pdf'), format: 'A4', preferCSSPageSize: true, printBackground: true });
  await b.close();
})();
