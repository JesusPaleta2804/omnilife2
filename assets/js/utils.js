/* ==========================================================================
   UTILIDADES  (funciones pequeñas que usan todos los demás archivos)
   --------------------------------------------------------------------------
   Todo el sitio cuelga de un solo objeto global:  window.App
     App.utils      → este archivo
     App.packArt    → pack-art.js     (ilustraciones 3D de los empaques)
     App.cart       → cart.js         (carrito + mensaje de WhatsApp)
     App.catalog    → catalog.js      (filtros, búsqueda, tarjetas)
     App.modal      → product-modal.js
     App.effects    → effects.js      (animaciones)
     App.seo        → seo.js          (datos estructurados)
   ========================================================================== */

(function () {
  'use strict';

  const App = (window.App = window.App || {});
  const cfg = window.SITE_CONFIG;

  /* ---------- Dinero ---------- */

  const moneyWhole = new Intl.NumberFormat(cfg.locale, {
    style: 'currency', currency: cfg.currency,
    minimumFractionDigits: 0, maximumFractionDigits: 0
  });
  const moneyCents = new Intl.NumberFormat(cfg.locale, {
    style: 'currency', currency: cfg.currency,
    minimumFractionDigits: 2, maximumFractionDigits: 2
  });

  /** 539.75 → "$539.75"   |   50 → "$50" */
  function money(n) {
    const value = Math.round(Number(n) * 100) / 100;
    return Number.isInteger(value) ? moneyWhole.format(value) : moneyCents.format(value);
  }

  /** Precio con descuento, redondeado a centavos. 635 → 539.75 */
  function discounted(price) {
    const pct = Number(cfg.discountPercent) || 0;
    return Math.round(Number(price) * (100 - pct)) / 100;
  }

  /* ---------- Texto ---------- */

  /** "Crema de Día" → "crema de dia"  (para buscar sin importar acentos) */
  function normalize(text) {
    return String(text == null ? '' : text)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .trim();
  }

  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  /** Escapa texto antes de meterlo en innerHTML */
  function esc(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) { return ESC_MAP[c]; });
  }

  /* ---------- Iconos (sprite SVG que está dentro de index.html) ---------- */

  /** icon('cart3') → <svg class="icon"><use href="#i-cart3"/></svg> */
  function icon(name, extraClass) {
    return '<svg class="icon' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true" focusable="false">' +
      '<use href="#i-' + name + '"></use></svg>';
  }

  /* ---------- Almacenamiento seguro ---------- */
  /* localStorage puede fallar (modo privado, navegador bloqueado...).
     Estas funciones nunca lanzan errores: si falla, se usa memoria. */

  const memory = {};
  const storage = {
    get: function (key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return key in memory ? memory[key] : fallback;
      }
    },
    set: function (key, value) {
      memory[key] = value;
      try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* sin almacenamiento */ }
    },
    remove: function (key) {
      delete memory[key];
      try { window.localStorage.removeItem(key); } catch (e) { /* sin almacenamiento */ }
    }
  };

  /* ---------- Funciones de apoyo ---------- */

  function debounce(fn, wait) {
    let timer;
    return function () {
      const args = arguments, ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  }

  /** Ejecuta fn como máximo una vez por frame de animación */
  function rafThrottle(fn) {
    let queued = false, lastArgs;
    return function () {
      lastArgs = arguments;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; fn.apply(null, lastArgs); });
    };
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  /** true si la persona pidió menos animaciones en su sistema */
  function prefersReducedMotion() { return reducedMotionQuery.matches; }

  const coarsePointerQuery = window.matchMedia('(hover: none), (pointer: coarse)');
  /** true en pantallas táctiles (se desactiva el efecto de inclinación con mouse) */
  function isTouch() { return coarsePointerQuery.matches; }

  /** Atajo para document.querySelector */
  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  /** Enlace de WhatsApp. text es opcional. */
  function whatsappUrl(text) {
    const base = 'https://wa.me/' + cfg.whatsappNumber;
    return text ? base + '?text=' + encodeURIComponent(text) : base;
  }

  /** Mensaje corto de aviso (toast). type: 'ok' | 'info' | 'warn' */
  let toastTimer;
  function toast(message, type) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.dataset.type = type || 'ok';
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 3600);
  }

  /** Copia texto al portapapeles (con plan B para navegadores viejos) */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch (e) { return false; }
  }

  /** Cierra/atrapa el foco dentro de un diálogo (accesibilidad con teclado) */
  function trapFocus(container, event) {
    if (event.key !== 'Tab') return;
    const focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  /** Bloquea / libera el scroll de la página (cuando hay un panel abierto) */
  let lockCount = 0;
  function lockScroll(lock) {
    lockCount = Math.max(0, lockCount + (lock ? 1 : -1));
    document.documentElement.classList.toggle('is-locked', lockCount > 0);
  }

  /* ---------- Páginas de producto ---------- */

  /** "Teatino® Maracuyá" (seytu/omnilife) → "teatino-maracuya". Debe coincidir con tools/build-pages.js */
  function slugify(text) {
    return normalize(text).replace(/[®™©]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function productSlug(p) {
    const brand = p.brand === 'seytu' ? 'seytu' : 'omnilife';
    const name = slugify(p.name);
    return name.indexOf(brand) === 0 ? name : brand + '-' + name;
  }
  /** Ruta relativa a la página del producto (en las páginas de producto productFolder = '') */
  function productUrl(p) {
    const folder = cfg.productFolder == null ? 'productos/' : cfg.productFolder;
    return folder + productSlug(p) + '.html';
  }

  /* ---------- Medición (GA4 / Meta Pixel / dataLayer) ---------- */
  function track(name, params) {
    params = params || {};
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: name }, params));
      if (typeof window.gtag === 'function') window.gtag('event', name, params);
      if (typeof window.fbq === 'function') {
        const std = { add_to_cart: 'AddToCart', generate_lead: 'Lead', contact: 'Contact', view_item: 'ViewContent' }[name];
        if (std) window.fbq('track', std, params);
        else window.fbq('trackCustom', name, params);
      }
    } catch (e) { /* la medición nunca debe romper la página */ }
  }

  App.utils = {
    slugify: slugify,
    productSlug: productSlug,
    productUrl: productUrl,
    track: track,
    money: money,
    discounted: discounted,
    normalize: normalize,
    esc: esc,
    icon: icon,
    storage: storage,
    debounce: debounce,
    rafThrottle: rafThrottle,
    prefersReducedMotion: prefersReducedMotion,
    isTouch: isTouch,
    $: $,
    $$: $$,
    whatsappUrl: whatsappUrl,
    toast: toast,
    copyText: copyText,
    trapFocus: trapFocus,
    lockScroll: lockScroll
  };
})();
