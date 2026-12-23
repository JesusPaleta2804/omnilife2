/* ==========================================================================
   LEADS  (todo lo que ayuda a que más personas escriban por WhatsApp)
   --------------------------------------------------------------------------
   1. Asistente "Te ayudo a elegir": la persona elige qué busca, ve productos
      del catálogo pensados para eso y puede pedir asesoría por WhatsApp.
      Las opciones se editan en config.js → advisor.
   2. Aviso "¿Te ayudo a elegir?" junto al botón de WhatsApp (una vez por visita).
      Se controla en config.js → helpNudgeSeconds.
   3. Medición: carga Google Analytics 4 / Píxel de Meta si config.js → analytics
      tiene identificadores, y registra cada clic a WhatsApp.
   ========================================================================== */

(function () {
  'use strict';

  const App = (window.App = window.App || {});
  const U = App.utils;
  const cfg = window.SITE_CONFIG;

  /* ------------------------------------------------------------------
     1. Asistente
     ------------------------------------------------------------------ */
  const advisor = { el: {}, goal: null };

  function goalById(id) {
    return (cfg.advisor || []).find(function (g) { return g.id === id; }) || null;
  }

  function goalProducts(goal) {
    return (goal.products || []).map(function (id) { return App.productById[id]; }).filter(Boolean).slice(0, 4);
  }

  function renderGoals() {
    advisor.el.goals.innerHTML = (cfg.advisor || []).map(function (g) {
      return '<li><button type="button" class="advisor__goal" role="radio" aria-checked="false" data-goal="' + U.esc(g.id) + '">' +
        '<span class="advisor__goal-icon" aria-hidden="true">' + U.icon(g.icon || 'stars') + '</span>' +
        '<span>' + U.esc(g.label) + '</span></button></li>';
    }).join('');
  }

  function waText(goal) {
    const names = goalProducts(goal).map(function (p) { return p.name; });
    return 'Hola, ' + goal.message + '. Vi en su página: ' + names.join(', ') + '. ¿Qué me recomiendan?';
  }

  function selectGoal(id, byUser) {
    const goal = goalById(id);
    if (!goal) return;
    advisor.goal = goal;
    U.$$('[data-goal]', advisor.el.goals).forEach(function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute('data-goal') === id));
    });
    advisor.el.title.textContent = goal.label;
    const list = goalProducts(goal);
    advisor.el.cards.innerHTML = list.map(function (p, i) { return App.catalog.cardHTML(p, i); }).join('');
    U.$$('.pcard', advisor.el.cards).forEach(App.catalog.bindTilt);
    advisor.el.wa.href = U.whatsappUrl(waText(goal));
    advisor.el.result.classList.remove('is-swap');
    void advisor.el.result.offsetWidth;            // reinicia la animación de cambio
    advisor.el.result.classList.add('is-swap');
    if (byUser) U.track('advisor_select', { goal: goal.id });
  }

  function initAdvisor() {
    const root = U.$('#asesoria');
    if (!root || !(cfg.advisor || []).length) { if (root) root.hidden = true; return; }
    advisor.el = {
      goals: U.$('#advisor-goals', root),
      result: U.$('#advisor-result', root),
      title: U.$('#advisor-title', root),
      cards: U.$('#advisor-cards', root),
      wa: U.$('#advisor-wa', root)
    };
    renderGoals();

    advisor.el.goals.addEventListener('click', function (event) {
      const b = event.target.closest('[data-goal]');
      if (b) selectGoal(b.getAttribute('data-goal'), true);
    });
    /* flechas del teclado dentro del grupo de opciones */
    advisor.el.goals.addEventListener('keydown', function (event) {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (!keys[event.key]) return;
      const buttons = U.$$('[data-goal]', advisor.el.goals);
      const i = buttons.indexOf(document.activeElement);
      if (i < 0) return;
      event.preventDefault();
      const next = buttons[(i + keys[event.key] + buttons.length) % buttons.length];
      next.focus();
      selectGoal(next.getAttribute('data-goal'), true);
    });
    advisor.el.cards.addEventListener('click', function (event) {
      const add = event.target.closest('[data-add]');
      if (!add) return;
      App.cart.add(add.getAttribute('data-add'));
      if (App.effects) App.effects.flyToCart(add);
    });
    advisor.el.wa.addEventListener('click', function () {
      if (advisor.goal) U.track('generate_lead', { source: 'asesoria', goal: advisor.goal.id });
    });

    selectGoal(cfg.advisor[0].id, false);
  }

  /* ------------------------------------------------------------------
     2. Aviso de ayuda junto al botón de WhatsApp
     ------------------------------------------------------------------ */
  const NUDGE_KEY = 'help-nudge-seen';

  function nudgeSeen() {
    try { return sessionStorage.getItem(NUDGE_KEY) === '1'; } catch (e) { return false; }
  }
  function markNudgeSeen() {
    try { sessionStorage.setItem(NUDGE_KEY, '1'); } catch (e) { /* modo privado */ }
  }

  function somethingOpen() {
    return document.documentElement.classList.contains('is-locked') ||
      !!document.querySelector('.drawer.is-open, .modal.is-open');
  }

  function initNudge() {
    const box = U.$('#help-nudge');
    const seconds = Number(cfg.helpNudgeSeconds) || 0;
    if (!box || seconds <= 0 || nudgeSeen()) return;

    /* en la página de un producto el mensaje menciona ese producto */
    const page = U.$('#product-page');
    const p = page && App.productById[page.getAttribute('data-product')];
    const link = U.$('[data-nudge-wa]', box);
    link.href = U.whatsappUrl(p
      ? 'Hola, tengo una duda sobre ' + p.name + '.'
      : 'Hola, ¿me ayudan a elegir productos Omnilife / Seytú?');
    if (p) U.$('[data-nudge-text]', box).textContent = '¿Tienes dudas sobre ' + p.name + '? Escríbenos y te respondemos personalmente.';

    function hide() {
      box.classList.remove('is-visible');
      setTimeout(function () { box.hidden = true; }, 300);
      markNudgeSeen();
    }
    function show() {
      if (nudgeSeen()) return;
      if (somethingOpen()) { setTimeout(show, 4000); return; }
      box.hidden = false;
      requestAnimationFrame(function () { box.classList.add('is-visible'); });
      markNudgeSeen();
    }

    U.$('[data-nudge-close]', box).addEventListener('click', hide);
    link.addEventListener('click', function () {
      U.track('generate_lead', { source: 'aviso-ayuda' });
      hide();
    });
    setTimeout(show, seconds * 1000);
  }

  /* ------------------------------------------------------------------
     3. Medición
     ------------------------------------------------------------------ */
  function loadScript(src) {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  function initAnalytics() {
    const a = cfg.analytics || {};
    const ga4 = String(a.ga4 || '').trim();
    const pixel = String(a.metaPixel || '').trim();

    if (/^G-[A-Z0-9]+$/i.test(ga4)) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', ga4);
      loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ga4));
    }

    if (/^\d{6,20}$/.test(pixel)) {
      /* código base del Píxel de Meta (versión legible) */
      const fbq = window.fbq = function () {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
        else fbq.queue.push(arguments);
      };
      if (!window._fbq) window._fbq = fbq;
      fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'; fbq.queue = [];
      fbq('init', pixel);
      fbq('track', 'PageView');
      loadScript('https://connect.facebook.net/en_US/fbevents.js');
    }

    /* cada clic a WhatsApp desde los botones generales (encabezado, hero, contacto...) */
    document.addEventListener('click', function (event) {
      const link = event.target.closest('a[data-wa]');
      if (!link) return;
      const where = link.closest('section, header, footer, .mbar, .wa-fab');
      U.track('contact', { method: 'whatsapp', location: where ? (where.id || where.className.split(' ')[0]) : 'pagina' });
    });
  }

  App.leads = {
    init: function () {
      initAnalytics();
      initAdvisor();
      initNudge();
    }
  };
})();
