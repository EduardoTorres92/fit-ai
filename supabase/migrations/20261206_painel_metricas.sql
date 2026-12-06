-- Painel do console admin com dados reais (no lugar das séries aleatórias):
-- funil de ativação, retenção, uso dos últimos 7 dias e séries semanais (8 semanas, de segunda a domingo).
-- Somente admin (privado.eh_admin). Só cria a função: não altera dados.
create or replace function public.admin_console_painel() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r jsonb; hoje date := (now() at time zone 'America/Sao_Paulo')::date;
begin
  if not privado.eh_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  with
  cad as (select id, (criado_em at time zone 'America/Sao_Paulo')::date as d0 from public.perfis),
  dias_treino as (select distinct usuario_id, data as d from public.treinos where concluido),
  atividade as (select usuario_id, d from dias_treino union select usuario_id, dia from public.eventos where nome = 'abriu'),
  por_pessoa as (
    select c.id, c.d0,
      (select min(d) from dias_treino t where t.usuario_id = c.id) as t1,
      (select count(*) from dias_treino t where t.usuario_id = c.id) as n
    from cad c),
  semanas as (select (date_trunc('week', hoje)::date - (i * 7)) as ini from generate_series(7, 0, -1) as i)
  select jsonb_build_object(
    'funil', jsonb_build_object(
      'cadastros', (select count(*) from por_pessoa),
      'quiz_fim', (select count(distinct usuario_id) from public.eventos where nome = 'quiz_fim'),
      'treino_1', (select count(*) from por_pessoa where t1 is not null),
      'treino_1_d1', (select count(*) from por_pessoa where t1 is not null and t1 - d0 <= 1),
      'treinos_3', (select count(*) from por_pessoa where n >= 3)),
    'retencao', jsonb_build_object(
      'base_d7', (select count(*) from por_pessoa where d0 <= hoje - 7),
      'ret_d7', (select count(*) from por_pessoa p where d0 <= hoje - 7 and exists (select 1 from atividade a where a.usuario_id = p.id and a.d >= p.d0 + 7))),
    'uso_7d', jsonb_build_object(
      'abriram', (select count(distinct usuario_id) from public.eventos where nome = 'abriu' and dia > hoje - 7),
      'treinaram', (select count(distinct usuario_id) from dias_treino where d > hoje - 7),
      'coach_pessoas', (select count(distinct usuario_id) from public.eventos where nome = 'coach' and dia > hoje - 7),
      'missoes_pessoas', (select count(distinct usuario_id) from public.eventos where nome = 'missao' and dia > hoje - 7)),
    'semanas', (select jsonb_agg(jsonb_build_object(
        'ini', s.ini,
        'cadastros', (select count(*) from cad where d0 >= s.ini and d0 < s.ini + 7),
        'ativos', (select count(distinct usuario_id) from atividade where d >= s.ini and d < s.ini + 7),
        'treinaram', (select count(distinct usuario_id) from dias_treino where d >= s.ini and d < s.ini + 7),
        'treinos', (select count(*) from dias_treino where d >= s.ini and d < s.ini + 7)
      ) order by s.ini) from semanas s),
    'coach_pendentes', (select count(*) from public.coach_solicitacoes where status = 'pending'),
    'pro', case when to_regclass('public.assinaturas') is null then null else jsonb_build_object(
      'assinantes', (select count(*) from public.perfis p where privado.plano_de(p.id) = 'pro'),
      'viram', (select count(distinct usuario_id) from public.eventos where nome = 'pro_tela'),
      'querem', (select count(distinct usuario_id) from public.eventos where nome = 'pro_quero'),
      'limite_7d', (select count(distinct usuario_id) from public.eventos where nome = 'pro_limite' and dia > hoje - 7)) end
  ) into r;
  return r;
end $$;
revoke all on function public.admin_console_painel() from public, anon;
grant execute on function public.admin_console_painel() to authenticated;
