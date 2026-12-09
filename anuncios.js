// ===== Anúncios do Google AdSense =====
// Quando o AdSense aprovar o site, troque o texto abaixo pelo seu ID
// (aparece no painel do AdSense, começa com "ca-pub-").
// Depois troque os números data-slot="1111111111" e "2222222222" no index.html
// pelos IDs dos blocos de anúncio que você criar no painel.
var ADSENSE_ID = "ca-pub-1279084247689849"; // exemplo: "ca-pub-1234567890123456"

(function () {
  var espacos = document.querySelectorAll('.anuncio');
  if (!ADSENSE_ID) {
    // Sem ID ainda: mostra só um espaço reservado discreto.
    espacos.forEach(function (el) { el.classList.add('vazio'); });
    return;
  }
  // O script do AdSense já está no <head> das páginas.
  espacos.forEach(function (el) {
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.setAttribute('data-ad-client', ADSENSE_ID);
    ins.setAttribute('data-ad-slot', el.getAttribute('data-slot'));
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    el.appendChild(ins);
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  });
})();
