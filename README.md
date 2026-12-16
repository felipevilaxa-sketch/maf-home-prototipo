# Home MAF: copia estática con un solo banner

Copia local de https://www.mafchile.com/ tomada el 16-12-2026, para intervenirla después.

## Cómo verla

Desde la carpeta del proyecto (`Maf - Contador`):

```
node serve.js
```

Después abre http://localhost:5173/home/

## Qué contiene

- `index.html`: el HTML que entrega el servidor de MAF (Angular SSR), sin Angular, sin Google Tag Manager y sin el pixel de Facebook.
- `styles-WQLWHOHY.css`: el CSS original del sitio, que incluye Bootstrap 5.3.
- `js/jquery-bootstrap.js`: jQuery y Bootstrap del sitio. Manejan el dropdown "Portal Privado" y el carrusel.
- `js/menu.js`: es el mismo de la página Toyota. Hace funcionar el mega menú desktop y el menú hamburguesa en mobile.
- `assets/`, `media/`, `external/`: imágenes, íconos y la fuente Rubik descargados del sitio y del CMS (adm.mafchile.com).

## Cambio respecto del sitio en vivo: un solo banner

El slider del sitio tiene 8 banners. En esta copia quedó solo el **segundo**:

- Nombre en el CMS: "Raize I MT diciembre 26".
- Desktop: `Banner_Desk_37_20261207165933.jpg`.
- Mobile: `Banner_Mobile_37_20261207165933.jpg`.
- Es el slide activo y lleva a https://www.mafchile.com/solicitar-financiamiento, el link que tiene en el CMS.
- **Imagen desktop reemplazada** por `assets/img/banner-raize-desk.webp` (2000 × 667), una versión nueva sin el texto legal en la imagen.
- **Imagen mobile reemplazada** por `assets/img/banner-raize-mobile.webp` (1120 × 1404), también sin el texto legal.
- **Ojo, datos distintos entre versiones:**

  | Dato | Desktop | Mobile |
  |---|---|---|
  | Encabezado de la cuota | "Bono de hasta" | "60 cuotas de" |
  | Precio | $22.490.000 | $12.490.000 |
  | CAE | 25,48% | 32,96% |
  | Versión | 1.0T | I MT |

  Hay que confirmar con el cliente cuál es la correcta.

### Términos y condiciones por banner

- Bajo el banner, a la izquierda de las flechas, hay un link "Términos y condiciones" que abre los términos en una pestaña nueva. En mobile queda centrado bajo los puntos.
- Cada banner define sus términos en su propio `.carousel-item`, con `data-tyc-url="…"`. `js/slider-tyc.js` copia la URL del banner activo al link y la actualiza al cambiar de slide. Si un banner no tiene `data-tyc-url`, el link se oculta. Los estilos están en `css/slider-tyc.css`.
- Banner Raize: apunta a "Condiciones y Bases Legales Financiamiento MAF diciembre 2026", el PDF publicado en la página Bases Legales de MAF. Se subió al CMS 3 minutos antes que el banner, por eso se asoció a él. Hay que confirmarlo con el cliente.
- Bajo el banner se mantienen los **8 puntos indicadores**, como si estuvieran los otros banners, con el **segundo marcado como activo**. Puntos y flechas son solo visuales: se les quitaron los atributos de Bootstrap (`data-bs-target`, `data-bs-slide`, `data-bs-slide-to`), así que hacer clic no cambia el banner.

En mobile, el bloque del slider mide 18px menos que en el sitio en vivo. Eso pasa porque la imagen mobile de este banner es un poco más baja que la del banner que el sitio muestra primero.

## Limitaciones

- Los enlaces a otras páginas apuntan al sitio real (www.mafchile.com).
- Los links internos de los menús que Angular manejaba sin `href` no navegan.
