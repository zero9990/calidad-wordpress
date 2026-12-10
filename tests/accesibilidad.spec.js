// Auditoría automática de accesibilidad (axe-core, WCAG 2 A/AA) en las páginas principales.
const { test } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const fs = require('fs');
const path = require('path');

const SALIDA = process.env.SALIDA || 'evidencias/corrida';
const DIR = path.join(SALIDA, 'axe');
fs.mkdirSync(DIR, { recursive: true });

const PAGINAS = [
  ['AXE-01', 'inicio', './'],
  ['AXE-02', 'admision', 'admision/'],
  ['AXE-03', 'programas-de-estudio', 'programas-de-estudio/'],
  ['AXE-04', 'contactanos', 'contactanos/'],
  ['AXE-05', 'noticias', 'noticias/'],
];

for (const [id, nombre, ruta] of PAGINAS) {
  test(`${id} ${nombre}`, async ({ page }) => {
    await page.goto(ruta);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    fs.writeFileSync(path.join(DIR, `${nombre}.json`), JSON.stringify(r.violations, null, 2));
    const nodos = r.violations.reduce((s, v) => s + v.nodes.length, 0);
    console.log(`${nombre}: ${r.violations.length} reglas, ${nodos} elementos`);
    for (const v of r.violations) console.log(`  [${v.impact}] ${v.id} ×${v.nodes.length}`);
  });
}
