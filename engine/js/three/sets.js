/* 场景构建：把原作 2D 背景的「场所 + 锚点」翻译成可走动的 3D 房间 / 户外场地。
 * 原作每个场所的锚点（480×270 画布上的矩形）决定了 3D 物件的种类和左右位置：
 *   x 方向 → 房间宽度；锚点下沿离画面底部越近 → 越靠近镜头（z 越大）；
 *   贴墙物件挂在背墙 / 侧墙，吊灯挂在天花板，地毯、脚印平铺在地上。
 * 这样剧本里所有「调查 xxx」都能在 3D 场景里找到对应的实物。
 * 每个场所的配色、尺寸、特殊造型写在 data/sets3d.js（两部各自一份）。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3, PR = DM.Props3D;
  var S = DM.Sets = {};

  var DEF_P = {
    indoor: { floor: '#5a4232', floorTex: 'wood', wall: '#5a4a52', wallTex: 'wallpaper', ceil: '#2a2228', wood: '#6a4a34', stone: '#8a8070', cloth: '#6a2a34', carpet: '#6a1a24', trim: '#3a2a22',
      bg: '#0a080c', hemiSky: '#c8b8b0', hemiGround: '#302428', hemi: 0.55, sun: '#ffe0c0', sunI: 0.7, fog: null },
    outdoor: { floor: '#4a4a40', floorTex: 'grass', wood: '#6a5040', stone: '#8a8478', rock: '#4a4844', cloth: '#5a3a3a',
      bg: '#2a3240', hemiSky: '#a8b4c8', hemiGround: '#3a3830', hemi: 0.7, sun: '#d8dce8', sunI: 0.9, fog: ['#2a3240', 18, 60] },
    cave: { floor: '#3a3634', floorTex: 'rock', wall: '#2e2c2c', wallTex: 'rock', wood: '#5a4a3a', stone: '#4a4644', rock: '#3a3836',
      bg: '#06070a', hemiSky: '#8090a0', hemiGround: '#141414', hemi: 0.4, sun: '#a0b8d0', sunI: 0.4, fog: ['#06070a', 8, 26] }
  };
  var TALL = { door: 1, sliding: 1, window: 1, shelf: 1, wardrobe: 1, fireplace: 1, piano: 1, stove: 1, painting: 1, mirror: 1, clock: 1, wineRack: 1, staircase: 1, cabinet: 1, butsudan: 1, board: 1, tools: 1, gears: 1, weights: 1, ropes: 1, knifeRack: 1 };

  function merge(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; if (b) for (k in b) o[k] = b[k]; return o; }

  // ------- 主入口 -------
  S.build = function (locId, variant) {
    var loc = (DM.LOCS && DM.LOCS[locId]) || { anchors: {} };
    var all = DM.SETS3D || {};
    var cfg = merge(all._default || {}, all[locId] || {});
    if (variant && cfg.variants && cfg.variants[variant]) cfg = merge(cfg, cfg.variants[variant]);
    var kind = cfg.kind || ((DM.GAME.outdoor || []).indexOf(locId) >= 0 ? 'outdoor' : 'indoor');
    var P = merge(DEF_P[kind], cfg.P);
    var W = cfg.W || (kind === 'outdoor' ? 18 : 12), RH = cfg.H || (kind === 'outdoor' ? 0 : 4.2);
    var zb = cfg.zb == null ? -4 : cfg.zb, zf = cfg.zf == null ? 6 : cfg.zf;
    var root = new THREE.Group(); root.name = 'set:' + locId;
    var set = {
      id: locId, variant: variant || '', kind: kind, P: P, W: W, H: RH, zb: zb, zf: zf, group: root,
      anchors: {}, lights: [], colliders: [], spinners: [], waves: [],
      stageZ: cfg.stageZ == null ? 1.4 : cfg.stageZ, stageX: cfg.stageX || [-1.8, 0, 1.8],
      bounds: { x0: -W / 2 + 0.4, x1: W / 2 - 0.4, z0: zb + 0.4, z1: zf - 0.4 },
      spawn: cfg.spawn || { x: 0, z: zf - 1.6 },
      bg: P.bg, fog: P.fog, hemi: { sky: P.hemiSky, ground: P.hemiGround, i: P.hemi }, sun: { color: P.sun, i: P.sunI, pos: cfg.sunPos || [4, 9, 6] },
      outdoor: kind === 'outdoor', cfg: cfg, night: !!cfg.night
    };
    if (cfg.empty) { set.bg = cfg.bg || '#000'; set.fog = null; set.hemi.i = 0.4; return set; }

    shell(set, cfg);
    placeAnchors(set, loc, cfg);
    if (cfg.extra) { try { cfg.extra(root, set, K, PR, variant); } catch (e) { console.warn('set extra', locId, e); } }
    if (variant === 'burnt') burn(root);
    root.traverse(function (o) { if (o.isMesh) { o.matrixAutoUpdate = true; } });
    return set;
  };

  // ------- 地面、墙、天花板 -------
  function shell(set, cfg) {
    var g = set.group, P = set.P, W = set.W, zb = set.zb, zf = set.zf, D = zf - zb, RH = set.H;
    if (set.kind === 'outdoor') {
      var gs = cfg.groundSize || 70;
      if (cfg.ground !== false) { var gr = K.box(g, gs, 0.2, gs, K.mat({ color: P.floor, tex: P.floorTex, rx: gs / 3, ry: gs / 3 }), 0, -0.2, (zb + zf) / 2 - 10); gr.castShadow = false; }
      if (cfg.deck) { var dk = cfg.deck; var dm = K.box(g, dk[0], dk[2] || 0.3, dk[1], K.mat({ color: dk[3] || P.floor, tex: dk[4] || 'planks_v', rx: dk[0] / 2, ry: dk[1] / 2 }), dk[5] || 0, -(dk[2] || 0.3), dk[6] == null ? (zb + zf) / 2 : dk[6]); dm.castShadow = false; }
      if (cfg.water) { var wt = cfg.water; var wm = K.box(g, 240, 0.1, 240, K.mat({ color: wt.color || '#1a3040', tex: 'water', rx: 60, ry: 60, rough: 0.15, metal: 0.25 }), 0, (wt.y || -0.6) - 0.1, wt.z || -60); wm.castShadow = false; wm.userData.wave = true; set.waves.push(wm); }
      if (cfg.backdrop) { var bd = cfg.backdrop, bm = K.mat({ color: bd.color || P.rock || '#4a4844', tex: bd.tex || 'rock', rx: (bd.w || W + 20) / 3, ry: (bd.h || 6) / 3 });
        var bw = K.box(g, bd.w || W + 20, bd.h || 6, 1.2, bm, bd.x || 0, 0, zb - 0.7); bw.castShadow = false;
        if (bd.top) K.box(g, bd.w || W + 20, 0.3, 1.6, K.mat({ color: bd.top, tex: 'roof', rx: 10, ry: 1 }), bd.x || 0, bd.h || 6, zb - 0.7);
        if (bd.windows) for (var wi = 0; wi < bd.windows; wi++) PR.B.window(K.group(g, -(bd.w || W + 20) / 2 + (wi + 0.5) * (bd.w || W + 20) / bd.windows, (bd.h || 6) * 0.55, zb - 0.06), 0.9, 1.3, 0.1, P, { night: true, noCurtain: true });
        set.colliders.push({ x0: -100, x1: 100, z0: zb - 2, z1: zb - 0.05 }); }
      if (cfg.path) K.box(g, cfg.path[0], 0.02, cfg.path[1], K.mat({ color: P.path || '#6a6458', tex: 'stone', rx: 2, ry: 4 }), cfg.path[2] || 0, 0, cfg.path[3] || 1);
      return;
    }
    var flm = K.mat({ color: P.floor, tex: P.floorTex, rx: W / 2, ry: D / 2 });
    var fl = K.box(g, W + 0.4, 0.2, D + 0.4, flm, 0, -0.2, (zb + zf) / 2); fl.castShadow = false;
    if (set.kind === 'cave') {
      var rm = K.mat({ color: P.wall, tex: 'rock', rx: 4, ry: 2 }), rnd = K.rng(K.hash(set.id));
      for (var i = 0; i < 26; i++) {
        var side = i % 3, s = 1.2 + rnd() * 2.2, b;
        if (side === 0) b = K.box(g, s * 1.6, RH + rnd() * 2, s, rm, -W / 2 + (i / 26) * W * 1.1, 0, zb - s / 2 + rnd() * 0.4);
        else b = K.box(g, s, RH + rnd() * 2, s * 1.6, rm, (side === 1 ? -1 : 1) * (W / 2 + s / 2 - 0.3 - rnd() * 0.5), 0, zb + rnd() * D);
        b.rotation.y = rnd() * 0.6;
      }
      K.box(g, W + 4, 0.8, D + 4, rm, 0, RH + 0.5, (zb + zf) / 2).castShadow = false;
      return;
    }
    var wm = K.mat({ color: P.wall, tex: P.wallTex, rx: W / 2, ry: RH / 2 });
    var wmS = K.mat({ color: P.wall, tex: P.wallTex, rx: D / 2, ry: RH / 2 });
    var back = K.box(g, W + 0.4, RH, 0.2, wm, 0, 0, zb - 0.1); back.castShadow = false;
    var lw = K.box(g, 0.2, RH, D + 0.4, wmS, -W / 2 - 0.1, 0, (zb + zf) / 2); lw.castShadow = false;
    var rw = K.box(g, 0.2, RH, D + 0.4, wmS, W / 2 + 0.1, 0, (zb + zf) / 2); rw.castShadow = false;
    var fw = K.box(g, W + 0.4, RH, 0.2, wm, 0, 0, zf + 0.1); fw.castShadow = false;
    var cl = K.box(g, W + 0.4, 0.2, D + 0.4, K.mat({ color: P.ceil || K.shade(P.wall, -0.4) }), 0, RH, (zb + zf) / 2); cl.castShadow = false; cl.receiveShadow = false;
    // 踢脚线与腰线
    var tr = K.mat({ color: P.trim || K.shade(P.wood, -0.3) });
    K.box(g, W, 0.16, 0.06, tr, 0, 0, zb + 0.02); K.box(g, 0.06, 0.16, D, tr, -W / 2 + 0.02, 0, (zb + zf) / 2); K.box(g, 0.06, 0.16, D, tr, W / 2 - 0.02, 0, (zb + zf) / 2);
    if (!cfg.noWainscot && P.wallTex !== 'rock' && P.wallTex !== 'stone' && P.wallTex !== 'brick') {
      var wsc = K.mat({ color: P.wainscot || K.shade(P.wood, -0.15), tex: 'planks_v', rx: W, ry: 1 });
      K.box(g, W, 1.0, 0.04, wsc, 0, 0, zb + 0.01); K.box(g, 0.04, 1.0, D, K.mat({ color: P.wainscot || K.shade(P.wood, -0.15), tex: 'planks_v', rx: D, ry: 1 }), -W / 2 + 0.01, 0, (zb + zf) / 2);
      K.box(g, 0.04, 1.0, D, K.mat({ color: P.wainscot || K.shade(P.wood, -0.15), tex: 'planks_v', rx: D, ry: 1 }), W / 2 - 0.01, 0, (zb + zf) / 2);
      K.box(g, W, 0.06, 0.08, tr, 0, 1.0, zb + 0.03);
    }
    // 前墙中间一扇门（镜头身后，走动时能看到）
    PR.B.door(K.group(g, 0, 0, zf - 0.02), 1.1, 2.3, 0.1, P);
    g.children[g.children.length - 1].rotation.y = Math.PI;
    set.colliders.push({ x0: -W / 2 - 1, x1: W / 2 + 1, z0: zf - 0.1, z1: zf + 1 });
  }

  // ------- 锚点 → 物件 -------
  function placeAnchors(set, loc, cfg) {
    var g = set.group, P = set.P, W = set.W, zb = set.zb, RH = set.H || 4.2, outdoor = set.outdoor;
    var A = loc.anchors || {}, over = cfg.anchors3d || {}, sideCount = { L: 0, R: 0 };
    var names = Object.keys(A);
    var extraNames = Object.keys(over).filter(function (n) { return !A[n] && over[n].add; });
    names = names.concat(extraNames);
    var FLOOR_LINE = cfg.floorLine || 190;
    names.forEach(function (name) {
      var a = A[name] || over[name].rect || [200, 150, 80, 60];
      var ov = over[name] || {};
      if (ov.skip) return;
      var cls = PR.classify(name);
      var type = ov.type || cls.type, place = ov.place || cls.place, sz = merge(cls.size, ov.size);
      var cx = a[0] + a[2] / 2, cy = a[1] + a[3] / 2, yb = a[1] + a[3];
      var X = (cx / 480 - 0.5) * W * 0.9;
      var sw = Math.max(0.3, a[2] / 480 * W * 0.9);
      var w = ov.w || sz.w || sw, h = ov.h || sz.h || Math.max(0.3, a[3] / FLOOR_LINE * RH), d = ov.d || sz.d || 0.5;
      if (outdoor && place === 'wall') place = 'floor';
      var x = X, y = 0, z = 0, ry = 0, side = null;
      if (ov.side) side = ov.side;
      else if (!outdoor && TALL[type] && (place === 'wall' || place === 'floor') && (cx < 64 || cx > 416) && !ov.back) side = cx < 240 ? 'L' : 'R';
      if (place === 'wall') {
        y = ov.y != null ? ov.y : (sz.y != null ? sz.y : Math.max(0, (FLOOR_LINE - yb) / FLOOR_LINE * RH));
        if (y + h > RH - 0.1) h = Math.max(0.2, RH - 0.1 - y);
        z = zb + 0.06; d = Math.min(d, 0.2);
      } else if (place === 'floor') {
        var t = Math.max(0, Math.min(1, (yb - FLOOR_LINE) / 80));
        z = zb + d / 2 + 0.08 + t * (cfg.depthSpread || 3.2);
        if (ov.y != null) y = ov.y;
      } else if (place === 'flat') {
        var t2 = Math.max(0, Math.min(1, (cy - 140) / 130));
        z = zb + 0.8 + t2 * (cfg.depthSpread || 3.2) + 0.8;
        d = ov.d || sz.d || Math.max(0.5, a[3] / 270 * 7);
        h = 0.02;
      } else if (place === 'ceil') {
        y = RH; z = ov.z != null ? ov.z : zb + 2.6; h = sz.h || 1.2;
        if (outdoor) { y = 0; place = 'floor'; }
      } else if (place === 'far') {
        z = ov.z != null ? ov.z : zb - (cfg.farDist || 10);
        w = ov.w || sz.w || sw * 1.6; h = ov.h || sz.h || 6; d = ov.d || Math.max(1, w * 0.3);
        if (!outdoor && cfg.kind !== 'cave') { place = 'wall'; z = zb + 0.06; y = ov.y != null ? ov.y : 1.2; h = Math.min(h, RH - 1.4); w = Math.min(w, 2.4); d = 0.1; }
      }
      if (side) {
        var n = sideCount[side]++;
        ry = side === 'L' ? Math.PI / 2 : -Math.PI / 2;
        x = side === 'L' ? -W / 2 + (place === 'wall' ? 0.06 : d / 2 + 0.08) : W / 2 - (place === 'wall' ? 0.06 : d / 2 + 0.08);
        z = ov.z != null ? ov.z : zb + 1.4 + n * 2.1 + w / 2 - 0.4;
      }
      if (ov.y != null && place !== 'wall') y = ov.y;
      if (ov.x != null) x = ov.x; if (ov.z != null && !side) z = ov.z; if (ov.ry != null) ry = ov.ry;
      var grp = K.group(g, x, y, z);
      grp.rotation.y = ry;
      grp.name = 'anchor:' + name;
      var res = null;
      if (type !== 'none' && PR.B[type]) {
        try { res = PR.B[type](grp, w, h, d, P, merge(merge({ snow: !!cfg.snow }, ov.opts || {}), { night: set.night })); } catch (e) { console.warn('prop', name, type, e); }
      }
      if (ov.label) {
        var lab = K.textSprite(ov.label, ov.labelH || 0.22, { color: ov.labelColor || '#2a1a08', size: 40 });
        lab.position.set(0, h * 0.5, 0.08); grp.add(lab);
        lab.material.depthTest = true;
      }
      if (res && res.light) addLight(set, grp, res.light);
      grp.traverse(function (o) { if (o.userData && (o.userData.spin || o.userData.spinZ)) set.spinners.push(o); if (o.userData && o.userData.wave) set.waves.push(o); });
      // 世界坐标中的调查点（标记悬浮在物件上方或正面）
      grp.updateMatrixWorld(true);
      var cyW = place === 'flat' ? 0.25 : place === 'ceil' ? RH - 1.0 : (place === 'wall' ? y + h * 0.5 : Math.min(h, 2.2) * 0.6);
      var fx = 0, fz = 0;
      if (place === 'wall' || place === 'floor') { var off = (place === 'wall' ? 0.2 : d / 2 + 0.1); fx = Math.sin(ry) * off; fz = Math.cos(ry) * off; }
      var ax = x + fx, az = z + fz;
      var rec = { name: name, type: type, place: place, x: ax, y: cyW, z: az, w: w, h: h, d: d, ry: ry, group: grp, side: side };
      // 站位：玩家调查时走到哪里
      var stand = place === 'ceil' || place === 'flat' ? { x: x, z: z + (place === 'flat' ? d / 2 + 0.6 : 0.8) } : { x: x + Math.sin(ry) * (d / 2 + 0.9), z: z + Math.cos(ry) * (d / 2 + 0.9) };
      if (place === 'far') stand = { x: x, z: set.zb + 1.0 };
      rec.stand = stand;
      if (ov.marker) { rec.x += ov.marker[0] || 0; rec.y = ov.marker[1] != null ? ov.marker[1] : rec.y; rec.z += ov.marker[2] || 0; }
      set.anchors[name] = rec;
      if ((place === 'floor') && type !== 'none' && !ov.noCollide && h > 0.25) {
        var hw = (side ? d : w) / 2, hd = (side ? w : d) / 2;
        set.colliders.push({ x0: x - hw, x1: x + hw, z0: z - hd, z1: z + hd, name: name });
      }
    });
  }

  function addLight(set, grp, L) {
    var pl = new THREE.PointLight(L.color, L.intensity, L.dist || 6, 1.6);
    pl.position.set(0, L.y || 1, L.z || 0);
    pl.castShadow = false;
    grp.add(pl);
    set.lights.push({ light: pl, base: L.intensity, flicker: !!L.flicker, phase: Math.random() * 10, window: !!L.ambientWindow });
  }

  // 烧毁：所有材质变暗发黑，并撒上焦黑碎块
  function burn(root) {
    var cache = {};
    root.traverse(function (o) {
      if (!o.isMesh || !o.material || o.material.isMeshBasicMaterial) return;
      var m = o.material, k = m.uuid;
      if (!cache[k]) { cache[k] = m.clone(); cache[k].color = m.color.clone().multiplyScalar(0.22).lerp(new THREE.Color('#1a1210'), 0.4); cache[k]._own = true; if (cache[k].map) cache[k].map = m.map; }
      o.material = cache[k];
    });
    var rnd = K.rng(77), ch = K.mat('#0e0a08');
    for (var i = 0; i < 24; i++) { var b = K.box(root, 0.2 + rnd() * 0.6, 0.05 + rnd() * 0.2, 0.2 + rnd() * 0.6, ch, (rnd() - 0.5) * 9, 0, -3 + rnd() * 6); b.rotation.y = rnd() * 3; }
  }

  // ------- 碰撞：把点推出所有障碍物 -------
  S.collide = function (set, p, r) {
    r = r || 0.3;
    var b = set.bounds;
    p.x = Math.max(b.x0, Math.min(b.x1, p.x)); p.z = Math.max(b.z0, Math.min(b.z1, p.z));
    for (var i = 0; i < set.colliders.length; i++) {
      var c = set.colliders[i];
      if (p.x > c.x0 - r && p.x < c.x1 + r && p.z > c.z0 - r && p.z < c.z1 + r) {
        var dl = p.x - (c.x0 - r), dr = (c.x1 + r) - p.x, dn = p.z - (c.z0 - r), df = (c.z1 + r) - p.z;
        var mn = Math.min(dl, dr, dn, df);
        if (mn === dl) p.x = c.x0 - r; else if (mn === dr) p.x = c.x1 + r; else if (mn === dn) p.z = c.z0 - r; else p.z = c.z1 + r;
      }
    }
    return p;
  };
  // 找一个离 (x,z) 最近的空地
  S.free = function (set, x, z, r) {
    var p = { x: x, z: z };
    for (var k = 0; k < 4; k++) S.collide(set, p, r || 0.35);
    return p;
  };

  // ------- 每帧动画：齿轮、水面、灯光闪烁 -------
  S.animate = function (set, t, dt) {
    if (!set) return;
    set.spinners.forEach(function (o) { if (o.userData.spin) o.rotation.y += o.userData.spin * dt; if (o.userData.spinZ) o.rotation.z += o.userData.spinZ * dt; });
    set.waves.forEach(function (o) { if (o.userData.y0 == null) o.userData.y0 = o.position.y; o.position.y = o.userData.y0 + Math.sin(t * 0.8 + o.position.x) * 0.03; });
    set.lights.forEach(function (L) {
      var k = L.flicker ? 0.82 + 0.12 * Math.sin(t * 9.3 + L.phase) + 0.08 * Math.sin(t * 23.1 + L.phase * 2) : 1;
      L.light.intensity = L.base * k * (L.mul == null ? 1 : L.mul);
    });
  };

  S.dispose = function (set) { if (set && set.group) { K.dispose(set.group); if (set.group.parent) set.group.parent.remove(set.group); } };
})();
