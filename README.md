# Do clique à página: TCP/IP, DNS e HTTPS

Trabalho da disciplina de **Redes de Computadores** (3º período) da **Universidade Tiradentes**, 2026.
Professor: **Petros Barreto**.

**Site no ar:** https://do-clique-a-pagina.pages.dev
**Apresentação:** https://do-clique-a-pagina.pages.dev/slides

## Integrantes

- Elton Bezerra ([@Elton-bezerra-da-silva](https://github.com/Elton-bezerra-da-silva))
- Thales Vinícius ([@Tha-ls](https://github.com/Tha-ls))
- Renato Silva ([@renatoclaudino20-mac](https://github.com/renatoclaudino20-mac))
- Caio Oliveira ([@caiooliveirasalvador-byte](https://github.com/caiooliveirasalvador-byte))
- Bruno Venicius ([@brunovms](https://github.com/brunovms))
- Edivaldo Junior ([@Eteweu01](https://github.com/Eteweu01))
- Davyd Endhell ([@davydendhell](https://github.com/davydendhell))

## O que é

Um site que explica o que acontece entre digitar um endereço e ver a página na tela, em cinco etapas:

1. **DNS**: descobre o endereço IP do nome do site.
2. **TCP/IP**: abre a conexão e transporta os pacotes.
3. **TLS** (o "S" do HTTPS): protege a comunicação e autentica o servidor.
4. **HTTP**: o navegador pede a página e o servidor responde.
5. **Navegador**: busca os recursos e desenha a página.

Depois da explicação de cada etapa, a apresentação mostra os **dados reais da conexão de quem está assistindo**:
o datacenter que atendeu, o tempo de ida e volta (atualizado a cada segundo), as versões de TLS e HTTP negociadas e o
tempo de carregamento da página. Há também um slide sobre a importância do HTTPS e sobre como o cadeado do navegador
pode ser usado em golpes contra pessoas leigas.

## Como funciona

O site roda como um **Worker da Cloudflare** (JavaScript, sem framework):

| Arquivo | Conteúdo |
|---|---|
| `src/index.js` | Servidor: página inicial, rotas e leitura dos dados da conexão (`request.cf`) |
| `src/slides.js` | A apresentação (14 slides), navegação, notas do apresentador e medições ao vivo |
| `src/tema.js` | Cores, fontes e o "trilho" animado das cinco etapas |
| `src/qr.js` | QR code do site, gerado no próprio código |
| `artigo/` | Artigo do trabalho (Word e PDF) |

Os dados ao vivo vêm de duas fontes: os metadados que a Cloudflare entrega a cada requisição
([documentação](https://developers.cloudflare.com/workers/runtime-apis/request/)) e a Navigation Timing API do navegador.
Só o tempo de ida e volta é uma medição da Cloudflare; versão do TLS e do HTTP são negociadas na conexão.

## Rodar localmente

Requer [Node.js](https://nodejs.org).

```bash
npm install
npm run dev
```

Abra http://localhost:8787 e http://localhost:8787/slides. Em ambiente local os dados da Cloudflare não descrevem a
conexão real e ficam ocultos; os tempos medidos pelo navegador continuam funcionando.

## Navegação da apresentação

`←` `→` trocam de slide · `F` tela cheia · `P` abre as notas do apresentador em outra janela · `Ctrl+P` exporta em PDF.

## Referências

RFC 1034 e 1035 (DNS), RFC 791 (IP), RFC 1122 (camadas da internet), RFC 9293 (TCP), RFC 8446 e 9846 (TLS 1.3),
RFC 9110 e 9112 (HTTP), RFC 9113 (HTTP/2), RFC 9114 (HTTP/3) e RFC 9000 (QUIC), disponíveis em https://www.rfc-editor.org.
