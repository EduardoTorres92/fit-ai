-- M0 — papéis de plataforma, solicitações de coach e workspaces
-- Bootstrap do primeiro admin: após o deploy, no SQL Editor do Supabase, rode (com o e-mail de ALLOWED_EMAIL do servidor):
--   insert into public.app_papeis (usuario_id, papel)
--   select u.id, 'admin'::text from auth.users u
--   where lower(u.email) = lower('seu-email@exemplo.com')
--   on conflict do nothing;

create table if not exists public.app_papeis (
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  papel text not null check (papel in ('aluno', 'coach', 'admin')),
  criado_em timestamptz not null default now(),
  primary key (usuario_id, papel)
);
create index if not exists app_papeis_papel on public.app_papeis (papel, usuario_id);

create table if not exists public.coach_solicitacoes (
  id bigint generated always as identity primary key,
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  nome_desejado text not null check (char_length(nome_desejado) between 2 and 80),
  status text not null default 'pending' check (status in ('pending', 'aprovado', 'rejeitado')),
  nota text check (nota is null or char_length(nota) <= 2000),
  criado_em timestamptz not null default now(),
  revisado_por uuid references public.perfis(id) on delete set null,
  revisado_em timestamptz
);
create unique index if not exists coach_solicitacao_pendente
  on public.coach_solicitacoes (usuario_id) where status = 'pending';

create table if not exists public.coach_workspaces (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null unique references public.perfis(id) on delete cascade,
  nome text not null check (char_length(nome) between 2 and 80),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' and char_length(slug) between 2 and 48),
  criado_em timestamptz not null default now()
);

create or replace function privado.eh_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.app_papeis
    where usuario_id = (select auth.uid()) and papel = 'admin'
  );
$$;

create or replace function privado.eh_coach() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.app_papeis
    where usuario_id = (select auth.uid()) and papel = 'coach'
  );
$$;

create or replace function privado.garantir_papel_aluno() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.app_papeis (usuario_id, papel)
  values (new.id, 'aluno')
  on conflict do nothing;
  return new;
end $$;

drop trigger if exists perfil_papel_aluno on public.perfis;
create trigger perfil_papel_aluno
  after insert on public.perfis
  for each row execute function privado.garantir_papel_aluno();

-- Papéis para perfis que já existiam antes desta migration
insert into public.app_papeis (usuario_id, papel)
  select id, 'aluno' from public.perfis
on conflict do nothing;

create or replace function privado.slug_workspace(base text) returns text
language plpgsql immutable set search_path = '' as $$
declare s text;
begin
  s := lower(regexp_replace(trim(base), '[^a-zA-Z0-9]+', '-', 'g'));
  s := trim(both '-' from s);
  if s = '' then s := 'workspace'; end if;
  return left(s, 48);
end $$;

create or replace function privado.coach_aprovacao() returns trigger
language plpgsql security definer set search_path = '' as $$
declare slug_base text; slug_final text; n int := 0;
begin
  if new.status = old.status then return new; end if;
  if new.status = 'aprovado' then
    insert into public.app_papeis (usuario_id, papel)
    values (new.usuario_id, 'coach')
    on conflict do nothing;
    slug_base := privado.slug_workspace(new.nome_desejado);
    slug_final := slug_base;
    while exists (select 1 from public.coach_workspaces w where w.slug = slug_final) loop
      n := n + 1;
      slug_final := left(slug_base, 44) || '-' || n::text;
    end loop;
    insert into public.coach_workspaces (usuario_id, nome, slug)
    values (new.usuario_id, new.nome_desejado, slug_final)
  on conflict (usuario_id) do update set nome = excluded.nome;
  end if;
  return new;
end $$;

drop trigger if exists coach_solicitacao_revisada on public.coach_solicitacoes;
create trigger coach_solicitacao_revisada
  after update of status on public.coach_solicitacoes
  for each row execute function privado.coach_aprovacao();

alter table public.app_papeis enable row level security;
alter table public.coach_solicitacoes enable row level security;
alter table public.coach_workspaces enable row level security;

drop policy if exists "papeis: leio os meus ou admin tudo" on public.app_papeis;
create policy "papeis: leio os meus ou admin tudo" on public.app_papeis
  for select to authenticated
  using (usuario_id = (select auth.uid()) or (select privado.eh_admin()));

drop policy if exists "papeis: admin escreve" on public.app_papeis;
create policy "papeis: admin escreve" on public.app_papeis
  for all to authenticated
  using ((select privado.eh_admin()))
  with check ((select privado.eh_admin()));

drop policy if exists "solicitacoes: leio as minhas ou admin" on public.coach_solicitacoes;
create policy "solicitacoes: leio as minhas ou admin" on public.coach_solicitacoes
  for select to authenticated
  using (usuario_id = (select auth.uid()) or (select privado.eh_admin()));

drop policy if exists "solicitacoes: solicito uma vez" on public.coach_solicitacoes;
create policy "solicitacoes: solicito uma vez" on public.coach_solicitacoes
  for insert to authenticated
  with check (
    usuario_id = (select auth.uid())
    and status = 'pending'
    and not exists (
      select 1 from public.app_papeis
      where usuario_id = (select auth.uid()) and papel = 'coach'
    )
    and not exists (
      select 1 from public.coach_solicitacoes s
      where s.usuario_id = (select auth.uid()) and s.status = 'pending'
    )
  );

drop policy if exists "solicitacoes: admin revisa" on public.coach_solicitacoes;
create policy "solicitacoes: admin revisa" on public.coach_solicitacoes
  for update to authenticated
  using ((select privado.eh_admin()))
  with check ((select privado.eh_admin()));

drop policy if exists "workspaces: coach ve o seu" on public.coach_workspaces;
create policy "workspaces: coach ve o seu" on public.coach_workspaces
  for select to authenticated
  using (usuario_id = (select auth.uid()) or (select privado.eh_admin()));

revoke all on public.app_papeis from anon, authenticated;
grant select on public.app_papeis to authenticated;
grant insert, update, delete on public.app_papeis to authenticated;

revoke all on public.coach_solicitacoes from anon, authenticated;
grant select, insert on public.coach_solicitacoes to authenticated;
grant update on public.coach_solicitacoes to authenticated;

revoke all on public.coach_workspaces from anon, authenticated;
grant select on public.coach_workspaces to authenticated;

-- Métricas resumidas para o console admin (somente eh_admin)
create or replace function public.admin_console_metricas() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r jsonb; hoje date := (now() at time zone 'America/Sao_Paulo')::date;
begin
  if not privado.eh_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  with
  cad as (select id, (criado_em at time zone 'America/Sao_Paulo')::date as d0 from public.perfis),
  dias_treino as (select distinct usuario_id, data as d from public.treinos where concluido),
  por_pessoa as (
    select c.id, c.d0,
      (select min(d) from dias_treino t where t.usuario_id = c.id) as t1,
      (select min(d) from dias_treino t where t.usuario_id = c.id and t.d > (select min(d) from dias_treino x where x.usuario_id = c.id)) as t2
    from cad c)
  select jsonb_build_object(
    'cadastros', (select count(*)::int from por_pessoa),
    'cadastros_30d', (select count(*)::int from por_pessoa where d0 > hoje - 30),
    'ativados', (select count(*)::int from por_pessoa where t1 is not null),
    'segundo_treino', (select count(*)::int from por_pessoa where t2 is not null),
    'coach_pendentes', (select count(*)::int from public.coach_solicitacoes where status = 'pending')
  ) into r;
  return r;
end $$;
revoke all on function public.admin_console_metricas() from public;
grant execute on function public.admin_console_metricas() to authenticated;