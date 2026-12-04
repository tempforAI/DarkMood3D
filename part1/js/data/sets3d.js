/* 第一部 3D 场景配置：每个场所的尺寸、配色、户外/室内/洞窟，以及个别锚点的摆放修正。
 * 锚点（调查点）本身来自 locations.js（与 2D 原版一致），这里只决定它们在 3D 空间里长什么样、放在哪。
 * 字段：kind indoor|outdoor|cave；W 宽；H 高；zb/zf 后墙/前墙 z；P 调色板；anchors3d 锚点修正；variants 背景变体；extra 额外造型
 */
(function () {
  var DM = window.DM;
  var MANSION = { wall: '#4a2a36', wallTex: 'wallpaper', floor: '#4a3020', floorTex: 'wood', wood: '#5a3a26', cloth: '#6a1a2a', carpet: '#6a1a24', ceil: '#1e1418', trim: '#2a1810',
    hemiSky: '#c8b0a8', hemiGround: '#2a1a1e', hemi: 0.5, sun: '#ffd8b0', sunI: 0.55, bg: '#060406' };
  var TOWER = { wall: '#5a5660', wallTex: 'stone', floor: '#4a4448', floorTex: 'stone', wood: '#4a3424', ceil: '#2a262c', stone: '#6a6670',
    hemiSky: '#b0b0c8', hemiGround: '#20202a', hemi: 0.5, sun: '#d0d8f0', sunI: 0.5, bg: '#05050a' };
  function m(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
  var night = '#0c1220';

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
    boathouse: { P: { wall: '#4a3a2a', wallTex: 'planks_v', floor: '#3a3a3e', floorTex: 'stone', wood: '#5a4030', ceil: '#1a1410', hemi: 0.45 }, W: 11,
      anchors3d: { rowboat: { type: 'boat', w: 3.6, h: 0.9, d: 1.4 }, workbench: { type: 'desk', w: 2.2 }, kerosene: { type: 'can', w: 0.4, h: 0.5 }, tide_table: { type: 'board', w: 0.8, h: 0.8, y: 1.3 } },
      extra: function (g, set, K, PR) { var L = K.group(g, 0, set.H, -1); PR.B.hanginglamp(L, 0.3, 1, 0.3, set.P, { flicker: true }); } },

    hall: { P: m(MANSION, { wall: '#3e2230' }), W: 16, H: 6.4, stageZ: 2.4, depthSpread: 3.6,
      anchors3d: { staircase: { w: 4, h: 3.4, d: 4.2, x: 0, z: -2.0 }, chandelier: { z: 1.0 }, carpet: { w: 3, d: 6.5, z: 2.6 }, crow_statue: { h: 2.2, w: 0.9 }, clock: { h: 2.4 } } },
    dining: { P: MANSION, W: 13, anchors3d: { table: { w: 5.2, d: 1.6, opts: { cloth: '#e8e0d0' } }, candelabra: { type: 'candle', y: 0.78, noCollide: true, h: 0.6 }, screen: { y: 1.4, h: 1.4, w: 1.8 }, painting: { y: 2.2 } } },
    lounge: { P: m(MANSION, { wall: '#2e3a3e', cloth: '#2a4a4a', sofa: '#3a2430' }), W: 13, anchors3d: { card_table: { type: 'table', h: 0.75, w: 1.4, d: 1.0, opts: { cloth: '#1e4a2e' } }, phone: { type: 'phone', place: 'floor', y: 0 } } },
    kitchen: { P: m(MANSION, { wall: '#d8d0c0', wallTex: 'plaster', floor: '#6a6460', floorTex: 'stone', wood: '#6a4a30', ceil: '#3a3430' }), W: 12,
      anchors3d: { cellar_door: { type: 'door', h: 2.3 }, table: { type: 'table', w: 2.4, d: 1.0 } } },
    music: { P: m(MANSION, { wall: '#2a2a40', cloth: '#3a2a5a' }), W: 12, anchors3d: { stand: { type: 'easel', h: 1.3 }, cassette: { type: 'radio', w: 0.6, h: 0.3, y: 0.78 }, records: { type: 'shelf' } },
      extra: function (g, set, K, PR) { var t = K.group(g, 3.2, 0, -2.6); PR.B.table(t, 1.2, 0.78, 0.6, set.P); } },
    cellar: { P: { wall: '#4a4440', wallTex: 'brick', floor: '#3a3634', floorTex: 'stone', wood: '#4a3020', ceil: '#1a1816', hemi: 0.38, hemiSky: '#a09080' }, W: 12, H: 3.6,
      anchors3d: { west_stair: { type: 'door', place: 'wall', w: 1.6, h: 2.2, y: 0, opts: { color: '#2a2220' } }, east_stair: { type: 'door', place: 'wall', w: 1.6, h: 2.2, y: 0, opts: { color: '#2a2220' } },
        // 剧本：铜牌挂在门上方约 2.4 米处，「东楼梯」那块略宽
        west_plate: { type: 'plate', y: 2.3, w: 0.86, h: 0.26, label: '西楼梯', labelH: 0.16 }, east_plate: { type: 'plate', y: 2.3, w: 0.98, h: 0.26, label: '东楼梯', labelH: 0.16 },
        lantern: { type: 'hanginglamp', place: 'ceil', z: -1.4 }, floor: { type: 'none', place: 'flat' }, wine_rack: { w: 4.2, h: 2.3 } },
      variants: { swapped: { anchors3d: null } } },
    east_corridor: { P: MANSION, W: 15, zb: -1.6, zf: 4, stageZ: 1.2, depthSpread: 0.6, anchors3d: { floor: { type: 'carpet', place: 'flat', w: 13, d: 1.4, z: 1.3 }, window: { side: 'L', z: 1.2 } } },
    west_corridor: { P: MANSION, W: 15, zb: -1.6, zf: 4, stageZ: 1.2, depthSpread: 0.6, anchors3d: { floor: { type: 'carpet', place: 'flat', w: 13, d: 1.4, z: 1.3 }, window: { side: 'R', z: 1.2 } } },
    east_room: { P: m(MANSION, { wall: '#3a3040' }), W: 11, anchors3d: { desk: { type: 'desk' }, bed: { w: 2.3, d: 1.6 } }, variants: { burnt: { P: m(MANSION, { hemi: 0.35 }) } } },
    west_room: { P: m(MANSION, { wall: '#3a3040' }), W: 11, anchors3d: { desk: { type: 'desk' }, bed: { w: 2.3, d: 1.6 } } },
    infirmary: { P: m(MANSION, { wall: '#d0d4d0', wallTex: 'plaster', cloth: '#7a9a9a', floor: '#6a6a66', floorTex: 'stone' }), W: 11, anchors3d: { shelf: { items: 'jars', opts: { items: 'jars' } }, bed: { w: 2.2, d: 1.2, opts: { blanket: '#b0c4c4' } } } },
    service_nook: { P: m(MANSION, { wall: '#5a5048', wallTex: 'plaster' }), W: 8, anchors3d: { corner: { type: 'none', place: 'floor' }, teapot: { type: 'teapot', place: 'floor', y: 0.78 } },
      extra: function (g, set, K, PR) { var t = K.group(g, 1.0, 0, -3.3); PR.B.table(t, 1.0, 0.78, 0.6, set.P); } },

    courtyard: { kind: 'outdoor', P: { floor: '#3a4a34', floorTex: 'grass', bg: night, fog: ['#141c28', 16, 60], hemiSky: '#8a9ab8', hemi: 0.6, sun: '#b0c0e0', sunI: 0.6 }, W: 18, path: [2.4, 12, 0, 0],
      backdrop: { h: 9, color: '#3a3238', tex: 'brick', top: '#1a161c', windows: 7 },
      anchors3d: { tower: { type: 'tower', place: 'far', x: 0.4, z: -14, w: 3.6, h: 18 }, clock_face: { type: 'clockface', place: 'far', x: 0.4, z: -12.15, y: 13.6, w: 1.6 }, study_window: { type: 'window', place: 'far', x: 0.4, z: -12.15, y: 9.5, w: 0.8, h: 0.9 },
        cable: { skip: true }, fountain: { type: 'fountain' }, greenhouse: { opts: { broken: true } }, bench: { type: 'bench' } },
      variants: { past: { anchors3d: null, P: { floor: '#4a6a3a', floorTex: 'grass', bg: '#2a3a50', fog: ['#4a5a70', 20, 70], hemiSky: '#c8d0e0', hemi: 0.9, sun: '#fff0d0', sunI: 1.0 } } },
      extra: function (g, set, K) { var c = K.cyl(g, 0.025, 0.025, 40, K.mat('#1a1a1e'), 0, 0, 0); c.rotation.z = 1.25; c.position.set(-14, 22, -13); } },

    tower_stairs: { P: TOWER, W: 10, H: 6, anchors3d: { spiral: { w: 3.2, h: 5.6, d: 3.2, z: -1.6 }, shaft_hatch: { type: 'hatch', place: 'flat', w: 0.9, d: 0.9 }, weights: { type: 'weights', y: 0.4 } } },
    library: { P: m(TOWER, { wall: '#4a3a30', wallTex: 'wood', floor: '#3a2a20', floorTex: 'wood' }), W: 11, anchors3d: { shelves: { type: 'shelf', w: 3.6, h: 2.6 }, blueprints: { type: 'blueprints', place: 'floor', y: 0.82, noCollide: true }, bridge_door: { type: 'door' } } },
    study: { P: m(TOWER, { wall: '#3a2e2a', wallTex: 'wood', floor: '#3a2a20', floorTex: 'wood', cloth: '#4a2a2a' }), W: 11,
      anchors3d: { bolt: { type: 'none', place: 'wall', y: 1.0 }, trapdoor: { type: 'trapdoor', place: 'ceil', z: -1.6 }, lamp: { type: 'lamp', place: 'floor', y: 0.8, noCollide: true }, birdcage: { type: 'birdcage', y: 0.8, noCollide: true }, hatch: { type: 'hatch', place: 'flat' }, body: { type: 'body', place: 'flat', z: 0.4 } } },
    clockroom: { P: m(TOWER, { wall: '#3a3438', hemi: 0.4 }), W: 12, H: 6, anchors3d: { gears: { w: 5.2, h: 3.6, y: 0.6 }, bells: { type: 'bells', place: 'ceil', w: 2.6, h: 1.6, z: -2.4 }, drum: { type: 'drum', w: 2.0 }, floor_hatch: { type: 'hatch', place: 'flat' }, balcony_door: { type: 'door' } } },
    balcony: { kind: 'outdoor', ground: false, deck: [10, 5, 0.4, '#5a5660', 'stone', 0, 0.8], water: { y: -40, color: '#1a2a3a' }, W: 10, zb: -1.6, zf: 3.2, stageZ: 0.5,
      P: { floor: '#5a5660', bg: '#1a2030', fog: ['#2a3040', 14, 90], hemiSky: '#a0a8c0', hemi: 0.7, sun: '#c0c8e0', sunI: 0.7 },
      anchors3d: { view: { type: 'island', place: 'far', z: -60, x: 0, w: 40, h: 20, y: -40 }, railing: { type: 'railing', place: 'floor', w: 10, x: 0, z: -1.6, noCollide: false }, ring: { type: 'ring', place: 'floor', x: 4.4, z: -1.2, y: 0.6 }, cable: { skip: true }, door: { type: 'door', x: -4.9, z: 1.0, ry: Math.PI / 2 } },
      variants: { past: { anchors3d: null, P: { floor: '#6a6460', bg: '#3a4a60', fog: ['#5a6a80', 16, 90], hemi: 0.9, sun: '#ffe8c0', sunI: 1.0 } } },
      extra: function (g, set, K, PR, variant) {
        var wall = K.box(g, 10, 6, 0.6, K.mat({ color: '#4a4650', tex: 'stone', rx: 4, ry: 2 }), 0, 0, 3.5);
        var c = K.cyl(g, 0.03, 0.03, 40, K.mat('#1a1a1e'), 0, 0, 0); c.rotation.z = -1.3; c.position.set(-16, -6, -6);
        if (variant === 'past') { var r = set.anchors.railing; if (r) r.group.traverse(function (o) { if (o.isMesh) o.material = K.mat('#6a4a30'); }); }
      } },

    cells: { P: m(TOWER, { wall: '#3a3634', wallTex: 'brick', floor: '#2a2826', hemi: 0.35 }), W: 13, H: 3.8,
      anchors3d: { cell1: { type: 'cage', w: 3.4, h: 2.8, d: 1.8 }, cell2: { type: 'cage', w: 3.4, h: 2.8, d: 1.8 }, cell3: { type: 'cage', w: 3.4, h: 2.8, d: 1.8 }, lamp: { type: 'hanginglamp', place: 'ceil', z: -0.4, opts: { flicker: true } } } },

    shrine: { kind: 'outdoor', P: { floor: '#5a5650', floorTex: 'sand', bg: '#141a24', fog: ['#1a2030', 14, 50], hemi: 0.6 }, W: 18,
      backdrop: { h: 8, color: '#1e3424', tex: 'grass' },
      anchors3d: { torii: { type: 'torii', w: 3.4, h: 3.6 }, hall: { type: 'shrineHall', w: 6, h: 4.4, d: 3.6 }, storehouse: { type: 'storehouse', w: 2.6, h: 3.4, d: 2.4 }, steps: { type: 'stairs', w: 3, h: 0.6, d: 1.6 }, pond: { type: 'pond', w: 3, d: 1.6 }, cable_anchor: { type: 'generic', w: 0.8, h: 1.0 } },
      extra: function (g, set, K, PR) { for (var i = 0; i < 6; i++) { var t = K.group(g, -8 + i * 3.2, 0, -5.2 - (i % 2)); PR.B.tree(t, 2, 6, 2, set.P); } } },
    beach: { kind: 'outdoor', P: { floor: '#8a7e66', floorTex: 'sand', bg: '#28303c', fog: ['#303844', 12, 50], hemi: 0.7 }, W: 18, water: { y: -0.15, color: '#1a3040', z: -66 },
      anchors3d: { sea: { skip: true }, waterline: { skip: true }, cliff: { type: 'cliff', place: 'floor', x: 7, z: -2, w: 6, h: 9, d: 4 }, tower_top: { type: 'tower', place: 'far', x: 8, z: -8, w: 2.2, h: 6, y: 9 }, stairs_down: { type: 'stairs', place: 'floor', x: -7.6, z: 0, w: 1.8, h: 1.4, d: 2.6, ry: Math.PI / 2 },
        footprints: { skip: true }, rocks: { type: 'rocks' } },
      variants: { tracks: { anchors3d: { sea: { skip: true }, waterline: { skip: true }, cliff: { type: 'cliff', place: 'floor', x: 7, z: -2, w: 6, h: 9, d: 4 }, tower_top: { type: 'tower', place: 'far', x: 8, z: -8, w: 2.2, h: 6, y: 9 }, stairs_down: { type: 'stairs', place: 'floor', x: -7.6, z: 0, w: 1.8, h: 1.4, d: 2.6, ry: Math.PI / 2 },
        footprints: { type: 'footprints', place: 'flat', w: 7, d: 1, x: -2, z: 0.8, ry: 0.15, opts: { cane: true, color: '#6a5e46' } }, rocks: { type: 'rocks' } } } } },
    seacave: { kind: 'cave', W: 12, H: 4.4, P: { hemi: 0.35 },
      anchors3d: { pool: { type: 'water', place: 'flat', w: 4, d: 2, opts: { color: '#14303a' } }, ledge: { type: 'rocks', w: 3.2, h: 0.7 }, blanket: { type: 'futon', place: 'flat', w: 1.6, d: 0.8, y: 0.7 }, passage: { type: 'portal', w: 1.6, h: 2.6, ry: -Math.PI / 2, x: 5.4, z: -1 }, entrance: { type: 'none', place: 'wall' } },
      extra: function (g, set, K) { var gl = K.box(g, 3, 2.2, 0.1, K.glow('#7890a8', 0.7), 0, 1.6, set.zb + 0.25); var L = new window.THREE.PointLight('#8aa0c0', 1.4, 10, 1.6); L.position.set(0, 2.2, set.zb + 1); g.add(L); } },
    hut: { P: { wall: '#4a3a2c', wallTex: 'planks_v', floor: '#3a2e24', floorTex: 'wood', wood: '#5a4232', cloth: '#5a4a3a', ceil: '#1a1410', hemi: 0.4 }, W: 10,
      anchors3d: { photo: { type: 'photo', y: 1.5 }, box: { type: 'crate' }, bed: { w: 2.2, d: 1.2, opts: { blanket: '#6a5a4a' } }, stove: { type: 'stove', h: 1.8 } },
      variants: { past: { P: { wall: '#6a5a44', wallTex: 'planks_v', floor: '#5a4632', floorTex: 'wood', wood: '#7a5a3a', cloth: '#8a6a4a', hemi: 0.7, sun: '#fff0d0', sunI: 0.9 } } } }
  };
  // 变体：未写 anchors3d 的变体沿用原场景的修正
  Object.keys(DM.SETS3D).forEach(function (k) {
    var s = DM.SETS3D[k];
    if (s.variants) Object.keys(s.variants).forEach(function (v) { if (s.variants[v].anchors3d === null) delete s.variants[v].anchors3d; });
  });
  // 地下酒窖「铜牌被互换」
  DM.SETS3D.cellar.variants.swapped.anchors3d = (function () {
    var a = {}, src = DM.SETS3D.cellar.anchors3d, k; for (k in src) a[k] = src[k];
    a.west_plate = m(src.west_plate, { label: '东楼梯', w: src.east_plate.w }); a.east_plate = m(src.east_plate, { label: '西楼梯', w: src.west_plate.w });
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
