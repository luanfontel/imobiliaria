/* Catálogo da página principal. Para anunciar um empreendimento, acrescente um item em EMPREENDIMENTOS.
   Itens com exemplo: true são modelos de preenchimento, não são imóveis reais. */
(function () {
  var LAZER = ['Piscina', 'Deck', 'Churrasqueira', 'Salão de festas', 'Salão de jogos', 'Academia', 'Brinquedoteca', 'Playground'];
  var comodo = function (arq, nome) { return ['assets/tour/' + arq + '.jpg', nome]; };
  var EMPREENDIMENTOS = [
    { cor: '#4E8F86', nome: 'Ed. Residencial Vitória', titulo: 'Ed. Residencial Vitória', local: 'Tv. Humaitá · Pedreira, Belém/PA',
      op: 'alugar', tipo: 'Apartamento', bairro: 'Pedreira', valor: 4800, quartos: 3, vagas: 2,
      link: 'imovel.html', preco: 'R$ 4.800', periodo: '/mês · R$ 56/m²', nota: 'Condomínio e IPTU inclusos',
      selos: ['Para alugar', 'Apartamento'], nums: [['quarto', '3', 'quartos'], ['suite', '1', 'suíte'], ['banho', '2', 'banheiros'], ['vaga', '2', 'vagas'], ['area', '86', 'm²']],
      lazer: LAZER, mais: [['sol', 'Nascente'], ['andar', 'Andar alto'], ['movel', 'Móveis modulados']],
      imagens: [comodo('sala', 'Sala'), comodo('cozinha', 'Cozinha'), comodo('servico', 'Área de serviço'), comodo('corredor', 'Corredor'),
        comodo('quarto-1', 'Quarto 1'), comodo('banheiro', 'Banheiro'), comodo('quarto-2', 'Quarto 2'), comodo('suite', 'Suíte'),
        comodo('banheiro-suite', 'Banheiro da suíte'), comodo('entrada', 'Entrada'), comodo('varanda', 'Varanda'), comodo('fachada', 'Fachada')] },
    { cor: '#5B7FC7', nome: 'Torres Cenário', titulo: 'Torres Cenário', local: 'Tv. Djalma Dutra · Telégrafo, Belém/PA',
      op: 'alugar', tipo: 'Apartamento', bairro: 'Telégrafo', valor: 5700, quartos: 3, vagas: 2, torre: true, foto: 'assets/cenario/tour/maquete.jpg',
      link: 'cenario.html', preco: 'R$ 5.700', periodo: '/mês · R$ 46/m²', nota: 'Mais condomínio',
      selos: ['Para alugar', 'Apartamento'], nums: [['quarto', '3', 'quartos'], ['suite', '3', 'suítes'], ['banho', '4', 'banheiros'], ['vaga', '2', 'vagas'], ['area', '125', 'm²']],
      lazer: ['Piscina', 'Espaço gourmet', 'Churrasqueira', 'Salão de festas', 'Salão de jogos', 'Academia', 'Brinquedoteca', 'Playground'], mais: [['sol', 'Nascente'], ['movel', 'Móveis modulados']],
      imagens: [['terraco', 'Terraço'], ['sala', 'Sala'], ['sala-jantar', 'Jantar'], ['cozinha', 'Cozinha'], ['suite-2', 'Suíte 2'], ['banho-2', 'Banheiro 2'], ['suite-1', 'Suíte 1'], ['banho-1', 'Banheiro da suíte 1'], ['lavabo', 'Lavabo'], ['maquete', 'Planta em 3D']].map(function (x) { return ['assets/cenario/tour/' + x[0] + '.jpg', x[1]]; }) },
    { exemplo: true, cor: '#8B6F9E', nome: 'Empreendimento exemplo 01', andares: 12 },
    { exemplo: true, cor: '#A8767C', nome: 'Empreendimento exemplo 02', andares: 15 },
    { exemplo: true, cor: '#A98B66', nome: 'Empreendimento exemplo 03', andares: 9 }
  ];

  var raiz = document.getElementById('catalogo');
  if (!raiz) return;
  var P = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; };
  var I = {
    quarto: P('<path d="M3 19V6M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.8"/>'),
    suite: P('<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM6 12V6a2 2 0 0 1 4 0M7 21l1-2M17 21l-1-2"/>'),
    banho: P('<path d="M5 3v7a7 7 0 0 0 14 0M5 10h14M12 17v4M8 21h8"/>'),
    vaga: P('<path d="M5 17H3v-5l2-5h14l2 5v5h-2M3 12h18M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'),
    area: P('<path d="M4 4h16v16H4zM4 9h3M4 14h3M9 4v3M14 4v3"/>'),
    'Piscina': P('<path d="M2 18c2.5-2 4-2 5 0 2.5-2 4-2 5 0 2.5-2 4-2 5 0 2.5-2 4-2 5 0M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 1 4 0M8 8h8M8 12h8"/>'),
    'Deck': P('<path d="M12 3a9 8 0 0 1 9 8H3a9 8 0 0 1 9-8zM12 11v10M7 21h10"/>'),
    'Churrasqueira': P('<path d="M4 10h16a8 6 0 0 1-16 0zM8 15l-2 6M16 15l2 6M9 3c-1 2 1 2 0 4M14 3c-1 2 1 2 0 4"/>'),
    'Salão de festas': P('<path d="M4 20l5-13 8 8zM14 4c2 0 1 3 3 3M19 11l2-1M12 3v2M20 16h.01"/>'),
    'Salão de jogos': P('<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5M16 11h.01M18.5 14h.01"/>'),
    'Academia': P('<path d="M4 9v6M7 6v12M17 6v12M20 9v6M7 12h10"/>'),
    'Brinquedoteca': P('<rect x="3" y="12" width="8" height="8"/><rect x="13" y="12" width="8" height="8"/><path d="M12 3l4 7H8z"/>'),
    'Playground': P('<path d="M4 21L9 7M9 7v14M9 7h4c3 8 4 12 8 12"/><circle cx="9" cy="4" r="1.5"/>'),
    'Espaço gourmet': P('<path d="M4 3v7a2 2 0 0 0 4 0V3M6 3v18M17 3c-2 0-3 3-3 6s1 4 3 4v8"/>'),
    sol: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),
    andar: P('<path d="M6 21V3h12v18M3 21h18M10 7h4M10 11h4M10 15h4"/>'),
    movel: P('<path d="M5 3h14v17H5zM12 3v17M10 11v2M14 11v2M7 20v1M17 20v1"/>'),
    pin: P('<path d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>')
  };
  var li = function (icone, texto) { return '<li>' + icone + texto + '</li>'; };
  var parado = matchMedia('(prefers-reduced-motion: reduce)').matches;

  EMPREENDIMENTOS.forEach(function (e, n) {
    if (e.exemplo) Object.assign(e, { titulo: e.nome, local: 'Bairro · Belém/PA', preco: 'Preço sob consulta', periodo: '', nota: 'Card de exemplo, não é um imóvel à venda ou para alugar',
      selos: ['Exemplo'], nums: [['quarto', '—', 'quartos'], ['suite', '—', 'suítes'], ['banho', '—', 'banheiros'], ['vaga', '—', 'vagas'], ['area', '—', 'm²']], lazer: [], mais: [], imagens: [] });
    var s = document.createElement('article');
    s.className = 'vitrine' + (e.exemplo ? ' vitrine-exemplo' : '');
    s.setAttribute('aria-labelledby', 'emp-' + n);
    s.style.setProperty('--acento', e.cor);
    var midia = e.imagens.length
      ? '<div class="visor"><div class="tour-slides"><img class="on" src="' + e.imagens[0][0] + '" alt="' + e.imagens[0][1] + ', em imagem 3D ilustrativa" width="1600" height="900" loading="lazy"><img alt="" width="1600" height="900"></div>' +
        '<span class="visor-tag" aria-live="polite">' + e.imagens[0][1] + ' · imagem 3D ilustrativa</span><button class="visor-pausa" type="button">Pausar</button>' +
        '<button class="visor-seta" type="button" data-passo="-1" aria-label="Imagem anterior">‹</button><button class="visor-seta" type="button" data-passo="1" aria-label="Próxima imagem">›</button></div>' +
        '<nav class="tour-comodos" aria-label="Cômodos do ' + e.nome + '"><div class="lista">' +
        e.imagens.map(function (c, i) { return '<button type="button"' + (i ? '' : ' aria-current="true"') + '>' + c[1] + '</button>'; }).join('') + '</div></nav>'
      : '<div class="visor visor-vazio"><p><strong>Fotos e tour em breve</strong>Espaço para o vídeo e as imagens do empreendimento.</p></div>';
    s.innerHTML = '<div class="vitrine-midia">' + midia + '</div>' +
      '<div class="predio3d' + (e.torre ? ' torres3d' : '') + '" role="img" aria-label="' + (e.exemplo ? 'Volume 3D de exemplo' : 'Modelo 3D ilustrativo do ' + e.nome) + '"' + (e.exemplo ? ' data-modelo="exemplo" data-andares="' + e.andares + '"' : '') + '>' +
        (e.exemplo ? '' : '<img class="predio-foto" src="' + (e.foto || 'assets/fotos/fachada.jpg') + '" alt="" loading="lazy">') +
        '<div class="predio-controles"><button type="button" data-girar="-1" aria-label="Girar para a esquerda">‹</button><span>' + (e.exemplo ? 'volume de exemplo' : 'girar 360°') + '</span><button type="button" data-girar="1" aria-label="Girar para a direita">›</button></div></div>' +
      '<div class="ficha"><p class="ficha-selos">' + e.selos.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</p>' +
        '<h3 class="ficha-nome" id="emp-' + n + '">' + e.titulo + '</h3><p class="ficha-end">' + I.pin + e.local + '</p>' +
        '<p class="ficha-preco"><strong>' + e.preco + '</strong> ' + e.periodo + '</p><p class="ficha-inc">' + e.nota + '</p>' +
        '<ul class="ficha-nums">' + e.nums.map(function (x) { return '<li>' + I[x[0]] + '<b>' + x[1] + '</b>' + x[2] + '</li>'; }).join('') + '</ul>' +
        (e.lazer.length ? '<h4>Área de lazer</h4><ul class="ficha-lazer">' + e.lazer.map(function (x) { return li(I[x], x); }).join('') + '</ul>' : '') +
        (e.mais.length ? '<ul class="ficha-extra">' + e.mais.map(function (x) { return li(I[x[0]], x[1]); }).join('') + '</ul>' : '<p class="ficha-inc">Os dados do empreendimento entram aqui.</p>') +
        (e.link ? '<div class="ficha-acoes"><a class="btn btn-primary" href="' + e.link + '#atendimento">Agendar visita</a><a class="btn btn-outline" href="' + e.link + '">Ver imóvel</a></div>' : '') +
      '</div>';
    raiz.appendChild(s);
    e.cartao = s;
    if (e.imagens.length) passador(s, e.imagens);
  });

  var filtro = document.getElementById('filtro');
  if (filtro) {
    var VALORES = {
      alugar: [[3000, 'Até R$ 3 mil'], [5000, 'Até R$ 5 mil'], [10000, 'Até R$ 10 mil']],
      comprar: [[300000, 'Até R$ 300 mil'], [500000, 'Até R$ 500 mil'], [1000000, 'Até R$ 1 milhão']]
    };
    var campo = function (nome) { return filtro.querySelector('[name="' + nome + '"]'); };
    var ordem = document.getElementById('f-ordem'), titulo = document.getElementById('feed-titulo'), vazio = document.getElementById('feed-vazio');
    var operacao = function () { return filtro.querySelector('[name="op"]:checked').value; };
    var faixas = function () {
      var op = operacao(), v = campo('valor');
      v.innerHTML = '<option value="">Qualquer</option>' + VALORES[op].map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('');
      v.previousElementSibling.textContent = op === 'alugar' ? 'Valor do aluguel' : 'Valor do imóvel';
    };
    var aplica = function () {
      var op = operacao(), f = {};
      ['tipo', 'bairro', 'valor', 'quartos', 'vagas'].forEach(function (k) { f[k] = campo(k).value; });
      var algum = Object.keys(f).some(function (k) { return f[k]; }), total = 0;
      EMPREENDIMENTOS.slice().sort(function (a, b) { return !a.valor - !b.valor || (a.valor - b.valor) * ordem.value || 0; }).forEach(function (e) {
        var ok = e.exemplo ? op === 'alugar' && !algum
          : e.op === op && (!f.tipo || e.tipo === f.tipo) && (!f.bairro || e.bairro === f.bairro) && (!f.valor || e.valor <= +f.valor) &&
            (!f.quartos || e.quartos >= +f.quartos) && (!f.vagas || e.vagas >= +f.vagas);
        e.cartao.hidden = !ok; if (ok) total++;
        raiz.appendChild(e.cartao);
      });
      titulo.textContent = op === 'alugar' ? 'Imóveis para alugar' : 'Imóveis à venda';
      vazio.hidden = total > 0;
    };
    filtro.addEventListener('change', function (ev) { if (ev.target.name === 'op') faixas(); aplica(); });
    filtro.addEventListener('submit', function (ev) { ev.preventDefault(); aplica(); document.getElementById('feed').scrollIntoView({ behavior: parado ? 'auto' : 'smooth' }); });
    ordem.addEventListener('change', aplica);
    document.getElementById('limpar').addEventListener('click', function () {
      ['tipo', 'bairro', 'valor', 'quartos', 'vagas'].forEach(function (k) { campo(k).value = ''; });
      filtro.querySelector('[value="alugar"]').checked = true; faixas(); aplica();
    });
    faixas(); aplica();
  }

  function passador(s, imagens) {
    var imgs = s.querySelectorAll('.tour-slides img'), bts = [].slice.call(s.querySelectorAll('.tour-comodos button')),
      pausa = s.querySelector('.visor-pausa'), tag = s.querySelector('.visor-tag'), barra = s.querySelector('.lista'), visor = s.querySelector('.visor'),
      atual = 0, camada = 0, relogio = null, visivel = false, tocando = !parado;
    function mostra(i) {
      atual = (i + bts.length) % bts.length;
      var meu = atual, novo = imgs[1 - camada], c = imagens[meu];
      bts.forEach(function (b, k) { if (k === meu) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      barra.scrollTo({ left: bts[meu].offsetLeft - barra.clientWidth / 2 + bts[meu].offsetWidth / 2, behavior: 'smooth' });
      novo.onload = function () {
        if (atual !== meu) return;
        novo.alt = c[1] + ', em imagem 3D ilustrativa'; imgs[camada].alt = '';
        imgs[camada].classList.remove('on'); novo.classList.add('on'); camada = 1 - camada;
        tag.textContent = c[1] + ' · imagem 3D ilustrativa';
      };
      if (novo.getAttribute('src') === c[0]) novo.onload(); else novo.src = c[0];
    }
    function agenda() {
      clearInterval(relogio); pausa.textContent = tocando ? 'Pausar' : 'Passar sozinho'; visor.classList.toggle('parado', !tocando);
      if (tocando && visivel) relogio = setInterval(function () { mostra(atual + 1); }, 5000);
    }
    bts.forEach(function (b, i) { b.addEventListener('click', function () { tocando = false; agenda(); mostra(i); }); });
    s.querySelectorAll('.visor-seta').forEach(function (b) { b.addEventListener('click', function () { tocando = false; agenda(); mostra(atual + +b.dataset.passo); }); });
    pausa.addEventListener('click', function () { tocando = !tocando; agenda(); });
    new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; agenda(); }).observe(visor);
  }
})();
