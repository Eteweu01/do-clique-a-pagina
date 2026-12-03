// Identidade visual compartilhada pela página inicial e pelos slides.
// Paleta em oklch: azul-noite de fundo, ciano como acento principal e violeta para a resposta (volta).

export const FONTES = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&family=Sora:wght@500;600&display=swap" rel="stylesheet">`;

export const TOKENS = `
:root{
  --fundo:oklch(0.16 0.035 262); --fora:oklch(0.13 0.03 262);
  --card:oklch(0.195 0.04 262 / 0.85); --card-b:oklch(0.3 0.045 262);
  --vivo:oklch(0.2 0.045 255 / 0.9); --vivo-b:oklch(0.45 0.09 220);
  --campo:oklch(0.125 0.03 262); --linha:oklch(0.26 0.04 262);
  --txt:oklch(0.96 0.01 250); --mut:oklch(0.84 0.03 255); --rot:oklch(0.78 0.03 255);
  --acc:oklch(0.84 0.12 210); --acc-h:oklch(0.92 0.08 210); --acc-t:oklch(0.17 0.04 262);
  --cod:oklch(0.92 0.06 210); --vio:oklch(0.82 0.12 295); --vio-b:oklch(0.5 0.12 295);
  --sora:Sora,Manrope,system-ui,sans-serif; --sans:Manrope,system-ui,"Segoe UI",sans-serif;
  --mono:"JetBrains Mono",Consolas,monospace;
}`;

// Cores do trilho (atributos SVG).
const CY = "oklch(0.86 0.13 205)";
const VI = "oklch(0.76 0.16 295)";
const GRAD = (id, x2, y2) => `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${x2}" y2="${y2}">
  <stop offset="0" stop-color="oklch(0.82 0.13 210)"/><stop offset="0.55" stop-color="oklch(0.66 0.16 255)"/><stop offset="1" stop-color="oklch(0.68 0.17 295)"/></linearGradient>
  <filter id="${id}b" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
  <marker id="${id}a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse" markerUnits="userSpaceOnUse">
    <path d="M1 1 L8 5 L1 9" fill="none" stroke="oklch(0.78 0.1 230)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker>`;

const ETAPAS = ["Navegador", "DNS", "TCP/IP", "TLS", "HTTP", "Servidor"];
let uid = 0;

// Nó do caminho: retângulo, brilho que acende quando o pulso chega e o rótulo.
function no(id, x, y, w, h, rotulo, i, estado, ativoCor) {
  const off = estado === "off";
  const ativo = estado === "ativo";
  const ponto = off ? "oklch(0.45 0.04 262)" : i === 5 ? VI : i === 0 ? CY : "oklch(0.7 0.15 255)";
  const borda = ativo ? ativoCor : off ? "oklch(0.3 0.04 262)" : i === 0 || i === 5 ? "oklch(0.62 0.1 220)" : "oklch(0.42 0.07 245)";
  return `<g>
    ${ativo ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="none" stroke="${ativoCor}" stroke-width="4" opacity="0.55" filter="url(#${id}b)"/>` : ""}
    <rect class="tr-brilho" x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="none" stroke="${CY}" stroke-width="4" opacity="0" filter="url(#${id}b)"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="${ativo ? "oklch(0.23 0.05 255)" : "oklch(0.2 0.045 262)"}" stroke="${borda}" stroke-width="${ativo ? 1.5 : 1}"/>
    <circle cx="${x + 16}" cy="${y + h / 2}" r="3.5" fill="${ponto}"/>
    <text x="${x + w / 2 + 7}" y="${y + h / 2 + 5.5}" text-anchor="middle" fill="${off ? "oklch(0.66 0.03 255)" : "oklch(0.96 0.01 250)"}"
      font-family="Sora, Manrope, sans-serif" font-size="16" font-weight="${ativo ? 600 : 500}">${rotulo}</text>
  </g>`;
}

// Trilho horizontal dos slides: o caminho inteiro ("todas") ou com a etapa atual (1 a 5) destacada.
// Na etapa 5 (navegador montando a página) o destaque é o próprio Navegador, com a resposta voltando.
export function trilho(etapa) {
  const id = `tr${++uid}`;
  const W = 1000, H = 60, NW = 132, NH = 40, Y = 30;
  const xs = ETAPAS.map((_, i) => 66 + (i * (W - 132)) / 5);
  const todas = etapa === "todas";
  const a = todas ? -1 : etapa === 5 ? 0 : etapa;
  const est = (i) => (todas ? "on" : i === a ? "ativo" : i < a ? "feito" : "off");
  const corAtiva = a === 0 ? VI : CY;
  const arestas = xs.slice(0, -1).map((x, i) => {
    const d = `M${x + NW / 2} ${Y} L${xs[i + 1] - NW / 2 - 2} ${Y}`;
    const aceso = todas || (a === 0 ? i === 0 : i < a);
    return `<g><path d="${d}" fill="none" stroke="url(#${id}g)" stroke-width="5" opacity="${aceso ? 0.3 : 0.08}" filter="url(#${id}b)"/>
      <path d="${d}" fill="none" stroke="url(#${id}g)" stroke-width="1.6" opacity="${aceso ? 0.95 : 0.35}" marker-end="url(#${id}a)"/>
      <path class="tr-risco" d="${d}" fill="none" stroke="${CY}" stroke-width="2.4" stroke-linecap="round" opacity="0"/></g>`;
  });
  const nos = ETAPAS.map((l, i) => no(id, xs[i] - NW / 2, Y - NH / 2, NW, NH, l, i, est(i), corAtiva));
  const rotulo = todas ? "Caminho completo: Navegador, DNS, TCP/IP, TLS, HTTP e Servidor" : `Caminho, etapa atual: ${ETAPAS[a]}`;
  return `<svg class="trilho" data-plano="${todas ? "todas" : a}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${rotulo}">
    <defs>${GRAD(id, W, 0)}</defs>${arestas.join("")}${nos.join("")}</svg>`;
}

// Diagrama vertical do hero da página inicial: o mesmo caminho em zigue-zague.
export function diagramaHero() {
  const id = `tr${++uid}`;
  const W = 520, STEP = 92, TOP = 46, NH = 44, NW = 140;
  const nos = ETAPAS.map((l, i) => ({ l, x: i % 2 ? 370 : 150, y: TOP + i * STEP }));
  const H = TOP * 2 + STEP * 5;
  const arestas = nos.slice(0, -1).map((p, i) => {
    const q = nos[i + 1], y1 = p.y + NH / 2, y2 = q.y - NH / 2 - 2, k = (y2 - y1) / 2;
    const d = `M${p.x} ${y1} C${p.x} ${y1 + k} ${q.x} ${y2 - k} ${q.x} ${y2}`;
    return `<g><path d="${d}" fill="none" stroke="url(#${id}g)" stroke-width="6" opacity="0.22" filter="url(#${id}b)"/>
      <path d="${d}" fill="none" stroke="url(#${id}g)" stroke-width="1.6" stroke-linecap="round" opacity="0.9" marker-end="url(#${id}a)"/>
      <path class="tr-risco" d="${d}" fill="none" stroke="${CY}" stroke-width="2.4" stroke-linecap="round" opacity="0"/></g>`;
  });
  const cartoes = nos.map((n, i) => no(id, n.x - NW / 2, n.y - NH / 2, NW, NH, n.l, i, "on", CY));
  return `<svg class="trilho trilho-hero" data-plano="todas" viewBox="0 0 ${W} ${H}" role="img"
    aria-label="Diagrama do fluxo: Navegador, DNS, TCP/IP, TLS, HTTP e Servidor, em sequência. Um pulso percorre o caminho até o Servidor e a resposta volta ao Navegador.">
    <defs>${GRAD(id, 0, H)}</defs>${arestas.join("")}${cartoes.join("")}</svg>`;
}

// Animação dos trilhos: um pulso ciano vai do Navegador ao Servidor e a resposta (violeta) volta.
// Só anima o que está visível; com "reduzir movimento" ligado, o trilho fica parado.
export const TRILHO_JS = `<script>
(function () {
  var CY = '${CY}', VI = '${VI}';
  var mq = matchMedia('(prefers-reduced-motion: reduce)');
  var ease = function (p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
  function plano(a) {
    var s = [], t = 300, i;
    if (a === 'todas') {
      for (i = 0; i < 5; i++) { s.push({ e: i, dir: 1, t0: t, d: 900, c: CY, chega: i + 1 }); t += 1100; }
      for (i = 4; i >= 0; i--) { s.push({ e: i, dir: -1, t0: t, d: 700, c: VI, chega: i }); t += 820; }
      return { s: s, total: t + 900 };
    }
    a = +a;
    if (a === 0) return { s: [{ e: 0, dir: -1, t0: 300, d: 1300, c: VI, chega: 0 }], total: 2600 };
    return { s: [{ e: a - 1, dir: 1, t0: 300, d: 1300, c: CY, chega: a }], total: 2600 };
  }
  var trilhos = [].map.call(document.querySelectorAll('svg.trilho'), function (svg) {
    return { svg: svg, riscos: svg.querySelectorAll('.tr-risco'), brilhos: svg.querySelectorAll('.tr-brilho'), p: plano(svg.getAttribute('data-plano')) };
  });
  var t0 = performance.now();
  function quadro(now) {
    requestAnimationFrame(quadro);
    if (mq.matches || document.hidden) return;
    trilhos.forEach(function (tr) {
      if (!tr.svg.getClientRects().length) return;
      var ct = (now - t0) % tr.p.total, SEG = 22;
      var cur = null;
      tr.p.s.forEach(function (s) { if (ct >= s.t0 && ct < s.t0 + s.d) cur = s; });
      [].forEach.call(tr.riscos, function (r, i) { if (!cur || cur.e !== i) r.setAttribute('opacity', 0); });
      if (cur) {
        var r = tr.riscos[cur.e], len = r.getTotalLength(), e = ease((ct - cur.t0) / cur.d), q = cur.dir > 0 ? e : 1 - e;
        r.setAttribute('stroke', cur.c);
        r.setAttribute('stroke-dasharray', SEG + ' ' + (len + SEG));
        r.setAttribute('stroke-dashoffset', SEG - q * (len + SEG));
        r.setAttribute('opacity', 1);
      }
      [].forEach.call(tr.brilhos, function (b, i) {
        var melhor = null;
        tr.p.s.forEach(function (s) { var at = s.t0 + s.d; if (s.chega === i && at <= ct && (!melhor || at > melhor.at)) melhor = { at: at, c: s.c }; });
        var idade = melhor ? ct - melhor.at : 1e9, o = idade < 900 ? Math.pow(1 - idade / 900, 1.6) : 0;
        b.setAttribute('opacity', o);
        if (melhor) b.setAttribute('stroke', melhor.c);
      });
    });
  }
  requestAnimationFrame(quadro);
})();
</script>`;
