/* Digital Mooves Agency. Autor: Gonçalo Duarte. */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], P = DM.plano;
  const esc = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";");
  const gama = a => DM.eur(a.min) + " a " + DM.eur(a.max);
  const radios = (nome, ops, sel, tipo = "radio") => ops.map(([v, t], i) => `<label><input type="${tipo}" name="${nome}" id="${nome}-${i}" value="${esc(v)}"${[].concat(sel).map(String).includes(String(v)) ? " checked" : ""}><span>${esc(t)}</span></label>`).join("");
  const avisa = (el, t) => { el.textContent = t; clearTimeout(el.t); el.t = setTimeout(() => el.textContent = "", 5000); };
  const copia = async (t, el, ok) => { try { await navigator.clipboard.writeText(t); avisa(el, ok); } catch (e) { avisa(el, "O browser não deixou copiar. Use o WhatsApp ou o email."); } };
  P.ler();
  document.addEventListener("click", e => { const m = $(".menu"); if (m && m.open && (!m.contains(e.target) || e.target.closest("li a"))) m.open = false; });

  /* ---------- plano na página inicial ---------- */
  if ($("#cena")) {
    const s = P.s, calmo = matchMedia("(prefers-reduced-motion: reduce)").matches, reg = $("#hora");
    let voo = 0;
    Cena.montar($("#cena"));
    $("#op-t").innerHTML = radios("t", Object.entries(DM.ocasioes).map(([k, o]) => [k, o.nome]), s.t);
    const opcoes = (o, v) => Object.entries(o).map(([k, n]) => `<option value="${k}"${k === String(v) ? " selected" : ""}>${n}</option>`).join("");
    $("#op-z").innerHTML = opcoes(DM.zonas, s.z);
    $("#op-v").innerHTML = opcoes(DM.ambientes, s.v);
    /* escala não linear: mais precisão em grupos pequenos */
    const deN = n => Math.round(100 * Math.sqrt((n - 10) / 490)), paraN = x => { const n = 10 + 490 * (x / 100) ** 2; return n < 100 ? Math.round(n / 5) * 5 : Math.round(n / 10) * 10; };
    $("#n").value = deN(s.n);

    const hora = h => {
      const at = Cena.pintar(h, P), t = DM.hora(h);
      reg.value = h; reg.setAttribute("aria-valuetext", t + ", " + at.t); $("#agora-h").textContent = t; $("#agora-t").textContent = at.t + ". " + at.d;
    };
    const vai = (h, ms = 900) => {
      cancelAnimationFrame(voo);
      const de = Cena.hora, t0 = performance.now();
      if (calmo || document.hidden) return hora(h);
      const f = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3; hora(de + (h - de) * e); if (k < 1) voo = requestAnimationFrame(f); };
      voo = requestAnimationFrame(f);
    };
    const limites = () => { const o = DM.ocasioes[s.t]; reg.min = o.de; reg.max = o.ate; return o; };

    const texto = () => {
      const T = P.total(), o = DM.ocasioes[s.t], nome = $("#nome").value.trim(), casa = $("#empresa").value.trim();
      return ["Olá Digital Mooves, montei este plano no vosso site e gostava de receber uma proposta.", "",
        "O quê: " + o.nome, "Pessoas: " + s.n, "Zona: " + DM.zonas[s.z], "Ambiente: " + DM.ambientes[s.v],
        "Data: " + (P.data() || "por definir"), s.t === "residencia" ? "Residência: " + s.noites + " noites" : null, "",
        ...P.linhas().map(l => { const f = l.m && P.formato(l.m); return DM.hora(l.h) + " " + l.t + (f ? ": " + f.nome : ""); }), "",
        T ? "Estimativa de artistas" + (s.t === "residencia" ? ", por noite" : "") + ": " + gama(T) + " (acresce IVA à taxa em vigor)" : null,
        nome ? "Nome: " + nome : null, casa ? "Empresa ou espaço: " + casa : null, "Plano: " + P.link()].filter(x => x !== null).join("\n");
    };

    const resumo = () => {
      const o = DM.ocasioes[s.t], T = P.total(), res = s.t === "residencia";
      $("#n-txt").textContent = s.n + (s.n >= 500 ? " ou mais" : "");
      $("#r-t").textContent = o.nome; $("#r-n").textContent = s.n + (s.n >= 500 ? " ou mais" : ""); $("#r-z").textContent = DM.zonas[s.z]; $("#r-v").textContent = DM.ambientes[s.v];
      $("#noites").hidden = !res; $("#total").textContent = T ? gama(T) : "Sem artistas";
      $("#total-n").textContent = T ? (T.n === 1 ? "1 atuação" : T.n + " atuações") + (res ? ", por noite" : "") + ". Acresce IVA à taxa em vigor." : "Escolha um formato no programa para ver a estimativa.";
      $("#wa").href = $("#fixa-wa").href = DM.wa(texto()); $("#fixa-t").textContent = T ? gama(T) : "Sem artistas"; $("#mail").href = DM.mailto("Pedido de proposta: " + o.nome, texto());
      papel(); P.guardar();
    };
    const linhas = () => {
      $("#linhas").innerHTML = P.linhas().map(l => {
        const f = l.m && P.formato(l.m);
        return `<li><button class="h" type="button" data-h="${l.h}" aria-label="Ver a cena às ${DM.hora(l.h)}">${DM.hora(l.h)}</button><div><h3>${l.t}</h3><p>${l.d}</p>${l.m ? `<div class="musica"><label for="m-${l.m}">Música ou performance</label><select id="m-${l.m}" data-m="${l.m}">${DM.formatos.filter(a => a.m === l.m).map(a => `<option value="${a.id}"${f && f.id === a.id ? " selected" : ""}>${a.nome}</option>`).join("")}<option value="0"${f ? "" : " selected"}>Sem artista</option></select><b>${f ? gama(f) : ""}</b></div>` : ""}</div></li>`;
      }).join("");
    };
    const papel = () => {
      const T = P.total(), o = DM.ocasioes[s.t], nome = $("#nome").value.trim(), casa = $("#empresa").value.trim(), hoje = new Date().toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" });
      $(".papel").innerHTML = `<div class="marca">${$(".topo .marca").innerHTML}</div><h1>Plano para ${o.nome.toLowerCase().replace("noites no meu espaço", "uma residência")}</h1>
        <p>${casa ? "Preparado para " + esc(casa) + ". " : ""}${nome ? "Pedido por " + esc(nome) + ". " : ""}Criado em ${hoje}.</p>
        <section><h2>Em resumo</h2><table><tr><td>Pessoas</td><td>${s.n}</td></tr><tr><td>Zona</td><td>${DM.zonas[s.z]}</td></tr><tr><td>Ambiente</td><td>${DM.ambientes[s.v]}</td></tr><tr><td>Data</td><td>${P.data() || "Por definir"}</td></tr>${s.t === "residencia" ? `<tr><td>Duração</td><td>${s.noites} noites</td></tr>` : ""}</table></section>
        <section><h2>Programa</h2><table>${P.linhas().map(l => { const f = l.m && P.formato(l.m); return `<tr><td>${DM.hora(l.h)}</td><td><b>${l.t}</b><br>${l.d}${f ? `<br>${f.nome}, ${f.som.charAt(0).toLowerCase() + f.som.slice(1)}` : ""}</td><td>${f ? gama(f) : ""}</td></tr>`; }).join("")}</table></section>
        <section><h2>Estimativa de artistas${s.t === "residencia" ? ", por noite" : ""}</h2><p class="total">${T ? gama(T) : "Sem artistas"}</p><p>Valores indicativos, sem IVA. Acresce IVA à taxa em vigor. O valor final depende da data, da duração e da deslocação. Espaço, produção, comida e bebida têm orçamento próprio. Este plano não é uma proposta vinculativa.</p></section>
        <section><h2>Para avançar</h2><p>WhatsApp ou telefone: +351 931 119 679. Email: ${DM.mail}</p></section>`;
    };
    const tudo = () => { linhas(); resumo(); };

    $("#painel").addEventListener("input", e => {
      const i = e.target;
      if (i === reg) { cancelAnimationFrame(voo); return hora(+i.value); }
      if (i.id === "n") { s.n = paraN(+i.value); i.setAttribute("aria-valuetext", s.n + " pessoas"); }
      else if (i.name === "v") s.v = +i.value; else s[i.name] = i.value;
      if (i.name === "t") { for (const m of "sdp") delete s.a[m]; const o = limites(); tudo(); return vai(o.abre); }
      tudo(); cancelAnimationFrame(voo); hora(Cena.hora);
    });
    $("#linhas").addEventListener("change", e => { const m = e.target.dataset.m; if (!m) return; s.a[m] = e.target.value; const id = e.target.id; tudo(); document.getElementById(id).focus(); hora(P.linhas().find(l => l.m === m).h + .6); });
    $("#linhas").addEventListener("click", e => { const h = e.target.dataset.h; if (h) { $(".heroi").scrollIntoView(); vai(+h + .25); } });
    $("#data").value = s.d; $("#data").addEventListener("input", e => { s.d = e.target.value; resumo(); });
    $("#noites").addEventListener("change", e => { s.noites = +e.target.value; resumo(); });
    if (s.noites === 10) $("#noites [value='10']").checked = true;
    ["#nome", "#empresa"].forEach(q => $(q).addEventListener("input", resumo));
    $("#link").addEventListener("click", () => copia(P.link(), $("#aviso"), "Link copiado. Quem o abrir vê este plano."));
    $("#pdf").addEventListener("click", () => { const t = document.title; document.title = "Plano Digital Mooves, " + DM.ocasioes[s.t].nome; print(); document.title = t; });
    $$("[data-ocasiao]").forEach(a => a.addEventListener("click", () => { const r = $(`[name=t][value=${a.dataset.ocasiao}]`); r.checked = true; r.dispatchEvent(new Event("input", { bubbles: true })); }));

    const o = limites(); tudo();
    /* barra fixa do telemóvel: aparece depois da cena e sai quando já há um botão de envio à vista */
    const visto = new Map(), alvos = [$(".heroi"), $(".recibo"), $("#contacto"), $(".rodape")];
    const olho = new IntersectionObserver(es => { es.forEach(e => visto.set(e.target, e.isIntersecting)); const on = !alvos.some(a => visto.get(a)); $("#fixa").classList.toggle("on", on); $("#fixa").inert = !on; $("#cena").classList.toggle("parada", !visto.get(alvos[0])); });
    alvos.forEach(a => olho.observe(a));
    /* uma só entrada: o sol põe-se quando a página abre */
    if (calmo) hora(o.abre); else { hora(Math.max(o.de, o.abre - 2.6)); vai(o.abre, 3200); }
  }

  /* ---------- pedido rápido ---------- */
  const rapido = $("#rapido");
  if (rapido) {
    const AREAS = ["Team building ou evento", "Consultoria para o meu espaço", "Área VIP", "Artistas e música", "Conceito próprio", "Outro assunto"];
    $("#op-area").innerHTML = radios("area", AREAS.map(a => [a, a]), AREAS[1]);
    const up = () => {
      const v = n => rapido.elements[n].value.trim(), a = rapido.querySelector("[name=area]:checked").value;
      const t = ["Olá Digital Mooves, gostava de falar convosco.", "", "Assunto: " + a, v("q-casa") && "Empresa ou espaço: " + v("q-casa"), v("q-nota") && "Notas: " + v("q-nota"), v("q-nome") && "Nome: " + v("q-nome")].filter((x, i) => x || i === 1).join("\n");
      $("#q-wa").href = DM.wa(t); $("#q-mail").href = DM.mailto("Contacto: " + a, t);
    };
    rapido.addEventListener("input", up); rapido.addEventListener("submit", e => { e.preventDefault(); $("#q-wa").click(); }); up();
    $$("[data-area]").forEach(a => a.addEventListener("click", () => { rapido.querySelector(`[value="${a.dataset.area}"]`).checked = true; up(); }));
  }

  /* ---------- artistas ---------- */
  if ($("#formatos")) {
    let tipo = "Todos", mom = "x";
    const tipos = ["Todos", ...new Set(DM.formatos.map(a => a.tipo))];
    $("#f-tipo").innerHTML = radios("tipo", tipos.map(t => [t, t]), "Todos");
    $("#f-mom").innerHTML = radios("mom", [["x", "Todos"], ...Object.entries(DM.momentos).map(([k, m]) => [k, m.nome])], "x");
    const CEU = { s: ["#4a90bf", "#ffc274"], d: ["#0b2f60", "#e8683a"], p: ["#071a34", "#23588c"] };
    const mostra = () => {
      const l = DM.formatos.filter(a => (tipo === "Todos" || a.tipo === tipo) && (mom === "x" || a.m === mom));
      $("#formatos").innerHTML = l.map(a => { const on = P.s.a[a.m] === a.id; return `<li><svg viewBox="700 ${a.cena === "aereo" ? "415 560 285" : "470 560 230"}" style="--a:${CEU[a.m][0]};--b:${CEU[a.m][1]}" aria-hidden="true">${Cena.ato(a.cena)}</svg><div class="c"><h3>${a.nome}</h3><p>${a.som}</p><p class="suave">${a.fmt}, ${a.dur.toLowerCase()}. Para ${{ s: "o pôr do sol", d: "o jantar", p: "a festa" }[a.m]}.</p><p class="v">${gama(a)}</p><button class="botao" type="button" data-id="${a.id}" aria-pressed="${on}">${on ? "Está no plano" : "Pôr no plano"}</button></div></li>`; }).join("") || `<li><div class="c"><h3>Sem formatos com estes filtros</h3><p>Escolha outro momento ou outro tipo.</p></div></li>`;
      const T = P.total(), k = Object.values(P.s.a).filter(x => x !== "0").length;
      $("#barra-t").textContent = k ? (k === 1 ? "1 formato escolhido" : k + " formatos escolhidos") + (T ? ". Plano: " + gama(T) : "") : "Escolha até três: pôr do sol, jantar e festa.";
    };
    $("#filtros").addEventListener("change", e => { if (e.target.name === "tipo") tipo = e.target.value; else mom = e.target.value; mostra(); });
    $("#formatos").addEventListener("click", e => {
      const id = e.target.dataset.id; if (!id) return; const a = DM.f(id);
      if (P.s.a[a.m] === id) delete P.s.a[a.m]; else P.s.a[a.m] = id;
      P.guardar(); mostra(); const b = $(`[data-id=${id}]`); if (b) b.focus();
    });
    mostra();
    $("#entrar").href = DM.wa("Olá Digital Mooves, sou artista e gostava de trabalhar convosco.\n\nNome artístico:\nTipo (DJ, ao vivo, performance):\nLinks (Instagram, SoundCloud, vídeos):\nZona:");
    $$("[data-res]").forEach(a => a.href = DM.wa(`Olá Digital Mooves, gostava de receber uma proposta para uma residência de ${a.dataset.res} noites.\n\nEspaço:\nZona:\nMomento (pôr do sol, jantar, festa):`));
  }

  /* ---------- parcerias ---------- */
  const bd = $("#bd");
  if (bd) {
    const PERFIL = ["Marca", "Hotel ou restauração", "Empresa", "Investidor", "Promotor ou venue"], INTRO = "Chegar a um decisor";
    const PROCURA = [INTRO, "Patrocínio ou ativação", "Eventos corporate", "Entrar em Portugal", "Co-branding", "Representação comercial"];
    $("#op-perfil").innerHTML = radios("perfil", PERFIL.map(x => [x, x]), "Marca");
    $("#op-procura").innerHTML = radios("procura", PROCURA.map(x => [x, x]), location.hash === "#introducoes" ? [INTRO] : ["Patrocínio ou ativação"], "checkbox");
    const via = (p, g) => {
      const t = x => g.includes(x);
      if (t("Representação comercial") || (t("Entrar em Portugal") && g.length > 1)) return ["Representação em Portugal", "Um interlocutor permanente, com agenda, reuniões e negociação a nosso cargo.", ["Conversa sobre objetivos", "Mapa de alvos e prioridades", "Reuniões e negociação", "Relatório mensal"]];
      if (t(INTRO)) return ["Strategic Introductions", "Uma apresentação pessoal a quem decide, com contexto para os dois lados.", ["Conversa confidencial de 20 a 30 minutos", "Avaliação do interesse para os dois lados", "Condições assinadas e abordagem", "Reunião e acompanhamento"]];
      if (t("Patrocínio ou ativação") || t("Co-branding")) return p === "Marca" ? ["Parceria de marca", "Levamos a sua marca aos espaços e públicos certos, com conceito e produção.", ["Briefing e público", "Proposta de espaços e formatos", "Negociação e contrato", "Execução e relatório"]] : ["Marcas parceiras para o seu espaço", "Trazemos marcas que encaixam no espaço e ajudam a financiar a programação.", ["Briefing e público", "Proposta de marcas", "Negociação e contrato", "Execução e relatório"]];
      if (t("Eventos corporate")) return p === "Empresa" ? ["Evento chave-na-mão", "Criamos o conceito, encontramos o espaço e entregamos o evento pronto.", ["Briefing e objetivos", "Seleção de espaços", "Proposta", "Produção"]] : ["Eventos de empresa no seu espaço", "Abrimos o seu espaço a empresas que procuram o que oferece.", ["Briefing e objetivos", "Seleção de empresas", "Proposta e negociação", "Produção"]];
      return ["Strategic Introductions", "Uma apresentação pessoal, com contexto para os dois lados.", ["Conversa confidencial", "Avaliação", "Acordo e abordagem", "Reunião e acompanhamento"]];
    };
    const up = () => {
      const v = n => bd.elements[n].value.trim(), p = bd.querySelector("[name=perfil]:checked").value, g = [...bd.querySelectorAll("[name=procura]:checked")].map(x => x.value), [n, d, l] = via(p, g), intro = g.includes(INTRO);
      $("#so-intro").hidden = !intro; $("#via").innerHTML = `<h3>${n}</h3><p>${d}</p><ol>${l.map(x => `<li>${x}</li>`).join("")}</ol>`;
      const t = ["Olá Digital Mooves, gostava de falar sobre uma parceria.", "", "Somos: " + p, "Procuramos: " + (g.join(", ") || "por definir"), "Caminho sugerido pelo site: " + n,
        intro && v("p-alvo") && "Quero chegar a: " + v("p-alvo"), intro && v("p-oferta") && "O que essa pessoa ganha: " + v("p-oferta"), intro && "Valor estimado: " + v("p-valor"),
        v("p-nota") && "Contexto: " + v("p-nota"), v("p-nome") && "Nome: " + v("p-nome"), v("p-casa") && "Empresa e cargo: " + v("p-casa")].filter((x, i) => x || i === 1).join("\n");
      $("#p-wa").href = DM.wa(t); $("#p-mail").href = DM.mailto("Parceria: " + n, t);
    };
    bd.addEventListener("input", up); bd.addEventListener("submit", e => { e.preventDefault(); $("#p-wa").click(); }); up();
    $$("[data-intro]").forEach(a => a.addEventListener("click", () => { bd.querySelector("[name=procura]").checked = true; up(); }));
    $("#circle").href = DM.wa("Olá Digital Mooves, gostava de saber mais sobre o DM Circle.\n\nNome:\nEmpresa e cargo:\nConvidado ou anfitrião:");
  }
}
