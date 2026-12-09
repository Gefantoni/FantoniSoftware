// Gera o SQL para criar (ou trocar a senha de) um administrador do painel /admin.
// A senha é digitada aqui, no seu computador, e vira um hash: nada é enviado a lugar nenhum.
//
// Uso:  node scripts/criar-admin.mjs seu-login "Seu Nome"
// Depois cole o SQL impresso em supabase.com → SQL Editor → Run.

import { hashSenha } from '../api/_auth.js';
import readline from 'node:readline';

const [login, nome = 'Administrador'] = process.argv.slice(2);
if (!login) {
  console.error('Uso: node scripts/criar-admin.mjs <login> ["Nome"]');
  process.exit(1);
}

// Pergunta a senha sem mostrar o que é digitado.
function perguntar(texto) {
  return new Promise((ok) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(texto)) rl.output.write(s); };
    rl.question(texto, (r) => { rl.output.write('\n'); rl.close(); ok(r); });
  });
}

const senha = await perguntar('Senha do admin (mín. 10 caracteres): ');
const conf = await perguntar('Repita a senha: ');
if (senha !== conf) { console.error('As senhas não conferem.'); process.exit(1); }
if (senha.length < 10) { console.error('Use pelo menos 10 caracteres.'); process.exit(1); }

const aspas = (s) => "'" + String(s).replace(/'/g, "''") + "'";
const h = await hashSenha(senha);
console.log('\n-- Cole no SQL Editor do Supabase e execute:\n');
console.log(`insert into acessos (login, nome, senha_hash, papel)
values (${aspas(login.trim().toLowerCase())}, ${aspas(nome)}, ${aspas(h)}, 'admin')
on conflict (lower(login)) do update set senha_hash = excluded.senha_hash, papel = 'admin', ativo = true, tentativas = 0, bloqueado_ate = null;`);
