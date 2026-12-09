// Utilitários de login do Treinamento/Suporte: senha (scrypt), sessão assinada e acesso ao Supabase.
// Arquivo começa com "_": não é uma rota, só é importado por acesso.js e admin.js.

import crypto from 'node:crypto';

const SCRYPT = { N: 16384, r: 8, p: 1 };
const DURACAO = { admin: 8 * 3600, cliente: 30 * 24 * 3600 }; // segundos

export function normalizarLogin(v) {
  return String(v || '').trim().toLowerCase();
}

// ── Senha ────────────────────────────────────────────────────
function scrypt(senha, salt) {
  return new Promise((ok, erro) =>
    crypto.scrypt(String(senha), salt, 64, SCRYPT, (e, k) => (e ? erro(e) : ok(k))));
}

export async function hashSenha(senha) {
  const salt = crypto.randomBytes(16);
  const h = await scrypt(senha, salt);
  return `scrypt1$${salt.toString('base64')}$${h.toString('base64')}`;
}

export async function conferirSenha(senha, guardado) {
  const [tipo, s, h] = String(guardado || '').split('$');
  // Sem usuário válido, ainda gasta o mesmo tempo para não revelar se o login existe.
  const salt = Buffer.from(tipo === 'scrypt1' && s ? s : 'AAAAAAAAAAAAAAAAAAAAAA==', 'base64');
  const esperado = Buffer.from(tipo === 'scrypt1' && h ? h : Buffer.alloc(64).toString('base64'), 'base64');
  const feito = await scrypt(senha, salt);
  return tipo === 'scrypt1' && esperado.length === feito.length && crypto.timingSafeEqual(esperado, feito);
}

// ── Sessão (token assinado, sem guardar nada no servidor) ────
function segredo() {
  return process.env.ACESSO_SECRET ||
    crypto.createHash('sha256').update('fs-acesso-v1:' + (process.env.SUPABASE_SERVICE_KEY || '')).digest('hex');
}
const b64u = (b) => Buffer.from(b).toString('base64url');
const assinar = (dados) => crypto.createHmac('sha256', segredo()).update(dados).digest('base64url');

export function criarToken(usuario) {
  const corpo = b64u(JSON.stringify({
    id: usuario.id,
    papel: usuario.papel,
    exp: Math.floor(Date.now() / 1000) + (DURACAO[usuario.papel] || DURACAO.cliente),
  }));
  return `${corpo}.${assinar(corpo)}`;
}

export function lerToken(token) {
  const [corpo, ass] = String(token || '').split('.');
  if (!corpo || !ass) return null;
  const esperado = assinar(corpo);
  const a = Buffer.from(ass), b = Buffer.from(esperado);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const d = JSON.parse(Buffer.from(corpo, 'base64url').toString());
    return d.exp > Date.now() / 1000 ? d : null;
  } catch { return null; }
}

export function tokenDaRequisicao(req) {
  const m = /^Bearer (.+)$/.exec(req.headers.authorization || '');
  return m ? m[1] : null;
}

// ── Supabase (REST, com a chave de serviço; só roda no servidor) ──
export function bancoConfigurado() {
  return !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY);
}

export async function banco(caminho, { method = 'GET', body, retornar = true } = {}) {
  const key = process.env.SUPABASE_SERVICE_KEY;
  const resp = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${caminho}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: retornar ? 'return=representation' : 'return=minimal',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const texto = await resp.text();
  let dados = null;
  try { dados = texto ? JSON.parse(texto) : null; } catch { dados = texto; }
  return { ok: resp.ok, status: resp.status, dados };
}

// Dados que o navegador pode receber (nunca o hash da senha).
export function publico(u) {
  return {
    id: u.id, login: u.login, nome: u.nome, papel: u.papel, aulas: u.aulas || [],
    ativo: u.ativo, obs: u.obs || '', ultimo_acesso: u.ultimo_acesso, criado_em: u.criado_em,
  };
}

export async function usuarioPorId(id) {
  if (!/^[0-9a-f-]{36}$/i.test(String(id))) return null;
  const r = await banco(`acessos?id=eq.${id}&select=*&limit=1`);
  return r.ok && r.dados && r.dados[0] ? r.dados[0] : null;
}
