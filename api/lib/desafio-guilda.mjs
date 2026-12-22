// Desafiar a guilda: convidar uma ou mais pessoas para o desafio de 7 dias (boss)
// que está disponível PARA CADA UMA, conforme o que ela já concluiu e o nível dela.
// A mesma regra roda no cliente (public/app.js, função cgDisponivel) para montar a
// lista; aqui ela é a conferência do servidor antes de notificar — o cliente não
// manda no texto nem na disponibilidade.
// Os convites em si moram no config sincronizado de quem desafia (cgEnviados) e a
// resposta no config de quem recebe (cgResp), igual ao convite de dupla (d7.dupla):
// a guilda já lê o config uns dos outros, então não precisa de tabela nova.

export const DESAFIOS_D7 = [
  { k: "recruta", nome: "Desafio do Goblin" },
  { k: "kobold", nome: "Desafio do Kobold", requer: "recruta" },
  { k: "troll", nome: "Desafio do Troll da Ponte", requer: "kobold", nivelMin: 11 },
];
export const desafioD7 = (k) => DESAFIOS_D7.find((d) => d.k === k) || null;

// Primeira conclusão arquivada no config (Goblin em d7Feito, os outros em d7FeitoK)
const concluido = (k, c) => !!(k === "recruta" ? c?.d7Feito : c?.d7FeitoK?.[k]);
const diasFeitos = (d) => (d?.dias || []).filter((x) => x?.em).length;

// O que dá para desafiar esta pessoa agora, a partir do config sincronizado dela.
// Devolve { k, nome } do desafio disponível ou { k: null, motivo } explicando a trava.
export function desafioDisponivel(c = {}) {
  const d = c?.d7;
  if (d && !d.fim && diasFeitos(d) < 7) {
    const atual = desafioD7(d.k) || DESAFIOS_D7[0];
    return { k: null, motivo: d.espera ? "convite de dupla pendente" : `já está no ${atual.nome}`, atual: atual.k };
  }
  const prox = DESAFIOS_D7.find((x) => (!x.requer || concluido(x.requer, c)) && !concluido(x.k, c));
  if (!prox) return { k: null, motivo: "já concluiu todos os desafios" };
  if (prox.nivelMin && (Number(c?.nivel_xp) || 1) < prox.nivelMin)
    return { k: null, motivo: `nível ${prox.nivelMin} necessário para o ${prox.nome}`, travado: prox.k };
  return { k: prox.k, nome: prox.nome };
}

const DIA = 86400000;
const dataOk = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
// Convite vale 7 dias contando o dia do envio + 7 (responder até em+7)
export const conviteExpirado = (em, hoje) =>
  !dataOk(em) || !dataOk(hoje) || Date.parse(`${hoje}T12:00:00Z`) - Date.parse(`${em}T12:00:00Z`) > 7 * DIA;

// Já existe convite ativo meu para esta pessoa? (enviado, sem resposta, sem expirar)
// enviados = meu config.cgEnviados; respDela = config.cgResp de quem recebe.
export function conviteAtivo(enviados, respDela, de, para, hoje) {
  return (Array.isArray(enviados) ? enviados : []).some((x) =>
    x?.para === para && desafioD7(x.k) && !conviteExpirado(x.em, hoje) && !respDela?.[`${de}:${x.em}`]);
}

// Estado de um convite enviado, para quem desafiou acompanhar:
// aceito/recusado (resposta dela), concluido/em-andamento (ela começou o desafio),
// expirado (passou de 7 dias) ou aguardando.
export function estadoConvite(convite, de, configDela, hoje) {
  const resp = configDela?.cgResp?.[`${de}:${convite?.em}`]?.r;
  if (resp === "aceito" || resp === "recusado") return resp;
  const d = configDela?.d7;
  if (d && (d.k || "recruta") === convite?.k && d.ini && convite?.em && d.ini >= convite.em)
    return d.fim || diasFeitos(d) >= 7 ? "concluido" : "aceito";
  if (conviteExpirado(convite?.em, hoje)) return "expirado";
  return "aguardando";
}
