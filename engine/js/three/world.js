/* 3D 渲染器（替换原作的 2D 画布渲染器，接口保持一致：setBg / show / hide / speak / setTrial ...）
 * 镜头导演：
 *   对话 —— 律站在镜头前，对话对象站在面前；谁说话就切到「过肩镜头」，律说话时切「反打」，
 *           旁白 / 心声时拉成双人中景，没有人时缓慢环视场景（建立镜头）。
 *   审判 —— 全员站在环形证言台（第二部：围炉而坐）；镜头绕圆心转向发言者，判官坐在高处。
 *   搜查 / 小游戏 —— 镜头交给 explore.js / games.js 控制（R.setMode）。
 * 画风：voxel（第一部）低分辨率渲染再最近邻放大，保留像素颗粒感；hd（第二部）高分辨率 + 抗锯齿。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3, C3 = DM.Char3D, Sets = DM.Sets;
  var Core = DM.Core, St = DM.State;
  var R = DM.Render = {};
  var GM = DM.GAME;

  var renderer, scene, camera, hemi, sun, root, cv, cfg = {}, voxel = true;
  var setGroup, stageGroup, hallGroup, weatherObj = null, fx = {};
  var dirty = true, lastT = 0, lastDraw = 0;
  var v = {
    bgId: null, variant: null, set: null, filter: 'none', weather: 'none', flashback: false, dim: 0,
    trial: false, speaker: null, speaking: null, stage: [], sprites: [], mode: 'scene',
    shotKey: '', drift: 0
  };
  R.view = v;
  R.k = 0.5;
  var tickers = [];
  R.addTicker = function (fn) { tickers.push(fn); return fn; };
  R.removeTicker = function (fn) { var i = tickers.indexOf(fn); if (i >= 0) tickers.splice(i, 1); };

  // ---------- 初始化 ----------
  R.init = function (canvas) {
    cv = canvas;
    voxel = K.voxel();
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: !voxel, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = voxel ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
    if (!voxel) { renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; }
    scene = new THREE.Scene();
    scene.background = new THREE.Color('#000');
    camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.08, 400);
    camera.position.set(0, 1.8, 6); camera.lookAt(0, 1.4, 0);
    hemi = new THREE.HemisphereLight('#c8b8b0', '#302428', 0.6); scene.add(hemi);
    sun = new THREE.DirectionalLight('#ffe0c0', 0.7); sun.position.set(4, 9, 6); sun.castShadow = true;
    sun.shadow.camera.left = -12; sun.shadow.camera.right = 12; sun.shadow.camera.top = 12; sun.shadow.camera.bottom = -12; sun.shadow.camera.far = 40;
    sun.shadow.bias = -0.0015; sun.shadow.normalBias = 0.03;
    scene.add(sun); scene.add(sun.target);
    root = new THREE.Group(); scene.add(root);
    setGroup = new THREE.Group(); root.add(setGroup);
    stageGroup = new THREE.Group(); root.add(stageGroup);
    // 叠加层：色调、暗角、压暗
    var host = cv.parentNode;
    fx.box = document.createElement('div'); fx.box.id = 'fx3d';
    fx.tint = mk('fx-tint'); fx.vig = mk('fx-vig'); fx.grain = mk('fx-grain'); fx.dim = mk('fx-dim');
    host.insertBefore(fx.box, cv.nextSibling);
    function mk(cls) { var d = document.createElement('div'); d.className = cls; fx.box.appendChild(d); return d; }
    R.configure();
    R.three = { renderer: renderer, scene: scene, camera: camera, root: root };
  };
  R.markDirty = function () { dirty = true; };

  // ---------- 画质 ----------
  R.configure = function () {
    cfg = St.gfx();
    var h;
    if (voxel) h = { 540: 270, 720: 360, 1080: 432, 1440: 540, 2160: 540 }[cfg.res] || (cfg.res === 'auto' ? Math.min(540, Math.max(270, Math.round(Core.stagePixelHeight() / 3))) : 360);
    else {
      h = cfg.res === 'auto' ? Core.stagePixelHeight() : +cfg.res;
      h = Core.clamp(h || 720, 360, Math.min(cfg.cap || 1440, 1440));
    }
    var w = Math.round(h * 16 / 9);
    renderer.setPixelRatio(1);
    renderer.setSize(w, h, false);
    R.k = w / 1920;
    renderer.shadowMap.enabled = cfg.light > 0;
    var ms = cfg.light >= 2 ? (voxel ? 1024 : 2048) : 512;
    if (sun.shadow.mapSize.x !== ms) { sun.shadow.mapSize.set(ms, ms); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
    document.body.classList.toggle('pixel', voxel);
    document.body.classList.toggle('hd', !voxel);
    fx.vig.style.opacity = cfg.post > 0 ? 1 : 0.5;
    fx.grain.style.display = cfg.post >= 2 ? 'block' : 'none';
    if (v.weather) makeWeather(v.weather);
    scene.traverse(function (o) { if (o.material && o.material.needsUpdate !== undefined) o.material.needsUpdate = true; });
    dirty = true;
  };
  var resizeT = null;
  R.onResize = function () {
    if (cfg.res !== 'auto') { dirty = true; return; }
    clearTimeout(resizeT); resizeT = setTimeout(R.configure, 300);
  };
  R.size = function () { var s = new THREE.Vector2(); renderer.getSize(s); return { w: s.x, h: s.y }; };

  // ---------- 场景 ----------
  R.bgReady = function () { return true; };
  R.prefetch = function () {};
  R.set = function () { return v.set; };
  // 场景状态钩子：DM.SETS3D[id].state(ctx) 可返回一个 3D 专用变体名（剧本只写了 @bg id 时用），
  // 用于原作没有画成变体、但剧本写明的现场状态（例如案发现场、某物被拿走之后）。
  R.stateCtx = function () {
    var s = St.s || {}, prog = s.prog, label = null, best = -1;
    var p = prog && DM.Interp && DM.Interp.progs && DM.Interp.progs[prog];
    if (p && p.labels) for (var k in p.labels) if (p.labels[k] <= (s.ip || 0) && p.labels[k] > best) { best = p.labels[k]; label = k; }
    return { s: s, ch: chIdx(), chapter: s.chapter, flags: s.flags || {}, caption: s.caption || '', prog: prog, label: label, ip: s.ip || 0, trial: !!s.trial };
  };
  R.setBg = function (id, variant) {
    id = id || 'black';
    var cfg3 = DM.SETS3D && DM.SETS3D[id];
    if (!variant && cfg3 && cfg3.state) { try { variant = cfg3.state(R.stateCtx()) || null; } catch (e) { console.warn('set state', id, e); } }
    if (v.bgId === id && (v.variant || '') === (variant || '') && v.set) return;
    v.bgId = id; v.variant = variant || null;
    if (v.mode === 'title' && id !== (GM.titleBg || 'title')) v.mode = 'scene';
    if (v.set) Sets.dispose(v.set);
    v.set = (id === GM.trialBg && R.hallSet) ? R.hallSet(false) : Sets.build(id, variant);
    setGroup.add(v.set.group);
    applyEnv();
    placeStage(true);
    v.shotKey = ''; v.drift = Math.random() * 6;
    snapCam = true;
    dirty = true;
  };
  function applyEnv() {
    var s = v.set; if (!s) return;
    scene.background = new THREE.Color(s.bg || '#000');
    var f = s.fog;
    if (v.weather === 'fog') scene.fog = new THREE.FogExp2(s.outdoor ? (v.mode === 'title' ? (f ? f[0] : '#1a2030') : '#8a909a') : (s.bg || '#000'), v.mode === 'title' ? 0.022 : s.outdoor ? 0.06 : 0.05);
    else if (v.weather === 'blizzard') scene.fog = new THREE.FogExp2('#c8d0dc', 0.07);
    else if (v.weather === 'snow' && s.outdoor) scene.fog = new THREE.Fog(f ? f[0] : '#9aa4b0', 10, 45);
    else if (v.weather === 'rain' && s.outdoor) scene.fog = new THREE.Fog('#2a3038', 8, 40);
    else scene.fog = f ? new THREE.Fog(f[0], f[1], f[2]) : null;
    if (scene.fog && v.weather === 'blizzard') scene.background = new THREE.Color('#c8d0dc');
    else if (scene.fog && v.weather === 'fog' && s.outdoor && v.mode !== 'title') scene.background = new THREE.Color('#8a909a');
    applyLight();
  }
  var FILTERS = {
    none: { h: 1, s: 1, lamp: 1 },
    night: { h: 0.42, s: 0.3, sunC: '#7a90c8', hemiC: '#7080b0', lamp: 1.1, win: 0.3, tint: 'rgba(30,50,110,0.22)' },
    dark: { h: 0.18, s: 0.08, lamp: 0.9, win: 0.1, tint: 'rgba(0,0,15,0.38)' },
    red: { h: 0.55, s: 0.5, hemiC: '#ff5050', sunC: '#ff6060', lamp: 1, tint: 'rgba(170,0,20,0.28)' },
    dusk: { h: 0.85, s: 0.9, sunC: '#ff9a55', hemiC: '#e0a080', lamp: 1, tint: 'rgba(210,100,40,0.14)' },
    cold: { h: 0.9, s: 0.8, sunC: '#b0d0ff', hemiC: '#a0c0f0', lamp: 0.9, tint: 'rgba(70,130,220,0.16)' }
  };
  function applyLight() {
    var s = v.set; if (!s) return;
    var F = FILTERS[v.filter] || FILTERS.none;
    hemi.color.set(F.hemiC ? K.mix(s.hemi.sky, F.hemiC, 0.6) : s.hemi.sky);
    hemi.groundColor.set(s.hemi.ground);
    hemi.intensity = s.hemi.i * F.h * (voxel ? 1.15 : 1);
    sun.color.set(F.sunC ? K.mix(s.sun.color, F.sunC, 0.7) : s.sun.color);
    sun.intensity = s.sun.i * F.s * (voxel ? 1.1 : 1.3);
    sun.position.set(s.sun.pos[0], s.sun.pos[1], s.sun.pos[2]);
    (s.lights || []).forEach(function (L) { L.mul = L.window ? (F.win == null ? 1 : F.win) : F.lamp; });
    fx.tint.style.background = F.tint || 'transparent';
    dirty = true;
  }
  R.setFilter = function (f) { v.filter = f || 'none'; applyLight(); };
  R.setWeather = function (w) { w = w || 'none'; if (w === v.weather && weatherObj) return; v.weather = w; makeWeather(w); applyEnv(); };
  R.setFlashback = function (on) {
    v.flashback = !!on;
    cv.style.filter = on ? 'sepia(.78) saturate(.8) contrast(.96) brightness(.96)' : '';
    fx.box.classList.toggle('flashback', !!on);
    placeStage(false);
    dirty = true;
  };
  R.setDim = function (d) { v.dim = d; fx.dim.style.opacity = d || 0; dirty = true; };

  // ---------- 天气粒子 ----------
  function makeWeather(w) {
    if (weatherObj) { scene.remove(weatherObj.obj); weatherObj.obj.geometry.dispose(); weatherObj.obj.material.dispose(); weatherObj = null; }
    if (!w || w === 'none') return;
    var q = cfg.particles == null ? 1 : cfg.particles;
    var base = { rain: 900, snow: 700, blizzard: 1600, embers: 160, fog: 120 }[w] || 0;
    var n = Math.round(base * [0.35, 0.7, 1][q]);
    if (!n) return;
    var seg = w === 'rain' || w === 'blizzard';
    var pos = new Float32Array(n * (seg ? 6 : 3)), vel = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
    for (var i = 0; i < n; i++) seed(i, true);
    function seed(i, any) {
      var x = (Math.random() - 0.5) * 24, y = any ? Math.random() * 10 : (w === 'embers' ? -0.5 : 10), z = (Math.random() - 0.5) * 24;
      var vx = 0, vy = 0, vz = 0;
      if (w === 'rain') { vy = -14 - Math.random() * 4; vx = -1.5; }
      else if (w === 'snow') { vy = -0.7 - Math.random() * 0.6; vx = 0.2; }
      else if (w === 'blizzard') { vy = -2 - Math.random() * 2; vx = -6 - Math.random() * 4; }
      else if (w === 'embers') { vy = 0.6 + Math.random() * 0.8; vx = (Math.random() - 0.5) * 0.4; }
      else if (w === 'fog') { vy = 0; vx = 0.25 + Math.random() * 0.2; y = Math.random() * 2.5; }
      vel[i * 3] = vx; vel[i * 3 + 1] = vy; vel[i * 3 + 2] = vz;
      if (seg) { pos[i * 6] = x; pos[i * 6 + 1] = y; pos[i * 6 + 2] = z; pos[i * 6 + 3] = x - vx * 0.03; pos[i * 6 + 4] = y - vy * 0.03; pos[i * 6 + 5] = z; }
      else { pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; }
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var obj, mat;
    if (seg) { mat = new THREE.LineBasicMaterial({ color: w === 'rain' ? '#9ab0c8' : '#f4f8ff', transparent: true, opacity: w === 'rain' ? 0.45 : 0.8, fog: false }); obj = new THREE.LineSegments(geo, mat); }
    else {
      var sz = { snow: voxel ? 0.09 : 0.06, embers: 0.07, fog: 2.6 }[w];
      mat = new THREE.PointsMaterial({ color: { snow: '#ffffff', embers: '#ff8a30', fog: '#b8bcc8' }[w], size: sz, transparent: true, opacity: w === 'fog' ? 0.07 : 0.9, depthWrite: false, sizeAttenuation: true, fog: w !== 'embers', blending: w === 'embers' ? THREE.AdditiveBlending : THREE.NormalBlending });
      if (w === 'fog') mat.map = fogSprite();
      obj = new THREE.Points(geo, mat);
    }
    obj.frustumCulled = false;
    scene.add(obj);
    weatherObj = { obj: obj, pos: pos, vel: vel, n: n, seg: seg, w: w, seed: seed };
  }
  var fogTex = null;
  function fogSprite() {
    if (fogTex) return fogTex;
    var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d');
    var gr = g.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return (fogTex = new THREE.CanvasTexture(c));
  }
  function stepWeather(dt, t) {
    if (!weatherObj) return;
    var W = weatherObj, p = W.pos, vel = W.vel, cx = camera.position.x, cz = camera.position.z;
    var inside = v.set && !v.set.outdoor && v.mode !== 'title';
    W.obj.visible = !inside || W.w === 'embers' || W.w === 'fog';
    if (!W.obj.visible) return;
    for (var i = 0; i < W.n; i++) {
      var o = W.seg ? i * 6 : i * 3, vx = vel[i * 3], vy = vel[i * 3 + 1];
      if (W.w === 'snow') vx = 0.25 + Math.sin(t * 0.8 + i) * 0.3;
      p[o] += vx * dt; p[o + 1] += vy * dt;
      if (W.seg) { p[o + 3] += vx * dt; p[o + 4] += vy * dt; }
      var y = p[o + 1];
      var dx = p[o] - cx, dz = p[o + 2] - cz;
      if (y < -0.2 || y > 10 || dx > 13 || dx < -13 || dz > 13 || dz < -13) {
        var nx = cx + (Math.random() - 0.5) * 24, nz = cz + (Math.random() - 0.5) * 24, ny = W.w === 'embers' ? 0 : (W.w === 'fog' ? Math.random() * 2.5 : 8 + Math.random() * 2);
        if (W.w === 'blizzard') nx = cx + 12;
        p[o] = nx; p[o + 1] = ny; p[o + 2] = nz;
        if (W.seg) { p[o + 3] = nx - vx * 0.03; p[o + 4] = ny - vy * 0.03; p[o + 5] = nz; }
      }
    }
    W.obj.geometry.attributes.position.needsUpdate = true;
  }

  // ---------- 舞台（对话中的人物） ----------
  function find(id) { for (var i = 0; i < v.stage.length; i++) if (v.stage[i].id === id) return v.stage[i]; return null; }
  R.show = function (id, expr, pos) {
    pos = pos || 'C';
    if (!DM.CHARS[id]) return;
    var s = find(id);
    if (s) { if (expr) { s.expr = expr; } if (s.pos !== pos) { s.pos = pos; s.moving = true; } applyExpr(s); dirty = true; return; }
    for (var i = v.stage.length - 1; i >= 0; i--) if (v.stage[i].pos === pos) dropActor(v.stage.splice(i, 1)[0]);
    s = { id: id, expr: expr || 'normal', pos: pos, actor: C3.get(id), enter: 0 };
    v.stage.push(s);
    stageGroup.add(s.actor.root);
    s.actor.root.visible = true;
    applyExpr(s);
    placeStage(false, s);
    dirty = true;
  };
  function applyExpr(s) {
    var e = s.expr || 'normal';
    s.actor.setExpr(e);
    var pose = { angry: 'point', think: 'think', surprise: 'surprise', shock: 'shock', sad: 'sad', smile: 'smile', dark: 'dark' }[e] || 'normal';
    if (e === 'angry' && (C3.hash || K.hash)(s.id) % 2) pose = 'angry';
    s.actor.setPose(pose);
  }
  function dropActor(s) { if (s && s.actor && s.actor.root.parent === stageGroup) stageGroup.remove(s.actor.root); }
  R.hide = function (id) {
    for (var i = v.stage.length - 1; i >= 0; i--) if (v.stage[i].id === id) dropActor(v.stage.splice(i, 1)[0]);
    if (v.speaking === id) v.speaking = null;
    dirty = true;
  };
  R.clearStage = function () {
    v.stage.forEach(dropActor); v.stage.length = 0; v.speaker = null; v.speaking = null;
    placeStage(false);
    dirty = true;
  };
  R.speak = function (id, expr) {
    v.speaking = id;
    if (v.trial) { R.trialSpeaker(id, expr); return; }
    if (id === 'ritsu') { if (expr && ritsuActor()) ritsuActor().setExpr(expr); dirty = true; return; }
    var s = find(id);
    if (s) { if (expr) { s.expr = expr; applyExpr(s); } dirty = true; return; }
    R.clearStage(); v.speaking = id;
    R.show(id, expr, 'C');
  };
  R.narrate = function () { v.speaking = null; v.thinking = false; dirty = true; };
  R.think = function () { v.speaking = null; v.thinking = true; };
  R.stageSnapshot = function () { return v.stage.map(function (s) { return { id: s.id, expr: s.expr, pos: s.pos }; }); };
  R.actors = function () { return v.stage.map(function (s) { return s.actor; }); };

  var ritsuOn = false;
  function ritsuActor() { return ritsuOn ? C3.get(GM.playerId || 'ritsu') : null; }
  // 放置舞台：对话对象站在律面前（左/中/右），律在镜头前方背对镜头
  function placeStage(reset, only) {
    var set = v.set; if (!set || v.trial || v.mode === 'title') { hideRitsu(); return; }
    var X = set.stageX, z0 = set.stageZ;
    var rid = GM.playerId || 'ritsu';
    var showR = !v.flashback && !set.cfg.empty && !find(rid) && (v.mode === 'scene');
    if (showR) {
      var ra = C3.get(rid); ritsuOn = true;
      if (ra.root.parent !== stageGroup) stageGroup.add(ra.root);
      var rp = Sets.free(set, 0, z0 + 2.5, 0.35);
      ra.root.position.set(rp.x, 0, rp.z); ra.root.visible = true; ra.setPose('normal');
      ra.lookAt(0, z0 - 2, true);
    } else hideRitsu();
    v.stage.forEach(function (s) {
      if (only && s !== only && !s.moving) return;
      var p = Sets.free(set, X[{ L: 0, C: 1, R: 2 }[s.pos] || 1] || 0, z0, 0.35);
      if (only === s && !reset) { s.actor.root.position.set(p.x + (s.pos === 'R' ? 1.2 : -1.2) * (s.pos === 'C' ? 0 : 1), 0, p.z - 0.8); s.target = p; s.actor.walk = 1; }
      else { s.actor.root.position.set(p.x, 0, p.z); s.target = null; }
      s.moving = false;
      var rr = ritsuActor();
      s.actor.lookAt(rr ? rr.root.position.x : 0, rr ? rr.root.position.z : z0 + 3, true);
    });
  }
  function hideRitsu() {
    var rid = GM.playerId || 'ritsu';
    if (ritsuOn && !find(rid) && v.mode !== 'explore') { var ra = C3.get(rid); if (ra.root.parent === stageGroup) stageGroup.remove(ra.root); }
    ritsuOn = false;
  }

  // ---------- 搜查时的人物 ----------
  R.setSprites = function (list) {
    v.sprites.forEach(function (sp) { if (!find(sp.id) && sp.actor.root.parent === stageGroup) stageGroup.remove(sp.actor.root); });
    v.sprites = [];
    var set = v.set;
    (list || []).forEach(function (it, i) {
      if (!DM.CHARS[it.id] || !set) return;
      var a = C3.get(it.id);
      var X = ((it.x || 240) / 480 - 0.5) * set.W * 0.8;
      var p = Sets.free(set, X, set.stageZ - 0.4 + (i % 2) * 0.7, 0.4);
      a.root.position.set(p.x, 0, p.z); a.root.visible = true;
      a.setExpr('normal'); a.setPose('normal');
      a.lookAt(p.x * 0.6, set.zf, true);
      stageGroup.add(a.root);
      v.sprites.push({ id: it.id, actor: a, x: p.x, z: p.z });
      set.colliders.push({ x0: p.x - 0.3, x1: p.x + 0.3, z0: p.z - 0.3, z1: p.z + 0.3, person: it.id, tmp: true });
    });
    if (set && !(list && list.length)) set.colliders = set.colliders.filter(function (c) { return !c.tmp; });
    dirty = true;
  };
  R.sprites = function () { return v.sprites; };

  // ---------- 模式与镜头 ----------
  R.setMode = function (m) {
    v.mode = m || 'scene';
    if (m === 'scene') placeStage(false);
    if (m === 'title') hideRitsu();
    snapCam = true;
  };
  var camPos = new THREE.Vector3(0, 1.8, 6), camLook = new THREE.Vector3(0, 1.4, 0), wantPos = new THREE.Vector3(), wantLook = new THREE.Vector3();
  var camFov = 48, wantFov = 48, snapCam = true, camSpeed = 4;
  R.cam = {
    set: function (p, l, fov) { camPos.copy(p); camLook.copy(l); wantPos.copy(p); wantLook.copy(l); if (fov) camFov = wantFov = fov; snapCam = false; manual = true; },
    to: function (p, l, fov, speed) { wantPos.copy(p); wantLook.copy(l); if (fov) wantFov = fov; camSpeed = speed || 4; manual = true; },
    release: function () { manual = false; },
    pos: camPos, look: camLook, camera: function () { return camera; }
  };
  var manual = false;
  var tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), tmpC = new THREE.Vector3();

  function director(t) {
    if (manual && (v.mode === 'explore' || v.mode === 'game')) return;
    var set = v.set; if (!set) return;
    if (v.trial) { trialDirector(t); return; }
    if (v.mode === 'title') {
      var tc = set.cfg.titleCam || { r: 9, y: 3.2, look: [0, 2.6, -6] };
      var a = t * 0.04;
      wantPos.set(Math.sin(a) * 2.5, tc.y, (tc.z || 6) + Math.cos(a) * 0.6); wantLook.set(tc.look[0], tc.look[1], tc.look[2]); wantFov = 46; camSpeed = 1.5; return;
    }
    if (set.cfg.empty) { wantPos.set(0, 1.6, 4); wantLook.set(0, 1.6, 0); return; }
    var sp = v.speaking ? find(v.speaking) : null, rr = ritsuActor(), z0 = set.stageZ;
    var rid = GM.playerId || 'ritsu';
    camSpeed = 3.2;
    if (sp && rr) { // 过肩镜头
      sp.actor.headWorld(tmpA); rr.headWorld(tmpB);
      tmpC.subVectors(tmpA, tmpB).setY(0).normalize();
      var side = sp.pos === 'L' ? 1 : -1;
      wantPos.set(tmpB.x - tmpC.x * 1.05 - tmpC.z * 0.62 * side, tmpB.y + 0.16, tmpB.z - tmpC.z * 1.05 + tmpC.x * 0.62 * side);
      wantLook.set(tmpA.x, tmpA.y - 0.08, tmpA.z); wantFov = 36;
      rr.lookAt(tmpA.x, tmpA.z, false);
    } else if (v.speaking === rid && rr) { // 反打：律说话
      rr.headWorld(tmpB);
      var lis = v.stage.length ? v.stage[0].actor : null;
      if (lis) { lis.headWorld(tmpA); tmpC.subVectors(tmpB, tmpA).setY(0).normalize(); wantPos.set(tmpA.x - tmpC.x * 0.8 + tmpC.z * 0.45, tmpA.y + 0.1, tmpA.z - tmpC.z * 0.8 - tmpC.x * 0.45); }
      else { wantPos.set(tmpB.x + 0.5, tmpB.y + 0.05, tmpB.z - 1.7); }
      wantLook.set(tmpB.x, tmpB.y - 0.05, tmpB.z); wantFov = 36;
    } else if (sp) { // 没有律（回忆）：正面中景
      sp.actor.headWorld(tmpA);
      var yaw = sp.actor.root.rotation.y;
      wantPos.set(tmpA.x + Math.sin(yaw) * 2.2 + 0.3, tmpA.y + 0.05, tmpA.z + Math.cos(yaw) * 2.2);
      wantLook.set(tmpA.x, tmpA.y - 0.15, tmpA.z); wantFov = 40;
    } else if (v.stage.length) { // 旁白 / 心声：双人中景，慢慢推
      var ax = 0; v.stage.forEach(function (s) { ax += s.actor.root.position.x; }); ax /= v.stage.length;
      var dr = Math.sin(t * 0.15 + v.drift) * 0.4;
      wantPos.set(ax * 0.5 + dr, 1.75, z0 + (rr ? 4.3 : 3.6)); wantLook.set(ax, 1.25, z0 - 0.5); wantFov = 46;
    } else { // 建立镜头：缓慢横移
      var dd = Math.sin(t * 0.09 + v.drift);
      if (set.outdoor) { wantPos.set(dd * 2.2, 2.0, set.zf - 0.8); wantLook.set(dd * 1.2, 1.8, set.zb - 2); }
      else { wantPos.set(dd * set.W * 0.18, 1.85, set.zf - 1.0); wantLook.set(dd * set.W * 0.08, 1.4, set.zb); }
      wantFov = 52;
    }
    // 其他人看向说话者
    v.stage.forEach(function (s) {
      var tgt = v.speaking === rid && rr ? rr.root.position : (sp && s !== sp ? sp.actor.root.position : (rr ? rr.root.position : null));
      if (tgt) s.actor.lookAt(tgt.x, tgt.z, false);
    });
  }

  // ---------- 审判 ----------
  R.setTrial = function (on) {
    on = !!on;
    v.speaker = null; v.speaking = null;
    v.stage.forEach(dropActor); v.stage.length = 0;
    if (on === v.trial && (!on || hallGroup)) { dirty = true; return; }
    v.trial = on;
    if (on) { buildRing(); if (v.set) v.set.group.visible = false; hideRitsu(); trialYaw = Math.PI / 2; }
    else { if (hallGroup) { hallGroup.visible = false; } judgeShow(false, true); if (v.set) v.set.group.visible = true; placeStage(false); applyEnv(); }
    snapCam = true; dirty = true;
  };
  var ring = null, trialYaw = 0, trialYawTo = 0;
  function chIdx() { return Math.max(0, GM.chapters.indexOf(St.s && St.s.chapter)); }
  // GM.fates 沿用 2D 版手账的表：「从第 n 章起显示」。手账要等到下一章才写「死亡」，
  // 但审判时这一章的死者已经不在了（第 n-1 章的寄合 / 审判就是为他开的），所以死亡提前一章；
  // 被关押则发生在审判结束时，从第 n 章起才缺席。
  R.fateOf = function (id) {
    var f = GM.fates && GM.fates[id], ov = GM.fateOverride && GM.fateOverride(id, chIdx());
    if (ov) return ov;
    if (!f) return null;
    var dead = /死/.test(f[1]);
    return chIdx() >= f[0] - (dead ? 1 : 0) ? f[1] : null;
  };
  function buildRing() {
    if (!hallGroup) { hallGroup = new THREE.Group(); root.add(hallGroup); }
    hallGroup.visible = true;
    var key = chIdx() + ':' + (GM.trialStyle || 'hall');
    if (ring && ring.key === key) { ring.seats.forEach(function (s) { if (s.actor) { hallGroup.add(s.actor.root); s.actor.setPose(s.pose); s.actor.setExpr('normal'); s.actor.root.position.copy(s.pos); s.actor.lookAt(0, 0, true); s.actor.root.visible = true; } }); judgeShow(false); applyHallEnv(); return; }
    if (ring) { ring.seats.forEach(function (s) { if (s.actor && s.actor.root.parent) s.actor.root.parent.remove(s.actor.root); }); K.dispose(ring.group); hallGroup.remove(ring.group); }
    ring = R.buildHall(GM.trialStyle || 'hall', true);
    ring.key = key;
    hallGroup.add(ring.group);
    applyHallEnv();
  }
  // 判官 / 白蛾只在说话时以幻影浮现；离开审判时恢复成普通模型（其他场景可能还要用到）
  function judgeShow(on, restore) {
    if (!ring) return;
    ring.seats.forEach(function (s) {
      if (!s.judge || !s.actor) return;
      if (restore) { DM.Hall3D.ghost(s.actor, false); s.actor.root.visible = true; return; }
      DM.Hall3D.ghost(s.actor, true); s.actor.root.visible = !!on;
    });
  }
  function applyHallEnv() {
    var e = ring.env;
    scene.background = new THREE.Color(e.bg); scene.fog = e.fog ? new THREE.Fog(e.fog[0], e.fog[1], e.fog[2]) : null;
    hemi.color.set(e.hemiSky); hemi.groundColor.set(e.hemiGround); hemi.intensity = e.hemi * (voxel ? 1.15 : 1);
    sun.color.set(e.sun); sun.intensity = e.sunI; sun.position.set(2, 12, 4);
    fx.tint.style.background = (FILTERS[v.filter] || {}).tint || 'transparent';
  }
  // 审判厅（也被 setBg('judgment') 当作普通场景使用）
  R.buildHall = function (style, withSeats) {
    var B = DM.Hall3D && DM.Hall3D[style];
    var hall = B ? B(withSeats) : DM.Hall3D.hall(withSeats);
    return hall;
  };
  R.hallSet = function () {
    var h = R.buildHall(GM.trialStyle || 'hall', false);
    var e = h.env;
    return {
      id: GM.trialBg, group: h.group, kind: 'indoor', W: h.W || 14, H: 6, zb: h.zb || -8, zf: h.zf || 7, anchors: h.anchors || {}, lights: h.lights || [], colliders: h.colliders || [],
      spinners: [], waves: [], stageZ: h.stageZ || 2.2, stageX: [-1.8, 0, 1.8], bounds: h.bounds || { x0: -7, x1: 7, z0: -6, z1: 6.5 }, spawn: h.spawn || { x: 0, z: 5 },
      bg: e.bg, fog: e.fog, hemi: { sky: e.hemiSky, ground: e.hemiGround, i: e.hemi }, sun: { color: e.sun, i: e.sunI, pos: [2, 12, 4] }, outdoor: false, cfg: { titleCam: null }
    };
  };
  R.seatOf = function (id) {
    if (!ring) return null;
    for (var i = 0; i < ring.seats.length; i++) if (ring.seats[i].id === id) return ring.seats[i];
    return null;
  };
  R.ring = function () { return ring; };
  R.trialSpeaker = function (id, expr) {
    v.speaker = { id: id, expr: expr || 'normal' }; v.speakerT = 0;
    var s = R.seatOf(id);
    if (v.trial) judgeShow(!!(s && s.judge));
    if (s && s.actor) { s.actor.setExpr(expr || 'normal'); var pose = { angry: 'point', think: 'think', surprise: 'surprise', shock: 'shock', sad: 'sad' }[expr] || s.pose; s.actor.setPose(pose === 'normal' ? s.pose : pose); }
    if (s) trialYawTo = s.ang;
    dirty = true;
  };
  function trialDirector(t) {
    if (!ring) return;
    camSpeed = 3.0;
    var sp = v.speaker && R.seatOf(v.speaker.id);
    var C = ring.center;
    ring.seats.forEach(function (s) { if (s.actor) { s.actor.talking = false; if (sp && s !== sp && sp.actor) s.actor.lookAt(sp.pos.x, sp.pos.z, false); else s.actor.lookAt(C.x, C.z, false); } });
    if (sp && sp.judge) {
      sp.actor.headWorld(tmpA);
      wantPos.set(tmpA.x * 0.5, tmpA.y - 0.8, tmpA.z + 4.2); wantLook.set(tmpA.x, tmpA.y - 0.1, tmpA.z); wantFov = 40;
      return;
    }
    if (sp && sp.actor) {
      // 镜头沿圆周转动：位于说话者对面略过圆心
      var d = trialYawTo - trialYaw; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      trialYaw += d * Math.min(1, dt * 3.5);
      sp.actor.headWorld(tmpA);
      // 镜头在圆心与发言者之间，沿圆周随发言者转动（背景是发言者身后的大厅）
      var Rs = Math.hypot(sp.pos.x - C.x, sp.pos.z - C.z), r = Rs - Math.min(ring.camDist || 3.0, Rs * 0.8);
      wantPos.set(C.x + Math.cos(trialYaw) * r, tmpA.y + (ring.camUp || 0.25), C.z + Math.sin(trialYaw) * r);
      wantLook.set(tmpA.x, tmpA.y - 0.08, tmpA.z); wantFov = 30 + Math.max(0, 1 - (v.speakerT || 0)) * 10;
      v.speakerT = Math.min(1, (v.speakerT || 0) + dt * 2);
      snapCam = false; camPos.copy(wantPos); camLook.lerp(wantLook, Math.min(1, dt * 8));
      return;
    }
    var a = t * 0.05;
    wantPos.set(Math.sin(a) * 2, ring.wideY || 6.5, (ring.wideZ || 8.5)); wantLook.set(0, 0.8, -1); wantFov = 50;
  }

  // ---------- 投影与拾取 ----------
  var tmpV = new THREE.Vector3();
  R.project = function (p, out) {
    out = out || {};
    tmpV.copy(p).project(camera);
    out.x = (tmpV.x + 1) / 2 * Core.W; out.y = (1 - tmpV.y) / 2 * Core.H; out.z = tmpV.z; out.vis = tmpV.z < 1 && tmpV.z > -1;
    return out;
  };
  // 把 DOM 元素（宽 w、高 h，transform-origin 0 0）贴到 3D 四边形上：返回 CSS matrix3d
  R.quadCSS = function (corners, w, h) {
    var p = [], ok = true;
    for (var i = 0; i < 4; i++) { var q = R.project(corners[i]); if (!q.vis) ok = false; p.push(q.x, q.y); }
    if (!ok) return null;
    var x0 = p[0], y0 = p[1], x1 = p[2], y1 = p[3], x2 = p[4], y2 = p[5], x3 = p[6], y3 = p[7];
    var dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    var a, b, c, d, e, f, g, hh;
    if (Math.abs(dx3) < 1e-6 && Math.abs(dy3) < 1e-6) { a = x1 - x0; b = x3 - x0; c = x0; d = y1 - y0; e = y3 - y0; f = y0; g = 0; hh = 0; }
    else {
      var det = dx1 * dy2 - dx2 * dy1; if (Math.abs(det) < 1e-9) return null;
      g = (dx3 * dy2 - dx2 * dy3) / det; hh = (dx1 * dy3 - dx3 * dy1) / det;
      a = x1 - x0 + g * x1; b = x3 - x0 + hh * x3; c = x0; d = y1 - y0 + g * y1; e = y3 - y0 + hh * y3; f = y0;
    }
    return 'matrix3d(' + [a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, c, f, 0, 1].map(function (n) { return +n.toFixed(6); }).join(',') + ')';
  };
  // 以中心点、朝向、宽高生成四个角（左上、右上、右下、左下）
  R.quadCorners = function (center, w, h, yaw, pitch) {
    var right = new THREE.Vector3(Math.cos(yaw || 0), 0, -Math.sin(yaw || 0)), up = new THREE.Vector3(0, 1, 0);
    if (pitch) up.applyAxisAngle(right, pitch);
    var hw = w / 2, hh = h / 2;
    return [
      center.clone().addScaledVector(right, -hw).addScaledVector(up, hh), center.clone().addScaledVector(right, hw).addScaledVector(up, hh),
      center.clone().addScaledVector(right, hw).addScaledVector(up, -hh), center.clone().addScaledVector(right, -hw).addScaledVector(up, -hh)
    ];
  };
  var ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  R.raycast = function (lx, ly, objs) {
    ndc.set(lx / Core.W * 2 - 1, -(ly / Core.H) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(objs, true);
  };
  R.rayGround = function (lx, ly, y) {
    ndc.set(lx / Core.W * 2 - 1, -(ly / Core.H) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    var o = ray.ray.origin, d = ray.ray.direction; if (Math.abs(d.y) < 1e-4) return null;
    var t = ((y || 0) - o.y) / d.y; if (t < 0) return null;
    return new THREE.Vector3(o.x + d.x * t, y || 0, o.z + d.z * t);
  };
  R.addOverlay = function (obj) { root.add(obj); return obj; };
  R.removeOverlay = function (obj) { if (obj && obj.parent) obj.parent.remove(obj); };

  // ---------- 离屏渲染（缩略图 / 证物图标） ----------
  var rt = null, thumbScene = null;
  R.renderThumb = function (obj, w, h, setup) {
    setup = setup || {};
    if (!thumbScene) {
      thumbScene = new THREE.Scene();
      thumbScene.add(new THREE.HemisphereLight('#ffffff', '#404050', 1.1));
      var dl = new THREE.DirectionalLight('#ffffff', 1.2); dl.position.set(2, 3, 4); thumbScene.add(dl);
    }
    if (!rt || rt.width !== w || rt.height !== h) { if (rt) rt.dispose(); rt = new THREE.WebGLRenderTarget(w, h, { colorSpace: THREE.SRGBColorSpace }); rt.texture.colorSpace = THREE.SRGBColorSpace; }
    var cam = new THREE.PerspectiveCamera(setup.fov || 30, w / h, 0.05, 50);
    cam.position.copy(setup.pos || new THREE.Vector3(0, 0, 3)); cam.lookAt(setup.look || new THREE.Vector3(0, 0, 0));
    thumbScene.background = setup.bg ? new THREE.Color(setup.bg) : null;
    var prevParent = obj.parent; thumbScene.add(obj);
    var prevTarget = renderer.getRenderTarget(), prevSM = renderer.shadowMap.enabled;
    renderer.shadowMap.enabled = false;
    renderer.setRenderTarget(rt);
    renderer.setClearColor(0x000000, setup.bg ? 1 : 0);
    renderer.clear();
    renderer.render(thumbScene, cam);
    var buf = new Uint8Array(w * h * 4);
    renderer.readRenderTargetPixels(rt, 0, 0, w, h, buf);
    renderer.setRenderTarget(prevTarget);
    renderer.shadowMap.enabled = prevSM;
    renderer.setClearColor(0x000000, 1);
    thumbScene.remove(obj); if (prevParent) prevParent.add(obj);
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var g = c.getContext('2d'), id = g.createImageData(w, h);
    for (var y = 0; y < h; y++) id.data.set(buf.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
    g.putImageData(id, 0, 0);
    return c;
  };

  // ---------- 主循环 ----------
  var dt = 0.016;
  R.tick = function (now, idle) {
    var t = now / 1000;
    dt = lastT ? Math.min(0.1, t - lastT) : 0.016; lastT = t;
    var minGap = cfg.fps === 30 ? 1 / 31 : 0;
    if (t - lastDraw < minGap) return;
    lastDraw = t;
    for (var i = 0; i < tickers.length; i++) tickers[i](dt, t);
    var talking = v.speaking && !idle;
    v.stage.forEach(function (s) {
      s.actor.talking = talking && v.speaking === s.id;
      if (s.target) {
        var p = s.actor.root.position, dx = s.target.x - p.x, dz = s.target.z - p.z, dd = Math.hypot(dx, dz);
        if (dd < 0.05) { s.target = null; s.actor.walk = 0; var rr = ritsuActor(); s.actor.lookAt(rr ? rr.root.position.x : 0, rr ? rr.root.position.z : 4, false); }
        else { var sp = Math.min(dd, dt * 2.2); p.x += dx / dd * sp; p.z += dz / dd * sp; s.actor.root.rotation.y = Math.atan2(dx, dz); s.actor.yawTo = 0; s.actor.walk = 1; }
      }
      s.actor.update(dt, t);
    });
    var rr = ritsuActor(); if (rr && v.mode === 'scene') { rr.talking = talking && v.speaking === (GM.playerId || 'ritsu'); rr.update(dt, t); }
    v.sprites.forEach(function (s) { s.actor.update(dt, t); });
    if (v.trial && ring) {
      ring.seats.forEach(function (s) { if (s.actor) { s.actor.talking = talking && v.speaker && v.speaker.id === s.id; s.actor.update(dt, t); } });
      if (ring.animate) ring.animate(t, dt);
      if (ring.lights) ring.lights.forEach(function (L) { L.light.intensity = L.base * (L.flicker ? 0.85 + 0.1 * Math.sin(t * 9 + L.phase) + 0.06 * Math.sin(t * 21 + L.phase) : 1); });
    }
    Sets.animate(v.set, t, dt);
    stepWeather(dt, t);
    director(t);
    var k = snapCam ? 1 : 1 - Math.exp(-dt * camSpeed);
    camPos.lerp(wantPos, k); camLook.lerp(wantLook, k); camFov += (wantFov - camFov) * k;
    if (snapCam) { snapCam = false; }
    camera.position.copy(camPos); camera.lookAt(camLook);
    if (Math.abs(camera.fov - camFov) > 0.01) { camera.fov = camFov; camera.updateProjectionMatrix(); }
    // 阴影相机跟随镜头附近
    sun.target.position.set(camLook.x, 0, camLook.z);
    sun.position.set(camLook.x + (v.set ? v.set.sun.pos[0] : 4), (v.set ? v.set.sun.pos[1] : 9), camLook.z + (v.set ? v.set.sun.pos[2] : 6));
    renderer.render(scene, camera);
    dirty = false;
  };
})();
