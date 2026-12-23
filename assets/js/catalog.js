/* ==========================================================================
   CATÁLOGO  (pestañas de marca, categorías, buscador, orden y tarjetas)
   --------------------------------------------------------------------------
   Para agregar o cambiar CATEGORÍAS edita la lista CATEGORIES de abajo
   (y usa el mismo id en el campo "category" del producto).
   ========================================================================== */

(function () {
  'use strict';

  const App = (window.App = window.App || {});
  const U = App.utils;
  const cfg = window.SITE_CONFIG;

  const BRANDS = [
    { id: 'all',      label: 'Todo' },
    { id: 'omnilife', label: 'Omnilife' },
    { id: 'seytu',    label: 'Seytú' }
  ];

  const BRAND_NAME = { omnilife: 'Omnilife', seytu: 'Seytú' };

  /* id = valor del campo "category" de los productos · icon = nombre del sprite */
  const CATEGORIES = [
    { id: 'bienestar',  brand: 'omnilife', label: 'Bienestar',        icon: 'heart' },
    { id: 'nutricion',  brand: 'omnilife', label: 'Nutrición',        icon: 'leaf' },
    { id: 'ligera',     brand: 'omnilife', label: 'Vida ligera',      icon: 'sun' },
    { id: 'deportivos', brand: 'omnilife', label: 'Deportivos',       icon: 'lightning-charge' },
    { id: 'bebidas',    brand: 'omnilife', label: 'Bebidas',          icon: 'droplet-half' },
    { id: 'maquillaje', brand: 'seytu',    label: 'Maquillaje',       icon: 'stars' },
    { id: 'facial',     brand: 'seytu',    label: 'Cuidado facial',   icon: 'emoji-smile' },
    { id: 'system',     brand: 'seytu',    label: 'Línea System',     icon: 'patch-check' },
    { id: 'omniplus',   brand: 'seytu',    label: 'Línea Omniplus',   icon: 'award' },
    { id: 'capilar',    brand: 'seytu',    label: 'Cuidado capilar',  icon: 'flower2' },
    { id: 'corporal',   brand: 'seytu',    label: 'Cuidado corporal', icon: 'heart' }
  ];

  const CATEGORY_LABEL = {};
  CATEGORIES.forEach(function (c) { CATEGORY_LABEL[c.id] = c.label; });

  const state = {
    brand: 'all',
    category: 'all',
    query: '',
    sort: 'featured',
    shown: cfg.pageSize
  };

  const el = {};
  let filtered = [];

  /* ------------------------------------------------------------------
     Precios de un producto (considera presentaciones)
     ------------------------------------------------------------------ */
  function priceInfo(p) {
    const prices = p.variants && p.variants.length
      ? p.variants.map(function (v) { return v.price; })
      : [p.price];
    const min = Math.min.apply(null, prices);
    const max = Math.max.apply(null, prices);
    return { min: min, max: max, from: min !== max };
  }

  function needsChoice(p) {
    return !!((p.variants && p.variants.length > 1) || p.options);
  }

  /* ------------------------------------------------------------------
     Índice de búsqueda (se calcula una sola vez)
     ------------------------------------------------------------------ */
  function buildSearchIndex() {
    App.products.forEach(function (p) {
      const parts = [
        p.name, p.shortName, p.tagline, p.presentation, p.flavor, p.description, p.claim, p.line,
        BRAND_NAME[p.brand], CATEGORY_LABEL[p.category],
        (p.badges || []).join(' '),
        (p.ingredients || []).join(' '),
        p.options ? p.options.values.join(' ') : '',
        p.variants ? p.variants.map(function (v) { return v.label + ' ' + (v.detail || ''); }).join(' ') : ''
      ];
      p._search = U.normalize(parts.join(' '));
    });
  }

  /* ------------------------------------------------------------------
     Filtrado y orden
     ------------------------------------------------------------------ */
  function applyFilters() {
    const tokens = U.normalize(state.query).split(/\s+/).filter(Boolean);

    filtered = App.products.filter(function (p) {
      if (state.brand !== 'all' && p.brand !== state.brand) return false;
      if (state.category !== 'all' && p.category !== state.category) return false;
      return tokens.every(function (t) { return p._search.indexOf(t) !== -1; });
    });

    if (state.sort === 'price-asc') {
      filtered.sort(function (a, b) { return priceInfo(a).min - priceInfo(b).min; });
    } else if (state.sort === 'price-desc') {
      filtered.sort(function (a, b) { return priceInfo(b).min - priceInfo(a).min; });
    } else if (state.sort === 'name') {
      filtered.sort(function (a, b) { return a.name.localeCompare(b.name, 'es'); });
    } else if (state.brand === 'all' && state.category === 'all' && !tokens.length) {
      filtered = interleave(filtered);   // en "Todo" se alternan las dos marcas
    }
  }

  /** Alterna Omnilife / Seytú para que ambas se vean desde el inicio */
  function interleave(list) {
    const a = list.filter(function (p) { return p.brand === 'omnilife'; });
    const b = list.filter(function (p) { return p.brand === 'seytu'; });
    const out = [];
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (a[i]) out.push(a[i]);
      if (b[i]) out.push(b[i]);
    }
    return out;
  }

  /* ------------------------------------------------------------------
     Pestañas y chips
     ------------------------------------------------------------------ */
  function renderBrandTabs() {
    el.brandTabs.innerHTML = BRANDS.map(function (b) {
      const count = b.id === 'all'
        ? App.products.length
        : App.products.filter(function (p) { return p.brand === b.id; }).length;
      return '<button type="button" class="tab" data-brand="' + b.id + '" aria-pressed="' + (state.brand === b.id) + '">' +
        '<span>' + b.label + '</span><small>' + count + '</small></button>';
    }).join('');
  }

  function renderCategoryChips() {
    const visible = CATEGORIES.filter(function (c) { return state.brand === 'all' || c.brand === state.brand; });
    const chips = [{ id: 'all', label: 'Todas', icon: 'funnel', brand: 'all' }].concat(visible);
    el.catChips.innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip" data-category="' + c.id + '" data-brand="' + c.brand + '" ' +
        'aria-pressed="' + (state.category === c.id) + '">' + U.icon(c.icon) + '<span>' + c.label + '</span></button>';
    }).join('');
  }

  /* ------------------------------------------------------------------
     Tarjetas de producto
     ------------------------------------------------------------------ */
  function cardHTML(p, index) {
    const info = priceInfo(p);
    const hasDiscount = cfg.discountPercent > 0;
    const choose = needsChoice(p);
    const sub = p.tagline || p.description || '';
    return '<li class="pcard" data-id="' + p.id + '" data-brand="' + p.brand + '" style="--i:' + index + '">' +
      '<div class="pcard__stage" data-tilt>' +
        '<span class="pcard__brand">' + BRAND_NAME[p.brand] + '</span>' +
        (hasDiscount ? '<span class="pcard__off">-' + cfg.discountPercent + '%</span>' : '') +
        App.packArt.render(p) +
        '<button type="button" class="pcard__quick" data-open="' + p.id + '" tabindex="-1" aria-hidden="true">' +
          U.icon('search') + '<span>Vista rápida</span></button>' +
      '</div>' +
      '<div class="pcard__body">' +
        '<p class="pcard__cat">' + U.esc(CATEGORY_LABEL[p.category] || '') + '</p>' +
        '<h3 class="pcard__name"><a href="' + U.productUrl(p) + '" data-open="' + p.id + '">' + U.esc(p.name) + '</a></h3>' +
        '<p class="pcard__tag">' + U.esc(sub) + '</p>' +
        '<p class="pcard__pres">' + U.esc(p.presentation || '') + (p.flavor ? ' · ' + U.esc(p.flavor) : '') + '</p>' +
        '<div class="pcard__price">' +
          (info.from ? '<span class="pcard__from">Desde</span>' : '') +
          (hasDiscount ? '<del>' + U.money(info.min) + '</del>' : '') +
          '<strong>' + U.money(U.discounted(info.min)) + '</strong>' +
        '</div>' +
        '<div class="pcard__actions">' +
          '<button type="button" class="btn btn--ghost btn--sm" data-open="' + p.id + '">Ver detalle</button>' +
          (choose
            ? '<button type="button" class="btn btn--primary btn--sm" data-open="' + p.id + '" data-focus-choice>' + U.icon('hand-index-thumb') + '<span>Elegir</span></button>'
            : '<button type="button" class="btn btn--primary btn--sm" data-add="' + p.id + '">' + U.icon('plus-lg') + '<span>Agregar</span></button>') +
        '</div>' +
      '</div>' +
    '</li>';
  }

  function render(options) {
    options = options || {};
    applyFilters();
    const total = filtered.length;
    const slice = filtered.slice(0, state.shown);

    /* Solo se animan las tarjetas nuevas cuando es "cargar más" */
    const start = options.append ? el.grid.children.length : 0;
    const html = slice.slice(start).map(function (p, i) { return cardHTML(p, i); }).join('');
    if (options.append) el.grid.insertAdjacentHTML('beforeend', html);
    else el.grid.innerHTML = html;

    const newCards = U.$$('.pcard', el.grid).slice(start);
    newCards.forEach(bindTilt);

    const remaining = total - slice.length;
    el.moreWrap.hidden = remaining <= 0;
    el.more.querySelector('span').textContent = 'Cargar más productos (' + remaining + ' restantes)';
    el.empty.hidden = total > 0;
    el.grid.hidden = total === 0;
    el.count.textContent = total === 0
      ? 'Sin resultados'
      : 'Mostrando ' + slice.length + ' de ' + total + (total === 1 ? ' producto' : ' productos');
    el.clearSearch.hidden = !state.query;

    if (total === 0 && el.emptyWa) {
      const text = state.query
        ? 'Hola, busco "' + state.query + '" en su catálogo Omnilife / Seytú. ¿Lo tienen disponible?'
        : 'Hola, quisiera información de su catálogo Omnilife / Seytú.';
      el.emptyWa.href = U.whatsappUrl(text);
    }
  }

  /* ------------------------------------------------------------------
     Efecto 3D de inclinación en la ilustración del producto
     ------------------------------------------------------------------ */
  function bindTilt(card) {
    if (U.isTouch()) return;
    const stage = card.querySelector('[data-tilt]');
    if (!stage) return;
    const move = U.rafThrottle(function (event) {
      const r = stage.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      stage.style.setProperty('--ry', (x * 22).toFixed(2) + 'deg');
      stage.style.setProperty('--rx', (-y * 16).toFixed(2) + 'deg');
      stage.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%');
      stage.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
    });
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', function () {
      stage.style.setProperty('--ry', '0deg');
      stage.style.setProperty('--rx', '0deg');
    });
  }

  /* ------------------------------------------------------------------
     Cambios de filtro
     ------------------------------------------------------------------ */
  function resetShown() { state.shown = cfg.pageSize; }

  function setBrand(brand) {
    state.brand = brand;
    const validCategory = state.category === 'all' ||
      CATEGORIES.some(function (c) { return c.id === state.category && (brand === 'all' || c.brand === brand); });
    if (!validCategory) state.category = 'all';
    resetShown();
    renderBrandTabs();
    renderCategoryChips();
    render();
  }

  function setCategory(category) {
    state.category = category;
    /* si eligen una categoría de otra marca estando en "Todo", no cambia la pestaña */
    resetShown();
    renderCategoryChips();
    render();
  }

  function setQuery(query) {
    state.query = query;
    resetShown();
    render();
  }

  function reset() {
    state.brand = 'all';
    state.category = 'all';
    state.query = '';
    state.sort = 'featured';
    el.search.value = '';
    el.sort.value = 'featured';
    resetShown();
    renderBrandTabs();
    renderCategoryChips();
    render();
  }

  /** Aplica filtros desde fuera (botones del hero, tarjetas de marca, pie de página) */
  function showFilter(opts) {
    opts = opts || {};
    state.brand = opts.brand || 'all';
    state.category = opts.category || 'all';
    state.query = '';
    el.search.value = '';
    resetShown();
    renderBrandTabs();
    renderCategoryChips();
    render();
    const target = document.getElementById('catalogo');
    if (target) target.scrollIntoView({ behavior: U.prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }

  /* ------------------------------------------------------------------
     Eventos
     ------------------------------------------------------------------ */
  function bind() {
    el.brandTabs.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-brand]');
      if (btn) setBrand(btn.getAttribute('data-brand'));
    });

    el.catChips.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-category]');
      if (btn) setCategory(btn.getAttribute('data-category'));
    });

    el.search.addEventListener('input', U.debounce(function () { setQuery(el.search.value); }, 140));
    el.clearSearch.addEventListener('click', function () {
      el.search.value = '';
      setQuery('');
      el.search.focus();
    });

    el.sort.addEventListener('change', function () {
      state.sort = el.sort.value;
      resetShown();
      render();
    });

    el.more.addEventListener('click', function () {
      state.shown += cfg.pageSize;
      render({ append: true });
    });

    U.$('#catalog-reset').addEventListener('click', reset);

    /* Agregar rápido (productos sin opciones).
       Los botones "Ver detalle" / "Elegir" (data-open) los atiende product-modal.js */
    el.grid.addEventListener('click', function (event) {
      const add = event.target.closest('[data-add]');
      if (add) {
        App.cart.add(add.getAttribute('data-add'));
        if (App.effects) App.effects.flyToCart(add);
        return;
      }
      /* Clic en la imagen = abrir detalle */
      if (event.target.closest('button, a')) return;
      const stage = event.target.closest('.pcard__stage');
      if (stage) App.modal.open(stage.closest('.pcard').getAttribute('data-id'), stage);
    });

    /* Enlaces externos con data-filter-brand / data-filter-category */
    document.addEventListener('click', function (event) {
      const link = event.target.closest('[data-filter-brand], [data-filter-category]');
      if (!link) return;
      event.preventDefault();
      showFilter({
        brand: link.getAttribute('data-filter-brand') || undefined,
        category: link.getAttribute('data-filter-category') || undefined
      });
    });
  }

  function init() {
    el.brandTabs = U.$('#brand-tabs');
    el.catChips = U.$('#cat-chips');
    el.search = U.$('#catalog-search');
    el.clearSearch = U.$('#catalog-search-clear');
    el.sort = U.$('#catalog-sort');
    el.grid = U.$('#catalog-grid');
    el.more = U.$('#catalog-more');
    el.moreWrap = U.$('#catalog-more-wrap');
    el.count = U.$('#catalog-count');
    el.empty = U.$('#catalog-empty');
    el.emptyWa = U.$('#catalog-empty-wa');
    if (!el.grid) return;

    buildSearchIndex();
    renderBrandTabs();
    renderCategoryChips();
    bind();
    render();
  }

  App.catalog = {
    init: init,
    showFilter: showFilter,
    reset: reset,
    priceInfo: priceInfo,
    needsChoice: needsChoice,
    cardHTML: cardHTML,
    bindTilt: bindTilt,
    categoryLabel: function (id) { return CATEGORY_LABEL[id] || ''; },
    brandName: function (id) { return BRAND_NAME[id] || ''; },
    CATEGORIES: CATEGORIES
  };
})();
