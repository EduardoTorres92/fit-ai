export function renderSignIn({ modo = "entrar", erro = "" }) {
  const cad = modo === "cadastro";
  return `<div class="sign-wrap">
    <div class="sign-visual" aria-hidden="true">
      <div class="sign-glow"></div>
      <img src="/assets/login-hero.webp" alt="" class="sign-photo">
    </div>
    <section class="sign-panel" aria-labelledby="sign-titulo">
      <img src="/assets/logo-nexus-quest.svg" width="72" height="72" alt="Nexus Quest" class="sign-logo">
      <h1 id="sign-titulo">Console Nexus Quest</h1>
      <p class="sign-sub">Administração da plataforma (usuários, grupos, métricas).</p>
      <div class="sign-tabs" role="tablist">
        <button type="button" role="tab" data-modo="entrar" aria-selected="${!cad}">Entrar</button>
        <button type="button" role="tab" data-modo="cadastro" aria-selected="${cad}">Criar conta</button>
      </div>
      <form id="form-sign" class="sign-form" novalidate>
        ${cad ? `<label class="fld"><span>Nome</span><input name="nome" autocomplete="name" required></label>` : ""}
        <label class="fld"><span>E-mail</span><input name="email" type="email" autocomplete="email" required></label>
        <label class="fld"><span>Senha</span><input name="senha" type="password" autocomplete="${cad ? "new-password" : "current-password"}" minlength="6" required></label>
        <p class="sign-erro" role="alert">${erro}</p>
        <button type="submit" class="btn btn-primary">${cad ? "Criar conta" : "Entrar"}</button>
      </form>
      <button type="button" class="btn btn-google" id="btn-google">
        <img src="/assets/google.svg" width="18" height="18" alt=""> Continuar com Google
      </button>
      <p class="sign-hint">Atletas: <a href="/app">/app</a> · Coach: <a href="/coach/">/coach</a></p>
    </section>
  </div>`;
}

export function renderCoachRequest({ erro = "" }) {
  return `<div class="sign-wrap sign-wrap--narrow">
    <section class="sign-panel" aria-labelledby="coach-titulo">
      <h1 id="coach-titulo">Quer ser coach?</h1>
      <p class="sign-sub">Envie uma solicitação. O time admin aprova antes de liberar o workspace.</p>
      <form id="form-coach-req" class="sign-form" novalidate>
        <label class="fld"><span>Nome do workspace</span><input name="nome" placeholder="Ex.: Studio Torres" maxlength="80" required></label>
        <p class="sign-erro" role="alert">${erro}</p>
        <button type="submit" class="btn btn-primary">Enviar solicitação</button>
      </form>
      <button type="button" class="btn btn-ghost" id="btn-sair">Sair</button>
    </section>
  </div>`;
}

export function renderPending() {
  return `<div class="sign-wrap sign-wrap--narrow">
    <section class="sign-panel sign-panel--wait" aria-live="polite">
      <span class="wait-ico" aria-hidden="true">⏳</span>
      <h1>Aguardando aprovação</h1>
      <p>Sua solicitação de coach está na fila do admin. Você recebe acesso ao workspace quando for aprovado.</p>
      <button type="button" class="btn btn-ghost" id="btn-sair">Sair</button>
    </section>
  </div>`;
}