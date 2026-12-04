/* Página /suporte: busca nas dúvidas e nas aulas, sem servidor. */
(function () {
  'use strict';

  var A = window.FS_AJUDA, U = window.FSAjuda;
  var campo = document.getElementById('sp-q');
  var limpar = document.getElementById('sp-limpar');
  var status = document.getElementById('sp-status');
  var saida = document.getElementById('sp-resultado');

  var aulaPorId = {}, modPorId = {};
  A.aulas.forEach(function (a) { aulaPorId[a.id] = a; });
  A.modulos.forEach(function (m) { modPorId[m.id] = m; });

  // Palavras que não ajudam a achar nada.
  var VAZIAS = ('a o as os e de da do das dos em no na nos nas um uma uns umas para pra pro por com como ' +
    'que qual quais eu meu minha meus minhas se nao sim ja me mim ou ao aos isso esse essa este esta ' +
    'faco fazer faz consigo posso pode tem ter quero preciso onde sistema').split(' ');

  function normalizar(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/\*\*/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  // Tira o plural simples, para "vendas" achar "venda".
  function raiz(p) { return p.length > 4 && /s$/.test(p) ? p.slice(0, -1) : p; }
  function palavras(s) {
    return normalizar(s).split(' ').filter(function (p) { return p.length > 1 && VAZIAS.indexOf(p) === -1; }).map(raiz);
  }

  // Índice: cada dúvida e cada aula com os textos separados por peso.
  var indice = [];
  A.duvidas.forEach(function (d, i) {
    indice.push({ tipo: 'duvida', ref: d, i: i,
      forte: palavras(d.pergunta), media: palavras(d.termos || ''), fraca: palavras(d.resposta) });
  });
  A.aulas.forEach(function (a) {
    var passos = a.blocos.map(function (b) { return b.titulo + ' ' + b.passos.join(' '); }).join(' ');
    indice.push({ tipo: 'aula', ref: a,
      forte: palavras(a.titulo), media: palavras(a.resumo + ' ' + modPorId[a.modulo].titulo), fraca: palavras(passos) });
  });

  function acha(lista, p, ultima) {
    for (var i = 0; i < lista.length; i++) {
      if (lista[i] === p) return 1;
      // A última palavra ainda pode estar sendo digitada: aceita o começo dela.
      if (ultima && p.length >= 3 && lista[i].indexOf(p) === 0) return 0.8;
    }
    return 0;
  }

  function buscar(q) {
    var ps = palavras(q);
    if (!ps.length) return [];
    return indice.map(function (it) {
      var pontos = 0, achadas = 0;
      ps.forEach(function (p, k) {
        var ultima = k === ps.length - 1;
        var f = acha(it.forte, p, ultima), m = acha(it.media, p, ultima), w = acha(it.fraca, p, ultima);
        var s = f * 3 + m * 2 + w;
        if (s) achadas++;
        pontos += s;
      });
      // Busca curta precisa bater todas as palavras; longa, pelo menos 60% delas.
      var minimo = ps.length <= 2 ? ps.length : Math.ceil(ps.length * 0.6);
      return { it: it, pontos: achadas >= minimo ? pontos * (achadas / ps.length) : 0 };
    }).filter(function (r) { return r.pontos > 0; })
      .sort(function (a, b) { return b.pontos - a.pontos; });
  }

  function cartaoDuvida(d, aberta) {
    var aula = d.aula && aulaPorId[d.aula];
    var acoes = '';
    if (aula) acoes += '<a class="aj-btn aj-btn-verde aj-btn-sm" href="/treinamento#' + aula.id + '">Ver o passo a passo</a>';
    if (d.link) acoes += '<a class="aj-btn aj-btn-verde aj-btn-sm" href="' + U.esc(d.link.url) + '">' + U.esc(d.link.texto) + '</a>';
    return '<details class="sp-item"' + (aberta ? ' open' : '') + '><summary>' + U.esc(d.pergunta) + '</summary>' +
      '<div class="sp-resp"><p>' + U.md(d.resposta) + '</p>' + (acoes ? '<div class="sp-resp-acoes">' + acoes + '</div>' : '') + '</div></details>';
  }

  function cartaoAula(a) {
    return '<a class="sp-aula" href="/treinamento#' + a.id + '"><small>' + U.esc(modPorId[a.modulo].titulo) + '</small>' +
      U.esc(a.titulo) + '<span>' + U.esc(a.resumo) + '</span></a>';
  }

  function inicio() {
    status.textContent = '';
    var temas = A.modulos.map(function (m) {
      var n = A.aulas.filter(function (a) { return a.modulo === m.id; }).length;
      return '<button type="button" class="sp-tema" data-tema="' + m.id + '">' + U.esc(m.titulo) +
        '<span>' + n + (n === 1 ? ' aula' : ' aulas') + '</span></button>';
    }).join('');
    saida.innerHTML = '<h2 class="sp-titulo">Assuntos</h2><div class="sp-temas">' + temas + '</div>' +
      '<h2 class="sp-titulo">Dúvidas frequentes</h2>' + A.duvidas.map(function (d) { return cartaoDuvida(d, false); }).join('');
  }

  function porTema(id) {
    var m = modPorId[id];
    var duvidas = A.duvidas.filter(function (d) { return d.aula && aulaPorId[d.aula].modulo === id; });
    var aulas = A.aulas.filter(function (a) { return a.modulo === id; });
    status.innerHTML = 'Assunto: <strong>' + U.esc(m.titulo) + '</strong> · <a href="/suporte" id="sp-voltar">ver tudo</a>';
    saida.innerHTML = duvidas.map(function (d) { return cartaoDuvida(d, false); }).join('') +
      '<h2 class="sp-titulo">Aulas deste assunto</h2><div class="sp-aulas">' + aulas.map(cartaoAula).join('') + '</div>';
  }

  var ultimoRegistro = '';
  function mostrar(q) {
    limpar.classList.toggle('ver', !!q);
    if (!palavras(q).length) { inicio(); return; }

    var res = buscar(q);
    var duvidas = res.filter(function (r) { return r.it.tipo === 'duvida'; }).slice(0, 6);
    var aulas = res.filter(function (r) { return r.it.tipo === 'aula'; }).slice(0, 4);

    if (!duvidas.length && !aulas.length) {
      status.textContent = '';
      saida.innerHTML = '<div class="sp-vazio"><h2>Não achamos nada para "' + U.esc(q) + '"</h2>' +
        '<p>Tente outras palavras ou mande a sua dúvida para o suporte. Nossa equipe responde no WhatsApp.</p>' +
        '<a class="aj-btn aj-btn-laranja" data-whats="' + U.esc('Olá! Sou cliente e tenho uma dúvida: ' + q) + '" href="#" target="_blank" rel="noopener">Mandar a dúvida no WhatsApp</a></div>';
      U.ligarWhats(saida);
      registrar('suporte_sem_resultado', q);
      return;
    }

    status.textContent = duvidas.length + aulas.length === 1 ? '1 resultado' : (duvidas.length + aulas.length) + ' resultados';
    var html = duvidas.map(function (r, k) { return cartaoDuvida(r.it.ref, k === 0); }).join('');
    if (aulas.length) html += '<h2 class="sp-titulo">Aulas relacionadas</h2><div class="sp-aulas">' +
      aulas.map(function (r) { return cartaoAula(r.it.ref); }).join('') + '</div>';
    saida.innerHTML = html;
    registrar('suporte_busca', q);
  }

  // Registra o termo só depois que a pessoa para de digitar, para saber o que procuram.
  var tReg;
  function registrar(evento, q) {
    clearTimeout(tReg);
    tReg = setTimeout(function () {
      var chave = evento + '|' + normalizar(q);
      if (chave === ultimoRegistro) return;
      ultimoRegistro = chave;
      U.registrar(evento, { termo: normalizar(q).slice(0, 100) });
    }, 1500);
  }

  function atualizarUrl(q) {
    var url = q ? '/suporte?q=' + encodeURIComponent(q) : '/suporte';
    history.replaceState(null, '', url);
  }

  var tBusca;
  campo.addEventListener('input', function () {
    clearTimeout(tBusca);
    tBusca = setTimeout(function () { mostrar(campo.value); atualizarUrl(campo.value.trim()); }, 150);
  });
  limpar.addEventListener('click', function () { campo.value = ''; mostrar(''); atualizarUrl(''); campo.focus(); });

  document.getElementById('sp-sugestoes').addEventListener('click', function (e) {
    if (e.target.tagName !== 'BUTTON') return;
    campo.value = e.target.textContent; mostrar(campo.value); atualizarUrl(campo.value);
  });
  saida.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tema]');
    if (t) { porTema(t.getAttribute('data-tema')); status.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (e.target.id === 'sp-voltar') { e.preventDefault(); campo.value = ''; mostrar(''); }
  });

  // Dados estruturados de perguntas frequentes, para o Google.
  var ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: A.duvidas.map(function (d) {
      return { '@type': 'Question', name: d.pergunta, acceptedAnswer: { '@type': 'Answer', text: d.resposta.replace(/\*\*/g, '') } };
    })
  });
  document.head.appendChild(ld);

  var q = new URLSearchParams(location.search).get('q') || '';
  campo.value = q;
  mostrar(q);
})();
