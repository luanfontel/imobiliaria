/* Catálogo da página principal. Para anunciar um empreendimento, acrescente um item em EMPREENDIMENTOS.
   Itens com exemplo: true são modelos de preenchimento, não são imóveis reais. */
(function () {
  var LAZER = ['Piscina', 'Deck', 'Churrasqueira', 'Salão de festas', 'Salão de jogos', 'Academia', 'Brinquedoteca', 'Playground'];
  var comodo = function (arq, nome) { return ['assets/tour/' + arq + '.jpg', nome]; };
  var EMPREENDIMENTOS = [
    { nome: 'Ed. Residencial Vitória', titulo: 'Ed. Residencial Vitória: 3 quartos com suíte', local: 'Tv. Humaitá · Pedreira, Belém/PA',
      link: 'imovel.html', preco: 'R$ 4.800', periodo: '/mês', nota: 'Condomínio e IPTU inclusos',
      selos: ['Anúncio real', 'Para alugar', 'Apartamento'], nums: [['3', 'quartos'], ['1', 'suíte'], ['2', 'vagas'], ['86', 'm²']],
      lazer: LAZER, mais: 'Móveis modulados · Nascente · Andar alto',
      imagens: [comodo('sala', 'Sala'), comodo('cozinha', 'Cozinha'), comodo('servico', 'Área de serviço'), comodo('corredor', 'Corredor'),
        comodo('quarto-1', 'Quarto 1'), comodo('banheiro', 'Banheiro'), comodo('quarto-2', 'Quarto 2'), comodo('suite', 'Suíte'),
        comodo('banheiro-suite', 'Banheiro da suíte'), comodo('entrada', 'Entrada'), comodo('varanda', 'Varanda'), comodo('fachada', 'Fachada')] },
    { exemplo: true, nome: 'Empreendimento exemplo 01', andares: 12 },
    { exemplo: true, nome: 'Empreendimento exemplo 02', andares: 15 },
    { exemplo: true, nome: 'Empreendimento exemplo 03', andares: 9 }
  ];

  var raiz = document.getElementById('catalogo');
  if (!raiz) return;
  var li = function (x) { return '<li>' + x + '</li>'; };
  var parado = matchMedia('(prefers-reduced-motion: reduce)').matches;

  EMPREENDIMENTOS.forEach(function (e, n) {
    if (e.exemplo) Object.assign(e, { titulo: e.nome, local: 'Bairro · Belém/PA', preco: 'Preço sob consulta', periodo: '', nota: 'Card de exemplo, não é um imóvel à venda ou para alugar',
      selos: ['Exemplo'], nums: [['—', 'quartos'], ['—', 'suítes'], ['—', 'vagas'], ['—', 'm²']], lazer: [], mais: 'Os dados do empreendimento entram aqui.', imagens: [] });
    var s = document.createElement('section');
    s.className = 'vitrine' + (e.exemplo ? ' vitrine-exemplo' : '');
    s.setAttribute('aria-labelledby', 'emp-' + n);
    var midia = e.imagens.length
      ? '<div class="visor"><div class="tour-slides"><img class="on" src="' + e.imagens[0][0] + '" alt="' + e.imagens[0][1] + ', em imagem 3D ilustrativa" width="1600" height="900"><img alt="" width="1600" height="900"></div>' +
        '<span class="visor-tag" aria-live="polite">' + e.imagens[0][1] + ' · imagem 3D ilustrativa</span><button class="visor-pausa" type="button">Pausar</button></div>' +
        '<nav class="tour-comodos" aria-label="Cômodos do ' + e.nome + '"><div class="lista">' +
        e.imagens.map(function (c, i) { return '<button type="button"' + (i ? '' : ' aria-current="true"') + '>' + c[1] + '</button>'; }).join('') + '</div></nav>'
      : '<div class="visor visor-vazio"><p><strong>Fotos e tour em breve</strong>Espaço para o vídeo e as imagens do empreendimento.</p></div>';
    s.innerHTML = '<div class="vitrine-midia">' + midia + '</div>' +
      '<div class="predio3d" role="img" aria-label="' + (e.exemplo ? 'Volume 3D de exemplo' : 'Modelo 3D ilustrativo do ' + e.nome) + '"' + (e.exemplo ? ' data-modelo="exemplo" data-andares="' + e.andares + '"' : '') + '>' +
        (e.exemplo ? '' : '<img class="predio-foto" src="assets/fotos/fachada.jpg" alt="" loading="lazy">') +
        '<div class="predio-controles"><button type="button" data-girar="-1" aria-label="Girar para a esquerda">‹</button><span>arraste para girar · ' + (e.exemplo ? 'volume de exemplo' : 'modelo ilustrativo') + '</span><button type="button" data-girar="1" aria-label="Girar para a direita">›</button></div></div>' +
      '<div class="ficha"><p class="ficha-selos">' + e.selos.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</p>' +
        '<h2 class="ficha-nome" id="emp-' + n + '">' + e.titulo + '</h2><p class="ficha-end">' + e.local + '</p>' +
        '<p class="ficha-preco"><strong>' + e.preco + '</strong> ' + e.periodo + '</p><p class="ficha-inc">' + e.nota + '</p>' +
        '<ul class="ficha-nums">' + e.nums.map(function (x) { return '<li><b>' + x[0] + '</b>' + x[1] + '</li>'; }).join('') + '</ul>' +
        (e.lazer.length ? '<h3>Área de lazer</h3><ul class="ficha-lazer">' + e.lazer.map(li).join('') + '</ul>' : '') +
        '<h3>' + (e.exemplo ? 'Detalhes' : 'Também tem') + '</h3><p class="ficha-mais">' + e.mais + '</p>' +
        (e.link ? '<div class="ficha-acoes"><a class="btn btn-primary" href="' + e.link + '">Ver imóvel completo</a><a class="btn btn-outline" href="' + e.link + '#atendimento">Agendar visita</a></div>' : '') +
      '</div>';
    raiz.appendChild(s);
    if (e.imagens.length) passador(s, e.imagens);
  });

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
    pausa.addEventListener('click', function () { tocando = !tocando; agenda(); });
    new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; agenda(); }).observe(visor);
  }
})();
