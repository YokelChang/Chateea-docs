// Si alguien entra por el subdominio por defecto de Mintlify, lo llevamos a la misma página en chateea.com/help.
// Solo los hosts exactos: las vistas previas del editor siguen funcionando.
(function () {
  if (location.hostname !== 'chateea.mintlify.app' && location.hostname !== 'chateea.mintlify.site') return;
  var ruta = location.pathname.replace(/^\/docs(?=\/|$)/, '/help');
  location.replace('https://chateea.com' + ruta + location.search + location.hash);
})();
