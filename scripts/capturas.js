// Toma capturas de las páginas principales en escritorio (1366 px) y móvil (400 px).
// Uso: node scripts/capturas.js evidencias/antes/capturas
const path = require('path'), fs = require('fs');
const { chromium } = require('@playwright/test');
const BASE = process.env.BASE_URL || 'http://3.137.215.217/76089070_multisitio2/';
const SALIDA = process.argv[2] || 'evidencias/capturas';
const PAGINAS = ['', 'admision/', 'programas-de-estudio/', 'educacion-inicial/', 'educacion-fisica/', 'nosotros/', 'historia/', 'mision-y-vision/', 'contactanos/', 'noticias/', 'vida-estudiantil/', 'sample-page/', 'pagina-que-no-existe-qa/'];
fs.mkdirSync(SALIDA, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [disp, vp] of [['escritorio', { width: 1366, height: 768 }], ['movil', { width: 400, height: 700 }]]) {
    const p = await b.newPage({ viewport: vp });
    for (const ruta of PAGINAS) {
      const t0 = Date.now();
      const r = await p.goto(BASE + ruta, { waitUntil: 'load' });
      const nombre = (ruta.replace(/\/$/, '') || 'inicio');
      await p.screenshot({ path: path.join(SALIDA, `${disp}-${nombre}.png`), fullPage: true });
      console.log(`${disp} ${nombre}: ${r.status()} · ${Date.now() - t0} ms`);
    }
    await p.close();
  }
  await b.close();
})();
