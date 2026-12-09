// POST /api/acesso  { login, senha } → entra e devolve { token, usuario }
// GET  /api/acesso  (Authorization: Bearer <token>) → confere a sessão e devolve { usuario }
//
// O usuario.aulas é a lista de aulas liberadas para o cliente. É lido do banco a cada
// chamada, então uma mudança feita no painel admin vale na próxima vez que ele abrir a página.

import {
  banco, bancoConfigurado, conferirSenha, criarToken, lerToken, normalizarLogin,
  publico, tokenDaRequisicao, usuarioPorId,
} from './_auth.js';

const MAX_ERROS = 5;
const BLOQUEIO_MIN = 15;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!bancoConfigurado()) return res.status(500).json({ erro: 'Serviço não configurado.' });

  try {
    if (req.method === 'GET') {
      const t = lerToken(tokenDaRequisicao(req));
      const u = t && await usuarioPorId(t.id);
      if (!u || !u.ativo || u.papel !== t.papel) return res.status(401).json({ erro: 'Sessão expirada.' });
      return res.status(200).json({ usuario: publico(u) });
    }

    if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });

    const { login, senha } = req.body || {};
    const l = normalizarLogin(login);
    if (!l || !senha || l.length > 80 || String(senha).length > 200) {
      return res.status(400).json({ erro: 'Informe o login e a senha.' });
    }

    const r = await banco(`acessos?login=eq.${encodeURIComponent(l)}&select=*&limit=1`);
    const u = r.ok && r.dados && r.dados[0] ? r.dados[0] : null; // logins são sempre gravados em minúsculas

    if (u && u.bloqueado_ate && new Date(u.bloqueado_ate) > new Date()) {
      return res.status(429).json({ erro: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.' });
    }

    const certa = await conferirSenha(senha, u && u.senha_hash);
    if (!u || !certa) {
      if (u) {
        const erros = (u.tentativas || 0) + 1;
        const trava = erros >= MAX_ERROS;
        await banco(`acessos?id=eq.${u.id}`, {
          method: 'PATCH', retornar: false,
          body: { tentativas: trava ? 0 : erros, bloqueado_ate: trava ? new Date(Date.now() + BLOQUEIO_MIN * 60000).toISOString() : null },
        });
      }
      return res.status(401).json({ erro: 'Login ou senha incorretos.' });
    }
    if (!u.ativo) return res.status(403).json({ erro: 'Este acesso está desativado. Fale com o suporte no WhatsApp.' });

    await banco(`acessos?id=eq.${u.id}`, {
      method: 'PATCH', retornar: false,
      body: { tentativas: 0, bloqueado_ate: null, ultimo_acesso: new Date().toISOString() },
    });
    return res.status(200).json({ token: criarToken(u), usuario: publico(u) });
  } catch (err) {
    console.error('acesso:', err.message);
    return res.status(500).json({ erro: 'Não foi possível entrar agora. Tente de novo.' });
  }
}
