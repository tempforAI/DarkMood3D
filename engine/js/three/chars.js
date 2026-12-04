/* 程序化 3D 角色：由 DM.CHARS[id].visual 的关键字（发型 / 服装 / 配饰）拼出人物模型。
 * voxel 画风：直角方块 + 16×16 像素脸；hd 画风：圆角体块 + 128×128 手绘脸。
 * 表情 = 脸部贴图 + 身体姿势（手臂、头部、身体前后倾）；说话时嘴会开合，平时会眨眼、呼吸。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3;
  var C3 = DM.Char3D = {};

  function has(s, w) { return (s || '').indexOf(w) >= 0; }
  function any(s, list) { for (var i = 0; i < list.length; i++) if (has(s, list[i])) return true; return false; }
  function vis(id) {
    var c = DM.CHARS[id] || {};
    var v = c.visual || {};
    var o = {};
    for (var k in v) o[k] = v[k];
    o.height = c.height || 165;
    o.color = c.color || '#cccccc';
    o.acc = (v.accessory || '') + ',' + (v.outfit || '');
    return o;
  }

  // ======================================================
  // 脸部贴图
  // ======================================================
  var faceCache = {};
  function faceCanvas(id, expr, mouth, blink) {
    var key = id + ':' + expr + ':' + (mouth ? 1 : 0) + (blink ? 1 : 0);
    if (faceCache[key]) return faceCache[key];
    var v = vis(id), vox = K.voxel();
    var n = vox ? 16 : 128, u = n / 16;
    var c = document.createElement('canvas'); c.width = c.height = n;
    var g = c.getContext('2d');
    var skin = v.skin || '#e8c8a8', hair = v.hairColor || '#222', eyeC = v.eyeColor || '#333';
    var masked = v.eyes === 'mask';
    function R(x, y, w, h, col) { g.fillStyle = col; g.fillRect(Math.round(x * u), Math.round(y * u), Math.ceil(w * u), Math.ceil(h * u)); }
    function E(x, y, rx, ry, col) { g.fillStyle = col; g.beginPath(); g.ellipse(x * u, y * u, rx * u, ry * u, 0, 0, Math.PI * 2); g.fill(); }
    function L(pts, col, w) {
      g.strokeStyle = col; g.lineWidth = (w || 0.6) * u; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
      for (var i = 0; i < pts.length; i += 2) { if (i) g.lineTo(pts[i] * u, pts[i + 1] * u); else g.moveTo(pts[i] * u, pts[i + 1] * u); }
      g.stroke();
    }
    if (masked) {
      // 面具：判官（乌鸦面具）/ 白蛾（白色蛾面）
      var white = has(v.accessory, 'moth');
      R(0, 0, 16, 16, white ? '#ecebf2' : '#0c0b10');
      if (white) {
        R(2, 5, 5, 3, '#c8c6d6'); R(9, 5, 5, 3, '#c8c6d6');
        R(3, 6, 3, 1, '#1a1020'); R(10, 6, 3, 1, '#1a1020');
        R(7, 9, 2, 5, '#d8d6e4');
      } else {
        R(2, 5, 4, 2, '#3a0008'); R(10, 5, 4, 2, '#3a0008');
        R(3, 5, 2, 1, '#ff2030'); R(11, 5, 2, 1, '#ff2030');
      }
      return (faceCache[key] = c);
    }
    R(0, 0, 16, 16, skin);
    var dark = expr === 'dark';
    // 下巴阴影（hd）
    if (!vox) { var gr = g.createLinearGradient(0, n * 0.75, 0, n); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(60,20,20,0.18)'); g.fillStyle = gr; g.fillRect(0, 0, n, n); }
    var hs = v.hair || '';
    // 刘海
    if (!any(hs, ['bald', 'buzz', 'cropped', 'slicked', 'hood', 'swept', 'grey_slick', 'tied_back'])) {
      if (any(hs, ['hime', 'bowl', 'bob'])) { R(0, 0, 16, 4, hair); if (has(hs, 'bob_asym')) R(10, 4, 6, 1, hair); }
      else if (any(hs, ['messy', 'shaggy', 'unkempt', 'boyish', 'thin_grey'])) { R(0, 0, 16, 3, hair); R(2, 3, 2, 1, hair); R(6, 3, 3, 1, hair); R(11, 3, 2, 1, hair); }
      else if (any(hs, ['side_part', 'side_bangs'])) { R(0, 0, 16, 2, hair); R(0, 2, 9, 2, hair); }
      else R(0, 0, 16, 2.5, hair);
    } else if (any(hs, ['slicked', 'swept', 'grey_slick', 'tied_back'])) R(0, 0, 16, 1.2, hair);
    else if (any(hs, ['buzz', 'cropped'])) R(0, 0, 16, 0.8, hair);
    // 眉
    var bc = vox ? K.shade(hair, -0.15) : K.shade(hair, -0.1);
    if (has(hs, 'bald') || has(hs, 'white')) bc = '#9a9690';
    var by = expr === 'surprise' || expr === 'shock' ? 4 : 5;
    if (expr === 'angry' || expr === 'dark') { R(3, by, 2, 1, bc); R(5, by + 1, 1, 1, bc); R(11, by, 2, 1, bc); R(10, by + 1, 1, 1, bc); }
    else if (expr === 'sad' || expr === 'think') { R(3, by + 1, 1, 1, bc); R(4, by, 2, 1, bc); R(10, by, 2, 1, bc); R(12, by + 1, 1, 1, bc); }
    else { R(3, by, 3, 1, bc); R(10, by, 3, 1, bc); }
    // 眼
    var ey = 7, es = v.eyes || '';
    var big = any(es, ['big', 'round', 'curious', 'wide']), narrow = any(es, ['narrow', 'squint', 'half', 'lazy', 'sunken', 'downcast', 'bleary']);
    var closedEye = blink || (expr === 'smile' && any(es, ['smiling', 'jolly', 'kind', 'gentle', 'warm']));
    function eye(x, flip) {
      if (closedEye) { L(flip ? [x, ey + 1.2, x + 1, ey + 0.4, x + 2, ey + 1.2] : [x, ey + 1.2, x + 1, ey + 0.4, x + 2, ey + 1.2], K.shade(eyeC, -0.4), 0.7); if (vox) { R(x, ey + 1, 2, 1, '#2a1a1a'); } return; }
      var h = narrow ? 1 : big ? 2.5 : 2;
      if (expr === 'surprise' || expr === 'shock') h = Math.max(h, 2.5);
      if (vox) {
        R(x, ey, 2, h, '#fbf8f4'); R(x + (flip ? 0 : 1), ey, 1, h, eyeC);
        if (expr === 'shock') R(x + (flip ? 0 : 1), ey + 1, 1, 1, '#fbf8f4');
        R(x, ey - 0.0, 2, 0.5, '#1a1214');
      } else {
        E(x + 1, ey + h / 2, 1.15, h / 2 + 0.15, '#fbf8f4');
        E(x + 1 + (flip ? -0.15 : 0.15), ey + h / 2 + 0.1, 0.75, Math.min(h / 2, 1.05), eyeC);
        E(x + 1 + (flip ? -0.15 : 0.15), ey + h / 2 + 0.1, 0.38, Math.min(h / 2, 0.6), K.shade(eyeC, -0.5));
        if (expr !== 'dark') E(x + 0.6, ey + h / 2 - 0.35, 0.28, 0.28, '#ffffff');
        L([x - 0.2, ey + 0.05, x + 1, ey - 0.25, x + 2.2, ey + 0.1], '#1a1214', 0.55);
      }
    }
    eye(3.5, false); eye(10.5, true);
    if (any(es, ['glasses']) || any(v.accessory, ['glasses'])) {
      var gc = has(v.accessory, 'reading') ? '#6a5030' : '#3a3a44';
      if (vox) { R(3, 6, 4, 0.6, gc); R(3, 9.5, 4, 0.6, gc); R(9, 6, 4, 0.6, gc); R(9, 9.5, 4, 0.6, gc); R(7, 7, 2, 0.6, gc); R(2.5, 6, 0.6, 4, gc); R(13, 6, 0.6, 4, gc); }
      else { g.strokeStyle = gc; g.lineWidth = 0.45 * u; g.strokeRect(2.6 * u, 6 * u, 4.2 * u, 3.6 * u); g.strokeRect(9.2 * u, 6 * u, 4.2 * u, 3.6 * u); L([6.8, 7.4, 9.2, 7.4], gc, 0.4); }
    }
    // 腮红 / 鼻
    if (expr === 'smile' || has(es, 'jolly') || has(v.accessory, 'red_nose') || has(v.accessory, 'flushed')) {
      var bl = 'rgba(230,110,120,' + (vox ? 0.55 : 0.35) + ')'; R(2, 10, 2, 1, bl); R(12, 10, 2, 1, bl);
    }
    if (has(v.accessory, 'red_nose')) R(7, 9.5, 2, 1, '#d06060');
    else if (!vox) L([8.2, 9.2, 7.8, 10.4], 'rgba(120,60,50,0.35)', 0.4);
    if (has(v.accessory, 'frostbite')) { R(2, 10, 2, 1, '#b8a0b0'); R(12, 10, 2, 1, '#b8a0b0'); }
    if (has(v.accessory, 'scar_brow')) R(11, 4, 1, 2, '#b07060');
    // 胡须
    var beardC = has(v.accessory, 'white') || has(v.accessory, 'beard_white') || has(v.hair, 'white') ? '#d8d6d0' : K.shade(hair, 0.05);
    if (any(v.accessory, ['stubble'])) { for (var sx = 4; sx < 12; sx += vox ? 2 : 1) R(sx, 12.5, vox ? 1 : 0.5, 2.5, 'rgba(40,30,30,0.35)'); }
    if (any(v.accessory + hs, ['beard', 'full_beard'])) R(3, 11.5, 10, 4.5, beardC);
    if (has(v.accessory, 'mustache')) R(5, 10.6, 6, 1, beardC);
    // 嘴
    var mc = '#7a2a30', mx = 8, my = 12.2;
    if (any(v.accessory + hs, ['beard', 'full_beard'])) my = 12.2;
    if (mouth && expr !== 'dark') {
      if (vox) { R(mx - 1.5, my - 0.5, 3, 2, '#4a1418'); R(mx - 1, my + 0.8, 2, 0.7, '#c05060'); }
      else { E(mx, my + 0.4, 1.4, 1.0, '#4a1418'); E(mx, my + 0.9, 0.8, 0.4, '#c05060'); }
    } else if (expr === 'smile') { if (vox) { R(mx - 2, my, 4, 1, mc); R(mx - 3, my - 1, 1, 1, mc); R(mx + 2, my - 1, 1, 1, mc); } else L([mx - 2.4, my - 0.6, mx, my + 0.8, mx + 2.4, my - 0.6], mc, 0.6); }
    else if (expr === 'sad') { if (vox) { R(mx - 2, my, 4, 1, mc); R(mx - 3, my + 1, 1, 1, mc); R(mx + 2, my + 1, 1, 1, mc); } else L([mx - 2, my + 0.9, mx, my, mx + 2, my + 0.9], mc, 0.6); }
    else if (expr === 'angry') { R(mx - 2, my - 0.5, 4, 1.6, '#3a1014'); R(mx - 2, my - 0.5, 4, 0.5, '#f0ece8'); }
    else if (expr === 'surprise') { if (vox) R(mx - 1, my - 0.5, 2, 2, '#4a1418'); else E(mx, my + 0.3, 0.9, 1.1, '#4a1418'); }
    else if (expr === 'shock') { if (vox) R(mx - 1.5, my - 1, 3, 3, '#3a0c10'); else E(mx, my + 0.3, 1.3, 1.6, '#3a0c10'); }
    else if (expr === 'think') { R(mx, my, 2.5, 0.8, mc); }
    else R(mx - 1.5, my, 3, vox ? 1 : 0.6, mc);
    // 阴沉：上半张脸罩阴影
    if (dark) { var dg = g.createLinearGradient(0, 0, 0, n * 0.75); dg.addColorStop(0, 'rgba(10,0,20,0.75)'); dg.addColorStop(1, 'rgba(10,0,20,0)'); g.fillStyle = dg; g.fillRect(0, 0, n, n); }
    return (faceCache[key] = c);
  }
  var faceTexCache = {};
  function faceTex(id, expr, mouth, blink) {
    var key = id + ':' + expr + ':' + (mouth ? 1 : 0) + (blink ? 1 : 0);
    var t = faceTexCache[key];
    if (t) return t;
    t = new THREE.CanvasTexture(faceCanvas(id, expr, mouth, blink));
    t.colorSpace = THREE.SRGBColorSpace;
    if (K.voxel()) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; }
    return (faceTexCache[key] = t);
  }
  C3.faceCanvas = faceCanvas;

  // ======================================================
  // 姿势
  // ======================================================
  // 每个姿势：左右手臂（x 前举角度、z 外展角度）、头（俯仰 / 侧倾）、身体前倾
  var POSES = {
    normal:   { la: [0.05, 0.08], ra: [0.05, -0.08], head: [0, 0], lean: 0 },
    smile:    { la: [0.05, 0.1], ra: [0.05, -0.1], head: [-0.05, 0.12], lean: 0 },
    sad:      { la: [0.25, 0.02], ra: [0.25, -0.02], head: [0.32, 0], lean: 0.06 },
    angry:    { la: [0.1, 0.18], ra: [1.35, -0.12], head: [0.05, 0], lean: 0.12 },
    surprise: { la: [0.6, 0.45], ra: [0.6, -0.45], head: [-0.15, 0], lean: -0.08 },
    think:    { la: [1.0, -0.35], ra: [2.05, 0.5], head: [0.12, -0.15], lean: 0.02 },
    shock:    { la: [2.3, 0.6], ra: [2.3, -0.6], head: [-0.2, 0], lean: -0.15 },
    dark:     { la: [0, 0.04], ra: [0, -0.04], head: [0.3, 0], lean: 0.04 },
    point:    { la: [0.1, 0.1], ra: [1.5, -0.05], head: [0, 0], lean: 0.08 },
    sit:      { la: [0.9, 0.12], ra: [0.9, -0.12], head: [0.05, 0], lean: 0.05 }
  };
  C3.POSES = POSES;

  // ======================================================
  // 构建
  // ======================================================
  var actorCache = {};
  C3.get = function (id) { return actorCache[id] || (actorCache[id] = build(id)); };
  C3.build = build;

  function build(id) {
    var v = vis(id), vox = K.voxel();
    var Hm = Math.max(1.2, (v.height || 165) / 100);
    if (!v.height) Hm = 1.95;   // 判官 / 白蛾：比所有人都高
    var s = Hm / 1.7;
    var child = Hm < 1.52;
    var hk = child ? 1.12 : 1;  // 孩子的头大一些
    var rd = vox ? 0 : 1.8;     // 圆角程度（体素 0：直角；高清：圆润）
    var acc = v.acc || '', hs = v.hair || '', of = v.outfit || '';
    var skin = v.skin || '#e8c8a8', hairC = v.hairColor || '#222', clothC = v.outfitColor || '#555', innerC = v.inner || '#ddd';
    function M(c, o) { o = o || {}; o.color = c; return K.mat(o); }
    var mSkin = M(skin), mHair = M(hairC, { rough: 0.6 }), mCloth = M(clothC, { tex: vox ? null : 'fabric', rx: 1, ry: 1 }), mInner = M(innerC);
    var pantsC = any(of, ['white_suit']) ? '#e4e4e4' : any(of, ['suit', 'tailcoat', 'butler', 'gakuran']) ? K.shade(clothC, -0.1) : any(of, ['labcoat', 'chef']) ? '#3a3a44' : any(of, ['work', 'hunting', 'mompe', 'quilted']) ? K.shade(clothC, -0.25) : '#2c2c36';
    var mPants = M(pantsC), mShoe = M(any(of, ['white_suit']) ? '#d8d0c8' : '#1c1a1e');

    var root = new THREE.Group(); root.name = 'actor:' + id;
    var body = K.group(root);                 // 整体（前后倾）
    var legH = 0.8 * s, torsoH = 0.54 * s, torsoW = 0.4 * s * (child ? 0.95 : 1), torsoD = 0.22 * s;
    var big = any(acc, ['round_face', 'chef']) ? 1.12 : 1;
    // 腿
    var legs = [];
    [-1, 1].forEach(function (side) {
      var pivot = K.group(body, side * 0.085 * s, legH, 0);
      var lm = any(of, ['shorts']) ? mSkin : mPants;
      if (any(of, ['shorts'])) K.part(pivot, 0.13 * s, legH * 0.3, 0.14 * s, mPants, 0, -legH * 0.3, 0, 0.03 * rd);
      K.part(pivot, 0.12 * s, legH * (any(of, ['shorts']) ? 0.62 : 0.92), 0.14 * s, lm, 0, -legH * 0.92, 0, 0.03 * rd);
      K.part(pivot, 0.13 * s, 0.08 * s, 0.2 * s, mShoe, 0, -legH, 0.03 * s, 0.03 * rd);
      legs.push(pivot);
    });
    // 躯干
    var torso = K.group(body, 0, legH, 0);
    K.part(torso, torsoW * big, torsoH, torsoD * big, mCloth, 0, 0, 0, 0.06 * rd);
    // 衣着细节
    var front = torsoD * big / 2 + 0.002;
    var openFront = any(of, ['coat', 'jacket', 'trench', 'suit', 'cardigan', 'labcoat', 'tailcoat', 'blazer', 'haori', 'overcoat', 'peacoat', 'duffle', 'butler', 'vest']) && !any(of, ['_kimono', 'kimono_', 'dotera']);
    if (openFront) {
      K.box(torso, torsoW * 0.32, torsoH * 0.96, 0.01, mInner, 0, 0.0, front);
      if (any(of, ['suit_tie', 'suit_vest', 'butler', 'white_suit', 'tailcoat', 'dark_suit', 'police'])) {
        K.box(torso, 0.04 * s, torsoH * 0.55, 0.012, M(any(of, ['white_suit']) ? innerC : any(of, ['butler']) ? '#101010' : '#7a1a24'), 0, torsoH * 0.38, front + 0.004);
      }
    }
    if (any(of, ['sailor'])) { K.box(torso, torsoW * 1.02, 0.08 * s, torsoD * 1.08, mInner, 0, torsoH - 0.08 * s, 0); K.box(torso, 0.08 * s, 0.1 * s, 0.01, M('#8a2a3a'), 0, torsoH * 0.72, front + 0.004); }
    if (any(of, ['chef', 'apron', 'kappogi']) || any(acc, ['apron'])) K.box(torso, torsoW * 0.8, torsoH * 0.9, 0.01, M(any(acc, ['checkered']) ? '#c8c0b0' : '#f4f2ee'), 0, 0, front + 0.002);
    if (any(acc + of, ['obi'])) K.box(torso, torsoW * 1.02, 0.1 * s, torsoD * 1.06, M(any(acc, ['gold_obi']) ? '#c9a24a' : K.shade(clothC, -0.3)), 0, 0.06 * s, 0);
    if (any(of, ['kimono', 'hakama', 'kosode', 'dotera', 'hanten', 'tanzen', 'gakuran', 'cape'])) {
      // 和服交领：V 字内衬
      K.box(torso, 0.06 * s, torsoH * 0.4, 0.012, mInner, -0.03 * s, torsoH * 0.6, front, 0); K.box(torso, 0.06 * s, torsoH * 0.4, 0.012, mInner, 0.03 * s, torsoH * 0.6, front, 0);
    }
    if (any(acc, ['pearl_necklace'])) K.box(torso, torsoW * 0.5, 0.025 * s, 0.012, M('#f6f2ea'), 0, torsoH * 0.86, front + 0.006);
    if (any(acc, ['badge', 'police_badge', 'nurse_watch'])) K.box(torso, 0.05 * s, 0.05 * s, 0.012, M('#d8b850'), -torsoW * 0.25, torsoH * 0.7, front + 0.006);
    if (any(acc, ['gold_watch']) && !any(of, ['overcoat'])) K.box(torso, 0.04 * s, 0.03 * s, 0.012, M('#d8b850'), torsoW * 0.18, torsoH * 0.55, front + 0.006);
    if (any(acc, ['sequins'])) for (var q = 0; q < 6; q++) K.box(torso, 0.02 * s, 0.02 * s, 0.01, K.glow('#e8c0ff'), (q % 3 - 1) * 0.09 * s, torsoH * (0.3 + 0.15 * Math.floor(q / 3)), front + 0.006);
    if (any(acc, ['paint_stains'])) [[-0.1, 0.3, '#d04040'], [0.08, 0.45, '#3a7ad0'], [0.02, 0.2, '#e0c040']].forEach(function (p) { K.box(torso, 0.04 * s, 0.03 * s, 0.01, M(p[2]), p[0] * s, torsoH * p[1], front + 0.006); });
    // 围巾 / 衣领
    var scarf = any(acc, ['scarf', 'muffler', 'towel_neck', 'fur_collar']) || any(of, ['scarf', 'muffler', 'fur_collar']);
    if (scarf) {
      var scC = any(acc + of, ['red_muffler']) ? '#b0303a' : any(acc + of, ['grey_knit']) ? '#7a7a82' : any(acc + of, ['brown_muffler', 'long_muffler']) ? '#7a5a3a' : any(acc, ['towel']) ? '#f0eee8' : any(of, ['fur_collar']) ? '#8a7050' : '#8a7a68';
      K.part(torso, torsoW * 0.82, 0.09 * s, torsoD * 1.25, M(scC), 0, torsoH - 0.06 * s, 0, 0.03 * rd);
      if (!any(acc, ['towel', 'fur'])) K.box(torso, 0.07 * s, 0.24 * s, 0.03 * s, M(scC), torsoW * 0.18, torsoH - 0.3 * s, front + 0.01);
    }
    if (any(acc, ['turtleneck']) && !scarf) K.part(torso, 0.16 * s, 0.07 * s, 0.14 * s, M(any(acc, ['navy']) ? '#2a3550' : '#f0ece4'), 0, torsoH, 0, 0.02 * rd);
    // 下摆（大衣 / 裙 / 和服 / 斗篷）
    var hemTo = null, hemW = torsoW * 1.06, hemC = clothC;
    if (any(of, ['dress', 'kimono', 'robe', 'cloak', 'hakama', 'kosode', 'cape', 'smock'])) hemTo = 0.12 * s;
    else if (any(of, ['labcoat', 'trench', 'overcoat', 'long_wool', 'peacoat', 'duffle', 'coat', 'dotera', 'hanten', 'tanzen', 'haori'])) hemTo = 0.42 * s;
    else if (any(of, ['sailor', 'school_blazer'])) { hemTo = 0.5 * s; hemC = any(of, ['sailor']) ? '#2a2c40' : '#3a3a5a'; }
    else if (any(of, ['tailcoat'])) hemTo = 0.55 * s;
    if (any(of, ['hakama'])) hemC = innerC;
    if (any(of, ['mompe'])) hemTo = null;
    if (hemTo !== null) {
      var hem = K.part(body, hemW * (hemTo < 0.2 * s ? 1.08 : 1), legH - hemTo + 0.02, torsoD * 1.15, M(hemC, { tex: vox ? null : 'fabric' }), 0, hemTo, any(of, ['tailcoat']) ? -0.03 * s : 0, 0.05 * rd);
      if (any(of, ['tailcoat'])) hem.scale.z *= 0.4;
    }
    if (any(acc, ['straw_mino', 'straw_cape'])) K.part(torso, torsoW * 1.3, torsoH * 0.8, torsoD * 1.5, M('#a8904a', { tex: 'roof', rx: 1, ry: 2 }), 0, torsoH * 0.2, 0, 0.04 * rd);
    if (any(of, ['cloak', 'cape']) || any(acc, ['crow_mask'])) K.part(torso, torsoW * 1.35, torsoH * 1.02, torsoD * 1.35, M(any(acc, ['crow_mask']) ? '#0a0a10' : any(of, ['white']) ? '#f0f0f4' : clothC), 0, -0.02, -0.01, 0.06 * rd);
    // 手臂（以肩为轴）
    var arms = [], hands = [];
    var armC = any(of, ['tshirt', 'summer_dress']) ? mSkin : mCloth;
    var gloveC = any(acc, ['white_glove', 'white_gloves']) ? M('#f8f8f8') : any(acc, ['leather_gloves', 'knit_gloves', 'grey_knitted']) ? M('#3a3434') : mSkin;
    [-1, 1].forEach(function (side) {
      var sh = K.group(torso, side * (torsoW * big / 2 + 0.055 * s), torsoH - 0.05 * s, 0);
      var aw = (any(of, ['coat', 'jacket', 'kimono', 'dotera', 'hanten', 'cloak']) ? 0.12 : 0.1) * s;
      K.part(sh, aw, 0.52 * s, aw, armC, 0, -0.52 * s, 0, 0.03 * rd);
      var handOnly = any(acc, ['white_glove_right_hand_only']) ? (side > 0 ? M('#f8f8f8') : mSkin) : gloveC;
      var hand = K.part(sh, aw * 0.85, 0.1 * s, aw * 0.85, handOnly, 0, -0.62 * s, 0, 0.03 * rd);
      arms.push(sh); hands.push(hand);
    });
    // 脖子与头
    var neck = K.group(torso, 0, torsoH, 0);
    K.box(neck, 0.1 * s, 0.05 * s, 0.1 * s, mSkin, 0, 0, 0);
    var head = K.group(neck, 0, 0.04 * s, 0);
    var hw = 0.27 * s * hk, hh = 0.3 * s * hk, hd = 0.27 * s * hk;
    var headMesh = K.part(head, hw, hh, hd, mSkin, 0, 0, 0, 0.05 * rd);
    var faceMat = new THREE.MeshLambertMaterial({ map: faceTex(id, 'normal', false, false), transparent: false });
    faceMat._own = true;
    var face = new THREE.Mesh(new THREE.PlaneGeometry(hw * (vox ? 1 : 0.92), hh * (vox ? 1 : 0.92)), faceMat);
    face.position.set(0, hh / 2, hd / 2 + (vox ? 0.002 : 0.004));
    head.add(face);
    buildHair(head, hw, hh, hd, s, hs, mHair, hairC, acc, rd, torsoH);
    buildHeadwear(head, hw, hh, hd, s, acc, hs, rd);
    buildProps(root, torso, arms, s, acc, of, rd, torsoW, torsoD, torsoH, legH);

    root.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
    var actor = {
      id: id, root: root, body: body, torso: torso, head: head, neck: neck, legs: legs, arms: arms, face: face,
      height: Hm, legH: legH, eye: legH + torsoH + 0.04 * s + hh * 0.55,
      expr: 'normal', pose: 'normal', talking: false, walk: 0, phase: 0,
      cur: { la: [0.05, 0.08], ra: [0.05, -0.08], head: [0, 0], lean: 0 },
      blinkT: 2 + Math.random() * 3, blinking: 0, mouthOpen: false, mouthT: 0, yaw: 0, yawTo: 0
    };
    actor.setExpr = function (e) {
      e = e || 'normal';
      if (!POSES[e] && DM.EXPRS && DM.EXPRS.indexOf(e) < 0) e = 'normal';
      actor.expr = e; actor.pose = POSES[e] ? e : 'normal';
      refreshFace();
    };
    actor.setPose = function (p) { actor.pose = POSES[p] ? p : 'normal'; };
    function refreshFace() {
      var t = faceTex(id, actor.expr, actor.mouthOpen, actor.blinking > 0);
      if (faceMat.map !== t) { faceMat.map = t; faceMat.needsUpdate = true; }
    }
    actor.headWorld = function (out) { out = out || new THREE.Vector3(); return head.localToWorld(out.set(0, hh * 0.55, 0)); };
    actor.update = function (dt, t) {
      // 姿势插值
      var P = POSES[actor.pose] || POSES.normal, c = actor.cur, k = Math.min(1, dt * 9);
      c.la[0] += (P.la[0] - c.la[0]) * k; c.la[1] += (P.la[1] - c.la[1]) * k;
      c.ra[0] += (P.ra[0] - c.ra[0]) * k; c.ra[1] += (P.ra[1] - c.ra[1]) * k;
      c.head[0] += (P.head[0] - c.head[0]) * k; c.head[1] += (P.head[1] - c.head[1]) * k;
      c.lean += (P.lean - c.lean) * k;
      var w = actor.walk;
      actor.phase += dt * (6 + 4 * w) * (w > 0.01 ? 1 : 0);
      var sw = Math.sin(actor.phase) * 0.65 * w;
      legs[0].rotation.x = sw; legs[1].rotation.x = -sw;
      if (actor.sitting) { legs[0].rotation.x = legs[1].rotation.x = -1.5; legs[0].rotation.z = 0.12; legs[1].rotation.z = -0.12; }
      arms[0].rotation.x = -(c.la[0]) * (1 - w) + (-sw * 0.8) * w; arms[0].rotation.z = -c.la[1];
      arms[1].rotation.x = -(c.ra[0]) * (1 - w) + (sw * 0.8) * w; arms[1].rotation.z = -c.ra[1];
      body.position.y = w > 0.01 ? Math.abs(Math.cos(actor.phase)) * 0.03 * w : 0;
      // 呼吸
      var br = Math.sin(t * 2.1 + actor.blinkT) * 0.008;
      torso.scale.set(1, 1 + br, 1 + br);
      body.rotation.x = c.lean;
      actor.yaw += (actor.yawTo - actor.yaw) * Math.min(1, dt * 6);
      head.rotation.set(c.head[0] + (actor.talking ? Math.sin(t * 7) * 0.025 : 0), actor.yaw, c.head[1]);
      // 眨眼
      actor.blinkT -= dt;
      var changed = false;
      if (actor.blinking > 0) { actor.blinking -= dt; if (actor.blinking <= 0) changed = true; }
      else if (actor.blinkT <= 0) { actor.blinking = 0.13; actor.blinkT = 2.5 + Math.random() * 3.5; changed = true; }
      // 说话
      if (actor.talking) {
        actor.mouthT -= dt;
        if (actor.mouthT <= 0) { actor.mouthOpen = !actor.mouthOpen; actor.mouthT = 0.07 + Math.random() * 0.09; changed = true; }
      } else if (actor.mouthOpen) { actor.mouthOpen = false; changed = true; }
      if (changed) refreshFace();
    };
    // 朝向某个世界坐标点（只转头，超过范围就转身）
    actor.lookAt = function (wx, wz, turnBody) {
      var p = root.position, a = Math.atan2(wx - p.x, wz - p.z);
      if (turnBody) { root.rotation.y = a; actor.yawTo = 0; return; }
      var d = a - root.rotation.y;
      while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      actor.yawTo = Math.max(-0.9, Math.min(0.9, d));
    };
    actor.setExpr('normal');
    actor.update(0.016, 0);
    return actor;
  }

  // ---------- 头发 ----------
  function buildHair(head, hw, hh, hd, s, hs, mHair, hairC, acc, rd, torsoH) {
    if (any(hs, ['hood', 'white_hood'])) return;   // 兜帽另做
    var r = 0.03 * rd;
    var bald = has(hs, 'bald');
    if (bald) {
      if (has(hs, 'white_sides')) { K.part(head, hw * 1.04, hh * 0.35, hd * 0.6, mHair, 0, hh * 0.25, -hd * 0.25, r); }
      return;
    }
    var thin = any(hs, ['buzz', 'cropped']) ? 0.02 : 0.05;
    // 顶
    K.part(head, hw * 1.08, thin * s + 0.03 * s, hd * 1.08, mHair, 0, hh - 0.01 * s, 0, r);
    // 后脑
    var backLen = any(hs, ['long', 'hime', 'loose']) ? hh + torsoH * 0.75 : any(hs, ['shoulder', 'bob', 'wavy', 'tied', 'ponytail']) ? hh * 1.05 : hh * 0.72;
    if (any(hs, ['buzz', 'cropped'])) backLen = hh * 0.6;
    K.part(head, hw * 1.08, backLen, 0.06 * s, mHair, 0, hh - backLen + 0.02 * s, -hd / 2 - 0.02 * s, r);
    // 两侧
    var sideLen = any(hs, ['hime', 'bob', 'bowl', 'long_straight', 'shoulder', 'loose', 'wavy']) ? hh * (any(hs, ['hime', 'long']) ? 1.05 : 0.8) : hh * 0.45;
    if (any(hs, ['buzz', 'cropped', 'slicked', 'swept', 'grey_slick'])) sideLen = hh * 0.35;
    [-1, 1].forEach(function (sd) {
      var len = sideLen;
      if (has(hs, 'bob_asym') && sd > 0) len = hh * 1.0;
      K.part(head, 0.05 * s, len, hd * 1.02, mHair, sd * (hw / 2 + 0.02 * s), hh - len + 0.01 * s, -0.01 * s, r);
    });
    // 乱发 / 卷发：顶部碎块
    if (any(hs, ['messy', 'shaggy', 'unkempt', 'wavy', 'loose_wavy'])) {
      var rnd = K.rng(K.hash(hs + hairC));
      for (var i = 0; i < 7; i++) K.box(head, 0.06 * s, 0.05 * s, 0.06 * s, mHair, (rnd() - 0.5) * hw, hh + 0.015 * s, (rnd() - 0.6) * hd);
    }
    // 发髻
    if (any(hs, ['bun', 'updo'])) {
      var low = any(hs, ['low']);
      K.part(head, 0.14 * s, 0.12 * s, 0.1 * s, mHair, 0, low ? hh * 0.3 : hh * 0.78, -hd / 2 - 0.08 * s, 0.05 * rd);
      if (any(acc, ['kanzashi', 'hair_comb', 'camellia'])) K.box(head, 0.12 * s, 0.03 * s, 0.03 * s, K.mat(any(acc, ['camellia']) ? '#c02030' : '#a07040'), 0.06 * s, low ? hh * 0.42 : hh * 0.9, -hd / 2 - 0.08 * s);
    }
    // 马尾 / 束发
    if (any(hs, ['ponytail', 'tied', 'long_tied'])) K.part(head, 0.08 * s, hh * 1.1, 0.07 * s, mHair, has(hs, 'side') ? 0.08 * s : 0, -hh * 0.45, -hd / 2 - 0.06 * s, 0.03 * rd);
    // 双马尾 / 双辫
    if (any(hs, ['twin_tails', 'twin_braids'])) [-1, 1].forEach(function (sd) {
      K.part(head, 0.08 * s, hh * 1.4, 0.08 * s, mHair, sd * (hw / 2 + 0.07 * s), -hh * 0.75, -0.02 * s, 0.03 * rd);
      K.box(head, 0.06 * s, 0.05 * s, 0.06 * s, K.mat(has(hs, 'braids') ? '#d03040' : '#2a2c48'), sd * (hw / 2 + 0.07 * s), hh * 0.62, -0.02 * s);
    });
    // 盖碗头
    if (has(hs, 'bowl')) K.part(head, hw * 1.12, hh * 0.45, hd * 1.12, mHair, 0, hh * 0.58, 0, r);
    // 发带 / 发饰
    if (any(acc, ['ribbon', 'white_ribbon', 'mizuhiki', 'paper_ribbon'])) {
      var rc = any(acc, ['white_ribbon', 'mizuhiki', 'paper']) ? '#f4f2ee' : '#c03040';
      K.box(head, 0.16 * s, 0.07 * s, 0.03 * s, K.mat(rc), any(hs, ['twin']) ? 0 : 0.06 * s, any(hs, ['low_tied', 'twin']) ? hh * 0.4 : hh * 0.95, -hd / 2 - 0.05 * s);
    }
    if (any(acc, ['hairpin', 'camellia']) && !any(hs, ['bun', 'updo'])) K.box(head, 0.06 * s, 0.06 * s, 0.03 * s, K.mat('#c82838'), hw / 2 - 0.02 * s, hh * 0.82, hd / 2 - 0.02 * s);
  }

  // ---------- 帽子 / 面具 / 兜帽 ----------
  function buildHeadwear(head, hw, hh, hd, s, acc, hs, rd) {
    var r = 0.03 * rd;
    if (any(hs, ['hood', 'white_hood'])) {
      var white = has(hs, 'white');
      var mH = K.mat(white ? '#f2f2f6' : '#0a0a10');
      K.part(head, hw * 1.25, hh * 1.2, hd * 1.2, mH, 0, -hh * 0.05, -0.03 * s, 0.05 * rd);
      K.part(head, hw * 1.25, hh * 0.25, hd * 0.4, mH, 0, hh * 0.95, 0.03 * s, r);
      if (any(acc, ['crow_mask'])) {
        // 乌鸦喙
        var beak = K.part(head, 0.09 * s, 0.08 * s, 0.32 * s, K.mat('#141418'), 0, hh * 0.32, hd / 2 + 0.15 * s, 0.02 * rd);
        beak.rotation.x = 0.25;
        K.box(head, 0.04 * s, 0.03 * s, 0.01, K.glow('#ff2030'), -0.06 * s, hh * 0.62, hd / 2 + 0.005);
        K.box(head, 0.04 * s, 0.03 * s, 0.01, K.glow('#ff2030'), 0.06 * s, hh * 0.62, hd / 2 + 0.005);
      }
      if (any(acc, ['moth'])) {
        // 白蛾：羽状触角 + 粉白翅纹
        [-1, 1].forEach(function (sd) {
          var a = K.group(head, sd * 0.06 * s, hh * 1.1, hd * 0.2);
          a.rotation.z = -sd * 0.45; a.rotation.x = -0.3;
          K.box(a, 0.015 * s, 0.32 * s, 0.015 * s, K.mat('#e8e4f0'), 0, 0, 0);
          for (var i = 1; i < 6; i++) K.box(a, 0.11 * s * (1 - i / 7), 0.012 * s, 0.01 * s, K.mat('#dcd8ea'), sd * 0.03 * s, i * 0.055 * s, 0);
        });
      }
      return;
    }
    var top = hh;
    if (any(acc, ['top_hat'])) { K.part(head, hw * 0.75, 0.2 * s, hd * 0.75, K.mat('#141018'), 0.03 * s, top + 0.03 * s, 0, r); K.box(head, hw * 1.05, 0.02 * s, hd * 1.05, K.mat('#141018'), 0.03 * s, top + 0.03 * s, 0); K.box(head, hw * 0.76, 0.03 * s, hd * 0.76, K.mat('#8040a0'), 0.03 * s, top + 0.06 * s, 0); }
    if (any(acc, ['beret'])) { var b = K.cyl(head, 0.19 * s, 0.17 * s, 0.05 * s, K.mat('#7a2a3a'), 0.02 * s, top + 0.02 * s, 0); b.rotation.z = 0.15; }
    if (any(acc, ['knit_cap', 'orange_knit'])) {
      var kc = has(acc, 'orange') ? '#e07020' : has(acc, 'pompom') ? '#c03a3a' : '#5a5a66';
      K.part(head, hw * 1.12, 0.12 * s, hd * 1.12, K.mat(kc), 0, top - 0.05 * s, 0, 0.04 * rd);
      if (has(acc, 'pompom')) K.part(head, 0.07 * s, 0.07 * s, 0.07 * s, K.mat('#f0eee8'), 0, top + 0.07 * s, 0, 0.03 * rd);
    }
    if (any(acc, ['police_cap'])) { K.part(head, hw * 1.1, 0.09 * s, hd * 1.1, K.mat('#22304a'), 0, top - 0.02 * s, 0, r); K.box(head, hw * 0.9, 0.015 * s, 0.1 * s, K.mat('#101018'), 0, top - 0.02 * s, hd / 2 + 0.03 * s); K.box(head, 0.04 * s, 0.03 * s, 0.01, K.mat('#d8b850'), 0, top + 0.02 * s, hd / 2 + 0.03 * s); }
    if (any(hs, ['cap']) && !any(acc, ['knit', 'police'])) { K.part(head, hw * 1.08, 0.08 * s, hd * 1.08, K.mat('#3a4a5a'), 0, top - 0.02 * s, 0, r); K.box(head, hw * 0.9, 0.015 * s, 0.12 * s, K.mat('#2a3440'), 0, top - 0.02 * s, hd / 2 + 0.04 * s); }
    if (any(hs, ['bandana']) || any(acc, ['towel_headband'])) K.part(head, hw * 1.1, 0.07 * s, hd * 1.1, K.mat(any(acc, ['towel']) ? '#f0eee8' : '#c84030'), 0, top - 0.06 * s, 0, r);
    if (any(acc, ['straw_hat'])) { K.cyl(head, 0.26 * s, 0.26 * s, 0.015 * s, K.mat('#e8d090'), 0, top - 0.02 * s, 0); K.cyl(head, 0.14 * s, 0.15 * s, 0.07 * s, K.mat('#e8d090'), 0, top - 0.01 * s, 0); K.cyl(head, 0.152 * s, 0.152 * s, 0.025 * s, K.mat('#c03040'), 0, top, 0); }
    if (any(acc, ['earring'])) K.box(head, 0.02 * s, 0.03 * s, 0.02 * s, K.glow('#f0d890'), hw / 2 + 0.01 * s, hh * 0.28, 0.02 * s);
    if (any(acc, ['pencil_ear'])) { var pn = K.box(head, 0.015 * s, 0.015 * s, 0.14 * s, K.mat('#e8c040'), hw / 2 + 0.03 * s, hh * 0.55, 0); pn.rotation.x = 0.3; }
  }

  // ---------- 手持物 / 背负物 ----------
  function buildProps(root, torso, hands, s, acc, of, rd, tW, tD, tH, legH) {
    var r = 0.02 * rd;
    var back = -tD / 2 - 0.04 * s;
    if (any(acc, ['doll'])) {
      // 人偶「千代」抱在胸前
      var d = K.group(torso, 0, tH * 0.32, tD / 2 + 0.07 * s);
      K.part(d, 0.12 * s, 0.14 * s, 0.07 * s, K.mat('#7a2030'), 0, 0, 0, r);
      K.part(d, 0.1 * s, 0.1 * s, 0.08 * s, K.mat('#f4e4d8'), 0, 0.14 * s, 0, r);
      K.box(d, 0.11 * s, 0.05 * s, 0.09 * s, K.mat('#141014'), 0, 0.21 * s, -0.005 * s);
    }
    if (any(acc, ['camera'])) { K.part(torso, 0.13 * s, 0.09 * s, 0.07 * s, K.mat('#1c1c20'), 0.02 * s, tH * 0.42, tD / 2 + 0.04 * s, r); K.cyl(torso, 0.03 * s, 0.03 * s, 0.05 * s, K.mat('#40404a'), 0.02 * s, tH * 0.47, tD / 2 + 0.1 * s).rotation.x = Math.PI / 2; }
    if (any(acc, ['cane'])) { K.cyl(hands[1], 0.015 * s, 0.015 * s, legH + tH - 0.05 * s - 0.62 * s, K.mat('#3a2418'), 0, -(legH + tH - 0.05 * s), 0.05 * s); K.box(hands[1], 0.1 * s, 0.025 * s, 0.03 * s, K.mat('#c9a25a'), 0.03 * s, -0.64 * s, 0.05 * s); }
    if (any(acc, ['violin_case'])) { var vc = K.part(torso, 0.18 * s, 0.6 * s, 0.09 * s, K.mat('#3a1e1a'), 0, -0.05 * s, back, 0.04 * rd); vc.rotation.z = 0.2; }
    if (any(acc, ['rifle'])) { var rf = K.box(torso, 0.04 * s, 0.9 * s, 0.05 * s, K.mat('#2a1c14'), 0, -0.15 * s, back); rf.rotation.z = -0.5; }
    if (any(acc, ['briefcase'])) K.part(hands[0], 0.3 * s, 0.22 * s, 0.08 * s, K.mat('#3a2418'), 0, -0.9 * s, 0, r);
    if (any(acc, ['sake_bottle', 'hip_flask'])) K.part(hands[1], 0.07 * s, 0.16 * s, 0.07 * s, K.mat(has(acc, 'sake') ? '#e8e0d0' : '#8a8a90'), 0, -0.78 * s, 0.02 * s, r);
    if (any(acc, ['red_notebook', 'field_notebook', 'time_notebook'])) K.part(hands[0], 0.1 * s, 0.13 * s, 0.03 * s, K.mat(has(acc, 'red') ? '#b0303a' : '#6a5a40'), 0, -0.74 * s, 0.06 * s, r);
    if (any(acc, ['cards'])) K.box(hands[1], 0.06 * s, 0.09 * s, 0.01 * s, K.mat('#f4f0f8'), 0, -0.74 * s, 0.06 * s);
    if (any(acc, ['flashlight'])) K.cyl(hands[1], 0.02 * s, 0.025 * s, 0.14 * s, K.mat('#2a2a30'), 0, -0.8 * s, 0.03 * s);
    if (any(acc, ['slate'])) K.box(torso, 0.14 * s, 0.1 * s, 0.015 * s, K.mat('#2a3030'), 0, tH * 0.3, tD / 2 + 0.02 * s);
    if (any(acc, ['prayer_beads'])) K.box(hands[0], 0.05 * s, 0.1 * s, 0.03 * s, K.mat('#5a2a1a'), 0, -0.72 * s, 0.03 * s);
    if (any(acc, ['crow_feather'])) K.box(torso, 0.03 * s, 0.1 * s, 0.01, K.mat('#101014'), -tW * 0.3, tH * 0.75, tD / 2 + 0.01);
    if (any(acc, ['voting_tag'])) K.box(hands[1], 0.06 * s, 0.1 * s, 0.015 * s, K.mat('#c8a878'), 0, -0.75 * s, 0.05 * s);
    if (any(acc, ['powdery_wing'])) {
      // 白蛾的翅状披风
      [-1, 1].forEach(function (sd) {
        var w = K.part(torso, 0.5 * s, 0.9 * s, 0.03 * s, K.mat({ color: '#f2f0f6', transparent: true, opacity: 0.92 }), sd * 0.3 * s, -0.4 * s, back, 0.02 * rd);
        w.rotation.z = sd * 0.25; w.rotation.y = -sd * 0.3;
      });
    }
  }

  // 预先构建（避免第一次出场时卡顿）
  C3.warm = function (ids) { (ids || []).forEach(function (id) { if (DM.CHARS[id]) C3.get(id); }); };
})();
