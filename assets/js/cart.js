/* ==========================================================================
   CARRITO + PEDIDO POR WHATSAPP
   --------------------------------------------------------------------------
   - El carrito se guarda en el navegador (localStorage), así no se pierde si
     la persona recarga la página.
   - "Enviar pedido" abre WhatsApp con el mensaje ya escrito, dirigido al
     número configurado en SITE_CONFIG.whatsappNumber.
   - No hay pagos: la entrega y el pago se acuerdan por WhatsApp.

   Cada renglón del carrito se guarda como:
     { key, id, variantId, option, qty }
   donde  key = id | variantId | option  (distingue sabores / tonos).
   ========================================================================== */

(function () {
  'use strict';

  const App = (window.App = window.App || {});
  const U = App.utils;
  const cfg = window.SITE_CONFIG;

  const STORAGE_KEY = cfg.cartStorageKey;
  const CUSTOMER_KEY = cfg.cartStorageKey + '-customer';
  const MAX_QTY = 99;
  const MAX_URL_TEXT = 3800;      // largo máximo del texto codificado en el enlace de WhatsApp

  let items = [];                 // renglones del carrito
  let customer = { name: '', zone: '', notes: '' };
  let lastTrigger = null;         // botón que abrió el carrito (para devolver el foco)
  const listeners = [];

  /* ------------------------------------------------------------------
     Lectura / escritura
     ------------------------------------------------------------------ */
  function load() {
    const saved = U.storage.get(STORAGE_KEY, []);
    items = Array.isArray(saved)
      ? saved.filter(function (it) { return it && App.productById[it.id] && it.qty > 0; })
      : [];
    const c = U.storage.get(CUSTOMER_KEY, null);
    if (c && typeof c === 'object') customer = Object.assign(customer, c);
  }

  function save() {
    U.storage.set(STORAGE_KEY, items);
    listeners.forEach(function (fn) { fn(); });
    render();
  }

  function makeKey(id, variantId, option) {
    return [id, variantId || '', option || ''].join('|');
  }

  /* ------------------------------------------------------------------
     Cálculos
     ------------------------------------------------------------------ */

  /** Convierte un renglón en datos listos para mostrar (precios, nombre...) */
  function resolve(entry) {
    const product = App.productById[entry.id];
    if (!product) return null;
    const variant = product.variants
      ? (product.variants.find(function (v) { return v.id === entry.variantId; }) || product.variants[0])
      : null;
    const list = variant ? variant.price : product.price;
    const unit = U.discounted(list);
    const qty = entry.qty;
    return {
      key: entry.key || makeKey(entry.id, entry.variantId, entry.option),
      product: product,
      variant: variant,
      option: entry.option || '',
      qty: qty,
      list: list,
      unit: unit,
      lineList: Math.round(list * qty * 100) / 100,
      lineTotal: Math.round(unit * qty * 100) / 100
    };
  }

  function rows() {
    return items.map(resolve).filter(Boolean);
  }

  function totalsOf(list) {
    let subtotal = 0, total = 0, count = 0;
    list.forEach(function (r) { subtotal += r.lineList; total += r.lineTotal; count += r.qty; });
    subtotal = Math.round(subtotal * 100) / 100;
    total = Math.round(total * 100) / 100;
    return { count: count, subtotal: subtotal, total: total, savings: Math.round((subtotal - total) * 100) / 100 };
  }

  function totals() { return totalsOf(rows()); }

  /* ------------------------------------------------------------------
     Acciones sobre el carrito
     ------------------------------------------------------------------ */

  /** add('ol-omniplus', { variantId:'sobres', option:'', qty:1 }) */
  function add(id, opts) {
    opts = opts || {};
    const product = App.productById[id];
    if (!product) return false;
    const variantId = product.variants ? (opts.variantId || product.variants[0].id) : '';
    const option = product.options ? (opts.option || '') : '';
    const qty = Math.max(1, Math.min(MAX_QTY, parseInt(opts.qty, 10) || 1));
    const key = makeKey(id, variantId, option);
    const existing = items.find(function (it) { return it.key === key; });
    if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + qty);
    else items.push({ key: key, id: id, variantId: variantId, option: option, qty: qty });
    save();
    U.track('add_to_cart', { item_id: id, item_name: product.name, quantity: qty, currency: cfg.currency,
      value: U.discounted(product.variants ? (product.variants.find(function (v) { return v.id === variantId; }) || product.variants[0]).price : product.price) * qty });
    U.toast(product.name + ' agregado a tu pedido', 'ok');
    bump();
    return true;
  }

  function setQty(key, qty) {
    const it = items.find(function (x) { return x.key === key; });
    if (!it) return;
    it.qty = Math.max(1, Math.min(MAX_QTY, qty));
    save();
  }

  function remove(key) {
    items = items.filter(function (x) { return x.key !== key; });
    save();
  }

  function clear() {
    items = [];
    save();
  }

  /* ------------------------------------------------------------------
     Mensaje de WhatsApp
     ------------------------------------------------------------------ */
  function buildMessage(list, who, compact) {
    const t = totalsOf(list);
    const L = [];
    L.push('¡Hola! 👋 Quiero hacer un pedido desde la página de ' + cfg.businessName + '.');
    L.push('');
    if (who.name) L.push('👤 *Nombre:* ' + who.name);
    L.push('📍 *Entrega en Puebla*' + (who.zone ? ' – ' + who.zone : ''));
    L.push('');
    L.push('🛍️ *Mi pedido:*');
    list.forEach(function (r, i) {
      const extras = [];
      if (r.variant) extras.push(r.variant.label);
      if (r.option) extras.push((r.product.options.label || 'Opción') + ': ' + r.option);
      let line = (i + 1) + '. ' + r.product.name + (extras.length ? ' (' + extras.join(' · ') + ')' : '') + ' × ' + r.qty;
      if (!compact) line += ' — ' + U.money(r.lineTotal);
      L.push(line);
    });
    L.push('');
    if (cfg.discountPercent > 0) {
      L.push('Subtotal (precio de lista): ' + U.money(t.subtotal));
      L.push('Descuento ' + cfg.discountPercent + '%: -' + U.money(t.savings));
    }
    L.push('💰 *Total estimado: ' + U.money(t.total) + '*');
    if (who.notes) {
      L.push('');
      L.push('📝 *Notas:* ' + who.notes);
    }
    L.push('');
    L.push('¿Me confirmas disponibilidad y cómo coordinamos la entrega? ¡Gracias!');
    return L.join('\n');
  }

  /** Abre WhatsApp con el pedido. Si el texto es larguísimo, lo copia al portapapeles. */
  function openWhatsApp(list, who, source) {
    if (!list.length) return;
    const t = totalsOf(list);
    U.track('generate_lead', { source: source || 'pedido', value: t.total, currency: cfg.currency, items: t.count });
    let text = buildMessage(list, who, false);
    if (encodeURIComponent(text).length > MAX_URL_TEXT) text = buildMessage(list, who, true);

    let url;
    if (encodeURIComponent(text).length > MAX_URL_TEXT) {
      U.copyText(text);
      U.toast('Tu pedido es muy largo: lo copiamos. Pégalo en el chat de WhatsApp.', 'info');
      url = U.whatsappUrl();
    } else {
      url = U.whatsappUrl(text);
    }
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /** Envía todo el carrito */
  function send() {
    const list = rows();
    if (!list.length) { U.toast('Tu pedido está vacío', 'warn'); return; }
    readForm();
    openWhatsApp(list, customer, 'pedido');
  }

  /** Pedido directo de UN producto (sin pasar por el carrito) */
  function orderNow(id, opts) {
    opts = opts || {};
    const product = App.productById[id];
    if (!product) return;
    const variantId = product.variants ? (opts.variantId || product.variants[0].id) : '';
    const entry = { id: id, variantId: variantId, option: opts.option || '', qty: Math.max(1, parseInt(opts.qty, 10) || 1) };
    openWhatsApp([resolve(entry)], customer, 'producto');
  }

  /* ------------------------------------------------------------------
     Panel del carrito (drawer)
     ------------------------------------------------------------------ */
  const el = {};

  function cacheElements() {
    el.drawer = U.$('#cart-drawer');
    el.backdrop = U.$('#cart-backdrop');
    el.list = U.$('#cart-list');
    el.empty = U.$('#cart-empty');
    el.foot = U.$('#cart-foot');
    el.subtotal = U.$('#cart-subtotal');
    el.savings = U.$('#cart-savings');
    el.savingsRow = U.$('#cart-savings-row');
    el.total = U.$('#cart-total');
    el.label = U.$('#cart-count-label');
    el.name = U.$('#cart-name');
    el.zone = U.$('#cart-zone');
    el.notes = U.$('#cart-notes');
  }

  function readForm() {
    if (!el.name) return;
    customer = {
      name: el.name.value.trim(),
      zone: el.zone.value.trim(),
      notes: el.notes.value.trim()
    };
    U.storage.set(CUSTOMER_KEY, customer);
  }

  function fillForm() {
    if (!el.name) return;
    el.name.value = customer.name || '';
    el.zone.value = customer.zone || '';
    el.notes.value = customer.notes || '';
  }

  function itemHTML(r) {
    const meta = [];
    if (r.variant) meta.push(U.esc(r.variant.label));
    if (r.option) meta.push(U.esc((r.product.options.label || 'Opción') + ': ' + r.option));
    const hasDiscount = cfg.discountPercent > 0;
    return '<li class="cart-item" data-key="' + U.esc(r.key) + '">' +
      '<div class="cart-item__thumb" data-brand="' + r.product.brand + '">' + App.packArt.render(r.product) + '</div>' +
      '<div class="cart-item__info">' +
        '<p class="cart-item__name">' + U.esc(r.product.name) + '</p>' +
        (meta.length ? '<p class="cart-item__meta">' + meta.join(' · ') + '</p>' : '') +
        '<p class="cart-item__price">' +
          (hasDiscount ? '<del>' + U.money(r.list) + '</del> ' : '') +
          '<strong>' + U.money(r.unit) + '</strong> <span>c/u</span></p>' +
        '<div class="cart-item__controls">' +
          '<div class="qty" role="group" aria-label="Cantidad de ' + U.esc(r.product.name) + '">' +
            '<button type="button" class="qty__btn" data-act="dec" aria-label="Quitar una pieza">' + U.icon('dash-lg') + '</button>' +
            '<output class="qty__val" aria-live="polite">' + r.qty + '</output>' +
            '<button type="button" class="qty__btn" data-act="inc" aria-label="Agregar una pieza">' + U.icon('plus-lg') + '</button>' +
          '</div>' +
          '<button type="button" class="link-btn link-btn--danger" data-act="remove">' + U.icon('trash3') + '<span>Quitar</span></button>' +
        '</div>' +
      '</div>' +
      '<p class="cart-item__total">' + U.money(r.lineTotal) + '</p>' +
    '</li>';
  }

  function render() {
    if (!el.list) return;
    const list = rows();
    const t = totalsOf(list);

    el.list.innerHTML = list.map(itemHTML).join('');
    el.empty.hidden = list.length > 0;
    el.foot.hidden = list.length === 0;
    el.label.textContent = t.count ? '(' + t.count + (t.count === 1 ? ' pieza)' : ' piezas)') : '';

    el.subtotal.textContent = U.money(t.subtotal);
    el.savings.textContent = '-' + U.money(t.savings);
    el.savingsRow.hidden = !(cfg.discountPercent > 0 && t.savings > 0);
    el.total.textContent = U.money(t.total);

    /* contadores en el encabezado, botón flotante y barra móvil */
    U.$$('[data-cart-count]').forEach(function (n) {
      n.textContent = t.count;
      n.hidden = t.count === 0;
    });
    U.$$('[data-cart-total]').forEach(function (n) { n.textContent = U.money(t.total); });
    document.documentElement.classList.toggle('has-cart-items', t.count > 0);
  }

  /** Pequeño "salto" del ícono del carrito al agregar */
  function bump() {
    U.$$('[data-cart-toggle]').forEach(function (btn) {
      btn.classList.remove('is-bump');
      void btn.offsetWidth;            // reinicia la animación
      btn.classList.add('is-bump');
    });
  }

  function open(trigger) {
    if (!el.drawer) return;
    lastTrigger = trigger || document.activeElement;
    fillForm();
    el.drawer.classList.add('is-open');
    el.backdrop.classList.add('is-open');
    el.drawer.removeAttribute('inert');
    el.drawer.setAttribute('aria-hidden', 'false');
    U.lockScroll(true);
    setTimeout(function () {
      const target = U.$('[data-cart-close]', el.drawer);
      if (target) target.focus();
    }, 60);
    U.$$('[data-cart-toggle]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
  }

  function close() {
    if (!el.drawer || !el.drawer.classList.contains('is-open')) return;
    readForm();
    el.drawer.classList.remove('is-open');
    el.backdrop.classList.remove('is-open');
    el.drawer.setAttribute('inert', '');
    el.drawer.setAttribute('aria-hidden', 'true');
    U.lockScroll(false);
    U.$$('[data-cart-toggle]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }

  function isOpen() { return !!(el.drawer && el.drawer.classList.contains('is-open')); }

  function bind() {
    document.addEventListener('click', function (event) {
      const toggle = event.target.closest('[data-cart-toggle]');
      if (toggle) { event.preventDefault(); isOpen() ? close() : open(toggle); return; }
      if (event.target.closest('[data-cart-close]')) { close(); return; }
    });

    document.addEventListener('keydown', function (event) {
      if (!isOpen()) return;
      if (event.key === 'Escape') { close(); return; }
      U.trapFocus(el.drawer, event);
    });

    /* + / − / quitar dentro de la lista */
    el.list.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-act]');
      if (!btn) return;
      const li = btn.closest('.cart-item');
      const key = li.getAttribute('data-key');
      const it = items.find(function (x) { return x.key === key; });
      if (!it) return;
      const act = btn.getAttribute('data-act');
      if (act === 'inc') setQty(key, it.qty + 1);
      else if (act === 'dec') {
        if (it.qty <= 1) remove(key); else setQty(key, it.qty - 1);
      } else if (act === 'remove') {
        remove(key);
        U.toast('Producto eliminado de tu pedido', 'info');
      }
    });

    U.$('#cart-clear').addEventListener('click', function () {
      if (items.length && window.confirm('¿Vaciar todo tu pedido?')) { clear(); U.toast('Pedido vaciado', 'info'); }
    });

    U.$('#cart-send').addEventListener('click', send);

    ['name', 'zone', 'notes'].forEach(function (f) {
      el[f].addEventListener('change', readForm);
    });

    /* Si el carrito cambia en otra pestaña, se sincroniza */
    window.addEventListener('storage', function (event) {
      if (event.key === STORAGE_KEY) { load(); render(); }
    });
  }

  function init() {
    cacheElements();
    load();
    fillForm();
    render();
    if (el.drawer) {
      el.drawer.setAttribute('inert', '');
      bind();
    }
  }

  App.cart = {
    init: init,
    add: add,
    remove: remove,
    clear: clear,
    setQty: setQty,
    open: open,
    close: close,
    isOpen: isOpen,
    rows: rows,
    totals: totals,
    buildMessage: buildMessage,
    send: send,
    orderNow: orderNow,
    subscribe: function (fn) { listeners.push(fn); }
  };
})();
