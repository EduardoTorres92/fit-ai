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
    localStorage.setItem(KEY, JSON.stringify(lista.slice(0, 30)));
  } catch {}
}

export function pushAviso({ tipo, titulo, texto }) {
  const avisos = ler();
  const item = {
    id: `av-${Date.now()}`,
    tipo: tipo || "mensagem",
    titulo: String(titulo || "Mensagem do seu coach"),
    texto: String(texto || ""),
    ts: Date.now(),
    lido: false,
  };
  avisos.unshift(item);
  gravar(avisos);
  return item;
}

export function listarAvisosNaoLidos() {
  return ler().filter((a) => !a.lido);
}

export function marcarLido(id) {
  const avisos = ler().map((a) => (a.id === id ? { ...a, lido: true } : a));
  gravar(avisos);
}

export function marcarTodosLidos() {
  gravar(ler().map((a) => ({ ...a, lido: true })));
}