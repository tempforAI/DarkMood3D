/* 第四部角色补充（包在共用 chars.js 外面，不改它）：
 *   · 御堂先生：轮椅 + 膝上毛毯，永远坐着；
 *   · 柏木律师：@set look_kashiwagi patch → 右眼黑眼罩；nolink → 左袖口的向日葵袖扣不见了；
 *   · 圆城师父：@set look_enjo sleeve → 右袖卷起、前臂三道白痕；手里一串长念珠；
 *   · 吉良：胸前的相机 + 左臂红袖章（原作 cast.js：红袖章 #c8302c）；
 *   · 杜鹃：木雕面具 + 兜帽（只在回想 / 结局里可能出现，平时它只从喇叭里说话）。
 * 变体每帧从 DM.State.s.flags['look_'+id] 读取，读档后也会正确显示。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3, C3 = DM.Char3D;

  function faceDims(a) {
    var f = a.face, p = f.geometry.parameters;
    return { w: p.width, h: p.height, y: f.position.y, z: f.position.z };
  }
  function m(c, o) { o = o || {}; o.color = c; return K.mat(o); }

  var DECOR = {
    mido: function (a) {
      var wc = new THREE.Group(); a.root.add(wc);
      var fr = m('#9aa0a6', { metal: 0.7, rough: 0.3 }), blk = m('#1a1a1c'), seatM = m('#2a2a30');
      K.box(wc, 0.46, 0.05, 0.44, seatM, 0, 0.47, 0.02);
      K.box(wc, 0.46, 0.46, 0.04, seatM, 0, 0.52, -0.2);
      [-1, 1].forEach(function (s) {
        var wh = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.025, 6, 28), blk); wh.rotation.y = Math.PI / 2; wh.position.set(s * 0.27, 0.3, -0.04); wc.add(wh);
        var rim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.008, 4, 28), fr); rim.rotation.y = Math.PI / 2; rim.position.set(s * 0.3, 0.3, -0.04); wc.add(rim);
        K.cyl(wc, 0.05, 0.05, 0.04, blk, s * 0.2, 0, 0.32, 10).rotation.x = Math.PI / 2;
        K.box(wc, 0.025, 0.5, 0.025, fr, s * 0.23, 0.47, -0.21);
        K.box(wc, 0.025, 0.025, 0.14, fr, s * 0.23, 0.97, -0.28);
        K.box(wc, 0.03, 0.03, 0.42, fr, s * 0.25, 0.68, 0.0);
        K.box(wc, 0.025, 0.42, 0.025, fr, s * 0.2, 0.05, 0.3);
      });
      K.box(wc, 0.4, 0.02, 0.12, fr, 0, 0.07, 0.36);
      // 毛毯（随身体一起）
      var bl = K.part(a.body, 0.42, 0.08, 0.5, m('#5a4a3a', { tex: 'fabric', rx: 2, ry: 2 }), 0, a.legH - 0.02, 0.18, 0.03);
      a._wheel = wc;
      a._fixSit = true;
    },
    kashiwagi: function (a) {
      var d = faceDims(a), head = a.head;
      var patch = new THREE.Group(); head.add(patch);
      // 角色面朝 +z，「右眼」在角色自己的右边（-x）
      var e = K.part(patch, d.w * 0.3, d.h * 0.22, 0.02, m('#0e0e10', { rough: 0.6 }), -d.w * 0.2, d.y + d.h * 0.02, d.z + 0.008, 0.01);
      var strap = K.box(patch, d.w * 1.08, 0.012, d.w * 1.04, m('#0e0e10'), 0, d.y + d.h * 0.16, 0);
      strap.rotation.z = -0.2;
      patch.visible = false;
      a._var = { patch: patch };
      // 左袖口的银袖扣（向日葵）——nolink 时不见了
      var sil = m('#d4d8dc', { metal: 0.85, rough: 0.2 });
      K.sphere(a.arms[0], 0.018, sil, 0.0, -0.56, 0.06);                 // 右袖口那一枚一直在
      var link = K.sphere(a.arms[1], 0.018, sil, 0.0, -0.56, 0.06);      // 左袖口那一枚
      a._var.link = link;
      a._look = function (f) {
        f = f || '';
        patch.visible = f.indexOf('patch') >= 0;
        link.visible = f.indexOf('nolink') < 0;
      };
    },
    enjo: function (a) {
      // arms[0] 在 -x，人物面朝 +z 时是他自己的右臂；arms[1] 是左臂（原作 cast.js：念珠在左手、右袖卷起）
      var arm = a.arms[1];
      // 长念珠：缠在左手
      var beads = new THREE.Group(); arm.add(beads);
      for (var i = 0; i < 14; i++) { var t = i / 14 * Math.PI * 2; K.sphere(beads, 0.014, m('#3a2214', { rough: 0.4 }), Math.cos(t) * 0.07, -0.62 + Math.sin(t) * 0.1, 0.06); }
      // 卷起的右袖：露出前臂 + 三道白痕
      var ra = a.arms[0];
      var fore = new THREE.Group(); ra.add(fore);
      K.part(fore, 0.105, 0.24, 0.105, m('#d8b898'), 0, -0.54, 0, 0.03);
      K.box(fore, 0.13, 0.05, 0.13, m('#1e1e22', { tex: 'fabric' }), 0, -0.31, 0);
      [-0.025, 0, 0.025].forEach(function (x) { K.box(fore, 0.006, 0.14, 0.004, m('#f4ece4'), x, -0.48, 0.054); });
      fore.visible = false;
      a._look = function (f) { fore.visible = (f || '').indexOf('sleeve') >= 0 || (f || '').indexOf('blood') >= 0; };
    },
    kira: function (a) {
      K.part(a.torso, 0.13, 0.09, 0.07, m('#1c1c20'), 0.03, 0.22, 0.15, 0.02);
      var l = K.cyl(a.torso, 0.03, 0.03, 0.05, m('#40404a'), 0.03, 0.22, 0.2, 12); l.rotation.x = Math.PI / 2; l.position.set(0.03, 0.26, 0.2);
      var strap = K.box(a.torso, 0.02, 0.5, 0.01, m('#2a2a2a'), -0.08, 0.04, 0.116); strap.rotation.z = -0.45;
      // 原作里红袖章画在 side 1（他自己的左臂）
      K.cyl(a.arms[1], 0.072, 0.072, 0.09, m('#c8302c', { tex: 'fabric' }), 0, -0.2, 0, 12);
    },
    cuckoo: function (a) {
      var d = faceDims(a), head = a.head;
      a.face.visible = false;
      var mask = new THREE.Group(); head.add(mask);
      var wd = m('#7a5a3a', { tex: 'wood', rx: 1, ry: 1 });
      K.part(mask, d.w * 1.02, d.h * 0.98, 0.04, wd, 0, d.y - d.h * 0.49, d.z, 0.03);
      var beak = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 6), m('#5a3a20')); beak.rotation.x = Math.PI / 2; beak.position.set(0, d.y - d.h * 0.05, d.z + 0.08); mask.add(beak);
      [-1, 1].forEach(function (s) {
        var ring = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 16), K.glow('#d01828')); ring.position.set(s * d.w * 0.22, d.y + d.h * 0.12, d.z + 0.025); mask.add(ring);
        K.sphere(mask, 0.012, m('#0a0a0a'), s * d.w * 0.22, d.y + d.h * 0.12, d.z + 0.024);
      });
      for (var i = 0; i < 4; i++) K.box(a.torso, 0.3, 0.012, 0.01, m('#8a8a90'), 0, 0.2 + i * 0.05, 0.12);
      // 兜帽
      K.part(head, d.w * 1.3, d.h * 1.15, d.w * 1.3, m('#121216', { tex: 'fabric' }), 0, -0.02, -0.03, 0.06);
    }
  };

  function decorate(a) {
    if (!a || a._p4) return a;
    a._p4 = true;
    var fn = DECOR[a.id];
    if (fn) { try { fn(a); } catch (e) { console.warn('chars4', a.id, e); } }
    var up = a.update;
    a.update = function (dt, t) {
      if (a._fixSit) a.sitting = true;
      up.call(a, dt, t);
      if (a._fixSit) {
        a.body.position.y = -a.legH + 0.5;
        a.legs[0].rotation.x = a.legs[1].rotation.x = -1.35;
        a.legs[0].rotation.z = a.legs[1].rotation.z = 0;
        if (a._wheel) a._wheel.position.y = 0;
      }
      if (a._look) {
        var fl = DM.State.s && DM.State.s.flags, f = fl && fl['look_' + a.id];
        if (f !== a._lastLook) { a._lastLook = f; a._look(f && f !== '0' ? String(f) : ''); }
      }
    };
    a.update(0.016, 0);
    return a;
  }
  var get = C3.get, build = C3.build;
  C3.get = function (id) { return decorate(get.apply(C3, arguments)); };
  if (build) C3.build = function (id) { return decorate(build.apply(C3, arguments)); };
})();
