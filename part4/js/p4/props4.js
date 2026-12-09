/* 第四部新增道具：红砖监狱、刑场、山谷里的东西。
 * 与共用道具库（engine/js/three/props.js）写法相同：局部坐标、底面中心为原点、正面朝 +z，尺寸 w × h × d。
 * 只往 DM.Props3D.B 里「添加」构建函数，并在命名规则最前面插入本作的锚点名规则，不改共用文件。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3, PR = DM.Props3D, B = PR.B;
  var box = K.box, cyl = K.cyl;
  function m(c, o) { o = o || {}; o.color = c; return K.mat(o); }
  function iron(c) { return m(c || '#2c2c32', { metal: 0.55, rough: 0.5 }); }
  function wood(P, k) { return m(k ? K.shade(P.wood || '#5a4030', k) : (P.wood || '#5a4030'), { tex: 'wood', rx: 1, ry: 1 }); }
  function brick(P) { return m(P.brick || '#7a3a2a', { tex: 'brick', rx: 2, ry: 2 }); }
  function text(g, str, hW, color, x, y, z, bg) {
    var tc = K.textCanvas(str, { size: 44, color: color || '#1a1a1a', bg: bg || null, weight: 'bold' });
    var mt = new THREE.MeshBasicMaterial({ map: tc.tex, transparent: !bg }); mt._own = true;
    var pl = new THREE.Mesh(new THREE.PlaneGeometry(hW * tc.w / tc.h, hW), mt);
    pl.position.set(x || 0, y || 0, z || 0); g.add(pl); return pl;
  }
  PR.text = text;

  // ---------- 杜鹃钟：木雕的小屋形挂钟，钟摆、两个松果形砝码、钟面上方的小门 ----------
  B.cuckooClock = function (g, w, h, d, P, o) {
    o = o || {};
    var s = (w || 0.6) / 0.6, wd = m('#5a3418', { tex: 'wood', rx: 1, ry: 1 }), dk = m('#2e1a0c');
    var body = K.group(g, 0, o.y0 || 0, 0);
    K.part(body, 0.5 * s, 0.55 * s, 0.22 * s, wd, 0, 0.9 * s, 0, 0.02);
    // 屋顶（两片斜板）
    [-1, 1].forEach(function (sd) { var r = box(body, 0.36 * s, 0.035 * s, 0.3 * s, dk, sd * 0.15 * s, 1.47 * s, 0); r.rotation.z = -sd * 0.62; });
    // 屋檐雕花与小鸟
    box(body, 0.06 * s, 0.1 * s, 0.03 * s, dk, 0, 1.55 * s, 0.1 * s);
    // 钟面
    var face = cyl(body, 0.15 * s, 0.15 * s, 0.02 * s, m('#efe6cc'), 0, 1.08 * s, 0.11 * s, 24); face.rotation.x = Math.PI / 2; face.position.y = 1.12 * s; face.position.z = 0.115 * s;
    for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; box(body, 0.012 * s, 0.03 * s, 0.006, dk, Math.sin(a) * 0.12 * s, 1.105 * s + Math.cos(a) * 0.12 * s, 0.13 * s); }
    var hands = K.group(body, 0, 1.12 * s, 0.135 * s);
    var hh = K.group(hands, 0, 0, 0), mh = K.group(hands, 0, 0, 0.004);
    box(hh, 0.016 * s, 0.075 * s, 0.006, dk, 0, 0, 0); box(mh, 0.012 * s, 0.11 * s, 0.006, dk, 0, 0, 0);
    // 小门（杜鹃从这里出来）
    var door = K.group(body, -0.05 * s, 1.3 * s, 0.115 * s); box(door, 0.1 * s, 0.1 * s, 0.01, dk, 0.05 * s, 0, 0);
    var bird = K.group(body, 0, 1.33 * s, 0.08 * s);
    K.part(bird, 0.06 * s, 0.05 * s, 0.09 * s, m('#6a6a70'), 0, 0, 0, 0.015);
    box(bird, 0.02 * s, 0.012 * s, 0.03 * s, m('#c8a040'), 0, 0.02 * s, 0.05 * s);
    bird.visible = false;
    // 钟摆与砝码
    var pend = K.group(body, 0, 0.9 * s, 0.06 * s);
    box(pend, 0.012 * s, 0.42 * s, 0.006, m('#b8964a', { metal: 0.6 }), 0, -0.42 * s, 0);
    var bob = cyl(pend, 0.05 * s, 0.05 * s, 0.012 * s, m('#c9a24a', { metal: 0.7, rough: 0.3 }), 0, -0.48 * s, 0, 16); bob.rotation.x = Math.PI / 2;
    [-0.1, 0.1].forEach(function (x, j) {
      box(body, 0.006, (0.35 + j * 0.12) * s, 0.006, m('#8a8a90', { metal: 0.6 }), x * s, (0.55 - j * 0.12) * s, 0.04 * s);
      K.part(body, 0.05 * s, 0.14 * s, 0.05 * s, m('#3a2410', { tex: 'wood' }), x * s, (0.41 - j * 0.12) * s, 0.04 * s, 0.02);
    });
    g.userData.clock = { hh: hh, mh: mh, pend: pend, bird: bird, door: door };
    return { clock: g.userData.clock };
  };
  // 把钟面拨到某个时刻（h 时 mi 分）
  PR.setClock = function (c, h, mi) {
    if (!c) return;
    c.mh.rotation.z = -(mi / 60) * Math.PI * 2;
    c.hh.rotation.z = -((h % 12) / 12 + mi / 720) * Math.PI * 2;
  };

  // ---------- 广播喇叭（号角形扬声器），红色指示灯 ----------
  B.paHorn = function (g, w, h, d, P, o) {
    // 剧本：灰色的老式广播喇叭，铁皮外壳，网罩上积着灰
    var s = (w || 0.6) / 0.6, gr = m('#6a6c6a', { metal: 0.35, rough: 0.6 });
    var horn = K.group(g, 0, 0, 0);
    var cone = new THREE.Mesh(new THREE.CylinderGeometry(0.06 * s, 0.3 * s, 0.5 * s, 20, 1, true), m('#7a7c78', { metal: 0.35, rough: 0.65, side: 'double' }));
    cone.rotation.x = Math.PI / 2; cone.position.z = 0.25 * s; horn.add(cone);
    var mesh = new THREE.Mesh(new THREE.CircleGeometry(0.29 * s, 20), m('#4a4a46', { transparent: true, opacity: 0.55, rough: 0.9 })); mesh.position.z = 0.49 * s; horn.add(mesh);
    for (var gi = -3; gi <= 3; gi++) box(horn, 0.5 * s * Math.sqrt(1 - (gi / 3.6) * (gi / 3.6)), 0.006, 0.006, m('#8a8a84'), 0, gi * 0.075 * s, 0.495 * s);
    cyl(horn, 0.1 * s, 0.1 * s, 0.16 * s, gr, 0, -0.08 * s, -0.04 * s, 14).rotation.x = Math.PI / 2;
    box(g, 0.06 * s, 0.06 * s, 0.3 * s, iron(), 0, -0.03 * s, -0.25 * s);
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.3 * s, 0.012 * s, 6, 40), K.glow('#ff2a3a', 0.0)); ring.position.z = 0.5 * s; horn.add(ring);
    ring.material = ring.material.clone(); ring.material._own = true;
    horn.rotation.x = o && o.tilt != null ? o.tilt : 0.35;
    g.userData.horn = { group: horn, ring: ring };
    return { horn: g.userData.horn };
  };

  // ---------- 铁栅门 + 拱券（中央看守所通往各舍的门） ----------
  B.gateArch = function (g, w, h, d, P, o) {
    o = o || {};
    var bm = brick(P), ir = iron('#26262c');
    var ww = w || 2.4, hh = h || 3.4;
    box(g, 0.5, hh, 0.6, bm, -ww / 2 - 0.25, 0, 0); box(g, 0.5, hh, 0.6, bm, ww / 2 + 0.25, 0, 0);
    // 拱：一圈砖块
    for (var i = 0; i <= 10; i++) { var a = Math.PI * i / 10, bx = box(g, 0.34, 0.24, 0.62, bm, Math.cos(a) * (ww / 2 + 0.12), hh + Math.sin(a) * ww * 0.32 - 0.12, 0); bx.rotation.z = a - Math.PI / 2; }
    // 门洞里面是黑暗的走廊
    box(g, ww, hh + ww * 0.3, 0.05, m('#050508'), 0, 0, -0.28);
    // 铁栅
    var n = Math.round(ww / 0.16);
    for (var j = 0; j <= n; j++) box(g, 0.035, hh - 0.05, 0.035, ir, -ww / 2 + j * ww / n, 0, 0.05);
    [0.15, hh * 0.5, hh - 0.2].forEach(function (y) { box(g, ww, 0.07, 0.06, ir, 0, y, 0.05); });
    if (o.label) text(g, o.label, 0.3, '#f0e6d0', 0, hh + ww * 0.32 + 0.12, 0.33, '#3a1810');
    if (o.open) g.children.forEach(function (c) { if (c.material === ir) c.visible = false; });
  };

  // ---------- 看守台（中央看守所北侧的高台） ----------
  B.watchPlatform = function (g, w, h, d, P, o) {
    var W = w || 3.4, H = h || 1.0, D = d || 2.2;
    var st = m('#5a5650', { tex: 'stone', rx: 2, ry: 1 }), ir = iron('#2a2a30');
    box(g, W, H, D, st, 0, 0, 0);
    for (var i = 0; i < 4; i++) box(g, 1.2, H * (i + 1) / 5, 0.3, st, -W / 2 - 0.7, 0, D / 2 - 0.15 - (3 - i) * 0.3);
    // 栏杆
    box(g, W, 0.05, 0.05, ir, 0, H + 1.0, D / 2 - 0.03); box(g, 0.05, 0.05, D, ir, W / 2 - 0.03, H + 1.0, 0); box(g, 0.05, 0.05, D, ir, -W / 2 + 0.03, H + 1.0, 0);
    for (var j = 0; j <= 8; j++) box(g, 0.035, 1.0, 0.035, ir, -W / 2 + j * W / 8, H, D / 2 - 0.03);
    // 桌子、日志、台灯
    box(g, 1.6, 0.75, 0.7, wood(P || {}, -0.1), 0, H, -0.2);
    box(g, 0.34, 0.03, 0.24, m('#e8e0c8'), -0.2, H + 0.75, -0.2);
    var lamp = K.group(g, 0.5, H + 0.75, -0.3); B.lamp(lamp, 0.4, 0.4, 0.4, P || {});
    return { light: { color: '#ffd090', intensity: 0.9, dist: 5, y: H + 1.3, z: -0.3 } };
  };

  // ---------- 牢房一排（舍房走廊两侧） ----------
  B.cellRow = function (g, w, h, d, P, o) {
    var n = Math.max(2, Math.round((w || 4) / 1.6)), W = w || 4, H = h || 2.6, ir = iron('#2a2a30'), br = brick(P || {});
    for (var i = 0; i < n; i++) {
      var x = -W / 2 + (i + 0.5) * W / n, cg = K.group(g, x, 0, 0);
      box(cg, W / n - 0.06, H, 0.12, m('#3a3c40', { metal: 0.3, rough: 0.6 }), 0, 0, 0);
      box(cg, 0.22, 0.12, 0.02, m('#141416'), 0, 1.5, 0.07);       // 窥视孔
      box(cg, 0.36, 0.1, 0.02, m('#141416'), 0, 0.9, 0.07);        // 送饭口
      box(cg, 0.04, 0.18, 0.06, ir, W / n * 0.3, 1.1, 0.08);      // 插销
      text(cg, String(i + 1), 0.16, '#f0e6d0', 0, 2.05, 0.07, '#20242a');
      box(g, 0.14, H + 0.3, 0.3, br, -W / 2 + i * W / n, 0, 0);
    }
    box(g, 0.14, H + 0.3, 0.3, br, W / 2, 0, 0);
  };
  // 二楼回廊（铁格板走道）
  B.catwalk = function (g, w, h, d, P) {
    var ir = iron('#2e2e34');
    box(g, w, 0.08, 1.0, m('#3a3a40', { tex: 'metal', rx: w, ry: 1, metal: 0.5 }), 0, 0, 0);
    box(g, w, 0.05, 0.05, ir, 0, 1.0, 0.5);
    for (var i = 0; i <= Math.round(w / 0.5); i++) box(g, 0.03, 1.0, 0.03, ir, -w / 2 + i * 0.5, 0, 0.5);
  };

  // ---------- 刑场 ----------
  B.noose = function (g, w, h, d, P) {
    var rope = m('#b8a070', { rough: 1 });
    var L = h || 2.2;
    cyl(g, 0.018, 0.018, L, rope, 0, -L, 0, 8);
    var loop = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 24), rope); loop.position.y = -L - 0.14; g.add(loop);
    cyl(g, 0.035, 0.035, 0.16, rope, 0, -L + 0.0, 0, 8);
  };
  B.buttonPanel = function (g, w, h, d, P, o) {
    var W = w || 1.8, ir = m('#3a3e42', { metal: 0.4, rough: 0.5 });
    box(g, W, 0.5, 0.18, ir, 0, 0, 0);
    for (var i = 0; i < 3; i++) {
      var x = (i - 1) * W * 0.3;
      cyl(g, 0.11, 0.12, 0.05, m('#1a1a1c'), x, 0.25, 0.09, 20).rotation.x = Math.PI / 2;
      var bt = cyl(g, 0.08, 0.08, 0.06, m('#c02030', { emissive: '#400008', ei: 1 }), x, 0.25, 0.12, 20); bt.rotation.x = Math.PI / 2; bt.position.set(x, 0.25, 0.12);
      text(g, String(i + 1), 0.08, '#f0e6d0', x, 0.42, 0.095);
    }
  };
  B.button = function (g, w, h, d, P) { var bt = cyl(g, 0.08, 0.08, 0.06, m('#c02030', { emissive: '#400008', ei: 1 }), 0, 0, 0.04, 20); bt.rotation.x = Math.PI / 2; };
  B.coffin = function (g, w, h, d, P) {
    var wd = m('#d8ccb0', { tex: 'wood', rx: 1, ry: 2 });
    box(g, w || 1.9, 0.45, d || 0.6, wd, 0, 0, 0); box(g, (w || 1.9) + 0.04, 0.05, (d || 0.6) + 0.04, m('#cfc2a4', { tex: 'wood' }), 0.05, 0.45, 0.02).rotation.y = 0.04;
  };
  B.toilet = function (g, w, h, d, P) { var c = m('#d8d8d0', { rough: 0.3 }); K.part(g, 0.38, 0.38, 0.5, c, 0, 0, 0, 0.06); K.part(g, 0.4, 0.04, 0.52, c, 0, 0.38, 0, 0.02); };
  B.slotPlate = function (g, w, h, d, P) { box(g, w || 0.3, h || 0.12, 0.04, iron('#1c1c20'), 0, 0, 0); };
  B.bolt = function (g, w, h, d, P) { box(g, w || 0.3, 0.06, 0.06, iron('#3a3a40'), 0, 0, 0); box(g, 0.05, 0.12, 0.08, iron('#3a3a40'), (w || 0.3) * 0.3, 0, 0.02); };

  // ---------- 机房 ----------
  B.boiler = function (g, w, h, d, P) {
    var mt = m('#4a4440', { metal: 0.4, rough: 0.6, tex: 'metal' });
    var c = cyl(g, 0.8, 0.8, Math.min(h || 2.6, 2.8), mt, 0, 0, 0, 20);
    box(g, 0.5, 0.5, 0.1, m('#1a1010'), 0, 0.5, 0.78); box(g, 0.5, 0.06, 0.12, m('#ff6a20', { emissive: '#ff4010', ei: 1.2 }), 0, 0.55, 0.79);
    cyl(g, 0.12, 0.12, 2.2, mt, 0.4, Math.min(h || 2.6, 2.8), -0.2, 10);
    return { light: { color: '#ff7a30', intensity: 0.8, dist: 4, y: 0.7, z: 1.0, flicker: true } };
  };
  B.generator = function (g, w, h, d, P, o) {
    var W = w || 2, gr = m('#3a5a3a', { metal: 0.3, rough: 0.6 });
    K.part(g, W, 1.0, 1.0, gr, 0, 0.1, 0, 0.04);
    box(g, W + 0.2, 0.1, 1.1, iron(), 0, 0, 0);
    for (var i = 0; i < 6; i++) box(g, 0.02, 0.6, 0.04, m('#1a2a1a'), -W / 2 + 0.25 + i * 0.12, 0.3, 0.5);
    cyl(g, 0.06, 0.06, 1.2, iron(), W / 2 - 0.2, 1.1, -0.2, 8);
    // 油位表
    var gg = K.group(g, W * 0.15, 0.75, 0.51); B.gauge(gg, 0.22, 0.22, 0.05, P);
    g.userData.hum = true;
  };
  B.gauge = function (g, w, h, d, P) {
    var r = (w || 0.25) / 2;
    var c = cyl(g, r, r, 0.04, iron('#3a3a40'), 0, 0, 0, 20); c.rotation.x = Math.PI / 2; c.position.y = r;
    var f = cyl(g, r * 0.85, r * 0.85, 0.01, m('#f0ead8'), 0, 0, 0.025, 20); f.rotation.x = Math.PI / 2; f.position.set(0, r, 0.025);
    var n = box(g, 0.008, r * 0.75, 0.005, m('#c01020'), 0, r, 0.033); n.rotation.z = -0.9;
  };
  B.pipes = function (g, w, h, d, P, o) {
    var mt = m('#5a5650', { metal: 0.5, rough: 0.5 }), H = h || 3, vert = o && o.vertical;
    if (vert) { cyl(g, 0.08, 0.08, H, mt, 0, 0, 0, 10); cyl(g, 0.05, 0.05, H, mt, 0.2, 0, 0, 10); return; }
    [0.2, 0.45].forEach(function (y) { var p = cyl(g, 0.07, 0.07, w || 2, mt, 0, 0, 0, 10); p.rotation.z = Math.PI / 2; p.position.y = H - y; });
  };
  B.workLight = function (g, w, h, d, P, o) {
    var H = h || 1.8, ir = iron();
    [0, 2.1, 4.2].forEach(function (a) { var l = box(g, 0.03, 0.9, 0.03, ir, Math.sin(a) * 0.25, 0, Math.cos(a) * 0.25); l.rotation.x = Math.cos(a) * 0.3; l.rotation.z = -Math.sin(a) * 0.3; });
    cyl(g, 0.02, 0.02, H - 0.8, ir, 0, 0.8, 0, 6);
    var head = K.group(g, 0, H, 0); head.rotation.x = o && o.tilt != null ? o.tilt : 0.5;
    box(head, 0.36, 0.28, 0.16, m('#2a2a2e'), 0, -0.14, 0);
    var on = !(o && o.off);
    box(head, 0.3, 0.22, 0.02, on ? K.glow('#fff4d8') : m('#3a3a34'), 0, -0.11, 0.08);
    return on ? { light: { color: '#fff0d0', intensity: 1.6, dist: 9, y: H - 0.1, z: 0.3 } } : null;
  };

  // ---------- 教诲堂 / 教诲室 ----------
  B.altar = function (g, w, h, d, P, o) {
    var W = w || 2, gold = m('#b8902a', { metal: 0.6, rough: 0.35 }), lac = m('#2a1410', { rough: 0.4 });
    box(g, W, 0.9, 0.7, lac, 0, 0, 0);
    box(g, W * 0.8, 1.2, 0.5, lac, 0, 0.9, -0.1);
    box(g, W * 0.5, 0.8, 0.04, gold, 0, 1.05, 0.16);
    if (!(o && o.cross)) { var b = K.sphere(g, 0.18, gold, 0, 1.45, 0.12); b.scale.set(1, 1.3, 0.6); }
    else { box(g, 0.06, 0.7, 0.06, gold, 0, 1.1, 0.16); box(g, 0.4, 0.06, 0.06, gold, 0, 1.5, 0.16); }
    [-0.6, 0.6].forEach(function (x) { cyl(g, 0.03, 0.05, 0.3, gold, x * W / 2, 0.9, 0.2, 8); cyl(g, 0.02, 0.02, 0.12, m('#f4f0e0'), x * W / 2, 1.2, 0.2, 6); });
    return { light: { color: '#ffb060', intensity: 0.7, dist: 4, y: 1.5, z: 0.6, flicker: true } };
  };
  B.incense = function (g, w, h, d, P, o) {
    var br = m('#3a3028', { metal: 0.5, rough: 0.4 });
    cyl(g, 0.12, 0.09, 0.12, br, 0, 0, 0, 14);
    var n = (o && o.n) || 3;
    for (var i = 0; i < n; i++) {
      var x = (i - (n - 1) / 2) * 0.05;
      box(g, 0.006, 0.22, 0.006, m('#5a3a2a'), x, 0.12, 0);
      K.sphere(g, 0.008, K.glow('#ff3a1a'), x, 0.34, 0);
    }
  };
  B.pews = function (g, w, h, d, P) {
    var W = w || 6, rows = 3, wd = wood(P || {}, -0.1);
    for (var r = 0; r < rows; r++) {
      var z = (r - 1) * 0.9;
      box(g, W, 0.08, 0.4, wd, 0, 0.42, z); box(g, W, 0.5, 0.06, wd, 0, 0.5, z - 0.2);
      [-W / 2 + 0.1, 0, W / 2 - 0.1].forEach(function (x) { box(g, 0.08, 0.42, 0.38, wd, x, 0, z); });
    }
  };
  B.curtain = function (g, w, h, d, P, o) {
    var c = m((o && o.color) || '#3a1a22', { tex: 'fabric', rx: 2, ry: 3 }), n = 7, W = w || 1.2, H = h || 2.4;
    for (var i = 0; i < n; i++) box(g, W / n + 0.02, H, 0.06 + (i % 2) * 0.05, c, -W / 2 + (i + 0.5) * W / n, 0, (i % 2) * 0.04);
    box(g, W + 0.2, 0.05, 0.05, iron(), 0, H, 0.06);
  };
  B.glassWall = function (g, w, h, d, P, o) {
    var W = w || 5, H = h || 2.4, fr = iron('#3a3a40');
    box(g, W, 0.9, 0.3, m((o && o.base) || '#5a5a58', { tex: 'plaster' }), 0, 0, 0);
    box(g, W, H - 0.9, 0.02, m('#9ab4c0', { transparent: true, opacity: 0.18, rough: 0.05 }), 0, 0.9, 0);
    for (var i = 0; i <= 4; i++) box(g, 0.06, H - 0.9, 0.06, fr, -W / 2 + i * W / 4, 0.9, 0);
    box(g, W, 0.06, 0.06, fr, 0, H, 0);
    if (o && o.holes) for (var j = 0; j < 9; j++) cyl(g, 0.012, 0.012, 0.03, m('#111'), (j % 3 - 1) * 0.05, 1.3 + Math.floor(j / 3) * 0.05, 0.0, 6).rotation.x = Math.PI / 2;
  };

  // ---------- 浴场 ----------
  B.taps = function (g, w, h, d, P) {
    var W = w || 2, ch = m('#c8c8c8', { metal: 0.8, rough: 0.25 });
    box(g, W, 1.2, 0.04, m('#d8e0e0', { tex: 'plaster', rx: 4, ry: 2 }), 0, 0, -0.04);
    for (var i = 0; i < 4; i++) { var x = -W / 2 + (i + 0.5) * W / 4; box(g, 0.04, 0.04, 0.14, ch, x, 0.7, 0.05); box(g, 0.06, 0.02, 0.06, ch, x, 0.78, 0.0); box(g, 0.1, 0.02, 0.02, ch, x, 1.6, 0.06); cyl(g, 0.008, 0.008, 0.8, m('#404040'), x, 0.8, 0.08, 4); }
  };
  B.stools = function (g, w, h, d, P) { for (var i = 0; i < 3; i++) K.part(g, 0.3, 0.22, 0.24, m(['#e0d8c8', '#c8d8e0', '#e0c8c0'][i]), (i - 1) * 0.42, 0, 0, 0.03); };
  B.bathTub = function (g, w, h, d, P, o) {
    var W = w || 4, D = d || 2.4, t = m('#a8c0c4', { tex: 'plaster', rx: 4, ry: 2 });
    box(g, W, 0.6, 0.15, t, 0, 0, D / 2); box(g, W, 0.6, 0.15, t, 0, 0, -D / 2); box(g, 0.15, 0.6, D, t, -W / 2, 0, 0); box(g, 0.15, 0.6, D, t, W / 2, 0, 0);
    box(g, W, 0.02, D, m('#8ab0b8', { tex: 'plaster', rx: 6, ry: 3 }), 0, 0.02, 0);
    if (!(o && o.empty)) box(g, W - 0.2, 0.02, D - 0.2, m('#5a90a8', { transparent: true, opacity: 0.7, rough: 0.05 }), 0, 0.45, 0);
    box(g, 0.2, 0.01, 0.2, m('#1a1a1a'), 0, 0.04, 0);
  };
  B.hook = function (g) { box(g, 0.04, 0.12, 0.06, m('#c0c0c0', { metal: 0.8 }), 0, 0, 0); };

  // ---------- 木工场 ----------
  B.toolRack = function (g, w, h, d, P, o) {
    var W = w || 2, H = h || 1.2;
    box(g, W, H, 0.04, m('#6a5a40', { tex: 'planks_v', rx: 2, ry: 1 }), 0, 0, -0.02);
    var k = Math.round(W / 0.22);
    for (var i = 0; i < k; i++) {
      var x = -W / 2 + (i + 0.5) * W / k, tl = (i * 7) % 3;
      box(g, 0.03, 0.32, 0.03, m('#a07a4a'), x, H * 0.45, 0.04);
      box(g, tl === 0 ? 0.04 : 0.12, tl === 2 ? 0.08 : 0.04, 0.02, m('#8a8a90', { metal: 0.7 }), x, H * 0.45 + 0.3, 0.04);
    }
    // 锥子那一格：白漆画的轮廓；第四章以前锥子还挂着（原作：14:20 律来的时候它还在）
    var sx = -W / 2 + W * 0.42;
    box(g, 0.05, 0.36, 0.005, m('#e8e4d8'), sx, H * 0.45, 0.004);
    if (o && o.full) { box(g, 0.03, 0.2, 0.03, m('#a07a4a'), sx, H * 0.45 + 0.14, 0.04); box(g, 0.012, 0.16, 0.012, m('#8a8a90', { metal: 0.7 }), sx, H * 0.45, 0.04); }
  };
  B.shavings = function (g, w, h, d, P) { var rnd = K.rng(31); for (var i = 0; i < 40; i++) { var s = box(g, 0.05 + rnd() * 0.06, 0.01, 0.02, m('#d8b880'), (rnd() - 0.5) * (w || 2), 0, (rnd() - 0.5) * (d || 0.8)); s.rotation.y = rnd() * 3; } };
  B.woodpile = function (g, w, h, d, P) {
    var W = w || 1.2, wd = m('#7a5a3a', { tex: 'wood' }), cut = m('#c8a070');
    for (var r = 0; r < 4; r++) for (var i = 0; i < 4 - r; i++) { var c = cyl(g, 0.1, 0.1, d || 0.8, wd, -W / 2 + 0.2 + (i + r * 0.5) * 0.24, 0.1 + r * 0.19, 0, 10); c.rotation.x = Math.PI / 2; c.position.y = 0.1 + r * 0.19; }
  };
  B.logs = function (g, w, h, d, P) {
    var W = w || 3, wd = m('#5a4028', { tex: 'wood' });
    for (var i = 0; i < 5; i++) { var c = cyl(g, 0.22, 0.22, W * 0.9, wd, 0, 0, 0, 12); c.rotation.z = Math.PI / 2; c.position.set(0, 0.22 + (i > 2 ? 0.38 : 0), -0.5 + (i % 3) * 0.46 + (i > 2 ? 0.23 : 0)); }
  };
  B.sawBlade = function (g, w, h, d, P) {
    box(g, 1.4, 0.8, 0.8, m('#4a3a2a', { tex: 'wood' }), 0, 0, 0);
    var s = cyl(g, 0.5, 0.5, 0.02, m('#7a6a5a', { metal: 0.6, rough: 0.6 }), 0, 0, 0, 24); s.rotation.x = Math.PI / 2; s.position.set(0, 0.9, 0);
  };

  // ---------- 室外 ----------
  B.prisonWall = function (g, w, h, d, P, o) {
    var W = w || 20, H = h || 5;
    box(g, W, H, 0.8, m('#6a3426', { tex: 'brick', rx: W / 1.5, ry: H / 1.5 }), 0, 0, 0);
    box(g, W, 0.25, 1.0, m('#3a3430', { tex: 'stone' }), 0, H, 0);
    for (var i = 0; i < W / 1.2; i++) box(g, 0.03, 0.5, 0.03, iron(), -W / 2 + i * 1.2, H + 0.25, 0.2);
    var wire = box(g, W, 0.02, 0.02, iron(), 0, H + 0.62, 0.2);
  };
  B.reeds = function (g, w, h, d, P) {
    var rnd = K.rng(17), W = w || 4, D = d || 1.5, c1 = m('#6a6a3a'), c2 = m('#8a7a4a');
    for (var i = 0; i < 70; i++) { var r = box(g, 0.02, 0.8 + rnd() * 0.9, 0.02, i % 3 ? c1 : c2, (rnd() - 0.5) * W, 0, (rnd() - 0.5) * D); r.rotation.z = (rnd() - 0.5) * 0.4; r.rotation.x = (rnd() - 0.5) * 0.3; }
  };
  B.river = function (g, w, h, d, P, o) {
    var wm = box(g, w || 30, 0.05, d || 6, m((o && o.color) || '#22303a', { tex: 'water', rx: 8, ry: 2, rough: 0.12, metal: 0.3 }), 0, -0.3, 0);
    wm.userData.wave = true;
  };
  B.flowers = function (g, w, h, d, P, o) {
    var rnd = K.rng(9), W = w || 1, c = (o && o.color) || '#f4f0e0';
    for (var i = 0; i < 14; i++) { var x = (rnd() - 0.5) * W, z = (rnd() - 0.5) * (d || 0.4); box(g, 0.01, 0.2, 0.01, m('#4a6a3a'), x, 0, z); K.sphere(g, 0.035, m(c), x, 0.22, z); K.sphere(g, 0.015, m('#e8c030'), x, 0.24, z + 0.02); }
  };
  B.memorialStone = function (g, w, h, d, P, o) {
    var st = m('#6a6a66', { tex: 'stone', rx: 1, ry: 2 });
    box(g, (w || 0.9) + 0.3, 0.3, 0.8, st, 0, 0, 0);
    K.part(g, w || 0.9, (h || 1.8) - 0.3, 0.3, st, 0, 0.3, 0, 0.04);
    if (o && o.label) text(g, o.label, 0.14, '#e8e4dc', 0, (h || 1.8) * 0.65, 0.16);
  };
  B.banner = function (g, w, h, d, P, o) {
    var W = w || 6;
    box(g, W, 0.6, 0.02, m((o && o.color) || '#f4f0e4'), 0, 0, 0);
    if (o && o.label) text(g, o.label, 0.34, (o && o.ink) || '#b01828', 0, 0.3, 0.012);
  };
  B.lectern = function (g, w, h, d, P) { var wd = wood(P || {}, -0.1); box(g, 0.7, 1.05, 0.5, wd, 0, 0, 0); box(g, 0.8, 0.05, 0.55, wd, 0, 1.05, 0.02).rotation.x = -0.15; };
  B.pressCams = function (g, w, h, d, P) {
    for (var i = 0; i < 2; i++) {
      var t = K.group(g, (i - 0.5) * 0.9, 0, 0), ir = iron();
      [0, 2.1, 4.2].forEach(function (a) { var l = box(t, 0.025, 1.3, 0.025, ir, Math.sin(a) * 0.2, 0, Math.cos(a) * 0.2); l.rotation.x = Math.cos(a) * 0.15; l.rotation.z = -Math.sin(a) * 0.15; });
      box(t, 0.24, 0.24, 0.42, m('#1a1a1e'), 0, 1.3, 0); cyl(t, 0.07, 0.08, 0.12, m('#2a2a30'), 0, 1.38, 0.26, 12).rotation.x = Math.PI / 2;
    }
  };
  B.mud = function (g, w, h, d, P) { box(g, w || 4, 0.02, d || 2, m('#3a3024', { rough: 0.3 }), 0, 0, 0); };
  B.gravel = function (g, w, h, d, P) { box(g, w || 4, 0.02, d || 2, m('#7a7468', { tex: 'sand', rx: 4, ry: 2 }), 0, 0, 0); };
  B.keyBoard = function (g, w, h, d, P) {
    var W = w || 1.4, H = h || 0.8;
    box(g, W, H, 0.04, m('#5a4632', { tex: 'wood' }), 0, 0, 0);
    for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++) {
      var x = -W / 2 + (c + 0.5) * W / 6, y = H - 0.18 - r * H / 3;
      box(g, 0.015, 0.015, 0.05, m('#b8a060', { metal: 0.6 }), x, y, 0.04);
      if (!(r === 0 && c === 2)) { box(g, 0.03, 0.08, 0.01, m('#c9a84a', { metal: 0.7, rough: 0.3 }), x, y - 0.1, 0.06); box(g, 0.06, 0.04, 0.005, m('#f0e8d0'), x, y - 0.16, 0.06); }
    }
  };
  B.slogan = function (g, w, h, d, P, o) { box(g, w || 1.6, 0.34, 0.03, m('#f2ece0'), 0, 0, 0); text(g, (o && o.label) || '更 生', 0.22, '#9a1a1a', 0, 0.17, 0.02); };
  B.lightwell = function (g, w, h, d, P) { box(g, w || 0.8, 0.3, 0.05, K.glow('#8aa0b8', 0.6), 0, 0, 0); for (var i = 0; i < 4; i++) box(g, 0.03, 0.3, 0.06, iron(), -(w || 0.8) / 2 + (i + 0.5) * (w || 0.8) / 4, 0, 0.02); };
  B.bulb = function (g, w, h, d, P, o) {
    cyl(g, 0.006, 0.006, 0.5, m('#1a1a1a'), 0, -0.5, 0, 4);
    var on = !(o && o.off);
    K.sphere(g, 0.05, on ? K.glow('#ffe0a0') : m('#5a5040'), 0, -0.56, 0);
    return on ? { light: { color: '#ffd090', intensity: 0.9, dist: 6, y: -0.6, flicker: true } } : null;
  };
  B.console4 = function (g, w, h, d, P) {
    var W = w || 2.2; box(g, W, 0.8, 0.8, m('#4a4a50', { metal: 0.3 }), 0, 0, 0);
    var top = box(g, W, 0.06, 0.6, m('#2a2a30'), 0, 0.8, -0.05); top.rotation.x = 0.25;
    for (var i = 0; i < 10; i++) cyl(g, 0.025, 0.025, 0.04, m(i % 3 ? '#d0d0d0' : '#c02020'), -W / 2 + 0.2 + i * (W - 0.4) / 9, 0.86, 0.05, 10);
    for (var j = 0; j < 6; j++) box(g, 0.02, 0.12, 0.02, m('#e0e0e0'), -0.5 + j * 0.2, 0.86, -0.1);
  };
  // 分区开关板：原作第五章「总旋钮拨在『全馆』，下面一排小开关：一舍…五舍、中央、刑场」；
  // 第三章的同一块板子写的是「一舍…五舍、刑场、管理栋」。两处不一致，这里把两份名单合在一起（共 8 个），两处的说法都对得上。
  B.zonePanel = function (g, w, h, d, P) {
    var W = w || 1.2, H = h || 0.9, names = ['一舍', '二舍', '三舍', '四舍', '五舍', '中央', '刑场', '管理栋'];
    box(g, W, H, 0.12, m('#5a5a5e', { metal: 0.3 }), 0, 0, 0);
    var knob = cyl(g, 0.07, 0.07, 0.04, m('#1a1a1c'), -W / 2 + 0.16, H * 0.78, 0.07, 16); knob.rotation.x = Math.PI / 2; knob.position.set(-W / 2 + 0.16, H * 0.78, 0.08);
    box(g, 0.012, 0.06, 0.01, m('#e8e8e8'), -W / 2 + 0.16, H * 0.78, 0.105).rotation.z = -0.8;
    text(g, '全馆', 0.05, '#101010', -W / 2 + 0.34, H * 0.78, 0.065);
    for (var i = 0; i < 8; i++) { var x = -W / 2 + 0.1 + (i + 0.5) * (W - 0.2) / 8, y = H * 0.4; box(g, 0.04, 0.1, 0.03, m('#e8e8e8'), x, y + 0.02, 0.07); text(g, names[i], 0.035, '#101010', x, y - 0.06, 0.065); }
  };

  B.laptop = function (g, w, h, d, P) { box(g, 0.36, 0.02, 0.26, m('#2a2a2e'), 0, 0.8, 0); var sc = box(g, 0.36, 0.24, 0.015, m('#2a2a2e'), 0, 0.81, -0.13); sc.rotation.x = -0.25; box(g, 0.32, 0.2, 0.005, K.glow('#7a9ad0'), 0, 0.83, -0.115).rotation.x = -0.25; };

  // ---------- 本作锚点名规则（插到共用规则最前面） ----------
  var R4 = [
    [/^cells_(left|right)$/, 'cellRow', 'floor', { h: 2.6, d: 0.3 }],
    [/^catwalk$/, 'catwalk', 'none', {}],
    [/^(gate[1-5])$/, 'gateArch', 'wall', { w: 2.0, h: 2.8, y: 0 }],
    [/^noose$|^rope$/, 'noose', 'ceil', { h: 2.2 }],
    [/^buttons$/, 'buttonPanel', 'wall', { w: 1.8, h: 0.5, y: 1.0 }],
    [/^button[1-3]$/, 'none', 'wall', { y: 1.25 }],
    [/^boiler$/, 'boiler', 'floor', { w: 1.6, h: 2.6, d: 1.6 }],
    [/^generator$/, 'generator', 'floor', { w: 2.0, h: 1.2, d: 1.0 }],
    [/gauge$/, 'gauge', 'wall', { w: 0.3, h: 0.3, y: 1.4 }],
    [/^coffin$/, 'coffin', 'floor', { w: 1.9, h: 0.5, d: 0.6 }],
    [/^toilet$/, 'toilet', 'floor', { w: 0.4, h: 0.4, d: 0.5 }],
    [/^(peephole|slot\d?|usb_box)$/, 'slotPlate', 'wall', { w: 0.24, h: 0.1, y: 1.3 }],
    [/^(bolt\d?|latch)$/, 'bolt', 'wall', { w: 0.3, h: 0.08, y: 1.1 }],
    [/^altar$/, 'altar', 'floor', { w: 2.2, h: 2.2, d: 0.8 }],
    [/^incense$/, 'incense', 'floor', { w: 0.3, h: 0.35, d: 0.3 }],
    [/^pews$/, 'pews', 'floor', { w: 6, h: 1.0, d: 2.6 }],
    [/^curtain$/, 'curtain', 'wall', { w: 1.4, h: 2.6, y: 0 }],
    [/^glass$/, 'glassWall', 'floor', { h: 2.6, d: 0.3 }],
    [/^taps$/, 'taps', 'wall', { h: 1.8, y: 0 }],
    [/^stools$/, 'stools', 'floor', { w: 1.2, h: 0.25, d: 0.3 }],
    [/^tub$/, 'bathTub', 'floor', { h: 0.6, d: 2.4 }],
    [/^(plug_hook)$/, 'hook', 'wall', { w: 0.1, h: 0.15, y: 0.9 }],
    [/^tool_rack$/, 'toolRack', 'wall', { h: 1.2, y: 0.9 }],
    [/^awl_slot$/, 'none', 'wall', { y: 1.5 }],
    [/^shavings$/, 'shavings', 'flat', {}],
    [/^woodpile$/, 'woodpile', 'floor', { w: 1.2, h: 0.8, d: 0.8 }],
    [/^logs$/, 'logs', 'floor', { w: 3, h: 0.8, d: 1.4 }],
    [/^saw$/, 'sawBlade', 'floor', { w: 1.4, h: 1.4, d: 0.8 }],
    [/^(wall|inner_wall|wall_l|wall_r)$/, 'prisonWall', 'far', { h: 5 }],
    [/^reeds$|^weeds$/, 'reeds', 'floor', { h: 1.2, d: 1.4 }],
    [/^river$|^ditch$/, 'river', 'flat', {}],
    [/^(flowers|daisies)$/, 'flowers', 'floor', { w: 1, h: 0.3, d: 0.4 }],
    [/^(memorial|stone_left|stone_right)$/, 'memorialStone', 'floor', { w: 0.9, h: 1.8, d: 0.8 }],
    [/^banner$/, 'banner', 'wall', { y: 2.6 }],
    [/^podium$/, 'lectern', 'floor', { w: 0.8, h: 1.1, d: 0.6 }],
    [/^cameras$/, 'pressCams', 'floor', { w: 1.6, h: 1.6, d: 0.6 }],
    [/^mud$/, 'mud', 'flat', {}],
    [/^gravel$/, 'gravel', 'flat', {}],
    [/^key_board$/, 'keyBoard', 'wall', { w: 1.4, h: 0.8, y: 1.3 }],
    [/^(slogan|chart|poster|log_board)$/, 'board', 'wall', { w: 0.9, h: 0.7, y: 1.5 }],
    [/^(lightwell)$/, 'lightwell', 'wall', { w: 0.9, h: 0.3, y: 2.9 }],
    [/^bulb$/, 'bulb', 'ceil', {}],
    [/^red_lamp$/, 'bulb', 'ceil', {}],
    [/^zone_panel$/, 'zonePanel', 'wall', { w: 1.2, h: 0.9, y: 1.1 }],
    [/^laptop$/, 'laptop', 'floor', { w: 0.4, h: 0.82, d: 0.3, onTable: true }],
    [/^(conduit)$/, 'pipes', 'wall', { w: 0.3, y: 0 }],
    [/^pump$/, 'generic', 'floor', { w: 0.4, h: 0.8, d: 0.4 }],
    [/^(rain_gauge)$/, 'gauge', 'wall', { w: 0.4, h: 0.4, y: 1.6 }],
    [/^(drain_valve|drain_hole)$/, 'hatch', 'flat', { w: 0.3, d: 0.3 }],
    [/^(sky|slope|dome|gates|walls|holes|timer|clock_spot|view_noose|view_trap|trap_above|wings|admin_far|temple_far|valley)$/, 'none', 'none', {}],
    [/^(liquor|spices|flour|knives|vase|kettle|ledger|log|pen|flashlight|rag|pillow|marks|fuel_gauge|deck|drawer|baton_hook|junction_box|tools)$/, 'generic', 'floor', { w: 0.4, h: 0.4, d: 0.3 }]
  ];
  for (var i = R4.length - 1; i >= 0; i--) PR.RULES.unshift(R4[i]);
})();
