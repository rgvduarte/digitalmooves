/* Refração do vidro líquido. Autor: Gonçalo Duarte.
   Desenha um mapa de deslocamento com a forma de cada peça e aplica-o ao que está por trás.
   Só o Chromium aceita filtros SVG em backdrop-filter; os outros ficam com o vidro do CSS.
   Nos telemóveis fica desligada, para o deslizar ser fluido. */
{
  const ok = navigator.userAgentData && navigator.userAgentData.brands.some(b => b.brand === "Chromium") && !matchMedia("(pointer: coarse)").matches && !matchMedia("(prefers-reduced-transparency: reduce)").matches;
  if (ok) {
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "lentes"); svg.setAttribute("aria-hidden", "true"); document.body.append(svg);
    const mapa = (w, h, r) => {
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const x = c.getContext("2d"), im = x.createImageData(w, h), d = im.data, B = Math.min(26, h / 2.4);
      for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) {
        /* distância à margem de um retângulo arredondado e direção para fora */
        const px = k + .5 - w / 2, py = j + .5 - h / 2, qx = Math.abs(px) - w / 2 + r, qy = Math.abs(py) - h / 2 + r;
        const mx = Math.max(qx, 0), my = Math.max(qy, 0), l = Math.hypot(mx, my), dist = r - l - Math.min(Math.max(qx, qy), 0);
        let nx = 0, ny = 0; if (l > 0) { nx = mx / l; ny = my / l; } else if (qx > qy) nx = 1; else ny = 1;
        const f = dist < B ? (1 - Math.max(0, dist) / B) ** 2.2 : 0;
        d[i] = 128 - Math.sign(px) * nx * f * 127; d[i + 1] = 128 - Math.sign(py) * ny * f * 127; d[i + 2] = 128; d[i + 3] = 255;
      }
      x.putImageData(im, 0, 0); return c.toDataURL();
    };
    document.querySelectorAll(".vidro").forEach((el, n) => {
      const f = document.createElementNS(NS, "filter"), id = "lente-" + n; let antes = "";
      for (const [k, v] of Object.entries({ id, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB", x: 0, y: 0 })) f.setAttribute(k, v);
      svg.append(f);
      new ResizeObserver(() => {
        const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight); if (!w || antes === w + "x" + h) return; antes = w + "x" + h;
        const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, h / 2);
        f.setAttribute("width", w); f.setAttribute("height", h);
        f.innerHTML = `<feImage href="${mapa(w, h, r)}" x="0" y="0" width="${w}" height="${h}" result="m" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="70" xChannelSelector="R" yChannelSelector="G"/>`;
        el.style.setProperty("--lente", `url(#${id})`); el.classList.add("lente");
      }).observe(el);
    });
  }
}
