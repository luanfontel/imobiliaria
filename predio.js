/* Modelo 3D ilustrativo do Ed. Residencial Vitória, feito a partir das fotos.
   Medidas, andares e janelas são aproximados. Arraste para girar 360°. */
(function () {
  function monta(el) {
  var exemplo = el.dataset.modelo === 'exemplo';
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
  Object.assign(sol.shadow.camera, { left: -40, right: 40, top: 70, bottom: -20, near: 1, far: 220 });
  sol.shadow.bias = -0.0005;
  cena.add(sol);

  function L(c, extra) { return new THREE.MeshLambertMaterial(Object.assign({ color: c }, extra)); }
  var M = {
    bege: L(0xd3c2a4), tijolo: L(0x8f4a36), branco: L(0xecebe7), verde: L(0x7f9c72), alu: L(0xdcdee0),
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

  if (exemplo) {        /* volume neutro: não representa um prédio real */
    ['bege', 'tijolo', 'verde'].forEach(function (k) { M[k].color.set(k === 'bege' ? 0xd9dde2 : k === 'tijolo' ? 0xaab3bd : 0xbfc6ce); });
  }
  var ANDARES = +el.dataset.andares || 17, PD = 3, BASE = 4.4, TOPO = BASE + ANDARES * PD;
  var BLOCO = ['tijolo', 'tijolo', 'branco', 'branco', 'bege', 'bege'];
  caixa(-8, 8, BASE, TOPO, 3.2, 9, BLOCO);            /* bloco da rua */
  caixa(-8, 8, BASE, TOPO, -9, -3.2, BLOCO);          /* bloco dos fundos */
  caixa(-6.4, 6.4, BASE, TOPO, -3.2, 3.2, 'branco');  /* miolo recuado */

  for (var n = 0; n < ANDARES; n++) {
    var y = BASE + n * PD;
    [0, 1].forEach(function (lado) {                  /* faces bege: rua e fundos */
      var F = face(lado, 9);
      varanda(F, 2.9, y, 1.5);
      janela(F, -6.3, y + 0.95, 1.4, 1.25, n + lado); arcond(F, -4.55, y + 0.35);
      janela(F, 4.15, y + 0.95, 1.0, 1.25, n + 2); janela(F, 6.3, y + 0.95, 1.4, 1.25, n + 5 + lado);
      arcond(F, 4.4, y + 0.14); if (n % 3 !== 1) arcond(F, 7.2, y + 0.14);
      F(-8, 8, y - 0.05, y + 0.03, 0, 0.03, 'pedra');
    });
    [2, 3].forEach(function (lado) {                  /* laterais: tijolo, verde e branco */
      var F = face(lado, 8), C = face(lado, 6.4);
      [-1, 1].forEach(function (s) {
        janela(F, s * 7.2, y + 0.95, 1.2, 1.25, n + s + 4);
        janela(F, s * 4.6, y + 1.3, 0.6, 0.7, n);
        if ((n + lado + s) % 2 === 0) arcond(F, s * 6.0, y + 0.3);
        janela(C, s * 2.45, y + 1, 0.75, 1.15, n + 1);
        if ((n + s) % 2 !== 0) arcond(C, s * 2.45, y + 0.3);
      });
      varanda(C, 1.75, y, 1.35);
    });
  }
  [2, 3].forEach(function (lado) {                    /* faixas verdes */
    var C = face(lado, 6.4);
    C(-3.2, -2.9, BASE, TOPO + 1.1, 0, 0.45, 'verde'); C(2.9, 3.2, BASE, TOPO + 1.1, 0, 0.45, 'verde');
  });

  /* coroamento */
  [[3.2, 9], [-9, -3.2]].forEach(function (z) {
    caixa(-8, 8, TOPO, TOPO + 1.1, z[0], z[1], BLOCO);
    caixa(-8.25, 8.25, TOPO + 1.1, TOPO + 1.4, z[0] - 0.25, z[1] + 0.25, 'branco');
  });
  caixa(-6.4, 6.4, TOPO, TOPO + 0.4, -3.2, 3.2, 'laje');
  caixa(-3, 3, TOPO + 0.4, TOPO + 3.4, -2.6, 2.6, 'branco');
  caixa(-3.3, 3.3, TOPO + 3.4, TOPO + 3.65, -2.9, 2.9, 'alu');
  [3.9, 6.1, -7.4, -5.2].forEach(function (z) {
    for (var x = -6.6; x < 6; x += 2.3) { caixa(x, x + 1.9, TOPO + 1.75, TOPO + 1.83, z, z + 1.7, 'solar'); caixa(x + 0.9, x + 1, TOPO + 1.4, TOPO + 1.75, z + 0.8, z + 0.9, 'escuro'); }
  });
  caixa(-0.06, 0.06, TOPO + 3.65, TOPO + 8, -0.06, 0.06, 'escuro');

  /* térreo com hall envidraçado e marquise */
  caixa(-8.1, 8.1, 0, BASE - 0.4, -9.1, 9.1, 'pedra');
  caixa(-8.5, 8.5, BASE - 0.4, BASE, -9.5, 9.5, 'branco');
  [0, 1, 2, 3].forEach(function (lado) {
    var F = face(lado, lado < 2 ? 9.1 : 8.1), m = lado < 2 ? 7 : 8;
    F(-m, m, 0.25, 3.2, 0, 0.06, 'vidro');
    for (var u = -m; u <= m + 0.01; u += m / 4) F(u - 0.07, u + 0.07, 0, 3.4, 0.06, 0.16, 'alu');
  });
  face(0, 9.1)(-4, 4, 3.35, 3.65, 0, 2.6, 'escuro');
  [-3.8, 3.7].forEach(function (x) { caixa(x, x + 0.12, 0, 3.4, 11.4, 11.52, 'alu'); });

  Object.keys(baldes).forEach(function (nome) {
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(baldes[nome].p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(baldes[nome].n, 3));
    var o = new THREE.Mesh(g, M[nome]);
    o.castShadow = nome !== 'guarda'; o.receiveShadow = true;
    cena.add(o);
  });

  var letreiro = document.createElement('canvas'); letreiro.width = 512; letreiro.height = 96;
  var t = letreiro.getContext('2d');
  t.fillStyle = '#fff'; t.fillRect(0, 0, 512, 96); t.fillStyle = '#1c2f6b'; t.font = '700 60px Sora, sans-serif';
  t.textAlign = 'center'; t.textBaseline = 'middle'; t.fillText('VITÓRIA', 256, 52);
  var placa = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.68), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(letreiro) }));
  placa.position.set(0, 4.05, 11.75); if (!exemplo) cena.add(placa);

  var chao = new THREE.Mesh(new THREE.CylinderGeometry(17, 17, 0.4, 72), M.piso);
  chao.position.y = -0.22; chao.receiveShadow = true; cena.add(chao);

  /* câmera: olhando de baixo, com o prédio inteiro no quadro */
  var cam = new THREE.PerspectiveCamera(55, 1, 0.5, 600);
  var angulo = 0.55, girando = !matchMedia('(prefers-reduced-motion: reduce)').matches, visivel = true, pedido = 0, antes = 0;
  var DIST = 62, OLHO = 2.5, ALTO = TOPO + 8;
  function desenha() {
    /* a borda de baixo do quadro fica acima do térreo; a sobra, se houver, vira céu */
    var baixo = Math.atan2(BASE + 2.5 - OLHO, DIST - 12), cima = Math.atan2(TOPO + 5 - OLHO, DIST - 6);
    var vert = (cima - baixo) * 1.03, horiz = 2 * Math.atan(9.6 / (DIST - 8));
    var abre = Math.max(vert, 2 * Math.atan(Math.tan(horiz / 2) / cam.aspect)), meio = baixo + abre / 2;
    cam.fov = abre * 180 / Math.PI;
    cam.updateProjectionMatrix();
    cam.position.set(Math.sin(angulo) * DIST, OLHO, Math.cos(angulo) * DIST);
    cam.lookAt(0, OLHO + Math.tan(meio) * DIST, 0);
    sol.position.set(Math.sin(angulo + 0.6) * 60, 75, Math.cos(angulo + 0.6) * 60);   /* a face vista fica sempre iluminada */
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
  if (!window.predio) window.predio = { gira: function (a) { girando = false; angulo = a; desenha(); } };
  }
  var perto = new IntersectionObserver(function (itens) {
    itens.forEach(function (i) { if (i.isIntersecting) { perto.unobserve(i.target); monta(i.target); } });
  }, { rootMargin: '300px' });
  document.querySelectorAll('.predio3d:not(.torres3d)').forEach(function (el) { perto.observe(el); });
})();
