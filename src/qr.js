// QR code gerado com o pacote qrcode@1.5.4 para o endereço publicado do site.
// Se o endereço mudar, gere de novo: npx qrcode -t svg -e M -q 2 "<url>"
export const QR_URL = "https://do-clique-a-pagina.pages.dev/";
export const QR_SVG = "<svg role=\"img\" aria-label=\"QR code para do-clique-a-pagina.pages.dev\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33 33\" shape-rendering=\"crispEdges\"><path fill=\"#ffffff\" d=\"M0 0h33v33H0z\"/><path stroke=\"#0a1628\" d=\"M2 2.5h7m5 0h2m4 0h3m1 0h7M2 3.5h1m5 0h1m2 0h1m2 0h4m1 0h1m2 0h1m1 0h1m5 0h1M2 4.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m5 0h1m1 0h3m1 0h1M2 5.5h1m1 0h3m1 0h1m1 0h3m1 0h1m2 0h3m4 0h1m1 0h3m1 0h1M2 6.5h1m1 0h3m1 0h1m1 0h1m4 0h1m2 0h5m1 0h1m1 0h3m1 0h1M2 7.5h1m5 0h1m1 0h9m1 0h1m3 0h1m5 0h1M2 8.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M10 9.5h3m2 0h1m1 0h2M2 10.5h1m1 0h5m2 0h1m2 0h1m1 0h2m1 0h1m2 0h1m1 0h5M5 11.5h3m1 0h4m5 0h9m3 0h1M2 12.5h2m4 0h1m2 0h2m4 0h1m1 0h1m2 0h1m1 0h2M2 13.5h3m2 0h1m1 0h3m4 0h3m1 0h1m1 0h2m2 0h2m1 0h1M3 14.5h3m2 0h1m2 0h3m3 0h1m1 0h1m1 0h1m5 0h2M2 15.5h1m1 0h1m1 0h1m3 0h1m1 0h2m1 0h2m1 0h1m1 0h2m1 0h4m3 0h1M2 16.5h3m2 0h3m2 0h1m1 0h4m2 0h1m1 0h7M2 17.5h2m1 0h1m1 0h1m1 0h5m1 0h1m2 0h1m6 0h1m3 0h1M2 18.5h1m3 0h1m1 0h3m2 0h1m2 0h1m2 0h2m6 0h2M2 19.5h3m1 0h1m3 0h5m4 0h4m1 0h1m1 0h1m1 0h1m1 0h1M2 20.5h1m4 0h4m1 0h3m2 0h3m2 0h2m1 0h1m2 0h1M2 21.5h1m2 0h2m4 0h4m1 0h1m3 0h1m1 0h1m2 0h1m3 0h1M2 22.5h1m1 0h2m2 0h2m1 0h2m4 0h3m1 0h6m1 0h3M10 23.5h1m1 0h1m1 0h3m1 0h1m3 0h1m3 0h5M2 24.5h7m3 0h2m1 0h4m1 0h3m1 0h1m1 0h3M2 25.5h1m5 0h1m1 0h3m1 0h2m1 0h2m1 0h1m1 0h1m3 0h1M2 26.5h1m1 0h3m1 0h1m1 0h1m1 0h2m2 0h2m1 0h1m2 0h5m1 0h1M2 27.5h1m1 0h3m1 0h1m1 0h1m2 0h2m3 0h1m1 0h2m5 0h4M2 28.5h1m1 0h3m1 0h1m1 0h1m4 0h1m1 0h2m1 0h2m2 0h6M2 29.5h1m5 0h1m3 0h3m1 0h1m1 0h1m3 0h1m3 0h2m1 0h1M2 30.5h7m1 0h2m5 0h1m1 0h1m1 0h1m3 0h2m1 0h1\"/></svg>";

// QR code ampliado no centro da tela, sozinho. Qualquer elemento com data-qr-ampliar abre; clique ou Esc fecham.
export const QR_ZOOM = `<dialog class="qr-zoom" id="qr-zoom" aria-label="QR code ampliado para do-clique-a-pagina.pages.dev">
  <div class="qr-zoom-img">${QR_SVG}</div>
</dialog>
<style>
.qr-btn{display:block;flex:none;background:none;border:0;padding:0;cursor:zoom-in;border-radius:8px}
.qr-btn:hover .qr-img{outline:3px solid #6cc8ff;outline-offset:3px}
.qr-zoom{cursor:zoom-out;margin:auto;border:0;border-radius:20px;background:#fff;padding:clamp(16px,3vmin,32px);text-align:center;color:#0d1428;width:fit-content;max-width:none;max-height:none;box-shadow:none}
.qr-zoom::backdrop{background:rgba(3,6,14,.85)}
.qr-zoom-img svg{display:block;width:min(72vh,82vw);height:auto;margin:0 auto}
@media (prefers-reduced-motion:no-preference){.qr-zoom[open]{animation:qr-abre .25s cubic-bezier(.16,1,.3,1)}@keyframes qr-abre{from{opacity:.3;transform:scale(.9)}to{opacity:1;transform:none}}}
@media print{.qr-zoom{display:none}}
</style>
<script>
(function () {
  var d = document.getElementById('qr-zoom');
  [].forEach.call(document.querySelectorAll('[data-qr-ampliar]'), function (b) {
    b.addEventListener('click', function () { d.showModal(); });
  });
  d.addEventListener('click', function () { d.close(); });
})();
</script>`;
