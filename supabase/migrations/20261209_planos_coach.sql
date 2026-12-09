-- Planos de treino montados pelo coach para cada aluno da equipe (painel /coach → app, programa "Plano do coach").
-- dados = plano no formato do Coach AI: { nome, divisao, resumo, progressao, dias: [{ dia, titulo, foco, exercicios: [{ id, series, reps, carga?, descanso, obs }] }] }
-- Cada aluno tem no máximo um plano ativo; enviar um novo arquiva o anterior (fica o histórico).

create table if not exists public.planos_coach (
  id uuid primary key default gen_random_uuid(),
  coach_id uuid not null references public.perfis(id) on delete cascade,
  aluno_id uuid not null references public.perfis(id) on delete cascade,
  grupo_id uuid not null references public.grupos(id) on delete cascade,
  nome text not null check (char_length(nome) between 1 and 80),
  dados jsonb not null check (jsonb_typeof(dados) = 'object' and pg_column_size(dados) <= 60000),
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create unique index if not exists planos_coach_um_ativo on public.planos_coach (aluno_id) where ativo;
create index if not exists planos_coach_grupo on public.planos_coach (grupo_id, atualizado_em desc);
alter table public.planos_coach enable row level security;

-- Coach (ou admin) que está na mesma guilda do aluno
create or replace function privado.coach_do_aluno(p_aluno uuid, p_grupo uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select (privado.eh_coach() or privado.eh_admin())
    and exists (select 1 from public.membros where grupo_id = p_grupo and usuario_id = (select auth.uid()))
    and exists (select 1 from public.membros where grupo_id = p_grupo and usuario_id = p_aluno)
$$;

create or replace function privado.planos_coach_carimbo() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.atualizado_em := now();
  if tg_op = 'UPDATE' then
    new.coach_id := old.coach_id; new.aluno_id := old.aluno_id; new.grupo_id := old.grupo_id; new.criado_em := old.criado_em;
  end if;
  return new;
end $$;
drop trigger if exists planos_coach_carimbo on public.planos_coach;
create trigger planos_coach_carimbo before insert or update on public.planos_coach
  for each row execute function privado.planos_coach_carimbo();

drop policy if exists "planos_coach: aluno e coach leem" on public.planos_coach;
create policy "planos_coach: aluno e coach leem" on public.planos_coach
  for select to authenticated
  using (aluno_id = (select auth.uid()) or (coach_id = (select auth.uid()) and (select privado.coach_do_aluno(aluno_id, grupo_id))));

drop policy if exists "planos_coach: coach cria" on public.planos_coach;
create policy "planos_coach: coach cria" on public.planos_coach
  for insert to authenticated
  with check (coach_id = (select auth.uid()) and (select privado.coach_do_aluno(aluno_id, grupo_id)));

drop policy if exists "planos_coach: coach edita" on public.planos_coach;
create policy "planos_coach: coach edita" on public.planos_coach
  for update to authenticated
  using (coach_id = (select auth.uid()) and (select privado.coach_do_aluno(aluno_id, grupo_id)))
  with check (coach_id = (select auth.uid()));

revoke all on public.planos_coach from anon, authenticated;
grant select, insert, update on public.planos_coach to authenticated;

-- Outro coach da mesma guilda também arquiva o plano ativo antes de enviar o seu
create or replace function public.coach_arquivar_plano(p_aluno uuid, p_grupo uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.coach_do_aluno(p_aluno, p_grupo) then raise exception 'forbidden' using errcode = '42501'; end if;
  update public.planos_coach set ativo = false where aluno_id = p_aluno and ativo;
end $$;
revoke all on function public.coach_arquivar_plano(uuid, uuid) from public, anon;
grant execute on function public.coach_arquivar_plano(uuid, uuid) to authenticated;
