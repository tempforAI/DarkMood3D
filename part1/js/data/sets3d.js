/* 第一部 3D 场景配置：每个场所的尺寸、配色、户外/室内/洞窟，以及个别锚点的摆放修正。
 * 锚点（调查点）本身来自 locations.js（与 2D 原版一致），这里只决定它们在 3D 空间里长什么样、放在哪。
 * 字段：kind indoor|outdoor|cave；W 宽；H 高；zb/zf 后墙/前墙 z；P 调色板；anchors3d 锚点修正；variants 背景变体；extra 额外造型
 * state(ctx)：剧本只写了 @bg id 时，按剧情进度挑一个 3D 专用变体（原作没有画成变体、但剧本写明的现场状态）。
 * 方位约定（与剧本一致）：中庭的塔在北（-z），温室在东（+x）；塔顶的缆索从西边（-x）的神社斜拉过来。
 */
(function () {
  var DM = window.DM;
  var MANSION = { wall: '#4a2a36', wallTex: 'wallpaper', floor: '#4a3020', floorTex: 'wood', wood: '#5a3a26', cloth: '#6a1a2a', carpet: '#6a1a24', ceil: '#1e1418', trim: '#2a1810',
    hemiSky: '#c8b0a8', hemiGround: '#2a1a1e', hemi: 0.5, sun: '#ffd8b0', sunI: 0.55, bg: '#060406' };
  var TOWER = { wall: '#5a5660', wallTex: 'stone', floor: '#4a4448', floorTex: 'stone', wood: '#4a3424', ceil: '#2a262c', stone: '#6a6670',
    hemiSky: '#b0b0c8', hemiGround: '#20202a', hemi: 0.5, sun: '#d0d8f0', sunI: 0.5, bg: '#05050a' };
  function m(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
  var night = '#0c1220';

  // ---------- 小工具 ----------
  // 当前是否在某次搜查 / 自由行动里（栈顶的 explore 帧）
  function exf(c) { var st = c && c.s && c.s.stack; var f = st && st.length ? st[st.length - 1] : null; return f && f.kind === 'explore' ? f : null; }
  function lab(c) { return (c && c.label) || ''; }
  // 两点之间的一根圆杆（缆索、铁杆）
  function rod(K, g, a, b, r, mat) {
    var T = window.THREE, dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var c = K.cyl(g, r, r, L, mat, 0, 0, 0);
    c.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(dx / L, dy / L, dz / L));
    return c;
  }
  function brass(K, shiny) { return K.mat({ color: shiny ? '#d8b058' : '#a8843a', metal: 0.7, rough: shiny ? 0.2 : 0.45 }); }
  // 门上的黄铜门牌（只刻号码：两翼的门牌一模一样）
  function numPlate(K, parent, text, x, y, z, shiny) {
    K.box(parent, 0.16, 0.1, 0.014, brass(K, shiny), x, y, z);
    var t = K.textSprite(text, 0.075, { color: '#2a1a08', size: 40 }); t.position.set(x, y + 0.05, z + 0.02); parent.add(t);
  }
  // shell() 在前墙正中放的那扇门
  function shellDoor(g, set) {
    for (var i = 0; i < g.children.length; i++) { var o = g.children[i]; if (o.isGroup && o.position.x === 0 && Math.abs(o.position.z - (set.zf - 0.02)) < 1e-6 && Math.abs(o.rotation.y - Math.PI) < 1e-6) return o; }
    return null;
  }
  function lightIn(set, grp) { for (var i = 0; i < set.lights.length; i++) { var p = set.lights[i].light; while (p) { if (p === grp) return set.lights[i]; p = p.parent; } } return null; }
  function pointLight(g, set, color, i, dist, x, y, z, flicker) {
    var L = new window.THREE.PointLight(color, i, dist, 1.6); L.position.set(x, y, z); g.add(L);
    set.lights.push({ light: L, base: i, flicker: !!flicker, phase: Math.random() * 9 });
    return L;
  }
  // 乌鸦形状的铜书挡
  function crow(K, g, x, y, z, ry, tipped) {
    var br = K.mat({ color: '#6a5028', metal: 0.6, rough: 0.45 }), c = K.group(g, x, y, z); c.rotation.y = ry || 0;
    if (tipped) { c.rotation.z = Math.PI / 2; c.position.y += 0.07; }
    K.box(c, 0.13, 0.03, 0.16, br, 0, 0, 0); K.box(c, 0.07, 0.14, 0.12, br, 0, 0.03, -0.01); K.box(c, 0.05, 0.06, 0.07, br, 0, 0.16, 0.03); K.box(c, 0.02, 0.02, 0.05, K.mat('#3a2a14'), 0, 0.18, 0.08);
    return c;
  }
  function deskBooks(K, g, x, y, z, fallen) { // 一对铜书挡夹着几本旧书
    ['#5a2a2a', '#2a3a4a', '#4a4030', '#3a2a3a'].forEach(function (c, i) { K.box(g, 0.05, 0.22 - (i % 2) * 0.03, 0.17, K.mat(c), x - 0.09 + i * 0.06, y, z); });
    crow(K, g, x - 0.22, y, z, Math.PI / 2);
    if (!fallen) crow(K, g, x + 0.22, y, z, -Math.PI / 2);
  }
  function body(PR, K, g, x, z, ry, P, o) { var b = K.group(g, x, 0, z); b.rotation.y = ry || 0; PR.B.body(b, 1.7, 0.2, 0.9, P, o || {}); return b; }

  // ---------- 鸦之塔·书斋（第一章案发现场） ----------
  // default：平时（灯在桌上亮着，鸟笼罩着黑丝绒放在桌上，窗关着）；crime：21:12 破门后到搜查结束；
  // after：01:30 遗体已抬走，现场保持原样；later：第三章，遗体不在，门已撞坏，窗关上
  function studyA(st) {
    var crime = st === 'crime' || st === 'after', moved = st === 'crime' || st === 'after' || st === 'later';
    return {
      door: crime ? { type: 'none' } : {},
      bolt: crime ? { type: 'none', place: 'floor', x: -4.5, z: -2.2, d: 0.1, h: 0.2, noCollide: true, marker: [0, 1.05, -0.1] }
        : { type: 'none', place: 'wall', side: 'L', z: -2.93, y: 1.02, w: 0.12, h: 0.12 },
      trapdoor: { type: 'trapdoor', place: 'ceil', x: -0.25, z: 0.6 },
      lamp: moved ? { type: 'none', place: 'floor', x: 0.75, z: -2.2, w: 0.5, h: 0.3, d: 0.3, noCollide: true }
        : { type: 'lamp', place: 'floor', x: -1.65, z: -3.2, y: 0.8, noCollide: true },
      birdcage: moved ? { type: 'none', place: 'floor', x: -0.87, z: -3.4, h: 0.5, noCollide: true, marker: [0.45, 2.55, 0] }
        : { type: 'none', place: 'floor', x: -0.87, z: -3.2, y: 0.8, h: 0.5, noCollide: true },
      // 剧本：墙角一扇约 20 厘米见方的小铁门（重锤井检修门）
      hatch: { type: 'ironHatch', place: 'wall', x: 5.1, y: 0.06, w: 0.22, h: 0.22, opts: { ajar: crime } },
      window: crime ? { type: 'none' } : {},
      body: st === 'crime' ? { type: 'body', place: 'flat', x: 2.6, z: -3.0, w: 1.7, d: 0.9, opts: { cloth: '#3a3036', stain: '#3a0810' } } : { type: 'none', place: 'flat', x: 2.6, z: -3.0 }
    };
  }

  // ---------- 东 / 西翼走廊 ----------
  // 剧本：从走廊尽头的仆人楼梯口往大厅方向看，东翼的窗在左手、西翼在右手；房间从仆人楼梯那头起依次 1～6 号。
  // 3D：东翼仆人楼梯在左端（-x）、大厅在右端；窗和 1/3/5 号门在背墙，2/4/6 号门在前墙。西翼左右镜像。
  function corridor(east) {
    var s = east ? 1 : -1;
    return { P: MANSION, W: 15, zb: -1.6, zf: 4, stageZ: 1.2, depthSpread: 0.6,
      anchors3d: { floor: { type: 'none', place: 'flat', x: -s * 6.4, z: 1.2, w: 1.4, d: 1.6 }, door5: { back: true } },
      extra: function (g, set, K, PR) {
        var P = set.P, shiny = !east, i;
        // 走廊地毯
        K.box(g, 13.4, 0.02, 1.4, K.mat({ color: P.carpet, tex: 'carpet', rx: 6, ry: 1 }), 0, 0, 1.2);
        // 1/3/5 号门的门牌
        ['door1', 'door3', 'door5'].forEach(function (n) { var a = set.anchors[n]; if (a) numPlate(K, a.group, n.slice(4), 0, 1.6, 0.06, shiny); });
        // 2/4/6 号门在前墙
        [0.76, 3.55, 6.35].forEach(function (x, k) {
          var dg = K.group(g, s * x, 0, set.zf - 0.03); dg.rotation.y = Math.PI; PR.B.door(dg, 1.1, 2.3, 0.1, P); numPlate(K, dg, String(k * 2 + 2), 0, 1.6, 0.06, shiny);
        });
        // 尽头的仆人楼梯门
        var sg = K.group(g, -s * (set.W / 2 - 0.03), 0, 1.2); sg.rotation.y = s * Math.PI / 2; PR.B.door(sg, 1.0, 2.2, 0.1, P, { color: '#3a2a22' });
        // 原本在前墙正中的门挪到通往大厅的另一端
        var fd = shellDoor(g, set); if (fd) { fd.position.set(s * (set.W / 2 - 0.03), 0, 1.2); fd.rotation.y = -s * Math.PI / 2; }
        // 壁灯
        for (i = 0; i < 3; i++) { var x = -4.5 + i * 4.5 + 1.3; K.box(g, 0.12, 0.18, 0.1, K.mat({ color: '#ffd890', emissive: '#ffb050', ei: 0.8 }), x, 2.2, set.zb + 0.06); pointLight(g, set, '#ffc27a', 0.45, 4, x, 2.2, set.zb + 0.5); }
      } };
  }

  // ---------- 客房（东 / 西） ----------
  // 剧本：推门进客房，东翼的电灯开关在右手，西翼在左手。门在侧墙 z≈-2.45，开关挨着门框。
  function guestRoom(east) {
    return { P: m(MANSION, { wall: '#3a3040' }), W: 11,
      anchors3d: { desk: { type: 'desk' }, bed: { w: 2.3, d: 1.6 }, switch: { side: east ? 'L' : 'R', place: 'wall', z: -1.66, y: 1.25 } },
      variants: east ? { burnt: { P: m(MANSION, { hemi: 0.35 }) } } : { crime: {} },
      extra: function (g, set, K, PR, variant) {
        var d = set.anchors.desk, dp = d && d.group.position;
        if (variant === 'burnt') return burntRoom(g, set, K, PR);
        if (dp) deskBooks(K, g, dp.x + 0.35, 0.8, dp.z - 0.12, variant === 'crime');
        if (variant !== 'crime') return;
        // 西3（第二章案发现场）：镜子罩着黑布、插着乌鸦羽毛；恭介倒在镜前；一只书挡掉在他脚边；墙边三只行李箱；床头灯亮着
        var mr = set.anchors.mirror;
        if (mr) { K.box(mr.group, 0.9, 1.95, 0.04, K.mat({ color: '#141016', tex: 'fabric' }), 0, 0.0, 0.07); var fe = K.box(mr.group, 0.025, 0.3, 0.01, K.mat('#0a0a10'), 0.05, 1.0, 0.1); fe.rotation.z = 0.5; }
        var mp = mr ? mr.group.position : { x: 0.2 };
        var b = body(PR, K, g, mp.x + 0.15, -2.85, 0, set.P, { cloth: '#e8e4dc', stain: '#2a1a1a' });
        var fb = K.box(b, 0.03, 0.22, 0.01, K.mat('#0a0a10'), 0.1, 0.17, 0.05); fb.rotation.z = 1.2; fb.rotation.x = -Math.PI / 2;
        crow(K, g, mp.x + 1.25, 0, -2.6, 0.6, true); K.box(g, 0.14, 0.005, 0.1, K.mat('#3a0a0e'), mp.x + 1.25, 0.002, -2.5);
        [[-5.15, -0.9], [-5.15, -0.35], [-5.15, 0.2]].forEach(function (q, i) { K.box(g, 0.24, 0.68 - i * 0.06, 0.5, K.mat(['#3a2418', '#2a2a30', '#4a3a28'][i]), q[0], 0, q[1]); K.box(g, 0.05, 0.04, 0.2, K.mat('#1a1a1a'), q[0] + 0.12, 0.68 - i * 0.06, q[1]); });
        // 床头柜：床头灯（亮着）与半瓶威士忌
        var bd = set.anchors.bed, bp = bd && bd.group.position;
        if (bp) { var ns = K.group(g, bp.x - 1.6, 0, bp.z - 0.4); PR.B.cabinet(ns, 0.5, 0.6, 0.45, set.P); var lp = K.group(ns, -0.08, 0.6, 0); var r = PR.B.lamp(lp, 0.3, 0.5, 0.3, set.P);
          if (r && r.light) pointLight(lp, set, r.light.color, r.light.intensity, r.light.dist, 0, r.light.y, 0);
          K.cyl(ns, 0.035, 0.035, 0.24, K.mat({ color: '#6a3a10', transparent: true, opacity: 0.8 }), 0.13, 0.6, 0.05); }
      } };
  }
  // 烧毁的东5：床架塌成焦黑的骨头、镜子裂开、衣柜塌了半边、窗玻璃熏黑碎裂、不再透光
  function burntRoom(g, set, K, PR) {
    var ch = K.mat('#120c0a'), A = set.anchors;
    if (A.bed) { var bp = A.bed.group.position; A.bed.group.visible = false;
      for (var i = 0; i < 7; i++) { var bb = K.box(g, 2.2 - (i % 3) * 0.4, 0.07, 0.08, ch, bp.x + (i % 2 ? 0.1 : -0.1), (i % 3) * 0.05, bp.z - 0.7 + i * 0.22); bb.rotation.y = (i % 2 ? 0.08 : -0.12); bb.rotation.z = (i % 3 - 1) * 0.1; }
      K.box(g, 0.1, 0.5, 1.5, ch, bp.x - 1.1, 0, bp.z).rotation.z = 0.5; K.box(g, 2.0, 0.02, 1.4, K.mat('#1a1414'), bp.x, 0, bp.z); }
    if (A.mirror) for (var c = 0; c < 6; c++) { var cr = K.box(A.mirror.group, 0.012, 0.5 + (c % 3) * 0.2, 0.005, K.mat('#e8eef4'), (c - 2.5) * 0.06, 0.6 + (c % 2) * 0.25, 0.05); cr.rotation.z = (c - 2.5) * 0.45; }
    if (A.wardrobe) { A.wardrobe.group.scale.y = 0.62; A.wardrobe.group.rotation.z += 0.06; }
    if (A.window) { var wg = A.window.group; wg.traverse(function (o) { if (o.isMesh && o.material && o.material.isMeshBasicMaterial) o.material = K.mat('#1a1614'); });
      var L = lightIn(set, wg); if (L) { L.base = 0; L.light.intensity = 0; }
      for (var k = 0; k < 4; k++) K.box(g, 0.12, 0.01, 0.08, K.mat({ color: '#a0b0b8', transparent: true, opacity: 0.6 }), wg.position.x - 0.3 + k * 0.2, 0.01, set.zb + 0.5 + k * 0.15); }
  }

  DM.SETS3D = {
    _default: {},
    black: { empty: true, bg: '#000' },
    white: { empty: true, bg: '#f4f2ee' },
    map: { empty: true, bg: '#0b1a2a' },
    // 标题：夜雾中的宵鸦岛
    title: { kind: 'outdoor', ground: false, water: { y: -0.5, color: '#0e1c28' }, P: { bg: '#0a1018', hemiSky: '#6a7a9a', hemiGround: '#0a0a10', hemi: 0.55, sun: '#a8b8e0', sunI: 0.6, fog: ['#0a1018', 12, 70] },
      titleCam: { y: 1.4, z: 8, look: [0, 4, -20] },
      extra: function (g, set, K, PR) {
        var isl = K.group(g, 0, -0.6, -28); PR.B.mountain(isl, 30, 9, 30, set.P, { color: '#141a1e' });
        var tw = K.group(g, 4, 6.0, -28); PR.B.tower(tw, 2.2, 14, 2.2, { towerColor: '#262230' });
        var hs = K.group(g, -4, 5.4, -24); PR.B.house(hs, 9, 5, 4, set.P, { wall: '#2a2228', roof: '#14101a' });
        var moon = K.sphere(g, 2.4, K.glow('#f4ecd0'), -16, 20, -60);
        var ferry = K.group(g, -2.5, -0.5, 1); PR.B.boat(ferry, 3.2, 1.0, 1.4, set.P);
      } },
    ferry: { kind: 'outdoor', ground: false, water: { y: -0.9, color: '#16283a' }, deck: [9, 7, 0.4, '#6a5a4a', 'planks_v', 0, 1.6], W: 9, zb: -2, zf: 5,
      P: { floor: '#6a5a4a', bg: '#3a4656', fog: ['#4a5462', 10, 60], hemiSky: '#a8b4c4', hemiGround: '#2a2a30', hemi: 0.7, sun: '#d0d4e0', sunI: 0.5 },
      anchors3d: { rail: { type: 'railing', place: 'floor', w: 9, x: 0, z: -1.9 }, island: { place: 'far', type: 'island', w: 26, h: 8, z: -40, x: 6 }, boatman: { type: 'none' }, sea: { skip: true } },
      extra: function (g, set, K, PR) { K.box(g, 0.3, 2.5, 0.3, K.mat('#3a2a20'), 3.6, 0, 3.6); K.box(g, 1.6, 1.0, 1.2, K.mat({ color: '#5a4a3a', tex: 'planks_v' }), 3.2, 0, 1.0); } },
    dock: { kind: 'outdoor', P: { floor: '#5a5650', floorTex: 'stone', bg: '#2a323c', fog: ['#2a323c', 14, 55] }, water: { y: -0.7, color: '#16283a', z: 66 }, W: 16,
      backdrop: { h: 7, color: '#3a3a40', tex: 'rock' },
      anchors3d: { sea: { skip: true }, pier: { type: 'pier', place: 'flat', z: 4.2, w: 3, d: 4 }, gate: { type: 'gate', place: 'floor', w: 3.2, h: 3.2 }, boathouse_door: { type: 'door', w: 1.6, h: 2.6, z: -3.8, x: -6 }, stairs: { type: 'stairs', w: 2.2, h: 1.6, d: 2.6 } } },
    // 船屋：划艇浮在船道的水面上，左边一排编了号的拴船木桩（剧本：拴在第几根桩子上），尽头是水门
    boathouse: { P: { wall: '#4a3a2a', wallTex: 'planks_v', floor: '#3a3a3e', floorTex: 'stone', wood: '#5a4030', ceil: '#1a1410', hemi: 0.45 }, W: 11,
      anchors3d: { rowboat: { type: 'boat', w: 3.6, h: 0.9, d: 1.4, y: -0.22 }, workbench: { type: 'desk', w: 2.2 }, kerosene: { type: 'can', w: 0.4, h: 0.5, z: -3.3 }, tide_table: { type: 'board', w: 0.8, h: 0.8, y: 1.3 } },
      extra: function (g, set, K, PR) {
        var L = K.group(g, 0, set.H, -1); PR.B.hanginglamp(L, 0.3, 1, 0.3, set.P, { flicker: true });
        var bz = set.anchors.rowboat ? set.anchors.rowboat.group.position.z : -1.5, wm = K.mat({ color: '#14262e', tex: 'water', rx: 4, ry: 1, rough: 0.1, metal: 0.3 });
        K.box(g, 0.25, 0.06, 2.4, K.mat({ color: '#5a5650', tex: 'stone' }), -4.6, 0, bz); K.box(g, 0.25, 0.06, 2.4, K.mat({ color: '#5a5650', tex: 'stone' }), 4.6, 0, bz);
        var w = K.box(g, 9.0, 0.02, 2.2, wm, 0, 0.015, bz); w.userData.wave = true; set.waves.push(w);
        // 水门（右端）
        for (var i = 0; i < 7; i++) K.box(g, 0.05, 2.6, 0.05, K.mat({ color: '#2a2a30', metal: 0.6 }), set.W / 2 - 0.1, 0, bz - 1.05 + i * 0.35);
        K.box(g, 0.08, 0.08, 2.3, K.mat({ color: '#2a2a30', metal: 0.6 }), set.W / 2 - 0.1, 2.6, bz);
        // 拴船木桩（从左数 1、2、3）
        [-3.2, -1.6, 0.0].forEach(function (x, k) { K.cyl(g, 0.09, 0.1, 1.2, K.mat({ color: '#3a2a1e', tex: 'wood' }), x, -0.2, bz - 1.2); var t = K.textSprite(String(k + 1), 0.12, { color: '#e8dcc0', size: 36 }); t.position.set(x, 1.12, bz - 1.1); g.add(t); });
      } },

    // 大厅：第四章搜查时，铜烛台从乌鸦铜像脚边消失，被塞进了铜像背后与墙之间的窄缝
    hall: { P: m(MANSION, { wall: '#3e2230' }), W: 16, H: 6.4, stageZ: 2.4, depthSpread: 3.6,
      anchors3d: { staircase: { w: 4, h: 3.4, d: 4.2, x: 0, z: -2.0 }, chandelier: { z: 1.0 }, carpet: { w: 3, d: 6.5, z: 2.6 }, crow_statue: { h: 2.2, w: 0.9 }, clock: { h: 2.4 } },
      variants: { nocandle: { anchors3d: { staircase: { w: 4, h: 3.4, d: 4.2, x: 0, z: -2.0 }, chandelier: { z: 1.0 }, carpet: { w: 3, d: 6.5, z: 2.6 }, crow_statue: { h: 2.2, w: 0.9 }, clock: { h: 2.4 }, candlestick: { type: 'none' } } } },
      state: function (c) { var f = exf(c); return c.chapter === 'ch4' && ((f && f.id === 'ch4_inv') || /^ch4_i_/.test(lab(c))) ? 'nocandle' : null; },
      extra: function (g, set, K, PR, variant) {
        if (variant !== 'nocandle') return;
        var cs = set.anchors.candlestick, st = set.anchors.crow_statue;
        if (cs) K.cyl(g, 0.11, 0.11, 0.004, K.mat('#4a1018'), cs.group.position.x, 0.0, cs.group.position.z);
        if (st) { var hid = K.group(g, st.group.position.x + 0.1, 0.05, set.zb + 0.12); hid.rotation.z = Math.PI / 2 - 0.2; PR.B.candle(hid, 0.3, 0.9, 0.3, set.P); hid.traverse(function (o) { if (o.isMesh && o.material && o.material.isMeshBasicMaterial) o.visible = false; }); }
      } },
    // 餐厅：能坐二十人的长桌，摆着十四套餐具；放映机架在三脚台上，电源线先接进一个白色的定时小盒
    dining: { P: MANSION, W: 13, anchors3d: { table: { w: 8.0, d: 1.6, opts: { cloth: '#e8e0d0' } }, candelabra: { type: 'candle', y: 0.78, noCollide: true, h: 0.6 }, screen: { y: 1.4, h: 1.4, w: 1.8 }, painting: { y: 2.2 }, projector: { y: 1.0, noCollide: true } },
      extra: function (g, set, K, PR) {
        var t = set.anchors.table, tp = t && t.group.position, i;
        if (tp) {
          for (i = 0; i < 20; i++) { var side = i < 9 ? -1 : i < 18 ? 1 : 0, k = i % 9, cx = side ? tp.x - 3.6 + k * 0.9 : tp.x + (i === 18 ? -4.4 : 4.4), cz = side ? tp.z + side * 1.05 : tp.z;
            var cg = K.group(g, cx, 0, cz); cg.rotation.y = side === -1 ? 0 : side === 1 ? Math.PI : (i === 18 ? Math.PI / 2 : -Math.PI / 2); PR.B.chair(cg, 0.5, 1.0, 0.5, set.P); }
          for (i = 0; i < 14; i++) { var sd = i < 7 ? -1 : 1, kk = i % 7, px = tp.x - 2.7 + kk * 0.9; K.cyl(g, 0.13, 0.13, 0.015, K.mat('#f4f0e8'), px, 0.8, tp.z + sd * 0.55); K.box(g, 0.1, 0.07, 0.01, K.mat('#f0e8d8'), px, 0.8, tp.z + sd * 0.32); }
        }
        var pj = set.anchors.projector;
        if (pj) { var pp = pj.group.position, lm = K.mat('#2a2a2e');
          [0, 2.1, 4.2].forEach(function (a) { rod(K, g, [pp.x, 1.0, pp.z], [pp.x + Math.cos(a) * 0.35, 0, pp.z + Math.sin(a) * 0.35], 0.015, lm); });
          K.box(g, 0.16, 0.1, 0.12, K.mat('#ecebe6'), pp.x - 0.45, 0, pp.z + 0.3);
          rod(K, g, [pp.x, 1.0, pp.z], [pp.x - 0.45, 0.06, pp.z + 0.3], 0.008, K.mat('#141414')); rod(K, g, [pp.x - 0.45, 0.02, pp.z + 0.3], [pp.x - 0.9, 0.02, set.zb + 0.05], 0.008, K.mat('#141414')); }
      } },
    // 交谊厅：内线电话挂在墙上，旁边贴着泛黄的号码表
    lounge: { P: m(MANSION, { wall: '#2e3a3e', cloth: '#2a4a4a', sofa: '#3a2430' }), W: 13, anchors3d: { card_table: { type: 'table', h: 0.75, w: 1.4, d: 1.0, opts: { cloth: '#1e4a2e' } }, phone: { type: 'phone', place: 'wall', y: 1.35 } },
      extra: function (g, set, K) { var p = set.anchors.phone; if (p) K.box(p.group, 0.22, 0.3, 0.01, K.mat('#d8c8a0'), 0.3, -0.05, 0.0); } },
    // 厨房：磁铁刀架上八把刀由长到短；第一章 19:00 起第五把（柳刃）不见了。传声管口旁钉着「餐厅」小铜牌
    kitchen: { P: m(MANSION, { wall: '#d8d0c0', wallTex: 'plaster', floor: '#6a6460', floorTex: 'stone', wood: '#6a4a30', ceil: '#3a3430' }), W: 12,
      anchors3d: { cellar_door: { type: 'door', h: 2.3 }, table: { type: 'table', w: 2.4, d: 1.0 }, knife_rack: { w: 1.0, opts: { count: 8, missing: [5] } } },
      variants: { full: { anchors3d: { cellar_door: { type: 'door', h: 2.3 }, table: { type: 'table', w: 2.4, d: 1.0 }, knife_rack: { w: 1.0, opts: { count: 8 } } } } },
      state: function (c) {
        var f = exf(c), L = lab(c);
        if (c.chapter === 'prologue') return 'full';
        if (c.chapter === 'ch1' && !(f && f.id === 'ch1_inv') && !/^ch1_i/.test(L)) return 'full';
        return null;
      },
      extra: function (g, set, K) { var t = set.anchors.tube; if (t) { K.box(t.group, 0.16, 0.07, 0.012, brass(K), 0.22, 0.0, 0.0); var s = K.textSprite('餐厅', 0.05, { color: '#2a1a08', size: 40 }); s.position.set(0.22, 0.035, 0.02); t.group.add(s); } } },
    music: { P: m(MANSION, { wall: '#2a2a40', cloth: '#3a2a5a' }), W: 12, anchors3d: { stand: { type: 'easel', h: 1.3 }, cassette: { type: 'radio', w: 0.6, h: 0.3, y: 0.78 }, records: { type: 'shelf' } },
      extra: function (g, set, K, PR) { var t = K.group(g, 3.2, 0, -2.6); PR.B.table(t, 1.2, 0.78, 0.6, set.P); } },
    // 地下酒窖：酒架一排排顶到拱顶；墙上积灰留着铜牌原来的干净轮廓（西牌窄、东牌宽）。
    // 白天：空酒箱整齐地摞在酒架旁；swapped（第二章夜间）：牌子互换、左门正下方放着一只空酒箱、煤油灯很暗
    cellar: { P: { wall: '#4a4440', wallTex: 'brick', floor: '#3a3634', floorTex: 'stone', wood: '#4a3020', ceil: '#1a1816', hemi: 0.38, hemiSky: '#a09080' }, W: 12, H: 3.6,
      anchors3d: { west_stair: { type: 'door', place: 'wall', w: 1.6, h: 2.2, y: 0, opts: { color: '#2a2220' } }, east_stair: { type: 'door', place: 'wall', w: 1.6, h: 2.2, y: 0, opts: { color: '#2a2220' } },
        // 剧本：铜牌挂在门上方约 2.4 米处，「东楼梯」那块略宽
        west_plate: { type: 'plate', y: 2.3, w: 0.86, h: 0.26, label: '西楼梯', labelH: 0.16 }, east_plate: { type: 'plate', y: 2.3, w: 0.98, h: 0.26, label: '东楼梯', labelH: 0.16 },
        lantern: { type: 'hanginglamp', place: 'ceil', z: -1.4 }, floor: { type: 'none', place: 'flat' }, wine_rack: { w: 4.2, h: 3.4 },
        crate: { type: 'crate', place: 'floor', x: -2.62, z: -3.62, w: 0.6, h: 0.42, d: 0.5 } },
      variants: { swapped: { anchors3d: null } },
      extra: function (g, set, K, PR, variant) {
        var sw = variant === 'swapped', zb = set.zb, clean = K.mat({ color: '#7a7268', tex: 'brick', rx: 0.5, ry: 0.2 }), i;
        // 积灰留下的干净轮廓：挂了一年的牌子原来的大小
        K.box(g, 0.86, 0.26, 0.01, clean, -3.87, 2.3, zb + 0.006); K.box(g, 0.98, 0.26, 0.01, clean, 3.87, 2.3, zb + 0.006);
        // 酒架旁摞着的空酒箱（白天四只，夜里少了一只——搬到了左门下面）；最上面一只落着灰
        var cm = K.mat({ color: K.shade(set.P.wood, 0.15), tex: 'planks_v' }), n = sw ? 3 : 4;
        for (i = 1; i < n; i++) K.box(g, 0.6, 0.42, 0.5, cm, -2.62, i * 0.42, -3.62);
        K.box(g, 0.62, 0.012, 0.52, K.mat('#6a6660'), -2.62, n * 0.42, -3.62);
        // 两排顶到拱顶的酒架，通道拐来拐去
        [-2.6, 2.6].forEach(function (x) { var r = K.group(g, x, 0, 1.6); r.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; PR.B.wineRack(r, 2.2, 3.4, 0.5, set.P); set.colliders.push({ x0: x - 0.3, x1: x + 0.3, z0: 0.5, z1: 2.7 }); });
        if (!sw) return;
        // 左门正下方的空酒箱：箱面的灰上有两个新鲜的鞋底蹭痕和白色粉末
        var c = set.anchors.crate;
        if (c) { var cg = c.group; K.box(cg, 0.1, 0.006, 0.22, K.mat('#2a2622'), -0.1, 0.42, 0.0); K.box(cg, 0.1, 0.006, 0.22, K.mat('#2a2622'), 0.12, 0.42, 0.02);
          for (var p = 0; p < 6; p++) K.box(cg, 0.03, 0.005, 0.03, K.mat('#f0eee8'), -0.22 + p * 0.09, 0.425, (p % 2 ? 0.15 : -0.16)); }
        // 铜牌边缘的白色粉末；左边那块（宽的）压在积灰上，把灰蹭花了
        [[-3.87, 0.98, 2.33], [3.87, 0.86, 2.3]].forEach(function (q) { var wm = K.mat('#f0eee8'); K.box(g, q[1] + 0.02, 0.012, 0.02, wm, q[0], q[2] + 0.26, zb + 0.08); K.box(g, 0.012, 0.26, 0.02, wm, q[0] - q[1] / 2, q[2], zb + 0.08); K.box(g, 0.012, 0.26, 0.02, wm, q[0] + q[1] / 2, q[2], zb + 0.08); });
        K.box(g, 0.08, 0.3, 0.008, K.mat('#5a5650'), -3.87 - 0.53, 2.27, zb + 0.008); K.box(g, 0.08, 0.3, 0.008, K.mat('#5a5650'), -3.87 + 0.53, 2.27, zb + 0.008);
        var L = set.anchors.lantern && lightIn(set, set.anchors.lantern.group); if (L) { L.base = 0.42; L.light.distance = 3.6; }
      } },
    east_corridor: corridor(true),
    west_corridor: corridor(false),
    east_room: guestRoom(true),
    // 西3（第二章搜查的案发现场）也用 west_room；第四章雏、宇佐见的房间同样用它，所以只在第二章的那一段切成 crime
    west_room: (function () { var r = guestRoom(false); r.state = function (c) { var f = exf(c), L = lab(c);
      if (c.chapter !== 'ch2') return null;
      if (f && f.id === 'ch2_inv') return f.place === 'w3' ? 'crime' : null;
      return (L === 'ch2_dinner' || /^ch2_i_/.test(L)) ? 'crime' : null; }; return r; })(),
    // 医务室：铁床；床头柜上放着白色的安眠胶囊罐；唯一的窗户外焊着黑色铁栏
    infirmary: { P: m(MANSION, { wall: '#d0d4d0', wallTex: 'plaster', cloth: '#7a9a9a', floor: '#6a6a66', floorTex: 'stone' }), W: 11,
      anchors3d: { shelf: { items: 'jars', opts: { items: 'jars' } }, bed: { type: 'none', w: 2.2, d: 1.2, h: 0.6 }, nightstand: { type: 'nightstand', x: 1.3, z: -2.6, w: 0.5, h: 0.6, d: 0.45 } },
      extra: function (g, set, K, PR) {
        var bd = set.anchors.bed, iron = K.mat({ color: '#2e3034', metal: 0.6, rough: 0.5 });
        if (bd) { var p = bd.group.position, bg = K.group(g, p.x, 0, p.z); PR.B.bed(bg, 2.2, 0.6, 1.2, m(set.P, { wood: '#2e3034' }), { blanket: '#b0c4c4' });
          [-1.1, 1.1].forEach(function (x) { K.box(bg, 0.04, 1.0, 0.04, iron, x, 0, -0.58); K.box(bg, 0.04, 1.0, 0.04, iron, x, 0, 0.58); K.box(bg, 0.03, 0.03, 1.2, iron, x, 0.95, 0); for (var q = 0; q < 4; q++) K.box(bg, 0.02, 0.5, 0.02, iron, x, 0.45, -0.36 + q * 0.24); });
          set.colliders.push({ x0: p.x - 1.15, x1: p.x + 1.15, z0: p.z - 0.65, z1: p.z + 0.65, name: 'bed' }); }
        var ns = set.anchors.nightstand; if (ns) K.cyl(ns.group, 0.04, 0.04, 0.06, K.mat('#f2f2ee'), -0.14, 0.6, 0.06);
        var wn = set.anchors.window;
        if (wn) { var w = wn.w, h = wn.h, n = Math.max(4, Math.round(w / 0.16)); for (var i = 0; i <= n; i++) K.cyl(wn.group, 0.016, 0.016, h, K.mat({ color: '#141416', metal: 0.5 }), -w / 2 + i * w / n, 0, 0.05); K.box(wn.group, w, 0.04, 0.03, K.mat('#141416'), 0, 0.05, 0.05); K.box(wn.group, w, 0.04, 0.03, K.mat('#141416'), 0, h - 0.05, 0.05); }
      } },
    // 佣人通道：没有窗；墙上的架子上摆着茶壶、茶杯、热水瓶；尽头那扇通往厨房的旧门横七竖八地钉着木条
    service_nook: { P: m(MANSION, { wall: '#5a5048', wallTex: 'plaster' }), W: 8,
      anchors3d: { corner: { type: 'door', place: 'wall', side: 'R', z: -2.4, w: 1.0, h: 2.2, opts: { color: '#4a3a2c' } }, shelf: { opts: { empty: true } }, teapot: { type: 'teapot', place: 'floor', x: -2.05, z: -3.7, y: 1.01, noCollide: true } },
      extra: function (g, set, K, PR) {
        var sh = set.anchors.shelf;
        if (sh) { var p = sh.group.position, cup = K.mat('#ece6da');
          K.cyl(g, 0.045, 0.04, 0.08, cup, p.x - 0.55, 1.01, p.z); K.cyl(g, 0.045, 0.04, 0.08, cup, p.x - 0.42, 1.01, p.z);
          K.cyl(g, 0.07, 0.07, 0.34, K.mat({ color: '#8a2a2a', metal: 0.3 }), p.x + 0.6, 1.01, p.z); K.cyl(g, 0.05, 0.05, 0.12, K.mat({ color: '#3a5a3a', metal: 0.4 }), p.x - 0.75, 1.01, p.z); }
        var c = set.anchors.corner;
        if (c) [[1.05, 0.5], [1.55, -0.55], [0.6, -0.45], [1.85, 0.12]].forEach(function (q) { var b = K.box(c.group, 1.2, 0.11, 0.03, K.mat({ color: '#6a5a44', tex: 'planks_v' }), 0, q[0], 0.08); b.rotation.z = q[1]; });
        K.box(g, 0.14, 0.2, 0.1, K.mat({ color: '#ffd890', emissive: '#ffb050', ei: 0.6 }), -0.6, 2.0, set.zb + 0.06); pointLight(g, set, '#ffb860', 0.6, 5, -0.6, 2.0, set.zb + 0.5);
      } },

    // ---------- 中庭 ----------
    // 剧本：鸦之塔从中庭北侧拔地而起，四层；三楼书斋的窗离地约 12 米，窗下是花坛；塔顶瞭望台离地二十多米。
    // 中庭东侧是温室废墟（锈蚀的铁骨架，没有玻璃，长满半人高的野草），正上方就是瞭望台。喷泉早就不出水了。
    // 澪的画架立在屋檐下，旁边一张小桌（调色盘、松节油），脚边一盏提灯。
    // past（1990 年 8 月 13 日夜）：玻璃温室完好、喷泉有水、大厅的窗户透出宴会的灯光
    courtyard: { kind: 'outdoor', P: { floor: '#3a4a34', floorTex: 'grass', bg: night, fog: ['#141c28', 16, 70], hemiSky: '#8a9ab8', hemi: 0.6, sun: '#b0c0e0', sunI: 0.6, windowSky: '#141a28' }, W: 18, zb: -9, path: [2.0, 13, -0.5, 0],
      backdrop: { h: 9, color: '#3a3238', tex: 'brick', top: '#1a161c', windows: 7 },
      anchors3d: null,
      variants: { past: { anchors3d: null, P: { floor: '#3a5030', floorTex: 'grass', bg: '#0e1626', fog: ['#0e1626', 18, 70], hemiSky: '#8a98c0', hemiGround: '#141820', hemi: 0.45, sun: '#a8b8e0', sunI: 0.5, windowSky: '#141a28' } } },
      extra: function (g, set, K, PR, variant) {
        var past = variant === 'past', T = set.anchors.tower, tx = T ? T.group.position.x : 0.4, tz = -8, i;
        set.colliders.push({ x0: tx - 1.9, x1: tx + 1.9, z0: tz - 1.6, z1: tz + 1.6 });
        // 塔门、书斋窗下的花坛、塔顶的瞭望台
        var dg = K.group(g, tx - 0.9, 0, tz + 1.52); PR.B.door(dg, 1.1, 2.4, 0.1, set.P, { color: '#2a2226' });
        K.box(g, 1.9, 0.14, 0.8, K.mat({ color: '#3a2a1e', tex: 'sand', rx: 1, ry: 1 }), tx + 0.7, 0, tz + 1.95);
        [[-0.95, 0], [0.95, 0]].forEach(function (q) { K.box(g, 0.08, 0.2, 0.82, K.mat({ color: '#6a6670', tex: 'stone' }), tx + 0.7 + q[0], 0, tz + 1.95); }); K.box(g, 1.98, 0.2, 0.08, K.mat({ color: '#6a6670', tex: 'stone' }), tx + 0.7, 0, tz + 2.37);
        var bm = K.mat({ color: '#4a4650', tex: 'stone' }); K.box(g, 4.4, 0.3, 4.0, bm, tx, 20.6, tz);
        var rl = past ? K.mat('#cfc8b8') : K.mat({ color: '#2a2a30', metal: 0.5 });
        [[0, 2.0, 4.4, 0.06], [0, -2.0, 4.4, 0.06], [2.2, 0, 0.06, 4.0], [-2.2, 0, 0.06, 4.0]].forEach(function (q) { K.box(g, q[2], 0.06, q[3], rl, tx + q[0], 21.9, tz + q[1]); });
        for (i = 0; i < 12; i++) K.box(g, 0.05, 1.0, 0.05, rl, tx - 2.2 + i * 0.4, 20.9, tz + 2.0);
        // 飞鸦祭的缆索：从塔顶东侧栏杆外的铁环，斜斜地拉向西边山丘上的神社
        rod(K, g, [tx + 2.8, 22.6, tz], [-70, 45, -30], 0.04, K.mat('#141418'));
        // 屋檐下的回廊（西侧），画架就立在檐下
        var post = K.mat({ color: '#3a2a22', tex: 'wood' }), roof = K.mat({ color: '#2a2228', tex: 'roof', rx: 4, ry: 1 });
        for (i = 0; i < 6; i++) K.box(g, 0.18, 2.8, 0.18, post, -7.4, 0, -8 + i * 2.4);
        var rf = K.box(g, 2.4, 0.12, 13.0, roof, -8.4, 2.8, -2.0); rf.rotation.z = 0.18;
        set.colliders.push({ x0: -7.6, x1: -7.2, z0: -9, z1: 5 });
        if (!past) {
          var ea = set.anchors.easel, ep = ea ? ea.group.position : { x: -6.6, z: -3.0 };
          var tb = K.group(g, ep.x - 0.7, 0, ep.z + 0.5); PR.B.table(tb, 0.6, 0.7, 0.5, set.P);
          K.cyl(tb, 0.16, 0.16, 0.015, K.mat('#c8a878'), -0.05, 0.7, 0.0).scale.z = 0.7; K.cyl(tb, 0.04, 0.04, 0.01, K.mat('#6a8ac0'), 0.02, 0.715, 0.04);
          for (i = 0; i < 4; i++) K.box(tb, 0.03, 0.02, 0.1, K.mat(['#c03030', '#3050a0', '#e0c040', '#f0f0f0'][i]), -0.2 + i * 0.05, 0.7, -0.14);
          K.cyl(tb, 0.035, 0.035, 0.16, K.mat({ color: '#a07a30', transparent: true, opacity: 0.85 }), 0.22, 0.7, -0.12);
          var lt = K.group(g, ep.x + 0.35, 0, ep.z + 0.35); var r = PR.B.lantern(lt, 0.22, 0.35, 0.22, set.P); if (r && r.light) pointLight(lt, set, r.light.color, 0.6, 3.5, 0, 0.3, 0, true);
        } else {
          // 1990 年：宴会正热闹，大厅的窗户透出暖黄的灯光
          var bw = set.W + 20;
          for (i = 0; i < 7; i++) { var wx = -bw / 2 + (i + 0.5) * bw / 7; if (Math.abs(wx - tx) < 2.2) continue; K.box(g, 0.86, 1.26, 0.04, K.glow('#ffc878', 0.95), wx, 9 * 0.55 + 0.02, set.zb - 0.02); if (i % 2 === 0) pointLight(g, set, '#ffc070', 0.8, 9, wx, 5.2, set.zb + 1.2); }
          K.sphere(g, 2.0, K.glow('#f4ecd0'), 24, 34, -60);
        }
      } },

    // 鸦之塔一楼：墙角一根铁皮包边的方形重锤井，井底有一扇挂着生锈搭扣的小铁门；第三章不破把椅子顶在门把手下
    tower_stairs: { P: TOWER, W: 10, H: 6, anchors3d: { spiral: { w: 3.2, h: 5.6, d: 3.2, z: -1.6 }, shaft_hatch: { type: 'ironHatch', place: 'wall', x: 3.0, z: -2.97, y: 0.08, w: 0.5, h: 0.5 }, weights: { type: 'weights', y: 0.4 },
        chair: { x: -5.12, z: -2.85, ry: Math.PI / 2 } },
      extra: function (g, set, K) {
        var x = 3.0, zb = set.zb, z0 = zb, z1 = -3.0, H = set.H, sm = K.mat({ color: '#4a4650', tex: 'stone', rx: 1, ry: 3 }), ir = K.mat({ color: '#2a2a30', metal: 0.6, rough: 0.4 });
        K.box(g, 0.1, H, z1 - z0, sm, x - 0.5, 0, (z0 + z1) / 2); K.box(g, 0.1, H, z1 - z0, sm, x + 0.5, 0, (z0 + z1) / 2);
        K.box(g, 1.1, 0.7, 0.1, sm, x, 0, z1 + 0.02); K.box(g, 1.1, 0.6, 0.1, sm, x, H - 0.6, z1 + 0.02);
        [[-0.55, 0], [0.55, 0]].forEach(function (q) { K.box(g, 0.06, H, 0.06, ir, x + q[0], 0, z1 + 0.07); });
        K.box(g, 1.16, 0.05, 0.06, ir, x, 0.7, z1 + 0.07); K.box(g, 1.16, 0.05, 0.06, ir, x, H - 0.6, z1 + 0.07);
        set.colliders.push({ x0: x - 0.6, x1: x + 0.6, z0: zb - 0.2, z1: z1 + 0.15 });
        var h = set.anchors.shaft_hatch; if (h) { K.box(h.group, 0.06, 0.12, 0.03, K.mat({ color: '#7a3a1a', metal: 0.3 }), 0.2, 0.22, 0.04); }
      } },
    library: { P: m(TOWER, { wall: '#4a3a30', wallTex: 'wood', floor: '#3a2a20', floorTex: 'wood' }), W: 11, anchors3d: { shelves: { type: 'shelf', w: 3.6, h: 2.6 }, blueprints: { type: 'blueprints', place: 'floor', y: 0.82, noCollide: true }, bridge_door: { type: 'door' } } },
    study: { P: m(TOWER, { wall: '#3a2e2a', wallTex: 'wood', floor: '#3a2a20', floorTex: 'wood', cloth: '#4a2a2a' }), W: 11, H: 3.2,
      anchors3d: studyA('default'),
      variants: { crime: { anchors3d: studyA('crime') }, after: { anchors3d: studyA('after') }, later: { anchors3d: studyA('later') } },
      state: function (c) {
        var f = exf(c), L = lab(c);
        if (c.chapter === 'ch1') {
          if (L === 'ch1_inv_end') return 'after';
          if ((f && f.id === 'ch1_inv') || L === 'ch1_day_end' || /^ch1_i/.test(L)) return 'crime';
          return null;
        }
        return c.chapter === 'ch3' ? 'later' : null;
      },
      extra: function (g, set, K, PR, variant) {
        var crime = variant === 'crime' || variant === 'after', moved = crime || variant === 'later', RH = set.H, i;
        var iron = K.mat({ color: '#3a2a26', metal: 0.5, rough: 0.7 }), gold = K.mat({ color: '#8a6a30', metal: 0.7, rough: 0.4 });
        // 天花板上挂鸟笼的旧铁钩
        var hx = -0.87, hz = -3.4;
        K.box(g, 0.1, 0.02, 0.1, iron, hx, RH - 0.02, hz); K.box(g, 0.025, 0.14, 0.025, iron, hx, RH - 0.16, hz); K.box(g, 0.08, 0.025, 0.025, iron, hx + 0.03, RH - 0.17, hz); K.box(g, 0.025, 0.05, 0.025, iron, hx + 0.07, RH - 0.15, hz);
        if (moved) { // 鸟笼挂在铁钩上，笼门大开，笼底一根乌鸦羽毛
          var cg = K.group(g, hx, RH - 0.78, hz); PR.B.birdcage(cg, 0.4, 0.6, 0.4, set.P);
          var rg = new window.THREE.Mesh(new window.THREE.TorusGeometry(0.05, 0.012, 6, 12), gold); rg.position.set(0, 0.64, 0); cg.add(rg);
          var dr = K.group(cg, 0.16, 0.04, 0); dr.rotation.y = -1.3; for (i = 0; i < 3; i++) K.box(dr, 0.012, 0.3, 0.012, gold, 0, 0, 0.04 + i * 0.06); K.box(dr, 0.012, 0.012, 0.16, gold, 0, 0.3, 0.08);
          var fe = K.box(cg, 0.2, 0.01, 0.03, K.mat('#0a0a10'), 0, 0.035, 0); fe.rotation.y = 0.6;
        } else { // 罩着黑丝绒布的鸟笼，放在桌上
          var cv = K.group(g, hx, 0.8, -3.2); K.box(cv, 0.42, 0.02, 0.42, gold, 0, 0, 0); K.box(cv, 0.42, 0.48, 0.42, K.mat({ color: '#141018', tex: 'fabric' }), 0, 0.02, 0); K.sphere(cv, 0.2, K.mat('#141018'), 0, 0.5, 0).scale.y = 0.1;
        }
        if (moved) { // 台灯摔在离书桌一米多远、靠窗户的那一边，灯罩碎了
          var lp = set.anchors.lamp, p = lp ? lp.group.position : { x: 0.75, z: -2.2 }, lg = K.group(g, p.x, 0.06, p.z); lg.rotation.z = -Math.PI / 2 + 0.1; lg.rotation.y = 0.3;
          K.cyl(lg, 0.08, 0.12, 0.06, K.mat({ color: '#a8843a', metal: 0.6 }), 0, -0.04, 0); K.cyl(lg, 0.015, 0.015, 0.35, K.mat({ color: '#c9a25a', metal: 0.6 }), 0, 0.02, 0);
          for (i = 0; i < 7; i++) { var sh = K.box(g, 0.06 + (i % 3) * 0.04, 0.008, 0.05, K.mat({ color: '#e8d8b0', transparent: true, opacity: 0.7 }), p.x + 0.35 + (i % 4) * 0.12, 0.004, p.z - 0.2 + (i % 3) * 0.16); sh.rotation.y = i; }
        }
        // 门闩：门内侧的黄铜插销（破门后插座连着螺丝一起被扯下，还套在插销上）
        var dA = set.anchors.door;
        if (crime && dA) { // 厚重的橡木门向内敞着
          var dp = dA.group.position, hz2 = dp.z + 0.55, og = K.group(g, dp.x + 0.02, 0, hz2); og.rotation.y = Math.PI / 2 + 1.3;
          K.box(g, 0.05, 2.3, 1.1, K.mat('#08070a'), dp.x + 0.01, 0, dp.z);
          var dd = K.group(og, -0.55, 0, 0); PR.B.door(dd, 1.1, 2.3, 0.1, set.P);
          K.box(og, 0.18, 0.04, 0.03, gold, -0.95, 1.05, 0.06); K.box(og, 0.05, 0.08, 0.04, gold, -1.08, 1.03, 0.06); K.box(og, 0.08, 0.06, 0.05, K.mat('#6a6a72'), -1.15, 1.04, 0.06);
          K.box(g, 0.04, 0.4, 0.03, K.mat('#2a1a12'), dp.x + 0.04, 0.95, dp.z - 0.6);
        } else if (dA) { var dz = dA.group.position.z - 0.48, dx = -set.W / 2 + 0.12; K.box(g, 0.03, 0.04, 0.18, gold, dx, 1.02, dz + 0.1); K.box(g, 0.04, 0.06, 0.04, gold, dx + 0.01, 1.01, dz + 0.04); if (variant !== 'later') K.box(g, 0.04, 0.07, 0.07, K.mat('#6a6a72'), dx - 0.01, 1.005, dz - 0.07); }
        // 窗户大敞着，两扇窗扇贴在外墙上；窗帘被雨打湿
        if (crime) { var wn = set.anchors.window, wp = wn ? wn.group.position : { x: 2.54, y: 1.0, z: set.zb + 0.06 }, ww = wn ? wn.w : 1.5, wh = wn ? wn.h : 1.5, fr = K.mat({ color: K.shade(set.P.wood, -0.3), tex: 'wood' });
          K.box(g, ww, wh, 0.04, K.glow('#0a1020'), wp.x, wp.y, wp.z - 0.05);
          K.box(g, ww + 0.14, 0.1, 0.14, fr, wp.x, wp.y - 0.05, wp.z + 0.02); K.box(g, ww + 0.14, 0.08, 0.1, fr, wp.x, wp.y + wh, wp.z); K.box(g, 0.07, wh, 0.1, fr, wp.x - ww / 2, wp.y, wp.z); K.box(g, 0.07, wh, 0.1, fr, wp.x + ww / 2, wp.y, wp.z);
          var cur = K.mat({ color: '#2a1416', tex: 'fabric' }); K.box(g, ww * 0.26, wh + 0.4, 0.06, cur, wp.x - ww / 2 - 0.12, wp.y - 0.35, wp.z + 0.1); K.box(g, ww * 0.26, wh + 0.4, 0.06, cur, wp.x + ww / 2 + 0.12, wp.y - 0.35, wp.z + 0.1);
          K.box(g, ww, 0.004, 0.5, K.mat({ color: '#1a1410', rough: 0.2 }), wp.x, 0.001, wp.z + 0.4);
          pointLight(g, set, '#8a9ab8', 0.35, 5, wp.x, wp.y + wh * 0.5, wp.z + 0.7);
        }
        // 遗体：胸口盖着罩鸟笼的黑丝绒布，布中央凸起一截黑色的刀柄
        if (variant === 'crime') { var bA = set.anchors.body, bp = bA ? bA.group.position : { x: 2.6, z: -3.0 };
          K.box(g, 0.5, 0.05, 0.46, K.mat({ color: '#0e0a12', tex: 'fabric' }), bp.x + 0.05, 0.16, bp.z); K.box(g, 0.035, 0.14, 0.035, K.mat('#0e0a0a'), bp.x + 0.05, 0.21, bp.z); }
      } },
    // 机械室：正对书斋天花板的活板门上，压着一只落满厚灰的旧工具箱
    clockroom: { P: m(TOWER, { wall: '#3a3438', hemi: 0.4 }), W: 12, H: 6, anchors3d: { gears: { w: 5.2, h: 3.6, y: 0.6 }, bells: { type: 'bells', place: 'ceil', w: 2.6, h: 1.6, z: -2.4 }, drum: { type: 'drum', w: 2.0 }, floor_hatch: { type: 'hatch', place: 'flat' }, balcony_door: { type: 'door' } },
      extra: function (g, set, K) { var h = set.anchors.floor_hatch; if (!h) return; var p = h.group.position;
        K.box(g, 0.7, 0.32, 0.36, K.mat({ color: '#5a3a2a', metal: 0.3 }), p.x + 0.05, 0.04, p.z); K.box(g, 0.72, 0.012, 0.38, K.mat('#7a7470'), p.x + 0.05, 0.36, p.z); K.box(g, 0.3, 0.06, 0.04, K.mat('#2a2a2a'), p.x + 0.05, 0.37, p.z); } },
    // 瞭望台：新钢缆从西边（-x）的神社斜拉过来，越过瞭望台头顶，系在东侧栏杆外铁臂上的铁环；
    // 铁环前约一米有一圈止挡铁箍，正好在台面上方。past（1990）：夜，星空，四周是刷白漆、漆皮斑驳的木栏杆（有一段断开）
    balcony: { kind: 'outdoor', ground: false, deck: [10, 5, 0.4, '#5a5660', 'stone', 0, 0.8], water: { y: -40, color: '#1a2a3a' }, W: 10, zb: -1.6, zf: 3.2, stageZ: 0.5,
      P: { floor: '#5a5660', bg: '#1a2030', fog: ['#2a3040', 14, 90], hemiSky: '#a0a8c0', hemi: 0.7, sun: '#c0c8e0', sunI: 0.7 },
      anchors3d: null,
      variants: { past: { anchors3d: null, P: { floor: '#5a5650', bg: '#060a16', fog: ['#060a16', 30, 140], hemiSky: '#6a78a0', hemiGround: '#10121a', hemi: 0.42, sun: '#a8b8e0', sunI: 0.45 } }, kuga: { anchors3d: null } },
      // 第三章：06:05 发现久我的遗体到搜查结束，遗体侧身倒在东侧栏杆边、止挡的正下方
      state: function (c) { var f = exf(c), L = lab(c); if (c.chapter !== 'ch3') return null; if (f) return f.id === 'ch3_inv' && f.place === 'balcony' ? 'kuga' : null; return (L === 'ch3_dawn' || /^ch3_i_/.test(L)) ? 'kuga' : null; },
      extra: function (g, set, K, PR, variant) {
        var past = variant === 'past', i;
        K.box(g, 10, 6, 0.6, K.mat({ color: '#4a4650', tex: 'stone', rx: 4, ry: 2 }), 0, 0, 3.5);
        K.box(g, 0.4, 3.2, 3.4, K.mat({ color: '#4a4650', tex: 'stone', rx: 2, ry: 2 }), -5.2, -0.4, 1.9);
        var rg = K.group(g, -4.9, 0, -0.7); rg.rotation.y = Math.PI / 2; PR.B.railing(rg, 1.8, 1.1, 0.1, set.P, past ? { wood: true } : {});
        if (variant === 'kuga') { var bk = K.group(g, 0, 0, -1.6); PR.B.railing(bk, 10, 1.1, 0.1, set.P, {}); set.colliders.push({ x0: -5, x1: 5, z0: -1.7, z1: -1.5 }); }
        // 东侧栏杆外的铁臂与铁环、缆索、止挡铁箍
        var ir = K.mat({ color: '#3a3a40', metal: 0.6, rough: 0.4 }), ring = [5.6, 2.5, -0.4];
        K.box(g, 0.1, 3.1, 0.1, ir, 5.1, -0.4, -0.4); K.box(g, 0.6, 0.08, 0.08, ir, 5.35, 2.62, -0.4);
        var tr = new window.THREE.Mesh(new window.THREE.TorusGeometry(0.14, 0.03, 6, 14), ir); tr.position.set(ring[0], ring[1], ring[2]); tr.rotation.y = Math.PI / 2; g.add(tr);
        var far = [-60, 22, -2], dx = far[0] - ring[0], dy = far[1] - ring[1], dz = far[2] - ring[2], cm = K.mat({ color: '#18181c', metal: 0.6 });
        rod(K, g, [ring[0] - 0.12, ring[1], ring[2]], far, 0.025, cm);
        if (!past) { var t = 1.0 / Math.abs(dx), c0 = [ring[0] + dx * t, ring[1] + dy * t, ring[2] + dz * t], c1 = [ring[0] + dx * t * 1.15, ring[1] + dy * t * 1.15, ring[2] + dz * t * 1.15];
          rod(K, g, c0, c1, 0.07, K.mat({ color: '#2a2a30', metal: 0.7 }));
          if (variant === 'kuga') { K.box(g, 0.04, 0.05, 0.12, K.mat('#d8d8e0'), c0[0] + 0.02, c0[1] - 0.06, c0[2]); for (i = 0; i < 3; i++) K.box(g, 0.05, 0.015, 0.015, K.mat('#8a8a8e'), c0[0] - 0.15 - i * 0.07, c0[1] - 0.03 - i * 0.02, c0[2] + (i - 1) * 0.02); } }
        if (past) { // 星空
          var rnd = K.rng(1990), sm = K.glow('#f4f0e0');
          for (i = 0; i < 140; i++) { var a = rnd() * Math.PI * 2, e = 0.12 + rnd() * 1.2, R = 110; K.box(g, 0.25, 0.25, 0.25, sm, Math.cos(a) * Math.cos(e) * R, Math.sin(e) * R - 10, Math.sin(a) * Math.cos(e) * R); }
        }
      } },

    cells: { P: m(TOWER, { wall: '#3a3634', wallTex: 'brick', floor: '#2a2826', hemi: 0.35 }), W: 13, H: 3.8,
      anchors3d: { cell1: { type: 'cage', w: 3.4, h: 2.8, d: 1.8 }, cell2: { type: 'cage', w: 3.4, h: 2.8, d: 1.8 }, cell3: { type: 'cage', w: 3.4, h: 2.8, d: 1.8 }, lamp: { type: 'hanginglamp', place: 'ceil', z: -0.4, opts: { flicker: true } } } },

    // 神社：拜殿旁高出地面一人多的木平台，钢缆从平台的立柱上出发，斜斜地往下伸向远方的塔；平台下是生锈的手摇绞盘，地上铺着白色碎石
    shrine: { kind: 'outdoor', P: { floor: '#5a5650', floorTex: 'sand', bg: '#141a24', fog: ['#1a2030', 14, 50], hemi: 0.6 }, W: 18,
      backdrop: { h: 8, color: '#1e3424', tex: 'grass' },
      anchors3d: { torii: { type: 'torii', w: 3.4, h: 3.6 }, hall: { type: 'shrineHall', w: 6, h: 4.4, d: 3.6 }, storehouse: { type: 'storehouse', w: 2.6, h: 3.4, d: 2.4 }, steps: { type: 'stairs', w: 3, h: 0.6, d: 1.6 }, pond: { type: 'pond', w: 3, d: 1.6 },
        cable_anchor: { type: 'none', place: 'floor', x: -2.45, z: -2.1, w: 2.0, h: 1.9, d: 2.0 } },
      extra: function (g, set, K, PR) {
        for (var i = 0; i < 6; i++) { var t = K.group(g, -8 + i * 3.2, 0, -5.2 - (i % 2)); PR.B.tree(t, 2, 6, 2, set.P); }
        var a = set.anchors.cable_anchor, p = a ? a.group.position : { x: -2.45, z: -2.1 }, wd = K.mat({ color: '#5a4030', tex: 'planks_v' }), H = 1.9;
        K.box(g, 2.6, 0.02, 3.0, K.mat({ color: '#d8d4cc', tex: 'sand', rx: 2, ry: 2 }), p.x, 0, p.z);
        [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]].forEach(function (q) { K.box(g, 0.16, H, 0.16, wd, p.x + q[0], 0, p.z + q[1]); });
        K.box(g, 2.0, 0.14, 2.0, wd, p.x, H, p.z);
        // 原作：缆索从平台的滑轮柱出发，向画面右方远处伸去（终点是塔顶，比这里低二十多米）
        var top = [p.x + 0.75, H + 1.6, p.z - 0.75]; K.box(g, 0.2, 1.6, 0.2, wd, top[0], H, top[2]); K.cyl(g, 0.12, 0.12, 0.08, K.mat({ color: '#3a3a40', metal: 0.6 }), top[0], top[1] - 0.2, top[2] + 0.12).rotation.x = Math.PI / 2;
        rod(K, g, [top[0], top[1] - 0.1, top[2]], [70, -10, -45], 0.03, K.mat('#18181c'));
        var wg = K.group(g, p.x + 0.4, 0, p.z + 1.4), rs = K.mat({ color: '#6a3a22', metal: 0.4 });
        K.box(wg, 0.08, 0.6, 0.5, rs, -0.35, 0, 0); K.box(wg, 0.08, 0.6, 0.5, rs, 0.35, 0, 0); var dr = K.cyl(wg, 0.16, 0.16, 0.62, rs, 0, 0, 0); dr.rotation.z = Math.PI / 2; dr.position.y = 0.42;
        K.box(wg, 0.04, 0.25, 0.04, rs, 0.45, 0.3, 0.1); K.box(wg, 0.04, 0.04, 0.2, rs, 0.45, 0.55, 0.2);
        rod(K, g, [p.x + 0.4, 0.58, p.z + 1.4], [p.x + 0.4, H, p.z + 1.2], 0.01, K.mat('#8a7a5a')); K.box(g, 0.06, 0.12, 0.04, rs, p.x + 0.4, H - 0.12, p.z + 1.2);
        set.colliders.push({ x0: p.x - 1.05, x1: p.x + 1.05, z0: p.z - 1.05, z1: p.z + 1.05 });
      } },
    // 北侧海滩：两头都是峭壁；一行脚印从石阶脚下出发，笔直朝大海延伸，每一步右侧都有手杖孔，到涨潮冲刷过的湿沙边缘消失；海浪在十几米外
    beach: { kind: 'outdoor', ground: false, P: { floor: '#8a7e66', floorTex: 'sand', bg: '#28303c', fog: ['#303844', 14, 60], hemi: 0.7 }, W: 18, water: { y: -0.15, color: '#1a3040', z: -66 },
      anchors3d: null,
      variants: { tracks: { anchors3d: null } },
      extra: function (g, set, K, PR) {
        var sand = K.mat({ color: '#8a7e66', tex: 'sand', rx: 20, ry: 12 }), wet = K.mat({ color: '#5e5646', tex: 'sand', rx: 12, ry: 4, rough: 0.4 });
        K.box(g, 60, 0.2, 38, sand, 0, -0.2, 7).castShadow = false;
        K.box(g, 60, 0.2, 12, wet, 0, -0.205, -18).castShadow = false;
        for (var i = 0; i < 18; i++) { var s = K.box(g, 0.2 + (i % 3) * 0.15, 0.02, 0.08, K.mat(i % 2 ? '#2a3a24' : '#d8d0c0'), -8 + i * 0.95, 0, -12.0 + (i % 4) * 0.12); s.rotation.y = i * 0.7; }
        K.box(g, 60, 0.03, 0.6, K.glow('#d8e0e8', 0.6), 0, -0.1, -24.2);
        var cl = K.group(g, -10.5, 0, -12); cl.rotation.y = Math.PI / 2; PR.B.cliff(cl, 26, 10, 4, set.P, { color: '#2e2e34' });
        var cr = K.group(g, 10.5, 0, -14); cr.rotation.y = -Math.PI / 2; PR.B.cliff(cr, 22, 12, 4, set.P, { color: '#2e2e34' });
        var bk = K.group(g, 0, 0, 9); PR.B.cliff(bk, 30, 8, 3, set.P, { color: '#34343a' });
        set.colliders.push({ x0: -30, x1: -9.0, z0: -40, z1: 10 }, { x0: 9.0, x1: 30, z0: -40, z1: 10 });
      } },
    seacave: { kind: 'cave', W: 12, H: 4.4, P: { hemi: 0.35 },
      anchors3d: { pool: { type: 'water', place: 'flat', w: 4, d: 2, opts: { color: '#14303a' } }, ledge: { type: 'rocks', w: 3.2, h: 0.7 },
        // 剧本：岩架上叠得整整齐齐的军绿色毛毯
        blanket: { type: 'foldedBlanket', place: 'floor', x: -3.85, z: -3.3, y: 0.62, w: 0.6, h: 0.16, d: 0.45, noCollide: true, opts: { color: '#4a5432' } },
        passage: { type: 'portal', w: 1.6, h: 2.6, ry: -Math.PI / 2, x: 5.4, z: -1 }, entrance: { type: 'none', place: 'wall' } },
      extra: function (g, set, K) { var gl = K.box(g, 3, 2.2, 0.1, K.glow('#7890a8', 0.7), 0, 1.6, set.zb + 0.25); var L = new window.THREE.PointLight('#8aa0c0', 1.4, 10, 1.6); L.position.set(0, 2.2, set.zb + 1); g.add(L);
        K.box(g, 1.3, 0.62, 0.9, K.mat({ color: '#3a3836', tex: 'rock' }), -3.85, 0, -3.3); } },
    // 旧园丁小屋：现在——炉灶冷透了，屋顶塌了一角，光柱从破洞里漏下来；past（1990 年深夜）——炉火亮着、挂着窗帘、工具架上挂着修枝剪
    hut: { P: { wall: '#4a3a2c', wallTex: 'planks_v', floor: '#3a2e24', floorTex: 'wood', wood: '#5a4232', cloth: '#5a4a3a', ceil: '#1a1410', hemi: 0.4 }, W: 10,
      anchors3d: { photo: { type: 'photo', y: 1.5 }, box: { type: 'crate' }, bed: { w: 2.2, d: 1.2, opts: { blanket: '#6a5a4a' } }, stove: { type: 'stove', h: 1.8, opts: { cold: true } } },
      variants: { past: { anchors3d: { photo: { type: 'photo', y: 1.5 }, box: { type: 'crate' }, bed: { w: 2.2, d: 1.2, opts: { blanket: '#6a5a4a' } }, stove: { type: 'stove', h: 1.8 } },
        P: { wall: '#5a4834', wallTex: 'planks_v', floor: '#4a3a2a', floorTex: 'wood', wood: '#6a4a32', cloth: '#7a4a3a', ceil: '#1a1410', bg: '#04040a', hemiSky: '#6a6a88', hemiGround: '#140e0c', hemi: 0.28, sun: '#8090c0', sunI: 0.2, windowSky: '#0e1426' } } },
      extra: function (g, set, K, PR, variant) {
        var RH = set.H, W = set.W, zb = set.zb;
        if (variant === 'past') {
          var tl = set.anchors.tools; if (tl) { var sh = K.group(tl.group, 0.05, 0.9, 0.08); [-1, 1].forEach(function (s) { var b = K.box(sh, 0.03, 0.32, 0.01, K.mat({ color: '#9aa0a8', metal: 0.8 }), s * 0.03, 0, 0); b.rotation.z = s * 0.15; K.box(sh, 0.05, 0.22, 0.03, K.mat('#6a2a1a'), s * 0.05, -0.22, 0).rotation.z = -s * 0.1; }); }
          return;
        }
        // 塌了一角的屋顶：破洞透出天光，碎木板垂下来
        var hx = W / 2 - 1.2, hz = zb + 1.1;
        K.box(g, 1.6, 0.02, 1.4, K.glow('#b8c0c8', 0.95), hx, RH + 0.02, hz);
        for (var i = 0; i < 3; i++) { var b = K.box(g, 0.14, 0.04, 1.3, K.mat({ color: '#3a2c20', tex: 'planks_v' }), hx - 0.6 + i * 0.45, RH - 0.5 - i * 0.15, hz); b.rotation.x = 0.5 + i * 0.2; b.rotation.z = (i - 1) * 0.3; }
        var beam = K.box(g, 1.2, RH, 1.0, K.glow('#d8dcc8', 0.07), hx - 0.3, 0, hz + 0.3); beam.rotation.z = 0.12; beam.material.depthWrite = false; beam.castShadow = false;
        for (var j = 0; j < 5; j++) K.box(g, 0.3 + j * 0.05, 0.05, 0.2, K.mat('#2a2018'), hx - 0.6 + j * 0.3, 0, hz + 0.2 + (j % 2) * 0.3).rotation.y = j;
        pointLight(g, set, '#c8d0d8', 0.6, 5, hx, RH - 0.6, hz + 0.4);
        // 门后钉子上挂着褪了色的小草帽
        K.cyl(g, 0.16, 0.18, 0.02, K.mat('#c8b080'), 0.9, 1.5, set.zf - 0.14).rotation.x = Math.PI / 2; K.cyl(g, 0.08, 0.09, 0.08, K.mat('#c8b080'), 0.9, 1.5, set.zf - 0.18).rotation.x = Math.PI / 2;
      } }
  };

  // 中庭锚点：塔在北侧（-z），塔基可以走到；书斋窗在三楼（约 12 米），钟面在四楼
  function courtyardA(past) {
    return { tower: { type: 'tower', place: 'far', x: 0.4, z: -8, w: 3.6, d: 3.0, h: 26, opts: { noFace: true, noLit: true } },
      clock_face: { type: 'clockface', place: 'far', x: 0.4, z: -6.44, y: 17, w: 2.0, marker: [0, 2.2, 0] },
      study_window: { type: 'window', place: 'far', x: 1.1, z: -6.47, y: 11.6, w: 0.9, h: 1.1, d: 0.1, opts: { noCurtain: true }, marker: [0, 1.6, 0.8] },
      cable: { type: 'none', place: 'far', x: -5.5, z: -8.2, w: 1, h: 1, marker: [0, 8, 0] },
      fountain: { type: 'fountain', x: -5.2, z: -1.6, opts: { dry: !past } },
      greenhouse: { x: 4.4, z: -6.3, w: 3.8, h: 2.6, d: 2.6, opts: past ? {} : { ruin: true } },
      easel: past ? { type: 'none' } : { x: -6.6, z: -3.0, ry: -0.95 },
      bench: { type: 'bench', z: 1.2 } };
  }
  function balconyA(v) {
    var a = { view: { type: 'island', place: 'far', z: -60, x: 0, w: 40, h: 20, y: -40 },
      railing: { type: 'railing', place: 'floor', w: 10, x: 0, z: -1.6, noCollide: false, opts: v === 'past' ? { wood: true, gap: [-0.4, 0.9] } : {} },
      rail_e: { add: true, type: 'railing', place: 'floor', x: 4.9, z: 0.8, w: 4.8, ry: -Math.PI / 2, noCollide: true, opts: v === 'past' ? { wood: true } : {} },
      ring: { type: 'none', place: 'floor', x: 4.6, z: -0.4, ry: -Math.PI / 2, w: 0.3, d: 0.2, h: 2.5, noCollide: true, marker: [1.2, 2.55, 0] },
      cable: { skip: true }, door: { type: 'door', x: -4.9, z: 1.0, ry: Math.PI / 2 } };
    // 久我的遗体（调查点「久我的尸体」用的是 railing 锚点）：侧身蜷倒在东侧栏杆边、止挡正下方
    if (v === 'kuga') a.railing = { type: 'body', place: 'flat', x: 4.1, z: -0.45, ry: Math.PI / 2, w: 1.7, d: 0.9, opts: { cloth: '#5a5a5e', stain: '#4a4a50' } };
    return a;
  }
  function beachA(tracks) {
    return { sea: { skip: true },
      waterline: { type: 'none', place: 'flat', x: -4.5, z: -11.8, w: 8, d: 1 },
      cliff: { type: 'cliff', place: 'floor', x: 7, z: -2, w: 6, h: 9, d: 4 }, tower_top: { type: 'tower', place: 'far', x: 8, z: -8, w: 2.2, h: 6, y: 9 },
      stairs_down: { type: 'stairs', place: 'floor', x: -7.6, z: 0, w: 1.8, h: 1.4, d: 2.6, ry: Math.PI / 2 },
      footprints: tracks ? { type: 'caneTracks', place: 'flat', x: -6.0, z: -5.7, w: 11.4, d: 1, ry: Math.PI / 2 + 0.03, opts: { color: '#5e5440', hole: '#2e2a22' }, marker: [0, 0.25, 4.5] } : { skip: true },
      rocks: { type: 'rocks', x: -8.4, z: -2.6 } };
  }
  var S = DM.SETS3D;
  S.courtyard.anchors3d = courtyardA(false); S.courtyard.variants.past.anchors3d = courtyardA(true);
  S.balcony.anchors3d = balconyA(''); S.balcony.variants.past.anchors3d = balconyA('past'); S.balcony.variants.kuga.anchors3d = balconyA('kuga');
  S.beach.anchors3d = beachA(false); S.beach.variants.tracks.anchors3d = beachA(true);

  // 变体：未写 anchors3d 的变体沿用原场景的修正
  Object.keys(S).forEach(function (k) {
    var s = S[k];
    if (s.variants) Object.keys(s.variants).forEach(function (v) { if (s.variants[v].anchors3d === null) delete s.variants[v].anchors3d; });
  });
  // 地下酒窖「铜牌被互换」：左门挂「东楼梯」（宽），右门挂「西楼梯」（窄）；那只空酒箱搬到了左门正下方
  S.cellar.variants.swapped.anchors3d = (function () {
    var a = {}, src = S.cellar.anchors3d, k; for (k in src) a[k] = src[k];
    a.west_plate = m(src.west_plate, { label: '东楼梯', w: src.east_plate.w, y: 2.33 }); a.east_plate = m(src.east_plate, { label: '西楼梯', w: src.west_plate.w });
    a.crate = m(src.crate, { x: -3.87, z: -3.66 });
    return a;
  })();
})();

/* 「移动」时打开的岛屿沙盘：每个区域放一个小模型 */
(function () {
  var DM = window.DM;
  DM.MAP3D = {
    palette: { sea: '#10283c', land: '#38422e', landTex: 'grass', cliff: '#4a4844', bg: '#060c14' },
    models: { pier: 'pier', mansion: 'mansion', courtyard: 'garden', tower: 'tower', judgment: 'hall', shrine: 'torii', beach: 'beach', seacave: 'rocks', hut: 'hut' }
  };
})();
