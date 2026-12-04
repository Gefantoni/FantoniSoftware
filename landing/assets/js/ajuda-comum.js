/* Funções usadas por /treinamento e /suporte. Depende de ajuda-conteudo.js. */
(function () {
  'use strict';

  var A = window.FS_AJUDA;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Texto do conteúdo: escapa e troca **negrito** por <strong>.
  function md(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function linkWhats(msg) {
    return 'https://wa.me/' + A.whatsapp + '?text=' + encodeURIComponent(msg);
  }

  var ICONES = { dica: '!', atencao: '!', info: 'i', ok: '✓' };
  var ROTULOS = { dica: 'Dica', atencao: 'Atenção', info: 'Importante', ok: 'Pronto' };

  function aviso(a) {
    return '<div class="aj-aviso aj-aviso-' + a.tipo + '">' +
      '<span class="aj-aviso-ico" aria-hidden="true">' + ICONES[a.tipo] + '</span>' +
      '<span><span class="sr-only">' + ROTULOS[a.tipo] + ': </span>' + md(a.texto) + '</span></div>';
  }

  // Vídeo do YouTube que só carrega quando a pessoa clica.
  function video(v, titulo) {
    return '<div class="aj-video"><button type="button" data-yt="' + esc(v.id) + '" data-inicio="' + (v.inicio || 0) + '"' +
      ' style="background-image:url(https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg)" aria-label="Assistir ao vídeo: ' + esc(titulo) + '">' +
      '<span class="aj-play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></button></div>';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-yt]');
    if (!b) return;
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-yt') + '?autoplay=1&rel=0&start=' + b.getAttribute('data-inicio');
    f.title = b.getAttribute('aria-label');
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    b.replaceWith(f);
  });

  // Evento para o GTM/GA4 (só vira dado se o visitante aceitou os cookies).
  function registrar(evento, dados) {
    window.dataLayer = window.dataLayer || [];
    var o = { event: evento };
    for (var k in dados) o[k] = dados[k];
    window.dataLayer.push(o);
  }

  function ligarWhats(raiz) {
    (raiz || document).querySelectorAll('[data-whats]').forEach(function (a) {
      a.href = linkWhats(a.getAttribute('data-whats'));
      a.addEventListener('click', function () { registrar('whatsapp_click', { origem: location.pathname }); });
    });
  }

  ligarWhats();

  window.FSAjuda = { esc: esc, md: md, linkWhats: linkWhats, aviso: aviso, video: video, registrar: registrar, ligarWhats: ligarWhats };
})();
