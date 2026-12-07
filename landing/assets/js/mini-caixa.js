/* Mini caixa da home: demonstração que o visitante opera, desenhada igual à tela
   "Negociação" do Caixa do PDV+ (prints em assets/treinamento/pdvmais/originais).
   Venda por grupos, busca, quantidade (1x), grade ou lista, menu do item (desconto,
   quantidade, complementos, observação, deletar), menu do caixa, pagamento em várias
   formas (D, C, N, P), troco e finalização com nota. Atalhos: F9, F6, Enter, D, C, N, P.
   Sem biblioteca. Monta em [data-mini-caixa]. */
(function () {
  'use strict';
  var root = document.querySelector('[data-mini-caixa]');
  if (!root) return;

  // ---------- Desenhos dos produtos (no lugar das fotos do cadastro) ----------
  var L = '#ff6a3d', LC = '#ff9f7a', LS = '#ffd3b5', V = '#12c9a8', R = '#2a1b5e', LI = '#d2cce6';
  var ICON = {
    burger: '<path d="M8 21c0-8 7-13 16-13s16 5 16 13z" fill="' + LC + '"/><circle cx="18" cy="14" r="1.2" fill="#fff"/><circle cx="25" cy="12" r="1.2" fill="#fff"/><circle cx="31" cy="16" r="1.2" fill="#fff"/><rect x="6" y="23" width="36" height="4" rx="2" fill="' + V + '"/><rect x="7" y="28" width="34" height="6" rx="3" fill="' + R + '"/><path d="M8 36h32v2a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="' + LC + '"/>',
    hotdog: '<rect x="5" y="20" width="38" height="15" rx="7.5" fill="' + LC + '"/><rect x="3" y="22" width="42" height="7" rx="3.5" fill="' + L + '"/><path d="M9 25.5l4-2 4 2 4-2 4 2 4-2 4 2 4-2" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    pizza: '<path d="M24 43 5 12a28 28 0 0 1 38 0z" fill="' + LS + '"/><path d="M5 12a28 28 0 0 1 38 0l-2.6 4.2a23 23 0 0 0-32.8 0z" fill="' + LC + '"/><circle cx="19" cy="21" r="3.2" fill="' + L + '"/><circle cx="29" cy="24" r="3.2" fill="' + L + '"/><circle cx="23" cy="32" r="2.8" fill="' + L + '"/>',
    fritas: '<rect x="14" y="9" width="4" height="18" rx="2" fill="' + LS + '"/><rect x="20" y="6" width="4" height="20" rx="2" fill="' + LS + '"/><rect x="26" y="8" width="4" height="19" rx="2" fill="' + LS + '"/><rect x="31" y="11" width="4" height="16" rx="2" fill="' + LS + '"/><path d="M11 22h26l-3 20H14z" fill="' + L + '"/><path d="M19 30h10" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
    aneis: '<circle cx="18" cy="27" r="9" fill="none" stroke="' + LC + '" stroke-width="5"/><circle cx="30" cy="21" r="9" fill="none" stroke="' + L + '" stroke-width="5"/>',
    chopp: '<path d="M33 18h4a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-4" stroke="' + LC + '" stroke-width="4" fill="none"/><rect x="10" y="12" width="23" height="30" rx="4" fill="' + LC + '"/><path d="M9 15a6 6 0 0 1 6-8h13a6 6 0 0 1 6 8z" fill="#fff" stroke="' + LI + '" stroke-width="1.5"/><path d="M16 20v16M22 20v16M28 20v16" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>',
    longneck: '<path d="M21 4h6v8l4 6v24a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2V18l4-6z" fill="' + V + '"/><rect x="21" y="3" width="6" height="3" rx="1" fill="' + R + '"/><rect x="17" y="26" width="14" height="9" fill="#fff"/>',
    lata: '<rect x="14" y="8" width="20" height="34" rx="4" fill="' + L + '"/><rect x="15" y="5" width="18" height="5" rx="2.5" fill="' + LI + '"/><path d="M14 26c4-3 8 3 12 0s6-3 8 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
    agua: '<path d="M20 4h8v6l4 6v26a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V16l4-6z" fill="' + LI + '"/><rect x="20" y="2" width="8" height="4" rx="1.5" fill="' + V + '"/><path d="M17 28h14" stroke="#fff" stroke-width="2"/><path d="M24 31c-2 3-2 5 0 6 2-1 2-3 0-6z" fill="' + V + '"/>',
    suco: '<path d="M30 4 27 14" stroke="' + R + '" stroke-width="2.4" stroke-linecap="round"/><path d="M12 12h24l-3 30H15z" fill="' + LC + '"/><path d="M13.4 22h21.2" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="34" cy="13" r="5" fill="' + V + '"/>'
  };
  function svgIcon(k) { return '<svg viewBox="0 0 48 48" aria-hidden="true">' + ICON[k] + '</svg>'; }

  // Ícones da interface, no traço do PDV+
  function ico(d, w) { return '<svg width="' + (w || 20) + '" height="' + (w || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var I = {
    back: ico('<path d="M19 12H5M11 18l-6-6 6-6"/>'),
    menu: ico('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    lupa: ico('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>', 20),
    check: ico('<path d="M20 6 9 17l-5-5"/>', 14),
    grade: ico('<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>', 15),
    lista: ico('<path d="M5 7h14M5 12h14M5 17h14"/>', 15),
    fechar: ico('<path d="M18 6 6 18M6 6l12 12"/>', 20),
    menos: ico('<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>', 20),
    tag: ico('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.3"/>', 16),
    dinheiro: ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 8.5v7M14 10h-3a1.3 1.3 0 0 0 0 2.6h2a1.3 1.3 0 0 1 0 2.6h-3"/>', 22),
    cartao: ico('<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19"/>', 22),
    crediario: ico('<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M6 9.5v5M9.5 9.5v5M13 9.5v5M16.5 9.5v5"/>', 22),
    pix: '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.6 15.3 6 12 9.3 8.7 6zM6 8.7 9.3 12 6 15.3 2.6 12zM18 8.7 21.4 12 18 15.3 14.7 12zM12 14.7l3.3 3.3-3.3 3.4L8.7 18z"/></svg>',
    ok: ico('<path d="M20 6 9 17l-5-5"/>', 34)
  };

  // ---------- Dados da demonstração ----------
  var PRODUTOS = [
    { id: 'burger', nome: 'Hambúrguer duplo', preco: 20, grupo: 'comidas', comps: [['Bacon', 4], ['Cheddar', 3], ['Ovo', 2], ['Cebola caramelizada', 2]] },
    { id: 'hotdog', nome: 'Cachorro-quente', preco: 14, grupo: 'comidas', comps: [['Bacon', 4], ['Purê', 2], ['Batata palha', 1]] },
    { id: 'pizza', nome: 'Pizza de calabresa', preco: 41, grupo: 'comidas', comps: [['Borda recheada', 8]] },
    { id: 'fritas', nome: 'Porção de fritas', preco: 15, grupo: 'comidas', comps: [['Cheddar e bacon', 6]] },
    { id: 'aneis', nome: 'Anéis de cebola', preco: 17, grupo: 'comidas', comps: [] },
    { id: 'chopp', nome: 'Chopp 300 ml', preco: 9, grupo: 'bebidas', comps: [] },
    { id: 'longneck', nome: 'Cerveja long neck', preco: 8, grupo: 'bebidas', comps: [] },
    { id: 'lata', nome: 'Refrigerante lata 350 ml', preco: 6, grupo: 'bebidas', comps: [] },
    { id: 'agua', nome: 'Água sem gás 500 ml', preco: 4, grupo: 'bebidas', comps: [] },
    { id: 'suco', nome: 'Suco natural 400 ml', preco: 9, grupo: 'bebidas', comps: [['Com leite', 2]] }
  ];
  var byId = {}; PRODUTOS.forEach(function (p) { byId[p.id] = p; });
  var GRUPOS = [{ id: 'todos', nome: 'Todos' }, { id: 'bebidas', nome: 'Bebidas' }, { id: 'comidas', nome: 'Comidas' }];
  var MULT = [1, 2, 3, 5, 10];
  var FORMAS = { D: 'Dinheiro', C: 'Cartão', N: 'Crediário', P: 'Pix' };

  var S = {
    grupo: 'todos', busca: null, mult: 1, modo: 'grade',
    cart: [], seq: 0, descVenda: null,
    view: 'venda', pop: null, dialog: null, drawer: false,
    pgtos: [], final: null, interagiu: false
  };

  // ---------- Contas ----------
  var BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  function rs(v) { return BRL.format(Math.round(v * 100) / 100).replace(/ /g, ' '); }
  function brl(v) { return '<span class="mc-money">' + rs(v) + '</span>'; }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function up(t) { return esc(t).toLocaleUpperCase('pt-BR'); }
  function compPreco(p, n) { for (var i = 0; i < p.comps.length; i++) if (p.comps[i][0] === n) return p.comps[i][1]; return 0; }
  function unit(it) { var p = byId[it.pid]; return p.preco + it.comps.reduce(function (s, n) { return s + compPreco(p, n); }, 0); }
  function bruto(it) { return unit(it) * it.qtd; }
  function descValor(d, base) { if (!d) return 0; return Math.min(base, d.tipo === 'pct' ? base * d.v / 100 : d.v); }
  function liquido(it) { var b = bruto(it); return b - descValor(it.desc, b); }
  function subtotal() { return S.cart.reduce(function (s, it) { return s + liquido(it); }, 0); }
  function descVendaValor() { return descValor(S.descVenda, subtotal()); }
  function total() { return Math.round((subtotal() - descVendaValor()) * 100) / 100; }
  function qtdProduto(pid) { return S.cart.reduce(function (s, it) { return s + (it.pid === pid ? it.qtd : 0); }, 0); }
  function item(uid) { for (var i = 0; i < S.cart.length; i++) if (S.cart[i].uid === uid) return S.cart[i]; return null; }
  function pago() { return S.pgtos.reduce(function (s, p) { return s + p.valor; }, 0); }
  function falta() { return Math.max(0, Math.round((total() - pago()) * 100) / 100); }
  function troco() { return Math.max(0, Math.round((pago() - total()) * 100) / 100); }
  function num(t) { var v = parseFloat(String(t).replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(v) ? 0 : v; }

  function track(acao) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'demo_caixa', demo_acao: acao });
  }
  function interagiu() { if (!S.interagiu) { S.interagiu = true; track('primeira_interacao'); } }

  // ---------- Telas ----------
  function render() {
    var h = '<div class="mc-win">';
    if (S.view === 'venda') h += telaVenda();
    else if (S.view === 'pagamento') h += telaPagamento();
    else h += telaFinal();
    if (S.pop) h += popItem();
    if (S.drawer) h += gaveta();
    if (S.dialog) h += dialogo();
    h += '</div>';
    root.innerHTML = h;
    var foco = root.querySelector('[data-autofocus]');
    if (foco) { foco.focus(); if (foco.select) foco.select(); }
  }

  function topo(titulo, extra) {
    return '<div class="mc-top">' +
      (S.view === 'venda' ? '<span class="mc-top-ico" aria-hidden="true">' + I.back + '</span>'
        : '<button class="mc-top-ico" data-act="voltar" aria-label="Voltar para a venda">' + I.back + '</button>') +
      '<span class="mc-top-title">' + titulo + '</span><span class="mc-demo">Demonstração</span>' + (extra || '') + '</div>';
  }

  function telaVenda() {
    var chips = GRUPOS.map(function (g) {
      var on = g.id === S.grupo;
      return '<button class="mc-chip' + (on ? ' is-on' : '') + '" data-act="grupo" data-id="' + g.id + '" aria-pressed="' + on + '">' + (on ? I.check : '') + esc(g.nome) + '</button>';
    }).join('');

    var termo = (S.busca || '').trim().toLowerCase();
    var lista = PRODUTOS.filter(function (p) {
      return (S.grupo === 'todos' || p.grupo === S.grupo) && (!termo || p.nome.toLowerCase().indexOf(termo) > -1);
    });
    var prods = lista.length ? lista.map(function (p) {
      var q = qtdProduto(p.id);
      return '<button class="mc-prod" data-act="add" data-id="' + p.id + '" aria-label="Adicionar ' + esc(p.nome) + '">' +
        '<span class="mc-prod-img">' + svgIcon(p.id) + (q ? '<span class="mc-badge">' + q + '</span>' : '') + '</span>' +
        '<span class="mc-prod-nome">' + up(p.nome) + '</span><span class="mc-prod-preco">' + rs(p.preco) + ' <small>UN</small></span></button>';
    }).join('') : '<div class="mc-vazio">Nenhum produto encontrado.</div>';

    var barra = S.busca !== null
      ? '<form class="mc-busca" data-form="busca" role="search"><span class="mc-busca-ico">' + I.lupa + '</span><input name="q" value="' + esc(S.busca) + '" placeholder="Buscar produto" aria-label="Buscar produto" autocomplete="off" data-autofocus><button type="button" data-act="fechar-busca" aria-label="Fechar busca">' + I.fechar + '</button></form>'
      : '<button class="mc-ico-btn" data-act="abrir-busca" aria-label="Buscar produto">' + I.lupa + '</button>';

    var itens = S.cart.length ? S.cart.map(linhaItem).join('') : '<div class="mc-noitems">Toque nos produtos para lançar a venda</div>';
    var desc = descVendaValor();
    return topo('Negociação', '<button class="mc-top-ico mc-top-menu" data-act="menu" aria-label="Abrir o menu do caixa">' + I.menu + '</button>') +
      '<div class="mc-body"><div class="mc-left">' +
      '<div class="mc-tools">' + barra +
      '<span class="mc-tools-dir"><button class="mc-mult" data-act="mult" aria-label="Quantidade por toque: ' + S.mult + '">' + S.mult + 'x</button>' +
      '<span class="mc-modo" role="group" aria-label="Exibição dos produtos">' +
      '<button class="' + (S.modo === 'grade' ? 'is-on' : '') + '" data-act="modo" data-m="grade" aria-label="Grade" aria-pressed="' + (S.modo === 'grade') + '">' + (S.modo === 'grade' ? I.check : '') + I.grade + '</button>' +
      '<button class="' + (S.modo === 'lista' ? 'is-on' : '') + '" data-act="modo" data-m="lista" aria-label="Lista" aria-pressed="' + (S.modo === 'lista') + '">' + (S.modo === 'lista' ? I.check : '') + I.lista + '</button>' +
      '</span></span></div>' +
      '<div class="mc-chips">' + chips + '</div>' +
      '<div class="mc-prods mc-' + S.modo + '">' + prods + '</div></div>' +
      '<div class="mc-right"><div class="mc-card mc-resumo"><div class="mc-card-tit">Itens vendidos</div><div class="mc-items">' + itens + '</div>' +
      '<div class="mc-totais"><div class="mc-linha"><span>Subtotal</span>' + brl(subtotal()) + '</div>' +
      '<div class="mc-linha"><span>Desconto na venda</span><span>- ' + brl(desc) + '</span></div>' +
      '<div class="mc-linha mc-total"><span>Total</span>' + brl(total()) + '</div></div></div>' +
      '<button class="mc-verde" data-act="pagar"' + (S.cart.length ? '' : ' disabled') + '>F9 - Pagamento</button></div></div>';
  }

  function detalhes(it) {
    var p = byId[it.pid], d = it.qtd + ' UN x ' + rs(p.preco);
    it.comps.forEach(function (n) { d += '<br>+ ' + esc(n) + ' ' + rs(compPreco(p, n)); });
    if (it.obs) d += '<br>Obs.: ' + esc(it.obs);
    if (it.desc) d += '<br><span class="mc-desc">Desconto ' + (it.desc.tipo === 'pct' ? it.desc.v + '%' : rs(it.desc.v)) + '</span>';
    return d;
  }
  function linhaItem(it) {
    var on = S.pop && S.pop.uid === it.uid;
    return '<button class="mc-item' + (on ? ' is-on' : '') + '" data-act="item" data-uid="' + it.uid + '" aria-label="Opções de ' + esc(byId[it.pid].nome) + '">' +
      '<span class="mc-item-nome">' + up(byId[it.pid].nome) + '</span>' + '<span class="mc-item-total">' + brl(liquido(it)) + '</span>' +
      '<span class="mc-item-det">' + detalhes(it) + '</span></button>';
  }

  function telaPagamento() {
    var itens = S.cart.map(function (it) {
      return '<div class="mc-item mc-item-fixo"><span class="mc-item-nome">' + up(byId[it.pid].nome) + '</span><span class="mc-item-total">' + brl(liquido(it)) + '</span><span class="mc-item-det">' + detalhes(it) + '</span></div>';
    }).join('');
    var pg = S.pgtos.map(function (p, i) {
      return '<div class="mc-pgto"><span>' + p.forma + '</span>' + brl(p.valor) +
        '<button data-act="rm-pgto" data-i="' + i + '" aria-label="Remover ' + p.forma + '">' + I.menos + '</button></div>';
    }).join('') || '<div class="mc-pgto-vazio">Escolha a forma de pagamento abaixo.<br>Dá para juntar mais de uma.</div>';
    var t = troco(), f = falta();
    var formas = Object.keys(FORMAS).map(function (k) {
      var icone = { D: I.dinheiro, C: I.cartao, N: I.crediario, P: I.pix }[k];
      return '<button class="mc-forma" data-act="forma" data-k="' + k + '"' + (f > 0 ? '' : ' disabled') + '>' + icone + '<span>' + k + ' - ' + FORMAS[k] + '</span></button>';
    }).join('');
    var desc = descVendaValor();
    return topo('Pagamento', '<button class="mc-f6" data-act="desc-venda">' + I.tag + 'F6 - Desconto na venda</button>') +
      '<div class="mc-pay"><div class="mc-card mc-resumo"><div class="mc-card-tit">Itens vendidos</div><div class="mc-items">' + itens + '</div>' +
      '<div class="mc-totais"><div class="mc-linha"><span>Subtotal</span>' + brl(subtotal()) + '</div>' +
      '<div class="mc-linha"><span>Desconto na venda</span><span>- ' + brl(desc) + '</span></div>' +
      '<div class="mc-linha mc-total"><span>Total</span>' + brl(total()) + '</div></div></div>' +
      '<div class="mc-pay-dir"><div class="mc-card mc-pgtos"><div class="mc-pgto-lista">' + pg + '</div>' +
      '<div class="mc-totais"><div class="mc-linha"><span>Total pago</span><strong>' + brl(pago()) + '</strong></div>' +
      (t > 0 ? '<div class="mc-linha mc-troco"><span>Troco</span><strong>' + brl(t) + '</strong></div>'
             : '<div class="mc-linha"><span>Falta pagar</span><strong>' + brl(f) + '</strong></div>') + '</div></div>' +
      '<div class="mc-formas">' + formas + '</div>' +
      '<button class="mc-verde" data-act="finalizar"' + (f === 0 && total() > 0 ? '' : ' disabled') + '>Enter ou F9 - Finalizar</button></div></div>';
  }

  function telaFinal() {
    var f = S.final;
    if (f.etapa < 2) {
      return topo('Pagamento') + '<div class="mc-final" role="status" aria-live="polite"><div class="mc-spin"></div>' +
        '<div class="mc-step-txt">' + (f.etapa === 0 ? 'Finalizando negociação…' : 'Emitindo NFC-e…') + '</div>' +
        '<div class="mc-steps"><span class="' + (f.etapa > 0 ? 'is-done' : '') + '">' + (f.etapa > 0 ? '✓ ' : '') + 'Venda registrada</span>' +
        '<span>Nota enviada para a SEFAZ</span></div></div>';
    }
    return topo('Venda concluída') + '<div class="mc-final" role="status" aria-live="polite"><div class="mc-ok">' + I.ok + '</div>' +
      '<h3>Venda concluída</h3><div class="mc-final-det">' + brl(f.valor) + ' recebidos · NFC-e emitida' +
      (f.troco > 0 ? '<br>Troco: <strong>' + rs(f.troco) + '</strong>' : '') + '</div>' +
      '<div class="mc-final-det">Viu como é rápido? No seu caixa é assim todo dia.</div>' +
      '<div class="mc-final-actions"><button class="mc-verde" data-act="cta-teste">Testar 7 dias grátis</button>' +
      '<button class="mc-sec" data-act="nova">Nova venda</button></div></div>';
  }

  // Menu do item, aberto ao lado do item (como no PDV+)
  function popItem() {
    var el = root.querySelector('.mc-item[data-uid="' + S.pop.uid + '"]');
    var top = S.pop.top || 60;
    return '<div class="mc-pop-bg" data-act="fechar-pop"></div><div class="mc-pop" role="menu" style="top:' + top + 'px">' +
      '<button role="menuitem" data-act="opcao" data-o="desc">Desconto</button>' +
      '<button role="menuitem" data-act="opcao" data-o="qtd">Quantidade</button>' +
      '<button role="menuitem" data-act="opcao" data-o="comps">Complementos</button>' +
      '<button role="menuitem" data-act="opcao" data-o="obs">Observação</button>' +
      '<button role="menuitem" class="is-danger" data-act="deletar">Deletar item</button></div>';
  }

  // Menu do caixa (≡), como a gaveta lateral do PDV+
  function gaveta() {
    var dis = function (t) { return '<span class="mc-gav-off">' + t + '</span>'; };
    return '<div class="mc-gav-bg" data-act="fechar-menu"></div><div class="mc-gav" role="dialog" aria-label="Menu do caixa">' +
      '<div class="mc-gav-head"><strong>Menu</strong><button data-act="fechar-menu" aria-label="Fechar o menu">' + I.fechar + '</button></div>' +
      '<div class="mc-gav-sec">Negociação</div>' +
      dis('Buscar negociações') + dis('Últimas negociações') +
      '<button data-act="cancelar-op"' + (S.cart.length ? '' : ' disabled') + '>Cancelar operação</button>' +
      '<div class="mc-gav-sep"></div>' +
      '<button data-act="desc-venda"' + (S.cart.length ? '' : ' disabled') + '>Desconto na venda <small>' + (S.descVenda ? (S.descVenda.tipo === 'pct' ? S.descVenda.v + '%' : rs(S.descVenda.v)) : '0,00%') + '</small></button>' +
      dis('Observação') + dis('Recebimentos') +
      '<div class="mc-gav-sec">Outras operações</div>' +
      dis('Sangria') + dis('Suprimento') + dis('Totais em caixa') + '</div>';
  }

  // Diálogos no estilo do PDV+: título, conteúdo e botões em texto (CANCELAR / CONFIRMAR)
  function dialogo() {
    var d = S.dialog, corpo = '', titulo = '', ok = 'Confirmar', form = 'dlg';
    if (d.tipo === 'desc-venda' || d.tipo === 'desc') {
      var atual = d.tipo === 'desc-venda' ? S.descVenda : item(d.uid).desc;
      titulo = d.tipo === 'desc-venda' ? 'Desconto na venda' : 'Desconto';
      var ops = [['pct', 5], ['pct', 10], ['pct', 15], ['valor', 2], ['valor', 5]];
      corpo = '<div class="mc-opts">' + ops.map(function (o) {
        var on = atual && atual.tipo === o[0] && atual.v === o[1];
        return '<button type="button" class="' + (on ? 'is-on' : '') + '" data-act="aplicar-desc" data-t="' + o[0] + '" data-v="' + o[1] + '">' + (o[0] === 'pct' ? o[1] + '%' : rs(o[1])) + '</button>';
      }).join('') + '<button type="button" data-act="aplicar-desc" data-t="" data-v="0">Sem desconto</button></div>';
      ok = null;
    } else if (d.tipo === 'qtd') {
      var it = item(d.uid);
      titulo = 'Quantidade';
      corpo = '<div class="mc-campo"><label>Quantidade</label><div class="mc-stepper"><button type="button" data-act="qtd" data-d="-1" aria-label="Diminuir">−</button><span>' + it.qtd + '</span><button type="button" data-act="qtd" data-d="1" aria-label="Aumentar">+</button></div></div>';
      ok = 'Ok';
    } else if (d.tipo === 'comps') {
      var ic = item(d.uid), p = byId[ic.pid];
      titulo = 'Complementos';
      corpo = p.comps.length ? p.comps.map(function (c) {
        var on = ic.comps.indexOf(c[0]) > -1;
        return '<button type="button" class="mc-comp' + (on ? ' is-on' : '') + '" data-act="comp" data-n="' + esc(c[0]) + '" aria-pressed="' + on + '"><span class="mc-box">' + (on ? I.check : '') + '</span>' + esc(c[0]) + '<span class="mc-money">+ ' + rs(c[1]) + '</span></button>';
      }).join('') : '<p class="mc-note">Este produto não tem complementos. No sistema você cria os seus, como bacon, borda recheada ou ponto da carne.</p>';
      ok = 'Ok';
    } else if (d.tipo === 'obs') {
      titulo = 'Observação';
      corpo = '<div class="mc-campo"><label for="mc-obs">Observação</label><textarea id="mc-obs" name="obs" maxlength="60" placeholder="Ex.: sem cebola, bem passado" data-autofocus>' + esc(item(d.uid).obs) + '</textarea></div>';
      ok = 'Salvar';
    } else if (d.tipo === 'forma') {
      titulo = FORMAS[d.k];
      var f = falta();
      corpo = '<div class="mc-campo"><label for="mc-valor">' + (d.k === 'D' ? 'Valor recebido' : 'Valor') + '</label><input id="mc-valor" name="valor" inputmode="decimal" value="' + rs(f) + '" data-autofocus></div>';
      if (d.k === 'D') {
        var notas = [Math.ceil(f / 10) * 10, Math.ceil(f / 50) * 50, 100].filter(function (v, i, a) { return v > f && a.indexOf(v) === i; });
        if (notas.length) corpo += '<div class="mc-opts">' + notas.map(function (v) { return '<button type="button" data-act="nota" data-v="' + v + '">' + rs(v) + '</button>'; }).join('') + '</div><p class="mc-note">Recebeu a mais? O troco aparece na hora.</p>';
      } else if (d.k === 'N') {
        corpo += '<p class="mc-note">No sistema, o crediário fica na conta do cliente e entra no contas a receber.</p>';
      } else if (d.k === 'P') {
        corpo += '<p class="mc-note">No sistema, o QR Code do Pix aparece na tela para o cliente pagar.</p>';
      }
      ok = 'Adicionar';
    }
    var anim = S.dialogNovo ? ' mc-anim' : '';
    S.dialogNovo = false;
    return '<div class="mc-dlg-bg' + anim + '" data-act="fechar-dlg"><form class="mc-dlg' + anim + '" data-form="' + form + '" role="dialog" aria-modal="true" aria-label="' + esc(titulo) + '">' +
      '<div class="mc-dlg-tit">' + esc(titulo) + '</div>' + corpo +
      '<div class="mc-dlg-acoes"><button type="button" data-act="fechar-dlg">Cancelar</button>' + (ok ? '<button type="submit" class="mc-dlg-ok">' + ok + '</button>' : '') + '</div></form></div>';
  }

  // ---------- Ações ----------
  function abrirPagamento() { if (!S.cart.length) return; S.view = 'pagamento'; S.pgtos = []; S.pop = null; S.drawer = false; track('abrir_pagamento'); }
  function abrirDialogo(d) { S.dialog = d; S.dialogNovo = true; }
  function addPgto(k, valor) {
    valor = Math.round(valor * 100) / 100;
    if (valor <= 0) return;
    // Só o dinheiro pode passar do total (vira troco)
    if (k !== 'D') valor = Math.min(valor, falta());
    if (valor <= 0) return;
    S.pgtos.push({ forma: FORMAS[k], valor: valor });
    track('forma_' + FORMAS[k].toLowerCase());
  }
  function finalizar() {
    if (falta() > 0 || total() <= 0) return;
    S.final = { etapa: 0, valor: total(), troco: troco() };
    S.view = 'final'; render(); track('finalizar');
    setTimeout(function () { S.final.etapa = 1; render(); }, 550);
    setTimeout(function () {
      S.cart = []; S.descVenda = null; S.pgtos = [];
      S.final.etapa = 2; render(); track('venda_concluida');
    }, 1250);
  }

  root.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el || !root.contains(el)) return;
    var a = el.getAttribute('data-act');
    if (a === 'fechar-dlg' && el.classList.contains('mc-dlg-bg') && e.target !== el) return;
    interagiu();
    switch (a) {
      case 'grupo': S.grupo = el.dataset.id; break;
      case 'abrir-busca': S.busca = ''; break;
      case 'fechar-busca': S.busca = null; break;
      case 'mult': S.mult = MULT[(MULT.indexOf(S.mult) + 1) % MULT.length]; break;
      case 'modo': S.modo = el.dataset.m; break;
      case 'add':
        var pid = el.dataset.id, ex = null;
        S.cart.forEach(function (it) { if (it.pid === pid && !it.comps.length && !it.obs && !it.desc) ex = it; });
        if (ex) ex.qtd += S.mult; else S.cart.push({ uid: ++S.seq, pid: pid, qtd: S.mult, comps: [], obs: '', desc: null });
        S.mult = 1;
        break;
      case 'item':
        var uid = +el.dataset.uid;
        if (S.pop && S.pop.uid === uid) { S.pop = null; break; }
        var r = el.getBoundingClientRect(), base = root.getBoundingClientRect();
        S.pop = { uid: uid, top: Math.max(8, Math.min(r.top - base.top + 22, base.height - 250)) };
        break;
      case 'fechar-pop': S.pop = null; break;
      case 'opcao': abrirDialogo({ tipo: el.dataset.o, uid: S.pop.uid }); S.pop = null; break;
      case 'deletar': S.cart = S.cart.filter(function (x) { return x.uid !== S.pop.uid; }); S.pop = null; if (!S.cart.length) S.descVenda = null; break;
      case 'qtd': var iq = item(S.dialog.uid); iq.qtd = Math.max(1, Math.min(99, iq.qtd + (+el.dataset.d))); break;
      case 'comp':
        var ic = item(S.dialog.uid), n = el.dataset.n, k = ic.comps.indexOf(n);
        if (k > -1) ic.comps.splice(k, 1); else ic.comps.push(n);
        break;
      case 'aplicar-desc':
        var d = el.dataset.t ? { tipo: el.dataset.t, v: +el.dataset.v } : null;
        if (S.dialog.tipo === 'desc-venda') S.descVenda = d; else item(S.dialog.uid).desc = d;
        S.dialog = null; S.pgtos = S.view === 'pagamento' ? [] : S.pgtos;
        break;
      case 'nota': addPgto('D', +el.dataset.v); S.dialog = null; break;
      case 'fechar-dlg': S.dialog = null; break;
      case 'menu': S.drawer = true; S.pop = null; break;
      case 'fechar-menu': S.drawer = false; break;
      case 'cancelar-op': S.cart = []; S.descVenda = null; S.drawer = false; track('cancelar_operacao'); break;
      case 'desc-venda': if (S.cart.length) { S.drawer = false; abrirDialogo({ tipo: 'desc-venda' }); } break;
      case 'pagar': abrirPagamento(); break;
      case 'voltar': S.view = 'venda'; S.pgtos = []; break;
      case 'forma': if (falta() > 0) abrirDialogo({ tipo: 'forma', k: el.dataset.k }); break;
      case 'rm-pgto': S.pgtos.splice(+el.dataset.i, 1); break;
      case 'finalizar': finalizar(); return;
      case 'nova': S.view = 'venda'; S.final = null; break;
      case 'cta-teste':
        track('cta_teste');
        if (typeof window.openLeadModal === 'function') window.openLeadModal();
        return;
    }
    render();
  });

  root.addEventListener('input', function (e) {
    if (e.target.name === 'q') {
      S.busca = e.target.value;
      var pos = e.target.selectionStart;
      render();
      var inp = root.querySelector('input[name="q"]');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    }
  });

  root.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, d = S.dialog;
    if (f.getAttribute('data-form') === 'busca') return;
    if (d && d.tipo === 'obs') item(d.uid).obs = f.obs.value.trim();
    if (d && d.tipo === 'forma') addPgto(d.k, num(f.valor.value));
    S.dialog = null;
    render();
  });

  // Atalhos do PDV+, só quando o foco está dentro da demonstração
  root.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'Escape') {
      if (S.dialog) S.dialog = null; else if (S.pop) S.pop = null; else if (S.drawer) S.drawer = false; else if (S.busca !== null) S.busca = null; else return;
      render(); return;
    }
    if (S.dialog || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (k === 'F9' || (k === 'Enter' && S.view === 'pagamento' && e.target.tagName !== 'BUTTON')) {
      e.preventDefault(); interagiu();
      if (S.view === 'venda') { abrirPagamento(); render(); } else if (S.view === 'pagamento') finalizar();
      return;
    }
    if (k === 'F6' && S.cart.length && S.view !== 'final') { e.preventDefault(); abrirDialogo({ tipo: 'desc-venda' }); render(); return; }
    var letra = k.toUpperCase();
    if (S.view === 'pagamento' && FORMAS[letra] && falta() > 0 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault(); abrirDialogo({ tipo: 'forma', k: letra }); render();
    }
  });

  render();
})();

// Esconde o botão flutuante enquanto o hero (com o caixa) está na tela.
(function () {
  var hero = document.getElementById('inicio');
  if (!hero) return;
  function checar() {
    document.body.classList.toggle('hero-visivel', hero.getBoundingClientRect().bottom > 160);
  }
  window.addEventListener('scroll', checar, { passive: true });
  window.addEventListener('resize', checar);
  checar();
})();
