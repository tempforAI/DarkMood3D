/* 第三部审判厅「候车室」（DM.GAME.trialStyle = 'waitingroom'）——部内文件，不改共用引擎。
 * 原作的审判就在候车室里进行（夜枭称之为「检票」），检票口上方的广播喇叭是判官席。
 * 3D 版：
 *   · 候车室本身用 sets3d.js 的 waiting_room 场景搭（挂钟、时刻表、检票口、暖炉、圣诞树……与调查时是同一个房间）；
 *   · 审判时把长椅撤到一边，十四位旅客围成一个朝北（检票口）开口的马蹄形，每人面前一个木制检票台，台上有名字；
 *     已死亡 / 被关进保线车的人，台上立一块遗像牌（引擎的 standee）；
 *   · 判官「夜枭」从不现身：判官席就是检票口上方墙上的喇叭，说话时喇叭随声音脉动（音量来自 owl3.js）；
 *   · 葵（实况主）的检票台上放着她的笔记本电脑，屏幕上同步显示「八百万板」的最新几帖（forum3.js）。
 * 引擎的 R.hallSet 不传背景变体；这里包一层 R.setBg 记下候车室的变体（第四章的 monitor），搭场景时用上。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3, C3 = DM.Char3D, PR = DM.Props3D, R = DM.Render;
  var H = DM.Hall3D, GM = DM.GAME;
  var lastVariant = null;

  // 记下候车室的变体
  var setBg = R.setBg;
  R.setBg = function (id, variant) {
    if (id === GM.trialBg) lastVariant = variant || null;
    return setBg.apply(R, arguments);
  };

  function chIdx() { return Math.max(0, GM.chapters.indexOf(DM.State.s && DM.State.s.chapter)); }
  // 引擎的 fateOf 从「下一章」才把本章的遇害者算作死亡（fates 记的是从哪一章起不在场）。
  // 但本章的审判发生在本章遇害之后，所以本章遇害的人在本章审判时也应该是遗像牌。
  // （被关进保线车的人是在本章审判之后才被关的，所以本章审判时仍在场。）
  function fateNow(id) {
    var f = GM.fates && GM.fates[id], ci = chIdx();
    var base = R.fateOf(id);
    if (base) return base;
    if (f && f[1] === '死亡' && ci === f[0] - 1) return '死亡';
    return null;
  }
  H.p3fateNow = fateNow;

  // 喇叭判官：一个假的「角色」，满足引擎审判镜头需要的接口
  function hornJudge(pos) {
    var root = new THREE.Group(); root.position.copy(pos);
    var gm = K.mat({ color: '#9a9a9e', metal: 0.6, rough: 0.35 });
    var bell = K.cyl(root, 0.34, 0.08, 0.6, gm, 0, -0.3, 0.32, 20); bell.rotation.x = Math.PI / 2 + 0.35;
    var ring = K.cyl(root, 0.36, 0.36, 0.03, K.glow('#ff4a3a', 0.0), 0, -0.04, 0.6, 24); ring.rotation.x = Math.PI / 2 + 0.35; ring.material.depthWrite = false;
    var halo = K.sphere(root, 0.9, K.glow('#d02030', 0.0), 0, 0.0, 0.2); halo.material.depthWrite = false;
    var L = new THREE.PointLight('#ff5040', 0, 6, 1.6); L.position.set(0, -0.2, 0.9); root.add(L);
    var head = new THREE.Vector3();
    var J = {
      root: root, talking: false, expr: 'normal', pose: 'normal', walk: 0, yaw: 0, yawTo: 0, sitting: false, legH: 0,
      headWorld: function (out) { root.updateMatrixWorld(true); out = out || head; out.set(0, -0.1, 0.4); return root.localToWorld(out); },
      setExpr: function (e) { J.expr = e; }, setPose: function (p) { J.pose = p; }, lookAt: function () {},
      update: function (dt, t) {
        var lv = (DM.P3Owl && DM.P3Owl.level) || 0;
        bell.scale.set(1 + lv * 0.12, 1 + lv * 0.12, 1 + lv * 0.12);
        ring.material.opacity = lv * 0.9; halo.material.opacity = lv * 0.18; L.intensity = lv * 1.6;
      }
    };
    return J;
  }

  // 葵的笔记本电脑：屏幕是一张画布，订阅论坛面板的状态
  function laptop(parent) {
    var g = K.group(parent, 0, 1.06, 0.02);
    K.box(g, 0.34, 0.02, 0.24, K.mat({ color: '#c8c8cc', metal: 0.5 }), 0, 0, 0);
    var c = document.createElement('canvas'); c.width = 256; c.height = 176;
    var tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    var m = new THREE.MeshBasicMaterial({ map: tex }); m._own = true;
    var scr = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.22), m);
    // 原作第一章：「葵的笔记本电脑屏幕朝着众人」——屏幕朝向马蹄形中央
    var lid = K.group(g, 0, 0.02, -0.11); lid.rotation.x = -0.3; scr.position.set(0, 0.11, 0.006); lid.add(scr);
    K.box(lid, 0.34, 0.23, 0.01, K.mat({ color: '#c8c8cc', metal: 0.5 }), 0, 0, 0.0);
    function draw(f) {
      var x = c.getContext('2d');
      x.fillStyle = '#efefef'; x.fillRect(0, 0, 256, 176);
      x.fillStyle = '#7a1a1a'; x.fillRect(0, 0, 256, 20);
      x.fillStyle = '#fff'; x.font = 'bold 12px ' + K.FONT; x.fillText((f && f.title) || '【実況】雾笛站夜枭审判', 6, 14);
      var posts = (f && f.on && f.posts) || [], y = 34;
      posts.slice(-6).forEach(function (p) {
        x.fillStyle = '#2a6a2a'; x.font = '10px ' + K.FONT; x.fillText(p.no + ' ' + p.name, 6, y);
        x.fillStyle = '#1a1a1a'; x.font = '11px ' + K.FONT; x.fillText(String(p.text).slice(0, 22), 10, y + 12);
        y += 25;
      });
      tex.needsUpdate = true;
    }
    draw(DM.Forum && DM.Forum.state());
    var off = DM.Forum ? DM.Forum.listen(draw) : null;
    return { group: g, dispose: off };
  }

  H.waitingroom = function (withSeats) {
    var set = DM.Sets.build(GM.trialBg || 'waiting_room', lastVariant);
    var g = set.group, colliders = set.colliders.slice();
    var out = {
      group: g, seats: [], center: new THREE.Vector3(0, 0, 0.9), camR: 1.3, camUp: 0.22, wideY: 4.6, wideZ: 7.6, lights: set.lights, anchors: set.anchors,
      colliders: colliders, stageZ: set.stageZ, W: set.W, zb: set.zb, zf: set.zf, bounds: set.bounds, spawn: set.spawn,
      env: { bg: set.bg, fog: set.fog, hemiSky: set.hemi.sky, hemiGround: set.hemi.ground, hemi: set.hemi.i, sun: set.sun.color, sunI: set.sun.i }
    };
    if (!withSeats) return out;

    // 审判：长椅搬到东墙边，监视器（第四章）挪到马蹄形的开口处
    var A = set.anchors;
    if (A.benches) { A.benches.group.position.set(set.W / 2 - 0.7, 0, 2.2); A.benches.group.rotation.y = -Math.PI / 2; }
    if (A.monitor && A.monitor.group) A.monitor.group.position.set(-1.3, 0, -2.2);
    out.colliders = colliders.filter(function (c) { return c.name !== 'benches' && c.name !== 'monitor'; });
    if (A.benches) out.colliders.push({ x0: set.W / 2 - 1.1, x1: set.W / 2, z0: 0, z1: 4.4, name: 'benches' });

    var C = out.center, RING = 4.0, list = (GM.seats || []).slice(), N = list.length, GAP = 0.55;
    var podM = K.mat({ color: '#6a4a30', tex: 'wood', rx: 1, ry: 1 }), topM = K.mat('#8a6a48');
    var forumLink = null;
    list.forEach(function (id, i) {
      // 北（-z）留出开口，正对检票口与喇叭
      var ang = -Math.PI / 2 + GAP + i / (N - 1) * (Math.PI * 2 - GAP * 2);
      var px = C.x + Math.cos(ang) * RING, pz = C.z + Math.sin(ang) * RING;
      var pg = K.group(g, px, 0, pz); pg.rotation.y = Math.atan2(C.x - px, C.z - pz);
      K.box(pg, 0.7, 1.0, 0.36, podM, 0, 0, 0); K.box(pg, 0.8, 0.06, 0.44, topM, 0, 1.0, 0);
      var nm = K.textSprite((DM.CHARS[id] && DM.CHARS[id].name || id).replace(/\s.*/, ''), 0.13, { color: '#f4e8c8', size: 36 });
      nm.position.set(0, 0.6, 0.2); pg.add(nm);
      out.colliders.push({ x0: px - 0.5, x1: px + 0.5, z0: pz - 0.5, z1: pz + 0.5 });
      var fate = fateNow(id);
      var spos = new THREE.Vector3(C.x + Math.cos(ang) * (RING + 0.55), 0, C.z + Math.sin(ang) * (RING + 0.55));
      var seat = { id: id, ang: ang, pos: spos, pose: 'normal', podium: pg };
      if (fate) {
        var sd = H.standee(id, fate); sd.position.set(0, 1.42, 0); pg.add(sd);
        K.box(pg, 0.04, 0.4, 0.04, K.mat('#2a2a2a'), 0, 1.0, -0.05);
        seat.absent = fate; seat.headPos = new THREE.Vector3(px, 1.42, pz); seat.actor = null;
      } else {
        var a = C3.get(id); a.root.position.copy(spos); a.lookAt(C.x, C.z, true); a.setPose('normal'); a.setExpr('normal'); a.sitting = false; a.root.visible = true;
        g.add(a.root); seat.actor = a;
      }
      if (id === 'aoi' && !fate) forumLink = laptop(pg);
      out.seats.push(seat);
    });
    // 判官席：检票口上方墙上的广播喇叭
    if (GM.judgeId) {
      var sp = A.speaker, hp = sp ? new THREE.Vector3(sp.group.position.x, sp.group.position.y + 0.1, sp.group.position.z + 0.1) : new THREE.Vector3(1.6, 4.0, set.zb + 0.2);
      var J = hornJudge(hp); g.add(J.root);
      if (sp) sp.group.visible = false;
      out.seats.push({ id: GM.judgeId, judge: true, ang: -Math.PI / 2, pos: hp.clone(), pose: 'normal', actor: J });
    }
    // 场景里的灯：彩灯闪烁
    var bulbs = [];
    g.traverse(function (o) { if (o.userData && o.userData.bulb) bulbs.push(o); });
    out.animate = function (t) {
      for (var i = 0; i < bulbs.length; i++) bulbs[i].material.opacity = 0.6 + 0.4 * Math.max(0, Math.sin(t * 2.2 + i * 1.7));
    };
    if (forumLink && forumLink.dispose) {
      var od = g.userData.onDispose; g.userData.onDispose = function () { forumLink.dispose(); if (od) od(); };
    }
    return out;
  };
})();
