/* Centro de ayuda de Chateea: pie de página, aviso de soporte al final de cada artículo
   y títulos de columna para que las tablas se lean en el celular. */
(function () {
  if (window.__chateeaPie) return;
  window.__chateeaPie = true;

  var W = 'https://chateea.com';
  var REST = 'https://blog.chateea.com/wp-json/chateea/v1/';
  var REDES = [["facebook","https://www.facebook.com/chateealatam","<svg aria-hidden=\"true\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\" ><path d=\"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z\"/></svg>"],["youtube","https://www.youtube.com/@Chateealatam","<svg aria-hidden=\"true\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\" ><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg>"],["instagram","https://www.instagram.com/chateealatam","<svg aria-hidden=\"true\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\" ><path d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"/></svg>"],["tiktok","https://www.tiktok.com/@chateealatam","<svg aria-hidden=\"true\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\" ><path d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></svg>"],["linkedin","https://www.linkedin.com/company/chateealatam","<svg aria-hidden=\"true\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\" ><path d=\"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z\"/></svg>"]];
  var NOMBRES = { facebook: 'Facebook', youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', linkedin: 'LinkedIn' };
  var TICKET = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 44 44\" width=\"44\" height=\"44\" aria-hidden=\"true\"><rect x=\".5\" y=\".5\" width=\"43\" height=\"43\" rx=\"11.4\" fill=\"#f0ebff\" stroke=\"#ddd2fb\"></rect><svg viewBox=\"0 0 24 24\" x=\"11.0\" y=\"11.0\" width=\"22\" height=\"22\"><path fill=\"#6431e8\" fill-opacity=\".2\" d=\"M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 1 2-2z\"></path><path fill=\"none\" stroke=\"#6431e8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.59\" d=\"M15 5v2m0 4v2m0 4v2M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 1 2-2\"></path></svg></svg>";

  // Cada enlace: [dirección, español, inglés, portugués]. Las rutas con "/" son de chateea.com y llevan /en o /pt.
  // Los enlaces del blog solo existen en español: sin texto en inglés ni portugués, no se muestran allí.
  var COLS = [
    [['Producto', 'Product', 'Produto'], [
      ['/soluciones/bandeja-unificada', 'Bandeja unificada', 'Unified inbox', 'Caixa de entrada unificada'],
      ['/soluciones/agente-de-ia', 'Agente de IA', 'AI agent', 'Agente de IA'],
      ['/soluciones/crm-y-embudos', 'CRM y embudos', 'CRM and pipelines', 'CRM e funis'],
      ['/soluciones/agenda-y-citas', 'Agenda y citas', 'Calendar and bookings', 'Agenda e agendamentos'],
      ['/soluciones/pagos-y-cobros', 'Pagos y cobros', 'Payments', 'Pagamentos e cobranças'],
      ['/soluciones/workflows-ai', 'Automatizaciones', 'Automations', 'Automações'],
      ['/soluciones', 'Todas las soluciones', 'All solutions', 'Todas as soluções'],
      ['/precios', 'Precios', 'Pricing', 'Preços'],
      ['/agendar-demo', 'Agendar una demo', 'Book a demo', 'Agendar uma demo'],
      ['https://app.chateea.com', 'Iniciar sesión', 'Log in', 'Entrar']
    ]],
    [['Industrias', 'Industries', 'Setores'], [
      ['/industrias/salud', 'Salud y bienestar', 'Health and wellness', 'Saúde e bem-estar'],
      ['/industrias/comercio', 'Comercio', 'Retail', 'Comércio'],
      ['/industrias/educacion', 'Educación', 'Education', 'Educação'],
      ['/industrias/servicios', 'Servicios', 'Services', 'Serviços'],
      ['/industrias/automotriz', 'Automotriz', 'Automotive', 'Automotivo'],
      ['/industrias/turismo', 'Turismo', 'Tourism', 'Turismo']
    ]],
    [['Recursos', 'Resources', 'Recursos'], [
      ['https://chateea.com/blog/', 'Blog'],
      ['inicio', 'Centro de ayuda', 'Help center', 'Central de ajuda'],
      ['https://university.chateea.com', 'Chateea University', 'Chateea University', 'Chateea University'],
      ['https://chateea.com/blog/recursos/', 'Recursos gratuitos'],
      ['https://chateea.com/blog/glosario/', 'Glosario'],
      ['/comparativas', 'Comparativas', 'Comparisons', 'Comparativos'],
      ['/calculadora-whatsapp', 'Calculadora de WhatsApp', 'WhatsApp calculator', 'Calculadora de WhatsApp'],
      ['https://chateea.com/blog/calculadora-de-no-shows/', 'Calculadora de no-shows'],
      ['https://chateea.com/blog/calculadora-de-ahorro/', 'Calculadora de ahorro'],
      ['/descargar', 'Descargar la app', 'Download the app', 'Baixar o app']
    ]],
    [['Compañía', 'Company', 'Empresa'], [
      ['/testimonios', 'Clientes', 'Customers', 'Clientes'],
      ['/afiliados', 'Afiliados', 'Affiliates', 'Afiliados'],
      ['/empleos', 'Empleos', 'Careers', 'Vagas'],
      ['/brand', 'Kit de marca', 'Brand kit', 'Kit de marca'],
      ['/contacto', 'Contacto', 'Contact', 'Contato'],
      ['https://wa.me/18295807071', 'Ventas por WhatsApp', 'Sales on WhatsApp', 'Vendas pelo WhatsApp'],
      ['mailto:hola@chateea.com', 'hola@chateea.com', 'hola@chateea.com', 'hola@chateea.com']
    ]]
  ];
  var LEGAL = [
    ['/terminos-y-condiciones', 'Términos y condiciones', 'Terms and conditions', 'Termos e condições'],
    ['/politica-de-privacidad', 'Política de privacidad', 'Privacy policy', 'Política de privacidade'],
    ['/cancelacion-y-reembolsos', 'Cancelación y reembolsos', 'Cancellation and refunds', 'Cancelamento e reembolsos']
  ];
  var TXT = {
    derechos: ['Todos los derechos reservados.', 'All rights reserved.', 'Todos os direitos reservados.'],
    lema: ['El CRM con WhatsApp e IA', 'The CRM with WhatsApp and AI', 'O CRM com WhatsApp e IA'],
    para: ['Para negocios de toda Latinoamérica.', 'For businesses across Latin America.', 'Para negócios de toda a América Latina.'],
    prueba: ['Prueba gratis', 'Start free trial', 'Teste grátis'],
    boletin: ['Una idea para vender más, cada semana', 'One idea to sell more, every week', 'Uma ideia para vender mais, toda semana'],
    baja: ['Sin relleno. Puedes darte de baja cuando quieras.', 'No filler. Unsubscribe whenever you want.', 'Sem enrolação. Cancele quando quiser.'],
    correo: ['Ingresa tu email', 'Enter your email', 'Digite seu e-mail'],
    suscribir: ['Suscribirme', 'Subscribe', 'Assinar'],
    enviando: ['Enviando…', 'Sending…', 'Enviando…'],
    invalido: ['Escribe un correo válido.', 'Enter a valid email.', 'Digite um e-mail válido.'],
    listo: ['¡Listo! Revisa tu correo para confirmar la suscripción.', 'Done! Check your email to confirm your subscription.', 'Pronto! Confira seu e-mail para confirmar a assinatura.'],
    error: ['No pudimos registrar tu correo. Inténtalo de nuevo en unos segundos.', 'We could not save your email. Try again in a few seconds.', 'Não conseguimos registrar seu e-mail. Tente de novo em alguns segundos.'],
    vacio: ['No rellenes este campo', 'Leave this field empty', 'Não preencha este campo'],
    dudas: ['¿Sigues con dudas? Abre un ticket', 'Still have questions? Open a ticket', 'Ainda com dúvidas? Abra um ticket'],
    soporte: ['Soporte 24/7 en ', '24/7 support at ', 'Suporte 24/7 em '],
    escribir: ['Escribir a soporte', 'Email support', 'Escrever ao suporte']
  };

  function idioma() {
    // Primer o segundo tramo de la dirección, haya o no carpeta base (/docs, /help…)
    var m = location.pathname.match(/^\/(?:[^/]+\/)?(en|pt)(?:\/|$)/);
    return m ? (m[1] === 'en' ? 1 : 2) : 0;
  }
  // Portada del idioma, deduciendo la carpeta base: dirección completa menos la ruta de la página
  function inicio(i) {
    var p = location.pathname.replace(/\/+$/, ''), r = (document.documentElement.getAttribute('data-current-path') || '').replace(/\/+$/, '');
    if (r === '/index') r = '';
    var fin = r && p.slice(-r.length) === r ? p.slice(0, -r.length) : null;
    var base = fin !== null ? fin : (p.match(/^(\/[^/]+)/) || ['', ''])[1].replace(/^\/(en|pt)$/, '');
    return (base + ['', '/en', '/pt'][i]) || '/';
  }
  function url(u, i) { if (u === 'inicio') return inicio(i); return u.charAt(0) === '/' ? W + ['', '/en', '/pt'][i] + u : u; }
  function enlace(e, i) {
    var u = url(e[0], i);
    return '<a href="' + u + '"' + (/^https:\/\/app\.|^mailto|^inicio$/.test(e[0]) ? '' : ' target="_blank" rel="noopener"') + '>' + e[1 + i] + '</a>';
  }
  function html(i) {
    var t = function (k) { return TXT[k][i]; };
    return '<footer class="ch-footer" id="ch-footer" data-chateea-footer="' + i + '"><div class="ch-footer__caja"><div class="ch-footer__cols">' +
      '<div class="ch-footer__marca"><strong>' + t('lema') + '</strong><p>' + t('para') + '</p><a class="ch-bt" href="' + url('/empezar', i) + '" target="_blank" rel="noopener">' + t('prueba') + '</a>' +
      '<div class="ch-footer__redes">' + REDES.map(function (r) { return '<a href="' + r[1] + '" target="_blank" rel="noopener" aria-label="' + NOMBRES[r[0]] + '">' + r[2] + '</a>'; }).join('') + '</div></div>' +
      COLS.map(function (c) { return '<div><h3>' + c[0][i] + '</h3><ul>' + c[1].filter(function (e) { return e[1 + i]; }).map(function (e) { return '<li>' + enlace(e, i) + '</li>'; }).join('') + '</ul></div>'; }).join('') +
      '</div><div class="ch-footer__boletin"><div><strong>' + t('boletin') + '</strong><p>' + t('baja') + '</p></div>' +
      '<form class="ch-footer__form" novalidate><label class="ch-oculto" for="ch-help-nl-email">' + t('correo') + '</label><input type="email" id="ch-help-nl-email" name="email" autocomplete="email" placeholder="' + t('correo') + '">' +
      '<button type="submit" class="ch-bt">' + t('suscribir') + '</button><div class="ch-oculto" aria-hidden="true"><label>' + t('vacio') + '<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div><p class="ch-footer__msg" role="status"></p></form></div>' +
      '<div class="ch-footer__legal"><span>© ' + Math.max(2027, new Date().getFullYear()) + ' Chateea. ' + t('derechos') + '</span>' + LEGAL.map(function (e) { return enlace(e, i); }).join('') + '</div></div></footer>';
  }
  function boletin(form, i) {
    var estado = form.querySelector('.ch-footer__msg'), boton = form.querySelector('button'), email = form.querySelector('[name="email"]');
    function di(m, mal) { estado.textContent = m; estado.classList.toggle('is-err', !!mal); estado.classList.toggle('is-ok', !!m && !mal); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { di(TXT.invalido[i], true); email.focus(); return; }
      boton.disabled = true; boton.textContent = TXT.enviando[i]; di('');
      fetch(REST + 'subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.value.trim(), consent: true, website: form.querySelector('[name="website"]').value, source: 'centro-de-ayuda', page: location.href })
      }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, data: j || {} }; }); })
        .then(function (r) {
          // El servidor responde en español: en los otros idiomas se usa nuestro texto.
          if (r.ok && r.data.ok) { di((!i && r.data.message) || TXT.listo[i]); email.value = ''; }
          else di((!i && r.data.message) || TXT.error[i], true);
        }).catch(function () { di(TXT.error[i], true); })
        .finally(function () { boton.disabled = false; boton.textContent = TXT.suscribir[i]; });
    });
  }

  function pie(i) {
    var nativo = document.querySelector('footer#footer');
    if (!nativo) return;
    var mio = document.querySelector('[data-chateea-footer]');
    if (mio && mio.nextElementSibling === nativo && mio.getAttribute('data-chateea-footer') === String(i)) return;
    if (mio) mio.remove();
    var caja = document.createElement('div');
    caja.innerHTML = html(i);
    var el = caja.firstElementChild;
    nativo.parentNode.insertBefore(el, nativo);
    boletin(el.querySelector('form'), i);
  }
  function caso(i) {
    var barra = document.querySelector('#content-area .feedback-toolbar');
    if (!barra) return;
    var mio = barra.querySelector('.ch-caso');
    if (mio && mio.getAttribute('data-idioma') === String(i)) return;
    if (mio) mio.remove();
    var el = document.createElement('div');
    el.className = 'ch-caso';
    el.setAttribute('data-idioma', i);
    el.innerHTML = TICKET + '<div><b>' + TXT.dudas[i] + '</b><small>' + TXT.soporte[i] + 'soporte@mail.chateea.com</small></div><a class="ch-bt" href="mailto:soporte@mail.chateea.com">' + TXT.escribir[i] + '</a>';
    barra.appendChild(el);
  }
  function tablas() {
    document.querySelectorAll('#content table:not([data-apilada])').forEach(function (t) {
      var th = [].map.call(t.querySelectorAll('thead th'), function (x) { return x.textContent.trim(); });
      if (!th.length || t.querySelector('[colspan],[rowspan]')) return;
      t.querySelectorAll('tbody tr').forEach(function (tr) { [].forEach.call(tr.children, function (td, n) { td.setAttribute('data-t', th[n] || ''); }); });
      t.setAttribute('data-apilada', '');
    });
  }
  function logo(i) {
    var a = document.querySelector('#navbar .nav-logo'); a = a && a.closest('a');
    if (a && a.getAttribute('href') !== inicio(i)) a.setAttribute('href', inicio(i));
  }
  // Tuteo en la pregunta final. Solo cambia el texto exacto en español; si Mintlify lo modifica, se queda el suyo.
  function tuteo() {
    var p = document.querySelector('#content-area .feedback-toolbar p');
    var t = p && p.childNodes.length === 1 && p.firstChild;
    if (t && t.nodeType === 3 && t.nodeValue.trim() === '¿Esta página le ayudó?') t.nodeValue = '¿Te ayudó esta página?';
  }
  function montar() { var i = idioma(); pie(i); caso(i); logo(i); tablas(); tuteo(); }

  var espera;
  function programar() { clearTimeout(espera); espera = setTimeout(montar, 60); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
  new MutationObserver(programar).observe(document.documentElement, { childList: true, subtree: true });
  // Cambio de página o de idioma sin recargar
  new MutationObserver(programar).observe(document.documentElement, { attributes: true, attributeFilter: ['data-current-path', 'lang'] });
  window.addEventListener('popstate', programar);
  document.addEventListener('mintlify:navigate', programar);
  window.addEventListener('mintlify:navigate', programar);
})();
