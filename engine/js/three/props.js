/* 程序化道具库：按锚点名称（door / window / piano / irori ...）生成 3D 物件。
 * 每个构建函数在局部坐标中工作：底面中心为原点、正面朝 +z，尺寸 w × h × d。
 * 返回值（可选）：{ light: {color, intensity, dist, y, flicker} } —— 世界会据此放置点光源。
 * 两部作品共用；场景的配色由调色板 P 提供（见 sets.js / data/sets3d.js）。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3;
  var PR = DM.Props3D = {};
  var box = K.box, cyl = K.cyl, M = K.mat;
  function m(c, o) { o = o || {}; o.color = c; return M(o); }
  function wood(P, k) { return m(k ? K.shade(P.wood, k) : P.wood, { tex: 'wood', rx: 1, ry: 1 }); }
  function glow(c, o) { return K.glow(c, o); }

  // ---------- 构建函数 ----------
  var B = PR.B = {};
  B.door = function (g, w, h, d, P, o) {
    var fr = wood(P, -0.25);
    box(g, w + 0.16, 0.12, 0.12, fr, 0, h, 0); box(g, 0.08, h, 0.12, fr, -w / 2 - 0.04, 0, 0); box(g, 0.08, h, 0.12, fr, w / 2 + 0.04, 0, 0);
    var col = o && o.color ? o.color : K.shade(P.wood, -0.1);
    box(g, w, h, 0.06, m(col, { tex: 'planks_v', rx: 2, ry: 1 }), 0, 0, -0.01);
    box(g, w * 0.36, h * 0.32, 0.02, m(K.shade(col, -0.12)), -w * 0.2, h * 0.55, 0.03); box(g, w * 0.36, h * 0.32, 0.02, m(K.shade(col, -0.12)), w * 0.2, h * 0.55, 0.03);
    box(g, w * 0.36, h * 0.3, 0.02, m(K.shade(col, -0.12)), -w * 0.2, h * 0.12, 0.03); box(g, w * 0.36, h * 0.3, 0.02, m(K.shade(col, -0.12)), w * 0.2, h * 0.12, 0.03);
    box(g, 0.06, 0.06, 0.08, m(P.metal || '#c9a25a', { metal: 0.6, rough: 0.4 }), w * 0.36, h * 0.47, 0.05);
  };
  B.sliding = function (g, w, h, d, P) { // 和式拉门 / 障子
    box(g, w, h, 0.06, wood(P, -0.2), 0, 0, 0);
    var paper = m('#f0e8d4', { tex: 'shoji', rx: Math.max(1, Math.round(w)), ry: Math.max(1, Math.round(h)) });
    box(g, w * 0.46, h * 0.92, 0.02, paper, -w * 0.25, h * 0.04, 0.03); box(g, w * 0.46, h * 0.92, 0.02, paper, w * 0.25, h * 0.04, 0.035);
  };
  B.window = function (g, w, h, d, P, o) {
    var fr = wood(P, -0.3);
    var sky = o && o.night ? '#16203a' : (P.windowSky || '#7d93ad');
    // sealed：糊了好几层纸、外面关着雨户——不透光，也不加窗光
    if (o && o.sealed) { box(g, w, h, 0.04, m('#9a8e78', { tex: 'shoji' }), 0, 0, -0.02); box(g, w + 0.14, 0.1, 0.14, fr, 0, -0.05, 0.02); box(g, w + 0.14, 0.08, 0.1, fr, 0, h, 0); box(g, 0.07, h, 0.1, fr, -w / 2, 0, 0); box(g, 0.07, h, 0.1, fr, w / 2, 0, 0); return null; }
    box(g, w, h, 0.04, glow(sky), 0, 0, -0.02);
    box(g, w + 0.14, 0.1, 0.14, fr, 0, -0.05, 0.02); box(g, w + 0.14, 0.08, 0.1, fr, 0, h, 0);
    box(g, 0.07, h, 0.1, fr, -w / 2, 0, 0); box(g, 0.07, h, 0.1, fr, w / 2, 0, 0);
    box(g, 0.05, h, 0.06, fr, 0, 0, 0); box(g, w, 0.05, 0.06, fr, 0, h * 0.5, 0);
    if (!(o && o.noCurtain)) {
      var cur = m(P.cloth || '#5a2a3a', { tex: 'fabric' });
      box(g, w * 0.22, h + 0.3, 0.06, cur, -w / 2 - w * 0.06, -0.15, 0.08); box(g, w * 0.22, h + 0.3, 0.06, cur, w / 2 + w * 0.06, -0.15, 0.08);
    }
    return { light: { color: sky, intensity: 0.35, dist: 5, y: h * 0.5, z: 0.6, ambientWindow: true } };
  };
  B.painting = function (g, w, h, d, P, o) {
    box(g, w, h, 0.06, wood(P, -0.4), 0, 0, 0);
    var c = o && o.canvas ? o.canvas : K.mix(P.cloth || '#5a3a2a', '#c8b080', 0.3);
    box(g, w * 0.84, h * 0.82, 0.02, m(c), 0, h * 0.09, 0.03);
    box(g, w * 0.3, h * 0.36, 0.01, m(K.shade(c, -0.25)), -w * 0.05, h * 0.3, 0.045);
  };
  B.mirror = function (g, w, h, d, P) {
    box(g, w, h, 0.06, wood(P, -0.3), 0, 0, 0);
    box(g, w * 0.82, h * 0.88, 0.02, m('#a8b8c8', { metal: 0.9, rough: 0.05 }), 0, h * 0.06, 0.035);
  };
  B.clock = function (g, w, h, d, P) { // 落地钟
    var wd = wood(P, -0.15);
    box(g, w, h * 0.72, d, wd, 0, 0, 0); box(g, w * 1.12, h * 0.28, d * 1.1, wd, 0, h * 0.72, 0);
    box(g, w * 0.82, w * 0.82, 0.02, m('#f2ead8'), 0, h * 0.75, d * 0.56);
    box(g, 0.03, w * 0.32, 0.01, m('#1a1418'), 0, h * 0.75 + w * 0.4, d * 0.57);
    box(g, w * 0.5, h * 0.4, 0.02, m('#c9a25a', { metal: 0.6 }), 0, h * 0.18, d * 0.5);
  };
  B.clockface = function (g, w, h, d, P) {
    cyl(g, w / 2, w / 2, 0.12, m('#f0e8d4'), 0, 0, 0).rotation.x = Math.PI / 2;
    var hands = K.group(g, 0, 0, 0.09);
    box(hands, 0.04, w * 0.4, 0.02, m('#141018'), 0, 0, 0); var hh = box(hands, 0.04, w * 0.3, 0.02, m('#141018'), 0, 0, 0); hh.rotation.z = 2.2;
  };
  B.shelf = function (g, w, h, d, P, o) {
    var wd = wood(P, -0.2);
    box(g, w, h, 0.05, wd, 0, 0, -d / 2 + 0.025); box(g, 0.06, h, d, wd, -w / 2, 0, 0); box(g, 0.06, h, d, wd, w / 2, 0, 0); box(g, w, 0.06, d, wd, 0, h - 0.06, 0);
    var rows = Math.max(2, Math.round(h / 0.45)), rnd = K.rng(K.hash('shelf' + w + h));
    for (var i = 0; i < rows; i++) {
      var y = i * (h - 0.06) / rows;
      box(g, w, 0.04, d, wd, 0, y, 0);
      if (o && o.empty) continue;
      var x = -w / 2 + 0.06;
      while (x < w / 2 - 0.12) {
        var bw = 0.05 + rnd() * 0.07, bh = (h / rows) * (0.55 + rnd() * 0.3);
        var kind = o && o.items;
        if (kind === 'bottles') { cyl(g, bw * 0.45, bw * 0.45, bh, m(['#2a4a2a', '#5a2a1a', '#3a2a4a', '#6a5020'][Math.floor(rnd() * 4)]), x + bw / 2, y + 0.04, 0); }
        else if (kind === 'jars') { box(g, bw * 1.4, bh * 0.6, d * 0.6, m(['#c8c0b0', '#8a7a60', '#a0b0b0'][Math.floor(rnd() * 3)]), x + bw / 2, y + 0.04, 0); }
        else box(g, bw, bh, d * 0.8, m(['#6a2a2a', '#2a3a5a', '#3a4a2a', '#5a4a2a', '#4a2a4a', '#8a7a5a'][Math.floor(rnd() * 6)]), x + bw / 2, y + 0.04, 0.02);
        x += bw + 0.01 + (rnd() < 0.12 ? 0.15 : 0);
      }
    }
  };
  B.cabinet = function (g, w, h, d, P, o) {
    var wd = wood(P, -0.1);
    box(g, w, h, d, wd, 0, 0, 0);
    var n = w > 1.2 ? 3 : 2;
    for (var i = 0; i < n; i++) {
      box(g, w / n - 0.06, h - 0.12, 0.02, wood(P, -0.22), -w / 2 + (i + 0.5) * w / n, 0.06, d / 2);
      box(g, 0.04, 0.12, 0.04, m('#c9a25a', { metal: 0.6 }), -w / 2 + (i + 0.5) * w / n + 0.1, h * 0.5, d / 2 + 0.02);
    }
    if (o && o.top) box(g, w * 0.3, 0.25, d * 0.5, m(o.top), w * 0.2, h, 0);
  };
  B.table = function (g, w, h, d, P, o) {
    var wd = wood(P, 0.05);
    box(g, w, 0.07, d, wd, 0, h - 0.07, 0);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) { box(g, 0.08, h - 0.07, 0.08, wd, s[0] * (w / 2 - 0.1), 0, s[1] * (d / 2 - 0.1)); });
    if (o && o.cloth) box(g, w * 1.02, 0.02, d * 0.6, m(o.cloth), 0, h, 0);
    if (o && o.items) { var rnd = K.rng(K.hash('tb' + w)); for (var i = 0; i < 4; i++) box(g, 0.18, 0.04, 0.18, m(['#f0ece4', '#c8c0b0', '#e8e0d0'][i % 3]), (rnd() - 0.5) * (w - 0.4), h, (rnd() - 0.5) * (d - 0.3)); }
  };
  B.lowtable = function (g, w, h, d, P) { var wd = wood(P, -0.1); box(g, w, 0.06, d, wd, 0, 0.32, 0); box(g, w * 0.9, 0.32, d * 0.9, wood(P, -0.3), 0, 0, 0); };
  B.desk = function (g, w, h, d, P, o) {
    var wd = wood(P, -0.05);
    box(g, w, 0.06, d, wd, 0, 0.74, 0); box(g, w * 0.32, 0.74, d * 0.92, wd, -w * 0.33, 0, 0); box(g, 0.06, 0.74, d * 0.92, wd, w / 2 - 0.05, 0, 0);
    box(g, w * 0.28, 0.12, 0.02, wood(P, -0.25), -w * 0.33, 0.55, d * 0.47);
    box(g, 0.32, 0.02, 0.24, m('#efe8d8'), w * 0.1, 0.8, 0.05);
    if (!(o && o.bare)) { box(g, 0.08, 0.22, 0.08, m('#2a2a30'), w * 0.3, 0.8, -d * 0.2); }
  };
  B.chair = function (g, w, h, d, P) {
    var wd = wood(P, -0.1); var s = Math.min(1, w / 0.5);
    box(g, 0.48 * s, 0.06, 0.48 * s, wd, 0, 0.45, 0); box(g, 0.48 * s, 0.55, 0.06, wd, 0, 0.5, -0.21 * s);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { box(g, 0.05, 0.45, 0.05, wd, q[0] * 0.2 * s, 0, q[1] * 0.2 * s); });
  };
  B.sofa = function (g, w, h, d, P) {
    var cl = m(P.sofa || P.cloth || '#5a2a2a', { tex: 'fabric' });
    box(g, w, 0.42, d, cl, 0, 0, 0); box(g, w, 0.5, d * 0.25, cl, 0, 0.42, -d * 0.375);
    box(g, 0.2, 0.28, d, cl, -w / 2 + 0.1, 0.42, 0); box(g, 0.2, 0.28, d, cl, w / 2 - 0.1, 0.42, 0);
    box(g, w * 0.44, 0.1, d * 0.6, m(K.shade(P.sofa || P.cloth || '#5a2a2a', 0.08)), -w * 0.23, 0.42, d * 0.1); box(g, w * 0.44, 0.1, d * 0.6, m(K.shade(P.sofa || P.cloth || '#5a2a2a', 0.08)), w * 0.23, 0.42, d * 0.1);
  };
  B.bed = function (g, w, h, d, P, o) {
    var wd = wood(P, -0.15);
    box(g, w, 0.35, d, wd, 0, 0, 0);
    box(g, w * 0.97, 0.18, d * 0.95, m(o && o.sheet || '#ece6dc', { tex: 'fabric' }), 0, 0.35, 0);
    box(g, w * 0.62, 0.06, d * 0.98, m(o && o.blanket || P.cloth || '#6a3040', { tex: 'fabric' }), w * 0.18, 0.53, 0);
    box(g, w * 0.16, 0.12, d * 0.6, m('#f8f4ec'), -w * 0.39, 0.53, 0);
    box(g, 0.08, 0.9, d, wd, -w / 2, 0, 0);
  };
  B.futon = function (g, w, h, d, P) { box(g, w, 0.12, d, m('#ece6dc', { tex: 'fabric' }), 0, 0, 0); box(g, w * 0.65, 0.08, d * 0.98, m(P.cloth || '#4a5a7a', { tex: 'fabric' }), w * 0.16, 0.12, 0); box(g, w * 0.14, 0.1, d * 0.5, m('#f4f0e8'), -w * 0.4, 0.12, 0); };
  B.wardrobe = function (g, w, h, d, P) { B.cabinet(g, w, h, d, P); box(g, w * 1.04, 0.1, d * 1.05, wood(P, -0.3), 0, h, 0); };
  B.fireplace = function (g, w, h, d, P, o) {
    var st = m(P.stone || '#8a8070', { tex: 'brick', rx: 2, ry: 2 });
    box(g, w, h, d, st, 0, 0, 0); box(g, w * 1.12, 0.12, d * 1.2, m(K.shade(P.stone || '#8a8070', -0.2)), 0, h, 0);
    box(g, w * 0.6, h * 0.55, 0.05, m('#120c0a'), 0, 0.05, d / 2 + 0.005);
    if (!(o && o.cold)) { box(g, w * 0.4, 0.18, 0.2, glow('#ff7a20'), 0, 0.08, d / 2 - 0.1); box(g, w * 0.22, 0.3, 0.12, glow('#ffc050'), 0, 0.12, d / 2 - 0.08); }
    return o && o.cold ? null : { light: { color: '#ff8a3a', intensity: 1.6, dist: 7, y: 0.5, z: d / 2 + 0.4, flicker: true } };
  };
  B.stove = function (g, w, h, d, P, o) { // 炉灶 / 暖炉
    var mt = m(P.stoveColor || '#2a2a30', { metal: 0.5, rough: 0.5 });
    box(g, w, Math.min(h, 0.95), d, mt, 0, 0, 0);
    var cold = o && o.cold;
    box(g, w * 0.5, 0.25, 0.02, cold ? m('#141418') : glow('#ff6a20'), 0, 0.25, d / 2 + 0.005);
    if (h > 1.2) cyl(g, 0.1, 0.1, h - 0.95, mt, w * 0.3, 0.95, -d * 0.25);
    for (var i = 0; i < 2; i++) cyl(g, 0.13, 0.13, 0.04, m('#141418'), -w * 0.25 + i * w * 0.4, Math.min(h, 0.95), 0.05);
    return cold ? null : { light: { color: '#ff7a30', intensity: 0.8, dist: 4, y: 0.4, z: d / 2 + 0.3, flicker: true } };
  };
  B.heater = function (g, w, h, d, P) { box(g, Math.max(0.4, w), 0.55, 0.35, m('#c8c0b0'), 0, 0, 0); box(g, Math.max(0.4, w) * 0.7, 0.25, 0.02, glow('#ff8040'), 0, 0.12, 0.18); return { light: { color: '#ff8a50', intensity: 0.6, dist: 3, y: 0.3, z: 0.4 } }; };
  B.sink = function (g, w, h, d, P) { box(g, w, 0.85, d, m('#d8d4cc'), 0, 0, 0); box(g, w * 0.6, 0.04, d * 0.6, m('#8a9098', { metal: 0.6 }), 0, 0.85, 0); cyl(g, 0.03, 0.03, 0.3, m('#a0a8b0', { metal: 0.8 }), 0, 0.85, -d * 0.35); };
  B.piano = function (g, w, h, d, P, o) {
    var bk = m(o && o.white ? '#efeae0' : '#141218', { rough: 0.25 });
    box(g, w, 1.25, Math.min(d, 0.65), bk, 0, 0, -0.1);
    box(g, w * 0.95, 0.06, 0.32, m('#f4f2ec'), 0, 0.72, 0.28); box(g, w * 0.95, 0.03, 0.15, m('#101014'), 0, 0.78, 0.2);
    box(g, w * 0.9, 0.72, 0.1, bk, 0, 0, 0.3);
    box(g, w * 0.4, 0.06, 0.35, bk, 0, 0.45, 0.9);
  };
  B.statue = function (g, w, h, d, P, o) { // 乌鸦雕像
    var st = m(o && o.color || '#2a2830', { metal: 0.3, rough: 0.5 });
    box(g, w * 0.8, h * 0.3, d * 0.8, m(P.stone || '#6a6460', { tex: 'stone' }), 0, 0, 0);
    box(g, w * 0.5, h * 0.35, d * 0.55, st, 0, h * 0.3, 0);
    box(g, w * 0.36, h * 0.2, d * 0.4, st, 0, h * 0.65, 0.05);
    var bk = box(g, w * 0.12, w * 0.1, d * 0.45, m('#4a4448'), 0, h * 0.72, d * 0.35); bk.rotation.x = 0.3;
    box(g, w * 0.08, w * 0.05, 0.01, glow('#c01020'), -w * 0.1, h * 0.78, d * 0.26); box(g, w * 0.08, w * 0.05, 0.01, glow('#c01020'), w * 0.1, h * 0.78, d * 0.26);
    [-1, 1].forEach(function (s) { var wg = box(g, w * 0.08, h * 0.4, d * 0.5, st, s * w * 0.3, h * 0.32, -0.05); wg.rotation.z = s * 0.25; });
  };
  B.staircase = function (g, w, h, d, P) {
    var n = 12, wd = wood(P, -0.05), cp = m(P.carpet || '#6a1a24', { tex: 'carpet' });
    for (var i = 0; i < n; i++) { box(g, w, h / n * (i + 1), d / n, wd, 0, 0, d / 2 - (i + 0.5) * d / n); box(g, w * 0.5, 0.02, d / n, cp, 0, h / n * (i + 1), d / 2 - (i + 0.5) * d / n); }
    box(g, 0.08, h * 0.3 + 0.9, 0.08, wood(P, -0.4), -w / 2, 0, d / 2);
    var rail = box(g, 0.06, 0.06, Math.hypot(d, h), wood(P, -0.4), -w / 2, h / 2 + 0.85, 0); rail.rotation.x = Math.atan2(h, d);
  };
  B.spiral = function (g, w, h, d, P) {
    var r = Math.min(w, d) / 2, n = 22, st = m(P.stone || '#7a7268', { tex: 'stone' });
    cyl(g, 0.18, 0.18, h, st, 0, 0, 0);
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 3.2, s = box(g, r, 0.12, 0.45, st, Math.cos(a) * r / 2, i * h / n, Math.sin(a) * r / 2); s.rotation.y = -a; }
  };
  B.stairs = function (g, w, h, d, P) { var n = 7, st = m(P.stone || '#7a7268', { tex: 'stone' }); for (var i = 0; i < n; i++) box(g, w, h / n * (i + 1), d / n, st, 0, 0, d / 2 - (i + 0.5) * d / n); };
  B.stairsDown = function (g, w, h, d, P) { var st = m(P.stone || '#5a544c', { tex: 'stone' }); box(g, w + 0.3, 0.06, d + 0.3, m('#0a0808'), 0, 0.001, 0); for (var i = 0; i < 4; i++) box(g, w, 0.02, d / 4, st, 0, 0.01 + i * 0.002, -d / 2 + (i + 0.5) * d / 4); box(g, w + 0.3, 1.0, 0.08, st, 0, 0, -d / 2 - 0.15); };
  B.chandelier = function (g, w, h, d, P) {
    var gold = m('#c9a25a', { metal: 0.7, rough: 0.35 });
    cyl(g, 0.02, 0.02, 0.8, gold, 0, -0.8, 0);
    cyl(g, w * 0.4, w * 0.3, 0.12, gold, 0, -1.0, 0);
    for (var i = 0; i < 6; i++) { var a = i / 6 * Math.PI * 2; box(g, 0.05, 0.14, 0.05, m('#f8f0e0'), Math.cos(a) * w * 0.38, -0.92, Math.sin(a) * w * 0.38); box(g, 0.04, 0.06, 0.04, glow('#ffd080'), Math.cos(a) * w * 0.38, -0.78, Math.sin(a) * w * 0.38); }
    return { light: { color: '#ffd8a0', intensity: 1.3, dist: 10, y: -1.0, z: 0, flicker: true } };
  };
  B.bulb = function (g, w, h, d, P, o) { // 天花板上的裸灯泡：没有灯罩，橙黄色的光
    cyl(g, 0.008, 0.008, 0.7, m('#1a1a1a'), 0, -0.7, 0); cyl(g, 0.03, 0.03, 0.06, m('#2a2a2a'), 0, -0.76, 0);
    K.sphere(g, 0.06, m('#ffd890', { emissive: '#ffa040', ei: 1.4 }), 0, -0.84, 0);
    return { light: { color: '#ffa850', intensity: o && o.intensity || 1.3, dist: 8, y: -0.85, z: 0 } };
  };
  B.hanginglamp = function (g, w, h, d, P, o) {
    cyl(g, 0.01, 0.01, 0.6, m('#2a2a2a'), 0, -0.6, 0);
    box(g, 0.24, 0.3, 0.24, m(o && o.paper ? '#f0e4c8' : '#3a3428', { emissive: '#ffb060', ei: 0.5 }), 0, -0.9, 0);
    return { light: { color: '#ffc27a', intensity: 1.1, dist: 7, y: -0.8, z: 0, flicker: !!(o && o.flicker) } };
  };
  B.lantern = function (g, w, h, d, P, o) { // 落地 / 桌上的灯、蜡烛
    var s = Math.min(0.5, Math.max(0.18, w));
    box(g, s * 0.6, h * 0.5, s * 0.6, m('#2a2420', { metal: 0.5 }), 0, 0, 0);
    box(g, s * 0.5, h * 0.4, s * 0.5, m('#ffd890', { emissive: '#ffb050', ei: 0.9 }), 0, h * 0.5, 0);
    return { light: { color: '#ffb860', intensity: 0.9, dist: 5, y: h * 0.7, z: 0, flicker: true } };
  };
  B.candle = function (g, w, h, d, P) {
    var gold = m('#c9a25a', { metal: 0.7, rough: 0.35 });
    cyl(g, 0.06, 0.1, h * 0.6, gold, 0, 0, 0);
    [-0.12, 0, 0.12].forEach(function (x) { box(g, 0.04, h * 0.25, 0.04, m('#f4ecdc'), x, h * 0.6, 0); box(g, 0.03, 0.05, 0.03, glow('#ffd060'), x, h * 0.85, 0); });
    box(g, 0.28, 0.03, 0.04, gold, 0, h * 0.58, 0);
    return { light: { color: '#ffc060', intensity: 0.8, dist: 4, y: h, z: 0, flicker: true } };
  };
  B.carpet = function (g, w, h, d, P) { box(g, w, 0.02, d, m(P.carpet || '#6a1a24', { tex: 'carpet', rx: 2, ry: 2 }), 0, 0, 0); box(g, w * 0.86, 0.022, d * 0.86, m(K.shade(P.carpet || '#6a1a24', -0.15)), 0, 0, 0); };
  B.floorArea = function (g, w, h, d, P) { box(g, w, 0.005, d, m(K.shade(P.floor || '#5a4030', -0.05), { tex: 'planks_v', rx: 3, ry: 2, transparent: true, opacity: 0.0001 }), 0, 0, 0); };
  B.crate = function (g, w, h, d, P) { var wd = wood(P, 0.1); box(g, w, h, d, m(K.shade(P.wood, 0.15), { tex: 'planks_v' }), 0, 0, 0); box(g, w * 1.02, 0.06, d * 1.02, wd, 0, h * 0.5, 0); };
  B.barrel = function (g, w, h, d, P) { cyl(g, w * 0.45, w * 0.42, h, wood(P, 0.05), 0, 0, 0); cyl(g, w * 0.46, w * 0.46, 0.04, m('#3a3a40', { metal: 0.6 }), 0, h * 0.2, 0); cyl(g, w * 0.46, w * 0.46, 0.04, m('#3a3a40', { metal: 0.6 }), 0, h * 0.78, 0); };
  B.can = function (g, w, h, d, P, o) { box(g, Math.min(w, 0.4), Math.min(h, 0.5), Math.min(w, 0.3), m(o && o.color || '#b03020', { metal: 0.4 }), 0, 0, 0); cyl(g, 0.04, 0.04, 0.08, m('#c8c8d0'), 0.08, Math.min(h, 0.5), 0); };
  B.boat = function (g, w, h, d, P) {
    var wd = m(K.shade(P.wood, 0.1), { tex: 'planks_v' });
    box(g, w * 0.8, h * 0.5, d, wd, 0, 0, 0); var bow = box(g, w * 0.25, h * 0.5, d * 0.7, wd, w * 0.48, 0, 0); bow.rotation.y = 0.0; bow.scale.z = d * 0.5;
    box(g, w * 0.7, 0.04, d * 0.8, m('#2a1e16'), 0, h * 0.5, 0); box(g, 0.1, 0.05, d, wood(P), -w * 0.1, h * 0.5, 0);
  };
  B.oars = function (g, w, h, d, P) { for (var i = 0; i < 2; i++) { var o = box(g, w, 0.05, 0.06, wood(P, 0.1), 0, 0.05 + i * 0.12, i * 0.15); o.rotation.z = 0.08; box(g, 0.4, 0.04, 0.16, wood(P, 0.1), w / 2 - 0.2, 0.05 + i * 0.12, i * 0.15); } };
  B.ropes = function (g, w, h, d, P) { for (var i = 0; i < 3; i++) { var t = new THREE.Mesh(new THREE.TorusGeometry(0.22 + i * 0.03, 0.04, 6, K.voxel() ? 10 : 18), m('#a08a5a')); t.position.set((i - 1) * 0.25, h * 0.6 - i * 0.1, 0.05); g.add(t); } box(g, 0.06, 0.06, 0.15, wood(P, -0.3), 0, h * 0.85, 0); };
  B.board = function (g, w, h, d, P, o) { // 告示板 / 潮汐表 / 黑板
    var c = o && o.color || '#e8dcc0';
    box(g, w, h, 0.05, wood(P, -0.3), 0, 0, 0); box(g, w * 0.9, h * 0.86, 0.02, m(c), 0, h * 0.07, 0.03);
    if (!(o && o.blank)) for (var i = 0; i < 4; i++) box(g, w * (0.5 + (i % 2) * 0.2), h * 0.05, 0.01, m(o && o.ink || '#3a3028'), -w * 0.1, h * (0.25 + i * 0.15), 0.045);
  };
  B.plate = function (g, w, h, d, P, o) { box(g, w, h, 0.03, o && o.color ? m(o.color, o.wood ? { tex: 'planks_v' } : { metal: 0.5, rough: 0.5 }) : m('#b08a40', { metal: 0.7, rough: 0.3 }), 0, 0, 0); box(g, w * 0.7, h * 0.3, 0.01, m('#3a2a10'), 0, h * 0.35, 0.02); };
  B.switch = function (g, w, h, d, P) { box(g, 0.1, 0.14, 0.03, m('#e8e0d0'), 0, 0, 0); box(g, 0.03, 0.05, 0.03, m('#8a8070'), 0, 0.05, 0.02); };
  B.tube = function (g, w, h, d, P) { cyl(g, 0.06, 0.06, 0.2, m('#b08a40', { metal: 0.7 }), 0, 0, 0).rotation.x = Math.PI / 2; cyl(g, 0.03, 0.03, 0.6, m('#8a6a30', { metal: 0.7 }), 0, 0.05, -0.05); };
  B.phone = function (g, w, h, d, P, o) { box(g, 0.22, 0.28, 0.12, m(o && o.color || '#141216'), 0, 0, 0); box(g, 0.26, 0.06, 0.08, m('#141216'), 0, 0.28, 0.02); cyl(g, 0.05, 0.05, 0.02, m('#d8d0c0'), 0, 0.12, 0.06).rotation.x = Math.PI / 2; };
  B.gramophone = function (g, w, h, d, P) { box(g, 0.4, 0.2, 0.4, wood(P), 0, 0, 0); cyl(g, 0.16, 0.16, 0.02, m('#141014'), 0, 0.2, 0); var hn = cyl(g, 0.25, 0.03, 0.4, m('#c9a25a', { metal: 0.7 }), 0.05, 0.25, -0.1); hn.rotation.z = -0.9; };
  B.projector = function (g, w, h, d, P) { box(g, 0.4, 0.3, 0.25, m('#2a2a30', { metal: 0.5 }), 0, 0, 0); cyl(g, 0.12, 0.12, 0.04, m('#3a3a40'), -0.08, 0.3, 0).rotation.x = Math.PI / 2; cyl(g, 0.12, 0.12, 0.04, m('#3a3a40'), 0.12, 0.3, 0).rotation.x = Math.PI / 2; cyl(g, 0.05, 0.06, 0.15, m('#1a1a1e'), 0, 0.1, 0.18).rotation.x = Math.PI / 2; };
  B.screen = function (g, w, h, d, P) { box(g, w, h, 0.02, m('#ece8e0'), 0, 0, 0); box(g, w * 1.05, 0.06, 0.06, m('#2a2a2a'), 0, h, 0); };
  B.tv = function (g, w, h, d, P) { box(g, w, h * 0.7, 0.4, m('#4a3a2a'), 0, h * 0.3, 0); box(g, w * 0.7, h * 0.5, 0.02, m('#1a2420'), -w * 0.08, h * 0.4, 0.2); box(g, w * 0.9, h * 0.3, 0.36, wood(P, -0.2), 0, 0, 0); };
  B.radio = function (g, w, h, d, P) { box(g, Math.min(w, 0.5), Math.min(h, 0.3), 0.2, m('#5a4030'), 0, 0, 0); box(g, Math.min(w, 0.5) * 0.4, Math.min(h, 0.3) * 0.6, 0.01, m('#c8b890'), -Math.min(w, 0.5) * 0.2, 0.05, 0.1); };
  B.counter = function (g, w, h, d, P) { box(g, w, 1.0, d, wood(P, -0.05), 0, 0, 0); box(g, w * 1.04, 0.06, d * 1.1, wood(P, 0.1), 0, 1.0, 0); };
  B.bench = function (g, w, h, d, P) { var wd = wood(P, 0.05); box(g, w, 0.06, 0.4, wd, 0, 0.42, 0); box(g, w, 0.4, 0.05, wd, 0, 0.5, -0.18); box(g, 0.06, 0.42, 0.36, m('#2a2a30'), -w / 2 + 0.1, 0, 0); box(g, 0.06, 0.42, 0.36, m('#2a2a30'), w / 2 - 0.1, 0, 0); };
  B.easel = function (g, w, h, d, P) { var wd = wood(P, 0.15); [-1, 1].forEach(function (s) { var l = box(g, 0.05, h, 0.05, wd, s * 0.25, 0, 0); l.rotation.z = -s * 0.12; }); box(g, 0.05, h * 0.95, 0.05, wd, 0, 0, -0.3).rotation.x = -0.2; box(g, 0.6, 0.5, 0.03, m('#e8e0d0'), 0, h * 0.5, 0.05); box(g, 0.3, 0.2, 0.01, m('#6a8ac0'), -0.05, h * 0.62, 0.07); };
  B.fountain = function (g, w, h, d, P, o) {
    var st = m(P.stone || '#9a9488', { tex: 'stone' });
    cyl(g, w * 0.5, w * 0.52, 0.45, st, 0, 0, 0); cyl(g, w * 0.44, w * 0.44, 0.02, m(o && o.dry ? '#3a3a34' : '#3a6080', { rough: 0.1, metal: 0.2 }), 0, 0.42, 0);
    cyl(g, 0.12, 0.16, h * 0.7, st, 0, 0.4, 0); cyl(g, w * 0.2, w * 0.15, 0.15, st, 0, 0.4 + h * 0.7, 0);
  };
  B.greenhouse = function (g, w, h, d, P, o) {
    if (o && o.ruin) { // 废墟：只剩锈蚀歪斜的铁骨架，没有玻璃，里面长满齐腰高的野草
      var rs = m('#5a3424', { metal: 0.3, rough: 0.8 }), rr = K.rng(K.hash('gh' + w));
      [-0.5, -0.17, 0.17, 0.5].forEach(function (x, i) { [-1, 1].forEach(function (s) { var p = box(g, 0.06, h * 0.7, 0.06, rs, x * w, 0, s * d / 2); p.rotation.z = (rr() - 0.5) * 0.18; p.rotation.x = (rr() - 0.5) * 0.12; }); });
      [-1, 1].forEach(function (s) { box(g, w, 0.05, 0.05, rs, 0, h * 0.7, s * d / 2); var e = box(g, w * 0.6, 0.05, 0.05, rs, -w * 0.2, h * 0.35, s * d / 2); e.rotation.z = 0.05 * s; });
      [-0.5, 0.17].forEach(function (x) { var a = box(g, 0.05, 0.05, d * 0.6, rs, x * w, h * 0.7, d * 0.2); a.rotation.x = -0.6; var b = box(g, 0.05, 0.05, d * 0.6, rs, x * w, h * 0.7, -d * 0.2); b.rotation.x = 0.6; });
      var rg = box(g, w * 0.7, 0.05, 0.05, rs, w * 0.12, h * 0.7 + d * 0.25, 0); rg.rotation.z = -0.12;
      for (var q = 0; q < 14; q++) { var wh = 0.6 + rr() * 0.45; var wd = box(g, 0.3 + rr() * 0.4, wh, 0.25 + rr() * 0.4, m(q % 3 ? '#3a4a2a' : '#4a5430'), (rr() - 0.5) * w * 0.9, 0, (rr() - 0.5) * d * 0.85); wd.rotation.y = rr() * 3; }
      return;
    }
    var fr = m('#d8dcd8', { metal: 0.4 }), gl = m(o && o.broken ? '#7a8a80' : '#a8c8c0', { transparent: true, opacity: 0.35, rough: 0.1 });
    box(g, w, h * 0.7, d, gl, 0, 0, 0);
    var roof = box(g, w, 0.05, d * 0.6, gl, 0, h * 0.7, 0); roof.scale.y = 1;
    [-0.5, 0, 0.5].forEach(function (x) { box(g, 0.06, h * 0.7, 0.06, fr, x * w, 0, d / 2); box(g, 0.06, h * 0.7, 0.06, fr, x * w, 0, -d / 2); });
    var r1 = box(g, w, 0.06, d * 0.58, fr, 0, h * 0.7, d * 0.2); r1.rotation.x = -0.6; var r2 = box(g, w, 0.06, d * 0.58, fr, 0, h * 0.7, -d * 0.2); r2.rotation.x = 0.6;
    for (var i = 0; i < 4; i++) box(g, 0.4, 0.35, 0.3, m('#3a5a30'), (i - 1.5) * w * 0.22, 0, 0);
  };
  B.tower = function (g, w, h, d, P, o) { // 远处或身边的塔
    var st = m(P.towerColor || '#5a5460', { tex: 'stone', rx: 2, ry: 6 });
    box(g, w, h * 0.85, d, st, 0, 0, 0);
    var r = box(g, w * 1.15, h * 0.15, d * 1.15, m('#2a2430', { tex: 'roof' }), 0, h * 0.85, 0); r.scale.x = w * 0.8;
    if (!(o && o.noFace)) cyl(g, w * 0.32, w * 0.32, 0.1, m('#f0e8d4', { emissive: '#e8dcc0', ei: 0.3 }), 0, h * 0.68, d / 2).rotation.x = Math.PI / 2;
    if (!(o && o.noLit)) for (var i = 0; i < 3; i++) box(g, w * 0.18, w * 0.3, 0.04, glow('#ffd080', 0.8), 0, h * (0.2 + i * 0.15), d / 2 + 0.01);
  };
  B.gears = function (g, w, h, d, P) {
    var br = m('#8a6a3a', { metal: 0.7, rough: 0.4 });
    [[0, 0.55, 0.5], [-0.32, 0.32, 0.3], [0.35, 0.25, 0.22], [0.1, 0.8, 0.25]].forEach(function (q) {
      var r = Math.min(w, h) * q[2];
      var gr = cyl(g, r, r, 0.12, br, q[0] * w, 0, 0); gr.rotation.x = Math.PI / 2; gr.position.y = q[1] * h; gr.userData.spin = (q[2] > 0.3 ? 0.2 : -0.45);
      for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2; box(g, r * 0.22, r * 0.22, 0.12, br, q[0] * w + Math.cos(a) * r, q[1] * h + Math.sin(a) * r - r * 0.11, 0); }
    });
    box(g, w, 0.1, 0.1, m('#3a3a40', { metal: 0.6 }), 0, h * 0.55, -0.1);
  };
  B.bells = function (g, w, h, d, P) { var br = m('#a8843a', { metal: 0.8, rough: 0.3 }); box(g, w, 0.12, 0.2, wood(P, -0.3), 0, h, 0); [-0.3, 0, 0.3].forEach(function (x, i) { var s = 0.5 - i * 0.1; cyl(g, s * 0.25, s * 0.5, s * 0.7, br, x * w, h - s * 0.7 - 0.1, 0); }); };
  B.drum = function (g, w, h, d, P) { var c = cyl(g, Math.min(h, 0.4), Math.min(h, 0.4), w, m('#6a5030', { metal: 0.5 }), 0, 0.42, 0); c.rotation.z = Math.PI / 2; c.position.y = 0.42; for (var i = 0; i < 12; i++) box(g, 0.04, 0.06, 0.04, m('#c8c0a0'), (i / 11 - 0.5) * w * 0.9, 0.82, 0); };
  B.hatch = function (g, w, h, d, P) { box(g, w, 0.04, d || w, wood(P, -0.3), 0, 0.005, 0); box(g, w * 0.3, 0.03, 0.06, m('#3a3a40', { metal: 0.6 }), 0, 0.04, 0); };
  B.trapdoor = function (g, w, h, d, P) { box(g, w, 0.04, w, wood(P, -0.3), 0, -0.04, 0); box(g, 0.06, 0.06, 0.2, m('#3a3a40'), 0, -0.1, 0); };
  B.birdcage = function (g, w, h, d, P) { var gold = m('#c9a25a', { metal: 0.7 }); box(g, 0.35, 0.03, 0.35, gold, 0, 0, 0); for (var i = 0; i < 8; i++) { var a = i / 8 * Math.PI * 2; box(g, 0.015, 0.45, 0.015, gold, Math.cos(a) * 0.16, 0, Math.sin(a) * 0.16); } cyl(g, 0.17, 0.02, 0.15, gold, 0, 0.45, 0); };
  B.body = function (g, w, h, d, P, o) { // 尸体：白布轮廓 + 血迹（不做写实细节）
    var len = Math.min(1.8, Math.max(1.2, w));
    box(g, len * 1.2, 0.01, 0.9, m(o && o.stain || '#4a0a12'), 0.1, 0, 0);
    box(g, len, 0.16, 0.5, m(o && o.cloth || '#e8e4dc', { tex: 'fabric' }), 0, 0.01, 0);
    box(g, 0.3, 0.2, 0.3, m(o && o.cloth || '#e8e4dc', { tex: 'fabric' }), -len / 2 - 0.1, 0.01, 0);
    box(g, len * 0.5, 0.02, 0.06, m('#c8c0b0'), 0, 0.17, 0.12);
  };
  B.cage = function (g, w, h, d, P) { var mt = m('#2a2a30', { metal: 0.6, rough: 0.4 }); box(g, w, 0.1, 0.1, mt, 0, 0, d / 2); box(g, w, 0.1, 0.1, mt, 0, h - 0.1, d / 2); for (var i = 0; i <= 8; i++) box(g, 0.05, h, 0.05, mt, -w / 2 + i * w / 8, 0, d / 2); box(g, 0.05, h, d, mt, -w / 2, 0, 0); box(g, 0.05, h, d, mt, w / 2, 0, 0); box(g, w * 0.6, 0.1, d * 0.5, m('#a8904a', { tex: 'roof' }), 0, 0, -d * 0.1); };
  B.wineRack = function (g, w, h, d, P) { var wd = wood(P, -0.1); box(g, w, h, d, wd, 0, 0, -0.05); var rows = 5, cols = Math.round(w / 0.25); for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) { var b = cyl(g, 0.05, 0.05, 0.05, m(r % 2 ? '#1e3a1e' : '#3a1218'), -w / 2 + (c + 0.5) * w / cols, 0, d / 2 - 0.02); b.rotation.x = Math.PI / 2; b.position.y = (r + 0.5) * h / rows; } };
  B.knifeRack = function (g, w, h, d, P, o) {
    box(g, w, 0.08, 0.05, wood(P, -0.2), 0, h * 0.8, 0);
    if (!(o && o.count)) { for (var i = 0; i < 5; i++) box(g, 0.04, h * 0.75, 0.01, m('#c8ccd0', { metal: 0.9, rough: 0.2 }), -w * 0.35 + i * w * 0.17, 0, 0.03); return; }
    // count：按长短依次排列（由长到短）；missing：空着的槽位（从 1 数起）
    var n = o.count, miss = o.missing || [], bl = m('#c8ccd0', { metal: 0.9, rough: 0.2 }), hd = m('#1e1614');
    for (var k = 0; k < n; k++) {
      var x = -w * 0.42 + k * (w * 0.84) / (n - 1), L = h * 0.75 * (1 - k * 0.45 / (n - 1));
      box(g, 0.035, 0.03, 0.03, m('#2a1e18'), x, h * 0.8 - 0.03, 0.035);
      if (miss.indexOf(k + 1) >= 0) continue;
      box(g, 0.035, L * 0.68, 0.008, bl, x, h * 0.8 - 0.03 - L * 0.68, 0.035); box(g, 0.03, L * 0.3, 0.025, hd, x, h * 0.8, 0.035);
    }
  };
  B.records = function (g, w, h, d, P) { B.shelf(g, w, h, d, P, {}); };
  B.weights = function (g, w, h, d, P) { var mt = m('#3a3a40', { metal: 0.7 }); cyl(g, 0.01, 0.01, h, m('#8a8a80'), -0.1, 0, 0); cyl(g, 0.01, 0.01, h, m('#8a8a80'), 0.1, 0, 0); box(g, 0.18, 0.3, 0.18, mt, -0.1, h * 0.2, 0); box(g, 0.18, 0.3, 0.18, mt, 0.1, h * 0.6, 0); };
  B.violinCase = function (g, w, h, d, P) { box(g, Math.min(w, 0.8), 0.12, 0.28, m('#3a1e1a'), 0, 0, 0); };
  B.cassette = function (g, w, h, d, P) { box(g, Math.min(w, 0.5), 0.15, 0.25, m('#2a2a30'), 0, 0, 0); box(g, 0.2, 0.01, 0.12, m('#e8e0d0'), 0, 0.15, 0); };
  B.teapot = function (g, w, h, d, P) { K.sphere(g, 0.12, m('#ece6da'), 0, 0.12, 0); cyl(g, 0.02, 0.04, 0.12, m('#ece6da'), 0.13, 0.08, 0).rotation.z = -0.8; };
  B.nightstand = function (g, w, h, d, P) { B.cabinet(g, Math.min(w, 0.6), 0.6, 0.45, P); box(g, 0.1, 0.25, 0.1, m('#e8e0d0'), 0.1, 0.6, 0); };
  B.photo = function (g, w, h, d, P) { box(g, Math.min(w, 0.5), Math.min(h, 0.4), 0.03, wood(P, -0.3), 0, 0, 0); box(g, Math.min(w, 0.5) * 0.8, Math.min(h, 0.4) * 0.75, 0.01, m('#a89a80'), 0, Math.min(h, 0.4) * 0.12, 0.02); };
  B.box = function (g, w, h, d, P, o) { box(g, Math.min(w, 0.8), Math.min(h, 0.5), Math.min(d, 0.5), m(o && o.color || K.shade(P.wood, 0.05), { tex: 'planks_v' }), 0, 0, 0); };
  B.tools = function (g, w, h, d, P) { box(g, w, h, 0.04, wood(P, -0.3), 0, 0, -0.02); [[-0.3, 0.9], [0, 1.1], [0.3, 0.8]].forEach(function (q) { box(g, 0.04, q[1], 0.04, wood(P, 0.15), q[0] * w, h * 0.1, 0.05); box(g, 0.2, 0.1, 0.02, m('#5a5a60', { metal: 0.6 }), q[0] * w, h * 0.1 + q[1], 0.05); }); };
  B.blueprints = function (g, w, h, d, P) { box(g, Math.min(w, 0.9), 0.01, 0.5, m('#3a5a9a'), 0, 0, 0); box(g, Math.min(w, 0.9) * 0.8, 0.012, 0.4, m('#9ab0e0'), 0, 0, 0); };
  B.ring = function (g, w, h, d, P) { var t = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.04, 6, 12), m('#5a5a60', { metal: 0.8 })); t.position.y = 0.2; g.add(t); box(g, 0.08, 0.3, 0.08, m('#5a5a60'), 0, -0.1, -0.06); };
  B.railing = function (g, w, h, d, P, o) {
    if (o && (o.wood || o.gap)) { // wood：刷白漆的木栏杆（漆皮斑驳、木头发黑）；gap：[x0, x1] 断开的一段
      var gp = o.gap, wm = o.wood ? m('#cfc8b8', { tex: 'planks_v' }) : m('#3a3a40', { metal: 0.5 }), dk = m('#3a3028'), ps = o.wood ? 0.09 : 0.04;
      var seg = gp ? [[-w / 2, gp[0]], [gp[1], w / 2]] : [[-w / 2, w / 2]];
      seg.forEach(function (sg) { var L = sg[1] - sg[0]; if (L <= 0.02) return; box(g, L, 0.08, 0.1, wm, (sg[0] + sg[1]) / 2, 0.98, 0); box(g, L, 0.06, 0.06, wm, (sg[0] + sg[1]) / 2, 0.45, 0); });
      for (var j = 0; j <= Math.round(w / 0.4); j++) { var px = -w / 2 + j * 0.4; if (gp && px > gp[0] - 0.02 && px < gp[1] + 0.02) continue; box(g, ps, 1.0, ps, wm, px, 0, 0); if (o.wood && j % 3 === 1) box(g, ps + 0.01, 0.3, ps + 0.01, dk, px, 0.1 + (j % 2) * 0.4, 0); }
      if (gp) { var a1 = box(g, 0.08, 0.5, 0.08, wm, gp[0] + 0.05, 0, 0); a1.rotation.z = 0.35; var a2 = box(g, 0.08, 0.35, 0.08, wm, gp[1] - 0.05, 0, 0); a2.rotation.z = -0.5; var fe = box(g, 0.03, 0.22, 0.02, m('#2a2a2e', { metal: 0.6 }), gp[0] + 0.08, 0.85, 0.06); fe.rotation.z = -0.9; }
      return;
    }
    var mt = m(o && o.rot ? '#5a4a3a' : '#3a3a40', { metal: 0.5 }); box(g, w, 0.06, 0.08, mt, 0, 1.0, 0); for (var i = 0; i <= Math.round(w / 0.4); i++) box(g, 0.04, 1.0, 0.04, mt, -w / 2 + i * 0.4, 0, 0);
  };
  B.cable = function (g, w, h, d, P, o) { var c = cyl(g, 0.025, 0.025, Math.hypot(w, h), m('#202024', { metal: 0.6 }), 0, 0, 0); c.rotation.z = Math.atan2(w, h) * (o && o.flip ? 1 : -1); c.position.y = 0; };
  B.torii = function (g, w, h, d, P, o) { var red = m(o && o.color || '#b0281c'), bk = m('#1a1416'); cyl(g, 0.16, 0.19, h, red, -w * 0.38, 0, 0); cyl(g, 0.16, 0.19, h, red, w * 0.38, 0, 0); box(g, w, 0.22, 0.32, bk, 0, h, 0); box(g, w * 0.88, 0.16, 0.24, red, 0, h * 0.8, 0); box(g, 0.24, h * 0.2, 0.08, bk, 0, h * 0.8, 0.12); };
  B.shrineHall = function (g, w, h, d, P, o) {
    var wd = m(o && o.wood || '#6a4028', { tex: 'planks_v' });
    box(g, w, 0.6, d, m(P.stone || '#7a7468', { tex: 'stone' }), 0, 0, 0);
    box(g, w * 0.9, h * 0.55, d * 0.8, wd, 0, 0.6, -d * 0.05);
    box(g, w * 0.5, h * 0.4, 0.04, m('#1a1210'), 0, 0.7, d * 0.36);
    var roofC = m(o && o.roof || '#2a2a30', { tex: 'roof', rx: 3, ry: 2 });
    var r1 = box(g, w * 1.15, 0.12, d * 0.75, roofC, 0, h * 0.55 + 0.6, d * 0.22); r1.rotation.x = 0.45;
    var r2 = box(g, w * 1.15, 0.12, d * 0.75, roofC, 0, h * 0.55 + 0.6, -d * 0.3); r2.rotation.x = -0.45;
    box(g, w * 1.1, 0.14, 0.2, roofC, 0, h * 0.55 + 0.6 + d * 0.33, -0.05);
    if (o && o.snow) { var s1 = box(g, w * 1.12, 0.12, d * 0.72, m('#eef2f6', { tex: 'snow' }), 0, h * 0.55 + 0.72, d * 0.22); s1.rotation.x = 0.45; var s2 = box(g, w * 1.12, 0.12, d * 0.72, m('#eef2f6', { tex: 'snow' }), 0, h * 0.55 + 0.72, -d * 0.3); s2.rotation.x = -0.45; }
  };
  B.house = function (g, w, h, d, P, o) {
    var wall = m(o && o.wall || '#8a7a64', { tex: o && o.wallTex || 'planks_v', rx: 2, ry: 1 });
    box(g, w, h * 0.62, d, wall, 0, 0, 0);
    var roofC = m(o && o.roof || '#3a3238', { tex: 'roof', rx: 3, ry: 2 });
    var r1 = box(g, w * 1.12, 0.12, d * 0.66, roofC, 0, h * 0.62, d * 0.2); r1.rotation.x = 0.5;
    var r2 = box(g, w * 1.12, 0.12, d * 0.66, roofC, 0, h * 0.62, -d * 0.2); r2.rotation.x = -0.5;
    if (o && o.snow) { var s1 = box(g, w * 1.1, 0.16, d * 0.62, m('#eef2f6', { tex: 'snow' }), 0, h * 0.64, d * 0.21); s1.rotation.x = 0.5; var s2 = box(g, w * 1.1, 0.16, d * 0.62, m('#eef2f6', { tex: 'snow' }), 0, h * 0.64, -d * 0.21); s2.rotation.x = -0.5; }
    box(g, w * 0.22, h * 0.42, 0.04, m('#2a2018'), -w * 0.2, 0, d / 2);
    box(g, w * 0.22, h * 0.2, 0.04, glow(o && o.dark ? '#1a2030' : '#ffcf80', 0.9), w * 0.2, h * 0.22, d / 2);
  };
  B.storehouse = function (g, w, h, d, P, o) { B.house(g, w, h, d, P, { wall: '#e8e4d8', wallTex: 'plaster', roof: '#3a3238', snow: o && o.snow, dark: true }); };
  B.pond = function (g, w, h, d, P, o) {
    var c = cyl(g, 0.5, 0.5, 0.03, m(o && o.ice ? '#b8d0dc' : (o && o.color) || '#24404a', { rough: 0.05, metal: 0.3 }), 0, 0.005, 0); c.scale.x = w; c.scale.z = d;
    var rim = cyl(g, 0.52, 0.52, 0.02, m(P.stone || '#6a6460', { tex: 'stone' }), 0, 0, 0); rim.scale.x = w; rim.scale.z = d;
    // 温泉：几团缓慢上升、旋转的白色热气
    if (o && o.steam) for (var i = 0; i < 6; i++) {
      var st = K.sphere(g, 0.35 + (i % 3) * 0.12, K.glow('#f4f6fa', 0.18), (i / 5 - 0.5) * w * 0.7, 0.4 + (i % 2) * 0.35, ((i * 7) % 5 / 4 - 0.5) * d * 0.5);
      st.scale.y = 0.6; st.userData.spin = 0.2 + i * 0.05; st.material.depthWrite = false;
    }
  };
  B.water = function (g, w, h, d, P, o) { var p = box(g, w, 0.02, d, m(o && o.color || '#20384a', { rough: 0.08, metal: 0.3, transparent: true, opacity: 0.92 }), 0, -0.02, 0); p.userData.wave = true; };
  B.rocks = function (g, w, h, d, P, o) { var rnd = K.rng(K.hash('rk' + w + h)); var st = m(o && o.color || P.rock || '#4a4844', { tex: 'rock' }); for (var i = 0; i < 4; i++) { var s = 0.3 + rnd() * 0.5; var r = box(g, s * w * 0.4, s * Math.max(0.4, h), s * d * 0.5, st, (rnd() - 0.5) * w * 0.7, 0, (rnd() - 0.5) * d * 0.5); r.rotation.y = rnd() * 3; } };
  B.cliff = function (g, w, h, d, P, o) { var st = m(o && o.color || P.rock || '#3a3a3e', { tex: 'rock', rx: 3, ry: 3 }); var rnd = K.rng(K.hash('cl' + w)); for (var i = 0; i < 5; i++) { var bw = w * (0.3 + rnd() * 0.3); var b = box(g, bw, h * (0.5 + rnd() * 0.5), d * (0.5 + rnd() * 0.5), st, (i / 4 - 0.5) * w * 0.8, 0, (rnd() - 0.5) * d * 0.3); b.rotation.y = (rnd() - 0.5) * 0.4; } };
  B.tree = function (g, w, h, d, P, o) {
    var rnd = K.rng(K.hash('tr' + w + h)); var n = Math.max(1, Math.round(w / 1.5));
    for (var i = 0; i < n; i++) {
      var x = (n === 1 ? 0 : (i / (n - 1) - 0.5) * w * 0.8), th = h * (0.75 + rnd() * 0.25);
      cyl(g, 0.1, 0.16, th * 0.35, m('#3a2a20'), x, 0, (rnd() - 0.5) * d * 0.4);
      for (var j = 0; j < 3; j++) cyl(g, 0.02, (0.9 - j * 0.25) * Math.min(1.4, w / n), th * 0.3, m(o && o.snow ? (j % 2 ? '#e8eef2' : '#2a3a34') : '#1e3424'), x, th * (0.3 + j * 0.2), 0, K.voxel() ? 6 : 10);
    }
  };
  B.sea = function (g, w, h, d, P) { B.water(g, w, h, d, P, { color: '#1a3244' }); };
  B.footprints = function (g, w, h, d, P, o) { var n = Math.round(w / 0.4); for (var i = 0; i < n; i++) { box(g, 0.12, 0.012, 0.26, m(o && o.color || '#8a7a5a'), -w / 2 + i * w / n, 0.003, (i % 2 ? 0.12 : -0.12)); if (o && o.cane && i % 2) cyl(g, 0.03, 0.03, 0.013, m('#6a5a3a'), -w / 2 + i * w / n + 0.15, 0.003, 0.3); } };
  B.podiums = function (g, w, h, d, P) { for (var i = 0; i < 6; i++) { box(g, 0.6, 1.0, 0.5, m(P.stone || '#4a4450', { tex: 'stone' }), -w / 2 + (i + 0.5) * w / 6, 0, 0); } };
  B.emblem = function (g, w, h, d, P) { cyl(g, w / 2, w / 2, 0.06, m('#8a1a24'), 0, 0, 0).rotation.x = Math.PI / 2; box(g, w * 0.3, w * 0.5, 0.04, m('#141014'), 0, -w * 0.25, 0.05); };
  B.stainedGlass = function (g, w, h, d, P) {
    box(g, w + 0.2, h + 0.2, 0.06, m('#141014'), 0, -0.1, -0.02);
    var cols = ['#a01828', '#2840a0', '#c8a028', '#5a2a7a', '#1a6a4a'], rnd = K.rng(42), n = 6;
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) box(g, w / n - 0.03, h / n - 0.03, 0.02, glow(cols[Math.floor(rnd() * cols.length)], 0.92), -w / 2 + (i + 0.5) * w / n, (j) * h / n, 0.02);
    return { light: { color: '#c86060', intensity: 0.6, dist: 9, y: h * 0.5, z: 1.5 } };
  };
  B.cell = function (g, w, h, d, P) { B.cage(g, w * 0.9, Math.min(h, 2.6), 1.6, P); };
  B.marker = function (g, w, h, d, P) { box(g, 0.3, 0.3, 0.3, m('#5a5060'), 0, 0, 0); };
  B.lamp = function (g, w, h, d, P) { cyl(g, 0.08, 0.12, 0.06, m('#2a2a30'), 0, 0, 0); cyl(g, 0.015, 0.015, 0.35, m('#c9a25a'), 0, 0.06, 0); cyl(g, 0.08, 0.16, 0.18, m('#e8d8b0', { emissive: '#ffc070', ei: 0.7 }), 0, 0.38, 0); return { light: { color: '#ffc880', intensity: 0.8, dist: 4.5, y: 0.45, z: 0 } }; };
  B.bridgeDoor = B.door;
  B.balconyDoor = function (g, w, h, d, P) { B.door(g, w, h, d, P, { color: '#3a3a40' }); };
  B.gate = function (g, w, h, d, P, o) { var mt = m(o && o.color || '#2a2a30', { metal: 0.6 }); box(g, 0.25, h, 0.25, m(P.stone || '#6a6460', { tex: 'stone' }), -w / 2, 0, 0); box(g, 0.25, h, 0.25, m(P.stone || '#6a6460', { tex: 'stone' }), w / 2, 0, 0); for (var i = 0; i < 9; i++) box(g, 0.04, h * 0.85, 0.04, mt, -w / 2 + 0.15 + i * (w - 0.3) / 8, 0, 0); box(g, w, 0.06, 0.06, mt, 0, h * 0.82, 0); box(g, w, 0.06, 0.06, mt, 0, h * 0.2, 0); };
  B.bollard = function (g, w, h, d, P) { cyl(g, 0.15, 0.18, 0.5, m('#2a2a2e', { metal: 0.6 }), 0, 0, 0); cyl(g, 0.22, 0.22, 0.06, m('#2a2a2e'), 0, 0.5, 0); };
  B.pier = function (g, w, h, d, P) { var wd = m(K.shade(P.wood || '#6a5040', -0.05), { tex: 'planks_v', rx: 4, ry: 2 }); box(g, w, 0.12, d, wd, 0, 0, 0); for (var i = 0; i < 4; i++) cyl(g, 0.1, 0.1, 1.2, m('#3a2a20'), (i / 3 - 0.5) * w * 0.9, -1.1, d / 2); };
  B.shoji = function (g, w, h, d, P) { B.sliding(g, w, h, d, P); };
  // 和风室内
  B.irori = function (g, w, h, d, P, o) {
    var wd = wood(P, -0.3);
    box(g, w, 0.12, d, wd, 0, 0, 0);
    box(g, w * 0.8, 0.13, d * 0.8, m('#8a8278', { tex: 'sand' }), 0, 0, 0);
    if (!(o && o.cold)) { for (var i = 0; i < 4; i++) { var c = box(g, 0.5, 0.08, 0.08, m('#2a1a10'), 0, 0.14, 0); c.rotation.y = i * 0.8; } box(g, 0.3, 0.08, 0.3, glow('#ff6a20'), 0, 0.15, 0); }
    return o && o.cold ? null : { light: { color: '#ff8030', intensity: 1.8, dist: 7, y: 0.5, z: 0, flicker: true } };
  };
  B.jizai = function (g, w, h, d, P) { cyl(g, 0.03, 0.03, h, m('#3a2a1a'), 0, 0, 0); box(g, 0.4, 0.06, 0.1, wood(P, -0.3), 0, h * 0.3, 0); };
  B.kettle = function (g, w, h, d, P) { K.sphere(g, 0.16, m('#1e1e22', { metal: 0.6 }), 0, 0.16, 0); cyl(g, 0.02, 0.02, 0.12, m('#1e1e22'), 0.15, 0.18, 0).rotation.z = -0.9; };
  B.tokonoma = function (g, w, h, d, P) { box(g, w, 0.2, d, wood(P, -0.2), 0, 0, 0); box(g, w * 0.4, h * 0.6, 0.02, m('#e8e0c8'), 0, h * 0.25, -d / 2 + 0.05); box(g, 0.2, 0.35, 0.2, m('#7a6a5a'), w * 0.25, 0.2, 0); };
  B.kotatsu = function (g, w, h, d, P) { box(g, w, 0.38, d, m(P.cloth || '#8a3a3a', { tex: 'fabric' }), 0, 0, 0); box(g, w * 0.85, 0.05, d * 0.85, wood(P), 0, 0.38, 0); };
  B.butsudan = function (g, w, h, d, P) { box(g, w, h, d, m('#141012', { rough: 0.3 }), 0, 0, 0); box(g, w * 0.8, h * 0.6, 0.02, m('#c9a25a', { metal: 0.6 }), 0, h * 0.25, d / 2); box(g, 0.05, 0.12, 0.05, glow('#ffc060'), -w * 0.2, h * 0.3, d / 2 + 0.05); return { light: { color: '#ffc060', intensity: 0.5, dist: 3, y: h * 0.4, z: d / 2 + 0.2, flicker: true } }; };
  B.bell = function (g, w, h, d, P, o) { box(g, w * 1.2, 0.1, 0.1, wood(P, -0.3), 0, h, 0); cyl(g, w * 0.25, w * 0.45, h * 0.8, m(o && o.color || '#7a5a2a', { metal: 0.8 }), 0, h * 0.1, 0); if (o && o.crack) { var c = box(g, 0.03, h * 0.55, 0.02, m('#101010'), w * 0.08, h * 0.12, w * 0.4); c.rotation.z = 0.25; } };
  B.ladder = function (g, w, h, d, P) { var wd = wood(P, -0.1); box(g, 0.06, h, 0.06, wd, -0.22, 0, 0); box(g, 0.06, h, 0.06, wd, 0.22, 0, 0); for (var i = 0; i < h / 0.35; i++) box(g, 0.44, 0.04, 0.05, wd, 0, i * 0.35 + 0.2, 0); };
  B.watchtower = function (g, w, h, d, P, o) { var wd = wood(P, -0.2); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { box(g, 0.14, h * 0.8, 0.14, wd, q[0] * w * 0.3, 0, q[1] * w * 0.3); }); box(g, w * 0.8, 0.1, w * 0.8, wd, 0, h * 0.8, 0); box(g, w * 0.9, 0.1, w * 0.9, m('#2a2a30', { tex: 'roof' }), 0, h * 0.97, 0); cyl(g, 0.18, 0.28, 0.4, m('#7a5a2a', { metal: 0.8 }), 0, h * 0.82, 0); if (o && o.snow) box(g, w * 0.9, 0.1, w * 0.9, m('#eef2f6'), 0, h * 1.0, 0); };
  B.wheel = function (g, w, h, d, P, o) { var r = Math.min(w, h) * 0.48, wd = wood(P, -0.1); var hub = K.group(g, 0, r, 0); hub.userData.spinZ = o && o.frozen ? 0 : 0.25; for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; var sp = box(hub, 0.08, r, 0.4, wd, 0, 0, 0); sp.position.set(Math.cos(a) * r / 2, Math.sin(a) * r / 2, 0); sp.rotation.z = a - Math.PI / 2; var p = box(hub, 0.5, 0.06, 0.6, wd, 0, 0, 0); p.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); p.rotation.z = a; } var t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 6, 20), wd); hub.add(t); if (o && o.ice) for (var j = 0; j < 8; j++) box(g, 0.06, 0.4 + (j % 3) * 0.2, 0.06, m('#d8eef8', { transparent: true, opacity: 0.85 }), (j / 7 - 0.5) * w * 0.8, r * 0.4, 0.3); };
  B.mortar = function (g, w, h, d, P) { cyl(g, w * 0.4, w * 0.3, 0.45, m(P.stone || '#6a6460', { tex: 'stone' }), 0, 0, 0); cyl(g, w * 0.3, w * 0.3, 0.02, m('#2a2420'), 0, 0.45, 0); };
  B.pestle = function (g, w, h, d, P) { box(g, 0.25, h * 0.8, 0.25, wood(P, -0.1), 0, h * 0.2, 0); box(g, w * 0.8, 0.12, 0.15, wood(P, -0.3), 0, h * 0.75, -0.3); };
  B.fence = function (g, w, h, d, P, o) { var wd = m(o && o.color || '#5a4a3a', { tex: 'planks_v', rx: 4, ry: 1 }); box(g, w, h, 0.08, wd, 0, 0, 0); if (o && o.snow) box(g, w, 0.1, 0.12, m('#eef2f6'), 0, h, 0); };
  B.hut = function (g, w, h, d, P, o) { B.house(g, w, h, d, P, { wall: o && o.wall || '#6a5a48', roof: '#3a3028', snow: o && o.snow, dark: o && o.dark }); };
  B.lattice = function (g, w, h, d, P) { var wd = wood(P, -0.4); box(g, w, 0.12, 0.15, wd, 0, 0, 0); box(g, w, 0.12, 0.15, wd, 0, h - 0.12, 0); for (var i = 0; i <= w / 0.22; i++) box(g, 0.08, h, 0.08, wd, -w / 2 + i * 0.22, 0, 0); for (var j = 1; j < 4; j++) box(g, w, 0.06, 0.06, wd, 0, j * h / 4, 0.02); };
  B.straw = function (g, w, h, d, P) { box(g, w, 0.08, d, m('#a8904a', { tex: 'roof', rx: 3, ry: 1 }), 0, 0, 0); };
  B.stoneLantern = function (g, w, h, d, P, o) { var st = m(P.stone || '#7a7468', { tex: 'stone' }); box(g, 0.3, 0.12, 0.3, st, 0, 0, 0); cyl(g, 0.07, 0.07, h * 0.4, st, 0, 0.12, 0); box(g, 0.34, 0.25, 0.34, st, 0, h * 0.4 + 0.12, 0); box(g, 0.14, 0.12, 0.02, glow(o && o.lit ? '#ffc060' : '#2a2420'), 0, h * 0.4 + 0.18, 0.18); var r = box(g, 0.5, 0.12, 0.5, st, 0, h * 0.4 + 0.37, 0); r.rotation.y = 0.78; if (o && o.snow) box(g, 0.45, 0.1, 0.45, m('#eef2f6'), 0, h * 0.4 + 0.49, 0); };
  B.snowLanterns = function (g, w, h, d, P) { for (var i = 0; i < 3; i++) { box(g, 0.3, 0.35, 0.3, m('#eef2f6', { tex: 'snow' }), (i - 1) * w * 0.33, 0, 0); box(g, 0.12, 0.12, 0.02, glow('#ffb050'), (i - 1) * w * 0.33, 0.12, 0.16); } return { light: { color: '#ffb050', intensity: 0.5, dist: 3, y: 0.3, z: 0.3, flicker: true } }; };
  B.jizoRow = function (g, w, h, d, P, o) { var n = o && o.single ? 1 : Math.max(3, Math.round(w / 0.55)); for (var i = 0; i < n; i++) { var x = n === 1 ? 0 : (i / (n - 1) - 0.5) * (w - 0.5); cyl(g, 0.16, 0.2, 0.5, m('#8a867c', { tex: 'stone' }), x, 0, 0); K.sphere(g, 0.13, m('#8a867c'), x, 0.62, 0); box(g, 0.3, 0.15, 0.08, m('#c02030'), x, 0.38, 0.12); if (o && o.snow) box(g, 0.22, 0.06, 0.22, m('#eef2f6'), x, 0.74, 0); } };
  B.grave = function (g, w, h, d, P, o) { var st = m(o && o.color || '#7a7870', { tex: 'stone' }); box(g, w * 0.9, 0.2, 0.6, st, 0, 0, 0); box(g, Math.min(0.5, w * 0.6), Math.min(1.4, h), 0.3, st, 0, 0.2, 0); if (o && o.snow) box(g, Math.min(0.5, w * 0.6) + 0.04, 0.08, 0.34, m('#eef2f6'), 0, 0.2 + Math.min(1.4, h), 0); box(g, 0.08, 0.25, 0.08, m('#3a5a2a'), w * 0.3, 0.2, 0.2); };
  B.graves = function (g, w, h, d, P, o) { for (var i = 0; i < 3; i++) { var gg = K.group(g, (i - 1) * w * 0.33, 0, (i % 2) * 0.4 - 0.2); B.grave(gg, w * 0.3, h * (0.7 + (i % 2) * 0.2), 0.6, P, o); } };
  B.kiln = function (g, w, h, d, P, o) { var st = m('#5a4a3a', { tex: 'brick' }); box(g, w, h * 0.7, d, st, 0, 0, 0); var r = cyl(g, w * 0.5, w * 0.5, d, st, 0, h * 0.7, 0); r.rotation.x = Math.PI / 2; r.position.y = h * 0.7; r.scale.y = d;
    if (o && o.cold) { box(g, w * 0.38, h * 0.38, 0.06, m('#7a6650', { tex: 'sand' }), 0, 0, d / 2); return null; } // 窑口用土坯封着，窑壁冰凉
    box(g, w * 0.35, h * 0.35, 0.04, m('#120a08'), 0, 0, d / 2); box(g, w * 0.25, 0.1, 0.02, glow('#ff5010', 0.8), 0, 0.05, d / 2 + 0.01); return { light: { color: '#ff6a20', intensity: 0.7, dist: 4, y: 0.3, z: d / 2 + 0.3, flicker: true } }; };
  B.brazier = function (g, w, h, d, P, o) { cyl(g, w * 0.4, w * 0.3, 0.3, m('#3a3a40', { metal: 0.6 }), 0, 0, 0); if (o && o.cold) { box(g, w * 0.4, 0.06, w * 0.4, m('#8a8680', { tex: 'sand' }), 0, 0.3, 0); return null; } box(g, w * 0.4, 0.06, w * 0.4, glow('#ff6a20'), 0, 0.3, 0); return { light: { color: '#ff7a30', intensity: 0.8, dist: 4, y: 0.4, z: 0, flicker: true } }; };
  B.kamidana = function (g, w, h, d, P) { box(g, w, 0.06, 0.3, wood(P, 0.1), 0, 0, 0); box(g, w * 0.4, 0.3, 0.2, wood(P, 0.2), 0, 0.06, 0); box(g, w * 0.5, 0.04, 0.04, m('#f0ece0'), 0, 0.36, 0.12); };
  B.organ = function (g, w, h, d, P) { box(g, w, 1.0, 0.5, wood(P, -0.1), 0, 0, 0); box(g, w * 0.9, 0.04, 0.2, m('#f4f2ec'), 0, 0.72, 0.3); box(g, w, 0.5, 0.2, wood(P, -0.1), 0, 1.0, -0.15); };
  B.blackboard = function (g, w, h, d, P) { B.board(g, w, h, d, P, { color: '#2a3a30', ink: '#e8e8e0' }); };
  B.desks = function (g, w, h, d, P) { var n = Math.max(2, Math.round(w / 1.1)); for (var i = 0; i < n; i++) for (var j = 0; j < 2; j++) { var gg = K.group(g, -w / 2 + (i + 0.5) * w / n, 0, (j - 0.5) * 1.3); box(gg, 0.7, 0.04, 0.45, wood(P, 0.1), 0, 0.68, 0); box(gg, 0.05, 0.68, 0.05, m('#3a3a40'), -0.3, 0, 0); box(gg, 0.05, 0.68, 0.05, m('#3a3a40'), 0.3, 0, 0); } };
  B.safe = function (g, w, h, d, P) { box(g, w, h, d, m('#3a3e3a', { metal: 0.6, rough: 0.4 }), 0, 0, 0); cyl(g, 0.08, 0.08, 0.05, m('#c8c0a0', { metal: 0.8 }), 0, h * 0.55, d / 2).rotation.x = Math.PI / 2; };
  B.locker = function (g, w, h, d, P) { box(g, w, h, d, m('#6a7680', { metal: 0.4 }), 0, 0, 0); box(g, 0.02, h * 0.95, 0.02, m('#3a4048'), 0, 0.02, d / 2); };
  B.console = function (g, w, h, d, P) { box(g, w, 0.75, d, m('#4a4a52', { metal: 0.3 }), 0, 0, 0); var p = box(g, w * 0.9, 0.06, d * 0.6, m('#2a2a30'), 0, 0.78, 0); p.rotation.x = -0.3; for (var i = 0; i < 8; i++) box(g, 0.05, 0.05, 0.05, glow(i % 3 ? '#40ff80' : '#ff4040'), -w * 0.35 + i * w * 0.1, 0.82, 0.05); };
  B.mic = function (g, w, h, d, P) { cyl(g, 0.08, 0.1, 0.03, m('#2a2a30'), 0, 0, 0); cyl(g, 0.012, 0.012, 0.3, m('#8a8a90', { metal: 0.8 }), 0, 0.03, 0); box(g, 0.08, 0.12, 0.08, m('#3a3a40'), 0, 0.33, 0); };
  B.tub = function (g, w, h, d, P, o) { var wd = m(o && o.stone ? '#5a5650' : '#a8804a', { tex: o && o.stone ? 'rock' : 'wood' }); box(g, w, 0.55, d, wd, 0, 0, 0); box(g, w - 0.2, 0.02, d - 0.2, m('#6a90a0', { transparent: true, opacity: 0.85, rough: 0.05 }), 0, 0.5, 0); };
  B.tagboard = function (g, w, h, d, P) { box(g, w, h, 0.04, wood(P, -0.2), 0, 0, 0); for (var i = 0; i < 6; i++) box(g, w * 0.2, h * 0.14, 0.02, m(i % 2 ? '#f0e8d4' : '#c03030'), -w * 0.25 + (i % 2) * w * 0.5, h * (0.1 + Math.floor(i / 2) * 0.28), 0.03); };
  B.baskets = function (g, w, h, d, P) { B.shelf(g, w, h, d, P, { items: 'jars' }); };
  B.noren = function (g, w, h, d, P, o) { var c = m(o && o.color || '#2a3a5a', { tex: 'fabric' }); for (var i = 0; i < 3; i++) box(g, w / 3 - 0.03, h, 0.02, c, -w / 3 + i * w / 3, 0, 0); box(g, w * 1.05, 0.04, 0.04, wood(P, -0.3), 0, h, 0); };
  B.shimenawa = function (g, w, h, d, P) { var c = cyl(g, 0.08, 0.08, w, m('#c8b070'), 0, 0, 0); c.rotation.z = Math.PI / 2; c.position.y = 0.08; for (var i = 0; i < 4; i++) box(g, 0.08, 0.3, 0.01, m('#f8f8f4'), (i / 3 - 0.5) * w * 0.8, -0.25, 0.05); };
  B.offeringBox = function (g, w, h, d, P) { box(g, w, h * 0.8, d, wood(P, -0.15), 0, 0, 0); for (var i = 0; i < 6; i++) box(g, w * 0.9, 0.03, 0.05, wood(P, -0.35), 0, h * 0.8, -d / 2 + i * d / 5); };
  B.stage = function (g, w, h, d, P, o) { box(g, w, 1.0, d, wood(P, -0.05), 0, 0, 0); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { box(g, 0.2, h, 0.2, wood(P, -0.25), q[0] * (w / 2 - 0.1), 1.0, q[1] * (d / 2 - 0.1)); }); box(g, w * 1.1, 0.15, d * 1.1, m('#2a2a30', { tex: 'roof' }), 0, h + 1.0, 0); if (o && o.snow) box(g, w * 1.1, 0.14, d * 1.1, m('#eef2f6'), 0, h + 1.15, 0); };
  // o.list：每个挂钩一项，颜色字符串 = 挂着面具，null = 空挂钩（只剩钉子和系绳）
  B.masks = function (g, w, h, d, P, o) { var list = o && o.list || ['#f4f2ec', '#c02030', '#f4f2ec', '#e8c040'], n = list.length;
    for (var i = 0; i < n; i++) { var x = (i - (n - 1) / 2) * w / n; cyl(g, 0.012, 0.012, 0.05, m('#3a3a3a'), x, 0.3, 0.02).rotation.x = Math.PI / 2;
      if (!list[i]) { box(g, 0.01, 0.16, 0.01, m('#c02030'), x, 0.14, 0.03); continue; }
      box(g, 0.18, 0.24, 0.04, m(list[i]), x, 0.04, 0); box(g, 0.04, 0.03, 0.01, m('#141014'), x - 0.04, 0.18, 0.025); box(g, 0.04, 0.03, 0.01, m('#141014'), x + 0.04, 0.18, 0.025); } };
  B.yukawa = function (g, w, h, d, P) { // 汤川：冒白汽、冬天也不结冰、水面不积雪
    var ww = Math.max(0.5, Math.min(w, d) * 0.5), along = w >= d;
    box(g, w, 0.06, d, m('#eef2f6', { tex: 'snow' }), 0, 0, 0);
    var wt = box(g, along ? w : ww, 0.03, along ? ww : d, m('#6a9098', { rough: 0.08, metal: 0.2 }), 0, 0.05, 0); wt.userData.wave = true;
    for (var i = 0; i < 4; i++) { var t = (i + 0.5) / 4 - 0.5, st = K.sphere(g, 0.3, K.glow('#f4f6fa', 0.16), along ? t * w : 0, 0.35 + (i % 2) * 0.2, along ? 0 : t * d); st.scale.y = 0.6; st.userData.spin = 0.15 + i * 0.05; st.material.depthWrite = false; }
  };
  // 挂着的衣物：o.kind = 'coat'（大衣，o.cap 加帽子）| 'wader'（胴长）| 'scarf'
  B.coat = function (g, w, h, d, P, o) { o = o || {}; var c = m(o.color || '#2a3044', { tex: 'fabric' }); box(g, Math.max(0.5, w), 0.05, 0.05, wood(P, -0.3), 0, h, 0); cyl(g, 0.02, 0.02, 0.12, m('#8a8a90', { metal: 0.6 }), 0, h - 0.1, 0.03);
    if (o.kind === 'scarf') { box(g, 0.18, 0.7, 0.03, m(o.color || '#8a8c90', { tex: 'fabric' }), 0, h - 0.75, 0.05); return; }
    if (o.kind === 'wader') { box(g, 0.5, 0.55, 0.12, c, 0, h - 0.7, 0.06); box(g, 0.2, 0.75, 0.12, c, -0.13, h - 1.45, 0.06); box(g, 0.2, 0.75, 0.12, c, 0.13, h - 1.45, 0.06); return; }
    box(g, 0.56, 1.05, 0.14, c, 0, h - 1.15, 0.07); box(g, 0.66, 0.16, 0.16, c, 0, h - 0.24, 0.07); if (o.cap) { cyl(g, 0.15, 0.15, 0.08, c, 0.0, h + 0.05, 0.05); box(g, 0.2, 0.02, 0.1, m('#141418'), 0, h + 0.05, 0.15); } };
  // 七轮架：o.n 只七轮，o.empty = 空出的格（显示炭灰印）
  B.shichirinRack = function (g, w, h, d, P, o) { o = o || {}; var n = o.slots || 5, wd = wood(P, -0.2); box(g, w, 0.04, 0.35, wd, 0, h, 0); box(g, w, 0.04, 0.35, wd, 0, 0.02, 0); [-1, 1].forEach(function (s2) { box(g, 0.04, h, 0.35, wd, s2 * (w / 2 - 0.02), 0, 0); });
    for (var i = 0; i < n; i++) { var x = -w / 2 + (i + 0.5) * w / n; if (o.empty === i) { cyl(g, 0.12, 0.12, 0.005, m('#2a2624'), x, h + 0.04, 0); continue; } cyl(g, 0.11, 0.12, 0.2, m('#a8805a', { tex: 'sand' }), x, h + 0.04, 0); } };
  // 雪橇（祭典用）
  B.sled = function (g, w, h, d, P) { var wd = wood(P, -0.1); box(g, w, 0.06, Math.max(0.6, d), wd, 0, 0.2, 0); [-1, 1].forEach(function (s2) { var r = box(g, w * 1.05, 0.05, 0.06, wd, 0, 0.05, s2 * Math.max(0.6, d) * 0.4); r.rotation.z = 0.08; }); };
  // 混凝土锚碇
  B.anchorBlock = function (g, w, h, d, P) { box(g, w, h, d, m('#848690', { tex: 'stone' }), 0, 0, 0); };
  // 单坡的开口棚子（柴棚、水车小屋这类）：只有顶、后墙和两侧墙，正面敞开
  B.shed = function (g, w, h, d, P, o) { o = o || {}; var wl = m(o.wall || '#6a5a48', { tex: 'planks_v', rx: 2, ry: 1 }); box(g, w, h, 0.1, wl, 0, 0, -d / 2); [-1, 1].forEach(function (s2) { box(g, 0.1, h, d, wl, s2 * w / 2, 0, 0); });
    var rf = box(g, w * 1.08, 0.1, d * 1.15, m(o.roof || '#3a3028', { tex: 'roof', rx: 3, ry: 2 }), 0, h, 0); rf.rotation.x = 0.18; if (o.snow) { var sn = box(g, w * 1.06, 0.14, d * 1.1, m('#eef2f6', { tex: 'snow' }), 0, h + 0.1, 0); sn.rotation.x = 0.18; }
    if (o.floor) box(g, w - 0.1, 0.03, d - 0.1, m(o.floor, { tex: 'sand' }), 0, 0, 0); };
  B.nozzles = function (g, w, h, d, P) { for (var i = 0; i < 6; i++) cyl(g, 0.03, 0.03, 0.06, m('#8a8a90', { metal: 0.7 }), (i / 5 - 0.5) * w, 0, 0); };
  B.road = function (g, w, h, d, P, o) { box(g, w, 0.02, d, m(o && o.color || '#5a5650', { tex: o && o.tex || 'stone', rx: 3, ry: 2 }), 0, 0, 0); };
  B.icicles = function (g, w, h, d, P, o) { var k = o && o.scale || 1; for (var i = 0; i < Math.round(w / 0.25); i++) { var len = (0.3 + (i * 37 % 5) * 0.1) * k * (k > 1 ? (0.6 + (i * 53 % 7) / 10) : 1); cyl(g, 0.0, 0.05 * Math.min(2, k), len, m('#d8eef8', { transparent: true, opacity: 0.85 }), -w / 2 + i * 0.25, k > 1 ? -len : -0.5, 0); } };
  B.portal = function (g, w, h, d, P) { var st = m('#5a5a5e', { tex: 'stone' }); box(g, 0.6, h, 1, st, -w / 2, 0, 0); box(g, 0.6, h, 1, st, w / 2, 0, 0); box(g, w + 0.6, 0.6, 1, st, 0, h, 0); box(g, w, h, 0.05, m('#060608'), 0, 0, -0.4); };
  B.mound = function (g, w, h, d, P, o) { var s = K.sphere(g, 1, m(o && o.color || '#eef2f6', { tex: 'snow' }), 0, 0, 0); s.scale.set(w / 2, h, d / 2); };
  B.mountain = function (g, w, h, d, P, o) { var c = cyl(g, 0, w / 2, h, m(o && o.color || '#5a6070', { tex: 'rock' }), 0, 0, 0, K.voxel() ? 5 : 8); if (o && o.snow) cyl(g, 0, w * 0.17, h * 0.34, m('#f2f4f8'), 0, h * 0.66, 0, K.voxel() ? 5 : 8); };
  B.island = function (g, w, h, d, P) { B.mountain(g, w, h, d, P, { color: '#2a3030' }); var t = K.group(g, w * 0.08, h * 0.65, 0); B.tower(t, w * 0.06, h * 0.8, w * 0.06, P); };
  B.generic = function (g, w, h, d, P) {
    var c = m(K.shade(P.wood || '#6a5040', 0.1), { tex: 'planks_v' });
    box(g, Math.min(w, 1.2), Math.min(h, 1.0), Math.min(d, 0.6), c, 0, 0, 0);
  };

  // ---- part1 ----
  // 第一部专用：墙上的小铁门（检修口）。正面朝 +z、底边在原点；ajar：虚掩着露出一条缝
  B.ironHatch = function (g, w, h, d, P, o) {
    var ir = m(o && o.color || '#3a3a42', { metal: 0.6, rough: 0.5 }), rs = m('#6a3a22', { metal: 0.3 });
    box(g, w + 0.06, h + 0.06, 0.02, m('#141416'), 0, -0.03, -0.005);
    var dr = K.group(g, -w / 2, 0, 0.01); if (o && o.ajar) dr.rotation.y = -0.35;
    box(dr, w, h, 0.025, ir, w / 2, 0, 0); box(dr, w * 0.8, 0.02, 0.01, rs, w / 2, h * 0.15, 0.015); box(dr, 0.03, h * 0.25, 0.02, rs, w * 0.85, h * 0.4, 0.02);
    box(g, 0.02, h * 0.3, 0.02, m('#2a2a2e'), -w / 2 - 0.01, h * 0.12, 0.01); box(g, 0.02, h * 0.3, 0.02, m('#2a2a2e'), -w / 2 - 0.01, h * 0.58, 0.01);
  };
  // 第一部专用：一行沿 +x 前进的皮鞋脚印，每一步的右侧（+z）都有一个手杖孔
  B.caneTracks = function (g, w, h, d, P, o) {
    var st = (o && o.step) || 0.38, n = Math.floor(w / st), c = m(o && o.color || '#6a5e46'), hc = m(o && o.hole || '#3a3426');
    for (var i = 0; i < n; i++) { var x = -w / 2 + (i + 0.5) * st, zz = i % 2 ? 0.1 : -0.1; box(g, 0.27, 0.012, 0.1, c, x, 0.003, zz); box(g, 0.08, 0.013, 0.09, c, x - 0.16, 0.003, zz); cyl(g, 0.025, 0.025, 0.014, hc, x + 0.05, 0.003, zz + 0.3); }
  };
  // 第一部专用：叠得整整齐齐的一条毛毯
  B.foldedBlanket = function (g, w, h, d, P, o) {
    var c = o && o.color || '#4a5432';
    for (var i = 0; i < 4; i++) box(g, w, Math.max(0.02, h / 4 - 0.005), d, m(i % 2 ? K.shade(c, -0.08) : c, { tex: 'fabric' }), 0, i * h / 4, 0);
    box(g, 0.03, h, d * 0.9, m(K.shade(c, -0.2)), w / 2, 0, 0);
  };

  // ---------- 名称 → 类型 ----------
  // [正则, 类型, 放置方式, 默认尺寸 {w,h,d,y}]
  // 放置方式：wall 挂墙（背墙/侧墙）；floor 落地；ceil 吊顶；flat 地面平铺；far 远景；none 不放东西（只做调查点）
  var RULES = [
    [/^(stained_glass)$/, 'stainedGlass', 'wall', { h: 2.2 }],
    [/(trapdoor)/, 'trapdoor', 'ceil', { w: 0.8 }],
    [/(chandelier)/, 'chandelier', 'ceil', {}],
    [/(lamp$|^lamp|lantern$)/, 'hanginglamp', 'ceil', {}],
    [/(clock_face)/, 'clockface', 'far', { w: 1.2 }],
    [/(^clock$)/, 'clock', 'floor', { w: 0.55, h: 2.2, d: 0.45 }],
    [/(window|study_window|windowsill)/, 'window', 'wall', { h: 1.5, y: 1.0 }],
    [/(door|doorway|gate$|entrance|passage|hidden_door|back_door|front_door|annex_door)/, 'door', 'wall', { w: 1.1, h: 2.3, y: 0 }],
    [/(painting|portraits|photo$|^photo)/, 'painting', 'wall', { h: 0.9, y: 1.5 }],
    [/(mirror)/, 'mirror', 'wall', { w: 0.8, h: 1.9, y: 0.2 }],
    [/(switch)/, 'switch', 'wall', { w: 0.15, h: 0.15, y: 1.25 }],
    [/(tube)/, 'tube', 'wall', { w: 0.2, h: 0.2, y: 1.5 }],
    [/(plate|nameplate|plaque)/, 'plate', 'wall', { w: 0.5, h: 0.2, y: 2.2 }],
    [/(tide_table|notice|noticeboard|tally_board|tag_board)/, 'board', 'wall', { w: 0.9, h: 0.9, y: 1.2 }],
    [/(blackboard)/, 'blackboard', 'wall', { h: 1.3, y: 0.9 }],
    [/(screen)/, 'screen', 'wall', { h: 1.6, y: 0.9 }],
    [/(knife_rack)/, 'knifeRack', 'wall', { w: 0.8, h: 0.5, y: 1.4 }],
    [/(kamidana)/, 'kamidana', 'wall', { w: 0.9, h: 0.4, y: 2.3 }],
    [/(emblem)/, 'emblem', 'wall', { w: 1.1, h: 1.1, y: 1.6 }],
    [/(icicles)/, 'icicles', 'wall', { y: 2.6 }],
    [/(shimenawa)/, 'shimenawa', 'wall', { y: 2.4 }],
    [/(noren)/, 'noren', 'wall', { h: 0.7, y: 1.8 }],
    [/(ropes|coat_rack|coat_hook|rifle_rack|pelts|wader|masks)/, 'ropes', 'wall', { w: 0.9, h: 1.2, y: 0.6 }],
    [/(cable$|main_cable|cable_anchor)/, 'cable', 'far', {}],
    [/(staircase)/, 'staircase', 'floor', { w: 2.4, h: 2.6, d: 3.2 }],
    [/(spiral)/, 'spiral', 'floor', { w: 2.6, h: 4.2, d: 2.6 }],
    [/(stairs_down|west_stair|east_stair|floor_hatch|shaft_hatch|^hatch$|culvert|drain)/, 'stairsDown', 'flat', { w: 1.4, d: 1.4 }],
    [/(stairs$|steps|step$|back_steps|onnazaka)/, 'stairs', 'floor', { h: 0.9, d: 1.6 }],
    [/(crow_statue|statue)/, 'statue', 'floor', { w: 0.8, h: 2.0, d: 0.8 }],
    [/(candlestick|candelabra|candle)/, 'candle', 'floor', { w: 0.3, h: 0.9, d: 0.3 }],
    [/(carpet)/, 'carpet', 'flat', {}],
    [/(^floor$|floorboard|footprints|^path$|men_path|women_path|road$)/, 'floorArea', 'flat', {}],
    [/(fireplace|hearth)/, 'fireplace', 'floor', { h: 1.4, d: 0.7 }],
    [/(irori)/, 'irori', 'floor', { w: 1.6, d: 1.2 }],
    [/(stove|kiln)/, 'stove', 'floor', { h: 1.0, d: 0.7 }],
    [/(heater|brazier)/, 'heater', 'floor', { w: 0.6, h: 0.55, d: 0.35 }],
    [/(piano|organ)/, 'piano', 'floor', { h: 1.3, d: 0.7 }],
    [/(bookshelf|shelves|shelf|records$|pantry|cupboard|tea_cupboard|sake_shelf|shoe_box|baskets|books$)/, 'shelf', 'floor', { h: 2.0, d: 0.45 }],
    [/(wine_rack)/, 'wineRack', 'floor', { h: 2.0, d: 0.5 }],
    [/(wardrobe|closet|tansu|locker|cabinet|record_chest|safe)/, 'wardrobe', 'floor', { h: 1.9, d: 0.6 }],
    [/(card_table|low_table|^table$|tray)/, 'table', 'floor', { h: 0.78, d: 1.0 }],
    [/(desk$|workbench|counter|console|register)/, 'desk', 'floor', { h: 0.8, d: 0.75 }],
    [/(desks)/, 'desks', 'floor', { h: 0.8, d: 2.4 }],
    [/(chair|elder_seat)/, 'chair', 'floor', { w: 0.5, h: 1.0, d: 0.5 }],
    [/(sofa)/, 'sofa', 'floor', { h: 0.9, d: 0.9 }],
    [/(^bed$|bed$)/, 'bed', 'floor', { h: 0.6, d: 1.6 }],
    [/(futon|straw)/, 'futon', 'flat', { d: 1.6 }],
    [/(kotatsu)/, 'kotatsu', 'floor', { w: 1.2, d: 1.2, h: 0.45 }],
    [/(sink|washing_area)/, 'sink', 'floor', { h: 0.9, d: 0.6 }],
    [/(phone)/, 'phone', 'floor', { w: 0.5, h: 0.9, d: 0.4 }],
    [/(gramophone)/, 'gramophone', 'floor', { w: 0.5, h: 0.8, d: 0.5 }],
    [/(projector)/, 'projector', 'floor', { w: 0.5, h: 0.9, d: 0.5 }],
    [/(^tv$)/, 'tv', 'floor', { w: 0.8, h: 0.9, d: 0.45 }],
    [/(radio|timer_deck|cassette)/, 'radio', 'floor', { w: 0.5, h: 0.85, d: 0.4 }],
    [/(stand)/, 'lamp', 'floor', { w: 0.4, h: 1.2, d: 0.4 }],
    [/(crate|box$|luggage|bag$|iron_box|medicine_box|kerosene)/, 'crate', 'floor', { w: 0.6, h: 0.5, d: 0.5 }],
    [/(rowboat|boat)/, 'boat', 'floor', { h: 0.7, d: 1.4 }],
    [/(oars)/, 'oars', 'floor', { h: 0.3, d: 0.4 }],
    [/(bollard)/, 'bollard', 'floor', { w: 0.4, h: 0.6, d: 0.4 }],
    [/(pier|deck$)/, 'pier', 'flat', {}],
    [/(violin_case)/, 'violinCase', 'floor', { h: 0.15, d: 0.3 }],
    [/(teapot|kettle|ashtray|notepad|log_book|songbook|blueprints|documents|cigarettes|mic$)/, 'blueprints', 'floor', { w: 0.6, h: 0.82, d: 0.5, onTable: true }],
    [/(weights)/, 'weights', 'wall', { w: 0.6, h: 2.0, y: 0.6 }],
    [/(gears)/, 'gears', 'wall', { h: 2.6, y: 0.4 }],
    [/(bells|^bell$)/, 'bells', 'ceil', { w: 2.0, h: 1.2 }],
    [/(drum)/, 'drum', 'floor', { h: 0.9, d: 0.8 }],
    [/(birdcage)/, 'birdcage', 'floor', { w: 0.4, h: 0.6, d: 0.4, onTable: true }],
    [/(^body$)/, 'body', 'flat', { d: 0.9 }],
    [/(cell\d)/, 'cell', 'floor', { h: 2.6, d: 1.8 }],
    [/(podiums)/, 'podiums', 'floor', { h: 1.0, d: 0.6 }],
    [/(fountain)/, 'fountain', 'floor', { w: 1.8, h: 1.2, d: 1.8 }],
    [/(easel)/, 'easel', 'floor', { w: 0.7, h: 1.6, d: 0.6 }],
    [/(greenhouse)/, 'greenhouse', 'floor', { w: 3.6, h: 2.6, d: 2.6 }],
    [/(bench)/, 'bench', 'floor', { h: 0.9, d: 0.5 }],
    [/(^tower$|tower_top)/, 'tower', 'far', { w: 3, h: 16 }],
    [/(ring$)/, 'ring', 'wall', { w: 0.5, h: 0.5, y: 1.2 }],
    [/(railing|rail$)/, 'railing', 'floor', { h: 1.1, d: 0.1 }],
    [/(torii)/, 'torii', 'floor', { w: 3.6, h: 3.6, d: 0.5 }],
    [/(^hall$|shrine_hall|men_hut|women_hut|shamusho|storeroom|mask_store|storehouse|shed)/, 'shrineHall', 'floor', { h: 4.0, d: 3.5 }],
    [/(pond|pool|men_pool|women_pool|tub)/, 'pond', 'flat', {}],
    [/(sea|waterline|stream|channel)/, 'sea', 'flat', {}],
    [/(rocks|rock_ledge|ledge|stones)/, 'rocks', 'floor', { h: 0.8 }],
    [/(cliff|chasm|valley|view)/, 'cliff', 'far', { h: 8 }],
    [/(island)/, 'island', 'far', { w: 14, h: 5 }],
    [/(trees)/, 'tree', 'floor', { h: 5 }],
    [/(tools)/, 'tools', 'wall', { h: 1.4, y: 0.2 }],
    [/(blanket)/, 'futon', 'flat', { d: 0.8 }],
    [/(jizai)/, 'jizai', 'ceil', { h: 2.0 }],
    [/(tokonoma|butsudan)/, 'butsudan', 'floor', { h: 1.6, d: 0.6 }],
    [/(lattice|ice_walls)/, 'lattice', 'floor', { h: 2.4, d: 0.2 }],
    [/(stone_lantern|lanterns$|snow_lanterns)/, 'stoneLantern', 'floor', { w: 0.5, h: 1.3, d: 0.5 }],
    [/(jizo_row|nameless_jizo)/, 'jizoRow', 'floor', { h: 0.8, d: 0.5 }],
    [/(grave)/, 'grave', 'floor', { h: 1.4, d: 0.7 }],
    [/(graves)/, 'graves', 'floor', { h: 1.3, d: 1.2 }],
    [/(offering|offering_box)/, 'offeringBox', 'floor', { h: 0.6, d: 0.6 }],
    [/(stage$)/, 'stage', 'floor', { h: 2.6, d: 3.0 }],
    [/(wheel)/, 'wheel', 'floor', { h: 3.6, d: 0.6 }],
    [/(mortar)/, 'mortar', 'floor', { w: 0.9, h: 0.5, d: 0.9 }],
    [/(pestle)/, 'pestle', 'floor', { w: 1.4, h: 2.4, d: 0.5 }],
    [/(fence|eave|eaves)/, 'fence', 'floor', { h: 2.0, d: 0.1 }],
    [/(houses|inn_front|school$|watchtower$|bridge$|far_tunnel|hall_roof)/, 'house', 'far', { w: 6, h: 5 }],
    [/(portal)/, 'portal', 'floor', { h: 4.5, d: 1.0 }],
    [/(avalanche)/, 'mound', 'floor', { h: 1.8 }],
    [/(ladder)/, 'ladder', 'floor', { w: 0.5, h: 3.2, d: 0.2 }],
    [/(yukawa)/, 'yukawa', 'flat', {}],
    [/(nozzles)/, 'nozzles', 'flat', {}],
    [/(signpost|bus_stop|pillar|anchor$|junction_box|axle|cam$|iron_rack|iron_frame|flue|vent|gap|key_box|umbrella|heater)/, 'generic', 'floor', { w: 0.6, h: 1.2, d: 0.4 }]
  ];
  PR.RULES = RULES;
  PR.classify = function (name) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(name)) return { type: RULES[i][1], place: RULES[i][2], size: RULES[i][3] };
    return { type: 'generic', place: 'floor', size: { w: 0.7, h: 0.9, d: 0.5 } };
  };
})();
