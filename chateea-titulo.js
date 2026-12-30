// Título de la pestaña: “Inicio | Centro de ayuda de Chateea” en la portada y “Guía | Centro de ayuda de Chateea” en el resto, en cada idioma.
// El servidor ya lo manda así; esto lo mantiene cuando se cambia de página sin recargar.
(function () {
  var N = { es: 'Centro de ayuda de Chateea', en: 'Chateea Help Center', pt: 'Central de Ajuda da Chateea' }, I = { es: 'Inicio', en: 'Home', pt: 'Início' };
  function poner() {
    var m = location.pathname.match(/^\/(?:[^/]+\/)?(en|pt)(?:\/|$)/), l = m ? m[1] : 'es', t = document.title, x = t;
    if (l !== 'es') x = x.replace(N.es, N[l]);
    x = x.replace(' - ' + N[l], ' | ' + N[l]);
    if (x === N[l]) x = I[l] + ' | ' + x;
    if (x !== t) document.title = x;
  }
  poner();
  new MutationObserver(poner).observe(document.head, { childList: true, subtree: true, characterData: true });
})();
