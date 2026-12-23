/* ==========================================================================
   ILUSTRACIONES DE EMPAQUES  (SVG generado con código)
   --------------------------------------------------------------------------
   Como no hay fotos de producto, cada artículo se dibuja con una ilustración
   en SVG que usa el color y el nombre corto del producto (ver data/*.js).

   ► PARA USAR FOTOS REALES:
     1. Guarda la imagen en  assets/img/products/<id-del-producto>.webp
     2. Agrega el id a  SITE_CONFIG.productPhotos  (config.js)
     Si la foto no carga, el sitio vuelve solo a la ilustración.

   ► PARA CAMBIAR COLORES:  edita PALETTES (d = oscuro, m = medio, l = claro).
   ► PARA CAMBIAR LA FORMA DE UN PRODUCTO:  edita VARIANTS (más abajo).
   ========================================================================== */

(function () {
  'use strict';

  const App = (window.App = window.App || {});
  const U = App.utils;
  const cfg = window.SITE_CONFIG;

  /* --------------------------------------------------------------------
     PALETAS     d = oscuro · m = medio · l = claro · ink = color del texto
     -------------------------------------------------------------------- */
  const PALETTES = {
    aqua:     { d: '#0B5C6B', m: '#1FA3B5', l: '#8FE3EC', ink: '#08505E' },
    lime:     { d: '#4A7A12', m: '#8CC63F', l: '#D5F28A', ink: '#3A6309' },
    orange:   { d: '#C2410C', m: '#F97316', l: '#FDBA74', ink: '#9A3412' },
    gold:     { d: '#8A6A14', m: '#D4A62A', l: '#F6DE8D', ink: '#6E530C' },
    brown:    { d: '#4A2C1A', m: '#8B5A3C', l: '#D2A98A', ink: '#4A2C1A' },
    berry:    { d: '#6B1B4B', m: '#B83B7E', l: '#F0A6CB', ink: '#6B1B4B' },
    red:      { d: '#8E1022', m: '#D62839', l: '#FF9AA5', ink: '#8E1022' },
    yellow:   { d: '#A16207', m: '#EAB308', l: '#FEF08A', ink: '#7A4A05' },
    coral:    { d: '#B93A2E', m: '#F2705F', l: '#FFC2B8', ink: '#A3281C' },
    peach:    { d: '#B5532D', m: '#F4A07A', l: '#FFD9C4', ink: '#9A4120' },
    pink:     { d: '#A3245F', m: '#EC5C9A', l: '#FFC1DC', ink: '#8E1A4F' },
    mint:     { d: '#1E6B57', m: '#5CC6A6', l: '#C3F2E0', ink: '#17594A' },
    green:    { d: '#14532D', m: '#3FA564', l: '#A7E3BA', ink: '#14532D' },
    graphite: { d: '#1F2430', m: '#4B5468', l: '#AEB6C8', ink: '#1F2430' },
    blue:     { d: '#1D3F8F', m: '#3F78E0', l: '#A9C7FF', ink: '#1D3F8F' },
    violet:   { d: '#4C2A8C', m: '#8B5CF6', l: '#D4C0FF', ink: '#4C2A8C' },
    rose:     { d: '#9D2B52', m: '#E58BA6', l: '#FAD1DD', ink: '#86203F' },
    plum:     { d: '#4A1D45', m: '#8E3F85', l: '#D9A7D2', ink: '#4A1D45' },
    nude:     { d: '#8A5A44', m: '#D9A48A', l: '#F5D9C8', ink: '#744A37' },
    sand:     { d: '#8C6B3E', m: '#D6B77E', l: '#F4E3BF', ink: '#6F5230' }
  };

  /* --------------------------------------------------------------------
     FORMAS ESPECIALES por producto
     Si un id NO aparece aquí, se usa la forma "pack" de su archivo de datos
     (box, jar, can, bottle, tube, compact, stick).
     Formas extra: liquid, pencil, brush1, brushes, sharpener, dropper,
                   sponge, round, grid, lipstick
     -------------------------------------------------------------------- */
  const VARIANTS = {
    'sy-labial-liquido-mate': 'liquid',
    'sy-brillo-labial': 'liquid',
    'sy-mascara-pestanas': 'liquid',
    'sy-delineador-liquido': 'liquid',
    'sy-lapiz-labios': 'pencil',
    'sy-delineador-penliner': 'pencil',
    'sy-lapiz-ojos': 'pencil',
    'sy-lapiz-cejas': 'pencil',
    'sy-brocha-liquido': 'brush1',
    'sy-set-brochas-rostro': 'brushes',
    'sy-set-brochas-ojos-labios': 'brushes',
    'sy-sacapuntas': 'sharpener',
    'sy-suero-ojos': 'dropper',
    'sy-suero-facial': 'dropper',
    'sy-spot-suero': 'dropper',
    'sy-time-suero-noche': 'dropper',
    'sy-esponja': 'sponge',
    'sy-polvo-traslucido': 'round',
    'sy-maquillaje-compacto': 'round',
    'sy-rubor-compacto': 'round',
    'sy-polvo-iluminador': 'round'
  };

  const DEFAULT_SHAPE = { compact: 'grid', stick: 'lipstick' };

  /* --------------------------------------------------------------------
     Ayudas de color y texto
     -------------------------------------------------------------------- */
  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  /** Mezcla dos colores. t = 0 → a · t = 1 → b */
  function mix(a, b, t) {
    const A = hexToRgb(a), B = hexToRgb(b);
    return '#' + A.map(function (v, i) {
      return Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0');
    }).join('');
  }

  /** Parte un nombre en máximo 2 renglones equilibrados */
  function splitName(name) {
    const text = String(name).trim();
    if (text.length <= 9 || text.indexOf(' ') === -1) return [text];
    const words = text.split(' ');
    let best = null;
    for (let i = 1; i < words.length; i++) {
      const a = words.slice(0, i).join(' ');
      const b = words.slice(i).join(' ');
      const score = Math.max(a.length, b.length);
      if (!best || score < best.score) best = { score: score, lines: [a, b] };
    }
    return best.lines;
  }

  /** Tamaño de letra para que "text" quepa en "width" */
  function fitSize(text, width, maxSize, minSize) {
    return Math.max(minSize || 5.5, Math.min(maxSize, width / (String(text).length * 0.58)));
  }

  function shorten(text, max) {
    const t = String(text || '');
    return t.length > max ? t.slice(0, max - 1).trim() + '…' : t;
  }

  /* --------------------------------------------------------------------
     Piezas que se repiten: degradados y etiqueta
     -------------------------------------------------------------------- */
  function gradients(id, pal) {
    const dark = mix(pal.d, '#000000', 0.35);
    return '<defs>' +
      /* cuerpo cilíndrico (brilla en el centro-izquierda) */
      '<linearGradient id="' + id + '-b" x1="0" x2="1" y1="0" y2="0">' +
        '<stop offset="0" stop-color="' + pal.d + '"/>' +
        '<stop offset=".26" stop-color="' + pal.m + '"/>' +
        '<stop offset=".42" stop-color="' + mix(pal.m, pal.l, 0.6) + '"/>' +
        '<stop offset=".7" stop-color="' + pal.m + '"/>' +
        '<stop offset="1" stop-color="' + pal.d + '"/>' +
      '</linearGradient>' +
      /* cara plana */
      '<linearGradient id="' + id + '-f" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + mix(pal.m, pal.l, 0.25) + '"/>' +
        '<stop offset="1" stop-color="' + pal.d + '"/>' +
      '</linearGradient>' +
      /* cara lateral (más oscura) */
      '<linearGradient id="' + id + '-s" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="' + pal.d + '"/>' +
        '<stop offset="1" stop-color="' + dark + '"/>' +
      '</linearGradient>' +
      /* tapas oscuras */
      '<linearGradient id="' + id + '-c" x1="0" x2="1" y1="0" y2="0">' +
        '<stop offset="0" stop-color="' + dark + '"/>' +
        '<stop offset=".4" stop-color="' + mix(dark, '#ffffff', 0.22) + '"/>' +
        '<stop offset="1" stop-color="' + dark + '"/>' +
      '</linearGradient>' +
      /* metal */
      '<linearGradient id="' + id + '-t" x1="0" x2="1" y1="0" y2="0">' +
        '<stop offset="0" stop-color="#9AA0AE"/>' +
        '<stop offset=".35" stop-color="#F4F5F8"/>' +
        '<stop offset=".7" stop-color="#C3C7D1"/>' +
        '<stop offset="1" stop-color="#8E94A3"/>' +
      '</linearGradient>' +
      /* sombra en el piso */
      '<radialGradient id="' + id + '-g" cx=".5" cy=".5" r=".5">' +
        '<stop offset="0" stop-color="#000" stop-opacity=".28"/>' +
        '<stop offset="1" stop-color="#000" stop-opacity="0"/>' +
      '</radialGradient>' +
    '</defs>';
  }

  /** Etiqueta crema con marca + nombre corto del producto */
  function label(c, x, y, w, h, maxSize) {
    const p = c.p, pal = c.pal;
    const brand = p.brand === 'seytu' ? 'SEYTÚ' : 'OMNILIFE';
    const lines = splitName(p.shortName || p.name);
    const longest = Math.max.apply(null, lines.map(function (l) { return l.length; }));
    const area = h - 22;
    let size = Math.min(maxSize || 16, (w - 12) / (longest * 0.66));
    size = Math.min(size, (area * 0.9) / (lines.length * 1.12));
    size = Math.max(size, 6.5);
    const lineH = size * 1.12;
    const blockH = lineH * lines.length;
    const startY = y + 20 + (area - blockH) / 2 + size * 0.84;
    const cx = x + w / 2;

    let out = '<g class="pk-label">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#FFFBF2" opacity=".97"/>' +
      '<text x="' + cx + '" y="' + (y + 11) + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" ' +
        'font-weight="800" font-size="5.6" letter-spacing="1.8" fill="' + pal.ink + '" opacity=".72">' + brand + '</text>' +
      '<rect x="' + (cx - 7) + '" y="' + (y + 14.5) + '" width="14" height="1.6" rx=".8" fill="' + pal.m + '"/>';
    lines.forEach(function (line, i) {
      out += '<text x="' + cx + '" y="' + (startY + i * lineH).toFixed(1) + '" text-anchor="middle" ' +
        'font-family="Fraunces, Georgia, serif" font-weight="700" font-size="' + size.toFixed(1) + '" ' +
        'fill="' + pal.ink + '">' + U.esc(line) + '</text>';
    });
    return out + '</g>';
  }

  /** Texto blanco pequeño (presentación) */
  function caption(c, cx, y, width) {
    const text = shorten(c.p.presentation, 30);
    if (!text) return '';
    const size = fitSize(text, width, 8.2, 5.5);
    return '<text x="' + cx + '" y="' + y + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" ' +
      'font-weight="700" font-size="' + size.toFixed(1) + '" fill="#fff" opacity=".92">' + U.esc(text) + '</text>';
  }

  /** Reflejo vertical blanco */
  function shine(x, y, w, h, opacity) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (w / 2) +
      '" fill="#fff" opacity="' + (opacity || 0.22) + '"/>';
  }

  /* --------------------------------------------------------------------
     FORMAS  (cada una recibe el contexto c = { p, pal, id } y devuelve SVG)
     -------------------------------------------------------------------- */
  const SHAPES = {};

  /* Caja de sobres: cara frontal + lateral + tapa (efecto 3D) */
  SHAPES.box = function (c) {
    const pal = c.pal, id = c.id;
    return '' +
      '<polygon points="38,60 64,46 162,46 136,60" fill="' + pal.l + '"/>' +
      '<polygon points="136,60 162,46 162,196 136,210" fill="url(#' + id + '-s)"/>' +
      '<rect x="38" y="60" width="98" height="150" rx="3" fill="url(#' + id + '-f)"/>' +
      '<path d="M38 160 C64 128 96 186 136 142 L136 207 Q136 210 133 210 L41 210 Q38 210 38 207Z" fill="' + pal.l + '" opacity=".26"/>' +
      '<circle cx="118" cy="176" r="14" fill="' + pal.l + '" opacity=".18"/>' +
      '<circle cx="56" cy="196" r="7" fill="' + pal.l + '" opacity=".2"/>' +
      '<rect x="38" y="60" width="98" height="20" rx="3" fill="' + pal.d + '"/>' +
      '<text x="87" y="73.5" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" ' +
        'font-size="6.4" letter-spacing="2.4" fill="#fff" opacity=".9">' + (c.p.brand === 'seytu' ? 'SEYTÚ' : 'OMNILIFE') + '</text>' +
      label(c, 46, 90, 82, 64, 17) +
      caption(c, 87, 184, 84) +
      '<line x1="136" y1="60" x2="162" y2="46" stroke="#fff" stroke-opacity=".4"/>' +
      shine(41, 84, 5, 120, 0.16);
  };

  /* Frasco con tapa (cápsulas, gomitas, cremas) */
  SHAPES.jar = function (c) {
    const pal = c.pal, id = c.id;
    let ridges = '';
    for (let i = 0; i < 10; i++) {
      ridges += '<rect x="' + (57 + i * 9.4).toFixed(1) + '" y="54" width="1.6" height="30" fill="#000" opacity=".13"/>';
    }
    return '' +
      '<rect x="44" y="86" width="112" height="126" rx="16" fill="url(#' + id + '-b)"/>' +
      '<path d="M44 168 C74 138 118 196 156 154 L156 196 Q156 212 140 212 L60 212 Q44 212 44 196Z" fill="' + pal.l + '" opacity=".22"/>' +
      '<rect x="50" y="44" width="100" height="48" rx="9" fill="url(#' + id + '-c)"/>' + ridges +
      '<rect x="55" y="47" width="90" height="5" rx="2.5" fill="#fff" opacity=".28"/>' +
      '<rect x="48" y="86" width="104" height="6" rx="3" fill="' + pal.d + '"/>' +
      label(c, 52, 104, 96, 72, 16) +
      caption(c, 100, 197, 92) +
      shine(51, 98, 7, 104, 0.24);
  };

  /* Lata (bebidas) */
  SHAPES.can = function (c) {
    const pal = c.pal, id = c.id;
    return '' +
      '<path d="M50 64 L50 204 Q100 222 150 204 L150 64 Z" fill="url(#' + id + '-b)"/>' +
      '<path d="M50 158 C80 126 118 190 150 144 L150 204 Q100 222 50 204Z" fill="' + pal.l + '" opacity=".24"/>' +
      '<ellipse cx="100" cy="64" rx="50" ry="10" fill="url(#' + id + '-t)"/>' +
      '<ellipse cx="100" cy="64" rx="42" ry="7.2" fill="#E3E5EB" stroke="#9AA0AE" stroke-width=".6"/>' +
      '<rect x="91" y="60" width="18" height="7" rx="3.5" fill="#C3C7D1" stroke="#8E94A3" stroke-width=".5"/>' +
      '<circle cx="100" cy="63.6" r="1.8" fill="#8A909F"/>' +
      '<path d="M50 70 Q100 82 150 70 L150 76 Q100 88 50 76Z" fill="' + pal.d + '" opacity=".55"/>' +
      label(c, 58, 92, 84, 62, 14) +
      caption(c, 100, 178, 80) +
      shine(56, 84, 6, 112, 0.24);
  };

  /* Botella (con tapa o con dosificador) */
  SHAPES.bottle = function (c) {
    const pal = c.pal, id = c.id;
    const pump = c.p.brand === 'seytu';
    const cap = pump
      ? '<rect x="94" y="8" width="12" height="20" rx="3" fill="url(#' + id + '-c)"/>' +
        '<path d="M100 8 h24 a3 3 0 0 1 3 3 v3 h-27z" fill="url(#' + id + '-c)"/>'
      : '';
    return cap +
      '<rect x="80" y="26" width="40" height="26" rx="6" fill="url(#' + id + '-c)"/>' +
      '<rect x="83" y="29" width="34" height="3.5" rx="1.7" fill="#fff" opacity=".25"/>' +
      '<rect x="84" y="50" width="32" height="14" rx="3" fill="' + pal.l + '"/>' +
      '<path d="M86 64 C86 80 52 84 52 112 L52 204 Q52 214 62 214 L138 214 Q148 214 148 204 L148 112 C148 84 114 80 114 64 Z" fill="url(#' + id + '-b)"/>' +
      '<path d="M52 168 C80 140 120 196 148 156 L148 204 Q148 214 138 214 L62 214 Q52 214 52 204Z" fill="' + pal.l + '" opacity=".22"/>' +
      label(c, 58, 116, 84, 66, 14) +
      caption(c, 100, 200, 84) +
      shine(58, 112, 6, 92, 0.26);
  };

  /* Tubo de crema (parado sobre su tapa) */
  SHAPES.tube = function (c) {
    const pal = c.pal, id = c.id;
    let ticks = '';
    for (let i = 0; i < 7; i++) {
      ticks += '<line x1="' + (62 + i * 12) + '" y1="31" x2="' + (62 + i * 12) + '" y2="46" stroke="#000" stroke-opacity=".22"/>';
    }
    let capRidges = '';
    for (let j = 0; j < 8; j++) {
      capRidges += '<rect x="' + (64 + j * 9.4).toFixed(1) + '" y="196" width="1.5" height="14" fill="#fff" opacity=".16"/>';
    }
    return '' +
      '<path d="M58 44 L142 44 L158 192 L42 192 Z" fill="url(#' + id + '-b)"/>' +
      '<path d="M44 164 C76 138 116 190 156 150 L158 192 L42 192Z" fill="' + pal.l + '" opacity=".22"/>' +
      '<rect x="56" y="30" width="88" height="17" rx="3" fill="' + pal.d + '"/>' + ticks +
      '<rect x="58" y="190" width="84" height="27" rx="7" fill="url(#' + id + '-c)"/>' + capRidges +
      label(c, 64, 80, 72, 68, 14) +
      caption(c, 100, 172, 84) +
      shine(66, 54, 6, 132, 0.2);
  };

  /* Paleta de sombras (rejilla de colores, abierta) */
  SHAPES.grid = function (c) {
    const pal = c.pal, id = c.id;
    const tones = [
      mix(pal.l, '#fff', 0.35), pal.l, mix(pal.l, pal.m, 0.5), pal.m,
      mix(pal.m, pal.d, 0.3), mix(pal.m, '#fff', 0.2), mix(pal.d, pal.m, 0.4), pal.d
    ];
    let pans = '';
    tones.forEach(function (tone, i) {
      const col = i % 4, row = Math.floor(i / 4);
      const x = 40 + col * 31, y = 116 + row * 29;
      pans += '<rect x="' + x + '" y="' + y + '" width="27" height="24" rx="5" fill="' + tone + '"/>' +
              '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="10" height="4" rx="2" fill="#fff" opacity=".35"/>';
    });
    return '' +
      '<rect x="36" y="30" width="128" height="68" rx="12" fill="url(#' + id + '-f)" transform="rotate(-3 100 64)"/>' +
      '<rect x="42" y="36" width="116" height="56" rx="8" fill="#F1ECE6" opacity=".92" transform="rotate(-3 100 64)"/>' +
      '<path d="M48 44 L96 40 L72 88 L48 90Z" fill="#fff" opacity=".6" transform="rotate(-3 100 64)"/>' +
      '<rect x="30" y="102" width="140" height="108" rx="14" fill="url(#' + id + '-s)"/>' +
      '<rect x="34" y="106" width="132" height="100" rx="12" fill="' + mix(pal.d, '#000', 0.25) + '"/>' +
      pans +
      '<rect x="50" y="180" width="100" height="22" rx="11" fill="#FFFBF2" opacity=".97"/>' +
      '<text x="100" y="194.5" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" ' +
        'font-size="' + fitSize(c.p.shortName || c.p.name, 86, 11, 6.5).toFixed(1) + '" fill="' + pal.ink + '">' +
        U.esc(c.p.shortName || c.p.name) + '</text>';
  };

  /* Compacto redondo (polvos, rubor, iluminador) */
  SHAPES.round = function (c) {
    const pal = c.pal, id = c.id;
    return '' +
      '<ellipse cx="100" cy="66" rx="64" ry="30" fill="url(#' + id + '-f)"/>' +
      '<ellipse cx="100" cy="66" rx="56" ry="24" fill="#F1ECE6" opacity=".9"/>' +
      '<path d="M56 62 Q80 44 120 48 Q92 58 70 82Z" fill="#fff" opacity=".6"/>' +
      '<path d="M36 112 A64 30 0 0 0 164 112 L164 186 A64 30 0 0 1 36 186Z" fill="url(#' + id + '-s)"/>' +
      '<ellipse cx="100" cy="112" rx="64" ry="30" fill="url(#' + id + '-f)"/>' +
      '<ellipse cx="100" cy="112" rx="55" ry="24" fill="' + mix(pal.d, '#000', 0.3) + '"/>' +
      '<ellipse cx="100" cy="110" rx="49" ry="20" fill="' + mix(pal.m, pal.l, 0.35) + '"/>' +
      '<ellipse cx="86" cy="104" rx="20" ry="7" fill="#fff" opacity=".32"/>' +
      '<rect x="56" y="152" width="88" height="24" rx="12" fill="#FFFBF2" opacity=".97"/>' +
      '<text x="100" y="168" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" ' +
        'font-size="' + fitSize(c.p.shortName || c.p.name, 76, 11, 6.5).toFixed(1) + '" fill="' + pal.ink + '">' +
        U.esc(c.p.shortName || c.p.name) + '</text>';
  };

  /* Labial en barra */
  SHAPES.lipstick = function (c) {
    const pal = c.pal, id = c.id;
    const name = shorten(c.p.shortName || c.p.name, 16);
    return '' +
      '<rect x="76" y="124" width="48" height="90" rx="7" fill="url(#' + id + '-c)"/>' +
      '<rect x="76" y="156" width="48" height="5" fill="#E8CB78"/>' +
      '<rect x="78" y="112" width="44" height="16" rx="3" fill="' + mix(pal.d, '#000', 0.5) + '"/>' +
      '<path d="M84 112 V80 Q84 72 91 68 L111 52 Q116 49 116 56 V112 Z" fill="url(#' + id + '-b)"/>' +
      '<path d="M88 108 V82 Q88 77 92 74 L104 66" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<text transform="translate(103 205) rotate(-90)" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" ' +
        'font-size="' + fitSize(name, 38, 8, 5.5).toFixed(1) + '" letter-spacing="1.4" fill="#fff" opacity=".92">' + U.esc(name) + '</text>' +
      shine(80, 130, 4, 78, 0.22);
  };

  /* Labial/brillo líquido, máscara, delineador líquido (tubo delgado con tapa) */
  SHAPES.liquid = function (c) {
    const pal = c.pal, id = c.id;
    const name = shorten(c.p.shortName || c.p.name, 18);
    return '' +
      '<rect x="80" y="84" width="40" height="126" rx="11" fill="url(#' + id + '-b)"/>' +
      '<rect x="80" y="84" width="40" height="6" rx="3" fill="#E8CB78"/>' +
      '<rect x="82" y="26" width="36" height="62" rx="9" fill="url(#' + id + '-c)"/>' +
      '<rect x="85" y="30" width="5" height="52" rx="2.5" fill="#fff" opacity=".25"/>' +
      '<text transform="translate(105.5 204) rotate(-90)" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" ' +
        'font-size="' + fitSize(name, 104, 9.5, 5.5).toFixed(1) + '" letter-spacing="1.5" fill="#fff" opacity=".94">' + U.esc(name) + '</text>' +
      '<circle cx="100" cy="76" r="3" fill="#E8CB78"/>' +
      shine(84, 96, 4, 108, 0.26);
  };

  /* Lápiz (labios, ojos, cejas) en diagonal */
  SHAPES.pencil = function (c) {
    const pal = c.pal, id = c.id;
    const name = shorten(c.p.shortName || c.p.name, 18);
    return '<g transform="rotate(32 100 122)">' +
      '<rect x="89" y="34" width="22" height="144" rx="3" fill="url(#' + id + '-b)"/>' +
      '<rect x="89" y="34" width="22" height="16" rx="3" fill="url(#' + id + '-c)"/>' +
      '<rect x="89" y="50" width="22" height="3" fill="#E8CB78"/>' +
      '<polygon points="89,178 111,178 100,212" fill="#EBCDA4"/>' +
      '<polygon points="94.5,199 105.5,199 100,212" fill="' + pal.d + '"/>' +
      '<text transform="translate(103.5 168) rotate(-90)" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" ' +
        'font-size="' + fitSize(name, 104, 8, 5.2).toFixed(1) + '" letter-spacing="1.2" fill="#fff" opacity=".94">' + U.esc(name) + '</text>' +
      shine(92, 56, 4, 116, 0.28) +
    '</g>';
  };

  /* Brocha (una o tres en abanico) */
  function brush(c, angle, tone, long) {
    const pal = c.pal;
    const top = long ? 30 : 44;
    return '<g transform="rotate(' + angle + ' 100 216)">' +
      '<path d="M92 216 L108 216 L105 ' + (top + 70) + ' L95 ' + (top + 70) + 'Z" fill="' + tone + '"/>' +
      '<rect x="93" y="' + (top + 52) + '" width="14" height="22" rx="2" fill="url(#' + c.id + '-t)"/>' +
      '<path d="M93 ' + (top + 54) + ' C84 ' + (top + 30) + ' 88 ' + top + ' 100 ' + top + ' C112 ' + top + ' 116 ' + (top + 30) + ' 107 ' + (top + 54) + 'Z" fill="#F8EEE6"/>' +
      '<path d="M96 ' + (top + 50) + ' C92 ' + (top + 32) + ' 96 ' + (top + 12) + ' 100 ' + (top + 6) + '" stroke="' + pal.l + '" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>' +
    '</g>';
  }
  SHAPES.brush1 = function (c) {
    return brush(c, 0, c.pal.m, true) + pill(c, 100, 196, 98);
  };
  SHAPES.brushes = function (c) {
    return brush(c, -22, mix(c.pal.m, c.pal.d, 0.35), false) +
           brush(c, 22, mix(c.pal.m, c.pal.l, 0.25), false) +
           brush(c, 0, c.pal.m, true) +
           pill(c, 100, 190, 104);
  };

  /** Etiqueta en forma de píldora con el nombre */
  function pill(c, cx, y, w) {
    const name = c.p.shortName || c.p.name;
    return '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="#FFFBF2" opacity=".97"/>' +
      '<text x="' + cx + '" y="' + (y + 15) + '" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" ' +
      'font-size="' + fitSize(name, w - 16, 11, 6.5).toFixed(1) + '" fill="' + c.pal.ink + '">' + U.esc(name) + '</text>';
  }

  /* Sacapuntas */
  SHAPES.sharpener = function (c) {
    const pal = c.pal, id = c.id;
    return '' +
      '<path d="M52 150 Q52 104 100 104 Q148 104 148 150 L148 176 Q148 190 134 190 L66 190 Q52 190 52 176Z" fill="url(#' + id + '-b)"/>' +
      '<circle cx="100" cy="150" r="17" fill="' + mix(pal.d, '#000', 0.5) + '"/>' +
      '<circle cx="100" cy="150" r="11" fill="#14100F"/>' +
      '<rect x="104" y="136" width="30" height="8" rx="2" fill="url(#' + id + '-t)" transform="rotate(18 104 140)"/>' +
      shine(60, 118, 5, 56, 0.28) +
      pill(c, 100, 198, 96);
  };

  /* Gotero (sueros) */
  SHAPES.dropper = function (c) {
    const pal = c.pal, id = c.id;
    return '' +
      '<path d="M88 52 C88 20 112 20 112 52 L112 64 L88 64Z" fill="url(#' + id + '-c)"/>' +
      '<rect x="84" y="62" width="32" height="18" rx="3" fill="url(#' + id + '-t)"/>' +
      '<path d="M86 80 C86 88 58 90 58 112 L58 198 Q58 214 74 214 L126 214 Q142 214 142 198 L142 112 C142 90 114 88 114 80Z" fill="url(#' + id + '-b)"/>' +
      '<path d="M58 170 C84 144 118 196 142 160 L142 198 Q142 214 126 214 L74 214 Q58 214 58 198Z" fill="' + pal.l + '" opacity=".22"/>' +
      label(c, 64, 112, 72, 70, 13) +
      caption(c, 100, 200, 76) +
      shine(64, 108, 6, 92, 0.26);
  };

  /* Esponja */
  SHAPES.sponge = function (c) {
    const pal = c.pal, id = c.id;
    let pores = '';
    [[78, 90], [112, 78], [96, 112], [128, 120], [70, 130], [104, 150], [140, 150], [84, 166], [120, 98]].forEach(function (p) {
      pores += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (3 + (p[0] % 3)) + '" fill="' + pal.d + '" opacity=".16"/>';
    });
    return '' +
      '<path d="M100 36 C142 36 162 88 162 132 C162 180 136 204 100 204 C64 204 38 180 38 132 C38 88 58 36 100 36Z" fill="url(#' + id + '-b)"/>' +
      '<path d="M58 80 C66 54 82 44 100 42" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      pores + pill(c, 100, 150, 84);
  };

  /* --------------------------------------------------------------------
     API pública
     -------------------------------------------------------------------- */
  let uid = 0;

  function shapeOf(p) {
    return VARIANTS[p.id] || DEFAULT_SHAPE[p.pack] || p.pack || 'box';
  }

  /** Devuelve solo el <svg> del empaque */
  function svg(p, opts) {
    opts = opts || {};
    const pal = PALETTES[p.color] || PALETTES.green;
    const id = 'pk' + (++uid);
    const c = { p: p, pal: pal, id: id };
    const draw = SHAPES[shapeOf(p)] || SHAPES.box;
    const labelAttr = opts.label
      ? ' role="img" aria-label="' + U.esc(opts.label) + '"'
      : ' aria-hidden="true" focusable="false"';
    return '<svg class="pack-svg" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg"' + labelAttr + '>' +
      gradients(id, pal) +
      '<ellipse cx="100" cy="222" rx="66" ry="8" fill="url(#' + id + '-g)"/>' +
      draw(c) +
    '</svg>';
  }

  /** ¿Este producto tiene foto real configurada? → ruta o null */
  function photoSrc(p) {
    const list = cfg.productPhotos || [];
    return list.indexOf(p.id) !== -1 ? cfg.photoFolder + p.id + cfg.photoExtension : null;
  }

  /** Devuelve el bloque completo (foto real o ilustración) listo para pegar */
  function render(p, opts) {
    opts = opts || {};
    const pal = PALETTES[p.color] || PALETTES.green;
    const src = photoSrc(p);
    const style = '--pk-d:' + pal.d + ';--pk-m:' + pal.m + ';--pk-l:' + pal.l + ';';
    const inner = src
      ? '<img class="pack-photo" src="' + src + '" alt="' + U.esc(opts.label || p.name) + '" width="400" height="480" ' +
        'data-pack-fallback="' + p.id + '">'
      : svg(p, opts);
    return '<div class="pack' + (opts.className ? ' ' + opts.className : '') + '" style="' + style + '" data-shape="' + shapeOf(p) + '">' + inner + '</div>';
  }

  /** Si una foto no existe, se cambia por la ilustración */
  function bindFallback() {
    document.addEventListener('error', function (event) {
      const img = event.target;
      if (!img || img.tagName !== 'IMG' || !img.hasAttribute('data-pack-fallback')) return;
      const product = App.productById && App.productById[img.getAttribute('data-pack-fallback')];
      if (!product) return;
      const holder = document.createElement('div');
      holder.innerHTML = svg(product, { label: img.alt });
      img.replaceWith(holder.firstChild);
    }, true);
  }

  App.packArt = {
    PALETTES: PALETTES,
    VARIANTS: VARIANTS,
    svg: svg,
    render: render,
    photoSrc: photoSrc,
    init: bindFallback
  };
})();
