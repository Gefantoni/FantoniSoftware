/* Página /treinamento: trilha de aulas com progresso salvo no navegador. */
(function () {
  'use strict';

  var A = window.FS_AJUDA, U = window.FSAjuda;
  var CHAVE = 'fs_treinamento_feitas';
  var aulas = A.aulas;
  var modulos = {};
  A.modulos.forEach(function (m) { modulos[m.id] = m; });

  var feitas = ler();
  var lista = document.getElementById('tr-lista');
  var corpoLista = document.getElementById('tr-lista-corpo');
  var palco = document.getElementById('tr-aula');

  function ler() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { return []; }
  }
  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(feitas)); } catch (e) {}
  }
  function feita(id) { return feitas.indexOf(id) !== -1; }
  function indice(id) {
    for (var i = 0; i < aulas.length; i++) if (aulas[i].id === id) return i;
    return -1;
  }
  function primeiraPendente() {
    for (var i = 0; i < aulas.length; i++) if (!feita(aulas[i].id)) return aulas[i].id;
    return null;
  }

  function desenharLista(atual) {
    var html = '', mod = null;
    aulas.forEach(function (a, i) {
      if (a.modulo !== mod) {
        mod = a.modulo;
        html += '<div class="tr-mod">' + U.esc(modulos[mod].titulo) + '</div>';
      }
      html += '<a class="tr-item' + (feita(a.id) ? ' feita' : '') + '" href="#' + a.id + '"' +
        (a.id === atual ? ' aria-current="true"' : '') + '>' +
        '<span class="tr-check" aria-hidden="true">' + (feita(a.id) ? '✓' : i + 1) + '</span>' +
        '<span>' + U.esc(a.titulo) + (feita(a.id) ? '<span class="sr-only"> (concluída)</span>' : '') + '</span></a>';
    });
    corpoLista.innerHTML = html;

    var n = aulas.filter(function (a) { return feita(a.id); }).length;
    document.getElementById('tr-progresso-num').textContent = n + ' de ' + aulas.length + ' aulas';
    document.getElementById('tr-barra').style.width = Math.round(n / aulas.length * 100) + '%';
    lista.querySelector('summary').textContent = 'Todas as aulas (' + n + ' de ' + aulas.length + ')';
  }

  var PRINTS = '/assets/treinamento/pdvmais/';

  function desenharAula(id) {
    var i = indice(id), a = aulas[i];
    var html = '<span class="tr-aula-mod">' + U.esc(modulos[a.modulo].titulo) + '</span>' +
      '<h2>' + U.esc(a.titulo) + '</h2>' +
      '<p class="tr-aula-resumo">' + U.esc(a.resumo) + '</p>' +
      '<div class="tr-meta"><span class="tr-tag">Aula ' + (i + 1) + ' de ' + aulas.length + '</span>' +
      (a.minutos ? '<span class="tr-tag">Cerca de ' + a.minutos + ' min</span>' : '') +
      (feita(a.id) ? '<span class="tr-tag tr-tag-ok">Concluída</span>' : '') + '</div>';

    if (a.video) html += U.video(a.video, a.titulo);

    a.blocos.forEach(function (b) {
      html += '<section class="tr-bloco"><h3>' + U.esc(b.titulo) + '</h3><ol class="tr-passos">' +
        b.passos.map(function (p) { return '<li><span>' + U.md(p) + '</span></li>'; }).join('') + '</ol>' +
        (b.imagem ? '<figure class="tr-print"><a href="' + PRINTS + b.imagem.src + '.webp" target="_blank" rel="noopener">' +
          '<img src="' + PRINTS + b.imagem.src + '.webp" alt="' + U.esc(b.imagem.alt) + '" width="1200" height="628" loading="lazy" decoding="async"></a>' +
          '<figcaption>' + U.esc(b.imagem.alt) + '</figcaption></figure>' : '') + '</section>';
    });

    if (a.avisos && a.avisos.length) html += '<div class="tr-avisos">' + a.avisos.map(U.aviso).join('') + '</div>';

    var ant = aulas[i - 1], prox = aulas[i + 1];
    html += '<div class="tr-acoes">' +
      (ant ? '<a class="aj-btn aj-btn-contorno" href="#' + ant.id + '">← Aula anterior</a>' : '<span></span>') +
      '<button type="button" class="aj-btn aj-btn-verde" id="tr-concluir">' +
      (prox ? 'Concluí, próxima aula →' : 'Concluir o treinamento ✓') + '</button></div>' +
      '<p class="tr-duvida">Travou em algum passo? <a href="/suporte">Busque no suporte</a> ou ' +
      '<a data-whats="Olá! Estou na aula &quot;' + U.esc(a.titulo) + '&quot; do treinamento e preciso de ajuda." href="#" target="_blank" rel="noopener">chame no WhatsApp</a>.</p>';

    palco.innerHTML = html;
    U.ligarWhats(palco);
    document.getElementById('tr-concluir').addEventListener('click', function () {
      if (!feita(a.id)) { feitas.push(a.id); salvar(); }
      U.registrar('treinamento_aula_concluida', { aula: a.id });
      if (prox) location.hash = prox.id;
      else { desenharLista(null); desenharFim(); }
    });
    document.title = a.titulo + ' | Treinamento | Fantoni Software';
  }

  function desenharFim() {
    palco.innerHTML = '<div class="tr-fim"><span class="tr-aula-mod">Treinamento concluído</span>' +
      '<h2>Parabéns, você está pronto para vender!</h2>' +
      '<p>Você passou por todas as aulas. Quando precisar relembrar algo, volte aqui ou busque a sua dúvida no suporte.</p>' +
      '<div class="tr-acoes-fim"><a class="aj-btn aj-btn-verde" href="/suporte">Ir para o suporte</a>' +
      '<button type="button" class="aj-btn aj-btn-contorno" id="tr-recomecar">Recomeçar do início</button></div></div>';
    document.getElementById('tr-recomecar').addEventListener('click', function () {
      feitas = []; salvar(); location.hash = aulas[0].id; rota();
    });
    rolar();
  }

  function rolar() {
    if (window.innerWidth <= 960) lista.open = false;
    var topo = palco.getBoundingClientRect().top;
    if (topo < 80 || topo > window.innerHeight * 0.6) palco.scrollIntoView({ behavior: 'smooth', block: 'start' });
    palco.focus({ preventScroll: true });
  }

  var primeira = true;
  function rota() {
    var id = location.hash.slice(1);
    if (indice(id) === -1) {
      id = primeiraPendente();
      if (!id) { desenharLista(null); desenharFim(); return; }
    }
    desenharLista(id);
    desenharAula(id);
    // Na primeira carga sem âncora, não rola a página: a pessoa vê o topo.
    if (!primeira || location.hash) rolar();
    primeira = false;
  }

  if (window.innerWidth <= 960) lista.open = false;
  window.addEventListener('hashchange', rota);
  rota();
})();
