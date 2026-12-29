/* A cena: o céu, o lugar e as pessoas respondem ao plano. Autor: Gonçalo Duarte. */
const Cena = (() => {
  /* [hora, topo, meio, horizonte]: tarde, hora dourada, hora azul, noite */
  const CEUS = [
    [9, "#5aaee3", "#9fd2ee", "#dceff7"], [16, "#62acd9", "#a9d3e6", "#fbe6c3"], [18.5, "#4a90bf", "#c5bfae", "#ffc274"],
    [20, "#1c5189", "#a8737e", "#ff8f45"], [21.5, "#0b2f60", "#32527f", "#e8683a"], [23.5, "#071a34", "#0e325c", "#23588c"], [26, "#051226", "#0a2547", "#164270"]];
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { a = typeof a === "string" ? rgb(a) : a; b = typeof b === "string" ? rgb(b) : b; return a.map((v, i) => Math.round(v + (b[i] - v) * k)); };
  const css = c => `rgb(${c})`;
  const lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const TAPETE = ["#ff4b2b", "#ffd25e", "#f7f3ea", "#12508f"];

  /* Pessoa em silhueta, contra a luz. Pés em (0,0), cerca de 100 unidades de altura.
     Só os instrumentos têm cor: a música é o que se destaca. */
  function pessoa(x, y, e, pose, i, extra = "") {
    const saia = i % 3 === 0, braco = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    const B = {
      pe: braco("M-11-70Q-19-57-9-46") + braco("M11-70Q23-60 15-78"),
      festa: braco("M-11-71Q-26-86-19-109") + braco("M11-71Q26-84 23-107"),
      um: braco("M-11-70Q-20-58-13-44") + braco("M11-71Q24-86 18-113"),
      corre: braco("M-11-71L-27-61L-20-76") + braco("M11-71L26-64L33-78"),
      zen: braco("M-11-71Q-29-92-3-119") + braco("M11-71Q29-92 3-119"),
      telefone: braco("M-11-70Q-19-57-13-44") + braco("M11-71L22-86L20-104") + `<rect x="15" y="-114" width="8" height="13" rx="1.500" fill="var(--ecra,#dff2ff)"/>`
    }[pose] || "";
    const pernas = pose === "zen" ? `<path d="M-30-2Q-22-22 0-24Q22-22 30-2Q0 7-30-2Z"/>`
      : pose === "corre" ? `<path d="M-3-46L-9-25L-28-15M4-46L16-26L9-2" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`
      : saia ? `<path d="M-9-52H9L15-24Q0-19-15-24ZM-7-26L-5 0H-1L-1-26ZM7-26L6 0H2L1-26Z"/>`
      : `<path d="M-10-50H10L10-26L8 0H2L0-36L-3 0H-9L-11-26Z"/>`;
    const cabeca = [`<ellipse cy="-92" rx="8.500" ry="10"/>`, `<ellipse cy="-92" rx="8.500" ry="10"/><path d="M-9-93Q-13-104 0-105Q13-104 10-90L13-72Q6-78 0-80Q-8-78-13-72Z"/>`, `<ellipse cy="-92" rx="8.500" ry="10"/><circle cx="-5" cy="-105" r="5.500"/>`, `<circle cy="-95" r="13"/><ellipse cy="-90" rx="8.500" ry="10"/>`, `<ellipse cy="-92" rx="8.500" ry="10"/><path d="M-9-95H15V-98Q8-104 0-104Q-8-103-9-95Z"/>`][i * 7 % 5];
    const forma = pernas + `<g transform="translate(0 ${pose === "zen" ? 28 : 0})"><path d="M-13-70Q-13-79 0-80Q13-79 13-70L10-48H-10Z"/>${B}<rect x="-3.500" y="-86" width="7" height="9"/>${cabeca}</g>`;
    return `<g transform="translate(${x} ${y}) scale(${(e * (.94 + i * 37 % 13 / 100)).toFixed(3)} ${e})"><ellipse cx="4" cy="1" rx="${pose === "zen" ? 34 : 17}" ry="4" fill="#071a34" opacity=".3"/><g class="p" style="--a:${-(i % 7) * .13}s"><g class="contraluz" transform="translate(1.900 -1.700)">${forma}</g><g class="vulto">${forma}</g>${extra}</g></g>`;
  }

  const palco = `<ellipse cx="980" cy="668" rx="190" ry="34" fill="#071a34"/><ellipse cx="980" cy="656" rx="190" ry="34" fill="#a3200c"/><ellipse cx="980" cy="653" rx="172" ry="27" fill="#ff4b2b"/>`;
  const colunas = [[812, 660], [1148, 660]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-17 0V-96H17V0Z" fill="#071a34"/><path d="M9 0V-96H17V0Z" fill="#040d1b"/><circle cx="-3" cy="-28" r="12" fill="#1d4f86"/><circle cx="-3" cy="-68" r="8" fill="#1d4f86"/></g>`).join("");
  const mesaDJ = `<g transform="translate(980 660)"><path d="M-66-48H66L58 0H-58Z" fill="#ffd25e"/><path d="M20-48H66L58 0H20Z" fill="#e0a92e"/><rect x="-70" y="-56" width="140" height="10" rx="3" fill="#071a34"/><circle cx="-38" cy="-56" r="13" fill="#f7f3ea"/><circle cx="38" cy="-56" r="13" fill="#f7f3ea"/><circle cx="-38" cy="-56" r="4" fill="#071a34"/><circle cx="38" cy="-56" r="4" fill="#071a34"/></g>`;
  const micro = x => `<path d="M${x} 662V584" stroke="#071a34" stroke-width="3"/><circle cx="${x}" cy="580" r="5" fill="#071a34"/>`;
  const sax = `<path d="M8-72Q22-66 17-42Q14-28 26-32Q32-36 31-46" fill="none" stroke="#ffd25e" stroke-width="6" stroke-linecap="round"/>`;
  const guitarra = `<g transform="rotate(-24 0 -54)"><path d="M4-56H48" stroke="#e0a92e" stroke-width="5"/><ellipse cx="-4" cy="-55" rx="15" ry="11" fill="#ffd25e"/><circle cx="-2" cy="-55" r="4" fill="#e0a92e"/></g>`;
  const violino = `<g transform="rotate(-20 12 -76)"><path d="M10-76H44" stroke="#071a34" stroke-width="4"/><path d="M4-83Q12-86 14-79Q18-86 26-82V-70Q18-66 14-73Q12-66 4-69Z" fill="#c9463c"/></g><path d="M-10-68Q-2-52 22-62" fill="none" stroke="#071a34" stroke-width="6" stroke-linecap="round"/><path d="M8-48L34-92" stroke="#f7f3ea" stroke-width="2.500"/>`;
  const bateria = `<g transform="translate(1010 646)"><circle cy="-20" r="21" fill="#f7f3ea"/><circle cy="-20" r="14" fill="#ffd25e"/><rect x="-42" y="-34" width="22" height="18" rx="3" fill="#ff4b2b"/><rect x="20" y="-34" width="22" height="18" rx="3" fill="#ff4b2b"/><path d="M-50-58H-20M22-60H54" stroke="#ffd25e" stroke-width="4" stroke-linecap="round"/></g>`;
  const ATUA = {
    dj: () => pessoa(980, 650, 1.15, "um", 1) + mesaDJ,
    sax: () => pessoa(1010, 646, 1.1, "um", 4) + `<g transform="translate(40)">${mesaDJ}</g>` + pessoa(880, 668, 1.2, "", 9, sax),
    duo: () => pessoa(925, 664, 1.2, "pe", 3) + micro(944) + pessoa(1035, 664, 1.2, "", 6, guitarra),
    banda: () => pessoa(1010, 632, 1.1, "festa", 2) + bateria + pessoa(880, 664, 1.15, "", 5, guitarra) + pessoa(955, 674, 1.2, "um", 11) + micro(978) + pessoa(1090, 664, 1.15, "", 8, sax),
    violino: () => `<g transform="translate(40)">${pessoa(980, 650, 1.1, "um", 4)}${mesaDJ}</g>` + pessoa(880, 668, 1.2, "", 9, violino),
    perc: () => pessoa(1010, 632, 1.15, "festa", 6) + bateria,
    aereo: () => `<path d="M980 330V440" stroke="#f7f3ea" stroke-width="2"/><circle cx="980" cy="500" r="60" fill="none" stroke="#ffd25e" stroke-width="6"/>` + pessoa(980, 556, 1, "festa", 10) + pessoa(900, 668, 1.15, "festa", 7),
    fala: () => `<path d="M850 636V480H1110V636Z" fill="#071a34"/><path d="M860 490H1100V626H860Z" fill="#f7f3ea"/><path d="M905 598L938 520L960 566L982 520L1015 598H990L980 560L960 604L940 560L930 598Z" fill="#ffd25e" transform="translate(20 0)"/>` + pessoa(900, 668, 1.2, "um", 5) + micro(925)
  };

  function pessoas(cena, n, ato) {
    const N = Math.round((6 + 44 * Math.sqrt(lim((n - 10) / 490))) * (cena === "respirar" ? .5 : 1) * (estreito.matches ? .8 : 1)), out = [];
    let s = 11; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    if (cena === "mesa") {
      const k = Math.min(15, 5 + Math.round(N / 3)), x0 = 720 - k * 32, w = k * 64; let t = "";
      for (let i = 0; i < k; i++) t += pessoa(x0 + 32 + i * 64, 716, 1.15, i % 4 ? "pe" : "um", i + 2);
      t += `<path d="M${x0 - 18} 664H${x0 + w + 18}L${x0 + w + 34} 700H${x0 - 34}Z" fill="#f7f3ea"/><path d="M${x0 - 34} 700H${x0 + w + 34}V744H${x0 - 34}Z" fill="#c9d6e0"/>`;
      for (let i = 0; i < k; i++) t += `<ellipse cx="${x0 + 32 + i * 64}" cy="684" rx="17" ry="6" fill="#ff4b2b"/><path d="M${x0 + 58 + i * 64} 686V672M${x0 + 53 + i * 64} 660Q${x0 + 58 + i * 64} 682 ${x0 + 63 + i * 64} 660Z" stroke="#bcdcef" stroke-width="2" fill="#ffd25e"/>`;
      return `<g transform="translate(0 -34)">${ato ? palcoPequeno(ato) : ""}</g>` + t;
    }
    const temPalco = cena === "palco" || cena === "pista" || cena === "fala";
    if (cena === "chegada") out.push([600, `<path d="M820 672V520Q820 470 870 470H1090Q1140 470 1140 520V672H1100V530Q1100 510 1080 510H880Q860 510 860 530V672Z" fill="#ffd25e"/><path d="M1100 672V530Q1100 510 1080 510H1090Q1118 512 1118 540V672Z" fill="#e0a92e"/><path d="M955 500L967 478L980 494L993 478L1005 500H996L991 490L980 503L969 490L964 500Z" fill="#f7f3ea"/>`]);
    for (let i = 0; i < N; i++) {
      const f = i % 3, y = [672, 716, 768][f] + rnd() * 14;
      const lado = temPalco ? [150, 780] : [170, 1290], q = Math.ceil(N / 3), c = Math.floor(i / 3);
      let x = lado[0] + (lado[1] - lado[0]) * ((c + .5) / q) + (rnd() - .5) * 34 + f * 22;
      if (temPalco && f === 2) x = 200 + (c + .5) / q * 1080 + (rnd() - .5) * 30;
      const pose = cena === "respirar" ? "zen" : cena === "mexer" ? ["corre", "festa", "um"][i % 3] : cena === "pista" ? ["festa", "um", "festa", "pe", "telefone"][i % 5] : ["pe", "pe", "um", "pe", "telefone", "pe", "pe"][i % 7];
      const tapete = cena === "respirar" ? `<path d="M${x - 46} ${y + 9}L${x - 34} ${y - 9}H${x + 46}L${x + 38} ${y + 9}Z" fill="${TAPETE[i % 4]}"/>` : "";
      out.push([y, tapete + pessoa(x.toFixed(0), y.toFixed(0), (1.12 + f * .24), pose, i + 3)]);
    }
    if (cena === "mexer") out.push([900, `<circle cx="760" cy="560" r="17" fill="#ffd25e"/><path d="M746 551Q760 560 757 577" fill="none" stroke="#f7f3ea" stroke-width="3"/>`]);
    return (temPalco ? palco + colunas + (ATUA[cena === "fala" ? "fala" : ato] || (() => ""))() : "") + out.sort((a, b) => a[0] - b[0]).map(o => o[1]).join("");
  }
  const palcoPequeno = ato => `<g transform="translate(245 170) scale(.72)">${palco}${(ATUA[ato] || (() => ""))()}</g>`;

  const LUGAR = {
    lis: `<path d="M560 470Q700 432 860 446T1190 420T1500 440V480H560Z" fill="var(--c2)"/>
      <path d="M1296 424L1302 356H1322L1328 424Z" fill="var(--c3)"/><path d="M1290 336H1334V343H1318V358H1306V343H1290Z" fill="var(--c3)"/><circle cx="1312" cy="329" r="6" fill="var(--c3)"/>
      <g stroke="var(--ponte)" fill="none"><path d="M520 436H1500" stroke-width="7"/><path d="M790 478V268M812 478V268M1130 478V268M1152 478V268" stroke-width="7"/><path d="M790 300H812M790 350H812M790 396H812M1130 300H1152M1130 350H1152M1130 396H1152" stroke-width="5"/><path d="M520 418Q690 392 800 270Q970 600 1140 270Q1260 400 1500 420" stroke-width="4"/><path d="${Array.from({ length: 15 }, (_, i) => { const t = (i + 1) / 16, x = 800 + 340 * t, y = (1 - t) ** 2 * 270 + 2 * t * (1 - t) * 600 + t * t * 270; return y < 432 ? `M${x} ${y}V434` : ""; }).join("")}" stroke-width="1.500"/></g>`,
    cas: `<path d="M620 474Q760 440 900 452T1220 428T1500 402V480H620Z" fill="var(--c2)"/>
      <path d="M1010 474V436H1050V420H1090V446H1190V474Z" fill="var(--c4)"/><path d="M1010 436L1030 420H1056L1050 436ZM1090 446L1100 432H1190V446Z" fill="var(--ponte)"/>
      <path d="M1106 470L1114 292H1150L1158 470Z" fill="var(--c4)"/><path d="M1108 430H1156L1158 470H1106ZM1111 366H1153L1155 398H1109ZM1113 308H1151L1152 334H1112Z" fill="var(--azul)"/><path d="M1136 292H1150L1158 470H1140Z" fill="#071a34" opacity=".18"/><path d="M1106 288H1158V296H1106ZM1118 262H1146V288H1118ZM1114 262L1132 244L1150 262Z" fill="var(--c3)"/><rect x="1122" y="266" width="20" height="18" fill="#ffd36a"/>
      <g fill="var(--c4)"><path d="M760 494L764 438L796 490Z"/><path d="M754 496H802L794 506H762Z" fill="var(--c3)"/><path d="M880 484L883 452L902 482Z"/><path d="M875 485H906L900 491H880Z" fill="var(--c3)"/></g>`,
    alg: `<path d="M1500 270H1320Q1290 280 1270 320L1240 330Q1200 336 1190 372V400Q1176 420 1180 512H1230Q1226 440 1262 436Q1300 440 1298 516H1500Z" fill="var(--rocha)"/><path d="M1500 350Q1400 340 1320 366T1192 380V396Q1290 372 1500 392Z" fill="#071a34" opacity=".16"/><path d="M1500 270H1320Q1300 276 1290 290H1500Z" fill="#f7f3ea" opacity=".3"/>
      <path d="M1010 508L1020 400Q1036 372 1064 384Q1090 390 1094 430L1104 508Z" fill="var(--rocha)"/><path d="M1060 382Q1090 390 1094 430L1104 508H1072Z" fill="#071a34" opacity=".18"/><path d="M850 500L858 446Q874 430 892 446L902 500Z" fill="var(--rocha)"/><path d="M878 436Q890 440 892 446L902 500H884Z" fill="#071a34" opacity=".18"/>`
  };

  let el, sig = "", lugar = "", h = 20;
  const luzes = [[740, 395, 1090, 395], [1090, 395, 1460, 380]].map(([a, y, b, w]) => {
    const cy = Math.max(y, w) + 75;
    const Q = t => [(1 - t) ** 2 * a + 2 * t * (1 - t) * (a + b) / 2 + t * t * b, (1 - t) ** 2 * y + 2 * t * (1 - t) * cy + t * t * w];
    return `<path d="M${a} ${y}Q${(a + b) / 2} ${cy} ${b} ${w}" fill="none" stroke="#071a34" stroke-width="2"/>` + Array.from({ length: 9 }, (_, i) => Q((i + .5) / 9)).map(([x, z]) => `<circle class="halo" cx="${x}" cy="${z + 7}" r="15"/><circle class="bolbo" cx="${x}" cy="${z + 7}" r="5"/>`).join("");
  }).join("");

  /* em ecrãs estreitos, a cena centra-se no palco e leva menos figuras, para poupar bateria */
  const estreito = matchMedia("(max-width: 640px)");
  const enquadrar = () => { el.querySelector("svg").setAttribute("viewBox", (estreito.matches ? 130 : 0) + " 0 1440 800"); sig = ""; };
  function montar(alvo) {
    el = alvo;
    let s = 5; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    el.innerHTML = `<svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id="gmar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--mar1)"/><stop offset="1" stop-color="var(--mar2)"/></linearGradient></defs>
      <g id="astros"><g id="estrelas" fill="#fff">${Array.from({ length: 70 }, () => `<circle cx="${(r() * 1440).toFixed(0)}" cy="${(r() * 420).toFixed(0)}" r="${(.8 + r() * 1.3).toFixed(1)}"/>`).join("")}</g>
      <circle id="sol" r="62" fill="var(--sol)"/><g id="lua"><circle r="34" fill="#f7f3ea"/><circle cx="-10" cy="-8" r="7" fill="#d5dde2"/><circle cx="11" cy="9" r="5" fill="#d5dde2"/></g></g>
      <path d="M0 470V440Q180 404 360 436T760 444T1440 430V470Z" fill="var(--c1)"/>
      <path d="M0 468H1440V600H0Z" fill="url(#gmar)"/><g id="brilho" fill="var(--sol)">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${-58 + i * 7}" y="${478 + i * 13}" width="${116 - i * 14}" height="4" rx="2"/>`).join("")}</g>
      <g id="lugar"></g>
      <path d="M0 566H1440V800H0Z" fill="var(--chao)"/><path d="M0 566H1440V574H0Z" fill="#f7f3ea" opacity=".35"/>
      <g stroke="#071a34" opacity=".12" stroke-width="2">${Array.from({ length: 19 }, (_, i) => `<path d="M${i * 80} 574L${720 + (i * 80 - 720) * 1.7} 800"/>`).join("")}</g>
      <path d="M0 520H1440M0 543H1440${Array.from({ length: 13 }, (_, i) => `M${i * 120} 518V568`).join("")}" stroke="var(--c3)" stroke-width="4" fill="none"/>
      <g id="postes" stroke="var(--c3)" stroke-width="10" stroke-linecap="round"><path d="M740 580V392M1090 580V392"/></g>
      <g id="gente"></g><path id="noite" d="M0 566H1440V800H0Z" fill="#071a34" pointer-events="none"/><g id="luzes">${luzes}</g></svg>`;
    enquadrar(); estreito.addEventListener("change", enquadrar);
  }

  function pintar(hora, plano) {
    h = hora;
    let i = 0; while (i < CEUS.length - 2 && h > CEUS[i + 1][0]) i++;
    const [a, b] = [CEUS[i], CEUS[i + 1]], k = lim((h - a[0]) / (b[0] - a[0]));
    const topo = mix(a[1], b[1], k), meio = mix(a[2], b[2], k), base = mix(a[3], b[3], k), noite = lim((h - 18.8) / 3.2), casa = el.closest(".heroi"), st = casa.style;
    const v = { topo, meio, base, c1: mix(base, topo, .55), c2: mix(mix(base, topo, .5), "#071a34", .28), c3: mix(mix(base, topo, .5), "#071a34", .68), c4: mix("#f7f3ea", topo, .12 + noite * .45),
      mar1: mix(base, topo, .3), mar2: mix(topo, "#071a34", .22), chao: mix("#e2c39a", "#123256", noite), vulto: mix(mix(base, "#071a34", .86), "#050f1f", noite * .6), rim: mix("#fff3d2", "#ffb347", lim((h - 15) / 5)), ponte: mix("#c8402f", topo, .1 + noite * .45), azul: mix("#2f57b8", topo, .1 + noite * .4), rocha: mix("#dd8d4e", topo, .08 + noite * .5), sol: mix("#fff1c4", "#ff5a2b", lim((h - 16) / 4.4)) };
    for (const x in v) st.setProperty("--" + x, css(v[x]));
    const q = s => el.querySelector(s), t = lim((h - 9) / 11.8);
    const sx = 985 - 45 * t, sy = 90 + 440 * t ** 1.6;
    q("#sol").setAttribute("transform", `translate(${sx} ${sy})`);
    q("#brilho").setAttribute("transform", `translate(${sx})`); q("#brilho").style.opacity = lim((h - 15) / 3) * lim((21 - h) / .8);
    q("#lua").setAttribute("transform", `translate(${1030 + 25 * lim((h - 20.5) / 5)} ${500 - 350 * lim((h - 20.8) / 4)})`);
    q("#lua").style.opacity = lim((h - 20.8) / .6); q("#estrelas").style.opacity = lim((h - 20.6) / 2) * .9;
    q("#noite").style.opacity = 0; q("#luzes").style.setProperty("--l", lim((h - 18.6) / 1.2));
    /* texto escuro ou claro, conforme o que se lê melhor neste céu */
    const L = lum(mix(topo, meio, .45)), escuro = (L + .05) / (lum(rgb("#071a34")) + .05) > 1.05 / (L + .05);
    casa.dataset.texto = escuro ? "escuro" : "claro";
    if (plano) {
      const l = plano.linhas(); let at = l[0]; l.forEach(x => { if (h >= x.h) at = x; });
      const f = at.m && plano.formato(at.m), nova = [at.cena, plano.s.n, f && f.cena].join();
      if (nova !== sig) { sig = nova; q("#gente").innerHTML = pessoas(at.cena, plano.s.n, f && f.cena); el.classList.toggle("dança", at.cena === "pista"); }
      if (plano.s.z !== lugar) { lugar = plano.s.z; q("#lugar").innerHTML = LUGAR[lugar]; }
      return at;
    }
  }
  const ato = c => palco + (c === "fala" ? "" : colunas) + ATUA[c]();
  return { montar, pintar, ato, get hora() { return h; } };
})();
