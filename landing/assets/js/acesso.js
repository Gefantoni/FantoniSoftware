/*
 * Login do Treinamento e do Suporte.
 *
 * Carrega depois de ajuda-conteudo.js e ajuda-comum.js. Confere o acesso e só então
 * carrega o script da página (o endereço vem em data-pagina), já com as aulas e as
 * dúvidas filtradas pelo que o administrador liberou para esse cliente.
 *
 * Importante: isto controla o que cada cliente VÊ. Não é uma proteção do conteúdo:
 * os textos das aulas continuam em ajuda-conteudo.js, que é público.
 */
(function () {
  'use strict';

  var A = window.FS_AJUDA, U = window.FSAjuda;
  var CHAVE = 'fs_acesso_token';
  var script = document.currentScript;
  var pagina = script && script.getAttribute('data-pagina');
  var eTreinamento = /treinamento/.test(pagina || '');

  function token() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function guardar(t) { try { localStorage.setItem(CHAVE, t); } catch (e) {} }
  function esquecer() { try { localStorage.removeItem(CHAVE); } catch (e) {} }

  function chamar(metodo, corpo) {
    var opts = { method: metodo, headers: { 'Content-Type': 'application/json' } };
    if (token() && metodo === 'GET') opts.headers.Authorization = 'Bearer ' + token();
    if (corpo) opts.body = JSON.stringify(corpo);
    return fetch('/api/acesso', opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { d.status = r.status; return d; });
    });
  }

  function sair() { esquecer(); location.reload(); }

  // ── Tela de login ──────────────────────────────────────────
  function mostrarLogin(aviso) {
    var el = document.getElementById('fs-login');
    if (!el) {
      el = document.createElement('div');
      el.id = 'fs-login';
      el.className = 'fs-login';
      document.querySelector('main').insertAdjacentElement('beforebegin', el);
    }
    el.innerHTML =
      '<form class="fs-login-card" id="fs-form" novalidate>' +
        '<span class="aj-eyebrow">Área do cliente</span>' +
        '<h1>Entre para ver o <em>' + (eTreinamento ? 'treinamento' : 'suporte') + '</em></h1>' +
        '<p>Use o login e a senha que a Fantoni Software passou para você.</p>' +
        '<label class="fs-campo"><span>Login</span><input id="fs-login-in" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>' +
        '<label class="fs-campo"><span>Senha</span><span class="fs-senha"><input id="fs-senha-in" type="password" autocomplete="current-password" required>' +
        '<button type="button" id="fs-ver" aria-label="Mostrar a senha">Mostrar</button></span></label>' +
        '<p class="fs-erro" id="fs-erro" role="alert">' + U.esc(aviso || '') + '</p>' +
        '<button type="submit" class="aj-btn aj-btn-verde" id="fs-entrar">Entrar</button>' +
        '<p class="fs-ajuda">Ainda não tem acesso? <a data-whats="Olá! Sou cliente e preciso do meu acesso ao treinamento e suporte." href="#" target="_blank" rel="noopener">Chame no WhatsApp</a>.</p>' +
      '</form>';
    U.ligarWhats(el);

    var login = document.getElementById('fs-login-in'), senha = document.getElementById('fs-senha-in');
    var erro = document.getElementById('fs-erro'), botao = document.getElementById('fs-entrar');
    document.getElementById('fs-ver').addEventListener('click', function () {
      var mostrar = senha.type === 'password';
      senha.type = mostrar ? 'text' : 'password';
      this.textContent = mostrar ? 'Ocultar' : 'Mostrar';
    });
    document.getElementById('fs-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!login.value.trim() || !senha.value) { erro.textContent = 'Informe o login e a senha.'; return; }
      botao.disabled = true; botao.textContent = 'Entrando…'; erro.textContent = '';
      chamar('POST', { login: login.value, senha: senha.value }).then(function (d) {
        if (d.token) {
          guardar(d.token);
          // Administrador vai direto para o painel; cliente continua na página.
          if (d.usuario.papel === 'admin') location.href = '/admin';
          else location.reload();
          return;
        }
        erro.textContent = d.erro || 'Não foi possível entrar. Tente de novo.';
        botao.disabled = false; botao.textContent = 'Entrar'; senha.value = ''; senha.focus();
      }).catch(function () {
        erro.textContent = 'Sem conexão. Confira a internet e tente de novo.';
        botao.disabled = false; botao.textContent = 'Entrar';
      });
    });
    login.focus();
  }

  // ── Barra com o nome e o botão Sair ────────────────────────
  function barra(u) {
    var nav = document.querySelector('.aj-nav-inner');
    if (!nav) return;
    var cta = nav.querySelector('.aj-nav-cta');
    var box = document.createElement('div');
    box.className = 'fs-user';
    box.innerHTML = (u.papel === 'admin' ? '<a href="/admin">Painel admin</a>' : '') +
      '<b>' + U.esc(u.nome) + '</b><button type="button">Sair</button>';
    box.querySelector('button').addEventListener('click', sair);
    nav.insertBefore(box, cta);
  }

  // ── Filtro: só o que foi liberado ──────────────────────────
  function filtrar(u) {
    if (u.papel === 'admin') return; // admin enxerga tudo
    var ok = {};
    (u.aulas || []).forEach(function (id) { ok[id] = true; });
    A.aulas = A.aulas.filter(function (a) { return ok[a.id]; });
    // Dúvida ligada a uma aula não liberada some; dúvida geral continua.
    A.duvidas = A.duvidas.filter(function (d) { return !d.aula || ok[d.aula]; });
    var usados = {};
    A.aulas.forEach(function (a) { usados[a.modulo] = true; });
    A.modulos = A.modulos.filter(function (m) { return usados[m.id]; });

    // Atalhos de busca do suporte: some o que não existe mais para este cliente.
    var base = JSON.stringify([A.aulas, A.duvidas]).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    document.querySelectorAll('#sp-sugestoes button').forEach(function (b) {
      var t = b.textContent.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      var achou = t.split(' ').some(function (p) { return p.length > 3 && base.indexOf(p) !== -1; }) || base.indexOf(t) !== -1;
      if (!achou) b.remove();
    });
  }

  function semAulas() {
    document.querySelector('main').insertAdjacentHTML('beforebegin',
      '<div class="fs-vazio"><h1>Nenhum treinamento liberado ainda</h1>' +
      '<p>O seu acesso está ativo, mas ainda não tem aulas liberadas. Fale com a gente para liberar.</p>' +
      '<a class="aj-btn aj-btn-laranja" data-whats="Olá! Entrei no treinamento mas não tenho nenhuma aula liberada." href="#" target="_blank" rel="noopener">Chamar no WhatsApp</a></div>');
    U.ligarWhats(document.querySelector('.fs-vazio'));
  }

  function carregar(src) {
    var s = document.createElement('script');
    s.src = src;
    document.body.appendChild(s);
  }

  function liberar(u) {
    barra(u);
    filtrar(u);
    if (eTreinamento && !A.aulas.length) { semAulas(); return; }
    document.body.classList.add('fs-auth-ok');
    if (pagina) carregar(pagina);
  }

  // ── Início ─────────────────────────────────────────────────
  if (!token()) { mostrarLogin(); return; }
  chamar('GET').then(function (d) {
    if (d.usuario) { liberar(d.usuario); return; }
    if (d.status === 401) { esquecer(); mostrarLogin('Sua sessão terminou. Entre de novo.'); return; }
    mostrarLogin(d.erro || 'Não foi possível conferir o acesso. Tente de novo.');
  }).catch(function () { mostrarLogin('Sem conexão. Confira a internet e tente de novo.'); });
})();
