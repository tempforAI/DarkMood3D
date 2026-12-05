/* 第三部独有的两种小游戏（3D）+「出示证据」跨章补丁 —— 部内文件，不改共用引擎。
 *
 *   录像逐帧 frames   → 剪辑台逐帧：坐在剪辑台前，监视器里是从录像机位实时渲染的 3D 场景（VHS 效果），
 *                         转动飞梭旋钮一帧一帧地看。帧的文字描述仍显示在监视器下方，是推理的主要依据。
 *   时刻表推理 sequence → 翻牌时刻表：检票台上的硬纸车票按先后依次「剪」下，时刻表板一格一格翻出时刻和事件。
 *   出示证据 present   → 答案若是前面章节的证据（终章出示序章的明信片），把那一章手上有的证据也摆上转盘。
 *
 * 规则与 2D 原作 games.js 完全相同：没有失败；答错扣「信念」，归零自动恢复；连续答错给提示、再错高亮。
 * 共用引擎的小游戏类型表是封闭的，所以这里包一层 DM.Games.run / solve / fail / onKey / reset。
 * 引擎正式支持这两种类型后，这里的实现可以整体搬进 engine/js/three/games.js。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, Core = DM.Core, St = DM.State, R = DM.Render, UI = DM.UI, K = DM.K3, I = DM.Interp;
  var G = DM.Games, el = Core.el;
  var MAXHP = 5;
  var my = { active: null, ctl: null };
  var ROOM = new THREE.Vector3(0, 140, 0);   // 剪辑台 / 时刻表所在的「脑内」空间（远离场景与引擎的脑内空间）

  // ---------------- 包装引擎入口 ----------------
  var origRun = G.run, origSolve = G.solve, origFail = G.fail, origKey = G.onKey, origReset = G.reset;
  G.onKey = function (e) { if (my.active && my.active.key) return my.active.key(e); return origKey.apply(G, arguments); };
  G.solve = function () { if (my.ctl && my.ctl.solve) { my.ctl.solve(); return true; } return origSolve.apply(G, arguments); };
  G.fail = function () { if (my.ctl && my.ctl.fail) { my.ctl.fail(); return true; } return origFail.apply(G, arguments); };
  G.reset = function () { end3d(); my.active = null; my.ctl = null; return origReset.apply(G, arguments); };
  G.run = function (def, id) {
    if (def && (def.type === 'frames' || def.type === 'sequence')) return runMine(def, id);
    if (def && def.type === 'present') return withCrossEvidence(def, function () { return origRun.call(G, def, id); });
    return origRun.apply(G, arguments);
  };
  G.P3 = { types: ['frames', 'sequence'] };

  function runMine(def) {
    UI.showDialog(false);
    var cap = document.getElementById('caption'); if (cap) cap.style.visibility = 'hidden';
    if (St.s.hp <= 0 || St.s.hp > MAXHP) St.s.hp = MAXHP;
    G.current = def;
    start3d();
    var fn = def.type === 'frames' ? frames : sequence;
    return fn(def).then(function () { G.current = null; end3d(); closeLayer(); if (cap) cap.style.visibility = ''; });
  }

  // ---------------- 出示证据：跨章 ----------------
  function ensureEarlier() {
    var list = DM.GAME.chapters || [], ci = list.indexOf(St.s.chapter), need = [];
    for (var i = 0; i < ci; i++) if (!DM.chapters[list[i]]) need.push(list[i]);
    return Promise.all(need.map(function (c) { return I.loadChapter(c).catch(function (e) { console.warn(e); }); }));
  }
  function withCrossEvidence(def, run) {
    var ans = typeof def.answer === 'string' ? def.answer : null;
    var cur = DM.chapters[St.s.chapter];
    if (!ans || !cur || !cur.evidence || cur.evidence[ans]) return run();
    return ensureEarlier().then(function () {
      var src = null;
      Object.keys(DM.chapters).forEach(function (c) { var e = DM.chapters[c].evidence; if (!src && c !== St.s.chapter && e && e[ans]) src = c; });
      if (!src) return run();
      var se = DM.chapters[src].evidence, added = [];
      Object.keys(se).forEach(function (id) { if (!Object.prototype.hasOwnProperty.call(cur.evidence, id) && St.hasEv(id)) { cur.evidence[id] = se[id]; added.push(id); } });
      function restore() { added.forEach(function (id) { delete cur.evidence[id]; }); }
      var p;
      try { p = run(); } catch (e) { restore(); throw e; }
      return Promise.resolve(p).then(function (v) { restore(); return v; }, function (e) { restore(); throw e; });
    });
  }

  // ---------------- 共用：界面 ----------------
  function layer() { var L = UI.layers.game; Core.clear(L); L.classList.remove('hidden'); return L; }
  function closeLayer() { var L = UI.layers.game; L.classList.add('hidden'); Core.clear(L); R.setDim(0); my.active = null; my.ctl = null; }
  function thresholds() { return St.settings.difficulty === 'normal' ? { hint: 2, hl: 3 } : { hint: 1, hl: 2 }; }
  function banner(L, title) {
    var b = el('div', 'g-banner', L);
    el('div', 'tt', b, title);
    el('div', 'sp', b);
    var nb = el('button', 'btn small', b, '手账');
    nb.addEventListener('click', function (e) { e.stopPropagation(); DM.Audio.se('select'); DM.Menus.openNotebook(); });
    el('span', 'hp-l', b, DM.GAME.hpName || '信念');
    var hp = el('div', 'hp', b);
    function draw() { Core.clear(hp); for (var i = 0; i < MAXHP; i++) el('span', i < St.s.hp ? '' : 'off', hp, '♥'); }
    draw();
    return { draw: draw };
  }
  var msgEl = null, msgT = null;
  function msg(L, text, hint) {
    if (msgEl && msgEl.parentNode) msgEl.parentNode.removeChild(msgEl);
    msgEl = el('div', 'g-msg' + (hint ? ' hint' : ''), L, text);
    clearTimeout(msgT);
    var m = msgEl;
    msgT = setTimeout(function () { if (m.parentNode) m.parentNode.removeChild(m); }, hint ? 7000 : 3200);
  }
  function wrong(L, ban, def, state, defaultText) {
    state.n++;
    DM.Audio.se('ng'); UI.shake();
    St.s.hp = Math.max(0, St.s.hp - 1);
    var th = thresholds();
    var text = def.wrong || defaultText;
    if (St.s.hp <= 0) {
      St.s.hp = MAXHP;
      text = '（……冷静。线索就在手里。深呼吸，把它们重新排一遍。）——' + (DM.GAME.hpName || '信念') + '恢复了。';
    }
    ban.draw();
    if (state.n >= th.hint && def.hint) msg(L, '提示：' + def.hint, true);
    else msg(L, text);
    return state.n >= th.hl;
  }
  function succeed(text) { DM.Audio.se('slash'); UI.flash('white'); return UI.shout(text); }

  // ---------------- 共用：3D 空间 ----------------
  var F = null;
  function start3d() {
    end3d();
    F = { group: new THREE.Group(), ticks: [], undo: [], prevMode: R.view.mode };
    F.group.position.copy(ROOM);
    R.addOverlay(F.group);
    R.setMode('game');
    return F;
  }
  function onTick(fn) { if (F) F.ticks.push(R.addTicker(fn)); return fn; }
  function end3d() {
    if (!F) return;
    var f = F; F = null;
    f.ticks.forEach(R.removeTicker);
    f.undo.forEach(function (u) { try { u(); } catch (e) { console.warn(e); } });
    K.dispose(f.group); R.removeOverlay(f.group);
    R.cam.release();
    if (R.view.mode !== f.prevMode) R.setMode(f.prevMode);
  }
  function W(x, y, z) { return new THREE.Vector3(ROOM.x + x, ROOM.y + y, ROOM.z + z); }
  function own(m) { m._own = true; return m; }
  // 暗室：包住镜头的深色球、一盏台灯
  function darkRoom(top, bottom, lamp) {
    var c = document.createElement('canvas'); c.width = 4; c.height = 256;
    var g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, top); gr.addColorStop(0.6, bottom); gr.addColorStop(1, '#000');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    var sph = new THREE.Mesh(new THREE.SphereGeometry(14, 24, 16), own(new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })));
    sph.renderOrder = -10; F.group.add(sph);
    var L = new THREE.PointLight(lamp || '#ffd8a0', 14, 9, 1.6); L.position.set(-1.4, 2.6, 1.4); F.group.add(L);
    var L2 = new THREE.PointLight('#8090c0', 4, 10, 1.6); L2.position.set(2, 1.6, 2.6); F.group.add(L2);
  }
  function canvasTex(w, h) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return { c: c, g: c.getContext('2d'), t: t };
  }
  function tcSec(tc) { var m = /(\d+):(\d+):(\d+)/.exec(tc || ''); return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : null; }

  // ======================================================
  // 剪辑台逐帧
  // ======================================================
  // 录像机位与画面状态：DM.P3REC（sets3d.js）。每一局可在 DM.P3REC.games[id] 里逐帧补充画面状态。
  function recInfo(def, idx) {
    var REC = DM.P3REC || {}, gid = gameId(def), gi = (REC.games || {})[gid] || {}, f = def.frames[idx];
    var key = f.bg ? f.bg + (f.variant ? ':' + f.variant : '') : null;
    var cam = (gi.cam && REC.cams[gi.cam]) || (key && REC.cams[key]) || (f.bg && REC.cams[f.bg]) || null;
    var per = (gi.frames && gi.frames[idx]) || {};
    return { key: key, bg: f.bg, variant: f.variant, cam: cam, per: per, gi: gi, f: f };
  }
  function gameId(def) {
    var ch = DM.chapters[St.s.chapter], gs = ch && ch.games;
    if (gs) for (var k in gs) if (gs[k] === def) return k;
    for (var c in DM.chapters) { var g2 = DM.chapters[c].games; if (g2) for (var k2 in g2) if (g2[k2] === def) return k2; }
    return '';
  }

  function frames(def) {
    return new Promise(function (done) {
      var L = layer();
      var ban = banner(L, def.title || '录像逐帧');
      var state = { n: 0 }, highlight = false, over = false;
      var fr = def.frames, n = fr.length, idx = 0, zoom = false;
      var answers = [].concat(def.answer);
      var renderer = R.three.renderer;

      // ---- 剪辑台 ----
      darkRoom('#14161e', '#050608', '#ffd09a');
      var g = F.group;
      var deskM = K.mat({ color: '#3a2e26', tex: 'wood', rx: 2, ry: 1 });
      K.box(g, 3.4, 0.08, 1.3, deskM, 0, 0.86, 0.2);
      K.box(g, 0.08, 0.86, 1.1, deskM, -1.6, 0, 0.2); K.box(g, 0.08, 0.86, 1.1, deskM, 1.6, 0, 0.2);
      // 监视器（显像管）
      var mon = K.group(g, -0.25, 0.94, -0.05);
      var plastic = K.mat({ color: '#26262a', rough: 0.6 });
      K.box(mon, 1.62, 1.04, 0.5, plastic, 0, 0, -0.05);
      K.box(mon, 1.2, 0.8, 0.55, plastic, 0, 0.1, -0.5);
      K.box(mon, 1.34, 0.06, 0.04, K.mat('#121214'), 0, 0.1, 0.21);
      var SW = 1.28, SH = 0.72, SC = new THREE.Vector3(0, 0.56, 0.205);
      var rt = new THREE.WebGLRenderTarget(512, 288, { colorSpace: THREE.SRGBColorSpace });
      rt.texture.colorSpace = THREE.SRGBColorSpace;
      F.undo.push(function () { rt.dispose(); });
      var scrM = own(new THREE.MeshBasicMaterial({ map: rt.texture, fog: false, color: '#ffffff' }));
      var scr = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), scrM); scr.position.copy(SC); mon.add(scr);
      // 扫描线 + OSD + 跟踪噪声
      var scanC = canvasTex(4, 256);
      (function () { var q = scanC.g; q.clearRect(0, 0, 4, 256); for (var y = 0; y < 256; y += 4) { q.fillStyle = 'rgba(0,0,0,0.28)'; q.fillRect(0, y, 4, 2); } scanC.t.needsUpdate = true; scanC.t.wrapT = THREE.RepeatWrapping; scanC.t.repeat.set(1, 1); })();
      var scan = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), own(new THREE.MeshBasicMaterial({ map: scanC.t, transparent: true, depthWrite: false, fog: false })));
      scan.position.copy(SC).z += 0.002; mon.add(scan);
      var osd = canvasTex(1024, 576);
      var osdM = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), own(new THREE.MeshBasicMaterial({ map: osd.t, transparent: true, depthWrite: false, fog: false })));
      osdM.position.copy(SC).z += 0.004; mon.add(osdM);
      var noiseC = canvasTex(256, 16);
      (function () { var q = noiseC.g, r = K.rng(9); for (var x = 0; x < 256; x += 2) { var v = 120 + r() * 135 | 0; q.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + (0.4 + r() * 0.5) + ')'; q.fillRect(x, 0, 2 + (r() * 4 | 0), 16); } noiseC.t.needsUpdate = true; })();
      var band = new THREE.Mesh(new THREE.PlaneGeometry(SW, 0.07), own(new THREE.MeshBasicMaterial({ map: noiseC.t, transparent: true, depthWrite: false, fog: false })));
      band.position.copy(SC).z += 0.003; band.visible = false; mon.add(band);
      var glass = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), own(new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.05, depthWrite: false, fog: false })));
      glass.position.copy(SC).z += 0.006; glass.rotation.x = -0.02; mon.add(glass);
      var hlFrame = new THREE.Mesh(new THREE.PlaneGeometry(SW + 0.1, SH + 0.1), K.glow('#d6b25e', 0.0));
      hlFrame.material = own(hlFrame.material.clone()); hlFrame.position.copy(SC).z -= 0.004; mon.add(hlFrame);
      // 录像机（VHS 卡座）与磁带
      var deck = K.group(g, 0.95, 0.94, 0.42);
      K.box(deck, 0.9, 0.16, 0.5, K.mat({ color: '#1c1c20', metal: 0.3, rough: 0.5 }), 0, 0, 0);
      K.box(deck, 0.5, 0.03, 0.02, K.mat('#050506'), -0.12, 0.08, 0.25);
      var led = K.box(deck, 0.04, 0.02, 0.01, K.glow('#ff4030'), 0.32, 0.1, 0.255);
      K.box(g, 0.19, 0.03, 0.11, K.mat('#101012'), 0.7, 0.94, 0.75).rotation.y = 0.4;
      // 飞梭旋钮
      var jog = K.group(g, 1.0, 1.1, 0.56);
      jog.rotation.x = -0.35;
      var ring = K.cyl(jog, 0.2, 0.21, 0.05, K.mat({ color: '#34343a', metal: 0.4, rough: 0.4 }), 0, 0, 0, 32);
      var knob = K.group(jog, 0, 0.05, 0);
      K.cyl(knob, 0.13, 0.13, 0.035, K.mat({ color: '#18181c', metal: 0.5, rough: 0.35 }), 0, 0, 0, 32);
      K.cyl(knob, 0.02, 0.02, 0.02, K.mat('#c8c0b0'), 0.09, 0.035, 0, 8);
      var jogTag = el('div', 'p3-jogtag', L, '飞梭');
      // 台灯
      var lamp = K.group(g, -1.45, 0.94, 0.3); K.cyl(lamp, 0.1, 0.12, 0.03, K.mat('#2a2a2a'), 0, 0, 0); K.cyl(lamp, 0.015, 0.015, 0.5, K.mat('#2a2a2a'), 0, 0.03, 0);
      var shade = K.cyl(lamp, 0.06, 0.14, 0.14, K.mat({ color: '#3a4a30' }), 0, 0.5, 0.05); shade.rotation.x = 0.5;

      // ---- 录像机位的 3D 场景 ----
      var recScene = new THREE.Scene(), cache = {}, curKey = null, curSet = null;
      var hemi = new THREE.HemisphereLight('#ffffff', '#202020', 0.6); recScene.add(hemi);
      var sun = new THREE.DirectionalLight('#ffffff', 0.6); recScene.add(sun); recScene.add(sun.target);
      var recCam = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 160);
      F.undo.push(function () { Object.keys(cache).forEach(function (k) { if (cache[k]) DM.Sets.dispose(cache[k]); }); });
      function useSet(key, bg, variant) {
        if (curKey === key && curSet) return curSet;
        if (curSet) recScene.remove(curSet.group);
        curKey = key; curSet = null;
        if (!bg) return null;
        if (!cache[key]) { try { cache[key] = DM.Sets.build(bg, variant); } catch (e) { console.warn('rec set', key, e); cache[key] = null; } }
        curSet = cache[key];
        if (curSet) recScene.add(curSet.group);
        return curSet;
      }
      var tmpV = new THREE.Vector3();
      function renderRec(info, jitter) {
        var f = info.f, per = info.per, set = useSet(info.key, info.bg, info.variant);
        var fill = per.fill || (!set ? '#000' : null);
        if (fill) { renderer.setRenderTarget(rt); renderer.setClearColor(new THREE.Color(fill), 1); renderer.clear(); renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 1); return; }
        var dark = f.dark ? (per.dim || 0.42) : 1;
        recScene.background = new THREE.Color(set.bg || '#000');
        recScene.fog = set.fog ? new THREE.Fog(set.fog[0], set.fog[1], set.fog[2]) : null;
        hemi.color.set(f.dark ? K.mix(set.hemi.sky, '#7080b0', 0.6) : set.hemi.sky); hemi.groundColor.set(set.hemi.ground);
        hemi.intensity = set.hemi.i * dark * (per.expo || 1);
        sun.color.set(f.dark ? K.mix(set.sun.color, '#7a90c8', 0.7) : set.sun.color); sun.intensity = set.sun.i * (f.dark ? 0.3 : 1.3) * (per.expo || 1);
        sun.position.set(set.sun.pos[0], set.sun.pos[1], set.sun.pos[2]);
        (set.lights || []).forEach(function (Lr) { Lr.light.intensity = Lr.base * (f.dark ? 1.1 : 1) * (per.expo || 1); });
        // 场景里随录像变化的东西（转车台角度、东窗灯光……）
        var rec = set.cfg && set.cfg.rec;
        if (rec) { try { rec(set, { tc: tcSec(f.tc), frame: f, per: per, idx: idx, game: info.gi }); } catch (e) { console.warn('rec state', e); } }
        var c = (per.cam && DM.P3REC.cams[per.cam]) || info.cam || { pos: [0, 1.6, (set.zf || 4) - 0.4], look: [0, 1.2, set.zb || -4], fov: 50 };
        var j = jitter || 0, seed = idx * 7.13 + 1;
        recCam.position.set(c.pos[0] + Math.sin(seed) * j, c.pos[1] + Math.cos(seed * 1.7) * j * 0.6, c.pos[2]);
        tmpV.set(c.look[0], c.look[1], c.look[2]); recCam.lookAt(tmpV);
        recCam.fov = (per.fov || c.fov || 45); recCam.updateProjectionMatrix();
        var prevSM = renderer.shadowMap.enabled;
        renderer.shadowMap.enabled = false;
        renderer.setRenderTarget(rt);
        renderer.render(recScene, recCam);
        renderer.setRenderTarget(null);
        renderer.shadowMap.enabled = prevSM;
      }
      function drawOSD(info) {
        var q = osd.g, f = info.f, w = osd.c.width, h = osd.c.height;
        q.clearRect(0, 0, w, h);
        q.font = 'bold 42px "Courier New", monospace'; q.textBaseline = 'top';
        function txt(s, x, y, al) { q.textAlign = al || 'left'; q.fillStyle = '#000'; q.fillText(s, x + 3, y + 3); q.fillStyle = '#f4f4f4'; q.fillText(s, x, y); }
        txt(f.tc || '', 34, 26); txt('▶ PLAY', w - 34, 26, 'right');
        q.font = 'bold 32px "Courier New", ' + K.FONT;
        txt(def.src || '', 34, h - 64); txt(f.ch || ('FRAME ' + (idx + 1)), w - 34, h - 64, 'right');
        if (info.per.caption) { q.font = 'bold 44px ' + K.FONT; txt(info.per.caption, w / 2, h / 2 - 22, 'center'); }
        osd.t.needsUpdate = true;
      }

      // ---- 界面 ----
      var pr = el('div', 'g-prompt3d', L); pr.textContent = def.prompt || '哪一帧里有矛盾？';
      var desc = el('div', 'p3-vhs-desc', L);
      var ctl = el('div', 'p3-vhs-ctl', L);
      var prevB = el('button', 'btn', ctl, '◀ 前一帧');
      var idxEl = el('span', 'idx', ctl);
      var nextB = el('button', 'btn', ctl, '后一帧 ▶');
      var go = el('button', 'btn gold', ctl, '就是这一帧！');
      var zb = el('button', 'btn small p3-zoom', L, '凑近屏幕');
      var view = el('div', 'view3d g-view', null); L.insertBefore(view, L.firstChild);

      var jogAng = 0, jogWant = 0, renderAgain = 0, bandY = 0;
      function show(i) {
        idx = (i + n) % n;
        var info = recInfo(def, idx), f = info.f;
        desc.textContent = f.text || '';
        idxEl.textContent = (idx + 1) + ' / ' + n;
        drawOSD(info);
        band.visible = !!f.noise; bandY = 0.3 - ((idx * 37) % 60) / 100;
        scrM.color.set(info.per.tint || (f.ch ? '#b8e8c0' : (f.dark ? '#c8d0f0' : '#ffffff')));
        hlFrame.material.opacity = highlight && answers.indexOf(idx) >= 0 ? 0.9 : 0;
        renderRec(info, f.noise ? 0.06 : 0.015);
        renderAgain = 3;   // 纹理 / 材质第一次编译后再渲染几次，确保画面完整
        DM.Audio.se('clock');
      }
      function step(d) { jogWant += d * 0.7; show(idx + d); }
      prevB.addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
      nextB.addEventListener('click', function (e) { e.stopPropagation(); step(1); });
      function confirm() {
        if (over) return;
        if (answers.indexOf(idx) >= 0) { over = true; my.active = null; my.ctl = null; succeed('就是这一帧！').then(done); return; }
        if (wrong(L, ban, def, state, '……这一帧里没有矛盾。再仔细看看画面和时刻。') && !highlight) { highlight = true; show(answers[0]); }
      }
      go.addEventListener('click', function (e) { e.stopPropagation(); confirm(); });
      // 拖动旋钮（或在画面上左右拖）逐帧；滚轮也可以
      var drag = null, ACC = 46;
      view.addEventListener('pointerdown', function (e) { e.stopPropagation(); var p = Core.toLocal(e.clientX, e.clientY); drag = { x: p.x, acc: 0 }; try { view.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } });
      view.addEventListener('pointermove', function (e) {
        if (!drag) return; var p = Core.toLocal(e.clientX, e.clientY), dx = p.x - drag.x; drag.x = p.x; drag.acc += dx; jogWant += dx * 0.015;
        while (drag.acc > ACC) { drag.acc -= ACC; show(idx + 1); }
        while (drag.acc < -ACC) { drag.acc += ACC; show(idx - 1); }
      });
      function endDrag() { drag = null; }
      view.addEventListener('pointerup', endDrag); view.addEventListener('pointercancel', endDrag);
      view.addEventListener('click', function (e) { e.stopPropagation(); });
      var wheelAcc = 0;
      view.addEventListener('wheel', function (e) { e.preventDefault(); e.stopPropagation(); wheelAcc += e.deltaY; if (Math.abs(wheelAcc) > 60) { step(wheelAcc > 0 ? 1 : -1); wheelAcc = 0; } }, { passive: false });
      function camTo(snap) {
        var sc = mon.localToWorld(SC.clone());
        var p = zoom ? new THREE.Vector3(sc.x, sc.y + 0.02, sc.z + 1.05) : W(0.25, 1.95, 2.55);
        var l = zoom ? sc.clone() : W(0.1, 1.28, -0.2);
        if (snap) R.cam.set(p, l, zoom ? 40 : 44); else R.cam.to(p, l, zoom ? 40 : 44, 5);
      }
      zb.addEventListener('click', function (e) { e.stopPropagation(); zoom = !zoom; zb.textContent = zoom ? '退回剪辑台' : '凑近屏幕'; camTo(false); DM.Audio.se('select'); });
      onTick(function (dt, t) {
        jogAng += (jogWant - jogAng) * Math.min(1, dt * 10); knob.rotation.y = -jogAng;
        led.visible = Math.sin(t * 6) > -0.2;
        if (band.visible) { bandY -= dt * 0.35; if (bandY < -0.38) bandY = 0.38; band.position.y = SC.y + bandY; }
        scanC.t.offset.y = (t * 0.6) % 1;
        if (renderAgain > 0) { renderAgain--; var info = recInfo(def, idx); renderRec(info, info.f.noise ? 0.06 : 0.015); }
        var jp = R.project(jog.getWorldPosition(tmpV));
        jogTag.style.transform = 'translate(' + Math.round(jp.x) + 'px,' + Math.round(jp.y + 26) + 'px)';
        jogTag.style.display = jp.vis && !zoom ? '' : 'none';
      });
      my.active = {
        key: function (e) {
          if (UI.modalOpen()) return false;
          if (e.key === 'ArrowLeft') { step(-1); return true; }
          if (e.key === 'ArrowRight') { step(1); return true; }
          if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { zb.click(); return true; }
          if (e.key === 'Enter' || e.key === ' ') { confirm(); return true; }
          return false;
        }
      };
      my.ctl = {
        solve: function () { show(answers[0]); confirm(); },
        fail: function () { for (var j = 0; j < n; j++) if (answers.indexOf(j) < 0) { show(j); confirm(); return; } }
      };
      camTo(true);
      msg(L, '转动飞梭旋钮（拖动、滚轮或 ◀ ▶ / 方向键）一帧一帧地看，找到出现矛盾的那一帧，再按「就是这一帧！」。↑↓ 凑近屏幕。', true);
      show(0);
    });
  }

  // ======================================================
  // 翻牌时刻表
  // ======================================================
  var FLAPS = '０１２３４５６７８９：—站发车终点雾笛夜枭审判检票月台候车室转车台';
  function sequence(def) {
    return new Promise(function (done) {
      var L = layer();
      var ban = banner(L, def.title || '时刻表推理');
      var state = { n: 0 }, pos = 0, over = false;
      var items = def.items.map(function (it, i) { return typeof it === 'string' ? { t: '', text: it, i: i } : { t: it.t || '', text: it.text, i: i }; });
      var N = items.length;
      darkRoom('#1a1a22', '#060608', '#ffe0b0');
      var g = F.group;
      // ---- 时刻表板（翻牌）----
      var rowH = 0.3, BW = 4.4, BH = 0.62 + N * rowH, by = 1.15;
      var board = K.group(g, 0, by, -1.2);
      K.box(board, BW + 0.24, BH + 0.24, 0.16, K.mat({ color: '#2a1e16', tex: 'wood', rx: 2, ry: 1 }), 0, -0.12, -0.1);
      K.box(board, BW, BH, 0.06, K.mat({ color: '#101614' }), 0, 0, 0);
      var head = canvasTex(1024, 96);
      (function () { var q = head.g; q.fillStyle = '#0c3a22'; q.fillRect(0, 0, 1024, 96); q.fillStyle = '#f0ead8'; q.font = 'bold 54px ' + K.FONT; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('時　刻　表', 512, 50); q.fillStyle = '#d6b25e'; q.fillRect(0, 88, 1024, 4); head.t.needsUpdate = true; })();
      var hm = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.1, 0.42), own(new THREE.MeshBasicMaterial({ map: head.t, fog: false })));
      hm.position.set(0, BH - 0.27, 0.035); board.add(hm);
      var rows = items.map(function (it, r) {
        var tx = canvasTex(1536, 112);
        var m = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.12, rowH - 0.03), own(new THREE.MeshBasicMaterial({ map: tx.t, fog: false })));
        m.position.set(0, BH - 0.62 - r * rowH + rowH / 2 - 0.02, 0.035); board.add(m);
        var row = { tx: tx, mesh: m, final: null, start: 0, flipping: false };
        drawRow(row, null, 0);
        return row;
      });
      function cellsOf(str, n) { var a = String(str || '').split(''); while (a.length < n) a.push(' '); return a.slice(0, n); }
      // 画一行：t 为翻牌进度（秒），final=null 为空行
      function drawRow(row, final, t) {
        var q = row.tx.g, w = row.tx.c.width, h = row.tx.c.height;
        q.fillStyle = '#121a16'; q.fillRect(0, 0, w, h);
        var tN = 6, xN = Math.max(16, final ? final.text.length : 16);
        var tW = 300, cw = Math.min(60, (w - tW - 40) / xN);
        var tc = final ? cellsOf(final.t || ('#' + (final.i + 1)), tN) : cellsOf('', tN), xc = final ? cellsOf(final.text, xN) : cellsOf('', xN);
        var rnd = K.rng((row.start * 1000) | 0);
        function cell(ch, x, y, cwid, i, col, fs) {
          q.fillStyle = '#1e2622'; q.fillRect(x + 2, y + 6, cwid - 4, h - 12);
          q.fillStyle = 'rgba(0,0,0,0.6)'; q.fillRect(x + 2, h / 2 - 1, cwid - 4, 2);
          var settle = 0.08 + i * 0.035, c = ch;
          if (final && t < settle) c = FLAPS.charAt((rnd() * FLAPS.length) | 0);
          if (!final) c = '';
          q.fillStyle = col; q.font = 'bold ' + fs + 'px ' + K.FONT; q.textAlign = 'center'; q.textBaseline = 'middle';
          q.fillText(c, x + cwid / 2, h / 2 + 2);
        }
        var tcw = (tW - 10) / tN;
        for (var i = 0; i < tN; i++) cell(tc[i], 10 + i * tcw, 0, tcw, i, '#ffb040', 46);
        for (var j = 0; j < xN; j++) cell(xc[j], tW + 20 + j * cw, 0, cw, j + tN, '#f0ead8', Math.min(48, cw * 0.86));
        row.tx.t.needsUpdate = true;
        return t >= 0.08 + (tN + xN) * 0.035;
      }
      // ---- 检票台与检票钳 ----
      var counter = K.group(g, 0, 0, 1.0);
      K.box(counter, 3.6, 0.9, 0.7, K.mat({ color: '#4a3424', tex: 'wood', rx: 3, ry: 1 }), 0, 0, 0);
      K.box(counter, 3.7, 0.05, 0.8, K.mat({ color: '#6a4a30', tex: 'wood', rx: 3, ry: 1 }), 0, 0.9, 0);
      var punch = K.group(g, 1.3, 1.0, 1.0);
      K.box(punch, 0.06, 0.04, 0.34, K.mat({ color: '#8a8a90', metal: 0.8, rough: 0.3 }), -0.04, 0, 0).rotation.y = 0.08;
      K.box(punch, 0.06, 0.04, 0.34, K.mat({ color: '#8a8a90', metal: 0.8, rough: 0.3 }), 0.04, 0, 0).rotation.y = -0.08;
      // 飞向时刻表的车票（3D）
      function flyTicket(r) {
        var tk = K.box(null, 0.36, 0.01, 0.2, K.mat({ color: '#e8d8a8' }), 0, 0, 0);
        g.add(tk); tk.position.set(0, 1.0, 1.0);
        var t0 = 0, target = new THREE.Vector3(-BW / 2 + 0.3, by + BH - 0.62 - r * rowH + rowH / 2 - 0.02, -1.1);
        var tick = R.addTicker(function (dt) {
          t0 += dt * 2.2; var k = Math.min(1, t0);
          tk.position.set(target.x * k, 1.0 + (target.y - 1.0) * k + Math.sin(k * Math.PI) * 0.4, 1.0 + (target.z - 1.0) * k);
          tk.rotation.x = -k * Math.PI / 2; tk.rotation.z = k * 3;
          if (k >= 1) { R.removeTicker(tick); g.remove(tk); }
        });
        F.ticks.push(tick);
      }
      // ---- 车票（界面：便于阅读）----
      var pr = el('div', 'g-prompt3d', L); pr.textContent = def.prompt || '按照发生的先后顺序，排出那一夜的时刻表。';
      var pool = el('div', 'p3-tickets', L);
      var order = items.slice(), rnd = Core.rng(Core.hash(items.map(function (x) { return x.text; }).join('|')));
      Core.shuffle(order, rnd);
      // 避免洗牌后恰好是正确顺序
      if (order.every(function (x, j) { return x.i === j; }) && order.length > 1) order.push(order.shift());
      var btns = [];
      order.forEach(function (it, k) {
        var b = el('button', 'p3-ticket', pool);
        el('span', 'tx', b, it.text);
        el('span', 'st', b, '雾笛站');
        b._i = it.i;
        b.addEventListener('click', function (e) { e.stopPropagation(); clickT(b); });
        btns.push(b);
      });
      function clickT(b) {
        if (over || b.classList.contains('used')) return;
        if (b._i === pos) {
          DM.Audio.se('ok');
          b.classList.add('used', 'punched'); b.classList.remove('hl');
          var row = rows[pos]; row.final = items[pos]; row.start = 0; row.flipping = true;
          flyTicket(pos);
          pos++;
          if (pos >= N) { over = true; my.active = null; my.ctl = null; setTimeout(function () { succeed('时刻表连上了！').then(done); }, 900); }
          else if (state.n >= thresholds().hl) hlNext();
        } else if (wrong(L, ban, def, state, '……不对，这件事不是接下来发生的。')) hlNext();
        else { b.classList.add('bounce'); setTimeout(function () { b.classList.remove('bounce'); }, 400); }
      }
      function hlNext() { btns.forEach(function (x) { x.classList.toggle('hl', x._i === pos); }); }
      var flipSnd = 0;
      onTick(function (dt) {
        var any = false;
        rows.forEach(function (row) {
          if (!row.flipping) return;
          row.start += dt; any = true;
          if (drawRow(row, row.final, row.start)) row.flipping = false;
        });
        if (any) { flipSnd -= dt; if (flipSnd <= 0) { flipSnd = 0.07; DM.Audio.se('p3flap'); } }
      });
      // 镜头：站在检票台后，看着时刻表板
      var camP = W(0, 1.75 + N * 0.03, 3.5 + N * 0.12), camL = W(0, by + BH * 0.45, -1.2);
      R.cam.set(camP, camL, 46);
      my.active = {
        key: function (e) {
          if (UI.modalOpen()) return false;
          var k = +e.key;
          if (k >= 1 && k <= 9) { var b = btns.filter(function (x) { return !x.classList.contains('used'); })[k - 1]; if (b) { clickT(b); return true; } }
          return false;
        }
      };
      my.ctl = {
        solve: function () { for (var j = 0; j < btns.length; j++) if (btns[j]._i === pos) { clickT(btns[j]); return; } },
        fail: function () { for (var j = 0; j < btns.length; j++) if (btns[j]._i !== pos && !btns[j].classList.contains('used')) { clickT(btns[j]); return; } }
      };
      DM.Audio.se('clock');
      msg(L, '按发生的先后，依次点下面的车票「剪票」（也可以按数字键）。剪对了，时刻表板就会翻出那一行的时刻和事件。', true);
    });
  }
})();
