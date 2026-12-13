/* 第二部 3D 场景配置：雪葬村。每个场所的尺寸、配色、户外/室内，以及个别锚点的摆放修正。
 * 锚点（调查点）本身来自 locations.js（与 2D 原版一致），这里只决定它们在 3D 空间里长什么样、放在哪。
 * 字段：kind indoor|outdoor|cave；W 宽；H 高；zb/zf 后墙/前墙 z；P 调色板；snow 户外物件顶上积雪；anchors3d 锚点修正；variants 背景变体；extra 额外造型
 */
(function () {
  var DM = window.DM;
  function m(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
  // 和室（旅馆、本宅）：灰泥墙、榻榻米、深色木
  var WASHITSU = { wall: '#d8ccb0', wallTex: 'plaster', floor: '#b8ac80', floorTex: 'tatami', wood: '#4a3020', trim: '#2a1a10', ceil: '#3a2818', cloth: '#6a3a2a', wainscot: '#5a3a24',
    hemiSky: '#e0d0b8', hemiGround: '#3a2a1e', hemi: 0.72, sun: '#ffe0b8', sunI: 0.65, bg: '#0a0806', windowSky: '#c8d0dc' };
  // 板间 / 土间（厨房、小屋）
  var DOMA = m(WASHITSU, { wall: '#7a6a52', wallTex: 'planks_v', floor: '#5a5048', floorTex: 'stone', wainscot: '#4a3626', hemi: 0.6 });
  // 雪地户外
  var SNOW = { floor: '#e2e6ec', floorTex: 'snow', bg: '#a4acb8', fog: ['#aab2be', 16, 60], hemiSky: '#e4eaf2', hemiGround: '#8a909a', hemi: 0.85, sun: '#eef2fa', sunI: 0.55,
    wood: '#4a3a2e', stone: '#8a8680', rock: '#5a5a60', path: '#b8bcc4' };
  var SNOW_DUSK = m(SNOW, { bg: '#5a6278', fog: ['#5a6278', 14, 50], hemiSky: '#a8b0c8', hemi: 0.65, sun: '#ffd0a8', sunI: 0.4 });
  function trees(g, set, K, PR, n, z, spread, h) {
    for (var i = 0; i < n; i++) { var t = K.group(g, -spread / 2 + (i + 0.5) * spread / n + ((i * 37) % 7 - 3) * 0.15, 0, z - (i % 3) * 1.3); PR.B.tree(t, 2.2, h || 6.5, 2.2, set.P, { snow: true }); }
  }
  function mountains(g, set, K, PR, z) {
    [[-22, 18, 26], [0, 22, 32], [24, 16, 24]].forEach(function (q) { var mg = K.group(g, q[0], -0.5, z || -42); PR.B.mountain(mg, q[2], q[1], q[2], set.P, { color: '#6a7080', snow: true }); });
  }

  DM.SETS3D = {
    _default: {},
    black: { empty: true, bg: '#000' },
    white: { empty: true, bg: '#f4f2ee' },
    map: { empty: true, bg: '#0e141c' },

    // 标题：雪夜里的白蛾桥与村子
    title: { kind: 'outdoor', snow: true, P: m(SNOW, { bg: '#1a2232', fog: ['#1a2232', 14, 70], hemiSky: '#8a9ab8', hemiGround: '#1a1e28', hemi: 0.55, sun: '#b0c0e8', sunI: 0.5 }),
      titleCam: { y: 1.6, z: 9, look: [0, 3.5, -20] },
      extra: function (g, set, K, PR) {
        mountains(g, set, K, PR, -40);
        var br = K.group(g, 0, 2.2, -14); K.box(br, 16, 0.25, 1.6, K.mat({ color: '#4a3a2e', tex: 'planks_v' }), 0, 0, 0);
        [-8, 8].forEach(function (x) { K.box(br, 0.4, 3.0, 0.4, K.mat('#3a2e26'), x, 0, -0.7); K.box(br, 0.4, 3.0, 0.4, K.mat('#3a2e26'), x, 0, 0.7); });
        for (var i = 0; i < 5; i++) { var h = K.group(g, -10 + i * 5, 0, -22 - (i % 2) * 3); PR.B.house(h, 4, 2.6, 3.2, set.P, { wall: '#3a3030', roof: '#1e1a20', snow: true }); }
        trees(g, set, K, PR, 8, -8, 30, 7);
        var moth = K.sphere(g, 1.6, K.glow('#e8ecf4', 0.85), -12, 16, -50); moth.scale.set(1, 1, 0.2);
      } },

    tunnel: { kind: 'outdoor', snow: true, P: SNOW, W: 16, backdrop: { h: 9, color: '#5a5a60', tex: 'rock' },
      anchors3d: { portal: { type: 'portal', w: 4.2, h: 4.2, d: 1.2, z: -3.4 }, icicles: { type: 'icicles', place: 'floor', y: 4.0, w: 4.2, z: -2.7, noCollide: true, opts: { scale: 3 } }, avalanche: { type: 'mound', place: 'floor', x: 4.2, w: 1.6, h: 0.5, d: 1.2, z: -1.6 },
        bus_stop: { type: 'generic', w: 0.2, h: 2.0 }, road: { type: 'road', place: 'flat', w: 4.2, d: 8, z: 1.2, opts: { color: '#c8ccd4', tex: 'snow' } } },
      extra: function (g, set, K, PR) { mountains(g, set, K, PR, -30); trees(g, set, K, PR, 4, -2, 34, 6); } },

    bridge: { kind: 'outdoor', snow: true, ground: false, P: SNOW, W: 14, zb: -2.2, zf: 5,
      spawn: { x: 0, z: 3.4 },
      // 剧本：两根主索从对岸桥头石柱斜拉过来；桥面上每隔几步挂一盏小灯，二十几盏里只亮三四盏；
      // 锚碇上缠着新注连绳；桥头有灰色铁皮接线箱；铜铭牌锈成绿色「白蛾桥　昭和五十七年十月竣工」。
      anchors3d: { pillar: { type: 'generic', w: 0.5, h: 3.2, x: -1.8, z: 3.6 }, nameplate: { type: 'plate', place: 'floor', x: -1.8, z: 3.87, y: 1.4, w: 0.9, h: 0.2, label: '白蛾桥　昭和五十七年十月竣工', labelH: 0.055, labelColor: '#e8e4d0', opts: { color: '#5a7a60' } },
        shimenawa: { type: 'shimenawa', place: 'floor', x: -3.6, y: 0.62, z: 3.32, w: 1.6, noCollide: true }, anchor: { type: 'anchorBlock', x: -3.6, z: 2.6, w: 2.0, h: 0.9, d: 1.4 },
        main_cable: { type: 'none', place: 'floor', x: -1.8, y: 2.6, z: 1.0 }, deck: { type: 'none', place: 'flat', x: 0, z: -2 }, lamps: { type: 'none', place: 'floor', x: 1.5, y: 1.2, z: -1.0 },
        far_tunnel: { type: 'portal', place: 'far', x: 0, z: -34, w: 4, h: 4 }, junction_box: { type: 'cabinet', x: 2.6, z: 3.2, w: 0.5, h: 0.8, d: 0.3, opts: { color: '#7a7e86' } }, valley: { type: 'none', place: 'flat', x: 0.6, z: 1.8 } },
      variants: { cut: { anchors3d: null } },
      extra: function (g, set, K, PR, variant) {
        var cut = variant === 'cut', cab = K.mat('#2a2a30'), dm = K.mat({ color: '#5a4836', tex: 'planks_v', rx: 2, ry: 10 }), stn = K.mat({ color: '#6a6a70', tex: 'stone' });
        // 只能走在桥面与近岸上（cut：只能走到桥头）
        set.colliders.push({ x0: -30, x1: -1.4, z0: -40, z1: 2.9 }, { x0: 1.4, x1: 30, z0: -40, z1: 2.9 });
        if (cut) set.colliders.push({ x0: -2, x1: 2, z0: -40, z1: 2.0 });
        // 谷底与两岸山崖
        K.box(g, 80, 0.2, 80, K.mat({ color: '#e8ecf2', tex: 'snow', rx: 20, ry: 20 }), 0, -26, -10).castShadow = false;
        K.box(g, 40, 0.2, 12, K.mat({ color: '#e2e6ec', tex: 'snow', rx: 10, ry: 4 }), 0, -0.2, 9.0).castShadow = false;
        K.box(g, 40, 0.2, 14, K.mat({ color: '#e2e6ec', tex: 'snow', rx: 10, ry: 4 }), 0, -0.2, -39).castShadow = false;
        var cl = K.group(g, -11, -26, 2); PR.B.cliff(cl, 16, 26, 8, set.P, { color: '#5a5a62' });
        var cr = K.group(g, 11, -26, 2); PR.B.cliff(cr, 16, 26, 8, set.P, { color: '#5a5a62' });
        trees(g, set, K, PR, 6, -36, 30, 7); mountains(g, set, K, PR, -60);
        // 桥头石柱：近岸右侧一根（左侧那根是 pillar 锚点），对岸两根
        K.box(g, 0.5, 3.2, 0.5, stn, 1.8, 0, 3.6); K.box(g, 0.5, 3.2, 0.5, stn, -1.8, 0, -32.6); K.box(g, 0.5, 3.2, 0.5, stn, 1.8, 0, -32.6);
        function cable(x0, y0, z0, x1, y1, z1, sag) { // 用短段拼一条下垂的钢索
          var n = 24, prev = null;
          for (var i = 0; i <= n; i++) {
            var t = i / n, p = new THREE.Vector3(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * sag, z0 + (z1 - z0) * t);
            if (prev) { var mid = prev.clone().add(p).multiplyScalar(0.5), len = prev.distanceTo(p), sg = K.box(g, 0.09, 0.09, len, cab, mid.x, mid.y - 0.045, mid.z); sg.lookAt(p.x, p.y - 0.045, p.z); sg.castShadow = false; }
            prev = p;
          }
        }
        var THREE = window.THREE, lampOn = K.glow('#ffd890'), lampOff = K.mat('#4a4e5a');
        if (!cut) {
          // 完整的吊桥：桥面、扶手、两根主索、二十二盏小灯（亮着四盏）
          K.box(g, 3.2, 0.3, 35, dm, 0, -0.3, -14.5).castShadow = false;
          [-1.5, 1.5].forEach(function (x) { K.box(g, 0.05, 0.05, 35, cab, x, 1.1, -14.5).castShadow = false; for (var z = 3.0; z > -32; z -= 1.6) K.box(g, 0.04, 1.1, 0.04, cab, x, 0, z); });
          cable(-1.8, 3.2, 3.6, -1.8, 3.2, -32.6, 2.4); cable(1.8, 3.2, 3.6, 1.8, 3.2, -32.6, 2.4);
          var LIT = { 2: 1, 7: 1, 13: 1, 18: 1 };
          for (var l = 0; l < 22; l++) { var lz = 2.2 - l * 1.55, lx = l % 2 ? 1.5 : -1.5; K.box(g, 0.08, 0.12, 0.08, LIT[l] ? lampOn : lampOff, lx, 1.0, lz); }
        } else {
          // 主索在村侧锚碇处断开：断索软软地垂在雪地上；桥面整个翻下去，挂在对岸石柱上，垂进谷底
          K.box(g, 3.2, 0.3, 1.0, dm, 0, -0.3, 2.5).castShadow = false;
          for (var i2 = 0; i2 < 10; i2++) { var t2 = i2 / 9, c2 = K.box(g, 0.09, 0.09, 0.5, cab, -2.6 + t2 * 1.6 + Math.sin(t2 * 5) * 0.3, 0.02, 2.2 - t2 * 1.8); c2.rotation.y = Math.cos(t2 * 5) * 0.6; }
          var hd = K.group(g, 0, -0.1, -32.3); hd.rotation.x = -1.42;
          K.box(hd, 3.2, 0.3, 22, dm, 0, 0, 11).castShadow = false;
          [-1.5, 1.5].forEach(function (x) { K.box(hd, 0.05, 0.05, 22, cab, x, 1.1, 11); for (var k = 0; k < 7; k++) K.box(hd, 0.08, 0.12, 0.08, lampOff, x, 1.0, 1.5 + k * 3.1); });
          cable(-1.8, 3.2, -32.6, -1.6, -14, -30.8, 0.6); cable(1.8, 3.2, -32.6, 1.6, -14, -30.8, 0.6);
        }
      } },

    village_road: { kind: 'outdoor', snow: true, P: SNOW, W: 18, path: [3.6, 14, 0, 0],
      anchors3d: { inn_front: { type: 'house', place: 'floor', x: -6.4, z: -2.6, w: 5, h: 3.4, d: 3.6, opts: { wall: '#6a5a48', roof: '#2a2420', snow: true } },
        shed: { type: 'hut', x: -6.6, z: 1.4, w: 2.2, h: 2.0, d: 1.6 }, houses: { type: 'house', place: 'far', x: 0, z: -12, w: 9, h: 4 },
        road: { type: 'none', place: 'flat' }, nozzles: { type: 'nozzles', place: 'flat', x: 0, z: 2.8, w: 3, d: 0.4 }, yukawa: { type: 'yukawa', place: 'flat', x: 5.6, z: -0.4, w: 1.4, d: 4 },
        culvert: { type: 'stairsDown', place: 'flat', x: 4.6, z: 2.8, w: 1.2, d: 1.0 } },
      // past：1983 年。同样是雪天，但家家户户亮着灯，色调偏暖（回忆）
      variants: { past: { anchors3d: null, P: m(SNOW, { bg: '#8a8890', fog: ['#9a9098', 18, 66], hemiSky: '#f0e4d4', sun: '#ffe0b8', sunI: 0.7 }) } },
      extra: function (g, set, K, PR) { trees(g, set, K, PR, 5, -6, 32, 6); mountains(g, set, K, PR, -40); var h2 = K.group(g, 6.6, 0, -4.4); PR.B.house(h2, 4.2, 3, 3.2, set.P, { wall: '#5a4a40', roof: '#2a2420', snow: true }); } },

    inn_entrance: { P: m(DOMA, { wall: '#c8b89a', wallTex: 'plaster' }), W: 12,
      anchors3d: { doorway: { type: 'sliding', w: 2.0, h: 2.4 }, noren: { type: 'noren', y: 2.0, w: 1.8 }, step: { type: 'stairs', place: 'floor', w: 4, h: 0.3, d: 0.8, z: -1.4, noCollide: true },
        counter: { type: 'counter', w: 2.2 }, register: { type: 'blueprints', place: 'floor', y: 1.05, noCollide: true }, umbrella: { type: 'generic', w: 0.3, h: 0.9 } } },
    inn_hearth: { P: WASHITSU, W: 12, depthSpread: 3.6,
      anchors3d: { shoji: { type: 'sliding', w: 2.0, h: 2.4, side: 'L' }, irori: { type: 'irori', w: 1.8, d: 1.4, z: -0.2 }, jizai: { type: 'jizai', place: 'floor', x: 0, z: -0.2, y: 0.9, h: 3.3, noCollide: true, marker: [0, 1.6, 0] },
        kettle: { type: 'kettle', place: 'floor', x: 0, z: -0.2, y: 0.55, noCollide: true }, window: { h: 1.2, y: 1.2 }, tv: { type: 'tv' } } },
    inn_room: { P: WASHITSU, W: 11,
      anchors3d: { tokonoma: { type: 'tokonoma', w: 1.6, h: 2.2, d: 0.6 }, low_table: { type: 'lowtable', w: 1.4, h: 0.35, d: 0.8 }, futon: { type: 'futon', w: 2.0, d: 1.2 }, closet: { type: 'sliding', place: 'wall', w: 1.8, h: 2.2, y: 0 } } },
    inn_kitchen: { P: m(DOMA, { wall: '#b8a888', wallTex: 'plaster' }), W: 12,
      anchors3d: { shichirin_shelf: { type: 'shelf', w: 1.4, h: 1.2 }, medicine_box: { type: 'crate', place: 'wall', y: 1.5, w: 0.5, h: 0.3, d: 0.25 }, table: { type: 'table', w: 2.4, d: 1.0 } } },
    inn_bath: { P: { wall: '#a8885e', wallTex: 'planks_v', floor: '#8a8e90', floorTex: 'stone', wood: '#a8804a', ceil: '#4a3a2a', wainscot: '#7a7e80', hemi: 0.65, hemiSky: '#e0e8f0', bg: '#0a0c0e', windowSky: '#c8d0dc' }, W: 12,
      anchors3d: { tub: { type: 'tub', w: 3.6, d: 1.8, h: 0.6 }, washing_area: { type: 'none', place: 'flat' }, drain: { type: 'stairsDown', place: 'flat', w: 0.4, d: 0.4 }, tag_board: { type: 'tagboard' }, baskets: { type: 'baskets', w: 1.4, h: 1.0 } } },

    bathhouse: { kind: 'outdoor', snow: true, P: m(SNOW, { bg: '#8a96a8' }), W: 20,
      anchors3d: { men_hut: { type: 'hut', w: 3.2, h: 2.4, d: 2.4, z: -3.2 }, women_hut: { type: 'hut', w: 3.2, h: 2.4, d: 2.4, z: -3.2 },
        men_pool: { type: 'pond', w: 5, d: 2.6, z: 0, opts: { steam: true, color: '#5a8aa0' } }, women_pool: { type: 'pond', w: 5, d: 2.6, z: 0, opts: { steam: true, color: '#5a8aa0' } },
        rock_ledge: { type: 'rocks', w: 2.4, h: 0.6, z: -1.6 }, fence: { type: 'fence', w: 0.2, h: 2.2, d: 5, z: -1.0, opts: { snow: true } }, fence_gap: { type: 'none', place: 'floor', x: 0, z: 1.6 },
        men_path: { type: 'none', place: 'flat' }, women_path: { type: 'none', place: 'flat' }, yukawa: { type: 'yukawa', place: 'flat', x: 0, z: 3.4, w: 1.2, d: 1.0 } },
      extra: function (g, set, K, PR) { var f = K.group(g, 0, 0, -0.6); f.rotation.y = Math.PI / 2; PR.B.fence(f, 5.4, 2.2, 0.1, set.P, { snow: true }); trees(g, set, K, PR, 6, -6, 30, 6); } },

    kumagai_hut: { P: m(DOMA, { wall: '#6a5640', wallTex: 'planks_v', hemi: 0.55 }), W: 12,
      anchors3d: { rifle_rack: { type: 'ropes', y: 1.6, h: 0.6 }, stove: { type: 'stove', h: 1.0 }, stream: { type: 'none', place: 'flat' }, back_steps: { type: 'stairs', w: 1.0, h: 0.4, d: 0.6 } } },

    // 水车小屋（ch1 08:50 / ch1_i_body）：小屋在岔路尽头，水渠从旁边流过；「一人多高」的水车整个冻住、挂满冰柱，下半截冻在水槽的冰里。
    // 屋里地上嵌着石臼，木杠架在支点上，一头是木杵，另一头伸到墙边——墙那边是水车的轴，轴上有凸轮。杵悬在臼口上方一尺多。
    // 有马侧躺在唐臼旁的稻草上，头枕在臼口里；墙上有挂铁杵的铁架；下游水渠盖着一层薄冰。
    watermill: { kind: 'outdoor', snow: true, P: SNOW_DUSK, W: 18,
      anchors3d: { wheel: { type: 'wheel', w: 2.4, h: 2.4, d: 0.6, x: -0.9, z: -2.6, ry: Math.PI / 2, opts: { frozen: true } },
        axle: { type: 'none', place: 'floor', x: -0.4, y: 1.2, z: -2.6 },
        icicles: { type: 'icicles', place: 'floor', x: -1.25, y: 2.3, z: -2.6, w: 2.2, ry: Math.PI / 2, noCollide: true },
        sluice: { type: 'generic', w: 1.4, h: 0.9, d: 0.3, x: -0.9, z: -7.4 },
        channel: { type: 'none', place: 'flat', x: -0.9, z: 2.2 }, path: { type: 'none', place: 'flat', x: 4.2, z: 2.6 },
        door: { type: 'none', place: 'floor', x: 2.8, z: -1.0 },
        cam: { type: 'gears', place: 'floor', x: 0.25, z: -2.6, w: 0.5, h: 0.6, y: 0.9, ry: Math.PI / 2, noCollide: true },
        pestle: { type: 'none', place: 'floor', x: 2.4, y: 0.9, z: -2.7 }, mortar: { type: 'mortar', w: 0.8, x: 2.4, z: -2.7 },
        body: { type: 'body', place: 'flat', w: 1.6, x: 3.35, z: -2.6 }, iron_rack: { type: 'none', place: 'floor', x: 5.3, y: 1.3, z: -3.4 } },
      extra: function (g, set, K, PR) {
        var wd = K.mat({ color: '#5a4634', tex: 'wood' }), ice = K.mat({ color: '#b8d4e0', rough: 0.1, metal: 0.2 });
        // 小屋：正面敞开，便于看清屋内（剧本里莲司推开门进去）；地上铺稻草
        var h = K.group(g, 2.8, 0, -2.6); PR.B.shed(h, 5.6, 2.8, 3.4, set.P, { wall: '#5a4a3a', roof: '#2a2420', snow: true, floor: '#a8925a' });
        set.colliders.push({ x0: -0.05, x1: 0.05, z0: -4.3, z1: -0.9 }, { x0: 5.55, x1: 5.65, z0: -4.3, z1: -0.9 }, { x0: 0, x1: 5.6, z0: -4.4, z1: -4.2 });
        // 唐臼：支点、木杠（杵头一端在臼上，杠尾伸到墙边的凸轮下）、悬着的木杵
        K.box(g, 0.14, 0.95, 0.14, wd, 1.3, 0, -2.7);
        var bm = K.box(g, 2.4, 0.14, 0.16, wd, 1.25, 1.02, -2.7); bm.rotation.z = -0.06;
        K.box(g, 0.24, 0.85, 0.24, wd, 2.4, 0.75, -2.7);
        // 墙上的铁架和铁杵（敲冰用）
        K.box(g, 0.05, 0.05, 0.9, K.mat({ color: '#3a3a40', metal: 0.7 }), 5.5, 1.1, -3.4); K.box(g, 0.05, 0.05, 0.9, K.mat({ color: '#3a3a40', metal: 0.7 }), 5.5, 1.5, -3.4);
        var ir = K.box(g, 0.05, 0.05, 1.1, K.mat({ color: '#1e1e22', metal: 0.6 }), 5.48, 1.17, -3.4);
        // 水车下的水槽和水渠：冬天闸门留一道缝，冰底下的水还在流；下游盖着薄冰
        K.box(g, 1.3, 0.5, 2.8, K.mat({ color: '#5a4a3a', tex: 'planks_v' }), -0.9, -0.25, -2.6);
        K.box(g, 1.2, 0.04, 2.6, ice, -0.9, 0.0, -2.6);
        K.box(g, 1.2, 0.03, 14, ice, -0.9, -0.02, -1.0);
        [-1, 1].forEach(function (sd) { K.box(g, 0.18, 0.2, 14, K.mat({ color: '#dfe5ec', tex: 'snow' }), -0.9 + sd * 0.7, 0, -1.0); });
        set.colliders.push({ x0: -1.6, x1: -0.2, z0: -8, z1: 6 });
        trees(g, set, K, PR, 4, -8, 30, 6);
      } },

    shiramine_hall: { P: m(WASHITSU, { wall: '#c8b48c', hemi: 0.55 }), W: 14, H: 4.6,
      anchors3d: { stairs: { type: 'staircase', w: 1.6, h: 2.8, d: 2.8 }, portraits: { type: 'painting', y: 3.1, w: 3.2, h: 0.7 }, documents: { type: 'lowtable', w: 2.0, h: 0.35, d: 0.9 } } },
    shiramine_2f: { P: m(WASHITSU, { wall: '#d0c4a8' }), W: 11, H: 3.6,
      anchors3d: { windowsill: { type: 'none', place: 'wall', y: 1.0 }, closet: { type: 'sliding', place: 'wall', w: 1.8, h: 2.2, y: 0 }, desk: { type: 'lowtable', w: 1.4, h: 0.4, d: 0.7 } } },
    annex: { P: m(WASHITSU, { wall: '#b8aa8c', hemi: 0.42, sun: '#ffd0a0', sunI: 0.4 }), W: 11, H: 3.4,
      anchors3d: { door: { type: 'sliding', w: 1.6, h: 2.2 }, kotatsu: { type: 'kotatsu', w: 1.4, d: 1.4 }, lamp: { type: 'hanginglamp', place: 'ceil', z: -0.6 }, iron_frame: { type: 'generic', place: 'flat', w: 0.8, d: 0.3 },
        body: { type: 'body', place: 'flat', z: 0.8 }, flue: { type: 'tube', y: 1.4, w: 0.25, h: 1.0 }, tray: { type: 'teapot', place: 'floor', y: 0.02, noCollide: true } } },
    snow_garden: { kind: 'outdoor', snow: true, P: SNOW_DUSK, W: 16, backdrop: { h: 5.4, color: '#5a4a3c', tex: 'planks_v', top: '#2a2420' },
      anchors3d: { stone_lantern: { type: 'stoneLantern', w: 0.6, h: 1.4 }, annex_door: { type: 'sliding', place: 'floor', w: 1.4, h: 2.2, z: -3.6 }, path: { type: 'none', place: 'flat' },
        window2f: { type: 'window', place: 'floor', y: 3.4, z: -3.9, w: 1.4, h: 1.0, noCollide: true }, eave: { type: 'fence', place: 'floor', y: 2.6, z: -3.3, w: 3.6, h: 0.2, noCollide: true }, gap: { type: 'none', place: 'floor', z: -2.4 },
        vent: { type: 'generic', place: 'floor', y: 0.9, z: -3.8, w: 0.4, h: 0.3 }, gate: { type: 'gate', w: 2.2, h: 2.6 } },
      variants: { buried: { anchors3d: null, extra2: true } },
      extra: function (g, set, K, PR, variant) {
        var s = variant === 'buried';
        // 屋檐下的雪堆（buried：屋顶的雪滑落，把离屋与主屋之间的缝隙埋住）
        var mg = K.group(g, 1.6, 0, -2.2); PR.B.mound(mg, s ? 4.6 : 1.6, s ? 1.4 : 0.4, s ? 2.4 : 1.0, set.P, {});
      } },

    shrine: { kind: 'outdoor', snow: true, P: SNOW, W: 18,
      anchors3d: { torii: { type: 'torii', w: 3.6, h: 4.0, z: -3 }, shimenawa: { type: 'shimenawa', place: 'floor', y: 3.2, z: -2.9, w: 3.0, noCollide: true }, steps: { type: 'stairs', w: 3.2, h: 1.2, d: 3, z: -1 },
        onnazaka: { type: 'stairs', w: 2.0, h: 1.0, d: 2.4, x: 6.6, z: -2, ry: -0.5 }, lanterns: { type: 'stoneLantern', w: 0.6, h: 1.4 }, noticeboard: { type: 'board', place: 'floor', h: 1.0, y: 0.6 } },
      extra: function (g, set, K, PR) { trees(g, set, K, PR, 8, -5, 30, 8); var sh = K.group(g, 0, 1.2, -9); PR.B.shrineHall(sh, 6, 4, 3.6, set.P, { snow: true }); } },
    shrine_hall: { kind: 'outdoor', snow: true, P: SNOW_DUSK, W: 18,
      anchors3d: { hall: { type: 'shrineHall', w: 7, h: 4.6, d: 4, z: -4 }, bell_rope: { type: 'ropes', place: 'floor', y: 0.8, z: -1.9, w: 0.2, h: 1.8, noCollide: true }, offering_box: { type: 'offeringBox', w: 1.4, z: -1.2 },
        storeroom: { type: 'storehouse', w: 2.6, h: 3.0, d: 2.4 }, shamusho: { type: 'hut', w: 3, h: 2.6, d: 2.4 } },
      extra: function (g, set, K, PR) { trees(g, set, K, PR, 6, -9, 30, 8); var b = K.group(g, 0, 3.6, -2.0); PR.B.bell(b, 0.4, 0.4, 0.4, set.P); } },
    // 剧本（第四章）：舞台后侧一条两三步长、有顶的短廊通到面藏，廊下地面是干的；
    // 真壁仰躺在面藏的地板上；面藏墙上原本挂着两只白蛾面具，案发后只剩一只。
    kagura: { kind: 'outdoor', snow: true, P: SNOW_DUSK, W: 18,
      anchors3d: { stage: { type: 'stage', w: 6, h: 3.0, d: 3.6, x: -2.2, z: -3 }, eaves: { type: 'none', place: 'floor', x: -2.2, z: -1 }, snow_lanterns: { type: 'snowLanterns', w: 2 }, steps_top: { type: 'stairs', w: 2.4, h: 0.6, d: 1.2 },
        passage: { type: 'none', place: 'floor', x: 2.9, y: 1.0, z: -3 }, mask_store: { type: 'shed', x: 6.4, z: -2.8, w: 3.0, h: 2.8, d: 2.6, opts: { wall: '#e8e4d8', roof: '#3a3238', floor: '#7a6448', snow: true } },
        masks: { type: 'masks', place: 'floor', x: 6.4, y: 1.2, z: -3.95, w: 1.6, h: 0.6, noCollide: true, opts: { list: ['#f4f2ec', null, '#c8803a', '#f0e0d0'] } },
        body: { type: 'body', place: 'flat', x: 6.2, z: -2.6 } },
      extra: function (g, set, K, PR) {
        trees(g, set, K, PR, 6, -8, 32, 8);
        // 有顶的短廊（舞台右侧 → 面藏），廊下无雪
        var wd = K.mat({ color: '#5a4634', tex: 'planks_v' });
        K.box(g, 4.0, 0.08, 1.2, wd, 2.9, 0.4, -3.0); K.box(g, 4.2, 0.1, 1.5, K.mat({ color: '#2a2a30', tex: 'roof' }), 2.9, 2.3, -3.0); K.box(g, 4.2, 0.12, 1.4, K.mat({ color: '#eef2f6', tex: 'snow' }), 2.9, 2.4, -3.0);
        [[1.0, -3.55], [1.0, -2.45], [4.8, -3.55], [4.8, -2.45], [2.9, -3.55], [2.9, -2.45]].forEach(function (p2) { K.box(g, 0.1, 1.9, 0.1, wd, p2[0], 0.4, p2[1]); });
      } },
    snow_prison: { kind: 'cave', W: 11, H: 3.4, P: { wall: '#a8c0d0', floor: '#8aa0b0', floorTex: 'snow', rock: '#9ab4c4', hemi: 0.5, hemiSky: '#c8e0f0', hemiGround: '#2a3a48', bg: '#0a1218', fog: ['#0a1218', 8, 24] },
      anchors3d: { ice_walls: { type: 'none', place: 'wall' }, lattice: { type: 'lattice', w: 5.2, h: 2.6, z: -0.6 }, straw: { type: 'futon', place: 'flat', w: 2.6, d: 1.0, z: -2.4, opts: { blanket: '#b89a5a' } },
        lantern: { type: 'lantern', place: 'floor', y: 1.6, w: 0.3, h: 0.5, noCollide: true }, door: { type: 'door', place: 'floor', ry: -Math.PI / 2, x: 5.1, z: 0.5 } } },

    sabakiya: { P: m(WASHITSU, { wall: '#c0ae8a', hemi: 0.45, sun: '#ffb080', sunI: 0.35 }), W: 13, H: 4.6,
      anchors3d: { irori: { type: 'irori', w: 1.8, d: 1.8, z: 0 }, jizai: { type: 'jizai', place: 'floor', x: 0, z: 0, y: 0.9, h: 3.7, noCollide: true, marker: [0, 1.6, 0] }, elder_seat: { type: 'lowtable', w: 2.4, h: 0.45, d: 1.4, z: -2.6 },
        ring: { type: 'none', place: 'flat' }, record_chest: { type: 'wardrobe', h: 0.8, w: 1.2 }, tally_board: { type: 'board', y: 1.4, w: 1.2, h: 1.2 } } },

    okurimon: { kind: 'outdoor', snow: true, P: m(SNOW, { bg: '#7a8496', fog: ['#7a8496', 10, 44] }), W: 18,
      anchors3d: { gate: { type: 'torii', w: 4.2, h: 4.4, z: -3, opts: { color: '#3a3030' } }, stones: { type: 'graves', w: 1.4, h: 1.0 }, path: { type: 'none', place: 'flat' }, offerings: { type: 'offeringBox', w: 0.8, h: 0.4 }, signpost: { type: 'generic', w: 0.2, h: 1.8 } },
      extra: function (g, set, K, PR) { trees(g, set, K, PR, 8, -6, 34, 8); } },
    valley: { kind: 'outdoor', snow: true, ground: false, deck: [24, 7.4, 0.6, '#e2e6ec', 'snow', 0, 1.1], P: m(SNOW, { bg: '#b8c0cc', fog: ['#b8c0cc', 10, 60] }), W: 16,
      anchors3d: { ledge: { type: 'rocks', w: 3.6, h: 0.6, x: -5 }, path_end: { type: 'none', place: 'floor', x: -1, z: -1.8 }, chasm: { type: 'none', place: 'flat', x: 1.6, z: -2.2 }, trees: { type: 'tree', x: 6, z: -1.6, w: 2.4, h: 7 } },
      extra: function (g, set, K, PR) {
        // 雪葬谷：站在崖边，脚下是深谷，对岸是另一面雪崖
        set.colliders.push({ x0: -30, x1: 30, z0: -40, z1: -2.5 });
        var near = K.group(g, 0, -28, -4); PR.B.cliff(near, 26, 28, 3, set.P, { color: '#6a6a72' });
        K.box(g, 60, 0.2, 60, K.mat({ color: '#dfe4ea', tex: 'snow', rx: 20, ry: 20 }), 0, -28, -14).castShadow = false;
        var far = K.group(g, 0, -28, -22); PR.B.cliff(far, 40, 28, 4, set.P, { color: '#7a7a82' });
        K.box(g, 60, 0.3, 30, K.mat({ color: '#e2e6ec', tex: 'snow', rx: 20, ry: 10 }), 0, -0.3, -40).castShadow = false;
        trees(g, set, K, PR, 9, -27, 36, 8); mountains(g, set, K, PR, -62);
        // 崖边的积雪檐与几块岩石，让「边缘」看得出来
        for (var i = 0; i < 7; i++) { var r = K.group(g, -9 + i * 3, -0.2, -2.4); PR.B.rocks(r, 1.6, 0.4, 0.6, set.P); }
      } },
    charcoal_hut: { P: m(DOMA, { wall: '#4e4032', wallTex: 'planks_v', floor: '#4a3e32', floorTex: 'wood', hemi: 0.55 }), W: 12,
      anchors3d: { kiln: { type: 'kiln', w: 2.0, h: 1.8 }, iron_box: { type: 'crate', w: 0.6, h: 0.4 }, radio: { type: 'radio', place: 'floor', y: 0.78, noCollide: true, h: 0.3 }, brazier: { type: 'brazier', w: 0.7, h: 0.4 }, floorboard: { type: 'hatch', place: 'flat', w: 1.2, d: 0.6 },
        kamidana: { type: 'kamidana' }, bed: { w: 2.2, d: 1.2, opts: { blanket: '#6a5a4a' } } },
      variants: { past: { P: m(DOMA, { wall: '#6a5844', wallTex: 'planks_v', floor: '#5a4832', floorTex: 'wood', hemi: 0.7, sun: '#fff0d0', sunI: 0.9 }) } },
      extra: function (g, set, K, PR) { var t = K.group(g, -1.2, 0, -2.6); PR.B.table(t, 1.0, 0.78, 0.6, set.P); } },
    village_view: { kind: 'outdoor', snow: true, ground: false, deck: [24, 7, 0.6, '#e2e6ec', 'snow', 0, 1.3], P: m(SNOW_DUSK, { bg: '#2a3248', fog: ['#2a3248', 24, 110], hemi: 0.6 }), W: 16, zb: -1.6, zf: 4,
      anchors3d: { school: { type: 'house', place: 'far', x: -8, z: -30, y: -7, w: 5, h: 3, opts: { wall: '#5a4a3a', roof: '#2a2420', snow: true } }, watchtower: { type: 'watchtower', place: 'far', x: 1, z: -34, y: -7, w: 1.6, h: 7 },
        bridge: { type: 'none', place: 'far', x: 14, z: -38, y: -7 }, lights: { type: 'none', place: 'far', x: 0, z: -28, y: -7 }, valley: { type: 'none', place: 'flat', z: -1.0 } },
      // past：1983 年的雪夜，村里三十二盏灯全亮着
      // 基础：第五章搜查——雪天黄昏，山下只亮着十一盏灯，分校和驻在所的窗是黑的，吊桥已断、桥灯「早就不亮了」（ch5_i_lights）
      // spring：尾声「四月，雪化了」——吊桥修好、换上新灯泡（ch5_spring 里同样是 @bg village_view，用状态钩子区分）
      state: function (c) { return c.label === 'ch5_spring' ? 'spring' : null; },
      variants: { past: { anchors3d: null, P: m(SNOW_DUSK, { bg: '#2e3048', fog: ['#2e3048', 24, 110], hemi: 0.6, hemiSky: '#c8b8b0', sun: '#ffd0a0' }) },
        spring: { anchors3d: null, snow: false, deck: [24, 7, 0.6, '#5a5048', 'rock', 0, 1.3], P: m(SNOW, { bg: '#9aacc0', fog: ['#9aacc0', 30, 130], floor: '#4a4a34', floorTex: 'grass', hemi: 0.95, hemiSky: '#e8f0f8', sun: '#fff4e0', sunI: 1.0 }) } },
      extra: function (g, set, K, PR, variant) {
        // 炭烧小屋前的山崖：俯瞰下方的村子
        set.colliders.push({ x0: -30, x1: 30, z0: -40, z1: -1.6 });
        K.box(g, 90, 0.2, 60, K.mat({ color: set.P.floor, tex: set.P.floorTex, rx: 30, ry: 20 }), 0, -7.2, -36).castShadow = false;
        var cl = K.group(g, 0, -7, -3.2); PR.B.cliff(cl, 30, 7, 3, set.P, { color: '#5a5a62' });
        // 和 2D 原版一致：约四十户人家；1983 年亮着三十二盏灯，2003 年只剩十一盏（剧本线索「三十二盏灯」）
        var rnd = (function (a) { return function () { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; })(1983), houses = [];
        while (houses.length < 38) {
          var hx = -20 + rnd() * 40, hz = -21 - rnd() * 16;
          if (Math.abs(hx - 1) < 2.6 && hz < -31) continue;          // 给火见橹让位
          if (Math.abs(hx + 8) < 3.6 && Math.abs(hz + 30) < 2.6) continue; // 给分校让位
          if (houses.some(function (o) { return Math.abs(o[0] - hx) < 2.3 && Math.abs(o[1] - hz) < 2.0; })) continue;
          houses.push([hx, hz]);
        }
        var order = houses.map(function (_, i) { return i; });
        for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(rnd() * (k + 1)), t2 = order[k]; order[k] = order[j]; order[j] = t2; }
        var past = variant === 'past', spring = variant === 'spring', snowy = !spring;
        var lit = {}; if (!spring) order.slice(0, past ? 32 : 11).forEach(function (i) { lit[i] = 1; });
        houses.forEach(function (o, i) {
          var h = K.group(g, o[0], -7, o[1]); PR.B.house(h, 1.8, 1.3, 1.5, set.P, { wall: '#4a3e36', roof: '#2a2420', snow: snowy, dark: true });
          if (lit[i]) K.box(g, 0.32, 0.26, 0.05, K.glow('#ffc070'), o[0] + 0.36, -6.6, o[1] + 0.78);
        });
        if (spring) for (var q = 0; q < 26; q++) K.box(g, 1.2 + rnd() * 2, 0.04, 0.8 + rnd() * 1.4, K.mat(q % 3 ? '#5a6a3a' : '#6a7a44'), -20 + rnd() * 40, -7.08, -20 - rnd() * 18);
        // 分校：1983 年窗里有光；2003 年「分校的窗户，是黑的」
        if (past) K.box(g, 2.4, 0.5, 0.05, K.glow('#ffd080'), -8, -5.6, -28.45);
        // 雪葬谷上的吊桥：1983 年桥灯一串全亮；第五章时桥已断、桥灯不亮；四月修好、换了新灯泡
        var lamp = function (x, on) { K.sphere(g, on ? 0.12 : 0.08, on ? K.glow('#ffd890') : K.mat(spring ? '#c8ccd4' : '#3c4050'), x, -6.25, -37.6); };
        if (past || spring) {
          K.box(g, 6, 0.2, 0.8, K.mat(spring ? '#8a7254' : '#4a3a2e'), 14, -6.6, -38);
          for (var l = 0; l < 11; l++) lamp(11.2 + l * 0.56, past);
        } else {
          // 断桥：两头各剩一截，垂向谷底
          [[11.6, 1], [16.4, -1]].forEach(function (e) {
            var d2 = K.group(g, e[0] - e[1] * 0.6, -6.55, -38); d2.rotation.z = e[1] * -1.15; K.box(d2, 1.6, 0.16, 0.8, K.mat('#3a3028'), e[1] * 0.8, 0, 0);
            lamp(e[0] - e[1] * 0.4, false);
          });
        }
        trees(g, set, K, PR, 8, -44, 60, 8);
        mountains(g, set, K, PR, -70);
      } },

    clinic: { P: { wall: '#d8dcd8', wallTex: 'plaster', floor: '#7a7468', floorTex: 'wood', wood: '#6a5040', cloth: '#a8b8b8', ceil: '#3a3a38', hemi: 0.65, hemiSky: '#e8eef0', bg: '#0a0c0c', windowSky: '#c8d0dc' }, W: 11,
      anchors3d: { shelf: { opts: { items: 'jars' } }, records: { type: 'wardrobe', h: 1.6 }, bed: { w: 2.0, d: 1.0, opts: { blanket: '#d8e0e0' } }, safe: { type: 'safe', w: 0.8, h: 1.0 } } },
    store: { P: m(DOMA, { wall: '#a8987a', wallTex: 'plaster' }), W: 12,
      anchors3d: { cigarettes: { type: 'shelf', place: 'wall', y: 1.2, w: 1.2, h: 0.6 }, post_window: { type: 'window', h: 0.6, y: 1.2 }, counter: { type: 'counter', w: 3.0 }, phone: { type: 'phone' } } },
    community_hall: { P: { wall: '#a8a49a', wallTex: 'plaster', floor: '#6a6458', floorTex: 'wood', wood: '#5a4a3a', ceil: '#3a3834', hemi: 0.55, bg: '#0a0a0a', windowSky: '#b8c0cc' }, W: 12,
      anchors3d: { key_box: { type: 'board', y: 1.4, w: 0.6, h: 0.6 }, console: { type: 'console', w: 2.4 }, mic: { type: 'mic', place: 'floor', y: 0.82, noCollide: true }, log_book: { type: 'blueprints', place: 'floor', y: 0.82, noCollide: true }, timer_deck: { type: 'radio', place: 'floor', y: 0.82, noCollide: true, h: 0.3 } } },
    watchtower: { kind: 'outdoor', snow: true, P: SNOW, W: 16,
      anchors3d: { tower: { type: 'watchtower', w: 2.4, h: 9, d: 2.4, z: -2.6 }, ladder: { type: 'ladder', w: 0.5, h: 7.2, z: -1.3, noCollide: true }, bell: { type: 'none', place: 'floor', x: 0, y: 7.6, z: -2.6 },
        hall_roof: { type: 'house', place: 'floor', x: -5.4, z: -2.6, w: 4.2, h: 2.8, d: 3.2, opts: { wall: '#7a7060', roof: '#2a2a30', snow: true } }, plaque: { type: 'plate', place: 'floor', y: 1.0, w: 0.6, h: 0.3, x: 1.8, z: -1.0 } },
      variants: { past: { anchors3d: null, P: m(SNOW, { bg: '#8a8890', fog: ['#9a9098', 18, 66], hemiSky: '#f0e4d4', sun: '#ffe0b8', sunI: 0.7 }) } },
      extra: function (g, set, K, PR) { trees(g, set, K, PR, 5, -7, 30, 7); } },
    school: { P: { wall: '#b8a888', wallTex: 'planks_v', floor: '#6a5a46', floorTex: 'wood', wood: '#5a4634', ceil: '#3a3028', hemi: 0.55, bg: '#0a0806', windowSky: '#c8d0dc' }, W: 12,
      anchors3d: { songbook: { type: 'blueprints', place: 'floor', x: -3.0, y: 1.0, z: -2.6, noCollide: true }, desks: { type: 'desks', w: 5, d: 2.4 } } },
    jizo: { kind: 'outdoor', snow: true, P: SNOW_DUSK, W: 16,
      anchors3d: { hall: { type: 'shrineHall', w: 3.6, h: 3.2, d: 2.6, z: -4 }, jizo_row: { type: 'jizoRow', w: 6, h: 0.8, z: -1.8 }, nameless_jizo: { type: 'jizoRow', w: 0.6, z: -1.8, opts: { single: true } }, offerings: { type: 'offeringBox', w: 0.8, h: 0.4 } },
      extra: function (g, set, K, PR) { trees(g, set, K, PR, 6, -7, 30, 7); } },
    cemetery: { kind: 'outdoor', snow: true, P: m(SNOW, { bg: '#8a92a0', fog: ['#8a92a0', 12, 50] }), W: 16,
      anchors3d: { gonzo_grave: { type: 'grave', w: 1.0 }, fuyuki_grave: { type: 'grave', w: 1.0 }, shiramine_grave: { type: 'grave', w: 1.8, h: 1.8, opts: { color: '#5a5a5e' } }, graves: { type: 'graves', w: 2.6 }, path: { type: 'none', place: 'flat' } },
      extra: function (g, set, K, PR) { trees(g, set, K, PR, 6, -6, 30, 7); } },
    fuyuki_house: { P: m(DOMA, { wall: '#6a5844', wallTex: 'planks_v', floor: '#5a4e42', floorTex: 'wood', hemi: 0.5, sun: '#c8d0e0', sunI: 0.45 }), W: 11,
      anchors3d: { hearth: { type: 'irori', w: 1.6, d: 1.2 }, pillar: { type: 'generic', w: 0.3, h: 3.6, d: 0.3 } },
      variants: { past: { P: m(WASHITSU, { wall: '#b8a888', hemi: 0.7, sun: '#fff0d0', sunI: 0.9 }) } } },
    police_box: { P: { wall: '#a8a498', wallTex: 'plaster', floor: '#5a564e', floorTex: 'stone', wood: '#5a4a3a', ceil: '#3a3834', hemi: 0.55, bg: '#0a0a0a', windowSky: '#b8c0cc' }, W: 11,
      anchors3d: { radio: { type: 'radio', place: 'wall', y: 1.2, h: 0.4 }, notepad: { type: 'blueprints', place: 'floor', y: 0.82, noCollide: true }, ashtray: { type: 'blueprints', place: 'floor', y: 0.82, noCollide: true }, locker: { type: 'locker' }, coat_hook: { type: 'ropes' } } }
  };
  // 变体：未写 anchors3d 的变体沿用原场景的修正
  Object.keys(DM.SETS3D).forEach(function (k) {
    var s = DM.SETS3D[k];
    if (s.variants) Object.keys(s.variants).forEach(function (v) { if (s.variants[v].anchors3d === null) delete s.variants[v].anchors3d; });
  });
  // 变体里只改个别锚点：在原场景修正的基础上覆盖
  function vary(id, v, patch) {
    var src = DM.SETS3D[id].anchors3d || {}, a = {}, k; for (k in src) a[k] = src[k];
    for (k in patch) a[k] = patch[k] === null ? undefined : m(src[k] || {}, patch[k]);
    DM.SETS3D[id].variants[v].anchors3d = a;
  }
  // 白蛾桥 cut：注连绳被割成两截搭在锚碇上、垂饰贴在雪地上
  vary('bridge', 'cut', { shimenawa: { y: 0.02, z: 3.6, w: 2.2 } });
})();

/* 「移动」时打开的村子沙盘：每个区域放一个小模型（雪地） */
(function () {
  var DM = window.DM;
  DM.MAP3D = {
    snow: true,
    palette: { sea: '#2a3a4c', land: '#d8dee6', landTex: 'snow', cliff: '#6a6a70', bg: '#0e141c' },
    models: { bridge: 'bridge', road: 'house', inn: 'mansion', mill: 'wheel', bathhouse: 'hut', kumagai: 'hut', clinic: 'house', police: 'house', store: 'house',
      sabakiya: 'shrine', hall: 'house', watchtower: 'tower', shrine: 'torii', shiramine: 'mansion', fuyuki: 'hut', cemetery: 'trees', jizo: 'shrine', school: 'house', okurimon: 'torii', charcoal: 'hut' }
  };
})();
