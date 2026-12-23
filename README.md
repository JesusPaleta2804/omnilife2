# Vida Plena Puebla · Catálogo Omnilife y Seytú

Página web estática (HTML + CSS + JavaScript puro, sin instalar nada) para vender productos
**Omnilife** y **Seytú** con apariencia de tienda, pero **sin pagos en línea**: la persona arma su
pedido, lo envía por **WhatsApp** y ahí se acuerda la entrega en **Puebla**.

- 109 productos (42 Omnilife + 67 Seytú) con descripción, ingredientes, modo de uso y notas del catálogo.
- 15 % de descuento aplicado automáticamente (precio de lista tachado + precio final).
- Carrito: agregar, quitar, cambiar cantidades, vaciar, pedir un solo producto. Se guarda en el navegador.
- Mensaje de WhatsApp listo al número **+52 222 724 0173**.
- Diseño responsivo (celular, tablet y escritorio), animaciones 3D y SEO listo.
- Paleta tomada del logo de Omnilife: morado `#66308C`, naranja `#EE8E03` y blanco.

---

## 1. Cómo verla en tu computadora

Abre `index.html` con doble clic. Funciona sin servidor.
(Para probar `404.html` y las rutas con `/` necesitas un servidor local, por ejemplo
`python3 -m http.server` dentro de esta carpeta y abrir `http://localhost:8000`.)

## 2. Estructura de archivos

```
index.html                 Página completa (secciones comentadas)
productos/                 Una página por producto + catálogo A-Z (generadas, ver sección 7)
tools/build-pages.js       Genera productos/, sitemap.xml y robots.txt
404.html                   Página de "no encontrada"
robots.txt · sitemap.xml   SEO (los escribe tools/build-pages.js)
site.webmanifest           Nombre e íconos si la instalan en el celular
favicon.svg                Ícono de la pestaña

assets/
  css/
    base.css               Colores (variables), fuentes, botones, componentes comunes
    layout.css             Encabezado, hero 3D, secciones, pie de página, responsivo
    products.css           Tarjetas de producto y ventana de detalle
    cart.css               Carrito, avisos y animación de "vuelo"
    animations.css         Animaciones (todas respetan "reducir movimiento")
    pages.css              Páginas de producto y catálogo A-Z
  js/
    config.js              ★ DATOS DEL NEGOCIO (nombre, número, descuento, redes,
                             asesoría "Te ayudo a elegir", Google Analytics / Píxel de Meta)
    data/omnilife.js       ★ Productos Omnilife
    data/seytu.js          ★ Productos Seytú (+ texto editorial de Luis Torres)
    utils.js · pack-art.js · cart.js · catalog.js · product-modal.js
    effects.js · seo.js · leads.js · main.js     Lógica (normalmente no se tocan)
  img/                     Logo, banner, íconos e imagen para redes (og-cover.png)
    products/              Fotos de producto (opcional, ver sección 5)
  fonts/                   Fuentes locales (no dependen de internet)
  icons/sprite.svg         Íconos (ya están incluidos dentro de index.html)
```

★ = lo que más se modifica.

## 3. Cambios más comunes

### Nombre del negocio, teléfono, descuento
`assets/js/config.js`

| Qué | Dónde |
|---|---|
| Nombre del negocio | `businessName` (hoy: **Vida Plena Puebla**, nombre provisional) |
| Número de WhatsApp | `whatsappNumber` (solo números: `522227240173`) y `phoneDisplay` |
| Descuento | `discountPercent` (15; pon `0` para quitarlo) |
| Redes sociales | `social.facebook`, `instagram`, `tiktok`, `youtube` |

El nombre también aparece en `index.html` (título, `<meta>` y pie de página) y en `404.html` y
`site.webmanifest`. Busca y reemplaza `Vida Plena Puebla` en todo el proyecto.

### Activar Facebook (o cualquier red) cuando exista
En `config.js`, pega el enlace completo:

```js
social: { facebook: 'https://www.facebook.com/mi-pagina', instagram: '', tiktok: '', youtube: '' }
```

El botón deja de decir **Próximamente** y se vuelve enlace. También se agrega solo a los datos
estructurados de Google (`sameAs`).

### Agregar, quitar o editar un producto
Abre `assets/js/data/omnilife.js` o `seytu.js`. Al inicio del archivo hay una explicación de cada campo.
Para agregar uno, copia un producto existente, cambia el `id` (único, sin espacios ni acentos) y
edita sus datos. Se agrega solo al catálogo, a los filtros, al buscador y a los datos de SEO.

- `price` es el **precio de lista** en pesos. El 15 % se calcula solo.
- `variants` sirve para presentaciones con precio distinto (ej. sobres / líquido).
- `options` sirve para elegir sabor, tono o aroma sin cambiar el precio.
- `verify: '...'` marca datos que conviene confirmar con el catálogo vigente (ver sección 8).
  Puedes borrar esa línea cuando lo confirmes.

### Cambiar los colores
`assets/css/base.css`, bloque `:root`. Los nombres están comentados (`--purple`, `--orange`, `--night`…).
Al cambiarlos se actualiza todo el sitio. El verde de los botones de WhatsApp es intencional.

### Cambiar textos de secciones
En `index.html`, cada sección empieza con un comentario en mayúsculas (HERO, BANNER, MARCAS, CATÁLOGO, PROGRAMA, SEYTÚ, CÓMO PEDIR, ENTREGAS…) y tiene su `id` para los enlaces del menú.
Las preguntas frecuentes (`<details>`) también alimentan el SEO automáticamente.

## 4. Cómo funciona el pedido por WhatsApp

1. La persona agrega productos (si tienen presentaciones o sabores, los elige en la ventana de detalle).
2. En **Mi pedido** escribe nombre, colonia/zona de entrega y notas (opcional).
3. Al pulsar **Enviar pedido por WhatsApp** se abre `https://wa.me/522227240173?text=…` con el mensaje:
   productos, cantidades, subtotal, descuento y total estimado.
4. El cliente confirma disponibilidad, entrega y forma de pago directamente por chat.

Si el pedido es muy largo (el texto codificado del enlace supera ~3,800 caracteres, un pedido de varias decenas de productos distintos), se envía una versión compacta; si aún es larga,
se copia al portapapeles y se abre el chat para que lo pegue.

## 5. Fotos de producto

101 de los 109 productos usan **foto real**, recortada del catálogo PDF y retocada: fondo quitado,
ampliada con un escalador de IA (Real-ESRGAN), bordes limpios, color ajustado y sombra suave
incluida en la imagen. Formato `.webp` transparente de 720 × 864 px (proporción 5:6), de 25 a
120 KB cada una, unos 4.9 MB en total. Están en `assets/img/products/<id>.webp` y registradas en
`productPhotos` dentro de `assets/js/config.js`.

Estos 8 productos siguen con la **ilustración 3D** porque en el catálogo solo aparecen sostenidos
con la mano o dentro de una escena, sin una imagen limpia que recortar:
`ol-gummies-mimis`, `ol-dolce-vita-tabletas`, `ol-ego-frutas`, `ol-ego-plant`, `ol-kolina`,
`sy-lapiz-labios`, `sy-lapiz-ojos` y `sy-gel-crema-estrias`.

Las páginas del PDF son imágenes de ~144 ppi. El escalador mejora mucho la nitidez, pero no
puede inventar detalle que no existe: si Omnilife o Seytú te dan fotos de estudio en alta
resolución, conviene reemplazarlas (mismo nombre de archivo). Para agregar o cambiar una foto lee
`assets/img/products/README.txt`.

## 6. Logos y marcas

- `assets/img/logo-omnilife.png` (logo redondo), `banner-omnilife.jpg` y
  `logo-omnilife-wordmark.png` provienen de los archivos que proporcionó el cliente.
- Omnilife y Seytú son marcas de sus propietarios. El pie de página aclara que el sitio es de un
  **distribuidor independiente** y no el sitio oficial. Conserva ese aviso.
- No se proporcionó el logo de Seytú: se usa texto. Si lo consigues, guárdalo en `assets/img/` y
  úsalo en `index.html` dentro de la tarjeta Seytú (sección Marcas).
- Los suplementos incluyen el aviso "no es un medicamento". No agregues promesas de salud
  que no estén en el catálogo oficial.

## 7. Publicar en internet

Sirve cualquier hosting estático: Netlify, Vercel, Cloudflare Pages, GitHub Pages o un hosting
con cPanel (sube todo el contenido de la carpeta a `public_html`).

**Antes de publicar:**
1. Pon el dominio real en `assets/js/config.js` → `siteUrl` (por ejemplo `https://www.vidaplenapuebla.com`).
2. En la carpeta del proyecto corre `node tools/build-pages.js` (necesita [Node.js](https://nodejs.org)).
   Cambia el dominio en `index.html`, regenera las 109 páginas de `productos/`, el catálogo A-Z,
   `sitemap.xml` y `robots.txt`.
3. Sube todo.

**Vuelve a correr `node tools/build-pages.js` cada vez que cambies** productos, precios, fotos, el
descuento o el nombre del negocio, para que las páginas de producto queden al día.

### Páginas de producto (lo que más ayuda al SEO)
La gente busca por nombre de producto ("magnus omnilife", "omniplus supreme precio", "ego plant") y hoy
esas búsquedas se las lleva Mercado Libre. Por eso cada producto tiene su propia página en
`productos/<nombre>.html`, por ejemplo `productos/omnilife-magnus.html`, con:
- título y descripción propios ("Magnus Omnilife en Puebla | 15% de descuento");
- foto, precio, beneficios, ingredientes, modo de uso y productos relacionados en HTML (Google lo lee sin JavaScript);
- datos estructurados de producto (precio, marca, foto), migas de pan y preguntas frecuentes del producto;
- botones para agregar al pedido (el carrito es el mismo de la página principal) o pedir por WhatsApp.

Al compartir el enlace de un producto en WhatsApp o Facebook aparece **la foto de ese producto**.
`productos/index.html` es el catálogo completo A-Z con enlaces a todas las fichas.

### Más contactos por WhatsApp
- **Te ayudo a elegir** (sección antes del catálogo): la persona elige qué busca (energía, cuidar su peso,
  defensas, piel, maquillaje…) y ve 4 productos recomendados con un botón para pedir asesoría. El mensaje ya
  lleva lo que eligió. Opciones y productos en `config.js` → `advisor`.
- **Aviso "¿Te ayudo a elegir?"** junto al botón de WhatsApp, una vez por visita a los 25 segundos
  (`config.js` → `helpNudgeSeconds`; 0 lo desactiva). En una ficha pregunta por ese producto.

### Medir resultados
En `config.js` → `analytics` pega tu ID de Google Analytics 4 (`G-…`) y/o del Píxel de Meta. Se registran:
clic a WhatsApp (`contact`), producto visto (`view_item`), agregado al pedido (`add_to_cart`), pedido o
asesoría enviados por WhatsApp (`generate_lead`, con el total) y opción elegida en la asesoría (`advisor_select`).
En Google Analytics marca `generate_lead` como **evento clave** para contar los contactos.
Si usas píxel o Analytics, agrega un aviso de privacidad (cookies) acorde.

### SEO: para aparecer en Google
1. Publica con HTTPS y dominio propio.
2. Da de alta el sitio en [Google Search Console](https://search.google.com/search-console),
   verifica el dominio y envía `https://TU-DOMINIO/sitemap.xml`.
3. Crea o reclama el **Perfil de Negocio de Google** ("Distribuidor independiente Omnilife", Puebla),
   con el mismo nombre, teléfono +52 222 724 0173 y la dirección o zona de servicio. Es lo que más
   ayuda a aparecer en búsquedas locales ("Omnilife Puebla").
4. Cuando existan las redes sociales, enlázalas desde `config.js` y desde el Perfil de Negocio.
5. Comparte el enlace en WhatsApp, Facebook e Instagram: al pegarlo se verá la imagen
   `assets/img/og-cover.png` (1200×630).
6. Revisa la página en [PageSpeed Insights](https://pagespeed.web.dev) tras publicar.

Ya incluye: `title` y `description` por página, `canonical`, Open Graph y Twitter, `hreflang es-MX`,
etiquetas geográficas de Puebla, datos estructurados JSON-LD (Store, WebSite, catálogo de productos con
precio y preguntas frecuentes) generados desde `config.js`, `robots.txt`, `sitemap.xml` y enlaces
directos por producto, 109 páginas de producto con datos estructurados `Product`, `BreadcrumbList` y
`FAQPage`, catálogo A-Z y `sitemap.xml` con imágenes de producto.

## 8. Datos que conviene confirmar con el cliente

El catálogo PDF sí trae **precios de lista** (por ejemplo `$63500` = $635.00); el sitio los usa y les aplica
el 15 %. Algunos precios o presentaciones del texto extraído eran ambiguos y están marcados con `verify`
en los archivos de datos. Conviene revisarlos contra el catálogo vigente:

Omega 3 Umarina (DHA/EPA) · Omniplus (sobres $755 / líquido $750 y sabores) · Teatino Limón ·
Dolce Vita (sobres $645 / tabletas $395) · Cafezzino (sobres / bote) · Aloe Beta (960 ml, polvo, 200 ml) ·
Magnus y Magnus Supreme · EGO Life (potasio) · EGO Frutas, EGO Plant y Kolina · FX · Chiva Cola
(4 precios) · delineadores de ojos · corrector líquido · espuma limpiadora y tónico · shampoo y loción capilar ·
set de cejas.

Los precios, existencias y presentaciones pueden cambiar; el pie de página lo indica.

## 9. Accesibilidad y rendimiento

- Navegación por teclado, foco visible, ventanas con `Esc` y atrapado de foco, `aria-*` y textos alternativos.
- Respeta `prefers-reduced-motion` (las animaciones 3D se reducen o se desactivan).
- Fuentes locales (woff2), sin librerías externas ni frameworks que descargar, y catálogo que carga por tandas de 24 productos.

## 10. Pedirle cambios a Claude

Al pedir modificaciones, indica **el archivo y la sección** (por ejemplo: "en `layout.css`, sección HERO,
hacer el título más pequeño en celular" o "en `seytu.js`, cambiar el precio de `sy-labial-liquido-mate` a 360").
El código está indentado y comentado por secciones para ubicar rápido cada parte.
