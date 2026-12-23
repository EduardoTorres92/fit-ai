-- Apagar minha conta (Item 5) — Eduardo aplica no Supabase; nada roda sozinho.
-- RPC apagar_minha_conta(): apaga SOMENTE os dados de quem chama (auth.uid()),
-- sem parâmetro nenhum: ninguém apaga a conta de outra pessoa por aqui.
-- security definer porque o client (RLS) não apaga auth.users nem vínculos
-- em tabelas de outras pessoas (comentários nos posts dela, etc.).
--
-- Apaga: perfil (perfis.config inclusive), perfil_privado (saúde, medidas,
-- consentimentos), treinos, hiper (planos do Coach), agua, conquistas,
-- evolucao, posts/comentários/reações, desafio_feitos e desafios criados,
-- incursao_golpes e incursoes criadas, planos_coach (aluno ou coach),
-- membros/cla_membros (vínculos de guilda/clã), eventos se tiverem dono,
-- e por fim o login (auth.users).
-- Guilda criada pela pessoa: passa para o membro mais antigo; se ela estava
-- sozinha, a guilda e o conteúdo dela somem.
-- NÃO apaga aqui: arquivos de storage (fotos/evolucao/posts — o app remove
-- pela API de storage antes de chamar esta RPC), Telegram/lembretes de água
-- (servidor do app, POST /api/conta) e estatísticas já agrupadas/anonimizadas
-- do censo (células de 5+ pessoas, sem dado individual — nada a apagar).
-- Tabela que não existir neste banco é pulada (to_regclass), para a migration
-- valer mesmo se algum módulo ainda não foi criado.
create or replace function public.apagar_minha_conta() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_apagados jsonb := '{}'::jsonb;
  v_n bigint;
  v_tabela text;
  v_coluna text;
  v_perfil_apagado boolean := false;
  v_login_apagado boolean := false;
begin
  if v_uid is null then
    raise exception 'sem login' using errcode = '42501';
  end if;

  -- Conteúdo de outras pessoas pendurado no meu (senão a FK segura o delete):
  -- comentários/reações nos meus posts, feitos nos meus desafios, golpes nas
  -- minhas incursões.
  if to_regclass('public.posts') is not null then
    if to_regclass('public.post_comentarios') is not null then
      delete from public.post_comentarios where post_id in (select id from public.posts where usuario_id = v_uid);
    end if;
    if to_regclass('public.post_reacoes') is not null then
      delete from public.post_reacoes where post_id in (select id from public.posts where usuario_id = v_uid);
    end if;
  end if;
  if to_regclass('public.desafios') is not null and to_regclass('public.desafio_feitos') is not null then
    delete from public.desafio_feitos where desafio_id in (select id from public.desafios where criado_por = v_uid);
  end if;
  if to_regclass('public.incursoes') is not null and to_regclass('public.incursao_golpes') is not null then
    delete from public.incursao_golpes where incursao_id in (select id from public.incursoes where criado_por = v_uid);
  end if;

  -- Guildas que eu criei: transfere para o membro mais antigo; sozinho, some
  -- junto com posts/desafios/membros dela.
  if to_regclass('public.grupos') is not null and to_regclass('public.membros') is not null then
    update public.grupos g
       set dono = (select m.usuario_id from public.membros m
                    where m.grupo_id = g.id and m.usuario_id <> v_uid
                    order by m.entrou_em asc nulls last limit 1)
     where g.dono = v_uid
       and exists (select 1 from public.membros m where m.grupo_id = g.id and m.usuario_id <> v_uid);
    if to_regclass('public.posts') is not null then
      delete from public.posts where grupo_id in (select id from public.grupos where dono = v_uid);
    end if;
    if to_regclass('public.desafios') is not null then
      delete from public.desafios where grupo_id in (select id from public.grupos where dono = v_uid);
    end if;
    delete from public.membros where grupo_id in (select id from public.grupos where dono = v_uid);
    delete from public.grupos where dono = v_uid;
  end if;

  -- Tabelas pessoais, sempre filtradas pelo meu uid.
  for v_tabela, v_coluna in
    select * from (values
      ('post_reacoes', 'usuario_id'), ('post_comentarios', 'usuario_id'), ('posts', 'usuario_id'),
      ('desafio_feitos', 'usuario_id'), ('desafios', 'criado_por'),
      ('incursao_golpes', 'usuario_id'), ('incursoes', 'criado_por'),
      ('treinos', 'usuario_id'), ('hiper', 'usuario_id'), ('agua', 'usuario_id'),
      ('conquistas', 'usuario_id'), ('evolucao', 'usuario_id'),
      ('cla_membros', 'usuario_id'), ('membros', 'usuario_id'),
      ('perfil_privado', 'id')
    ) as t(tabela, coluna)
  loop
    if to_regclass('public.' || v_tabela) is not null then
      execute format('delete from public.%I where %I = $1', v_tabela, v_coluna) using v_uid;
      get diagnostics v_n = row_count;
      v_apagados := v_apagados || jsonb_build_object(v_tabela, v_n);
    end if;
  end loop;

  -- Planos do Coach: os meus como aluno e os que eu montei como coach.
  if to_regclass('public.planos_coach') is not null then
    delete from public.planos_coach where aluno_id = v_uid or coach_id = v_uid;
    get diagnostics v_n = row_count;
    v_apagados := v_apagados || jsonb_build_object('planos_coach', v_n);
  end if;

  -- Métricas de uso: só apaga se a tabela guardar o dono; sem coluna de
  -- usuário é contagem anônima de marcos, sem dado individual.
  if to_regclass('public.eventos') is not null and exists (
    select 1 from information_schema.columns
     where table_schema = 'public' and table_name = 'eventos' and column_name = 'usuario_id'
  ) then
    delete from public.eventos where usuario_id = v_uid;
    get diagnostics v_n = row_count;
    v_apagados := v_apagados || jsonb_build_object('eventos', v_n);
  end if;

  -- Perfil e login por último. Se alguma FK desconhecida segurar um deles,
  -- o resto já apagado não volta atrás: o retorno diz o que ficou.
  begin
    delete from public.perfis where id = v_uid;
    v_perfil_apagado := true;
  exception when others then
    v_perfil_apagado := false;
  end;
  begin
    delete from auth.users where id = v_uid;
    v_login_apagado := true;
  exception when others then
    v_login_apagado := false;
  end;

  return jsonb_build_object('ok', v_perfil_apagado and v_login_apagado,
    'perfil_apagado', v_perfil_apagado, 'login_apagado', v_login_apagado,
    'apagados', v_apagados);
end $$;
revoke all on function public.apagar_minha_conta() from public, anon;
grant execute on function public.apagar_minha_conta() to authenticated;
