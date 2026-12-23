/* ==========================================================================
   SEO: DATOS ESTRUCTURADOS (JSON-LD)
   --------------------------------------------------------------------------
   Genera automáticamente, a partir de config.js y de los productos:
     - Negocio local (Store)  → nombre, teléfono, ciudad, redes sociales
     - Catálogo (ItemList + Product) → cada producto con su precio con descuento
   Así Google entiende qué vendes, dónde y a qué precio.
   Si agregas o cambias productos, esto se actualiza solo.
   ========================================================================== */

(function () {
  'use strict';

  const App = (window.App = window.App || {});
  const U = App.utils;
  const cfg = window.SITE_CONFIG;

  const BRAND = { omnilife: 'Omnilife', seytu: 'Seytú' };
  const siteUrl = cfg.siteUrl.replace(/\/+$/, '');

  function absolute(path) { return siteUrl + '/' + String(path).replace(/^\/+/, ''); }

  function putJsonLd(id, data) {
    let node = document.getElementById(id);
    if (!node) {
      node = document.createElement('script');
      node.type = 'application/ld+json';
      node.id = id;
      document.head.appendChild(node);
    }
    node.textContent = JSON.stringify(data);
  }

  /* ---------- Negocio local ---------- */
  function businessData() {
    const sameAs = Object.keys(cfg.social)
      .map(function (k) { return cfg.social[k]; })
      .filter(Boolean);
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Store',
      '@id': siteUrl + '/#negocio',
      name: cfg.businessName,
      description: 'Distribuidor independiente de productos Omnilife y Seytú en Puebla, México. Catálogo con ' +
        cfg.discountPercent + '% de descuento y pedidos por WhatsApp.',
      url: siteUrl + '/',
      image: absolute('assets/img/og-cover.png'),
      logo: absolute('assets/img/icon-512.png'),
      telephone: '+' + cfg.whatsappNumber,
      priceRange: '$$',
      currenciesAccepted: cfg.currency,
      address: { '@type': 'PostalAddress', addressLocality: cfg.city, addressRegion: 'Puebla', addressCountry: 'MX' },
      areaServed: { '@type': 'City', name: 'Puebla de Zaragoza' },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+' + cfg.whatsappNumber,
        contactType: 'customer service',
        availableLanguage: 'es',
        areaServed: 'MX'
      }
    };
    if (sameAs.length) data.sameAs = sameAs;
    return data;
  }

  function websiteData() {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': siteUrl + '/#sitio',
      url: siteUrl + '/',
      name: cfg.businessName,
      inLanguage: 'es-MX',
      publisher: { '@id': siteUrl + '/#negocio' }
    };
  }

  /* ---------- Catálogo ---------- */
  function validUntil() {
    const now = new Date();
    return (now.getFullYear() + 1) + '-12-31';
  }

  function productNode(p, position) {
    const info = App.catalog.priceInfo(p);
    const low = U.discounted(info.min);
    const high = U.discounted(info.max);
    const url = absolute(U.productUrl(p));     // página propia del producto (productos/…html)
    const photo = App.packArt.photoSrc(p);
    const common = {
      priceCurrency: cfg.currency,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      priceValidUntil: validUntil(),
      url: url,
      seller: { '@id': siteUrl + '/#negocio' }
    };
    const offers = info.from
      ? Object.assign({ '@type': 'AggregateOffer', lowPrice: low, highPrice: high, offerCount: p.variants.length }, common)
      : Object.assign({ '@type': 'Offer', price: low }, common);

    return {
      '@type': 'ListItem',
      position: position,
      item: {
        '@type': 'Product',
        '@id': url,
        sku: p.id,
        name: p.name,
        description: (p.description || p.claim || p.name).slice(0, 300),
        category: App.catalog.categoryLabel(p.category),
        brand: { '@type': 'Brand', name: BRAND[p.brand] },
        image: photo ? absolute(photo) : absolute('assets/img/og-cover.png'),
        offers: offers
      }
    };
  }

  function catalogData() {
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Catálogo Omnilife y Seytú en Puebla',
      numberOfItems: App.products.length,
      itemListElement: App.products.map(function (p, i) { return productNode(p, i + 1); })
    };
  }

  /* ---------- Preguntas frecuentes (se leen del HTML, siempre coinciden) ---------- */
  function faqData() {
    const entries = U.$$('.faq details').map(function (d) {
      const q = U.$('summary span', d);
      const a = U.$('.faq__answer', d);
      if (!q || !a) return null;
      return {
        '@type': 'Question',
        name: q.textContent.trim(),
        acceptedAnswer: { '@type': 'Answer', text: a.textContent.replace(/\s+/g, ' ').trim() }
      };
    }).filter(Boolean);
    if (!entries.length) return null;
    return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: entries };
  }

  /* ---------- Descripción dinámica al abrir un producto ---------- */
  let originalDescription = null;
  function setProductMeta(p) {
    const meta = document.querySelector('meta[name="description"]');
    if (!meta) return;
    if (originalDescription === null) originalDescription = meta.getAttribute('content');
    meta.setAttribute('content', p
      ? (p.name + ' (' + BRAND[p.brand] + ') con ' + cfg.discountPercent + '% de descuento. ' + (p.description || '') + ' Entrega en Puebla.').slice(0, 300)
      : originalDescription);
  }

  function init() {
    putJsonLd('ld-negocio', businessData());
    putJsonLd('ld-sitio', websiteData());
    putJsonLd('ld-catalogo', catalogData());
    const faq = faqData();
    if (faq) putJsonLd('ld-faq', faq);
  }

  App.seo = { init: init, setProductMeta: setProductMeta };
})();
