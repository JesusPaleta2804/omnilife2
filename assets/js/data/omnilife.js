/* ==========================================================================
   CATÁLOGO OMNILIFE
   --------------------------------------------------------------------------
   Información tomada de la "Guía de productos Omnilife México".
   Los precios son el PRECIO DE LISTA del catálogo (MXN). El descuento se
   calcula solo (ver SITE_CONFIG.discountPercent).

   ESTRUCTURA DE UN PRODUCTO  (para agregar uno nuevo, copia uno y edítalo)
   --------------------------------------------------------------------------
   id            Único, sin espacios ni acentos. Se usa también para la foto.
   brand         'omnilife'
   category      'bienestar' | 'nutricion' | 'ligera' | 'deportivos' | 'bebidas'
   name          Nombre completo
   shortName     Nombre corto que se imprime en el empaque 3D (máx. ~12 letras)
   tagline       Frase corta bajo el nombre (opcional)
   presentation  Contenido, ej. '30 sobres'
   flavor        Sabor (opcional)
   price         Precio de lista en pesos (número)
   variants      (opcional) Presentaciones con precio propio:
                 [{ id, label, detail, price }]
   options       (opcional) Elección obligatoria sin cambio de precio
                 (sabor, tono, aroma...): { label: 'Sabor', values: [...] }
   pack          Forma del empaque 3D: 'box' | 'jar' | 'can' | 'bottle'
   color         Paleta: ver PALETTES en pack-art.js
   badges        Etiquetas cortas (sin azúcar, vegano, etc.)
   description   Descripción corta
   claim         Texto de beneficio tal como aparece en el catálogo
   ingredients   Lista de ingredientes / contenido
   usage         Tip de consumo
   notes         Notas adicionales (edad mínima, aclaraciones)
   supplement    true = muestra el aviso "no es un medicamento"
   verify        (solo para el desarrollador) dato que conviene confirmar
   ========================================================================== */

window.OMNILIFE_PRODUCTS = [

  /* =====================================================================
     BIENESTAR
     ===================================================================== */
  {
    id: 'ol-umarina',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Omega 3 Umarina',
    shortName: 'UMARINA',
    tagline: 'Omega 3 en su forma más pura',
    presentation: '30 cápsulas',
    price: 535,
    pack: 'jar',
    color: 'aqua',
    badges: ['Para toda la familia', 'Libre de GMO', 'Libre de metales pesados', 'Sin azúcar', 'Sin retrogusto a pescado', 'Pesca sostenible'],
    description: 'Suplemento alimenticio en cápsulas, a base de aceite de pescado. Cápsulas más pequeñas y 10 kcal por porción.',
    claim: 'El omega 3 (EPA y DHA) es un ácido graso esencial para el organismo. Entre sus funciones, puede contribuir al sistema cardiovascular, nervioso e inmunológico. Además, favorece el mantenimiento visual.',
    ingredients: ['Omega 3: EPA 360 mg y DHA 240 mg', 'Aceite de pescado'],
    usage: '1 cápsula al día, junto con tus alimentos.',
    notes: 'Edad mínima de consumo: 12 años.',
    supplement: true,
    verify: 'Confirmar en el PDF la distribución de 240 mg DHA / 360 mg EPA.'
  },
  {
    id: 'ol-one-c-mix',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'One C Mix',
    shortName: 'ONE C MIX',
    tagline: 'Para los momentos en que buscas darle un impulso adicional a tu día',
    presentation: '30 sobres',
    flavor: 'Mango verde',
    price: 505,
    pack: 'box',
    color: 'lime',
    badges: ['Antioxidantes', 'Bajo en calorías', 'Fibra prebiótica', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con glutatión, aminoácidos, vitaminas y minerales.',
    claim: 'El glutatión y las vitaminas C y E son antioxidantes que pueden favorecer el sistema inmunológico, además de brindar mantenimiento celular contra radicales libres.',
    ingredients: [
      'L-glutatión 6 mg',
      'Aminoácidos: L-cisteína y taurina',
      'Fibra prebiótica: fibra de acacia',
      'Vitaminas A, C, D, E y K',
      'Vitaminas del complejo B: tiamina B1, riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, biotina, ácido fólico B9 y cianocobalamina B12',
      'Minerales: calcio, fósforo, yodo, zinc, cobre, manganeso, cromo, molibdeno y selenio'
    ],
    supplement: true
  },
  {
    id: 'ol-omniplus',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Omniplus',
    shortName: 'OMNIPLUS',
    tagline: 'Comienza tu día con tu producto estrella',
    presentation: 'Sobres o líquido',
    price: 750,
    variants: [
      { id: 'sobres', label: '30 sobres', detail: 'Sabor frutas', price: 755 },
      { id: 'liquido', label: 'Líquido 940 ml · 47 porciones', detail: 'Sabor naranja', price: 750 }
    ],
    pack: 'box',
    color: 'orange',
    badges: ['Micelizado', 'Sin azúcar', 'Bajo en calorías', 'Endulzado con fruto del monje y estevia', 'Extractos herbales'],
    description: 'Suplemento alimenticio micelizado, concentrado nutritivo. Disponible en líquido y en sobres.',
    claim: 'Las vitaminas y minerales pueden contribuir con el mantenimiento del sistema inmunológico.',
    ingredients: [
      'Vitaminas A, D y E',
      'Vitaminas del complejo B: tiamina B1, riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, biotina y cianocobalamina B12',
      'Minerales: calcio, cobre, magnesio, manganeso, selenio, yodo y zinc',
      'Extractos herbales'
    ],
    supplement: true,
    verify: 'Confirmar qué sabor y qué precio corresponde a sobres ($755) y a líquido ($750).'
  },
  {
    id: 'ol-gummies-omniplus',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Gummies Omniplus',
    shortName: 'GUMMIES',
    tagline: 'Omniplus en gomitas',
    presentation: '30 gomitas',
    flavor: 'Naranja',
    price: 685,
    pack: 'jar',
    color: 'orange',
    badges: ['10 kcal por porción', 'Inulina de achicoria', 'Endulzado con jarabe de agave'],
    description: 'Suplemento alimenticio en gomitas con vitaminas, fibra prebiótica y 9 extractos herbales.',
    claim: 'Las vitaminas A, D y E junto con los extractos herbales, pueden contribuir con el mantenimiento del sistema inmunológico.',
    ingredients: [
      'Vitaminas A, D y E',
      'Vitaminas del complejo B: tiamina B1, riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, biotina y cianocobalamina B12',
      'Fibra prebiótica: inulina de achicoria',
      '9 extractos herbales'
    ],
    notes: 'Edad mínima de consumo: 6 años.',
    supplement: true
  },
  {
    id: 'ol-omnid',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'OmniD',
    shortName: 'OMNID',
    tagline: 'Vitamina D3 en gomitas',
    presentation: '45 gomitas',
    flavor: 'Pitaya',
    price: 430,
    pack: 'jar',
    color: 'pink',
    badges: ['5 kcal por porción', 'Inulina de achicoria', 'Endulzado con jarabe de agave'],
    description: 'Suplemento alimenticio en gomitas con vitamina D3, vitaminas A y C y zinc.',
    claim: 'La vitamina D3 puede favorecer el sistema inmunológico. Además puede colaborar con el sistema óseo, nervioso, muscular y hormonal.',
    ingredients: [
      'Vitamina D3 400 UI (10 µg)',
      'Vitaminas A y C',
      'Zinc',
      'Fibra prebiótica: inulina de achicoria'
    ],
    usage: 'Por la mañana, acompáñala con alimentos.',
    notes: 'Edad mínima de consumo: 6 años.',
    supplement: true
  },
  {
    id: 'ol-gummies-mimis',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Gummies Mimis',
    shortName: 'MIMIS',
    tagline: 'Despierta tu mejor versión',
    presentation: '40 gomitas',
    flavor: 'Fresa-menta',
    price: 545,
    pack: 'jar',
    color: 'mint',
    badges: ['9 kcal por porción', 'Inulina de achicoria', 'Endulzado con jarabe de agave'],
    description: 'Suplemento alimenticio en gomitas con GABA y L-teanina.',
    claim: 'El GABA y la L-teanina pueden favorecer el mantenimiento normal de los ciclos de sueño.',
    ingredients: [
      'GABA (ácido gamma-aminobutírico) 50 mg',
      'L-teanina 100 mg',
      'Niacina',
      'Fibra prebiótica: inulina de achicoria'
    ],
    usage: '2 gomitas antes de acostarse.',
    notes: 'Edad mínima de consumo: 6 años.',
    supplement: true
  },
  {
    id: 'ol-aqtua',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'AQTúa',
    shortName: 'AQTÚA',
    tagline: 'Impulso para tu bienestar',
    presentation: '30 sobres',
    flavor: 'Mandarina',
    price: 950,
    pack: 'box',
    color: 'orange',
    badges: ['Antioxidantes', 'Sin azúcar', 'Bajo en calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con coenzima QH, magnesio, L-carnitina y ribosa.',
    claim: 'La coenzima QH tiene propiedades antioxidantes, que puede favorecer el sistema cardiovascular.',
    ingredients: [
      'Coenzima QH 25 mg',
      'Magnesio',
      'L-carnitina',
      'Ribosa',
      'Fibra prebiótica: inulina de achicoria'
    ],
    supplement: true
  },
  {
    id: 'ol-uzo',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'UZO',
    shortName: 'UZO',
    tagline: 'Salvado de arroz para tu sistema inmunológico',
    presentation: '30 sobres',
    flavor: 'Vainilla francesa',
    price: 1320,
    pack: 'box',
    color: 'gold',
    badges: ['Bajo en calorías', 'Fibra prebiótica', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con polvo de salvado de arroz, vitamina E, niacina y selenio.',
    claim: 'El salvado de arroz puede favorecer al sistema inmunológico.',
    ingredients: [
      'Polvo de salvado de arroz 250 mg',
      'Vitamina E',
      'Niacina B3',
      'Selenio',
      'Fibra prebiótica: inulina de achicoria y goma de acacia'
    ],
    supplement: true
  },
  {
    id: 'ol-estop',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Estop',
    shortName: 'ESTOP',
    tagline: 'Cuida tu sistema cardiovascular',
    presentation: '30 sobres',
    flavor: 'Nuez',
    price: 1010,
    pack: 'box',
    color: 'brown',
    badges: ['Fibra prebiótica', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con fitoesteroles, almendra en polvo y extracto de caña.',
    claim: 'La almendra en polvo, fitoesteroles y extracto de caña, pueden favorecer el mantenimiento del sistema cardiovascular.',
    ingredients: [
      'Fitoesteroles 650 mg',
      'Almendra en polvo 6.62 g',
      'Extracto de caña 4 mg',
      'Fibra prebiótica: inulina de achicoria',
      'Vitaminas: niacina B3 y vitamina E'
    ],
    supplement: true
  },
  {
    id: 'ol-omniviu',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Omniviu',
    shortName: 'OMNIVIU',
    tagline: 'Luteína y zeaxantina para el mantenimiento visual',
    presentation: '30 sobres',
    flavor: 'Moras',
    price: 695,
    pack: 'box',
    color: 'berry',
    badges: ['Enriquecido con DHA', 'Bajo en calorías', 'Sin azúcar', 'Endulzado con estevia'],
    description: 'Suplemento alimenticio en polvo con luteína, zeaxantina y DHA derivado de alga marina.',
    claim: 'La luteína y zeaxantina pueden favorecer el mantenimiento visual.',
    ingredients: [
      'Luteína 5 mg',
      'Zeaxantina 1 mg',
      'DHA derivado de alga marina',
      'Vitaminas A, C y E',
      'Ingredientes adicionales: colina 570 mg, vitaminas C y E'
    ],
    supplement: true
  },
  {
    id: 'ol-optimus',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Optimus',
    shortName: 'OPTIMUS',
    tagline: 'Enfoca tus días',
    presentation: 'Polvo o listo para beber',
    price: 50,
    variants: [
      { id: 'polvo', label: 'Polvo · 30 sobres', detail: 'Sabor jamaica · sin azúcar · sin calorías', price: 575 },
      { id: 'rtd', label: 'Listo para beber · 200 ml', detail: 'Sabor lima-limón · bajo en calorías', price: 50 }
    ],
    pack: 'box',
    color: 'red',
    badges: ['Sin azúcar', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio con colina, aminoácidos y vitaminas del complejo B. Disponible en polvo y listo para beber.',
    claim: 'La colina y vitaminas del complejo B pueden participar en los procesos cognitivos y mantenimiento del sistema nervioso.',
    ingredients: [
      'Polvo: colina 1.3 g, aminoácidos (glicina y taurina), vitaminas C y E, vitaminas del complejo B (B1, B2, B3, B5, B6, biotina y B12), minerales: calcio, cobre, cromo, fósforo y zinc',
      'Listo para beber: colina 570 mg, aminoácidos (glicina y taurina), vitamina C, vitaminas B1, B3, B5, B6 y B12, minerales: cobre y zinc'
    ],
    supplement: true
  },
  {
    id: 'ol-omniost',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Omniost',
    shortName: 'OMNIOST',
    tagline: 'Calcio y fósforo para tu sistema óseo',
    presentation: '30 sobres',
    flavor: 'Plátano',
    price: 610,
    pack: 'box',
    color: 'yellow',
    badges: ['Endulzado con estevia'],
    description: 'Suplemento alimenticio en polvo con calcio, fósforo, magnesio, zinc y vitaminas D, K2 y C.',
    claim: 'El calcio y fósforo favorecen el mantenimiento del sistema óseo.',
    ingredients: [
      'Calcio 250 mg',
      'Minerales: fósforo, magnesio y zinc',
      'Vitaminas D, K2 y C'
    ],
    supplement: true
  },
  {
    id: 'ol-starbien',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Starbien',
    shortName: 'STARBIEN',
    tagline: 'Regálate ese momento que tanto mereces',
    presentation: '30 sobres',
    flavor: 'Frutas',
    price: 520,
    pack: 'box',
    color: 'coral',
    badges: ['Bajo en calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con vitaminas del complejo B, vitaminas C y E y fibra de manzana.',
    claim: 'Las vitaminas del complejo B pueden favorecer al organismo y aportar una sensación de energía y bienestar.',
    ingredients: [
      'Vitaminas del complejo B: riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, ácido fólico B9 y cianocobalamina B12',
      'Fibra de manzana',
      'Vitaminas C y E',
      'Minerales: cobre, cromo y zinc'
    ],
    supplement: true
  },
  {
    id: 'ol-flu-y',
    brand: 'omnilife',
    category: 'bienestar',
    name: 'Omnilife Flu-Y',
    shortName: 'FLU-Y',
    tagline: 'Magnesio y vitaminas del complejo B',
    presentation: '60 cápsulas',
    price: 395,
    pack: 'jar',
    color: 'orange',
    badges: ['Sin azúcar', 'Sin calorías', 'Fibra prebiótica'],
    description: 'Suplemento alimenticio en cápsulas con magnesio, extracto de naranja dulce y fibra prebiótica.',
    claim: 'Las vitaminas del complejo B pueden favorecer al organismo, pudiendo aportar una sensación de energía y bienestar. El magnesio es necesario para el funcionamiento del sistema nervioso, además puede favorecer el estado de ánimo.',
    ingredients: [
      'Magnesio',
      'Extracto de naranja dulce',
      'Fibra prebiótica: goma de acacia'
    ],
    usage: '2 cápsulas al día, por la mañana o por la noche.',
    supplement: true
  },

  /* =====================================================================
     NUTRICIÓN
     ===================================================================== */
  {
    id: 'ol-omibam',
    brand: 'omnilife',
    category: 'nutricion',
    name: 'Omibam',
    shortName: 'OMIBAM',
    tagline: 'Hierro y DHA con probióticos',
    presentation: '320 g · 10 porciones',
    flavor: 'Vainilla',
    price: 860,
    pack: 'jar',
    color: 'gold',
    badges: ['Sin azúcar añadida', 'Sin edulcorantes', 'Probióticos', 'Fibra prebiótica'],
    description: 'Suplemento alimenticio en polvo con proteína, DHA, hierro, probióticos, vitaminas y minerales.',
    claim: 'El hierro puede favorecer al sistema inmunológico, mientras que el DHA puede contribuir al sistema nervioso.',
    ingredients: [
      'Proteína 8 g',
      'DHA 60 mg',
      'Hierro 7.5 mg',
      'Probióticos: 460 millones de Lactobacillus acidophilus y casei',
      'Fibra prebiótica: inulina de achicoria',
      'Colina',
      'Vitaminas A, C, D, E y K',
      'Complejo B: tiamina B1, riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, biotina, ácido fólico B9 y cianocobalamina B12',
      'Minerales: calcio, cobre, fósforo, magnesio, manganeso, potasio, selenio, yodo y zinc'
    ],
    usage: 'Vierte 32 g de la mezcla en 250 ml de agua y agita hasta disolver perfectamente. Consúmase antes de los 30 días después de abierto.',
    supplement: true
  },
  {
    id: 'ol-super-mix',
    brand: 'omnilife',
    category: 'nutricion',
    name: 'Super Mix',
    shortName: 'SUPER MIX',
    tagline: 'Proteína vegetal, hierro, DHA y probióticos',
    presentation: '30 sobres',
    flavor: 'Vainilla',
    price: 750,
    pack: 'box',
    color: 'gold',
    badges: ['Enriquecido con DHA', 'Proteína vegetal', 'Probióticos', 'Fibra prebiótica', 'Endulzado con estevia'],
    description: 'Suplemento alimenticio en polvo con proteína vegetal, DHA de alga marina, hierro, probióticos, vitaminas y minerales.',
    claim: 'El hierro es un mineral que puede favorecer el sistema circulatorio e inmunológico.',
    ingredients: [
      'Proteína vegetal 6 g',
      'DHA (derivado de alga marina) 30 mg',
      'Hierro 5 mg',
      'Probióticos: 230 millones de Lactobacillus acidophilus y paracasei',
      'Fibra prebiótica: inulina de agave',
      'Mezcla de fibras: maíz, avena y soya',
      'Vitaminas: A, C, D, E y K',
      'Vitaminas del complejo B: tiamina B1, riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, biotina, ácido fólico B9 y cianocobalamina B12',
      'Minerales: calcio, cobre, cromo, fósforo, magnesio, manganeso, molibdeno, selenio, yodo y zinc'
    ],
    usage: 'Después de tus alimentos.',
    supplement: true
  },
  {
    id: 'ol-fem',
    brand: 'omnilife',
    category: 'nutricion',
    name: 'FEM',
    shortName: 'FEM',
    tagline: 'Soya y lúpulo Lifenol™',
    presentation: '30 sobres',
    flavor: 'Durazno',
    price: 630,
    pack: 'box',
    color: 'peach',
    badges: ['Sin calorías', 'Fibra prebiótica', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con lúpulo Lifenol™, extractos de semilla de uva y soya, vitaminas y minerales.',
    claim: 'El extracto de soya y el lúpulo Lifenol™ pueden favorecer el sistema hormonal.',
    ingredients: [
      'Lúpulo Lifenol™ 42 mg',
      'Extractos: semilla de uva y soya',
      'Fibra prebiótica: inulina de achicoria',
      'Ácido fólico',
      'Vitaminas A, C, D, E y K',
      'Minerales: magnesio, zinc y calcio'
    ],
    supplement: true
  },
  {
    id: 'ol-homo',
    brand: 'omnilife',
    category: 'nutricion',
    name: 'HOMO',
    shortName: 'HOMO',
    tagline: 'Vive con balance y en equilibrio contigo',
    presentation: '30 sobres',
    flavor: 'Mandarina',
    price: 630,
    pack: 'box',
    color: 'orange',
    badges: ['Sin calorías', 'Fibra prebiótica', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con arándano rojo Flowens™, licopeno, semilla de uva, vitaminas y minerales.',
    claim: 'El arándano rojo Flowens™ puede favorecer el sistema urinario, mientras que el licopeno puede contribuir al sistema reproductor.',
    ingredients: [
      'Arándano en polvo Flowens™ 125 mg',
      'Licopeno 8 mg',
      'Semilla de uva',
      'Vitaminas C y E',
      'Minerales: boro, selenio y zinc',
      'Fibra prebiótica: fibra de acacia'
    ],
    supplement: true
  },
  {
    id: 'ol-aloe-beta',
    brand: 'omnilife',
    category: 'nutricion',
    name: 'Aloe Beta',
    shortName: 'ALOE BETA',
    tagline: 'Fibra prebiótica para tu bienestar digestivo',
    presentation: 'Polvo o listo para beber',
    flavor: 'Piña',
    price: 50,
    variants: [
      { id: 'liquido-200', label: 'Listo para beber · 200 ml', detail: 'Sin azúcar · sin calorías', price: 50 },
      { id: 'polvo-16', label: 'Polvo · 16 sobres', detail: 'Bajo en calorías', price: 220 },
      { id: 'liquido-960', label: 'Listo para beber · 960 ml (4 porciones)', detail: 'Sin azúcar · sin calorías', price: 600 }
    ],
    pack: 'bottle',
    color: 'lime',
    badges: ['Fibra prebiótica', 'Endulzado con fruto del monje y estevia', 'Vitamina E'],
    description: 'Suplemento alimenticio con polidextrosa, fibra prebiótica. Disponible en polvo y listo para beber.',
    claim: 'Con polidextrosa, fibra prebiótica que puede favorecer el bienestar digestivo.',
    ingredients: [
      'Fibra prebiótica: polidextrosa 2.6 g (200 ml)',
      'Fibra prebiótica: polidextrosa 3 g (960 ml)',
      'Fibra prebiótica: polidextrosa e inulina de achicoria 4 g (versión en polvo)',
      'Vitamina E'
    ],
    notes: 'Aloe Beta 960 ml y 200 ml son sin azúcar. Aloe Beta en su versión en polvo es bajo en calorías.',
    supplement: true,
    verify: 'Confirmar precios por presentación: 960 ml $600 · polvo 16 sobres $220 · 200 ml $50.'
  },
  {
    id: 'ol-probiotic',
    brand: 'omnilife',
    category: 'nutricion',
    name: 'Omnilife Probiotic',
    shortName: 'PROBIOTIC',
    tagline: 'Favorece a tu organismo',
    presentation: '30 sobres',
    flavor: 'Limón-arándano',
    price: 670,
    pack: 'box',
    color: 'mint',
    badges: ['Probióticos', 'Sin azúcar', 'Bajo en calorías', 'Fibra prebiótica', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con 1 billón de probióticos Bacillus coagulans, fibra prebiótica y polifenoles.',
    claim: 'Los probióticos Bacillus coagulans pueden favorecer el equilibrio de la microbiota intestinal.',
    ingredients: [
      '1 billón de probióticos Bacillus coagulans',
      'Fibra prebiótica: fibra de acacia 3.7 g',
      'Polifenoles: extracto de té blanco',
      'Vitamina B12',
      'Minerales: selenio y zinc'
    ],
    usage: 'Al iniciar tu día.',
    supplement: true
  },

  /* =====================================================================
     LIGERA
     ===================================================================== */
  {
    id: 'ol-fibern-plus',
    brand: 'omnilife',
    category: 'ligera',
    name: "Fiber'n Plus",
    shortName: "FIBER'N PLUS",
    tagline: 'Aligera tus días',
    presentation: '30 sobres',
    flavor: 'Durazno',
    price: 655,
    pack: 'box',
    color: 'peach',
    badges: ['Fibra prebiótica', 'Probióticos', 'Bajo en calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con mezcla especial de fibras, inulina de agave y probióticos.',
    claim: 'La mezcla especial de fibras puede favorecer el tránsito intestinal.',
    ingredients: [
      'Fibra dietética 8.7 g',
      'Fibra prebiótica: inulina de agave',
      'Mezcla especial de fibras: avena, maíz, papaya, ciruela y betabel',
      'Probióticos: 750 millones de Lactobacillus acidophilus y paracasei',
      'Vitaminas C y D',
      'Minerales: calcio, cobre, manganeso y magnesio'
    ],
    supplement: true
  },
  {
    id: 'ol-teatino-maracuya',
    brand: 'omnilife',
    category: 'ligera',
    name: 'Teatino® Maracuyá',
    shortName: 'TEATINO',
    tagline: 'El sabor de la fortuna',
    presentation: '30 sobres',
    flavor: 'Maracuyá',
    price: 805,
    pack: 'box',
    color: 'gold',
    badges: ['Fibra prebiótica', 'Sin azúcar', 'Sin calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con extracto de café verde Svetol™, L-tirosina, L-carnitina y extracto de té negro. Disfrútalo caliente o frío.',
    claim: 'El extracto de café verde Svetol™ y la L-tirosina pueden participar cada uno en las funciones del metabolismo. La L-tirosina es un aminoácido que participa en las funciones del metabolismo.',
    ingredients: [
      'Extracto de café verde Svetol™ 200 mg',
      'L-tirosina 250 mg',
      'L-carnitina 249 mg',
      'Extracto de té negro',
      'Fibra prebiótica: inulina de achicoria'
    ],
    usage: 'Antes de tus alimentos. Disfruta caliente o frío.',
    supplement: true
  },
  {
    id: 'ol-teatino-limon',
    brand: 'omnilife',
    category: 'ligera',
    name: 'Teatino® Limón',
    shortName: 'TEATINO',
    tagline: 'Disfruta caliente o frío antes de tus alimentos',
    presentation: '30 sobres',
    flavor: 'Limón',
    price: 580,
    pack: 'box',
    color: 'lime',
    badges: ['Bajo en calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con cromo y extracto de té negro.',
    claim: 'El cromo puede participar en los procesos del metabolismo.',
    ingredients: [
      'Cromo 200 µg',
      'Extracto de té negro'
    ],
    usage: 'Antes de tus alimentos. Disfruta caliente o frío.',
    supplement: true,
    verify: 'Confirmar que $580 corresponde a Teatino Limón (cromo).'
  },
  {
    id: 'ol-dolce-vita-sobres',
    brand: 'omnilife',
    category: 'ligera',
    name: 'Dolce Vita® en polvo',
    shortName: 'DOLCE VITA',
    tagline: 'Complemento y sabor que te aportan',
    presentation: '30 sobres',
    flavor: 'Toronja',
    price: 645,
    pack: 'box',
    color: 'coral',
    badges: ['Fibra prebiótica', 'Bajo en calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con extracto de café verde Svetol™ y mezcla de fibras.',
    claim: 'El extracto de café verde Svetol™ puede favorecer los procesos metabólicos.',
    ingredients: [
      'Extracto de café verde Svetol™ 200 mg',
      'Fibra dietética 3.4 g',
      'Fibra prebiótica: fibra de acacia',
      'Mezcla de fibras: arroz, manzana y avena'
    ],
    usage: 'Antes de tus alimentos.',
    supplement: true,
    verify: 'Confirmar precios: sobres $645 · tabletas $395.'
  },
  {
    id: 'ol-dolce-vita-tabletas',
    brand: 'omnilife',
    category: 'ligera',
    name: 'Dolce Vita® en tabletas',
    shortName: 'DOLCE VITA',
    tagline: 'Complemento y sabor que te aportan',
    presentation: '90 tabletas',
    price: 395,
    pack: 'jar',
    color: 'coral',
    badges: ['Sin azúcar', 'Bajo en calorías'],
    description: 'Suplemento alimenticio en tabletas con Gymnema sylvestre, mezcla de fibras y minerales.',
    claim: 'El cromo puede participar en los procesos del metabolismo.',
    ingredients: [
      'Gymnema sylvestre 97 mg',
      'Mezcla de fibras: manzana, avena y arroz',
      'Minerales: cromo, calcio, magnesio y potasio'
    ],
    usage: 'De 1 a 2 tabletas antes de tus alimentos, 3 veces al día.',
    supplement: true
  },
  {
    id: 'ol-shake',
    brand: 'omnilife',
    category: 'ligera',
    name: 'Shake®',
    shortName: 'SHAKE',
    tagline: 'Nutrición que te aporta y se disfruta',
    presentation: '12 sobres',
    price: 625,
    options: { label: 'Sabor', values: ['Fresa silvestre', 'Cookies & cream'] },
    pack: 'box',
    color: 'pink',
    badges: ['Proteína vegetal 14 g', 'Fibra prebiótica', 'Sin azúcar', 'Endulzado con estevia'],
    description: 'Producto nutricional en polvo enriquecido con proteínas, fibra prebiótica, vitaminas y minerales.',
    claim: 'Haz ejercicio. Aliméntate sanamente.',
    ingredients: [
      'Proteína vegetal 14 g',
      'Fibra prebiótica: inulina 5 g',
      'Vitaminas A, C, D, E y K',
      'Vitaminas del complejo B: tiamina B1, riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, biotina, ácido fólico B9 y cobalamina B12',
      'Minerales: calcio, hierro, yodo, magnesio, zinc, cobre y molibdeno'
    ],
    usage: 'Por la mañana o por la noche. Puedes agregar una porción de fruta.',
    supplement: true
  },
  {
    id: 'ol-tmgn',
    brand: 'omnilife',
    category: 'ligera',
    name: 'TMGN® Coffee y Coffee de Olla',
    shortName: 'TMGN',
    tagline: 'Café con cromo para antes de tus alimentos',
    presentation: '30 sobres',
    price: 465,
    options: { label: 'Sabor', values: ['Coffee', 'Coffee de olla'] },
    pack: 'box',
    color: 'brown',
    badges: ['Fibra prebiótica', 'Sin azúcar', 'Bajo en calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con cromo, fibra de acacia y mezcla de cafés (Coffea arábica y Coffea canephora).',
    claim: 'El cromo puede participar en los procesos del metabolismo.',
    ingredients: [
      'Cromo 84 µg',
      'Fibra prebiótica: fibra de acacia',
      'Mezcla de cafés (Coffea arábica y Coffea canephora)'
    ],
    usage: 'Antes de tus alimentos.',
    supplement: true
  },
  {
    id: 'ol-cafezzino',
    brand: 'omnilife',
    category: 'ligera',
    name: 'Cafezzino®',
    shortName: 'CAFEZZINO',
    tagline: 'Café verde Svetol™ con cromo',
    presentation: 'Sobres o bote',
    price: 610,
    variants: [
      { id: 'sobres', label: '30 sobres', detail: 'Endulzado con fruto del monje y estevia', price: 610 },
      { id: 'bote', label: 'Bote 175 g · 35 porciones', detail: 'En polvo, sin endulzar', price: 650 }
    ],
    pack: 'box',
    color: 'brown',
    badges: ['Fibra prebiótica', 'Bajo en calorías'],
    description: 'Suplemento alimenticio en polvo con extracto de café verde Svetol™, cromo e inulina de achicoria.',
    claim: 'El extracto de café verde Svetol™ puede favorecer los procesos metabólicos.',
    ingredients: [
      'Extracto de café verde Svetol™ 200 mg',
      'Cromo',
      'Fibra prebiótica: inulina de achicoria'
    ],
    usage: 'Antes de tus alimentos.',
    supplement: true,
    verify: 'Confirmar precios: 30 sobres $610 · bote 175 g $650.'
  },

  /* =====================================================================
     DEPORTIVOS
     ===================================================================== */
  {
    id: 'ol-undu',
    brand: 'omnilife',
    category: 'deportivos',
    name: 'Undú®',
    shortName: 'UNDÚ',
    tagline: 'Condroitina y glucosamina para tus articulaciones',
    presentation: '30 sobres',
    flavor: 'Mandarina',
    price: 865,
    pack: 'box',
    color: 'orange',
    badges: ['Aminoácidos', 'Fibra prebiótica', 'Sin azúcar', 'Bajo en calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con condroitina, glucosamina, extracto de aceituna y aminoácidos.',
    claim: 'La condroitina, glucosamina y extracto en polvo de aceituna pueden favorecer el sistema articular.',
    ingredients: [
      'Condroitina 175 mg y glucosamina 275 mg',
      'Extracto en polvo de aceituna 43 mg',
      'Aminoácidos: L-arginina, L-glicina y taurina',
      'Fibra prebiótica: fibra de acacia',
      'Vitaminas C, E y ácido pantoténico B5',
      'Minerales: zinc, cobre, boro y cromo'
    ],
    supplement: true
  },
  {
    id: 'ol-power-maker',
    brand: 'omnilife',
    category: 'deportivos',
    name: 'Power Maker®',
    shortName: 'POWER MAKER',
    tagline: 'Power que te acompaña',
    presentation: '30 sobres',
    flavor: 'Naranja',
    price: 950,
    pack: 'box',
    color: 'graphite',
    badges: ['Aminoácidos', 'Bajo en calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio en polvo con L-arginina Ajipure®, colina, aminoácidos, vitaminas y minerales.',
    claim: 'La arginina Ajipure® es un aminoácido que favorece al sistema muscular, además puede colaborar con el mantenimiento del sistema circulatorio.',
    ingredients: [
      'L-arginina Ajipure® 3 g',
      'Colina',
      'Aminoácidos: glicina y taurina',
      'Vitaminas: C, E y ácido pantoténico B5',
      'Minerales: calcio, cobre, cromo, zinc y boro'
    ],
    usage: '1 hora antes de hacer actividad física o antes de acostarte.',
    supplement: true
  },
  {
    id: 'ol-pump-whey',
    brand: 'omnilife',
    category: 'deportivos',
    name: 'Pump® Whey Protein',
    shortName: 'PUMP WHEY',
    tagline: 'Proteína aislada y concentrada de suero de leche',
    presentation: '620 g · 20 porciones',
    flavor: 'Sin sabor',
    price: 1370,
    pack: 'jar',
    color: 'graphite',
    badges: ['20 g de proteína', '19 aminoácidos', 'Sin azúcar', 'Libre de gluten', 'Libre de GMO', 'Sin colorantes ni saborizantes artificiales'],
    description: 'Suplemento alimenticio en polvo a base de proteína aislada y concentrada de suero de leche.',
    claim: 'La proteína de suero de leche es de alta calidad y aporta aminoácidos esenciales que pueden contribuir al mantenimiento y desarrollo de la masa muscular.',
    ingredients: [
      '20 gramos de proteína por porción',
      '19 aminoácidos',
      'Fibra 5.3 g',
      '90 kcal por porción'
    ],
    usage: 'Disuelve el contenido de 2 scoops (31 g) en 200 ml de agua, después del entrenamiento o en cualquier momento del día.',
    notes: 'Sin edulcorantes.',
    supplement: true
  },
  {
    id: 'ol-creatina',
    brand: 'omnilife',
    category: 'deportivos',
    name: 'Omnilife® Creatina',
    shortName: 'CREATINA',
    tagline: 'Creatina monohidratada',
    presentation: '300 g · 60 porciones',
    flavor: 'Sin sabor',
    price: 500,
    pack: 'jar',
    color: 'blue',
    badges: ['5 g de creatina monohidratada', 'Sin calorías', 'Sin azúcar', 'Libre de gluten', 'Libre de GMO', 'Sin aditivos'],
    description: 'Suplemento alimenticio en polvo a base de creatina monohidratada.',
    claim: 'La creatina monohidratada puede contribuir al funcionamiento normal del organismo durante actividades físicas y mentales. Su consumo, como parte de una alimentación equilibrada y un estilo de vida saludable, puede apoyar a la función muscular.',
    ingredients: ['5 g de creatina monohidratada por porción'],
    usage: 'Disuelve 1 medida (5 g) en 200 ml de agua.',
    notes: 'Sin edulcorantes. Sin colorantes ni saborizantes artificiales.',
    supplement: true
  },
  {
    id: 'ol-ego-10',
    brand: 'omnilife',
    category: 'deportivos',
    name: 'EGO 10®',
    shortName: 'EGO 10',
    tagline: 'Energía lista para beber',
    presentation: '200 ml',
    flavor: 'Fruta de la pasión',
    price: 52,
    pack: 'can',
    color: 'violet',
    badges: ['Sin azúcar', 'Sin calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio listo para beber con cafeína del extracto de café verde, D-ribosa y taurina.',
    claim: 'La cafeína proveniente del extracto de café verde puede favorecer en los procesos para la obtención de energía.',
    ingredients: [
      'Cafeína proveniente del extracto de café verde 35 mg',
      'D-ribosa 398 mg',
      'Taurina 100 mg',
      'Glucuronolactona',
      'Inositol',
      'Vitaminas del complejo B: niacina B3, ácido pantoténico B5, piridoxina B6, cianocobalamina B12'
    ],
    supplement: true
  },
  {
    id: 'ol-magnus',
    brand: 'omnilife',
    category: 'deportivos',
    name: 'Magnus®',
    shortName: 'MAGNUS',
    tagline: 'Cafeína y vitaminas del complejo B',
    presentation: '30 sobres',
    flavor: 'Cítrico',
    price: 570,
    options: { label: 'Versión', values: ['Magnus', 'Magnus Supreme (baja en calorías, con estevia)'] },
    pack: 'box',
    color: 'blue',
    badges: ['Bajo en calorías', 'Endulzado con estevia'],
    description: 'Suplemento alimenticio en polvo con cafeína, glicina, taurina, vitaminas y minerales. La versión baja en calorías y con estevia es Magnus Supreme.',
    claim: 'La cafeína y vitaminas del complejo B pueden contribuir en los procesos relacionados con la obtención de energía y rendimiento físico.',
    ingredients: [
      'Cafeína 81 mg, glicina 151 mg y taurina 202 mg',
      'Minerales: cobre, cromo y zinc',
      'Vitaminas C y E',
      'Vitaminas del complejo B: tiamina B1, riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, ácido fólico B9 y cobalamina B12'
    ],
    supplement: true,
    verify: 'El catálogo muestra Magnus y Magnus Supreme, ambos a $570.'
  },
  {
    id: 'ol-ego-life',
    brand: 'omnilife',
    category: 'deportivos',
    name: 'EGO Life®',
    shortName: 'EGO LIFE',
    tagline: 'Hidratación que sigue tu ritmo',
    presentation: 'Bebida o polvo',
    price: 25,
    variants: [
      { id: 'bebida', label: 'Bebida hidratante · 200 ml', detail: 'Sin azúcar · sin calorías', price: 25 },
      { id: 'polvo', label: 'Polvo · 30 sobres', detail: 'Sabor piña · bajo en calorías', price: 385 }
    ],
    pack: 'bottle',
    color: 'aqua',
    badges: ['Electrolitos', 'Endulzado con fruto del monje y estevia'],
    description: 'Hidratación con electrolitos. Disponible como bebida lista para beber y en polvo.',
    claim: 'Los electrolitos pueden favorecer el balance de hidratación.',
    ingredients: [
      'Bebida (200 ml): magnesio 32 mg, calcio 125 mg, potasio 148 mg, sodio 150 mg',
      'Polvo: electrolitos (calcio 10 mg, magnesio 15 mg, potasio 30 mg, sodio 125 mg), vitaminas del complejo B (riboflavina B2 y ácido pantoténico B5), cromo y fibra prebiótica inulina de achicoria'
    ],
    usage: 'Antes, durante o después de la actividad física.',
    supplement: true,
    verify: 'El catálogo indica "potasio 148 g" en la bebida; se interpretó como 148 mg.'
  },

  /* =====================================================================
     BEBIDAS
     ===================================================================== */
  {
    id: 'ol-iqu',
    brand: 'omnilife',
    category: 'bebidas',
    name: 'Omnilife IQU',
    shortName: 'IQU',
    tagline: 'Libera tu potencial sin distracciones',
    presentation: '6 latas de 355 ml',
    flavor: 'Jengibre y mandarina',
    price: 460,
    pack: 'can',
    color: 'orange',
    badges: ['Sin azúcar', 'Sin calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio listo para beber con PQQ, coenzima Q10, vitamina D3 y cafeína del extracto de café verde.',
    claim: 'El PQQ puede favorecer el sistema nervioso así como las funciones cognitivas.',
    ingredients: [
      'Pirroloquinolina quinona (PQQ) 20 mg',
      'Coenzima Q10',
      'Vitamina D3',
      'Cafeína proveniente del extracto de café verde'
    ],
    notes: 'Precio por 6 latas.',
    supplement: true
  },
  {
    id: 'ol-ego-frutas',
    brand: 'omnilife',
    category: 'bebidas',
    name: 'EGO® Frutas',
    shortName: 'EGO FRUTAS',
    tagline: 'Bienestar digestivo con vitamina C',
    presentation: '200 ml',
    flavor: 'Frutas del bosque',
    price: 50,
    pack: 'can',
    color: 'berry',
    badges: ['Bajo en calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio listo para beber con colina, aminoácidos, vitamina C y vitaminas del complejo B.',
    claim: 'La vitamina C puede participar en el bienestar digestivo, ya que permite mantener y estimular el crecimiento de bacterias benéficas para el intestino.',
    ingredients: [
      'Colina',
      'Aminoácidos: glicina y taurina',
      'Vitamina C',
      'Vitaminas del complejo B: tiamina B1, niacina B3, ácido pantoténico B5, piridoxina B6 y cianocobalamina B12'
    ],
    supplement: true,
    verify: 'Confirmar presentación y precio de EGO Frutas / EGO Plant / Kolina (200 ml $50 · 355 ml 6 latas $325).'
  },
  {
    id: 'ol-ego-plant',
    brand: 'omnilife',
    category: 'bebidas',
    name: 'EGO Plant®',
    shortName: 'EGO PLANT',
    tagline: 'Extractos herbales para tu sistema urinario',
    presentation: '6 latas de 355 ml',
    flavor: 'Herbal',
    price: 325,
    pack: 'can',
    color: 'green',
    badges: ['Sin azúcar', 'Sin calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio listo para beber con extractos herbales y vitaminas B12, D y E.',
    claim: 'Los extractos herbales pueden colaborar con el mantenimiento del sistema urinario.',
    ingredients: [
      'Extractos herbales: té de java, lespedeza, equisetum y hernaria',
      'Vitaminas B12, D y E'
    ],
    notes: 'Precio por 6 latas.',
    supplement: true
  },
  {
    id: 'ol-kolina',
    brand: 'omnilife',
    category: 'bebidas',
    name: 'Kolina®',
    shortName: 'KOLINA',
    tagline: 'Piña y coco para tu sistema digestivo',
    presentation: '200 ml',
    flavor: 'Toronja',
    price: 50,
    pack: 'can',
    color: 'coral',
    badges: ['Sin azúcar', 'Sin calorías', 'Endulzado con fruto del monje y estevia'],
    description: 'Suplemento alimenticio listo para beber con extractos de piña, coco, romero y roble, y vitamina C.',
    claim: 'Los extractos de piña y coco pueden favorecer el mantenimiento del sistema digestivo.',
    ingredients: [
      'Extractos: piña, coco, romero y roble',
      'Vitamina C'
    ],
    supplement: true
  },
  {
    id: 'ol-blu',
    brand: 'omnilife',
    category: 'bebidas',
    name: 'BLU® Agua purificada',
    shortName: 'BLU',
    tagline: 'Diseñada para mezclar tus productos al instante',
    presentation: '600 ml o 1.5 L',
    price: 14,
    variants: [
      { id: '600', label: '600 ml', detail: 'Agua purificada', price: 14 },
      { id: '1500', label: '1.5 L', detail: 'Agua purificada', price: 22 }
    ],
    pack: 'bottle',
    color: 'blue',
    badges: ['Agua purificada'],
    description: 'Agua purificada, ideal para mezclar tus productos al instante.',
    claim: 'El agua es un elemento vital para el organismo, ya que permite mantener una correcta hidratación y absorción de nutrientes.'
  },
  {
    id: 'ol-fx',
    brand: 'omnilife',
    category: 'bebidas',
    name: 'FX®',
    shortName: 'FX',
    tagline: '¡Refréscate y adiciona sabor al mismo tiempo!',
    presentation: 'Lata 355 ml',
    price: 112,
    options: { label: 'Sabor', values: ['Naranja', 'Manzana'] },
    pack: 'can',
    color: 'orange',
    badges: ['Sin calorías', 'Sin azúcar', 'Vitaminas C y E', 'Endulzado con fruto del monje y estevia'],
    description: 'Bebida para refrescarte y darle sabor a tu día, con vitaminas C y E.',
    claim: 'Haz ejercicio. Aliméntate sanamente.',
    ingredients: ['Vitaminas C y E'],
    verify: 'El catálogo muestra $112.00 por lata de 355 ml en ambos sabores: confirmar si es una caja o paquete.'
  },
  {
    id: 'ol-chiva-cola',
    brand: 'omnilife',
    category: 'bebidas',
    name: 'Chiva Cola',
    shortName: 'CHIVA COLA',
    tagline: '¡Destapa tu pasión!',
    presentation: 'Lata 355 ml o botella 600 ml',
    price: 20,
    variants: [
      { id: 'trad-lata', label: 'Tradicional · lata 355 ml', detail: '', price: 21 },
      { id: 'trad-botella', label: 'Tradicional · botella 600 ml', detail: '', price: 23 },
      { id: 'sa-lata', label: 'Sin azúcar · lata 355 ml', detail: 'Sin calorías · fruto del monje y estevia', price: 20 },
      { id: 'sa-botella', label: 'Sin azúcar · botella 600 ml', detail: 'Sin calorías · fruto del monje y estevia', price: 21.5 }
    ],
    pack: 'can',
    color: 'red',
    badges: ['Versión sin azúcar', 'Endulzado con fruto del monje y estevia'],
    description: 'Chiva Cola en versión tradicional y sin azúcar, en lata y botella.',
    claim: 'Haz ejercicio. Aliméntate sanamente.',
    verify: 'Precios de las 4 combinaciones (lata/botella × tradicional/sin azúcar) tomados en el orden del catálogo.'
  }
];
