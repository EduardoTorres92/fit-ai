-- Atualiza o censo para filtrar por consentimento de estatísticas (e de saúde na
-- contagem de dor). Idempotente: pode rodar mesmo se a migration do censo já foi
-- aplicada na versão sem filtro. Eduardo aplica no Supabase; nada roda sozinho.
-- Censo demográfico agregado e anonimizado para o console admin.
-- LGPD: só contagens/médias; células com menos de 5 pessoas são suprimidas (não retornam),
-- médias só com n>=5, nenhum dado individual (nome, e-mail, texto de limitação) sai daqui.
-- Dor/lesão entra apenas como contagem agregada. Somente admin (privado.eh_admin).
-- Consentimento (2026-12-22): só entra no censo quem autorizou estatísticas
-- (perfil_privado.dados.consentimentos.estatisticas.aceito = true); a contagem de
-- dor/regiões exige também o consentimento de saúde. Quem não decidiu ou revogou
-- fica fora a partir da revogação. total_usuarios = usuários com consentimento de
-- estatísticas (a base do censo), não a base inteira.
create or replace function public.admin_console_censo() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r jsonb;
begin
  if not privado.eh_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  with base as (
    select p.id,
      p.config -> 'quiz' as quiz,
      p.config ->> 'trilha' as trilha,
      pp.dados -> 'perfil' as perfil,
      pp.dados -> 'quizSaude' as saude,
      (pp.dados -> 'consentimentos' -> 'saude' ->> 'aceito' = 'true') as saude_ok
    from public.perfis p
    join public.perfil_privado pp on pp.id = p.id
    where pp.dados -> 'consentimentos' -> 'estatisticas' ->> 'aceito' = 'true'
  ),
  dist as (
    select campo, valor, count(*) as n from (
      select 'objetivo' as campo, quiz ->> 'objetivo' as valor from base
      union all select 'local', quiz ->> 'local' from base
      union all select 'rotina', quiz ->> 'rotina' from base
      union all select 'sexo', quiz ->> 'sexo' from base
      union all select 'trilha', trilha from base
      union all select 'nivel', quiz ->> 'nivel' from base
    ) t where valor is not null and valor <> ''
    group by campo, valor
  ),
  numeros as (
    select
      nullif(regexp_replace(coalesce(perfil ->> 'idade',''), '[^0-9.]', '', 'g'), '')::numeric as idade,
      nullif(regexp_replace(coalesce(perfil ->> 'peso',''), '[^0-9.]', '', 'g'), '')::numeric as peso,
      nullif(regexp_replace(coalesce(perfil ->> 'altura',''), '[^0-9.]', '', 'g'), '')::numeric as altura
    from base
  )
  select jsonb_build_object(
    'total_usuarios', (select count(*) from base),
    'com_quiz', (select count(*) from base where quiz is not null),
    'distribuicoes', coalesce((select jsonb_object_agg(campo, itens) from (
        select campo, jsonb_agg(jsonb_build_object('valor', valor, 'n', n) order by n desc) as itens from (
          select campo, valor, n from dist where n >= 5
          union all
          -- células pequenas agrupadas em "outros", e só aparecem se o grupo também tiver 5+
          select campo, 'outros', sum(n) from dist where n < 5 group by campo having sum(n) >= 5
        ) agrupado group by campo) d), '{}'::jsonb),
    'medias', jsonb_build_object(
      'idade', case when (select count(idade) from numeros where idade between 10 and 100) >= 5
        then (select round(avg(idade),1) from numeros where idade between 10 and 100) end,
      'idade_n', case when (select count(idade) from numeros where idade between 10 and 100) >= 5
        then (select count(idade) from numeros where idade between 10 and 100) end,
      'peso', case when (select count(peso) from numeros where peso between 30 and 300) >= 5
        then (select round(avg(peso),1) from numeros where peso between 30 and 300) end,
      'peso_n', case when (select count(peso) from numeros where peso between 30 and 300) >= 5
        then (select count(peso) from numeros where peso between 30 and 300) end,
      'altura', case when (select count(altura) from numeros where altura between 120 and 230) >= 5
        then (select round(avg(altura),1) from numeros where altura between 120 and 230) end,
      'altura_n', case when (select count(altura) from numeros where altura between 120 and 230) >= 5
        then (select count(altura) from numeros where altura between 120 and 230) end),
    'saude', jsonb_build_object(
      'relataram_dor', case when (select count(*) from base where saude_ok and saude -> 'obst' @> '["dor"]'::jsonb) >= 5
        then (select count(*) from base where saude_ok and saude -> 'obst' @> '["dor"]'::jsonb) end,
      'regioes', coalesce((select jsonb_agg(jsonb_build_object('valor', regiao, 'n', n) order by n desc) from (
          select jsonb_array_elements_text(saude -> 'dorOnde') as regiao, count(*) as n
          from base where saude_ok and jsonb_typeof(saude -> 'dorOnde') = 'array'
          group by regiao having count(*) >= 5) g), '[]'::jsonb))
  ) into r;
  return r;
end $$;
revoke all on function public.admin_console_censo() from public, anon;
grant execute on function public.admin_console_censo() to authenticated;
