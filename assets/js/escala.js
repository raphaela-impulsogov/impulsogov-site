/* Mantém o desenho do Figma (feito para telas de 1728px de largura) em
   computadores com telas menores: a página inteira diminui na mesma proporção.
   No celular e no tablet (menos de 1200px) o site usa o layout próprio para telas pequenas. */
(function () {
  var LARGURA_FIGMA = 1728, LIMITE_CELULAR = 1200;
  function ajustar() {
    var largura = document.documentElement.clientWidth;
    var zoom = (largura >= LIMITE_CELULAR && largura < LARGURA_FIGMA) ? largura / LARGURA_FIGMA : 1;
    document.documentElement.style.zoom = zoom === 1 ? '' : zoom;
  }
  ajustar();
  window.addEventListener('resize', ajustar);
})();
