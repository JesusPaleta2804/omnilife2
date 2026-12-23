#!/usr/bin/env node
/* ==========================================================================
   GENERADOR DE PÁGINAS PARA SEO
   --------------------------------------------------------------------------
   Crea, a partir de config.js y de los productos:
     productos/<nombre>.html   una página por producto (título, descripción,
                               foto, precio, datos para Google y preguntas)
     productos/index.html      catálogo completo A-Z con enlaces a cada página
     sitemap.xml               mapa del sitio con todas las páginas e imágenes
     robots.txt                con la dirección del sitemap
   y llena la lista "Lo más buscado" del pie de página de index.html.

   Cuándo correrlo:  después de cambiar productos, precios, fotos, el descuento,
   el nombre del negocio o el dominio (config.js → siteUrl).

       node tools/build-pages.js

   Solo necesita Node.js (sin instalar nada más). Usa el mismo código del sitio
   (assets/js/*.js), así que las páginas quedan iguales a la ventana de detalle.
   ========================================================================== */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

const PLACEHOLDER_DOMAIN = 'https://www.tudominio.com';

/* Productos que aparecen en el pie de página como "Lo más buscado" (ids) */
const POPULAR = [
  'ol-omniplus', 'ol-magnus', 'ol-fibern-plus', 'ol-pump-whey',
  'ol-creatina', 'ol-aloe-beta', 'sy-up-plus', 'sy-crema-dia'
];

/* ------------------------------------------------------------------
   1. Cargar el código del sitio en un "navegador" mínimo
   ------------------------------------------------------------------ */
function loadSite() {
  const noop = function () {};
  const fakeEl = { getAttribute: function (n) { return n === 'data-page' ? 'producto' : null; }, classList: { add: noop, remove: noop, toggle: noop, contains: function () { return false; } } };
  const sandbox = {
    console: console, Intl: Intl, URL: URL, setTimeout: setTimeout, clearTimeout: clearTimeout,
    navigator: { userAgent: 'node' },
    matchMedia: function () { return { matches: false, addEventListener: noop, addListener: noop }; },
    addEventListener: noop,
    document: {
      body: fakeEl, documentElement: fakeEl, readyState: 'complete',
      addEventListener: noop, querySelector: function () { return null; }, querySelectorAll: function () { return []; },
      getElementById: function () { return null; }, createElement: function () { return fakeEl; }
    },
    location: { href: '', hash: '', pathname: '', search: '' },
    history: { replaceState: noop }
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  const files = ['config.js', 'data/omnilife.js', 'data/seytu.js', 'utils.js', 'pack-art.js', 'catalog.js', 'product-modal.js'];
  files.forEach(function (f) {
    const file = path.join(ROOT, 'assets/js', f);
    vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
  });
  const App = sandbox.App;
  App.products = [].concat(sandbox.OMNILIFE_PRODUCTS || [], sandbox.SEYTU_PRODUCTS || []);
  App.productById = {};
  App.products.forEach(function (p) { App.productById[p.id] = p; });
  return { App: App, cfg: sandbox.SITE_CONFIG };
}

const { App, cfg } = loadSite();
cfg.productFolder = '';   // las fichas se enlazan entre sí dentro de la misma carpeta
const U = App.utils;
const C = App.catalog;
const BRAND = { omnilife: 'Omnilife', seytu: 'Seytú' };
const siteUrl = String(cfg.siteUrl || PLACEHOLDER_DOMAIN).replace(/\/+$/, '');
const today = new Date().toISOString().slice(0, 10);
const esc = U.esc;

function abs(p) { return siteUrl + '/' + String(p).replace(/^\/+/, ''); }
function pageUrl(p) { return abs('productos/' + U.productSlug(p) + '.html'); }
function photoPath(p) { return (cfg.productPhotos || []).indexOf(p.id) !== -1 ? cfg.photoFolder + p.id + cfg.photoExtension : null; }
function imageUrl(p) { const ph = photoPath(p); return ph ? abs(ph) : abs('assets/img/og-cover.png'); }
function plain(text) { return String(text || '').replace(/\s+/g, ' ').trim(); }
function clip(text, max) {
  text = plain(text);
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…';
}
function brandedName(p) {
  return U.normalize(p.name).indexOf(U.normalize(BRAND[p.brand])) !== -1 ? p.name : p.name + ' ' + BRAND[p.brand];
}
function priceText(p) {
  const info = C.priceInfo(p);
  return (info.from ? 'desde ' : '') + U.money(U.discounted(info.min));
}
function writeFile(rel, content) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}
function ldJson(data) {
  return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';
}

/* ------------------------------------------------------------------
   2. Piezas tomadas de index.html (así el encabezado y el pie siempre coinciden)
   ------------------------------------------------------------------ */
let indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

/* Lista "Lo más buscado" del pie de página */
indexHtml = indexHtml.replace(
  /(<!-- build:popular[^>]*-->)[\s\S]*?(\s*<!-- \/build:popular -->)/,
  function (m, open, close) {
    const items = POPULAR.map(function (id) { return App.productById[id]; }).filter(Boolean).map(function (p) {
      return '\n            <li><a href="productos/' + U.productSlug(p) + '.html">' + esc(p.name) + '</a></li>';
    }).join('');
    return open + items + close;
  });
/* Dominio real en index.html (canonical, Open Graph, datos para Google) */
if (siteUrl !== PLACEHOLDER_DOMAIN) indexHtml = indexHtml.split(PLACEHOLDER_DOMAIN).join(siteUrl);
fs.writeFileSync(path.join(ROOT, 'index.html'), indexHtml);

function between(html, startMarker, endMarker) {
  const a = html.indexOf(startMarker);
  if (a === -1) throw new Error('No encontré en index.html: ' + startMarker);
  const b = html.indexOf(endMarker, a);
  if (b === -1) throw new Error('No encontré en index.html: ' + endMarker);
  return html.slice(a, b + endMarker.length);
}

/* Ajusta rutas para una página que vive dentro de /productos/ */
function relink(html) {
  return html
    .replace(/href="#(?!i-)([^"]*)"/g, 'href="../index.html#$1"')
    .replace(/href="index\.html"/g, 'href="../index.html"')
    .replace(/href="productos\//g, 'href="')
    .replace(/(src|href)="assets\//g, '$1="../assets/');
}

const sprite = between(indexHtml, '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true"', '</svg>');
const header = relink(between(indexHtml, '<header class="site-header"', '</header>'))
  .replace('<header class="site-header"', '<header class="site-header site-header--solid"');
const footer = relink(between(indexHtml, '<footer class="site-footer">', '</footer>'));
const floating = relink(between(indexHtml, '<a class="wa-fab"', '<div class="toast" id="toast" role="status" aria-live="polite"></div>')
  /* la ventana de detalle no hace falta: en estas páginas el detalle es la página */
  .replace(/<!-- =+\s*DETALLE DE PRODUCTO[\s\S]*?(?=<!-- Aviso emergente -->)/, ''));

function head(o) {
  return '<!doctype html>\n<html lang="es-MX">\n<head>\n' +
    '  <meta charset="utf-8">\n' +
    '  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
    '  <!-- Página generada por tools/build-pages.js: no la edites a mano, vuelve a correr el script -->\n' +
    '  <title>' + esc(o.title) + '</title>\n' +
    '  <meta name="description" content="' + esc(o.description) + '">\n' +
    '  <meta name="robots" content="index, follow, max-image-preview:large">\n' +
    '  <meta name="theme-color" content="#2A0344">\n' +
    '  <link rel="canonical" href="' + o.url + '">\n' +
    '  <meta name="geo.region" content="MX-PUE">\n' +
    '  <meta name="geo.placename" content="Puebla, Puebla, México">\n' +
    '  <meta property="og:type" content="' + (o.ogType || 'website') + '">\n' +
    '  <meta property="og:locale" content="es_MX">\n' +
    '  <meta property="og:site_name" content="' + esc(cfg.businessName) + '">\n' +
    '  <meta property="og:title" content="' + esc(o.ogTitle || o.title) + '">\n' +
    '  <meta property="og:description" content="' + esc(o.description) + '">\n' +
    '  <meta property="og:url" content="' + o.url + '">\n' +
    '  <meta property="og:image" content="' + o.image + '">\n' +
    '  <meta property="og:image:alt" content="' + esc(o.imageAlt || o.title) + '">\n' +
    '  <meta name="twitter:card" content="summary_large_image">\n' +
    '  <link rel="icon" href="../favicon.svg" type="image/svg+xml">\n' +
    '  <link rel="icon" href="../assets/img/favicon-48.png" type="image/png" sizes="48x48">\n' +
    '  <link rel="apple-touch-icon" href="../assets/img/icon-180.png">\n' +
    '  <link rel="manifest" href="../site.webmanifest">\n' +
    '  <script>document.documentElement.classList.add(\'js\');</script>\n' +
    ['base', 'layout', 'products', 'cart', 'animations', 'pages'].map(function (c) {
      return '  <link rel="stylesheet" href="../assets/css/' + c + '.css">\n';
    }).join('') +
    (o.preload ? '  <link rel="preload" as="image" href="' + o.preload + '">\n' : '') +
    o.ld.map(function (d) { return '  ' + ldJson(d) + '\n'; }).join('') +
    '</head>\n';
}

function scripts() {
  return '\n  <script src="../assets/js/config.js"></script>\n' +
    '  <script>\n' +
    '    /* esta página vive dentro de /productos/: ajusta rutas */\n' +
    '    SITE_CONFIG.photoFolder = \'../\' + SITE_CONFIG.photoFolder;\n' +
    '    SITE_CONFIG.productFolder = \'\';\n' +
    '  </script>\n' +
    ['data/omnilife', 'data/seytu', 'utils', 'pack-art', 'cart', 'catalog', 'product-modal', 'effects', 'leads', 'main'].map(function (f) {
      return '  <script src="../assets/js/' + f + '.js"></script>\n';
    }).join('');
}

function body(page, main) {
  return '<body data-page="' + page + '">\n\n  ' + sprite + '\n\n' +
    '  <a class="skip-link" href="#contenido">Saltar al contenido</a>\n' +
    '  <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>\n\n  ' +
    header + '\n\n' +
    '  <main id="contenido" class="subpage">\n' + main + '\n  </main>\n\n  ' +
    footer + '\n\n  ' + floating + '\n' + scripts() + '</body>\n</html>\n';
}

function crumbs(items) {
  return '    <nav class="crumbs container" aria-label="Estás en">\n      <ol>\n' +
    items.map(function (it, i) {
      const last = i === items.length - 1;
      return '        <li>' + (last ? '<span aria-current="page">' + esc(it.name) + '</span>' : '<a href="' + it.href + '">' + esc(it.name) + '</a>') + '</li>\n';
    }).join('') + '      </ol>\n    </nav>\n';
}

function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map(function (it, i) { return { '@type': 'ListItem', position: i + 1, name: it.name, item: it.abs }; })
  };
}

function businessRef() {
  return { '@type': 'Store', '@id': siteUrl + '/#negocio', name: cfg.businessName, url: siteUrl + '/', telephone: '+' + cfg.whatsappNumber,
    address: { '@type': 'PostalAddress', addressLocality: cfg.city, addressRegion: 'Puebla', addressCountry: 'MX' } };
}

/* ------------------------------------------------------------------
   3. Página de cada producto
   ------------------------------------------------------------------ */
function staticContent(p) {
  /* el mismo HTML de la ventana de detalle, con el precio ya escrito */
  const v = p.variants && p.variants.length ? p.variants[0] : null;
  const list = v ? v.price : p.price;
  const unit = U.discounted(list);
  return App.modal.contentHTML(p)
    .replace('<del id="pm-old"></del>', '<del id="pm-old">' + U.money(list) + '</del>')
    .replace('<strong id="pm-price"></strong>', '<strong id="pm-price">' + U.money(unit) + '</strong>')
    .replace('<span class="pm__save" id="pm-save"></span>', '<span class="pm__save" id="pm-save">Ahorras ' + U.money(list - unit) + '</span>')
    .replace('<b id="pm-add-total"></b>', '<b id="pm-add-total">' + U.money(unit) + '</b>')
    .replace(/<img class="pack-photo" src="/g, '<img class="pack-photo" fetchpriority="high" src="../');
}

function productFaq(p) {
  const info = C.priceInfo(p);
  const name = p.name;
  const qa = [];
  qa.push({ q: '¿Dónde comprar ' + name + ' en Puebla?',
    a: 'Aquí mismo. Agrégalo a tu pedido o pídelo directo por WhatsApp al ' + cfg.phoneDisplay + ' y coordinamos contigo la entrega en ' + cfg.city + '. Somos distribuidores independientes de ' + BRAND[p.brand] + '.' });
  let priceA;
  if (p.variants && p.variants.length > 1) {
    priceA = 'Con ' + cfg.discountPercent + '% de descuento sobre el precio de lista: ' + p.variants.map(function (v) {
      return v.label + ' ' + U.money(U.discounted(v.price)) + ' (lista ' + U.money(v.price) + ')';
    }).join('; ') + '.';
  } else {
    priceA = 'Su precio de lista es ' + U.money(info.min) + ' y con ' + cfg.discountPercent + '% de descuento queda en ' + U.money(U.discounted(info.min)) + (p.presentation ? ' (' + p.presentation + ')' : '') + '.';
  }
  qa.push({ q: '¿Cuál es el precio de ' + name + '?', a: priceA + ' Los precios pueden cambiar; confirmamos el total al recibir tu pedido.' });
  if (p.usage) qa.push({ q: '¿Cómo se usa ' + name + '?', a: plain(p.usage) });
  if (p.supplement) qa.push({ q: '¿' + name + ' es un medicamento?', a: App.modal.NO_MEDICINE + ' Ante cualquier duda de salud consulta a tu médico.' });
  qa.push({ q: '¿Cómo se paga?', a: 'Esta página no cobra en línea. Al recibir tu pedido por WhatsApp acordamos contigo la forma de pago y la entrega.' });
  return qa;
}

function productPage(p) {
  const brand = BRAND[p.brand];
  const cat = C.categoryLabel(p.category);
  const url = pageUrl(p);
  const info = C.priceInfo(p);
  const low = U.discounted(info.min), high = U.discounted(info.max);
  const title = brandedName(p) + ' en Puebla | ' + cfg.discountPercent + '% de descuento';
  const description = clip(brandedName(p) + ' en Puebla ' + priceText(p) + ' (' + cfg.discountPercent + '% de descuento). ' +
    (p.tagline ? p.tagline + '. ' : '') + (p.description || '') + ' Pídelo por WhatsApp.', 158);
  const faq = productFaq(p);
  const trail = [
    { name: 'Inicio', href: '../index.html', abs: siteUrl + '/' },
    { name: 'Catálogo', href: 'index.html', abs: abs('productos/index.html') },
    { name: brand + ' · ' + cat, href: 'index.html#' + p.category, abs: abs('productos/index.html#' + p.category) },
    { name: p.name, href: '', abs: url }
  ];
  const offerCommon = {
    priceCurrency: cfg.currency, availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition',
    priceValidUntil: (new Date().getFullYear() + 1) + '-12-31', url: url, seller: { '@id': siteUrl + '/#negocio' },
    areaServed: { '@type': 'City', name: 'Puebla de Zaragoza' }
  };
  const productLd = {
    '@context': 'https://schema.org', '@type': 'Product', '@id': url + '#producto',
    name: p.name, sku: p.id, url: url, image: [imageUrl(p)],
    description: plain([p.description, p.claim].filter(Boolean).join(' ')).slice(0, 500),
    brand: { '@type': 'Brand', name: brand }, category: cat,
    offers: info.from
      ? Object.assign({ '@type': 'AggregateOffer', lowPrice: low, highPrice: high, offerCount: p.variants.length }, offerCommon)
      : Object.assign({ '@type': 'Offer', price: low }, offerCommon)
  };
  if (p.badges && p.badges.length) productLd.additionalProperty = p.badges.map(function (b) { return { '@type': 'PropertyValue', name: 'Característica', value: b }; });
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(function (x) {
    return { '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } };
  }) };
  const photo = photoPath(p);
  const waText = 'Hola, me interesa ' + p.name + ' (' + brand + '). ¿Me ayudan con mi pedido?';

  const main =
    crumbs(trail) +
    '    <article class="product-page" id="product-page" data-product="' + p.id + '">\n' +
    '      <div class="container"><div class="product-page__card" id="pm-content">' + staticContent(p) + '</div></div>\n' +
    '    </article>\n\n' +
    '    <section class="section section--tight faq pfaq" aria-labelledby="pfaq-title">\n' +
    '      <div class="container pfaq__grid">\n' +
    '        <div>\n' +
    '          <h2 class="section__title" id="pfaq-title">Preguntas sobre <em>' + esc(p.name) + '</em></h2>\n' +
    '          <p class="section__lead">Si tu duda no está aquí, escríbenos: te respondemos personalmente.</p>\n' +
    '          <a class="btn btn--wa btn--lg pfaq__wa" data-wa data-wa-text="' + esc(waText) + '"><svg class="icon" aria-hidden="true"><use href="#i-whatsapp"></use></svg> Preguntar por WhatsApp</a>\n' +
    '        </div>\n' +
    '        <div class="faq__list">\n' +
    faq.map(function (x, i) {
      return '          <details' + (i === 0 ? ' open' : '') + '><summary><span>' + esc(x.q) + '</span><svg class="icon" aria-hidden="true"><use href="#i-chevron-down"></use></svg></summary><div class="faq__answer"><p>' + esc(x.a) + '</p></div></details>\n';
    }).join('') +
    '        </div>\n      </div>\n    </section>\n\n' +
    '    <section class="pcta" aria-label="Seguir comprando">\n' +
    '      <div class="container pcta__inner">\n' +
    '        <p class="pcta__text"><strong>Arma tu pedido completo</strong> con ' + cfg.discountPercent + '% de descuento en todo Omnilife y Seytú.</p>\n' +
    '        <div class="pcta__actions">\n' +
    '          <a class="btn btn--accent btn--lg" href="../index.html#catalogo"><svg class="icon" aria-hidden="true"><use href="#i-bag-heart"></use></svg> Ver el catálogo</a>\n' +
    '          <a class="btn btn--light btn--lg" href="../index.html#asesoria">Te ayudo a elegir</a>\n' +
    '        </div>\n      </div>\n    </section>\n';

  return head({
    title: title, description: description, url: url, ogType: 'product',
    ogTitle: p.name + ' con ' + cfg.discountPercent + '% de descuento | ' + cfg.businessName,
    image: imageUrl(p), imageAlt: 'Empaque de ' + p.name,
    preload: photo ? '../' + photo : null,
    ld: [productLd, breadcrumbLd(trail), faqLd, Object.assign({ '@context': 'https://schema.org' }, businessRef())]
  }) + body('producto', main);
}

/* ------------------------------------------------------------------
   4. Catálogo completo (productos/index.html)
   ------------------------------------------------------------------ */
function listPage() {
  const url = abs('productos/index.html');
  const groups = C.CATEGORIES.map(function (c) {
    return { cat: c, items: App.products.filter(function (p) { return p.category === c.id; }) };
  }).filter(function (g) { return g.items.length; });
  let n = 0;
  const card = function (p) {
    n += 1;
    let art = App.packArt.render(p, { label: 'Empaque de ' + p.name })
      .replace(/<img class="pack-photo" src="/g, '<img class="pack-photo" src="../');
    if (n > 8) art = art.replace('<img class="pack-photo"', '<img class="pack-photo" loading="lazy" decoding="async"');
    return '          <li><a class="plink" href="' + U.productSlug(p) + '.html">' +
      '<span class="plink__img">' + art + '</span>' +
      '<span class="plink__name">' + esc(p.name) + '</span>' +
      '<span class="plink__meta">' + esc(p.presentation || '') + '</span>' +
      '<span class="plink__price">' + priceText(p) + '</span></a></li>\n';
  };
  const brandsHtml = ['omnilife', 'seytu'].map(function (b) {
    const gs = groups.filter(function (g) { return g.cat.brand === b; });
    return '    <section class="section section--tight plist" id="' + b + '" aria-labelledby="h-' + b + '">\n' +
      '      <div class="container">\n' +
      '        <h2 class="section__title" id="h-' + b + '">' + BRAND[b] + '</h2>\n' +
      gs.map(function (g) {
        return '        <h3 class="plist__cat" id="' + g.cat.id + '">' + esc(g.cat.label) + ' <small>' + g.items.length + '</small></h3>\n' +
          '        <ul class="plist__grid">\n' + g.items.map(card).join('') + '        </ul>\n';
      }).join('') +
      '      </div>\n    </section>\n';
  }).join('\n');

  const trail = [
    { name: 'Inicio', href: '../index.html', abs: siteUrl + '/' },
    { name: 'Catálogo completo', href: '', abs: url }
  ];
  const main = crumbs(trail) +
    '    <header class="plist__hero">\n      <div class="container">\n' +
    '        <h1 class="section__title">Catálogo Omnilife y Seytú en Puebla</h1>\n' +
    '        <p class="section__lead">Los ' + App.products.length + ' productos con su precio ya con ' + cfg.discountPercent + '% de descuento. Entra a cualquiera para ver beneficios, ingredientes y modo de uso, y agrégalo a tu pedido por WhatsApp.</p>\n' +
    '        <nav class="plist__jump" aria-label="Ir a una categoría"><ul>\n' +
    groups.map(function (g) { return '          <li><a href="#' + g.cat.id + '">' + esc(g.cat.label) + '</a></li>\n'; }).join('') +
    '        </ul></nav>\n      </div>\n    </header>\n\n' + brandsHtml;

  const ld = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Catálogo Omnilife y Seytú en Puebla', url: url,
      mainEntity: { '@type': 'ItemList', numberOfItems: App.products.length,
        itemListElement: App.products.map(function (p, i) { return { '@type': 'ListItem', position: i + 1, url: pageUrl(p), name: p.name }; }) } },
    breadcrumbLd(trail)
  ];
  return head({
    title: 'Catálogo Omnilife y Seytú con precios | Puebla',
    description: clip('Lista completa de productos Omnilife y Seytú con precios y ' + cfg.discountPercent + '% de descuento: suplementos, bebidas, maquillaje, cuidado facial y capilar. Pedidos por WhatsApp en Puebla.', 158),
    url: url, image: abs('assets/img/og-cover.png'), ld: ld
  }) + body('lista', main);
}

/* ------------------------------------------------------------------
   5. Sitemap y robots
   ------------------------------------------------------------------ */
function sitemap() {
  const urls = [
    { loc: siteUrl + '/', pri: '1.0', freq: 'weekly', images: [{ loc: abs('assets/img/banner-omnilife.jpg'), title: 'Omnilife, gente que cuida a la gente' }] },
    { loc: abs('productos/index.html'), pri: '0.9', freq: 'weekly', images: [] }
  ].concat(App.products.map(function (p) {
    const ph = photoPath(p);
    return { loc: pageUrl(p), pri: '0.8', freq: 'monthly', images: ph ? [{ loc: abs(ph), title: p.name + ' ' + BRAND[p.brand] }] : [] };
  }));
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<!-- Generado por tools/build-pages.js. Envíalo en Google Search Console → Sitemaps. -->\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    urls.map(function (u) {
      return '  <url>\n    <loc>' + esc(u.loc) + '</loc>\n    <lastmod>' + today + '</lastmod>\n' +
        '    <changefreq>' + u.freq + '</changefreq>\n    <priority>' + u.pri + '</priority>\n' +
        u.images.map(function (im) {
          return '    <image:image>\n      <image:loc>' + esc(im.loc) + '</image:loc>\n      <image:title>' + esc(im.title) + '</image:title>\n    </image:image>\n';
        }).join('') + '  </url>\n';
    }).join('') + '</urlset>\n';
}

/* ------------------------------------------------------------------
   Ejecutar
   ------------------------------------------------------------------ */
const OUT_DIR = path.join(ROOT, 'productos');
fs.mkdirSync(OUT_DIR, { recursive: true });
/* borra páginas viejas (productos renombrados o eliminados) */
fs.readdirSync(OUT_DIR).filter(function (f) { return f.endsWith('.html'); }).forEach(function (f) { fs.unlinkSync(path.join(OUT_DIR, f)); });

App.products.forEach(function (p) { writeFile('productos/' + U.productSlug(p) + '.html', productPage(p)); });
writeFile('productos/index.html', listPage());
writeFile('sitemap.xml', sitemap());
writeFile('robots.txt',
  '# robots.txt  ·  Permite que Google y otros buscadores rastreen todo el sitio.\n' +
  '# Lo genera tools/build-pages.js con el dominio de config.js (siteUrl).\n' +
  'User-agent: *\nAllow: /\n\nSitemap: ' + siteUrl + '/sitemap.xml\n');

console.log('Listo: ' + App.products.length + ' páginas de producto, productos/index.html, sitemap.xml y robots.txt');
if (siteUrl === PLACEHOLDER_DOMAIN) {
  console.log('Aviso: config.js → siteUrl sigue siendo ' + PLACEHOLDER_DOMAIN + '. Cámbialo por tu dominio real y vuelve a correr este script.');
}
