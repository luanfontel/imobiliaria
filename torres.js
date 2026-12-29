/* Modelo 3D ilustrativo de uma das Torres Cenário (Tv. Djalma Dutra), feito a partir das fotos.
   Medidas e janelas são aproximadas. Arraste para girar 360°. */
(function () {
  function monta(el) {
  var exemplo = false;
  function semModelo() { el.classList.add('sem3d'); }
  if (!window.THREE) return semModelo();
  var R;
  try { R = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return semModelo(); }
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  R.shadowMap.enabled = true;
  R.shadowMap.type = THREE.PCFSoftShadowMap;
  el.prepend(R.domElement);

  var cena = new THREE.Scene();
  cena.add(new THREE.HemisphereLight(0xe4eeff, 0x8d7d68, 0.78));
  var sol = new THREE.DirectionalLight(0xfff0d8, 0.66);
  sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -70, right: 70, top: 120, bottom: -30, near: 1, far: 420 });
  sol.shadow.bias = -0.0005;
  cena.add(sol);

  function L(c, extra) { return new THREE.MeshLambertMaterial(Object.assign({ color: c }, extra)); }
  var M = {
    bege: L(0xd3c2a4), tijolo: L(0x9c3f2e), branco: L(0xefeeea), cinza: L(0x8d9096), agua: L(0x3aa3c9), mato: L(0x3f7a3a), verde: L(0x7f9c72), alu: L(0xdcdee0),
    escuro: L(0x44484e), ac: L(0xe2e3e1), acg: L(0x6b6e72), pedra: L(0x8b857c), piso: L(0xbdb7ac),
    solar: L(0x1f3552), laje: L(0xa9a49a),
    vidro: new THREE.MeshPhongMaterial({ color: 0x3a5166, shininess: 90, specular: 0x9db0c2 }),
    cortina: new THREE.MeshPhongMaterial({ color: 0xaeb9bd, shininess: 60, specular: 0x667788 }),
    guarda: new THREE.MeshPhongMaterial({ color: 0x8fbcb6, transparent: true, opacity: 0.58, shininess: 80 })
  };

  /* caixas agrupadas por material: poucas chamadas de desenho */
  var baldes = {};
  function caixa(x0, x1, y0, y1, z0, z1, mat) {
    var g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).toNonIndexed();
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    var p = g.attributes.position.array, n = g.attributes.normal.array;
    for (var f = 0; f < 6; f++) {             /* faces: +x -x +y -y +z -z */
      var nome = Array.isArray(mat) ? mat[f] : mat;
      var b = baldes[nome] || (baldes[nome] = { p: [], n: [] });
      for (var i = f * 18; i < f * 18 + 18; i++) { b.p.push(p[i]); b.n.push(n[i]); }
    }
    g.dispose();
  }
  /* desenha numa das 4 faces: u corre na horizontal, d sai da parede a partir de "base" */
  function face(lado, base) {
    return function (u0, u1, y0, y1, d0, d1, mat) {
      var a = base + d0, b = base + d1;
      if (lado === 0) caixa(u0, u1, y0, y1, a, b, mat);        /* frente (+z) */
      else if (lado === 1) caixa(-u1, -u0, y0, y1, -b, -a, mat); /* fundos (-z) */
      else if (lado === 2) caixa(a, b, y0, y1, -u1, -u0, mat);   /* lateral +x */
      else caixa(-b, -a, y0, y1, u0, u1, mat);                   /* lateral -x */
    };
  }
  function janela(F, u, y, w, h, i) {
    F(u - w / 2 - 0.08, u + w / 2 + 0.08, y - 0.08, y + h + 0.08, 0, 0.05, 'alu');
    F(u - w / 2, u + w / 2, y, y + h, 0.05, 0.07, i % 7 === 3 ? 'cortina' : 'vidro');
    if (w > 0.8) F(u - 0.03, u + 0.03, y, y + h, 0.07, 0.09, 'alu');
  }
  function arcond(F, u, y) { F(u - 0.36, u + 0.36, y, y + 0.46, 0, 0.34, 'ac'); F(u - 0.27, u + 0.1, y + 0.08, y + 0.38, 0.34, 0.36, 'acg'); }
  function varanda(F, meia, y, sai) {
    F(-meia, meia, y - 0.14, y + 0.1, 0, sai, 'branco');
    F(-meia, meia, y + 0.1, y + 0.56, sai - 0.14, sai, 'branco');
    F(-meia + 0.05, meia - 0.05, y + 0.56, y + 1.14, sai - 0.09, sai - 0.05, 'guarda');
    F(-meia, meia, y + 1.14, y + 1.2, sai - 0.14, sai + 0.02, 'alu');
    [-meia, meia - 0.12].forEach(function (u) { F(u, u + 0.12, y + 0.1, y + 1.14, 0, sai - 0.1, 'branco'); });
    var p = meia * 0.72;
    F(-p, p, y + 0.1, y + 2.5, 0, 0.05, 'vidro');
    [-p, -p / 3, p / 3, p].forEach(function (u) { F(u - 0.04, u + 0.04, y + 0.1, y + 2.5, 0.05, 0.1, 'escuro'); });
  }

  var ANDARES = 27, PD = 3, BASE = 7, TOPO = BASE + ANDARES * PD;
  /* desloca uma face para o centro de cada torre */
  function faceT(cx, lado, meio) {
    var F = face(lado, meio);
    var du = lado === 0 ? cx : lado === 1 ? -cx : 0, db = lado === 2 ? cx : lado === 3 ? -cx : 0;
    var G = db ? face(lado, meio + db) : F;
    return function (u0, u1, y0, y1, d0, d1, mat) { G(u0 + du, u1 + du, y0, y1, d0, d1, mat); };
  }
  function sacada(F, u0, u1, y, sai) {
    F(u0, u1, y - 0.16, y + 0.14, 0, sai, 'branco');
    F(u0 + 0.1, u1 - 0.1, y + 0.14, y + 1.15, sai - 0.09, sai - 0.05, 'guarda');
    F(u0, u1, y + 1.15, y + 1.21, sai - 0.12, sai, 'alu');
    F(u0 + 0.35, u1 - 0.35, y + 0.14, y + 2.45, 0, 0.05, 'vidro');
  }
  [0].forEach(function (cx) {
    var W = 8, D = 11;
    caixa(cx - W, cx + W, BASE, TOPO, -D, D, 'branco');
    var frente = faceT(cx, 0, D), fundo = faceT(cx, 1, D), dir = faceT(cx, 2, W), esq = faceT(cx, 3, W);
    frente(-1.6, 1.4, BASE, TOPO + 3.4, 0, 0.5, 'tijolo');                 /* faixa vermelha da frente */
    dir(-D, D - 3.4, BASE, TOPO + 3.4, 0, 0.12, 'tijolo');                 /* lateral vermelha */
    esq(-D + 1, -D + 3.6, BASE, TOPO, 0, 0.12, 'tijolo'); esq(D - 3.6, D - 1, BASE, TOPO, 0, 0.12, 'tijolo');
    fundo(-W, -W + 2.4, BASE, TOPO + 3.4, 0, 0.12, 'tijolo'); fundo(W - 2.4, W, BASE, TOPO + 3.4, 0, 0.12, 'tijolo');
    for (var n = 0; n < ANDARES; n++) {
      var y = BASE + n * PD;
      sacada(frente, -7.6, -2.0, y, 1.1); sacada(frente, 1.8, 6.0, y, 1.1);
      janela(frente, 7.1, y + 1.1, 0.8, 1.1, n);
      dir(-D + 0.6, -D + 6.4, y - 0.12, y + 0.5, 0.12, 0.5, 'branco'); sacada(dir, -3.4, 3.6, y, 0.9);
      janela(dir, -7.2, y + 1.1, 1.2, 1.15, n + 3); janela(dir, -5.2, y + 1.1, 0.7, 1.15, n);
      janela(dir, 5.6, y + 1.1, 0.9, 1.15, n + 1); janela(dir, 9.4, y + 1.1, 1.2, 1.15, n + 2);
      for (var k = -2; k <= 2; k++) { janela(esq, k * 2.6, y + 1.2, 0.8, 1.0, n + k + 6); }
      esq(-D + 3.6, D - 3.6, y - 0.05, y + 0.05, 0, 0.04, 'cinza');
      sacada(fundo, -5.4, -2.2, y, 0.8); sacada(fundo, 2.2, 5.4, y, 0.8);
      janela(fundo, -0.9, y + 1.2, 0.6, 0.8, n); janela(fundo, 0.9, y + 1.2, 0.6, 0.8, n + 4);
      janela(fundo, -6.8, y + 1.1, 0.8, 1.1, n + 2); janela(fundo, 6.8, y + 1.1, 0.8, 1.1, n + 5);
    }
    /* coroamento */
    caixa(cx - W - 0.1, cx + W + 0.1, TOPO, TOPO + 1.6, -D - 0.1, D + 0.1, 'branco');
    caixa(cx - 4.5, cx + 4.5, TOPO + 1.6, TOPO + 4.6, -5, 5, 'branco');
    caixa(cx - 4.7, cx + 4.7, TOPO + 4.6, TOPO + 5, -5.2, 5.2, 'cinza');
    caixa(cx - 0.05, cx + 0.05, TOPO + 5, TOPO + 9, -0.05, 0.05, 'escuro');
  });

  /* embasamento, entrada vermelha, piscina e palmeiras */
  caixa(-11, 11, 0, BASE - 0.4, -13, 13, 'branco');
  caixa(-11.3, 11.3, BASE - 0.4, BASE, -13.3, 13.3, 'alu');
  caixa(-3.4, 3.4, 0, BASE + 3, 12, 17, 'tijolo');
  face(0, 17)(-3.0, 3.0, 4.2, BASE + 2.2, 0, 0.08, 'vidro');
  for (var u = -10; u <= 8; u += 3.2) { if (Math.abs(u) < 4) continue; face(0, 13)(u, u + 2.4, 0.8, 4.6, 0, 0.06, 'vidro'); }
  [-9, -6, 6, 9].forEach(function (x) {
    caixa(x - 0.18, x + 0.18, 0, 6, 15.8, 16.16, 'pedra');
    caixa(x - 1.5, x + 1.5, 6, 6.25, 15.8, 16.2, 'mato'); caixa(x - 0.2, x + 0.2, 6.02, 6.3, 14.5, 17.5, 'mato');
    caixa(x - 0.8, x + 0.8, 6.25, 6.6, 15.5, 16.5, 'mato');
  });

  Object.keys(baldes).forEach(function (nome) {
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(baldes[nome].p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(baldes[nome].n, 3));
    var o = new THREE.Mesh(g, M[nome]);
    o.castShadow = nome !== 'guarda'; o.receiveShadow = true;
    cena.add(o);
  });

  var chao = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, 44), M.piso);
  chao.position.y = -0.22; chao.receiveShadow = true; cena.add(chao);

  /* câmera: olhando de baixo, com o prédio inteiro no quadro */
  var cam = new THREE.PerspectiveCamera(55, 1, 0.5, 600);
  var angulo = 0.6, girando = !matchMedia('(prefers-reduced-motion: reduce)').matches, visivel = true, pedido = 0, antes = 0;
  var DIST = 128, OLHO = 6, ALTO = TOPO + 9;
  function desenha() {
    /* a borda de baixo do quadro fica acima do térreo; a sobra, se houver, vira céu */
    /* sem a base: a borda de baixo do quadro fica no 9º andar */
    var baixo = Math.atan2(BASE + 9 * PD - OLHO, DIST - 12), cima = Math.atan2(TOPO + 7 - OLHO, DIST - 12);
    var vert = (cima - baixo) * 1.03, horiz = 2 * Math.atan(10.5 / (DIST - 10));
    var abre = Math.max(vert, 2 * Math.atan(Math.tan(horiz / 2) / cam.aspect)), meio = baixo + abre / 2;
    cam.fov = abre * 180 / Math.PI;
    cam.updateProjectionMatrix();
    cam.position.set(Math.sin(angulo) * DIST, OLHO, Math.cos(angulo) * DIST);
    cam.lookAt(0, OLHO + Math.tan(meio) * DIST, 0);
    sol.position.set(Math.sin(angulo + 0.6) * 130, 170, Math.cos(angulo + 0.6) * 130);   /* a face vista fica sempre iluminada */
    R.render(cena, cam);
  }
  function quadro(agora) {
    pedido = 0;
    if (girando && visivel) angulo += Math.min(0.05, (agora - (antes || agora)) / 1000) * 0.22;
    antes = agora;
    desenha();
    if (girando && visivel) pede(); else antes = 0;
  }
  function pede() { if (!pedido) pedido = requestAnimationFrame(quadro); }
  function tamanho() {
    var w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    R.setSize(w, h); cam.aspect = w / h; desenha();
  }
  new ResizeObserver(tamanho).observe(el);
  new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; if (visivel) pede(); }).observe(el);

  var x0 = null, tela = R.domElement;
  tela.addEventListener('pointerdown', function (e) { x0 = e.clientX; girando = false; tela.setPointerCapture(e.pointerId); });
  tela.addEventListener('pointermove', function (e) { if (x0 === null) return; angulo -= (e.clientX - x0) * 0.011; x0 = e.clientX; pede(); });
  ['pointerup', 'pointercancel'].forEach(function (ev) { tela.addEventListener(ev, function () { x0 = null; }); });
  el.querySelectorAll('[data-girar]').forEach(function (b) {
    b.addEventListener('click', function () { girando = false; angulo += (+b.dataset.girar) * Math.PI / 4; pede(); });
  });
  tamanho(); pede();
  if (!window.torres) window.torres = { gira: function (a) { girando = false; angulo = a; desenha(); } };
  }
  var perto = new IntersectionObserver(function (itens) {
    itens.forEach(function (i) { if (i.isIntersecting) { perto.unobserve(i.target); monta(i.target); } });
  }, { rootMargin: '300px' });
  document.querySelectorAll('.torres3d').forEach(function (el) { perto.observe(el); });
})();
