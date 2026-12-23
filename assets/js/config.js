/* ==========================================================================
   CONFIGURACIÓN GENERAL DEL SITIO
   --------------------------------------------------------------------------
   Aquí se cambia todo lo "del negocio": nombre, teléfono, descuento, redes.
   Los productos NO van aquí: están en  assets/js/data/omnilife.js
                                       y  assets/js/data/seytu.js
   ========================================================================== */

window.SITE_CONFIG = {

  /* ---------- Datos del negocio ---------- */
  businessName: 'Vida Plena Puebla',               // ← CAMBIAR por el nombre real del cliente
  businessTagline: 'Distribuidor independiente Omnilife & Seytú',
  city: 'Puebla',

  /* ---------- WhatsApp / teléfono ----------
     whatsappNumber: formato internacional, SOLO números (sin + ni espacios).
     México = 52 + 10 dígitos.  +52 222 724 0173  →  522227240173            */
  whatsappNumber: '522227240173',
  phoneDisplay: '+52 222 724 0173',

  /* ---------- Descuento ----------
     Se aplica automáticamente a TODOS los productos.
     Ponlo en 0 para quitar el descuento.                                      */
  discountPercent: 15,

  /* ---------- Formato de moneda ---------- */
  currency: 'MXN',
  locale: 'es-MX',

  /* ---------- URL pública del sitio (SEO) ----------
     Cámbiala por el dominio real cuando se publique la página y después
     corre  node tools/build-pages.js  (la cambia en todo el sitio).          */
  siteUrl: 'https://www.tudominio.com',

  /* ---------- Redes sociales ----------
     Mientras el valor sea '' el botón aparece como "Próximamente".
     Cuando exista la página, solo pega el enlace completo, por ejemplo:
       facebook: 'https://www.facebook.com/mi-pagina'                          */
  social: {
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: ''
  },

  /* ---------- Enlaces oficiales de las marcas (pie de página) ---------- */
  official: {
    omnilife: 'https://www.omnilife.com',
    seytu: 'https://www.seytu.com',
    omnilifeCenter: '800 112 66 64'   // Centro de atención México (según catálogo)
  },

  /* ---------- Productos destacados en el hero 3D (ids de los productos) ---------- */
  heroFeatured: [
    'ol-omniplus',
    'sy-paletas-sombras',
    'ol-shake',
    'ol-undu',
    'ol-aloe-beta',
    'sy-labial-liquido-mate'
  ],

  /* ---------- Fotos reales de producto ----------
     1) Guarda la foto en  assets/img/products/  con el MISMO nombre que el id
        del producto, en formato .webp  (ej. assets/img/products/ol-omniplus.webp)
     2) Agrega el id a esta lista.  Mientras no esté en la lista se muestra la
        ilustración 3D del empaque.
     Fotos recortadas del catálogo PDF y retocadas (proporción 5:6, 720 x 864 px, .webp con
     fondo transparente y sombra incluida). Faltan 8 productos que en el PDF solo salen en
     la mano o en una escena. */
  productPhotos: [
    /* Omnilife */
    'ol-umarina', 'ol-one-c-mix', 'ol-omniplus', 'ol-gummies-omniplus', 'ol-omnid',
    'ol-aqtua', 'ol-uzo', 'ol-estop', 'ol-omniviu', 'ol-optimus', 'ol-omniost',
    'ol-starbien', 'ol-flu-y', 'ol-omibam', 'ol-super-mix', 'ol-fem', 'ol-homo',
    'ol-aloe-beta', 'ol-probiotic', 'ol-fibern-plus', 'ol-teatino-maracuya',
    'ol-teatino-limon', 'ol-dolce-vita-sobres', 'ol-shake', 'ol-tmgn', 'ol-cafezzino',
    'ol-undu', 'ol-power-maker', 'ol-pump-whey', 'ol-creatina', 'ol-ego-10',
    'ol-magnus', 'ol-ego-life', 'ol-iqu', 'ol-blu', 'ol-fx', 'ol-chiva-cola',
    /* Seytú */
    'sy-paletas-sombras', 'sy-labial-liquido-mate', 'sy-labial-hidratante',
    'sy-brillo-labial', 'sy-delineador-penliner', 'sy-delineador-liquido',
    'sy-mascara-pestanas', 'sy-corrector-liquido', 'sy-polvo-traslucido',
    'sy-primer-facial', 'sy-up-plus', 'sy-brocha-liquido', 'sy-maquillaje-compacto',
    'sy-rubor-compacto', 'sy-polvo-iluminador', 'sy-lapiz-cejas', 'sy-set-cejas',
    'sy-set-brochas-rostro', 'sy-set-brochas-ojos-labios', 'sy-esponja',
    'sy-sacapuntas', 'sy-locion-limpiadora', 'sy-desmaquillante-ojos',
    'sy-espuma-limpiadora', 'sy-tonico-hidratante', 'sy-suero-facial', 'sy-suero-ojos',
    'sy-crema-dia', 'sy-crema-noche', 'sy-mascarilla-facial', 'sy-micro-exfoliante',
    'sy-solar-facial', 'sy-lum-espuma', 'sy-lum-gel', 'sy-lum-crema-manos',
    'sy-spot-dermolimpiador', 'sy-spot-gel', 'sy-spot-suero', 'sy-spot-suplemento',
    'sy-time-crema-dia', 'sy-time-suero-noche', 'sy-time-contorno-ojos',
    'sy-time-suplemento', 'sy-hair-shampoo', 'sy-hair-locion', 'sy-hair-suplemento',
    'sy-omniplus-gel', 'sy-balsamo-labial', 'sy-omniplus-shampoo',
    'sy-omniplus-acondicionador', 'sy-omniplus-gel-fijador', 'sy-complejo-capilar',
    'sy-mascarilla-capilar', 'sy-shampoo-cabello-debil', 'sy-tinte',
    'sy-shampoo-color-protect', 'sy-solar-corporal', 'sy-crema-piel-naranja',
    'sy-crema-manos-antibacterial', 'sy-coco-crema-manos', 'sy-coco-locion',
    'sy-frutos-locion', 'sy-frutos-jabon', 'sy-frutos-crema-manos',
  ],
  photoFolder: 'assets/img/products/',
  photoExtension: '.webp',

  /* ---------- Páginas de producto (SEO) ----------
     Cada producto tiene su propia página en  productos/<nombre>.html  para que
     Google la muestre cuando alguien busca ese producto. Se generan con:
         node tools/build-pages.js
     Vuelve a correrlo si cambias productos, precios, fotos, el dominio o el descuento.
     (No cambies el nombre de la carpeta: el generador siempre usa "productos/".) */
  productFolder: 'productos/',

  /* ---------- Medición de resultados (opcional) ----------
     Pega aquí tus identificadores cuando los tengas y el sitio empezará a medir
     clics a WhatsApp, productos agregados y pedidos enviados.
       ga4:       'G-XXXXXXXXXX'     (Google Analytics 4)
       metaPixel: '123456789012345'  (Píxel de Meta / Facebook)                 */
  analytics: {
    ga4: '',
    metaPixel: ''
  },

  /* ---------- Asistente "Te ayudo a elegir" ----------
     Cada opción muestra hasta 4 productos (ids). El texto "message" es lo que
     llega por WhatsApp si la persona pide asesoría.                           */
  advisor: [
    { id: 'energia',   label: 'Energía y enfoque',      icon: 'lightning-charge', products: ['ol-magnus', 'ol-optimus', 'ol-iqu', 'ol-ego-10'],
      message: 'busco algo para tener más energía y enfoque' },
    { id: 'ligera',    label: 'Cuidar mi peso',          icon: 'sun',              products: ['ol-fibern-plus', 'ol-shake', 'ol-teatino-limon', 'ol-tmgn'],
      message: 'quiero cuidar mi peso y llevar una vida más ligera' },
    { id: 'defensas',  label: 'Defensas',                icon: 'shield-check',     products: ['ol-uzo', 'ol-one-c-mix', 'ol-omnid', 'ol-umarina'],
      message: 'busco algo para mis defensas' },
    { id: 'digestion', label: 'Digestión',               icon: 'leaf',             products: ['ol-aloe-beta', 'ol-probiotic', 'ol-fibern-plus', 'ol-kolina'],
      message: 'busco algo para mi bienestar digestivo' },
    { id: 'deporte',   label: 'Deporte y músculo',       icon: 'award',            products: ['ol-pump-whey', 'ol-creatina', 'ol-power-maker', 'ol-ego-life'],
      message: 'hago ejercicio y busco productos deportivos' },
    { id: 'piel',      label: 'Cuidado de la piel',      icon: 'droplet-half',     products: ['sy-espuma-limpiadora', 'sy-suero-facial', 'sy-crema-dia', 'sy-solar-facial'],
      message: 'quiero armar una rutina de cuidado de la piel' },
    { id: 'maquillaje', label: 'Maquillaje',             icon: 'stars',            products: ['sy-up-plus', 'sy-paletas-sombras', 'sy-labial-liquido-mate', 'sy-mascara-pestanas'],
      message: 'busco maquillaje y me gustaría una recomendación de tonos' },
    { id: 'cabello',   label: 'Cabello',                 icon: 'flower2',          products: ['sy-hair-shampoo', 'sy-hair-locion', 'sy-mascarilla-capilar', 'sy-hair-suplemento'],
      message: 'busco algo para el cuidado de mi cabello' }
  ],

  /* ---------- Aviso "¿Te ayudo a elegir?" junto al botón de WhatsApp ----------
     Aparece una sola vez por visita, después de unos segundos. 0 = desactivado. */
  helpNudgeSeconds: 25,

  /* ---------- Catálogo ---------- */
  pageSize: 24,                       // productos que se cargan por tanda
  cartStorageKey: 'vida-plena-cart-v1'
};
