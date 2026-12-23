FOTOS DE PRODUCTOS (opcional)
=============================

Aquí están las fotos de 101 productos (recortadas del catálogo PDF, fondo transparente).
Los productos que no aparecen en la lista  productPhotos  (assets/js/config.js) se dibujan con
una ilustración 3D. Para agregar o cambiar una foto:

1. Guarda la foto con el MISMO NOMBRE que el id del producto, en formato .webp
   (proporción 5:6, o sea vertical, 720 x 864 px, fondo transparente, menos de 150 KB; la sombra ya va incluida en la imagen).
      Ejemplos:  ol-omniplus.webp   ·   ol-shake.webp   ·   sy-labial-liquido-mate.webp
   Los ids están en assets/js/data/omnilife.js y assets/js/data/seytu.js (campo  id: '...').

2. Abre assets/js/config.js y agrega el id a la lista:
      productPhotos: ['ol-omniplus', 'ol-shake'],

3. Recarga la página. Si una foto no se encuentra, se usa la ilustración automáticamente.

Nota: usa solo fotos que tengas derecho a publicar (por ejemplo, las que te proporcione
Omnilife / Seytú a sus distribuidores o fotos propias).
