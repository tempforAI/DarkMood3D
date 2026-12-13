/* 审判厅：hall = 石造圆厅 + 环形证言台（第一部）；irori = 围炉而坐的榻榻米大厅（第二部）。
 * withSeats=true 时按 DM.GAME.seats 摆好人物；已死亡 / 被关押的人，证言台上立一块遗像牌。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3, C3 = DM.Char3D, PR = DM.Props3D;
  var H = DM.Hall3D = {};
  var GM = DM.GAME;

  // 判官 / 白蛾：原作里只通过广播喇叭说话，从不在场。3D 版不让它以实体坐在厅里，
  // 只在它说话时以半透明的红色幻影浮现（对应 2D 版「红色光晕 + 立绘」的演出）。
  H.ghost = function (actor, on) {
    actor.root.traverse(function (o) {
      if (!o.isMesh && !o.isSprite) return;
      if (on) {
        if (o.userData.solidMat) return;
        o.userData.solidMat = o.material;
        var m = o.material.clone(); m.transparent = true; m.opacity = 0.5; m.depthWrite = false;
        if (m.color) m.color.lerp(new THREE.Color('#ff3048'), 0.45);
        if (m.emissive) { m.emissive.set('#5a0010'); }
        o.material = m; o.castShadow = false;
      } else if (o.userData.solidMat) { o.material.dispose(); o.material = o.userData.solidMat; delete o.userData.solidMat; o.castShadow = true; }
    });
  };

  // 遗像牌：脸 + 红叉（死亡）或铁栏（被关押）
  function standee(id, fate) {
    var c = document.createElement('canvas'); c.width = 96; c.height = 128;
    var g = c.getContext('2d');
    g.fillStyle = '#1a1418'; g.fillRect(0, 0, 96, 128);
    g.fillStyle = '#3a2a2a'; g.fillRect(4, 4, 88, 88);
    var f = C3.faceCanvas(id, 'normal', false, false);
    g.imageSmoothingEnabled = false;
    g.filter = 'grayscale(1)';
    g.drawImage(f, 8, 8, 80, 80);
    g.filter = 'none';
    if (fate === '死亡') { g.strokeStyle = '#d01828'; g.lineWidth = 8; g.beginPath(); g.moveTo(10, 10); g.lineTo(86, 86); g.moveTo(86, 10); g.lineTo(10, 86); g.stroke(); }
    else if (fate === '？？？') { g.fillStyle = 'rgba(0,0,0,0.7)'; g.fillRect(8, 8, 80, 80); g.fillStyle = '#e8e0d0'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('?', 48, 64); }
    else { g.fillStyle = '#202024'; for (var i = 0; i < 6; i++) g.fillRect(12 + i * 14, 6, 5, 84); }
    g.fillStyle = '#e8e0d0'; g.font = 'bold 18px ' + K.FONT; g.textAlign = 'center';
    var nm = (DM.CHARS[id] && DM.CHARS[id].name) || id;
    g.fillText(nm.replace(/\s.*/, '').slice(0, 4), 48, 108);
    g.fillStyle = fate === '死亡' ? '#e04050' : '#a0a8c0'; g.font = '12px ' + K.FONT; g.fillText(fate, 48, 124);
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    if (K.voxel()) { t.magFilter = THREE.NearestFilter; }
    var m = new THREE.MeshBasicMaterial({ map: t }); m._own = true;
    var mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.64), m);
    return mesh;
  }
  H.standee = standee;

  function chIdx() { return Math.max(0, GM.chapters.indexOf(DM.State.s && DM.State.s.chapter)); }
  function seatList() { return (GM.seats || []).slice(); }

  // ---------- 石造圆厅 ----------
  H.hall = function (withSeats) {
    var g = new THREE.Group(), RAD = 10.5, RING = 4.4;
    var stone = K.mat({ color: '#6a6470', tex: 'stone', rx: 8, ry: 3 }), dark = K.mat({ color: '#2a2630', tex: 'stone', rx: 6, ry: 6 });
    // 剧本：证言台下是老旧的木地板（缝里渗着煤油），只有正中央是一块刻着乌鸦的圆形石板
    var fl = K.cyl(g, RAD, RAD, 0.2, K.mat({ color: '#4a3424', tex: 'wood', rx: 10, ry: 10 }), 0, -0.2, 0, K.voxel() ? 24 : 48); fl.castShadow = false;
    var wall = new THREE.Mesh(new THREE.CylinderGeometry(RAD, RAD, 9, K.voxel() ? 24 : 48, 1, true), K.mat({ color: '#4e4856', tex: 'brick', rx: 14, ry: 4, side: 'back' }));
    wall.position.y = 4.5; wall.receiveShadow = true; g.add(wall);
    var ceil = K.cyl(g, RAD, RAD, 0.2, K.mat('#141018'), 0, 9, 0, 24); ceil.castShadow = false;
    // 中心的圆形石板，刻着展翅的乌鸦
    K.cyl(g, 1.3, 1.3, 0.04, K.mat({ color: '#7a7480', tex: 'stone', rx: 2, ry: 2 }), 0, 0, 0, 32);
    var cv = K.mat('#0e0c10'), crow = K.sphere(g, 0.2, cv, 0, 0.04, 0.05); crow.scale.set(0.18, 0.01, 0.32);
    K.sphere(g, 0.1, cv, 0, 0.04, -0.32).scale.set(0.1, 0.005, 0.1);
    [-1, 1].forEach(function (s) { var wg = K.box(g, 0.75, 0.004, 0.16, cv, s * 0.42, 0.04, 0.0); wg.rotation.y = s * 0.35; var tf = K.box(g, 0.08, 0.004, 0.3, cv, s * 0.06, 0.04, 0.45); tf.rotation.y = s * 0.3; });
    K.box(g, 1.6, 0.025, 8.1, K.mat({ color: '#6a1a24', tex: 'carpet', rx: 1, ry: 5 }), 0, 0, 5.45);
    // 北侧高台：彩窗下的石龛（原作里判官的声音从这里的旧喇叭落下，判官本人从不在场）
    var plat = K.mat({ color: '#3a343e', tex: 'stone', rx: 2, ry: 1 });
    K.box(g, 5, 1.8, 3, plat, 0, 0, -8.2);
    for (var i = 0; i < 4; i++) K.box(g, 2.2, 0.45 * (i + 1), 0.5, plat, 0, 0, -6.45 + (3 - i) * 0.5);
    K.box(g, 1.5, 0.3, 1.2, K.mat('#2a1a1e'), 0, 1.8, -8.4);
    K.box(g, 1.5, 2.4, 0.25, K.mat({ color: '#2a1a1e' }), 0, 1.8, -9.0);
    var gold = K.mat({ color: '#c9a25a', metal: 0.7, rough: 0.35 });
    K.box(g, 0.2, 0.4, 0.2, gold, -0.75, 4.2, -9.0); K.box(g, 0.2, 0.4, 0.2, gold, 0.75, 4.2, -9.0);
    var em = K.group(g, 0, 3.0, -8.86); PR.B.emblem(em, 0.8, 0.8, 0.1, {});
    // 判官身后的乌鸦像与彩窗
    var st = K.group(g, -3.2, 1.8, -8.6); PR.B.statue(st, 1.0, 2.6, 0.9, { stone: '#3a343e' });
    var st2 = K.group(g, 3.2, 1.8, -8.6); PR.B.statue(st2, 1.0, 2.6, 0.9, { stone: '#3a343e' });
    var sg = K.group(g, 0, 4.6, -10.3); var sgl = PR.B.stainedGlass(sg, 3.6, 3.6, 0.1, {});
    // 吊灯与烛台
    var ch = K.group(g, 0, 9, 0); PR.B.chandelier(ch, 2.4, 1, 1, {});
    var lights = [];
    function pl(x, y, z, c, i, d, fl) { var L = new THREE.PointLight(c, i, d, 1.6); L.position.set(x, y, z); g.add(L); lights.push({ light: L, base: i, flicker: fl, phase: Math.random() * 9 }); }
    pl(0, 7.5, 0, '#ffd8a0', 1.6, 16, true);
    pl(0, 5.5, -9.2, '#d04050', 1.4, 10, false);
    for (var j = 0; j < 8; j++) {
      var a = j / 8 * Math.PI * 2 + Math.PI / 8, x = Math.cos(a) * (RAD - 0.5), z = Math.sin(a) * (RAD - 0.5);
      if (z < -7) continue;
      var cg = K.group(g, x, 0, z); PR.B.candle(cg, 0.3, 1.5, 0.3, {});
      K.box(g, 0.5, 4, 0.5, stone, Math.cos(a) * (RAD - 0.1), 0, Math.sin(a) * (RAD - 0.1));
      if (j % 2 === 0) pl(x * 0.92, 1.7, z * 0.92, '#ffb860', 0.9, 6, true);
    }
    // 隐门与下行楼梯（作为普通场景时的调查点）
    // 剧本：墙上只有一道从地面笔直延伸到头顶高度的细缝，推了也纹丝不动
    K.box(g, 0.3, 1.8, 0.03, K.mat('#020203'), RAD - 0.1, 0, 1.0);
    var sd = K.group(g, -RAD + 1.4, 0, 1.0); sd.rotation.y = Math.PI / 2; PR.B.stairsDown(sd, 1.4, 0.2, 1.8, { stone: '#3a343e' });
    var anchors = {
      stained_glass: { x: 0, y: 6.2, z: -10, stand: { x: 0, z: -5.6 }, place: 'wall' },
      emblem: { x: 0, y: 0.2, z: 0, stand: { x: 0, z: 1.8 }, place: 'flat' },
      podiums: { x: 0, y: 1.0, z: -RING + 0.2, stand: { x: 0, z: -2.6 }, place: 'floor' },
      hidden_door: { x: RAD - 0.4, y: 1.3, z: 1.0, stand: { x: RAD - 1.6, z: 1.0 }, place: 'wall' },
      stairs_down: { x: -RAD + 1.4, y: 0.4, z: 1.0, stand: { x: -RAD + 3.0, z: 1.0 }, place: 'flat' }
    };
    // 环形证言台
    var seats = [], list = seatList(), N = list.length, ci = chIdx();
    var podM = K.mat({ color: '#3a3240', tex: 'stone', rx: 1, ry: 1 }), topM = K.mat('#6a1a24'), colliders = [];
    list.forEach(function (id, i) {
      var ang = Math.PI / 2 + i / N * Math.PI * 2;
      var px = Math.cos(ang) * RING, pz = Math.sin(ang) * RING;
      var pg = K.group(g, px, 0, pz); pg.rotation.y = Math.atan2(-px, -pz);
      K.box(pg, 0.9, 1.0, 0.45, podM, 0, 0, 0); K.box(pg, 1.0, 0.06, 0.55, topM, 0, 1.0, 0);
      var nm = K.textSprite((DM.CHARS[id] && DM.CHARS[id].name || id).replace(/\s.*/, ''), 0.14, { color: '#e8d8b0', size: 36 });
      nm.position.set(0, 0.6, 0.24); pg.add(nm);
      colliders.push({ x0: px - 0.6, x1: px + 0.6, z0: pz - 0.6, z1: pz + 0.6 });
      if (!withSeats) return;
      var fate = DM.Render.fateOf(id);
      var spos = new THREE.Vector3(Math.cos(ang) * (RING + 0.6), 0, Math.sin(ang) * (RING + 0.6));
      var seat = { id: id, ang: ang, pos: spos, pose: 'normal', podium: pg };
      if (fate) {
        var sd2 = standee(id, fate); sd2.position.set(0, 1.42, 0.0); pg.add(sd2);
        var stick = K.box(pg, 0.04, 0.4, 0.04, K.mat('#2a2a2a'), 0, 1.0, -0.05);
        if (fate === '死亡') {   // 剧本：死者的证言台上放着一束白菊
          var fl = K.group(pg, 0.22, 1.06, 0.1); fl.rotation.y = 0.5; fl.rotation.z = Math.PI / 2 - 0.15;
          var stem = K.mat('#3a5a30'), pet = K.mat('#f2f0e8');
          for (var q = 0; q < 5; q++) { var oy = (q - 2) * 0.035; K.box(fl, 0.012, 0.32, 0.012, stem, 0, -0.16, oy); K.sphere(fl, 0.035, pet, 0, 0.17 + (q % 2) * 0.03, oy); }
        }
        seat.absent = fate; seat.headPos = new THREE.Vector3(px, 1.42, pz);
        seat.actor = null;
      } else {
        var a = C3.get(id); a.root.position.copy(spos); a.lookAt(0, 0, true); a.setPose('normal'); a.setExpr('normal'); a.sitting = false; a.root.visible = true;
        g.add(a.root); seat.actor = a;
      }
      seats.push(seat);
    });
    if (withSeats && GM.judgeId) {
      var J = C3.get(GM.judgeId); J.sitting = false; J.root.position.set(0, 1.8, -8.1); J.lookAt(0, 0, true); J.setPose('normal'); H.ghost(J, true); J.root.visible = false; g.add(J.root);
      seats.push({ id: GM.judgeId, judge: true, ang: -Math.PI / 2, pos: J.root.position.clone(), pose: 'normal', actor: J });
    }
    return {
      group: g, seats: seats, center: new THREE.Vector3(0, 0, 0), camR: 1.4, camUp: 0.22, wideY: 6.8, wideZ: 9.2, lights: lights, anchors: anchors,
      colliders: colliders.concat([{ x0: -2.6, x1: 2.6, z0: -10, z1: -6.6 }]), stageZ: 2.0, W: 16, zb: -8, zf: 8.5,
      bounds: { x0: -RAD + 0.8, x1: RAD - 0.8, z0: -6.2, z1: RAD - 1.2 }, spawn: { x: 0, z: 7.5 },
      env: { bg: '#07060a', fog: ['#07060a', 14, 30], hemiSky: '#a898b8', hemiGround: '#201820', hemi: 0.45, sun: '#c8a0b0', sunI: 0.35 }
    };
  };

  // ---------- 围炉大厅（第二部） ----------
  H.irori = function (withSeats) {
    var g = new THREE.Group(), W = 13, D = 13, RH = 4.6, RING = 3.0;
    var tat = K.mat({ color: '#c8bc90', tex: 'tatami', rx: 6, ry: 6 }), wood = K.mat({ color: '#5a3a22', tex: 'wood', rx: 2, ry: 2 }), dkw = K.mat('#2a1a10');
    K.box(g, W, 0.2, D, tat, 0, -0.2, 0).castShadow = false;
    // 四面：障子与木柱
    [[0, -D / 2, 0], [0, D / 2, Math.PI], [-W / 2, 0, Math.PI / 2], [W / 2, 0, -Math.PI / 2]].forEach(function (q, k) {
      var wg = K.group(g, q[0], 0, q[1]); wg.rotation.y = q[2];
      var n = 6;
      for (var i = 0; i < n; i++) PR.B.sliding(K.group(wg, -W / 2 + (i + 0.5) * W / n, 0, 0.05), W / n, 2.6, 0.1, { wood: '#4a3020' });
      K.box(wg, W, RH - 2.6, 0.15, K.mat({ color: '#e8e0cc', tex: 'plaster', rx: 4, ry: 1 }), 0, 2.6, 0);
      for (var j = 0; j <= n; j++) K.box(wg, 0.18, RH, 0.2, dkw, -W / 2 + j * W / n, 0, 0.02);
      K.box(wg, W, 0.2, 0.22, dkw, 0, 2.6, 0.02);
    });
    // 天井：梁
    K.box(g, W, 0.15, D, K.mat({ color: '#3a2618', tex: 'planks_v', rx: 6, ry: 6 }), 0, RH, 0).castShadow = false;
    for (var b = -2; b <= 2; b++) K.box(g, W, 0.3, 0.3, dkw, 0, RH - 0.4, b * 2.4);
    // 中央地炉 + 自在钩 + 铁壶
    var ir = K.group(g, 0, 0, 0); var L0 = PR.B.irori(ir, 1.8, 0.2, 1.8, { wood: '#3a2416' });
    var jz = K.group(g, 0, 0.9, 0); PR.B.jizai(jz, 0.2, RH - 0.9, 0.2, { wood: '#3a2416' });
    var kt = K.group(g, 0, 0.55, 0); PR.B.kettle(kt, 0.3, 0.3, 0.3, {});
    var lights = [];
    function pl(x, y, z, c, i, d, fl) { var L = new THREE.PointLight(c, i, d, 1.6); L.position.set(x, y, z); g.add(L); lights.push({ light: L, base: i, flicker: fl, phase: Math.random() * 9 }); }
    pl(0, 0.7, 0, '#ff8a3a', 2.4, 9, true);
    // 上座：北侧一段高起的板间，挂着蛾纹幕（白蛾只通过广播说话，本人从不在场）
    K.box(g, 4.4, 0.45, 2.2, wood, 0, 0, -D / 2 + 1.3);
    K.box(g, 1.0, 0.1, 1.0, K.mat('#6a2030', { tex: 'fabric' }), 0, 0.45, -D / 2 + 1.2);
    var cur = K.mat({ color: '#2a2a3a', tex: 'fabric' });
    K.box(g, 4.0, 2.6, 0.05, cur, 0, 1.6, -D / 2 + 0.25);
    var moth = K.sphere(g, 0.5, K.mat({ color: '#e8e0c8' }), 0, 3.0, -D / 2 + 0.3); moth.scale.set(1.4, 0.8, 0.05);
    [-1, 1].forEach(function (s) { var lg = K.group(g, s * 2.0, 0.45, -D / 2 + 1.6); PR.B.lantern(lg, 0.3, 0.8, 0.3, {}); pl(s * 2.0, 1.0, -D / 2 + 1.6, '#ffb060', 0.8, 5, true); });
    for (var c = 0; c < 4; c++) { var a0 = c / 4 * Math.PI * 2 + Math.PI / 4; var lg2 = K.group(g, Math.cos(a0) * 5.4, 0, Math.sin(a0) * 5.4); PR.B.stoneLantern(lg2, 0.4, 0.9, 0.4, { stone: '#6a5a4a' }, { lit: true }); pl(Math.cos(a0) * 5.2, 0.9, Math.sin(a0) * 5.2, '#ffb060', 0.6, 4, true); }
    var seats = [], list = seatList(), N = list.length;
    var cush = K.mat({ color: '#5a2a30', tex: 'fabric' }), colliders = [{ x0: -1.1, x1: 1.1, z0: -1.1, z1: 1.1 }];
    list.forEach(function (id, i) {
      var ang = Math.PI / 2 + i / N * Math.PI * 2;
      var px = Math.cos(ang) * RING, pz = Math.sin(ang) * RING;
      var cg = K.group(g, px, 0, pz); cg.rotation.y = Math.atan2(-px, -pz);
      K.box(cg, 0.6, 0.12, 0.6, cush, 0, 0, 0);
      var nm = K.textSprite((DM.CHARS[id] && DM.CHARS[id].name || id).replace(/\s.*/, ''), 0.12, { color: '#f0e0c0', size: 36 });
      nm.position.set(0, 0.2, 0.42); cg.add(nm);
      if (!withSeats) return;
      var fate = DM.Render.fateOf(id);
      var seat = { id: id, ang: ang, pos: new THREE.Vector3(px, 0, pz), pose: 'sit', podium: cg };
      if (fate) {
        var sd = standee(id, fate); sd.position.set(0, 0.5, 0); cg.add(sd);
        K.box(cg, 0.5, 0.2, 0.08, K.mat('#2a1a10'), 0, 0.12, -0.06);
        seat.absent = fate; seat.actor = null;
      } else {
        var a = C3.get(id); a.sitting = true;
        a.root.position.set(px - Math.cos(ang) * 0.0, 0.14 - a.legH, pz); a.lookAt(0, 0, true); a.setPose('sit'); a.setExpr('normal'); a.root.visible = true;
        // 坐下时身体后移，让脚伸向地炉
        var back = 0.12; a.root.position.x += Math.cos(ang) * back; a.root.position.z += Math.sin(ang) * back;
        seat.pos = a.root.position.clone();
        g.add(a.root); seat.actor = a;
      }
      seats.push(seat);
    });
    if (withSeats && GM.judgeId) {
      var J = C3.get(GM.judgeId); J.sitting = false; J.root.position.set(0, 1.2, -D / 2 + 0.9); J.lookAt(0, 0, true); J.setPose('normal'); H.ghost(J, true); J.root.visible = false; g.add(J.root);
      seats.push({ id: GM.judgeId, judge: true, ang: -Math.PI / 2, pos: J.root.position.clone(), pose: 'normal', actor: J });
    }
    var anchors = {};
    return {
      group: g, seats: seats, center: new THREE.Vector3(0, 0, 0), camR: 1.0, camUp: 0.18, wideY: 5.2, wideZ: 6.0, lights: lights, anchors: anchors,
      colliders: colliders, stageZ: 2.6, W: W, zb: -D / 2, zf: D / 2,
      bounds: { x0: -W / 2 + 0.6, x1: W / 2 - 0.6, z0: -D / 2 + 2.6, z1: D / 2 - 0.6 }, spawn: { x: 0, z: D / 2 - 1.2 },
      env: { bg: '#0a0604', fog: null, hemiSky: '#a08070', hemiGround: '#20140c', hemi: 0.4, sun: '#ffb080', sunI: 0.25 }
    };
  };
})();
