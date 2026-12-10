// Pruebas funcionales E2E del sitio público. Solo lectura: no se envían formularios.
const { test, expect } = require('@playwright/test');

test('E2E-01 La página de inicio carga con el nombre de la institución', async ({ page }) => {
  const r = await page.goto('./');
  expect(r.status()).toBe(200);
  await expect(page).toHaveTitle(/Jorge Basadre/);
  await expect(page.locator('h1').first()).toBeVisible();
});

test('E2E-02 Todas las páginas del menú principal responden 200', async ({ page, request }) => {
  await page.goto('./');
  const enlaces = await page.locator('#primary-site-navigation-desktop a').evaluateAll(
    as => [...new Set(as.map(a => a.href).filter(h => h.startsWith('http')))]);
  expect(enlaces.length).toBeGreaterThan(3);
  const rotos = [];
  for (const url of enlaces) {
    const r = await request.get(url);
    if (r.status() !== 200) rotos.push(`${r.status()} ${url}`);
  }
  console.log(`Enlaces del menú revisados: ${enlaces.length}`);
  expect(rotos, 'Enlaces del menú que no responden 200').toEqual([]);
});

test('E2E-03 Una dirección inexistente muestra una página 404 útil', async ({ page }) => {
  const r = await page.goto('pagina-que-no-existe-qa/');
  expect(r.status()).toBe(404);
  await expect(page.locator('h1').first()).toBeVisible();
  await expect(page.locator('main a, main input[type="search"], #primary a, #primary input[type="search"]').first()).toBeVisible();
});

test('E2E-04 La búsqueda encuentra la página de Admisión', async ({ page }) => {
  await page.goto('?s=admision');
  await expect(page.locator('#primary').getByRole('link', { name: /admisi/i }).first()).toBeVisible();
});

test('E2E-05 En móvil (400 px) el menú se abre con su botón', async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 700 });
  await page.goto('./');
  await page.waitForLoadState('load');
  const boton = page.locator('button.main-header-menu-toggle').first();
  await expect(boton).toBeVisible();
  await boton.click();
  await expect(page.locator('#ast-mobile-site-navigation').getByRole('link', { name: /admisi/i }).first()).toBeVisible();
});

test('E2E-06 Cada campo del formulario de contacto tiene una etiqueta accesible', async ({ page }) => {
  await page.goto('contactanos/');
  const campos = page.locator('form input:not([type="hidden"]):not([type="submit"]), form textarea, form select');
  const n = await campos.count();
  expect(n).toBeGreaterThan(0);
  const sinEtiqueta = await campos.evaluateAll(els => els.filter(el => {
    const porFor = el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
    const envuelto = el.closest('label');
    const aria = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby');
    return !(porFor || envuelto || aria);
  }).map(el => el.getAttribute('placeholder') || el.name));
  console.log(`Campos: ${n} · sin etiqueta: ${sinEtiqueta.length}`);
  expect(sinEtiqueta, 'Campos que solo tienen placeholder').toEqual([]);
});

test('E2E-07 No queda contenido de ejemplo de WordPress publicado', async ({ request }) => {
  const r = await request.get('sample-page/');
  expect(r.status(), '/sample-page/ debería no existir').toBe(404);
});

test('E2E-08 La API REST no publica la lista de usuarios', async ({ request }) => {
  const r = await request.get('wp-json/wp/v2/users');
  let usuarios = 0;
  if (r.status() === 200) { try { usuarios = (await r.json()).length || 0; } catch { usuarios = 0; } }
  console.log(`wp-json/wp/v2/users → ${r.status()} · usuarios visibles: ${usuarios}`);
  expect(usuarios, 'Usuarios visibles sin iniciar sesión').toBe(0);
});
