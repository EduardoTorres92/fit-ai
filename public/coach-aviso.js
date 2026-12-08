(function () {
  const KEY = "fitai-coach-avisos-v1";

  function ler() {
    try {
      const j = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(j) ? j : [];
    } catch {
      return [];
    }
  }

  function gravar(lista) {
    try {
      localStorage.setItem(KEY, JSON.stringify(lista));
    } catch {}
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function naoLidos() {
    return ler().filter((a) => !a.lido);
  }

  function marcarLido(id) {
    gravar(ler().map((a) => (a.id === id ? { ...a, lido: true } : a)));
  }

  function icone(tipo) {
    if (tipo === "video") return "🎬";
    if (tipo === "desafio") return "🏆";
    return "💬";
  }

  function html() {
    const lista = naoLidos();
    if (!lista.length) return "";
    const a = lista[0];
    return `<div class="coach-aviso" data-coach-aviso="${esc(a.id)}">
      <span class="coach-aviso-ic" aria-hidden="true">${icone(a.tipo)}</span>
      <div class="coach-aviso-corpo">
        <strong>Seu coach</strong>
        <p><b>${esc(a.titulo)}</b>${a.texto ? ` — ${esc(a.texto)}` : ""}</p>
      </div>
      <button type="button" class="coach-aviso-fechar" data-coach-fechar="${esc(a.id)}">Dispensar</button>
    </div>`;
  }

  document.addEventListener("click", (e) => {
    const id = e.target.closest("[data-coach-fechar]")?.dataset?.coachFechar;
    if (!id) return;
    marcarLido(id);
    e.target.closest(".coach-aviso")?.remove();
  });

  window.fitaiCoachAvisos = { html, naoLidos, marcarLido };
})();