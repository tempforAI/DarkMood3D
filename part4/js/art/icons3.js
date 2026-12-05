/* DARK MOOD Ⅲ《终点站审判》新增证据图标（128x128 设计坐标，透明背景）
 * 风格同 icons.js：半写实手绘物件、左上主光、深色外轮廓、轻投影；主体约占画面 80%。
 * 同名定义会覆盖 icons.js 中的旧定义（本文件在其后加载）。
 * q.model 控制细节数量，q.light 控制投影 / 高光，q.tex 控制纸 / 木 / 布纹理。只用 ES5 + Canvas 2D 基础 API，绘制确定性。
 */
(function (root) {
  'use strict';
  var DM = root.DM = root.DM || {};
  var K = DM.HK;
  if (!K || !DM.HDIcon) return;
  var PI = Math.PI, TAU = PI * 2;

  /* ---------------- 共用（与 icons.js 同款） ---------------- */
  var OUT = 'rgba(20,12,10,0.92)';
  function def(id, fn) { DM.HDIcon.def(id, fn); }
  function lin(g, x0, y0, x1, y1, st) { return K.lin(g, x0, y0, x1, y1, st); }
  function rad(g, x, y, r0, r1, st, fx, fy) { return K.rad(g, x, y, r0, r1, st, fx, fy); }
  function P(g, d, ox, oy, s, noBegin) { K.path(g, d, ox || 0, oy || 0, s || 1, s || 1, noBegin); }
  function ol(g, w) { g.strokeStyle = OUT; g.lineWidth = w || 3; g.lineJoin = 'round'; g.stroke(); }
  function drop(g, q, pathFn, blur) {
    g.save();
    if (q.light > 0) {
      K.shadow(g, q, 5, 'rgba(255,236,210,0.32)', 0, 0); pathFn(); g.fillStyle = '#000'; g.fill();
      K.shadow(g, q, blur || 7, 'rgba(0,0,0,0.5)', 2.5, 4); pathFn(); g.fill();
    } else { g.translate(3, 4); pathFn(); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fill(); }
    g.restore();
  }
  function hl(g, q, x, y, rx, ry, rot, a) { if (q.light <= 0) return; g.fillStyle = 'rgba(255,255,255,' + (a || 0.55) + ')'; K.ellipse(g, x, y, rx, ry, rot || 0); g.fill(); }
  function line(g, x0, y0, x1, y1, w, c) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
  function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, TAU); }
  function ell(g, x, y, rx, ry, rot) { K.ellipse(g, x, y, rx, ry, rot || 0); }
  var STEEL = [[0, '#ffffff'], [0.22, '#c8ced8'], [0.48, '#788090'], [0.66, '#b4bac6'], [1, '#383c46']];
  var ALU = [[0, '#ffffff'], [0.3, '#d8dce2'], [0.6, '#a8aeb8'], [1, '#6a707a']];
  var GOLD = [[0, '#fff6c8'], [0.28, '#eac46c'], [0.55, '#a8782c'], [0.74, '#dcae54'], [1, '#583810']];
  var IRON = [[0, '#9a9ea8'], [0.3, '#5a5e68'], [0.6, '#2e3038'], [1, '#121418']];
  var WOOD = [[0, '#c8925e'], [0.45, '#8a5a32'], [1, '#4a2a12']];
  function wood(g, q, x0, y0, x1, y1, dir, st) {
    g.fillStyle = lin(g, x0, y0, x1, y1, st || WOOD); g.fill();
    if (q.tex > 0) { g.save(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'wood', { c1: '#9a8070', c2: '#ffffff', planks: 1, dir: dir || 'h', seed: 5, gap: '#ffffff', ring: 3 }, 64, 0, 0, 0.6); g.restore(); }
  }
  function paper(g, q, x0, y0, x1, y1, c1, c2) {
    g.fillStyle = lin(g, x0, y0, x1, y1, [c1 || '#fffaf0', c2 || '#dccfb0']); g.fill();
    if (q.tex > 0) { g.save(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'paper', { c1: '#d8d0c0', c2: '#ffffff', seed: 19 }, 64, 0, 0, 0.7); g.restore(); }
  }
  function knit(g, q, c1, c2, x0, y0, x1, y1) {
    g.fillStyle = lin(g, x0, y0, x1, y1, [c1, c2]); g.fill();
    if (q.tex > 0) { g.save(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'fabric', { c1: '#a0a0a0', c2: '#ffffff', threads: 24, seed: 7 }, 40, 0, 0, 0.55); g.restore(); }
  }
  // 手写的几行字（波浪短线）
  function scribble(g, x, y, w, rows, gap, c, lw, seed) {
    var rn = K.rng(seed || 'scr'), i, j;
    g.strokeStyle = c; g.lineWidth = lw || 1.2; g.lineCap = 'round';
    for (i = 0; i < rows; i++) {
      var yy = y + i * gap, ww = w * (0.55 + rn() * 0.45), xx = x;
      g.beginPath(); g.moveTo(xx, yy);
      for (j = 0; xx < x + ww; j++) { var st = 2.5 + rn() * 3; xx += st; g.lineTo(xx, yy + (rn() - 0.5) * 2.4); if (rn() < 0.18) { xx += 2.5; g.moveTo(xx, yy); } }
      g.stroke();
    }
    g.lineCap = 'butt';
  }
  function blood(g, q, x, y, s, seed) {
    var rn = K.rng(seed || 'bl'), i;
    g.fillStyle = 'rgba(120,8,14,0.82)'; ell(g, x, y, 7 * s, 4.5 * s, rn() * 3); g.fill();
    for (i = 0; i < 4; i++) { ell(g, x + (rn() - 0.5) * 16 * s, y + (rn() - 0.5) * 10 * s, (1.2 + rn() * 2.4) * s, (1 + rn() * 1.6) * s, rn() * 3); g.fill(); }
    if (q.light > 0) { g.fillStyle = 'rgba(255,200,200,0.45)'; ell(g, x - 2 * s, y - 1.5 * s, 2 * s, 1 * s, -0.4); g.fill(); }
  }
  // 小小的铁道徽（带翅膀的车轮）——不仿任何真实标志
  function emblem(g, x, y, s, c) {
    var i;
    g.fillStyle = c; g.strokeStyle = OUT; g.lineWidth = 1;
    for (i = -1; i <= 1; i += 2) { g.beginPath(); g.moveTo(x + i * s * 0.4, y - s * 0.2); g.quadraticCurveTo(x + i * s * 1.3, y - s * 0.7, x + i * s * 1.7, y - s * 0.4); g.quadraticCurveTo(x + i * s * 1.2, y, x + i * s * 0.4, y + s * 0.25); g.closePath(); g.fill(); g.stroke(); }
    circ(g, x, y, s * 0.55); g.fill(); g.stroke(); circ(g, x, y, s * 0.18); g.fillStyle = OUT; g.fill();
  }

  /* =================================================================
   * 第三部
   * ================================================================= */
  // 雾笛卷：一截瑞士卷（切面朝外的螺旋奶油）放在小白碟上
  def('cake', function (g, q) {
    drop(g, q, function () { ell(g, 64, 98, 58, 17); });
    ell(g, 64, 98, 58, 17); g.fillStyle = lin(g, 0, 82, 0, 114, ['#ffffff', '#e4e2ea', '#a8a6b4']); g.fill(); ol(g, 2.4);
    ell(g, 64, 96, 46, 11); g.strokeStyle = 'rgba(120,118,140,0.35)'; g.lineWidth = 1.4; g.stroke();
    // 卷身（向右后方延伸）
    function body() { g.beginPath(); g.moveTo(40, 30); g.lineTo(96, 26); g.bezierCurveTo(114, 28, 116, 88, 98, 92); g.lineTo(40, 96); g.closePath(); }
    body(); g.fillStyle = lin(g, 0, 26, 0, 96, ['#e0a058', '#b87030', '#7a4418']); g.fill(); ol(g, 2.6);
    if (q.model > 0) { g.save(); body(); g.clip(); var rn = K.rng('cake'); g.fillStyle = 'rgba(90,40,10,0.25)'; for (var i = 0; i < 30; i++) { ell(g, 46 + rn() * 64, 30 + rn() * 64, 1.4 + rn() * 2, 1 + rn(), rn() * 3); g.fill(); } g.restore(); }
    // 糖粉（雾）
    if (q.light > 0) { g.save(); body(); g.clip(); g.fillStyle = lin(g, 0, 24, 0, 52, ['rgba(255,255,255,0.85)', 'rgba(255,255,255,0)']); g.fillRect(36, 20, 84, 34); g.restore(); }
    // 切面：海绵 + 奶油螺旋
    ell(g, 40, 63, 25, 33); g.fillStyle = rad(g, 36, 56, 2, 34, ['#fff2c8', '#f4d890', '#d8b060']); g.fill(); ol(g, 2.6);
    g.beginPath();
    for (var t = 0; t <= 4.2 * PI; t += 0.12) { var rr = 3 + t * 1.55; var x = 40 + Math.cos(t) * rr * 0.76, y = 63 + Math.sin(t) * rr; if (t === 0) g.moveTo(x, y); else g.lineTo(x, y); }
    g.strokeStyle = '#fffdf6'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); g.strokeStyle = 'rgba(200,170,120,0.5)'; g.lineWidth = 1; g.stroke(); g.lineCap = 'butt';
    ell(g, 40, 63, 25, 33); g.strokeStyle = '#8a4a1a'; g.lineWidth = 3; g.stroke();
    if (q.model > 0) { circ(g, 41, 63, 3.2); g.fillStyle = '#d83040'; g.fill(); }
    hl(g, q, 30, 44, 6, 3, -0.8, 0.5);
  });

  // 摄像机：电视台用的肩扛式摄像机（侧面）
  def('camera', function (g, q) {
    function shape() { K.rr(g, 34, 44, 74, 44, 6); g.rect(8, 50, 30, 32); K.rr(g, 92, 30, 26, 18, 4); }
    drop(g, q, shape);
    // 提把
    P(g, 'M44 46 L44 28 L94 28 L94 46'); g.strokeStyle = OUT; g.lineWidth = 8; g.stroke(); g.strokeStyle = '#3a3a42'; g.lineWidth = 5; g.stroke();
    // 枪式麦克风
    K.rr(g, 18, 22, 44, 9, 4.5); g.fillStyle = lin(g, 0, 22, 0, 31, ['#6a6e78', '#2a2c34']); g.fill(); ol(g, 1.8);
    if (q.model > 0) { g.fillStyle = 'rgba(0,0,0,0.45)'; for (var i = 0; i < 9; i++) g.fillRect(22 + i * 4.4, 23, 1.6, 7); }
    // 机身
    K.rr(g, 34, 44, 74, 44, 6); g.fillStyle = lin(g, 0, 44, 0, 88, ['#5a5e68', '#2e3038', '#16171c']); g.fill(); ol(g, 2.6);
    K.rr(g, 46, 54, 30, 20, 3); g.fillStyle = '#121216'; g.fill(); g.strokeStyle = '#70747e'; g.lineWidth = 1.2; g.stroke();
    if (q.model > 0) { for (var b = 0; b < 4; b++) { K.rr(g, 82 + (b % 2) * 10, 56 + Math.floor(b / 2) * 10, 7, 6, 1.5); g.fillStyle = b === 0 ? '#c02a30' : '#9a9ea8'; g.fill(); } }
    // 镜头
    g.beginPath(); g.rect(8, 50, 30, 32); g.fillStyle = lin(g, 0, 50, 0, 82, IRON); g.fill(); ol(g, 2.4);
    if (q.model > 0) { line(g, 18, 50, 18, 82, 1.5, 'rgba(255,255,255,0.25)'); line(g, 28, 50, 28, 82, 1.5, 'rgba(255,255,255,0.25)'); }
    ell(g, 8, 66, 5, 16); g.fillStyle = rad(g, 7, 60, 1, 16, ['#8ab0e8', '#1a2a50', '#05060c']); g.fill(); ol(g, 2);
    // 取景器
    K.rr(g, 92, 30, 26, 18, 4); g.fillStyle = lin(g, 0, 30, 0, 48, ['#4a4e58', '#1a1c22']); g.fill(); ol(g, 2);
    circ(g, 113, 39, 5); g.fillStyle = '#0a0a0e'; g.fill();
    // 录制灯
    circ(g, 102, 52, 3); g.fillStyle = '#ff3030'; g.fill(); if (q.light > 0) K.glow(g, 102, 52, 9, '#ff3030', 0.5);
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.22)'; K.rr(g, 37, 46, 68, 5, 2.5); g.fill(); }
  });

  // 电话：黑色按键式座机
  def('phone', function (g, q) {
    function base() { P(g, 'M22 66 L106 66 L116 108 C116 112 114 114 110 114 L18 114 C14 114 12 112 12 108 Z'); }
    function hs() { P(g, 'M12 50 C10 34 22 26 32 32 L40 40 L88 40 L96 32 C106 26 118 34 116 50 L104 56 C98 50 94 50 88 54 L40 54 C34 50 30 50 24 56 Z'); }
    drop(g, q, function () { base(); hs(); });
    base(); g.fillStyle = lin(g, 0, 66, 0, 114, ['#4a4a52', '#1e1e24', '#0c0c10']); g.fill(); ol(g, 2.6);
    // 按键 3x4
    for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) {
      var x = 44 + c * 14, y = 74 + r * 9.5;
      K.rr(g, x, y, 11, 7, 1.6); g.fillStyle = lin(g, 0, y, 0, y + 7, ['#f4f4f0', '#b0b0b8']); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1; g.stroke();
      if (q.model > 0) { g.fillStyle = '#2a2a30'; g.fillRect(x + 4.5, y + 2.5, 2, 2); }
    }
    K.rr(g, 92, 74, 14, 8, 2); g.fillStyle = '#7a8a70'; g.fill(); ol(g, 1);
    // 听筒
    hs(); g.fillStyle = lin(g, 0, 26, 0, 56, ['#5a5a62', '#22222a', '#0e0e12']); g.fill(); ol(g, 2.6);
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.28)'; P(g, 'M42 42 L86 42 L86 45 L42 45 Z'); g.fill(); hl(g, q, 22, 36, 5, 2.4, -0.7, 0.4); }
    // 螺旋电话线
    g.strokeStyle = OUT; g.lineWidth = 3.2;
    g.beginPath(); for (var t = 0; t <= 1; t += 0.02) { var cx = 14 - t * 6, cy = 56 + t * 52; var x2 = cx + Math.cos(t * 40) * 4, y2 = cy + Math.sin(t * 40) * 1.6; if (t === 0) g.moveTo(x2, y2); else g.lineTo(x2, y2); } g.stroke();
    g.strokeStyle = '#2a2a30'; g.lineWidth = 1.8; g.stroke();
  });

  // 录像带：VHS 复制带（手写标签）
  def('vhs', function (g, q) {
    g.save(); g.translate(64, 64); g.rotate(-0.08); g.translate(-64, -64);
    function shape() { K.rr(g, 8, 30, 112, 68, 4); }
    drop(g, q, shape);
    shape(); g.fillStyle = lin(g, 0, 30, 0, 98, ['#3a3a42', '#1a1a20', '#0a0a0e']); g.fill(); ol(g, 2.6);
    if (q.model > 0) { g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 1; for (var i = 0; i < 6; i++) { g.beginPath(); g.moveTo(12, 36 + i * 9); g.lineTo(116, 36 + i * 9); g.stroke(); } }
    // 标签
    K.rr(g, 18, 36, 92, 24, 2); paper(g, q, 18, 36, 110, 60, '#fbf8ee', '#ddd4bc'); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1; g.stroke();
    g.fillStyle = '#c03030'; g.fillRect(18, 36, 6, 24);
    if (q.model > 0) { scribble(g, 30, 44, 60, 2, 8, 'rgba(30,30,70,0.85)', 1.6, 'vhs'); }
    else { g.fillStyle = 'rgba(30,30,70,0.7)'; g.fillRect(30, 43, 50, 2); g.fillRect(30, 51, 34, 2); }
    // 窗口 + 卷盘
    K.rr(g, 34, 66, 60, 20, 3); g.fillStyle = '#050508'; g.fill(); g.strokeStyle = '#5a5a64'; g.lineWidth = 1.4; g.stroke();
    for (var k = 0; k < 2; k++) { var cx = 46 + k * 36; circ(g, cx, 76, k ? 7 : 9); g.fillStyle = '#2a1e16'; g.fill(); circ(g, cx, 76, 4); g.fillStyle = '#e8e8ee'; g.fill(); }
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.2)'; K.poly(g, [36, 68, 56, 68, 40, 84, 36, 84]); g.fill(); g.fillStyle = 'rgba(255,255,255,0.15)'; K.rr(g, 10, 32, 108, 4, 2); g.fill(); }
    g.restore();
  });

  // 红围巾：打了个结的红色针织围巾（一圈 + 两条垂下的流苏端）
  def('scarf', function (g, q) {
    function tailL() { P(g, 'M50 60 C46 78 38 96 30 112 L48 118 C54 100 60 82 66 64 Z'); }
    function tailR() { P(g, 'M60 62 C70 80 80 96 84 110 L102 104 C94 88 82 72 72 58 Z'); }
    function loop() { ell(g, 64, 44, 44, 28); }
    drop(g, q, function () { loop(); tailL(); tailR(); });
    // 一圈（粗针织带）
    loop(); g.strokeStyle = OUT; g.lineWidth = 23; g.stroke();
    loop(); g.strokeStyle = lin(g, 20, 16, 108, 72, ['#ec5058', '#c02030', '#7a0c14']); g.lineWidth = 18; g.stroke();
    if (q.model > 0) { g.save(); g.setLineDash && g.setLineDash([2, 3]); loop(); g.strokeStyle = 'rgba(80,0,8,0.4)'; g.lineWidth = 12; g.stroke(); g.setLineDash && g.setLineDash([]); g.restore(); }
    if (q.light > 0) { g.save(); g.translate(64, 44); g.scale(1, 28 / 44); g.beginPath(); g.arc(0, 0, 44, PI * 1.1, PI * 1.6); g.restore(); g.strokeStyle = 'rgba(255,220,220,0.4)'; g.lineWidth = 3; g.stroke(); }
    // 垂下的两端
    tailR(); knit(g, q, '#c8303a', '#7a0c14', 60, 58, 102, 110); ol(g, 2.4);
    tailL(); knit(g, q, '#e44a52', '#9a1820', 30, 60, 66, 118); ol(g, 2.4);
    if (q.model > 0) { g.strokeStyle = 'rgba(80,0,8,0.35)'; g.lineWidth = 1; for (var i = 0; i < 5; i++) { g.save(); tailL(); g.clip(); g.beginPath(); g.moveTo(40 + i * 5, 58); g.lineTo(26 + i * 5, 120); g.stroke(); g.restore(); g.save(); tailR(); g.clip(); g.beginPath(); g.moveTo(62 + i * 6, 58); g.lineTo(78 + i * 6, 112); g.stroke(); g.restore(); } }
    // 结
    ell(g, 60, 60, 11, 9, 0.3); knit(g, q, '#e04650', '#8a1018', 50, 52, 70, 70); ol(g, 2.2);
    // 流苏
    var ends = [[30, 112, 48, 118], [84, 110, 102, 104]];
    for (var e = 0; e < 2; e++) for (var f = 0; f <= 6; f++) {
      var t = f / 6, bx = ends[e][0] + (ends[e][2] - ends[e][0]) * t, by = ends[e][1] + (ends[e][3] - ends[e][1]) * t, dx = e ? 3 : -2, dy = 8;
      line(g, bx, by, bx + dx, by + dy, 3.2, OUT); line(g, bx, by, bx + dx, by + dy, 1.8, '#d0343e');
    }
  });

  // 怀表：鹤见的金怀表，玻璃碎裂，停在 21:12
  def('watch', function (g, q) {
    var cx = 60, cy = 70, r = 40, i;
    g.beginPath(); g.moveTo(cx + 2, cy - r - 10); g.bezierCurveTo(cx + 40, cy - 72, cx + 66, cy - 50, cx + 60, cy - 14);
    g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); g.strokeStyle = lin(g, cx, cy - 70, cx + 60, cy - 20, GOLD); g.lineWidth = 3.4; g.stroke();
    if (q.model > 0) { g.setLineDash && g.setLineDash([3, 3]); g.strokeStyle = 'rgba(80,50,10,0.6)'; g.lineWidth = 1.5; g.stroke(); g.setLineDash && g.setLineDash([]); }
    drop(g, q, function () { circ(g, cx, cy, r + 5); });
    circ(g, cx, cy, r + 5); g.fillStyle = lin(g, cx - r, cy - r, cx + r, cy + r, GOLD); g.fill(); ol(g, 2.6);
    if (q.model > 0) { circ(g, cx, cy, r + 1.5); g.strokeStyle = 'rgba(90,60,10,0.6)'; g.lineWidth = 1; g.stroke(); }
    g.fillStyle = lin(g, cx - 7, 0, cx + 7, 0, GOLD); K.rr(g, cx - 7, cy - r - 15, 14, 12, 3); g.fill(); ol(g, 1.8);
    g.beginPath(); g.arc(cx, cy - r - 17, 6, 0, TAU); g.strokeStyle = OUT; g.lineWidth = 4.5; g.stroke(); g.strokeStyle = '#e0b860'; g.lineWidth = 2.5; g.stroke();
    // 表盘（罗马数字简化为刻度）
    circ(g, cx, cy, r - 3); g.fillStyle = rad(g, cx - 10, cy - 12, 4, r, ['#fffdf4', '#ece4d0', '#c8bca0']); g.fill();
    for (i = 0; i < 12; i++) { var a = i / 12 * TAU, r0 = i % 3 === 0 ? r - 13 : r - 9; line(g, cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5), i % 3 === 0 ? 3 : 1.6, '#2a1e14'); }
    // 指针：21:12（时针刚过九点，分针在 12 分）
    var ha = (9 + 12 / 60) / 12 * TAU - PI / 2, ma = 12 / 60 * TAU - PI / 2;
    line(g, cx, cy, cx + Math.cos(ha) * 20, cy + Math.sin(ha) * 20, 3.6, '#1a120c'); line(g, cx, cy, cx + Math.cos(ma) * 30, cy + Math.sin(ma) * 30, 2.4, '#1a120c');
    circ(g, cx, cy, 3.5); g.fillStyle = '#1a120c'; g.fill();
    // 碎裂的玻璃
    g.save(); circ(g, cx, cy, r - 3); g.clip();
    var ix = cx + 14, iy = cy + 12, rays = [[-1, -0.9], [-0.2, -1], [1, -0.5], [0.9, 0.6], [-0.6, 1], [-1, 0.2]];
    g.strokeStyle = 'rgba(40,40,50,0.85)'; g.lineWidth = 1.3;
    for (i = 0; i < rays.length; i++) { g.beginPath(); g.moveTo(ix, iy); g.lineTo(ix + rays[i][0] * 20, iy + rays[i][1] * 20 + 3); g.lineTo(ix + rays[i][0] * 46, iy + rays[i][1] * 46); g.stroke(); }
    if (q.model > 0) { g.beginPath(); g.arc(ix, iy, 9, 0, TAU); g.moveTo(ix + 20, iy); g.arc(ix, iy, 20, 0, PI * 1.3); g.strokeStyle = 'rgba(40,40,50,0.5)'; g.lineWidth = 1; g.stroke(); }
    if (q.light > 0) { g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 0.8; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(ix + 1, iy - 1); g.lineTo(ix + rays[i][0] * 30 + 1, iy + rays[i][1] * 30 - 1); g.stroke(); } }
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.35)'; P(g, 'M' + (cx - 30) + ' ' + (cy - 14) + ' C' + (cx - 26) + ' ' + (cy - 30) + ' ' + (cx - 12) + ' ' + (cy - 36) + ' ' + (cx + 4) + ' ' + (cy - 36) + ' C' + (cx - 10) + ' ' + (cy - 30) + ' ' + (cx - 22) + ' ' + (cy - 22) + ' ' + (cx - 30) + ' ' + (cy - 14) + ' Z'); g.fill(); }
    g.restore();
  });

  // 手摇曲柄：转车台的铁曲柄，握把上有血
  def('crank', function (g, q) {
    g.save(); g.translate(66, 58); g.rotate(-0.55); g.scale(1.08, 1.08);
    function shape() { K.rr(g, -58, -8, 54, 16, 4); K.rr(g, -10, -8, 16, 50, 5); K.rr(g, 0, 28, 58, 14, 6); }
    drop(g, q, shape);
    // 方孔套筒 + 轴
    K.rr(g, -58, -8, 54, 16, 4); g.fillStyle = lin(g, 0, -8, 0, 8, IRON); g.fill(); ol(g, 2.4);
    K.rr(g, -62, -11, 14, 22, 3); g.fillStyle = lin(g, 0, -11, 0, 11, IRON); g.fill(); ol(g, 2.2);
    g.fillStyle = '#060608'; g.fillRect(-60, -4, 5, 8);
    // 曲臂
    K.rr(g, -10, -8, 16, 50, 5); g.fillStyle = lin(g, -10, 0, 6, 0, IRON); g.fill(); ol(g, 2.4);
    // 木握把
    K.rr(g, 8, 28, 50, 14, 7); wood(g, q, 8, 28, 8, 42, 'h', [[0, '#b07848'], [0.5, '#6a3e1e'], [1, '#2e1a0a']]); K.rr(g, 8, 28, 50, 14, 7); ol(g, 2.4);
    K.rr(g, 0, 29, 10, 12, 3); g.fillStyle = lin(g, 0, 29, 0, 41, IRON); g.fill(); ol(g, 1.8);
    // 铁锈
    if (q.model > 0) { var rn = K.rng('rust'); g.fillStyle = 'rgba(140,70,30,0.45)'; for (var i = 0; i < 12; i++) { ell(g, -50 + rn() * 50, -6 + rn() * 12, 1.5 + rn() * 3, 1 + rn() * 1.5, rn() * 3); g.fill(); } }
    if (q.light > 0) { line(g, -54, -5, -8, -5, 1.6, 'rgba(255,255,255,0.45)'); line(g, -7, -4, -7, 38, 1.4, 'rgba(255,255,255,0.35)'); }
    blood(g, q, 32, 35, 1.3, 'crank'); blood(g, q, -2, 30, 0.7, 'crank2');
    g.restore();
  });

  // 八音盒：开着盖子的木盒，里面是铜滚筒与音梳；底部的暗格抽出一截
  def('musicbox', function (g, q) {
    function shape() { P(g, 'M14 64 L102 64 L118 54 L118 104 L102 116 L14 116 Z M14 64 L30 18 L118 12 L118 54 L102 64 Z'); }
    drop(g, q, shape);
    // 盖子（内侧，带镜面）
    P(g, 'M14 64 L30 18 L118 12 L102 62 Z'); wood(g, q, 14, 12, 118, 64, 'v', [[0, '#a06a3a'], [1, '#4a2810']]); ol(g, 2.4);
    P(g, 'M26 58 L38 24 L108 20 L96 56 Z'); g.fillStyle = lin(g, 30, 20, 100, 58, ['#c8d4e0', '#6a7a8a', '#a8b8c8']); g.fill(); g.strokeStyle = '#3a2410'; g.lineWidth = 2; g.stroke();
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.4)'; K.poly(g, [44, 24, 56, 23, 44, 52, 34, 53]); g.fill(); }
    // 盒身正面 + 侧面
    P(g, 'M14 64 L102 64 L102 116 L14 116 Z'); wood(g, q, 14, 64, 14, 116, 'h'); ol(g, 2.6);
    P(g, 'M102 64 L118 54 L118 104 L102 116 Z'); wood(g, q, 102, 54, 118, 116, 'v', [[0, '#6a4020'], [1, '#2a1406']]); ol(g, 2.4);
    // 盒口（俯视看进去）
    P(g, 'M18 66 L98 66 L112 58 L32 58 Z'); g.fillStyle = '#2a1a0c'; g.fill();
    // 滚筒与音梳
    K.rr(g, 34, 59, 56, 7, 3.5); g.fillStyle = lin(g, 0, 59, 0, 66, GOLD); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.2; g.stroke();
    if (q.model > 0) { g.fillStyle = '#4a3010'; var rn = K.rng('pins'); for (var i = 0; i < 16; i++) g.fillRect(36 + rn() * 52, 60 + rn() * 5, 1.2, 1.2); }
    g.fillStyle = lin(g, 0, 60, 0, 66, STEEL); P(g, 'M92 60 L104 59 L104 66 L92 66 Z'); g.fill();
    // 暗格（底部抽屉抽出）
    P(g, 'M20 104 L96 104 L96 116 L20 116 Z'); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fill();
    P(g, 'M24 106 L92 106 L98 122 L30 122 Z'); wood(g, q, 24, 106, 24, 122, 'h', [[0, '#b07a48'], [1, '#5a3418']]); ol(g, 2);
    circ(g, 61, 114, 2.4); g.fillStyle = lin(g, 0, 112, 0, 116, GOLD); g.fill();
    if (q.model > 0) { P(g, 'M34 108 L84 108 L86 112 L36 112 Z'); g.fillStyle = '#efe6d0'; g.fill(); }
    // 发条钥匙
    P(g, 'M118 78 L124 78'); g.strokeStyle = OUT; g.lineWidth = 3; g.stroke();
    ell(g, 124, 78, 3, 7); g.fillStyle = lin(g, 0, 70, 0, 86, GOLD); g.fill(); ol(g, 1.4);
    if (q.model > 0) { K.rr(g, 44, 80, 28, 14, 2); g.fillStyle = lin(g, 0, 80, 0, 94, GOLD); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1; g.stroke(); emblem(g, 58, 87, 3.4, '#6a4a10'); }
  });

  // 明信片：修司的明信片（邮票、邮戳、手写字）
  def('postcard', function (g, q) {
    g.save(); g.translate(64, 64); g.rotate(-0.1); g.translate(-64, -64);
    function shape() { g.beginPath(); g.rect(8, 28, 112, 74); }
    drop(g, q, shape);
    shape(); paper(g, q, 8, 28, 120, 102, '#fbf6e8', '#d8ccb0'); ol(g, 2.4);
    // 邮票 + 邮戳
    g.beginPath(); g.rect(94, 34, 20, 24); g.fillStyle = '#f4efe4'; g.fill(); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 1; g.stroke();
    g.beginPath(); g.rect(96, 36, 16, 20); g.fillStyle = lin(g, 0, 36, 0, 56, ['#7aa0c8', '#2a4a7a']); g.fill();
    if (q.model > 0) { P(g, 'M97 52 L102 44 L106 48 L111 41 L111 55 L97 55 Z'); g.fillStyle = '#f4f8fc'; g.fill(); }
    g.beginPath(); g.arc(90, 50, 11, 0, TAU); g.strokeStyle = 'rgba(160,30,40,0.75)'; g.lineWidth = 1.5; g.stroke();
    if (q.model > 0) { g.beginPath(); g.arc(90, 50, 7.5, 0, TAU); g.stroke(); for (var w = 0; w < 3; w++) { g.beginPath(); g.moveTo(102, 66 + w * 4); g.bezierCurveTo(108, 63 + w * 4, 112, 69 + w * 4, 118, 66 + w * 4); g.stroke(); } }
    // 邮政编码格
    for (var b = 0; b < 7; b++) { g.strokeStyle = 'rgba(200,40,40,0.7)'; g.lineWidth = 1; g.strokeRect(14 + b * 9, 34, 7, 9); }
    // 中线与手写字
    line(g, 64, 50, 64, 96, 1, 'rgba(120,100,80,0.5)');
    if (q.model > 0) { scribble(g, 14, 54, 46, 5, 8, 'rgba(30,40,80,0.85)', 1.3, 'pc1'); scribble(g, 70, 76, 44, 3, 8, 'rgba(30,40,80,0.85)', 1.3, 'pc2'); }
    else { g.fillStyle = 'rgba(30,40,80,0.6)'; for (var r = 0; r < 4; r++) g.fillRect(14, 54 + r * 9, 40, 2); }
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.25)'; K.poly(g, [8, 28, 50, 28, 8, 60]); g.fill(); }
    g.restore();
  });

  // 农药罐：七十年代生锈的「硫酸尼古丁 40%」杀虫剂罐（骷髅标志）
  def('can', function (g, q) {
    var x0 = 30, x1 = 98, y0 = 22, y1 = 112;
    function shape() { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); g.lineTo(x1, y1); g.bezierCurveTo(x1, y1 + 8, x0, y1 + 8, x0, y1); g.closePath(); }
    drop(g, q, function () { g.beginPath(); g.rect(x0, y0 - 6, x1 - x0, y1 - y0 + 12); });
    shape(); g.fillStyle = lin(g, x0, 0, x1, 0, [[0, '#6a6e64'], [0.25, '#c8ccc0'], [0.55, '#8a8e84'], [1, '#3a3c36']]); g.fill(); ol(g, 2.6);
    // 标签
    g.beginPath(); g.rect(x0, 40, x1 - x0, 56); g.fillStyle = lin(g, x0, 0, x1, 0, [[0, '#a08a2a'], [0.3, '#e8d050'], [0.6, '#c8a838'], [1, '#6a5410']]); g.fill();
    g.strokeStyle = OUT; g.lineWidth = 1.4; g.stroke();
    g.fillStyle = '#1a1a1a'; g.fillRect(x0, 40, x1 - x0, 8); g.fillRect(x0, 88, x1 - x0, 8);
    // 骷髅与交叉的骨头
    var sx = 64, sy = 64;
    line(g, sx - 15, sy - 9, sx + 15, sy + 15, 4.4, '#1a1a1a'); line(g, sx + 15, sy - 9, sx - 15, sy + 15, 4.4, '#1a1a1a');
    line(g, sx - 15, sy - 9, sx + 15, sy + 15, 2.4, '#f4f0e4'); line(g, sx + 15, sy - 9, sx - 15, sy + 15, 2.4, '#f4f0e4');
    K.rr(g, sx - 6, sy + 3, 12, 8, 2); g.fillStyle = '#f4f0e4'; g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 1.4; g.stroke();
    circ(g, sx, sy - 2, 10); g.fillStyle = '#f4f0e4'; g.fill(); g.stroke();
    g.fillStyle = '#1a1a1a'; circ(g, sx - 4, sy - 2, 3); g.fill(); circ(g, sx + 4, sy - 2, 3); g.fill();
    P(g, 'M' + sx + ' ' + (sy + 2) + ' L' + (sx - 1.6) + ' ' + (sy + 5) + ' L' + (sx + 1.6) + ' ' + (sy + 5) + ' Z'); g.fill();
    if (q.model > 0) { line(g, sx - 3, sy + 8, sx - 3, sy + 11, 1, '#1a1a1a'); line(g, sx, sy + 8, sx, sy + 11, 1, '#1a1a1a'); line(g, sx + 3, sy + 8, sx + 3, sy + 11, 1, '#1a1a1a'); }
    K.text(g, '40%', 64, 92, 8, '#f0e0a0', { weight: 'bold', font: 'Arial,sans-serif' });
    if (q.model > 0) K.text(g, '硫酸尼古丁', 64, 44, 6.4, '#f0e0a0', { weight: 'bold' });
    // 罐顶
    ell(g, 64, y0, (x1 - x0) / 2, 7); g.fillStyle = lin(g, 0, y0 - 7, 0, y0 + 7, ['#e0e4d8', '#7a7e72']); g.fill(); ol(g, 2.2);
    ell(g, 64, y0, (x1 - x0) / 2 - 5, 4.5); g.strokeStyle = 'rgba(40,40,30,0.6)'; g.lineWidth = 1.2; g.stroke();
    K.rr(g, 74, y0 - 9, 12, 7, 2); g.fillStyle = lin(g, 0, y0 - 9, 0, y0 - 2, IRON); g.fill(); ol(g, 1.4);
    // 锈迹
    if (q.model > 0) { var rn = K.rng('canrust'); for (var k = 0; k < 22; k++) { var rx = x0 + rn() * (x1 - x0), ry = y0 + rn() * (y1 - y0); g.fillStyle = 'rgba(' + (120 + Math.floor(rn() * 50)) + ',58,22,' + (0.35 + rn() * 0.4) + ')'; ell(g, rx, ry, 2 + rn() * 5, 1.5 + rn() * 3, rn() * 3); g.fill(); } }
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(40, 24, 5, 86); }
  });

  // 笔记本电脑：葵的电脑，屏幕上是论坛帖子列表
  def('pc', function (g, q) {
    function lid() { P(g, 'M20 14 L108 14 L108 74 L20 74 Z'); }
    function kb() { P(g, 'M20 74 L108 74 L124 106 L4 106 Z'); }
    drop(g, q, function () { lid(); kb(); });
    kb(); g.fillStyle = lin(g, 0, 74, 0, 106, ['#e8eaf0', '#b0b4c0', '#7a7e8a']); g.fill(); ol(g, 2.4);
    for (var r = 0; r < 4; r++) for (var c = 0; c < 12; c++) {
      var t = r / 4, y = 78 + r * 5.6, w = 88 + t * 26, x = 64 - w / 2 + 2 + c * (w - 4) / 12;
      g.fillStyle = '#3a3c44'; g.fillRect(x, y, (w - 4) / 12 - 1.4, 4);
    }
    K.rr(g, 52, 99, 24, 5, 1.5); g.fillStyle = '#9a9ea8'; g.fill();
    lid(); g.fillStyle = lin(g, 0, 14, 0, 74, ['#d8dae2', '#8a8e98']); g.fill(); ol(g, 2.6);
    // 屏幕：论坛
    g.beginPath(); g.rect(26, 19, 76, 50); g.fillStyle = '#f4f6fa'; g.fill();
    g.fillStyle = '#3a4a7a'; g.fillRect(26, 19, 76, 8);
    if (q.model > 0) { g.fillStyle = '#ffffff'; g.fillRect(29, 22, 22, 2); g.fillStyle = '#c04050'; g.fillRect(92, 21, 7, 4); }
    for (var i = 0; i < 6; i++) {
      var yy = 31 + i * 6.3;
      g.fillStyle = i % 2 ? '#e6eaf2' : '#f4f6fa'; g.fillRect(26, yy - 1, 76, 6.3);
      g.fillStyle = i === 2 ? '#c03040' : '#2a3a8a'; g.fillRect(30, yy + 1.2, 6, 2.6);
      g.fillStyle = 'rgba(40,40,60,0.6)'; g.fillRect(39, yy + 1.4, 30 + ((i * 13) % 24), 2);
      if (q.model > 0) { g.fillStyle = 'rgba(90,90,110,0.6)'; g.fillRect(88, yy + 1.4, 10, 2); }
    }
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.28)'; K.poly(g, [26, 19, 60, 19, 26, 50]); g.fill(); }
    g.beginPath(); g.rect(26, 19, 76, 50); g.strokeStyle = '#1a1a20'; g.lineWidth = 1.6; g.stroke();
    if (q.model > 0) { K.rr(g, 84, 86, 10, 7, 2); g.fillStyle = '#f08ab8'; g.fill(); }
  });

  // 广播用循环带：车站广播用的方形卡带（单卷盘、无端循环磁带）
  def('cassette', function (g, q) {
    g.save(); g.translate(64, 64); g.rotate(0.06); g.translate(-64, -64);
    function shape() { K.rr(g, 10, 20, 108, 90, 5); }
    drop(g, q, shape);
    shape(); g.fillStyle = lin(g, 0, 20, 0, 110, ['#7a7468', '#4a463e', '#26241f']); g.fill(); ol(g, 2.6);
    // 窗口：单个大卷盘与绕出的带子
    K.rr(g, 20, 30, 74, 70, 4); g.fillStyle = 'rgba(20,18,16,0.85)'; g.fill(); g.strokeStyle = '#9a948a'; g.lineWidth = 1.2; g.stroke();
    circ(g, 54, 64, 28); g.fillStyle = rad(g, 50, 60, 6, 28, ['#6a4a30', '#3a2414', '#1a0e06']); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.2; g.stroke();
    if (q.model > 0) { for (var k = 0; k < 5; k++) { circ(g, 54, 64, 12 + k * 3.4); g.strokeStyle = 'rgba(160,120,80,0.25)'; g.lineWidth = 0.8; g.stroke(); } }
    circ(g, 54, 64, 10); g.fillStyle = lin(g, 0, 54, 0, 74, ['#f0f0f4', '#a0a0aa']); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.2; g.stroke();
    for (var s = 0; s < 3; s++) { var a = s / 3 * TAU; line(g, 54, 64, 54 + Math.cos(a) * 8, 64 + Math.sin(a) * 8, 2, '#5a5a62'); }
    // 带子从中心抽出、绕到前缘
    g.beginPath(); g.moveTo(58, 56); g.bezierCurveTo(80, 36, 98, 40, 104, 60); g.lineTo(104, 104); g.lineTo(28, 104); g.strokeStyle = '#2a1608'; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#7a4a22'; g.lineWidth = 1.6; g.stroke();
    // 压带轮
    circ(g, 104, 104, 4); g.fillStyle = '#d8d8e0'; g.fill(); ol(g, 1.2); circ(g, 28, 104, 4); g.fill(); ol(g, 1.2);
    // 标签（手写「旋律」字样用线代替）
    K.rr(g, 96, 26, 18, 70, 2); paper(g, q, 96, 26, 114, 96, '#fbf6e4', '#dcd0b0'); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1; g.stroke();
    g.fillStyle = '#c03030'; g.fillRect(96, 26, 18, 5);
    if (q.model > 0) { g.save(); g.translate(105, 36); g.rotate(PI / 2); scribble(g, 0, 0, 52, 2, 5, 'rgba(30,30,70,0.85)', 1.3, 'cart'); g.restore(); }
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.2)'; K.rr(g, 12, 22, 104, 5, 2.5); g.fill(); g.fillStyle = 'rgba(255,255,255,0.15)'; K.poly(g, [22, 32, 46, 32, 22, 70]); g.fill(); }
    g.restore();
  });

  // 剪接台：铝制磁带剪接块（45° 斜槽）+ 单面刀片 + 红色剪接胶带
  def('splice', function (g, q) {
    // 铝块（略带透视）
    function top() { P(g, 'M8 52 L104 30 L122 44 L26 68 Z'); }
    function front() { P(g, 'M8 52 L26 68 L26 84 L8 68 Z M26 68 L122 44 L122 60 L26 84 Z'); }
    drop(g, q, function () { top(); front(); });
    P(g, 'M26 68 L122 44 L122 60 L26 84 Z'); g.fillStyle = lin(g, 0, 44, 0, 84, ['#b8bec8', '#6a707a']); g.fill(); ol(g, 2.2);
    P(g, 'M8 52 L26 68 L26 84 L8 68 Z'); g.fillStyle = '#8a909a'; g.fill(); ol(g, 2.2);
    top(); g.fillStyle = lin(g, 8, 30, 122, 68, ALU); g.fill(); ol(g, 2.4);
    // 纵向导槽（放磁带）
    P(g, 'M16 54 L108 33 L113 37 L21 58 Z'); g.fillStyle = '#4a4e58'; g.fill();
    // 槽里的一段棕色磁带
    P(g, 'M16 54 L108 33 L110 35 L18 56 Z'); g.fillStyle = '#5a3418'; g.fill();
    // 45° 与 90° 切刀槽
    line(g, 58, 56, 74, 38, 2.2, '#2a2c34'); line(g, 80, 50, 78, 36, 2, '#2a2c34');
    if (q.light > 0) line(g, 12, 52, 102, 31, 1.2, 'rgba(255,255,255,0.8)');
    // 红色剪接胶带
    P(g, 'M60 49 L70 46.6 L71 49.6 L61 52 Z'); g.fillStyle = '#d02a2a'; g.fill();
    ell(g, 34, 100, 18, 9); g.fillStyle = lin(g, 0, 91, 0, 109, ['#e84040', '#8a1010']); g.fill(); ol(g, 2);
    ell(g, 34, 98, 8, 4); g.fillStyle = '#f4f0e8'; g.fill(); g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 1; g.stroke();
    P(g, 'M50 100 L66 112 L63 115 L48 104 Z'); g.fillStyle = '#d02a2a'; g.fill(); g.strokeStyle = OUT; g.lineWidth = 1; g.stroke();
    // 单面刀片
    g.save(); g.translate(92, 98); g.rotate(-0.25);
    P(g, 'M-24 -9 L24 -9 L24 9 L-24 9 Z'); g.fillStyle = lin(g, 0, -9, 0, 9, STEEL); g.fill(); ol(g, 1.8);
    g.fillStyle = lin(g, 0, -12, 0, -6, ['#c88a3a', '#6a4010']); g.fillRect(-24, -12, 48, 5); g.strokeStyle = OUT; g.lineWidth = 1.4; g.strokeRect(-24, -12, 48, 5);
    if (q.model > 0) { K.rr(g, -10, -3, 20, 5, 2.5); g.fillStyle = 'rgba(40,40,50,0.7)'; g.fill(); }
    if (q.light > 0) line(g, -22, 7, 22, 7, 1.2, 'rgba(255,255,255,0.9)');
    g.restore();
  });

  // 连指手套：白底红纹的毛线手套
  def('mitten', function (g, q) {
    g.save(); g.translate(64, 64); g.rotate(0.18); g.translate(-64, -64);
    function shape() { P(g, 'M36 112 L34 74 C30 50 34 18 62 14 C88 12 96 36 94 60 L94 72 C104 62 116 66 114 78 C110 92 100 100 92 104 L92 112 Z'); }
    drop(g, q, shape);
    shape(); knit(g, q, '#fbf8f2', '#c8c2b8', 34, 14, 110, 112); ol(g, 2.6);
    g.save(); shape(); g.clip();
    // 红色雪花与横纹
    g.fillStyle = '#c8303a'; g.fillRect(30, 80, 90, 6);
    if (q.model > 0) { g.fillStyle = '#c8303a'; for (var i = 0; i < 6; i++) { var x = 42 + i * 9; P(g, 'M' + x + ' 72 L' + (x + 3) + ' 75 L' + x + ' 78 L' + (x - 3) + ' 75 Z'); g.fill(); } }
    var sx = 64, sy = 44; g.strokeStyle = '#c8303a'; g.lineWidth = 2.4; g.lineCap = 'round';
    for (var k = 0; k < 3; k++) { var a = k * PI / 3; g.beginPath(); g.moveTo(sx - Math.cos(a) * 12, sy - Math.sin(a) * 12); g.lineTo(sx + Math.cos(a) * 12, sy + Math.sin(a) * 12); g.stroke(); }
    g.lineCap = 'butt';
    if (q.light > 0) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(78, 10, 40, 110); }
    g.restore();
    // 罗纹袖口
    K.rr(g, 32, 100, 62, 16, 4); knit(g, q, '#d8383e', '#8a1818', 32, 100, 32, 116); ol(g, 2.2);
    if (q.model > 0) { for (var j = 0; j < 12; j++) line(g, 36 + j * 5, 102, 36 + j * 5, 114, 1, 'rgba(60,0,0,0.4)'); }
    g.restore();
  });

  // 相机背带：红黑编织的相机背带，两端皮套与金属环（凶器）
  def('strap', function (g, q) {
    var pts = [[16, 28], [54, 16], [104, 30], [100, 62], [36, 66], [24, 96], [66, 112], [112, 100]];
    function path() { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length - 1; i++) { var mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; g.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); }
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (q.light > 0) { g.save(); K.shadow(g, q, 6, 'rgba(0,0,0,0.5)', 2, 4); path(); g.strokeStyle = '#000'; g.lineWidth = 15; g.stroke(); g.restore(); }
    path(); g.strokeStyle = OUT; g.lineWidth = 17; g.stroke();
    path(); g.strokeStyle = '#1c1c20'; g.lineWidth = 13; g.stroke();
    path(); g.strokeStyle = '#c02a30'; g.lineWidth = 5; g.stroke();
    if (q.model > 0) { g.setLineDash && g.setLineDash([2, 3]); path(); g.strokeStyle = 'rgba(255,220,200,0.55)'; g.lineWidth = 1.2; g.stroke(); g.setLineDash && g.setLineDash([]); }
    if (q.light > 0) { g.save(); g.translate(-1.5, -2.5); path(); g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 2; g.stroke(); g.restore(); }
    g.lineCap = 'butt';
    // 两端皮套 + 金属环
    var ends = [[16, 28, -2.8], [112, 100, 0]];
    for (var e = 0; e < 2; e++) {
      g.save(); g.translate(ends[e][0], ends[e][1]); g.rotate(ends[e][2]);
      K.rr(g, -6, -8, 16, 16, 3); g.fillStyle = lin(g, 0, -8, 0, 8, ['#6a4428', '#2a160a']); g.fill(); ol(g, 1.8);
      g.beginPath(); g.arc(14, 0, 6, 0, TAU); g.strokeStyle = OUT; g.lineWidth = 4.5; g.stroke(); g.strokeStyle = lin(g, 8, -6, 20, 6, STEEL); g.lineWidth = 2.6; g.stroke();
      g.restore();
    }
  });

  // 订货簿：冰见洋果子店的订货簿（摊开，一行被红笔圈出）
  def('orderbook', function (g, q) {
    function shape() { P(g, 'M6 30 L62 24 L66 28 L70 24 L122 30 L122 106 L70 104 L66 108 L62 104 L6 106 Z'); }
    drop(g, q, shape);
    // 封皮（深绿布面）露出边缘
    shape(); g.fillStyle = lin(g, 0, 24, 0, 108, ['#3a5a48', '#1e3426']); g.fill(); ol(g, 2.4);
    // 两页
    P(g, 'M10 33 L62 28 L64 101 L10 102 Z'); paper(g, q, 10, 28, 64, 102, '#fbf6e6', '#e0d4b8'); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 1; g.stroke();
    P(g, 'M68 28 L118 33 L118 102 L66 101 Z'); paper(g, q, 66, 28, 118, 102, '#f8f2e0', '#d8ccb0'); g.stroke();
    // 装订阴影
    g.fillStyle = lin(g, 56, 0, 74, 0, ['rgba(80,60,30,0)', 'rgba(80,60,30,0.4)', 'rgba(80,60,30,0)']); g.fillRect(56, 28, 18, 74);
    // 表格线
    g.strokeStyle = 'rgba(80,110,160,0.55)'; g.lineWidth = 0.9;
    for (var r = 0; r < 9; r++) { var y = 40 + r * 7; g.beginPath(); g.moveTo(12, y); g.lineTo(62, y - 0.5); g.moveTo(68, y - 0.5); g.lineTo(116, y); g.stroke(); }
    g.strokeStyle = 'rgba(190,60,60,0.55)'; g.beginPath(); g.moveTo(24, 34); g.lineTo(24, 100); g.moveTo(80, 33); g.lineTo(80, 100); g.stroke();
    // 手写条目
    if (q.model > 0) { scribble(g, 13, 38, 9, 9, 7, 'rgba(30,30,60,0.75)', 1.1, 'ob0'); scribble(g, 27, 38, 32, 9, 7, 'rgba(30,30,60,0.8)', 1.1, 'ob1'); scribble(g, 69, 38, 9, 6, 7, 'rgba(30,30,60,0.75)', 1.1, 'ob2'); scribble(g, 83, 38, 30, 6, 7, 'rgba(30,30,60,0.8)', 1.1, 'ob3'); }
    else { g.fillStyle = 'rgba(30,30,60,0.55)'; for (var k = 0; k < 8; k++) { g.fillRect(27, 37 + k * 7, 28, 1.6); } }
    // 红笔圈出的一行
    ell(g, 96, 66, 24, 6, -0.02); g.strokeStyle = 'rgba(200,20,30,0.9)'; g.lineWidth = 2; g.stroke();
    // 书签绳
    P(g, 'M66 101 C68 110 62 116 66 124'); g.strokeStyle = OUT; g.lineWidth = 3.4; g.stroke(); g.strokeStyle = '#c03040'; g.lineWidth = 2; g.stroke();
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.22)'; K.poly(g, [10, 33, 40, 30, 10, 60]); g.fill(); }
  });

  // 转车台：俯视的铁道转车台（圆形坑 + 中间的旋转桥 + 放射状股道）
  def('turntable', function (g, q) {
    var cx = 64, cy = 66, R = 50, i;
    drop(g, q, function () { circ(g, cx, cy, R + 4); });
    // 放射股道（坑外）
    for (i = 0; i < 5; i++) {
      var a = -PI * 0.15 - i * PI * 0.17;
      g.save(); g.translate(cx, cy); g.rotate(a);
      g.fillStyle = '#5a4a3a'; g.fillRect(R - 2, -6, 18, 12);
      line(g, R - 2, -4, R + 16, -4, 1.8, '#c8ccd4'); line(g, R - 2, 4, R + 16, 4, 1.8, '#c8ccd4');
      g.restore();
    }
    // 坑沿（石砌）+ 坑底
    circ(g, cx, cy, R + 4); g.fillStyle = lin(g, cx - R, cy - R, cx + R, cy + R, ['#b8b4ac', '#7a766e', '#4a4640']); g.fill(); ol(g, 2.6);
    circ(g, cx, cy, R - 3); g.fillStyle = rad(g, cx, cy, 8, R, ['#4a4238', '#2e2822', '#1a1612']); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.6; g.stroke();
    if (q.model > 0) { for (i = 0; i < 24; i++) { var b = i / 24 * TAU; line(g, cx + Math.cos(b) * (R - 3), cy + Math.sin(b) * (R - 3), cx + Math.cos(b) * (R + 4), cy + Math.sin(b) * (R + 4), 1, 'rgba(40,36,30,0.5)'); } }
    // 环形轨道
    circ(g, cx, cy, R - 8); g.strokeStyle = '#2a2622'; g.lineWidth = 4; g.stroke(); g.strokeStyle = '#a8acb4'; g.lineWidth = 1.6; g.stroke();
    // 雪
    if (q.light > 0) { g.save(); circ(g, cx, cy, R + 4); g.clip(); g.fillStyle = 'rgba(255,255,255,0.55)'; ell(g, cx - 30, cy - 30, 24, 10, -0.7); g.fill(); ell(g, cx + 26, cy + 38, 18, 7, -0.6); g.fill(); g.restore(); }
    // 旋转桥（钢梁 + 两根钢轨）
    g.save(); g.translate(cx, cy); g.rotate(-0.5);
    K.rr(g, -R + 2, -11, (R - 2) * 2, 22, 2); g.fillStyle = lin(g, 0, -11, 0, 11, ['#5a5e66', '#2e3036', '#16181c']); g.fill(); ol(g, 2.2);
    if (q.model > 0) { for (i = -5; i <= 5; i++) { g.fillStyle = '#6a4a30'; g.fillRect(i * 8.4 - 2, -9, 4, 18); } }
    line(g, -R + 2, -5, R - 2, -5, 2.4, '#d8dce4'); line(g, -R + 2, 5, R - 2, 5, 2.4, '#d8dce4');
    // 中心枢轴 + 操纵小屋
    circ(g, 0, 0, 5); g.fillStyle = lin(g, 0, -5, 0, 5, IRON); g.fill(); ol(g, 1.4);
    K.rr(g, R - 18, -16, 14, 10, 1.5); g.fillStyle = '#7a3a2a'; g.fill(); ol(g, 1.4);
    g.restore();
  });

  // 操纵杆：转车台小屋里的铁操纵杆（扇形齿板 + 卡销）
  def('lever', function (g, q) {
    function base() { K.rr(g, 22, 96, 84, 20, 3); }
    function quad() { g.beginPath(); g.moveTo(64, 100); g.arc(64, 100, 44, PI * 1.12, PI * 1.88); g.closePath(); }
    drop(g, q, function () { base(); quad(); g.rect(78, 8, 14, 90); });
    // 扇形齿板
    quad(); g.fillStyle = lin(g, 20, 56, 108, 100, IRON); g.fill(); ol(g, 2.4);
    if (q.model > 0) { for (var i = 0; i <= 8; i++) { var a = PI * 1.15 + i * (PI * 0.7 / 8); line(g, 64 + Math.cos(a) * 36, 100 + Math.sin(a) * 36, 64 + Math.cos(a) * 43, 100 + Math.sin(a) * 43, 2, '#0a0a0c'); } }
    g.beginPath(); g.arc(64, 100, 30, PI * 1.14, PI * 1.86); g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 1.2; g.stroke();
    // 底座
    base(); g.fillStyle = lin(g, 0, 96, 0, 116, ['#5a5e66', '#1e2026']); g.fill(); ol(g, 2.4);
    for (var b = 0; b < 4; b++) { circ(g, 30 + b * 23, 106, 2.6); g.fillStyle = lin(g, 0, 103, 0, 109, STEEL); g.fill(); }
    // 杆身（向右倾）
    g.save(); g.translate(64, 100); g.rotate(0.38);
    K.rr(g, -5, -86, 10, 86, 3); g.fillStyle = lin(g, -5, 0, 5, 0, IRON); g.fill(); ol(g, 2.2);
    // 卡销连杆
    line(g, -3, -70, -3, -40, 2.6, '#0a0a0c'); line(g, -3, -70, -3, -40, 1.2, '#8a8e98');
    K.rr(g, -9, -42, 12, 6, 2); g.fillStyle = lin(g, 0, -42, 0, -36, STEEL); g.fill(); ol(g, 1.2);
    // 红色握把 + 卡销把手
    K.rr(g, -8, -104, 16, 22, 6); g.fillStyle = lin(g, -8, 0, 8, 0, ['#e85a4a', '#a01818', '#5a0808']); g.fill(); ol(g, 2.2);
    K.rr(g, -14, -80, 12, 5, 2); g.fillStyle = lin(g, 0, -80, 0, -75, STEEL); g.fill(); ol(g, 1.2);
    if (q.light > 0) { line(g, -2, -84, -2, -6, 1.2, 'rgba(255,255,255,0.4)'); hl(g, q, -3, -98, 2, 5, 0, 0.5); }
    g.restore();
    circ(g, 64, 100, 6); g.fillStyle = lin(g, 0, 94, 0, 106, STEEL); g.fill(); ol(g, 1.6);
  });

  // 监视器：显像管监视器，画面分成四格
  def('monitor', function (g, q) {
    function shape() { K.rr(g, 8, 14, 112, 88, 8); P(g, 'M40 102 L88 102 L96 118 L32 118 Z'); }
    drop(g, q, shape);
    P(g, 'M40 100 L88 100 L96 118 L32 118 Z'); g.fillStyle = lin(g, 0, 100, 0, 118, ['#6a6a70', '#2e2e34']); g.fill(); ol(g, 2.2);
    K.rr(g, 8, 14, 112, 88, 8); g.fillStyle = lin(g, 0, 14, 0, 102, ['#5a5a62', '#2a2a30', '#18181c']); g.fill(); ol(g, 2.6);
    // 屏幕（略鼓）
    K.rr(g, 16, 21, 86, 70, 10); g.fillStyle = '#060a08'; g.fill(); g.strokeStyle = '#0a0a0c'; g.lineWidth = 2; g.stroke();
    var cells = [['#3a5a4a', '#8aa89a'], ['#2a3a5a', '#7a8ab0'], ['#4a4a40', '#a8a890'], ['#3a4a52', '#8a9aa8']];
    g.save(); K.rr(g, 18, 23, 82, 66, 9); g.clip();
    for (var i = 0; i < 4; i++) {
      var x = 18 + (i % 2) * 41.5, y = 23 + Math.floor(i / 2) * 33.5, w = 40.5, h = 32.5;
      g.fillStyle = lin(g, 0, y, 0, y + h, [cells[i][1], cells[i][0]]); g.fillRect(x, y, w, h);
      // 简单的场景：月台 / 走廊 / 门 / 转车台
      g.fillStyle = 'rgba(10,14,12,0.6)';
      if (i === 0) { P(g, 'M' + x + ' ' + (y + h) + ' L' + (x + w * 0.45) + ' ' + (y + h * 0.45) + ' L' + (x + w * 0.55) + ' ' + (y + h * 0.45) + ' L' + (x + w) + ' ' + (y + h) + ' Z'); g.fill(); }
      else if (i === 1) { g.fillRect(x + w * 0.3, y + h * 0.25, w * 0.4, h * 0.75); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x + w * 0.42, y + h * 0.35, w * 0.16, h * 0.3); }
      else if (i === 2) { g.fillRect(x, y + h * 0.65, w, h * 0.35); g.fillRect(x + w * 0.6, y + h * 0.2, w * 0.25, h * 0.5); }
      else { ell(g, x + w * 0.5, y + h * 0.62, w * 0.36, h * 0.22); g.fill(); g.fillStyle = 'rgba(200,210,220,0.5)'; g.fillRect(x + w * 0.15, y + h * 0.58, w * 0.7, h * 0.08); }
      if (q.model > 0) { g.fillStyle = 'rgba(240,250,240,0.85)'; g.fillRect(x + 2, y + 2, 10, 3); g.fillStyle = 'rgba(255,60,60,0.9)'; g.fillRect(x + w - 6, y + 2, 3, 3); }
    }
    // 分格线
    g.fillStyle = '#e8ece8'; g.fillRect(58.5, 23, 1.2, 66); g.fillRect(18, 55.5, 82, 1.2);
    // 扫描线
    if (q.model > 0) { g.fillStyle = 'rgba(0,0,0,0.18)'; for (var s = 0; s < 33; s++) g.fillRect(18, 23 + s * 2, 82, 0.8); }
    if (q.light > 0) { g.fillStyle = rad(g, 46, 40, 4, 60, ['rgba(255,255,255,0.22)', 'rgba(255,255,255,0)']); g.fillRect(18, 23, 82, 66); }
    g.restore();
    // 右侧按钮
    for (var k = 0; k < 4; k++) { circ(g, 111, 32 + k * 12, 3); g.fillStyle = lin(g, 0, 29 + k * 12, 0, 35 + k * 12, ['#b0b0b8', '#4a4a52']); g.fill(); ol(g, 1); }
    circ(g, 111, 86, 2.4); g.fillStyle = '#40e060'; g.fill(); if (q.light > 0) K.glow(g, 111, 86, 6, '#40e060', 0.5);
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.18)'; K.rr(g, 11, 16, 106, 4, 2); g.fill(); }
  });
})(typeof window !== 'undefined' ? window : globalThis);
