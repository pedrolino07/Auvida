-- AUVIDA - estrutura inicial do banco. Rode no Supabase: SQL Editor > New query > Run.

create type payment_status as enum ('pending','approved','refused','expired','refunded');
create type message_status as enum ('new','read','archived');

-- Configurações editáveis pelo painel (título, textos, cores, contatos...)
create table site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table shelters (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  description text,
  photo_path text,
  is_beneficiary boolean not null default false,
  is_published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table animals (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  story text,
  photo_path text,
  shelter_id uuid references shelters(id) on delete set null,
  city text,
  is_published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Doações. Valores em CENTAVOS. Só status 'approved' conta como dinheiro recebido.
create table donations (
  id uuid primary key default gen_random_uuid(),
  amount_cents integer not null check (amount_cents > 0),
  status payment_status not null default 'pending',
  payment_method text,
  provider text,
  provider_transaction_id text,
  fee_cents integer,
  reference text,
  donor_name text,
  donor_email text,
  mode text not null default 'test' check (mode in ('test','production')),
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  unique (provider, provider_transaction_id)
);
create index donations_status_idx on donations(status, created_at desc);

-- Eventos de webhook: a chave única impede processar o mesmo evento duas vezes.
create table payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  event_id text not null,
  payload jsonb,
  processed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (provider, event_id)
);

create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status message_status not null default 'new',
  created_at timestamptz not null default now()
);

-- Registro de segurança e alterações importantes
create table audit_log (
  id bigint generated always as identity primary key,
  event text not null,
  detail jsonb,
  ip text,
  created_at timestamptz not null default now()
);

-- SEGURANÇA: ativa RLS em tudo. Sem política = ninguém acessa pelo navegador.
alter table site_settings enable row level security;
alter table shelters enable row level security;
alter table animals enable row level security;
alter table donations enable row level security;
alter table payment_events enable row level security;
alter table contact_messages enable row level security;
alter table audit_log enable row level security;

-- O público só pode LER o que está publicado.
create policy "publico le canis publicados" on shelters for select using (is_published);
create policy "publico le animais publicados" on animals for select using (is_published);
create policy "publico le configuracoes" on site_settings for select using (true);
-- Doações, eventos, mensagens e logs: sem política pública. Só o servidor (chave secreta) acessa.
