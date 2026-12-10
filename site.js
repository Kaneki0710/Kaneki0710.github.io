(function () {
  'use strict';
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---- Download: sempre a versão mais nova publicada no GitHub ----
  var botoes = [document.getElementById('baixar')].concat([].slice.call(document.querySelectorAll('[data-baixar]')));
  fetch('https://api.github.com/repos/Kaneki0710/Orion-AI-Assistant/releases/latest')
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel) return;
      var exe = (rel.assets || []).filter(function (a) { return /\.exe$/i.test(a.name); })[0];
      if (!exe) return;
      botoes.forEach(function (b) { b.href = exe.browser_download_url; });
      document.getElementById('versao').textContent = rel.tag_name;
      document.getElementById('tamanho').textContent = ', ' + (exe.size / 1048576).toFixed(1).replace('.', ',') + ' MB';
    })
    .catch(function () {});

  // ---- Vídeos tocam só quando aparecem na tela (e nunca sozinhos com animação reduzida) ----
  function tocarQuandoVisivel(video) {
    if (!video) return;
    if (calmo.matches) { video.controls = true; return; }
    if (!('IntersectionObserver' in window)) { video.play().catch(function () {}); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { video.preload = 'auto'; video.play().catch(function () {}); }
        else video.pause();
      });
    }, { threshold: 0.25 }).observe(video);
  }
  var orb = document.querySelector('.orb-video');
  if (orb && !calmo.matches) tocarQuandoVisivel(orb);
  tocarQuandoVisivel(document.getElementById('cfg-video'));

  // ---- Conversa de exemplo ----
  var falas = [
    ['Hey Orion, abre o Spotify.', 'Abrindo o Spotify.'],
    ['Hey Orion, marca dentista sexta às três da tarde.', 'Marquei dentista na sexta, às 15h.'],
    ['Hey Orion, me lembra de tirar a roupa do varal em 20 minutos.', 'Combinado. Te aviso daqui a 20 minutos.'],
    ['Hey Orion, deixa o brilho em 40 e liga a luz noturna.', 'Brilho em 40% e luz noturna ligada.'],
    ['Hey Orion, quanto é 15% de 230?', '15% de 230 é 34,5.']
  ];
  var voce = document.getElementById('voce'), ele = document.getElementById('ele');
  var botoesFala = [].slice.call(document.querySelectorAll('.frases button'));
  var timer = null;
  function mostrar(i) {
    clearInterval(timer);
    botoesFala.forEach(function (b, j) { b.setAttribute('aria-pressed', String(i === j)); });
    voce.textContent = falas[i][0];
    var resp = falas[i][1];
    if (calmo.matches) { ele.textContent = resp; return; }
    var palavras = resp.split(' '), n = 0;
    ele.setAttribute('aria-label', resp);
    function passo() {
      n++;
      ele.innerHTML = '';
      ele.appendChild(document.createTextNode(palavras.slice(0, n).join(' ') + ' '));
      var resto = document.createElement('span');
      resto.className = 'resto';
      resto.textContent = palavras.slice(n).join(' ');
      ele.appendChild(resto);
      if (n >= palavras.length) { clearInterval(timer); ele.removeAttribute('aria-label'); }
    }
    passo();
    timer = setInterval(passo, 160);
  }
  botoesFala.forEach(function (b) { b.addEventListener('click', function () { mostrar(+b.dataset.i); }); });

  // ---- Constelação: estilos da barra ----
  var estilos = {
    win10: ['Windows 10', 'Reta e colada na borda, com os apps à esquerda e uma linha embaixo de cada janela aberta.'],
    win11: ['Windows 11', 'Ícones no centro, cantos arredondados e um tracinho embaixo dos apps abertos.'],
    classico: ['Clássico', 'Cada janela aberta aparece com o nome, para quem gosta de ver tudo escrito.'],
    kde: ['KDE', 'Inspirada no KDE Plasma do Linux: barra cheia, ícones à esquerda e bandeja à direita.'],
    gnome: ['GNOME', 'Barra fina no topo com Atividades e o relógio no meio, e o dock embaixo.'],
    dock: ['Dock', 'Os apps ficam num dock no meio da tela, que cresce quando o mouse passa, e uma barra fina em cima mostra o relógio e o sistema.'],
    minimal: ['Minimal', 'Só o dock, flutuando. Nada de barra em cima.']
  };
  var img = document.getElementById('tela-img'), vid = document.getElementById('tela-video');
  var nome = document.getElementById('estilo-nome'), desc = document.getElementById('estilo-desc');
  var astros = [].slice.call(document.querySelectorAll('.astro'));
  var verVideo = document.getElementById('ver-video');
  var lupa = document.getElementById('lupa'), tela = img.parentNode;
  var esquerda = { win10: 1, classico: 1, kde: 1 };
  var lupaX = 50;
  function ajustarLupa(id) {
    lupa.style.backgroundImage = 'url(img/barra-' + id + '.webp)';
    lupaX = esquerda[id] ? 0 : 50;
    lupa.style.backgroundPositionX = lupaX + '%';
  }
  ajustarLupa('dock');
  // a lupa acompanha o mouse/dedo pela tela, de ponta a ponta da barra
  tela.addEventListener('pointermove', function (e) {
    var r = tela.getBoundingClientRect();
    var x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * 100;
    if (Math.abs(x - lupaX) < 0.3) return;
    lupaX = x;
    lupa.style.backgroundPositionX = x.toFixed(1) + '%';
  });

  function pararVideo() {
    if (verVideo.getAttribute('aria-pressed') !== 'true') return;
    vid.pause(); vid.classList.add('escondido'); img.classList.remove('escondido');
    verVideo.setAttribute('aria-pressed', 'false');
    verVideo.querySelector('span').textContent = 'Ver trocando ao vivo';
  }
  function escolher(astro, focar) {
    var id = astro.dataset.estilo;
    astros.forEach(function (a) {
      var sim = a === astro;
      a.setAttribute('aria-checked', String(sim));
      a.setAttribute('tabindex', sim ? '0' : '-1');
    });
    if (focar) astro.focus();
    pararVideo();
    nome.textContent = estilos[id][0];
    desc.textContent = estilos[id][1];
    var novo = 'img/barra-' + id + '.webp';
    if (img.getAttribute('src') === novo) return;
    var pre = new Image();
    pre.src = novo;
    if (!calmo.matches) img.classList.add('trocando');
    (pre.decode ? pre.decode() : Promise.resolve()).catch(function () {}).then(function () {
      img.src = novo;
      ajustarLupa(id);
      img.alt = 'Área de trabalho com a barra no estilo ' + estilos[id][0];
      img.classList.remove('trocando');
    });
  }
  astros.forEach(function (a, i) {
    a.addEventListener('click', function () { escolher(a, false); });
    a.addEventListener('keydown', function (e) {
      var k = e.key, j = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % astros.length;
      else if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i - 1 + astros.length) % astros.length;
      else if (k === ' ' || k === 'Enter') { e.preventDefault(); escolher(a, false); return; }
      if (j !== null) { e.preventDefault(); escolher(astros[j], true); }
    });
  });
  // deixa as outras imagens prontas quando o navegador estiver livre
  (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(function () {
    Object.keys(estilos).forEach(function (id) { new Image().src = 'img/barra-' + id + '.webp'; });
  });

  verVideo.addEventListener('click', function () {
    if (verVideo.getAttribute('aria-pressed') === 'true') { pararVideo(); return; }
    verVideo.setAttribute('aria-pressed', 'true');
    verVideo.querySelector('span').textContent = 'Parar o vídeo';
    vid.classList.remove('escondido'); img.classList.add('escondido');
    vid.controls = calmo.matches;
    vid.play().catch(function () {});
  });

  // ---- Abas do menu Iniciar ----
  var abas = [].slice.call(document.querySelectorAll('.abas [role="tab"]'));
  var painel = document.getElementById('painel-iniciar'), painelImg = painel.querySelector('img');
  function abrirAba(aba, focar) {
    abas.forEach(function (a) {
      var sim = a === aba;
      a.setAttribute('aria-selected', String(sim));
      a.tabIndex = sim ? 0 : -1;
    });
    if (focar) aba.focus();
    painel.setAttribute('aria-labelledby', aba.id);
    painelImg.src = aba.dataset.img;
    painelImg.width = +aba.dataset.w; painelImg.height = +aba.dataset.h;
    painelImg.alt = aba.dataset.alt;
  }
  abas.forEach(function (a, i) {
    a.addEventListener('click', function () { abrirAba(a, false); });
    a.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? (i + 1) % abas.length : e.key === 'ArrowLeft' ? (i - 1 + abas.length) % abas.length : null;
      if (j !== null) { e.preventDefault(); abrirAba(abas[j], true); }
    });
  });
})();
