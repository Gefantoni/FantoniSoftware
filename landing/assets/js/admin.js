/* Painel admin: criar clientes e escolher quais aulas cada um vê. */
(function () {
  'use strict';

  var A = window.FS_AJUDA, U = window.FSAjuda, esc = U.esc;
  var CHAVE = 'fs_acesso_token';
  var $ = function (id) { return document.getElementById(id); };

  var clientes = [], editando = null; // editando = cliente aberto no formulário (null = novo)
  var token = (function () { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } })();

  // ── API ────────────────────────────────────────────────────
  function api(metodo, corpo, id) {
    return fetch('/api/admin' + (id ? '?id=' + encodeURIComponent(id) : ''), {
      method: metodo,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: corpo ? JSON.stringify(corpo) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.status === 401) { sairDaSessao(); throw new Error('sessao'); }
        if (!r.ok) throw new Error(d.erro || 'Não foi possível concluir. Tente de novo.');
        return d;
      });
    });
  }
  function sairDaSessao() {
    try { localStorage.removeItem(CHAVE); } catch (e) {}
    location.href = '/suporte';
  }
  $('ad-sair').addEventListener('click', sairDaSessao);

  // ── Lista ──────────────────────────────────────────────────
  var totalAulas = A.aulas.length;
  var idsAulas = {}; A.aulas.forEach(function (a) { idsAulas[a.id] = true; });

  function quando(iso) {
    if (!iso) return 'nunca entrou';
    var d = new Date(iso);
    return 'último acesso ' + d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  function desenharLista() {
    var q = $('ad-q').value.trim().toLowerCase();
    var vistos = clientes.filter(function (c) {
      return !q || c.nome.toLowerCase().indexOf(q) !== -1 || c.login.toLowerCase().indexOf(q) !== -1;
    });
    $('ad-status').textContent = clientes.length
      ? vistos.length + ' de ' + clientes.length + ' cliente' + (clientes.length > 1 ? 's' : '')
      : '';
    if (!vistos.length) {
      $('ad-lista').innerHTML = '<div class="ad-vazio">' + (clientes.length
        ? 'Nenhum cliente com essa busca.'
        : 'Nenhum cliente ainda. Clique em <b>+ Novo cliente</b> para criar o primeiro acesso.') + '</div>';
      return;
    }
    $('ad-lista').innerHTML = vistos.map(function (c) {
      var n = c.aulas.filter(function (id) { return idsAulas[id]; }).length;
      return '<div class="ad-card"><div><h3>' + esc(c.nome) +
        (c.ativo ? '' : ' <span class="ad-chip ad-chip-off">Desativado</span>') + '</h3>' +
        '<small>Login: ' + esc(c.login) + ' · ' + n + ' de ' + totalAulas + ' aulas liberadas · ' + quando(c.ultimo_acesso) + '</small>' +
        (c.obs ? '<small>' + esc(c.obs) + '</small>' : '') + '</div>' +
        '<button type="button" class="aj-btn aj-btn-contorno aj-btn-sm" data-editar="' + esc(c.id) + '">Editar</button></div>';
    }).join('');
  }
  $('ad-q').addEventListener('input', desenharLista);
  $('ad-lista').addEventListener('click', function (e) {
    var b = e.target.closest('[data-editar]');
    if (b) abrirForm(clientes.filter(function (c) { return c.id === b.getAttribute('data-editar'); })[0]);
  });

  function carregar() {
    $('ad-status').textContent = 'Carregando clientes…';
    return api('GET').then(function (d) { clientes = d.clientes || []; desenharLista(); })
      .catch(function (e) { if (e.message !== 'sessao') $('ad-status').textContent = e.message; });
  }

  // ── Permissões (módulos > aulas) ───────────────────────────
  function desenharPerm(marcadas) {
    var ok = {}; marcadas.forEach(function (id) { ok[id] = true; });
    $('f-perm').innerHTML = A.modulos.map(function (m) {
      var aulas = A.aulas.filter(function (a) { return a.modulo === m.id; });
      if (!aulas.length) return '';
      return '<div class="ad-mod" data-mod="' + esc(m.id) + '"><label><input type="checkbox" data-modulo="' + esc(m.id) + '"> ' +
        esc(m.titulo) + '<small></small></label><div class="ad-aulas">' +
        aulas.map(function (a) {
          return '<label><input type="checkbox" data-aula="' + esc(a.id) + '"' + (ok[a.id] ? ' checked' : '') + '> ' + esc(a.titulo) + '</label>';
        }).join('') + '</div></div>';
    }).join('');
    atualizarModulos();
  }
  function atualizarModulos() {
    document.querySelectorAll('#f-perm .ad-mod').forEach(function (box) {
      var aulas = box.querySelectorAll('[data-aula]'), n = 0;
      aulas.forEach(function (c) { if (c.checked) n++; });
      var m = box.querySelector('[data-modulo]');
      m.checked = n === aulas.length; m.indeterminate = n > 0 && n < aulas.length;
      box.querySelector('small').textContent = n + ' de ' + aulas.length;
    });
  }
  function marcadas() {
    return Array.prototype.map.call(document.querySelectorAll('#f-perm [data-aula]:checked'), function (c) { return c.getAttribute('data-aula'); });
  }
  $('f-perm').addEventListener('change', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-modulo')) {
      t.closest('.ad-mod').querySelectorAll('[data-aula]').forEach(function (c) { c.checked = t.checked; });
    }
    atualizarModulos();
  });
  $('f-todas').addEventListener('click', function () { desenharPerm(A.aulas.map(function (a) { return a.id; })); });
  $('f-nenhuma').addEventListener('click', function () { desenharPerm([]); });
  $('f-copiar').addEventListener('change', function () {
    var c = clientes.filter(function (x) { return x.id === $('f-copiar').value; })[0];
    if (c) desenharPerm(c.aulas);
    $('f-copiar').value = '';
  });

  // ── Formulário ─────────────────────────────────────────────
  function gerarSenha() {
    var letras = 'abcdefghjkmnpqrstuvwxyz23456789', s = '', buf = new Uint32Array(8);
    crypto.getRandomValues(buf);
    for (var i = 0; i < buf.length; i++) s += letras[buf[i] % letras.length];
    return s;
  }

  function abrirForm(c) {
    editando = c || null;
    $('f-erro').textContent = '';
    $('ad-form-titulo').textContent = c ? 'Editar cliente' : 'Novo cliente';
    $('f-nome').value = c ? c.nome : '';
    $('f-login').value = c ? c.login : '';
    $('f-login').readOnly = !!c;
    $('f-senha').value = c ? '' : gerarSenha();
    $('f-senha').placeholder = c ? 'Deixe em branco para manter a atual' : '';
    $('f-senha-rotulo').textContent = c ? 'Nova senha (opcional)' : 'Senha';
    $('f-gerar').textContent = 'Gerar senha';
    $('f-senha-dica').textContent = c
      ? 'Preencha só se o cliente esqueceu a senha. Ao salvar, a senha antiga deixa de valer.'
      : 'Mínimo de 6 caracteres. Você passa o login e a senha para o cliente.';
    $('f-obs').value = c ? c.obs : '';
    $('f-ativo').checked = c ? c.ativo : true;
    $('f-ativo-box').hidden = !c;
    $('f-excluir').hidden = !c;
    $('f-salvar').disabled = false; $('f-salvar').textContent = 'Salvar';
    var outros = clientes.filter(function (x) { return !c || x.id !== c.id; });
    $('f-copiar-box').hidden = !outros.length;
    $('f-copiar').innerHTML = '<option value="">escolha…</option>' + outros.map(function (x) {
      return '<option value="' + esc(x.id) + '">' + esc(x.nome) + '</option>';
    }).join('');
    desenharPerm(c ? c.aulas : []);
    $('ad-fundo').hidden = false;
    document.body.style.overflow = 'hidden';
    (c ? $('f-obs') : $('f-nome')).focus();
  }
  function fecharForm() { $('ad-fundo').hidden = true; document.body.style.overflow = ''; }

  $('ad-novo').addEventListener('click', function () { abrirForm(null); });
  $('f-gerar').addEventListener('click', function () { $('f-senha').value = gerarSenha(); });
  $('f-cancelar').addEventListener('click', fecharForm);
  $('ad-fechar').addEventListener('click', fecharForm);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('ad-fundo').hidden) fecharForm(); });

  $('ad-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var erro = $('f-erro'), botao = $('f-salvar');
    erro.textContent = '';
    var nome = $('f-nome').value.trim(), login = $('f-login').value.trim().toLowerCase(), senha = $('f-senha').value;
    if (nome.length < 2) { erro.textContent = 'Informe o nome do cliente.'; return; }
    if (!editando && !/^[a-z0-9@._-]{3,60}$/.test(login)) { erro.textContent = 'O login deve ter de 3 a 60 caracteres: letras, números, ponto, traço, @ ou _ (sem espaços).'; return; }
    if ((!editando || senha) && senha.length < 6) { erro.textContent = 'A senha precisa ter pelo menos 6 caracteres.'; return; }

    var corpo = { nome: nome, obs: $('f-obs').value.trim(), aulas: marcadas() };
    var pedido;
    if (editando) {
      corpo.ativo = $('f-ativo').checked;
      if (senha) corpo.senha = senha;
      pedido = api('PATCH', corpo, editando.id);
    } else {
      corpo.login = login; corpo.senha = senha;
      pedido = api('POST', corpo);
    }
    botao.disabled = true; botao.textContent = 'Salvando…';
    pedido.then(function (d) {
      var novo = !editando, c = d.cliente;
      fecharForm();
      return carregar().then(function () {
        if (novo || senha) resumo(c, senha, novo);
      });
    }).catch(function (e2) {
      if (e2.message === 'sessao') return;
      erro.textContent = e2.message; botao.disabled = false; botao.textContent = 'Salvar';
    });
  });

  $('f-excluir').addEventListener('click', function () {
    if (!editando) return;
    if (!confirm('Excluir o cliente "' + editando.nome + '"? Ele perde o acesso e isso não pode ser desfeito.\n\nSe só quer bloquear o login, desmarque "Acesso ativo".')) return;
    api('DELETE', null, editando.id).then(function () { fecharForm(); return carregar(); })
      .catch(function (e) { if (e.message !== 'sessao') $('f-erro').textContent = e.message; });
  });

  // ── Resumo para copiar e enviar ao cliente ─────────────────
  function resumo(c, senha, novo) {
    var texto = 'Acesso ao treinamento e suporte da Fantoni Software\n' +
      'Endereço: ' + location.origin + '/suporte\n' +
      'Login: ' + c.login + '\nSenha: ' + senha;
    $('ad-resumo-titulo').textContent = novo ? 'Acesso criado' : 'Senha alterada';
    $('ad-resumo').textContent = texto;
    $('ad-copiar-resumo').textContent = 'Copiar';
    $('ad-resumo-fundo').hidden = false;
  }
  $('ad-copiar-resumo').addEventListener('click', function () {
    var b = this, t = $('ad-resumo').textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Copiado ✓'; })
      .catch(function () { var r = document.createRange(); r.selectNodeContents($('ad-resumo')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selecionado: Ctrl+C'; });
  });
  $('ad-resumo-ok').addEventListener('click', function () { $('ad-resumo-fundo').hidden = true; $('ad-resumo').textContent = ''; });

  // ── Início: só entra quem tem sessão de administrador ──────
  if (!token) { location.replace('/suporte'); return; }
  fetch('/api/acesso', { headers: { Authorization: 'Bearer ' + token } })
    .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
    .then(function (r) {
      if (!r.ok || !r.d.usuario || r.d.usuario.papel !== 'admin') { location.replace('/suporte'); return; }
      $('ad-carregando').hidden = true;
      $('ad-main').hidden = false;
      carregar();
    })
    .catch(function () { $('ad-carregando').textContent = 'Sem conexão. Confira a internet e recarregue a página.'; });
})();
