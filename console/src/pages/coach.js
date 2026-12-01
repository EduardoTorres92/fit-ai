import { fetchWorkspace } from "../auth.js";

export async function renderCoachHome(uid) {
  const ws = await fetchWorkspace(uid);
  return `<div class="page">
    <header class="page-head"><h1>${ws?.nome || "Seu workspace"}</h1>
      <p>${ws ? `Slug: <code>${ws.slug}</code>` : "Workspace ativo."}</p></header>
    <div class="placeholder-card">
      <h2>Próximo passo (M2)</h2>
      <p>Convidar alunos, ver treinos e atribuir planos.</p>
    </div>
  </div>`;
}