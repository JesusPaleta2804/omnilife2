/* ==========================================================================
   MAIN  (arranque del sitio)
   --------------------------------------------------------------------------
   - Junta los productos de las dos marcas
   - Pone en la página los datos de config.js (nombre, teléfono, redes...)
   - Inicia cada módulo en orden
   ========================================================================== */

(function () {
  'use strict';

  const App = (window.App = window.App || {});
  const U = App.utils;
  const cfg = window.SITE_CONFIG;

  /* ------------------------------------------------------------------
     Lista única de productos (Omnilife primero, luego Seytú)
     ------------------------------------------------------------------ */
  App.products = [].concat(window.OMNILIFE_PRODUCTS || [], window.SEYTU_PRODUCTS || []);
  App.productById = {};
  App.products.forEach(function (p) { App.productById[p.id] = p; });
  App.editorial = window.SEYTU_EDITORIAL || {};

  /* ------------------------------------------------------------------
     Datos de config.js → HTML
     ------------------------------------------------------------------ */
  function applyConfig() {
    U.$$('[data-biz-name]').forEach(function (n) { n.textContent = cfg.businessName; });
    U.$$('[data-biz-tagline]').forEach(function (n) { n.textContent = cfg.businessTagline; });
    U.$$('[data-city]').forEach(function (n) { n.textContent = cfg.city; });
    U.$$('[data-discount]').forEach(function (n) { n.textContent = cfg.discountPercent; });
    U.$$('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
    U.$$('[data-product-count]').forEach(function (n) { n.textContent = App.products.length; });
    U.$$('[data-count-omnilife]').forEach(function (n) {
      n.textContent = App.products.filter(function (p) { return p.brand === 'omnilife'; }).length;
    });
    U.$$('[data-count-seytu]').forEach(function (n) {
      n.textContent = App.products.filter(function (p) { return p.brand === 'seytu'; }).length;
    });

    U.$$('[data-phone]').forEach(function (n) { n.textContent = cfg.phoneDisplay; });
    U.$$('[data-phone-link]').forEach(function (a) { a.href = 'tel:+' + cfg.whatsappNumber; });
    U.$$('[data-official-center]').forEach(function (n) { n.textContent = cfg.official.omnilifeCenter; });
    U.$$('[data-official-omnilife]').forEach(function (a) { a.href = cfg.official.omnilife; });
    U.$$('[data-official-seytu]').forEach(function (a) { a.href = cfg.official.seytu; });

    /* Enlaces de WhatsApp:  <a data-wa data-wa-text="Hola...">  */
    U.$$('[data-wa]').forEach(function (a) {
      a.href = U.whatsappUrl(a.getAttribute('data-wa-text') || '');
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });

    /* Redes sociales: con enlace → activas · sin enlace → "Próximamente" */
    U.$$('[data-social]').forEach(function (a) {
      const url = cfg.social[a.getAttribute('data-social')];
      const soon = U.$('.social__soon', a);
      if (url) {
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer me';
        a.removeAttribute('aria-disabled');
        a.classList.remove('is-soon');
        if (soon) soon.hidden = true;
      } else {
        a.removeAttribute('href');
        a.setAttribute('aria-disabled', 'true');
        a.classList.add('is-soon');
        if (soon) soon.hidden = false;
      }
    });
  }

  /* ------------------------------------------------------------------
     Productos flotando en las tarjetas de marca:
     <div data-showcase="id1,id2,id3">
     ------------------------------------------------------------------ */
  function renderShowcases() {
    U.$$('[data-showcase]').forEach(function (box) {
      box.innerHTML = box.getAttribute('data-showcase').split(',').map(function (id, i) {
        const p = App.productById[id.trim()];
        return p ? '<div class="float-pack float-pack--' + (i + 1) + '">' + App.packArt.render(p) + '</div>' : '';
      }).join('');
    });
  }

  /* ------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------ */
  function start() {
    const isProductPage = document.body.getAttribute('data-page') === 'producto';
    const isListPage = document.body.getAttribute('data-page') === 'lista';
    applyConfig();
    App.packArt.init();
    App.cart.init();
    if (isProductPage || isListPage) {
      /* productos/*.html: el contenido y los datos para Google ya vienen en el HTML */
      if (isProductPage) App.modal.init();
    } else {
      renderShowcases();
      App.catalog.init();
      App.modal.init();
      App.seo.init();
    }
    App.effects.init();
    if (App.leads) App.leads.init();
    document.documentElement.classList.add('is-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
