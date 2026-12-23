/* ==========================================================================
   VENTANA DE DETALLE DE PRODUCTO
   --------------------------------------------------------------------------
   Muestra toda la información del catálogo: descripción, beneficios,
   ingredientes, modo de uso, resultados, presentaciones y sabores/tonos.
   Desde aquí se puede agregar al pedido o pedir ese producto por WhatsApp.

   Cada producto tiene un enlace compartible:  tusitio.com/#producto-<id>
   ========================================================================== */

(function () {
  'use strict';

  const App = (window.App = window.App || {});
  const U = App.utils;
  const cfg = window.SITE_CONFIG;

  const HASH_PREFIX = '#producto-';
  /* En productos/<nombre>.html el detalle se muestra como página, no como ventana */
  const PAGE_MODE = document.body && document.body.getAttribute('data-page') === 'producto';
  const NO_MEDICINE = 'Este producto no es un medicamento. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa.';

  const el = {};
  let current = null;                 // producto abierto
  let selection = null;               // { variantId, option, qty }
  let lastTrigger = null;
  let baseTitle = document.title;

  /* ------------------------------------------------------------------
     Piezas de HTML
     ------------------------------------------------------------------ */
  function list(items) {
    return '<ul class="pm__list">' + items.map(function (t) { return '<li>' + U.esc(t) + '</li>'; }).join('') + '</ul>';
  }

  function section(title, body, open) {
    return '<details class="pm__sec"' + (open ? ' open' : '') + '>' +
      '<summary><span>' + title + '</span>' + U.icon('chevron-down') + '</summary>' +
      '<div class="pm__sec-body">' + body + '</div></details>';
  }

  function variantsHTML(p) {
    if (!p.variants || p.variants.length < 2) return '';
    return '<fieldset class="opt"><legend>Presentación</legend>' +
      '<div class="opt__list" role="radiogroup" aria-label="Presentación">' +
      p.variants.map(function (v, i) {
        return '<button type="button" class="opt__card" role="radio" data-variant="' + v.id + '" aria-checked="' + (i === 0) + '">' +
          '<span class="opt__name">' + U.esc(v.label) + '</span>' +
          (v.detail ? '<small>' + U.esc(v.detail) + '</small>' : '') +
          '<em>' + U.money(U.discounted(v.price)) + '</em></button>';
      }).join('') +
      '</div></fieldset>';
  }

  function optionsHTML(p) {
    if (!p.options) return '';
    return '<fieldset class="opt" id="pm-options"><legend>' + U.esc(p.options.label) + '</legend>' +
      '<div class="opt__list opt__list--pills" role="radiogroup" aria-label="' + U.esc(p.options.label) + '">' +
      p.options.values.map(function (v) {
        return '<button type="button" class="opt__pill" role="radio" data-option="' + U.esc(v) + '" aria-checked="false">' + U.esc(v) + '</button>';
      }).join('') +
      '</div>' +
      '<p class="opt__error" id="pm-option-error" role="alert" hidden>Elige una opción de “' + U.esc(p.options.label) + '” para continuar.</p>' +
      '</fieldset>';
  }

  function resultsHTML(p) {
    if (!p.results || !p.results.length) return '';
    return '<div class="pm__stats">' + p.results.map(function (r) {
      return '<div class="stat"><strong>' + U.esc(r.value) + '</strong><span>' + U.esc(r.text) + '</span></div>';
    }).join('') + '</div>' +
      (p.resultsNote ? '<p class="pm__fine">' + U.esc(p.resultsNote) + '</p>' : '');
  }

  function relatedHTML(p) {
    const rel = App.products.filter(function (x) { return x.id !== p.id && x.category === p.category; }).slice(0, 4);
    if (!rel.length) return '';
    return '<div class="pm__related"><h2 class="pm__related-title">También te puede gustar</h2><ul>' +
      rel.map(function (x) {
        const inner =
          '<span class="pm__related-img">' + App.packArt.render(x) + '</span>' +
          '<span class="pm__related-name">' + U.esc(x.name) + '</span>' +
          '<span class="pm__related-price">' + U.money(U.discounted(App.catalog.priceInfo(x).min)) + '</span>';
        /* en la página del producto son enlaces reales (Google los sigue) */
        return PAGE_MODE
          ? '<li><a href="' + U.productUrl(x) + '">' + inner + '</a></li>'
          : '<li><button type="button" data-related="' + x.id + '">' + inner + '</button></li>';
      }).join('') + '</ul></div>';
  }

  function contentHTML(p) {
    const hasDiscount = cfg.discountPercent > 0;
    const sections = [];

    if (p.lineIntro) sections.push(section('Sobre la línea ' + U.esc(p.line || ''), '<p>' + U.esc(p.lineIntro) + '</p>', false));
    if (p.claim) sections.push(section('Beneficios', '<p>' + U.esc(p.claim) + '</p>', true));
    if (p.ingredients && p.ingredients.length) sections.push(section('Ingredientes y contenido', list(p.ingredients), false));
    if (p.usage) sections.push(section('Modo de uso', '<p>' + U.esc(p.usage) + '</p>', false));
    if (p.results && p.results.length) sections.push(section('Resultados del panel', resultsHTML(p), false));
    if (p.notes) sections.push(section('Notas importantes', '<p>' + U.esc(p.notes) + '</p>', false));

    return '<div class="pm" data-brand="' + p.brand + '">' +
      '<div class="pm__visual">' +
        '<div class="pm__stage" id="pm-stage">' +
          (hasDiscount ? '<span class="pm__off">-' + cfg.discountPercent + '%</span>' : '') +
          App.packArt.render(p, { label: (App.packArt.photoSrc(p) ? 'Empaque de ' : 'Ilustración del empaque de ') + p.name, eager: true }) +
        '</div>' +
        (p.badges && p.badges.length
          ? '<ul class="pm__badges">' + p.badges.map(function (b) { return '<li>' + U.esc(b) + '</li>'; }).join('') + '</ul>'
          : '') +
      '</div>' +
      '<div class="pm__info">' +
        '<p class="pm__eyebrow">' + App.catalog.brandName(p.brand) + ' · ' + U.esc(App.catalog.categoryLabel(p.category)) + '</p>' +
        (PAGE_MODE
          ? '<h1 class="pm__title" id="pm-title">' + U.esc(p.name) + '</h1>'
          : '<h2 class="pm__title" id="pm-title">' + U.esc(p.name) + '</h2>') +
        (p.tagline ? '<p class="pm__tagline">' + U.esc(p.tagline) + '</p>' : '') +
        '<p class="pm__pres">' + U.esc(p.presentation || '') + (p.flavor ? ' · Sabor ' + U.esc(p.flavor.toLowerCase()) : '') + '</p>' +

        '<div class="pm__price" aria-live="polite">' +
          (hasDiscount ? '<del id="pm-old"></del>' : '') +
          '<strong id="pm-price"></strong>' +
          (hasDiscount ? '<span class="pm__save" id="pm-save"></span>' : '') +
        '</div>' +

        '<p class="pm__desc">' + U.esc(p.description || '') + '</p>' +
        variantsHTML(p) +
        optionsHTML(p) +

        '<div class="pm__buy">' +
          '<div class="qty qty--lg" role="group" aria-label="Cantidad">' +
            '<button type="button" class="qty__btn" data-qty="-1" aria-label="Quitar una pieza">' + U.icon('dash-lg') + '</button>' +
            '<output class="qty__val" id="pm-qty">1</output>' +
            '<button type="button" class="qty__btn" data-qty="1" aria-label="Agregar una pieza">' + U.icon('plus-lg') + '</button>' +
          '</div>' +
          '<button type="button" class="btn btn--primary btn--lg" id="pm-add">' + U.icon('bag-heart') +
            '<span>Agregar al pedido</span><b id="pm-add-total"></b></button>' +
        '</div>' +
        '<button type="button" class="btn btn--wa btn--block" id="pm-now">' + U.icon('whatsapp') + '<span>Pedir solo este por WhatsApp</span></button>' +
        '<div class="pm__links">' +
          '<button type="button" class="link-btn" id="pm-share">' + U.icon('arrow-up-right') + '<span>Compartir producto</span></button>' +
          (PAGE_MODE ? '' : '<a class="link-btn" href="' + U.productUrl(p) + '">' + U.icon('info-circle') + '<span>Ver ficha completa</span></a>') +
        '</div>' +

        (p.funFact ? '<p class="pm__fact">' + U.icon('stars') + '<span>' + U.esc(p.funFact) + '</span></p>' : '') +
        '<div class="pm__sections">' + sections.join('') + '</div>' +
        (p.supplement ? '<p class="pm__legal">' + U.icon('info-circle') + '<span>' + NO_MEDICINE + '</span></p>' : '') +
        relatedHTML(p) +
      '</div>' +
    '</div>';
  }

  /* ------------------------------------------------------------------
     Precio y selección
     ------------------------------------------------------------------ */
  function currentListPrice() {
    if (current.variants && current.variants.length) {
      const v = current.variants.find(function (x) { return x.id === selection.variantId; }) || current.variants[0];
      return v.price;
    }
    return current.price;
  }

  function updatePrice() {
    const list = currentListPrice();
    const unit = U.discounted(list);
    const old = U.$('#pm-old'), save = U.$('#pm-save');
    if (old) old.textContent = U.money(list);
    U.$('#pm-price').textContent = U.money(unit);
    if (save) save.textContent = 'Ahorras ' + U.money(list - unit);
    U.$('#pm-qty').textContent = selection.qty;
    U.$('#pm-add-total').textContent = U.money(unit * selection.qty);
  }

  function selectOne(container, attr, value) {
    U.$$('[' + attr + ']', container).forEach(function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute(attr) === value));
    });
  }

  function validOption() {
    if (!current.options) return true;
    if (selection.option) return true;
    const err = U.$('#pm-option-error');
    err.hidden = false;
    const group = U.$('#pm-options');
    if (group) {
      group.classList.remove('is-shake');
      void group.offsetWidth;
      group.classList.add('is-shake');
      group.scrollIntoView({ block: 'center', behavior: U.prefersReducedMotion() ? 'auto' : 'smooth' });
    }
    return false;
  }

  /* ------------------------------------------------------------------
     Abrir / cerrar
     ------------------------------------------------------------------ */
  function fill(p) {
    current = p;
    selection = {
      variantId: p.variants && p.variants.length ? p.variants[0].id : '',
      option: '',
      qty: 1
    };
    el.content.innerHTML = contentHTML(p);
    updatePrice();
    bindStage();
    U.track('view_item', { item_id: p.id, item_name: p.name, value: U.discounted(currentListPrice()), currency: cfg.currency });
    if (PAGE_MODE) return;
    el.panel.scrollTop = 0;
    document.title = p.name + ' | ' + cfg.businessName;
    if (App.seo) App.seo.setProductMeta(p);
  }

  function open(id, trigger) {
    const p = App.productById[id];
    if (!p) return;
    const alreadyOpen = el.root.classList.contains('is-open');
    if (!alreadyOpen) lastTrigger = trigger || document.activeElement;
    fill(p);

    if (!alreadyOpen) {
      el.root.classList.add('is-open');
      el.root.removeAttribute('inert');
      el.root.setAttribute('aria-hidden', 'false');
      U.lockScroll(true);
    }
    try { history.replaceState(null, '', HASH_PREFIX + id); } catch (e) { /* file:// en algunos navegadores */ }
    setTimeout(function () { el.panel.focus({ preventScroll: true }); }, 50);

    /* si venían de "Elegir", lleva directo a las opciones */
    if (trigger && trigger.hasAttribute && trigger.hasAttribute('data-focus-choice')) {
      setTimeout(function () {
        const target = U.$('#pm-options') || U.$('.opt');
        if (target) target.scrollIntoView({ block: 'center', behavior: 'auto' });
      }, 120);
    }
  }

  function close() {
    if (!el.root.classList.contains('is-open')) return;
    el.root.classList.remove('is-open');
    el.root.setAttribute('inert', '');
    el.root.setAttribute('aria-hidden', 'true');
    U.lockScroll(false);
    document.title = baseTitle;
    if (App.seo) App.seo.setProductMeta(null);
    try { history.replaceState(null, '', location.pathname + location.search + '#catalogo'); } catch (e) { /* noop */ }
    current = null;
    if (lastTrigger && document.contains(lastTrigger) && lastTrigger.focus) lastTrigger.focus();
  }

  /* ------------------------------------------------------------------
     Efecto 3D en la imagen grande
     ------------------------------------------------------------------ */
  function bindStage() {
    const stage = U.$('#pm-stage');
    if (!stage || U.isTouch()) return;
    const move = U.rafThrottle(function (event) {
      const r = stage.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      stage.style.setProperty('--ry', (x * 34).toFixed(2) + 'deg');
      stage.style.setProperty('--rx', (-y * 20).toFixed(2) + 'deg');
    });
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', function () {
      stage.style.setProperty('--ry', '0deg');
      stage.style.setProperty('--rx', '0deg');
    });
  }

  /* ------------------------------------------------------------------
     Compartir
     ------------------------------------------------------------------ */
  function share() {
    /* se comparte la página del producto: en WhatsApp/Facebook se ve con su foto */
    let url;
    try { url = PAGE_MODE ? location.href.split('#')[0] : new URL(U.productUrl(current), location.href).href; }
    catch (e) { url = location.href.split('#')[0] + HASH_PREFIX + current.id; }
    const data = { title: current.name + ' | ' + cfg.businessName, text: current.name + ' – ' + cfg.businessName, url: url };
    if (navigator.share && U.isTouch()) {
      navigator.share(data).catch(function () { /* la persona canceló */ });
      return;
    }
    U.copyText(url).then(function (ok) {
      U.toast(ok ? 'Enlace copiado' : 'No se pudo copiar el enlace', ok ? 'ok' : 'warn');
    });
  }

  /* ------------------------------------------------------------------
     Eventos
     ------------------------------------------------------------------ */
  function bind() {
    el.root.addEventListener('click', function (event) {
      const t = event.target;

      if (t.closest('[data-modal-close]')) { close(); return; }

      const variant = t.closest('[data-variant]');
      if (variant) {
        selection.variantId = variant.getAttribute('data-variant');
        selectOne(variant.parentNode, 'data-variant', selection.variantId);
        updatePrice();
        return;
      }

      const option = t.closest('[data-option]');
      if (option) {
        selection.option = option.getAttribute('data-option');
        selectOne(option.parentNode, 'data-option', selection.option);
        U.$('#pm-option-error').hidden = true;
        return;
      }

      const qty = t.closest('[data-qty]');
      if (qty) {
        selection.qty = Math.max(1, Math.min(99, selection.qty + parseInt(qty.getAttribute('data-qty'), 10)));
        updatePrice();
        return;
      }

      const related = t.closest('[data-related]');
      if (related) { open(related.getAttribute('data-related')); return; }

      if (t.closest('#pm-add')) {
        if (!validOption()) return;
        App.cart.add(current.id, selection);
        if (App.effects) App.effects.flyToCart(t.closest('#pm-add'));
        if (!PAGE_MODE) close();
        return;
      }

      if (t.closest('#pm-now')) {
        if (!validOption()) return;
        App.cart.orderNow(current.id, selection);
        return;
      }

      if (t.closest('#pm-share')) share();
    });

    /* Esc cierra la ventana; Tab se queda dentro de ella */
    document.addEventListener('keydown', function (event) {
      if (!el.root.classList.contains('is-open')) return;
      if (event.key === 'Escape') { close(); return; }
      U.trapFocus(el.panel, event);
    });

    /* Cualquier elemento con data-open="id-del-producto" abre el detalle
       (tarjetas del catálogo, anillo 3D del hero, etc.) */
    document.addEventListener('click', function (event) {
      const trigger = event.target.closest('[data-open]');
      if (!trigger) return;
      const id = trigger.getAttribute('data-open');
      if (!id || !App.productById[id]) return;
      event.preventDefault();
      if (PAGE_MODE) { location.href = U.productUrl(App.productById[id]); return; }
      open(id, trigger);
    });
    if (PAGE_MODE) return;

    /* abrir desde enlaces compartidos: #producto-ol-omniplus */
    window.addEventListener('hashchange', checkHash);
  }

  function checkHash() {
    const hash = location.hash;
    if (hash.indexOf(HASH_PREFIX) === 0) {
      const id = decodeURIComponent(hash.slice(HASH_PREFIX.length));
      if (App.productById[id] && (!current || current.id !== id)) open(id);
    } else if (current) {
      /* el botón "atrás" del navegador cierra el detalle */
      el.root.classList.remove('is-open');
      el.root.setAttribute('inert', '');
      el.root.setAttribute('aria-hidden', 'true');
      U.lockScroll(false);
      document.title = baseTitle;
      if (App.seo) App.seo.setProductMeta(null);
      current = null;
    }
  }

  /* Página de producto: el contenido ya viene en el HTML (para Google);
     aquí se vuelve a dibujar igual y se le conectan los botones. */
  function initPage() {
    el.root = U.$('#product-page');
    el.content = U.$('#pm-content');
    const p = el.root && App.productById[el.root.getAttribute('data-product')];
    if (!p) return;
    fill(p);
    bind();
  }

  function init() {
    if (PAGE_MODE) { initPage(); return; }
    el.root = U.$('#product-modal');
    if (!el.root) return;
    el.panel = U.$('#pm-panel');
    el.content = U.$('#pm-content');
    el.root.setAttribute('inert', '');
    baseTitle = document.title;
    bind();
    if (location.hash.indexOf(HASH_PREFIX) === 0) setTimeout(checkHash, 0);
  }

  /* contentHTML también lo usa tools/build-pages.js para escribir las páginas de producto */
  App.modal = { init: init, open: open, close: close, contentHTML: contentHTML, NO_MEDICINE: NO_MEDICINE };
})();
