// Painel admin dos acessos (só quem entrou com um login de papel "admin").
//   GET    /api/admin              → lista os clientes
//   POST   /api/admin              → cria cliente { nome, login, senha, aulas, obs }
//   PATCH  /api/admin?id=<uuid>    → altera { nome, obs, aulas, ativo, senha }
//   DELETE /api/admin?id=<uuid>    → exclui o cliente
// Administradores não são criados nem alterados por aqui (use scripts/criar-admin.mjs).

import {
  banco, bancoConfigurado, hashSenha, lerToken, normalizarLogin, publico,
  tokenDaRequisicao, usuarioPorId,
} from './_auth.js';

const campos = 'id,login,nome,papel,aulas,ativo,obs,ultimo_acesso,criado_em';
const UUID = /^[0-9a-f-]{36}$/i;

function listaAulas(v) {
  if (!Array.isArray(v) || v.length > 300) return null;
  const limpas = [...new Set(v.map(String))];
  return limpas.every((a) => /^[a-z0-9-]{1,60}$/.test(a)) ? limpas : null;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!bancoConfigurado()) return res.status(500).json({ erro: 'Serviço não configurado.' });

  try {
    const t = lerToken(tokenDaRequisicao(req));
    const admin = t && t.papel === 'admin' && await usuarioPorId(t.id);
    if (!admin || !admin.ativo || admin.papel !== 'admin') return res.status(401).json({ erro: 'Sessão expirada. Entre de novo.' });

    const b = req.body || {};
    const id = String(req.query.id || '');

    if (req.method === 'GET') {
      const r = await banco(`acessos?papel=eq.cliente&select=${campos}&order=nome.asc`);
      if (!r.ok) throw new Error('lista ' + r.status);
      return res.status(200).json({ clientes: r.dados });
    }

    if (req.method === 'POST') {
      const nome = String(b.nome || '').trim();
      const login = normalizarLogin(b.login);
      const senha = String(b.senha || '');
      const aulas = listaAulas(b.aulas || []);
      if (nome.length < 2 || nome.length > 120) return res.status(400).json({ erro: 'Informe o nome do cliente.' });
      if (!/^[a-z0-9@._-]{3,60}$/.test(login)) return res.status(400).json({ erro: 'O login deve ter de 3 a 60 caracteres: letras, números, ponto, traço, @ ou _.' });
      if (senha.length < 6 || senha.length > 100) return res.status(400).json({ erro: 'A senha precisa ter pelo menos 6 caracteres.' });
      if (!aulas) return res.status(400).json({ erro: 'Lista de aulas inválida.' });

      const r = await banco('acessos', {
        method: 'POST',
        body: { nome, login, senha_hash: await hashSenha(senha), papel: 'cliente', aulas, obs: String(b.obs || '').slice(0, 500) || null },
      });
      if (r.status === 409) return res.status(409).json({ erro: 'Já existe um cliente com esse login.' });
      if (!r.ok) throw new Error('criar ' + r.status + ' ' + JSON.stringify(r.dados));
      return res.status(201).json({ cliente: publico(r.dados[0]) });
    }

    if (req.method === 'PATCH' || req.method === 'DELETE') {
      if (!UUID.test(id)) return res.status(400).json({ erro: 'Cliente inválido.' });
      const alvo = `acessos?id=eq.${id}&papel=eq.cliente`;

      if (req.method === 'DELETE') {
        const r = await banco(alvo, { method: 'DELETE' });
        if (!r.ok) throw new Error('excluir ' + r.status);
        return res.status(r.dados && r.dados.length ? 200 : 404).json({ ok: !!(r.dados && r.dados.length) });
      }

      const mud = {};
      if (b.nome !== undefined) {
        const nome = String(b.nome).trim();
        if (nome.length < 2 || nome.length > 120) return res.status(400).json({ erro: 'Informe o nome do cliente.' });
        mud.nome = nome;
      }
      if (b.obs !== undefined) mud.obs = String(b.obs).slice(0, 500) || null;
      if (b.ativo !== undefined) mud.ativo = !!b.ativo;
      if (b.aulas !== undefined) {
        const aulas = listaAulas(b.aulas);
        if (!aulas) return res.status(400).json({ erro: 'Lista de aulas inválida.' });
        mud.aulas = aulas;
      }
      if (b.senha) {
        const senha = String(b.senha);
        if (senha.length < 6 || senha.length > 100) return res.status(400).json({ erro: 'A senha precisa ter pelo menos 6 caracteres.' });
        mud.senha_hash = await hashSenha(senha);
        mud.tentativas = 0;
        mud.bloqueado_ate = null;
      }
      if (!Object.keys(mud).length) return res.status(400).json({ erro: 'Nada para alterar.' });

      const r = await banco(alvo, { method: 'PATCH', body: mud });
      if (!r.ok) throw new Error('alterar ' + r.status);
      if (!r.dados.length) return res.status(404).json({ erro: 'Cliente não encontrado.' });
      return res.status(200).json({ cliente: publico(r.dados[0]) });
    }

    return res.status(405).json({ erro: 'Método não permitido.' });
  } catch (err) {
    console.error('admin:', err.message);
    return res.status(500).json({ erro: 'Não foi possível concluir. Tente de novo.' });
  }
}
