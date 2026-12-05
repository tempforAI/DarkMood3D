/* DARK MOOD Ⅳ《不归谷审判》新增证据图标（128x128 设计坐标，透明背景）
 * 风格同 icons.js / icons3.js：半写实手绘物件、左上主光、深色外轮廓、轻投影；主体约占画面 80%。
 * 同名定义会覆盖旧定义（本文件最后加载）。
 * q.model 控制细节数量，q.light 控制投影 / 高光，q.tex 控制纸 / 木 / 布纹理。只用 ES5 + Canvas 2D 基础 API，绘制确定性。
 */
(function (root) {
  'use strict';
  var DM = root.DM = root.DM || {};
  var K = DM.HK;
  if (!K || !DM.HDIcon) return;
  var PI = Math.PI, TAU = PI * 2;

  /* ---------------- 共用（与 icons.js / icons3.js 同款） ---------------- */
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
  // 描边形物件（绳、链、杖）的投影
  function dropStroke(g, q, pathFn, w) {
    g.save();
    g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = '#000';
    if (q.light > 0) {
      K.shadow(g, q, 5, 'rgba(255,236,210,0.3)', 0, 0); pathFn(); g.stroke();
      K.shadow(g, q, 6, 'rgba(0,0,0,0.5)', 2.5, 4); pathFn(); g.stroke();
    } else { g.translate(3, 4); g.strokeStyle = 'rgba(0,0,0,0.35)'; pathFn(); g.stroke(); }
    g.restore();
  }
  function hl(g, q, x, y, rx, ry, rot, a) { if (q.light <= 0) return; g.fillStyle = 'rgba(255,255,255,' + (a || 0.55) + ')'; K.ellipse(g, x, y, rx, ry, rot || 0); g.fill(); }
  function line(g, x0, y0, x1, y1, w, c) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
  function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, TAU); }
  function ell(g, x, y, rx, ry, rot) { K.ellipse(g, x, y, rx, ry, rot || 0); }
  var STEEL = [[0, '#ffffff'], [0.22, '#c8ced8'], [0.48, '#788090'], [0.66, '#b4bac6'], [1, '#383c46']];
  var SILVER = [[0, '#ffffff'], [0.3, '#dfe3ea'], [0.55, '#8c929e'], [0.75, '#c8ccd6'], [1, '#4a4e58']];
  var GOLD = [[0, '#fff6c8'], [0.28, '#eac46c'], [0.55, '#a8782c'], [0.74, '#dcae54'], [1, '#583810']];
  var IRON = [[0, '#9a9ea8'], [0.3, '#5a5e68'], [0.6, '#2e3038'], [1, '#121418']];
  var WOOD = [[0, '#c8925e'], [0.45, '#8a5a32'], [1, '#4a2a12']];
  var WALNUT = [[0, '#9a6a42'], [0.5, '#5e3a1e'], [1, '#2a1608']];
  var HEMP = ['#f2e2b6', '#b89462', '#6a4c26'];
  function wood(g, q, x0, y0, x1, y1, dir, st) {
    g.fillStyle = lin(g, x0, y0, x1, y1, st || WOOD); g.fill();
    if (q.tex > 0) { g.save(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'wood', { c1: '#9a8070', c2: '#ffffff', planks: 1, dir: dir || 'h', seed: 5, gap: '#ffffff', ring: 3 }, 64, 0, 0, 0.6); g.restore(); }
  }
  function paper(g, q, x0, y0, x1, y1, c1, c2) {
    g.fillStyle = lin(g, x0, y0, x1, y1, [c1 || '#fffaf0', c2 || '#dccfb0']); g.fill();
    if (q.tex > 0) { g.save(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'paper', { c1: '#d8d0c0', c2: '#ffffff', seed: 19 }, 64, 0, 0, 0.7); g.restore(); }
  }
  function cloth(g, q, st, x0, y0, x1, y1, threads) {
    g.fillStyle = lin(g, x0, y0, x1, y1, st); g.fill();
    if (q.tex > 0) { g.save(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'fabric', { c1: '#a8a8a8', c2: '#ffffff', threads: threads || 32, seed: 7 }, 40, 0, 0, 0.5); g.restore(); }
  }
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
  // 三次贝塞尔采样：b=[x0,y0,x1,y1,x2,y2,x3,y3]
  function bez(b, n, out) {
    out = out || [];
    for (var i = out.length ? 1 : 0; i <= n; i++) {
      var t = i / n, u = 1 - t;
      out.push([u * u * u * b[0] + 3 * u * u * t * b[2] + 3 * u * t * t * b[4] + t * t * t * b[6],
        u * u * u * b[1] + 3 * u * u * t * b[3] + 3 * u * t * t * b[5] + t * t * t * b[7]]);
    }
    return out;
  }
  function polyPath(g, pts) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); }
  // 捻绳：沿点列描一条带捻纹的绳子
  function rope(g, q, pts, w, cols) {
    cols = cols || HEMP;
    g.lineCap = 'round'; g.lineJoin = 'round';
    polyPath(g, pts); g.strokeStyle = OUT; g.lineWidth = w + 3.4; g.stroke();
    polyPath(g, pts); g.strokeStyle = cols[1]; g.lineWidth = w; g.stroke();
    if (q.light > 0) { g.save(); g.translate(-w * 0.16, -w * 0.2); polyPath(g, pts); g.strokeStyle = K.rgba(cols[0], 0.75); g.lineWidth = w * 0.32; g.stroke(); g.restore(); }
    if (q.model > 0) {
      var acc = 0, step = w * 0.75, i;
      g.strokeStyle = K.rgba(cols[2], 0.8); g.lineWidth = Math.max(1, w * 0.16);
      for (i = 1; i < pts.length; i++) {
        var dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1], d = Math.sqrt(dx * dx + dy * dy) || 1;
        acc += d;
        while (acc >= step) {
          acc -= step;
          var f = 1 - acc / d, px = pts[i - 1][0] + dx * f, py = pts[i - 1][1] + dy * f, tx = dx / d, ty = dy / d, nx = -ty, ny = tx, h = w * 0.46;
          g.beginPath(); g.moveTo(px - nx * h - tx * h * 0.7, py - ny * h - ty * h * 0.7); g.lineTo(px + nx * h + tx * h * 0.7, py + ny * h + ty * h * 0.7); g.stroke();
        }
      }
    }
    g.lineCap = 'butt';
  }
  // 小圆珠（念珠、球链）
  function bead(g, q, x, y, r, st) {
    circ(g, x, y, r); g.fillStyle = rad(g, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.1, st); g.fill();
    g.strokeStyle = OUT; g.lineWidth = Math.max(0.8, r * 0.24); g.stroke();
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.6)'; ell(g, x - r * 0.38, y - r * 0.42, r * 0.32, r * 0.2, -0.6); g.fill(); }
  }
  var FONT_SERIF = '"Songti SC","STSong","SimSun","Noto Serif CJK SC","WenQuanYi Zen Hei",serif';
  var FONT_SANS = '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC","WenQuanYi Zen Hei",sans-serif';

  /* =================================================================
   * 第四部
   * ================================================================= */

  // 杜鹃钟：胡桃木屋形布谷鸟钟。山墙小门里探出木杜鹃，钟摆刻着雏菊，两只松果形钟锤
  def('cuckoo_clock', function (g, q) {
    var i;
    function house() { P(g, 'M64 4 L120 40 L104 40 L104 86 L24 86 L24 40 L8 40 Z'); }
    drop(g, q, function () { house(); circ(g, 64, 108, 11); K.rr(g, 34, 96, 14, 28, 7); K.rr(g, 80, 92, 14, 28, 7); });
    // 链条
    var chains = [[41, 86, 96], [87, 86, 92]];
    for (i = 0; i < 2; i++) {
      var cx = chains[i][0];
      line(g, cx, chains[i][1], cx, chains[i][2], 3, OUT);
      if (q.model > 0) { for (var y = chains[i][1] + 1; y < chains[i][2]; y += 3.2) { ell(g, cx, y, 1.3, 1.7); g.strokeStyle = '#d8b060'; g.lineWidth = 0.9; g.stroke(); } }
      else line(g, cx, chains[i][1], cx, chains[i][2], 1.4, '#c8a050');
    }
    // 松果钟锤
    var wts = [[41, 96, 28], [87, 92, 28]];
    for (i = 0; i < 2; i++) {
      var wx = wts[i][0], wy = wts[i][1], wh = wts[i][2];
      P(g, 'M' + wx + ' ' + wy + ' C' + (wx + 11) + ' ' + (wy + 2) + ' ' + (wx + 10) + ' ' + (wy + wh - 6) + ' ' + wx + ' ' + (wy + wh) + ' C' + (wx - 10) + ' ' + (wy + wh - 6) + ' ' + (wx - 11) + ' ' + (wy + 2) + ' ' + wx + ' ' + wy + ' Z');
      g.fillStyle = lin(g, wx - 8, 0, wx + 8, 0, [[0, '#a8783a'], [0.4, '#5a3a14'], [1, '#1e1206']]); g.fill(); ol(g, 2);
      if (q.model > 0) {
        g.strokeStyle = 'rgba(20,10,4,0.75)'; g.lineWidth = 1;
        for (var r = 0; r < 5; r++) { var yy = wy + 5 + r * 4.2, hw = 8.5 - Math.abs(r - 1.5) * 1.3; for (var c = -1; c <= 1; c += 2) { g.beginPath(); g.moveTo(wx, yy + 2); g.quadraticCurveTo(wx + c * hw * 0.6, yy - 1, wx + c * hw, yy + 1.5); g.stroke(); } }
      }
      if (q.light > 0) { g.fillStyle = 'rgba(255,230,180,0.35)'; ell(g, wx - 3, wy + 8, 1.6, 5); g.fill(); }
    }
    // 钟摆
    line(g, 64, 84, 64, 102, 4, OUT); line(g, 64, 84, 64, 102, 2, '#d0a050');
    circ(g, 64, 108, 10); g.fillStyle = lin(g, 54, 98, 74, 118, GOLD); g.fill(); ol(g, 2);
    for (i = 0; i < 8; i++) { var a = i / 8 * TAU; ell(g, 64 + Math.cos(a) * 4.2, 108 + Math.sin(a) * 4.2, 2.6, 1.2, a); g.fillStyle = 'rgba(255,252,240,0.92)'; g.fill(); }
    circ(g, 64, 108, 1.8); g.fillStyle = '#e8a020'; g.fill();
    // 屋身 + 山墙
    house(); wood(g, q, 24, 4, 104, 86, 'v', WALNUT); ol(g, 2.6);
    if (q.light > 0) { g.save(); house(); g.clip(); g.fillStyle = lin(g, 24, 0, 104, 0, ['rgba(255,230,190,0.12)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.3)']); g.fillRect(0, 0, 128, 90); g.restore(); }
    // 屋顶板（两坡，压出屋檐）
    var roofs = ['M64 2 L122 40 L116 44 L64 11 Z', 'M64 2 L6 40 L12 44 L64 11 Z'];
    for (i = 0; i < 2; i++) {
      P(g, roofs[i]); g.fillStyle = lin(g, 0, 2, 0, 44, ['#5a3418', '#2e1808']); g.fill(); ol(g, 2);
      if (q.model > 0) { g.save(); P(g, roofs[i]); g.clip(); g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 0.9; for (var k = 1; k < 6; k++) { var t = k / 6; g.beginPath(); g.moveTo(64 + (i ? -58 : 58) * t, 2 + 38 * t); g.lineTo(64 + (i ? -52 : 52) * t, 11 + 33 * t + 1); g.stroke(); } g.restore(); }
    }
    // 屋檐下的雕花叶
    if (q.model > 0) {
      g.fillStyle = '#6a4220'; g.strokeStyle = OUT; g.lineWidth = 1;
      for (i = 0; i < 4; i++) { var lx = 28 + i * 24; P(g, 'M' + lx + ' 41 C' + (lx + 4) + ' 46 ' + (lx + 10) + ' 46 ' + (lx + 12) + ' 41 Z'); g.fill(); g.stroke(); }
    }
    // 山墙小门 + 探出的木杜鹃
    K.rr(g, 55, 18, 18, 17, 2); g.fillStyle = '#120a04'; g.fill(); ol(g, 1.6);
    P(g, 'M73 18 L80 20 L80 33 L73 35 Z'); g.fillStyle = lin(g, 73, 0, 80, 0, ['#8a5a30', '#4a2a10']); g.fill(); ol(g, 1.2);
    line(g, 52, 32, 70, 32, 2, '#3a2410');
    P(g, 'M62 31 C54 32 50 28 52 24 C54 20 60 20 64 22 L72 18 L70 25 C70 30 66 31 62 31 Z'); g.fillStyle = lin(g, 0, 18, 0, 32, ['#c88a4a', '#7a4418']); g.fill(); ol(g, 1.4);
    circ(g, 52.5, 23, 3.6); g.fillStyle = '#a06a32'; g.fill(); ol(g, 1.2);
    P(g, 'M49.5 22 L44 23.5 L49.5 25 Z'); g.fillStyle = '#e8b030'; g.fill(); g.strokeStyle = OUT; g.lineWidth = 0.8; g.stroke();
    circ(g, 52, 22.2, 0.9); g.fillStyle = '#000'; g.fill();
    if (q.model > 0) { g.strokeStyle = 'rgba(40,20,6,0.7)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(58, 26); g.quadraticCurveTo(63, 25, 67, 23); g.stroke(); }
    // 钟面
    circ(g, 64, 61, 18.5); g.fillStyle = lin(g, 46, 43, 82, 79, GOLD); g.fill(); ol(g, 2);
    circ(g, 64, 61, 15.5); g.fillStyle = rad(g, 59, 56, 2, 17, ['#fffdf2', '#efe4c8', '#c8b890']); g.fill(); g.strokeStyle = 'rgba(60,40,10,0.5)'; g.lineWidth = 0.8; g.stroke();
    for (i = 0; i < 12; i++) { var b = i / 12 * TAU, r0 = i % 3 === 0 ? 10.5 : 12.5; line(g, 64 + Math.cos(b) * r0, 61 + Math.sin(b) * r0, 64 + Math.cos(b) * 14.2, 61 + Math.sin(b) * 14.2, i % 3 === 0 ? 2 : 1, '#2a1a0c'); }
    // 指针：9 时 29 分（总是慢几分钟）
    var ha = (9 + 29 / 60) / 12 * TAU - PI / 2, ma = 29 / 60 * TAU - PI / 2;
    line(g, 64, 61, 64 + Math.cos(ha) * 8, 61 + Math.sin(ha) * 8, 2.6, '#1a100a'); line(g, 64, 61, 64 + Math.cos(ma) * 12.5, 61 + Math.sin(ma) * 12.5, 1.6, '#1a100a');
    circ(g, 64, 61, 1.8); g.fillStyle = '#1a100a'; g.fill();
    if (q.light > 0) { hl(g, q, 58, 54, 5, 2.4, -0.7, 0.45); line(g, 27, 44, 27, 84, 1.4, 'rgba(255,230,190,0.3)'); }
  });

  // 绞索：从铁环垂下的一段旧绳，刑务官结的绕圈下面是一个绳圈
  def('noose', function (g, q) {
    var i;
    g.save(); g.translate(64, 64); g.rotate(-0.06); g.translate(-64, -64);
    var stand = bez([64, 16, 63, 22, 65, 26, 64, 32], 6);
    var loop = bez([60, 66, 28, 76, 24, 118, 62, 120], 16); bez([62, 120, 102, 122, 100, 78, 68, 66], 16, loop);
    dropStroke(g, q, function () { polyPath(g, loop); }, 10);
    dropStroke(g, q, function () { polyPath(g, stand); g.moveTo(64, 30); g.lineTo(64, 68); }, 14);
    rope(g, q, loop, 7);
    rope(g, q, stand, 7);
    // 铁环
    g.beginPath(); g.arc(64, 11, 7, 0, TAU); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); g.strokeStyle = lin(g, 57, 4, 71, 18, IRON); g.lineWidth = 3.4; g.stroke();
    if (q.light > 0) { g.beginPath(); g.arc(64, 11, 7, PI * 1.05, PI * 1.5); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1.2; g.stroke(); }
    // 刑务官结的绕圈
    var n = K.byModel(q, 6, 8, 9);
    for (i = 0; i < n; i++) {
      var y = 30 + i * (38 / n), h = 38 / n + 0.6;
      K.rr(g, 54, y, 20, h, h / 2); g.fillStyle = lin(g, 54, 0, 74, 0, [[0, HEMP[0]], [0.45, HEMP[1]], [1, HEMP[2]]]); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.5; g.stroke();
      if (q.model > 0) { line(g, 58, y + h * 0.75, 70, y + h * 0.2, 0.8, 'rgba(90,60,24,0.6)'); }
    }
    if (q.light > 0) line(g, 57, 31, 57, 67, 1.2, 'rgba(255,248,220,0.5)');
    g.restore();
  });

  // 白头巾：执行用的白布头巾（袋状，下缘有收口的系绳）
  def('hood', function (g, q) {
    function shape() { P(g, 'M30 112 C26 92 24 70 28 50 C32 24 46 10 64 10 C84 10 98 26 101 50 C104 72 102 94 100 112 C90 117 80 110 70 114 C58 118 46 110 30 112 Z'); }
    drop(g, q, shape);
    shape(); cloth(g, q, [[0, '#ffffff'], [0.5, '#e8e6e0'], [1, '#a6a49e']], 30, 10, 102, 116, 40); ol(g, 2.6);
    g.save(); shape(); g.clip();
    if (q.light > 0) { g.fillStyle = rad(g, 48, 36, 6, 80, ['rgba(255,255,255,0.5)', 'rgba(255,255,255,0)', 'rgba(60,64,80,0.28)']); g.fillRect(0, 0, 128, 128); }
    // 褶皱
    var folds = [[42, 110, 46, 86, 52, 70], [64, 114, 61, 92, 64, 74], [86, 110, 84, 90, 80, 72], [94, 70, 88, 56, 84, 40]];
    for (var i = 0; i < folds.length; i++) {
      var f = folds[i];
      g.beginPath(); g.moveTo(f[0], f[1]); g.quadraticCurveTo(f[2], f[3], f[4], f[5]); g.strokeStyle = 'rgba(80,84,100,0.28)'; g.lineWidth = 3.4; g.stroke();
      if (q.light > 0) { g.beginPath(); g.moveTo(f[0] - 2.5, f[1]); g.quadraticCurveTo(f[2] - 2.5, f[3], f[4] - 2.5, f[5]); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 1.4; g.stroke(); }
    }
    // 顶缝
    if (q.model > 0) { g.setLineDash && g.setLineDash([2, 2.4]); g.beginPath(); g.moveTo(63, 11); g.quadraticCurveTo(60, 30, 64, 52); g.strokeStyle = 'rgba(90,90,100,0.5)'; g.lineWidth = 1; g.stroke(); g.setLineDash && g.setLineDash([]); }
    // 收口的布管
    g.beginPath(); g.moveTo(26, 98); g.bezierCurveTo(46, 104, 82, 104, 104, 97); g.strokeStyle = 'rgba(80,84,100,0.35)'; g.lineWidth = 1.4; g.stroke();
    if (q.model > 0) { for (var k = 0; k < 9; k++) { var x = 34 + k * 7.5; line(g, x, 100.5, x + 1, 108, 1, 'rgba(80,84,100,0.3)'); } }
    g.restore();
    // 系绳
    var c1 = bez([62, 102, 58, 110, 52, 114, 50, 124], 8), c2 = bez([66, 102, 70, 110, 76, 113, 78, 122], 8);
    rope(g, q, c1, 2.6, ['#ffffff', '#d8d6d0', '#8a8880']); rope(g, q, c2, 2.6, ['#ffffff', '#d8d6d0', '#8a8880']);
    ell(g, 64, 102, 4.4, 3.4); g.fillStyle = lin(g, 60, 99, 68, 105, ['#ffffff', '#b8b6b0']); g.fill(); ol(g, 1.4);
  });

  // 黄色雨衣：带兜帽的黄色塑胶雨衣（挂着），兜帽系绳打着结
  def('raincoat', function (g, q) {
    var i;
    function shape() { P(g, 'M46 30 C40 12 52 4 64 4 C76 4 88 12 82 30 L106 40 C112 56 116 76 117 96 L102 100 L96 60 L100 121 L28 121 L32 60 L26 100 L11 96 C12 76 16 56 22 40 Z'); }
    drop(g, q, shape);
    shape(); g.fillStyle = lin(g, 14, 8, 112, 118, ['#fff4a0', '#f4cc1c', '#c89a08', '#8a6404']); g.fill(); ol(g, 2.6);
    g.save(); shape(); g.clip();
    // 袖子与身侧的暗部
    g.fillStyle = 'rgba(120,70,0,0.25)';
    P(g, 'M22 40 C16 56 12 76 11 96 L26 100 L32 60 Z'); g.fill();
    g.fillStyle = 'rgba(110,60,0,0.38)';
    P(g, 'M106 40 C112 56 116 76 117 96 L102 100 L96 60 Z'); g.fill();
    g.fillStyle = 'rgba(110,60,0,0.22)'; g.fillRect(86, 30, 16, 92);
    line(g, 32, 60, 34, 120, 1.6, 'rgba(110,60,0,0.45)'); line(g, 96, 60, 94, 120, 1.6, 'rgba(110,60,0,0.45)');
    // 胶面高光
    if (q.light > 0) {
      g.fillStyle = 'rgba(255,255,240,0.55)'; ell(g, 44, 78, 3, 28, 0.05); g.fill(); ell(g, 20, 70, 2, 18, 0.18); g.fill();
      g.fillStyle = 'rgba(255,255,240,0.35)'; ell(g, 52, 14, 6, 3, -0.6); g.fill();
    }
    g.restore();
    // 兜帽开口
    ell(g, 64, 23, 12, 13); g.fillStyle = rad(g, 64, 26, 2, 14, ['#6a4a04', '#a87a08']); g.fill(); g.strokeStyle = '#9a7006'; g.lineWidth = 3; g.stroke(); ol(g, 1.2);
    // 门襟 + 按扣
    line(g, 64, 36, 64, 121, 2.2, 'rgba(110,60,0,0.6)');
    for (i = 0; i < 5; i++) { var y = 48 + i * 15; circ(g, 68, y, 2.6); g.fillStyle = lin(g, 0, y - 2.6, 0, y + 2.6, STEEL); g.fill(); g.strokeStyle = OUT; g.lineWidth = 0.9; g.stroke(); }
    // 口袋盖
    if (q.model > 0) { K.rr(g, 38, 86, 18, 6, 1.5); g.fillStyle = 'rgba(120,70,0,0.3)'; g.fill(); g.strokeStyle = 'rgba(90,50,0,0.6)'; g.lineWidth = 1; g.stroke(); K.rr(g, 72, 86, 18, 6, 1.5); g.fill(); g.stroke(); }
    // 兜帽系绳：打着结垂下
    var s1 = bez([55, 33, 58, 38, 61, 40, 63, 42], 5), s2 = bez([73, 33, 70, 38, 67, 40, 65, 42], 5);
    var e1 = bez([63, 44, 60, 50, 57, 56, 58, 64], 6), e2 = bez([65, 44, 68, 50, 72, 54, 71, 62], 6);
    var W = ['#ffffff', '#e6e4dc', '#8a8880'];
    rope(g, q, s1, 2, W); rope(g, q, s2, 2, W); rope(g, q, e1, 2, W); rope(g, q, e2, 2, W);
    ell(g, 64, 43, 3.4, 2.8); g.fillStyle = '#eeece4'; g.fill(); ol(g, 1.2);
    K.rr(g, 55.5, 63, 5, 6, 1.5); g.fillStyle = '#2a2a30'; g.fill(); K.rr(g, 68.5, 61, 5, 6, 1.5); g.fill();
    // 雨珠
    if (q.model > 0) {
      var rn = K.rng('rain4');
      for (i = 0; i < 14; i++) {
        var dx = 20 + rn() * 90, dy = 44 + rn() * 72;
        ell(g, dx, dy, 1.3, 1.8); g.fillStyle = 'rgba(140,90,0,0.35)'; g.fill();
        if (q.light > 0) { circ(g, dx - 0.4, dy - 0.6, 0.6); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fill(); }
      }
    }
  });

  // 拐杖：黑须的弯柄手杖（深色木、黄铜箍、橡胶头）
  def('cane', function (g, q) {
    var shaft = [[96, 122], [47, 34]];
    var crook = bez([47, 34, 38, 14, 60, 0, 78, 10], 14); bez([78, 10, 88, 16, 88, 28, 82, 34], 8, crook);
    dropStroke(g, q, function () { polyPath(g, shaft); polyPath(g, crook); }, 11);
    // 杖身
    var nx = 0.87, ny = -0.49;
    g.lineCap = 'round';
    polyPath(g, shaft); g.strokeStyle = OUT; g.lineWidth = 12.5; g.stroke();
    polyPath(g, shaft); g.strokeStyle = lin(g, 72 - nx * 5, 78 - ny * 5, 72 + nx * 5, 78 + ny * 5, [[0, '#a06a40'], [0.35, '#5a3018'], [1, '#1e0c04']]); g.lineWidth = 9; g.stroke();
    if (q.tex > 0 && q.model > 0) { g.save(); g.setLineDash && g.setLineDash([7, 5, 3, 6]); polyPath(g, shaft); g.strokeStyle = 'rgba(30,12,4,0.45)'; g.lineWidth = 1; g.translate(1.2, 0.6); g.stroke(); g.restore(); g.setLineDash && g.setLineDash([]); }
    // 弯柄
    polyPath(g, crook); g.strokeStyle = OUT; g.lineWidth = 12.5; g.stroke();
    polyPath(g, crook); g.strokeStyle = lin(g, 40, 2, 86, 34, [[0, '#8a5430'], [0.5, '#4a2410'], [1, '#22100a']]); g.lineWidth = 9; g.stroke();
    if (q.light > 0) {
      g.save(); g.translate(-1.8, -1.8); var cr2 = bez([48, 30, 40, 14, 60, 2, 76, 10], 10); polyPath(g, cr2); g.strokeStyle = 'rgba(255,220,180,0.45)'; g.lineWidth = 1.8; g.stroke(); g.restore();
      line(g, 50 - 2.4, 38 - 1.2, 92 - 2.4, 112 - 1.2, 1.5, 'rgba(255,220,180,0.4)');
    }
    // 黄铜箍
    var bx0 = 48.5, by0 = 37, bx1 = 51.5, by1 = 42.5;
    line(g, bx0, by0, bx1, by1, 13, OUT); line(g, bx0, by0, bx1, by1, 10, '#b88a3a');
    if (q.light > 0) line(g, bx0 - 2, by0 + 1, bx1 - 2, by1 + 1, 2, 'rgba(255,240,180,0.8)');
    // 橡胶头
    line(g, 91.5, 114, 96, 122, 13, OUT); line(g, 91.5, 114, 96, 122, 10, '#1a1a1e');
    if (q.light > 0) line(g, 90, 115, 94, 122, 1.4, 'rgba(255,255,255,0.3)');
    g.lineCap = 'butt';
  });

  // 拖鞋鞋底轮廓（长 80，原点居中）
  var SOLE = 'M0 -40 C14 -40 19 -26 18 -10 C17 4 15 14 15 24 C15 34 9 40 0 40 C-9 40 -15 34 -15 24 C-15 14 -17 4 -18 -10 C-19 -26 -14 -40 0 -40 Z';

  // 面粉：走廊地上撒的一层面粉，上面印着往返的拖鞋足迹；旁边倒着面粉纸袋
  def('flour', function (g, q) {
    var i, rn = K.rng('flour');
    function floor() { P(g, 'M14 40 C40 36 96 38 120 44 C124 70 122 96 116 120 C80 124 40 124 8 116 C4 92 6 64 14 40 Z'); }
    drop(g, q, floor);
    floor(); g.fillStyle = lin(g, 0, 36, 0, 124, ['#5a5852', '#3a3834', '#24221e']); g.fill();
    if (q.tex > 0) { g.save(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'rock', { c1: '#8a8a8a', c2: '#ffffff', seed: 37 }, 64, 0, 0, 0.5); g.restore(); }
    floor(); ol(g, 2.4);
    g.save(); floor(); g.clip();
    // 面粉层
    function powder() { P(g, 'M18 56 C30 46 70 44 100 50 C118 56 117 82 110 100 C102 114 62 117 30 110 C14 104 9 72 18 56 Z'); }
    powder(); g.fillStyle = 'rgba(246,242,232,0.95)'; g.fill();
    if (q.tex > 0) { g.save(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'noise', { c1: '#c8c4bc', c2: '#ffffff', scale: 10, oct: 3, seed: 11 }, 48, 0, 0, 0.7); g.restore(); }
    g.fillStyle = 'rgba(246,242,232,0.85)';
    for (i = 0; i < K.byModel(q, 10, 30, 50); i++) { var a = rn() * TAU, rr = 40 + rn() * 14; ell(g, 64 + Math.cos(a) * rr * 1.15, 82 + Math.sin(a) * rr * 0.7, 0.8 + rn() * 2.2, 0.6 + rn() * 1.4, rn() * 3); g.fill(); }
    // 往返的足迹（同一侧来、同一侧回）
    var prints = [[44, 88, -1.9, 0.38], [78, 72, -1.75, 0.38], [56, 98, 1.3, 0.38], [88, 86, 1.4, 0.38]];
    for (i = 0; i < prints.length; i++) {
      g.save(); g.translate(prints[i][0], prints[i][1]); g.rotate(prints[i][2]); g.scale(prints[i][3], prints[i][3]);
      P(g, SOLE); g.fillStyle = 'rgba(112,108,100,0.7)'; g.fill();
      if (q.model > 0) { g.save(); P(g, SOLE); g.clip(); g.strokeStyle = 'rgba(240,236,226,0.8)'; g.lineWidth = 3.4; for (var k = -36; k < 40; k += 8) { g.beginPath(); g.moveTo(-20, k); g.lineTo(0, k + 4); g.lineTo(20, k); g.stroke(); } g.restore(); }
      g.restore();
    }
    if (q.light > 0) { g.fillStyle = rad(g, 44, 54, 4, 70, ['rgba(255,250,240,0.25)', 'rgba(255,250,240,0)']); g.fillRect(0, 30, 128, 98); }
    g.restore();
    // 面粉纸袋
    g.save(); g.translate(96, 34); g.rotate(-0.5);
    function bag() { P(g, 'M-14 -22 L14 -22 L16 20 L-16 20 Z'); }
    drop(g, q, bag);
    bag(); paper(g, q, -16, -22, 16, 20, '#e8d4a8', '#a88a5a'); ol(g, 2);
    P(g, 'M-14 -22 L-10 -28 L10 -28 L14 -22 Z'); g.fillStyle = '#c8b080'; g.fill(); ol(g, 1.4);
    g.beginPath(); g.rect(-15, -6, 30, 10); g.fillStyle = '#3a5a9a'; g.fill();
    if (q.model > 0) { g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(-9, -2.4, 18, 2.4); }
    ell(g, 0, 21, 15, 4); g.fillStyle = '#f6f2e8'; g.fill();
    g.restore();
    ell(g, 86, 50, 12, 5, -0.4); g.fillStyle = 'rgba(246,242,232,0.95)'; g.fill();
  });

  // 警棍：看守台钩子上的旧木警棍（握柄缠皮带、腕绳）
  def('baton', function (g, q) {
    var c = Math.cos(-PI / 4), s = Math.sin(-PI / 4);
    function W(x, y) { return [70 + x * c - y * s, 60 + x * s + y * c]; }
    var e = W(-55, 0), loop = bez([e[0], e[1], e[0] - 20, e[1] + 4, e[0] - 18, e[1] + 26, e[0] + 2, e[1] + 22], 12); bez([e[0] + 2, e[1] + 22, e[0] + 14, e[1] + 19, e[0] + 8, e[1] + 6, e[0], e[1]], 8, loop);
    dropStroke(g, q, function () { polyPath(g, loop); }, 6);
    // 腕绳
    polyPath(g, loop); g.strokeStyle = OUT; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); polyPath(g, loop); g.strokeStyle = '#6a3a1a'; g.lineWidth = 3.4; g.stroke(); g.lineCap = 'butt';
    g.save(); g.translate(70, 60); g.rotate(-PI / 4);
    function body() { K.rr(g, -58, -8, 116, 16, 8); }
    drop(g, q, body);
    // 木身
    K.rr(g, -20, -7.5, 76, 15, 7.5); wood(g, q, 0, -7.5, 0, 7.5, 'h', [[0, '#a87a4a'], [0.35, '#6a4020'], [0.7, '#3a200c'], [1, '#1a0c04']]); K.rr(g, -20, -7.5, 76, 15, 7.5); ol(g, 2.4);
    if (q.light > 0) { line(g, -14, -4, 52, -4, 2, 'rgba(255,230,190,0.45)'); line(g, -14, -4.5, 30, -4.5, 0.8, 'rgba(255,255,255,0.6)'); }
    if (q.model > 0) { g.strokeStyle = 'rgba(30,14,4,0.5)'; g.lineWidth = 0.8; for (var d = 0; d < 4; d++) { g.beginPath(); g.moveTo(10 + d * 12, 5); g.lineTo(14 + d * 12, 6.5); g.stroke(); } }
    // 皮带缠的握柄
    K.rr(g, -56, -8.5, 38, 17, 4); g.fillStyle = lin(g, 0, -8.5, 0, 8.5, ['#7a4a26', '#4a2810', '#22100a']); g.fill(); ol(g, 2.2);
    g.save(); K.rr(g, -56, -8.5, 38, 17, 4); g.clip();
    for (var k = 0; k < 8; k++) { var x = -60 + k * 6; line(g, x, 9, x + 6, -9, 1.6, 'rgba(10,4,0,0.7)'); if (q.light > 0) line(g, x + 1.6, 9, x + 7.6, -9, 0.8, 'rgba(255,220,170,0.35)'); }
    // 湿的反光
    if (q.light > 0) { g.fillStyle = 'rgba(220,235,255,0.55)'; ell(g, -40, -4, 10, 1.4); g.fill(); ell(g, -26, -3.5, 4, 1); g.fill(); }
    g.restore();
    // 金属箍 + 柄头
    K.rr(g, -20, -8, 5, 16, 1.5); g.fillStyle = lin(g, 0, -8, 0, 8, STEEL); g.fill(); ol(g, 1.4);
    K.rr(g, -61, -7, 7, 14, 3); g.fillStyle = lin(g, 0, -7, 0, 7, IRON); g.fill(); ol(g, 1.6);
    g.restore();
  });

  // 日志：值班日志 / 巡视日志（布脊硬皮账簿 + 圆珠笔）
  def('logbook', function (g, q) {
    g.save(); g.translate(64, 64); g.rotate(-0.1); g.translate(-64, -64);
    function shape() { K.rr(g, 16, 12, 96, 106, 4); }
    drop(g, q, function () { K.rr(g, 16, 12, 100, 110, 4); });
    // 页边
    K.rr(g, 20, 16, 95, 105, 3); g.fillStyle = '#efe6cc'; g.fill(); ol(g, 1.8);
    if (q.model > 0) { for (var p = 0; p < 4; p++) { line(g, 24, 118 - p * 1.2 + 1.5, 112, 118 - p * 1.2 + 1.5, 0.7, 'rgba(120,100,70,0.5)'); line(g, 112 + 1.5 - p * 0.9, 22, 112 + 1.5 - p * 0.9, 118, 0.7, 'rgba(120,100,70,0.5)'); } }
    // 封面
    shape(); cloth(g, q, [[0, '#4a5a4e'], [0.6, '#26322a'], [1, '#141c16']], 16, 12, 112, 118, 48); ol(g, 2.6);
    K.rr(g, 16, 12, 18, 106, 3); cloth(g, q, [[0, '#2a2420'], [1, '#0e0c0a']], 16, 12, 34, 118, 56); ol(g, 1.6);
    if (q.model > 0) { line(g, 22, 14, 22, 116, 0.8, 'rgba(255,255,255,0.15)'); line(g, 28, 14, 28, 116, 0.8, 'rgba(255,255,255,0.15)'); }
    // 包角
    P(g, 'M112 12 L112 26 L98 12 Z M112 118 L112 104 L98 118 Z'); g.fillStyle = lin(g, 98, 0, 112, 0, ['#6a4a2a', '#2a1608']); g.fill(); ol(g, 1.2);
    // 标签
    K.rr(g, 46, 28, 54, 34, 2); paper(g, q, 46, 28, 100, 62, '#fbf6e6', '#d8ccb0'); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 1.2; g.stroke();
    g.strokeStyle = 'rgba(160,30,30,0.7)'; g.lineWidth = 0.8; g.strokeRect(48.5, 30.5, 49, 29);
    K.text(g, '日志', 73, 41, 13, '#1e1a28', { weight: 'bold', font: FONT_SERIF });
    if (q.model > 0) scribble(g, 54, 54, 38, 1, 5, 'rgba(30,30,60,0.75)', 1.1, 'log');
    else line(g, 56, 54, 90, 54, 1.2, 'rgba(30,30,60,0.6)');
    // 松紧带
    g.beginPath(); g.rect(90, 12, 4.5, 106); g.fillStyle = '#0c0c0e'; g.fill();
    if (q.light > 0) { line(g, 91, 12, 91, 118, 0.8, 'rgba(255,255,255,0.25)'); g.fillStyle = 'rgba(255,255,255,0.1)'; K.poly(g, [34, 12, 70, 12, 34, 60]); g.fill(); }
    g.restore();
    // 圆珠笔
    g.save(); g.translate(84, 104); g.rotate(-0.62);
    function pen() { K.rr(g, -34, -3.6, 64, 7.2, 3.6); }
    drop(g, q, pen);
    pen(); g.fillStyle = lin(g, 0, -3.6, 0, 3.6, ['#f8f8fa', '#c8ccd4', '#7a7e88']); g.fill(); ol(g, 1.6);
    P(g, 'M30 -3 L38 -0.6 L38 0.6 L30 3 Z'); g.fillStyle = lin(g, 0, -3, 0, 3, STEEL); g.fill(); ol(g, 1);
    K.rr(g, -36, -3.8, 10, 7.6, 2.5); g.fillStyle = '#2a3a9a'; g.fill(); ol(g, 1.2);
    line(g, -26, -4.6, -6, -4.6, 1.6, '#2a3a9a');
    g.restore();
  });

  // 尼龙绳：一卷透明尼龙绳（钓鱼线，绿色塑料线轴）+ 抽出的一截
  def('nylon', function (g, q) {
    var cx = 52, i;
    drop(g, q, function () { ell(g, cx, 36, 34, 11); g.rect(cx - 34, 36, 68, 62); ell(g, cx, 98, 34, 11); });
    // 下侧轴盘
    ell(g, cx, 98, 34, 11); g.fillStyle = lin(g, cx - 34, 0, cx + 34, 0, ['#5ad098', '#1e8a56', '#0e4a2c']); g.fill(); ol(g, 2.2);
    // 绕线
    g.beginPath(); g.rect(cx - 26, 36, 52, 60); g.fillStyle = lin(g, cx - 26, 0, cx + 26, 0, [[0, '#c8dce8'], [0.3, '#f4fbff'], [0.6, '#a8c0d0'], [1, '#6a8090']]); g.fill();
    g.strokeStyle = OUT; g.lineWidth = 1.6; line(g, cx - 26, 36, cx - 26, 96, 1.6, OUT); line(g, cx + 26, 36, cx + 26, 96, 1.6, OUT);
    if (q.model > 0) { for (i = 0; i < 20; i++) { var y = 39 + i * 2.9; g.beginPath(); g.moveTo(cx - 26, y); g.quadraticCurveTo(cx, y + 2.2, cx + 26, y); g.strokeStyle = i % 2 ? 'rgba(80,110,130,0.35)' : 'rgba(255,255,255,0.7)'; g.lineWidth = 0.9; g.stroke(); } }
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.65)'; g.fillRect(cx - 16, 38, 4, 56); }
    // 上侧轴盘（半透明）
    ell(g, cx, 36, 34, 11); g.fillStyle = lin(g, cx - 34, 26, cx + 34, 46, ['rgba(120,240,180,0.9)', 'rgba(40,160,100,0.85)', 'rgba(20,90,56,0.9)']); g.fill(); ol(g, 2.2);
    ell(g, cx, 36, 9, 3.2); g.fillStyle = '#0a2a1a'; g.fill();
    if (q.model > 0) { for (i = 0; i < 6; i++) { var a = i / 6 * TAU; ell(g, cx + Math.cos(a) * 20, 36 + Math.sin(a) * 6.5, 3.2, 1.3, 0); g.fillStyle = 'rgba(10,50,30,0.6)'; g.fill(); } }
    if (q.light > 0) { g.beginPath(); g.save(); g.translate(cx, 36); g.scale(1, 11 / 34); g.arc(0, 0, 30, PI * 1.05, PI * 1.55); g.restore(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 1.6; g.stroke(); }
    // 抽出的线
    var pts = bez([cx + 26, 66, 80, 60, 96, 34, 112, 40], 16); bez([112, 40, 126, 46, 118, 70, 104, 66], 12, pts); bez([104, 66, 92, 62, 96, 90, 110, 104], 12, pts); bez([110, 104, 116, 110, 118, 116, 122, 118], 6, pts);
    g.lineCap = 'round'; g.lineJoin = 'round';
    polyPath(g, pts); g.strokeStyle = 'rgba(20,30,40,0.85)'; g.lineWidth = 3.6; g.stroke();
    polyPath(g, pts); g.strokeStyle = 'rgba(214,236,248,0.95)'; g.lineWidth = 1.8; g.stroke();
    if (q.light > 0) { polyPath(g, pts); g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 0.7; g.stroke(); }
    g.lineCap = 'butt';
    // 绳头系着的一小团湿纸
    if (q.model > 0) { ell(g, 120, 117, 5, 4, 0.3); g.fillStyle = lin(g, 115, 113, 125, 121, ['#f4f0e8', '#b8b4aa']); g.fill(); ol(g, 1.2); }
  });

  // 橡胶拖鞋：统一配发的拖鞋，一只正放，一只翻过来——鞋底纹路里残留白色面粉
  def('slipper', function (g, q) {
    function one(x, y, rot, up) {
      g.save(); g.translate(x, y); g.rotate(rot); g.scale(1.05, 1.05);
      drop(g, q, function () { P(g, SOLE, 2, 3); });
      P(g, SOLE, 2.2, 3.2); g.fillStyle = up ? '#1a2030' : '#c8c4b8'; g.fill(); ol(g, 2);
      P(g, SOLE);
      if (!up) {
        g.fillStyle = lin(g, -18, -40, 18, 40, ['#4a5a82', '#2a3658', '#141a30']); g.fill(); ol(g, 2.4);
        if (q.model > 0) { g.save(); g.translate(0, 2); g.scale(0.86, 0.9); P(g, SOLE); g.restore(); g.strokeStyle = 'rgba(10,14,30,0.55)'; g.lineWidth = 1.2; g.stroke(); }
        // 鞋带（宽带）
        P(g, 'M-22 -30 C-10 -35 10 -35 22 -30 L21 -6 C10 -10 -10 -10 -21 -6 Z'); g.fillStyle = lin(g, 0, -34, 0, -6, ['#3a4a70', '#1a2240']); g.fill(); ol(g, 2.2);
        if (q.light > 0) { g.fillStyle = 'rgba(200,215,255,0.35)'; P(g, 'M-16 -29 C-6 -32 6 -32 14 -30 L14 -27 C6 -29 -6 -29 -16 -26 Z'); g.fill(); hl(g, q, -9, 12, 3, 9, 0.1, 0.18); }
        if (q.model > 0) K.text(g, '3', 0, -19, 9, 'rgba(230,230,240,0.85)', { weight: 'bold', font: 'Arial,sans-serif' });
      } else {
        g.fillStyle = lin(g, -18, -40, 18, 40, ['#3a4058', '#22283c', '#10141e']); g.fill(); ol(g, 2.4);
        // 鞋底纹路：凹槽里的面粉
        g.save(); P(g, SOLE); g.clip();
        var rn = K.rng('slip');
        for (var k = -36; k < 40; k += 6) {
          g.beginPath(); g.moveTo(-20, k); g.lineTo(-7, k + 3.5); g.lineTo(7, k); g.lineTo(20, k + 3.5);
          g.strokeStyle = '#0a0c14'; g.lineWidth = 2.6; g.stroke();
          if (q.model > 0) { g.strokeStyle = 'rgba(246,242,232,' + (0.45 + rn() * 0.45) + ')'; g.lineWidth = 1.3; g.stroke(); }
        }
        if (q.model <= 0) { g.fillStyle = 'rgba(246,242,232,0.6)'; ell(g, 0, 4, 10, 24); g.fill(); }
        if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(-20, -42, 14, 84); }
        g.restore();
      }
      g.restore();
    }
    one(40, 62, -0.22, false);
    one(88, 66, 0.26, true);
  });

  // 橡胶塞：女浴大浴池的排水塞（黑色橡胶 + 金属吊环 + 球链）
  def('plug', function (g, q) {
    var i, cx = 80, top = 84, bot = 108, rt = 28, rb = 21;
    var chain = bez([cx, 74, 70, 48, 30, 80, 22, 54], 20); bez([22, 54, 16, 32, 44, 14, 62, 22], 16, chain);
    dropStroke(g, q, function () { polyPath(g, chain); }, 6);
    drop(g, q, function () { g.beginPath(); g.moveTo(cx - rt, top); g.lineTo(cx - rb, bot); g.lineTo(cx + rb, bot); g.lineTo(cx + rt, top); g.closePath(); ell(g, cx, bot, rb, 6); });
    // 塞身
    g.beginPath(); g.moveTo(cx - rt, top); g.lineTo(cx - rb, bot); g.bezierCurveTo(cx - rb, bot + 8, cx + rb, bot + 8, cx + rb, bot); g.lineTo(cx + rt, top); g.closePath();
    g.fillStyle = lin(g, cx - rt, 0, cx + rt, 0, [[0, '#4a4a52'], [0.25, '#2a2a30'], [0.6, '#141418'], [1, '#050506']]); g.fill(); ol(g, 2.4);
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.22)'; K.poly(g, [cx - rt + 6, top + 4, cx - rt + 11, top + 4, cx - rb + 8, bot - 2, cx - rb + 4, bot - 2]); g.fill(); }
    ell(g, cx, top, rt, 8); g.fillStyle = lin(g, 0, top - 8, 0, top + 8, ['#5a5a62', '#26262c']); g.fill(); ol(g, 2.2);
    if (q.light > 0) { g.save(); ell(g, cx, top, rt, 8); g.clip(); g.fillStyle = rad(g, cx - 10, top - 4, 1, 22, ['rgba(255,255,255,0.22)', 'rgba(255,255,255,0)']); g.fillRect(cx - rt, top - 8, rt * 2, 16); g.restore(); }
    ell(g, cx, top, 10, 3.4); g.fillStyle = lin(g, cx - 10, 0, cx + 10, 0, STEEL); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1; g.stroke();
    // 吊环
    g.beginPath(); g.arc(cx, top - 6, 6, PI, TAU); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke(); g.strokeStyle = lin(g, cx - 6, top - 12, cx + 6, top, STEEL); g.lineWidth = 2.6; g.stroke();
    // 球链
    g.lineCap = 'round'; polyPath(g, chain); g.strokeStyle = 'rgba(40,44,52,0.9)'; g.lineWidth = 1.2; g.stroke(); g.lineCap = 'butt';
    var acc = 0, step = K.byModel(q, 6, 5, 4.4);
    bead(g, q, chain[0][0], chain[0][1], 2.2, ['#ffffff', '#b8bec8', '#4a4e58']);
    for (i = 1; i < chain.length; i++) {
      var dx = chain[i][0] - chain[i - 1][0], dy = chain[i][1] - chain[i - 1][1], d = Math.sqrt(dx * dx + dy * dy) || 1;
      acc += d;
      while (acc >= step) { acc -= step; var f = 1 - acc / d; bead(g, q, chain[i - 1][0] + dx * f, chain[i - 1][1] + dy * f, 2.2, ['#ffffff', '#b8bec8', '#4a4e58']); }
    }
    // 链端的小钩环
    g.beginPath(); g.arc(66, 24, 5, 0, TAU); g.strokeStyle = OUT; g.lineWidth = 4.4; g.stroke(); g.strokeStyle = lin(g, 61, 19, 71, 29, STEEL); g.lineWidth = 2.2; g.stroke();
  });

  // 解剖剪：细长刃的不锈钢解剖剪（一尖一钝），刃上挂着布纤维
  def('scissors', function (g, q) {
    g.save(); g.translate(62, 68); g.rotate(-PI / 4 - 0.05); g.scale(1.16, 1.16);
    function bladeA() { P(g, 'M-8 -5.5 L52 -3.4 C58 -3 60 0 57 1.8 L-8 5.5 Z'); }
    function bladeB() { P(g, 'M-8 -5.5 L56 -0.8 L-8 5.5 Z'); }
    function shankA() { P(g, 'M-6 -3 L-26 6 L-29 12 L-24 13 L-6 3 Z'); }
    function shankB() { P(g, 'M-6 3 L-26 -6 L-29 -12 L-24 -13 L-6 -3 Z'); }
    drop(g, q, function () { g.save(); g.rotate(0.07); bladeA(); g.restore(); g.save(); g.rotate(-0.07); bladeB(); g.restore(); circ(g, -36, 15, 11); circ(g, -36, -15, 11); });
    // 下层刃 + 柄
    g.save(); g.rotate(-0.07);
    bladeB(); g.fillStyle = lin(g, 0, -5, 0, 5, STEEL); g.fill(); ol(g, 1.8);
    g.restore();
    shankB(); g.fillStyle = lin(g, -28, -12, -6, 2, STEEL); g.fill(); ol(g, 1.6);
    g.beginPath(); g.arc(-36, -15, 8.5, 0, TAU); g.strokeStyle = OUT; g.lineWidth = 6.4; g.stroke(); g.strokeStyle = lin(g, -45, -24, -27, -6, STEEL); g.lineWidth = 3.6; g.stroke();
    // 上层刃 + 柄
    g.save(); g.rotate(0.07);
    bladeA(); g.fillStyle = lin(g, 0, -5, 0, 5, STEEL); g.fill(); ol(g, 1.8);
    if (q.light > 0) line(g, -4, -2.4, 50, -1.4, 1, 'rgba(255,255,255,0.9)');
    // 布纤维
    if (q.model > 0) { g.strokeStyle = 'rgba(70,90,130,0.85)'; g.lineWidth = 0.8; var rn = K.rng('fib'); for (var i = 0; i < 6; i++) { var fx = 26 + rn() * 22; g.beginPath(); g.moveTo(fx, 2 + rn() * 1.5); g.quadraticCurveTo(fx + 2, 6 + rn() * 3, fx - 1 + rn() * 4, 9 + rn() * 4); g.stroke(); } }
    g.restore();
    shankA(); g.fillStyle = lin(g, -28, 12, -6, -2, STEEL); g.fill(); ol(g, 1.6);
    g.beginPath(); g.arc(-36, 15, 8.5, 0, TAU); g.strokeStyle = OUT; g.lineWidth = 6.4; g.stroke(); g.strokeStyle = lin(g, -45, 6, -27, 24, STEEL); g.lineWidth = 3.6; g.stroke();
    if (q.light > 0) { g.beginPath(); g.arc(-36, 15, 8.5, PI * 1.0, PI * 1.5); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 1.2; g.stroke(); }
    // 轴钉
    circ(g, -6, 0, 3.4); g.fillStyle = lin(g, -9, -3, -3, 3, STEEL); g.fill(); ol(g, 1.2);
    line(g, -8, 0, -4, 0, 0.9, 'rgba(0,0,0,0.6)');
    g.restore();
  });

  // 眼罩：柏木的黑色眼罩（缝边的软垫 + 松紧带）
  def('eyepatch', function (g, q) {
    function patch() { P(g, 'M28 60 C28 42 46 34 64 36 C84 38 100 48 98 66 C96 84 80 96 62 94 C42 92 28 78 28 60 Z'); }
    var strap = bez([30, 52, 6, 40, 14, 8, 62, 10], 16); bez([62, 10, 108, 12, 122, 34, 96, 52], 16, strap);
    dropStroke(g, q, function () { polyPath(g, strap); }, 6);
    drop(g, q, patch);
    // 松紧带
    g.lineCap = 'round'; g.lineJoin = 'round';
    polyPath(g, strap); g.strokeStyle = OUT; g.lineWidth = 7.5; g.stroke();
    polyPath(g, strap); g.strokeStyle = '#2a2a30'; g.lineWidth = 5; g.stroke();
    if (q.model > 0) { g.setLineDash && g.setLineDash([1.5, 1.5]); polyPath(g, strap); g.strokeStyle = 'rgba(120,120,130,0.55)'; g.lineWidth = 1; g.stroke(); g.setLineDash && g.setLineDash([]); }
    if (q.light > 0) { g.save(); g.translate(-0.8, -1.4); polyPath(g, strap.slice(4, 30)); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 1.2; g.stroke(); g.restore(); }
    g.lineCap = 'butt';
    // 眼罩本体
    patch(); g.fillStyle = rad(g, 52, 54, 2, 46, ['#4a4a52', '#1e1e24', '#08080a']); g.fill(); ol(g, 2.6);
    if (q.tex > 0) { g.save(); patch(); g.clip(); g.globalCompositeOperation = 'screen'; K.fillTex(g, q, 'fabric', { c1: '#000000', c2: '#2a2a2e', threads: 40, seed: 9 }, 40, 0, 0, 0.7); g.restore(); }
    // 缝边
    g.save(); g.translate(63, 65); g.scale(0.86, 0.84); g.translate(-63, -65); patch(); g.restore();
    if (g.setLineDash) g.setLineDash([2.4, 2]); g.strokeStyle = 'rgba(150,150,160,0.6)'; g.lineWidth = 1; g.stroke(); if (g.setLineDash) g.setLineDash([]);
    if (q.light > 0) { g.fillStyle = rad(g, 50, 50, 1, 18, ['rgba(255,255,255,0.3)', 'rgba(255,255,255,0)']); g.fillRect(30, 34, 40, 34); }
    // 系带扣
    var tabs = [[30, 53, -0.5], [96, 52, 0.6]];
    for (var i = 0; i < 2; i++) { g.save(); g.translate(tabs[i][0], tabs[i][1]); g.rotate(tabs[i][2]); K.rr(g, -4, -3, 8, 6, 1.5); g.fillStyle = lin(g, 0, -3, 0, 3, STEEL); g.fill(); ol(g, 1.2); g.restore(); }
  });

  // 锥子：木工场的锥子（梨形木柄、黄铜箍、细长钢锥）
  def('awl', function (g, q) {
    g.save(); g.translate(62, 66); g.rotate(-PI / 4); g.scale(1.08, 1.18);
    function handle() { P(g, 'M-58 0 C-58 -13 -44 -16 -30 -11 C-22 -8 -18 -6 -14 -6 L-14 6 C-18 6 -22 8 -30 11 C-44 16 -58 13 -58 0 Z'); }
    function shaft() { P(g, 'M-8 -2.8 L46 -1.4 L62 0 L46 1.4 L-8 2.8 Z'); }
    drop(g, q, function () { handle(); shaft(); g.rect(-15, -7, 9, 14); });
    shaft(); g.fillStyle = lin(g, 0, -3, 0, 3, STEEL); g.fill(); ol(g, 1.6);
    if (q.light > 0) line(g, -6, -1.2, 50, -0.6, 0.9, 'rgba(255,255,255,0.9)');
    handle(); wood(g, q, -58, -16, -58, 16, 'h', [[0, '#e8c08a'], [0.4, '#b07a44'], [1, '#5a3412']]); ol(g, 2.4);
    if (q.model > 0) { g.strokeStyle = 'rgba(90,50,20,0.4)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-54, -4); g.quadraticCurveTo(-36, -10, -16, -3); g.moveTo(-54, 5); g.quadraticCurveTo(-36, 10, -16, 3); g.stroke(); }
    if (q.light > 0) { hl(g, q, -42, -7, 9, 2.4, -0.05, 0.4); }
    // 金属箍
    K.rr(g, -16, -7, 9, 14, 2); g.fillStyle = lin(g, 0, -7, 0, 7, GOLD); g.fill(); ol(g, 1.6);
    if (q.model > 0) { line(g, -13, -6.5, -13, 6.5, 0.8, 'rgba(80,50,10,0.6)'); line(g, -10, -6.5, -10, 6.5, 0.8, 'rgba(80,50,10,0.6)'); }
    g.restore();
  });

  // 袖扣：银色袖扣（斜侧面）：刻着向日葵的扣面、短扣杆、与扣面平行的 T 形扣栓
  def('cufflink', function (g, q) {
    var i, cx = 44, cy = 60, rx = 27, ry = 42, rot = 0.14;
    drop(g, q, function () { ell(g, cx + 3, cy, rx + 2, ry, rot); g.save(); g.translate(96, 66); g.rotate(rot); K.rr(g, -6, -27, 12, 54, 6); g.restore(); });
    // T 形扣栓
    g.save(); g.translate(96, 66); g.rotate(rot);
    K.rr(g, -6, -27, 12, 54, 6); g.fillStyle = lin(g, -6, 0, 6, 0, SILVER); g.fill(); ol(g, 2);
    if (q.light > 0) line(g, -2.4, -21, -2.4, 21, 1.2, 'rgba(255,255,255,0.85)');
    g.restore();
    // 扣杆（铰链）
    line(g, cx + 10, cy + 4, 92, 66, 10, OUT); line(g, cx + 10, cy + 4, 92, 66, 6.5, '#9aa0aa');
    if (q.light > 0) line(g, cx + 10, cy + 2, 92, 64, 1.6, 'rgba(255,255,255,0.75)');
    circ(g, 89, 66, 4.4); g.fillStyle = lin(g, 85, 62, 93, 70, SILVER); g.fill(); ol(g, 1.4);
    // 扣面厚度 + 正面
    ell(g, cx + 5, cy + 1, rx, ry, rot); g.fillStyle = lin(g, cx, cy - ry, cx + 10, cy + ry, ['#a8aeb8', '#3a3e48']); g.fill(); ol(g, 2.4);
    ell(g, cx, cy, rx, ry, rot); g.fillStyle = lin(g, cx - rx, cy - ry, cx + rx, cy + ry, SILVER); g.fill(); ol(g, 2.4);
    g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(rx / ry, 1);
    circ(g, 0, 0, ry - 5); g.fillStyle = rad(g, -10, -12, 2, ry + 6, ['#fbfcfe', '#d0d4dc', '#9aa0aa']); g.fill(); g.strokeStyle = 'rgba(60,64,74,0.6)'; g.lineWidth = 1.4; g.stroke();
    // 向日葵刻纹
    var n = K.byModel(q, 12, 16, 16);
    for (i = 0; i < n; i++) {
      g.save(); g.rotate(i / n * TAU);
      P(g, 'M12 0 C17 -5 25 -5.4 32 0 C25 5.4 17 5 12 0 Z');
      g.strokeStyle = 'rgba(50,54,64,0.85)'; g.lineWidth = 1.5; g.stroke();
      if (q.light > 0) { g.translate(-0.6, -0.7); P(g, 'M13 0 C17 -4 23 -4.4 29 0'); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 0.9; g.stroke(); }
      g.restore();
    }
    circ(g, 0, 0, 11); g.fillStyle = rad(g, -2, -2, 1, 12, ['#b8bcc6', '#6a6e78']); g.fill(); g.strokeStyle = 'rgba(40,44,54,0.85)'; g.lineWidth = 1.4; g.stroke();
    if (q.model > 0) { g.fillStyle = 'rgba(30,32,40,0.7)'; for (var r = 0; r < 3; r++) for (var k = 0; k < 6 + r * 4; k++) { var b = k / (6 + r * 4) * TAU + r; circ(g, Math.cos(b) * (2.4 + r * 2.9), Math.sin(b) * (2.4 + r * 2.9), 0.75); g.fill(); } }
    g.restore();
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.5)'; P(g, 'M22 46 C24 32 32 22 42 19 C34 26 28 36 27 50 Z'); g.fill(); }
  });

  // 念珠：圆城的木念珠，线断了——一串弯着垂下，几颗散落；母珠下面是紫色流苏
  def('beads', function (g, q) {
    var cx = 62, cy = 54, rx = 44, ry = 34, i, a0 = -0.15, a1 = PI * 2 - 1.15, n = K.byModel(q, 20, 26, 30);
    var BEAD = ['#d8a070', '#8a5228', '#2a1206'];
    var pts = [];
    for (i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n, sag = Math.sin((a - a0) / (a1 - a0) * PI) * 0; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry + sag]); }
    // 两端的断线
    var endA = [pts[0][0] + 3, pts[0][1] - 8], endB = [pts[n][0] + 8, pts[n][1] + 2];
    drop(g, q, function () { g.save(); g.translate(cx, cy); g.scale(1, ry / rx); g.beginPath(); g.arc(0, 0, rx + 5, 0, TAU); g.arc(0, 0, rx - 5, 0, TAU, true); g.restore(); g.rect(cx - 6, cy + ry, 12, 34); }, 5);
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(endA[0], endA[1]); g.lineTo(pts[0][0], pts[0][1]); for (i = 1; i <= n; i++) g.lineTo(pts[i][0], pts[i][1]); g.lineTo(endB[0], endB[1]);
    g.strokeStyle = '#3a1a4a'; g.lineWidth = 1.4; g.stroke(); g.lineCap = 'butt';
    // 流苏（母珠下）
    var tx = cx, ty = cy + ry;
    g.lineCap = 'round';
    for (i = -4; i <= 4; i++) { line(g, tx + i * 0.5, ty + 12, tx + i * 2.4, ty + 34, 3.2, OUT); }
    for (i = -4; i <= 4; i++) { line(g, tx + i * 0.5, ty + 12, tx + i * 2.4, ty + 34, 1.8, i % 2 ? '#8a4aa8' : '#a868c4'); }
    g.lineCap = 'butt';
    K.rr(g, tx - 4.5, ty + 8, 9, 6, 2); g.fillStyle = '#5a2a6a'; g.fill(); ol(g, 1.2);
    // 珠子（从后往前）
    var order = [];
    for (i = 0; i <= n; i++) order.push(i);
    order.sort(function (x, y) { return pts[x][1] - pts[y][1]; });
    for (var k = 0; k < order.length; k++) { var j = order[k]; bead(g, q, pts[j][0], pts[j][1], 5.2, BEAD); }
    // 母珠
    bead(g, q, tx, ty + 2, 7.6, ['#e8b888', '#9a5e30', '#2a1206']);
    // 散落的珠子
    var loose = [[100, 22], [112, 34], [92, 12], [118, 50]];
    for (i = 0; i < K.byModel(q, 2, 4, 4); i++) { if (q.light > 0) K.contact(g, loose[i][0] + 1.5, loose[i][1] + 4.5, 6, 2.2, 0.5); bead(g, q, loose[i][0], loose[i][1], 5.2, BEAD); }
  });

  // 袜子：柏木的深色薄袜，袜底灰黑、沾着香灰
  def('sock', function (g, q) {
    var i;
    g.save(); g.translate(64, 64); g.rotate(-0.1); g.translate(-64, -64);
    function shape() { P(g, 'M34 10 L66 10 C67 30 66 50 68 64 C70 72 76 76 86 77 L104 78 C121 80 124 104 110 110 C96 114 76 114 60 113 C42 112 32 102 33 86 C34 64 35 34 34 10 Z'); }
    drop(g, q, shape);
    shape(); cloth(g, q, [[0, '#3e4252'], [0.55, '#23252e'], [1, '#121218']], 34, 10, 120, 114, 64); ol(g, 2.6);
    g.save(); shape(); g.clip();
    // 罗纹袜口
    g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(30, 8, 40, 16);
    for (i = 0; i < 9; i++) line(g, 37 + i * 3.6, 10, 37 + i * 3.6, 24, 1, 'rgba(130,134,150,0.4)');
    line(g, 32, 24, 70, 24, 1.2, 'rgba(0,0,0,0.5)');
    // 织纹（细横纹）
    if (q.model > 0) { for (i = 0; i < 26; i++) { var y = 28 + i * 3.4; g.beginPath(); g.moveTo(30, y); g.quadraticCurveTo(70, y + (y > 76 ? 3 : 1), 126, y + (y > 76 ? -2 : 0)); g.strokeStyle = 'rgba(120,124,140,0.13)'; g.lineWidth = 1; g.stroke(); } }
    // 脚踝的褶
    g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(52, 58); g.quadraticCurveTo(60, 66, 66, 64); g.moveTo(46, 70); g.quadraticCurveTo(58, 78, 70, 74); g.stroke();
    if (q.light > 0) { g.strokeStyle = 'rgba(160,166,190,0.3)'; g.lineWidth = 1; g.beginPath(); g.moveTo(51, 60); g.quadraticCurveTo(59, 68, 65, 66.5); g.moveTo(45, 72); g.quadraticCurveTo(57, 80, 69, 76.5); g.stroke(); }
    // 脚跟与脚尖的加厚部分
    g.fillStyle = 'rgba(0,0,0,0.22)'; ell(g, 40, 100, 16, 14); g.fill(); ell(g, 112, 94, 13, 18); g.fill();
    // 袜底的香灰
    var rn = K.rng('ash');
    g.fillStyle = 'rgba(160,156,148,0.6)'; ell(g, 76, 113, 46, 8, -0.02); g.fill();
    g.fillStyle = 'rgba(190,186,176,0.5)'; ell(g, 100, 108, 13, 5, -0.3); g.fill(); ell(g, 48, 110, 11, 4.4, 0.25); g.fill();
    if (q.model > 0) { for (i = 0; i < 46; i++) { var x = 34 + rn() * 88, yy = 99 + rn() * 15; circ(g, x, yy, 0.5 + rn() * 1.1); g.fillStyle = 'rgba(' + (170 + Math.floor(rn() * 50)) + ',' + (166 + Math.floor(rn() * 46)) + ',156,' + (0.5 + rn() * 0.4) + ')'; g.fill(); } }
    if (q.light > 0) { g.fillStyle = rad(g, 46, 40, 2, 40, ['rgba(170,180,210,0.18)', 'rgba(170,180,210,0)']); g.fillRect(20, 0, 70, 90); }
    g.restore();
    g.restore();
  });

  // 燃料桶：发电机用的红色铁皮燃料桶（柴油），排放口下一摊带虹彩的油
  def('fuel', function (g, q) {
    // 油膜
    ell(g, 40, 112, 32, 9); g.fillStyle = 'rgba(18,16,20,0.75)'; g.fill();
    if (q.light > 0) { g.save(); ell(g, 40, 112, 30, 8); g.clip(); g.fillStyle = lin(g, 12, 108, 70, 116, ['rgba(120,60,200,0.45)', 'rgba(40,180,200,0.45)', 'rgba(220,200,60,0.45)', 'rgba(220,80,120,0.4)']); g.fillRect(8, 102, 66, 20); g.restore(); }
    function front() { K.rr(g, 24, 32, 70, 82, 6); }
    function side() { P(g, 'M94 32 L110 24 L110 104 L94 114 Z'); }
    function top() { P(g, 'M24 34 L40 24 L110 24 L94 34 Z'); }
    drop(g, q, function () { front(); side(); top(); K.rr(g, 50, 8, 42, 20, 4); });
    // 提把
    K.rr(g, 50, 8, 42, 18, 4); g.fillStyle = lin(g, 0, 8, 0, 26, ['#e04838', '#8a1410']); g.fill(); ol(g, 2.2);
    for (var h = 0; h < 3; h++) { K.rr(g, 54 + h * 12.5, 12, 9, 9, 2); g.fillStyle = '#1a0606'; g.fill(); }
    side(); g.fillStyle = lin(g, 94, 0, 110, 0, ['#9a1c14', '#4a0806']); g.fill(); ol(g, 2.2);
    top(); g.fillStyle = lin(g, 24, 24, 110, 34, ['#f86858', '#c42a20']); g.fill(); ol(g, 2.2);
    front(); g.fillStyle = lin(g, 24, 32, 94, 114, ['#f05444', '#c4241a', '#7a0c08']); g.fill(); ol(g, 2.6);
    // 压出的 X 形加强筋
    g.save(); front(); g.clip();
    g.lineCap = 'round';
    line(g, 30, 42, 88, 104, 9, 'rgba(90,6,4,0.45)'); line(g, 88, 42, 30, 104, 9, 'rgba(90,6,4,0.45)');
    line(g, 29, 41, 87, 103, 4, 'rgba(255,150,130,0.55)'); line(g, 87, 41, 29, 103, 4, 'rgba(255,150,130,0.45)');
    g.lineCap = 'butt';
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(28, 36, 5, 74); }
    if (q.model > 0) { var rn = K.rng('fuel'); for (var i = 0; i < 12; i++) { g.fillStyle = 'rgba(60,24,8,' + (0.3 + rn() * 0.4) + ')'; ell(g, 26 + rn() * 66, 34 + rn() * 78, 1 + rn() * 3, 0.8 + rn() * 2, rn() * 3); g.fill(); } }
    g.restore();
    // 标签
    K.rr(g, 40, 62, 38, 18, 2); g.fillStyle = '#f4f0e4'; g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.2; g.stroke();
    K.text(g, '柴油', 59, 71.5, 11, '#1a1a1a', { weight: 'bold', font: FONT_SANS });
    // 注油口
    K.rr(g, 28, 18, 14, 12, 3); g.fillStyle = lin(g, 28, 0, 42, 0, IRON); g.fill(); ol(g, 1.8);
    P(g, 'M40 22 L54 18 L55 22 L42 27 Z'); g.fillStyle = lin(g, 0, 18, 0, 27, STEEL); g.fill(); ol(g, 1.2);
    // 滴下的油
    P(g, 'M32 112 C30 116 30 118 32 119 C34 118 34 116 32 112 Z'); g.fillStyle = '#1a1a1e'; g.fill();
  });

  // 判决书 / 卷宗：用纸绳捆扎的厚卷宗（竖写标题签、红色收文章）
  def('dossier', function (g, q) {
    var i;
    g.save(); g.translate(64, 64); g.rotate(0.05); g.translate(-64, -64);
    drop(g, q, function () { g.beginPath(); g.rect(18, 16, 92, 104); });
    // 纸页的厚度
    for (i = 6; i >= 1; i--) { g.beginPath(); g.rect(18 + i * 1.6, 16 + i * 1.4, 86, 98); g.fillStyle = i % 2 ? '#e8dcc0' : '#f6eed8'; g.fill(); g.strokeStyle = 'rgba(80,60,30,0.45)'; g.lineWidth = 0.8; g.stroke(); }
    g.beginPath(); g.rect(18 + 9.6, 16 + 8.4, 86, 98); g.strokeStyle = OUT; g.lineWidth = 1.6; g.stroke();
    // 封皮
    g.beginPath(); g.rect(18, 16, 86, 98); paper(g, q, 18, 16, 104, 114, '#e0c890', '#a88a50'); ol(g, 2.4);
    // 竖写标题签
    g.beginPath(); g.rect(66, 24, 22, 66); paper(g, q, 66, 24, 88, 90, '#fffcf2', '#e4dcc8'); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 1; g.stroke();
    var title = ['判', '决', '书'];
    for (i = 0; i < 3; i++) K.text(g, title[i], 77, 36 + i * 15, 12, '#1a1418', { weight: 'bold', font: FONT_SERIF });
    if (q.model > 0) { line(g, 69, 80, 85, 80, 0.8, 'rgba(0,0,0,0.4)'); scribble(g, 70, 85, 12, 1, 4, 'rgba(30,30,50,0.7)', 0.9, 'dos'); }
    // 收文章（红色方印）
    g.beginPath(); g.rect(28, 26, 22, 22); g.strokeStyle = 'rgba(190,30,30,0.85)'; g.lineWidth = 2; g.stroke();
    if (q.model > 0) { g.beginPath(); g.rect(31, 29, 16, 16); g.lineWidth = 0.9; g.stroke(); line(g, 31, 37, 47, 37, 0.9, 'rgba(190,30,30,0.85)'); line(g, 39, 29, 39, 45, 0.9, 'rgba(190,30,30,0.85)'); }
    else { g.fillStyle = 'rgba(190,30,30,0.5)'; g.fillRect(32, 30, 14, 14); }
    if (q.model > 0) scribble(g, 26, 60, 30, 3, 7, 'rgba(60,40,20,0.55)', 1, 'dos2');
    // 和式装订：左边两处纸绳
    for (i = 0; i < 2; i++) {
      var y = 34 + i * 62;
      circ(g, 24, y, 1.8); g.fillStyle = '#2a1a0a'; g.fill();
      line(g, 14, y, 24, y, 3.4, OUT); line(g, 14, y, 24, y, 2, '#f4ecd8');
    }
    // 横捆的纸绳 + 蝴蝶结
    g.beginPath(); g.rect(14, 98, 96, 3.4); g.fillStyle = '#efe6cc'; g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.2; g.stroke();
    var W = ['#ffffff', '#e8dcc0', '#8a7a5a'];
    rope(g, q, bez([46, 99, 36, 88, 30, 96, 40, 102], 8), 2.2, W);
    rope(g, q, bez([50, 99, 60, 88, 66, 96, 56, 102], 8), 2.2, W);
    rope(g, q, bez([46, 101, 42, 108, 38, 112, 34, 118], 6), 2.2, W);
    rope(g, q, bez([50, 101, 54, 108, 58, 112, 60, 120], 6), 2.2, W);
    ell(g, 48, 100, 3.4, 3); g.fillStyle = '#f4ecd8'; g.fill(); ol(g, 1.2);
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.18)'; K.poly(g, [18, 16, 56, 16, 18, 56]); g.fill(); }
    g.restore();
  });

  // 验尸报告：浅蓝文件夹上夹着的报告复印件（表格、一排间隔约 8 毫米的圆形压痕示意、红印）
  def('autopsy', function (g, q) {
    var i;
    // 文件夹
    function folder() { P(g, 'M10 24 L44 24 L50 16 L84 16 L90 24 L112 24 L112 118 L10 118 Z'); }
    drop(g, q, folder);
    folder(); g.fillStyle = lin(g, 10, 16, 112, 118, ['#a8c0d8', '#6a88a8', '#3a5070']); g.fill(); ol(g, 2.4);
    // 报告纸（略斜）
    g.save(); g.translate(66, 72); g.rotate(-0.05);
    function sheet() { g.beginPath(); g.rect(-42, -46, 84, 96); }
    if (q.light > 0) { g.save(); K.shadow(g, q, 4, 'rgba(0,0,0,0.35)', 1.5, 2.5); sheet(); g.fillStyle = '#fff'; g.fill(); g.restore(); }
    sheet(); paper(g, q, -42, -46, 42, 50, '#ffffff', '#e4e2da'); ol(g, 1.8);
    // 表头
    g.beginPath(); g.rect(-38, -42, 76, 10); g.fillStyle = '#4a4e58'; g.fill();
    K.text(g, '验尸报告', 0, -36.6, 7.4, '#ffffff', { weight: 'bold', font: FONT_SANS });
    // 表格栏
    g.strokeStyle = 'rgba(60,64,80,0.6)'; g.lineWidth = 0.8;
    for (i = 0; i < 3; i++) { g.strokeRect(-38, -28 + i * 8, 76, 8); line(g, -18, -28 + i * 8, -18, -20 + i * 8, 0.8, 'rgba(60,64,80,0.6)'); }
    if (q.model > 0) { scribble(g, -36, -24, 14, 3, 8, 'rgba(60,64,80,0.6)', 0.8, 'aut0'); scribble(g, -15, -24, 48, 3, 8, 'rgba(20,24,70,0.8)', 0.9, 'aut1'); }
    // 示意框：一排圆形压痕 + 尺寸线
    g.beginPath(); g.rect(-36, 2, 72, 24); g.fillStyle = '#f4f2ec'; g.fill(); g.strokeStyle = 'rgba(60,64,80,0.6)'; g.lineWidth = 0.8; g.stroke();
    g.beginPath(); g.moveTo(-32, 12); g.quadraticCurveTo(0, 18, 32, 12); g.strokeStyle = 'rgba(160,100,100,0.4)'; g.lineWidth = 4; g.stroke();
    for (i = 0; i < 7; i++) { var x = -27 + i * 9, y = 12 + (1 - Math.pow((x / 32), 2)) * 4.4; circ(g, x, y, 2.6); g.strokeStyle = '#8a1a1a'; g.lineWidth = 1.2; g.stroke(); }
    line(g, -18, 22, -9, 22, 0.9, '#2a2e3a'); line(g, -18, 20, -18, 24, 0.9, '#2a2e3a'); line(g, -9, 20, -9, 24, 0.9, '#2a2e3a');
    K.text(g, '8mm', 4, 22.4, 5.6, '#2a2e3a', { font: 'Arial,sans-serif' });
    if (q.model > 0) scribble(g, -36, 32, 60, 2, 6, 'rgba(20,24,70,0.75)', 0.9, 'aut2');
    // 红印
    circ(g, 28, 40, 7); g.strokeStyle = 'rgba(200,30,30,0.85)'; g.lineWidth = 1.6; g.stroke();
    if (q.model > 0) { circ(g, 28, 40, 4.6); g.lineWidth = 0.8; g.stroke(); line(g, 23, 40, 33, 40, 0.8, 'rgba(200,30,30,0.85)'); }
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.3)'; K.poly(g, [-42, -46, -6, -46, -42, -6]); g.fill(); }
    g.restore();
    // 回形针
    g.save(); g.translate(30, 18); g.rotate(-0.1);
    P(g, 'M0 22 L0 4 C0 -2 8 -2 8 4 L8 26 C8 32 -4 32 -4 26 L-4 8'); g.strokeStyle = OUT; g.lineWidth = 3.4; g.stroke(); g.strokeStyle = lin(g, -4, 0, 8, 30, STEEL); g.lineWidth = 1.8; g.stroke();
    g.restore();
  });

  // 毛发标本：证物袋里的几根短发 + 一枚载玻片
  def('hair', function (g, q) {
    var i, rn = K.rng('hair4');
    g.save(); g.translate(60, 60); g.rotate(-0.1);
    function bag() { K.rr(g, -44, -50, 88, 100, 4); }
    drop(g, q, bag, 5);
    bag(); g.fillStyle = 'rgba(214,230,242,0.55)'; g.fill(); ol(g, 2.2);
    K.rr(g, -40, -46, 80, 92, 3); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1; g.stroke();
    // 封口条
    line(g, -44, -38, 44, -38, 2.4, '#c03030'); line(g, -44, -34, 44, -34, 1.2, 'rgba(60,70,90,0.6)');
    // 标签
    g.beginPath(); g.rect(-36, -28, 62, 22); g.fillStyle = '#fbfaf4'; g.fill(); g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 1; g.stroke();
    g.fillStyle = '#c03030'; g.fillRect(-36, -28, 62, 6);
    K.text(g, '证物', -24, -24.6, 5.6, '#ffffff', { weight: 'bold', font: FONT_SANS });
    if (q.model > 0) scribble(g, -33, -16, 54, 2, 5.5, 'rgba(20,24,70,0.8)', 1, 'hairlab');
    else line(g, -32, -14, 18, -14, 1.2, 'rgba(20,24,70,0.6)');
    // 短发
    var hs = [[-18, 14, 0.6], [-4, 22, -0.4], [10, 10, 1.2], [-22, 30, -1.0], [16, 28, 0.2], [2, 36, 2.2]];
    g.lineCap = 'round';
    for (i = 0; i < K.byModel(q, 4, 6, 6); i++) {
      var h = hs[i], L = 12 + rn() * 5, c = Math.cos(h[2]), s = Math.sin(h[2]);
      g.beginPath(); g.moveTo(h[0] - c * L / 2, h[1] - s * L / 2); g.quadraticCurveTo(h[0] + s * 2, h[1] - c * 2, h[0] + c * L / 2, h[1] + s * L / 2);
      g.strokeStyle = '#0e0a08'; g.lineWidth = 1.9; g.stroke();
      if (q.light > 0) { g.strokeStyle = 'rgba(160,140,120,0.5)'; g.lineWidth = 0.6; g.stroke(); }
    }
    g.lineCap = 'butt';
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.4)'; K.poly(g, [-40, 0, -30, -4, -20, 46, -30, 46]); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; K.poly(g, [26, -4, 32, -6, 40, 30, 34, 32]); g.fill(); }
    g.restore();
    // 载玻片
    g.save(); g.translate(88, 106); g.rotate(-0.42);
    function slide() { g.beginPath(); g.rect(-30, -10, 60, 20); }
    drop(g, q, slide, 4);
    slide(); g.fillStyle = lin(g, 0, -10, 0, 10, ['rgba(230,246,250,0.92)', 'rgba(160,200,210,0.9)']); g.fill(); ol(g, 1.8);
    g.beginPath(); g.rect(-30, -10, 14, 20); g.fillStyle = '#f2f0ea'; g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.2; g.stroke();
    if (q.model > 0) scribble(g, -28, -4, 10, 2, 6, 'rgba(20,24,70,0.8)', 0.9, 'slide');
    g.beginPath(); g.rect(-4, -8, 18, 16); g.strokeStyle = 'rgba(90,120,130,0.7)'; g.lineWidth = 0.8; g.stroke();
    g.lineCap = 'round'; line(g, 0, 2, 9, -2, 1.5, '#0e0a08'); g.lineCap = 'butt';
    if (q.light > 0) line(g, -14, -7.5, 28, -7.5, 1, 'rgba(255,255,255,0.9)');
    g.restore();
  });

  // 剪报本：吉良的剪报本（摊开；牛皮纸页上贴着旧报纸剪报和照片，一张照片被红笔画了叉）
  def('scrapbook', function (g, q) {
    function shape() { P(g, 'M4 30 L62 22 L66 26 L70 22 L124 30 L124 110 L70 106 L66 110 L62 106 L4 110 Z'); }
    drop(g, q, shape);
    shape(); g.fillStyle = lin(g, 0, 22, 0, 110, ['#7a2a24', '#3a0e0a']); g.fill(); ol(g, 2.4);
    P(g, 'M8 33 L62 27 L64 103 L8 106 Z'); paper(g, q, 8, 27, 64, 106, '#c8a878', '#8a6a42'); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1; g.stroke();
    P(g, 'M68 27 L120 33 L120 106 L66 103 Z'); paper(g, q, 66, 27, 120, 106, '#c0a070', '#82623a'); g.stroke();
    g.fillStyle = lin(g, 56, 0, 76, 0, ['rgba(40,20,0,0)', 'rgba(40,20,0,0.45)', 'rgba(40,20,0,0)']); g.fillRect(56, 26, 20, 80);
    function tape(x, y, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(250,240,190,0.6)'; g.fillRect(-6, -2.5, 12, 5); g.restore(); }
    // 左页：报纸剪报（标题 + 栏 + 照片）
    g.save(); g.translate(35, 64); g.rotate(-0.06);
    g.beginPath(); g.rect(-23, -30, 46, 62); g.fillStyle = '#ece8dc'; g.fill(); g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 0.8; g.stroke();
    g.fillStyle = '#1a1a1a'; g.fillRect(-20, -27, 40, 5);
    g.beginPath(); g.rect(-20, -18, 22, 18); g.fillStyle = lin(g, 0, -18, 0, 0, ['#9a9a96', '#3a3a38']); g.fill();
    if (q.model > 0) { circ(g, -9, -11, 3.4); g.fillStyle = '#d8d8d4'; g.fill(); P(g, 'M-16 0 C-15 -6 -3 -6 -2 0 Z'); g.fill(); }
    g.fillStyle = 'rgba(40,40,40,0.55)';
    for (var r = 0; r < 9; r++) { g.fillRect(5, -18 + r * 3.2, 15, 1.2); if (r > 5 || q.model > 0) g.fillRect(-20, 3 + r * 3, 40, 1.2); }
    g.restore();
    tape(16, 35, -0.6); tape(54, 92, -0.6);
    // 右页：照片（红叉）+ 小剪报
    g.save(); g.translate(93, 50); g.rotate(0.07);
    g.beginPath(); g.rect(-20, -16, 40, 32); g.fillStyle = '#f8f6f0'; g.fill(); g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 0.8; g.stroke();
    g.beginPath(); g.rect(-17, -13, 34, 22); g.fillStyle = lin(g, 0, -13, 0, 9, ['#b0aca4', '#4a4642']); g.fill();
    circ(g, 0, -5, 5); g.fillStyle = '#2a2826'; g.fill(); P(g, 'M-10 9 C-9 1 9 1 10 9 Z'); g.fill();
    g.lineCap = 'round'; line(g, -14, -11, 14, 8, 2.2, 'rgba(210,20,30,0.92)'); line(g, 14, -11, -14, 8, 2.2, 'rgba(210,20,30,0.92)'); g.lineCap = 'butt';
    g.restore();
    tape(78, 34, 0.6); tape(108, 66, 0.6);
    g.save(); g.translate(93, 86); g.rotate(-0.04);
    g.beginPath(); g.rect(-20, -11, 40, 22); g.fillStyle = '#e8e4d8'; g.fill(); g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 0.8; g.stroke();
    g.fillStyle = '#1a1a1a'; g.fillRect(-17, -8, 34, 3.4);
    g.fillStyle = 'rgba(40,40,40,0.55)'; for (var k = 0; k < 4; k++) g.fillRect(-17, -2 + k * 3, 34, 1.1);
    g.restore();
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.16)'; K.poly(g, [8, 33, 40, 30, 8, 64]); g.fill(); }
  });

  // 雏菊：一朵白色雏菊（钟摆上刻的那朵花）
  def('daisy', function (g, q) {
    var cx = 58, cy = 46, i, n = K.byModel(q, 14, 18, 20);
    // 茎与叶
    var stem = bez([60, 60, 62, 84, 74, 100, 70, 124], 14);
    dropStroke(g, q, function () { polyPath(g, stem); }, 5);
    function leaf(x, y, rot, len) { g.save(); g.translate(x, y); g.rotate(rot); P(g, 'M0 0 C' + len * 0.3 + ' ' + (-len * 0.22) + ' ' + len * 0.75 + ' ' + (-len * 0.22) + ' ' + len + ' 0 C' + len * 0.75 + ' ' + len * 0.2 + ' ' + len * 0.3 + ' ' + len * 0.2 + ' 0 0 Z'); g.fillStyle = lin(g, 0, -len * 0.2, 0, len * 0.2, ['#8ad060', '#3a8a28', '#1a4a12']); g.fill(); ol(g, 1.8); if (q.model > 0) line(g, 2, 0, len * 0.9, 0, 0.8, 'rgba(20,60,10,0.6)'); g.restore(); }
    g.lineCap = 'round'; polyPath(g, stem); g.strokeStyle = OUT; g.lineWidth = 5.6; g.stroke(); polyPath(g, stem); g.strokeStyle = lin(g, 60, 60, 74, 124, ['#7ac050', '#2a6a1a']); g.lineWidth = 3.2; g.stroke(); g.lineCap = 'butt';
    leaf(70, 96, -0.5, 30); leaf(70, 108, PI + 0.5, 28);
    drop(g, q, function () { circ(g, cx, cy, 22); });
    // 花瓣（两层）
    for (var L = 0; L < 2; L++) {
      for (i = 0; i < n; i++) {
        var a = (i + L * 0.5) / n * TAU - PI / 2, len = L ? 28 : 33;
        g.save(); g.translate(cx, cy); g.rotate(a);
        P(g, 'M6 0 C10 -5 ' + (len - 6) + ' -5.4 ' + len + ' -1 C' + (len + 1) + ' 0 ' + (len + 1) + ' 1 ' + len + ' 1.6 C' + (len - 6) + ' 5.4 10 5 6 0 Z');
        var dark = 0.5 + 0.5 * Math.sin(a - PI * 0.25);
        g.fillStyle = lin(g, 6, 0, len, 0, [K.mix('#c8c8d4', '#ffffff', L ? 0.85 : 0.6 - dark * 0.3), K.mix('#d8d8e2', '#ffffff', L ? 1 : 0.85 - dark * 0.3)]); g.fill();
        g.strokeStyle = 'rgba(60,60,80,0.7)'; g.lineWidth = 1; g.stroke();
        if (q.model > 0 && L) line(g, 9, 0, len - 6, 0, 0.6, 'rgba(150,150,170,0.6)');
        g.restore();
      }
    }
    // 花心
    circ(g, cx, cy, 10.5); g.fillStyle = rad(g, cx - 3, cy - 3, 1, 12, ['#ffe880', '#f0b020', '#a86008']); g.fill(); ol(g, 1.8);
    if (q.model > 0) { var rn = K.rng('daisy'); g.fillStyle = 'rgba(140,70,0,0.55)'; for (i = 0; i < 26; i++) { var b = rn() * TAU, d = Math.sqrt(rn()) * 8.5; circ(g, cx + Math.cos(b) * d, cy + Math.sin(b) * d, 0.8); g.fill(); } }
    hl(g, q, cx - 3.5, cy - 4, 3, 1.8, -0.6, 0.6);
  });

  // 门铃接收器 / 发射器：插在 USB 口上的白色接收器（喇叭孔、蓝灯），旁边是贴着胶布的发射器与微动开关
  def('receiver', function (g, q) {
    var i;
    // 接收器
    function rx() { K.rr(g, 12, 30, 60, 72, 11); }
    drop(g, q, function () { rx(); g.rect(32, 12, 20, 20); });
    // USB 插头
    g.beginPath(); g.rect(33, 12, 18, 20); g.fillStyle = lin(g, 33, 0, 51, 0, STEEL); g.fill(); ol(g, 1.8);
    g.fillStyle = '#2a2c34'; g.fillRect(37, 16, 4, 3); g.fillRect(43, 16, 4, 3);
    rx(); g.fillStyle = lin(g, 12, 30, 72, 102, ['#ffffff', '#e6e8ec', '#a8acb6']); g.fill(); ol(g, 2.6);
    K.rr(g, 28, 26, 28, 8, 3); g.fillStyle = lin(g, 0, 26, 0, 34, ['#e8eaee', '#9a9ea8']); g.fill(); ol(g, 1.6);
    // 喇叭孔
    circ(g, 42, 60, 17); g.fillStyle = lin(g, 25, 43, 59, 77, ['#d8dade', '#f4f4f6']); g.fill(); g.strokeStyle = 'rgba(80,84,96,0.6)'; g.lineWidth = 1.2; g.stroke();
    g.fillStyle = '#3a3c44';
    for (var yy = -12; yy <= 12; yy += 4) for (var xx = -12; xx <= 12; xx += 4) { if (xx * xx + yy * yy <= 150) { circ(g, 42 + xx, 60 + yy, 1.15); g.fill(); } }
    // 蓝灯
    circ(g, 42, 88, 3); g.fillStyle = '#40a0ff'; g.fill(); g.strokeStyle = OUT; g.lineWidth = 0.8; g.stroke();
    if (q.light > 0) { K.glow(g, 42, 88, 10, '#40a0ff', 0.55); hl(g, q, 22, 44, 3, 10, 0.05, 0.6); }
    // 发射器 + 胶布
    g.save(); g.translate(96, 64); g.rotate(0.14);
    function tx() { K.rr(g, -19, -15, 38, 30, 6); }
    drop(g, q, tx);
    tx(); g.fillStyle = lin(g, -19, -15, 19, 15, ['#ffffff', '#dfe1e6', '#9ea2ac']); g.fill(); ol(g, 2.2);
    circ(g, 0, 0, 7.5); g.fillStyle = rad(g, -2, -2, 1, 9, ['#ffffff', '#c8ccd4', '#8a8e98']); g.fill(); ol(g, 1.4);
    if (q.model > 0) { circ(g, 0, 0, 3.4); g.strokeStyle = 'rgba(80,84,96,0.6)'; g.lineWidth = 0.8; g.stroke(); }
    g.fillStyle = 'rgba(236,222,170,0.72)'; g.fillRect(-24, -12, 48, 7); g.fillRect(-24, 6, 48, 7);
    if (q.model > 0) { g.strokeStyle = 'rgba(150,130,80,0.6)'; g.lineWidth = 0.6; g.strokeRect(-24, -12, 48, 7); g.strokeRect(-24, 6, 48, 7); }
    g.restore();
    // 引线 → 微动开关
    var w1 = bez([92, 80, 90, 96, 82, 100, 86, 110], 10), w2 = bez([98, 81, 98, 94, 92, 102, 94, 110], 10);
    g.lineCap = 'round';
    polyPath(g, w1); g.strokeStyle = OUT; g.lineWidth = 3; g.stroke(); polyPath(g, w1); g.strokeStyle = '#d02a2a'; g.lineWidth = 1.6; g.stroke();
    polyPath(g, w2); g.strokeStyle = OUT; g.lineWidth = 3; g.stroke(); polyPath(g, w2); g.strokeStyle = '#2a2a30'; g.lineWidth = 1.6; g.stroke();
    g.lineCap = 'butt';
    K.rr(g, 80, 108, 22, 12, 2); g.fillStyle = lin(g, 0, 108, 0, 120, ['#3a3a42', '#0e0e12']); g.fill(); ol(g, 1.8);
    P(g, 'M98 108 L116 102 L117 104 L100 110 Z'); g.fillStyle = lin(g, 0, 102, 0, 110, STEEL); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1; g.stroke();
    K.rr(g, 92, 105, 5, 4, 1); g.fillStyle = '#c8303a'; g.fill();
    for (i = 0; i < 3; i++) { g.fillStyle = '#d8b050'; g.fillRect(83 + i * 5, 119, 2, 3); }
  });

  // 笔记本电脑：放送室里杜鹃的黑色笔记本（锁屏），USB 口上插着白色的小接收器
  def('laptop', function (g, q) {
    function lid() { P(g, 'M20 12 L108 12 L108 74 L20 74 Z'); }
    function kb() { P(g, 'M20 74 L108 74 L124 106 L4 106 Z'); }
    drop(g, q, function () { lid(); kb(); g.rect(0, 86, 12, 8); });
    // 接收器（插在左侧）
    K.rr(g, 1, 84, 14, 10, 2.5); g.fillStyle = lin(g, 0, 84, 0, 94, ['#ffffff', '#b8bcc4']); g.fill(); ol(g, 1.6);
    circ(g, 5, 89.5, 1.2); g.fillStyle = '#40a0ff'; g.fill(); if (q.light > 0) K.glow(g, 5, 89.5, 5, '#40a0ff', 0.6);
    kb(); g.fillStyle = lin(g, 0, 74, 0, 106, ['#4a4c54', '#2a2c32', '#141418']); g.fill(); ol(g, 2.4);
    for (var r = 0; r < 4; r++) for (var c = 0; c < 12; c++) {
      var t = r / 4, y = 78 + r * 5.6, w = 88 + t * 26, x = 64 - w / 2 + 2 + c * (w - 4) / 12;
      g.fillStyle = '#0c0c0e'; g.fillRect(x, y, (w - 4) / 12 - 1.4, 4);
      if (q.model > 0 && q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x, y, (w - 4) / 12 - 1.4, 0.8); }
    }
    K.rr(g, 52, 99, 24, 5, 1.5); g.fillStyle = '#3a3c44'; g.fill();
    lid(); g.fillStyle = lin(g, 0, 12, 0, 74, ['#3a3c44', '#16171c']); g.fill(); ol(g, 2.6);
    // 锁屏
    g.beginPath(); g.rect(25, 17, 78, 52); g.fillStyle = lin(g, 25, 17, 103, 69, ['#1e4a7a', '#0e2648', '#06101e']); g.fill();
    if (q.light > 0) { g.fillStyle = rad(g, 64, 38, 2, 40, ['rgba(120,180,255,0.35)', 'rgba(120,180,255,0)']); g.fillRect(25, 17, 78, 52); }
    circ(g, 64, 32, 7); g.fillStyle = '#dce6f4'; g.fill();
    circ(g, 64, 30, 2.8); g.fillStyle = '#6a7a92'; g.fill(); P(g, 'M58.5 37 C59 33 69 33 69.5 37 Z'); g.fill();
    K.rr(g, 46, 45, 36, 7, 1.5); g.fillStyle = '#f4f6fa'; g.fill(); g.strokeStyle = '#8aa0c0'; g.lineWidth = 0.8; g.stroke();
    if (q.model > 0) { g.fillStyle = '#2a3040'; for (var d = 0; d < 5; d++) { circ(g, 50 + d * 4, 48.5, 1); g.fill(); } g.fillRect(70, 46.5, 0.8, 4); }
    K.rr(g, 84, 45, 8, 7, 1.5); g.fillStyle = '#4a7ac0'; g.fill();
    // 锁形图标
    K.rr(g, 60, 57, 8, 6, 1); g.fillStyle = 'rgba(220,230,245,0.85)'; g.fill();
    g.beginPath(); g.arc(64, 57, 2.6, PI, TAU); g.strokeStyle = 'rgba(220,230,245,0.85)'; g.lineWidth = 1.2; g.stroke();
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.14)'; K.poly(g, [25, 17, 62, 17, 25, 50]); g.fill(); }
    g.beginPath(); g.rect(25, 17, 78, 52); g.strokeStyle = '#050506'; g.lineWidth = 1.6; g.stroke();
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(22, 13.5, 84, 1.6); }
  });

  // 扳手：蜂谷从不离身的活动扳手（钢制，涡轮调节，手柄端有挂孔）
  def('wrench', function (g, q) {
    g.save(); g.translate(64, 66); g.rotate(-PI / 4 + 0.08);
    function head() { P(g, 'M10 -11 C16 -19 34 -21 46 -17 L61 -13 L61 -4.5 L42 -4.5 L42 4.5 L57 4.5 L57 13 L42 15 C32 19 16 17 8 11 Z'); }
    function handle() { K.rr(g, -60, -7.5, 76, 15, 7.5); }
    drop(g, q, function () { head(); handle(); });
    handle(); g.fillStyle = lin(g, 0, -7.5, 0, 7.5, STEEL); g.fill(); ol(g, 2.4);
    K.rr(g, -50, -3.5, 40, 7, 3.5); g.fillStyle = 'rgba(60,64,74,0.3)'; g.fill();
    circ(g, -51, 0, 3.6); g.fillStyle = '#0a0a0c'; g.fill(); g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 0.8; g.stroke();
    if (q.model > 0) { scribble(g, -40, 0.5, 22, 1, 4, 'rgba(40,44,54,0.6)', 0.9, 'wr'); }
    head(); g.fillStyle = lin(g, 0, -20, 0, 18, STEEL); g.fill(); ol(g, 2.4);
    // 活动钳口的分界 + 涡轮
    P(g, 'M30 4.5 L30 15.5'); g.strokeStyle = 'rgba(20,22,30,0.8)'; g.lineWidth = 1.2; g.stroke();
    P(g, 'M30 9 L57 9'); g.strokeStyle = 'rgba(20,22,30,0.4)'; g.lineWidth = 0.8; g.stroke();
    K.rr(g, 16, 4, 12, 9, 2); g.fillStyle = lin(g, 0, 4, 0, 13, IRON); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1; g.stroke();
    if (q.model > 0) { for (var i = 0; i < 5; i++) line(g, 17.5 + i * 2.2, 4.5, 17.5 + i * 2.2, 12.5, 0.8, 'rgba(200,205,215,0.7)'); }
    if (q.light > 0) { line(g, -54, -4.5, 12, -4.5, 1.4, 'rgba(255,255,255,0.85)'); line(g, 16, -15, 44, -15.5, 1.2, 'rgba(255,255,255,0.8)'); }
    // 油污
    if (q.model > 0) { var rn = K.rng('wrench'); for (var k = 0; k < 8; k++) { g.fillStyle = 'rgba(40,30,20,' + (0.25 + rn() * 0.3) + ')'; ell(g, -40 + rn() * 80, -4 + rn() * 8, 1 + rn() * 2.5, 0.8 + rn(), rn() * 3); g.fill(); } }
    g.restore();
  });

  // 三个按钮：按钮室墙上并排的三个一模一样的按钮
  def('buttons', function (g, q) {
    var i;
    function panel() { K.rr(g, 6, 30, 116, 70, 6); }
    drop(g, q, panel);
    panel(); g.fillStyle = lin(g, 0, 30, 0, 100, ['#a0a4ac', '#6a6e78', '#3a3e46']); g.fill();
    if (q.tex > 0) { g.save(); panel(); g.clip(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'metal', { c1: '#a0a0a0', c2: '#ffffff', seed: 17 }, 48, 0, 0, 0.6); g.restore(); }
    panel(); ol(g, 2.6);
    if (q.light > 0) { line(g, 12, 33, 116, 33, 1.4, 'rgba(255,255,255,0.45)'); line(g, 12, 97, 116, 97, 1.4, 'rgba(0,0,0,0.35)'); }
    // 螺丝
    var sc = [[13, 37], [115, 37], [13, 93], [115, 93]];
    for (i = 0; i < 4; i++) { circ(g, sc[i][0], sc[i][1], 2.6); g.fillStyle = lin(g, sc[i][0] - 2, sc[i][1] - 2, sc[i][0] + 2, sc[i][1] + 2, STEEL); g.fill(); g.strokeStyle = OUT; g.lineWidth = 0.8; g.stroke(); line(g, sc[i][0] - 1.6, sc[i][1] + 1, sc[i][0] + 1.6, sc[i][1] - 1, 0.8, 'rgba(0,0,0,0.6)'); }
    for (i = 0; i < 3; i++) {
      var x = 32 + i * 32, y = 70;
      // 空白铭牌
      K.rr(g, x - 10, 40, 20, 7, 1); g.fillStyle = '#e8e2cc'; g.fill(); g.strokeStyle = OUT; g.lineWidth = 0.9; g.stroke();
      if (q.model > 0) line(g, x - 6, 43.5, x + 6, 43.5, 1, 'rgba(60,50,30,0.5)');
      // 镀铬圈
      circ(g, x, y, 14.5); g.fillStyle = lin(g, x - 14, y - 14, x + 14, y + 14, STEEL); g.fill(); ol(g, 1.8);
      circ(g, x, y, 11.5); g.fillStyle = '#1a1a1e'; g.fill();
      // 按钮
      circ(g, x, y - 0.6, 10); g.fillStyle = rad(g, x - 3.5, y - 4.5, 1, 12, ['#e86058', '#a01818', '#4a0606']); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.2; g.stroke();
      if (q.light > 0) { hl(g, q, x - 3.6, y - 4.6, 3.6, 2, -0.6, 0.55); g.beginPath(); g.arc(x, y - 0.6, 8, 0.2 * PI, 0.8 * PI); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1.4; g.stroke(); }
    }
  });

  // 鸢尾（浴衣花纹）
  function iris(g, x, y, s, rot) {
    g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s);
    g.strokeStyle = 'rgba(230,240,255,0.9)'; g.lineWidth = 1.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, 16); g.quadraticCurveTo(-1, 6, -7, -2); g.moveTo(1, 16); g.quadraticCurveTo(2, 4, 8, -4); g.moveTo(0, 16); g.lineTo(0, 4); g.stroke();
    g.fillStyle = 'rgba(248,250,255,0.95)';
    ell(g, 0, -5, 2.6, 5.4); g.fill();
    ell(g, -4.8, -0.6, 2.4, 4.8, -1.1); g.fill(); ell(g, 4.8, -0.6, 2.4, 4.8, 1.1); g.fill();
    ell(g, -2.6, -6.4, 1.6, 3.6, -0.4); g.fill(); ell(g, 2.6, -6.4, 1.6, 3.6, 0.4); g.fill();
    g.fillStyle = 'rgba(240,200,80,0.95)'; ell(g, -4.2, 0.2, 0.8, 1.8, -1.1); g.fill(); ell(g, 4.2, 0.2, 0.8, 1.8, 1.1); g.fill();
    g.lineCap = 'butt';
    g.restore();
  }
  // 浴衣：千夏的浴衣——藏青底、白色鸢尾（挂在竹竿上）
  def('yukata', function (g, q) {
    function shape() { P(g, 'M6 34 L40 22 L64 31 L88 22 L122 34 L120 68 L98 66 L100 121 L28 121 L30 66 L8 68 Z'); }
    drop(g, q, shape);
    shape(); cloth(g, q, [[0, '#34447a'], [0.5, '#1c2654'], [1, '#0a1030']], 6, 22, 122, 121, 40); ol(g, 2.6);
    g.save(); shape(); g.clip();
    var spots = q.model > 0 ? [[22, 46, 0.9, -0.2], [104, 48, 0.9, 0.3], [46, 92, 1.05, 0.1], [84, 84, 0.95, -0.15], [60, 112, 0.8, 0.25], [36, 112, 0.75, -0.3], [94, 110, 0.8, 0.2]] : [[24, 46, 1, 0], [100, 48, 1, 0], [48, 96, 1.1, 0], [84, 92, 1, 0]];
    for (var i = 0; i < spots.length; i++) iris(g, spots[i][0], spots[i][1], spots[i][2], spots[i][3]);
    // 衣襟（右前左后）
    g.fillStyle = 'rgba(0,0,0,0.3)'; P(g, 'M52 28 L64 31 L76 28 L70 80 L64 86 L58 80 Z'); g.fill();
    P(g, 'M50 27 L58 30 L70 82 L66 121 L60 121 L62 84 Z'); g.fillStyle = '#18224a'; g.fill(); g.strokeStyle = 'rgba(200,210,240,0.5)'; g.lineWidth = 1; g.stroke();
    g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(28, 66, 10, 56); g.fillRect(90, 66, 10, 56);
    if (q.light > 0) { g.fillStyle = 'rgba(180,200,255,0.12)'; K.poly(g, [6, 34, 40, 22, 52, 27, 20, 66, 8, 68]); g.fill(); }
    g.restore();
    // 腰带（半幅带）
    g.beginPath(); g.rect(29, 72, 70, 14); g.fillStyle = lin(g, 0, 72, 0, 86, ['#f8e090', '#d8a838', '#8a6414']); g.fill(); ol(g, 2);
    if (q.model > 0) { line(g, 29, 79, 99, 79, 1, 'rgba(120,80,10,0.5)'); }
    // 竹竿
    line(g, 2, 33, 126, 33, 5.4, OUT); line(g, 2, 33, 126, 33, 3.4, '#b8a060');
    if (q.model > 0) { for (var k = 0; k < 4; k++) line(g, 14 + k * 32, 30.5, 14 + k * 32, 35.5, 1.4, '#6a5a2a'); }
    if (q.light > 0) line(g, 2, 32, 126, 32, 0.8, 'rgba(255,250,210,0.7)');
  });

  // 称呼番号卡：枕头下的硬纸卡「被告人 X 号」+ 罪状
  def('numcard', function (g, q) {
    g.save(); g.translate(64, 64); g.rotate(-0.08);
    function card() { g.beginPath(); g.rect(-50, -40, 100, 80); }
    drop(g, q, card);
    g.beginPath(); g.rect(-48, -38, 100, 80); g.fillStyle = '#b8ac90'; g.fill(); ol(g, 1.6);
    card(); paper(g, q, -50, -40, 50, 40, '#fffaf0', '#e0d6bc'); ol(g, 2.4);
    g.beginPath(); g.rect(-44, -34, 88, 68); g.strokeStyle = '#1a1418'; g.lineWidth = 1.8; g.stroke();
    if (q.model > 0) { g.beginPath(); g.rect(-41, -31, 82, 62); g.lineWidth = 0.7; g.stroke(); }
    K.text(g, '被告人', 0, -20, 11, '#1a1418', { weight: 'bold', font: FONT_SERIF });
    K.text(g, '1-01', 0, 3, 26, '#1a1418', { weight: 'bold', font: 'Georgia,"DejaVu Serif",serif' });
    line(g, -30, 18, 30, 18, 0.8, 'rgba(40,30,30,0.6)');
    if (q.model > 0) scribble(g, -30, 24, 60, 2, 5, 'rgba(30,24,30,0.8)', 1, 'num');
    else line(g, -28, 25, 20, 25, 1.4, 'rgba(30,24,30,0.6)');
    // 右上角的折痕
    if (q.light > 0) { g.fillStyle = 'rgba(255,255,255,0.3)'; K.poly(g, [-50, -40, -10, -40, -50, -6]); g.fill(); }
    g.restore();
  });

  // 红土：后巷的红土——翻过来的皮鞋鞋底，沾满红土，掉下几块土渣
  def('mud', function (g, q) {
    var i, rn = K.rng('mud');
    g.save(); g.translate(62, 60); g.rotate(0.55);
    var FORE = 'M0 -52 C16 -52 24 -40 24 -22 C24 -6 18 6 14 14 L-14 14 C-18 4 -24 -8 -24 -22 C-24 -40 -16 -52 0 -52 Z';
    var WAIST = 'M14 14 C12 20 12 22 13 26 L-13 26 C-12 22 -12 20 -14 14 Z';
    var HEEL = 'M-17 28 L17 28 L17 46 C17 52 10 55 0 55 C-10 55 -17 52 -17 46 Z';
    function all() { P(g, 'M0 -55 C19 -55 27 -42 27 -22 C27 -4 20 8 17 18 L20 28 L20 47 C20 55 11 58 0 58 C-11 58 -20 55 -20 47 L-20 28 L-17 18 C-20 8 -27 -4 -27 -22 C-27 -42 -19 -55 0 -55 Z'); }
    drop(g, q, all);
    // 鞋帮（边缘露出）
    all(); g.fillStyle = lin(g, -27, -55, 27, 58, ['#6a4028', '#3a1e0e', '#1a0c04']); g.fill(); ol(g, 2.4);
    // 鞋底
    P(g, FORE); g.fillStyle = lin(g, -24, -52, 24, 14, ['#4a3a30', '#2a201a']); g.fill(); ol(g, 1.6);
    P(g, WAIST); g.fillStyle = '#3a2c22'; g.fill(); ol(g, 1.2);
    P(g, HEEL); g.fillStyle = lin(g, -17, 28, 17, 55, ['#3a3430', '#1a1614']); g.fill(); ol(g, 1.6);
    if (q.model > 0) { g.fillStyle = 'rgba(200,200,200,0.5)'; for (i = 0; i < 6; i++) { circ(g, -12 + (i % 3) * 12, 36 + Math.floor(i / 3) * 10, 1); g.fill(); } }
    if (q.model > 0) { g.save(); P(g, FORE); g.clip(); g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 1; for (var k = -48; k < 14; k += 5) line(g, -26, k, 26, k + 2, 1, 'rgba(0,0,0,0.4)'); g.restore(); }
    // 红土（哑光、带颗粒）
    var CLAY = [[0, '#c8683c'], [0.55, '#9a4422'], [1, '#62240e']];
    function blob(x, y, rx, ry, jit, n) {
      var pts = [], t;
      for (t = 0; t < n; t++) { var a = t / n * TAU, rr = 1 + (rn() - 0.5) * jit; pts.push([x + Math.cos(a) * rx * rr, y + Math.sin(a) * ry * rr]); }
      g.beginPath(); g.moveTo((pts[0][0] + pts[n - 1][0]) / 2, (pts[0][1] + pts[n - 1][1]) / 2);
      for (t = 0; t < n; t++) { var p0 = pts[t], p1 = pts[(t + 1) % n]; g.quadraticCurveTo(p0[0], p0[1], (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2); }
      g.closePath();
    }
    function clay(x0, y0, x1, y1) {
      g.fillStyle = lin(g, x0, y0, x1, y1, CLAY); g.fill();
      if (q.tex > 0) { g.save(); g.clip(); g.globalCompositeOperation = 'multiply'; K.fillTex(g, q, 'sand', { c1: '#8a7a6a', c2: '#ffffff', seed: 41 }, 40, 0, 0, 0.6); g.restore(); }
      g.strokeStyle = 'rgba(60,18,6,0.8)'; g.lineWidth = 1.2; g.stroke();
    }
    // 糊满脚跟与腰部的一层
    blob(0, 32, 19, 22, 0.35, 12); clay(-19, 10, 19, 54);
    blob(-2, -2, 15, 12, 0.5, 10); clay(-17, -14, 13, 10);
    // 前掌边缘的泥块
    var clumps = [[-15, -24, 8, 11], [15, -30, 7, 9], [2, -46, 9, 5], [13, 2, 6, 8], [-8, 48, 8, 5]];
    for (i = 0; i < K.byModel(q, 3, 5, 5); i++) { var c = clumps[i]; blob(c[0], c[1], c[2], c[3], 0.4, 9); clay(c[0] - c[2], c[1] - c[3], c[0] + c[2], c[1] + c[3]); }
    if (q.model > 0) {
      g.strokeStyle = 'rgba(70,24,8,0.5)'; g.lineWidth = 1;
      for (i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-14 + i * 5, 16 + rn() * 6); g.quadraticCurveTo(-12 + i * 5, 30, -14 + i * 5 + rn() * 3, 44 + rn() * 6); g.stroke(); }
      for (i = 0; i < 24; i++) { g.fillStyle = 'rgba(' + (150 + Math.floor(rn() * 60)) + ',' + (60 + Math.floor(rn() * 30)) + ',30,0.85)'; circ(g, (rn() - 0.5) * 48, -50 + rn() * 106, 0.6 + rn() * 1.3); g.fill(); }
    }
    if (q.light > 0) { g.fillStyle = 'rgba(255,210,170,0.22)'; ell(g, -8, 24, 7, 4, -0.5); g.fill(); }
    g.restore();
    // 掉下的土渣
    var bits = [[22, 108, 5], [34, 116, 3.4], [14, 118, 2.6], [104, 112, 4], [94, 120, 2.6]];
    for (i = 0; i < bits.length; i++) {
      var b = bits[i];
      if (q.light > 0) K.contact(g, b[0] + 1, b[1] + b[2] * 0.7, b[2] * 1.4, b[2] * 0.5, 0.5);
      ell(g, b[0], b[1], b[2], b[2] * 0.75, rn() * 3); g.fillStyle = lin(g, b[0] - b[2], b[1] - b[2], b[0] + b[2], b[1] + b[2], [[0, '#c8683c'], [1, '#62240e']]); g.fill(); g.strokeStyle = 'rgba(60,18,6,0.85)'; g.lineWidth = 1; g.stroke();
    }
  });

  // 白木棺：刑场地下室的白木棺（素木、盖板头部有两扇小窗门）
  def('coffin', function (g, q) {
    var i;
    var A = [6, 56], B = [96, 84], C = [122, 66], D = [32, 38], H = 26, T = 6;
    function box() { K.poly(g, [A[0] - 2, A[1], D[0], D[1] - 1, C[0] + 2, C[1], C[0], C[1] + H, B[0], B[1] + H, A[0], A[1] + H]); }
    function grain(pts, u0, v0, u1, v1, n, a) {
      if (q.model <= 0) return;
      g.save(); K.poly(g, pts); g.clip(); var rn = K.rng('coffin' + n);
      g.strokeStyle = 'rgba(140,110,70,' + a + ')'; g.lineWidth = 0.8;
      for (var k = 0; k < n; k++) {
        var t = (k + rn() * 0.6) / n, x0 = u0[0] + v0[0] * t, y0 = u0[1] + v0[1] * t, x1 = u1[0] + v1[0] * t, y1 = u1[1] + v1[1] * t, w = (rn() - 0.5) * 2.4;
        g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + (x1 - x0) * 0.33, y0 + (y1 - y0) * 0.33 + w, x0 + (x1 - x0) * 0.66, y0 + (y1 - y0) * 0.66 - w, x1, y1); g.stroke();
      }
      g.restore();
    }
    drop(g, q, box);
    // 前面
    var fr = [A[0], A[1] + T, B[0], B[1] + T, B[0], B[1] + H, A[0], A[1] + H];
    K.poly(g, fr); g.fillStyle = lin(g, A[0], A[1], A[0] + 10, A[1] + H + 30, ['#f0e4c8', '#c8b088', '#9a8260']); g.fill();
    grain(fr, [A[0], A[1] + T], [0, H - T], [B[0], B[1] + T], [0, H - T], 6, 0.4);
    K.poly(g, fr); ol(g, 2.2);
    // 端面
    var en = [B[0], B[1] + T, C[0], C[1] + T, C[0], C[1] + H, B[0], B[1] + H];
    K.poly(g, en); g.fillStyle = lin(g, B[0], 0, C[0], 0, ['#b49e78', '#8a7452']); g.fill(); ol(g, 2.2);
    if (q.light > 0) { g.fillStyle = 'rgba(0,0,0,0.2)'; K.poly(g, [A[0], A[1] + T, B[0], B[1] + T, B[0], B[1] + T + 4, A[0], A[1] + T + 4]); g.fill(); }
    // 盖板侧边
    K.poly(g, [A[0] - 2, A[1], B[0], B[1] + 1, C[0] + 2, C[1], C[0] + 2, C[1] + T, B[0], B[1] + T + 1, A[0] - 2, A[1] + T]); g.fillStyle = lin(g, 0, A[1], 0, B[1] + T, ['#f6ecd4', '#d0ba94']); g.fill(); ol(g, 1.8);
    // 盖顶
    var tp = [A[0] - 2, A[1], D[0], D[1] - 1, C[0] + 2, C[1], B[0], B[1] + 1];
    K.poly(g, tp); g.fillStyle = lin(g, D[0], D[1], B[0], B[1], ['#fffaec', '#f0e4c8', '#d4c09a']); g.fill();
    grain(tp, A, [D[0] - A[0], D[1] - A[1]], B, [C[0] - B[0], C[1] - B[1]], 8, 0.35);
    K.poly(g, tp); ol(g, 2.4);
    // 头部的小窗（两扇小门）
    function P2(u, v) { return [A[0] + (B[0] - A[0]) * u + (D[0] - A[0]) * v, A[1] + (B[1] - A[1]) * u + (D[1] - A[1]) * v]; }
    var w0 = P2(0.07, 0.2), w1 = P2(0.31, 0.2), w2 = P2(0.31, 0.8), w3 = P2(0.07, 0.8), m0 = P2(0.19, 0.2), m1 = P2(0.19, 0.8);
    K.poly(g, [w0[0], w0[1], w1[0], w1[1], w2[0], w2[1], w3[0], w3[1]]); g.fillStyle = 'rgba(150,118,74,0.32)'; g.fill(); g.strokeStyle = 'rgba(96,72,40,0.85)'; g.lineWidth = 1.6; g.stroke();
    line(g, m0[0], m0[1], m1[0], m1[1], 1.3, 'rgba(96,72,40,0.85)');
    for (i = 0; i < 2; i++) { var k = P2(0.17 + i * 0.04, 0.5); circ(g, k[0], k[1], 1.4); g.fillStyle = '#5a4428'; g.fill(); }
    if (q.light > 0) { line(g, A[0] + 1, A[1] - 1, D[0] + 1, D[1], 1.4, 'rgba(255,255,250,0.7)'); line(g, D[0] + 2, D[1] + 0.5, C[0] - 2, C[1] - 0.5, 1.2, 'rgba(255,255,250,0.6)'); }
  });

  // 线香：香炉里插着三炷线香，红色的香头和细细的烟
  def('incense', function (g, q) {
    var i, cx = 64, ry = 78;
    function bowl() { P(g, 'M24 78 C24 98 40 110 64 110 C88 110 104 98 104 78 Z'); }
    drop(g, q, function () { bowl(); ell(g, cx, ry, 40, 10); K.rr(g, 34, 104, 60, 12, 4); });
    // 炉足
    var feet = [[38, 106], [64, 112], [90, 106]];
    for (i = 0; i < 3; i++) { P(g, 'M' + (feet[i][0] - 5) + ' ' + (feet[i][1] - 4) + ' L' + (feet[i][0] + 5) + ' ' + (feet[i][1] - 4) + ' L' + (feet[i][0] + 3) + ' ' + (feet[i][1] + 6) + ' L' + (feet[i][0] - 3) + ' ' + (feet[i][1] + 6) + ' Z'); g.fillStyle = lin(g, 0, feet[i][1] - 4, 0, feet[i][1] + 6, ['#6a5a34', '#2a2010']); g.fill(); ol(g, 1.6); }
    bowl(); g.fillStyle = lin(g, 24, 0, 104, 0, [[0, '#9a8650'], [0.25, '#d8c27a'], [0.55, '#7a6634'], [1, '#2e2410']]); g.fill(); ol(g, 2.4);
    if (q.model > 0) { g.save(); bowl(); g.clip(); line(g, 26, 88, 102, 88, 1.2, 'rgba(40,30,10,0.5)'); line(g, 26, 91, 102, 91, 1, 'rgba(255,240,190,0.3)'); g.restore(); }
    // 炉口 + 香灰
    ell(g, cx, ry, 40, 10); g.fillStyle = lin(g, 0, ry - 10, 0, ry + 10, ['#e8d48a', '#7a6634']); g.fill(); ol(g, 2.2);
    ell(g, cx, ry + 0.5, 35, 7.6); g.fillStyle = rad(g, cx - 6, ry - 2, 2, 36, ['#d8d4cc', '#a8a49c', '#6a665e']); g.fill();
    if (q.model > 0) { var rn = K.rng('ash4'); g.fillStyle = 'rgba(60,58,54,0.35)'; for (i = 0; i < 22; i++) { ell(g, cx + (rn() - 0.5) * 62, ry + (rn() - 0.5) * 11, 1 + rn() * 1.6, 0.6 + rn() * 0.6, 0); g.fill(); } }
    // 三炷线香
    var st = [[54, 78, 44, 26], [64, 77, 65, 18], [74, 78, 84, 28]];
    for (i = 0; i < 3; i++) {
      var s = st[i];
      line(g, s[0], s[1], s[2], s[3], 3.8, OUT); line(g, s[0], s[1], s[2], s[3], 2.2, '#5a6a32');
      if (q.light > 0) line(g, s[0] - 0.6, s[1], s[2] - 0.6, s[3], 0.6, 'rgba(200,220,150,0.6)');
      var dx = s[2] - s[0], dy = s[3] - s[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      line(g, s[2] - ux * 4, s[3] - uy * 4, s[2], s[3], 2.4, '#8a8682');
      circ(g, s[2], s[3], 1.9); g.fillStyle = '#ff5a20'; g.fill();
      if (q.light > 0) K.glow(g, s[2], s[3], 9, '#ff6a20', 0.6);
      // 烟
      if (q.model > 0 || i === 1) {
        var sx = s[2], sy = s[3] - 2, rr = K.rng('smoke' + i);
        g.beginPath(); g.moveTo(sx, sy);
        for (var k = 1; k <= 12; k++) { var yy = sy - k * (sy - 2) / 12, xx = sx + Math.sin(k * 0.9 + i * 2) * (1 + k * 0.6) + (rr() - 0.5) * 1.5; g.lineTo(xx, yy); }
        g.lineCap = 'round'; g.lineJoin = 'round';
        g.strokeStyle = 'rgba(230,232,240,0.5)'; g.lineWidth = 1.6; g.stroke();
        g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3.2; g.globalAlpha = 0.4; g.stroke(); g.globalAlpha = 1;
        g.lineCap = 'butt';
      }
    }
    if (q.light > 0) { hl(g, q, 36, 92, 2.4, 6, 0.5, 0.35); }
  });
})(typeof window !== 'undefined' ? window : globalThis);
