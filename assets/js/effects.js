/* ==========================================================================
   EFECTOS Y ANIMACIONES
   --------------------------------------------------------------------------
   1. Anillo 3D del hero (productos girando; se puede arrastrar)
   2. Aparición al hacer scroll   → atributo  data-reveal
   3. Contadores animados         → atributo  data-count
   4. Inclinación 3D de tarjetas  → atributo  data-tilt-card
   5. Tarjetas que giran (pasos)  → clase     .flip
   6. Barra de progreso, encabezado, menú móvil y "vuelo" al carrito

   Todo respeta "reducir movimiento" del sistema (prefers-reduced-motion).
   ========================================================================== */

(function () {
  'use strict';

  const App = (window.App = window.App || {});
  const U = App.utils;
  const cfg = window.SITE_CONFIG;

  /* ==================================================================
     1. ANILLO 3D DEL HERO
     ================================================================== */
  function initRing() {
    const scene = U.$('#ring-scene');
    const ring = U.$('#ring');
    if (!scene || !ring) return;

    const products = cfg.heroFeatured
      .map(function (id) { return App.productById[id]; })
      .filter(Boolean);
    if (!products.length) return;

    const n = products.length;
    const step = 360 / n;
    const caption = U.$('#ring-caption');
    const captionName = U.$('#ring-caption-name');
    const captionPrice = U.$('#ring-caption-price');
    const captionBtn = U.$('#ring-caption-btn');

    /* --- crea los elementos --- */
    ring.innerHTML = products.map(function (p) {
      return '<button type="button" class="ring-item" data-open="' + p.id + '" data-brand="' + p.brand + '" aria-label="Ver ' + U.esc(p.name) + '">' +
        '<span class="ring-item__card">' + App.packArt.render(p, { eager: true }) + '</span></button>';
    }).join('');
    const nodes = U.$$('.ring-item', ring);

    let radius = 240;
    let angle = 0;                    // giro actual (grados)
    let velocity = 0;                 // inercia al soltar
    let dragging = false;
    let hovering = false;
    let visible = true;
    let tween = null;
    let lastTime = 0;
    let frontIndex = -1;
    let moved = 0;
    const AUTO_SPEED = 9;             // grados por segundo
    const reduce = U.prefersReducedMotion();

    function measure() {
      const w = scene.clientWidth;
      radius = Math.max(120, Math.min(w * 0.34, 250));
      scene.style.setProperty('--item-w', Math.max(104, Math.min(radius * 0.84, 214)).toFixed(0) + 'px');
      scene.style.setProperty('--orbit', (radius * 2).toFixed(0) + 'px');
    }

    function layout() {
      let best = 0, bestF = -1;
      for (let i = 0; i < n; i++) {
        const a = i * step + angle;
        const rad = a * Math.PI / 180;
        const f = (Math.cos(rad) + 1) / 2;                        // 1 = al frente, 0 = al fondo
        nodes[i].style.transform = 'rotateY(' + a.toFixed(2) + 'deg) translateZ(' + radius.toFixed(0) + 'px) rotateY(' + (-a).toFixed(2) + 'deg)';
        nodes[i].style.opacity = (0.28 + 0.72 * f).toFixed(3);
        nodes[i].style.setProperty('--f', f.toFixed(3));
        if (f > bestF) { bestF = f; best = i; }
      }
      if (best !== frontIndex) {
        frontIndex = best;
        nodes.forEach(function (node, i) { node.classList.toggle('is-front', i === best); node.tabIndex = i === best ? 0 : -1; });
        updateCaption(products[best]);
      }
    }

    function updateCaption(p) {
      if (!caption) return;
      captionName.textContent = p.name;
      const info = App.catalog.priceInfo(p);
      captionPrice.textContent = (info.from ? 'Desde ' : '') + U.money(U.discounted(info.min));
      captionBtn.setAttribute('data-open', p.id);
      caption.setAttribute('data-brand', p.brand);
    }

    function frame(time) {
      requestAnimationFrame(frame);
      if (!visible || document.hidden) { lastTime = time; return; }
      const dt = Math.min(0.05, (time - (lastTime || time)) / 1000);
      lastTime = time;

      if (tween) {
        const t = Math.min(1, (time - tween.start) / tween.duration);
        const e = 1 - Math.pow(1 - t, 3);
        angle = tween.from + (tween.to - tween.from) * e;
        if (t >= 1) tween = null;
      } else if (!dragging) {
        if (Math.abs(velocity) > 0.02) {
          angle += velocity;
          velocity *= 0.94;
        } else if (!reduce && !hovering) {
          angle += AUTO_SPEED * dt;
        }
      }
      layout();
    }

    function rotateBy(deg) {
      velocity = 0;
      tween = { from: angle, to: angle + deg, start: performance.now(), duration: reduce ? 1 : 650 };
    }

    /* --- arrastrar con mouse o dedo --- */
    let lastX = 0;
    scene.addEventListener('pointerdown', function (event) {
      if (event.target.closest('.ring-controls, .ring-caption')) return;
      dragging = true;
      moved = 0;
      lastX = event.clientX;
      velocity = 0;
      tween = null;
      scene.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', function (event) {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      lastX = event.clientX;
      moved += Math.abs(dx);
      angle += dx * 0.4;
      velocity = dx * 0.4;
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      scene.classList.remove('is-dragging');
    }
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    /* si fue un arrastre, no abre el producto */
    scene.addEventListener('click', function (event) {
      if (moved > 6) { event.stopPropagation(); event.preventDefault(); moved = 0; }
    }, true);

    scene.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hovering = true; });
    scene.addEventListener('pointerleave', function () { hovering = false; });
    scene.addEventListener('focusin', function () { hovering = true; });
    scene.addEventListener('focusout', function () { hovering = false; });

    scene.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { rotateBy(step); event.preventDefault(); }
      if (event.key === 'ArrowRight') { rotateBy(-step); event.preventDefault(); }
    });

    U.$$('[data-ring]', scene).forEach(function (btn) {
      btn.addEventListener('click', function () {
        rotateBy(btn.getAttribute('data-ring') === 'next' ? -step : step);
      });
    });

    /* solo anima mientras el hero está en pantalla */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.05 }).observe(scene);
    }

    measure();
    window.addEventListener('resize', U.debounce(function () { measure(); layout(); }, 120));
    layout();
    requestAnimationFrame(frame);
  }

  /* ==================================================================
     Parallax del hero (las figuras flotantes siguen al mouse)
     ================================================================== */
  function initHeroParallax() {
    const hero = U.$('#hero');
    if (!hero || U.isTouch() || U.prefersReducedMotion()) return;
    const move = U.rafThrottle(function (event) {
      const r = hero.getBoundingClientRect();
      const x = ((event.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((event.clientY - r.top) / r.height - 0.5) * 2;
      hero.style.setProperty('--mx', x.toFixed(3));
      hero.style.setProperty('--my', y.toFixed(3));
    });
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--mx', 0);
      hero.style.setProperty('--my', 0);
    });
  }

  /* ==================================================================
     2. APARICIÓN AL HACER SCROLL
     ================================================================== */
  function initReveal() {
    const nodes = U.$$('[data-reveal]');
    if (!nodes.length) return;
    nodes.forEach(function (node) {
      const delay = node.getAttribute('data-delay');
      if (delay) node.style.setProperty('--d', delay + 'ms');
    });
    if (!('IntersectionObserver' in window) || U.prefersReducedMotion()) {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ==================================================================
     3. CONTADORES
     ================================================================== */
  function initCounters() {
    const nodes = U.$$('[data-count]');
    if (!nodes.length) return;

    function write(node, value) {
      node.textContent = (node.getAttribute('data-prefix') || '') + Math.round(value) + (node.getAttribute('data-suffix') || '');
    }
    function run(node) {
      const target = parseFloat(node.getAttribute('data-count'));
      if (U.prefersReducedMotion()) { write(node, target); return; }
      const duration = 1500;
      const start = performance.now();
      (function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        write(node, target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(tick);
      })(start);
    }

    if (!('IntersectionObserver' in window)) { nodes.forEach(function (n) { write(n, parseFloat(n.getAttribute('data-count'))); }); return; }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    nodes.forEach(function (n) { write(n, 0); io.observe(n); });
  }

  /* ==================================================================
     4. INCLINACIÓN 3D GENÉRICA  (data-tilt-card)
     ================================================================== */
  function initTiltCards() {
    if (U.isTouch() || U.prefersReducedMotion()) return;
    U.$$('[data-tilt-card]').forEach(function (card) {
      const max = parseFloat(card.getAttribute('data-tilt-card')) || 8;
      const move = U.rafThrottle(function (event) {
        const r = card.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - 0.5;
        const y = (event.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', (x * max * 2).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (-y * max * 2).toFixed(2) + 'deg');
        card.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ==================================================================
     5. TARJETAS QUE GIRAN (pasos para pedir)
     ================================================================== */
  function initFlip() {
    U.$$('.flip').forEach(function (card) {
      function toggle() {
        const on = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', String(on));
      }
      /* Con mouse la tarjeta gira al pasar encima (CSS); al tocar en celular se voltea con un toque */
      card.addEventListener('click', function (event) {
        if (event.target.closest('a, button') || !U.isTouch()) return;
        toggle();
      });
      card.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
      });
    });
  }

  /* ==================================================================
     6. ENCABEZADO, PROGRESO, MENÚ MÓVIL
     ================================================================== */
  function initChrome() {
    const header = U.$('#site-header');
    const bar = U.$('#scroll-progress');
    const update = U.rafThrottle(function () {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ')';
      }
    });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    const toggle = U.$('#nav-toggle');
    const nav = U.$('#site-nav');
    if (toggle && nav) {
      function setOpen(open) {
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        document.documentElement.classList.toggle('nav-open', open);
      }
      toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
      nav.addEventListener('click', function (event) { if (event.target.closest('a, button')) setOpen(false); });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
      });
    }

    /* resalta en el menú la sección visible */
    const links = U.$$('#site-nav a[href^="#"]');
    if (links.length && 'IntersectionObserver' in window) {
      const map = {};
      links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          const link = map[entry.target.id];
          if (link && entry.isIntersecting) {
            links.forEach(function (a) { a.removeAttribute('aria-current'); });
            link.setAttribute('aria-current', 'true');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(map).forEach(function (id) {
        const section = document.getElementById(id);
        if (section) io.observe(section);
      });
    }
  }

  /* ==================================================================
     "Vuelo" del producto hacia el carrito
     ================================================================== */
  function flyToCart(source) {
    if (U.prefersReducedMotion() || !source || !source.getBoundingClientRect) return;
    const target = U.$$('[data-cart-toggle]').filter(function (b) { return b.offsetParent !== null; })[0];
    if (!target) return;
    const s = source.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    const dot = document.createElement('span');
    dot.className = 'fly-dot';
    dot.style.left = (s.left + s.width / 2 - 11) + 'px';
    dot.style.top = (s.top + s.height / 2 - 11) + 'px';
    document.body.appendChild(dot);
    const dx = t.left + t.width / 2 - (s.left + s.width / 2);
    const dy = t.top + t.height / 2 - (s.top + s.height / 2);
    const anim = dot.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: 'translate(' + (dx * 0.55) + 'px,' + (dy * 0.55 - 70) + 'px) scale(1.15)', opacity: 1, offset: 0.5 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.25)', opacity: 0.35 }
    ], { duration: 720, easing: 'cubic-bezier(.4,.1,.3,1)' });
    anim.onfinish = function () { dot.remove(); };
  }

  function init() {
    initChrome();
    initReveal();
    initCounters();
    initRing();
    initHeroParallax();
    initTiltCards();
    initFlip();
  }

  App.effects = { init: init, flyToCart: flyToCart };
})();
