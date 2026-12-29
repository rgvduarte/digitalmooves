/* Dados da plataforma. Autor: Gonçalo Duarte.
   Para mudar formatos, valores ou programas, altere só este ficheiro. */
const DM = {
  tel: "351931119679",
  mail: "geral@digitalmoovesagency.com",

  /* Momentos com música: s = pôr do sol, d = jantar, p = festa */
  momentos: {
    s: { nome: "Pôr do sol", hora: 18, fim: 21 },
    d: { nome: "Jantar", hora: 21, fim: 23 },
    p: { nome: "Festa", hora: 23, fim: 26 }
  },

  zonas: { lis: "Lisboa", cas: "Cascais", alg: "Algarve" },
  ambientes: { 1: "Discreto", 2: "Com energia", 3: "Festa a sério" },

  /* Formatos artísticos. Valores indicativos por atuação, em euros. */
  formatos: [
    { id: "a1", nome: "Saxofone com DJ", tipo: "Músico", m: "s", som: "Deep house com sax ao vivo", fmt: "Solo e DJ", dur: "2 × 60 min", min: 450, max: 700, cena: "sax" },
    { id: "a4", nome: "DJ balearic", tipo: "DJ", m: "s", som: "Balearic e nu-disco", fmt: "DJ set", dur: "3 horas", min: 400, max: 650, cena: "dj" },
    { id: "a8", nome: "Fado contemporâneo", tipo: "Live act", m: "s", som: "Fado de hoje, em acústico", fmt: "Voz e guitarra portuguesa", dur: "2 × 40 min", min: 700, max: 1000, cena: "duo" },
    { id: "a2", nome: "Duo de voz e guitarra", tipo: "Live act", m: "d", som: "Soul, bossa e acústico", fmt: "Duo", dur: "3 × 45 min", min: 600, max: 900, cena: "duo" },
    { id: "a5", nome: "Quarteto de jazz", tipo: "Banda", m: "d", som: "Jazz, swing e standards", fmt: "Quarteto", dur: "2 × 60 min", min: 1200, max: 1800, cena: "banda" },
    { id: "a11", nome: "DJ lounge", tipo: "DJ", m: "d", som: "Lounge, downtempo e jazz-house", fmt: "DJ set", dur: "3 horas", min: 350, max: 550, cena: "dj" },
    { id: "a12", nome: "Anfitrião bilingue", tipo: "Performer", m: "d", som: "Apresenta e conduz o evento", fmt: "Host", dur: "Todo o evento", min: 500, max: 900, cena: "fala" },
    { id: "a3", nome: "DJ de afro house", tipo: "DJ", m: "p", som: "Afro house e melodic", fmt: "DJ set", dur: "3 horas", min: 700, max: 1200, cena: "dj" },
    { id: "a9", nome: "Banda de disco e funk", tipo: "Banda", m: "p", som: "Disco, funk, anos 80 e 90", fmt: "6 elementos", dur: "2 × 50 min", min: 2500, max: 3800, cena: "banda" },
    { id: "a6", nome: "Violino elétrico", tipo: "Músico", m: "p", som: "Violino ao vivo sobre house", fmt: "Solo com DJ residente", dur: "3 × 20 min", min: 500, max: 800, cena: "violino" },
    { id: "a10", nome: "Percussão ao vivo", tipo: "Músico", m: "p", som: "Percussão sobre o DJ", fmt: "Solo", dur: "3 × 30 min", min: 400, max: 650, cena: "perc" },
    { id: "a7", nome: "Performance aérea", tipo: "Performer", m: "p", som: "Dança e acrobacia aérea", fmt: "2 performers", dur: "3 entradas", min: 900, max: 1500, cena: "aereo" }
  ],

  /* Programas de partida. [hora, título, descrição, cena, momento musical] */
  ocasioes: {
    team: { nome: "Team building", de: 9.5, ate: 20, abre: 12.5, linhas: [
      [10, "Receção da equipa", "Boas-vindas e apresentação do dia.", "chegada"],
      [10.5, "Desporto e dinâmicas", "Jogos em equipa, ao ar livre.", "mexer"],
      [12.5, "Respiração guiada", "Uma pausa para todos, com auscultadores.", "respirar"],
      [13.5, "Mesa partilhada", "Almoço longo, na mesma mesa.", "mesa"],
      [18, "Música ao pôr do sol", "O dia acaba com um copo e música ao vivo.", "palco", "s"]] },
    empresa: { nome: "Evento de empresa", de: 14.5, ate: 23.5, abre: 20.2, linhas: [
      [15, "Receção", "Pórtico de entrada e materiais com a sua marca.", "chegada"],
      [15.5, "Reunião geral ou lançamento", "Palco, som e imagem prontos para quem fala.", "fala"],
      [18, "Cocktail ao pôr do sol", "Bebidas e música, para as pessoas conversarem.", "palco", "s"],
      [21, "Jantar", "Serviço e música ao mesmo ritmo.", "mesa", "d"]] },
    festa: { nome: "Jantar ou festa", de: 18, ate: 26, abre: 21.6, linhas: [
      [19, "Boas-vindas", "Cocktails de autor e música ao vivo.", "palco", "s"],
      [21, "Jantar", "Música, performance e serviço ao mesmo ritmo.", "mesa", "d"],
      [23, "Festa", "O jantar passa a festa sem mudar de espaço.", "pista", "p"]] },
    residencia: { nome: "Noites no meu espaço", de: 17.5, ate: 26, abre: 23.4, linhas: [
      [18, "Sunset", "Do fim do trabalho ao pôr do sol.", "palco", "s"],
      [21, "Dinner", "Jantar com música ao vivo.", "mesa", "d"],
      [23, "Dinner party", "O jantar transforma-se em festa.", "pista", "p"]] }
  }
};

/* Sugestão da curadoria: um formato por momento, conforme ambiente e número de pessoas. */
DM.sugerir = (m, v, n) => ({
  s: { 1: "a8", 2: "a4", 3: "a1" },
  d: { 1: "a11", 2: "a2", 3: "a5" },
  p: { 1: "a6", 2: "a3", 3: n >= 120 ? "a9" : "a3" }
})[m][v];
DM.f = id => DM.formatos.find(a => a.id === id);
DM.eur = n => String(n).replace(/\B(?=(\d{3})+$)/g, ".") + " €";
DM.hora = h => { h = Math.round(h * 4) / 4; const m = Math.round(h % 1 * 60); return Math.floor(h) % 24 + "h" + (m ? String(m).padStart(2, "0") : ""); };
DM.wa = t => "https://wa.me/" + DM.tel + "?text=" + encodeURIComponent(t);
DM.mailto = (s, t) => "mailto:" + DM.mail + "?subject=" + encodeURIComponent(s) + "&body=" + encodeURIComponent(t);

/* Plano do visitante. Fica guardado neste browser e pode seguir por link (sem dados pessoais). */
DM.plano = {
  s: { t: "empresa", n: 80, z: "lis", v: 2, d: "", noites: 5, a: {} },
  ler() {
    let g = {};
    try { g = JSON.parse(localStorage.getItem("dm-plano")) || {}; } catch (e) {}
    const q = new URLSearchParams(location.search);
    if (q.has("t")) {
      g = { t: q.get("t"), n: q.get("n"), z: q.get("z"), v: q.get("v"), d: q.get("d") || "", noites: q.get("r"), a: {} };
      (q.get("a") || "").split(",").forEach(x => { const [m, id] = x.split(":"); g.a[m] = id; });
    }
    const s = this.s;
    if (DM.ocasioes[g.t]) s.t = g.t;
    if (+g.n >= 10) s.n = Math.min(500, Math.round(+g.n));
    if (DM.zonas[g.z]) s.z = g.z;
    if (DM.ambientes[g.v]) s.v = +g.v;
    if (/^\d{4}-\d\d-\d\d$/.test(g.d)) s.d = g.d;
    if (+g.noites === 10) s.noites = 10;
    for (const m of "sdp") { const id = g.a && g.a[m]; if (id === "0" || (DM.f(id) && DM.f(id).m === m)) s.a[m] = id; }
  },
  guardar() { try { localStorage.setItem("dm-plano", JSON.stringify(this.s)); } catch (e) {} },
  /* formato escolhido para um momento; as escolhas do visitante têm prioridade */
  formato(m) { const c = this.s.a[m]; return c === "0" ? null : DM.f(c || DM.sugerir(m, this.s.v, this.s.n)); },
  linhas() {
    const l = DM.ocasioes[this.s.t].linhas.map(([h, t, d, cena, m]) => ({ h, t, d, cena, m }));
    for (const m of "sdp") if (this.s.a[m] && this.s.a[m] !== "0" && !l.some(x => x.m === m))
      l.push({ h: DM.momentos[m].hora, t: DM.momentos[m].nome, d: "Momento que juntou ao programa.", cena: m === "p" ? "pista" : m === "d" ? "mesa" : "palco", m, extra: true });
    return l.sort((a, b) => a.h - b.h);
  },
  total() {
    const f = this.linhas().filter(l => l.m).map(l => this.formato(l.m)).filter(Boolean);
    return f.length ? { min: f.reduce((s, a) => s + a.min, 0), max: f.reduce((s, a) => s + a.max, 0), n: f.length } : null;
  },
  link() {
    const s = this.s, q = new URLSearchParams({ t: s.t, n: s.n, z: s.z, v: s.v });
    if (s.d) q.set("d", s.d);
    if (s.t === "residencia") q.set("r", s.noites);
    const a = Object.entries(s.a).map(x => x.join(":")).join(",");
    return location.origin + location.pathname + "?" + q + (a ? "&a=" + a : "") + "#plano";
  },
  data() { return this.s.d ? new Date(this.s.d + "T12:00").toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : ""; }
};
