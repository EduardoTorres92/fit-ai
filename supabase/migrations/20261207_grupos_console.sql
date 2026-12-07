-- Grupos no console e limite por plano.
-- Grátis: até 2 grupos (contando os que criou e os que entrou). Pro: ilimitado.
-- O limite fica num gatilho em membros, então vale para criar (o dono entra pelo gatilho grupos_dono_entra),
-- entrar com código e qualquer insert direto. O admin passa por cima pelo console (fitai.admin_bypass).

create or replace function privado.limite_grupos() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(current_setting('fitai.admin_bypass', true), '') = '1' then return new; end if;
  if privado.plano_de(new.usuario_id) = 'gratis'
     and (select count(*) from public.membros where usuario_id = new.usuario_id and grupo_id <> new.grupo_id) >= 2 then
    raise exception 'limite_grupos_gratis' using errcode = 'P0001', hint = 'No plano grátis, cada pessoa pode estar em até 2 grupos.';
  end if;
  return new;
end $$;
revoke all on function privado.limite_grupos() from public, anon, authenticated;

drop trigger if exists membros_limite on public.membros;
create trigger membros_limite before insert on public.membros for each row execute function privado.limite_grupos();

-- Lista para o console: grupos com dono e membros
create or replace function public.admin_console_grupos() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  select coalesce(jsonb_agg(x order by x->>'criado'), '[]'::jsonb) into r from (
    select jsonb_build_object(
      'id', g.id, 'nome', g.nome, 'codigo', g.codigo, 'meta', g.meta_semanal, 'dono', g.dono,
      'criado', (g.criado_em at time zone 'America/Sao_Paulo')::date,
      'membros', coalesce((select jsonb_agg(jsonb_build_object(
          'id', m.usuario_id, 'nome', p.nome, 'email', u.email, 'plano', privado.plano_de(m.usuario_id),
          'entrou', (m.entrou_em at time zone 'America/Sao_Paulo')::date,
          'grupos', (select count(*) from public.membros m2 where m2.usuario_id = m.usuario_id)) order by m.entrou_em)
        from public.membros m left join public.perfis p on p.id = m.usuario_id left join auth.users u on u.id = m.usuario_id
        where m.grupo_id = g.id), '[]'::jsonb)
    ) x from public.grupos g
  ) s;
  return r;
end $$;

create or replace function privado.uid_por_email(p_email text) returns uuid
language sql stable security definer set search_path = '' as $$
  select id from auth.users where lower(email) = lower(btrim(p_email)) limit 1;
$$;
revoke all on function privado.uid_por_email(text) from public, anon, authenticated;

create or replace function public.admin_grupo_criar(p_nome text, p_meta integer, p_dono_email text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_dono uuid; v_id uuid;
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if coalesce(btrim(p_nome), '') = '' then raise exception 'nome_vazio'; end if;
  v_dono := coalesce(privado.uid_por_email(p_dono_email), (select auth.uid()));
  if p_dono_email is not null and btrim(p_dono_email) <> '' and privado.uid_por_email(p_dono_email) is null then raise exception 'email_nao_encontrado'; end if;
  perform set_config('fitai.admin_bypass', '1', true);
  insert into public.grupos (nome, meta_semanal, dono) values (left(btrim(p_nome), 60), least(500, greatest(1, coalesce(p_meta, 12))), v_dono) returning id into v_id;
  return v_id;
end $$;

create or replace function public.admin_grupo_editar(p_grupo uuid, p_nome text, p_meta integer) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if coalesce(btrim(p_nome), '') = '' then raise exception 'nome_vazio'; end if;
  update public.grupos set nome = left(btrim(p_nome), 60), meta_semanal = least(500, greatest(1, coalesce(p_meta, meta_semanal))) where id = p_grupo;
end $$;

create or replace function public.admin_grupo_add(p_grupo uuid, p_email text) returns void
language plpgsql security definer set search_path = '' as $$
declare v uuid;
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  v := privado.uid_por_email(p_email);
  if v is null then raise exception 'email_nao_encontrado'; end if;
  perform set_config('fitai.admin_bypass', '1', true);
  insert into public.membros (grupo_id, usuario_id) values (p_grupo, v) on conflict do nothing;
end $$;

create or replace function public.admin_grupo_remover(p_grupo uuid, p_usuario uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if exists (select 1 from public.grupos where id = p_grupo and dono = p_usuario) then raise exception 'remover_dono'; end if;
  delete from public.membros where grupo_id = p_grupo and usuario_id = p_usuario;
end $$;

create or replace function public.admin_grupo_dono(p_grupo uuid, p_usuario uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if not exists (select 1 from public.membros where grupo_id = p_grupo and usuario_id = p_usuario) then raise exception 'nao_e_membro'; end if;
  update public.grupos set dono = p_usuario where id = p_grupo;
end $$;

create or replace function public.admin_grupo_excluir(p_grupo uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.eh_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  delete from public.grupos where id = p_grupo; -- membros, posts, desafios e incursões vão junto (cascade)
end $$;

revoke all on function public.admin_console_grupos(), public.admin_grupo_criar(text, integer, text), public.admin_grupo_editar(uuid, text, integer),
  public.admin_grupo_add(uuid, text), public.admin_grupo_remover(uuid, uuid), public.admin_grupo_dono(uuid, uuid), public.admin_grupo_excluir(uuid) from public, anon;
grant execute on function public.admin_console_grupos(), public.admin_grupo_criar(text, integer, text), public.admin_grupo_editar(uuid, text, integer),
  public.admin_grupo_add(uuid, text), public.admin_grupo_remover(uuid, uuid), public.admin_grupo_dono(uuid, uuid), public.admin_grupo_excluir(uuid) to authenticated;
