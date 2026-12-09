-- ============================================================
-- ACESSOS DOS CLIENTES (treinamento e suporte)
-- Execute no painel: supabase.com → SQL Editor → New query
-- Seguro: não apaga dados existentes
-- ============================================================

create table if not exists acessos (
  id            uuid primary key default gen_random_uuid(),
  login         text not null,
  nome          text not null,
  senha_hash    text not null,
  papel         text not null default 'cliente' check (papel in ('admin', 'cliente')),
  aulas         text[] not null default '{}',      -- ids das aulas liberadas (ver ajuda-conteudo.js)
  ativo         boolean not null default true,
  obs           text,
  tentativas    int not null default 0,            -- senhas erradas seguidas
  bloqueado_ate timestamptz,                       -- bloqueio temporário após 5 erros
  ultimo_acesso timestamptz,
  criado_em     timestamptz not null default now()
);

create unique index if not exists acessos_login_key on acessos (lower(login));

alter table acessos enable row level security;

drop policy if exists "service only" on acessos;
create policy "service only" on acessos
  for all
  to service_role
  using (true)
  with check (true);
