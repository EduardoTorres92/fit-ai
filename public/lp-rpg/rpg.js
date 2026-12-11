/* Nexus Quest · página de entrada RPG: cartas dos mestres e entradas suaves */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // topo fica sólido ao rolar
  const topo = $("[data-topo]");
  const rolar = () => topo.classList.toggle("solido", scrollY > 30);
  addEventListener("scroll", rolar, { passive: true }); rolar();

  // cartas dos mestres: só os seis da arte, sem alternância mestres/mestras
  const MESTRES = [
    { nome: "Orion", ic: "🛡️", estilo: "Gladiador", trilha: "Academia", lema: "Arena, carga e glória.", img: "./assets/login-hero.svg", classe: " mestre__carta--orion" },
    { nome: "Mei", ic: "🥋", estilo: "Monge", trilha: "Calistenia", lema: "Calma, controle, cada repetição perfeita.", img: "./assets/estilos/monge-f.webp" },
    { nome: "Takeshi", ic: "⚔️", estilo: "Ronin", trilha: "Híbridos", lema: "Sem mestre, sem caminho único.", img: "./assets/estilos/ronin-m.webp" },
    { nome: "Freya", ic: "🪓", estilo: "Berserker", trilha: "Cross", lema: "Fúria nórdica em cada WOD.", img: "./assets/estilos/berserker-f.webp" },
    { nome: "Zion", ic: "🏹", estilo: "Batedor", trilha: "Corrida", lema: "Os primeiros a chegar, os últimos a cansar.", img: "./assets/estilos/batedor-m.webp" },
    { nome: "Kaya", ic: "🏹", estilo: "Batedora", trilha: "Corrida", lema: "O Caminho da Águia, um quilômetro de cada vez.", img: "./assets/estilos/batedor-f.webp" },
  ];
  const lista = $("[data-mestres]");
  if (lista) lista.innerHTML = MESTRES.map((M) => `<li class="mestre surge on">
      <div class="mestre__carta${M.classe || ""}"><img src="${M.img}" alt="Carta de ${M.nome}, ${M.estilo} do Nexus Quest" width="600" height="900" loading="lazy"></div>
      <h3>${M.nome}</h3><small>${M.ic} ${M.estilo} · ${M.trilha}</small><p>${M.lema}</p></li>`).join("");

  // entradas suaves
  if (!reduzido && "IntersectionObserver" in window) {
    const alvos = $$(".secao__cab, .fase, .quest, .trilha, .coach__txt, .coach__tela, .faq details, .final__txt, .jogue__cartao, .goblin__carta, .goblin__txt");
    alvos.forEach((el) => el.classList.add("surge"));
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("on"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    alvos.forEach((el) => io.observe(el));
  }
})();
