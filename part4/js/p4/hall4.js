/* 第四部审判厅：「中央看守所」（明治末年建的八角形大厅，木结构穹顶）。
 * 下面每一处都按剧本与原作背景图（tempforAI/DarkMood4 js/hd/bg_prison.js drawRotunda）核对过：
 *   · 穹顶：深褐色木肋向中心汇拢、横向檩条、木板；穹顶上一圈玻璃天窗透进雨夜的冷光。禁止明火，只有电灯。
 *   · 正中一盏吊灯（原作：环形吊灯，八只玻璃罩灯泡）。
 *   · 看守台在大厅正中：比想象的高，木栏杆是车削的立柱，正面有木台阶，正面与两个斜面镶着板；
 *     台上有值班桌、停在 2004 年 3 月的值班日志、圆珠笔、台灯，台边的挂钩上挂着一根皮革缠柄的黑色硬木警棍。
 *   · 看守台后面五道红砖拱门，铁栅门上漆着「一」到「五」；门后是两层挑空的舍房走廊：牢门、二楼铁走廊、尽头的高窗、灯泡。
 *   · 入口（南）是通往管理栋的铁栅门。墙下半是红砖 + 约 1.5 米高的白灰墙裙（剥落处露出砖），有壁柱；
 *     上半是更暗的红砖，拱形开口通向各舍二楼走廊，墙上一圈铁栏杆的回廊。
 *   · 左上方的墙上一只灰色的老式广播喇叭（铁皮外壳、网罩积灰），一根电线顺着墙往管理栋方向爬过去。
 *   · 一根粗大的八角形木柱（两道铁箍、石柱础、一张旧告示），柱子高处挂着胡桃木的小屋形杜鹃钟，钟摆上有一朵雏菊。
 *   · 十四把木椅（两道横档 + 竖条的靠背，有扶手）围着看守台一圈，椅背朝外；审判时每个人站在自己的椅子后面，
 *     终章每个人坐在自己的番号上。第一章起椅背上贴着称呼番号卡。雏的椅子（三舍九号）离柱子最近，御堂的椅子（二舍一号）挨着律。
 *   · 地面是同心环铺的石板，带放射状的缝。
 *   · 灯光随剧情：序章～第三章吊灯亮（发电机供电）；第四章发电机只够带看守台四角的四盏工作灯；
 *     终章发电机断油，没有电灯，只有天窗的光。
 *   · memorial（第四章法要）：十四把椅子挪到墙边，中央八个座位围成直径四米多的圈，正中白布小桌、铜香炉（镂空盖取下搁在旁边）、
 *     三炷线香、三张遗照（黑须在笑、鬼塚瞪着镜头、城之内抿着嘴；黑框黑缎带，白木小祭坛上中间一张高一层）；唯一的电灯是看守台四角的四盏工作灯。
 *   · dark（停电）：全黑，只有圈子正中三点线香的红光。
 * 法官「杜鹃」从不露面：审判中它的席位是那只广播喇叭，开口时喇叭口的红圈亮起，镜头对准喇叭。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3, C3 = DM.Char3D, PR = DM.Props3D;
  var H = DM.Hall3D, GM = DM.GAME;
  var PI = Math.PI;

  function chapter() { return (DM.State.s && DM.State.s.chapter) || GM.chapters[0]; }
  function chIdx() { return Math.max(0, GM.chapters.indexOf(chapter())); }

  // 椅背上的称呼番号卡（第一章起；序章时还是空白）
  var LABEL = {
    ritsu: '一舍一号', sayo: '一舍二号', kira: '一舍三号', arisaka: '一舍四号',
    mido: '二舍一号', ema: '二舍五号', jonouchi: '二舍六号', kashiwagi: '二舍七号',
    onizuka: '三舍八号', hina: '三舍九号', enjo: '三舍十号',
    kurosu: '所长室', kuzumi: '宿直', hachiya: '锅炉'
  };
  // 圆圈上的顺序：剧本只给出「雏离柱子最近」「御堂挨着律」，其余按舍房分组排列
  var ORDER = ['ritsu', 'sayo', 'kira', 'arisaka', 'kurosu', 'kuzumi', 'hachiya', 'onizuka', 'hina', 'enjo', 'kashiwagi', 'jonouchi', 'ema', 'mido'];
  H.rotundaOrder = ORDER; H.rotundaLabels = LABEL;

  // 灯光模式：lamp 吊灯 / work 四盏工作灯 / none 没电 / dark 停电全黑
  function lightMode(variant) {
    if (variant === 'dark') return 'dark';
    if (variant === 'memorial') return 'work';
    var c = chapter();
    if (c === 'ch4') return 'work';
    if (c === 'ch5') return 'none';
    return 'lamp';
  }
  // 杜鹃钟显示的时刻：最近一条字幕里的时间（例如「9月24日 6:55 中央看守所」）；没有就用原作背景图上的 11:56
  var lastTime = null, hooked = false;
  function hookCaption() {
    if (hooked || !DM.UI || !DM.UI.caption) return;
    hooked = true;
    var cap = DM.UI.caption;
    DM.UI.caption = function (txt) {
      var mt = /(\d{1,2}):(\d{2})/.exec(txt || '');
      if (mt) lastTime = [+mt[1], +mt[2]];
      return cap.apply(this, arguments);
    };
  }

  function m(c, o) { o = o || {}; o.color = c; return K.mat(o); }
  var unitBox = new THREE.BoxGeometry(1, 1, 1); unitBox._shared = true;
  // 两点之间的梁
  function beam(parent, a, b, t, mat) {
    var len = a.distanceTo(b), mesh = new THREE.Mesh(unitBox, mat);
    mesh.scale.set(t, t, len); mesh.position.copy(a).add(b).multiplyScalar(0.5); mesh.lookAt(b);
    mesh.receiveShadow = true; parent.add(mesh); return mesh;
  }
  // 平面外形（x 横向、y 向上）挤出成墙，内表面在 z=0，朝 +z
  function wallFrom(parent, shape, depth, mat) {
    var geo = new THREE.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: false });
    var mesh = new THREE.Mesh(geo, mat); mesh.position.z = -depth; mesh.receiveShadow = true;
    parent.add(mesh); return mesh;
  }
  // 底边开口的墙段：x 从 -w/2 到 w/2，y 从 y0 到 y1；开口宽 ow，矩形部分高 spring，上面是半圆拱
  function notchedShape(w, y0, y1, ow, spring) {
    var s = new THREE.Shape();
    s.moveTo(-w / 2, y0);
    if (ow) {
      s.lineTo(-ow / 2, y0); s.lineTo(-ow / 2, y0 + spring);
      s.absarc(0, y0 + spring, ow / 2, PI, 0, true);
      s.lineTo(ow / 2, y0);
    }
    s.lineTo(w / 2, y0); s.lineTo(w / 2, y1); s.lineTo(-w / 2, y1); s.closePath();
    return s;
  }
  function textPlane(str, h, color, bg, opts) {
    opts = opts || {};
    var tc = K.textCanvas(str, { size: opts.size || 44, color: color, bg: bg || null, weight: opts.weight || 'bold', pad: opts.pad });
    var mt = new THREE.MeshBasicMaterial({ map: tc.tex, transparent: !bg }); mt._own = true;
    return new THREE.Mesh(new THREE.PlaneGeometry(h * tc.w / tc.h, h), mt);
  }

  // 同心环石板地面（画布贴图）
  function floorTexture(CR) {
    var N = 1024, c = document.createElement('canvas'); c.width = c.height = N;
    var g = c.getContext('2d'), rnd = K.rng(5001), s = N / 2 / CR;
    g.fillStyle = '#2c2a27'; g.fillRect(0, 0, N, N);
    var r0 = 0, ring = 0;
    while (r0 < CR) {
      var r1 = r0 === 0 ? 0.9 : r0 + 0.8;
      var n = r0 === 0 ? 1 : Math.max(6, Math.round(2 * PI * (r0 + r1) / 2 / 1.1)), off = rnd() * PI;
      for (var i = 0; i < n; i++) {
        var a0 = off + i / n * 2 * PI, a1 = off + (i + 1) / n * 2 * PI;
        var base = ring % 2 ? [74, 72, 68] : [70, 68, 63], k = 0.86 + rnd() * 0.24;
        g.fillStyle = 'rgb(' + base.map(function (v) { return Math.round(v * k); }).join(',') + ')';
        g.beginPath();
        if (r0 === 0) g.arc(N / 2, N / 2, r1 * s - 1.5, 0, 2 * PI);
        else { g.arc(N / 2, N / 2, r1 * s - 1.5, a0 + 0.004, a1 - 0.004); g.arc(N / 2, N / 2, r0 * s + 1.5, a1 - 0.004, a0 + 0.004, true); }
        g.closePath(); g.fill();
        for (var d = 0; d < 6; d++) {
          var aa = a0 + rnd() * (a1 - a0), rr = (r0 + rnd() * (r1 - r0)) * s;
          g.fillStyle = 'rgba(' + (rnd() < 0.5 ? '0,0,0' : '255,255,255') + ',' + (0.03 + rnd() * 0.04) + ')';
          g.beginPath(); g.arc(N / 2 + Math.cos(aa) * rr, N / 2 + Math.sin(aa) * rr, 2 + rnd() * 9, 0, 2 * PI); g.fill();
        }
      }
      r0 = r1; ring++;
    }
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    var mt = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, metalness: 0 }); mt._own = true;
    return mt;
  }

  // 木椅：两道横档 + 竖条的靠背，有扶手（终章「布条的另一头系在椅子的扶手上」）。正面朝 +z，靠背在 -z。
  function chair(parent, wd) {
    K.box(parent, 0.46, 0.04, 0.42, wd, 0, 0.43, 0);
    [[-0.2, 0.18], [0.2, 0.18], [-0.2, -0.18], [0.2, -0.18]].forEach(function (q) { K.box(parent, 0.04, 0.43, 0.04, wd, q[0], 0, q[1]); });
    K.box(parent, 0.04, 0.5, 0.04, wd, -0.2, 0.47, -0.18); K.box(parent, 0.04, 0.5, 0.04, wd, 0.2, 0.47, -0.18);
    K.box(parent, 0.44, 0.05, 0.03, wd, 0, 0.9, -0.18); K.box(parent, 0.44, 0.04, 0.03, wd, 0, 0.62, -0.18);
    for (var i = -1; i <= 1; i++) K.box(parent, 0.04, 0.24, 0.02, wd, i * 0.1, 0.66, -0.18);
    [-1, 1].forEach(function (sd) {
      K.box(parent, 0.04, 0.03, 0.36, wd, sd * 0.22, 0.66, 0.0);
      K.box(parent, 0.03, 0.2, 0.03, wd, sd * 0.22, 0.46, 0.15);
    });
    K.box(parent, 0.4, 0.03, 0.03, wd, 0, 0.12, 0.18);
  }

  H.rotunda = function (withSeats) {
    hookCaption();
    var variant = withSeats ? null : (DM.Render && DM.Render.view && DM.Render.view.variant) || null;
    var mode = lightMode(variant), memorial = variant === 'memorial' || variant === 'dark';
    var lampLit = mode === 'lamp', worksLit = mode === 'work', bulbsLit = mode === 'lamp' || mode === 'work';
    var g = new THREE.Group();
    var RAD = 11, CR = RAD / Math.cos(PI / 8), FW = 2 * RAD * Math.tan(PI / 8);
    var LH = 3.8, WH = 8.0;                 // 回廊高度 / 檐口高度
    var RING = 4.6, STAND = 5.2;            // 椅子 / 站位半径
    var lights = [];
    function pl(x, y, z, c, i, d, fl, dec) { var L = new THREE.PointLight(c, i, d, dec == null ? 1.6 : dec); L.position.set(x, y, z); g.add(L); lights.push({ light: L, base: i, flicker: fl, phase: Math.random() * 9 }); return L; }
    function faceAng(k) { return -PI / 2 + k * PI / 4; }
    function face(k, r) { var a = faceAng(k), x = Math.cos(a) * (r || RAD), z = Math.sin(a) * (r || RAD); var fg = K.group(g, x, 0, z); fg.rotation.y = Math.atan2(-x, -z); return fg; }

    var brickLo = m('#6a2e20', { tex: 'brick', rx: 1.2, ry: 1.2 }), brickHi = m('#5a2618', { tex: 'brick', rx: 1.2, ry: 1.2 });
    var archBrick = m('#6a2c1c', { tex: 'brick', rx: 1, ry: 1 }), plaster = m('#c8c2b2', { tex: 'plaster', rx: 3, ry: 1 });
    var ironM = m('#1e2422', { metal: 0.55, rough: 0.5 }), darkWood = m('#2a1a10', { tex: 'wood', rx: 1, ry: 2 });
    var domeWood = m('#24160c', { tex: 'wood', rx: 6, ry: 3, side: 'back' }), ribWood = m('#3a2414', { tex: 'wood', rx: 1, ry: 4 }), purlWood = m('#160e08');
    var cornice = m('#4a2a1a', { tex: 'wood', rx: 4, ry: 1 }), stoneBase = m('#6a6660', { tex: 'stone', rx: 1, ry: 1 });
    var chairWood = m('#3a2212', { tex: 'wood', rx: 1, ry: 1 }), wpWood = m('#3a2414', { tex: 'wood', rx: 1, ry: 1 }), panelWood = m('#2a180c', { tex: 'wood', rx: 1, ry: 1 });
    var stepWood = m('#4a2e18', { tex: 'wood', rx: 1, ry: 1 });
    var cellDoor = m('#3a3c40', { metal: 0.3, rough: 0.6 }), corrWall = m('#a8a294', { tex: 'plaster', rx: 4, ry: 2 }), corrFloor = m('#3e3c38', { tex: 'stone', rx: 2, ry: 8 });
    var bulbOn = K.glow('#ffd890', 1), bulbOff = m('#4a4638');
    var rnd = K.rng(4404);

    // ---------- 地面 ----------
    var fl = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, 0.2, 8), floorTexture(CR)); fl.rotation.y = PI / 8; fl.position.y = -0.1; fl.receiveShadow = true; g.add(fl);

    // ---------- 八面墙 ----------
    var GATE = { 6: '一', 7: '二', 0: '三', 1: '四', 2: '五' }, GW = 2.4, GSP = 2.0;   // 门洞宽、拱脚高
    var UW = 1.8, USP = 2.0;                                                           // 二楼拱形开口
    var gateLights = [];
    for (var k = 0; k < 8; k++) {
      var fg = face(k), isGate = GATE[k] != null, isEntry = k === 4;
      var ow = isGate ? GW : isEntry ? 2.2 : 0, spring = isEntry ? 1.9 : GSP;
      wallFrom(fg, notchedShape(FW + 0.1, 0, LH, ow, spring), 0.5, brickLo);
      wallFrom(fg, notchedShape(FW + 0.1, LH, WH, isGate ? UW : 0, USP), 0.5, brickHi);
      // 白灰墙裙（门洞两侧），剥落处露出砖
      var segs = ow ? [[-FW / 2, -ow / 2 - 0.25], [ow / 2 + 0.25, FW / 2]] : [[-FW / 2, FW / 2]];
      segs.forEach(function (sg) {
        var w = sg[1] - sg[0], cx = (sg[0] + sg[1]) / 2;
        K.box(fg, w, 1.5, 0.03, plaster, cx, 0, 0.015);
        K.box(fg, w, 0.06, 0.06, m('#8a8476'), cx, 1.5, 0.03);
        for (var pi = 0; pi < Math.round(w / 2.2); pi++) {
          var px = sg[0] + 0.3 + rnd() * (w - 0.6), pw = 0.2 + rnd() * 0.35, ph = 0.12 + rnd() * 0.3;
          K.box(fg, pw, ph, 0.01, brickLo, px, 0.3 + rnd() * 0.9, 0.032);
        }
      });
      if (ow) {
        var r = ow / 2;
        // 拱券（砖色更深）与门边
        for (var v = 0; v <= 12; v++) {
          var a = PI * v / 12, bx = K.box(fg, 0.3, 0.22, 0.1, archBrick, Math.cos(a) * (r + 0.14), spring + Math.sin(a) * (r + 0.14) - 0.11, 0.04);
          bx.rotation.z = a - PI / 2;
        }
        K.box(fg, 0.24, spring, 0.1, archBrick, -r - 0.12, 0, 0.04); K.box(fg, 0.24, spring, 0.1, archBrick, r + 0.12, 0, 0.04);
        // 铁栅门（在墙厚的中间）
        var nb = Math.round(ow / 0.14);
        for (var j = 1; j < nb; j++) {
          var x = -r + j * ow / nb, top = spring + Math.sqrt(Math.max(0, r * r - x * x)) - 0.03;
          K.box(fg, 0.028, top, 0.028, ironM, x, 0, -0.25);
        }
        [0.12, 1.1, spring - 0.05].forEach(function (y) { K.box(fg, ow, 0.05, 0.05, ironM, 0, y, -0.25); });
        var arcRing = new THREE.Mesh(new THREE.TorusGeometry(r - 0.02, 0.03, 4, 20, PI), ironM); arcRing.position.set(0, spring, -0.25); fg.add(arcRing);
        if (isGate) { var num = textPlane(GATE[k], 0.36, '#ece6d6', null, { size: 64 }); num.position.set(0, 1.55, -0.2); fg.add(num); }
        // 门后的走廊
        var L = isGate ? 18 : 5, CW = isGate ? 3.4 : 2.6, CH = isGate ? 7.2 : 3.0, cg = K.group(fg, 0, 0, -0.5);
        K.box(cg, CW, 0.1, L, corrFloor, 0, -0.1, -L / 2);
        K.box(cg, 0.2, CH, L, corrWall, -CW / 2 - 0.1, 0, -L / 2); K.box(cg, 0.2, CH, L, corrWall, CW / 2 + 0.1, 0, -L / 2);
        K.box(cg, CW + 0.4, 0.2, L, m('#2a2624'), 0, CH, -L / 2);
        K.box(cg, CW, CH, 0.2, corrWall, 0, 0, -L);
        if (isGate) {
          // 两层牢门、二楼铁走廊、尽头的高窗、灯泡
          [-1, 1].forEach(function (sd) {
            for (var z = -2.2; z > -L + 1; z -= 2.2) {
              [0, LH].forEach(function (y0) {
                K.box(cg, 0.06, 2.0, 0.9, cellDoor, sd * (CW / 2 - 0.03), y0, z);
                K.box(cg, 0.02, 0.1, 0.22, m('#0c0c0e'), sd * (CW / 2 - 0.07), y0 + 1.5, z);
              });
            }
            K.box(cg, 0.8, 0.08, L - 1.2, ironM, sd * (CW / 2 - 0.4), LH - 0.08, -L / 2 - 0.6);
            K.box(cg, 0.04, 0.04, L - 1.2, ironM, sd * (CW / 2 - 0.8), LH + 0.95, -L / 2 - 0.6);
            for (var z2 = -1.2; z2 > -L + 0.2; z2 -= 1.2) K.box(cg, 0.03, 0.95, 0.03, ironM, sd * (CW / 2 - 0.8), LH, z2);
          });
          K.box(cg, CW, 0.08, 1.2, ironM, 0, LH - 0.08, -0.6);                  // 二楼开口前的平台
          K.box(cg, 0.9, 1.3, 0.02, K.glow(mode === 'none' ? '#8a98ac' : '#3a4656', 0.9), 0, LH + 1.0, -L + 0.12);
          for (var bz = -3; bz > -L + 1; bz -= 4.5) {
            K.cyl(cg, 0.008, 0.008, 0.5, m('#111111'), 0, CH - 0.5, bz, 4);
            K.sphere(cg, 0.07, bulbsLit ? bulbOn : bulbOff, 0, CH - 0.55, bz);
            K.cyl(cg, 0.008, 0.008, 0.4, m('#111111'), 0, LH - 0.4, bz - 1.5, 4);
            K.sphere(cg, 0.06, bulbsLit ? bulbOn : bulbOff, 0, LH - 0.45, bz - 1.5);
          }
          fg.updateMatrixWorld(true);
          gateLights.push(fg.localToWorld(new THREE.Vector3(0, 2.4, -1.5)));
        } else {
          K.sphere(cg, 0.07, bulbsLit ? bulbOn : bulbOff, 0, 2.6, -2.5);
          K.box(cg, 1.0, 2.1, 0.04, K.glow('#8a7450', mode === 'lamp' ? 0.6 : 0.2), 0, 0, -L + 0.12);
        }
      }
      // 二楼拱形开口：拱券
      if (isGate) for (var v2 = 0; v2 <= 10; v2++) {
        var a2 = PI * v2 / 10, b2 = K.box(fg, 0.26, 0.2, 0.08, archBrick, Math.cos(a2) * (UW / 2 + 0.12), LH + USP + Math.sin(a2) * (UW / 2 + 0.12) - 0.1, 0.03);
        b2.rotation.z = a2 - PI / 2;
      }
      // 回廊：铁板、托架、栏杆
      K.box(fg, FW, 0.1, 1.2, ironM, 0, LH - 0.1, 0.6);
      for (var br = -1; br <= 1; br++) { var bk = K.box(fg, 0.06, 0.06, 1.2, ironM, br * FW * 0.33, LH - 0.55, 0.45); bk.rotation.x = 0.6; }
      var RW = FW - 1.05, nBal = Math.round(RW / 0.45);
      K.box(fg, RW, 0.05, 0.05, ironM, 0, LH + 0.95, 1.17); K.box(fg, RW, 0.03, 0.03, ironM, 0, LH + 0.48, 1.17);
      for (var bb = 0; bb <= nBal; bb++) K.box(fg, 0.025, 0.95, 0.025, ironM, -RW / 2 + bb * RW / nBal, LH, 1.17);
      // 檐口
      K.box(fg, FW + 0.35, 0.4, 0.8, cornice, 0, WH - 0.1, 0.15);
    }
    // 壁柱（八个转角）
    for (var c = 0; c < 8; c++) {
      var ca = faceAng(c) + PI / 8, px0 = Math.cos(ca) * (CR - 0.35), pz0 = Math.sin(ca) * (CR - 0.35);
      var pg = K.group(g, px0, 0, pz0); pg.rotation.y = Math.atan2(-px0, -pz0);
      K.box(pg, 0.7, LH, 0.5, brickLo, 0, 0, 0); K.box(pg, 0.6, WH - LH, 0.4, brickHi, 0, LH, -0.05);
      K.box(pg, 0.8, 0.25, 0.6, stoneBase, 0, 0, 0);
    }

    // ---------- 木穹顶 + 天窗 ----------
    var RD = CR * 0.98, Y0 = WH + 0.3, SQ = 0.5, Ri = RD * 0.985;
    var dome = new THREE.Mesh(new THREE.SphereGeometry(RD, 8, 8, 0, 2 * PI, 0, PI / 2), domeWood);
    dome.rotation.y = PI / 8; dome.scale.y = SQ; dome.position.y = Y0; g.add(dome);
    var skyCol = mode === 'none' ? '#b8c6d8' : mode === 'dark' ? '#0c1016' : '#5a6a80';
    var glassM = new THREE.MeshBasicMaterial({ color: skyCol, side: THREE.BackSide, transparent: true, opacity: 0.92 }); glassM._own = true;
    var glass = new THREE.Mesh(new THREE.SphereGeometry(Ri, 16, 3, 0, 2 * PI, 0.95, 0.32), glassM);
    glass.scale.y = SQ; glass.position.y = Y0; g.add(glass);
    function dp(th, ph) { var rr = Ri * 0.99; return new THREE.Vector3(rr * Math.sin(th) * Math.cos(ph), Y0 + SQ * rr * Math.cos(th), rr * Math.sin(th) * Math.sin(ph)); }
    for (var ri = 0; ri < 24; ri++) {
      var ph = ri / 24 * 2 * PI + PI / 8, main = ri % 3 === 0;
      for (var st = 0; st < 7; st++) {
        var t0 = PI / 2 - st / 7 * (PI / 2 - 0.08), t1 = PI / 2 - (st + 1) / 7 * (PI / 2 - 0.08);
        beam(g, dp(t0, ph), dp(t1, ph), main ? 0.22 : 0.11, ribWood);
      }
    }
    [1.4, 1.27, 0.95, 0.66, 0.4].forEach(function (th) {
      var pr = new THREE.Mesh(new THREE.TorusGeometry(Ri * 0.98 * Math.sin(th), 0.07, 4, 24), purlWood);
      pr.rotation.x = PI / 2; pr.position.y = Y0 + SQ * Ri * 0.98 * Math.cos(th); g.add(pr);
    });
    var apexY = Y0 + SQ * Ri - 0.1;
    K.cyl(g, 0.5, 0.5, 0.3, ribWood, 0, apexY - 0.3, 0, 8);

    // ---------- 正中的环形吊灯 ----------
    var LY = 6.4, LR = 1.2, chainM = m('#1a1816', { metal: 0.5 });
    K.cyl(g, 0.02, 0.02, apexY - LY - 0.7, chainM, 0, LY + 0.7, 0, 4);
    for (var chn = 0; chn < 3; chn++) { var ca2 = chn / 3 * 2 * PI; beam(g, new THREE.Vector3(0, LY + 0.7, 0), new THREE.Vector3(Math.cos(ca2) * LR, LY, Math.sin(ca2) * LR), 0.015, chainM); }
    var lring = new THREE.Mesh(new THREE.TorusGeometry(LR, 0.035, 6, 40), m('#24201c', { metal: 0.5, rough: 0.4 })); lring.rotation.x = PI / 2; lring.position.y = LY; g.add(lring);
    var shadeM = m('#dcd6c4', { transparent: true, opacity: 0.85, side: 'double' });
    for (var lb = 0; lb < 8; lb++) {
      var la = lb / 8 * 2 * PI + 0.2, lx = Math.cos(la) * LR, lz = Math.sin(la) * LR;
      K.cyl(g, 0.01, 0.01, 0.12, chainM, lx, LY - 0.12, lz, 4);
      var sh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.17, 0.14, 12, 1, true), shadeM); sh.position.set(lx, LY - 0.19, lz); g.add(sh);
      K.sphere(g, 0.055, lampLit ? K.glow('#fff0c4') : m('#6a6458'), lx, LY - 0.24, lz);
    }
    if (lampLit) pl(0, LY - 0.4, 0, '#ffcf96', 5.5, 30, true, 1.0);
    // 天窗的冷光
    if (mode !== 'dark') pl(0, WH + 2.5, 0, mode === 'none' ? '#c0cce0' : '#a8b8d4', mode === 'none' ? 4.5 : 1.4, 30, false, 1.0);
    if (lampLit) gateLights.forEach(function (p, i) { if (i % 2 === 0) pl(p.x, p.y, p.z, '#d8b888', 1.2, 8, true, 1.2); });

    // ---------- 正中的看守台 ----------
    var PH = 1.7, wpG = K.group(g, 0, 0, -0.2);
    var foot = [[-1.6, -1.0], [1.6, -1.0], [1.6, 0.3], [0.9, 1.0], [-0.9, 1.0], [-1.6, 0.3]];
    var fs = new THREE.Shape(); foot.forEach(function (p, i) { if (i) fs.lineTo(p[0], -p[1]); else fs.moveTo(p[0], -p[1]); }); fs.closePath();
    var body = new THREE.Mesh(new THREE.ExtrudeGeometry(fs, { depth: PH, bevelEnabled: false }), wpWood); body.rotation.x = -PI / 2; body.castShadow = body.receiveShadow = true; wpG.add(body);
    var topM = new THREE.Mesh(new THREE.ExtrudeGeometry(fs, { depth: 0.06, bevelEnabled: false }), stepWood); topM.rotation.x = -PI / 2; topM.position.y = PH; topM.scale.set(1.03, 1.03, 1); wpG.add(topM);
    // 正面与两个斜面的镶板
    [[3, 4], [2, 3], [4, 5]].forEach(function (e) {
      var A = foot[e[0]], Bp = foot[e[1]], mx = (A[0] + Bp[0]) / 2, mz = (A[1] + Bp[1]) / 2, len = Math.hypot(Bp[0] - A[0], Bp[1] - A[1]);
      var nx = -(Bp[1] - A[1]) / len, nz = (Bp[0] - A[0]) / len;
      if (nx * mx + nz * mz < 0) { nx = -nx; nz = -nz; }
      var pnl = K.group(wpG, mx, 0, mz); pnl.rotation.y = Math.atan2(nx, nz);
      var list = e[0] === 3 ? [[-0.7, 0.3], [0.7, 0.3]] : [[0, len - 0.3]];   // 正面中间被台阶挡住
      list.forEach(function (q) {
        K.box(pnl, q[1] - 0.06, PH - 0.5, 0.03, panelWood, q[0], 0.25, 0.015);
        K.box(pnl, q[1] - 0.2, PH - 0.66, 0.03, m('#3e2614', { tex: 'wood' }), q[0], 0.33, 0.03);
      });
    });
    // 正面的木台阶与扶手
    var nSt = 8, stH = PH / nSt;
    for (var s1 = 0; s1 < nSt - 1; s1++) K.box(wpG, 1.0, (s1 + 1) * stH, 0.17, stepWood, 0, 0, 1.0 + (nSt - 1 - s1) * 0.17 - 0.085);
    [-1, 1].forEach(function (sd) {
      K.box(wpG, 0.06, 0.9, 0.06, wpWood, sd * 0.53, 0, 2.15);
      beam(wpG, new THREE.Vector3(sd * 0.53, PH + 0.92, 1.0), new THREE.Vector3(sd * 0.53, 0.92, 2.15), 0.06, wpWood);
    });
    // 车削立柱的栏杆（正面台阶处留口）
    var balM = m('#5a3a20', { tex: 'wood', rx: 1, ry: 1 });
    for (var fe = 0; fe < foot.length; fe++) {
      var A2 = foot[fe], B2 = foot[(fe + 1) % foot.length], dx = B2[0] - A2[0], dz = B2[1] - A2[1], ln = Math.hypot(dx, dz), n2 = Math.max(2, Math.round(ln / 0.24));
      for (var bi = 0; bi <= n2; bi++) {
        var bx2 = A2[0] + dx * bi / n2, bz2 = A2[1] + dz * bi / n2;
        if (fe === 3 && Math.abs(bx2) < 0.5) continue;
        K.cyl(wpG, 0.022, 0.022, 0.85, balM, bx2 * 0.98, PH + 0.06, bz2 * 0.98, 6);
        K.sphere(wpG, 0.045, balM, bx2 * 0.98, PH + 0.45, bz2 * 0.98).scale.y = 1.6;
      }
      if (fe === 3) [-1, 1].forEach(function (sd) { beam(wpG, new THREE.Vector3(sd * 0.9 * 0.98, PH + 0.92, 0.98), new THREE.Vector3(sd * 0.5, PH + 0.92, 0.98), 0.07, balM); });
      else beam(wpG, new THREE.Vector3(A2[0] * 0.98, PH + 0.92, A2[1] * 0.98), new THREE.Vector3(B2[0] * 0.98, PH + 0.92, B2[1] * 0.98), 0.07, balM);
    }
    foot.forEach(function (p) { K.box(wpG, 0.09, 1.0, 0.09, wpWood, p[0] * 0.98, PH, p[1] * 0.98); });
    // 台上：值班桌、日志、圆珠笔、台灯
    var desk = K.group(wpG, 0, PH + 0.06, -0.35);
    K.box(desk, 1.3, 0.05, 0.62, stepWood, 0, 0.72, 0);
    [[-0.6, -0.27], [0.6, -0.27], [-0.6, 0.27], [0.6, 0.27]].forEach(function (q) { K.box(desk, 0.05, 0.72, 0.05, wpWood, q[0], 0, q[1]); });
    K.box(desk, 0.5, 0.012, 0.34, m('#2a3a30'), -0.15, 0.77, 0.05);
    K.box(desk, 0.24, 0.006, 0.32, m('#e8e0c8'), -0.27, 0.782, 0.05); K.box(desk, 0.24, 0.006, 0.32, m('#efe8d4'), -0.03, 0.782, 0.05);
    var pen = K.cyl(desk, 0.006, 0.006, 0.14, m('#1a2a6a'), 0.12, 0.78, 0.08, 6); pen.rotation.z = PI / 2; pen.rotation.y = 0.4; pen.position.y = 0.79;
    var dl = K.group(desk, 0.45, 0.77, -0.12);
    K.cyl(dl, 0.07, 0.08, 0.03, m('#2a3a30', { metal: 0.4 }), 0, 0, 0, 12); K.cyl(dl, 0.012, 0.012, 0.32, m('#2a3a30', { metal: 0.4 }), 0, 0.03, 0, 6);
    var dsh = K.cyl(dl, 0.04, 0.11, 0.12, m('#2e4436', { metal: 0.3, side: 'double' }), 0.06, 0.3, 0.04, 12); dsh.rotation.z = -0.5;
    // 警棍：挂在台边立柱的挂钩上（皮革缠柄、黑色硬木）
    var hk = K.group(wpG, foot[2][0] * 0.98 + 0.06, PH + 0.75, foot[2][1] * 0.98);
    K.box(hk, 0.06, 0.02, 0.02, ironM, 0, 0, 0);
    K.cyl(hk, 0.022, 0.022, 0.42, m('#0e0c0a', { rough: 0.35 }), 0.05, -0.52, 0, 8);
    K.cyl(hk, 0.026, 0.026, 0.12, m('#5a3a22', { tex: 'fabric' }), 0.05, -0.12, 0, 8);
    var colliders = [{ x0: -1.8, x1: 1.8, z0: -1.4, z1: 2.3 }];

    // 四盏工作灯（看守台四角；第四章）
    var WLP = [[-1.8, -1.25], [1.8, -1.25], [-1.75, 0.5], [1.75, 0.5]];
    var memC = { x: 0, z: 4.2 };
    if (mode === 'work' || mode === 'dark') WLP.forEach(function (q) {
      var wx = q[0], wz = q[1] - 0.2, aim = memorial ? Math.atan2(memC.x - wx, memC.z - wz) : Math.atan2(wx, wz);
      var wl = K.group(g, wx, 0, wz); wl.rotation.y = aim;
      [0, 2.1, 4.2].forEach(function (a) { var l = K.box(wl, 0.03, 1.4, 0.03, m('#2a2a2a'), Math.sin(a) * 0.25, 0, Math.cos(a) * 0.25); l.rotation.x = Math.cos(a) * 0.22; l.rotation.z = -Math.sin(a) * 0.22; });
      K.cyl(wl, 0.02, 0.02, 1.0, m('#3a3a3a'), 0, 1.3, 0, 6);
      var head = K.group(wl, 0, 2.35, 0); head.rotation.x = memorial ? 0.5 : 0.35;
      K.box(head, 0.4, 0.3, 0.16, m('#d8b020', { metal: 0.2 }), 0, -0.15, 0);
      K.box(head, 0.32, 0.22, 0.02, worksLit ? K.glow('#f8f4e0') : m('#4a4840'), 0, -0.11, 0.085);
      if (worksLit) { var lp = new THREE.Vector3(0, 2.2, 0.5); wl.updateMatrixWorld(true); wl.localToWorld(lp); pl(lp.x, lp.y, lp.z, '#f4ecd8', 2.4, 16, true, 1.0); }
      colliders.push({ x0: wx - 0.3, x1: wx + 0.3, z0: wz - 0.3, z1: wz + 0.3 });
    });

    // ---------- 广播喇叭：左上方的墙上（西北面偏西；原作全景图里在一舍与二舍之间的高处） ----------
    var hornFace = face(7, RAD - 0.02), hornG = K.group(hornFace, -1.9, 6.2, 0.4);
    PR.B.paHorn(hornG, 0.8, 0.8, 0.8, {}, { tilt: 0.3 });
    var horn = hornG.userData.horn;
    K.box(hornFace, 0.1, 0.5, 0.1, ironM, -1.9, 5.9, 0.05);
    // 电线：顺着墙往管理栋（南）的方向爬过去
    var wireM = m('#141414');
    K.box(hornFace, FW / 2 - 1.9, 0.015, 0.015, wireM, (-1.9 - FW / 2) / 2, 6.0, 0.02);
    K.box(face(6, RAD - 0.02), FW, 0.015, 0.015, wireM, 0, 6.0, 0.02);
    K.box(face(5, RAD - 0.02), FW / 2, 0.015, 0.015, wireM, FW / 4, 6.0, 0.02);
    var hornLight = new THREE.PointLight('#ff2030', 0, 7, 1.6); g.add(hornLight);
    g.updateMatrixWorld(true);
    var hornPos = hornG.getWorldPosition(new THREE.Vector3());
    hornLight.position.copy(hornPos).multiplyScalar(0.85);
    // 喇叭本身很暗：从下方给一点点冷白的补光，裁判镜头里才看得清格栅
    var hornFill = new THREE.PointLight('#d8dce0', 0.9, 4.5, 1.6); hornFill.position.copy(hornPos).multiplyScalar(0.8); hornFill.position.y -= 0.6; g.add(hornFill);

    // ---------- 柱子与杜鹃钟（雏的椅子后面） ----------
    var NS = ORDER.length, hinaI = ORDER.indexOf('hina'), aP = -0.467;     // 柱子的方位：原作全景图里在四舍与五舍之间
    var base0 = aP - hinaI * 2 * PI / NS;
    var PRAD = 7.0, pxp = Math.cos(aP) * PRAD, pzp = Math.sin(aP) * PRAD;
    var pil = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, WH, 8), darkWood); pil.position.set(pxp, WH / 2, pzp); pil.rotation.y = PI / 8; pil.castShadow = true; g.add(pil);
    var pbase = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.66, 0.35, 8), stoneBase); pbase.position.set(pxp, 0.175, pzp); pbase.rotation.y = PI / 8; g.add(pbase);
    [1.0, 5.6].forEach(function (y) { var hp = new THREE.Mesh(new THREE.CylinderGeometry(0.445, 0.445, 0.08, 8), ironM); hp.position.set(pxp, y, pzp); hp.rotation.y = PI / 8; g.add(hp); });
    var pFace = K.group(g, pxp, 0, pzp); pFace.rotation.y = Math.atan2(-pxp, -pzp);
    K.box(pFace, 0.28, 0.38, 0.01, m('#d8ceb0'), 0.04, 1.3, 0.425).rotation.z = 0.04;
    var note = textPlane('告　示', 0.05, '#5a4a3a', null, { size: 32 }); note.position.set(0.04, 1.6, 0.432); pFace.add(note);
    for (var nl = 0; nl < 5; nl++) K.box(pFace, 0.2, 0.008, 0.004, m('#8a7a68'), 0.04, 1.36 + nl * 0.04, 0.431);
    var ckG = K.group(pFace, 0, 2.7, 0.42); PR.B.cuckooClock(ckG, 0.6, 0.6, 0.3, {});
    var clock = ckG.userData.clock;
    if (clock) {   // 钟摆上的雏菊
      var daisy = K.group(clock.pend, 0, -0.48, 0.012);
      for (var pe = 0; pe < 8; pe++) { var pa = pe / 8 * 2 * PI, petal = K.box(daisy, 0.012, 0.03, 0.004, m('#f4f2ea'), Math.cos(pa) * 0.018, Math.sin(pa) * 0.018 - 0.015, 0); petal.rotation.z = pa - PI / 2; }
      K.sphere(daisy, 0.009, m('#e0b020'), 0, 0, 0.004);
    }
    colliders.push({ x0: pxp - 0.7, x1: pxp + 0.7, z0: pzp - 0.7, z1: pzp + 0.7 });

    // ---------- 椅子 ----------
    var seats = [], showLabel = chIdx() >= 1;
    function labelOn(cg, id) {
      if (!showLabel || !LABEL[id]) return;
      [0, PI].forEach(function (ry) {
        var t = textPlane(LABEL[id], 0.07, '#2a2420', '#efe8d6', { size: 36, pad: 6 });
        t.position.set(0, 0.79, ry ? -0.2 : -0.16); t.rotation.y = ry; cg.add(t);
      });
    }
    var finalSit = withSeats && chapter() === 'ch5';
    if (!memorial) {
      ORDER.forEach(function (id, i) {
        var ang = base0 + i * 2 * PI / NS;
        var cx = Math.cos(ang) * RING, cz = Math.sin(ang) * RING;
        var cg = K.group(g, cx, 0, cz); cg.rotation.y = Math.atan2(-cx, -cz);        // 座面朝圆心，椅背朝外
        chair(cg, chairWood); labelOn(cg, id);
        colliders.push({ x0: cx - 0.35, x1: cx + 0.35, z0: cz - 0.35, z1: cz + 0.35 });
        if (!withSeats) return;
        var fate = DM.Render.fateOf(id);
        var spos = new THREE.Vector3(Math.cos(ang) * STAND, 0, Math.sin(ang) * STAND);
        var seat = { id: id, ang: ang, pos: spos, pose: 'normal', podium: cg };
        if (fate) {
          var sd = H.standee(id, fate); sd.scale.set(0.62, 0.62, 0.62); sd.position.set(0, 0.67, -0.13); sd.rotation.x = -0.12; cg.add(sd);
          if (fate === '死亡') { var rb = K.box(cg, 0.36, 0.035, 0.01, m('#0c0c0c'), 0, 0.82, -0.11); rb.rotation.z = 0.6; }
          seat.absent = fate; seat.actor = null; seat.headPos = new THREE.Vector3(cx, 0.8, cz);
        } else {
          var a = C3.get(id);
          if (finalSit && id !== 'mido') {   // 终章：每个人坐在自己的番号上
            a.sitting = true; seat.pose = 'sit';
            a.root.position.set(Math.cos(ang) * (RING - 0.04), 0.47 - a.legH, Math.sin(ang) * (RING - 0.04));
          } else { a.sitting = false; a.root.position.copy(spos); }
          a.lookAt(0, 0, true); a.setPose(seat.pose); a.setExpr('normal'); a.root.visible = true;
          g.add(a.root); seat.actor = a; seat.pos = a.root.position.clone();
        }
        seats.push(seat);
      });
    } else {
      // 法要：十四把椅子挪到墙边（东南、西南两面与入口两侧），中央摆八个座位
      var wallSlots = [];
      [3, 5].forEach(function (k2) { for (var w2 = 0; w2 < 5; w2++) wallSlots.push([k2, -FW / 2 + 1.2 + w2 * (FW - 2.4) / 4]); });
      [-3.6, -2.8, 2.8, 3.6].forEach(function (x) { wallSlots.push([4, x]); });
      ORDER.forEach(function (id, i) {
        var sl = wallSlots[i], cgw = K.group(face(sl[0], RAD - 0.7), sl[1], 0, 0); chair(cgw, chairWood); labelOn(cgw, id);
      });
      // 中央的圈：八个座位（御堂先生是轮椅，所以只摆七把椅子）
      for (var cs = 0; cs < 8; cs++) {
        if (cs === 1) continue;
        var ca3 = -PI / 2 + cs / 8 * 2 * PI + PI / 8, sx = memC.x + Math.cos(ca3) * 2.15, sz2 = memC.z + Math.sin(ca3) * 2.15;
        var cgc = K.group(g, sx, 0, sz2); cgc.rotation.y = Math.atan2(memC.x - sx, memC.z - sz2); chair(cgc, chairWood);
      }
      // 白布小桌、白木小祭坛与三张遗照、铜香炉与三炷线香
      var tb = K.group(g, memC.x, 0, memC.z);
      K.box(tb, 0.72, 0.62, 0.52, m('#3a2a1c', { tex: 'wood' }), 0, 0, 0);
      K.box(tb, 0.8, 0.5, 0.6, m('#ece8de', { tex: 'fabric', rx: 2, ry: 2 }), 0, 0.14, 0);
      K.box(tb, 0.8, 0.02, 0.6, m('#f2eee6', { tex: 'fabric' }), 0, 0.64, 0);
      K.box(tb, 0.3, 0.1, 0.16, m('#d8ccb0', { tex: 'wood' }), 0, 0.66, -0.2);
      // 原作：左右两张放在桌上，中间一张放在高一层的白木祭坛上；顺序按剧本的叙述（黑须、鬼塚、城之内）
      [['kurosu', 'smile', -0.24, 0.66], ['onizuka', 'angry', 0, 0.76], ['jonouchi', 'normal', 0.24, 0.66]].forEach(function (p) {
        var cv = document.createElement('canvas'); cv.width = 96; cv.height = 128; var cg2 = cv.getContext('2d');
        cg2.fillStyle = '#141210'; cg2.fillRect(0, 0, 96, 128);
        cg2.fillStyle = '#6a6864'; cg2.fillRect(9, 9, 78, 110);
        cg2.filter = 'grayscale(1) contrast(1.05)'; cg2.drawImage(C3.faceCanvas(p[0], p[1], false, false), 12, 24, 72, 72); cg2.filter = 'none';
        cg2.fillStyle = '#050505'; cg2.beginPath(); cg2.moveTo(0, 22); cg2.lineTo(22, 0); cg2.lineTo(36, 0); cg2.lineTo(0, 36); cg2.fill();
        cg2.beginPath(); cg2.moveTo(96, 22); cg2.lineTo(74, 0); cg2.lineTo(60, 0); cg2.lineTo(96, 36); cg2.fill();
        var tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
        var pm = new THREE.MeshBasicMaterial({ map: tx }); pm._own = true;
        var ph2 = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.227), pm); ph2.position.set(p[2], p[3] + 0.118, -0.19); ph2.rotation.x = -0.1; tb.add(ph2);
        K.box(tb, 0.18, 0.237, 0.015, m('#141210'), p[2], p[3], -0.205).rotation.x = -0.1;
      });
      var bur = K.group(tb, 0, 0.66, 0.08);
      K.cyl(bur, 0.09, 0.07, 0.09, m('#8a6a30', { metal: 0.7, rough: 0.35 }), 0, 0.025, 0, 16);
      [0, 2.1, 4.2].forEach(function (a) { K.cyl(bur, 0.012, 0.012, 0.03, m('#3a2a14', { metal: 0.6 }), Math.sin(a) * 0.06, 0, Math.cos(a) * 0.06, 6); });
      K.cyl(bur, 0.07, 0.04, 0.04, m('#7a5a28', { metal: 0.7, rough: 0.4 }), 0.2, 0, 0.0, 12);   // 镂空盖取下来，搁在旁边
      for (var ts = -1; ts <= 1; ts++) {
        var stick = K.cyl(bur, 0.004, 0.004, 0.22, m('#5a6a3a'), ts * 0.025, 0.11, 0, 4); stick.rotation.z = -ts * 0.08;
        K.sphere(bur, 0.007, K.glow('#ff5a28'), ts * 0.034, 0.33, 0);
      }
      if (variant === 'dark') pl(memC.x, 1.2, memC.z, '#ff4a1a', 0.35, 3.2, true);
      colliders.push({ x0: memC.x - 0.5, x1: memC.x + 0.5, z0: memC.z - 0.4, z1: memC.z + 0.4 });
    }

    // ---------- 杜鹃：喇叭代理 ----------
    if (withSeats && GM.judgeId) {
      var tmpH = new THREE.Vector3();
      var proxy = {
        id: GM.judgeId, root: new THREE.Group(), talking: false, glow: 0,
        // 引擎的法官镜头 = (P.x/2, P.y-0.8, P.z+4.2)，看向 P。这里取喇叭口 H 与镜头连线上更远的一点 P，
        // 让镜头离喇叭约 4 米、正对喇叭口（解 H = C + λ(P - C)，λ = 0.6）。
        headWorld: function (out) {
          out = out || new THREE.Vector3();
          horn.group.localToWorld(tmpH.set(0, 0, 0.45));
          var lam = 0.6;
          return out.set(2 * tmpH.x / (1 + lam), tmpH.y + 0.8 - 0.8 * lam, tmpH.z - 4.2 + 4.2 * lam);
        },
        setExpr: function () {}, setPose: function () {}, lookAt: function () {},
        update: function (dt, t) {
          proxy.glow += ((proxy.talking ? 1 : 0) - proxy.glow) * Math.min(1, dt * 8);
          var p = proxy.glow * (0.75 + 0.25 * Math.sin(t * 18) * Math.sin(t * 5.3));
          horn.ring.material.opacity = p; hornLight.intensity = p * 2.2;
          horn.group.rotation.z = proxy.talking ? Math.sin(t * 40) * 0.004 : 0;
        }
      };
      // root 只是个空组：world.js 复用审判厅时会把它挂回大厅并移到 pos，喇叭本身留在墙上
      seats.push({ id: GM.judgeId, judge: true, ang: Math.atan2(hornPos.z, hornPos.x), pos: hornPos.clone(), pose: 'normal', actor: proxy });
    }

    var anchors = {
      dome: { x: 0, y: WH + 3, z: 0, stand: { x: 0, z: 3.4 }, place: 'ceil' },
      lamp: { x: 0, y: LY, z: 0, stand: { x: 0, z: 3.0 }, place: 'ceil' },
      watch_platform: { x: 0, y: PH, z: 0.4, stand: { x: 0, z: 2.8 }, place: 'floor' },
      gates: { x: 0, y: 1.6, z: -RAD + 0.4, stand: { x: 0, z: -3.0 }, place: 'wall' },
      gate1: { x: -RAD + 0.4, y: 1.6, z: 0, stand: { x: -RAD + 2.8, z: 0.6 }, place: 'wall' },
      gate3: { x: 0, y: 1.6, z: -RAD + 0.4, stand: { x: -1.4, z: -6.2 }, place: 'wall' },
      gate5: { x: RAD - 0.4, y: 1.6, z: 0, stand: { x: RAD - 2.8, z: 0.6 }, place: 'wall' },
      clock: { x: pxp * 0.93, y: 3.3, z: pzp * 0.93, stand: { x: pxp * 0.8, z: pzp * 0.8 + 0.5 }, place: 'wall' },
      pillar: { x: pxp * 0.94, y: 1.4, z: pzp * 0.94, stand: { x: pxp * 0.78, z: pzp * 0.78 + 0.6 }, place: 'floor' },
      speaker: { x: hornPos.x, y: hornPos.y, z: hornPos.z, stand: { x: hornPos.x * 0.6, z: hornPos.z * 0.6 }, place: 'wall' },
      chairs: memorial ? { x: memC.x, y: 0.6, z: memC.z, stand: { x: -1.6, z: 6.6 }, place: 'floor' } : { x: -RING * 0.8, y: 0.6, z: 2.6, stand: { x: -2.4, z: 6.4 }, place: 'floor' },
      baton_hook: { x: foot[2][0], y: PH + 0.6, z: foot[2][1] - 0.2, stand: { x: 2.4, z: 1.6 }, place: 'wall' },
      log: { x: -0.15, y: PH + 0.85, z: -0.5, stand: { x: 0, z: 2.6 }, place: 'floor' }
    };
    function animate(t, dt) {
      if (!clock) return;
      clock.pend.rotation.z = Math.sin(t * 2.4) * 0.18;
      var tm = lastTime || [11, 56];
      PR.setClock(clock, tm[0], tm[1]);
    }
    var e = mode === 'dark'
      ? { bg: '#020203', fog: ['#020203', 3, 12], hemiSky: '#201818', hemiGround: '#050404', hemi: 0.05, sun: '#301010', sunI: 0.0 }
      : mode === 'work'
        ? { bg: '#0a0909', fog: ['#0a0909', 13, 34], hemiSky: '#8a8890', hemiGround: '#24201c', hemi: 0.45, sun: '#e8e0d0', sunI: 0.12 }
        : mode === 'none'
          ? { bg: '#14181e', fog: ['#14181e', 14, 36], hemiSky: '#a8b8d0', hemiGround: '#2a2622', hemi: 0.75, sun: '#c8d4e4', sunI: 0.25 }
          : { bg: '#0a0708', fog: ['#0a0708', 14, 36], hemiSky: '#a8a0a8', hemiGround: '#2e1a12', hemi: 0.55, sun: '#c8a890', sunI: 0.22 };
    animate(0, 0);
    g.userData.animate = animate;
    return {
      group: g, seats: seats, center: new THREE.Vector3(0, 0, 0), camR: 1.4, camUp: 0.22, camDist: 2.3, wideY: 7.4, wideZ: 9.6, lights: lights, anchors: anchors,
      colliders: colliders, stageZ: 6.6, W: 2 * RAD, zb: -RAD + 2.6, zf: RAD - 1.0,
      bounds: { x0: -RAD + 1.6, x1: RAD - 1.6, z0: -RAD + 2.2, z1: RAD - 1.4 }, spawn: { x: 0, z: 8.8 },
      env: e, animate: animate
    };
  };
})();
