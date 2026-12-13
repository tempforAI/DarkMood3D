/* 3D 搜查 / 自由行动 + 立体地图 + 自由时间
 * 原作：在一张背景图上点击 ◆ 调查点、点击人物交谈。
 * 3D 版：主角真的走进房间——
 *   移动：WASD / 方向键（Shift 跑），或点击地面走过去；拖动画面旋转镜头；
 *   调查：走近物件后按 E / 空格 / 回车，或直接点击悬浮的 ◆ 标记（会自动走过去再调查）；
 *   交谈：同样走近人物或点击人物头顶的名字。
 *   「移动」打开岛屿的立体沙盘地图，点击区域前往。
 * 剧本层面的逻辑（调查点、人物、完成条件、已查看记录、存档）与原作完全一致。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, Core = DM.Core, St = DM.State, R = DM.Render, UI = DM.UI, I = DM.Interp, K = DM.K3, C3 = DM.Char3D, Sets = DM.Sets;
  var el = Core.el, GM = DM.GAME;
  var X = DM.Explore = {};

  function frame() { var st = St.s.stack; var f = st[st.length - 1]; return f && f.kind === 'explore' ? f : null; }
  function defOf(f) { var p = I.progs[f.prog]; return p && p.def.explore ? p.def.explore[f.id] : null; }
  function placeInfo(def, id) {
    var c = def.custom && def.custom[id];
    if (c) return { bg: c.bg, variant: c.variant || null, name: c.name, area: c.area || (DM.LOCS[c.bg] || {}).area, filter: c.filter };
    var l = DM.LOCS[id] || { name: id, area: null };
    return { bg: id, variant: null, name: l.name, area: l.area };
  }
  X.placeName = function () { var f = frame(); if (!f) return ''; var d = defOf(f); return d ? placeInfo(d, f.place).name : ''; };
  function needDone(def) {
    var need = (def.done && def.done.need) || [], got = 0;
    need.forEach(function (n) { if (n.indexOf('flag:') === 0 ? St.flag(n.slice(5)) : St.hasEv(n)) got++; });
    return { got: got, total: need.length, ok: got >= need.length };
  }
  function spotKey(f, place, sp, anchors) {
    var x, y;
    if (sp.anchor && anchors[sp.anchor]) { var a = anchors[sp.anchor]; x = a[0] + a[2] / 2; y = a[1] + a[3] / 2; } else { x = sp.x || 240; y = sp.y || 135; }
    return f.id + ':' + place + ':' + (sp.anchor || (x + ',' + y));
  }

  // ---------- 运行状态 ----------
  var cur = null;          // 当前搜查的运行时数据
  var memPos = {};         // 每个场所上次站的位置
  var keys = {};

  X.open = function () {
    var f = frame(); if (!f) return;
    var def = defOf(f); if (!def) return;
    I.resume = { type: 'explore' };
    UI.showDialog(false); UI.caption('');
    var info = placeInfo(def, f.place), s = St.s.scene;
    R.setTrial(false); s.trial = false;
    R.setBg(info.bg, info.variant); s.bg = info.bg; s.variant = info.variant;
    if (def.filter || info.filter) { R.setFilter(info.filter || def.filter); s.filter = info.filter || def.filter; }
    if (def.weather) { R.setWeather(def.weather); s.weather = def.weather; }
    R.clearStage(); s.stage = [];
    var people = (def.people && def.people[f.place]) || [];
    R.setMode('explore');
    R.setSprites(people.map(function (p) { return { id: p.char, x: p.x || 240 }; }));
    build(f, def, info, people);
    I.autosave({ type: 'explore' });
  };

  function close() {
    if (cur) { R.removeTicker(cur.tick); if (cur.player && cur.player.root.parent) cur.player.root.parent.remove(cur.player.root); }
    cur = null;
    var L = UI.layers.explore; L.classList.add('hidden'); Core.clear(L);
    R.setSprites([]); R.cam.release(); R.setMode('scene');
  }

  function build(f, def, info, people) {
    if (cur) { R.removeTicker(cur.tick); }
    var L = UI.layers.explore;
    Core.clear(L); L.classList.remove('hidden');
    var set = R.set();
    var view = el('div', 'view3d ex-view', L);
    var top = el('div', 'topbar', L);
    el('span', 'mode', top, def.mode === 'investigate' ? '搜查' : '自由行动');
    el('span', 'place', top, info.name);
    var nd = needDone(def);
    if (def.mode === 'investigate' && nd.total) el('span', 'prog', top, '线索 ' + nd.got + ' / ' + nd.total);
    el('span', 'sp', top);
    function btn(label, fn, cls) { var b = el('button', 'btn small' + (cls ? ' ' + cls : ''), top, label); b.addEventListener('click', function (e) { e.stopPropagation(); DM.Audio.se('select'); fn(); }); return b; }
    if (def.places.length > 1) btn('移动', function () { openMap(f, def); });
    btn('手账', function () { DM.Menus.openNotebook(); });
    btn('菜单', function () { DM.Menus.openSystem(); });
    if (nd.ok && def.done) btn(def.mode === 'investigate' ? '结束搜查' : '继续剧情', function () { finish(f, def); }, 'gold');

    // 主角
    var pid = GM.playerId || 'ritsu';
    var player = C3.get(pid);
    R.three.root.add(player.root);
    player.setExpr('normal'); player.setPose('normal'); player.walk = 0; player.talking = false; player.sitting = false; player.root.visible = true;
    var mk = info.bg + ':' + (info.variant || '');
    var sp0 = memPos[mk] || set.spawn;
    var pp = Sets.free(set, sp0.x, sp0.z, 0.32);
    player.root.position.set(pp.x, 0, pp.z);
    player.root.rotation.y = memPos[mk] ? memPos[mk].ry : Math.PI;

    // 调查点
    var anchors = (DM.LOCS[info.bg] || {}).anchors || {};
    var items = [];
    ((def.spots && def.spots[f.place]) || []).forEach(function (sp) {
      var a3 = sp.anchor && set.anchors[sp.anchor];
      var pos, stand;
      if (a3) { pos = new THREE.Vector3(a3.x, a3.y + (a3.place === 'flat' ? 0.25 : 0.15), a3.z); stand = a3.stand; }
      else {
        var ax, ay;
        if (sp.anchor && anchors[sp.anchor]) { var a = anchors[sp.anchor]; ax = a[0] + a[2] / 2; ay = a[1] + a[3] / 2; } else { ax = sp.x || 240; ay = sp.y || 135; }
        var wx = (ax / 480 - 0.5) * set.W * 0.9, wy = Math.max(0.3, (1 - ay / 270) * 2.6), wz = set.zb + 0.6 + Math.max(0, (ay - 150) / 120) * 3;
        pos = new THREE.Vector3(wx, wy, wz); stand = { x: wx, z: wz + 1.0 };
      }
      var key = spotKey(f, f.place, sp, anchors);
      var b = el('button', 'spot3d' + (St.s.visited[key] ? ' seen' : ''), L);
      el('i', 'dia', b, '◆'); el('span', 'lb', b, sp.label);
      var it = { kind: 'spot', label: sp.label, run: sp.run, key: key, pos: pos, stand: Sets.free(set, stand.x, stand.z, 0.32), el: b };
      b.addEventListener('click', function (e) { e.stopPropagation(); DM.Audio.se('select'); goTo(it); });
      items.push(it);
    });
    // 人物
    var spr = R.sprites();
    people.forEach(function (p) {
      var s = null; spr.forEach(function (q) { if (q.id === p.char) s = q; });
      if (!s) return;
      var key = f.id + ':' + p.char;
      var b = el('button', 'person3d' + (St.s.talked[key] ? ' talked' : ''), L);
      var lb = el('span', 'lb', b, Core.charName(p.char)); lb.style.borderColor = Core.charColor(p.char);
      var head = new THREE.Vector3();
      var it = { kind: 'person', label: Core.charName(p.char), run: p.run, key: key, actor: s.actor, pos: head, el: b, char: p.char,
        stand: null };
      b.addEventListener('click', function (e) { e.stopPropagation(); DM.Audio.se('select'); goTo(it); });
      items.push(it);
    });
    var prompt = el('div', 'ex-prompt hidden', L);
    var hint = el('div', 'hint', L, items.length ? '走近 ◆ 按 E 调查 / 点击标记　WASD 移动　拖动转视角' : '这里似乎没有需要调查的东西');
    if (nd.ok && def.done && def.done.prompt) hint.textContent = def.done.prompt;
    else if (!nd.ok && allVisited(f, def)) hint.textContent = '所有地方都看过了，线索却还没齐……有些地方也许值得再仔细看一遍，或者再找人聊聊。';

    // 镜头
    var cam = { yaw: memPos[mk] ? memPos[mk].yaw : 0, pitch: set.outdoor ? 0.4 : 0.55, dist: set.outdoor ? 5.0 : 4.2 };
    var moveTo = null, pending = null, stuckT = 0, near = null;
    // 拖动 / 点击
    var drag = null;
    view.addEventListener('pointerdown', function (e) { var p = Core.toLocal(e.clientX, e.clientY); drag = { x: p.x, y: p.y, yaw: cam.yaw, pitch: cam.pitch, moved: false, id: e.pointerId }; try { view.setPointerCapture(e.pointerId); } catch (er) {} });
    view.addEventListener('pointermove', function (e) {
      if (!drag) return; var p = Core.toLocal(e.clientX, e.clientY), dx = p.x - drag.x, dy = p.y - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
      if (drag.moved) { cam.yaw = drag.yaw - dx * 0.008; cam.pitch = Core.clamp(drag.pitch + dy * 0.004, 0.08, 1.1); }
    });
    view.addEventListener('pointerup', function (e) {
      if (!drag) return; var d = drag; drag = null;
      if (d.moved) return;
      var p = Core.toLocal(e.clientX, e.clientY);
      // 点到人物？
      var hits = R.raycast(p.x, p.y, items.filter(function (i) { return i.kind === 'person'; }).map(function (i) { return i.actor.root; }));
      if (hits.length) { for (var j = 0; j < items.length; j++) { var it = items[j]; if (it.kind === 'person') { var o = hits[0].object; while (o && o !== it.actor.root) o = o.parent; if (o) { goTo(it); return; } } } }
      var g = R.rayGround(p.x, p.y, 0);
      if (g) { pending = null; moveTo = Sets.free(set, g.x, g.z, 0.32); DM.Audio.se('cursor'); }
    });
    view.addEventListener('wheel', function (e) { e.preventDefault(); cam.dist = Core.clamp(cam.dist + (e.deltaY > 0 ? 0.3 : -0.3), 2.2, set.outdoor ? 8 : 5.5); }, { passive: false });

    function goTo(it) {
      if (it.kind === 'person') { var p = it.actor.root.position, pl = player.root.position, dx = pl.x - p.x, dz = pl.z - p.z, dd = Math.hypot(dx, dz) || 1; it.stand = Sets.free(set, p.x + dx / dd * 1.0, p.z + dz / dd * 1.0, 0.32); }
      pending = it; moveTo = { x: it.stand.x, z: it.stand.z }; stuckT = 0;
      var pl2 = player.root.position;
      if (Math.hypot(pl2.x - it.stand.x, pl2.z - it.stand.z) < 0.6 || near === it) { moveTo = null; trigger(it); }
    }
    function trigger(it) {
      if (!cur || cur.busy) return; cur.busy = true;
      var lp = it.kind === 'person' ? it.actor.root.position : it.pos;
      player.lookAt(lp.x, lp.z, true); player.walk = 0;
      if (it.kind === 'person') it.actor.lookAt(player.root.position.x, player.root.position.z, true);
      memPos[mk] = { x: player.root.position.x, z: player.root.position.z, ry: player.root.rotation.y, yaw: cam.yaw };
      if (it.kind === 'spot') St.s.visited[it.key] = true; else St.s.talked[it.key] = true;
      DM.Audio.se('select');
      setTimeout(function () { runLabel(f, it.run); }, 220);
    }

    var tmp = new THREE.Vector3(), camP = new THREE.Vector3(), look = new THREE.Vector3(), q = {};
    var tick = function (dt, t) {
      if (!cur || L.classList.contains('hidden')) return;
      if (document.querySelector('.menu-layer:not(.hidden), #mapov')) { player.walk = 0; return; }
      // 键盘移动（相对镜头）
      var fx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
      var fz = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
      var pos = player.root.position, speed = keys.shift ? 5.2 : 3.0, mvx = 0, mvz = 0;
      if (fx || fz) {
        moveTo = null; pending = null;
        var cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
        mvx = fx * cy + fz * sy; mvz = -fx * sy + fz * cy;
      } else if (moveTo) {
        var dx = moveTo.x - pos.x, dz = moveTo.z - pos.z, dd = Math.hypot(dx, dz);
        if (dd < 0.12) { moveTo = null; if (pending) { var it = pending; pending = null; trigger(it); } }
        else { mvx = dx / dd; mvz = dz / dd; if (dd < 0.6) speed = Math.max(1.2, dd * 4); }
      }
      if (mvx || mvz) {
        var ml = Math.hypot(mvx, mvz); mvx /= ml; mvz /= ml;
        var ox = pos.x, oz = pos.z;
        q.x = pos.x + mvx * speed * dt; q.z = pos.z + mvz * speed * dt;
        Sets.collide(set, q, 0.3);
        pos.x = q.x; pos.z = q.z;
        var moved = Math.hypot(pos.x - ox, pos.z - oz);
        if (moveTo && moved < speed * dt * 0.25) { stuckT += dt; if (stuckT > 0.5) { moveTo = null; if (pending) { var it2 = pending; pending = null; if (Math.hypot(pos.x - it2.stand.x, pos.z - it2.stand.z) < 2.2) trigger(it2); } } } else stuckT = 0;
        var want = Math.atan2(mvx, mvz), d = want - player.root.rotation.y;
        while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
        player.root.rotation.y += d * Math.min(1, dt * 12);
        player.walk = Math.min(1, player.walk + dt * 6) * (speed > 4 ? 1.3 : 1);
      } else player.walk = Math.max(0, player.walk - dt * 6);
      player.update(dt, t);
      // 最近的可交互物
      near = null; var best = 1e9;
      items.forEach(function (it) {
        var p = it.kind === 'person' ? it.actor.root.position : it.stand;
        var dd = Math.hypot(p.x - pos.x, p.z - pos.z);
        if (it.kind === 'spot') dd = Math.min(dd, Math.hypot(it.pos.x - pos.x, it.pos.z - pos.z) - 0.6);
        if (dd < (it.kind === 'person' ? 1.7 : 1.4) && dd < best) { best = dd; near = it; }
      });
      if (near) { prompt.classList.remove('hidden'); prompt.innerHTML = '<b>E</b>　' + (near.kind === 'person' ? '交谈：' : '调查：') + near.label; }
      else prompt.classList.add('hidden');
      // 镜头：第三人称跟随
      var ty = 1.1, cp = Math.cos(cam.pitch);
      look.set(pos.x, ty, pos.z);
      var dist = cam.dist;
      for (var k = 0; k < 6; k++) {
        camP.set(pos.x + Math.sin(cam.yaw) * dist * cp, ty + Math.sin(cam.pitch) * dist + 0.3, pos.z + Math.cos(cam.yaw) * dist * cp);
        if (set.outdoor) break;
        var b = set.bounds, H = set.H || 4.2;
        if (camP.x > b.x0 - 0.25 && camP.x < b.x1 + 0.25 && camP.z > b.z0 - 0.3 && camP.z < b.z1 + 0.3 && camP.y < H - 0.25) break;
        dist *= 0.8;
      }
      if (!set.outdoor) camP.y = Math.min(camP.y, (set.H || 4.2) - 0.25);
      R.cam.to(camP, look, set.outdoor ? 50 : 56, 10);
      // DOM 标记跟随
      items.forEach(function (it) {
        if (it.kind === 'person') { it.actor.headWorld(it.pos); it.pos.y += 0.42; }
        R.project(it.pos, q);
        var vis = q.vis && q.x > -40 && q.x < Core.W + 40 && q.y > -20 && q.y < Core.H + 20;
        it.el.style.display = vis ? '' : 'none';
        if (vis) { it.el.style.transform = 'translate(' + Math.round(q.x) + 'px,' + Math.round(q.y) + 'px)'; it.el.classList.toggle('near', it === near); }
      });
    };
    R.addTicker(tick);
    cur = { f: f, def: def, tick: tick, player: player, items: items, interact: function () { if (near) trigger(near); }, busy: false };
    // 初始镜头直接到位
    tick(0.016, 0);
    R.cam.set(camP, look, set.outdoor ? 50 : 56);
  }

  // 键盘
  window.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if (!cur || UI.modalOpen() || UI.layers.explore.classList.contains('hidden')) return;
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    if (k === 'e' || k === ' ' || k === 'enter') { if (!document.querySelector('#mapov')) { e.preventDefault(); e.stopPropagation(); cur.interact(); } return; }
    if (k === 'shift' || /^[wasd]$/.test(k) || /^arrow/.test(k)) { keys[k] = true; if (/^arrow/.test(k) || k === ' ') e.preventDefault(); }
  }, true);
  window.addEventListener('keyup', function (e) { keys[(e.key || '').toLowerCase()] = false; });
  window.addEventListener('blur', function () { keys = {}; });

  function allVisited(f, def) {
    var ok = true;
    def.places.forEach(function (pl) {
      var info = placeInfo(def, pl), anchors = (DM.LOCS[info.bg] || {}).anchors || {};
      ((def.spots && def.spots[pl]) || []).forEach(function (sp) { if (!St.s.visited[spotKey(f, pl, sp, anchors)]) ok = false; });
      ((def.people && def.people[pl]) || []).forEach(function (p) { if (!St.s.talked[f.id + ':' + p.char]) ok = false; });
    });
    return ok;
  }
  function runLabel(f, label) {
    close();
    if (!I.jump(label, f.prog)) { X.open(); return; }
    I.run();
  }
  function finish(f, def) {
    close();
    St.s.stack.pop();
    I.jump(def.done.run, f.prog);
    I.run();
  }
  X.reset = function () { if (cur) close(); };
  // 自动测试用：返回当前可交互物
  X.debugItems = function () { return cur ? cur.items.map(function (i) { return { kind: i.kind, label: i.label, run: i.run }; }) : []; };
  X.debugTrigger = function (n) { if (cur && cur.items[n]) { var it = cur.items[n]; cur.player.root.position.set(it.stand ? it.stand.x : it.actor.root.position.x, 0, it.stand ? it.stand.z + 0.01 : it.actor.root.position.z + 1); cur.interact = function () {}; (function () { St.s[it.kind === 'spot' ? 'visited' : 'talked'][it.key] = true; runLabel(cur.f, it.run); })(); } };

  // ---------- 立体地图（沙盘） ----------
  var mapCache = null;
  function buildMapModel() {
    var g = new THREE.Group(), M = DM.MAP3D || {}, P = M.palette || {};
    var vox = K.voxel();
    var seaM = K.mat({ color: P.sea || '#123048', tex: 'water', rx: 6, ry: 6 });
    K.box(g, 40, 0.2, 26, seaM, 0, -0.4, 0);
    var land = K.mat({ color: P.land || '#3a4a34', tex: P.landTex || 'grass', rx: 4, ry: 4 }), cliff = K.mat({ color: P.cliff || '#4a4844', tex: 'rock', rx: 3, ry: 1 });
    var pts = [];
    Object.keys(DM.AREAS).forEach(function (k) { var m = DM.AREAS[k].map; pts.push([(m[0] / 480 - 0.5) * 20, (m[1] / 270 - 0.5) * 11.25]); });
    // 岛屿：在每个区域周围堆起地块，形成一整块陆地
    var rnd = K.rng(5);
    pts.forEach(function (p) {
      for (var i = 0; i < 5; i++) {
        var r = 1.4 + rnd() * 1.2, h = 0.5 + rnd() * 0.5;
        var c = K.cyl(g, r, r * 1.15, h, i ? land : cliff, p[0] + (rnd() - 0.5) * 2, -0.3, p[1] + (rnd() - 0.5) * 1.6, vox ? 7 : 14);
        c.rotation.y = rnd() * 3;
      }
    });
    // 把相邻区域连起来
    for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
      var a = pts[i], b = pts[j], dd = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (dd < 7) { var n = Math.ceil(dd / 1.2); for (var s = 1; s < n; s++) K.cyl(g, 1.1, 1.3, 0.55, land, a[0] + (b[0] - a[0]) * s / n, -0.3, a[1] + (b[1] - a[1]) * s / n, vox ? 7 : 12); }
    }
    // 区域模型
    var PR = DM.Props3D, models = M.models || {};
    Object.keys(DM.AREAS).forEach(function (k, idx) {
      var p = pts[idx], t = models[k] || 'house', mg = K.group(g, p[0], 0.25, p[1]), pal = { wood: '#6a5040', stone: '#7a7468', rock: '#4a4844', towerColor: '#4a4450' };
      try {
        if (t === 'tower') PR.B.tower(mg, 0.7, 3.2, 0.7, pal);
        else if (t === 'mansion') PR.B.house(mg, 2.6, 1.6, 1.4, pal, { wall: '#5a4a50', roof: '#2a2228', snow: M.snow });
        else if (t === 'hall') { K.cyl(mg, 0.8, 0.9, 0.9, K.mat('#4a4450'), 0, 0, 0); K.cyl(mg, 0.1, 0.95, 0.5, K.mat('#2a2228'), 0, 0.9, 0); }
        else if (t === 'torii') PR.B.torii(mg, 0.9, 0.9, 0.2, pal);
        else if (t === 'pier') { PR.B.pier(mg, 1.6, 0.1, 0.6, pal); PR.B.boat(K.group(mg, 0.4, -0.15, 0.7), 0.9, 0.3, 0.4, pal); }
        else if (t === 'rocks') PR.B.rocks(mg, 1.4, 0.8, 1.0, pal);
        else if (t === 'beach') K.box(mg, 2, 0.05, 1.2, K.mat({ color: '#b8a880', tex: 'sand' }), 0, 0, 0);
        else if (t === 'garden') { PR.B.fountain(mg, 0.6, 0.5, 0.6, pal); PR.B.tree(K.group(mg, 0.7, 0, 0), 0.5, 1.0, 0.5, pal); }
        else if (t === 'shrine') PR.B.shrineHall(mg, 1.4, 1.2, 1.0, pal, { snow: M.snow });
        else if (t === 'wheel') PR.B.wheel(mg, 1.0, 1.0, 0.2, pal, {});
        else if (t === 'trees') PR.B.tree(mg, 1.6, 1.4, 1.0, pal, { snow: M.snow });
        else if (t === 'bridge') K.box(mg, 2.2, 0.1, 0.4, K.mat('#5a4030'), 0, 0.2, 0);
        else PR.B.hut(mg, 1.1, 1.0, 0.9, pal, { snow: M.snow });
      } catch (e) { console.warn('map model', k, e); }
    });
    if (M.extra) M.extra(g, K, PR);
    return { group: g, pts: pts };
  }
  function mapImage() {
    if (mapCache) return mapCache;
    var mm = buildMapModel();
    var vox = K.voxel(), w = vox ? 480 : 960, h = vox ? 270 : 540;
    var setup = { fov: 40, pos: new THREE.Vector3(0, 13, 11.5), look: new THREE.Vector3(0, 0, 0.6), bg: (DM.MAP3D && DM.MAP3D.palette && DM.MAP3D.palette.bg) || '#0a1420' };
    var c = R.renderThumb(mm.group, w, h, setup);
    var cam = new THREE.PerspectiveCamera(setup.fov, 16 / 9, 0.05, 50); cam.position.copy(setup.pos); cam.lookAt(setup.look); cam.updateMatrixWorld(true);
    var screen = {};
    Object.keys(DM.AREAS).forEach(function (k, i) { var v = new THREE.Vector3(mm.pts[i][0], 0.9, mm.pts[i][1]).project(cam); screen[k] = [(v.x + 1) / 2 * 960, (1 - v.y) / 2 * 540]; });
    K.dispose(mm.group);
    return (mapCache = { canvas: c, screen: screen });
  }
  X.mapImage = mapImage;
  function openMap(f, def) {
    var L = UI.layers.explore;
    var ov = el('div', 'no-adv', L); ov.id = 'mapov';
    ov.addEventListener('click', function (e) { e.stopPropagation(); });
    var mi = mapImage();
    var mc = Core.canvasFrom(mi.canvas); mc.className = 'map3d'; ov.appendChild(mc);
    el('div', 'title', ov, GM.mapTitle || '');
    var close2 = el('button', 'btn small close', ov, '关闭');
    close2.addEventListener('click', function (e) { e.stopPropagation(); ov.remove(); });
    var groups = {}, order = [];
    def.places.forEach(function (p) {
      var info = placeInfo(def, p);
      var area = info.area && DM.AREAS[info.area] ? info.area : '_misc';
      if (!groups[area]) { groups[area] = []; order.push(area); }
      groups[area].push({ id: p, name: info.name });
    });
    var curArea = placeInfo(def, f.place).area;
    order.forEach(function (area, idx) {
      var pos = area === '_misc' ? [480, 500 - idx * 32] : mi.screen[area];
      var name = area === '_misc' ? '其他' : DM.AREAS[area].name;
      var n = el('button', 'node' + (area === curArea ? ' cur' : ''), ov, name + (groups[area].length > 1 ? ' ▾' : ''));
      n.style.left = Math.round(pos[0]) + 'px'; n.style.top = Math.round(pos[1]) + 'px';
      n.addEventListener('click', function (e) {
        e.stopPropagation(); DM.Audio.se('select');
        var list = groups[area];
        if (list.length === 1) { go(list[0].id); return; }
        var old = ov.querySelector('.rooms'); if (old) old.remove();
        var rm = el('div', 'rooms', ov);
        var lx = Math.min(pos[0] + 20, 960 - 230), ly = Math.min(pos[1] + 18, 540 - list.length * 40 - 20);
        rm.style.left = lx + 'px'; rm.style.top = Math.max(50, ly) + 'px';
        list.forEach(function (pl) {
          var b = el('button', 'btn small' + (pl.id === f.place ? ' gold' : ''), rm, pl.name);
          b.addEventListener('click', function (ev) { ev.stopPropagation(); go(pl.id); });
        });
      });
    });
    function go(id) { DM.Audio.se('door'); ov.remove(); f.place = id; close(); X.open(); }
  }

  // ---------- 自由时间：在 3D 场景里挑一个人 ----------
  var F = DM.Freetime = {};
  F.available = function () {
    var d = DM.freetimeDef; if (!d || !d.events) return [];
    var out = [], order = St.CHAPTER_ORDER, curI = order.indexOf(St.s.chapter);
    Object.keys(d.events).forEach(function (c) {
      var list = d.events[c];
      for (var idx = St.s.ft[c] || 0; idx < list.length; idx++) {
        var ev = list[idx];
        if (ev.chapters.indexOf(St.s.chapter) >= 0) { out.push({ char: c, ev: ev, idx: idx }); break; }
        var latest = Math.max.apply(null, ev.chapters.map(function (x) { return order.indexOf(x); }));
        if (latest >= curI) break;
      }
    });
    return out;
  };
  F.open = function () {
    var st = St.s.stack, f = st[st.length - 1];
    if (!f || f.kind !== 'freetime') return;
    I.resume = { type: 'freetime' };
    I.autosave({ type: 'freetime' });
    UI.showDialog(false);
    var L = UI.layers.game;
    Core.clear(L); L.classList.remove('hidden');
    var av = F.available();
    // 人物在场景中排成一排，镜头沿着队列移动；点人物或下方卡片选择
    R.clearStage(); R.setMode('game');
    var set = R.set(), row = [], n = av.length;
    var z0 = set ? set.stageZ : 1;
    av.forEach(function (a, i) {
      var act = C3.get(a.char); act.sitting = false;
      var x = (i - (n - 1) / 2) * 1.25, p = set ? Sets.free(set, x, z0 - (i % 2) * 0.35, 0.3) : { x: x, z: z0 };
      act.root.position.set(p.x, 0, p.z); act.root.rotation.y = 0; act.setExpr('smile'); act.setPose('normal'); act.root.visible = true; act.walk = 0;
      R.three.root.add(act.root); row.push(act);
    });
    var sel = 0;
    var tick = function (dt, t) {
      row.forEach(function (a, i) { a.talking = false; a.update(dt, t); a.root.rotation.y += ((i === sel ? 0 : 0) - a.root.rotation.y) * Math.min(1, dt * 6); });
      var a = row[sel]; if (!a) return;
      var h = a.headWorld(new THREE.Vector3());
      R.cam.to(new THREE.Vector3(h.x * 0.6 + 0.4, h.y + 0.1, h.z + 3.4), new THREE.Vector3(h.x, h.y - 0.35, h.z), 38, 4);
    };
    R.addTicker(tick);
    var p = el('div', 'g-panel ft-panel', L);
    var pr = el('div', 'g-prompt', p);
    pr.innerHTML = '<b>自由时间</b>　还可以和某人共度 ' + f.remaining + ' 次时光。要去找谁呢？';
    var grid = el('div', 'pick-grid', p), cards = [];
    av.forEach(function (a, i) {
      var card = el('div', 'pick-card', grid); cards.push(card);
      card.appendChild(Core.canvasFrom(Core.art.thumb(a.char, 'smile')));
      el('div', 'nm', card, Core.charName(a.char));
      var hearts = el('div', 'hearts', card, '♥'.repeat(St.s.bonds[a.char] || 0) + '♡'.repeat(Math.max(0, 3 - (St.s.bonds[a.char] || 0))));
      hearts.style.fontSize = '13px';
      if (a.ev.place && DM.LOCS[a.ev.place]) { var pl = el('div', '', card, DM.LOCS[a.ev.place].name); pl.style.cssText = 'font-size:12px;color:#8d8698'; }
      card.addEventListener('mouseenter', function () { sel = i; mark(); });
      card.addEventListener('click', function (e) {
        e.stopPropagation(); DM.Audio.se('ok');
        if (sel !== i) { sel = i; mark(); }
        St.s.ft[a.char] = a.idx + 1;
        finishFt();
        if (!I.jump(a.ev.label, 'ft')) return;
        I.run();
      });
    });
    function mark() { cards.forEach(function (c, i) { c.classList.toggle('sel', i === sel); }); }
    mark();
    var foot = el('div', 'g-foot', p);
    var skip = el('button', 'btn', foot, '不了，独自待一会儿');
    skip.addEventListener('click', function (e) {
      e.stopPropagation(); DM.Audio.se('select'); finishFt();
      var fr = St.s.stack.pop();
      St.s.prog = fr.prog; St.s.ip = fr.ip; St.s.scene = fr.scene; I.applyScene(fr.scene);
      I.run();
    });
    function finishFt() {
      R.removeTicker(tick); row.forEach(function (a) { if (a.root.parent) a.root.parent.remove(a.root); });
      L.classList.add('hidden'); Core.clear(L); R.cam.release(); R.setMode('scene');
    }
  };
})();
