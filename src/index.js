// Do clique à página — TCP/IP, DNS e HTTPS
import { slides } from "./slides.js";
import { QR_SVG, QR_ZOOM } from "./qr.js";
import { FONTES, TOKENS, diagramaHero, TRILHO_JS } from "./tema.js";

// Worker do Cloudflare: "/" mostra os dados reais da conexão, "/slides" é a apresentação.
// Os dados vêm de request.cf, que a Cloudflare preenche para cada requisição:
// https://developers.cloudflare.com/workers/runtime-apis/request/#incomingrequestcfproperties

// Códigos IATA dos datacenters da Cloudflare (conferidos na lista pública em cloudflarestatus.com).
const DATACENTERS = {
  REC: "Recife", FOR: "Fortaleza", SSA: "Salvador", GRU: "São Paulo", GIG: "Rio de Janeiro",
  BSB: "Brasília", CNF: "Belo Horizonte", POA: "Porto Alegre", CWB: "Curitiba", BEL: "Belém",
  FLN: "Florianópolis", MAO: "Manaus", JDO: "Juazeiro do Norte", MIA: "Miami",
};

// Ícone da aba: globo (a internet) com um cursor clicando, nas cores da apresentação.
const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="14" fill="#0d1428"/>
<g fill="none" stroke="#4fc9e6" stroke-width="3.5" stroke-linecap="round">
<circle cx="27" cy="27" r="17"/><path d="M10 27h34M27 10c-9 9-9 25 0 34M27 10c9 9 9 25 0 34"/></g>
<path d="M37 33l19 7-8 3 6 9-5 3-6-9-6 6z" fill="#9a7cf0" stroke="#0d1428" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`;

const esc = (v) => String(v ?? "—").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function infoConexao(request) {
  const cf = request.cf || {};
  const url = new URL(request.url);
  const colo = cf.colo || "—";
  // Em HTTP/3 a conexão é QUIC (UDP): o RTT medido fica em clientQuicRtt, não em clientTcpRtt.
  const quic = cf.httpProtocol === "HTTP/3";
  const rtt = quic ? cf.clientQuicRtt : cf.clientTcpRtt;
  return {
    // No wrangler dev, request.cf é uma cópia salva de outra requisição: nada ali descreve esta conexão.
    local: url.protocol === "http:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(url.hostname),
    hora: new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Recife" }),
    ip: request.headers.get("CF-Connecting-IP") || "—",
    provedor: cf.asOrganization || "—",
    asn: cf.asn ? `AS${cf.asn}` : "—",
    cidade: [cf.city, cf.region, cf.country].filter(Boolean).join(", ") || "—",
    colo,
    coloNome: DATACENTERS[colo] || colo,
    rtt: rtt > 0 ? `${rtt} ms` : "—",
    rttMs: rtt > 0 ? rtt : null,
    transporte: quic ? "QUIC" : "TCP",
    http: cf.httpProtocol || "—",
    tls: cf.tlsVersion || "—",
    cifra: cf.tlsCipher || "—",
    host: url.host,
  };
}

// Página inicial: porta de entrada da apresentação. Mostra o caminho das cinco etapas,
// a ida e volta desta conexão (ao vivo) e o QR code; cada etapa leva ao slide do tópico.
function paginaInicial(i) {
  const local = i.local;
  const etapas = [
    ["DNS", "Encontra o endereço IP associado ao nome do site.", 3],
    ["TCP/IP", "Organiza a conexão e o transporte dos pacotes pela rede.", 5],
    ["TLS", "Cifra a comunicação e ajuda a confirmar a identidade do servidor.", 7],
    ["HTTP", "O navegador pede um recurso e o servidor envia uma resposta.", 10],
    ["Navegador", "Busca recursos e desenha o resultado na tela.", 12],
  ];
  const cartoes = etapas.map(([t, txt, slide], k) => `
      <li><a class="etapa" href="/slides#${slide}">
        <span class="etapa-cab"><span class="etapa-n">${String(k + 1).padStart(2, "0")}</span><span class="etapa-seta" aria-hidden="true">→</span></span>
        <strong>${t}</strong><span class="etapa-txt">${txt}</span>
      </a></li>`).join("");

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Do clique à página</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${FONTES}
<style>${TOKENS}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;background:var(--fundo)}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
body{background:var(--fundo);color:var(--txt);font-family:var(--sans);-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:var(--acc);text-decoration:none}
a:hover{color:var(--acc-h)}
:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:6px}
::selection{background:var(--acc);color:var(--acc-t)}
code{font-family:var(--mono);font-size:.93em;color:var(--cod)}
.pular{position:absolute;left:-9999px;top:8px;padding:8px 12px;background:var(--acc);color:var(--acc-t);border-radius:8px;z-index:30}
.pular:focus{left:16px}
.largura{max-width:1200px;margin:0 auto;padding-left:clamp(20px,4vw,40px);padding-right:clamp(20px,4vw,40px)}
.rotulo{font-family:var(--mono);font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--acc)}
.sora{font-family:var(--sora);font-weight:600;letter-spacing:-.025em}
.mut{color:var(--mut)}
.btn{display:inline-block;padding:14px 22px;border-radius:999px;font-weight:600;font-size:16px;transition:background .2s,transform .2s,border-color .2s}
.btn-p{background:var(--acc);color:var(--acc-t)}
.btn-p:hover{background:oklch(0.9 0.09 210);color:var(--acc-t);transform:translateY(-1px)}
.btn-s{border:1px solid oklch(0.34 0.05 262);color:var(--txt);font-weight:500}
.btn-s:hover{border-color:var(--acc);background:oklch(0.2 0.04 262);color:var(--txt)}

/* Cabeçalho fixo */
header{position:sticky;top:0;z-index:20;background:oklch(0.16 0.035 262 / 0.82);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid oklch(0.28 0.04 262)}
nav{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:14px;padding-bottom:14px}
.marca{display:flex;align-items:center;gap:10px;color:var(--txt);font-family:var(--sora);font-weight:600;font-size:17px}
.marca:hover{color:var(--txt)}
.marca i{width:10px;height:10px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 4px oklch(0.82 0.12 210 / 0.18)}
.nav-links{display:flex;align-items:center;gap:8px}
.nav-links a{padding:10px 14px;border-radius:999px;color:oklch(0.82 0.03 255);font-size:15px;font-weight:500;transition:color .2s,background .2s}
.nav-links a:hover{color:var(--txt);background:oklch(0.22 0.04 262)}
.nav-links a.btn-p{padding:10px 18px;color:var(--acc-t);font-weight:600;background:var(--acc)}
.nav-links a.btn-p:hover{background:oklch(0.9 0.09 210);color:var(--acc-t)}

/* Hero */
.hero{padding-top:clamp(48px,8vw,110px);padding-bottom:clamp(48px,7vw,90px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr));gap:clamp(32px,5vw,72px);align-items:center}
.hero-txt{display:flex;flex-direction:column;gap:24px;min-width:0}
h1{font-family:var(--sora);font-weight:600;font-size:clamp(44px,7vw,84px);line-height:1.02;letter-spacing:-.03em;text-wrap:balance}
.hero-txt p{max-width:34ch;font-size:clamp(18px,1.6vw,21px);line-height:1.55;color:oklch(0.8 0.03 255);text-wrap:pretty}
.acoes{display:flex;flex-wrap:wrap;gap:12px;margin-top:4px}
.hero-fig{position:relative;min-width:0;aspect-ratio:520/552;width:100%;max-width:520px;justify-self:center}
.hero-fig::before{content:"";position:absolute;inset:-6%;background-image:radial-gradient(oklch(0.5 0.05 255 / 0.35) 1px,transparent 1.2px);background-size:24px 24px;
  -webkit-mask-image:radial-gradient(ellipse at center,black 30%,transparent 72%);mask-image:radial-gradient(ellipse at center,black 30%,transparent 72%)}
.brilho{position:absolute;border-radius:50%;pointer-events:none}
.brilho-a{width:70%;aspect-ratio:1;left:-4%;top:-2%;background:radial-gradient(circle,oklch(0.6 0.16 245 / 0.3),transparent 66%);filter:blur(28px)}
.brilho-b{width:66%;aspect-ratio:1;right:-6%;bottom:-4%;background:radial-gradient(circle,oklch(0.58 0.17 295 / 0.26),transparent 66%);filter:blur(32px)}
.trilho-hero{position:relative;display:block;width:100%;height:100%;overflow:visible}

/* Métrica ao vivo + QR */
.metricas{padding-bottom:clamp(56px,8vw,100px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px}
.cartao{min-width:0;border:1px solid oklch(0.28 0.04 262);border-radius:20px;background:oklch(0.19 0.04 262 / 0.7)}
.metrica{grid-column:span 2;padding:clamp(24px,3vw,36px);display:flex;flex-direction:column;gap:12px}
.metrica h2{font-family:var(--mono);font-weight:500;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--rot)}
.metrica-num{display:flex;align-items:baseline;gap:10px;font-family:var(--sora);font-weight:600;letter-spacing:-.03em}
.metrica-num b{font-size:clamp(64px,9vw,112px);line-height:1;font-weight:600;color:var(--txt);font-variant-numeric:tabular-nums}
.metrica-num span{font-size:clamp(24px,3vw,34px);color:var(--acc)}
.metrica p{font-size:17px;color:oklch(0.8 0.03 255)}
.metrica .pulso{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--acc);margin-right:8px;vertical-align:.1em;opacity:.3;transition:opacity .2s}
.metrica .pulso.on{opacity:1}
.qr-cartao{padding:24px;color:inherit;font:inherit;text-align:left;cursor:zoom-in;display:flex;gap:18px;align-items:center;transition:border-color .2s,background .2s}
.qr-cartao:hover{border-color:oklch(0.5 0.1 230);background:oklch(0.21 0.045 262)}
.qr-cartao .qr-img{flex:none;width:96px;height:96px;padding:6px;border-radius:12px;background:oklch(0.98 0.005 250)}
.qr-cartao .qr-img svg{display:block;width:100%;height:100%}
.qr-cartao span{display:flex;flex-direction:column;gap:6px}
.qr-cartao strong{font-family:var(--sora);font-weight:600;font-size:18px}
.qr-cartao em{font-style:normal;font-size:15px;line-height:1.5;color:oklch(0.8 0.03 255)}
.aviso-local{grid-column:1/-1;padding:16px 20px;border-radius:14px;border:1px dashed oklch(0.55 0.13 295);color:var(--mut);font-size:15px;line-height:1.55}
.aviso-local b{color:var(--vio)}

/* Etapas */
.etapas{padding-top:clamp(56px,8vw,100px);padding-bottom:clamp(56px,8vw,100px);border-top:1px solid var(--linha);scroll-margin-top:70px}
.etapas-cab{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px;margin-bottom:40px}
.etapas-cab div{display:flex;flex-direction:column;gap:14px}
.etapas-cab h2{font-size:clamp(34px,4.5vw,56px);line-height:1.05}
.etapas-cab p{max-width:36ch;font-size:17px;line-height:1.55;color:oklch(0.8 0.03 255)}
.lista{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:14px}
.lista li{min-width:0;display:flex}
.etapa{flex:1;display:flex;flex-direction:column;gap:14px;padding:24px 22px;border-radius:18px;border:1px solid oklch(0.28 0.04 262);background:oklch(0.19 0.04 262 / 0.7);color:var(--txt);transition:border-color .25s,background .25s}
.etapa:hover,.etapa:focus-visible{border-color:oklch(0.55 0.1 225);background:oklch(0.215 0.045 262);color:var(--txt)}
.etapa-cab{display:flex;justify-content:space-between;align-items:center;font-family:var(--mono);font-size:14px;color:oklch(0.72 0.08 230)}
.etapa-seta{font-size:18px;transition:transform .25s ease}
.etapa:hover .etapa-cab,.etapa:focus-visible .etapa-cab{color:var(--acc)}
.etapa:hover .etapa-seta,.etapa:focus-visible .etapa-seta{transform:translateX(4px)}
.etapa strong{font-family:var(--sora);font-weight:600;font-size:24px;letter-spacing:-.01em}
.etapa-txt{font-size:16px;line-height:1.55;color:oklch(0.8 0.03 255);text-wrap:pretty}
.nota{margin-top:28px;padding:18px 22px;border-radius:14px;border:1px dashed oklch(0.34 0.05 262);display:flex;gap:14px;align-items:baseline;flex-wrap:wrap}
.nota span{font-family:var(--mono);font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:oklch(0.76 0.12 295)}
.nota p{flex:1;min-width:240px;font-size:16px;line-height:1.55;color:oklch(0.82 0.03 255)}

/* Chamada final */
.chamada-wrap{padding-bottom:clamp(56px,8vw,100px)}
.chamada{position:relative;overflow:hidden;padding:clamp(36px,6vw,72px);border-radius:24px;border:1px solid oklch(0.3 0.05 262);background:oklch(0.19 0.045 264);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:28px}
.chamada::before{content:"";position:absolute;width:420px;height:420px;right:-120px;top:-180px;border-radius:50%;background:radial-gradient(circle,oklch(0.6 0.17 295 / 0.22),transparent 70%)}
.chamada div{position:relative;display:flex;flex-direction:column;gap:14px;max-width:560px}
.chamada h2{font-size:clamp(30px,4vw,48px);line-height:1.08;text-wrap:balance}
.chamada p{font-size:17px;line-height:1.55;color:oklch(0.8 0.03 255)}
.chamada .btn{position:relative;padding:16px 26px;font-size:17px}
footer{padding-top:28px;padding-bottom:48px;border-top:1px solid var(--linha)}
footer p{max-width:90ch;font-size:14px;line-height:1.65;color:oklch(0.74 0.03 255)}
@media (max-width:700px){.metrica{grid-column:auto}.nav-links a:not(.btn-p){display:none}}
</style></head><body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header><nav class="largura" aria-label="Principal">
  <a class="marca" href="#topo"><i aria-hidden="true"></i>Do clique à página</a>
  <div class="nav-links"><a href="#etapas">As etapas</a><a class="btn-p" href="/slides">Ver apresentação</a></div>
</nav></header>
<main id="conteudo">
<section id="topo" class="largura hero" aria-labelledby="titulo">
  <div class="hero-txt">
    <span class="rotulo">Trabalho acadêmico · Redes de Computadores</span>
    <h1 id="titulo">Do clique à página</h1>
    <p>O que aconteceu entre você apertar Enter e esta página aparecer. A apresentação segue as cinco etapas, e cada uma termina com os dados desta conexão.</p>
    <div class="acoes"><a class="btn btn-p" href="/slides">Ir para a apresentação →</a><a class="btn btn-s" href="#etapas">As etapas</a></div>
  </div>
  <div class="hero-fig"><span class="brilho brilho-a" aria-hidden="true"></span><span class="brilho brilho-b" aria-hidden="true"></span>${diagramaHero()}</div>
</section>

<section class="largura metricas" aria-labelledby="metrica-t">
  <div class="cartao metrica">
    <h2 id="metrica-t">Sua conexão</h2>
    <p class="metrica-num"><b data-ao-vivo="${local ? "pedido" : "rtt"}">${local || !i.rttMs ? "—" : i.rttMs}</b><span>ms</span></p>
    <p><span class="pulso" aria-hidden="true"></span>${local ? "pedido completo, medido pelo navegador" : "ida e volta até a Cloudflare, medida agora"}</p>
  </div>
  <button type="button" class="cartao qr-cartao" data-qr-ampliar aria-label="Abra no celular. Ampliar código QR">
    <span class="qr-img" aria-hidden="true">${QR_SVG}</span>
    <span><strong>Abra no celular</strong><em>Cada aparelho vê a própria conexão. Clique para ampliar.</em></span>
  </button>
  ${local ? `<p class="aviso-local"><b>Ambiente local.</b> Os dados da Cloudflare aqui são uma cópia salva de outra requisição e foram ocultados. O tempo acima é medido pelo navegador.</p>` : ""}
</section>

<section id="etapas" class="largura etapas" aria-labelledby="etapas-t">
  <div class="etapas-cab">
    <div><span class="rotulo">O caminho</span><h2 id="etapas-t" class="sora">As cinco etapas</h2></div>
    <p>Cada etapa é explicada e logo depois medida nesta conexão. Clique para ir direto ao slide.</p>
  </div>
  <ol class="lista">${cartoes}
  </ol>
  <aside class="nota" aria-label="Observação"><span>Nota</span><p>Este é um caminho simplificado. No HTTP/3, o transporte usa QUIC, sobre UDP, em vez de TCP.</p></aside>
</section>

<section class="largura chamada-wrap" aria-labelledby="cta-t">
  <div class="chamada">
    <div><h2 id="cta-t" class="sora">Veja cada etapa na apresentação</h2><p>Cada etapa é explicada e logo depois medida nesta conexão.</p></div>
    <a class="btn btn-p" href="/slides">Ir para a apresentação →</a>
  </div>
</section>
</main>
<footer class="largura"><p>Fontes: <code>request.cf</code>, metadados que a Cloudflare entrega ao código do grupo (só a ida e volta é medida; TLS e HTTP são negociados; o nome vem do pedido), e a Navigation Timing API do seu navegador. Com VPN ou proxy, os dados da Cloudflare são da VPN.</p></footer>
${QR_ZOOM}
${TRILHO_JS}
<script>
(function () {
  var LOCAL = ${local ? "true" : "false"};
  var pulsos = document.querySelectorAll('.pulso');
  function escreve(chave, texto) {
    [].forEach.call(document.querySelectorAll('[data-ao-vivo="' + chave + '"]'), function (el) { el.textContent = texto; });
  }
  // A cada segundo, um pedido pequeno: a Cloudflare devolve o RTT da conexão; o navegador mede o pedido inteiro.
  function mede() {
    if (document.hidden) return;
    var t0 = performance.now();
    fetch('/api/ping', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      if (!LOCAL && j.rttMs) escreve('rtt', j.rttMs);
      escreve('pedido', Math.round(performance.now() - t0));
      [].forEach.call(pulsos, function (p) { p.classList.add('on'); setTimeout(function () { p.classList.remove('on'); }, 250); });
    }).catch(function () {});
  }
  mede();
  setInterval(mede, 1000);
})();
</script>
</body></html>`;
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    const i = infoConexao(request);
    const html = (body) => new Response(body, {
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    });

    if (pathname === "/favicon.svg" || pathname === "/favicon.ico")
      return new Response(FAVICON, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" } });
    if (pathname === "/") return html(paginaInicial(i));
    if (pathname === "/slides") return html(slides(i, esc, request.method));
    // Pedido mínimo para a medição ao vivo da página inicial.
    if (pathname === "/api/ping") return Response.json({ rtt: i.local ? null : i.rtt, rttMs: i.local ? null : i.rttMs, transporte: i.transporte }, { headers: { "cache-control": "no-store" } });
    if (pathname === "/api/conexao") return Response.json(i, { headers: { "cache-control": "no-store" } });
    return new Response("Página não encontrada", { status: 404 });
  },
};
