// Apresentação "Do clique à página" (rota /slides).
//
// Nomes: edite a lista abaixo e publique. Também dá para clicar no nome na capa e digitar;
// nesse caso o nome fica salvo só no navegador onde foi digitado.
export const INTEGRANTES = [
  "Elton Bezerra",
  "Thales Vinícius",
  "Renato Silva",
  "Caio Oliveira",
  "Bruno Venicius",
  "Edivaldo Junior",
  "Davyd Endhell",
];

import { QR_SVG, QR_ZOOM } from "./qr.js";
import { FONTES, TOKENS, trilho, TRILHO_JS } from "./tema.js";

// Palco 16:9 de 1920 x 1080 px, escalado para caber na janela. Todos os tamanhos são do palco.
const W = 1920;
const H = 1080;

// Cabeçalho de cada slide: posição na apresentação e o tipo de slide.
const topo = (texto, tipo) => `<div class="topo"><span>${texto}</span>${
  tipo === "didatico" ? `<span class="pill">Exemplo didático</span>`
  : tipo === "alerta" ? `<span class="pill pill-alerta">Atenção · golpes</span>`
  : tipo ? `<span class="pill pill-vivo"><i aria-hidden="true"></i>${tipo}</span>` : ""}</div>`;

const brilho = (estilo) => `<div class="brilho" aria-hidden="true" style="${estilo}"></div>`;
const cmd = (...linhas) => `<pre class="cmd">${linhas.map((l) => `<span>&gt; ${l}</span>`).join("")}</pre>`;
const simples = (txt) => `<p class="simples"><span>Em palavras simples</span>${txt}</p>`;

const ref = (n, t) =>
  `<li><a href="https://www.rfc-editor.org/rfc/rfc${n}" target="_blank" rel="noopener">RFC ${n}<span class="sr-only"> (abre em nova aba)</span></a> <span class="mut">· ${t}</span></li>`;

export function slides(i, esc, metodo = "GET") {
  // Dados da Cloudflare (request.cf). No ambiente local eles não descrevem esta conexão.
  const cf = (v) => (i.local ? "indisponível no ambiente local" : esc(v));
  const hostSemPorta = esc(i.host.split(":")[0]);
  const nomes = INTEGRANTES.map(
    (n, k) => `<li><i aria-hidden="true"></i><span class="nome" contenteditable="true" spellcheck="false" role="textbox"
      aria-label="Nome do integrante ${k + 1}" data-k="${k}">${esc(n)}</span></li>`
  ).join("");
  const avisoLocal = i.local
    ? `<p class="aviso-local"><b>Ambiente local.</b> Os dados da Cloudflare aqui seriam uma cópia salva de outra requisição e foram ocultados. Os tempos medidos pelo navegador são reais.</p>`
    : "";

  const s = [
    {
      titulo: "Do clique à página",
      cls: "capa",
      notas: "Apresentar o grupo e o objetivo: seguir uma única visita a cloudflare.com, etapa por etapa, mostrando cada uma acontecendo de verdade. Convidar a turma a abrir o QR code: nos slides “nesta conexão”, cada um vê a própria conexão.",
      html: `
      ${brilho("width:1100px;height:1100px;left:-300px;top:-420px;background:radial-gradient(circle,oklch(0.6 0.16 250 / 0.22),transparent 65%)")}
      ${brilho("width:900px;height:900px;right:-260px;bottom:-420px;background:radial-gradient(circle,oklch(0.58 0.17 295 / 0.2),transparent 65%)")}
      <div class="capa-txt">
        <span class="it rotulo-grande">Redes de Computadores · 3º período · 2026</span>
        <h1 class="it capa-titulo">Do clique à página</h1>
        <p class="it capa-sub">TCP/IP, DNS e HTTPS</p>
        <p class="it capa-lead">O que acontece entre digitar um endereço e ver um site carregar? Uma visita a <code>cloudflare.com</code>, etapa por etapa, com demonstrações ao vivo.</p>
      </div>
      <div class="capa-lado">
        <div class="it card capa-grupo">
          <h2 class="rot-card">Integrantes</h2>
          <ol class="nomes">${nomes}</ol>
        </div>
        <div class="it card capa-qr">
          <button type="button" class="qr-btn" data-qr-ampliar aria-label="Ampliar QR code"><span class="qr-img">${QR_SVG}</span></button>
          <span><strong>Acompanhe no celular</strong><span class="mono acc">do-clique-a-pagina.pages.dev</span></span>
        </div>
      </div>`,
    },
    {
      titulo: "O caminho de uma página",
      notas: "Mostrar o mapa. Cada etapa volta como um slide próprio, com uma demonstração. No HTTP/3, conexão e TLS acontecem juntos, sobre UDP; isso aparece no slide de HTTP. Tudo costuma levar menos de um segundo.",
      html: `
      ${brilho("width:1200px;height:700px;left:360px;top:60px;background:radial-gradient(ellipse,oklch(0.6 0.16 250 / 0.16),transparent 65%)")}
      ${topo("02 · Visão geral")}
      <h1 class="it">O caminho de uma página</h1>
      <div class="it">${trilho("todas")}</div>
      <div class="it grade5">
        <div class="card mini"><span class="num">01</span><strong>DNS</strong><span>Encontra o IP do nome.</span></div>
        <div class="card mini"><span class="num">02</span><strong>TCP/IP</strong><span>Abre a conexão e leva os pacotes.</span></div>
        <div class="card mini"><span class="num">03</span><strong>TLS</strong><span>Cifra e autentica o servidor.</span></div>
        <div class="card mini"><span class="num">04</span><strong>HTTP</strong><span>Pede a página e recebe a resposta.</span></div>
        <div class="card mini"><span class="num">05</span><strong>Navegador</strong><span>Busca os recursos e desenha.</span></div>
      </div>
      <div class="it rodape2">
        <p>Na primeira visita, <strong>cada etapa depende da anterior</strong>. Cache e conexões reaproveitadas podem pular algumas.</p>
        <p>Os exemplos usam <code>cloudflare.com</code>, que redireciona para <code>www.cloudflare.com</code>.</p>
      </div>`,
    },
    {
      titulo: "DNS: do nome ao endereço IP",
      notas: "“Não autoritativa” vale mesmo que o resolvedor tenha acabado de buscar no autoritativo. O nslookup pergunta direto ao servidor DNS configurado e não usa o cache do Windows; o ipconfig /flushdns limpa só esse cache, e o navegador tem cache próprio. Opcional: Resolve-DnsName cloudflare.com mostra a coluna TTL. Comparar os IPs de www com o Remote Address no slide de HTTP.",
      html: `
      ${topo("03 · Etapa 1 · DNS", "didatico")}
      ${trilho(1)}
      <h1 class="it">DNS: do nome ao endereço IP</h1>
      <div class="duas" style="grid-template-columns:1.05fr 1fr">
        <ol class="it passos">
          <li class="passos-t">Consulta sem nada em cache</li>
          <li><span class="num">01</span><span>O computador pergunta ao <strong>resolvedor recursivo</strong>.</span></li>
          <li><span class="num">02</span><span>A <strong>raiz</strong> indica os servidores de <code>.com</code>.</span></li>
          <li><span class="num">03</span><span>O <code>.com</code> indica o servidor <strong>autoritativo</strong>.</span></li>
          <li><span class="num">04</span><span>O autoritativo responde com os registros <strong>A</strong> e <strong>AAAA</strong> e o <strong>TTL</strong>.</span></li>
          <li><span class="num">05</span><span>O resolvedor devolve os endereços e os guarda em <strong>cache até o TTL vencer</strong>.</span></li>
        </ol>
        <div class="it card demo">
          <span class="rot-card acc">Demonstração · Prompt de Comando</span>
          ${cmd("nslookup cloudflare.com", "nslookup www.cloudflare.com")}
          <dl class="kv">
            <dt>Server</dt><dd>o resolvedor que respondeu</dd>
            <dt>Addresses</dt><dd>os IPs: IPv4 (A) e IPv6 (AAAA)</dd>
            <dt>Não é resposta autoritativa</dt><dd>veio do resolvedor, não do servidor autoritativo</dd>
          </dl>
        </div>
      </div>`,
    },
    {
      titulo: "DNS, nesta conexão",
      notas: "Mesma etapa do slide anterior, agora na conexão desta sala. O nome mostrado é o que o navegador de quem abriu precisou resolver. Pedir para alguém rodar o nslookup no próprio computador e comparar o resolvedor que respondeu.",
      html: `
      ${brilho("width:1000px;height:1000px;right:-300px;top:-200px;background:radial-gradient(circle,oklch(0.62 0.14 220 / 0.16),transparent 65%)")}
      ${topo("04 · Etapa 1 · DNS", "Ao vivo · nesta conexão")}
      ${trilho(1)}
      <h1 class="it">DNS, nesta conexão</h1>
      <div class="duas" style="grid-template-columns:1.1fr 1fr">
        <div class="coluna">
          <div class="it card card-vivo">
            <span class="rot-card">Nome consultado</span>
            <span class="valor-mono">${hostSemPorta}</span>
            <span class="linha-vivo">DNS Lookup no seu navegador: <strong data-ao-vivo="dns">…</strong></span>
          </div>
          ${simples("O DNS é a <strong>agenda de contatos</strong> da internet: você sabe o nome do site, e ele descobre o número (o endereço IP) que o computador precisa para chegar lá.")}
        </div>
        <div class="coluna">
          <div class="it card demo">
            <span class="rot-card acc">Veja você mesmo</span>
            ${cmd(`nslookup ${hostSemPorta}`)}
            <span class="txt-card">DevTools → Network → Timing → <strong>DNS Lookup</strong></span>
          </div>
          <p class="it tracejado">O servidor não vê a consulta DNS: ela acontece antes de a conexão chegar até ele. O nome exibido é o desta página. Um DNS Lookup de 0 ms quer dizer que a resposta já estava em cache.</p>
        </div>
      </div>`,
    },
    {
      titulo: "TCP/IP: a conexão e o caminho dos pacotes",
      notas: "O handshake sincroniza de onde começa a numeração dos bytes de cada lado. O tracert envia ICMP Echo com TTL 1, 2, 3…; o roteador que zera o TTL descarta o pacote e devolve ICMP “tempo excedido”. As rotas do provedor levam a um datacenter próximo em termos de rede, nem sempre o mais perto no mapa: comparar com o datacenter do slide seguinte.",
      html: `
      ${topo("05 · Etapa 2 · TCP/IP", "didatico")}
      ${trilho(2)}
      <h1 class="it">TCP/IP: a conexão e o caminho dos pacotes</h1>
      <div class="tres">
        <div class="it coluna camadas">
          <span class="rot-card">Modelo em 4 camadas</span>
          <div class="card camada"><strong>Aplicação</strong><span>HTTP, DNS · TLS fica entre HTTP e TCP</span></div>
          <div class="card camada destaque"><strong>Transporte</strong><span>TCP, UDP e portas</span></div>
          <div class="card camada destaque"><strong>Internet</strong><span>IP, ICMP · endereça e encaminha</span></div>
          <div class="card camada"><strong>Enlace</strong><span>Wi-Fi, Ethernet</span></div>
        </div>
        <div class="it coluna">
          <p class="txt-card"><strong>IP</strong> endereça e encaminha cada pacote, sem garantia. <strong>TCP</strong> entrega os bytes em ordem e reenvia o que se perde.</p>
          <div class="card troca" aria-label="Handshake TCP: SYN, SYN-ACK e ACK">
            <span class="troca-cab"><span>Cliente</span><span>Servidor · porta 443</span></span>
            <span class="msg ida"><b>SYN</b><i aria-hidden="true"></i><small>meu número inicial é x</small></span>
            <span class="msg volta"><b>SYN-ACK</b><i aria-hidden="true"></i><small>recebi x; o meu é y</small></span>
            <span class="msg ida"><b>ACK</b><i aria-hidden="true"></i><small>recebi y: conexão aberta</small></span>
          </div>
        </div>
        <div class="it card demo">
          <span class="rot-card acc">Demonstração</span>
          ${cmd("tracert cloudflare.com")}
          <dl class="kv-linhas">
            <div><dt>Cada linha</dt> <dd>é um salto: um roteador no caminho.</dd></div>
            <div><dt class="mono">* * *</dt> <dd>o roteador não respondeu ao teste; isso, sozinho, não indica falha no destino.</dd></div>
            <div><dt>Anycast</dt> <dd>o mesmo IP é anunciado por vários datacenters; você chega ao mais próximo na rede.</dd></div>
          </dl>
        </div>
      </div>`,
    },
    {
      titulo: "TCP/IP, nesta conexão",
      notas: "Os dois números medem coisas diferentes: a Cloudflare mede só a ida e volta da conexão até o datacenter dela; o navegador mede o pedido inteiro, incluindo o processamento. Por isso o segundo é sempre maior. Pedir para comparar com o tracert: o datacenter escolhido é o mais próximo em rota de rede, nem sempre no mapa.",
      html: `
      ${brilho("width:1000px;height:1000px;right:-300px;top:-200px;background:radial-gradient(circle,oklch(0.62 0.14 220 / 0.16),transparent 65%)")}
      ${topo("06 · Etapa 2 · TCP/IP", "Ao vivo · nesta conexão")}
      ${trilho(2)}
      <h1 class="it">TCP/IP, nesta conexão</h1>
      <div class="it grade4">
        <div class="card card-vivo met"><span class="rot-card">Datacenter <em>escolhido pela rede</em></span><strong>${i.local ? "—" : `${esc(i.colo)}${i.coloNome !== i.colo ? ` · ${esc(i.coloNome)}` : ""}`}</strong></div>
        <div class="card card-vivo met"><span class="rot-card">Transporte</span><strong>${i.local ? "—" : `${esc(i.transporte)} · ${esc(i.http)}`}</strong></div>
        <div class="card card-vivo met forte"><span class="rot-card">Ida e volta <em>medida pela Cloudflare</em></span><strong class="acc" data-ao-vivo="rtt">${i.local ? "—" : esc(i.rtt)}</strong></div>
        <div class="card card-vivo met"><span class="rot-card">Pedido completo <em>medido pelo navegador</em></span><strong data-ao-vivo="pedido">…</strong></div>
        <div class="card met" style="grid-column:span 2"><span class="rot-card">Últimos pedidos (ms) · atualiza a cada segundo</span><strong class="mono hist" data-ao-vivo="hist">…</strong></div>
        <div class="card met"><span class="rot-card">Rede de origem <em>base de dados</em></span><strong class="menor">${cf(i.provedor)}</strong><span class="mono mut">${i.local ? "" : esc(i.asn)}</span></div>
        <div class="card met"><span class="rot-card">Localização estimada</span><strong class="menor">${cf(i.cidade)}</strong></div>
      </div>
      <div class="it rodape2" style="grid-template-columns:1.4fr 1fr">
        ${simples("O <strong>IP é o carteiro</strong> que leva cada pacote; o <strong>TCP confere</strong> se tudo chegou, na ordem certa.")}
        <div class="lateral"><p>Com VPN ou proxy, a rede e a localização observadas são as da VPN.</p>${avisoLocal}</div>
      </div>`,
    },
    {
      titulo: "HTTPS: HTTP protegido por TLS",
      notas: "O certificado liga uma chave pública a nomes de domínio; a CA verificou o controle do domínio, não a honestidade do site. Certificado sem organização é DV: atesta só o domínio. No navegador esse 301 de http para https não aparece: cloudflare.com está na lista HSTS pré-carregada, e o Chrome mostra “307 Internal Redirect”. O 301 que o navegador recebe é de cloudflare.com para www.cloudflare.com. Fonte atual do TLS 1.3: RFC 9846 (2026), que substituiu a RFC 8446.",
      html: `
      ${topo("07 · Etapa 3 · TLS", "didatico")}
      ${trilho(3)}
      <h1 class="it">HTTPS: HTTP protegido por TLS</h1>
      <div class="tres" style="grid-template-columns:1fr 1fr 1.1fr">
        <div class="it card troca" aria-label="Handshake TLS 1.3 resumido">
          <span class="troca-cab"><span>TLS 1.3</span><span>resumido</span></span>
          <span class="msg ida"><b>ClientHello</b><i aria-hidden="true"></i><small>versões, cifras, troca de chaves, nome do site</small></span>
          <span class="msg volta"><b>ServerHello · Certificado · Finished</b><i aria-hidden="true"></i><small>escolhe a cifra e prova que controla o nome</small></span>
          <span class="msg ida"><b>Finished</b><i aria-hidden="true"></i><small>daqui em diante, tudo cifrado</small></span>
        </div>
        <div class="it coluna garantias">
          <div class="card garantia"><i aria-hidden="true" style="background:oklch(0.84 0.13 205)"></i><span>Confidencialidade<small>só as pontas leem o conteúdo</small></span></div>
          <div class="card garantia"><i aria-hidden="true" style="background:oklch(0.7 0.15 255)"></i><span>Integridade<small>alterações no caminho são detectadas</small></span></div>
          <div class="card garantia"><i aria-hidden="true" style="background:oklch(0.74 0.15 295)"></i><span>Autenticação do servidor<small>certificado válido para o nome pedido</small></span></div>
          <p class="alerta">O cadeado não prova que o conteúdo ou a intenção do site sejam legítimos.</p>
        </div>
        <div class="it card demo">
          <span class="rot-card acc">Demonstração · PowerShell</span>
          ${cmd("curl.exe -I http://cloudflare.com")}
          <span class="txt-card">Observe o status <strong>301</strong> e o cabeçalho <strong>Location</strong>: o novo endereço, com https.</span>
          <span class="txt-card">Certificado: cadeado → conexão segura → <strong>emitido para, emitido por, validade</strong>.</span>
          <span class="txt-card mut">No PowerShell 5.1, <code>curl</code> é apelido de outro comando; use <code>curl.exe</code>.</span>
        </div>
      </div>`,
    },
    {
      titulo: "TLS, nesta conexão",
      notas: "Mostrar o certificado desta página pelo cadeado e comparar com a cifra escrita no slide. Reforçar: o cadeado atesta o domínio, não a honestidade do site.",
      html: `
      ${brilho("width:1000px;height:1000px;right:-300px;top:-200px;background:radial-gradient(circle,oklch(0.6 0.15 285 / 0.16),transparent 65%)")}
      ${topo("08 · Etapa 3 · TLS", "Ao vivo · nesta conexão")}
      ${trilho(3)}
      <h1 class="it">TLS, nesta conexão</h1>
      <div class="it grade3">
        <div class="card card-vivo met forte"><span class="rot-card">Versão <em>negociada</em></span><strong class="acc">${cf(i.tls)}</strong></div>
        <div class="card card-vivo met"><span class="rot-card">Cifra <em>negociada</em></span><strong class="mono quebra">${cf(i.cifra)}</strong></div>
        <div class="card card-vivo met"><span class="rot-card">Nome do site (SNI)</span><strong class="mono quebra">${hostSemPorta}</strong></div>
      </div>
      ${simples("É um <strong>envelope lacrado</strong>: só o seu aparelho e o servidor conseguem abrir. O certificado é a identidade do site: mostra quem ele é, não se ele é honesto.")}
      <div class="duas fim-slide">
        <div class="it card">
          <span class="rot-card acc">No seu navegador</span>
          <span class="txt-card">Cadeado → certificado: emitido para, emitido por e validade. DevTools → Security mostra versão e cifra.</span>
        </div>
        <p class="it frase">O certificado confirma o controle do nome, <span class="vio">não a confiabilidade do conteúdo.</span></p>
      </div>`,
    },
    {
      titulo: "HTTPS e golpes: o cadeado não basta",
      notas: "Pedido do professor: mostrar por que o HTTPS é importante e como a ideia errada de que o cadeado significa 'site confiável' facilita golpes contra quem não é da área, como idosos. Certificados gratuitos são emitidos de forma automática para qualquer domínio que a pessoa controle, inclusive nomes parecidos com os de bancos e lojas. Desde 2023 o Chrome trocou o cadeado por um ícone neutro justamente porque muita gente achava que ele indicava site confiável. Demonstração sugerida: abrir um site http (o navegador mostra 'Não seguro') e mostrar que o nome na barra é o que importa.",
      html: `
      ${brilho("width:1000px;height:1000px;right:-300px;top:-200px;background:radial-gradient(circle,oklch(0.6 0.16 25 / 0.14),transparent 65%)")}
      ${topo("09 · Etapa 3 · Segurança no dia a dia", "alerta")}
      ${trilho(3)}
      <h1 class="it">HTTPS e golpes: o cadeado não basta</h1>
      <div class="tres" style="grid-template-columns:1fr 1.15fr 1fr">
        <div class="it card">
          <span class="rot-card acc">Por que o HTTPS é importante</span>
          <ul class="lista-ok">
            <li>Protege <strong>senhas e cartões</strong> no Wi-Fi público</li>
            <li>Impede que alguém <strong>altere a página</strong> no caminho</li>
            <li>Confirma que você está no <strong>endereço digitado</strong></li>
            <li>Sem ele, o navegador avisa: <strong>“Não seguro”</strong></li>
          </ul>
        </div>
        <div class="it card card-alerta">
          <span class="rot-card alerta-t">Como o golpe se aproveita</span>
          <ol class="golpe">
            <li><span class="num">1</span><span>O golpista registra um nome parecido: <code>banco-seguro-login.com</code></span></li>
            <li><span class="num">2</span><span>Consegue um <strong>certificado grátis</strong>, em minutos</span></li>
            <li><span class="num">3</span><span>Manda o link por <strong>SMS ou WhatsApp</strong>, com pressa ou promoção</span></li>
            <li><span class="num">4</span><span>A vítima vê o cadeado e pensa: <strong>“é seguro”</strong></span></li>
          </ol>
        </div>
        <div class="it card">
          <span class="rot-card acc">Dicas para pais e avós</span>
          <ul class="lista-ok">
            <li>Confira o <strong>nome do site</strong>, não o cadeado</li>
            <li>Não abra links de mensagem: <strong>use o app</strong> ou digite o endereço</li>
            <li>Banco <strong>nunca pede</strong> senha ou código por mensagem</li>
            <li>Na dúvida, <strong>ligue</strong> para o banco ou pergunte a alguém</li>
          </ul>
        </div>
      </div>
      ${simples("O cadeado é o <strong>lacre do envelope</strong>: garante que ninguém abre a carta no caminho, mas <strong>não diz se quem vai receber é honesto</strong>.")}`,
    },
    {
      titulo: "HTTP: pedido, resposta e versões",
      notas: "O Host é obrigatório no HTTP/1.1; no HTTP/2 e no HTTP/3 as mesmas informações vão em formato binário (:method, :authority, :path). A coluna Protocol fica oculta: botão direito no cabeçalho da tabela → Protocol. Initial connection inclui o TLS; o SSL é a parte do TLS dentro dela, não somar. Disable cache desliga só o cache HTTP.",
      html: `
      ${topo("10 · Etapa 4 · HTTP", "didatico")}
      ${trilho(4)}
      <h1 class="it">HTTP: pedido, resposta e versões</h1>
      <div class="duas" style="grid-template-columns:0.9fr 1.3fr">
        <div class="it coluna">
          <pre class="cmd" aria-label="Exemplo didático de pedido e resposta HTTP/1.1"><span>GET / HTTP/1.1</span><span>Host: www.cloudflare.com</span><span class="resp">HTTP/1.1 200 OK</span></pre>
          <div class="status">
            <span class="sp sp-c">200</span><span>OK: o recurso veio</span>
            <span class="sp sp-v">301</span><span>mudou de vez: vá para o Location</span>
            <span class="sp">404</span><span>não encontrado</span>
          </div>
        </div>
        <div class="it coluna">
          <div class="card tabela" role="table" aria-label="Versões do HTTP">
            <div role="row" class="tl tl-cab"><span role="columnheader">Versão</span><span role="columnheader">Transporte</span><span role="columnheader">Característica</span></div>
            <div role="row" class="tl"><strong role="cell">HTTP/1.1</strong><span role="cell">TCP · 443</span><span role="cell" class="mut">na prática, um pedido por vez em cada conexão</span></div>
            <div role="row" class="tl"><strong role="cell">HTTP/2</strong><span role="cell">TCP · 443</span><span role="cell" class="mut">vários pedidos na mesma conexão; uma perda atrasa todos</span></div>
            <div role="row" class="tl"><strong role="cell" class="acc">HTTP/3</strong><span role="cell">QUIC (UDP) · 443</span><span role="cell" class="mut">TLS 1.3 embutido; uma perda não trava os outros pedidos</span></div>
          </div>
          <p class="tracejado">DevTools → <strong>Network</strong> → clique no pedido → <strong>Headers</strong> e <strong>Timing</strong>. A versão é negociada: a mesma pessoa pode ver h2 numa visita e h3 em outra.</p>
        </div>
      </div>`,
    },
    {
      titulo: "HTTP, nesta conexão",
      notas: "Pedir para a turma comparar: quem abriu pelo celular pode estar em h3 e quem abriu no laptop em h2. A versão não é do site, é da conexão. Mostrar a coluna Protocol no Network.",
      html: `
      ${brilho("width:1000px;height:1000px;right:-300px;top:-200px;background:radial-gradient(circle,oklch(0.62 0.14 220 / 0.16),transparent 65%)")}
      ${topo("11 · Etapa 4 · HTTP", "Ao vivo · nesta conexão")}
      ${trilho(4)}
      <h1 class="it">HTTP, nesta conexão</h1>
      <div class="it card card-vivo pedido">
        <span><b class="acc">${esc(metodo)}</b><span class="quebra">/slides</span></span>
        <span><b class="vio">200</b><span>${cf(i.http)}</span></span>
      </div>
      ${simples("É um <strong>pedido no balcão</strong>: o navegador pede “me dá a página” e o servidor responde com um código. <strong>200</strong> quer dizer “aqui está”.")}
      <div class="rodape2 fim-slide">
        <p class="it">${i.local ? "Dados da conexão entre o navegador e a Cloudflare." : `Registrado às <strong class="mono">${esc(i.hora)}</strong>, quando este navegador pediu a página. Atualize para medir de novo.`}</p>
        <p class="it">Origem: <code>request.cf</code> e Navigation Timing do seu navegador.</p>
      </div>`,
    },
    {
      titulo: "O navegador montou a página",
      notas: "Fechar o ciclo: as cinco etapas couberam nesse tempo. As barras mostram quanto cada fase pesou nesta carga; as zeradas foram puladas por cache ou conexão reaproveitada. Convidar a turma a abrir o QR e comparar os tempos entre aparelhos.",
      html: `
      ${topo("12 · Etapa 5 · Navegador", "Ao vivo · Navigation Timing")}
      ${trilho(5)}
      <h1 class="it">O navegador montou a página</h1>
      <div class="it grade3" style="grid-template-columns:1.2fr 1fr 1fr">
        <div class="card card-vivo met forte"><span class="rot-card">Carregamento total</span><strong class="acc grande" data-ao-vivo="carga">…</strong></div>
        <div class="card card-vivo met"><span class="rot-card">Pedidos</span><strong class="grande" data-ao-vivo="pedidos">…</strong></div>
        <div class="card card-vivo met"><span class="rot-card">Protocolo</span><strong class="grande" data-ao-vivo="proto">…</strong></div>
      </div>
      <div class="it fases" data-ao-vivo="fases" role="list" aria-label="Tempo de cada fase da carga"></div>
      <div class="rodape2 fim-slide" style="grid-template-columns:1.3fr 1fr">
        ${simples("É como <strong>montar um móvel</strong>: chegam as peças (texto, estilos, imagens) e o navegador encaixa tudo e desenha na tela.")}
        <p class="lateral">Etapas com <strong>0 ms</strong> podem ter sido puladas por cache ou por uma conexão reaproveitada.</p>
      </div>`,
    },
    {
      titulo: "As cinco etapas, vistas ao vivo",
      notas: "Retomar cada etapa apontando a demonstração. DNS: nslookup e DNS Lookup no Timing. TCP/IP: tracert mostra o caminho IP; Initial connection, a conexão. TLS: certificado e SSL. HTTP: 301 de cloudflare.com para www e 200 na página. Navegador: as dezenas de requisições no Network.",
      html: `
      ${brilho("width:1200px;height:700px;left:360px;top:60px;background:radial-gradient(ellipse,oklch(0.58 0.16 280 / 0.16),transparent 65%)")}
      ${topo("13 · Síntese")}
      <h1 class="it">As cinco etapas, vistas ao vivo</h1>
      <div class="it">${trilho("todas")}</div>
      <div class="it grade5">
        <div class="card mini"><strong>DNS</strong><span class="mono acc2">nslookup<br>DNS Lookup</span></div>
        <div class="card mini"><strong>TCP/IP</strong><span class="mono acc2">tracert<br>Initial connection</span></div>
        <div class="card mini"><strong>TLS</strong><span class="mono acc2">certificado<br>SSL</span></div>
        <div class="card mini"><strong>HTTP</strong><span class="mono acc2">Headers<br>301 e 200</span></div>
        <div class="card mini"><strong>Navegador</strong><span class="mono acc2">lista do<br>Network</span></div>
      </div>
      <p class="it frase fim-slide">Um clique dispara as cinco etapas, e cada uma pôde ser observada com ferramentas do próprio computador.</p>`,
    },
    {
      titulo: "Referências",
      cls: "fim",
      notas: "",
      html: `
      ${brilho("width:1000px;height:1000px;right:-260px;bottom:-460px;background:radial-gradient(circle,oklch(0.58 0.17 295 / 0.2),transparent 65%)")}
      <div class="fim-refs">
        ${topo("14 · Fontes")}
        <h1 class="it">Referências</h1>
        <ul class="it refs">
          ${ref(1034, "DNS: conceitos")}
          ${ref(1035, "DNS: implementação")}
          ${ref(791, "IP")}
          ${ref(1122, "Camadas da internet")}
          ${ref(9293, "TCP")}
          ${ref(8446, "TLS 1.3 (substituída pela 9846)")}
          ${ref(9846, "TLS 1.3 (2026)")}
          ${ref(9110, "Semântica HTTP")}
          ${ref(9112, "HTTP/1.1")}
          ${ref(9113, "HTTP/2")}
          ${ref(9114, "HTTP/3")}
          ${ref(9000, "QUIC")}
          <li class="largo"><a href="https://developers.cloudflare.com/workers/runtime-apis/request/" target="_blank" rel="noopener">Cloudflare Workers: Request<span class="sr-only"> (abre em nova aba)</span></a> <span class="mut">· <code>request.cf</code></span></li>
        </ul>
      </div>
      <div class="obrigado">
        <p class="it obrigado-t">Obrigado!</p>
        <p class="it obrigado-sub">Perguntas?</p>
        <a class="it inicio" href="/">← Voltar à página inicial</a>
      </div>`,
    },
  ];

  const total = s.length;
  const secoes = s
    .map(
      (sl, k) => `<section class="slide ${sl.cls || ""}" id="s${k + 1}" data-titulo="${esc(sl.titulo)}"
  role="group" aria-roledescription="slide" aria-label="${k + 1} de ${total}: ${esc(sl.titulo)}"${k === 0 ? "" : " hidden"}>
  ${sl.html}
  ${sl.notas ? `<aside class="notas">${sl.notas}</aside>` : ""}
</section>`
    )
    .join("\n");

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>1 / ${total} · Do clique à página</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${FONTES}
<style>${TOKENS}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:var(--fora)}
body{color:var(--txt);font-family:var(--sans);-webkit-font-smoothing:antialiased;overflow:hidden}
::selection{background:var(--acc);color:var(--acc-t)}
a{color:var(--acc);text-decoration:none}
a:hover{color:var(--acc-h);text-decoration:underline}
:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:6px}
strong,b{font-weight:600}
code,.mono{font-family:var(--mono);font-weight:500}
code{color:var(--cod)}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.acc{color:var(--acc)} .acc2{color:oklch(0.9 0.05 210)} .vio{color:var(--vio)} .mut{color:var(--mut)}
.quebra{overflow-wrap:anywhere}

/* Palco 16:9 */
.palco{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;background:var(--fundo);overflow:hidden}
.slide{position:absolute;inset:0;padding:64px 120px 72px;display:flex;flex-direction:column;gap:32px;overflow:hidden;background:var(--fundo);font-size:28px;line-height:1.45}
.slide[hidden]{display:none}
.slide>*{position:relative}
.brilho{position:absolute!important;border-radius:50%;pointer-events:none}
.notas{display:none}

/* Tipografia */
h1{font-family:var(--sora);font-weight:600;font-size:76px;line-height:1.04;letter-spacing:-.03em;text-wrap:balance}
.topo{display:flex;justify-content:space-between;align-items:center;font-family:var(--mono);font-size:24px;letter-spacing:.08em;text-transform:uppercase;color:var(--rot)}
.pill{padding:6px 16px;border:1px solid var(--vio-b);border-radius:999px;color:oklch(0.82 0.1 295)}
.pill-alerta{border-color:oklch(0.62 0.16 25);color:oklch(0.82 0.12 30)}
.pill-vivo{display:flex;gap:12px;align-items:center;border-color:oklch(0.6 0.12 210);color:oklch(0.88 0.1 210)}
.pill-vivo i{width:10px;height:10px;border-radius:50%;background:oklch(0.84 0.13 205);animation:pulsa 2s ease-in-out infinite}
@keyframes pulsa{50%{opacity:.35}}
.rot-card{font-family:var(--mono);font-weight:500;font-size:24px;letter-spacing:.04em;color:var(--rot)}
.rot-card em{font-style:normal;font-size:19px;color:oklch(0.8 0.1 295);margin-left:8px;letter-spacing:0}
.rot-card.acc{letter-spacing:.06em;text-transform:uppercase;color:var(--acc)}
.rotulo-grande{font-family:var(--mono);font-size:26px;letter-spacing:.08em;text-transform:uppercase;color:var(--acc)}
.txt-card{font-size:26px;line-height:1.45;color:oklch(0.88 0.03 255)}
.trilho{display:block;width:100%;overflow:visible}

/* Componentes */
.card{border:1px solid var(--card-b);border-radius:20px;background:var(--card);padding:32px;display:flex;flex-direction:column;gap:18px;min-width:0}
.card-vivo{border-color:var(--vivo-b);background:var(--vivo);box-shadow:0 0 60px oklch(0.6 0.14 220 / 0.14)}
.coluna{display:flex;flex-direction:column;gap:22px;min-width:0}
.duas{display:grid;grid-template-columns:1fr 1fr;gap:56px;min-height:0}
.tres{display:grid;grid-template-columns:1fr 1fr 1fr;gap:32px;min-height:0}
.grade3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.grade4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.grade5{display:grid;grid-template-columns:repeat(5,1fr);gap:20px}
.fim-slide{margin-top:auto}
.cmd{font-family:var(--mono);font-size:27px;line-height:1.6;background:var(--campo);border:1px solid var(--card-b);border-radius:14px;padding:18px 24px;color:var(--cod);white-space:pre-wrap;overflow-wrap:anywhere}
.cmd span{display:block}
.tres .cmd{font-size:23px;padding:16px 20px}
.cmd .resp{margin-top:1.2em;color:oklch(0.84 0.13 295)}
.kv{display:grid;grid-template-columns:auto 1fr;gap:14px 24px;font-size:26px;line-height:1.4}
.kv dt{font-family:var(--mono);color:var(--cod)}
.kv dd{color:var(--mut)}
.kv-linhas{display:flex;flex-direction:column;gap:12px;font-size:24px;line-height:1.4}
.kv-linhas dt{display:inline;font-weight:600}
.kv-linhas dt.mono{color:var(--cod)}
.kv-linhas dd{display:inline;color:var(--mut)}
.tracejado{padding:22px 26px;border:1px dashed oklch(0.4 0.06 262);border-radius:16px;font-size:26px;line-height:1.5;color:var(--mut)}
.simples{font-size:28px;line-height:1.5;color:var(--mut)}
.simples span{display:block;font-family:var(--mono);font-size:20px;letter-spacing:.06em;text-transform:uppercase;color:oklch(0.8 0.1 295);margin-bottom:4px}
.simples strong{color:var(--txt)}
.rodape2{display:grid;grid-template-columns:1fr 1fr;gap:48px;font-size:28px;line-height:1.5;color:var(--mut);margin-top:auto}
.rodape2 strong{color:var(--txt)}
.lateral{padding-left:28px;border-left:1px solid oklch(0.4 0.06 262);font-size:26px}
.frase{font-family:var(--sora);font-size:40px;line-height:1.25;font-weight:600;letter-spacing:-.01em;text-wrap:balance;align-self:center}
.aviso-local{margin-top:12px;font-size:22px;color:oklch(0.8 0.1 295)}

/* 1. Capa */
.capa{display:grid;grid-template-columns:1.25fr 1fr;gap:96px;padding:72px 120px 64px}
.capa-txt,.capa-lado{display:flex;flex-direction:column;justify-content:center;gap:28px;min-width:0}
.capa-lado{gap:24px}
.capa-titulo{font-size:150px;line-height:.98;letter-spacing:-.035em}
.capa-sub{font-family:var(--sora);font-weight:500;font-size:48px;color:var(--acc)}
.capa-lead{max-width:30ch;font-size:32px;line-height:1.5;color:var(--mut);text-wrap:pretty}
.capa-grupo{padding:36px 40px;gap:20px}
.capa-grupo .rot-card{letter-spacing:.08em;text-transform:uppercase}
.nomes{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:16px 32px;font-size:30px}
.nomes li{display:flex;gap:14px;align-items:center;min-width:0}
.nomes i{flex:none;width:10px;height:10px;border-radius:50%;background:var(--acc)}
.nome{min-width:0;overflow-wrap:anywhere;border-bottom:1px dashed transparent;outline:none}
.nome:hover{border-bottom-color:var(--card-b)}
.nome:focus{border-bottom-color:var(--acc);background:var(--campo)}
.capa-qr{flex-direction:row;align-items:center;gap:28px;padding:28px 32px}
.capa-qr .qr-img{display:block;width:180px;height:180px;padding:12px;border-radius:14px;background:oklch(0.98 0.005 250)}
.capa-qr .qr-img svg{display:block;width:100%;height:100%}
.capa-qr>span{display:flex;flex-direction:column;gap:10px}
.capa-qr strong{font-family:var(--sora);font-weight:600;font-size:34px}
.capa-qr .mono{font-size:22px;white-space:nowrap}

/* 2 e 12. Cartões das etapas */
.mini{padding:28px;gap:12px}
.mini .num{font-family:var(--mono);font-size:24px;color:var(--acc)}
.mini strong{font-family:var(--sora);font-size:36px;font-weight:600}
.mini>span:last-child{font-size:26px;line-height:1.45;color:var(--mut)}

/* 3. Passos do DNS */
.passos{list-style:none;display:flex;flex-direction:column;gap:14px}
.passos-t{font-family:var(--mono);font-size:24px;color:var(--rot);letter-spacing:.04em}
.passos li:not(.passos-t){display:grid;grid-template-columns:56px 1fr;gap:20px;align-items:baseline;font-size:28px;line-height:1.4}
.passos .num{font-family:var(--mono);color:var(--acc)}
.demo{padding:28px 32px}

/* Valores ao vivo */
.valor-mono{font-family:var(--mono);font-size:50px;font-weight:500;overflow-wrap:anywhere}
.linha-vivo{display:flex;gap:16px;align-items:baseline;font-size:28px;color:var(--mut)}
.linha-vivo strong{font-family:var(--sora);font-size:44px;color:var(--acc)}
.met{padding:22px 26px;gap:8px}
.met strong{font-family:var(--sora);font-size:44px;font-weight:600;line-height:1.15;overflow-wrap:anywhere}
.met strong.mono{font-family:var(--mono);font-size:30px;font-weight:500;line-height:1.3}
.met strong.hist{font-size:32px;color:oklch(0.92 0.04 210)}
.met strong.menor{font-family:var(--sans);font-size:24px;line-height:1.25}
.met strong.grande{font-size:58px}
.met.forte{box-shadow:0 0 50px oklch(0.6 0.14 220 / 0.2)}

/* 5. Camadas e troca de mensagens */
.camadas{gap:12px}
.camada{padding:16px 22px;gap:4px;border-radius:16px}
.camada strong{font-family:var(--sora);font-size:28px}
.camada span{font-size:24px;line-height:1.35;color:var(--mut)}
.camada.destaque{border-color:oklch(0.55 0.11 220);background:oklch(0.21 0.045 255)}
.camada.destaque strong{color:oklch(0.88 0.1 210)}
.troca{padding:24px 28px;gap:16px}
.troca-cab{display:flex;justify-content:space-between;font-family:var(--mono);font-size:22px;color:var(--rot)}
.msg{display:flex;flex-direction:column;gap:4px}
.msg b{font-family:var(--mono);font-weight:500;font-size:25px}
.msg i{display:block;height:2px;position:relative}
.msg i::after{position:absolute;top:50%;transform:translateY(-50%);font-style:normal;font-size:22px;line-height:1}
.msg small{font-size:21px;color:var(--rot)}
.msg.ida b{color:oklch(0.88 0.1 210)}
.msg.ida i{background:linear-gradient(90deg,oklch(0.84 0.13 205),oklch(0.66 0.16 255))}
.msg.ida i::after{content:"▶";right:-4px;color:oklch(0.66 0.16 255)}
.msg.volta{align-items:flex-end;text-align:right}
.msg.volta b{color:oklch(0.82 0.12 295)}
.msg.volta i{width:100%;background:linear-gradient(90deg,oklch(0.72 0.15 295),oklch(0.66 0.16 255))}
.msg.volta i::after{content:"◀";left:-4px;color:oklch(0.72 0.15 295)}

/* 7. Garantias */
.garantias{gap:14px}
.garantia{flex-direction:row;align-items:center;gap:16px;padding:14px 22px;border-radius:16px}
.garantia i{flex:none;width:10px;height:10px;border-radius:50%}
.garantia span{font-size:27px;font-weight:600;display:flex;flex-direction:column}
.garantia small{font-size:21px;font-weight:400;color:var(--mut)}
.alerta{padding:18px 22px;border:1px solid oklch(0.55 0.13 295);border-radius:16px;background:oklch(0.21 0.05 290 / 0.6);font-size:26px;line-height:1.4;font-weight:600}

/* 9. HTTPS e golpes */
.lista-ok{list-style:none;display:flex;flex-direction:column;gap:14px;font-size:25px;line-height:1.38;color:var(--mut)}
.lista-ok li{padding-left:30px;position:relative}
.lista-ok li::before{content:"";position:absolute;left:4px;top:.5em;width:10px;height:10px;border-radius:50%;background:var(--acc)}
.lista-ok strong{color:var(--txt)}
.card-alerta{border-color:oklch(0.55 0.15 25);background:oklch(0.21 0.05 25 / 0.55)}
.alerta-t{letter-spacing:.06em;text-transform:uppercase;color:oklch(0.82 0.12 30)}
.golpe{list-style:none;display:flex;flex-direction:column;gap:14px;font-size:25px;line-height:1.38;color:var(--mut)}
.golpe li{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:baseline}
.golpe .num{font-family:var(--mono);color:oklch(0.82 0.12 30)}
.golpe strong{color:var(--txt)}
body.retrato .lista-ok,body.retrato .golpe{font-size:15px}

/* 10. HTTP */
.status{display:grid;grid-template-columns:auto 1fr;gap:12px 20px;align-items:center;font-size:26px;color:oklch(0.86 0.03 255)}
.sp{font-family:var(--mono);padding:4px 14px;border-radius:999px;border:1px solid oklch(0.45 0.05 262);text-align:center}
.sp-c{border-color:oklch(0.55 0.11 210);color:oklch(0.88 0.1 210)}
.sp-v{border-color:oklch(0.55 0.13 295);color:oklch(0.84 0.12 295)}
.tabela{padding:0;gap:0;overflow:hidden}
.tl{display:grid;grid-template-columns:1fr 1.15fr 2fr;gap:16px;padding:14px 24px;font-size:25px;line-height:1.35;border-bottom:1px solid var(--linha)}
.tl:last-child{border-bottom:0}
.tl-cab{font-family:var(--mono);font-size:22px;color:var(--rot);border-bottom-color:var(--card-b)}
.pedido{padding:36px 40px;gap:20px}
.pedido>span{display:flex;gap:28px;align-items:baseline;flex-wrap:wrap;font-family:var(--mono);font-size:52px;font-weight:500}

/* 11. Fases da carga */
.fases{display:flex;flex-direction:column;gap:12px}
.fase{display:grid;grid-template-columns:200px 1fr 140px;gap:24px;align-items:center;font-size:26px}
.fase-barra{height:14px;border-radius:999px;background:oklch(0.24 0.04 262);overflow:hidden}
.fase-barra i{display:block;height:100%;width:100%;transform:scaleX(0);transform-origin:left;border-radius:999px;background:linear-gradient(90deg,oklch(0.84 0.13 205),oklch(0.68 0.16 270));box-shadow:0 0 12px oklch(0.75 0.13 220 / 0.5);transition:transform .8s cubic-bezier(.16,1,.3,1)}
.fase .mono{text-align:right;color:oklch(0.9 0.04 210)}

/* 13. Referências */
.fim{display:grid;grid-template-columns:1.35fr 1fr;gap:80px}
.fim-refs{display:flex;flex-direction:column;gap:28px;min-width:0}
.refs{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:12px 40px;font-size:24px;line-height:1.35}
.refs .largo{grid-column:span 2}
.obrigado{display:flex;flex-direction:column;justify-content:center;gap:28px}
.obrigado-t{font-family:var(--sora);font-weight:600;font-size:120px;line-height:1;letter-spacing:-.035em}
.obrigado-sub{font-family:var(--sora);font-weight:500;font-size:56px;color:var(--acc)}
.inicio{align-self:flex-start;margin-top:16px;padding:16px 28px;border-radius:999px;border:1px solid oklch(0.5 0.1 220);font-size:28px;font-weight:600;color:oklch(0.92 0.04 210);transition:background .2s,border-color .2s}
.inicio:hover{background:oklch(0.22 0.05 255);border-color:var(--acc);text-decoration:none}

/* Entrada dos elementos (em cascata) e troca de slide */
@media (prefers-reduced-motion:no-preference){
  .palco.vai .slide.entrando{animation:vem-dir .55s cubic-bezier(.16,1,.3,1)}
  .palco.volta .slide.entrando{animation:vem-esq .55s cubic-bezier(.16,1,.3,1)}
  @keyframes vem-dir{from{opacity:0;transform:translateX(64px)}to{opacity:1;transform:none}}
  @keyframes vem-esq{from{opacity:0;transform:translateX(-64px)}to{opacity:1;transform:none}}
  .slide.entrando .it{animation:dcp-in .8s cubic-bezier(.65,0,.35,1) both;animation-delay:calc(var(--i) * 90ms + 60ms)}
  @keyframes dcp-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
}

/* Controles flutuantes */
.ctrl{position:fixed;left:16px;bottom:16px;z-index:10;display:flex;flex-wrap:nowrap;white-space:nowrap;align-items:center;gap:6px;padding:6px;border-radius:999px;
  background:oklch(0.16 0.035 262 / 0.9);border:1px solid var(--card-b);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:14px;color:oklch(0.9 0.02 250);transition:opacity .3s}
.ctrl button{padding:8px 14px;border-radius:999px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;transition:background .2s}
.ctrl button:hover{background:oklch(0.24 0.045 262)}
.ctrl #prox{background:var(--acc);color:var(--acc-t);font-weight:600}
.ctrl #prox:hover{background:oklch(0.92 0.08 210)}
.ctrl button[aria-disabled=true]{opacity:.4;cursor:default}
.contador{font-family:var(--mono);padding:0 6px}
.dica{padding:0 10px;color:oklch(0.8 0.03 255)}
.dica.some{display:none}
.progresso{position:fixed;left:0;right:0;bottom:0;height:3px;z-index:9;background:oklch(0.22 0.04 262)}
.progresso i{display:block;height:100%;width:100%;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,oklch(0.84 0.13 205),oklch(0.68 0.17 295));transition:transform .4s ease}
body.ocioso .ctrl{opacity:0}
body.ocioso{cursor:none}

/* Visão do apresentador (?apresentador) */
.painel{display:none}
body.apresentador{overflow:auto;background:var(--fundo)}
body.apresentador .palco,body.apresentador .ctrl,body.apresentador .progresso{display:none}
body.apresentador .painel{display:grid;grid-template-columns:1fr 1fr;gap:32px;padding:32px;font-size:22px;line-height:1.45;max-width:1400px}
.painel h1{font-size:34px}
.painel .p-notas{grid-column:1 / -1;font-size:26px;max-width:70ch}
.painel .p-meta{color:var(--mut);font-family:var(--mono);font-size:16px;letter-spacing:.06em;text-transform:uppercase}
.painel button{font:inherit;font-size:18px;padding:10px 18px;background:transparent;color:var(--txt);border:1px solid var(--card-b);border-radius:999px;cursor:pointer;margin-right:8px}
.painel button:hover{border-color:var(--acc)}

/* Celular em retrato: um slide por vez, refeito em coluna única */
body.retrato{overflow:auto;overflow-x:hidden}
body.retrato .palco{position:static;width:auto;height:auto;transform:none!important;overflow:visible}
body.retrato .slide[hidden]{display:none!important}
body.retrato .slide{position:relative;inset:auto;padding:24px 16px 96px;gap:18px;font-size:17px;min-height:100vh}
body.retrato .brilho{display:none}
body.retrato h1{font-size:28px}
body.retrato .topo{font-size:12px;flex-wrap:wrap;gap:8px}
body.retrato .capa,body.retrato .fim{display:flex;flex-direction:column;gap:24px;padding:28px 16px 96px}
body.retrato .capa-titulo{font-size:52px}
body.retrato .capa-sub{font-size:22px}
body.retrato .capa-lead,body.retrato .nomes{font-size:17px}
body.retrato .capa-txt,body.retrato .capa-lado{gap:16px}
body.retrato .rotulo-grande{font-size:12px}
body.retrato .capa-qr{display:none}
body.retrato .duas,body.retrato .tres,body.retrato .grade3,body.retrato .grade4,body.retrato .grade5,body.retrato .rodape2{display:flex;flex-direction:column;gap:14px}
body.retrato .card{padding:16px;gap:10px;border-radius:14px}
body.retrato .rot-card,body.retrato .passos-t,body.retrato .troca-cab{font-size:13px}
body.retrato .rot-card em{font-size:12px}
body.retrato .txt-card,body.retrato .kv,body.retrato .kv-linhas,body.retrato .tracejado,body.retrato .simples,body.retrato .rodape2,body.retrato .lateral,body.retrato .passos li,body.retrato .camada span,body.retrato .status,body.retrato .tl,body.retrato .fase,body.retrato .refs,body.retrato .mini>span:last-child,body.retrato .garantia small,body.retrato .msg small{font-size:15px}
body.retrato .simples span{font-size:12px}
body.retrato .cmd{font-size:14px;padding:12px}
body.retrato .valor-mono,body.retrato .pedido>span{font-size:22px}
body.retrato .linha-vivo{font-size:15px}
body.retrato .linha-vivo strong,body.retrato .met strong,body.retrato .met strong.grande{font-size:24px}
body.retrato .met strong.mono,body.retrato .met strong.hist,body.retrato .met strong.menor{font-size:16px}
body.retrato .mini strong,body.retrato .camada strong,body.retrato .garantia span,body.retrato .msg b,body.retrato .alerta{font-size:18px}
body.retrato .frase{font-size:20px}
body.retrato .fase{grid-template-columns:90px 1fr 70px;gap:10px}
body.retrato .tl{grid-template-columns:1fr;gap:4px}
body.retrato .kv{grid-template-columns:1fr;gap:4px}
body.retrato .refs{grid-template-columns:1fr}
body.retrato .obrigado-t{font-size:44px}
body.retrato .obrigado-sub{font-size:24px}
body.retrato .inicio{font-size:16px}
body.retrato .lateral{padding-left:14px}
body.retrato .simples{padding-left:0}
body.retrato .dica{display:none}
body.retrato .trilho{width:100%;min-width:0}

/* Impressão / PDF: um slide por página, no tamanho do palco */
@media print{
  @page{size:${W}px ${H}px;margin:0}
  html,body{height:auto;overflow:visible;background:var(--fundo)}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;animation:none!important}
  .palco{position:static;transform:none!important;height:auto}
  .slide,.slide[hidden]{display:flex;position:relative;width:${W}px;height:${H}px;break-after:page;overflow:hidden}
  .capa.slide,.fim.slide{display:grid}
  .ctrl,.progresso,.painel,.notas{display:none!important}
  .nome{border:0!important;background:none!important}
}
</style></head><body>
<main class="palco" id="palco">
${secoes}
</main>
<div class="progresso" aria-hidden="true"><i id="prog"></i></div>
<nav class="ctrl" role="toolbar" aria-label="Controles da apresentação">
  <button type="button" id="ant" aria-label="Slide anterior">← Anterior</button>
  <span class="contador" aria-hidden="true">1 / ${total}</span>
  <button type="button" id="prox" aria-label="Próximo slide">Próximo →</button>
  <button type="button" id="tela" aria-pressed="false" title="Tela cheia (F)">Tela cheia</button>
  <button type="button" id="apr" title="Notas do apresentador em outra janela (P)">Notas</button>
  <span class="dica" id="dica">← → navegar · F tela cheia · P notas</span>
</nav>
<p class="sr-only" id="anuncio" role="status"></p>
${QR_ZOOM}
<div class="painel" id="painel">
  <div><p class="p-meta" id="p-num"></p><h1 id="p-titulo"></h1><p class="p-meta">Tempo: <span id="p-tempo">00:00</span></p></div>
  <div><p class="p-meta">Próximo</p><p id="p-prox"></p><p style="margin-top:16px"><button type="button" id="p-ant">← Anterior</button><button type="button" id="p-seg">Próximo →</button></p></div>
  <div class="p-notas" id="p-notas"></div>
</div>
${TRILHO_JS}
<script>
(function () {
  var W = ${W}, H = ${H};
  var palco = document.getElementById('palco');
  var sl = [].slice.call(document.querySelectorAll('.slide'));
  var prog = document.getElementById('prog');
  var contador = document.querySelector('.contador');
  var anuncio = document.getElementById('anuncio');
  var ant = document.getElementById('ant'), prox = document.getElementById('prox');
  var apresentador = new URLSearchParams(location.search).has('apresentador');
  var retratoMQ = matchMedia('(max-width: 700px) and (orientation: portrait)');
  var canal = 'BroadcastChannel' in window ? new BroadcastChannel('do-clique-slides') : null;
  var n = 0;

  if (apresentador) document.body.classList.add('apresentador');
  function retrato() { return retratoMQ.matches && !apresentador; }

  function escala() {
    document.body.classList.toggle('retrato', retrato());
    if (retrato() || apresentador) { palco.style.transform = ''; return; }
    var k = Math.min(innerWidth / W, innerHeight / H);
    var x = (innerWidth - W * k) / 2, y = (innerHeight - H * k) / 2;
    palco.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + k + ')';
  }

  function titulo(k) { return sl[k].getAttribute('data-titulo'); }

  // Ordem da cascata: a ordem de leitura dos elementos marcados com .it em cada slide.
  sl.forEach(function (s) {
    [].forEach.call(s.querySelectorAll('.it'), function (e, j) { e.style.setProperty('--i', j); });
  });
  function anima(dir) {
    palco.classList.remove('vai', 'volta');
    sl[n].classList.remove('entrando');
    void sl[n].offsetWidth;
    palco.classList.add(dir);
    sl[n].classList.add('entrando');
  }

  function go(k, origem) {
    k = Math.max(0, Math.min(sl.length - 1, k));
    var dir = k < n ? 'volta' : 'vai';
    var mudou = k !== n || origem === 'inicio';
    var perdeFoco = sl[n].contains(document.activeElement);
    n = k;
    sl.forEach(function (e, j) { e.hidden = j !== n; });
    if (mudou) anima(dir);
    prog.style.transform = 'scaleX(' + ((n + 1) / sl.length) + ')';
    contador.textContent = (n + 1) + ' / ' + sl.length;
    ant.setAttribute('aria-disabled', String(n === 0));
    prox.setAttribute('aria-disabled', String(n === sl.length - 1));
    document.title = (n + 1) + ' / ' + sl.length + ' · ' + titulo(n);
    if (origem !== 'inicio') anuncio.textContent = 'Slide ' + (n + 1) + ' de ' + sl.length + ': ' + titulo(n);
    if (location.hash !== '#' + (n + 1)) history.replaceState(null, '', '#' + (n + 1));
    if (perdeFoco) { var h = sl[n].querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    if (retrato()) scrollTo(0, 0);
    if (canal && origem !== 'canal') canal.postMessage({ n: n });
    if (apresentador) painel();
  }

  function editando(el) {
    return el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  }

  addEventListener('keydown', function (e) {
    var alvo = document.activeElement, k = e.key;
    if (editando(alvo)) { if (k === 'Escape') alvo.blur(); return; }
    if (document.querySelector('dialog[open]')) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var emControle = alvo && alvo.closest && alvo.closest('a,button');
    if (emControle && (k === ' ' || k === 'Enter')) return;
    var rolagem = retrato();
    if (k === 'ArrowRight' || (!rolagem && (k === 'PageDown' || k === ' '))) { e.preventDefault(); go(n + 1); }
    else if (k === 'ArrowLeft' || (!rolagem && k === 'PageUp')) { e.preventDefault(); go(n - 1); }
    else if (!rolagem && k === 'Home') { e.preventDefault(); go(0); }
    else if (!rolagem && k === 'End') { e.preventDefault(); go(sl.length - 1); }
    else if (k === 'f' || k === 'F') telaCheia();
    else if (k === 'p' || k === 'P') abrirApresentador();
  });

  function telaCheia() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
  }
  document.addEventListener('fullscreenchange', function () {
    document.getElementById('tela').setAttribute('aria-pressed', String(!!document.fullscreenElement));
  });
  function abrirApresentador() {
    window.open(location.pathname + '?apresentador#' + (n + 1), 'do-clique-apresentador', 'width=1100,height=760');
  }

  ant.addEventListener('click', function () { if (n > 0) go(n - 1); });
  prox.addEventListener('click', function () { if (n < sl.length - 1) go(n + 1); });
  document.getElementById('tela').addEventListener('click', telaCheia);
  document.getElementById('apr').addEventListener('click', abrirApresentador);
  if (canal) canal.onmessage = function (ev) { if (ev.data && typeof ev.data.n === 'number') go(ev.data.n, 'canal'); };

  // Visão do apresentador: notas, próximo slide e tempo. Nunca aparece na tela projetada.
  function painel() {
    document.getElementById('p-num').textContent = 'Slide ' + (n + 1) + ' de ' + sl.length;
    document.getElementById('p-titulo').textContent = titulo(n);
    document.getElementById('p-prox').textContent = n < sl.length - 1 ? titulo(n + 1) : 'Fim';
    var notas = sl[n].querySelector('.notas');
    document.getElementById('p-notas').textContent = notas ? notas.textContent : '';
  }
  if (apresentador) {
    var inicio = performance.now();
    setInterval(function () {
      var s = Math.floor((performance.now() - inicio) / 1000);
      document.getElementById('p-tempo').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    }, 1000);
    document.getElementById('p-ant').addEventListener('click', function () { go(n - 1); });
    document.getElementById('p-seg').addEventListener('click', function () { go(n + 1); });
  }

  // Controles somem quando o mouse para (não cobrem o slide); voltam ao mexer o mouse ou focar com Tab.
  var ocioso;
  function acorda() {
    document.body.classList.remove('ocioso');
    clearTimeout(ocioso);
    ocioso = setTimeout(function () {
      if (!document.querySelector('.ctrl').contains(document.activeElement)) document.body.classList.add('ocioso');
    }, 2500);
  }
  addEventListener('mousemove', acorda);
  addEventListener('focusin', acorda);
  document.addEventListener('fullscreenchange', acorda);
  acorda();
  setTimeout(function () { document.getElementById('dica').classList.add('some'); }, 6000);

  // Nomes editáveis na capa: salvos só neste navegador.
  [].forEach.call(document.querySelectorAll('.nome'), function (el) {
    var chave = 'dcp-nome-' + el.getAttribute('data-k');
    try { var v = localStorage.getItem(chave); if (v) el.textContent = v; } catch (e) {}
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } });
    el.addEventListener('input', function () { try { localStorage.setItem(chave, el.textContent.trim()); } catch (e) {} });
  });

  addEventListener('hashchange', function () { go((parseInt(location.hash.slice(1), 10) || 1) - 1); });
  addEventListener('resize', escala);
  retratoMQ.addEventListener('change', escala);
  escala();
  go((parseInt(location.hash.slice(1), 10) || 1) - 1, 'inicio');
})();

// Medição ao vivo dos slides "nesta conexão": a Cloudflare devolve o RTT da conexão em /api/ping;
// o navegador mede o pedido inteiro e, pela Navigation Timing API, as fases de carga desta página.
(function () {
  var LOCAL = ${i.local ? "true" : "false"};
  var hist = [];
  function escreve(chave, texto) {
    [].forEach.call(document.querySelectorAll('[data-ao-vivo="' + chave + '"]'), function (el) { el.textContent = texto; });
  }
  var nomeProto = function (p) { return (p || '').replace(/^h3$/, 'HTTP/3').replace(/^h2$/, 'HTTP/2').replace(/^http\\//i, 'HTTP/') || '—'; };

  function mediuCarga() {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (!nav || !nav.loadEventEnd) return setTimeout(mediuCarga, 300);
    var r = function (x) { return Math.max(0, Math.round(x || 0)); };
    var tls = nav.secureConnectionStart > 0 ? nav.connectEnd - nav.secureConnectionStart : 0;
    var fases = [
      ['DNS', r(nav.domainLookupEnd - nav.domainLookupStart)],
      ['Conexão', r(nav.connectEnd - nav.connectStart - tls)],
      ['TLS', r(tls)],
      ['Espera', r(nav.responseStart - nav.requestStart)],
      ['Download', r(nav.responseEnd - nav.responseStart)],
      ['Montagem', r(nav.loadEventEnd - nav.responseEnd)],
    ];
    escreve('dns', fases[0][1] + ' ms');
    escreve('carga', r(nav.loadEventEnd - nav.startTime) + ' ms');
    escreve('pedidos', String(performance.getEntriesByType('resource').length + 1));
    escreve('proto', nomeProto(nav.nextHopProtocol));
    var alvo = document.querySelector('[data-ao-vivo="fases"]');
    if (alvo && !alvo.childElementCount) {
      var max = Math.max.apply(null, fases.map(function (f) { return f[1]; })) || 1;
      fases.forEach(function (f) {
        var linha = document.createElement('div'); linha.className = 'fase'; linha.setAttribute('role', 'listitem');
        var nome = document.createElement('span'); nome.textContent = f[0];
        var barra = document.createElement('span'); barra.className = 'fase-barra';
        var cheio = document.createElement('i'); barra.appendChild(cheio);
        var ms = document.createElement('span'); ms.className = 'mono'; ms.textContent = f[1] + ' ms';
        linha.appendChild(nome); linha.appendChild(barra); linha.appendChild(ms); alvo.appendChild(linha);
        requestAnimationFrame(function () { cheio.style.transform = 'scaleX(' + Math.max(f[1] ? 0.015 : 0, f[1] / max) + ')'; });
      });
    }
  }
  if (document.readyState === 'complete') mediuCarga(); else addEventListener('load', mediuCarga);

  // A cada segundo, um pedido pequeno: mede a ida e volta sem pesar na apresentação.
  function mede() {
    if (document.hidden) return;
    var t0 = performance.now();
    fetch('/api/ping', { cache: 'no-store' }).then(function (res) { return res.json(); }).then(function (j) {
      var dt = Math.round(performance.now() - t0);
      if (!LOCAL && j.rtt) escreve('rtt', j.rtt);
      escreve('pedido', dt + ' ms');
      hist.unshift(dt); hist = hist.slice(0, 8);
      escreve('hist', hist.join(' · '));
    }).catch(function () {});
  }
  mede();
  setInterval(mede, 1000);
})();
</script>
</body></html>`;
}
