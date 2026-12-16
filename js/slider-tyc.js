/*
 * Cada banner (.carousel-item) define sus términos y condiciones con:
 *   data-tyc-url="https://…pdf"
 * Este script copia la URL del banner activo al link "Términos y condiciones".
 * Si el banner no tiene data-tyc-url, el link se oculta.
 */
(function () {
  var carousel = document.getElementById('carouselExampleIndicators');
  var link = document.getElementById('slider-tyc');
  if (!carousel || !link) return;

  function update() {
    var active = carousel.querySelector('.carousel-item.active');
    var url = active && active.getAttribute('data-tyc-url');
    if (url) {
      link.href = url;
      link.hidden = false;
    } else {
      link.removeAttribute('href');
      link.hidden = true;
    }
  }

  carousel.addEventListener('slid.bs.carousel', update);
  update();
})();
