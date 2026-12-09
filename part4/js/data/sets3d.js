/* 第四部 3D 场景配置：不归谷监狱。每个场所的尺寸、配色、户外/室内，以及个别锚点的摆放修正。
 * 锚点（调查点）本身来自 locations.js（与 2D 原版一致），这里只决定它们在 3D 空间里长什么样、放在哪。
 * 依据：locations.js 每个场所上方的说明、原作 2D 背景（js/hd/bg_*.js）每幅图开头的说明与用色，以及章节剧本里的描写。
 * 剧本写到、而 2D 图里没画的东西（例如执行室的「一米一见方」踏板、地下室靠在墙上的棺盖），按剧本补上；
 * 原作里两处说法不一致的，在对应的地方注明。
 * 字段：kind indoor|outdoor；W 宽；H 高；zb/zf 后墙/前墙 z；P 调色板；anchors3d 锚点修正；variants 背景变体；extra 额外造型；state 剧情状态 → 变体
 */
(function () {
  var DM = window.DM, THREE = window.THREE;
  function m(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }

  // ---------- 调色板（取自原作 2D 背景的材质预设） ----------
  // 管理栋：灰白的灰泥墙、深色木墙裙、老木地板
  var ADMIN = { wall: '#c4bca8', wallTex: 'plaster', floor: '#4a3018', floorTex: 'wood', wood: '#4c2c16', trim: '#22130a', ceil: '#3a342c', wainscot: '#3e2412',
    cloth: '#5a5236', brick: '#7a3a2a', hemiSky: '#e8dcc8', hemiGround: '#2a1e16', hemi: 0.6, sun: '#ffe0b8', sunI: 0.5, bg: '#08070a', windowSky: '#1c2430' };
  // 舍房：红砖、水泥地、铁
  var BRICK = { wall: '#7a3a2a', wallTex: 'brick', floor: '#56564f', floorTex: 'stone', wood: '#4a3020', trim: '#2a2420', ceil: '#24201c', brick: '#7a3a2a',
    hemiSky: '#d8c8b8', hemiGround: '#20181a', hemi: 0.5, sun: '#ffd8b0', sunI: 0.45, bg: '#060506', windowSky: '#1a222c' };
  // 刑场：油漆过的灰绿墙、油毡地
  var GALLOWS = { wall: '#8a948a', wallTex: 'plaster', floor: '#5a5450', floorTex: 'stone', wood: '#5a3a22', trim: '#2a2a26', ceil: '#4a4c48', wainscot: '#3a4a44',
    brick: '#6a3426', hemiSky: '#dce4e0', hemiGround: '#24282a', hemi: 0.6, sun: '#f0f4f0', sunI: 0.5, bg: '#060707', windowSky: '#1a2026' };
  var CONCRETE = { wall: '#6a6a66', wallTex: 'plaster', floor: '#4a4a46', floorTex: 'stone', wood: '#3a2a1a', trim: '#2a2a28', ceil: '#3a3a38', wainscot: '#4a4a46',
    hemiSky: '#c0c4c8', hemiGround: '#1a1a1c', hemi: 0.45, sun: '#d8dce0', sunI: 0.35, bg: '#040405' };
  // 台风夜的山谷：低垂的乌云、湿透的红砖、绿得发黑的杉林
  var STORM = { floor: '#3a3a32', floorTex: 'grass', wood: '#4a3a2e', stone: '#6a6862', rock: '#3e3c38', path: '#5a5850', brick: '#6a3426',
    bg: '#10151c', fog: ['#151b24', 12, 55], hemiSky: '#6a7890', hemiGround: '#14161a', hemi: 0.55, sun: '#a8b8d0', sunI: 0.45 };
  var CLEAR = m(STORM, { bg: '#7aa6d0', fog: ['#9ab8d4', 30, 110], hemiSky: '#e8f0fa', hemiGround: '#3a4030', hemi: 0.9, sun: '#fff4dc', sunI: 1.05 });
  var BON = m(STORM, { bg: '#0e1424', fog: ['#141a2c', 14, 60], hemiSky: '#8a90b8', hemiGround: '#1a1410', hemi: 0.5, sun: '#ffb878', sunI: 0.35 });

  // ---------- 共用造型 ----------
  function iron(K, c) { return K.mat({ color: c || '#26262c', metal: 0.55, rough: 0.5 }); }
  // 墙上的广播喇叭（剧本：食堂「墙角旧收音机上方」、舍房走廊、管理栋走廊、刑场都有）。world4.js 里杜鹃说话时红圈闪动
  function horn(g, set, K, PR, x, y, z, ry, tilt) {
    var hg = K.group(g, x, y, z); hg.rotation.y = ry || 0;
    PR.B.paHorn(hg, 0.6, 0.6, 0.6, set.P, { tilt: tilt == null ? 0.35 : tilt });
    var L = new THREE.PointLight('#ff2030', 0, 6, 1.6); L.position.set(x + Math.sin(ry || 0) * 0.6, y - 0.2, z + Math.cos(ry || 0) * 0.6); g.add(L);
    if (hg.userData.horn) set.horn = { ring: hg.userData.horn.ring, light: L, group: hg };
    return hg;
  }
  // 拱窗（红砖墙上的老窗：半圆拱 + 木框 + 雨夜的暗蓝）
  function archWindow(g, K, x, y, z, w, h, ry, sky) {
    var wg = K.group(g, x, y, z); wg.rotation.y = ry || 0;
    var fr = K.mat({ color: '#2a1a10', tex: 'wood' }), gl = K.glow(sky || '#1c2838', 0.95);
    K.box(wg, w, h, 0.04, gl, 0, 0, -0.02);
    var top = new THREE.Mesh(new THREE.CircleGeometry(w / 2, 20, 0, Math.PI), gl); top.position.set(0, h, -0.02); wg.add(top);
    K.box(wg, w + 0.12, 0.08, 0.12, fr, 0, -0.04, 0.02); K.box(wg, 0.06, h, 0.08, fr, -w / 2, 0, 0); K.box(wg, 0.06, h, 0.08, fr, w / 2, 0, 0);
    K.box(wg, 0.04, h + w / 2, 0.06, fr, 0, 0, 0); K.box(wg, w, 0.04, 0.06, fr, 0, h * 0.5, 0);
    for (var i = 0; i <= 8; i++) { var a = Math.PI * i / 8, v = K.box(wg, 0.22, 0.12, 0.16, K.mat({ color: '#6a2c1c', tex: 'brick' }), Math.cos(a) * (w / 2 + 0.1), h + Math.sin(a) * (w / 2 + 0.1) - 0.06, 0.02); v.rotation.z = a - Math.PI / 2; }
    return wg;
  }
  // 白灰剥落的墙裙（红砖墙的下半截）
  function dado(g, K, set, hgt) {
    var W = set.W, zb = set.zb, zf = set.zf, D = zf - zb, H = hgt || 1.3, c = K.mat({ color: '#c8c2b2', tex: 'plaster', rx: W / 2, ry: 1 }), cs = K.mat({ color: '#c8c2b2', tex: 'plaster', rx: D / 2, ry: 1 });
    K.box(g, W, H, 0.04, c, 0, 0, zb + 0.02); K.box(g, 0.04, H, D, cs, -W / 2 + 0.02, 0, (zb + zf) / 2); K.box(g, 0.04, H, D, cs, W / 2 - 0.02, 0, (zb + zf) / 2);
    var rnd = K.rng(K.hash(set.id + 'dado')), br = K.mat({ color: '#7a3a2a', tex: 'brick' });
    for (var i = 0; i < 7; i++) { var px = -W / 2 + 0.6 + rnd() * (W - 1.2); K.box(g, 0.3 + rnd() * 0.5, 0.2 + rnd() * 0.3, 0.02, br, px, 0.2 + rnd() * (H - 0.6), zb + 0.045); }
  }
  // 斜打的雨中，室外远处的山与杉林
  function cedars(g, K, PR, set, n, z, spread, h, x0) {
    for (var i = 0; i < n; i++) { var t = K.group(g, (x0 || 0) - spread / 2 + (i + 0.5) * spread / n + ((i * 37) % 7 - 3) * 0.2, 0, z - (i % 3) * 1.4); PR.B.tree(t, 1.8, h || 8, 1.8, set.P, {}); }
  }
  function mountains(g, K, PR, set, z, color) {
    [[-26, 20, 30], [2, 26, 36], [28, 18, 28]].forEach(function (q) { var mg = K.group(g, q[0], -0.5, z || -46); PR.B.mountain(mg, q[2], q[1], q[2], set.P, { color: color || '#1e2620' }); });
  }
  function brickWall(g, K, w, h, x, z, ry) { var wg = K.group(g, x, 0, z); wg.rotation.y = ry || 0; K.box(wg, w, h, 0.7, K.mat({ color: '#6a3426', tex: 'brick', rx: w / 1.5, ry: h / 1.5 }), 0, 0, 0); K.box(wg, w, 0.2, 0.9, K.mat({ color: '#3a3430', tex: 'stone' }), 0, h, 0); return wg; }
  // 管理栋的远景：红砖两层、正中钟楼式山墙、新招牌
  function adminBuilding(g, K, PR, x, z, s, sign) {
    var ag = K.group(g, x, 0, z), br = K.mat({ color: '#6e3424', tex: 'brick', rx: 8, ry: 3 }), dk = K.mat({ color: '#2a2a2e', tex: 'roof', rx: 6, ry: 2 });
    K.box(ag, 16 * s, 7 * s, 6 * s, br, 0, 0, 0);
    var r1 = K.box(ag, 16.6 * s, 0.2, 3.6 * s, dk, 0, 7 * s, 1.3 * s); r1.rotation.x = 0.45; var r2 = K.box(ag, 16.6 * s, 0.2, 3.6 * s, dk, 0, 7 * s, -1.3 * s); r2.rotation.x = -0.45;
    K.box(ag, 3.6 * s, 11 * s, 3.4 * s, br, 0, 0, 1.6 * s);
    var gb = K.cyl(ag, 0.01, 2.6 * s, 2.4 * s, dk, 0, 11 * s, 1.6 * s, 4); gb.rotation.y = Math.PI / 4;
    for (var i = 0; i < 6; i++) for (var j = 0; j < 2; j++) if (Math.abs(i - 2.5) > 1) K.box(ag, 0.9 * s, 1.4 * s, 0.05, K.glow(i % 2 ? '#ffd8a0' : '#2a3040', 0.9), (-6.5 + i * 2.6) * s, (1.2 + j * 3.2) * s, 3.02 * s);
    K.box(ag, 1.6 * s, 2.6 * s, 0.05, K.glow('#ffcf90', 0.85), 0, 0, 3.32 * s);
    if (sign && PR.text) PR.text(ag, '不归谷监狱酒店', 0.55 * s, '#f0e6d0', 0, 8.2 * s, 3.32 * s, '#2a1a10');
    return ag;
  }
  // 中央看守所的穹顶与放射状的舍房（远景，用于中庭、标题）
  function domeFar(g, K, x, y, z, r) {
    var dg = K.group(g, x, y, z), br = K.mat({ color: '#5e2c20', tex: 'brick', rx: 6, ry: 2 });
    K.cyl(dg, r, r, r * 0.9, br, 0, 0, 0, 8);
    var d = new THREE.Mesh(new THREE.SphereGeometry(r * 1.02, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), K.mat({ color: '#2e2a2a', tex: 'roof', rx: 4, ry: 2 })); d.scale.y = 0.55; d.position.y = r * 0.9; dg.add(d);
    K.cyl(dg, r * 0.18, r * 0.18, r * 0.2, K.glow('#3a4a5a', 0.9), 0, r * 0.9 + r * 0.5, 0, 8);
    return dg;
  }
  // 舍房的一翼（两层、铁栅小窗）
  function wing(g, K, x, z, len, ry, lit) {
    var wg = K.group(g, x, 0, z); wg.rotation.y = ry || 0;
    K.box(wg, 5, 6.5, len, K.mat({ color: '#6a3022', tex: 'brick', rx: 3, ry: len / 2 }), 0, 0, 0);
    var rf = K.box(wg, 5.4, 0.2, len, K.mat({ color: '#2a2a2e', tex: 'roof', rx: 2, ry: len / 2 }), 0, 6.5, 0); rf.scale.y = 1;
    for (var i = 0; i < len / 2.2; i++) for (var j = 0; j < 2; j++) K.box(wg, 0.05, 0.6, 0.5, K.glow(lit && (i + j) % 5 === 1 ? '#ffd8a0' : '#141a22', 0.95), 2.52, 1.6 + j * 2.8, -len / 2 + 1.1 + i * 2.2);
    return wg;
  }
  // 平铺的瓷砖墙（浴场）：在墙面贴一层带网格的浅色板
  var tileTexCache = null;
  function tileMat(K, color) {
    if (!tileTexCache) {
      var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d');
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#b8b8b8'; x.fillRect(0, 0, 64, 2); x.fillRect(0, 0, 2, 64); x.fillRect(0, 32, 64, 2); x.fillRect(32, 0, 2, 64);
      tileTexCache = new THREE.CanvasTexture(c); tileTexCache.wrapS = tileTexCache.wrapT = THREE.RepeatWrapping; tileTexCache.colorSpace = THREE.SRGBColorSpace;
    }
    return function (rx, ry) { var t = tileTexCache.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); var mt = new THREE.MeshStandardMaterial({ color: color, map: t, roughness: 0.35 }); mt._own = true; return mt; };
  }
  // 方形的踏板（执行室；剧本：「红框。一米一见方」）
  function trapdoor(g, K, x, z, s, open) {
    var tg = K.group(g, x, 0.005, z), red = K.mat({ color: '#a01818', rough: 0.6 });
    K.box(tg, s + 0.16, 0.012, 0.08, red, 0, 0, -s / 2 - 0.04); K.box(tg, s + 0.16, 0.012, 0.08, red, 0, 0, s / 2 + 0.04);
    K.box(tg, 0.08, 0.012, s, red, -s / 2 - 0.04, 0, 0); K.box(tg, 0.08, 0.012, s, red, s / 2 + 0.04, 0, 0);
    if (!open) { K.box(tg, s / 2 - 0.01, 0.01, s, K.mat({ color: '#5a4a3a', tex: 'planks_v', rx: 1, ry: 1 }), -s / 4, 0, 0); K.box(tg, s / 2 - 0.01, 0.01, s, K.mat({ color: '#5a4a3a', tex: 'planks_v', rx: 1, ry: 1 }), s / 4, 0, 0); }
    else K.box(tg, s, 0.01, s, K.mat('#050505'), 0, 0, 0);
    return tg;
  }
  // 积水（第三章）
  function floodWater(g, K, set, y, color) {
    var w = K.box(g, set.W - 0.1, 0.02, set.zf - set.zb - 0.1, K.mat({ color: color || '#3a4038', rough: 0.08, metal: 0.25, transparent: true, opacity: 0.78 }), 0, y, (set.zb + set.zf) / 2);
    w.userData.wave = true; set.waves.push(w); w.castShadow = false; return w;
  }

  DM.SETS3D = {
    _default: {},
    black: { empty: true, bg: '#000' },
    white: { empty: true, bg: '#f4f2ee' },
    map: { empty: true, bg: '#0c0f12' },

    // 标题：台风夜的不归谷监狱。左边向远处延伸的湿红砖外墙、墙上的灯、看守塔与中央看守所的穹顶；
    // 右前景是正门的砖门柱，柱顶的铸铁门灯上停着一只张嘴啼叫的杜鹃（口中一点红）；左下角被雨打湿的杜鹃花丛。
    title: { kind: 'outdoor', P: m(STORM, { bg: '#0c1018', fog: ['#0e131c', 14, 80], hemi: 0.45 }), titleCam: { y: 1.4, z: 8, look: [0, 3.2, -20] },
      extra: function (g, set, K, PR) {
        mountains(g, K, PR, set, -60); cedars(g, K, PR, set, 9, -30, 60, 10);
        var wl = brickWall(g, K, 46, 6, -10, -16, -0.42);
        for (var i = 0; i < 5; i++) { var lx = -26 + i * 8; K.sphere(g, 0.12, K.glow('#ffd8a0'), lx * Math.cos(0.42) - 10 + 2, 5.2, -16 + lx * Math.sin(0.42) * 0.9); }
        var tw = K.group(g, -16, 0, -26); PR.B.tower(tw, 2.4, 14, 2.4, { towerColor: '#3e2a24' });
        domeFar(g, K, 4, 3, -34, 6);
        // 右前景：门柱 + 门灯 + 杜鹃
        var pg = K.group(g, 4.2, 0, 1.0), pb = K.mat({ color: '#6a3022', tex: 'brick', rx: 1, ry: 4 });
        K.box(pg, 1.1, 5.4, 1.1, pb, 0, 0, 0); K.box(pg, 1.3, 0.25, 1.3, K.mat({ color: '#3a3430', tex: 'stone' }), 0, 5.4, 0);
        var lamp = K.group(pg, 0, 5.65, 0); K.cyl(lamp, 0.05, 0.08, 0.5, iron(K), 0, 0, 0, 8); K.box(lamp, 0.36, 0.5, 0.36, K.glow('#ffd8a0', 0.9), 0, 0.5, 0); K.cyl(lamp, 0.02, 0.34, 0.22, iron(K), 0, 1.0, 0, 4);
        var bird = K.group(lamp, -0.02, 1.22, 0); bird.rotation.y = -0.6;
        K.part(bird, 0.16, 0.14, 0.32, K.mat('#4a4a52'), 0, 0, 0, 0.05); K.part(bird, 0.04, 0.03, 0.2, K.mat('#3a3a42'), 0, 0.02, -0.24, 0.01);
        K.sphere(bird, 0.075, K.mat('#55555e'), 0, 0.17, 0.12); var bk = K.box(bird, 0.04, 0.02, 0.1, K.mat('#c8a040'), 0, 0.17, 0.22); bk.rotation.x = -0.3;
        K.sphere(bird, 0.014, K.glow('#e01828'), 0, 0.155, 0.24);
        var pl = new THREE.PointLight('#ffcf90', 2.0, 9, 1.6); pl.position.set(4.2, 6.2, 1.6); g.add(pl);
        // 左下：杜鹃花丛
        for (var f = 0; f < 6; f++) { var bg2 = K.group(g, -4.6 + f * 0.5, 0, 3.4 - (f % 2) * 0.5); var bsh = K.sphere(bg2, 0.45, K.mat('#1e3020'), 0, 0.35, 0); bsh.scale.y = 0.7; for (var p = 0; p < 6; p++) K.sphere(bg2, 0.05, K.mat('#c83a5a'), Math.cos(p) * 0.35, 0.45 + (p % 2) * 0.1, Math.sin(p) * 0.3); }
      } },

    // ---------- 谷口与正门 ----------
    // 鹃川隧道：切石砌的洞门（拱圈、要石、刻着隧道名的石匾），洞里一盏盏钠灯；洞门上方渗水的山坡与杉林；右边护栏外涨水的鹃川。
    // collapse：洞口被泥石与断木堵死，路障上的警示灯在雨里闪，山坡上露出塌方的黄土。
    tunnel: { kind: 'outdoor', P: m(STORM, { floor: '#2e2e2c', floorTex: 'stone' }), W: 16, zb: -3, backdrop: { h: 10, color: '#2e3a2a', tex: 'rock' },
      anchors3d: { portal: { type: 'portal', place: 'floor', w: 5, h: 5, d: 1.4, x: -1.2, z: -2.6 }, plaque: { type: 'plate', place: 'floor', x: -1.2, z: -1.85, y: 5.25, w: 1.6, h: 0.36, label: '鹃川隧道', labelH: 0.22, labelColor: '#e8e2d0', opts: { color: '#5a5a56' } },
        lamps: { type: 'none', place: 'floor', x: -1.2, y: 3.2, z: -2.4 }, slope: { type: 'none', place: 'floor', x: -1.2, y: 6.5, z: -3 },
        river: { type: 'river', place: 'flat', x: 6.4, z: 1.0, w: 4.2, d: 14, opts: { color: '#4a4030' } }, road: { type: 'road', place: 'flat', x: -1.2, z: 1.6, w: 4.6, d: 9, opts: { color: '#2a2a2c' } } },
      variants: { collapse: {} },
      extra: function (g, set, K, PR, variant) {
        mountains(g, K, PR, set, -40); cedars(g, K, PR, set, 7, -5, 30, 9);
        // 洞里的钠灯（向深处退去）
        var col = variant === 'collapse';
        if (!col) for (var i = 0; i < 6; i++) K.box(g, 0.3, 0.12, 0.12, K.glow('#ffb050', 0.95 - i * 0.12), -1.2 + (i % 2 ? 1.6 : -1.6), 3.6 - i * 0.05, -3.4 - i * 2.4);
        // 护栏
        for (var z = -2; z < 6; z += 1.2) K.box(g, 0.08, 0.8, 0.08, K.mat('#8a8a86'), 4.0, 0, z);
        K.box(g, 0.06, 0.12, 9, K.mat('#c8c8c0'), 4.0, 0.7, 1.8);
        set.colliders.push({ x0: 4.05, x1: 30, z0: -40, z1: 40 });
        if (col) {
          var mud = K.mat({ color: '#6a5034', tex: 'rock', rx: 2, ry: 2 }), wd = K.mat({ color: '#3a2a1a', tex: 'wood' });
          for (var r = 0; r < 9; r++) { var b = K.box(g, 1.2 + (r % 3) * 0.6, 0.8 + (r % 4) * 0.6, 1.4, mud, -3.2 + (r % 5) * 1.2, 0, -2.4 + (r % 3) * 0.5); b.rotation.y = r * 0.7; }
          for (var t = 0; t < 4; t++) { var lg = K.cyl(g, 0.16, 0.2, 4.4, wd, -2 + t * 1.1, 1.0 + t * 0.3, -1.6, 8); lg.rotation.z = 1.2 - t * 0.5; lg.rotation.x = 0.3; }
          K.box(g, 6, 3, 0.5, K.mat({ color: '#9a7a40', tex: 'rock' }), -1.2, 5.4, -3.2);
          // 路障与警示灯
          [-3.2, 0.8].forEach(function (x) { K.box(g, 1.8, 0.24, 0.08, K.mat('#e8d020'), x, 0.6, 0.6); K.box(g, 0.08, 0.9, 0.08, K.mat('#3a3a3a'), x - 0.8, 0, 0.6); K.box(g, 0.08, 0.9, 0.08, K.mat('#3a3a3a'), x + 0.8, 0, 0.6); });
          var wl = K.sphere(g, 0.1, K.glow('#ff8020'), -1.2, 1.05, 0.6), wlL = new THREE.PointLight('#ff7a20', 1.2, 6, 1.6); wlL.position.set(-1.2, 1.2, 1.0); g.add(wlL);
          set.lights.push({ light: wlL, base: 1.2, flicker: true, phase: 0 });
          set.colliders.push({ x0: -4, x1: 2, z0: -4, z1: 0.8 });
        } else set.colliders.push({ x0: -4, x1: 1.6, z0: -40, z1: -3.4 });
      } },

    // 正门·前庭：高大的红砖外墙，正中拱形门洞与双开铁栅门（右扇带小门）；铁栅后砂石路与远处的管理栋（钟楼式山墙、新招牌）；
    // 右边门卫室（小窗、外墙上灰色的电话接线箱）；左边一棵巨大的老樟树。clear：9 月 24 日早晨，台风过后的晴空。
    front_gate: { kind: 'outdoor', P: m(STORM, { floor: '#5a5448', floorTex: 'sand' }), W: 18, zb: -3,
      anchors3d: { wall: { type: 'none', place: 'floor', x: -5.5, y: 2.6, z: -3 }, gate: { type: 'none', place: 'floor', x: 0, z: -2.6 },
        gatehouse: { type: 'none', place: 'floor', x: 5.0, z: -0.6 }, junction_box: { type: 'cabinet', place: 'floor', x: 6.65, z: 0.1, y: 0.9, w: 0.4, h: 0.55, d: 0.2, ry: Math.PI / 2, opts: { color: '#7a7e86' }, noCollide: true },
        camphor: { type: 'none', place: 'floor', x: -6.6, z: 0.4 }, admin_far: { type: 'none', place: 'floor', x: 0, z: -18, y: 4 }, gravel: { type: 'gravel', place: 'flat', x: 0, z: 2.2, w: 6, d: 7 } },
      variants: { clear: { P: m(CLEAR, { floor: '#7a7464', floorTex: 'sand' }) } },
      extra: function (g, set, K, PR, variant) {
        var clr = variant === 'clear';
        mountains(g, K, PR, set, -60, clr ? '#3a5a3a' : '#1e2620');
        // 外墙（门洞两侧）+ 拱
        brickWall(g, K, 14, 6, -9.5, -3); brickWall(g, K, 14, 6, 9.5, -3);
        var arch = K.group(g, 0, 0, -3), bm = K.mat({ color: '#6a3022', tex: 'brick', rx: 2, ry: 4 });
        K.box(arch, 1.2, 6, 1.0, bm, -2.6, 0, 0); K.box(arch, 1.2, 6, 1.0, bm, 2.6, 0, 0); K.box(arch, 6.4, 1.4, 1.0, bm, 0, 4.6, 0);
        for (var i = 0; i <= 10; i++) { var a = Math.PI * i / 10, v = K.box(arch, 0.5, 0.3, 1.04, K.mat({ color: '#5a2418', tex: 'brick' }), Math.cos(a) * 2.1, 3.6 + Math.sin(a) * 1.0, 0); v.rotation.z = a - Math.PI / 2; }
        // 双开铁栅门（右扇带小门），开着一点
        var ir = iron(K, '#1e2220');
        [-1, 1].forEach(function (s) {
          var leaf = K.group(arch, s * 2.0, 0, 0.2); leaf.rotation.y = s * 0.35;
          for (var j = 0; j <= 10; j++) K.box(leaf, 0.05, 3.6, 0.05, ir, -s * j * 0.19, 0, 0);
          [0.2, 1.8, 3.4].forEach(function (y) { K.box(leaf, 2.0, 0.08, 0.06, ir, -s * 1.0, y, 0); });
          if (s > 0) { K.box(leaf, 0.06, 2.0, 0.08, ir, -1.3, 0, 0.02); K.box(leaf, 0.75, 0.06, 0.08, ir, -0.95, 2.0, 0.02); }
        });
        // 门卫室
        var gh = K.group(g, 5.0, 0, -0.6); K.box(gh, 3.2, 2.8, 2.6, K.mat({ color: '#6a3022', tex: 'brick', rx: 2, ry: 2 }), 0, 0, 0);
        K.box(gh, 3.6, 0.2, 3.0, K.mat({ color: '#2a2a2e', tex: 'roof' }), 0, 2.8, 0); K.box(gh, 1.0, 0.7, 0.05, K.glow(clr ? '#8a9aa8' : '#ffd8a0', 0.85), -0.6, 1.2, 1.31);
        set.colliders.push({ x0: 3.4, x1: 6.6, z0: -1.9, z1: 0.7 });
        // 老樟树
        var tr = K.group(g, -6.6, 0, 0.4); K.cyl(tr, 0.45, 0.7, 4.2, K.mat({ color: '#3a2e22', tex: 'wood' }), 0, 0, 0, 10);
        [[0, 5.4, 0, 3.4], [-1.6, 4.6, 0.8, 2.4], [1.8, 4.8, -0.6, 2.6], [0.4, 6.6, 0.6, 2.2]].forEach(function (q) { var c = K.sphere(tr, q[3], K.mat(clr ? '#2e4a26' : '#1a2a1a'), q[0], q[1], q[2]); c.scale.y = 0.7; });
        set.colliders.push({ x0: -7.3, x1: -5.9, z0: -0.3, z1: 1.1 });
        // 远处的管理栋
        adminBuilding(g, K, PR, 0, -18, 0.7, true);
        // 砂石路两侧，门洞外只能往里走
        set.colliders.push({ x0: -30, x1: -3.2, z0: -40, z1: -2.4 }, { x0: 3.2, x1: 30, z0: -40, z1: -2.4 });
        if (!clr) { var gl = new THREE.PointLight('#ffcf90', 1.2, 8, 1.6); gl.position.set(0, 4.2, -2.2); g.add(gl); }
      } },

    // ---------- 管理栋 ----------
    // 前台（旧看守事务室）：长木柜台、柜台后墙上的大钥匙板（一排排铜钥匙，钩子下有番号）、黑色老式电话、
    // 墙上的旧监狱组织图与时钟、接待用花瓶、左侧玄关门、右侧通往中央看守所的走廊口
    front_desk: { P: ADMIN, W: 12, H: 3.6,
      anchors3d: { counter: { type: 'counter', w: 5.4, h: 1.05, d: 0.7, z: -1.4 }, key_board: { type: 'keyBoard', w: 2.6, h: 1.3, y: 1.4 }, phone: { type: 'phone', place: 'floor', x: 1.6, z: -1.4, y: 1.05, w: 0.3, h: 0.15, noCollide: true },
        chart: { type: 'board', w: 1.0, h: 0.8, y: 1.6 }, clock: { type: 'clockface', place: 'wall', y: 2.6, w: 0.5 }, vase: { type: 'generic', place: 'floor', x: -2.2, z: -1.4, y: 1.05, w: 0.18, h: 0.35, noCollide: true },
        entrance: { type: 'door', side: 'L', w: 1.4, h: 2.4 }, corridor: { type: 'door', side: 'R', w: 1.5, h: 2.6, opts: { color: '#1a1410' } } },
      extra: function (g, set, K, PR) { var L = K.group(g, 0, set.H, 0); PR.B.hanginglamp(L, 0.3, 1, 0.3, set.P, {}); horn(g, set, K, PR, 4.4, 3.0, -3.85, 0); } },

    // 食堂（旧职员食堂）：长桌和长椅（剧本：新的红坐垫）、搪瓷水壶、墙上的旧标语「三餐定时」、雨打着的高窗（窗外中庭与刑场的内墙）、
    // 墙角一台旧收音机，收音机上方挂着广播喇叭（剧本）；右侧通往厨房的门（带小圆窗）
    dining: { P: m(ADMIN, { wall: '#c8c0ac' }), W: 12, H: 3.8,
      anchors3d: { table: { type: 'table', w: 5.6, d: 1.2, h: 0.76, z: 0.4, opts: { cloth: '#d8d0c0' } }, kettle: { type: 'kettle', place: 'floor', x: 0.2, z: 0.4, y: 0.76, noCollide: true },
        slogan: { type: 'slogan', w: 1.8, y: 2.5, opts: { label: '三餐定时' } }, windows: { type: 'none', place: 'wall', y: 2.0 }, radio: { type: 'radio', w: 0.6, h: 0.9, d: 0.4 },
        kitchen_door: { type: 'door', side: 'R', w: 1.1, h: 2.3 } },
      extra: function (g, set, K, PR) {
        for (var i = 0; i < 3; i++) archWindow(g, K, -1.2 + i * 1.6, 1.9, set.zb + 0.04, 1.0, 1.0, 0);
        // 长椅 + 红坐垫
        [-0.45, 1.25].forEach(function (z) { var b = K.group(g, 0, 0, z); K.box(b, 5.4, 0.42, 0.34, K.mat({ color: '#4c2c16', tex: 'wood' }), 0, 0, 0); K.box(b, 5.2, 0.05, 0.3, K.mat({ color: '#9a2420', tex: 'fabric' }), 0, 0.42, 0); });
        set.colliders.push({ x0: -2.8, x1: 2.8, z0: -0.7, z1: 1.45 });
        // 厨房门上的小圆窗
        var cw = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), K.glow('#ffd8a0', 0.8)); cw.rotation.y = -Math.PI / 2; g.add(cw);
        var kd = set.anchors.kitchen_door; if (kd) cw.position.set(kd.group.position.x - 0.08, 1.7, kd.group.position.z);
        // 喇叭：墙角旧收音机的上方
        var rd = set.anchors.radio; horn(g, set, K, PR, rd ? rd.group.position.x : -4.6, 2.9, set.zb + 0.35, 0, 0.45);
        [-2, 2].forEach(function (x) { var L = K.group(g, x, set.H, 0.4); PR.B.hanginglamp(L, 0.3, 1, 0.3, set.P, {}); });
      } },

    // 厨房：大灶台与大锅、不锈钢水槽、刀架、面粉袋、调料架、后门（门上有窗，窗外是柴堆）
    kitchen: { P: m(ADMIN, { wall: '#d0ccbc', floor: '#5a5a56', floorTex: 'stone', wainscot: '#8a8a84' }), W: 11, H: 3.4,
      anchors3d: { stove: { type: 'stove', w: 2.2, h: 0.9, d: 0.9 }, sink: { type: 'sink', w: 1.6, h: 0.9, d: 0.6, opts: { color: '#c8ccd0' } }, knives: { type: 'knifeRack', w: 0.8, h: 0.4, y: 1.5 },
        flour: { type: 'crate', w: 0.5, h: 0.6, d: 0.4, opts: { color: '#e8e0cc' } }, spices: { type: 'shelf', place: 'wall', w: 1.2, h: 0.6, y: 1.5, d: 0.25 }, back_door: { type: 'door', side: 'R', w: 1.0, h: 2.2 },
        woodpile: { type: 'woodpile', side: 'R', w: 1.0, h: 0.8, d: 0.6, z: 3.0 } },
      extra: function (g, set, K, PR) {
        var st = set.anchors.stove; if (st) { var pot = K.cyl(g, 0.42, 0.36, 0.42, K.mat({ color: '#2a2a2c', metal: 0.4 }), st.group.position.x, 0.9, st.group.position.z, 16); }
        var L = K.group(g, 0, set.H, 0); PR.B.bulb(L, 0.2, 1, 0.2, set.P, {});
      } },

    // 所长室（黑须的套房兼办公室）：厚重的写字台、皮椅、历任所长的照片、新挂的「执行体验」宣传海报（三个按钮的图样）、酒柜与白兰地、窗（雨）、保险柜
    director_room: { P: m(ADMIN, { wall: '#7c8a7c', floor: '#3a2410' }), W: 12, H: 3.6,
      anchors3d: { desk: { type: 'desk', w: 2.4, h: 0.8, d: 1.0, z: -0.6 }, chair: { type: 'chair', w: 0.7, h: 1.2, d: 0.7, z: -1.6, opts: { color: '#3a1a10' } },
        portraits: { type: 'painting', w: 2.0, h: 0.6, y: 1.8 }, poster: { type: 'board', w: 0.8, h: 1.1, y: 1.3, label: '执行体验', labelH: 0.1, labelColor: '#c02020' },
        liquor: { type: 'shelf', w: 1.0, h: 1.8 }, window: { type: 'window', w: 2.0, h: 1.2, y: 1.2 }, safe: { type: 'safe', w: 0.7, h: 0.8, d: 0.6 } },
      extra: function (g, set, K, PR) { var L = K.group(g, 0, set.H, 0); PR.B.hanginglamp(L, 0.3, 1, 0.3, set.P, {}); } },

    // 放送室：调音台（推子与旋钮）、立式话筒、老式卡座、墙上的分区开关板；调音台旁黑色笔记本电脑（USB 口插着白色小盒子）、俯瞰穹顶的窗
    broadcast_room: { P: ADMIN, W: 10, H: 3.4,
      anchors3d: { console: { type: 'console4', w: 2.6, h: 0.86, d: 0.9, z: -1.6 }, mic: { type: 'mic', place: 'floor', x: -0.4, z: -0.7, w: 0.3, h: 1.4 }, deck: { type: 'radio', place: 'floor', x: -2.2, z: -1.9, y: 0.86, w: 0.5, h: 0.2, noCollide: true },
        zone_panel: { type: 'zonePanel', w: 1.3, h: 0.9, y: 1.2 }, laptop: { type: 'laptop', place: 'floor', x: 1.6, z: -1.6, y: 0.06, noCollide: true }, usb_box: { type: 'generic', place: 'floor', x: 1.86, z: -1.58, y: 0.86, w: 0.05, h: 0.03, d: 0.04, noCollide: true, opts: { color: '#f0f0ec' } },
        window: { type: 'window', w: 1.8, h: 0.9, y: 1.4 } },
      extra: function (g, set, K, PR) { var L = K.group(g, 0, set.H, 0); PR.B.bulb(L, 0.2, 1, 0.2, set.P, {}); var led = K.sphere(g, 0.01, K.glow('#30ff60'), 1.86, 0.9, -1.55); } },

    // 资料室：铁皮档案柜一排、长桌、桌上摊开的皮面执行记录簿、监狱史展板（建筑图纸、老照片）、窗边的地球仪
    archive: { P: m(ADMIN, { wall: '#c4b898' }), W: 12, H: 3.6,
      anchors3d: { cabinets: { type: 'locker', side: 'L', w: 4.2, h: 2.0, d: 0.6, opts: { color: '#8a9098' } }, table: { type: 'table', w: 3.4, d: 1.0, h: 0.76, z: 0.2 },
        ledger: { type: 'blueprints', place: 'floor', x: 0.4, z: 0.2, y: 0.76, noCollide: true }, panels: { type: 'board', w: 3.2, h: 1.2, y: 1.4 }, window: { type: 'window', side: 'R', w: 1.4, h: 1.4, y: 1.0 } },
      extra: function (g, set, K, PR) { var gl = K.group(g, 4.4, 0, -2.4); K.cyl(gl, 0.04, 0.12, 0.8, K.mat('#4a2c16'), 0, 0, 0, 8); K.sphere(gl, 0.24, K.mat('#5a7a8a'), 0, 1.04, 0); var L = K.group(g, 0, set.H, 0); PR.B.hanginglamp(L, 0.3, 1, 0.3, set.P, {}); } },

    // 面会室：正中一道厚玻璃隔开两侧，玻璃上圆形的通话孔；两边各一把椅子与窄台；墙上的计时钟；玻璃那边一扇铁门
    visiting_room: { P: m(CONCRETE, { wall: '#7c8a7c', floor: '#5a5a56' }), W: 9, H: 3.2, zb: -4.6,
      anchors3d: { glass: { type: 'none', place: 'floor', x: 0, z: -1.2 }, holes: { type: 'none', place: 'floor', x: 0, y: 1.3, z: -1.1 }, chair: { type: 'chair', place: 'floor', x: 0, z: 0.3, w: 0.5, h: 0.9 },
        counter: { type: 'none', place: 'floor', x: 0, z: -0.9 }, timer: { type: 'clockface', place: 'wall', x: 3.6, y: 2.4, w: 0.36 }, far_door: { type: 'door', place: 'wall', x: 0, w: 1.0, h: 2.1, opts: { color: '#4a4c50' } } },
      extra: function (g, set, K, PR) {
        var gw = K.group(g, 0, 0, -1.2); PR.B.glassWall(gw, set.W - 0.2, 2.8, 0.3, set.P, { holes: true, base: '#6a6a66' });
        K.box(gw, set.W - 0.2, 0.06, 0.5, K.mat('#5a5a56'), 0, 0.9, 0.25); K.box(gw, set.W - 0.2, 0.06, 0.5, K.mat('#5a5a56'), 0, 0.9, -0.25);
        K.box(gw, set.W - 0.2, 0.42, 0.04, K.mat('#6a6a66', { tex: 'plaster' }), 0, 2.8, 0);
        // 玻璃那边的椅子
        PR.B.chair(K.group(g, 0, 0, -2.4), 0.5, 0.9, 0.5, set.P);
        set.colliders.push({ x0: -10, x1: 10, z0: -1.6, z1: -0.85 });
        var L = K.group(g, 0, set.H, 0.8); PR.B.bulb(L, 0.2, 1, 0.2, set.P, {}); var L2 = K.group(g, 0, set.H, -3.2); PR.B.bulb(L2, 0.2, 1, 0.2, set.P, { intensity: 0.6 });
      } },

    // ---------- 中央看守所（审判厅本体在 js/p4/hall4.js） ----------
    rotunda: {},

    // 看守台（近景）：木栏围起的台子上一张值班桌，桌上值班日志、圆珠笔、手电筒；台边钩子上挂着旧警棍；桌下一块抹布；
    // 从台上望出去，五条走廊的铁栅门一字排开（原作 2D 图：站在台上，隔着值班桌望五条走廊）
    watch_desk: { P: m(BRICK, { floor: '#3a2410', floorTex: 'wood', hemi: 0.55 }), W: 8, H: 0.01, zb: -1.6, zf: 3.2, stageZ: 1.6, noWainscot: true,
      anchors3d: { log: { type: 'blueprints', place: 'floor', x: 0, z: -0.6, y: 0.8, noCollide: true }, pen: { type: 'generic', place: 'floor', x: 0.55, z: -0.55, y: 0.8, w: 0.14, h: 0.012, d: 0.012, noCollide: true },
        flashlight: { type: 'generic', place: 'floor', x: -0.9, z: -0.6, y: 0.8, w: 0.2, h: 0.05, d: 0.05, noCollide: true }, baton_hook: { type: 'none', place: 'floor', x: 2.8, y: 1.0, z: -1.2 },
        rag: { type: 'generic', place: 'floor', x: 0, z: -0.4, y: 0.02, w: 0.35, h: 0.02, d: 0.25, noCollide: true, opts: { color: '#c8c0a8' } }, gates: { type: 'none', place: 'floor', x: 0, y: 2, z: -12 },
        railing: { type: 'none', place: 'floor', x: 0, z: -1.2 } },
      extra: function (g, set, K, PR) {
        // 台面（木地板）与木栏；台下是看守所的石地，远处一圈五道铁栅门（半个八角）
        set.group.children.forEach(function (c) { if (c.geometry && c.geometry.parameters && c.geometry.parameters.height === 0.01) c.visible = false; });
        var wd = K.mat({ color: '#2a1a10', tex: 'wood' });
        K.box(g, 3.2, 0.8, 0.9, wd, 0, 0, -0.6); K.box(g, 3.4, 0.05, 1.0, K.mat('#3a2410'), 0, 0.8, -0.6);
        for (var x = -3.6; x <= 3.6; x += 0.3) K.cyl(g, 0.03, 0.04, 0.9, wd, x, 0, -1.25, 8);
        K.box(g, 7.4, 0.08, 0.12, wd, 0, 0.9, -1.25);
        var baton = K.group(g, 2.8, 0.75, -1.16); K.box(baton, 0.04, 0.1, 0.06, iron(K), 0, 0.4, 0); K.cyl(baton, 0.025, 0.03, 0.48, K.mat('#1a1410'), 0, -0.1, 0.02, 8);
        K.box(g, 60, 0.2, 60, K.mat({ color: '#5a5650', tex: 'stone', rx: 20, ry: 20 }), 0, -1.9, -20);
        var R = 12, labels = ['一', '二', '三', '四', '五'];
        for (var i = 0; i < 5; i++) {
          var a = -Math.PI / 2 + (i - 2) * Math.PI / 4, gx = Math.cos(a) * R, gz = Math.sin(a) * R - 1;
          var gg = K.group(g, gx, -1.7, gz); gg.rotation.y = -a - Math.PI / 2;
          K.box(gg, 9.2, 9, 0.6, K.mat({ color: '#6a2e20', tex: 'brick', rx: 6, ry: 6 }), 0, 0, -0.4);
          K.box(gg, 9.2, 1.5, 0.05, K.mat({ color: '#c8c2b2', tex: 'plaster', rx: 4, ry: 1 }), 0, 0, -0.08);
          PR.B.gateArch(gg, 2.2, 3.0, 0.5, set.P, { label: labels[i] });
        }
        var L = new THREE.PointLight('#ffcf96', 3.0, 26, 1.0); L.position.set(0, 4.5, -4); g.add(L);
        var dl = K.group(g, 0.9, 0.8, -0.7); K.cyl(dl, 0.07, 0.09, 0.02, K.mat('#2a2a2a'), 0, 0, 0, 10); K.cyl(dl, 0.01, 0.01, 0.35, K.mat('#2a2a2a'), 0, 0, 0, 6); var sh = K.cyl(dl, 0.06, 0.13, 0.12, K.mat({ color: '#2a4a2a' }), 0, 0.33, 0.04, 12); sh.rotation.x = 0.4;
        var dL = new THREE.PointLight('#ffe0a0', 0.8, 3, 1.6); dL.position.set(0.9, 1.05, -0.5); g.add(dL);
        set.colliders.push({ x0: -1.7, x1: 1.7, z0: -1.1, z1: -0.1 }, { x0: -10, x1: 10, z0: -3, z1: -1.2 });
      } },

    // ---------- 舍房 ----------
    // 舍房走廊（一舍～五舍通用）：两层挑空的长走廊，左右两排牢房铁门（窥视孔、送饭口、番号牌），二楼贴墙的铁走廊与铁栏杆、铁楼梯；
    // 尽头一扇高窗（木百叶窗）；近处的铁栅门。剧本：走廊里有广播喇叭（「喇叭的声音从走廊里灌进来」）。
    cellblock: { P: m(BRICK, { floor: '#4e4e48' }), W: 7, H: 7.2, zb: -16, zf: 4, stageZ: 1.4, noWainscot: true,
      anchors3d: { cells_left: { type: 'none', place: 'floor', x: -3.0, z: -6 }, cells_right: { type: 'none', place: 'floor', x: 3.0, z: -6 }, catwalk: { type: 'none', place: 'floor', x: -2.9, y: 3.4, z: -4 },
        stairs: { type: 'none', place: 'floor', x: -1.8, z: -9.5 }, end_window: { type: 'none', place: 'wall', x: 0, y: 4.6 }, shutter: { type: 'none', place: 'wall', x: 0.0, y: 4.2 },
        floor: { type: 'none', place: 'flat', x: 0, z: -1.5 }, gate: { type: 'none', place: 'floor', x: 0, y: 1.6, z: 3.4 } },
      extra: function (g, set, K, PR) {
        var len = set.zf - set.zb - 2, z0 = set.zb + 1;
        dado(g, K, set, 1.3);
        [-1, 1].forEach(function (s) {
          for (var lvl = 0; lvl < 2; lvl++) {
            var row = K.group(g, s * (set.W / 2 - 0.1), lvl * 3.4, (set.zb + set.zf) / 2 - 1); row.rotation.y = -s * Math.PI / 2;
            PR.B.cellRow(row, len - 1, 2.3, 0.3, set.P, {});
          }
          // 二楼贴墙的铁走廊
          var cw = K.group(g, s * (set.W / 2 - 0.6), 3.3, (set.zb + set.zf) / 2 - 1); cw.rotation.y = s * Math.PI / 2; PR.B.catwalk(cw, len - 1, 0, 1, set.P);
        });
        // 铁楼梯（左侧，通往二楼）
        var stg = K.group(g, -1.6, 0, -10), ir = iron(K);
        for (var i = 0; i < 12; i++) K.box(stg, 0.9, 0.04, 0.26, K.mat({ color: '#3a3a40', metal: 0.5 }), 0, i * 0.28, i * -0.25);
        var rl = K.box(stg, 0.04, 0.04, 3.9, ir, 0.45, 1.6 + 1.6, -1.5); rl.rotation.x = 0.85;
        set.colliders.push({ x0: -2.1, x1: -1.1, z0: -13.2, z1: -9.8 });
        // 尽头的高窗与木百叶
        var wg = K.group(g, 0, 4.0, set.zb + 0.05); K.box(wg, 1.2, 1.3, 0.04, K.glow('#1c2430', 0.95), 0, 0, 0);
        for (var j = 0; j < 8; j++) { var sl = K.box(wg, 1.2, 0.1, 0.04, K.mat('#3a2a1a'), 0, 0.08 + j * 0.16, 0.04); sl.rotation.x = 0.6; }
        // 近处的铁栅门（打开着，靠在一侧）
        var gt = K.group(g, -2.0, 0, 3.4); gt.rotation.y = -1.2;
        for (var k = 0; k <= 10; k++) K.box(gt, 0.04, 2.8, 0.04, ir, k * 0.2, 0, 0);
        [0.2, 1.4, 2.6].forEach(function (y) { K.box(gt, 2.0, 0.06, 0.06, ir, 1.0, y, 0); });
        // 走廊的灯
        for (var b = 0; b < 4; b++) { var L = K.group(g, 0, set.H, 1 - b * 4.4); PR.B.bulb(L, 0.2, 1, 0.2, set.P, { intensity: 0.9 }); }
        horn(g, set, K, PR, 0, 6.2, set.zb + 0.35, 0, 0.5);
        set.colliders.push({ x0: -10, x1: -2.9, z0: -40, z1: 40 }, { x0: 2.9, x1: 10, z0: -40, z1: 40 });
      } },

    // 客房（改装的牢房）：窄长的房间，铁门（内侧新装的黄铜门闩）、单人床与枕头、小书桌和台灯、高处的铁栅小窗、
    // 墙上的旧刻字（囚犯留下的「正」字记数）、角落的洗手池
    cell: { P: m(BRICK, { wall: '#7c8a7c', wallTex: 'plaster', floor: '#5a3a1e', floorTex: 'wood', wainscot: '#4a5a4e', hemi: 0.55 }), W: 4.6, H: 3.2, zb: -3, zf: 3.4, stageZ: 1.6,
      anchors3d: { door: { type: 'door', side: 'L', w: 0.9, h: 2.1, opts: { color: '#4a4c50' } }, latch: { type: 'bolt', side: 'L', y: 1.05, w: 0.18, z: 0.3 },
        bed: { type: 'bed', w: 2.0, d: 0.9, h: 0.5, x: -0.6, z: -2.4, ry: 0 }, pillow: { type: 'none', place: 'floor', x: -1.4, y: 0.55, z: -2.4 },
        desk: { type: 'desk', w: 1.0, h: 0.72, d: 0.5, x: 1.6, z: -0.6, ry: -Math.PI / 2 }, lamp: { type: 'lantern', place: 'floor', x: 1.7, z: -0.3, y: 0.72, w: 0.2, h: 0.36, noCollide: true },
        window: { type: 'none', place: 'wall', x: 0.3, y: 2.3 }, marks: { type: 'none', place: 'wall', x: -0.9, y: 1.4 }, sink: { type: 'sink', w: 0.5, h: 0.8, d: 0.4, x: 1.9, z: 2.4, ry: -Math.PI / 2 } },
      extra: function (g, set, K, PR) {
        var wg = K.group(g, 0.3, 2.2, set.zb + 0.04); K.box(wg, 0.8, 0.5, 0.04, K.glow('#1c2430', 0.95), 0, 0, 0); for (var i = 0; i < 5; i++) K.box(wg, 0.03, 0.5, 0.05, iron(K), -0.32 + i * 0.16, 0, 0.03);
        // 「正」字记数：刻在墙上的白色细线
        var mk = K.group(g, -0.9, 1.2, set.zb + 0.03), wm = K.mat('#d8d4c8');
        for (var n = 0; n < 5; n++) { var bx = (n % 3) * 0.16, by = Math.floor(n / 3) * 0.2; K.box(mk, 0.1, 0.008, 0.005, wm, bx, by + 0.12, 0); K.box(mk, 0.008, 0.12, 0.005, wm, bx, by, 0); K.box(mk, 0.06, 0.008, 0.005, wm, bx + 0.03, by + 0.06, 0); K.box(mk, 0.1, 0.008, 0.005, wm, bx, by, 0); }
        var L = K.group(g, 0, set.H, 0); PR.B.bulb(L, 0.2, 1, 0.2, set.P, { intensity: 0.8 });
      } },

    // 独居房（四舍二楼·死刑囚房）：更窄更暗。剧本：「厚铁门，门上一个小窥视孔。里面三张榻榻米大，一床薄被，一张矮桌，天花板上一盏昼夜不灭的小灯」；
    // 墙角的便器、高高的一线小窗
    solitary: { P: m(CONCRETE, { wall: '#c8c2b2', floor: '#6a6448', floorTex: 'tatami', wainscot: '#8a8a80', hemi: 0.4 }), W: 3.0, H: 3.0, zb: -2.0, zf: 3.4, stageZ: 1.2, stageX: [-0.8, 0, 0.8],
      anchors3d: { door: { type: 'door', side: 'R', w: 0.8, h: 2.0, opts: { color: '#3e4044' } }, peephole: { type: 'slotPlate', side: 'R', y: 1.5, w: 0.08, h: 0.05, z: 1.3 },
        futon: { type: 'futon', place: 'flat', x: -0.4, z: -0.6, w: 1.0, d: 2.0, opts: { color: '#3a4658' } }, table: { type: 'lowtable', w: 0.6, h: 0.3, d: 0.4, x: 0.8, z: -1.2 },
        lamp: { type: 'bulb', place: 'ceil', x: 0, z: 0, opts: { intensity: 0.6 } }, window: { type: 'none', place: 'wall', x: 0, y: 2.5 }, toilet: { type: 'toilet', x: -1.1, z: 2.6, w: 0.4, h: 0.4, d: 0.5 } },
      extra: function (g, set, K, PR) { var wg = K.group(g, 0, 2.5, set.zb + 0.04); K.box(wg, 1.0, 0.14, 0.04, K.glow('#1c2430', 0.95), 0, 0, 0); } },

    // 木工场（五舍一楼）：长木工台、墙上的工具架（凿子、锥子、刨子，每件下面画着白漆轮廓）、挂着的工具借用簿、没做完的木箱、刨花、
    // 墙上泛黄的「优秀作品」照片（正是那座杜鹃钟）、窗。第四章以前锥子还在架上（剧本：14:20 律来的时候它还在）。
    workshop: { P: m(ADMIN, { wall: '#9a8460', wallTex: 'planks_v', floor: '#5a3a1e', wainscot: '#5a4026' }), W: 12, H: 3.8,
      anchors3d: { bench: { type: 'desk', w: 5.0, h: 0.85, d: 0.9, z: 0.4 }, tool_rack: { type: 'toolRack', w: 2.6, h: 1.2, y: 1.0 }, awl_slot: { type: 'none', place: 'wall', y: 1.5 },
        ledger: { type: 'board', w: 0.3, h: 0.4, y: 1.3 }, boxes: { type: 'crate', w: 1.2, h: 0.6, d: 0.8 }, shavings: { type: 'shavings', place: 'flat', w: 3, d: 1, z: 1.6 },
        photo: { type: 'painting', w: 0.6, h: 0.45, y: 1.7 }, window: { type: 'window', w: 1.8, h: 1.2, y: 1.4 } },
      variants: { full: { anchors3d: { tool_rack: { type: 'toolRack', w: 2.6, h: 1.2, y: 1.0, opts: { full: true } } } } },
      state: function (c) { return c.ch < 4 ? 'full' : null; },
      extra: function (g, set, K, PR) { for (var i = 0; i < 2; i++) { var L = K.group(g, -2 + i * 4, set.H, 0.4); PR.B.hanginglamp(L, 0.3, 1, 0.3, set.P, {}); } } },

    // 惩罚房走廊（五舍半地下）：低矮的水泥走廊，正面一排四扇厚铁门（每扇有送饭口、从走廊一侧插上的铁闩）、墙脚的排水沟、
    // 右端尽头的书库门、左边上楼的水泥台阶、一盏裸灯泡。flood：地上积水，第二扇门的送饭口往外喷水（剧本：四扇里三扇敞着，第二间关着）
    punish_corridor: { P: m(CONCRETE, { wall: '#6a6e68', hemi: 0.4 }), W: 13, H: 2.6, zb: -2.0, zf: 3.0, stageZ: 1.4, depthSpread: 0.4,
      anchors3d: { doors: { type: 'none', place: 'floor', x: 1.2, z: -1.6 }, door2: { type: 'none', place: 'wall', x: -0.2, y: 0 }, bolt2: { type: 'bolt', place: 'wall', x: -0.2, y: 1.2, w: 0.4 },
        slot2: { type: 'none', place: 'wall', x: -0.2, y: 0.85 }, bulb: { type: 'bulb', place: 'ceil', x: -0.6, z: 0.2, opts: { intensity: 0.9 } }, drain: { type: 'none', place: 'flat', x: 0, z: -1.5 },
        library_door: { type: 'door', place: 'wall', x: 5.9, w: 0.9, h: 2.1, opts: { color: '#3a2a1a' } }, steps: { type: 'none', place: 'floor', x: -5.5, z: 0 } },
      variants: { flood: {} },
      extra: function (g, set, K, PR, variant) {
        var fl = variant === 'flood', ir = iron(K, '#2e3034'), zb = set.zb;
        for (var i = 0; i < 4; i++) {
          var x = -3.4 + i * 3.2, dg = K.group(g, x, 0, zb + 0.06), open = fl && i !== 1;
          K.box(dg, 1.1, 2.1, 0.1, K.mat('#1a1a1a'), 0, 0, -0.02);
          var leaf = K.group(dg, -0.52, 0, 0.04); if (open) leaf.rotation.y = -1.3;
          K.box(leaf, 1.04, 2.05, 0.1, K.mat({ color: '#4a4c4e', metal: 0.4, rough: 0.6 }), 0.52, 0, 0);
          K.box(leaf, 0.3, 0.1, 0.03, K.mat('#141416'), 0.52, 0.85, 0.06);
          K.box(leaf, 0.42, 0.06, 0.06, ir, 0.75, 1.2, 0.08);
          if (fl && i === 1) for (var j = 0; j < 4; j++) { var jet = K.box(g, 0.24, 0.04, 0.3 + j * 0.15, K.mat({ color: '#6a7a78', transparent: true, opacity: 0.55 }), x, 0.82 - j * 0.16, zb + 0.25 + j * 0.18); jet.rotation.x = 0.4 + j * 0.2; }
          K.text && 0;
        }
        // 排水沟
        K.box(g, set.W - 0.4, 0.02, 0.18, K.mat('#1a1a1a'), 0, 0.001, zb + 0.4);
        // 左边上楼的水泥台阶
        for (var s = 0; s < 6; s++) K.box(g, 1.2, 0.2 * (s + 1), 0.3, K.mat({ color: '#6a6a66', tex: 'stone' }), -5.6, 0, 1.6 - s * 0.3);
        set.colliders.push({ x0: -6.3, x1: -5.0, z0: -0.2, z1: 1.8 });
        if (fl) floodWater(g, K, set, 0.18, '#3e4438');
      } },

    // 惩罚房（暗房）：两米见方的水泥小间，没有窗；天花角落铁格栅的采光井漏下一点灰光；靠左墙的铁床、地上的排水孔、
    // 右墙的厚铁门（送饭口从里面看只是一个小方孔）。flood：水淹到墙的一半，浑浊，采光井的光在水面上碎成一片
    punish_cell: { P: m(CONCRETE, { wall: '#5a5c58', hemi: 0.3 }), W: 2.4, H: 2.5, zb: -1.2, zf: 1.2, stageZ: 0.4, stageX: [-0.6, 0, 0.6], noWainscot: true,
      anchors3d: { lightwell: { type: 'none', place: 'ceil', x: 0.7, z: -0.8 }, drain: { type: 'hatch', place: 'flat', x: 0, z: 0.4, w: 0.18, d: 0.18 }, bed: { type: 'none', place: 'floor', x: -0.85, z: -0.2 },
        door: { type: 'door', side: 'R', w: 0.8, h: 1.9, opts: { color: '#3e4044' } }, slot: { type: 'slotPlate', side: 'R', y: 0.85, w: 0.16, h: 0.08, z: 0.1 }, walls: { type: 'none', place: 'floor', x: 0, y: 1.2, z: -1.1 } },
      variants: { flood: {} },
      state: function (c) { return c.chapter === 'ch3' ? 'flood' : null; },
      extra: function (g, set, K, PR, variant) {
        var bed = K.group(g, -0.85, 0, -0.2), ir = iron(K, '#3a3c40');
        K.box(bed, 0.7, 0.05, 1.8, ir, 0, 0.42, 0); [[-0.32, -0.85], [0.32, -0.85], [-0.32, 0.85], [0.32, 0.85]].forEach(function (p) { K.box(bed, 0.04, 0.42, 0.04, ir, p[0], 0, p[1]); });
        var lw = K.group(g, 0.7, set.H - 0.02, -0.8); K.box(lw, 0.5, 0.02, 0.5, K.glow('#8a9aa8', 0.7), 0, 0, 0);
        for (var i = 0; i < 5; i++) K.box(lw, 0.03, 0.04, 0.5, ir, -0.2 + i * 0.1, -0.02, 0);
        var sky = new THREE.SpotLight('#9aaabb', 1.4, 5, 0.6, 0.6, 1.2); sky.position.set(0.7, set.H, -0.8); sky.target.position.set(0.3, 0, 0.2); g.add(sky); g.add(sky.target);
        if (variant === 'flood') { floodWater(g, K, set, 1.1, '#4a4a38'); K.box(g, 2.4, 1.1, 0.01, K.mat({ color: '#2a2a24', transparent: true, opacity: 0.35 }), 0, 0, set.zb + 0.02); }
        else K.box(g, 2.2, 0.01, 2.2, K.mat({ color: '#3a4038', rough: 0.1, transparent: true, opacity: 0.6 }), 0, 0.01, 0);
        set.colliders.push({ x0: -1.3, x1: -0.45, z0: -1.2, z1: 0.75 });
      } },

    // ---------- 浴场·锅炉房 ----------
    // 浴场（女浴）：瓷砖墙、大浴池（池底的排水孔，旁边挂钩上本该挂着带铁链的橡胶塞——空着）、一排水龙头与木凳、高窗的蒸汽痕、
    // 更衣处的竹篮、通往后门的门
    bath: { P: m(ADMIN, { wall: '#d8dcd8', floor: '#9aa0a0', floorTex: 'stone', wood: '#a8804a', wainscot: '#b8c4c4' }), W: 11, H: 3.6, noWainscot: true,
      anchors3d: { tub: { type: 'bathTub', w: 4.4, d: 2.2, h: 0.6, z: -0.6 }, drain_hole: { type: 'none', place: 'flat', x: 0.4, z: -0.6 }, plug_hook: { type: 'hook', place: 'floor', x: 2.6, z: -1.8, y: 0.9, noCollide: true },
        taps: { type: 'taps', side: 'L', w: 2.6, h: 1.8 }, stools: { type: 'stools', x: -4.0, z: 0.6, ry: Math.PI / 2 }, window: { type: 'window', w: 2.4, h: 0.8, y: 2.3, opts: { noCurtain: true } },
        baskets: { type: 'baskets', w: 1.2, h: 0.9, d: 0.5 }, back_door: { type: 'door', side: 'R', w: 0.9, h: 2.1 } },
      extra: function (g, set, K, PR) {
        var TM = tileMat(K, '#e8ecea'), W = set.W, D = set.zf - set.zb;
        K.box(g, W, 1.6, 0.02, TM(W * 2, 3.2), 0, 0, set.zb + 0.03); K.box(g, 0.02, 1.6, D, TM(D * 2, 3.2), -W / 2 + 0.03, 0, (set.zb + set.zf) / 2); K.box(g, 0.02, 1.6, D, TM(D * 2, 3.2), W / 2 - 0.03, 0, (set.zb + set.zf) / 2);
        var tb = set.anchors.tub; if (tb) { var hole = K.cyl(g, 0.06, 0.06, 0.01, K.mat('#0a0a0a'), tb.group.position.x + 0.4, 0.03, tb.group.position.z, 12); }
        var L = K.group(g, 0, set.H, 0); PR.B.bulb(L, 0.2, 1, 0.2, set.P, {});
      } },

    // 锅炉房：老锅炉、柴油发电机（油箱、油位表、底部排放阀）、一排油桶与手摇泵、墙上的巡视日志板（夹着记录纸）、雨量计读数表、工具墙、
    // 门外的水沟（地上有油膜）。剧本：软管从最里面那只油桶伸出来，接在发电机的油箱口上
    boiler_room: { P: m(BRICK, { wall: '#6a3a2a', floor: '#4a4a46', hemi: 0.45 }), W: 12, H: 4.2, noWainscot: true,
      anchors3d: { boiler: { type: 'boiler', w: 1.8, h: 2.8, d: 1.8 }, generator: { type: 'generator', w: 2.4, h: 1.3, d: 1.1, z: -1.4 }, fuel_gauge: { type: 'gauge', place: 'floor', x: 0.6, z: -0.84, y: 1.0, w: 0.2, h: 0.2, noCollide: true },
        drain_valve: { type: 'hatch', place: 'flat', x: 1.4, z: -0.7, w: 0.2, d: 0.2 }, drums: { type: 'none', place: 'floor', x: 3.2, z: -1.2 }, pump: { type: 'generic', place: 'floor', x: 2.2, z: -0.4, w: 0.2, h: 0.9, d: 0.2, opts: { color: '#8a2a20' } },
        log_board: { type: 'board', w: 0.6, h: 0.7, y: 1.5 }, rain_gauge: { type: 'gauge', w: 0.4, h: 0.4, y: 1.7 }, tools: { type: 'tools', side: 'R', w: 1.8, h: 1.4, y: 0.6 },
        ditch: { type: 'river', place: 'flat', x: 4.2, z: 2.8, w: 2.6, d: 0.5, opts: { color: '#2a2a24' } } },
      extra: function (g, set, K, PR) {
        for (var i = 0; i < 4; i++) { var d = K.cyl(g, 0.3, 0.3, 0.9, K.mat({ color: ['#3a4a3a', '#7a2a20', '#3a4a3a', '#2a3a4a'][i], metal: 0.4 }), 2.9 + (i % 2) * 0.66, 0, -1.9 + Math.floor(i / 2) * 0.66, 14); }
        set.colliders.push({ x0: 2.5, x1: 3.9, z0: -2.3, z1: -0.9 });
        // 软管：最里面的油桶 → 发电机油箱口
        var hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(3.56, 0.9, -1.9), new THREE.Vector3(2.6, 1.2, -1.6), new THREE.Vector3(1.4, 1.35, -1.4)]), 16, 0.025, 6), K.mat('#1a1a1a'));
        g.add(hose);
        var oil = K.box(g, 1.6, 0.005, 0.4, K.mat({ color: '#2a2a3a', metal: 0.6, rough: 0.05, transparent: true, opacity: 0.6 }), 4.2, 0.03, 2.8);
        var L = K.group(g, 0, set.H, 0); PR.B.bulb(L, 0.2, 1, 0.2, set.P, { intensity: 1.0 });
      } },

    // ---------- 中庭 ----------
    // 中庭：五舍之间扇形的中庭。正面远处刑场的内墙与院门（铁门），墙头露出刑场的屋顶；左边管理栋（食堂的窗亮着），右边舍房（两层、铁栅小窗）；
    // 碎石与泥地上雨水横流，中间石板路通向院门；排水沟的铁格栅，右下五舍半地下的采光井格栅（落叶网）。
    // flood：第三章的暴雨，中庭成了一片浅湖，排水沟被落叶堵死，水往采光井那边流。
    courtyard: { kind: 'outdoor', P: m(STORM, { floor: '#4a4436', floorTex: 'sand' }), W: 18, zb: -10, path: [1.6, 16, 0, 0],
      anchors3d: { path: { type: 'none', place: 'flat', x: 0, z: 0 }, gallows_gate: { type: 'none', place: 'floor', x: 0, z: -10, y: 1.2 }, inner_wall: { type: 'none', place: 'floor', x: -3, y: 3, z: -10 },
        drain: { type: 'none', place: 'flat', x: -3.2, z: 3.4 }, lightwell: { type: 'none', place: 'flat', x: 4.4, z: 3.6 }, dining_windows: { type: 'none', place: 'floor', x: -8.2, y: 2.4, z: -2 }, wings: { type: 'none', place: 'floor', x: 8.2, y: 3, z: -3 } },
      variants: { flood: {} },
      extra: function (g, set, K, PR, variant) {
        var fl = variant === 'flood';
        mountains(g, K, PR, set, -50);
        // 刑场内墙 + 院门 + 墙头的屋顶
        brickWall(g, K, 8, 4.2, -5, -10.4); brickWall(g, K, 8, 4.2, 5, -10.4);
        var gt = K.group(g, 0, 0, -10.4), ir = iron(K, '#1e2220');
        K.box(gt, 2.0, 3.0, 0.1, K.mat({ color: '#2e3230', metal: 0.4 }), 0, 0, 0); for (var i = 0; i < 8; i++) K.box(gt, 0.04, 2.9, 0.04, ir, -0.9 + i * 0.26, 0, 0.08);
        K.box(gt, 2.4, 1.2, 0.7, K.mat({ color: '#6a3022', tex: 'brick' }), 0, 3.0, 0);
        var rf = K.group(g, 0, 4.2, -16); PR.B.house(rf, 10, 3.6, 5, set.P, { wall: '#5a2a1e', wallTex: 'brick', roof: '#2a2a2e', dark: true });
        // 左：管理栋（食堂的窗亮着）；右：舍房
        var ad = K.group(g, -10.5, 0, -2); K.box(ad, 4, 7, 16, K.mat({ color: '#6e3424', tex: 'brick', rx: 8, ry: 3 }), 0, 0, 0);
        for (var w = 0; w < 3; w++) archWindow(g, K, -8.48, 1.4, -4.4 + w * 1.6, 1.0, 1.1, Math.PI / 2, '#ffcf8a');
        var dl = new THREE.PointLight('#ffcf8a', 1.6, 9, 1.6); dl.position.set(-7.4, 2.2, -2.8); g.add(dl);
        wing(g, K, 10.6, -2, 16, 0, false);
        // 排水沟的铁格栅、采光井格栅（落叶网）
        var dr = K.group(g, -3.2, 0.01, 3.4); K.box(dr, 3.6, 0.01, 0.3, K.mat('#141414'), 0, 0, 0); for (var k = 0; k < 18; k++) K.box(dr, 0.03, 0.015, 0.3, ir, -1.75 + k * 0.2, 0.002, 0);
        var lw = K.group(g, 4.4, -0.05, 3.6); K.box(lw, 1.6, 0.05, 1.0, K.mat('#0a0a0a'), 0, 0, 0); for (var l = 0; l < 8; l++) K.box(lw, 0.03, 0.03, 1.0, ir, -0.75 + l * 0.21, 0.05, 0);
        K.box(lw, 1.6, 0.01, 1.0, K.mat({ color: '#3a3a2a', transparent: true, opacity: 0.6 }), 0, 0.08, 0);
        if (fl) { var wtr = K.box(g, 40, 0.02, 30, K.mat({ color: '#2e3830', rough: 0.06, metal: 0.3, transparent: true, opacity: 0.85 }), 0, 0.12, -2); wtr.userData.wave = true; set.waves.push(wtr); wtr.castShadow = false;
          for (var lf = 0; lf < 20; lf++) K.box(g, 0.08, 0.005, 0.05, K.mat('#5a4a2a'), -3.2 + (lf % 10) * 0.35 - 1.6, 0.14, 3.4 + Math.floor(lf / 10) * 0.12); }
        set.colliders.push({ x0: -30, x1: -8.4, z0: -40, z1: 40 }, { x0: 8.4, x1: 30, z0: -40, z1: 40 }, { x0: -30, x1: 30, z0: -40, z1: -10.0 });
      } },

    // 后巷：刑场内墙（左）与外墙（右）夹着的窄巷，头顶一线天；左墙上刑场地下室的搬出口（矮铁门）；脚下没铺路面的红土；
    // 右近处靠墙堆着厨房后院的柴（小铁皮檐下）；巷子尽头厨房后院的一点灯光。剧本（终章）：红土上有一行脚印
    back_alley: { kind: 'outdoor', P: m(STORM, { floor: '#6a3a26', floorTex: 'sand', hemi: 0.4 }), W: 4.4, zb: -16, zf: 5, stageX: [-0.9, 0, 0.9],
      anchors3d: { exit_door: { type: 'none', place: 'floor', x: -2.15, z: -1.5 }, mud: { type: 'none', place: 'flat', x: 0, z: 1.2 }, wall_l: { type: 'none', place: 'floor', x: -2.2, y: 2.4, z: 0 },
        wall_r: { type: 'none', place: 'floor', x: 2.2, y: 2.4, z: 0 }, woodpile: { type: 'woodpile', place: 'floor', x: 1.6, z: 2.2, w: 1.0, h: 0.8, d: 0.6, ry: -Math.PI / 2 }, sky: { type: 'none', place: 'floor', x: 0, y: 6, z: -4 } },
      state: function (c) { return c.chapter === 'ch5' ? 'steps' : null; },
      variants: { steps: {} },
      extra: function (g, set, K, PR, variant) {
        brickWall(g, K, 22, 6, -2.55, -5.5, Math.PI / 2); brickWall(g, K, 22, 6.6, 2.55, -5.5, Math.PI / 2);
        var dg = K.group(g, -2.18, 0, -1.5); dg.rotation.y = Math.PI / 2; K.box(dg, 1.0, 1.5, 0.08, K.mat({ color: '#3a3c3e', metal: 0.4 }), 0, 0, 0); K.box(dg, 0.5, 0.06, 0.08, iron(K), 0.2, 0.8, 0.06);
        var eave = K.box(g, 0.9, 0.04, 1.2, K.mat({ color: '#7a7a7a', metal: 0.5 }), 1.75, 1.3, 2.2); eave.rotation.z = 0.2;
        K.sphere(g, 0.12, K.glow('#ffcf8a'), 0, 2.4, -15.6); var el = new THREE.PointLight('#ffcf8a', 0.8, 8, 1.6); el.position.set(0, 2.4, -15); g.add(el);
        if (variant === 'steps') for (var i = 0; i < 10; i++) K.box(g, 0.12, 0.012, 0.26, K.mat('#3a1e12'), (i % 2 ? 0.14 : -0.14) - 0.6 + i * 0.03, 0.003, 1.0 - i * 0.6);
        set.colliders.push({ x0: -10, x1: -2.2, z0: -40, z1: 40 }, { x0: 2.2, x1: 10, z0: -40, z1: 40 });
      } },

    // ---------- 刑场 ----------
    // 教诲室（刑场入口第一间）：小佛坛（佛像、经卷、线香）、两把相对的椅子、矮桌上的茶具；墙上的蓝色帘子遮着通往前室的门
    kyokai_room: { P: m(GALLOWS, { wall: '#c8c0a8', floor: '#6a5030', floorTex: 'wood', wainscot: '#5a3a22' }), W: 8, H: 3.2,
      anchors3d: { altar: { type: 'altar', w: 1.6, h: 1.8, d: 0.6 }, incense: { type: 'incense', place: 'floor', x: 0, z: -2.9, y: 0.9, noCollide: true },
        chairs: { type: 'none', place: 'floor', x: 0, z: 0.4 }, table: { type: 'table', w: 0.9, d: 0.6, h: 0.42, z: 0.4 }, curtain: { type: 'curtain', side: 'R', w: 1.4, h: 2.4, opts: { color: '#2a4a8a' } },
        entrance: { type: 'door', side: 'L', w: 1.0, h: 2.2 } },
      extra: function (g, set, K, PR) {
        [-1, 1].forEach(function (s) { var c = K.group(g, s * 1.0, 0, 0.4); c.rotation.y = -s * Math.PI / 2; PR.B.chair(c, 0.5, 0.95, 0.5, set.P); });
        var tp = K.group(g, 0, 0.42, 0.4); K.cyl(tp, 0.07, 0.06, 0.1, K.mat('#d8d4c8'), 0, 0, 0, 12); K.cyl(tp, 0.03, 0.025, 0.05, K.mat('#d8d4c8'), 0.18, 0, 0.05, 10); K.cyl(tp, 0.03, 0.025, 0.05, K.mat('#d8d4c8'), -0.18, 0, -0.05, 10);
        var L = K.group(g, 0, set.H, 0); PR.B.bulb(L, 0.2, 1, 0.2, set.P, {});
      } },

    // 执行室：方形的房间，地板正中红框的踏板（剧本：「一米一见方」）；天花板正中的铁环与垂下的绞索；正面墙上大玻璃窗（后面是立会室，帘子半拉）；
    // 左墙通往按钮室的门；右侧往下的水泥楼梯口（十三级，通往地下室）；前室的门。剧本：执行室有铁窗，雨打在上面（按钮室里听得见）
    execution_room: { P: GALLOWS, W: 8, H: 4.0, zb: -3.4, zf: 4,
      anchors3d: { trapdoor: { type: 'none', place: 'flat', x: 0, z: 0.4 }, ring: { type: 'none', place: 'ceil', x: 0, z: 0.4 }, noose: { type: 'noose', place: 'ceil', x: 0, z: 0.4, h: 1.75 },
        window: { type: 'none', place: 'wall', y: 1.3 }, button_door: { type: 'door', side: 'L', w: 1.0, h: 2.2, opts: { color: '#4a4c4a' } }, stairs: { type: 'none', place: 'flat', x: 3.0, z: 2.6 },
        front_door: { type: 'door', place: 'wall', x: -2.6, w: 0.9, h: 2.2, opts: { color: '#4a4c4a' } } },
      extra: function (g, set, K, PR) {
        trapdoor(g, K, 0, 0.4, 1.1, false);
        var ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 8, 20), iron(K, '#3a3a3e')); ring.position.set(0, set.H - 0.12, 0.4); g.add(ring);
        // 立会室的大玻璃窗（帘子在那一侧半拉着）
        var wg = K.group(g, 0.6, 1.0, set.zb + 0.05); K.box(wg, 3.2, 1.4, 0.03, K.mat({ color: '#9ab4c0', transparent: true, opacity: 0.25, rough: 0.05 }), 0, 0, 0);
        K.box(wg, 3.3, 0.08, 0.1, iron(K), 0, -0.04, 0); K.box(wg, 3.3, 0.08, 0.1, iron(K), 0, 1.4, 0); K.box(wg, 3.2, 1.4, 0.02, K.mat('#1a1c20'), 0, 0, -0.3);
        var cur = K.group(wg, -1.0, 0, -0.12); PR.B.curtain(cur, 1.2, 1.4, 0.1, set.P, { color: '#2a2a3a' });
        // 右侧往下的楼梯口
        var sg = K.group(g, 3.0, 0, 2.6); K.box(sg, 1.2, 0.02, 1.8, K.mat('#0a0a0a'), 0, 0.001, 0); for (var i = 0; i < 4; i++) K.box(sg, 1.2, 0.04, 0.3, K.mat({ color: '#5a5a56', tex: 'stone' }), 0, -0.25 * (i + 1), -0.7 + i * 0.3);
        K.box(sg, 1.3, 0.9, 0.04, iron(K), 0, 0, -0.92); K.box(sg, 0.04, 0.9, 1.8, iron(K), -0.62, 0, 0);
        set.colliders.push({ x0: 2.4, x1: 3.6, z0: 1.7, z1: 3.5 });
        // 右墙上的铁窗（雨）
        var iw = K.group(g, set.W / 2 - 0.05, 2.0, -1.2); iw.rotation.y = -Math.PI / 2; K.box(iw, 0.8, 0.7, 0.03, K.glow('#1c2430', 0.95), 0, 0, 0); for (var b = 0; b < 5; b++) K.box(iw, 0.03, 0.7, 0.05, iron(K), -0.32 + b * 0.16, 0, 0.03);
        var L = K.group(g, 0, set.H, 1.8); PR.B.bulb(L, 0.2, 1, 0.2, set.P, { intensity: 1.2 });
        horn(g, set, K, PR, 3.2, 3.2, set.zb + 0.35, -0.4, 0.4);
      } },

    // 按钮室：狭窄的房间，墙上并排三个大按钮（剧本：黑色、铜框），上方一盏红灯；旧电线管与电磁锁的配电箱；小窗望得见执行室。
    // clock（终章）：三个按钮的斜上方，那颗新钉子上挂着杜鹃钟，背板打开，两根细线接在配电箱下面那截新电线的线头上
    button_room: { P: m(GALLOWS, { wall: '#7a847a' }), W: 6, H: 3.2, zb: -1.6, zf: 3.2, stageZ: 1.6, depthSpread: 0.4,
      anchors3d: { buttons: { type: 'none', place: 'wall', x: -0.3, y: 1.15 }, button1: { type: 'none', place: 'wall', x: -0.9, y: 1.25 }, button2: { type: 'none', place: 'wall', x: -0.3, y: 1.25 }, button3: { type: 'none', place: 'wall', x: 0.3, y: 1.25 },
        red_lamp: { type: 'none', place: 'wall', x: -0.3, y: 2.0 }, panel: { type: 'cabinet', place: 'wall', x: 1.9, y: 1.0, w: 0.7, h: 0.9, d: 0.2, opts: { color: '#5a5e5a' } }, conduit: { type: 'none', place: 'wall', x: 1.5, y: 2.2 },
        window: { type: 'none', side: 'L', place: 'wall', y: 1.4, z: 0.6 }, clock_spot: { type: 'none', place: 'wall', x: -1.2, y: 2.1 } },
      variants: { clock: {} },
      extra: function (g, set, K, PR, variant) {
        var zb = set.zb + 0.06, brass = K.mat({ color: '#b8902a', metal: 0.7, rough: 0.3 });
        for (var i = 0; i < 3; i++) {
          var bg = K.group(g, -0.9 + i * 0.6, 1.25, zb);
          var fr = K.cyl(bg, 0.17, 0.17, 0.05, brass, 0, 0, 0, 24); fr.rotation.x = Math.PI / 2; fr.position.set(0, 0, 0.02);
          var bt = K.cyl(bg, 0.12, 0.12, 0.08, K.mat({ color: '#141416', rough: 0.4 }), 0, 0, 0, 24); bt.rotation.x = Math.PI / 2; bt.position.set(0, 0, 0.06);
        }
        var lamp = K.sphere(g, 0.09, K.mat({ color: '#a01010', emissive: '#300000' }), -0.3, 2.0, zb + 0.08);
        // 旧电线管：从天花板下来，进配电箱
        K.box(g, 0.07, 1.0, 0.07, K.mat({ color: '#5a5650', metal: 0.4 }), 1.75, 2.2, zb + 0.05); K.box(g, 1.9, 0.07, 0.07, K.mat({ color: '#5a5650', metal: 0.4 }), 0.8, 3.0, zb + 0.05);
        // 小窗（左墙，望得见执行室）
        var iw = K.group(g, -set.W / 2 + 0.05, 1.4, 0.6); iw.rotation.y = Math.PI / 2; K.box(iw, 0.6, 0.45, 0.03, K.glow('#c8ccc0', 0.5), 0, 0, 0); K.box(iw, 0.66, 0.05, 0.06, iron(K), 0, -0.02, 0.02); K.box(iw, 0.66, 0.05, 0.06, iron(K), 0, 0.45, 0.02);
        if (variant === 'clock') {
          var cg = K.group(g, -1.6, 1.6, zb + 0.1); PR.B.cuckooClock(cg, 0.5, 0.8, 0.3, set.P, {});
          if (PR.setClock && cg.userData.clock) PR.setClock(cg.userData.clock, 9, 33);
          set.group.userData.animate = function (t) { var c = cg.userData.clock; if (c && c.pend) c.pend.rotation.z = Math.sin(t * 3.2) * 0.22; };
          // 两根细线：钟的背板 → 配电箱下面那截新电线
          var wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-1.5, 2.0, zb + 0.02), new THREE.Vector3(-0.2, 2.6, zb + 0.02), new THREE.Vector3(1.6, 0.7, zb + 0.08)]), 20, 0.006, 4), K.mat('#c02020'));
          g.add(wire); K.box(g, 0.012, 0.35, 0.012, K.mat('#1a1a1a'), 1.75, 0.55, zb + 0.08);
        }
        var L = K.group(g, 0, set.H, 1.0); PR.B.bulb(L, 0.2, 1, 0.2, set.P, { intensity: 0.7 });
      } },

    // 立会室（观看室）：一排长椅，正面一面玻璃窗（深色帘子可以拉开），玻璃那边是执行室的绞索与踏板
    viewing_room: { P: m(GALLOWS, { wall: '#4a4c56', floor: '#3a3a44', wainscot: '#2a2a34', hemi: 0.45 }), W: 9, H: 3.2, zb: -1.4, zf: 4.2, stageZ: 2.2,
      anchors3d: { glass: { type: 'none', place: 'floor', x: 0, y: 1.6, z: -1.4 }, curtain: { type: 'none', place: 'floor', x: -2.6, y: 1.6, z: -1.3 }, view_noose: { type: 'none', place: 'floor', x: 0, y: 2.0, z: -4.2 },
        view_trap: { type: 'none', place: 'floor', x: 0, y: 0.1, z: -4.2 }, benches: { type: 'none', place: 'floor', x: 0, z: 1.4 } },
      extra: function (g, set, K, PR) {
        // 玻璃墙：去掉原来的后墙，换成玻璃，后面是亮着灯的执行室
        set.group.children.forEach(function (c) { if (c.geometry && c.geometry.parameters && Math.abs(c.position.z - (set.zb - 0.1)) < 0.01 && c.geometry.parameters.depth === 0.2) c.visible = false; });
        var gw = K.group(g, 0, 0, set.zb); PR.B.glassWall(gw, set.W, set.H, 0.3, set.P, { base: '#3a3a44' });
        var cu = K.group(g, -3.0, 0.9, set.zb + 0.12); PR.B.curtain(cu, 2.6, 2.2, 0.1, set.P, { color: '#1e1e2a' });
        // 玻璃那边的执行室
        var ex = K.group(g, 0, 0, set.zb - 3.2), gm = K.mat({ color: '#8a948a', tex: 'plaster' });
        K.box(ex, 8, 0.1, 6, K.mat({ color: '#5a5450', tex: 'stone' }), 0, -0.1, 0); K.box(ex, 8, 4, 0.2, gm, 0, 0, -3); K.box(ex, 0.2, 4, 6, gm, -4, 0, 0); K.box(ex, 0.2, 4, 6, gm, 4, 0, 0); K.box(ex, 8, 0.2, 6, K.mat('#4a4c48'), 0, 4, 0);
        trapdoor(ex, K, 0, -1.0, 1.1, false); var ng = K.group(ex, 0, 4, -1.0); PR.B.noose(ng, 0.3, 1.75, 0.3, set.P);
        var el = new THREE.PointLight('#f4f4ec', 3.0, 12, 1.4); el.position.set(0, 3.6, set.zb - 3.2); g.add(el);
        for (var r = 0; r < 3; r++) { var b = K.group(g, 0, 0, 0.4 + r * 1.1); PR.B.bench(b, 6.4, 0.9, 0.5, set.P); }
        set.colliders.push({ x0: -3.3, x1: 3.3, z0: 0.1, z1: 2.9 });
        var L = K.group(g, 0, set.H, 3.2); PR.B.bulb(L, 0.2, 1, 0.2, set.P, { intensity: 0.5 });
      } },

    // 刑场地下室：活板正下方的水泥房间。剧本：「十三级水泥台阶……天花板上，那块方形的活板从下面看是黑的。地上一条排水沟。
    // 墙边一口白木棺，棺盖靠在墙上，里面空空的，铺着一层干净的白布。后墙上，一扇矮矮的铁门。门上一根粗铁闩」；
    // 终章：活板的厚木板一边顶着比手腕还粗的铁锁舌，锁舌尾巴连着黑色的电磁铁
    gallows_basement: { P: m(CONCRETE, { wall: '#5a5a56', hemi: 0.4 }), W: 8, H: 3.4, zb: -3, zf: 3.6,
      anchors3d: { trap_above: { type: 'none', place: 'ceil', x: 0, z: 0 }, rope: { type: 'noose', place: 'ceil', x: 0, z: 0, h: 0.9 }, drain: { type: 'none', place: 'flat', x: 0, z: 1.4 },
        coffin: { type: 'none', place: 'floor', x: -2.8, z: 1.0 }, exit_door: { type: 'none', place: 'wall', x: 2.2, y: 0 }, bolt: { type: 'bolt', place: 'wall', x: 1.66, y: 0.85, w: 0.4 },
        stairs: { type: 'none', place: 'floor', x: 3.4, z: -1.2 } },
      extra: function (g, set, K, PR) {
        var tg = K.group(g, 0, set.H - 0.02, 0); K.box(tg, 1.2, 0.02, 1.2, K.mat('#0a0a0a'), 0, 0, 0);
        [-1, 1].forEach(function (s) { K.box(tg, 1.3, 0.06, 0.06, K.mat('#a01818'), 0, -0.04, s * 0.62); K.box(tg, 0.06, 0.06, 1.3, K.mat('#a01818'), s * 0.62, -0.04, 0); });
        // 电磁锁：锁舌 + 黑色电磁铁（终章）
        K.box(tg, 0.45, 0.07, 0.07, K.mat({ color: '#4a4a50', metal: 0.7 }), 0.75, -0.1, 0); K.box(tg, 0.18, 0.14, 0.14, K.mat('#141414'), 1.05, -0.14, 0);
        // 排水沟
        K.box(g, set.W - 0.6, 0.015, 0.16, K.mat('#141414'), 0, 0.001, 1.4);
        // 白木棺：棺盖靠在墙上，里面铺着白布
        var cf = K.group(g, -2.8, 0, 0.6); cf.rotation.y = Math.PI / 2; var wd = K.mat({ color: '#d8ccb0', tex: 'wood', rx: 1, ry: 2 });
        K.box(cf, 1.9, 0.05, 0.6, wd, 0, 0, 0); K.box(cf, 1.9, 0.45, 0.04, wd, 0, 0, 0.28); K.box(cf, 1.9, 0.45, 0.04, wd, 0, 0, -0.28); K.box(cf, 0.04, 0.45, 0.6, wd, 0.93, 0, 0); K.box(cf, 0.04, 0.45, 0.6, wd, -0.93, 0, 0);
        K.box(cf, 1.82, 0.02, 0.52, K.mat('#f4f2ec'), 0, 0.06, 0);
        var lid = K.box(g, 0.05, 1.9, 0.64, wd, -set.W / 2 + 0.25, 0, -1.6); lid.rotation.z = -0.12;
        set.colliders.push({ x0: -3.2, x1: -2.4, z0: -0.4, z1: 1.6 });
        // 后墙矮铁门 + 粗铁闩
        var dg = K.group(g, 2.2, 0, set.zb + 0.06); K.box(dg, 1.0, 1.55, 0.08, K.mat({ color: '#3a3c3e', metal: 0.4 }), 0, 0, 0); K.box(dg, 0.08, 0.1, 0.1, iron(K), -0.6, 0.8, 0.04);
        // 通往上面的水泥楼梯（右墙，十三级）
        for (var i = 0; i < 13; i++) K.box(g, 1.0, (i + 1) * (set.H / 13), 0.28, K.mat({ color: '#6a6a66', tex: 'stone' }), set.W / 2 - 0.5, 0, 2.6 - i * 0.28);
        set.colliders.push({ x0: set.W / 2 - 1.0, x1: set.W / 2, z0: -1.2, z1: 2.8 });
        var L = K.group(g, -1.6, set.H, 1.2); PR.B.bulb(L, 0.2, 1, 0.2, set.P, { intensity: 0.8 });
      } },

    // ---------- 教诲堂 ----------
    // 宗教教诲用的小礼堂：正面金色的佛龛（佛坛下有几个抽屉）、供花、经卷；木长椅、一架旧风琴、高窗的光；墙上的「教诲」匾额
    chapel: { P: m(ADMIN, { wall: '#c8bca0', floor: '#5a3a1e' }), W: 12, H: 4.6,
      anchors3d: { altar: { type: 'altar', w: 2.4, h: 2.2, d: 0.8 }, drawer: { type: 'none', place: 'floor', x: 0, z: -3.2, y: 0.4 }, organ: { type: 'organ', w: 1.4, h: 1.2, d: 0.6 },
        pews: { type: 'pews', w: 7, d: 2.6, z: 1.4 }, windows: { type: 'none', place: 'wall', y: 2.4 }, plaque: { type: 'plate', w: 1.4, h: 0.4, y: 3.6, label: '教　诲', labelH: 0.26, labelColor: '#e8d8a0', opts: { color: '#2a1a10' } } },
      extra: function (g, set, K, PR) {
        var al = set.anchors.altar; if (al) for (var i = 0; i < 3; i++) K.box(g, 0.5, 0.18, 0.05, K.mat('#3a1c10'), al.group.position.x - 0.6 + i * 0.6, 0.3, al.group.position.z + 0.36);
        [-4.2, -2.8].forEach(function (x) { archWindow(g, K, x, 2.2, set.zb + 0.04, 0.9, 1.3, 0, '#5a6878'); });
        var L = K.group(g, 0, set.H, 0); PR.B.hanginglamp(L, 0.3, 1, 0.3, set.P, {});
      } },

    // ---------- 鹃川 ----------
    // 不归桥：跨鹃川的小石桥（两孔石拱、木栏杆），桥下芦苇滩；远处鹃川寺的钟楼与杉林。
    // 默认：台风夜，浊流；past：1994 年盂兰盆之夜（栏杆上挂着提灯，河上漂着灯笼，堤上的送火）；clear：台风过后的晴空，清亮的河，淡淡的虹。
    bridge: { kind: 'outdoor', P: m(STORM, { floor: '#3a4030', floorTex: 'grass' }), W: 18, zb: -6, zf: 6, spawn: { x: 5.5, z: 4.6 },
      anchors3d: { bridge: { type: 'none', place: 'floor', x: 0, y: 0.8, z: -2.6 }, railing: { type: 'none', place: 'floor', x: 0, y: 1.2, z: -2.0 }, reeds: { type: 'reeds', place: 'floor', x: -2.4, z: 2.0, w: 6, d: 1.6 },
        river: { type: 'none', place: 'flat', x: 0, z: 0.6 }, temple_far: { type: 'none', place: 'floor', x: 9, y: 6, z: -24 }, path: { type: 'none', place: 'flat', x: 6.0, z: 3.4 } },
      variants: { past: { P: BON }, clear: { P: m(CLEAR, { floor: '#4a6038', floorTex: 'grass' }) } },
      extra: function (g, set, K, PR, variant) {
        var past = variant === 'past', clr = variant === 'clear';
        mountains(g, K, PR, set, -55, clr ? '#3a5a3a' : '#1e2620'); cedars(g, K, PR, set, 8, -20, 40, 10, 4);
        // 河（从左到右横过画面），两岸的土堤
        var rv = K.box(g, 60, 0.05, 6, K.mat({ color: clr ? '#4a7a8a' : past ? '#141c2a' : '#5a4a32', tex: 'water', rx: 12, ry: 2, rough: 0.1, metal: 0.3 }), 0, -0.6, -1.2); rv.userData.wave = true; set.waves.push(rv);
        K.box(g, 60, 0.8, 0.6, K.mat({ color: '#3a3428', tex: 'rock' }), 0, -0.8, 1.9); K.box(g, 60, 0.8, 0.6, K.mat({ color: '#3a3428', tex: 'rock' }), 0, -0.8, -4.3);
        K.box(g, 60, 0.2, 30, K.mat({ color: set.P.floor, tex: 'grass', rx: 20, ry: 10 }), 0, -0.2, -19.6);
        // 两孔石拱桥 + 木栏杆（桥沿 z 方向跨河，偏左）
        var bg = K.group(g, -1.0, 0, -1.2), st = K.mat({ color: '#6a6862', tex: 'stone', rx: 2, ry: 4 }), wd = K.mat({ color: '#4a3424', tex: 'wood' });
        K.box(bg, 2.4, 0.35, 7.4, st, 0, 0.3, 0);
        [-1.6, 1.6].forEach(function (z) { var ar = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.3, 6, 16, Math.PI), st); ar.rotation.y = Math.PI / 2; ar.position.set(0, -0.6, z); bg.add(ar); K.box(bg, 2.4, 0.4, 0.4, st, 0, -0.6, z * 1.9 - z * 0.9); });
        K.box(bg, 2.4, 1.2, 0.5, st, 0, -0.9, 0);
        [-1.1, 1.1].forEach(function (x) { K.box(bg, 0.08, 0.08, 7.4, wd, x, 1.4, 0); for (var z = -3.6; z <= 3.6; z += 0.9) K.box(bg, 0.1, 0.8, 0.1, wd, x, 0.65, z);
          if (past) for (var lz = -3; lz <= 3; lz += 1.5) { K.sphere(bg, 0.13, K.glow('#ffb060'), x, 1.25, lz); } });
        if (past) {
          for (var i = 0; i < 9; i++) { var lt = K.box(g, 0.24, 0.2, 0.24, K.glow(i % 3 ? '#ff9a40' : '#ffd890', 0.95), -8 + i * 1.9, -0.5, -0.4 - (i % 3) * 0.8); lt.userData.wave = true; set.waves.push(lt); }
          for (var f = 0; f < 3; f++) { var fp = K.group(g, 4 + f * 2.2, 0, 2.6); K.box(fp, 0.5, 0.3, 0.5, K.mat('#3a2a1a'), 0, 0, 0); K.sphere(fp, 0.25, K.glow('#ff7a20', 0.9), 0, 0.45, 0); var fl = new THREE.PointLight('#ff8a30', 1.0, 6, 1.6); fl.position.set(4 + f * 2.2, 0.8, 2.6); g.add(fl); }
          var bl = new THREE.PointLight('#ffb060', 1.4, 10, 1.6); bl.position.set(-1, 2, -1.2); g.add(bl);
        }
        if (clr) { for (var k = 0; k < 5; k++) { var rb = new THREE.Mesh(new THREE.TorusGeometry(26 - k * 0.5, 0.25, 4, 40, Math.PI), K.glow(['#ff6060', '#ffc060', '#f0f070', '#70d080', '#7090ff'][k], 0.12)); rb.position.set(-10, -6, -60); g.add(rb); } }
        // 远处的鹃川寺钟楼
        var bt = K.group(g, 9, 0, -24); B_belltower(bt, K, 1.6);
        set.colliders.push({ x0: -30, x1: -2.3, z0: -30, z1: 1.6 }, { x0: 0.3, x1: 30, z0: -30, z1: 1.6 });
      } },

    // 鹃川寺：小小的山寺。正面本堂（入母屋屋顶、格子门、赛钱箱与鳄口），右边钟楼，左边参天的杉树与石灯笼，前景长着青苔的石阶。
    // 默认：台风夜，只有本堂檐下一盏灯；past：1994 年盂兰盆夜祭（提灯串、敞开的本堂、盆舞的人影、送火）
    temple: { kind: 'outdoor', P: m(STORM, { floor: '#3a3a30', floorTex: 'stone' }), W: 18, zb: -6,
      anchors3d: { hall: { type: 'shrineHall', place: 'floor', x: 0, z: -5.0, w: 7, h: 5, d: 4.4, opts: { wood: '#4a2c18', roof: '#2a2a30' } }, bell_tower: { type: 'none', place: 'floor', x: 6.6, z: -3.6 },
        steps: { type: 'stairs', place: 'floor', x: 0, z: 2.2, w: 3, h: 0.9, d: 2.2, ry: Math.PI }, lanterns: { type: 'stoneLantern', place: 'floor', x: -4.6, z: -1.0 }, cedars: { type: 'none', place: 'floor', x: -7, y: 4, z: -3 } },
      variants: { past: { P: BON } },
      extra: function (g, set, K, PR, variant) {
        var past = variant === 'past';
        mountains(g, K, PR, set, -50); cedars(g, K, PR, set, 4, -2, 6, 14, -7.6); cedars(g, K, PR, set, 6, -14, 30, 11);
        var bt = K.group(g, 6.6, 0, -3.6); B_belltower(bt, K, 1.0);
        // 赛钱箱 + 鳄口
        K.box(g, 1.2, 0.6, 0.6, K.mat({ color: '#4a2c18', tex: 'wood' }), 0, 0.6, -2.5); K.cyl(g, 0.22, 0.22, 0.12, K.mat({ color: '#9a7a3a', metal: 0.6 }), 0, 3.4, -2.6, 16).rotation.x = Math.PI / 2;
        var eaveL = new THREE.PointLight('#ffcf8a', past ? 1.8 : 1.0, 8, 1.6); eaveL.position.set(0, 3.2, -2.2); g.add(eaveL); K.sphere(g, 0.12, K.glow('#ffcf8a'), 0, 3.3, -2.4);
        if (past) {
          for (var i = 0; i < 14; i++) K.sphere(g, 0.13, K.glow(i % 2 ? '#ffb050' : '#ff7a40', 0.95), -6 + i * 0.95, 3.2 + Math.sin(i / 13 * Math.PI) * 0.6, -1.2);
          for (var p = 0; p < 6; p++) { var a = p / 6 * Math.PI * 2, pg = K.group(g, Math.cos(a) * 2.2, 0, 0.8 + Math.sin(a) * 1.2); K.box(pg, 0.32, 1.5, 0.22, K.mat('#0c0c10'), 0, 0, 0); K.sphere(pg, 0.12, K.mat('#0c0c10'), 0, 1.62, 0); }
          var fire = K.sphere(g, 0.3, K.glow('#ff7a20', 0.9), 4, 0.3, 3.0); var fl = new THREE.PointLight('#ff8a30', 1.4, 7, 1.6); fl.position.set(4, 0.8, 3.0); g.add(fl);
          K.box(g, 3.6, 2.0, 0.05, K.glow('#ffcf8a', 0.7), 0, 0.9, -2.75);
        }
        set.colliders.push({ x0: -3.6, x1: 3.6, z0: -8, z1: -2.8 }, { x0: 5.6, x1: 7.6, z0: -4.6, z1: -2.6 });
      } },

    // 锯木厂遗址：1999 年关闭。半塌的木棚（右半边屋顶塌了下来），正中生锈的圆锯台，棚梁上吊着一盏灯；左前方发黑的原木堆，右下疯长的杂草。
    // past：1994 年夏夜，棚子完好，那一盏灯亮着
    sawmill: { kind: 'outdoor', P: m(STORM, { floor: '#3a3428', floorTex: 'sand' }), W: 18, zb: -6,
      anchors3d: { shed: { type: 'none', place: 'floor', x: 0, y: 2, z: -3.4 }, saw: { type: 'sawBlade', place: 'floor', x: 0, z: -2.6 }, logs: { type: 'logs', place: 'floor', x: -5, z: 1.6, w: 3.4 },
        lamp: { type: 'none', place: 'floor', x: 0.6, y: 3.0, z: -2.6 }, weeds: { type: 'reeds', place: 'floor', x: 4.6, z: 2.4, w: 4, d: 1.6 } },
      variants: { past: { P: BON } },
      extra: function (g, set, K, PR, variant) {
        var past = variant === 'past', wd = K.mat({ color: past ? '#5a4030' : '#2e241c', tex: 'planks_v', rx: 3, ry: 2 }), bm = K.mat({ color: past ? '#4a3424' : '#24201a', tex: 'wood' });
        mountains(g, K, PR, set, -50); cedars(g, K, PR, set, 7, -12, 36, 10);
        var sg = K.group(g, 0, 0, -3.4);
        [[-4, -2], [4, -2], [-4, 2], [4, 2], [0, -2]].forEach(function (p) { K.box(sg, 0.24, 3.6, 0.24, bm, p[0], 0, p[1]); });
        K.box(sg, 8.4, 3.0, 0.1, wd, 0, 0, -2.05); K.box(sg, 0.1, 3.0, 4, wd, -4.05, 0, 0);
        K.box(sg, 8.4, 0.2, 0.2, bm, 0, 3.6, 0.6);
        var rL = K.box(sg, 4.4, 0.1, 5.0, K.mat({ color: '#2a2a2a', tex: 'roof' }), -2.1, 3.8, 0); rL.rotation.x = 0.15;
        var rR = K.box(sg, 4.4, 0.1, 5.0, K.mat({ color: '#2a2a2a', tex: 'roof' }), 2.1, past ? 3.8 : 1.6, 0); rR.rotation.x = 0.15; if (!past) { rR.rotation.z = -0.55; K.box(sg, 4.2, 2.0, 0.1, wd, 2.0, 0, -2.0).visible = false; }
        if (!past) { var bk = K.box(sg, 0.24, 3.6, 0.24, bm, 4, 0, 2); bk.rotation.z = -0.8; bk.position.set(4.6, 0.3, 2); }
        var lp = K.group(g, 0.6, 3.6, -2.6); K.cyl(lp, 0.01, 0.01, 0.6, K.mat('#1a1a1a'), 0, -0.6, 0); var shd = K.cyl(lp, 0.05, 0.22, 0.16, K.mat('#2a2a2a'), 0, -0.76, 0, 12);
        K.sphere(lp, 0.06, past ? K.glow('#ffd890') : K.mat('#4a4438'), 0, -0.8, 0);
        if (past) { var pl = new THREE.PointLight('#ffcf8a', 2.4, 10, 1.6); pl.position.set(0.6, 2.6, -2.6); g.add(pl); }
        set.colliders.push({ x0: -4.3, x1: 4.3, z0: -5.6, z1: -5.2 }, { x0: -4.4, x1: -3.8, z0: -5.6, z1: -1.2 }, { x0: -0.8, x1: 0.8, z0: -3.1, z1: -2.1 });
      } },

    // 无缘墓：外墙内侧一角。一排小小的无名墓碑（河石、小石柱），右边一座合葬碑；碑前的空瓶里插着几朵白色的雏菊；墙头的看守塔。雨中的阴天。
    graves: { kind: 'outdoor', P: m(STORM, { bg: '#2a3038', fog: ['#2a3038', 14, 50], hemi: 0.6 }), W: 14, zb: -4,
      anchors3d: { stones: { type: 'none', place: 'floor', x: -1.6, z: -2.2 }, memorial: { type: 'memorialStone', place: 'floor', x: 3.4, z: -2.6, w: 1.0, h: 2.0, opts: { label: '合葬之碑' } },
        flowers: { type: 'flowers', place: 'floor', x: 3.4, z: -1.9, w: 0.3, d: 0.2 }, tower: { type: 'tower', place: 'floor', x: 5.4, z: -5.4, w: 2.2, h: 9 } },
      extra: function (g, set, K, PR) {
        brickWall(g, K, 30, 5, 0, -4.6); brickWall(g, K, 14, 5, 6.6, 2, Math.PI / 2);
        var rnd = K.rng(41), st = K.mat({ color: '#5a5a56', tex: 'stone' });
        for (var i = 0; i < 11; i++) { var x = -5 + i * 0.75, s = rnd(); if (i % 3) { var r = K.sphere(g, 0.16 + s * 0.08, st, x, 0.12, -2.2 + (rnd() - 0.5) * 0.3); r.scale.y = 1.4; } else K.box(g, 0.16, 0.45 + s * 0.2, 0.14, st, x, 0, -2.2); }
        var vase = K.cyl(g, 0.05, 0.04, 0.2, K.mat({ color: '#cfd8dc', transparent: true, opacity: 0.6 }), 3.4, 0.3, -1.95, 10);
      } },

    // ---------- 回忆 / 远方 ----------
    // 1994 年秋的集会：公民馆礼堂，舞台上横幅「要求早日执行」（横幅上的字只写这几个字）、讲台与话筒、台前两瓶白菊；
    // 台下一排排折叠椅与听众的背影；右边举着相机的记者（闪光灯）。回忆场景，用灯笼橙与靛蓝打底
    rally: { P: m(ADMIN, { wall: '#3a3a52', wallTex: 'plaster', floor: '#5a4026', hemi: 0.5, hemiSky: '#f0d8b0' }), W: 14, H: 5.2, zb: -4.4, zf: 6,
      anchors3d: { banner: { type: 'banner', w: 6.4, y: 3.6, opts: { label: '要求早日执行', color: '#f4f0e4', ink: '#b01828' } }, podium: { type: 'lectern', place: 'floor', x: 0, z: -2.6, y: 0.8 },
        mic: { type: 'none', place: 'floor', x: 0, z: -2.4, y: 1.9 }, chairs: { type: 'none', place: 'floor', x: 0, z: 1.6 }, cameras: { type: 'pressCams', place: 'floor', x: 5.2, z: 0.4 } },
      extra: function (g, set, K, PR) {
        K.box(g, 12, 0.8, 2.6, K.mat({ color: '#4a3020', tex: 'wood' }), 0, 0, -3.1); set.colliders.push({ x0: -6, x1: 6, z0: -4.4, z1: -1.8 });
        var mic = K.group(g, 0, 1.85, -2.35); K.cyl(mic, 0.008, 0.008, 0.3, K.mat('#222'), 0, 0, 0, 6); K.sphere(mic, 0.03, K.mat('#333'), 0, 0.3, 0);
        [-1.2, 1.2].forEach(function (x) { K.cyl(g, 0.1, 0.08, 0.4, K.mat('#d8d0c0'), x, 0.8, -1.95, 10); PR.B.flowers(K.group(g, x, 1.2, -1.95), 0.3, 0.3, 0.2, set.P, {}); });
        for (var r = 0; r < 4; r++) for (var c = 0; c < 9; c++) { var ch = K.group(g, -4 + c, 0, 0.4 + r * 1.0); ch.rotation.y = Math.PI; PR.B.chair(ch, 0.42, 0.85, 0.42, set.P); if ((r * 3 + c) % 4 !== 1) { K.box(ch, 0.36, 0.55, 0.26, K.mat(['#2a2a32', '#3a3028', '#2a3038'][(r + c) % 3]), 0, 0.45, 0); K.sphere(ch, 0.11, K.mat('#1a1410'), 0, 1.12, 0); } }
        set.colliders.push({ x0: -4.4, x1: 4.4, z0: 0.1, z1: 3.7 });
        var stg = new THREE.PointLight('#ffb870', 2.4, 12, 1.4); stg.position.set(0, 4.6, -1); g.add(stg);
        var fl = new THREE.PointLight('#f0f4ff', 0, 8, 1.6); fl.position.set(5, 1.6, 0); g.add(fl);
        set.group.userData.animate = function (t) { var k = (t % 3.1) < 0.08 ? 3 : 0; fl.intensity = k; };
      } },

    // 后山的墓地（真结局尾声，2009 年 3 月）：早春的晴天。鹃川寺后山的坡上，两座墓（槙野家、鸣泷家），各放着一朵雏菊；
    // 身后一树早开的白梅，远处雪还没化尽的山与不归谷
    grave_hill: { kind: 'outdoor', P: m(CLEAR, { floor: '#5a6a40', floorTex: 'grass' }), W: 14, zb: -4,
      anchors3d: { stone_left: { type: 'memorialStone', place: 'floor', x: -1.4, z: -1.8, w: 0.6, h: 1.5, opts: { label: '槙野家之墓' } }, stone_right: { type: 'memorialStone', place: 'floor', x: 1.4, z: -1.8, w: 0.6, h: 1.5, opts: { label: '鸣泷家之墓' } },
        daisies: { type: 'none', place: 'floor', x: 0, z: -1.2 }, valley: { type: 'none', place: 'floor', x: 0, y: 3, z: -30 } },
      extra: function (g, set, K, PR) {
        [-26, 0, 26].forEach(function (x, i) { var mg = K.group(g, x, -2, -58); PR.B.mountain(mg, 32, 20 + i * 3, 32, set.P, { color: '#4a5a58', snow: true }); });
        [-1.4, 1.4].forEach(function (x) { var dz = K.group(g, x, 0.3, -1.38); K.box(dz, 0.01, 0.16, 0.01, K.mat('#4a7a3a'), 0, 0, 0); for (var p = 0; p < 8; p++) { var pt = K.box(dz, 0.012, 0.004, 0.05, K.mat('#f8f6ee'), Math.cos(p / 8 * 6.28) * 0.03, 0.16, Math.sin(p / 8 * 6.28) * 0.03); pt.rotation.y = -p / 8 * 6.28; } K.sphere(dz, 0.014, K.mat('#f0c030'), 0, 0.165, 0); });
        var ume = K.group(g, 3.8, 0, -3.2); K.cyl(ume, 0.12, 0.18, 1.8, K.mat({ color: '#3a2a22', tex: 'wood' }), 0, 0, 0, 8);
        var rnd = K.rng(3); for (var i = 0; i < 60; i++) K.sphere(ume, 0.06, K.mat('#f8f4f0'), (rnd() - 0.5) * 2.4, 1.6 + rnd() * 1.4, (rnd() - 0.5) * 1.6);
        for (var j = 0; j < 5; j++) { var br = K.cyl(ume, 0.04, 0.06, 1.2, K.mat('#3a2a22'), 0, 1.6, 0, 6); br.rotation.z = (j - 2) * 0.5; br.rotation.x = (j % 2 ? 0.3 : -0.3); }
      } }
  };

  // 钟楼（鹃川寺）：石基、四柱、吊钟、屋顶
  function B_belltower(g, K, s) {
    var wd = K.mat({ color: '#3a2414', tex: 'wood' });
    K.box(g, 2.6 * s, 0.8 * s, 2.6 * s, K.mat({ color: '#5a5a56', tex: 'stone' }), 0, 0, 0);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p) { K.box(g, 0.18 * s, 2.6 * s, 0.18 * s, wd, p[0] * 0.95 * s, 0.8 * s, p[1] * 0.95 * s); });
    K.cyl(g, 0.35 * s, 0.45 * s, 0.9 * s, K.mat({ color: '#4a5a4a', metal: 0.6 }), 0, 2.2 * s, 0, 14);
    var rf = K.cyl(g, 0.1, 2.0 * s, 0.9 * s, K.mat({ color: '#2a2a30', tex: 'roof' }), 0, 3.4 * s, 0, 4); rf.rotation.y = Math.PI / 4;
  }

  // 地图沙盘：沿鹃川由南（谷口、隧道）向北展开；监狱在谷的中段，五翼放射状（locations.js 的 DM.AREAS）
  DM.MAP3D = {
    palette: { sea: '#2a3a3a', land: '#2e3a28', landTex: 'grass', cliff: '#3a3830', bg: '#0c0f12' },
    models: { gate: 'tower', admin: 'mansion', center: 'hall', wings: 'rocks', yard: 'beach', gallows: 'hut', chapel: 'shrine', utility: 'hut', valley: 'bridge', tunnel: 'rocks', elsewhere: 'trees' },
    extra: function (g, K, PR) {
      // 鹃川（北→南）与谷两侧的山
      var c = DM.AREAS.center.map, cx = (c[0] / 480 - 0.5) * 20, cz = (c[1] / 270 - 0.5) * 11.25;
      for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * Math.PI / 5 + 0.3, wg = K.group(g, cx + Math.cos(a) * 1.2, 0.25, cz + Math.sin(a) * 1.2); wg.rotation.y = -a; K.box(wg, 1.4, 0.4, 0.3, K.mat({ color: '#6a3022', tex: 'brick' }), 0.7, 0, 0); }
    }
  };
})();
