(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- reservas ---------- */
  // Numero de WhatsApp de la barberia, con codigo de pais y sin signos. Ej: 5491112345678
  var WA_NUMBER = '';

  var services = [
    { n: 'Corte fade o clásico', d: '45 min', p: '$ 14.000', desc: 'Degradé o corte a tijera, terminado con lavado y peinado.' },
    { n: 'Corte + barba', d: '1 h', p: '$ 18.000', desc: 'El combo completo: corte, perfilado y arreglo de barba.' },
    { n: 'Perfilado de barba', d: '30 min', p: '$ 11.000', desc: 'Contorno limpio y barba prolija con navaja.' },
    { n: 'Afeitado con toalla caliente', d: '30 min', p: '$ 12.000', desc: 'Afeitado clásico a navaja con espuma y toalla caliente.' },
    { n: 'Corte texturizado / mullet', d: '1 h', p: '$ 16.000', desc: 'Estilos actuales con volumen, capas y mucho movimiento.' },
    { n: 'Color o platinado', d: '2 h', p: '$ 35.000', desc: 'Decoloración y color con productos profesionales.' }
  ];
  var slots = ['09:00', '09:45', '10:30', '11:15', '12:00', '15:00', '15:45', '16:30', '17:15', '18:00'];
  var dn = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  var mo = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var days = [];
  (function () { var d = new Date(); while (days.length < 6) { if (d.getDay() !== 0) days.push({ dn: dn[d.getDay()], num: d.getDate(), mon: mo[d.getMonth()] }); d.setDate(d.getDate() + 1); } })();
  var st = { svc: 0, day: 0, time: '', name: '', phone: '', done: false };
  var base = 'min-height:46px;padding:0 18px;border-radius:999px;font-size:15px;cursor:pointer;box-sizing:border-box;transition:all .15s ease;';
  var sel = function (on) { return on ? 'border:1.5px solid #2A63F0;background:#2A63F0;color:#FFFFFF;font-weight:600;' : 'border:1.5px solid #CBD5E6;background:#FFFFFF;color:#0B1D3A;'; };
  var isTaken = function (i) { return (st.day * 3 + i * 7) % 4 === 0; };

  function renderServices() {
    $('#svc-rows').innerHTML = services.map(function (x, i) {
      return '<a class="row rv" href="#reservar" data-svc="' + i + '" style="display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;padding:30px 20px;border-bottom:1px solid #DCE3EF">' +
        '<div class="disp" style="flex:0 0 56px;font-size:34px;font-style:italic;font-weight:600;color:#2A63F0;line-height:1">0' + (i + 1) + '</div>' +
        '<div style="flex:1 1 280px;min-width:0;display:flex;flex-direction:column;gap:6px"><div class="disp" style="font-size:30px;font-weight:600;line-height:1.1">' + x.n + '</div><div style="font-size:15px;line-height:1.5;color:#51607A">' + x.desc + '</div></div>' +
        '<div style="flex:0 0 90px;font-size:14px;font-weight:500;color:#51607A">' + x.d + '</div>' +
        '<div class="disp" style="flex:0 0 120px;font-size:30px;font-weight:600;text-align:right">' + x.p + '</div>' +
        '<div class="go" aria-hidden="true" style="flex:0 0 40px;height:40px;border-radius:50%;background:#2A63F0;color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:18px">→</div></a>';
    }).join('');
  }
  function render() {
    $('#svcItems').innerHTML = services.map(function (x, i) { return '<button type="button" data-svc="' + i + '" style="' + base + sel(i === st.svc) + '">' + x.n + '</button>'; }).join('');
    $('#dayItems').innerHTML = days.map(function (x, i) { return '<button type="button" data-day="' + i + '" style="' + base + sel(i === st.day) + '">' + x.dn + ' ' + x.num + ' ' + x.mon + '</button>'; }).join('');
    $('#timeItems').innerHTML = slots.map(function (t, i) {
      var taken = isTaken(i), on = st.time === t && !taken;
      var style = taken ? base + 'border:1.5px dashed #CBD5E6;background:#F3F6FB;color:#8794AB;text-decoration:line-through;cursor:not-allowed;' : base + sel(on);
      return '<button type="button" data-time="' + t + '"' + (taken ? ' disabled' : '') + ' style="' + style + '">' + t + '</button>';
    }).join('');
    var svc = services[st.svc], dl = days[st.day];
    var timeOk = st.time && !isTaken(slots.indexOf(st.time));
    var can = !!(timeOk && st.name.trim() && st.phone.trim());
    var b = { svcName: svc.n, svcDur: svc.d, svcPrice: svc.p, dayLabel: dl.dn + ' ' + dl.num + ' ' + dl.mon, timeLabel: timeOk ? st.time : 'Elegí un horario', phone: st.phone, firstName: st.name.trim().split(' ')[0] || '' };
    $$('[data-b]').forEach(function (el) { el.textContent = b[el.getAttribute('data-b')]; });
    var btn = $('#confirmBtn'); btn.disabled = !can;
    btn.style.cssText = 'min-height:54px;border-radius:999px;border:0;font-size:16px;font-weight:600;' + (can ? 'background:#2A63F0;color:#FFFFFF;cursor:pointer;' : 'background:transparent;border:1.5px solid rgba(255,255,255,0.35);color:rgba(255,255,255,0.6);cursor:not-allowed;');
    $('#book-form').style.display = st.done ? 'none' : '';
    $('#book-done').style.display = st.done ? '' : 'none';
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-svc],[data-day],[data-time]'); if (!t) return;
    if (t.hasAttribute('data-svc')) st.svc = +t.getAttribute('data-svc');
    else if (t.hasAttribute('data-day')) { st.day = +t.getAttribute('data-day'); st.time = ''; }
    else if (t.hasAttribute('data-time') && !t.disabled) st.time = t.getAttribute('data-time');
    render();
  });
  $('#nombre').addEventListener('input', function (e) { st.name = e.target.value; render(); });
  $('#tel').addEventListener('input', function (e) { st.phone = e.target.value; render(); });
  function waUrl() {
    var svc = services[st.svc], dl = days[st.day];
    var msg = '¡Hola A tu estilo! Quiero reservar un turno:\n' +
      '• Servicio: ' + svc.n + ' (' + svc.d + ')\n' +
      '• Día: ' + dl.dn + ' ' + dl.num + ' ' + dl.mon + '\n' +
      '• Hora: ' + st.time + '\n' +
      '• Total: ' + svc.p + '\n' +
      '• Nombre: ' + st.name.trim() + '\n' +
      '• Teléfono: ' + st.phone.trim();
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }
  $('#confirmBtn').addEventListener('click', function () {
    if ($('#confirmBtn').disabled) return;
    var url = waUrl();
    st.done = true; render();
    $('#waLink').href = url;
    window.open(url, '_blank', 'noopener');
  });
  $('#resetBtn').addEventListener('click', function () { st = { svc: 0, day: 0, time: '', name: '', phone: '', done: false }; $('#nombre').value = ''; $('#tel').value = ''; render(); });
  renderServices(); render();

  /* ---------- video con scroll ---------- */
  function mountVideo(video, video2, video3) {
    var section = $('#inicio'), stage = section.firstElementChild;
    [video, video2, video3].forEach(function (v) { v.muted = true; v.pause(); });
    var clamp = function (x, lo, hi) { return Math.max(lo, Math.min(hi, x)); };
    var seek = function (v, local) {
      var d = v.duration; if (!d || !isFinite(d)) return;
      v._tgt = Math.round(clamp(local, 0, 1) * (d - 0.05) * 60) / 60;
      if (v.seeking) return;
      if (Math.abs(v.currentTime - v._tgt) > 0.01) v.currentTime = v._tgt;
    };
    var onSeeked = function (e) { var v = e.target; if (v._tgt != null && Math.abs(v.currentTime - v._tgt) > 0.01) v.currentTime = v._tgt; };
    [video, video2, video3].forEach(function (v) { v.addEventListener('seeked', onSeeked); });
    var smooth = function (a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
    var elZoom = $('[data-hero-zoom]'), elTitle = $('[data-hero-title]'), elSteps = $('[data-hero-steps]'), elBar = $('[data-hero-bar]'), elHint = $('[data-hero-hint]');
    var stepEls = $$('[data-step]'), lblEl = $('[data-scene-label]'), numEl = $('[data-scene-num]');
    var names = ['Poste', 'Tijeras', 'Navaja'];
    var ps = 0, lastStep = -1, lastT = performance.now();
    function frame() {
      var now = performance.now(), dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
      var r = section.getBoundingClientRect();
      var total = Math.max(1, r.height - stage.getBoundingClientRect().height);
      var top = parseFloat(getComputedStyle(stage).top) || 0;
      var p = clamp(-(r.top - top) / total, 0, 1);
      ps += (p - ps) * (1 - Math.exp(-dt / 0.09));
      seek(video, ps / 0.36); seek(video2, (ps - 0.31) / 0.38); seek(video3, (ps - 0.64) / 0.36);
      video2.style.opacity = String(smooth(0.30, 0.40, ps));
      video3.style.opacity = String(smooth(0.63, 0.73, ps));
      var tOut = smooth(0.09, 0.2, ps), sIn = smooth(0.14, 0.26, ps);
      elZoom.style.transform = 'scale(' + (1.06 - 0.06 * smooth(0, 0.4, ps)).toFixed(4) + ')';
      elTitle.style.opacity = String(1 - tOut); elTitle.style.transform = 'translateY(' + (-tOut * 48).toFixed(1) + 'px)'; elTitle.style.pointerEvents = tOut > 0.5 ? 'none' : 'auto';
      elSteps.style.opacity = String(sIn); elSteps.style.transform = 'translateY(' + ((1 - sIn) * 36).toFixed(1) + 'px)'; elSteps.style.pointerEvents = sIn > 0.5 ? 'auto' : 'none';
      elBar.style.transform = 'scaleX(' + ps.toFixed(4) + ')';
      elHint.style.opacity = String(1 - smooth(0, 0.04, ps));
      var u = ps * 3, step = u < 1 ? 0 : (u < 2 ? 1 : 2);
      if (step !== lastStep) {
        lastStep = step; lblEl.textContent = names[step]; numEl.textContent = String(step + 1);
        stepEls.forEach(function (el, i) { el.style.opacity = i === step ? '1' : '0.4'; });
      }
      requestAnimationFrame(frame);
    }
    frame();
  }
  mountVideo($('[data-poste-video]'), $('[data-tijeras-video]'), $('[data-navaja-video]'));

  /* ---------- poste 3D ---------- */
function mountPoste(host, section) {
  const P = window.PosteViewer; if (!P || !host) return null;
  const { THREE, RoomEnvironment } = P;
  const renderer = new THREE.WebGLRenderer({ canvas: host, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  const el = renderer.domElement;
  void 0;
  
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  cam.position.set(0, 0.1, 6.4);
  const key = new THREE.DirectionalLight(0x2F6BFF, 2.4); key.position.set(-3, 2, 2); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 1.6); rim.position.set(3, 3, -2); scene.add(rim);

  // textura de franjas (helicoidal, sin costuras)
  const S = 1024, cv = document.createElement('canvas'); cv.width = S; cv.height = S;
  const cx = cv.getContext('2d'), img = cx.createImageData(S, S);
  const N = 4, M = 3, blue = [0, 84, 252], navy = [0, 44, 168], white = [246, 249, 255];
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let t = (N * (y / S) + M * (x / S)) % 1; if (t < 0) t += 1;
    const e = 0.012;
    const mix = sm(0.5 - e, 0.5 + e, t) * (1 - sm(1 - e, 1, t));
    const sh = 0.5 + 0.5 * Math.cos((t - 0.75) * Math.PI * 2); // sombra tubo dentro de la franja azul
    const bcol = [blue[0] + (navy[0] - blue[0]) * (1 - sh) * 0.55, blue[1] + (navy[1] - blue[1]) * (1 - sh) * 0.55, blue[2] + (navy[2] - blue[2]) * (1 - sh) * 0.55];
    const i = (y * S + x) * 4;
    for (let c = 0; c < 3; c++) img.data[i + c] = white[c] + (bcol[c] - white[c]) * mix;
    img.data[i + 3] = 255;
  }
  cx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const bodyMat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.45, roughness: 0.4, metalness: 0 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.1, envMapIntensity: 1.6 });
  const grp = new THREE.Group(); scene.add(grp);
  const H = 2.4, R = 0.42;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 72, 1, true), bodyMat); grp.add(body);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.035, R + 0.035, H, 72, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xdfeaff, transparent: true, opacity: 0.16, roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 2.2, depthWrite: false }));
  grp.add(glass);
  const prof = [[0, 0], [0.55, 0], [0.55, 0.05], [0.5, 0.09], [0.5, 0.15], [0.58, 0.17], [0.58, 0.26], [0.5, 0.29], [0.4, 0.33], [0.2, 0.38], [0.13, 0.44], [0.13, 0.5]].map((p) => new THREE.Vector2(p[0], p[1]));
  const capGeo = new THREE.LatheGeometry(prof, 72), ballGeo = new THREE.SphereGeometry(0.21, 48, 32);
  const top = new THREE.Group(); top.add(new THREE.Mesh(capGeo, chrome)); const ball = new THREE.Mesh(ballGeo, chrome); ball.position.y = 0.68; top.add(ball); top.position.y = H / 2; grp.add(top);
  const bot = new THREE.Group(); bot.add(new THREE.Mesh(capGeo, chrome)); const bb = new THREE.Mesh(ballGeo, chrome); bb.position.y = 0.6; bb.scale.set(1, 0.8, 1); bot.add(bb); bot.scale.y = -1; bot.position.y = -H / 2; grp.add(bot);
  const box = new THREE.Box3().setFromObject(grp), size = box.getSize(new THREE.Vector3());
  grp.scale.setScalar(2.55 / size.y);
  const resize = () => { const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  resize(); window.addEventListener('resize', resize);
  let alive = true, raf = 0, appear = 0;
  const tick = (t) => {
    if (!alive) return;
    let sp = 0;
    if (section) { const r = section.getBoundingClientRect(); const vh = window.innerHeight || 800; sp = Math.max(-1, Math.min(1, (vh * 0.5 - (r.top + r.height / 2)) / vh)); }
    appear += (1 - appear) * 0.05;
    tex.offset.y = -(t / 1000) * 0.12 - sp * 0.9;
    grp.rotation.y = Math.sin(t / 2600) * 0.45 + sp * 1.3;
    grp.rotation.x = 0.05 + sp * 0.08;
    grp.rotation.z = -0.04;
    grp.position.y = Math.sin(t / 1500) * 0.05 - sp * 0.2;
    el.style.opacity = String(appear);
    renderer.render(scene, cam);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', resize); renderer.dispose(); tex.dispose(); if (el.parentNode) el.parentNode.removeChild(el); };
}

  var cv = $('canvas[aria-label="Poste de barbero en 3D"]');
  if (cv && window.PosteViewer) { try { mountPoste(cv, cv.closest('section')); } catch (e) { if (window.console) console.error('poste3d', e); } }

  /* ---------- textos gigantes con parallax ---------- */
  (function () {
    var els = $$('[data-giant]'), ticking = false;
    if (!els.length) return;
    function upd() {
      ticking = false;
      var vh = window.innerHeight || 800;
      els.forEach(function (el) {
        var host = el.parentElement, r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh, dir = parseFloat(el.getAttribute('data-giant')) || 1;
        el.style.transform = 'translate3d(' + (-p * 520 * dir - (dir < 0 ? 0 : 300)).toFixed(1) + 'px,0,0)';
      });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener('resize', upd); upd();
  })();

  /* ---------- Tito, la mascota que guia ---------- */
  (function () {
    var btn = $('#titoBtn'), bub = $('#titoBub'), txt = $('#titoTxt'), lnk = $('#titoLink'), x = $('#titoX');
    if (!btn) return;
    var tips = {
      inicio: ['\u00a1Hola! Soy Tito. Te ayudo a sacar tu turno en menos de un minuto.', 'Reservar ahora', '#reservar'],
      servicios: ['Toc\u00e1 un servicio y te lo dejo cargado en la reserva.', '', ''],
      barberia: ['Un solo barbero, sin apuros: cada corte es a tu medida.', '', ''],
      trabajos: ['Mir\u00e1 lo que hacemos. \u00bfTe copa alguno?', 'Quiero un turno', '#reservar'],
      reservar: ['Complet\u00e1 los pasos y te armo el mensaje por WhatsApp.', '', ''],
      contacto: ['\u00bfDudas? Escribinos por WhatsApp y te respondemos.', 'Sacar turno', '#reservar']
    };
    var ids = ['inicio', 'servicios', 'barberia', 'trabajos', 'reservar', 'contacto'];
    var current = '', hideT = 0, muted = false;
    var phone = function () { return window.innerWidth <= 820; };
    if (phone()) btn.setAttribute('aria-label', 'Ir a reservar turno');
    function show(id, auto) {
      if (phone()) return;
      var t = tips[id]; if (!t) return;
      txt.textContent = t[0];
      if (t[1]) { lnk.textContent = t[1]; lnk.href = t[2]; lnk.hidden = false; } else { lnk.hidden = true; }
      bub.classList.add('on');
      clearTimeout(hideT);
      if (auto) hideT = setTimeout(function () { bub.classList.remove('on'); }, 7000);
    }
    function hide() { bub.classList.remove('on'); clearTimeout(hideT); }
    btn.addEventListener('click', function () { if (phone()) { var r = document.getElementById('reservar'); if (r) window.scrollTo({ top: r.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' }); return; } if (bub.classList.contains('on')) { hide(); } else { muted = false; show(current || 'inicio', false); } });
    x.addEventListener('click', function () { hide(); muted = true; });
    lnk.addEventListener('click', hide);
    var tick = false;
    function check() {
      tick = false;
      var mid = (window.innerHeight || 800) * 0.5, found = '';
      ids.forEach(function (id) { var e = document.getElementById(id); if (!e) return; var r = e.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) found = id; });
      if (found && found !== current) { current = found; if (found === 'contacto') hide(); else if (!muted && ids.indexOf(found) > 0) show(found, true); }
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(check); } }, { passive: true });
    setTimeout(function () { current = 'inicio'; if (!muted && window.innerWidth > 820) show('inicio', true); }, 2200);
    /* celular: el boton se esconde mientras se hace scroll y en la zona de reservas, para no tapar nada */
    (function () {
      var box = $('#tito'); if (!box || !phone()) return;
      var idle = 0, res = document.getElementById('reservar');
      function inRes() { if (!res) return false; var r = res.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; }
      function upd() { box.classList.toggle('away', inRes()); }
      window.addEventListener('scroll', function () {
        box.classList.add('away'); clearTimeout(idle);
        idle = setTimeout(upd, 700);
      }, { passive: true });
      upd();
    })();
  })();

  /* ---------- precarga de videos: se bajan enteros para que el scrub no dependa de la red ---------- */
  $$('video[data-src]').forEach(function (v) {
    var url = v.getAttribute('data-src');
    if (window.innerWidth <= 820) url = url.replace('.mp4', '-m.mp4');
    var useBlob = window.fetch && window.URL && URL.createObjectURL;
    if (!useBlob) { v.src = url; return; }
    fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then(function (b) { v.src = URL.createObjectURL(b); v.load(); })
      .catch(function () { v.src = url; });
  });

  /* ---------- scroll suave con inercia (solo mouse/trackpad; en celular se usa el scroll nativo) ---------- */
  (function () {
    if (!window.matchMedia || !matchMedia('(pointer:fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var root = document.documentElement;
    var target = window.scrollY, cur = window.scrollY, running = false, last = 0, own = false;
    var max = function () { return Math.max(0, root.scrollHeight - window.innerHeight); };
    function loop(t) {
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      var k = 1 - Math.exp(-dt / 0.075);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < 0.4) { cur = target; running = false; }
      own = true; window.scrollTo({ top: cur, behavior: 'instant' }); own = false;
      if (running) requestAnimationFrame(loop);
    }
    function start() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); } }
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.defaultPrevented) return;
      var dy = e.deltaY; if (e.deltaMode === 1) dy *= 32; else if (e.deltaMode === 2) dy *= window.innerHeight;
      if (!dy) return;
      e.preventDefault();
      if (!running) { target = window.scrollY; cur = window.scrollY; }
      target = Math.max(0, Math.min(max(), target + dy));
      start();
    }, { passive: false });
    // si el scroll cambia por otra causa (teclado, anclas, barra), nos sincronizamos
    window.addEventListener('scroll', function () { if (!own && !running) { target = cur = window.scrollY; } }, { passive: true });
    window.addEventListener('resize', function () { target = Math.min(target, max()); });
    root.style.scrollBehavior = 'auto';
    // anclas internas: deslizamiento propio
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
      var id = a.getAttribute('href').slice(1); var el = id && document.getElementById(id); if (!el) return;
      e.preventDefault();
      var nav = 72; target = Math.max(0, Math.min(max(), el.getBoundingClientRect().top + window.scrollY - nav + 1));
      cur = window.scrollY; start();
    });
  })();
})();

// Entrada escalonada al hacer scroll (fallback para navegadores sin scroll-driven animations, p. ej. iPhone)
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var native = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var els = [];
  function tag(list, step) {
    list.forEach(function (el, i) { if (!el.classList.contains('rv')) el.classList.add('rv'); el.style.setProperty('--d', ((i % 4) * (step || 0.08)) + 's'); els.push(el); });
  }
  tag([].slice.call(document.querySelectorAll('#trabajos .tile')));
  tag([].slice.call(document.querySelectorAll('.faq details')), 0.06);
  tag([].slice.call(document.querySelectorAll('#contacto .fcta, #contacto .btnp')), 0.12);
  tag([].slice.call(document.querySelectorAll('#contacto .sec2 > div:nth-child(2) > div')), 0.1);
  tag([].slice.call(document.querySelectorAll('#barberia div.disp')).filter(function (d) { return d.style.fontSize === '28px'; }).map(function (d) { return d.parentElement.parentElement; }), 0.1);
  if (native || !('IntersectionObserver' in window)) return;
  var all = [].slice.call(document.querySelectorAll('.rv'));
  all.forEach(function (el) { el.classList.add('rvh'); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  all.forEach(function (el) { io.observe(el); });
})();
