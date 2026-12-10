# Gestión de Calidad Web — Proyecto final

Evaluación de calidad del sitio WordPress del **IESTP Jorge Basadre**, con diagnóstico, plan de mejora y verificación *antes / después*.

| | |
|---|---|
| **Sitio evaluado** | http://3.137.215.217/76089070_multisitio2/ |
| **Tecnología del sitio** | WordPress 7.2 · tema Astra · bloques Spectra · Apache 2.4 + PHP 8.1 (servidor del curso) |
| **Curso** | Gestión de Calidad Web · Administración de Plataformas y Servicios Web · 2026-II |
| **Docente** | Jhoan Benito Chite Quispe |
| **Equipo** | Juan José Bautista Cruz · Yeferson Jhoel Ccahuana Qquenta |

Este repositorio contiene **las pruebas, los scripts y las evidencias de la evaluación**. El sitio WordPress vive en el servidor del curso: las mejoras se aplicaron desde el panel `wp-admin`, así que aquí se documentan, pero no hay código del sitio.

---

## Contenido

1. [Estructura](#1-estructura)
2. [Evaluaciones aplicadas](#2-evaluaciones-aplicadas)
3. [Resultados de la línea base](#3-resultados-de-la-línea-base)
4. [Cómo reproducir las pruebas](#4-cómo-reproducir-las-pruebas)
5. [Credenciales de prueba](#5-credenciales-de-prueba)
6. [Uso responsable de datos y herramientas](#6-uso-responsable-de-datos-y-herramientas)
7. [Créditos y licencias](#7-créditos-y-licencias)

---

## 1. Estructura

```
calidad-wordpress/
├── README.md
├── package.json              ← dependencias: Playwright + axe-core
├── playwright.config.js      ← URL del sitio y carpeta de salida (variables BASE_URL y SALIDA)
├── tests/
│   ├── e2e.spec.js           ← E2E-01 … E2E-08: pruebas funcionales (solo lectura)
│   └── accesibilidad.spec.js ← AXE-01 … AXE-05: axe-core WCAG 2 A/AA en 5 páginas
├── scripts/
│   └── capturas.js           ← capturas de 13 páginas en escritorio (1366 px) y móvil (400 px)
├── evidencias/
│   ├── antes/                ← línea base: axe, E2E, cabeceras HTTP, capturas
│   └── despues/              ← la misma medición después de las mejoras + validación W3C
└── informe/                  ← informe final y gráficos antes/después
```

## 2. Evaluaciones aplicadas

| # | Tipo | Herramienta | ¿Automatizada? | Evidencia |
|---|---|---|---|---|
| 1 | Rendimiento | PageSpeed Insights (Lighthouse 13), móvil y escritorio | Sí | Capturas E01–E04 en el informe |
| 2 | Accesibilidad | axe-core 4 vía Playwright + Lighthouse | Sí | `evidencias/*/axe/*.json` |
| 3 | SEO y buenas prácticas | Lighthouse (PageSpeed Insights) | Sí | igual que (1) |
| 4 | Validación HTML | W3C Nu Html Checker | Sí | `evidencias/despues/w3c-portada.json`, capturas E05–E07 |
| 5 | Seguridad y enlaces | Cabeceras HTTP (`curl -I`, Security Headers), W3C Link Checker | Sí | `evidencias/*/cabeceras.txt`, prueba E2E-08, capturas E08–E09 |
| 6 | Funcional E2E | Playwright · Chromium | Sí | `evidencias/*/e2e-resultados.json` |
| 7 | Manual heurística | Lista de cotejo (Nielsen + responsive + contenido) | No | `evidencias/antes/capturas/` e informe |

### Pruebas automatizadas

| ID | Qué comprueba |
|---|---|
| E2E-01 | El inicio carga con el nombre de la institución |
| E2E-02 | Todas las páginas del menú principal responden 200 |
| E2E-03 | Una dirección inexistente muestra una página 404 útil |
| E2E-04 | La búsqueda encuentra la página de Admisión |
| E2E-05 | En móvil (400 px) el menú se abre con su botón |
| E2E-06 | Cada campo del formulario de contacto tiene una etiqueta accesible |
| E2E-07 | No queda contenido de ejemplo de WordPress publicado (`/sample-page/`) |
| E2E-08 | La API REST no publica la lista de usuarios (`/wp-json/wp/v2/users`) |
| AXE-01…05 | axe-core WCAG 2 A/AA en Inicio, Admisión, Programas de estudio, Contáctanos y Noticias |

## 3. Resultados antes y después

Línea base en `evidencias/antes/` (09–10/12/2026). Las mejoras se aplicaron desde `wp-admin` el 10/12/2026 y se volvió a medir con las mismas herramientas (`evidencias/despues/`).

| Indicador | Antes | Después |
|---|---|---|
| PageSpeed móvil: rendimiento / accesibilidad / buenas prácticas / SEO | 72 / 92 / 78 / 92 | 71 / **100** / 78 / **100** |
| PageSpeed escritorio: rendimiento / accesibilidad / buenas prácticas / SEO | 95 / 92 / 78 / 92 | 95 / **100** / 78 / **100** |
| Violaciones axe WCAG 2 A/AA (5 páginas) | 5 (4 de contraste, 1 enlace sin texto) | **0** |
| Errores HTML en la portada (W3C) | 9 | **6** |
| Pruebas Playwright aprobadas | 10 / 13 | **11 / 13** (siguen E2E-06 y E2E-08) |
| Páginas de ejemplo publicadas | 1 | **0** |
| HTTPS · cabeceras de seguridad | No · 0 / 5 | No · 0 / 5 (dependen del servidor del curso) |
| Usuarios visibles en la API REST | 1 | 1 |

**Mejoras aplicadas:** contraste corregido (`#0a58ca`, 6,4:1), texto en el enlace del manual de docentes, enlace anidado del pie de página corregido, errata "Educaion Fisica", Sample Page eliminada y meta descripción en Yoast SEO.

El rendimiento no cambia porque las acciones de rendimiento (CSS crítico, WebP, caché) siguen pendientes; la diferencia de 1 punto es la variación normal entre corridas de PageSpeed. Los gráficos están en `informe/graficos/` (se regeneran con `node informe/graficos/generar.js`) y el detalle completo en el informe.

## 4. Cómo reproducir las pruebas

### 4.1 Requisitos
- **Node.js 18 o superior.**
- Acceso de red al sitio evaluado.

### 4.2 Instalación (una sola vez)
```bash
npm install
npx playwright install chromium
```

### 4.3 Ejecutar
Elige la carpeta de salida con la variable `SALIDA`:

**PowerShell**
```powershell
$env:SALIDA = "evidencias/mi-corrida"
npx playwright test
node scripts/capturas.js evidencias/mi-corrida/capturas
```

**CMD**
```bat
set "SALIDA=evidencias/mi-corrida"
npx playwright test
node scripts/capturas.js evidencias/mi-corrida/capturas
```

Para evaluar otra copia del sitio, define también `BASE_URL`, por ejemplo `http://localhost/misitio/`.

Ver el reporte HTML de esa corrida:
```bash
npx playwright show-report evidencias/mi-corrida/e2e-html
```

### 4.4 Lighthouse y cabeceras
- **PageSpeed Insights:** https://pagespeed.web.dev/ con la URL del sitio; se revisan las pestañas *Móvil* y *Ordenador*. Los puntajes varían unos puntos entre corridas.
- **Validación HTML:**
  ```bash
  curl -s "https://validator.w3.org/nu/?doc=http%3A%2F%2F3.137.215.217%2F76089070_multisitio2%2F&out=json"
  ```
- **Cabeceras:**
  ```bash
  curl -sI http://3.137.215.217/76089070_multisitio2/
  ```

## 5. Credenciales de prueba

**No aplica.** Todas las pruebas se hacen sobre páginas públicas, sin iniciar sesión. Las credenciales de `wp-admin` que se usaron para aplicar las mejoras **no están en este repositorio**.

## 6. Uso responsable de datos y herramientas

- **Solo lectura.** Las pruebas no envían formularios ni crean, editan o borran contenido. El formulario de contacto solo se inspecciona.
- **Servidor compartido.** Las pruebas corren de a una (`workers: 1`), sin pruebas de carga, escaneo de vulnerabilidades ni fuerza bruta.
- **Hallazgos de seguridad reportados, no explotados.** Para E2E-08 solo se cuenta cuántos usuarios devuelve la API: no se guarda su nombre ni se intentó iniciar sesión.
- **Reportes HTML excluidos.** `evidencias/**/e2e-html/` está en `.gitignore`, porque las trazas de Playwright guardan respuestas completas del sitio, incluido el nombre del administrador. Se conservan los JSON y las capturas.
- **Mejoras del servidor fuera de alcance.** HTTPS y cabeceras de seguridad dependen del servidor del curso. Se documentan como recomendación para su administrador.

## 7. Créditos y licencias

| Herramienta / recurso | Uso | Licencia |
|---|---|---|
| [Playwright](https://playwright.dev) | Pruebas E2E y capturas | Apache-2.0 |
| [axe-core](https://github.com/dequelabs/axe-core) y [@axe-core/playwright](https://github.com/dequelabs/axe-core-npm) | Auditoría WCAG 2 A/AA | MPL-2.0 |
| [Lighthouse](https://github.com/GoogleChrome/lighthouse) (Chrome DevTools) | Rendimiento, accesibilidad, buenas prácticas, SEO | Apache-2.0 |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Ejecución de Lighthouse en móvil y escritorio | Servicio gratuito de Google |
| [W3C Nu Html Checker](https://validator.w3.org/nu/) y [W3C Link Checker](https://validator.w3.org/checklink) | Validación HTML y enlaces rotos | MIT / W3C Software License |
| [Security Headers](https://securityheaders.com) | Nota de cabeceras de seguridad | Servicio gratuito |
| curl | Lectura de cabeceras HTTP | curl license (tipo MIT) |
| [WordPress](https://wordpress.org), tema [Astra](https://wpastra.com) y [Spectra](https://wpspectra.com) | Plataforma del sitio evaluado | GPL-2.0 o posterior |
| Heurísticas de usabilidad de Jakob Nielsen (1994) | Base de la lista de cotejo | Referencia académica |
| WCAG 2.1 (W3C) | Criterios de accesibilidad | W3C Document License |

Los scripts y pruebas de este repositorio son trabajo propio del equipo y se publican con licencia MIT. Los textos e imágenes del sitio pertenecen al IESTP Jorge Basadre.
