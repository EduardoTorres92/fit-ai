import { createClient } from "@supabase/supabase-js";
import { SB_URL, SB_KEY } from "./config.js";

const redirectTo = () => `${location.origin}/console/`;

export const sb = createClient(SB_URL, SB_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export async function getSession() {
  const { data } = await sb.auth.getSession();
  return data.session;
}

export async function getUser() {
  const s = await getSession();
  return s?.user ?? null;
}

export async function signInPassword(email, password) {
  return sb.auth.signInWithPassword({ email: email.trim(), password });
}

export async function signUp(email, password, nome) {
  return sb.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: { nome: String(nome || "").trim().slice(0, 60) },
      emailRedirectTo: redirectTo(),
    },
  });
}

export async function signInGoogle() {
  const redirectToUrl = redirectTo();
  const { data, error } = await sb.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: redirectToUrl },
  });
  if (error) return { data, error };
  if (data?.url) {
    window.location.assign(data.url);
    return { data, error: null };
  }
  return {
    data,
    error: new Error(
      "Não recebi a URL do Google. Confira no Supabase: Auth → Providers (Google) e URL Configuration (redirect " +
        redirectToUrl +
        ").",
    ),
  };
}

export async function signOut() {
  await sb.auth.signOut();
}

export async function fetchPapeis(uid) {
  const { data, error } = await sb.from("app_papeis").select("papel").eq("usuario_id", uid);
  if (error) throw error;
  return (data || []).map((r) => r.papel);
}

export async function fetchCoachSolicitacao(uid) {
  const { data, error } = await sb
    .from("coach_solicitacoes")
    .select("id, status, nome_desejado, criado_em, nota")
    .eq("usuario_id", uid)
    .order("criado_em", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function solicitarCoach(nomeDesejado) {
  const uid = (await getUser())?.id;
  if (!uid) throw new Error("login");
  const { error } = await sb.from("coach_solicitacoes").insert({
    usuario_id: uid,
    nome_desejado: nomeDesejado.trim().slice(0, 80),
    status: "pending",
  });
  if (error) throw error;
}

export async function fetchWorkspace(uid) {
  const { data, error } = await sb
    .from("coach_workspaces")
    .select("id, nome, slug, criado_em")
    .eq("usuario_id", uid)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export function onAuthChange(cb) {
  return sb.auth.onAuthStateChange((_ev, session) => cb(session));
}