/* 第三部 3D 场景配置：终点站审判（2005 年 12 月，北海道东部的雾笛半岛）。
 * 锚点（调查点）本身来自 locations.js（与 2D 原版一致），这里只决定它们在 3D 空间里长什么样、放在哪。
 * 配色取自 2D 原版的背景绘制（js/hd/bg_*.js）：铅灰雪云、受光偏白 / 阴影偏蓝紫的雪、生锈的铁轨与枕木，
 * 每个场景的主光颜色与环境色照抄原版的 key 设置（key.color → 主光，key.amb → 环境暗部）。
 * 转车台的尺寸照抄原版：直径 18 米、深 1.2 米的圆坑；钢桥、桥北端的木造操纵小屋（墙高 2.7 米，屋脊再高 0.75 米，高窗离地 1.5–2.2 米，取自原版画面）。
 * 小屋的平面按剧本：「只有两米见方。前窗在操纵台上方，后窗在凳子背后，门开在侧面」（原版画面画成长边两扇窗，与剧本不一致，以剧本为准）；桥栏高 1.05 米；南端 2.6 米高的灯杆，彩灯拉到小屋屋顶，
 * 红、绿、金、蓝交替。
 * 字段同第二部：kind indoor|outdoor|cave；W 宽；H 高；zb/zf 后墙/前墙 z；P 调色板；anchors3d 锚点修正；variants 背景变体；extra 额外造型；
 * 第三部另加 rec(set, info)：录像逐帧小游戏渲染某一帧之前调用，用来摆出那一刻的场景状态（转车台的角度、东窗的灯光）。
 */
(function () {
  var DM = window.DM, K = DM.K3, PR = DM.Props3D, B = PR.B;
  function m(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
  function M(c, o) { o = o || {}; o.color = c; return K.mat(o); }
  var box = K.box, cyl = K.cyl;

  // ================= 调色板（原版 bg_outdoor.js 的 SN / SKY 与各场景 key） =================
  var SN = { hi: '#f4f6fb', base: '#dfe4ee', sh: '#a9b2cb', shd: '#7d87a8', haze: '#c9ced9' };
  var SNOW = { floor: SN.base, floorTex: 'snow', bg: '#848a9a', fog: [SN.haze, 18, 70], hemiSky: '#c6cad4', hemiGround: '#5a6078', hemi: 0.8,
    sun: '#e4e8f2', sunI: 0.55, wood: '#5a4a3c', stone: '#8a8c92', rock: '#5a5c64', path: '#b8bcc6', towerColor: '#e8eaee' };
  function key(c, amb, o) { return m(o || {}, { sun: c, hemiGround: amb }); }
  // 木造洋风站舍的室内：护墙板、灰泥墙、深色木地板，灯火暖橙
  var HOTEL = { wall: '#c8b898', wallTex: 'plaster', floor: '#5a4232', floorTex: 'wood', wood: '#5a3e2a', trim: '#3a2618', ceil: '#3a2a20', wainscot: '#4a3222',
    cloth: '#7a2a2a', hemiSky: '#f0dcc0', hemiGround: '#3a3442', hemi: 0.62, sun: '#ffd8b0', sunI: 0.6, bg: '#0a0806', windowSky: '#8a92a8' };
  // 调车场的木造小屋 / 车厢
  var SHED = { wall: '#6a5440', wallTex: 'planks_v', floor: '#4a3e34', floorTex: 'wood', wood: '#5a4634', trim: '#2e241c', ceil: '#2e2620', wainscot: '#4a3a2c',
    hemiSky: '#d8dce6', hemiGround: '#2c2e3a', hemi: 0.55, sun: '#dfe4ee', sunI: 0.5, bg: '#08080a', windowSky: '#8a92a8' };

  // ================= 第三部的造型（加进共用道具库，名字带 p3 前缀，不会和别的部撞名） =================
  var RUST = '#6a5a50', SLEEPER = '#4a3a30', STEEL = '#3a4a44';
  // 铁轨：沿 x 方向（o.alongZ 为真时沿 z），w 长，单线
  B.p3rails = function (g, w, h, d, P, o) {
    var gr = K.group(g, 0, 0, 0); if (o && o.alongZ) gr.rotation.y = Math.PI / 2;
    var sl = M(SLEEPER, { tex: 'wood' }), rl = M(RUST, { metal: 0.6, rough: 0.5 });
    box(gr, w, 0.06, 2.4, M('#6a6460', { tex: 'stone', rx: w / 2, ry: 1 }), 0, -0.04, 0).castShadow = false;
    for (var x = -w / 2 + 0.3; x < w / 2; x += 0.6) box(gr, 0.2, 0.1, 1.9, sl, x, 0, 0);
    [-0.533, 0.533].forEach(function (z) { box(gr, w, 0.1, 0.07, rl, 0, 0.1, z); });
    if (o && o.snow) for (var i = 0; i < 6; i++) box(gr, w / 7, 0.04, 0.5, M(SN.base, { tex: 'snow' }), -w / 2 + (i + 0.5) * w / 6, 0.12, (i % 2 ? 0.8 : -0.8));
  };
  // 彩灯串：两点之间的垂链，红、绿、金、蓝交替（原版 pfStringLights / ttLights 的配色）
  var BULBS = ['#e03838', '#3ab050', '#f0c040', '#3a70e0'];
  function stringLights(parent, a, b, n, sag, list) {
    var wire = M('#202020');
    for (var i = 1; i < n; i++) {
      var t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[2] + (b[2] - a[2]) * t, y = a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t);
      var c = BULBS[i % 4], s = K.sphere(parent, 0.06, K.glow(c, 0.95), x, y - 0.06, z); s.userData.bulb = c;
      if (list) list.push(s);
      if (i % 2) box(parent, 0.02, 0.06, 0.02, wire, x, y - 0.03, z);
    }
  }
  B.p3string = function (g, w, h, d, P, o) { stringLights(g, [-w / 2, h, 0], [w / 2, h, 0], Math.max(6, Math.round(w * 3)), 0.25); };
  // 月台雨棚：柱子 + 横梁 + 斜板顶，梁上挂彩灯（past：1997 年还没有彩灯）
  B.p3canopy = function (g, w, h, d, P, o) {
    var post = M('#3a3a40', { metal: 0.5 }), roof = M('#4a4a52', { metal: 0.3, rough: 0.6 });
    for (var x = -w / 2 + 0.4; x <= w / 2; x += 3.6) { cyl(g, 0.09, 0.09, h, post, x, 0, 0); box(g, 0.12, 0.12, d, post, x, h - 0.12, 0); }
    box(g, w, 0.14, 0.14, post, 0, h - 0.14, 0);
    var r = box(g, w + 0.4, 0.08, d + 0.4, roof, 0, h, 0); r.rotation.x = -0.06; r.castShadow = false;
    box(g, w + 0.4, 0.12, d + 0.4, M(SN.base, { tex: 'snow' }), 0, h + 0.1, 0).rotation.x = -0.06;
    for (var j = 0; j < 4; j++) box(g, 1.1, 0.04, 0.2, glow('#f0f4ff', 0.9), -w / 2 + (j + 0.5) * w / 4, h - 0.18, 0);
    if (!(o && o.past)) stringLights(g, [-w / 2 + 0.4, h - 0.2, 0.2], [w / 2 - 0.4, h - 0.2, 0.2], Math.round(w * 3), 0.35);
    return { light: { color: '#eef2ff', intensity: 1.0, dist: 9, y: h - 0.4, z: 0 } };
  };
  function glow(c, a) { return K.glow(c, a); }
  // 月台灯（柱灯）；o.off：不亮
  B.p3poleLamp = function (g, w, h, d, P, o) {
    var p = M('#2e2e34', { metal: 0.5 }); cyl(g, 0.07, 0.09, h, p, 0, 0, 0); box(g, 0.5, 0.06, 0.08, p, 0.2, h - 0.1, 0);
    box(g, 0.3, 0.12, 0.2, o && o.off ? M('#3a3e48') : glow('#fff2d8', 0.95), 0.36, h - 0.22, 0);
    return o && o.off ? null : { light: { color: '#ffe8c8', intensity: 1.3, dist: 8, y: h - 0.4, z: 0 } };
  };
  // 紧急停止按钮（柱上的红色按钮）
  B.p3stopBtn = function (g, w, h, d, P) { cyl(g, 0.06, 0.06, 1.3, M('#d8d0c0'), 0, 0, 0); box(g, 0.2, 0.24, 0.1, M('#e8d040'), 0, 1.1, 0.06); cyl(g, 0.05, 0.05, 0.06, M('#d82020', { emissive: '#a01010', ei: 0.4 }), 0, 1.22, 0.12).rotation.x = Math.PI / 2; };
  // 站名牌 / 文字牌
  B.p3sign = function (g, w, h, d, P, o) {
    var t = (o && o.text) || '';
    if (o && o.posts) { var p = M('#3a3a40'); cyl(g, 0.05, 0.05, o.posts, p, -w * 0.4, 0, 0); cyl(g, 0.05, 0.05, o.posts, p, w * 0.4, 0, 0); }
    var y0 = o && o.posts ? o.posts - h : 0;
    box(g, w, h, 0.06, M(o && o.bg || '#f0ece0'), 0, y0, 0);
    if (t) { var s = K.textSprite(t, h * 0.55, { color: (o && o.fg) || '#1a2a44', size: 48 }); s.position.set(0, y0 + h / 2, 0.05); g.add(s); }
  };
  // 柴油机车（原版：DD 型柴油机车牵引）与蓝色卧铺车厢，车窗暖光
  B.p3loco = function (g, w, h, d, P, o) {
    var body = M('#b4432a', { metal: 0.2 }), dark = M('#2a2a2e');  // 原版 trLoco 的车体色
    box(g, w, 0.5, 2.6, dark, 0, 0.3, 0);
    box(g, w * 0.36, 1.6, 2.4, body, -w * 0.3, 0.8, 0); box(g, w * 0.36, 1.6, 2.4, body, w * 0.3, 0.8, 0);
    box(g, w * 0.2, 2.4, 2.7, body, 0, 0.8, 0);
    box(g, w * 0.16, 0.5, 2.72, glow('#ffd8a0', 0.7), 0, 2.4, 0);
    box(g, 0.1, 0.24, 0.5, glow('#fff6dc', 1), -w / 2 - 0.02, 1.8, 0);
    if (o && o.snow) box(g, w, 0.1, 2.5, M(SN.base, { tex: 'snow' }), 0, 2.4, 0);
    return { light: { color: '#fff2d8', intensity: 2.2, dist: 14, y: 1.8, z: 0 } };
  };
  B.p3sleeper = function (g, w, h, d, P, o) {
    var n = Math.max(1, Math.round(w / 9)), cw = w / n;
    for (var i = 0; i < n; i++) {
      var x = -w / 2 + (i + 0.5) * cw;
      box(g, cw - 0.4, 2.8, 2.8, M('#3a4a8a', { metal: 0.2 }), x, 0.5, 0);   // 原版 trCars：蓝色车体、两条奶油色细线
      box(g, cw - 0.4, 0.06, 2.82, M('#e8e0c8'), x, 1.3, 0); box(g, cw - 0.4, 0.06, 2.82, M('#e8e0c8'), x, 1.45, 0);
      for (var j = 0; j < 6; j++) box(g, 0.7, 0.45, 0.02, glow('#ffc880', 0.85), x - cw / 2 + 0.9 + j * (cw - 1.6) / 5, 1.9, 1.42);
      if (o && o.snow) box(g, cw - 0.4, 0.1, 2.7, M(SN.base, { tex: 'snow' }), x, 3.3, 0);
    }
  };
  // 卧铺：上下铺与拉着的帘子
  B.p3berths = function (g, w, h, d, P) {
    var fr = M('#5a4a3a'), cur = M('#4a5a7a', { tex: 'fabric' });
    for (var x = -w / 2 + 0.95; x < w / 2; x += 2.0) {
      [0.4, 1.4].forEach(function (y) { box(g, 1.9, 0.08, 0.8, fr, x, y, 0); box(g, 1.85, 0.12, 0.75, M('#e8e4dc'), x, y + 0.08, 0); box(g, 1.9, 0.86, 0.02, cur, x, y + 0.1, 0.4); });
    }
  };
  // 室外立灯（站前路灯）
  B.p3streetLamp = function (g, w, h, d, P) {
    var p = M('#2a2a30', { metal: 0.5 }); cyl(g, 0.08, 0.12, h, p, 0, 0, 0);
    cyl(g, 0.05, 0.22, 0.3, p, 0, h, 0); K.sphere(g, 0.16, glow('#ffe0a8', 0.95), 0, h - 0.06, 0);
    return { light: { color: '#ffd8a0', intensity: 1.6, dist: 10, y: h - 0.2, z: 0 } };
  };
  // 洋风两层站舍的正面（站前广场；酒店招牌；past：没有酒店招牌）
  B.p3stationFront = function (g, w, h, d, P, o) {
    var wall = M('#8a7460', { tex: 'planks_h', rx: 6, ry: 3 }), trim = M('#e8e0cc'), roof = M('#4a3830', { tex: 'roof', rx: 4, ry: 2 });
    box(g, w, h, d, wall, 0, 0, 0);
    box(g, w + 0.1, 0.12, d + 0.1, trim, 0, h * 0.5, 0);
    var r1 = box(g, w + 0.6, 0.16, d * 0.7, roof, 0, h, d * 0.18); r1.rotation.x = 0.45;
    var r2 = box(g, w + 0.6, 0.16, d * 0.7, roof, 0, h, -d * 0.18); r2.rotation.x = -0.45;
    var s1 = box(g, w + 0.5, 0.14, d * 0.66, M(SN.base, { tex: 'snow' }), 0, h + 0.05, d * 0.19); s1.rotation.x = 0.45;
    for (var i = 0; i < 6; i++) { var x = -w / 2 + (i + 0.5) * w / 6; if (Math.abs(x) < 1.4) continue;
      box(g, 0.8, 1.1, 0.04, glow('#ffc878', 0.85), x, 0.9, d / 2 + 0.01); box(g, 0.8, 1.0, 0.04, glow('#ffc878', 0.75), x, h * 0.5 + 0.4, d / 2 + 0.01); }
    // 玄关雨篷
    box(g, 2.6, 0.1, 1.2, roof, 0, 2.5, d / 2 + 0.55);
    // 站名牌（原版：现在「雾 笛 站」+ MUTEKI STATION；1997 年「雾 笛 驿」）与门廊上的酒店招牌（原版：HOTEL TERMINUS，1997 年没有）
    box(g, 3.2, 0.6, 0.06, M(o && o.past ? '#3a3026' : '#2a3038'), 0, h * 0.78, d / 2 + 0.02);
    var nm = K.textSprite(o && o.past ? '雾  笛  驿' : '雾  笛  站', 0.36, { color: '#f4ecd4', size: 48 }); nm.position.set(0, h * 0.78 + 0.32, d / 2 + 0.07); g.add(nm);
    if (!(o && o.past)) { var en = K.textSprite('MUTEKI STATION', 0.1, { color: '#c8b070', size: 32 }); en.position.set(0, h * 0.78 + 0.08, d / 2 + 0.07); g.add(en);
      var sg = K.textSprite('HOTEL TERMINUS', 0.2, { color: '#e8d098', size: 40 }); sg.position.set(0, 2.75, d / 2 + 1.16); g.add(sg); }
  };
  // 站前对面的洋果子店（past：1997 年亮灯营业；平时：拉下卷帘门）
  B.p3shopFront = function (g, w, h, d, P, o) {
    var open = o && o.open;
    box(g, w, h, d, M('#d8d0c0', { tex: 'plaster' }), 0, 0, 0);
    box(g, w + 0.3, 0.12, d + 0.3, M('#4a3830'), 0, h, 0);
    box(g, w * 0.9, 1.8, 0.04, open ? glow('#ffd8a0', 0.9) : M('#7a7a80', { tex: 'planks_h', metal: 0.4 }), 0, 0.2, d / 2 + 0.01);
    var t = K.textSprite('冰见洋果子', 0.3, { color: open ? '#5a2a1a' : '#6a6460', size: 44 }); t.position.set(0, 2.35, d / 2 + 0.05); g.add(t);
    box(g, w * 0.7, 0.36, 0.04, M(open ? '#f0e4c8' : '#a8a098'), 0, 2.18, d / 2 + 0.02);
    return open ? { light: { color: '#ffd8a0', intensity: 1.2, dist: 6, y: 1.2, z: d / 2 + 0.6 } } : null;
  };
  // 下坡（通往港口）：几级积雪的台阶
  B.p3slope = function (g, w, h, d, P) { for (var i = 0; i < 5; i++) box(g, w, 0.12, d / 5, M(SN.base, { tex: 'snow' }), 0, -0.12 * (i + 1), -d / 2 + (i + 0.5) * d / 5); };
  // 老时刻表板（候车室）
  B.p3timetable = function (g, w, h, d, P) {
    box(g, w, h, 0.08, M('#3a2a1e', { tex: 'wood' }), 0, 0, 0);
    box(g, w * 0.92, h * 0.78, 0.02, M('#1e1e22'), 0, h * 0.06, 0.05);
    for (var i = 0; i < 5; i++) { box(g, w * 0.22, 0.05, 0.01, glow('#f0b040', 0.85), -w * 0.3, h * (0.68 - i * 0.13), 0.06); box(g, w * 0.5, 0.05, 0.01, M('#e8e4dc'), w * 0.14, h * (0.68 - i * 0.13), 0.06); }
    var s = K.textSprite('发 车 时 刻', h * 0.12, { color: '#e8dcc0', size: 40 }); s.position.set(0, h * 0.92, 0.06); g.add(s);
  };
  // 广播喇叭（墙上的号角形喇叭）
  B.p3speaker = function (g, w, h, d, P) {
    var gr = M('#8a8a8e', { metal: 0.6, rough: 0.4 });
    box(g, 0.08, 0.3, 0.2, gr, 0, 0, 0);
    var c = cyl(g, 0.22, 0.06, 0.5, gr, 0, 0.12, 0.3); c.rotation.x = Math.PI / 2 + 0.35;
  };
  // 木造检票口（两道栅栏中间夹着检票台）
  B.p3gate = function (g, w, h, d, P) {
    var wd = M('#6a4a30', { tex: 'wood' });
    [-w / 2 + 0.15, -w / 6, w / 6, w / 2 - 0.15].forEach(function (x) { box(g, 0.3, 1.0, 0.9, wd, x, 0, 0); box(g, 0.36, 0.06, 0.96, M('#8a6a48'), x, 1.0, 0); });
    box(g, w, 0.08, 0.08, wd, 0, 1.6, 0);
    cyl(g, 0.12, 0.16, 0.2, M('#d8c890'), 0, 1.6, 0);
  };
  // 发车铃按钮（台上的小方盒与红钮）
  B.p3bell = function (g, w, h, d, P) { box(g, 0.16, 0.1, 0.12, M('#2a2a2e'), 0, 0, 0); cyl(g, 0.035, 0.035, 0.04, M('#d02020', { emissive: '#801010', ei: 0.4 }), 0, 0.1, 0); };
  // 圣诞树（冷杉 + 彩灯 + 金星；原版灯色）
  B.p3xmas = function (g, w, h, d, P) {
    cyl(g, 0.3, 0.36, 0.4, M('#7a2a20'), 0, 0, 0);
    var lv = M('#1e4a32');
    for (var i = 0; i < 4; i++) cyl(g, 0.02, w * 0.5 * (1 - i * 0.2), h * 0.3, lv, 0, 0.4 + i * h * 0.19, 0, K.voxel() ? 6 : 10);
    var cols = ['#ff5040', '#ffd040', '#50e070', '#50a8ff', '#ff90d0'];
    for (var k = 0; k < 22; k++) { var t = k / 22, a = k * 2.4, r = w * 0.45 * (1 - t * 0.85), y = 0.6 + t * h * 0.8; K.sphere(g, 0.05, glow(cols[k % 5], 1), Math.cos(a) * r, y, Math.sin(a) * r).userData.bulb = cols[k % 5]; }
    K.sphere(g, 0.12, glow('#ffe070', 1), 0, h + 0.1, 0);
    return { light: { color: '#ffd8a0', intensity: 0.7, dist: 4, y: h * 0.6, z: 0.4 } };
  };
  // 显像管监视器（四分格）+ 架子 + 一卷卷连接线
  B.p3monitor = function (g, w, h, d, P, o) {
    var st = M('#2a2a2e', { metal: 0.4 });
    box(g, 0.7, 0.8, 0.5, st, 0, 0, 0);
    box(g, 0.66, 0.54, 0.5, M('#3a3a40'), 0, 0.8, 0);
    var scr = box(g, 0.52, 0.4, 0.02, glow('#9ad8b0', 0.85), 0, 0.87, 0.26);
    box(g, 0.01, 0.4, 0.03, M('#111'), 0, 0.87, 0.27); box(g, 0.52, 0.01, 0.03, M('#111'), 0, 1.07, 0.27);
    if (o && o.cables) for (var i = 0; i < 3; i++) { var c = cyl(g, 0.16, 0.16, 0.06, M('#1a1a1a'), -0.5 + i * 0.5, 0, 0.6); }
    return { light: { color: '#a0e0c0', intensity: 0.5, dist: 3, y: 1.0, z: 0.4 } };
  };
  // 自动广播装置（卡带放送机：10 个卡槽、定时器）
  B.p3broadcast = function (g, w, h, d, P) {
    box(g, w, h, 0.45, M('#8a8678', { metal: 0.3 }), 0, 0, 0);
    for (var i = 0; i < 10; i++) box(g, w * 0.07, 0.12, 0.02, M('#2a2a2e'), -w * 0.42 + i * w * 0.094, h * 0.6, 0.23);
    box(g, w * 0.3, 0.14, 0.02, glow('#ff7040', 0.85), 0, h * 0.82, 0.23);
    for (var j = 0; j < 4; j++) cyl(g, 0.03, 0.03, 0.03, M('#c8c0a0'), -w * 0.3 + j * w * 0.2, h * 0.35, 0.23).rotation.x = Math.PI / 2;
  };
  // 磁带 / 小物件一排
  B.p3carts = function (g, w, h, d, P) { for (var i = 0; i < 6; i++) box(g, 0.1, 0.06, 0.14, M(i % 2 ? '#2a2a30' : '#e8e0d0'), -w / 2 + 0.1 + i * (w - 0.2) / 5, 0, 0); };
  // 录像机（VCR，红色数字）
  B.p3vcr = function (g, w, h, d, P) { box(g, Math.min(w, 0.6), 0.12, 0.36, M('#2a2a2e', { metal: 0.3 }), 0, 0, 0); box(g, 0.18, 0.04, 0.01, glow('#ff7040', 0.9), 0.14, 0.05, 0.18); box(g, 0.3, 0.02, 0.01, M('#111'), -0.1, 0.06, 0.18); };
  // 显像管电脑（米色机身、蓝屏）+ 键盘
  B.p3crt = function (g, w, h, d, P, o) {
    box(g, 0.5, 0.42, 0.45, M('#d8d2c0'), 0, 0, 0);
    box(g, 0.4, 0.3, 0.02, glow(o && o.screen || '#1e3a5a', 0.95), 0, 0.06, 0.23);
    box(g, 0.48, 0.03, 0.18, M('#d0cab8'), 0, -0.02, 0.42);
    box(g, 0.03, 0.03, 0.01, glow('#40e060', 1), 0.2, 0.02, 0.23);
  };
  B.p3fax = function (g, w, h, d, P) { box(g, 0.36, 0.12, 0.3, M('#e0dcd0'), 0, 0, 0); box(g, 0.08, 0.1, 0.02, M('#2a2a2e'), 0.1, 0.12, 0); box(g, 0.24, 0.01, 0.12, M('#f4f2ec'), -0.04, 0.12, -0.08); };
  B.p3printer = function (g, w, h, d, P) { box(g, 0.46, 0.2, 0.36, M('#d4d0c4'), 0, 0, 0); box(g, 0.3, 0.12, 0.01, M('#f4f2ec'), 0, 0.2, -0.12).rotation.x = -0.4; };
  B.p3typewriter = function (g, w, h, d, P) { box(g, 0.4, 0.1, 0.3, M('#2a2a2e', { metal: 0.4 }), 0, 0, 0); box(g, 0.44, 0.06, 0.06, M('#1a1a1a'), 0, 0.14, -0.1); box(g, 0.3, 0.16, 0.01, M('#f0ece0'), 0, 0.16, -0.12); for (var i = 0; i < 12; i++) cyl(g, 0.012, 0.012, 0.02, M('#d8d0c0'), -0.15 + (i % 6) * 0.06, 0.1, 0.02 + Math.floor(i / 6) * 0.06); };
  B.p3isdn = function (g, w, h, d, P) { box(g, 0.24, 0.05, 0.16, M('#e8e4d8'), 0, 0, 0); box(g, 0.03, 0.01, 0.01, glow('#40e060', 1), 0.06, 0.05, 0.08); box(g, 0.03, 0.01, 0.01, glow('#f0a020', 1), 0.1, 0.05, 0.08); };
  // 钥匙挂板
  B.p3keyboard = function (g, w, h, d, P) { box(g, w, h, 0.04, M('#6a4a30', { tex: 'wood' }), 0, 0, 0); for (var i = 0; i < 8; i++) { box(g, 0.02, 0.03, 0.04, M('#c8a860', { metal: 0.7 }), -w * 0.4 + (i % 4) * w * 0.26, h * (0.7 - Math.floor(i / 4) * 0.4), 0.04); if (i !== 5) box(g, 0.03, 0.08, 0.01, M('#d8b870', { metal: 0.7 }), -w * 0.4 + (i % 4) * w * 0.26, h * (0.7 - Math.floor(i / 4) * 0.4) - 0.1, 0.05); } };
  // 甜点工房：烤炉 / 大理石台 / 裱花台 / 冷藏柜 / 沥水架
  B.p3oven = function (g, w, h, d, P, o) {
    box(g, w, h, 0.7, M(o && o.cold ? '#6a6460' : '#a8a8a8', { metal: 0.5 }), 0, 0, 0);
    for (var i = 0; i < 2; i++) { box(g, w * 0.8, h * 0.3, 0.02, M('#2a2a2a'), 0, h * (0.15 + i * 0.4), 0.36); box(g, w * 0.6, 0.04, 0.05, M('#c8c8c8', { metal: 0.7 }), 0, h * (0.42 + i * 0.4), 0.38); }
    if (!(o && o.cold)) box(g, 0.1, 0.04, 0.01, glow('#ff7040', 1), w * 0.35, h * 0.92, 0.36);
  };
  B.p3marble = function (g, w, h, d, P) { box(g, w, 0.86, Math.max(0.7, d), M('#7a6a5a', { tex: 'wood' }), 0, 0, 0); box(g, w + 0.06, 0.06, Math.max(0.7, d) + 0.06, M('#ece8e4', { tex: 'marble', rough: 0.2 }), 0, 0.86, 0); };
  B.p3piping = function (g, w, h, d, P) { cyl(g, 0.16, 0.18, 0.06, M('#d8d8d8', { metal: 0.6 }), 0, 0, 0); cyl(g, 0.12, 0.12, 0.08, M('#f8f4ec'), 0, 0.06, 0); var b = cyl(g, 0.02, 0.06, 0.24, M('#f4f2ee'), 0.3, 0.06, 0); b.rotation.z = 1.2; };
  B.p3fridge = function (g, w, h, d, P) { box(g, w, h, 0.7, M('#c8ccd0', { metal: 0.5, rough: 0.3 }), 0, 0, 0); box(g, 0.02, h * 0.9, 0.02, M('#2a2a2e'), 0, h * 0.05, 0.36); [-0.1, 0.1].forEach(function (x) { box(g, 0.03, 0.4, 0.04, M('#e8e8e8', { metal: 0.8 }), x, h * 0.45, 0.38); }); };
  B.p3rack = function (g, w, h, d, P) { var s = M('#b8b8b8', { metal: 0.7 }); box(g, w, 0.02, 0.3, s, 0, 0, 0); for (var i = 0; i < 5; i++) { box(g, 0.01, h, 0.3, s, -w / 2 + i * w / 4, 0, 0); var p = cyl(g, 0.11, 0.11, 0.01, M('#f4f2ee'), -w / 2 + 0.05 + i * w / 4.5, 0.12, 0); p.rotation.z = Math.PI / 2; } };
  // 监控摄像头（天花板）
  B.p3cctv = function (g, w, h, d, P) { box(g, 0.06, 0.2, 0.06, M('#2a2a2e'), 0, -0.2, 0); var c = box(g, 0.14, 0.12, 0.3, M('#d8d8dc'), 0, -0.34, 0.1); c.rotation.x = 0.4; box(g, 0.02, 0.02, 0.01, glow('#ff2020', 1), 0.04, -0.3, 0.26); };
  // 旅行包、枕头
  B.p3bag = function (g, w, h, d, P) { var b = box(g, 0.6, 0.34, 0.3, M('#3a4a5a', { tex: 'fabric' }), 0, 0, 0); box(g, 0.3, 0.04, 0.04, M('#1a1a1a'), 0, 0.38, 0); };
  B.p3pillow = function (g, w, h, d, P) { var p = box(g, 0.6, 0.12, 0.36, M('#f0ece4', { tex: 'fabric' }), 0, 0, 0); };
  B.p3stool = function (g, w, h, d, P) { cyl(g, 0.18, 0.18, 0.05, M('#6a4a30', { tex: 'wood' }), 0, 0.45, 0); for (var i = 0; i < 3; i++) { var a = i * 2.1; cyl(g, 0.02, 0.025, 0.45, M('#2a2a2e'), Math.cos(a) * 0.13, 0, Math.sin(a) * 0.13); } };
  B.p3register = function (g, w, h, d, P) { box(g, 0.34, 0.16, 0.3, M('#3a3a3e', { metal: 0.4 }), 0, 0, 0); var t = box(g, 0.3, 0.12, 0.14, M('#4a4a50'), 0, 0.14, -0.04); t.rotation.x = -0.5; box(g, 0.12, 0.04, 0.01, glow('#60f080', 0.9), 0, 0.2, 0.0); };
  // 调车场：扇形车库、仓库、保线小屋、保线车、铁桶
  B.p3roundhouse = function (g, w, h, d, P, o) {
    var wall = M('#6a5a50', { tex: 'brick', rx: 4, ry: 2 }), roof = M('#3a3634', { tex: 'roof' });
    box(g, w, h, d, wall, 0, 0, 0); var r = box(g, w + 0.3, 0.2, d + 0.3, roof, 0, h, 0); r.rotation.x = -0.08;
    box(g, w + 0.2, 0.16, d + 0.2, M(SN.base, { tex: 'snow' }), 0, h + 0.2, 0).rotation.x = -0.08;
    var n = Math.max(2, Math.round(w / 3.4));
    for (var i = 0; i < n; i++) box(g, w / n - 0.5, h * 0.78, 0.06, M('#4a3a2e', { tex: 'planks_v' }), -w / 2 + (i + 0.5) * w / n, 0, d / 2 + 0.01);
  };
  B.p3warehouse = function (g, w, h, d, P) { B.house(g, w, h, d, P, { wall: '#7a6a5e', roof: '#3a3634', snow: true, dark: true }); };
  B.p3barrel = function (g, w, h, d, P, o) { cyl(g, 0.3, 0.3, 0.9, M('#4a3a30', { metal: 0.4, rough: 0.8 }), 0, 0, 0); if (o && o.fire) { K.sphere(g, 0.2, glow('#ff8030', 0.8), 0, 0.95, 0); return { light: { color: '#ff8a40', intensity: 1.2, dist: 6, y: 1.1, z: 0, flicker: true } }; } };
  B.p3maintCar = function (g, w, h, d, P) { box(g, w, 0.4, 2.4, M('#2a2a2e'), 0, 0.3, 0); box(g, w * 0.92, 2.2, 2.3, M('#5a4a3a', { tex: 'planks_v', rx: 4, ry: 2 }), 0, 0.7, 0); box(g, w * 0.95, 0.12, 2.5, M(SN.base, { tex: 'snow' }), 0, 2.9, 0); for (var i = 0; i < 3; i++) box(g, 0.6, 0.5, 0.02, M('#2a3040'), -w * 0.3 + i * w * 0.3, 1.7, 1.16); };
  // 转车台：坑、钢桥、操纵小屋、彩灯（尺寸见文件头）
  var TT = { R: 9, depth: 1.2, hw: 1.6, t0: 0.71, t1: 0.93, cabW: 2.0, cabH: 2.7, ridge: 0.75, winY0: 1.5, winY1: 2.2, rail: 1.05, pole: 2.6 };
  // 小屋里那个人影（第一章录像里的样子：头向左低垂、下巴几乎碰到衣领；右手搭在操纵杆握柄上、拇指翘着；毛皮帽的帽檐朝右歪）
  // 录像里每一圈都一模一样（原作谜题的关键），所以这是一个固定不动的形体。
  function seatedFigure(parent) {
    var f = K.group(parent, 0, 0, 0), coat = M('#3a3634', { tex: 'fabric' }), fur = M('#5a4a3a'), skin = M('#c8a890');
    box(f, 0.5, 0.45, 0.3, M('#2a2a2e'), 0, 0, -0.05);                  // 凳上的腿与下摆
    box(f, 0.52, 0.62, 0.32, coat, 0, 0.45, -0.05);                      // 躯干
    box(f, 0.6, 0.12, 0.36, fur, 0, 1.02, -0.05);                        // 毛领
    var hd = K.group(f, 0, 1.16, 0.0); hd.rotation.z = 0.35; hd.rotation.x = 0.45;   // 头向左低垂（人物自身的左 = +x），下巴贴近衣领
    box(hd, 0.24, 0.28, 0.24, skin, 0, 0, 0);
    box(hd, 0.22, 0.03, 0.02, M('#c8c8d0', { metal: 0.6 }), 0, 0.14, 0.12);                         // 眼镜框
    var hat = box(hd, 0.34, 0.16, 0.34, fur, 0, 0.24, 0); hat.rotation.z = -0.3;    // 毛皮帽，帽檐朝右歪
    var ra = box(f, 0.12, 0.12, 0.42, coat, -0.24, 0.72, 0.18); ra.rotation.x = 0.3; // 右臂（人物自身的右 = -x）向前搭在握柄上
    box(f, 0.1, 0.1, 0.1, skin, -0.24, 0.64, 0.42); box(f, 0.03, 0.08, 0.03, skin, -0.22, 0.74, 0.44); // 手与翘起的拇指
    box(f, 0.12, 0.4, 0.12, coat, 0.26, 0.5, 0.0);                       // 左臂垂着
    return f;
  }
  function buildTurntable(g, set, opts) {
    opts = opts || {};
    var R = TT.R, cx = opts.cx || 0, cz = opts.cz || 0, dep = TT.depth;
    var tt = K.group(g, cx, 0, cz); tt.name = 'turntable';
    // 坑壁与坑底
    var wall = M('#8a8c92', { tex: 'stone', rx: 12, ry: 1 });
    for (var i = 0; i < 28; i++) { var a = i / 28 * Math.PI * 2, s = box(tt, 2.1, dep, 0.3, wall, Math.cos(a) * R, -dep, Math.sin(a) * R); s.rotation.y = -a + Math.PI / 2; }
    var floor = cyl(tt, R, R, 0.1, M('#9aa2b6', { tex: 'snow', rx: 6, ry: 6 }), 0, -dep - 0.1, 0, 32); floor.castShadow = false;
    var ring = cyl(tt, R * 0.94, R * 0.94, 0.04, M('#4a4440', { metal: 0.5 }), 0, -dep, 0, 40); ring.castShadow = false;
    cyl(tt, R * 0.06, R * 0.06, dep, M('#3a3634'), 0, -dep, 0);
    // 旋转的桥（含小屋与彩灯）
    var br = K.group(tt, 0, 0, 0); br.name = 'tt_bridge';
    var hw = TT.hw, L = R * 0.98, st = M(STEEL, { metal: 0.5, rough: 0.5 });
    box(br, L * 2, 0.5, hw * 2, st, 0, -0.5, 0);
    box(br, L * 2, 0.06, hw * 2, M('#5a4a3c', { tex: 'wood', rx: 10, ry: 1 }), 0, 0, 0);
    [-0.533, 0.533].forEach(function (z) { box(br, L * 2, 0.08, 0.07, M(RUST, { metal: 0.6 }), 0, 0.06, z); });
    var cab0 = TT.t0 * R, cab1 = TT.t1 * R, railEnd = cab0 - 0.36;
    [-hw, hw].forEach(function (z) {
      var rm = M('#2a3430', { metal: 0.5 });
      box(br, railEnd + L, 0.05, 0.05, rm, (railEnd - L) / 2, TT.rail, z); box(br, railEnd + L, 0.04, 0.04, rm, (railEnd - L) / 2, TT.rail * 0.5, z);
      for (var x = -L; x <= railEnd; x += (railEnd + L) / 10) box(br, 0.04, TT.rail, 0.04, rm, x, 0, z);
    });
    // 小屋（桥北端 = +x）
    var cw = TT.cabW / 2, cabL = cab1 - cab0, cmx = (cab0 + cab1) / 2;
    var cab = K.group(br, cmx, 0, 0); cab.name = 'tt_cabin';
    var wallM = M('#7a5a40', { tex: 'planks_v', rx: 3, ry: 2 }), trim = M('#e8e0cc');
    var lit = !opts.past;
    var winGlass = lit ? glow('#ffc070', 0.9) : M('#3a4050');
    // 剧本（第一章）：「操纵小屋只有两米见方。前窗在操纵台上方，后窗在凳子背后，门开在侧面。」——长边（±z）各一扇高窗
    [-1, 1].forEach(function (sd) {
      var z = sd * cw;
      var wy0 = TT.winY0, wy1 = TT.winY1, dt = cabL / 29, wins = [[8, 21]];
      box(cab, cabL, wy0, 0.08, wallM, 0, 0, z);                                    // 窗下
      box(cab, cabL, TT.cabH - wy1, 0.08, wallM, 0, wy1, z);                        // 窗上
      var edges = [0, 8, 21, 29];
      for (var k = 0; k < edges.length; k += 2) { var a0 = edges[k] * dt, a1 = edges[k + 1] * dt; if (a1 > a0) box(cab, a1 - a0, wy1 - wy0, 0.08, wallM, -cabL / 2 + (a0 + a1) / 2, wy0, z); }
      wins.forEach(function (wv) {
        var x0 = -cabL / 2 + wv[0] * dt, x1 = -cabL / 2 + wv[1] * dt;
        box(cab, x1 - x0 + 0.06, 0.05, 0.1, trim, (x0 + x1) / 2, wy0 - 0.05, z); box(cab, x1 - x0 + 0.06, 0.05, 0.1, trim, (x0 + x1) / 2, wy1, z);
        box(cab, 0.04, wy1 - wy0, 0.1, trim, (x0 + x1) / 2, wy0, z);
        var gl = box(cab, x1 - x0, wy1 - wy0, 0.02, K.mat({ color: lit ? '#ffd898' : '#3a4050', transparent: true, opacity: lit ? 0.35 : 0.6, emissive: lit ? '#f0a860' : '#000000', ei: lit ? 0.35 : 0 }), (x0 + x1) / 2, wy0, z);
        gl.castShadow = false;
      });
    });
    // 两个端面：朝桥中央的一面有门（剧本「门开在侧面」）
    box(cab, 0.08, TT.cabH, TT.cabW, M(K.shade('#7a5a40', -0.12), { tex: 'planks_v' }), -cabL / 2, 0, 0);
    box(cab, 0.09, 2.0, TT.cabW * 0.45, M('#4a3424'), -cabL / 2 - 0.01, 0.05, 0);
    box(cab, 0.08, TT.cabH, TT.cabW, wallM, cabL / 2, 0, 0);
    box(cab, cabL, 0.06, TT.cabW, M('#4a3a2c', { tex: 'wood' }), 0, 0.02, 0);
    // 双坡屋顶（沿桥轴）+ 积雪 + 铁皮烟囱
    [-1, 1].forEach(function (sd) {
      var r = box(cab, cabL + 0.12, 0.08, cw * 1.15 + 0.1, M('#4a3830'), 0, TT.cabH + TT.ridge / 2 - 0.05, sd * cw * 0.55); r.rotation.x = sd * Math.atan2(TT.ridge, cw * 1.15);
      var s = box(cab, cabL + 0.1, 0.1, cw * 1.15 + 0.1, M(SN.base, { tex: 'snow' }), 0, TT.cabH + TT.ridge / 2 + 0.02, sd * cw * 0.55); s.rotation.x = sd * Math.atan2(TT.ridge, cw * 1.15);
    });
    [-1, 1].forEach(function (sd) { var gb = box(cab, 0.06, TT.ridge, TT.cabW, M(K.shade('#7a5a40', -0.2)), sd * cabL / 2, TT.cabH, 0); gb.scale.z = 0.7; });
    cyl(cab, 0.08, 0.08, 1.2, M('#2a2a2c', { metal: 0.4 }), cabL * 0.25, TT.cabH + TT.ridge - 0.3, -cw * 0.3);
    // 室内：操纵台、操纵杆、凳子、那个人影（面朝 +z 的长边，也就是 22:00 时正对阳台的「前窗」）
    box(cab, 1.3, 0.9, 0.9, M('#3a3634', { metal: 0.3 }), 0, 0, cw - 0.45);   // 操纵台贴着前墙、在前窗下
    var lev = cyl(cab, 0.03, 0.03, 0.5, M('#6a6a70', { metal: 0.7 }), -0.2, 0.9, -cw + 1.15);   // 握柄在台边，坐着的人伸手可及 lev.rotation.x = -0.3;
    B.p3stool(K.group(cab, 0, 0, -cw + 0.5), 0.4, 0.45, 0.4, set.P);   // 凳子靠后壁（尸体「背靠后壁」）
    var fig = seatedFigure(K.group(cab, 0, 0.45, -cw + 0.5)); fig.name = 'tt_figure';
    if (lit) { var pl = new THREE.PointLight('#ffc070', 0.9, 4, 1.6); pl.position.set(0, 2.2, 0); cab.add(pl); set.lights.push({ light: pl, base: 0.9, flicker: false, phase: 0 }); }
    // 彩灯：南端 2.6 米灯杆 → 小屋屋顶两侧
    var poleX = -0.95 * R, bulbs = [];
    cyl(br, 0.05, 0.05, TT.pole, M('#2a2a2c', { metal: 0.5 }), poleX, 0, hw * 1.05);
    if (!opts.past && !opts.noLights) {
      [1, -1].forEach(function (sd) { stringLights(br, [poleX, TT.pole, hw * 1.05], [cab0, TT.cabH + 0.3, sd * hw * 1.1], 22, 0.7, bulbs); });
    }
    // 坑边的锁定销
    var pin = K.group(tt, -R - 0.4, 0, 0); box(pin, 0.3, 0.3, 0.3, M('#3a3a40', { metal: 0.5 }), 0, 0, 0); cyl(pin, 0.05, 0.05, 0.6, M('#a8a8b0', { metal: 0.8 }), 0, 0.1, 0);
    // 坑边的雪棱
    for (var j = 0; j < 36; j++) { var aa = j / 36 * Math.PI * 2, sn = box(tt, 1.7, 0.08, 0.5, M(SN.hi, { tex: 'snow' }), Math.cos(aa) * (R + 0.25), 0, Math.sin(aa) * (R + 0.25)); sn.rotation.y = -aa + Math.PI / 2; sn.castShadow = false; }
    return { group: tt, bridge: br, cabin: cab, figure: fig, bulbs: bulbs };
  }
  // 录像时刻 → 桥的角度：22:00:00 开始转，20 分钟一圈，转两圈，22:40 停回南北向
  function ttAngle(tcSec) {
    if (tcSec == null) return 0;
    var t = Math.max(0, Math.min(2400, tcSec - 22 * 3600));
    return -2 * Math.PI * t / 1200;
  }
  DM.P3TT = { dims: TT, angle: ttAngle };

  // 落石棚（混凝土棚，前段塌了）
  B.p3rockshed = function (g, w, h, d, P) {
    var c = M('#8a8a88', { tex: 'stone', rx: 3, ry: 2 });
    box(g, 0.6, h, d, c, -w / 2, 0, 0); box(g, w, 0.5, d, c, 0, h, 0);
    for (var i = 0; i < 6; i++) box(g, 0.4, h, 0.4, c, w / 2 - 0.2, 0, -d / 2 + 0.2 + i * (d - 0.4) / 5);
    var rnd = K.rng(77); for (var k = 0; k < 9; k++) { var r = box(g, 0.8 + rnd() * 1.8, 0.6 + rnd() * 1.4, 0.8 + rnd() * 1.6, M(k % 3 ? '#5a5c64' : '#6a6a68', { tex: 'rock' }), (rnd() - 0.4) * w * 0.8, 0, d / 2 - rnd() * 2); r.rotation.y = rnd() * 3; r.rotation.z = (rnd() - 0.5) * 0.4; }
    var mound = cyl(g, w * 0.5, w * 0.6, 1.6, M(SN.base, { tex: 'snow' }), 0, 0, d / 2 - 1.2); mound.scale.z = 0.4;
  };
  // 灯塔（白色塔身、环形瞭望廊、灯室）
  B.p3lighthouse = function (g, w, h, d, P, o) {
    var white = M('#eceef0', { tex: 'plaster' });
    cyl(g, w * 0.38, w * 0.5, h * 0.86, white, 0, 0, 0, 20);
    cyl(g, w * 0.62, w * 0.62, 0.12, M('#2a2a2e', { metal: 0.4 }), 0, h * 0.86, 0, 24);
    for (var i = 0; i < 20; i++) { var a = i / 20 * Math.PI * 2; box(g, 0.04, 0.9, 0.04, M('#2a2a2e'), Math.cos(a) * w * 0.6, h * 0.86 + 0.12, Math.sin(a) * w * 0.6); }
    cyl(g, w * 0.3, w * 0.3, h * 0.08, K.mat({ color: '#fff6d8', emissive: '#fff0c0', ei: 0.8, transparent: true, opacity: 0.85 }), 0, h * 0.87, 0, 16);
    cyl(g, 0.05, w * 0.34, h * 0.06, M('#2a2a2e', { metal: 0.4 }), 0, h * 0.95, 0, 16);
    box(g, 0.8, 1.9, 0.06, M('#4a3a2e'), 0, 0, w * 0.48);
    return { light: { color: '#fff4d8', intensity: 2.0, dist: 30, y: h * 0.9, z: 0 } };
  };
  // 瞭望廊的大透镜灯笼
  B.p3lens = function (g, w, h, d, P) {
    cyl(g, w * 0.4, w * 0.4, 0.3, M('#3a3a40', { metal: 0.5 }), 0, 0, 0, 16);
    var lens = cyl(g, w * 0.32, w * 0.32, h * 0.6, K.mat({ color: '#f8f0d8', emissive: '#fff0c0', ei: 0.7, transparent: true, opacity: 0.7, metal: 0.2, rough: 0.05 }), 0, 0.3, 0, 16);
    for (var i = 0; i < 6; i++) box(g, w * 0.66, 0.03, 0.03, M('#c8b880', { metal: 0.7 }), 0, 0.3 + (i + 0.5) * h * 0.1, 0);
    cyl(g, 0.04, w * 0.42, 0.4, M('#2a2a2e', { metal: 0.5 }), 0, 0.3 + h * 0.6, 0, 16);
    return { light: { color: '#fff4d8', intensity: 1.6, dist: 12, y: 0.3 + h * 0.3, z: 0 } };
  };
  // 洋果子店店内：玻璃橱柜、蛋糕（模型 / open：真蛋糕）、订货本、卷帘门（从里面看）
  B.p3showcase = function (g, w, h, d, P, o) {
    box(g, w, 0.8, 0.7, M('#6a4a34', { tex: 'wood' }), 0, 0, 0);
    box(g, w, 0.5, 0.7, K.mat({ color: '#d8e4ec', transparent: true, opacity: 0.25, rough: 0.05 }), 0, 0.8, 0);
    var n = Math.max(3, Math.round(w / 0.5)), dust = !(o && o.open);
    for (var i = 0; i < n; i++) { var x = -w / 2 + (i + 0.5) * w / n; cyl(g, 0.12, 0.12, 0.14, M(dust ? '#c8bca8' : ['#f4e8d8', '#e8a0a8', '#f0d890', '#7a4a30'][i % 4]), x, 0.82, 0); if (!dust) K.sphere(g, 0.03, M('#d82030'), x, 0.98, 0); }
    if (dust) box(g, w, 0.01, 0.7, K.mat({ color: '#a8a098', transparent: true, opacity: 0.4 }), 0, 1.3, 0);
  };
  B.p3cake = function (g, w, h, d, P, o) { cyl(g, 0.14, 0.14, 0.12, M(o && o.open ? '#f4e8d8' : '#c8bca8'), 0, 0, 0); cyl(g, 0.15, 0.15, 0.01, M('#e8e0d0'), 0, 0, 0); };
  B.p3orderBook = function (g, w, h, d, P) { box(g, 0.26, 0.03, 0.34, M('#5a3a2a'), 0, 0, 0); box(g, 0.24, 0.01, 0.32, M('#f0e8d4'), 0, 0.03, 0); };
  B.p3shutter = function (g, w, h, d, P, o) {
    if (o && o.open) { box(g, w, h, 0.04, glow('#fff4dc', 0.9), 0, 0, 0); box(g, 0.06, h, 0.06, M('#5a4030'), 0, 0, 0.02); return { light: { color: '#fff0d0', intensity: 1.4, dist: 7, y: h * 0.6, z: 0.6 } }; }
    for (var i = 0; i < Math.round(h / 0.12); i++) box(g, w, 0.1, 0.04, M('#8a8a8e', { metal: 0.5 }), 0, i * 0.12, 0);
  };
  // 墓碑（七濑家）、供花、供品
  B.p3flowers = function (g, w, h, d, P) { cyl(g, 0.07, 0.06, 0.3, M('#7a7870', { tex: 'stone' }), 0, 0, 0); for (var i = 0; i < 7; i++) { var a = i * 0.9; var s = cyl(g, 0.006, 0.006, 0.35, M('#3a6a2a'), Math.cos(a) * 0.03, 0.25, Math.sin(a) * 0.03); s.rotation.z = Math.cos(a) * 0.2; K.sphere(g, 0.04, M(['#f4f0e8', '#f0d040', '#e06080'][i % 3]), Math.cos(a) * 0.08, 0.6, Math.sin(a) * 0.08); } };
  B.p3offering = function (g, w, h, d, P) { box(g, 0.3, 0.04, 0.2, M('#f4f0e8'), 0, 0, 0); cyl(g, 0.06, 0.06, 0.08, M('#e8a040'), -0.06, 0.04, 0); cyl(g, 0.05, 0.05, 0.1, M('#f0e8d8'), 0.08, 0.04, 0); };
  // 扇形车库里的黑色蒸汽机车（油布盖着的煤水车另算）
  B.p3steam = function (g, w, h, d, P) {
    var blk = M('#1a1a1e', { metal: 0.5, rough: 0.4 }), red = M('#7a1a14');
    box(g, w, 0.4, 1.6, blk, 0, 0.5, 0);
    var boiler = cyl(g, 0.8, 0.8, w * 0.62, blk, -w * 0.12, 1.65, 0, 20); boiler.rotation.z = Math.PI / 2;
    box(g, w * 0.26, 1.8, 1.9, blk, w * 0.34, 0.9, 0); box(g, w * 0.28, 0.08, 2.0, blk, w * 0.34, 2.7, 0);
    cyl(g, 0.22, 0.26, 0.7, blk, -w * 0.38, 2.3, 0); cyl(g, 0.22, 0.22, 0.4, blk, -w * 0.08, 2.4, 0);
    for (var i = 0; i < 4; i++) { var wh = cyl(g, 0.62, 0.62, 0.12, red, -w * 0.3 + i * w * 0.16, 0.0, 0.82, 16); wh.rotation.x = Math.PI / 2; wh.position.y = 0.62; var wh2 = wh.clone(); wh2.position.z = -0.82; g.add(wh2); }
    box(g, 0.6, 0.06, 1.0, M('#eef0f0'), -w / 2 - 0.05, 1.1, 0);
    var plate = K.textSprite('K12 7', 0.22, { color: '#e8d8a0', size: 40 }); plate.position.set(w * 0.34, 1.9, 1.0); g.add(plate);
  };
  B.p3tender = function (g, w, h, d, P) { box(g, w, 0.4, 1.6, M('#1a1a1e'), 0, 0.3, 0); var t = box(g, w, 1.9, 2.1, M('#3a3a2e', { tex: 'fabric', rough: 0.9 }), 0, 0.7, 0); for (var i = 0; i < 3; i++) box(g, w * 0.3, 0.1, 2.12, M('#2e2e26'), -w * 0.3 + i * w * 0.3, 2.0 - i * 0.3, 0); };
  B.p3pit = function (g, w, h, d, P) { box(g, w, 0.02, d, M('#1a1816'), 0, 0.001, 0).castShadow = false; box(g, w, 0.04, 0.08, M('#d8c040'), 0, 0, d / 2); box(g, w, 0.04, 0.08, M('#d8c040'), 0, 0, -d / 2); };
  // 保线小屋：骷髅标记的杀虫剂罐；马灯
  B.p3poison = function (g, w, h, d, P) { cyl(g, 0.1, 0.1, 0.26, M('#6a6a40', { metal: 0.4 }), 0, 0, 0); var s = K.textSprite('☠', 0.1, { color: '#1a1a1a', size: 40 }); s.position.set(0, 0.13, 0.11); g.add(s); };
  B.p3lanterns = function (g, w, h, d, P) { box(g, w, 0.04, 0.04, M('#3a3a40'), 0, h, 0); for (var i = 0; i < 3; i++) { var x = -w / 3 + i * w / 3; box(g, 0.14, 0.24, 0.14, M('#a83020', { metal: 0.4 }), x, h - 0.32, 0); box(g, 0.1, 0.12, 0.1, K.mat({ color: '#f0e8c8', transparent: true, opacity: 0.6 }), x, h - 0.26, 0); } };
  // 操纵小屋内部的小东西：操纵杆、定时开关、杯子、挂钩、空的曲柄挂架、水壶
  B.p3lever = function (g, w, h, d, P) { box(g, 0.2, 0.1, 0.2, M('#3a3a40', { metal: 0.5 }), 0, 0, 0); var l = cyl(g, 0.025, 0.025, 0.6, M('#8a8a90', { metal: 0.7 }), 0, 0.1, 0); l.rotation.x = -0.25; K.sphere(g, 0.05, M('#1a1a1a'), 0, 0.68, -0.15); };
  B.p3timer = function (g, w, h, d, P) { box(g, 0.22, 0.26, 0.08, M('#d8d4c8'), 0, 0, 0); cyl(g, 0.08, 0.08, 0.02, M('#f4f2ec'), 0, 0.14, 0.05).rotation.x = Math.PI / 2; box(g, 0.01, 0.06, 0.01, M('#c82020'), 0, 0.16, 0.06); };
  B.p3cup = function (g, w, h, d, P) { cyl(g, 0.045, 0.04, 0.1, M('#e8e4dc'), 0, 0, 0); };
  B.p3hook = function (g, w, h, d, P) { box(g, 0.3, 0.06, 0.04, M('#5a4a3a'), 0, 0, 0); for (var i = 0; i < 3; i++) box(g, 0.02, 0.08, 0.06, M('#2a2a2e', { metal: 0.6 }), -0.1 + i * 0.1, -0.06, 0.04); };
  B.p3crankMount = function (g, w, h, d, P) { box(g, 0.3, 0.3, 0.04, M('#5a4a3a'), 0, 0, 0); [-0.1, 0.1].forEach(function (x) { box(g, 0.03, 0.03, 0.12, M('#2a2a2e', { metal: 0.6 }), x, 0.12, 0.06); }); };
  B.p3kettle = function (g, w, h, d, P) { cyl(g, 0.1, 0.12, 0.14, M('#3a3a3e', { metal: 0.6 }), 0, 0, 0); var s = cyl(g, 0.015, 0.02, 0.12, M('#3a3a3e', { metal: 0.6 }), 0.12, 0.08, 0); s.rotation.z = -0.8; };
  // 信号所：一排杠杆式联锁杠杆
  B.p3levers = function (g, w, h, d, P) { box(g, w, 0.3, 0.5, M('#2a2a2e', { metal: 0.4 }), 0, 0, 0); var cols = ['#c82020', '#c82020', '#2a2a2e', '#d8c040', '#2a2a2e', '#c82020', '#d8c040', '#2a2a2e']; for (var i = 0; i < 8; i++) { var l = cyl(g, 0.025, 0.025, 1.0, M(cols[i], { metal: 0.4 }), -w / 2 + 0.2 + i * (w - 0.4) / 7, 0.3, 0); l.rotation.x = (i % 3 === 0) ? -0.35 : 0.2; } };
  B.p3logbook = function (g, w, h, d, P) { box(g, 0.3, 0.04, 0.4, M('#2a3a5a'), 0, 0, 0); box(g, 0.28, 0.01, 0.38, M('#f0e8d4'), 0, 0.04, 0); };
  // 剧组器材：三脚架摄像机、器材箱、废纸篓
  B.p3camera = function (g, w, h, d, P) { for (var i = 0; i < 3; i++) { var a = i * 2.1; var l = cyl(g, 0.015, 0.02, 1.4, M('#2a2a2e'), Math.cos(a) * 0.25, 0, Math.sin(a) * 0.25); l.rotation.z = Math.cos(a) * 0.18; l.rotation.x = -Math.sin(a) * 0.18; } box(g, 0.2, 0.22, 0.46, M('#1e1e22', { metal: 0.4 }), 0, 1.4, 0); cyl(g, 0.06, 0.07, 0.14, M('#111'), 0, 1.51, 0.28).rotation.x = Math.PI / 2; };
  B.p3cases = function (g, w, h, d, P) { for (var i = 0; i < 3; i++) box(g, 0.6, 0.3, 0.4, M('#3a3a40', { metal: 0.5 }), -w / 3 + i * w / 3, (i === 1 ? 0.3 : 0), 0); box(g, 0.6, 0.3, 0.4, M('#3a3a40', { metal: 0.5 }), -w / 3 + w / 3, 0, 0); };
  B.p3trash = function (g, w, h, d, P) { cyl(g, 0.16, 0.13, 0.34, M('#4a4a50', { metal: 0.3 }), 0, 0, 0); for (var i = 0; i < 3; i++) K.sphere(g, 0.06, M('#f0ece0'), (i - 1) * 0.06, 0.34, (i % 2) * 0.04); };
  B.p3monitors = function (g, w, h, d, P) { box(g, w, 0.1, 0.5, M('#2a2a2e'), 0, 0, 0); for (var i = 0; i < 4; i++) { var x = -w / 2 + (i % 2 + 0.5) * w / 2, y = 0.1 + Math.floor(i / 2) * 0.42; box(g, w / 2 - 0.08, 0.4, 0.4, M('#2e2e32'), x, y, 0); box(g, w / 2 - 0.2, 0.3, 0.02, glow(i === 1 ? '#3a4a60' : '#1a2230', 0.95), x, y + 0.05, 0.21); } };
  B.p3decks = function (g, w, h, d, P) { for (var i = 0; i < 2; i++) { box(g, w / 2 - 0.05, 0.1, 0.32, M('#2a2a2e', { metal: 0.3 }), -w / 4 + i * w / 2, 0, 0); box(g, 0.12, 0.03, 0.01, glow('#40e060', 0.9), -w / 4 + i * w / 2 + 0.1, 0.04, 0.16); } };

  // ================= 各场景 =================
  function trees(g, set, n, z, spread, h) {
    for (var i = 0; i < n; i++) { var t = K.group(g, -spread / 2 + (i + 0.5) * spread / n + ((i * 37) % 7 - 3) * 0.15, 0, z - (i % 3) * 1.3); B.tree(t, 2.0, h || 6, 2.0, set.P, { snow: true }); }
  }
  function hills(g, set, z) {
    [[-26, 9, 30], [2, 12, 36], [28, 8, 26]].forEach(function (q) { var mg = K.group(g, q[0], -0.5, z || -46); B.mountain(mg, q[2], q[1], q[2], set.P, { color: '#7e8696', snow: true }); });
  }
  function sea(g, set, z, y) { var s = K.box(g, 240, 0.1, 120, K.mat({ color: '#4a5a6c', tex: 'water', rx: 40, ry: 20, rough: 0.2, metal: 0.25 }), 0, (y || -0.8), (z || -70)); s.castShadow = false; s.userData.wave = true; set.waves.push(s); }
  function fallingSnowWindow(g, x, y, z, w, h, list) {
    for (var i = 0; i < 14; i++) { var s = K.sphere(g, 0.025, K.glow('#f4f6fb', 0.9), x + (((i * 37) % 11) / 10 - 0.5) * w, y + ((i * 13) % 9) / 8 * h, z); s.userData.snowFlake = { x0: s.position.x, y0: y, h: h, ph: i * 0.37 }; if (list) list.push(s); }
  }

  DM.SETS3D = {
    _default: {},
    black: { empty: true, bg: '#000' },
    white: { empty: true, bg: '#f4f2ee' },
    map: { empty: true, bg: '#2a3240' },

    // 标题：暴风雪中驶向雾笛站的夜行列车（原版 title 背景的光：冷蓝主光、深蓝环境）
    title: { kind: 'outdoor', snow: true, P: m(SNOW, key('#aab4d8', '#1e2640', { bg: '#1e2640', fog: ['#2a3450', 12, 70], hemiSky: '#6a7498', hemi: 0.55, sunI: 0.5 })),
      titleCam: { y: 1.6, z: 9, look: [0, 2.6, -16] },
      extra: function (g, set) {
        hills(g, set, -44);
        var tr = K.group(g, 0, 0, -12); B.p3rails(tr, 60, 0, 2, set.P, { snow: true });
        var lo = K.group(g, -8, 0.2, -12); B.p3loco(lo, 6, 3, 2.6, set.P, { snow: true });
        var cars = K.group(g, 6, 0.2, -12); B.p3sleeper(cars, 18, 3, 2.8, set.P, { snow: true });
        trees(g, set, 8, -20, 40, 7);
        var lh = K.group(g, 22, 0, -38); B.p3lighthouse(lh, 2.4, 14, 2.4, set.P);
      } },

    // 夜行列车「雾笛号」外景（原版 key：#d8deec / #4a5470）
    train_ext: { kind: 'outdoor', snow: true, P: m(SNOW, key('#d8deec', '#4a5470', { bg: '#5a6274', fog: ['#7a8294', 10, 50], hemi: 0.6 })), W: 20,
      anchors3d: { loco: { type: 'p3loco', place: 'floor', x: -6.4, z: -1.6, w: 6, h: 3, d: 2.6, opts: { snow: true } }, headlight: { type: 'none', place: 'floor', x: -9.5, z: -1.6, y: 1.8, noCollide: true, marker: [0, 1.8, 0] },
        cars: { type: 'p3sleeper', place: 'floor', x: 5.2, z: -1.6, w: 16, h: 3, d: 2.8, opts: { snow: true } }, snow: { type: 'mound', place: 'flat', x: 0, z: 2.6, w: 12, h: 0.4, d: 1.6 } },
      extra: function (g, set) { var tr = K.group(g, 0, 0, -1.6); B.p3rails(tr, 60, 0, 2, set.P, { snow: true }); set.colliders.push({ x0: -30, x1: 30, z0: -4, z1: -0.1 }); trees(g, set, 8, -9, 40, 7); hills(g, set, -40); } },

    // 卧铺车厢（原版 key：#ffd8b0 / #2e2c3c）
    train_int: { P: m(HOTEL, key('#ffd8b0', '#2e2c3c', { wall: '#c8bca0', wallTex: 'plaster', floor: '#4a3a3a', floorTex: 'carpet', wainscot: '#6a5040', hemi: 0.55 })), W: 10, H: 2.6, zb: -1.6, zf: 2.2,
      spawn: { x: -2.6, z: 0.6 },
      anchors3d: { berths: { type: 'p3berths', place: 'floor', x: -1.6, z: -1.1, w: 5.6, h: 2.2, d: 0.8 }, window: { type: 'window', place: 'floor', ry: Math.PI, x: 1.8, z: 2.08, y: 1.0, w: 1.6, h: 0.8, noCollide: true, opts: { snow: true } },
        fold_seat: { type: 'p3stool', place: 'floor', x: 1.8, z: 1.6, w: 0.4, h: 0.45 }, corridor: { type: 'none', place: 'flat', x: 0, z: 0.6 },
        door_end: { type: 'door', place: 'floor', ry: -Math.PI / 2, x: 4.9, z: 0.4, w: 0.9, h: 2.1, noCollide: true } },
      extra: function (g, set) { for (var i = 0; i < 4; i++) K.box(g, 0.5, 0.04, 0.2, K.glow('#fff0d0', 0.9), -3.6 + i * 2.4, 2.54, 0.4); } },

    // 月台（原版 key：#e4e8f2 / #5a6078；past：#dce4f4 / #3e4460）：从靠站舍的雨棚下望向远端
    platform: { kind: 'outdoor', snow: true, P: m(SNOW, key('#e4e8f2', '#5a6078')), W: 24, zb: -3, zf: 6, deck: [40, 6.4, 1.1, '#a8aeb8', 'stone', 0, 2.2], ground: false,
      spawn: { x: -6, z: 4 },
      anchors3d: {
        canopy: { type: 'p3canopy', place: 'floor', x: -4.6, z: 2.2, w: 14, h: 3.2, d: 5, noCollide: true, marker: [0, 2.6, 0] },
        lights: { type: 'none', place: 'floor', x: -4.6, z: 2.4, y: 3.0, noCollide: true, marker: [0, 3.0, 0] },
        staff_door: { type: 'door', place: 'floor', x: -10.4, z: -0.95, w: 1.0, h: 2.2, noCollide: true },
        kiosk_window: { type: 'window', place: 'floor', x: -7.8, z: -0.95, y: 0.9, w: 1.4, h: 0.9, noCollide: true },
        far_end: { type: 'none', place: 'floor', x: 6.4, z: 2.0 },
        lamp_far: { type: 'p3poleLamp', place: 'floor', x: 8.2, z: 1.0, w: 0.4, h: 3.4, noCollide: true },
        bench_far: { type: 'bench', place: 'floor', x: 5.2, z: 0.6, w: 1.8 },
        stop_button: { type: 'p3stopBtn', place: 'floor', x: 7.2, z: 0.2, w: 0.3, h: 1.3 },
        refuge: { type: 'p3pit', place: 'floor', x: 6.8, z: 5.4, y: -1.1, w: 2.0, d: 0.6, noCollide: true, marker: [0, -0.5, 0] },
        track: { type: 'none', place: 'flat', x: 2, z: 6.8 } },
      variants: { past: { P: m(SNOW, key('#dce4f4', '#3e4460', { hemi: 0.6, bg: '#5a6070' })), anchors3d: null } },
      extra: function (g, set, K_, PR_, variant) {
        var past = variant === 'past';
        // 站舍的墙（左后方）
        var wall = K.box(g, 12, 4.2, 0.4, K.mat({ color: '#8a7460', tex: 'planks_h', rx: 6, ry: 2 }), -6.4, 0, -1.4); wall.castShadow = false;
        if (!past) { var sg = K.textSprite('HOTEL TERMINUS', 0.18, { color: '#2a1c08', size: 40 }); sg.position.set(-4.0, 2.6, -1.15); g.add(sg); }  // 原版：酒店的铜牌（现在才有）
        // 雨棚（past 无彩灯）与月台边缘的白线；远端那盏灯 past 不亮
        var lamp = set.anchors.lamp_far, cp = set.anchors.canopy;
        if (past && cp) { cp.group.children.slice().forEach(function (o) { if (o.userData && o.userData.bulb) o.visible = false; }); }
        if (past && lamp) { lamp.group.traverse(function (o) { if (o.isMesh && o.material && o.material.color && o.material.color.getHexString() === 'fff2d8') { o.material = K.mat('#3a3e48'); } }); set.lights.forEach(function (Lr) { if (Lr.light.parent && Lr.light.parent === lamp.group) Lr.light.intensity = Lr.base = 0; }); }
        K.box(g, 40, 0.02, 0.18, K.mat(past ? { color: '#d8e8f8', rough: 0.05, metal: 0.3 } : '#e8e4d0'), 0, 0.01, 5.2);
        if (past) K.box(g, 14, 0.015, 0.8, K.mat({ color: '#e0ecf8', rough: 0.02, metal: 0.4, transparent: true, opacity: 0.7 }), 6, 0.02, 4.8); // 结冰发亮的月台边缘
        // 轨道（月台下 1.1 米）与弯道远方
        var tr = K.group(g, 0, -1.1, 6.8); B.p3rails(tr, 60, 0, 2, set.P, { snow: true });
        K.box(g, 80, 0.2, 40, K.mat({ color: SN.base, tex: 'snow', rx: 20, ry: 10 }), 0, -1.3, 24).castShadow = false;
        set.colliders.push({ x0: -30, x1: 30, z0: 5.3, z1: 30 });
        trees(g, set, 7, -10, 46, 7); hills(g, set, -48);
      },
      // 录像（第五章，1997 年）：两个人影在月台远端；这里只摆环境
      rec: function (set, info) {} },

    // 站前广场（原版 key：#e4e8f2 / #5a6078）
    station_front: { kind: 'outdoor', snow: true, P: m(SNOW, key('#e4e8f2', '#5a6078')), W: 22,
      anchors3d: { signboard: { type: 'none', place: 'floor', x: -0.6, z: -4.4, y: 3.3, noCollide: true, marker: [0, 3.3, 0] },
        entrance: { type: 'none', place: 'floor', x: -0.6, z: -3.4, noCollide: true, marker: [0, 1.2, 0] },
        street_lamp: { type: 'p3streetLamp', place: 'floor', x: -7.0, z: -1.2, w: 0.3, h: 4.0 },
        junction_box: { type: 'crate', place: 'floor', x: 2.6, z: -3.4, w: 0.5, h: 0.7, d: 0.3 },
        shop_front: { type: 'p3shopFront', place: 'floor', x: 7.0, z: -1.6, ry: -0.5, w: 4.2, h: 3.0, d: 3.0 },
        slope: { type: 'p3slope', place: 'flat', x: -7.0, z: 4.2, w: 3.6, d: 2.4 } },
      variants: { past: { anchors3d: { shop_front: { type: 'p3shopFront', place: 'floor', x: 7.0, z: -1.6, ry: -0.5, w: 4.2, h: 3.0, d: 3.0, opts: { open: true } } } } },
      extra: function (g, set, K_, PR_, variant) {
        var st = K.group(g, -0.6, 0, -6.6); B.p3stationFront(st, 13, 6.6, 4, set.P, { past: variant === 'past' });
        set.colliders.push({ x0: -7.2, x1: 6, z0: -9, z1: -4.5 });
        trees(g, set, 5, -14, 40, 7); hills(g, set, -46);
      } },

    // 候车室（审判厅；原版 key：#ffd8b0 / #3a3442）
    waiting_room: { P: m(HOTEL, key('#ffd8b0', '#3a3442', { wall: '#bca888', hemi: 0.6 })), W: 15, H: 5.4, zb: -4.6, zf: 6,
      anchors3d: { entrance: { type: 'door', side: 'L', w: 1.6, h: 2.6 },
        timetable: { type: 'p3timetable', place: 'wall', x: -4.4, y: 2.2, w: 2.4, h: 1.5 },
        clock: { type: 'clockface', place: 'wall', x: 0, y: 3.7, w: 1.0, h: 1.0 },
        speaker: { type: 'p3speaker', place: 'wall', x: 2.6, y: 4.2, w: 0.4, h: 0.4 },
        gate: { type: 'p3gate', place: 'floor', x: 1.6, z: -3.6, w: 2.8, h: 1.6, d: 0.9 },
        tea_counter: { type: 'none', place: 'floor', x: 1.0, z: -3.6, y: 1.0, noCollide: true, marker: [0, 1.1, 0] },
        bell_button: { type: 'p3bell', place: 'floor', x: 2.1, z: -3.6, y: 1.06, noCollide: true },
        stationmaster_door: { type: 'door', place: 'wall', x: 4.6, w: 1.1, h: 2.3, y: 0 },
        stove: { type: 'stove', place: 'floor', x: -5.2, z: -1.4, w: 0.8, h: 1.1 },
        benches: { type: 'bench', place: 'floor', x: 0, z: 1.6, w: 4.2, d: 0.6 },
        tree: { type: 'p3xmas', place: 'floor', x: 6.0, z: -2.6, w: 1.6, h: 2.8, d: 1.6 },
        monitor: { type: 'none', place: 'floor', x: -2.0, z: 0.4, skip: true } },
      variants: { monitor: { anchors3d: { monitor: { type: 'p3monitor', place: 'floor', x: -2.0, z: 0.6, w: 0.8, h: 1.4, opts: { cables: true } } } } } },

    // 站长室（原版 key：#e4e4e0 / #363444）
    stationmaster: { P: m(HOTEL, key('#e4e4e0', '#363444', { wall: '#b8b0a0', hemi: 0.6 })), W: 12,
      anchors3d: { broadcast: { type: 'p3broadcast', place: 'floor', side: 'L', w: 1.6, h: 1.4, d: 0.45 },
        carts: { type: 'p3carts', place: 'floor', x: -5.2, z: -1.6, y: 1.42, w: 0.9, h: 0.1, noCollide: true },
        phone: { type: 'phone', place: 'wall', x: -1.0, y: 1.4 }, switchboard: { type: 'board', place: 'wall', x: 0.4, y: 1.2, w: 0.8, h: 0.8 },
        logbooks: { type: 'shelf', place: 'floor', x: 2.6, w: 1.4, h: 2.0 }, desk: { type: 'desk', place: 'floor', x: -0.6, z: -0.6, w: 2.0 },
        drawer: { type: 'none', place: 'floor', x: -0.9, z: -0.1, y: 0.5, noCollide: true, marker: [0, 0.55, 0] },
        recorder: { type: 'p3vcr', place: 'floor', x: -0.2, z: -0.7, y: 0.78, noCollide: true }, window: { type: 'window', side: 'R', w: 1.4, h: 1.2 } } },

    // 餐厅（原一等候车室；原版 key：#f0e0c8 / #363444；party：#ffc890 / #34283a）
    dining: { P: m(HOTEL, key('#f0e0c8', '#363444', { wall: '#d0bca0', hemi: 0.62 })), W: 15, H: 4.8,
      anchors3d: { tree: { type: 'p3xmas', place: 'floor', x: -6.0, z: -2.6, w: 1.8, h: 3.0, d: 1.8 },
        window: { type: 'window', place: 'wall', x: -1.2, y: 0.9, w: 4.2, h: 2.6, opts: { snow: true } },
        table: { type: 'table', place: 'floor', x: 0.2, z: 0.6, w: 6.0, d: 1.2 }, cake_stand: { type: 'none', place: 'floor', x: 0.2, z: 0.6, y: 0.8, noCollide: true, marker: [0, 1.0, 0] },
        piano: { type: 'piano', place: 'floor', x: 5.4, z: -2.6 } },
      variants: { party: { P: m(HOTEL, key('#ffc890', '#34283a', { wall: '#d0bca0', hemi: 0.66 })),
        anchors3d: { cake_stand: { type: 'p3cakeRoll', place: 'floor', x: 0.2, z: 0.6, y: 0.8, noCollide: true, w: 0.9 } } } },
      extra: function (g, set, K_, PR_, variant) {
        // 拱形大窗的拱顶
        var arch = K.cyl(g, 2.1, 2.1, 0.1, K.mat({ color: '#e8e0cc' }), -1.2, 3.5, set.zb + 0.08, 24); arch.rotation.x = Math.PI / 2; arch.scale.z = 1; arch.scale.y = 1;
        // 拱形窗上方的天花板喇叭
        var sp = K.group(g, 2.4, 4.6, -1.0); K.box(sp, 0.3, 0.1, 0.3, K.mat('#8a8a8e'), 0, -0.1, 0); K.cyl(sp, 0.08, 0.18, 0.2, K.mat('#8a8a8e'), 0, -0.3, 0);
        if (variant === 'party') {
          K.box(g, 6.1, 0.01, 1.3, K.mat('#f4f2ec'), 0.2, 0.79, 0.6);
          for (var i = 0; i < 5; i++) { var c = K.group(g, -2.4 + i * 1.3, 0.8, 0.9); K.cyl(c, 0.04, 0.05, 0.3, K.mat('#c8a860'), 0, 0, 0); K.sphere(c, 0.03, K.glow('#ffd080', 1), 0, 0.33, 0); }
          ['#e03838', '#3a70e0', '#f0c040'].forEach(function (cl, j) { K.sphere(g, 0.22, K.mat(cl), -5.2 + j * 0.4, 3.6 - j * 0.2, -3.8); });
          var tp = K.group(g, 3.4, 0, 2.6); B.p3camera(tp, 0.6, 1.4, 0.6, set.P);
          // 第二章原文：「圣诞树下，鹤见的遗照用黑缎带围着，前面放着一只空盘子。」
          // 「另一块，铃自己端着，走到圣诞树下，放在鹤见遗照前那只空盘子里。」——念到这一句之后盘子里才有蛋糕；
          // 搜查时「旁边，有人放了一小杯热茶」。
          var shrine = K.group(g, -5.1, 0, -1.6); shrine.rotation.y = 0.7;
          K.box(shrine, 0.5, 0.55, 0.4, K.mat({ color: '#4a3424', tex: 'wood' }), 0, 0, 0);
          var fr = K.group(shrine, 0, 0.55, -0.08); fr.rotation.x = -0.12;
          K.box(fr, 0.26, 0.34, 0.03, K.mat('#1a1414'), 0, 0, 0);
          var ph = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.27), new THREE.MeshBasicMaterial({ map: DM.Char3D && DM.Char3D.faceCanvas ? new THREE.CanvasTexture(DM.Char3D.faceCanvas('tsurumi')) : null, color: '#d8d4cc' }));
          if (ph.material.map) ph.material.map.colorSpace = THREE.SRGBColorSpace;
          ph.material._own = true; ph.position.set(0, 0.17, 0.017); fr.add(ph);
          [[-0.1, 0.36], [0.1, 0.36]].forEach(function (q) { var rb = K.box(fr, 0.04, 0.2, 0.01, K.mat('#0a0a0c'), q[0], 0.2, 0.02); rb.rotation.z = q[0] > 0 ? -0.8 : 0.8; });
          K.cyl(shrine, 0.11, 0.09, 0.02, K.mat('#f4f2ec'), 0, 0.55, 0.1, 20);
          var slice = K.group(shrine, 0, 0.57, 0.1); B.p3cakeRoll(slice, 0.12, 0.08, 0.08, set.P); slice.visible = false;
          var tea = K.group(shrine, 0.17, 0.55, 0.08); B.p3cup(tea, 0.1, 0.1, 0.1, set.P); tea.visible = false;
          set.p3shrine = { slice: slice, tea: tea };
          p3ShrineState(set);
          watchShrine();
        }
      } },

    // 甜点工房（原版 key：#f4f6f8 / #40404c）
    patisserie: { P: m(HOTEL, key('#f4f6f8', '#40404c', { wall: '#e4e2dc', wallTex: 'tile', floor: '#8a8c8e', floorTex: 'tile', wainscot: '#c8c8c4', hemi: 0.7 })), W: 13,
      anchors3d: { oven: { type: 'p3oven', place: 'floor', side: 'L', w: 1.4, h: 1.8, d: 0.7 }, key_board: { type: 'p3keyboard', place: 'wall', x: -3.6, y: 1.5, w: 0.5, h: 0.4 },
        cellar_door: { type: 'door', place: 'wall', x: -2.6, w: 1.0, h: 2.2, y: 0 }, marble: { type: 'p3marble', place: 'floor', x: 0, z: 0.2, w: 3.6, d: 1.0 },
        piping: { type: 'p3piping', place: 'floor', x: 0.4, z: 0.2, y: 0.92, noCollide: true }, sink: { type: 'sink', place: 'floor', x: 3.0, z: -3.3 },
        drying_rack: { type: 'p3rack', place: 'wall', x: 3.2, y: 1.4, w: 0.8, h: 0.4 }, fridge: { type: 'p3fridge', place: 'floor', x: 4.6, z: -3.2, w: 1.2, h: 2.1 },
        back_door: { type: 'door', side: 'R', w: 1.0, h: 2.3 } } },

    // 酒店办公室（原版 key：#eef0f4 / #3a3a48）
    office: { P: m(HOTEL, key('#eef0f4', '#3a3a48', { wall: '#c8c0b0', hemi: 0.62 })), W: 12,
      anchors3d: { key_board: { type: 'p3keyboard', place: 'wall', x: -4.2, y: 1.4, w: 0.7, h: 0.6 }, typewriter: { type: 'p3typewriter', place: 'floor', x: -3.6, z: -2.2, y: 0.78, noCollide: true },
        window: { type: 'window', place: 'wall', x: -1.2, y: 1.2, w: 2.4, h: 1.2, opts: { snow: true } }, desk: { type: 'desk', place: 'floor', x: 0.2, z: -0.8, w: 3.0 },
        pc: { type: 'p3crt', place: 'floor', x: -0.6, z: -1.0, y: 0.78, noCollide: true }, isdn: { type: 'p3isdn', place: 'floor', x: 0.4, z: -0.9, y: 0.78, noCollide: true },
        fax: { type: 'p3fax', place: 'floor', x: 1.0, z: -0.9, y: 0.78, noCollide: true }, printer: { type: 'p3printer', place: 'floor', x: 1.6, z: -1.0, y: 0.78, noCollide: true },
        safe: { type: 'safe', place: 'floor', x: 4.4, z: -3.2, w: 0.9, h: 1.0 } },
      extra: function (g, set) { var t = K.group(g, -3.6, 0, -2.2); B.table(t, 0.9, 0.78, 0.6, set.P); } },

    // 二楼走廊（原版 key：#ffd8b0 / #3a3038）：东西向长走廊，镜头（与天花板的监控摄像头同向）朝东；尽头是东窗
    corridor: { P: m(HOTEL, key('#ffd8b0', '#3a3038', { wall: '#c4b498', hemi: 0.55, floorTex: 'carpet', floor: '#6a2a2a' })), W: 4.4, H: 3.0, zb: -14, zf: 4,
      spawn: { x: 0, z: 2.6 },
      anchors3d: { camera: { type: 'p3cctv', place: 'floor', x: 0, z: 3.0, y: 3.0, noCollide: true, marker: [0, 2.5, 0] },
        doors_left: { type: 'door', place: 'floor', x: -2.17, z: -2, ry: Math.PI / 2, w: 1.0, h: 2.2, noCollide: true },
        east_window: { type: 'window', place: 'wall', x: 0, y: 0.9, w: 1.4, h: 1.4, opts: { snow: true } },
        staff_stairs: { type: 'stairsDown', place: 'flat', x: 1.4, z: -12.6, w: 1.2, d: 1.2 },
        doors_right: { type: 'door', place: 'floor', x: 2.17, z: -2, ry: -Math.PI / 2, w: 1.0, h: 2.2, noCollide: true },
        floor: { type: 'none', place: 'flat', x: 0, z: -4 } },
      extra: function (g, set) {
        // 原版走廊：左右各两扇客房门（门上没有画房号，3D 版也不标）
        var dl = K.group(g, -2.17, 0, -8); dl.rotation.y = Math.PI / 2; B.door(dl, 1.0, 2.2, 0.1, set.P);
        var dr = K.group(g, 2.17, 0, -8); dr.rotation.y = -Math.PI / 2; B.door(dr, 1.0, 2.2, 0.1, set.P);
        for (var i = 0; i < 5; i++) { K.box(g, 0.4, 0.04, 0.4, K.glow('#ffe8c8', 0.9), 0, 2.96, 2 - i * 3.6); }
        // 东窗：外面的光（原作提示「东窗外面，就是雨棚」：雨棚下彩灯映出的红 / 绿）和雪
        var EW = set.anchors.east_window, z = set.zb + 0.14;
        var red = K.box(g, 1.3, 1.3, 0.02, K.glow('#e03838', 0.0), 0, 0.95, z), grn = K.box(g, 1.3, 1.3, 0.02, K.glow('#3ab050', 0.0), 0, 0.95, z);
        var dark = K.box(g, 1.3, 1.3, 0.02, K.mat('#0a0c12'), 0, 0.95, z - 0.01);
        var flakes = []; fallingSnowWindow(g, 0, 1.0, z + 0.02, 1.2, 1.2, flakes);
        var wash = K.box(g, 1.3, 1.3, 0.02, K.glow('#c4c8cc', 0.0), 0, 0.95, z + 0.04);   // 原文没写窗外状态的帧：被噪声冲淡，看不出
        var fl = K.box(g, 3.6, 0.01, 2.4, K.glow('#e03838', 0), 0, 0.01, set.zb + 1.4); fl.castShadow = false;
        set.p3 = { red: red, grn: grn, dark: dark, wash: wash, flakes: flakes, floorGlow: fl, mode: 'lights' };
        p3Window(set, 'lights', 0);
      },
      // 第四章监控录像：东窗按逐帧说明切换「红绿交替」与「漆黑 + 雪」
      rec: function (set, info) {
        var st = (DM.P3REC.games.ch4_g2 || {}).window || [];
        p3Window(set, st[info.idx] || 'lights', info.idx);
      } },

    // 客房（原站员宿舍；原版 key：#ffd8b0 / #3a3440）
    guest_room: { P: m(HOTEL, key('#ffd8b0', '#3a3440', { wall: '#d0c0a4', hemi: 0.58 })), W: 11,
      anchors3d: { door: { type: 'door', side: 'L', w: 1.0, h: 2.2 }, bed: { type: 'bed', place: 'floor', x: -2.6, z: -2.4, w: 2.0, d: 1.2 },
        pillow: { type: 'p3pillow', place: 'floor', x: -3.3, z: -2.4, y: 0.55, noCollide: true }, window: { type: 'window', place: 'wall', x: 0, y: 1.0, w: 2.0, h: 1.4, opts: { snow: true } },
        bag: { type: 'p3bag', place: 'floor', x: 0.6, z: 0.4, w: 0.6, h: 0.4 }, desk: { type: 'desk', place: 'floor', x: 2.4, z: -3.0, w: 1.6 },
        wardrobe: { type: 'wardrobe', side: 'R', w: 1.2, h: 2.0 } } },

    // 小卖部（原版 key：#ffe0c0 / #3e3842）
    kiosk: { P: m(HOTEL, key('#ffe0c0', '#3e3842', { wall: '#d4c8b0', hemi: 0.62 })), W: 10,
      anchors3d: { shelves: { type: 'shelf', place: 'floor', x: 0, w: 6.4, h: 1.6, opts: { items: 'jars' } }, window: { type: 'window', place: 'wall', x: -0.6, y: 1.8, w: 1.8, h: 0.8 },
        counter: { type: 'counter', place: 'floor', x: -0.4, z: 0.4, w: 4.4, d: 0.6 }, register: { type: 'p3register', place: 'floor', x: 1.0, z: 0.4, y: 1.06, noCollide: true },
        stool: { type: 'p3stool', place: 'floor', x: 3.4, z: 1.6, w: 0.4, h: 0.45 } } },

    // 调车场全景（从站舍二楼阳台俯瞰；原版 key：#e2e6f0 / #56607a）
    yard: { kind: 'outdoor', snow: true, P: m(SNOW, key('#e2e6f0', '#56607a')), W: 30, zb: -10, zf: 8, spawn: { x: 0, z: 6.4 },
      anchors3d: { roundhouse: { type: 'p3roundhouse', place: 'floor', x: -11, z: -5, w: 9, h: 5, d: 5, ry: 0.4 },
        warehouse: { type: 'p3warehouse', place: 'floor', x: -1.2, z: -8, w: 7, h: 4.4, d: 4 },
        turntable: { type: 'none', place: 'floor', x: -3, z: -1, noCollide: true, marker: [0, 0.4, 0] },
        signal_box: { type: 'hut', place: 'floor', x: 11.4, z: -9, w: 2.4, h: 3.2, d: 2.4 },
        maint_hut: { type: 'hut', place: 'floor', x: 6.6, z: -4, w: 3, h: 2.8, d: 2.4 },
        maint_car: { type: 'p3maintCar', place: 'floor', x: 10.6, z: 0, w: 6, h: 3, d: 2.4 },
        burn_barrel: { type: 'p3barrel', place: 'floor', x: 3.4, z: 2.2, w: 0.6, h: 0.9 },
        tracks: { type: 'none', place: 'flat', x: 0, z: 5 } },
      extra: function (g, set) {
        var tt = buildTurntable(g, set, { cx: -3, cz: -1 });
        set.colliders.push({ x0: -12, x1: 6, z0: -10, z1: 8, name: 'pit' });
        set.colliders.pop(); // 全景是俯瞰视角，坑本身不挡路，只挡坑口
        set.colliders.push({ x0: -12, x1: 6, z0: -10, z1: 8, name: 'pit' });
        set.bounds.z1 = set.zf - 0.4;
        var tr = K.group(g, 0, 0, 5); B.p3rails(tr, 60, 0, 2, set.P, { snow: true });
        var t2 = K.group(g, 10.6, 0, 0); B.p3rails(t2, 14, 0, 2, set.P, { snow: true });
        // 阳台栏杆（镜头所在）
        var rl = K.group(g, 0, 0, 7.6); B.railing(rl, 12, 1, 0.1, set.P);
        set.spawn = { x: 0, z: 6.8 }; set.bounds = { x0: -6, x1: 6, z0: 6.0, z1: 7.4 };
        trees(g, set, 9, -16, 60, 8); hills(g, set, -50);
      } },

    // 转车台（原版 key：#e2e6f0 / #56607a）。桥北端（+x）是操纵小屋；22:00 时桥为南北向，小屋的「前窗」（+z 一侧的长边）正对站舍阳台（+z 方向）
    turntable: { kind: 'outdoor', snow: true, P: m(SNOW, key('#e2e6f0', '#56607a')), W: 26, zb: -12, zf: 6, spawn: { x: -8, z: 4.6 },
      anchors3d: { roundhouse_door: { type: 'p3roundhouse', place: 'floor', x: -12.6, z: -6, w: 4, h: 5, d: 4, ry: 0.9 },
        lights: { type: 'none', place: 'floor', x: -4.4, z: -3, y: 2.4, noCollide: true, marker: [0, 2.6, 0] },
        bridge: { type: 'none', place: 'floor', x: 0, z: -3, noCollide: true, marker: [0, 0.6, 0] },
        cabin: { type: 'none', place: 'floor', x: 7.25, z: -3, noCollide: true, marker: [0, 2.0, 0] },
        cabin_window: { type: 'none', place: 'floor', x: 7.25, z: -1.75, y: 1.85, noCollide: true, marker: [0, 1.85, 0] },
        pit_edge: { type: 'none', place: 'floor', x: 0, z: 6.2, noCollide: true, marker: [0, 0.3, 0] },
        pin: { type: 'none', place: 'floor', x: -9.4, z: -3, noCollide: true, marker: [0, 0.4, 0] },
        pit: { type: 'none', place: 'flat', x: -3, z: 2.4 } },
      extra: function (g, set) {
        var tt = buildTurntable(g, set, { cx: 0, cz: -3 });
        set.p3 = tt;
        set.colliders.push({ x0: -9.2, x1: 9.2, z0: -12.2, z1: 6.2, name: 'pit' });
        set.bounds = { x0: -12, x1: 12, z0: -11.5, z1: 5.6 };
        // 坑口一圈可以走：把矩形碰撞体换成近似圆的几块
        set.colliders.pop();
        for (var i = 0; i < 12; i++) { var a = (i + 0.5) / 12 * Math.PI * 2, r = 9 * 0.78; set.colliders.push({ x0: Math.cos(a) * r - 2.4, x1: Math.cos(a) * r + 2.4, z0: -3 + Math.sin(a) * r - 2.4, z1: -3 + Math.sin(a) * r + 2.4, name: 'pit' }); }
        set.colliders.push({ x0: -4, x1: 4, z0: -7, z1: 1, name: 'pit' });
        var tr = K.group(g, -13, 0, -3); B.p3rails(tr, 8, 0, 2, set.P, { snow: true });
        var tr2 = K.group(g, 13, 0, -3); B.p3rails(tr2, 8, 0, 2, set.P, { snow: true });
        // 远处的信号所（一点灯光）与站舍二楼的阳台
        var sb = K.group(g, 6, 0, -26); B.hut(sb, 2.4, 3.2, 2.4, set.P, { snow: true }); K.box(g, 0.5, 0.3, 0.05, K.glow('#ffd080', 0.9), 6, 2.0, -24.78);
        var bal = K.group(g, 0, 0, 14); B.p3stationFront(bal, 16, 6.6, 4, set.P, {});
        trees(g, set, 8, -18, 60, 8); hills(g, set, -52);
      },
      // 第一章录像：彩灯一亮，桥带着小屋按时间码转动
      rec: function (set, info) { if (set.p3 && set.p3.bridge) set.p3.bridge.rotation.y = ttAngle(info.tc); } },

    // 操纵小屋（原版 key：#dfe4ee / #2c3040）。原版注释写「约 2×2 米的木造小屋」，剧本写「只有两米见方」；
    // 室内按原版画面的摆法（两扇窗在操纵台这面墙的两头、炉子在左、挂钩在右），宽缩到 2.6 米，让搜查镜头能看全。
    cabin: { P: m(SHED, key('#dfe4ee', '#2c3040', { wall: '#7a5a40' })), W: 2.6, H: 2.7, zb: -1.2, zf: 1.25, spawn: { x: 0, z: 0.7 }, depthSpread: 0.5,
      anchors3d: { window_l: { type: 'window', place: 'wall', x: -0.85, y: 1.5, w: 0.6, h: 0.7, opts: { snow: true } }, window_r: { type: 'window', place: 'wall', x: 0.85, y: 1.5, w: 0.6, h: 0.7, opts: { snow: true } },
        stove: { type: 'stove', place: 'floor', x: -1.0, z: -0.95, w: 0.4, h: 0.75, d: 0.4 }, kettle: { type: 'p3kettle', place: 'floor', x: -1.0, z: -0.95, y: 0.75, noCollide: true },
        console: { type: 'desk', place: 'floor', x: 0.05, z: -0.95, w: 1.2, d: 0.45 }, lever: { type: 'p3lever', place: 'floor', x: -0.25, z: -0.95, y: 0.78, noCollide: true },
        timer: { type: 'p3timer', place: 'wall', x: 0.3, y: 1.15 }, cup: { type: 'p3cup', place: 'floor', x: 0.35, z: -0.9, y: 0.78, noCollide: true },
        stool: { type: 'p3stool', place: 'floor', x: 0.05, z: -0.35, w: 0.4, h: 0.45 }, hook: { type: 'p3hook', place: 'wall', side: 'R', y: 1.7, z: -0.5 },
        crank_mount: { type: 'p3crankMount', place: 'floor', side: 'R', y: 1.0, z: 0.3, noCollide: true } } },

    // 扇形车库内部（原版 key：#c8d4ec / #2a2e3c）
    roundhouse: { P: m(SHED, key('#c8d4ec', '#2a2e3c', { wall: '#6a5a50', wallTex: 'brick', floor: '#3a3632', floorTex: 'stone', H: 6 })), W: 16, H: 6,
      anchors3d: { stall_doors: { type: 'none', place: 'wall', x: 0, y: 4.4 }, k12: { type: 'p3steam', place: 'floor', x: -1.4, z: -1.4, w: 6.4, h: 3, d: 2.2 },
        cab: { type: 'none', place: 'floor', x: 0.8, z: -1.4, y: 2.2, noCollide: true, marker: [0, 2.2, 0] }, tender: { type: 'p3tender', place: 'floor', x: 4.6, z: -1.4, w: 3.0, d: 2.2 },
        workbench: { type: 'desk', side: 'L', w: 1.8 }, pit: { type: 'p3pit', place: 'flat', x: 0.2, z: 1.6, w: 9, d: 1.0 } },
      extra: function (g, set) { var tr = K.group(g, 0, 0, -1.4); B.p3rails(tr, 16, 0, 2, set.P); for (var i = 0; i < 3; i++) { var w = K.box(g, 3.6, 2.4, 0.05, K.mat({ color: '#a8b0c0', transparent: true, opacity: 0.35 }), -5 + i * 5, 3.4, set.zb + 0.1); w.castShadow = false; } } },

    // 保线小屋（原版 key：#d8dcea / #2c2e3a）
    maint_hut: { P: m(SHED, key('#d8dcea', '#2c2e3a')), W: 10,
      anchors3d: { tools: { type: 'tools', side: 'L', w: 1.6, h: 1.4 }, window: { type: 'window', place: 'wall', x: -2.4, y: 1.4, w: 1.2, h: 0.8, opts: { snow: true } },
        shelf: { type: 'shelf', place: 'floor', x: 0.4, w: 2.2, h: 1.8, opts: { items: 'jars' } }, poison_can: { type: 'p3poison', place: 'floor', x: 0.6, z: -3.1, y: 1.3, noCollide: true },
        lanterns: { type: 'p3lanterns', place: 'wall', x: 3.0, y: 1.8, w: 1.2, h: 0.4 }, door: { type: 'door', side: 'R', w: 1.0, h: 2.2 }, floor: { type: 'none', place: 'flat' } } },

    // 保线车车厢（关押处；原版 key：#e0dcd8 / #2e2a36）
    maint_car: { P: m(SHED, key('#e0dcd8', '#2e2a36', { wall: '#5a4a3a' })), W: 9, H: 2.6, zb: -1.4, zf: 1.4, depthSpread: 1,
      anchors3d: { lamp: { type: 'hanginglamp', place: 'ceil', x: 0.3, z: 0 }, stove: { type: 'stove', place: 'floor', x: -3.6, z: -0.8, w: 0.6, h: 0.9, d: 0.5 },
        bars_window: { type: 'window', place: 'wall', x: -0.2, y: 1.1, w: 1.8, h: 0.8, opts: { snow: true, bars: true } }, bench: { type: 'bench', place: 'floor', x: 0.8, z: -0.9, w: 2.4 },
        door: { type: 'door', side: 'R', w: 0.9, h: 2.0 } },
      extra: function (g) { for (var i = 0; i < 6; i++) K.box(g, 0.03, 0.8, 0.03, K.mat({ color: '#2a2a2e', metal: 0.6 }), -1.0 + i * 0.32, 1.1, -1.32); } },

    // 货物仓库（剧组器材间；原版 key：#f0e8dc / #2c2e3c）
    warehouse: { P: m(SHED, key('#f0e8dc', '#2c2e3c', { wall: '#7a6a5e', wallTex: 'planks_v' })), W: 13,
      anchors3d: { cameras: { type: 'p3camera', place: 'floor', x: -4.4, z: -1.4, w: 0.8, h: 1.6 }, monitors: { type: 'p3monitors', place: 'floor', x: -0.6, z: -3.3, y: 0.78, w: 1.6, h: 0.9, noCollide: true },
        vhs_decks: { type: 'p3decks', place: 'floor', x: -0.6, z: -2.9, y: 0.78, w: 1.2, noCollide: true }, edit_desk: { type: 'desk', place: 'floor', x: -0.4, z: -3.0, w: 2.6 },
        trash: { type: 'p3trash', place: 'floor', x: 1.8, z: -1.4 }, printer: { type: 'p3printer', place: 'floor', x: 3.2, z: -3.0, y: 0.78, noCollide: true },
        cases: { type: 'p3cases', place: 'floor', x: 4.4, z: -1.6, w: 1.8, h: 0.6 } },
      extra: function (g, set) { var t = K.group(g, 3.2, 0, -3.0); B.table(t, 1.0, 0.78, 0.6, set.P); } },

    // 信号所内部（原版 key：#e0e4ee / #2a2e3e）
    signal_box: { P: m(SHED, key('#e0e4ee', '#2a2e3e', { wall: '#7a6250' })), W: 11,
      anchors3d: { lamp: { type: 'hanginglamp', place: 'ceil', x: -0.2 }, window: { type: 'window', place: 'wall', x: -0.2, y: 1.0, w: 4.4, h: 1.4, opts: { snow: true } },
        stove: { type: 'stove', place: 'floor', x: -4.2, z: -1.4, w: 0.6, h: 0.9 }, levers: { type: 'p3levers', place: 'floor', x: -0.2, z: -2.4, w: 3.6, h: 1.2, d: 0.5 },
        logbook: { type: 'p3logbook', place: 'floor', x: 1.6, z: -2.4, y: 0.3, noCollide: true }, phone: { type: 'phone', place: 'wall', x: 3.0, y: 1.4 },
        door: { type: 'door', side: 'R', w: 1.0, h: 2.2 } },
      extra: function (g) { K.box(g, 0.5, 0.3, 0.05, K.glow('#ffd080', 0.9), -0.6, 1.5, -3.96); } },

    // 海岸小路（原版 key：#e4e8f0 / #5a6478）
    cape_path: { kind: 'outdoor', snow: true, P: m(SNOW, key('#e4e8f0', '#5a6478')), W: 22,
      anchors3d: { fishing_shed: { type: 'hut', place: 'floor', x: -7.6, z: -2.6, w: 3.4, h: 2.6, d: 2.6, opts: { wall: '#5a5048' } },
        sea: { type: 'none', place: 'flat', x: 0, z: -6 }, lighthouse_far: { type: 'p3lighthouse', place: 'far', x: 8.6, z: -40, w: 2.4, h: 22 },
        path: { type: 'none', place: 'flat', x: 1, z: 3 }, beach: { type: 'none', place: 'flat', x: -5, z: 4.4 } },
      extra: function (g, set) {
        sea(g, set, -60, -1.2);
        K.box(g, 14, 0.2, 5, K.mat({ color: '#a8a088', tex: 'sand', rx: 6, ry: 2 }), -5, -0.55, 5.4).castShadow = false; // 涨潮会淹没的沙滩段
        set.colliders.push({ x0: -30, x1: 30, z0: -40, z1: -3.6 });
        var cl = K.group(g, 8, -1.2, -6); B.cliff(cl, 12, 3, 4, set.P, { color: '#5a5c64' });
      } },

    // 雾笛灯塔（塔下；原版 key：#e6eaf2 / #5a6478）。塔高 22 米
    lighthouse: { kind: 'outdoor', snow: true, P: m(SNOW, key('#e6eaf2', '#5a6478', { fog: [SN.haze, 22, 90] })), W: 22,
      anchors3d: { tower: { type: 'p3lighthouse', place: 'floor', x: -1.2, z: -6, w: 4, h: 22, d: 4 },
        gallery: { type: 'none', place: 'floor', x: -1.2, z: -6, y: 19, noCollide: true, marker: [0, 19.4, 2.4] },
        door: { type: 'none', place: 'floor', x: -1.2, z: -3.9, noCollide: true, marker: [0, 1.0, 0] },
        rocks: { type: 'rocks', place: 'floor', x: -4, z: -1.2, w: 3.6, h: 1.0 }, keeper_hut: { type: 'hut', place: 'floor', x: 6.6, z: -2.6, w: 4, h: 2.8, d: 3, opts: { snow: true } },
        path: { type: 'none', place: 'flat', x: -9, z: 4 } },
      extra: function (g, set) { sea(g, set, -70, -6); var cl = K.group(g, 0, -6, -12); B.cliff(cl, 40, 6, 6, set.P, { color: '#5a5c64' }); } },

    // 瞭望廊（原版 key：#e6eaf2 / #5a6478）：站在塔顶的环形走廊上
    lighthouse_top: { kind: 'outdoor', snow: true, ground: false, deck: [12, 3.6, 0.2, '#3a3a40', 'metal', 0, 1.2], P: m(SNOW, key('#e6eaf2', '#5a6478', { fog: [SN.haze, 14, 90] })), W: 12, zb: -0.6, zf: 3.2,
      spawn: { x: -2, z: 2.2 },
      anchors3d: { view: { type: 'none', place: 'floor', x: -4.6, z: 2.8, noCollide: true, marker: [0, 1.2, 0.4] },
        lamp: { type: 'p3lens', place: 'floor', x: 0, z: -0.4, w: 2.2, h: 2.4, d: 2.2 }, fog: { type: 'none', place: 'floor', x: 4.6, z: 2.8, noCollide: true, marker: [0, 1.2, 0.4] },
        railing: { type: 'railing', place: 'floor', x: 0, z: 3.0, w: 12, h: 1.0, noCollide: true }, floor: { type: 'none', place: 'flat', x: 0, z: 1.6 } },
      extra: function (g, set) {
        set.colliders.push({ x0: -30, x1: 30, z0: 2.95, z1: 40 });
        sea(g, set, -40, -22); K.box(g, 120, 0.2, 60, K.mat({ color: SN.base, tex: 'snow', rx: 20, ry: 10 }), 0, -22, 60).castShadow = false;
        for (var i = 0; i < 5; i++) { var f = K.sphere(g, 6 + i, K.glow('#d0d6e0', 0.18), 18 + i * 6, -10 + i, -20 - i * 8); f.material.depthWrite = false; }
      } },

    // 值守员小屋（原版 key：#d8e0ea / #30343e）
    keeper_hut: { P: m(SHED, key('#d8e0ea', '#30343e', { wall: '#8a7a64' })), W: 10,
      anchors3d: { shelf: { type: 'shelf', place: 'wall', x: -3.8, y: 1.4, w: 1.2, h: 0.8 }, window: { type: 'window', place: 'wall', x: -1.0, y: 1.0, w: 1.8, h: 1.2, opts: { snow: true } },
        stove: { type: 'stove', place: 'floor', x: -3.6, z: -1.2, w: 0.6, h: 0.9 }, desk: { type: 'desk', place: 'floor', x: 1.6, z: -2.6, w: 2.0 },
        phone: { type: 'phone', place: 'wall', x: 2.0, y: 1.4 }, door: { type: 'door', side: 'R', w: 1.0, h: 2.2 } },
      extra: function (g) { var t = K.group(g, -1.0, 2.0, -20); B.p3lighthouse(t, 3, 22, 3, {}); } },

    // 鸣岬·落石棚（原版 key：#e2e6ee / #525c70）
    rock_shed: { kind: 'outdoor', snow: true, P: m(SNOW, key('#e2e6ee', '#525c70')), W: 20,
      anchors3d: { sign: { type: 'p3sign', place: 'floor', x: -7.4, z: -1.2, w: 0.9, h: 0.5, opts: { text: '鸣岬', posts: 1.8 } },
        collapse: { type: 'p3rockshed', place: 'floor', x: 0, z: -6, w: 9, h: 5, d: 8 }, track: { type: 'none', place: 'flat', x: 0, z: 2.4 },
        cliff: { type: 'cliff', place: 'floor', x: 9.4, z: -3, w: 4, h: 10, d: 6 } },
      extra: function (g, set) { var tr = K.group(g, 0, 0, 0); B.p3rails(tr, 20, 0, 2, set.P, { alongZ: true, snow: true }); hills(g, set, -40); } },

    // 冰见洋果子店（原版 key：#d8e0ee / #2c2e3a；open：尾声，2006 年春的另一家店，明亮有阳光）
    shop: { P: m(HOTEL, key('#d8e0ee', '#2c2e3a', { wall: '#d8d0c0', hemi: 0.45, sunI: 0.35 })), W: 12,
      anchors3d: { oven: { type: 'p3oven', place: 'floor', side: 'L', w: 1.2, h: 1.6, d: 0.7, opts: { cold: true } }, showcase: { type: 'p3showcase', place: 'floor', x: -0.6, z: -1.2, w: 3.6 },
        dust_cake: { type: 'none', place: 'floor', x: -1.2, z: -1.2, y: 0.9, noCollide: true, marker: [0, 0.95, 0] }, counter: { type: 'counter', place: 'floor', x: -0.4, z: 0.6, w: 4.0, d: 0.6 },
        order_book: { type: 'p3orderBook', place: 'floor', x: -0.4, z: 0.6, y: 1.06, noCollide: true }, register: { type: 'p3register', place: 'floor', x: 1.2, z: 0.6, y: 1.06, noCollide: true },
        photo: { type: 'painting', place: 'wall', x: 3.0, y: 1.6, w: 0.8, h: 0.6 }, shutter: { type: 'p3shutter', side: 'R', place: 'wall', w: 2.0, h: 2.4, y: 0 } },
      variants: { open: { P: m(HOTEL, { wall: '#f4ece0', floor: '#a88a68', hemi: 0.9, hemiSky: '#fff8ec', sun: '#fff4e0', sunI: 1.1, windowSky: '#cfe4f4' }),
        anchors3d: { oven: { type: 'p3oven', place: 'floor', side: 'L', w: 1.2, h: 1.6, d: 0.7 }, showcase: { type: 'p3showcase', place: 'floor', x: -0.6, z: -1.2, w: 3.6, opts: { open: true } },
          shutter: { type: 'p3shutter', side: 'R', place: 'wall', w: 2.0, h: 2.4, y: 0, opts: { open: true } } } } } },

    // 墓地（东京，尾声；原版 key：#fff0d8 / #7a88a8）
    grave: { kind: 'outdoor', P: { floor: '#8a8478', floorTex: 'stone', bg: '#b8c4d4', fog: ['#c8d0dc', 20, 80], hemiSky: '#e8eef4', hemiGround: '#7a88a8', hemi: 0.95, sun: '#fff0d8', sunI: 0.9, stone: '#9a968c', path: '#a8a298' }, W: 18,
      anchors3d: { stone: { type: 'grave', place: 'floor', x: 0, z: -2.6, w: 1.6, h: 1.8, opts: { color: '#5a5a5e' }, label: '七濑家之墓', labelH: 0.14, labelColor: '#e8e4dc' },
        flowers: { type: 'p3flowers', place: 'floor', x: -0.5, z: -1.9, w: 0.3, h: 0.6, noCollide: true }, offering: { type: 'p3offering', place: 'floor', x: 0.3, z: -1.9, y: 0.2, noCollide: true },
        path: { type: 'none', place: 'flat', x: 0, z: 3 } },
      extra: function (g, set) { for (var i = 0; i < 6; i++) { var gr = K.group(g, -8 + i * 3.2 + (i > 2 ? 1.4 : -1.4) * 0, 0, -5 - (i % 2) * 1.6); if (Math.abs(-8 + i * 3.2) < 1.8) continue; B.grave(gr, 1.2, 1.4, 0.6, set.P, { color: '#7a7870' }); } trees(g, set, 6, -10, 30, 6); } }
  };
  // 派对的长条蛋糕（60 厘米的雾笛卷，最中间立着一只白色的砂糖夜枭——第二章录像的说明）
  B.p3cakeRoll = function (g, w, h, d, P) {
    box(g, 0.9, 0.03, 0.3, M('#c8b890'), 0, 0, 0);
    var roll = cyl(g, 0.06, 0.06, 0.6, M('#e8d8b8'), 0, 0.09, 0, 16); roll.rotation.z = Math.PI / 2; roll.position.y = 0.09;
    var owl = K.sphere(g, 0.035, M('#f8f6f2'), 0, 0.18, 0); owl.scale.y = 1.3;
  };

  // 走廊东窗的三种样子：lights 红绿交替 / dark 漆黑无雪 / snow 漆黑 + 雪花斜斜飘过
  function p3Window(set, mode, idx) {
    var p = set.p3; if (!p) return; p.mode = mode;
    var on = mode === 'lights', phase = (idx || 0) % 2;
    p.red.material.opacity = on ? (phase ? 0.25 : 0.75) : 0;
    p.grn.material.opacity = on ? (phase ? 0.75 : 0.25) : 0;
    p.floorGlow.material.color.set(phase ? '#3ab050' : '#e03838'); p.floorGlow.material.opacity = on ? 0.18 : 0;
    p.flakes.forEach(function (s) { s.visible = mode === 'snow'; });
    if (p.wash) p.wash.material.opacity = mode === 'washed' ? 0.9 : 0;
  }
  DM.P3Window = p3Window;

  // 第二章派对现场：遗照前的盘子什么时候放上蛋糕、什么时候多出一杯茶（照剧本念到哪一句）
  function progPast(test, inclusive) {
    var S = DM.State && DM.State.s, P = S && DM.Interp && DM.Interp.progs && DM.Interp.progs[S.prog];
    if (!S) return false;
    if (S.chapter !== 'ch2') return DM.GAME.chapters.indexOf(S.chapter) > DM.GAME.chapters.indexOf('ch2');
    if (!P) return false;
    for (var i = 0; i < P.ops.length; i++) if (test(P.ops[i])) return inclusive ? (S.ip || 0) >= i : (S.ip || 0) > i;
    return false;
  }
  function p3ShrineState(set) {
    var sh = set.p3shrine; if (!sh) return;
    // 蛋糕：念过「放在鹤见遗照前那只空盘子里」这一句之后
    sh.slice.visible = progPast(function (o) { return o.text && o.text.indexOf('放在鹤见遗照前那只空盘子里') >= 0; });
    // 热茶：剧本只在搜查（@explore ch2_inv）里写到「旁边，有人放了一小杯热茶」，没写谁、何时放的，所以从搜查开始才摆出来
    sh.tea.visible = progPast(function (o) { return o.op === 'cmd' && o.cmd === 'explore' && o.args && o.args[0] === 'ch2_inv'; }, true);
  }
  var shrineTick = false;
  function watchShrine() {
    if (shrineTick || !DM.Render || !DM.Render.addTicker) return; shrineTick = true;
    DM.Render.addTicker(function () { var st = DM.Render.set && DM.Render.set(); if (st && st.p3shrine) p3ShrineState(st); });
  }

  // 变体：未写 anchors3d 的变体沿用原场景的修正；只写了部分锚点的变体与原场景的修正合并
  Object.keys(DM.SETS3D).forEach(function (k) {
    var s = DM.SETS3D[k];
    if (s.variants) Object.keys(s.variants).forEach(function (v) {
      var vv = s.variants[v];
      if (vv.anchors3d === null) delete vv.anchors3d;
      else if (vv.anchors3d && s.anchors3d) vv.anchors3d = m(s.anchors3d, vv.anchors3d);
    });
  });

  // ================= 录像逐帧：机位与逐帧画面状态 =================
  // 机位按「背景:变体」找；逐帧状态只写原作说明里写明的东西（暗、噪声、监视器色调、东窗）。
  DM.P3REC = {
    cams: {
      // 餐厅：剧组的摄像机在长桌一侧，能拍到长桌、拱形大窗和门口
      dining: { pos: [5.6, 1.7, 4.2], look: [-1.2, 1.3, -2.2], fov: 52 },
      'dining:party': { pos: [4.8, 1.6, 3.6], look: [0.2, 1.0, 0.4], fov: 46 },
      // 转车台：从站舍二楼阳台俯拍
      turntable: { pos: [0, 6.0, 13.0], look: [4.0, 1.2, -3], fov: 38 },
      // 走廊：天花板的监控摄像头，朝东
      corridor: { pos: [0, 2.8, 3.0], look: [0, 1.0, -14], fov: 60 },
      // 1997 年的月台：远端
      'platform:past': { pos: [-4.0, 1.7, 4.4], look: [7.0, 1.0, 2.0], fov: 46 },
      // 第五章另一段：从转车台坑边望过去的月台远端（镜头在轨道另一侧，低处）
      tt_side: { pos: [4.0, 0.2, 14.0], look: [6.6, 0.4, 3.0], fov: 44 }
    },
    games: {
      prologue_g2: { frames: { 4: { tint: null } } },
      ch1_g2: {},
      ch2_g2: {},
      // 东窗：0–1 红绿交替；2 噪声后变暗（窗外什么也没有飘过之后变暗——原文只说画面变暗，窗的样子没写，保持红绿交替但整体变暗）；
      // 3–5 漆黑 + 雪；6 噪声后红绿重新出现；7 红绿交替
      // 窗外状态逐帧照原文：0「东窗刚刚亮起红、绿两色的光」1「红光和绿光一明一灭…什么也没有飘过」2 原文没写（只写「画面看上去比刚才暗了一点」）
      // 3–5「东窗漆黑…雪花」6「东窗上忽然重新映出了红、绿两色的光」7「东窗红绿交替」
      ch4_g2: { window: ['lights', 'lights', 'washed', 'snow', 'snow', 'snow', 'lights', 'lights'], frames: { 2: { expo: 0.8 } } },
      ch5_g8: { frames: { 2: { fov: 30 }, 5: { fill: '#000' } } },
      ch5_g11: { cam: 'tt_side', frames: { 6: { fill: '#ffffff' } } }
    }
  };
})();

/* 「移动」时打开的雾笛半岛沙盘（雪地） */
(function () {
  var DM = window.DM;
  DM.MAP3D = {
    snow: true,
    palette: { sea: '#4a5a6c', land: '#dfe4ee', landTex: 'snow', cliff: '#5a5c64', bg: '#2a3240' },
    models: { station: 'mansion', platform: 'bridge', yard: 'hall', signal: 'hut', front: 'hut', coast: 'beach', lighthouse: 'tower', rockshed: 'rocks', elsewhere: 'trees' },
    extra: function (g, K, PR) {
      // 单线铁路：从落石棚（西）经站舍到调车场
      var A = DM.AREAS, P = function (k) { var m = A[k].map; return [(m[0] / 480 - 0.5) * 20, (m[1] / 270 - 0.5) * 11.25]; };
      var path = ['rockshed', 'front', 'station', 'platform', 'yard'].map(P), rm = K.mat('#6a5a50');
      for (var i = 0; i < path.length - 1; i++) {
        var a = path[i], b = path[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
        var r = K.box(g, L, 0.06, 0.16, rm, (a[0] + b[0]) / 2, 0.3, (a[1] + b[1]) / 2); r.rotation.y = -Math.atan2(dz, dx);
      }
    }
  };
})();
