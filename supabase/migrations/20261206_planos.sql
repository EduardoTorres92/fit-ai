-- Planos Grátis e Pro (sem cobrança ainda): o admin libera o Pro pelo console e o servidor usa o plano
-- para decidir o limite diário do Sensei. Sem linha em "assinaturas" = Grátis.

create table if not exists public.assinaturas (
  usuario_id uuid primary key references public.perfis(id) on delete cascade,
  plano text not null default 'gratis' check (plano in ('gratis', 'pro')),
  ate date,                                   -- vazio = sem prazo
  origem text not null default 'manual' check (origem in ('manual', 'pagamento')),
  nota text check (nota is null or char_length(nota) <= 300),
  atualizado_em timestamptz not null default now(),
  atualizado_por uuid references public.perfis(id) on delete set null,
  insanity boolean not null default false     -- acesso ao grupo fechado do Insanity (vídeos com direitos de terceiros)
);
alter table public.assinaturas enable row level security;

drop policy if exists "assinaturas: leio a minha ou admin" on public.assinaturas;
create policy "assinaturas: leio a minha ou admin" on public.assinaturas
  for select to authenticated
  using (usuario_id = (select auth.uid()) or (select privado.eh_admin()));
revoke all on public.assinaturas from anon, authenticated;
grant select on public.assinaturas to authenticated;   -- escrita só pelas funções abaixo

-- Plano vigente de um usuário (Pro vencido conta como Grátis)
create or replace function privado.plano_de(p_usuario uuid) returns text
language sql stable security definer set search_path = '' as $$
  select coalesce((
    select 'pro' from public.assinaturas a
    where a.usuario_id = p_usuario and a.plano = 'pro'
      and (a.ate is null or a.ate >= (now() at time zone 'America/Sao_Paulo')::date)
  ), 'gratis');
$$;

-- O app e o servidor (com o token da pessoa) perguntam o próprio plano
create or replace function public.meu_plano() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('plano', privado.plano_de((select auth.uid())),
    'ate', (select ate from public.assinaturas where usuario_id = (select auth.uid())),
    'insanity', coalesce((select insanity from public.assinaturas where usuario_id = (select auth.uid())), false)
      or exists (select 1 from public.app_papeis where usuario_id = (select auth.uid()) and papel = 'admin'));
$$;
revoke all on function public.meu_plano() from public, anon;
grant execute on function public.meu_plano() to authenticated;

-- Bot do Telegram (sem token da pessoa): consulta pelo e-mail com a chave do painel do dono
create or replace function public.admin_plano_email(p_chave text, p_email text) returns text
language plpgsql stable security definer set search_path = '' as $$
begin
  perform private.admin_ok(p_chave);
  return privado.plano_de((select id from auth.users where lower(email) = lower(p_email) limit 1));
end $$;
revoke all on function public.admin_plano_email(text, text) from public;
grant execute on function public.admin_plano_email(text, text) to anon, authenticated;

-- Console: lista de usuários com o plano e o uso
create or replace function public.admin_console_usuarios() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  select coalesce(jsonb_agg(x order by x->>'ultimo' desc nulls last, x->>'criado' desc), '[]'::jsonb) into r from (
    select jsonb_build_object(
      'id', p.id, 'nome', p.nome, 'email', u.email,
      'criado', (p.criado_em at time zone 'America/Sao_Paulo')::date,
      'treinos', (select count(distinct t.data) from public.treinos t where t.usuario_id = p.id and t.concluido),
      'ultimo', (select max(d) from (select max(t.data) d from public.treinos t where t.usuario_id = p.id and t.concluido
                   union all select max(e.dia) from public.eventos e where e.usuario_id = p.id and e.nome = 'abriu') z),
      'plano', privado.plano_de(p.id),
      'ate', a.ate, 'nota', a.nota, 'insanity', coalesce(a.insanity, false),
      'quer_pro', exists (select 1 from public.eventos e where e.usuario_id = p.id and e.nome = 'pro_quero')
    ) as x
    from public.perfis p
    left join auth.users u on u.id = p.id
    left join public.assinaturas a on a.usuario_id = p.id
  ) s;
  return r;
end $$;
revoke all on function public.admin_console_usuarios() from public, anon;
grant execute on function public.admin_console_usuarios() to authenticated;

-- Console: libera ou tira o Pro
create or replace function public.admin_definir_plano(p_usuario uuid, p_plano text, p_ate date default null, p_nota text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if p_plano not in ('gratis', 'pro') then raise exception 'plano inválido'; end if;
  insert into public.assinaturas (usuario_id, plano, ate, nota, atualizado_por)
  values (p_usuario, p_plano, p_ate, left(p_nota, 300), (select auth.uid()))
  on conflict (usuario_id) do update set plano = excluded.plano, ate = excluded.ate,
    nota = coalesce(excluded.nota, public.assinaturas.nota), atualizado_em = now(), atualizado_por = excluded.atualizado_por;
  return jsonb_build_object('plano', privado.plano_de(p_usuario));
end $$;
revoke all on function public.admin_definir_plano(uuid, text, date, text) from public, anon;
grant execute on function public.admin_definir_plano(uuid, text, date, text) to authenticated;

-- Eventos da tela do Pro: quem viu e quem tocou em "Quero ser Pro" (mede interesse antes de cobrar)
alter table public.eventos drop constraint if exists eventos_nome_check;
alter table public.eventos add constraint eventos_nome_check check (nome in
  ('abriu', 'quiz_inicio', 'quiz_fim', 'coach', 'missao', 'recruta_dia', 'desafio_grupo', 'mercado', 'mercado_treino', 'pro_tela', 'pro_quero', 'pro_limite'));

-- Console: libera ou tira o acesso ao grupo fechado do Insanity
create or replace function public.admin_definir_insanity(p_usuario uuid, p_acesso boolean)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  insert into public.assinaturas (usuario_id, insanity, atualizado_por) values (p_usuario, p_acesso, (select auth.uid()))
  on conflict (usuario_id) do update set insanity = excluded.insanity, atualizado_em = now(), atualizado_por = excluded.atualizado_por;
  return p_acesso;
end $$;
revoke all on function public.admin_definir_insanity(uuid, boolean) from public, anon;
grant execute on function public.admin_definir_insanity(uuid, boolean) to authenticated;

-- Quem já treinava o Insanity entra no grupo fechado (ninguém perde o programa no meio)
insert into public.assinaturas (usuario_id, insanity)
  select distinct t.usuario_id, true from public.treinos t
  join public.perfis p on p.id = t.usuario_id
  where t.programa in ('insanity', 'insanity60')
on conflict (usuario_id) do update set insanity = true;
