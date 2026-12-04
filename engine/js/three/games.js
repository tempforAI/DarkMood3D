/* 审判小游戏 · 3D 版
 * 规则与原作完全相同（没有失败：答错只扣「信念」，归零自动恢复；连续答错逐步给出提示与高亮），
 * 只是把每种玩法搬进了三维空间：
 *   证言交锋   —— 镜头绕证言台转到发言者，证言化作立体字幕从侧面飞过；选好证据（右下角浮着它的模型）
 *                 后点击橙色字句「射」出去。
 *   一对一对峙 —— 同上，弹药换成「反驳之刃」，命中时一刀斩开字幕。
 *   出示证据   —— 律在脑海里打开证物转盘：证物的 3D 模型排成一圈，←/→ 转动，选中后出示。
 *   指认 / 投票 —— 镜头站到证言台中央，转身面对每一个人；点人、或用 ←/→ 转向后按「指认」。
 *                 投票确认后，进入老虎机式的投票滚筒。
 *   灵光拼字   —— 写着字的方块在黑暗里漂浮旋转，按顺序点中它们。
 *   推理回廊   —— 沿着发光的回廊向前，每一问是几扇门，推开正确的门继续前进。
 *   真相重演   —— 漫画格悬在空中，填上空白后它退回胶片里，下一格飞到面前；最后拉远看完整条胶片。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, Core = DM.Core, St = DM.State, R = DM.Render, UI = DM.UI, K = DM.K3, C3 = DM.Char3D;
  var el = Core.el;
  var G = DM.Games = {};
  var active = null;   // 当前游戏的键盘处理
  var ctl = null;      // 自动测试：{solve, fail}
  var MAXHP = 5;
  var MIND = new THREE.Vector3(0, 90, 0);

  G.onKey = function (e) { return active && active.key ? active.key(e) : false; };

  function layer() { var L = UI.layers.game; Core.clear(L); L.classList.remove('hidden'); return L; }
  function closeLayer() { var L = UI.layers.game; L.classList.add('hidden'); Core.clear(L); R.setDim(0); active = null; ctl = null; }
  function thresholds() { return St.settings.difficulty === 'normal' ? { hint: 2, hl: 3 } : { hint: 1, hl: 2 }; }

  // ---------- 3D 场景管理 ----------
  var F = null;
  function start3d() {
    end3d();
    F = { group: new THREE.Group(), ticks: [], undo: [], keep: [], prevMode: R.view.mode, mind: false };
    R.addOverlay(F.group);
    return F;
  }
  function onTick(fn) { if (F) F.ticks.push(R.addTicker(fn)); return fn; }
  function end3d() {
    if (!F) return;
    var f = F; F = null;
    f.ticks.forEach(R.removeTicker);
    f.undo.forEach(function (u) { try { u(); } catch (e) { console.warn(e); } });
    f.keep.forEach(function (o) { if (o.parent) o.parent.remove(o); });   // 缓存的角色不随场景销毁
    K.dispose(f.group); R.removeOverlay(f.group);
    R.cam.release();
    if (R.view.mode !== f.prevMode) R.setMode(f.prevMode);
  }
  G.reset = function () { end3d(); active = null; ctl = null; };

  // 脑内空间：一个包住镜头的大球 + 浮尘，遮住现实场景
  function mindSpace(top, bottom, dust) {
    F.mind = true;
    var c = document.createElement('canvas'); c.width = 4; c.height = 256;
    var g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, top || '#1a0f2e'); gr.addColorStop(0.55, bottom || '#05040a'); gr.addColorStop(1, '#000');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    var m = new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }); m._own = true;
    var sph = new THREE.Mesh(new THREE.SphereGeometry(40, 24, 16), m); sph.position.copy(MIND); sph.renderOrder = -10; F.group.add(sph);
    var n = 260, pos = new Float32Array(n * 3), rnd = K.rng(7);
    for (var i = 0; i < n; i++) { pos[i * 3] = MIND.x + (rnd() - 0.5) * 30; pos[i * 3 + 1] = MIND.y + (rnd() - 0.5) * 16; pos[i * 3 + 2] = MIND.z + (rnd() - 0.5) * 30; }
    var pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var pm = new THREE.PointsMaterial({ color: dust || '#d6b25e', size: K.voxel() ? 0.06 : 0.04, transparent: true, opacity: 0.55, fog: false, depthWrite: false }); pm._own = true;
    var pts = new THREE.Points(pg, pm); F.group.add(pts);
    onTick(function (dt, t) { pts.rotation.y = t * 0.02; });
    var amb = new THREE.AmbientLight('#8a80a0', 0.9); F.group.add(amb);
    var pl = new THREE.PointLight('#ffe8c8', 30, 30, 1.6); pl.position.copy(MIND).add(new THREE.Vector3(1.5, 4, 5)); F.group.add(pl);
    var sc = R.three.scene, fog = sc.fog; sc.fog = null; F.undo.push(function () { sc.fog = fog; });
    R.setMode('game');
  }
  function mind(x, y, z) { return new THREE.Vector3(MIND.x + x, MIND.y + y, MIND.z + z); }

  // 相机空间 → 世界
  var tmpM = new THREE.Vector3();
  function camPoint(x, y, z, out) { var cam = R.three.camera; return (out || new THREE.Vector3()).set(x, y, z).applyMatrix4(cam.matrixWorld); }
  function camYaw() { var e = R.three.camera.matrixWorld.elements; return Math.atan2(-e[2], e[0]); }

  // 把 DOM 元素贴到 3D 四边形上
  function q3d(parent, cls, wpx) { var d = el('div', 'q3d ' + (cls || ''), parent); d.style.width = wpx + 'px'; return d; }
  function placeQ(d, center, ww, yaw, pitch) {
    var w = d.offsetWidth || 1, h = d.offsetHeight || 1, wh = ww * h / w;
    var css = R.quadCSS(R.quadCorners(center, ww, wh, yaw, pitch), w, h);
    d.style.transform = css || 'scale(0)';
    d.style.visibility = css ? '' : 'hidden';
  }
  function pin(d, v3) { var q = R.project(v3); d.style.display = q.vis ? '' : 'none'; d.style.transform = 'translate(' + Math.round(q.x) + 'px,' + Math.round(q.y) + 'px)'; return q; }
  function viewDiv(L) { return el('div', 'view3d g-view', L); }

  function banner(L, title) {
    var b = el('div', 'g-banner', L);
    el('div', 'tt', b, title);
    el('div', 'sp', b);
    var nb = el('button', 'btn small', b, '手账');
    nb.addEventListener('click', function (e) { e.stopPropagation(); DM.Audio.se('select'); DM.Menus.openNotebook(); });
    el('span', 'hp-l', b, DM.GAME.hpName || '信念');
    var hp = el('div', 'hp', b);
    function draw() {
      Core.clear(hp);
      for (var i = 0; i < MAXHP; i++) el('span', i < St.s.hp ? '' : 'off', hp, '♥');
    }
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

  function succeed(text) {
    DM.Audio.se('slash'); UI.flash('white');
    return UI.shout(text);
  }

  function chapterEvidence() {
    var ch = DM.chapters[St.s.chapter];
    var list = [];
    if (ch && ch.evidence) Object.keys(ch.evidence).forEach(function (id) { if (St.hasEv(id)) list.push({ id: id, ev: ch.evidence[id] }); });
    return list;
  }
  function evDesc(id, ev) { return St.s.evUpd[id] || ev.desc; }
  function ease(x) { x = Core.clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function wrapPi(d) { while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; }

  G.run = function (def, id) {
    UI.showDialog(false);
    var cap = document.getElementById('caption'); if (cap) cap.style.visibility = 'hidden';
    if (St.s.hp <= 0 || St.s.hp > MAXHP) St.s.hp = MAXHP;
    var fn = {
      debate: debate, rebuttal: debate, present: present, pick: pick, keyword: keyword,
      logic: logic, reconstruct: reconstruct, vote: vote
    }[def.type] || G.extra[def.type];
    if (!fn) { console.error('未知小游戏类型', def.type); return Promise.resolve(); }
    G.current = def;
    start3d();
    return fn(def).then(function () { G.current = null; end3d(); closeLayer(); if (cap) cap.style.visibility = ''; });
  };
  // 扩展点：各部在自己的文件夹里注册新的小游戏类型。fn(def, api) 返回 Promise，结束时 resolve。
  // api 是本文件的内部工具：layer / closeLayer / viewDiv / banner / msg / wrong / succeed / thresholds /
  // mindSpace / mind / camPoint / q3d / placeQ / pin / onTick / chapterEvidence / evDesc / ease / setCtl（给自动测试挂 solve）。
  G.extra = {};
  G.register = function (type, fn) { G.extra[type] = function (def) { return fn(def, G.api); }; };
  G.api = { layer: layer, closeLayer: closeLayer, viewDiv: viewDiv, banner: banner, msg: msg, wrong: wrong, succeed: succeed,
    thresholds: thresholds, mindSpace: mindSpace, mind: mind, camPoint: camPoint, q3d: q3d, placeQ: placeQ, pin: pin, onTick: onTick,
    chapterEvidence: chapterEvidence, evDesc: evDesc, ease: ease, setCtl: function (c) { ctl = c; }, setActive: function (a) { active = a; } };
  // 自动测试用
  G.solve = function () { if (ctl && ctl.solve) { ctl.solve(); return true; } return false; };
  G.fail = function () { if (ctl && ctl.fail) { ctl.fail(); return true; } return false; };

  // ======================================================
  // 证言交锋 / 一对一对峙
  // ======================================================
  function debate(def) {
    var reb = def.type === 'rebuttal';
    return new Promise(function (done) {
      var L = layer();
      var wasTrial = R.view.trial;
      if (!wasTrial) { R.setTrial(true); F.undo.push(function () { R.setTrial(false); }); }
      viewDiv(L);
      var ban = banner(L, def.title || (reb ? '一对一对峙' : '证言交锋'));
      var state = { n: 0 };
      var lines = def.lines, n = lines.length;

      // 弹药
      var box = el('div', 'ammo', L);
      el('div', 'lbl', box, reb ? '反驳之刃' : '言弹（证据）');
      var chips = [], selected = null;
      var items = reb ? def.blades.map(function (t, i) { return { key: i, name: t }; })
        : def.ammo.map(function (id) { var e = DM.Interp.findEvidence(id) || { name: id, icon: 'generic' }; return { key: id, name: e.name, icon: e.icon }; });
      items.forEach(function (it, i) {
        var c = el('button', 'chip' + (reb ? ' blade' : ''), box);
        if (!reb) c.appendChild(Core.canvasFrom(Core.art.icon(it.icon)));
        el('span', '', c, it.name);
        el('span', 'k', c, String(i + 1));
        c.addEventListener('click', function (e) { e.stopPropagation(); select(i); });
        chips.push(c);
      });
      // 已装填的弹药：右下角浮着它的 3D 模型 / 一把发光的刀
      var held = new THREE.Group(); F.group.add(held);
      var heldObj = null;
      function select(i) {
        if (!items[i]) return;
        DM.Audio.se('select');
        selected = items[i];
        chips.forEach(function (c, j) { c.classList.toggle('sel', j === i); });
        loaded.textContent = (reb ? '握紧：' : '装填：') + selected.name + '　→ 点击发言中的橙色字句';
        loaded.classList.remove('hidden');
        if (heldObj) { held.remove(heldObj); K.dispose(heldObj); }
        heldObj = reb ? bladeModel() : DM.Art3D.evidenceModel(selected.icon);
        heldObj.scale.setScalar(reb ? 0.5 : 0.1);
        held.add(heldObj);
      }
      function bladeModel() {
        var g = new THREE.Group();
        var m = K.mat({ color: '#e8f4ff', emissive: '#9fd8ff', ei: 0.8, unique: true }); m._own = true;
        var b = K.box(g, 0.025, 0.36, 0.008, m, 0, 0.04, 0); b.castShadow = false;
        K.box(g, 0.08, 0.018, 0.03, K.mat('#5a4a3a'), 0, 0.03, 0);
        K.box(g, 0.022, 0.08, 0.022, K.mat('#2a2028'), 0, -0.05, 0);
        g.rotation.z = -0.5;
        return g;
      }
      var loaded = el('div', 'loaded hidden', L);

      // 立体证言字幕
      var band = q3d(L, 'stmt3d', 660);
      var whoEl = el('div', 'who', band);
      var txEl = el('div', 'tx', band);
      var hover = false;
      band.addEventListener('mouseenter', function () { hover = true; });
      band.addEventListener('mouseleave', function () { hover = false; });

      var nav = el('div', 'stmt-nav', L);
      var prevB = el('button', 'btn small', nav, '◀');
      var idxEl = el('span', 'idx', nav);
      var pauseB = el('button', 'btn small', nav, '❚❚');
      var nextB = el('button', 'btn small', nav, '▶');
      var paused = false, idx = 0, highlight = false, lineT = 0, lineDur = 4, over = false;
      prevB.addEventListener('click', function (e) { e.stopPropagation(); show((idx - 1 + n) % n); });
      nextB.addEventListener('click', function (e) { e.stopPropagation(); show((idx + 1) % n); });
      pauseB.addEventListener('click', function (e) { e.stopPropagation(); paused = !paused; pauseB.textContent = paused ? '▶▶' : '❚❚'; });

      function show(i) {
        if (over) return;
        idx = i;
        var line = lines[i], who = reb ? def.who : line.who;
        R.trialSpeaker(who, line.expr || (reb ? 'angry' : 'normal'));
        whoEl.textContent = Core.charName(who);
        whoEl.style.color = Core.charColor(who);
        band.style.borderColor = Core.charColor(who);
        Core.clear(txEl);
        DM.splitWeak(line.text).forEach(function (part) {
          if (part.weak === undefined) { txEl.appendChild(document.createTextNode(part.t)); return; }
          var w = el('span', 'weakpt', txEl, part.t);
          if (highlight && i === def.answer.line && part.weak === (def.answer.weak || 0)) w.classList.add('hl');
          w.addEventListener('click', function (e) { e.stopPropagation(); fire(i, part.weak, w); });
        });
        idxEl.textContent = (i + 1) + ' / ' + n;
        lineT = 0; lineDur = (2600 + line.text.length * 110) / 1000;
        band.classList.remove('break');
      }

      // 每帧：字幕在镜头前从右后方滑向左前方，带一点旋转；弹药模型在右下角旋转
      var c0 = new THREE.Vector3(), bul = null;
      onTick(function (dt, t) {
        if (!over && !paused && !hover && !UI.modalOpen()) { lineT += dt; if (lineT > lineDur) show((idx + 1) % n); }
        var p = Math.min(1, lineT / Math.max(1.5, lineDur)), e0 = ease(Math.min(1, lineT / 0.45));
        var x = 0.38 - 0.42 * p + (1 - e0) * 0.9, z = -(2.55 - 0.35 * p) - (1 - e0) * 2.2, y = -0.30 + Math.sin(t * 1.3) * 0.012;
        if (hover || paused) { x = 0.38 - 0.42 * p; }
        camPoint(x, y, z, c0);
        placeQ(band, c0, 1.28, camYaw() + 0.32 - 0.38 * p, 0);
        band.style.opacity = String(e0);
        camPoint(0.3, -0.19, -1.0, held.position);
        held.quaternion.copy(R.three.camera.quaternion);
        if (heldObj) heldObj.rotation.y = reb ? Math.sin(t * 2) * 0.2 : t * 1.4;
        if (bul) {
          bul.t += dt / 0.2;
          bul.m.position.lerpVectors(bul.a, bul.b, Math.min(1, bul.t));
          if (bul.t >= 1) { var cb = bul.cb; F.group.remove(bul.m); bul = null; cb(); }
        }
      });
      function shoot(cb) {
        var m = reb ? K.box(null, 0.6, 0.02, 0.02, K.glow('#bfe8ff'), 0, 0, 0) : K.sphere(null, 0.035, K.glow('#ffb347'), 0, 0, 0);
        m.castShadow = false;
        var a = camPoint(0.55, -0.3, -1.1), b = band._c || camPoint(0, -0.3, -2.4);
        m.position.copy(a); if (reb) m.quaternion.copy(R.three.camera.quaternion);
        F.group.add(m);
        DM.Audio.se(reb ? 'slash' : 'select');
        bul = { m: m, a: a, b: b, t: 0, cb: cb };
      }
      function fire(i, w, span) {
        if (over || bul) return;
        if (!selected) { DM.Audio.se('ng'); msg(L, '先从左侧选择一' + (reb ? '把反驳之刃' : '件证据') + '（或按数字键）。'); return; }
        var a = def.answer;
        var ok = i === a.line && w === (a.weak || 0) && (reb ? selected.key === a.blade : selected.key === a.ammo);
        band._c = camPoint(0, -0.3, -2.4);
        shoot(function () {
          if (ok) {
            over = true; active = null; ctl = null;
            band.classList.add('break');
            succeed(reb ? '这就是破绽！' : '就是这里！').then(done);
            return;
          }
          if (span) { span.classList.remove('miss'); void span.offsetWidth; span.classList.add('miss'); }
          var hl = wrong(L, ban, def, state, reb ? '……不行，这样驳不倒对方。换一把刀，或者换一句话。' : '……不对。这件证据和这句话对不上。');
          if (hl && !highlight) {
            highlight = true;
            var key = reb ? def.answer.blade : def.answer.ammo;
            items.forEach(function (it, j) { if (it.key === key) chips[j].classList.add('hl'); });
            show(def.answer.line);
          }
        });
      }
      active = {
        key: function (e) {
          if (UI.modalOpen()) return false;
          if (/^[1-9]$/.test(e.key)) { select(+e.key - 1); return true; }
          if (e.key === 'ArrowLeft') { show((idx - 1 + n) % n); return true; }
          if (e.key === 'ArrowRight') { show((idx + 1) % n); return true; }
          if (e.key === ' ' || e.key === 'Enter') return true;
          return false;
        }
      };
      function keyIdx(k) { for (var j = 0; j < items.length; j++) if (items[j].key === k) return j; return 0; }
      ctl = {
        solve: function () { var a = def.answer; select(keyIdx(reb ? a.blade : a.ammo)); show(a.line); fire(a.line, a.weak || 0); },
        fail: function () { var a = def.answer; select(keyIdx(reb ? a.blade : a.ammo)); var wl = (a.line + 1) % n; show(wl); fire(wl, 0); }
      };
      DM.Audio.se('gavel');
      msg(L, reb ? '在对方的发言中找到破绽：选择一把「反驳之刃」，再点击飞过的字幕里的橙色字句。' : '证言会化作字幕从眼前飞过：先选择左侧的证据，再点击与之矛盾的橙色字句。鼠标停在字幕上可以让它停下。', true);
      show(0);
    });
  }

  // ======================================================
  // 出示证据 —— 证物转盘
  // ======================================================
  function present(def) {
    return new Promise(function (done) {
      var L = layer();
      mindSpace('#22182e', '#07060c', '#d6b25e');
      var view = viewDiv(L);
      var ban = banner(L, '出示证据');
      var state = { n: 0 }, highlight = false, over = false;
      var pr = el('div', 'g-prompt3d', L); pr.textContent = def.prompt;
      var det = el('div', 'ev3d-detail', L);
      var foot = el('div', 'ev3d-foot', L);
      var lb = el('button', 'btn', foot, '◀'), go = el('button', 'btn gold', foot, '出示'), rb = el('button', 'btn', foot, '▶');
      var evs = chapterEvidence(), N = evs.length, sel = 0;
      var r = Math.max(1.5, N * 0.3), C = mind(0, 0, 0);
      var wheel = K.group(F.group, C.x, C.y, C.z);
      var discM = K.mat({ color: '#2a2238', emissive: '#120c1c', unique: true }); discM._own = true;
      K.cyl(wheel, r + 0.5, r + 0.6, 0.08, discM, 0, -0.08, 0, 48);
      var ringM = K.glow('#d6b25e', 0.5);
      var rim = new THREE.Mesh(new THREE.TorusGeometry(r + 0.55, 0.012, 6, 96), ringM); rim.rotation.x = Math.PI / 2; rim.position.y = 0.01; wheel.add(rim);
      var slots = evs.map(function (it, i) {
        var a = i / Math.max(1, N) * Math.PI * 2;
        var sg = K.group(wheel, Math.sin(a) * r, 0, Math.cos(a) * r);
        K.cyl(sg, 0.22, 0.26, 0.28, K.mat('#3a3048'), 0, 0, 0, 12);
        var mdl = DM.Art3D.evidenceModel(it.ev.icon); mdl.scale.setScalar(0.42); mdl.position.y = 0.62;
        sg.add(mdl);
        var halo = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.012, 6, 32), K.glow('#ff4b67', 0.9)); halo.rotation.x = Math.PI / 2; halo.position.y = 0.3; halo.visible = false; sg.add(halo);
        var tag = el('div', 'ev3d-tag', L, it.ev.name);
        mdl.userData.slot = i;
        return { it: it, g: sg, mdl: mdl, ang: a, halo: halo, tag: tag };
      });
      if (!N) { det.textContent = '（手上还没有证据）'; go.disabled = true; }
      var rot = 0;
      function choose(i) {
        if (!N) return;
        sel = (i + N) % N; DM.Audio.se('cursor');
        var s = slots[sel];
        Core.clear(det);
        det.appendChild(Core.canvasFrom(Core.art.icon(s.it.ev.icon)));
        el('h3', '', det, s.it.ev.name);
        el('p', '', det, evDesc(s.it.id, s.it.ev));
      }
      var camP = mind(0, 1.05, r + 2.5), camL = mind(0, 0.45, r - 0.2);
      R.cam.set(camP, camL, 42);
      onTick(function (dt, t) {
        if (!N) return;
        var want = -slots[sel].ang, d = wrapPi(want - rot);
        rot += d * Math.min(1, dt * 7); wheel.rotation.y = rot;
        slots.forEach(function (s, i) {
          var on = i === sel;
          s.mdl.rotation.y = on ? t * 1.2 : s.mdl.rotation.y * 0.9;
          var k = on ? 0.52 : 0.38; s.mdl.scale.setScalar(s.mdl.scale.x + (k - s.mdl.scale.x) * Math.min(1, dt * 8));
          s.mdl.position.y = 0.62 + (on ? Math.sin(t * 2) * 0.04 + 0.08 : 0);
          var wp = s.g.getWorldPosition(tmpM); wp.y += 0.2;
          var q = pin(s.tag, wp);
          s.tag.classList.toggle('on', on);
          s.tag.style.opacity = q.z > 0.995 ? 0 : '';
        });
      });
      view.addEventListener('click', function (e) {
        e.stopPropagation();
        var p = Core.toLocal(e.clientX, e.clientY);
        var hit = R.raycast(p.x, p.y, slots.map(function (s) { return s.g; }));
        if (!hit.length) return;
        for (var j = 0; j < slots.length; j++) { var o = hit[0].object; while (o && o !== slots[j].g) o = o.parent; if (o) { if (j === sel) doPresent(); else choose(j); return; } }
      });
      lb.addEventListener('click', function (e) { e.stopPropagation(); choose(sel - 1); });
      rb.addEventListener('click', function (e) { e.stopPropagation(); choose(sel + 1); });
      go.addEventListener('click', function (e) { e.stopPropagation(); doPresent(); });
      function doPresent() {
        if (!N || over) return;
        var s = slots[sel];
        if (s.it.id === def.answer) { over = true; ctl = null; active = null; succeed('就是这个！').then(done); return; }
        if (wrong(L, ban, def, state, '……不，不是这个。') && !highlight) {
          highlight = true; slots.forEach(function (x) { if (x.it.id === def.answer) { x.halo.visible = true; x.tag.classList.add('hl'); } });
        }
      }
      active = { key: function (e) {
        if (UI.modalOpen()) return false;
        if (e.key === 'ArrowLeft') { choose(sel - 1); return true; }
        if (e.key === 'ArrowRight') { choose(sel + 1); return true; }
        if (e.key === 'Enter' || e.key === ' ') { doPresent(); return true; }
        return false;
      } };
      function idxOf(id) { for (var j = 0; j < N; j++) if (slots[j].it.id === id) return j; return -1; }
      ctl = { solve: function () { var j = idxOf(def.answer); if (j < 0) { console.warn('出示：手上没有答案证据', def.answer); over = true; done(); return; } choose(j); doPresent(); },
              fail: function () { var j = idxOf(def.answer); choose(j + 1); if (slots[sel].it.id !== def.answer) doPresent(); } };
      choose(0);
      msg(L, '在脑海中转动证物转盘（←/→ 或点击），选中后「出示」。', true);
    });
  }

  // ======================================================
  // 指认 / 投票 共用：转身面对每一个人
  // ======================================================
  // 返回 {targets:[{id, head(Vector3), actor}], camPos, select(i), destroy()}
  function lineUp(options) {
    var ring = R.view.trial && R.ring();
    var inRing = ring && options.every(function (c) { var s = R.seatOf(c); return s && s.actor && !s.judge; });
    var targets = [], center;
    if (inRing) {
      center = ring.center.clone(); center.y = 1.5;
      options.forEach(function (c) { var s = R.seatOf(c); targets.push({ id: c, actor: s.actor, seat: s }); });
      R.setMode('game');
    } else {
      mindSpace('#1e1424', '#060408', '#c8243f');
      center = mind(0, 1.5, 0);
      var n = options.length, rr = Math.max(2.4, n * 0.5);
      options.forEach(function (c, i) {
        var a = -0.9 + (n > 1 ? i / (n - 1) * 1.8 : 0.9);
        var act = C3.build(c), x = Math.sin(a) * rr, z = -Math.cos(a) * rr;
        act.root.position.set(MIND.x + x, MIND.y, MIND.z + z);
        act.lookAt(MIND.x, MIND.z, true); act.setExpr('normal'); act.setPose('normal');
        F.group.add(act.root);
        var pod = K.cyl(F.group, 0.45, 0.5, 0.06, K.mat('#2a2030'), MIND.x + x, MIND.y - 0.06, MIND.z + z, 20);
        targets.push({ id: c, actor: act, own: true });
      });
    }
    // 光柱
    var beamM = K.glow('#ffd88a', 0.09), beam = K.cyl(F.group, 0.42, 0.55, 4, beamM, 0, -0.2, 0, 18); beam.castShadow = false;
    beamM.depthWrite = false;
    var yaw = null, sel = 0, h = new THREE.Vector3(), look = new THREE.Vector3(), camP = new THREE.Vector3();
    function headOf(t) { return t.actor.headWorld(h); }
    function aimYaw(i) { var p = targets[i].actor.root.position; return Math.atan2(p.x - center.x, p.z - center.z); }
    yaw = aimYaw(0);
    onTick(function (dt, t) {
      targets.forEach(function (tg) { if (tg.own) { tg.actor.talking = false; tg.actor.update(dt, t); } });
      var d = wrapPi(aimYaw(sel) - yaw); yaw += d * Math.min(1, dt * 5);
      var tg = targets[sel], hp = headOf(tg);
      var back = 0.6;
      camP.set(center.x - Math.sin(yaw) * back, center.y + 0.05, center.z - Math.cos(yaw) * back);
      look.set(hp.x, hp.y - 0.2, hp.z);
      R.cam.to(camP, look, 34, 9);
      var p = tg.actor.root.position; beam.position.set(p.x, p.y - 0.2, p.z);
    });
    R.cam.set(new THREE.Vector3(center.x, center.y + 0.6, center.z), new THREE.Vector3(center.x, center.y, center.z - 2), 50);
    return {
      targets: targets,
      select: function (i) { sel = (i + targets.length) % targets.length; targets.forEach(function (tg, j) { if (j === sel && tg.actor) tg.actor.lookAt(center.x, center.z, false); }); return sel; },
      sel: function () { return sel; },
      roots: function () { return targets.map(function (t) { return t.actor.root; }); },
      restore: function () { targets.forEach(function (tg) { if (!tg.own) { tg.actor.setExpr('normal'); tg.actor.setPose(tg.seat ? tg.seat.pose : 'normal'); } }); }
    };
  }
  function pickUI(L, lu, onPick, label) {
    var view = viewDiv(L);
    var tags = lu.targets.map(function (tg, i) {
      var b = el('button', 'pick3d', L, Core.charName(tg.id));
      b.style.borderColor = Core.charColor(tg.id);
      b.addEventListener('click', function (e) { e.stopPropagation(); if (lu.sel() === i) onPick(i); else { DM.Audio.se('cursor'); lu.select(i); mark(); } });
      return b;
    });
    var foot = el('div', 'ev3d-foot', L);
    var lb = el('button', 'btn', foot, '◀'), go = el('button', 'btn gold', foot, label), rb = el('button', 'btn', foot, '▶');
    lb.addEventListener('click', function (e) { e.stopPropagation(); DM.Audio.se('cursor'); lu.select(lu.sel() - 1); mark(); });
    rb.addEventListener('click', function (e) { e.stopPropagation(); DM.Audio.se('cursor'); lu.select(lu.sel() + 1); mark(); });
    go.addEventListener('click', function (e) { e.stopPropagation(); onPick(lu.sel()); });
    view.addEventListener('click', function (e) {
      e.stopPropagation();
      var p = Core.toLocal(e.clientX, e.clientY), hit = R.raycast(p.x, p.y, lu.roots());
      if (!hit.length) return;
      lu.targets.forEach(function (tg, i) { var o = hit[0].object; while (o && o !== tg.actor.root) o = o.parent; if (o) { if (lu.sel() === i) onPick(i); else { DM.Audio.se('cursor'); lu.select(i); mark(); } } });
    });
    var hv = new THREE.Vector3();
    onTick(function () {
      lu.targets.forEach(function (tg, i) { tg.actor.headWorld(hv); hv.y += 0.42; pin(tags[i], hv); });
    });
    function mark() { tags.forEach(function (t, i) { t.classList.toggle('sel', i === lu.sel()); }); }
    mark();
    active = { key: function (e) {
      if (UI.modalOpen()) return false;
      if (e.key === 'ArrowLeft') { lu.select(lu.sel() - 1); mark(); DM.Audio.se('cursor'); return true; }
      if (e.key === 'ArrowRight') { lu.select(lu.sel() + 1); mark(); DM.Audio.se('cursor'); return true; }
      if (e.key === 'Enter' || e.key === ' ') { onPick(lu.sel()); return true; }
      return false;
    } };
    return { tags: tags, mark: mark };
  }

  // ======================================================
  // 指认人物
  // ======================================================
  function pick(def) {
    return new Promise(function (done) {
      var L = layer();
      var lu = lineUp(def.options);
      F.undo.push(lu.restore);
      var ban = banner(L, def.title || '指认');
      var state = { n: 0 }, over = false;
      var pr = el('div', 'g-prompt3d', L); pr.textContent = def.prompt;
      var ui = pickUI(L, lu, choose, '指认');
      function choose(i) {
        if (over) return;
        var c = def.options[i];
        lu.select(i); ui.mark();
        if (c === def.answer) {
          over = true; ctl = null; active = null;
          var a = lu.targets[i].actor; a.setExpr('shock'); a.setPose('shock');
          succeed('就是你！').then(done); return;
        }
        if (wrong(L, ban, def, state, '……不，不是这个人。')) ui.tags.forEach(function (t, j) { if (def.options[j] === def.answer) t.classList.add('hl'); });
      }
      ctl = { solve: function () { choose(def.options.indexOf(def.answer)); },
              fail: function () { var j = (def.options.indexOf(def.answer) + 1) % def.options.length; if (def.options[j] !== def.answer) choose(j); } };
      msg(L, '转身面对每一个人（←/→ 或点击），对准后按「指认」。', true);
    });
  }

  // ======================================================
  // 灵光拼字 —— 漂浮的字块
  // ======================================================
  function keyword(def) {
    return new Promise(function (done) {
      var L = layer();
      mindSpace('#10182e', '#04050c', '#8fb8ff');
      var view = viewDiv(L);
      var ban = banner(L, def.title || '灵光拼字');
      var state = { n: 0 };
      var pr = el('div', 'g-prompt3d', L); pr.textContent = def.prompt;
      var ans = Array.from(def.answer), pos = 0;
      var slots = el('div', 'kw-slots kw3d', L), slotEls = ans.map(function () { return el('div', 'kw-slot', slots); });
      var chars = ans.concat(Array.from(def.decoys || '')).filter(function (c) { return c.trim(); });
      var rnd = Core.rng(Core.hash(def.answer));
      Core.shuffle(chars, rnd);
      R.cam.set(mind(0, 0, 6.2), mind(0, -0.1, 0), 50);
      var faceCache = {};
      function faceMat(ch) {
        if (faceCache[ch]) return faceCache[ch];
        var c = document.createElement('canvas'); c.width = c.height = 128; var g = c.getContext('2d');
        g.fillStyle = '#18142a'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#d6b25e'; g.lineWidth = 8; g.strokeRect(4, 4, 120, 120);
        g.fillStyle = '#f4ecd8'; g.font = 'bold 84px ' + K.FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 64, 70);
        var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter;
        var m = new THREE.MeshLambertMaterial({ map: t, emissive: new THREE.Color('#000000'), fog: false }); m._own = true;
        return (faceCache[ch] = m);
      }
      var geo = new THREE.BoxGeometry(0.62, 0.62, 0.62);
      var cols = Math.min(6, chars.length), rows = Math.ceil(chars.length / cols);
      var cubes = chars.map(function (ch, i) {
        var m = faceMat(ch).clone(); m._own = true;
        var mesh = new THREE.Mesh(geo, m); F.group.add(mesh);
        var cx = (i % cols + 0.5) / cols - 0.5, cy = (Math.floor(i / cols) + 0.5) / rows - 0.5;
        var home = mind(cx * 6.4 + (rnd() - 0.5) * 0.5, -cy * 2.6 - 0.35 + (rnd() - 0.5) * 0.3, (rnd() - 0.5) * 1.6);
        mesh.position.copy(home);
        return { ch: ch, mesh: mesh, home: home, ph: rnd() * 6, sp: 0.5 + rnd() * 0.6, used: false, bad: 0, hl: false, fly: 0 };
      });
      var target = new THREE.Vector3();
      onTick(function (dt, t) {
        cubes.forEach(function (cb) {
          var m = cb.mesh;
          if (cb.used) {
            cb.fly += dt * 2.2;
            m.position.lerp(camPoint(0, 0.9, -2.2, target), Math.min(1, dt * 6));
            m.scale.setScalar(Math.max(0.001, 1 - cb.fly));
            m.visible = cb.fly < 1; return;
          }
          m.position.set(cb.home.x + Math.sin(t * cb.sp + cb.ph) * 0.25, cb.home.y + Math.sin(t * cb.sp * 1.3 + cb.ph * 2) * 0.18, cb.home.z + Math.cos(t * cb.sp * 0.8 + cb.ph) * 0.3);
          m.rotation.set(Math.sin(t * 0.7 + cb.ph) * 0.5, t * cb.sp * 0.6 + cb.ph, Math.cos(t * 0.5 + cb.ph) * 0.3);
          if (cb.bad > 0) { cb.bad -= dt; m.position.x += Math.sin(cb.bad * 60) * 0.06; }
          m.material.emissive.set(cb.bad > 0 ? '#801020' : cb.hl ? (Math.sin(t * 8) > 0 ? '#806010' : '#302008') : '#000000');
        });
      });
      function click(cb) {
        if (pos >= ans.length || cb.used) return;
        if (cb.ch === ans[pos]) {
          DM.Audio.se('ok');
          cb.used = true;
          slotEls[pos].textContent = cb.ch; slotEls[pos].classList.add('fill');
          pos++;
          cubes.forEach(function (x) { x.hl = false; });
          if (pos >= ans.length) { ctl = null; setTimeout(function () { succeed('原来如此！').then(done); }, 300); }
          else if (state.n >= thresholds().hl) hlNext();
        } else {
          cb.bad = 0.35;
          if (wrong(L, ban, def, state, '……这个字接不上。')) hlNext();
        }
      }
      function hlNext() { for (var i = 0; i < cubes.length; i++) if (!cubes[i].used && cubes[i].ch === ans[pos]) { cubes[i].hl = true; break; } }
      view.addEventListener('click', function (e) {
        e.stopPropagation();
        var p = Core.toLocal(e.clientX, e.clientY);
        var hit = R.raycast(p.x, p.y, cubes.filter(function (c) { return !c.used; }).map(function (c) { return c.mesh; }));
        if (!hit.length) return;
        cubes.forEach(function (c) { if (c.mesh === hit[0].object) click(c); });
      });
      // 键盘：直接输入汉字也可以（输入法上屏后按回车）
      var inp = el('input', 'kw-input', L); inp.placeholder = '也可以直接输入';
      inp.addEventListener('click', function (e) { e.stopPropagation(); });
      inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') { Array.from(inp.value).forEach(function (ch) { var c = null; cubes.forEach(function (x) { if (!c && !x.used && x.ch === ch) c = x; }); if (c) click(c); }); inp.value = ''; } });
      ctl = {
        solve: function () { while (pos < ans.length) { var c = null; cubes.forEach(function (x) { if (!c && !x.used && x.ch === ans[pos]) c = x; }); if (!c) break; click(c); } },
        fail: function () { var c = null; cubes.forEach(function (x) { if (!c && !x.used && x.ch !== ans[pos]) c = x; }); if (c) click(c); }
      };
      msg(L, '黑暗中漂浮着一些字。按正确的顺序点中它们，拼出那个词。', true);
    });
  }

  // ======================================================
  // 推理回廊 —— 一问一组门
  // ======================================================
  function logic(def) {
    return new Promise(function (done) {
      var L = layer();
      mindSpace('#1a0f2e', '#05040a', '#d6b25e');
      viewDiv(L);
      var ban = banner(L, def.title || '推理回廊');
      var qs = def.questions, qi = 0, state = { n: 0 };
      var SEG = 12;
      // 回廊：一串发光的门框环 + 地面
      var ringM = K.glow('#d6b25e', 0.55), floorM = K.mat({ color: '#141020', emissive: '#08060e', unique: true }); floorM._own = true;
      var len = SEG * (qs.length + 2);
      var floor = K.box(F.group, 5, 0.05, len, floorM, MIND.x, MIND.y - 1.6, MIND.z - len / 2 + 4);
      for (var z = 4; z > -len + 4; z -= 2) {
        var rg = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.02, 4, K.voxel() ? 8 : 40), ringM);
        rg.position.set(MIND.x, MIND.y + 0.3, MIND.z + z); F.group.add(rg);
      }
      var camZ = 6, camZto = 6, box = null, doors = [];
      var camP = new THREE.Vector3(), look = new THREE.Vector3();
      onTick(function (dt, t) {
        camZ += (camZto - camZ) * Math.min(1, dt * 2.6);
        camP.set(MIND.x + Math.sin(t * 0.4) * 0.05, MIND.y - 0.25, MIND.z + camZ);
        look.set(MIND.x, MIND.y - 0.35, MIND.z + camZ - 6);
        R.cam.set(camP, look, 52);
        doors.forEach(function (d) {
          d.leaf.rotation.y += ((d.open ? -1.7 : 0) - d.leaf.rotation.y) * Math.min(1, dt * 5);
          if (d.bad > 0) { d.bad -= dt; d.leafM.emissive.set('#a01828'); } else d.leafM.emissive.set(d.hl ? (Math.sin(t * 8) > 0 ? '#6a5010' : '#201808') : '#000000');
          var c = d.face.clone().applyMatrix4(d.leaf.matrixWorld);
          placeQ(d.lab, c, d.w * 0.92, d.yaw + d.leaf.rotation.y, 0);
          d.lab.style.opacity = d.open ? Math.max(0, 1 + d.leaf.rotation.y) : 1;
        });
      });
      function clearDoors() { doors.forEach(function (d) { F.group.remove(d.g); K.dispose(d.g); d.lab.remove(); }); doors = []; }
      function ask() {
        clearDoors();
        var q = qs[qi], n = q.opts.length;
        if (box) box.remove();
        box = el('div', 'logic3d-q', L);
        el('div', 'qn', box, '第 ' + (qi + 1) + ' 问 / 共 ' + qs.length + ' 问');
        el('div', 'q', box, q.q);
        var dz = MIND.z - qi * SEG - 1.2;
        var local = { n: 0 }, w = n > 3 ? 1.25 : 1.5, gap = 0.18, tot = n * w + (n - 1) * gap;
        q.opts.forEach(function (o, j) {
          var x = MIND.x - tot / 2 + w / 2 + j * (w + gap);
          var g = K.group(F.group, x, MIND.y - 1.6, dz);
          K.box(g, w + 0.16, 0.1, 0.2, K.mat('#4a3c28'), 0, 2.3, 0);
          K.box(g, 0.08, 2.3, 0.2, K.mat('#4a3c28'), -w / 2 - 0.04, 0, 0);
          K.box(g, 0.08, 2.3, 0.2, K.mat('#4a3c28'), w / 2 + 0.04, 0, 0);
          var leafM = K.mat({ color: '#2a2034', unique: true }); leafM._own = true;
          var leaf = K.group(g, -w / 2, 0, 0);
          K.box(leaf, w, 2.3, 0.06, leafM, w / 2, 0, 0);
          var knob = K.sphere(leaf, 0.04, K.mat('#d6b25e'), w - 0.15, 1.1, 0.05);
          var lab = q3d(L, 'door3d', 300);
          el('div', 'k', lab, ['Ａ', 'Ｂ', 'Ｃ', 'Ｄ'][j]);
          el('div', 't', lab, o);
          var d = { w: w, g: g, leaf: leaf, leafM: leafM, lab: lab, face: new THREE.Vector3(w / 2, 1.3, 0.04), yaw: 0, open: false, bad: 0, hl: false, j: j };
          lab.addEventListener('click', function (e) { e.stopPropagation(); pickDoor(d); });
          doors.push(d);
        });
        camZto = (MIND.z - qi * SEG + 2.6) - MIND.z;
        function pickDoor(d) {
          if (box._done) return;
          if (d.j === q.a) {
            box._done = true; d.open = true;
            DM.Audio.se('door');
            qi++;
            if (qi >= qs.length) { ctl = null; active = null; camZto -= 5; setTimeout(function () { box.remove(); succeed('推理贯通！').then(done); }, 700); }
            else { camZto -= 6; setTimeout(function () { DM.Audio.se('slash'); ask(); }, 900); }
          } else {
            local.n++; d.bad = 0.4;
            var hl = wrong(L, ban, def, state, '……不对，再想想。');
            if (hl || local.n >= thresholds().hl) doors[q.a].hl = true;
          }
        }
        active = { key: function (e) {
          if (UI.modalOpen()) return false;
          var k = e.key.toUpperCase(), m = { A: 0, B: 1, C: 2, D: 3, '1': 0, '2': 1, '3': 2, '4': 3 }[k];
          if (m != null && doors[m]) { pickDoor(doors[m]); return true; }
          return false;
        } };
        ctl = { solve: function () { pickDoor(doors[q.a]); }, fail: function () { pickDoor(doors[(q.a + 1) % n]); } };
      }
      DM.Audio.se('heartbeat');
      ask();
    });
  }

  // ======================================================
  // 真相重演 —— 悬浮的漫画格
  // ======================================================
  function reconstruct(def) {
    return new Promise(function (done) {
      var L = layer();
      mindSpace('#2a2018', '#08060a', '#ece2c8');
      viewDiv(L);
      var ban = banner(L, def.title || '真相重演');
      var state = { n: 0 };
      var panels = def.panels, pi = 0, filled = [];
      var opts = el('div', 'recon-opts recon3d-opts', L);
      R.cam.set(mind(0, 0.25, 2.5), mind(0, 0.2, 0), 46);
      // 每一格：一块贴在 3D 空间里的米黄色画框
      var frames = panels.map(function (pnl, i) {
        var fr = q3d(L, 'recon-frame recon3d', 720);
        el('div', 'no', fr, '第 ' + (i + 1) + ' 格 / 共 ' + panels.length + ' 格');
        var parts = pnl.text.split('【？】');
        parts.forEach(function (t, j) { fr.appendChild(document.createTextNode(t)); if (j < parts.length - 1) el('span', 'blank', fr, '？'); });
        return { el: fr, p: new THREE.Vector3(), cur: mind(3 + i * 0.4, 0, -4 - i), yaw: -0.6 };
      });
      var summary = false;
      onTick(function (dt) {
        frames.forEach(function (f, i) {
          var tgt, yaw, ww = 2.2;
          if (summary) { var c = i % 2, r = Math.floor(i / 2), rows = Math.ceil(frames.length / 2); tgt = mind(-1.25 + c * 2.5, (rows - 1) / 2 * 1.0 - r * 1.0 + 0.15, -0.6); yaw = 0; ww = 2.3; }
          else if (i < pi) { tgt = mind(-2.6 - (pi - 1 - i) * 0.5, 0.75 - (pi - 1 - i) * 0.05, -1.2 - (pi - 1 - i) * 0.8); yaw = 0.7; }
          else if (i === pi) { tgt = mind(0, 0.3, 0); yaw = 0; }
          else { tgt = mind(2.6 + (i - pi - 1) * 0.4, 0.75, -1.4 - (i - pi - 1) * 0.9); yaw = -0.7; }
          f.cur.lerp(tgt, Math.min(1, dt * 5)); f.yaw += (yaw - f.yaw) * Math.min(1, dt * 5); f.ww = (f.ww || ww) + (ww - (f.ww || ww)) * Math.min(1, dt * 5);
          placeQ(f.el, f.cur, f.ww, f.yaw, 0);
          f.el.style.zIndex = String(i === pi ? 5 : 1);
          f.el.classList.toggle('dim', !summary && i !== pi);
        });
        if (summary) R.cam.to(mind(0, 0.15, 4.2), mind(0, 0.1, -0.6), 46, 2);
      });
      function render() {
        Core.clear(opts);
        var pnl = panels[pi], fr = frames[pi].el, bs = [], local = { n: 0 };
        pnl.opts.forEach(function (o, j) {
          var b = el('button', 'btn', opts, o);
          b.addEventListener('click', function (e) { e.stopPropagation(); answer(j); });
          bs.push(b);
        });
        function answer(j) {
          if (fr._done) return;
          if (j === pnl.a) {
            fr._done = true;
            DM.Audio.se('ok');
            var bl = fr.querySelector('.blank'); if (bl) bl.textContent = pnl.opts[j];
            filled.push(pnl.text.replace('【？】', '【' + pnl.opts[j] + '】'));
            bs.forEach(function (x) { x.disabled = true; });
            setTimeout(function () { pi++; if (pi >= panels.length) finish(); else render(); }, 650);
          } else {
            local.n++;
            if (wrong(L, ban, def, state, '……这一格不对。') || local.n >= thresholds().hl) bs[pnl.a].classList.add('hl');
          }
        }
        active = { key: function (e) { if (UI.modalOpen()) return false; var m = { '1': 0, '2': 1, '3': 2, '4': 3 }[e.key]; if (m != null && bs[m]) { answer(m); return true; } return false; } };
        ctl = { solve: function () { answer(pnl.a); }, fail: function () { answer((pnl.a + 1) % pnl.opts.length); } };
      }
      function finish() {
        Core.clear(opts); summary = true; active = null;
        var t = el('div', 'g-prompt3d', L); t.textContent = '真相，就是这样——';
        var f = el('div', 'ev3d-foot', L);
        var b = el('button', 'btn gold', f, '这就是真相');
        function go() { if (b._done) return; b._done = true; ctl = null; succeed('这就是真相！').then(done); }
        b.addEventListener('click', function (e) { e.stopPropagation(); go(); });
        ctl = { solve: go, fail: function () {} };
      }
      render();
    });
  }

  // ======================================================
  // 投票 —— 转身投票 + 投票滚筒
  // ======================================================
  function vote(def) {
    return new Promise(function (done) {
      var L = layer();
      var lu = lineUp(def.options);
      F.undo.push(lu.restore);
      var ban = banner(L, '投票');
      var state = { n: 0 }, over = false, voted = {};
      var pr = el('div', 'g-prompt3d', L); pr.textContent = def.prompt || '凶手是——请投下你的一票。';
      DM.Audio.se('heartbeat');
      var ui = pickUI(L, lu, choose, '投票');
      function choose(i) {
        if (over) return;
        var c = def.options[i];
        lu.select(i); ui.mark();
        if (c !== def.answer) {
          wrong(L, ban, def, state, '……真的是这个人吗？把推理再走一遍。');
          ui.tags[i].classList.add('gone'); voted[c] = true;
          return;
        }
        over = true; active = null; ctl = null;
        DM.Audio.se('gavel');
        Core.clear(L); viewDiv(L);
        slot(L, def.options, i, function () { result(c); });
      }
      function result(c) {
        var res = el('div', 'vote-result', L);
        el('div', 'r1', res, '投 票 结 果');
        var cv = Core.canvasFrom(Core.art.thumb(c, 'shock')); res.appendChild(cv);
        el('div', 'r2', res, Core.charName(c));
        var r3 = el('div', '', res, '—— 全员一致 ——'); r3.style.cssText = 'margin-top:8px;color:#ff4b67;letter-spacing:6px';
        el('div', 'tapnote', res, '点击继续');
        UI.flash('red');
        var fin = false;
        function go() { if (fin) return; fin = true; DM.Audio.se('select'); done(); }
        res.addEventListener('click', function (ev) { ev.stopPropagation(); go(); });
        active = { key: function (e) { if (e.key === 'Enter' || e.key === ' ') { go(); return true; } return false; } };
        ctl = { solve: go, fail: function () {} };
      }
      ctl = { solve: function () { choose(def.options.indexOf(def.answer)); },
              fail: function () { var j = (def.options.indexOf(def.answer) + 1) % def.options.length; if (def.options[j] !== def.answer) choose(j); } };
      msg(L, '转身面对每一个人（←/→ 或点击），对准后按「投票」。', true);
    });
  }
  // 老虎机式的投票滚筒：每一面是一个人的胸像，转动后停在被投票的人身上
  function slot(L, options, ansIdx, cb) {
    // 换到脑内空间里的一台机器前
    F.ticks.forEach(R.removeTicker); F.ticks = [];
    if (!F.mind) mindSpace('#2a0a14', '#050204', '#ff4b67');
    var n = Math.max(6, options.length), faces = [];
    for (var i = 0; i < n; i++) faces.push(options[i % options.length]);
    var target = ansIdx; // faces[ansIdx] === options[ansIdx]
    var g = K.group(F.group, MIND.x, MIND.y + 0.2, MIND.z - 1);
    var frameM = K.mat({ color: '#2a1820', emissive: '#1a0a10', unique: true }); frameM._own = true;
    K.box(g, 2.6, 0.18, 1.2, frameM, 0, 1.0, 0); K.box(g, 2.6, 0.18, 1.2, frameM, 0, -1.2, 0);
    K.box(g, 0.18, 2.4, 1.2, frameM, -1.3, -1.2, 0); K.box(g, 0.18, 2.4, 1.2, frameM, 1.3, -1.2, 0);
    var R0 = 1.0 / Math.tan(Math.PI / n) * 0.5 * 1.0, drum = K.group(g, 0, -0.1, -R0 + 0.35);
    faces.forEach(function (c, i) {
      var th = Core.art.thumb(c, 'normal'), t = new THREE.CanvasTexture(th); t.colorSpace = THREE.SRGBColorSpace;
      if (K.voxel()) { t.magFilter = THREE.NearestFilter; }
      var m = new THREE.MeshBasicMaterial({ map: t, fog: false }); m._own = true;
      var bgM = K.mat({ color: i % 2 ? '#1a1020' : '#201424', unique: true }); bgM._own = true;
      var a = i / n * Math.PI * 2, fg = K.group(drum, 0, 0, 0); fg.rotation.x = -a;
      K.box(fg, 1.9, 0.98, 0.04, bgM, 0, -0.49, R0);
      var pl = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.9), m); pl.position.set(0, 0, R0 + 0.03); fg.add(pl);
      var nm = K.textSprite(Core.charName(c), 0.16, { color: '#f4ecd8', size: 40 }); nm.material.fog = false; nm.position.set(0.68, -0.32, R0 + 0.05); fg.add(nm);
    });
    var lampM = K.glow('#ff4b67', 0.9), lamps = [];
    for (var j = 0; j < 8; j++) lamps.push(K.sphere(g, 0.05, lampM, -1.1 + j * 0.314, 1.12, 0.62));
    R.cam.set(mind(0, 0.15, 2.4), mind(0, 0.05, -1), 46);
    var ang = 0, total = Math.PI * 2 * 4 + target / n * Math.PI * 2, T = 2.6, t0 = -1, fin = false;
    DM.Audio.se('heartbeat');
    onTick(function (dt, t) {
      if (t0 < 0) t0 = t;
      var u = Math.min(1, (t - t0) / T), k = 1 - Math.pow(1 - u, 3);
      var prev = ang; ang = total * k; drum.rotation.x = ang;
      if (Math.floor(prev / (Math.PI * 2 / n)) !== Math.floor(ang / (Math.PI * 2 / n))) DM.Audio.se('cursor');
      lamps.forEach(function (l, i) { l.visible = u >= 1 ? Math.sin(t * 10) > 0 : ((Math.floor(t * 12) + i) % 2 === 0); });
      if (u >= 1 && !fin) { fin = true; setTimeout(cb, 500); }
    });
  }
})();
