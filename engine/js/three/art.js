/* 美术接口（替换原作 Core.art）：界面用的人物小像、证物图标都由 3D 模型实时生成。
 *   icon(id)    —— 证物图标：第一部沿用原作 16×16 像素图标；第二部用高清矢量图标
 *   thumb(id)   —— 菜单 / 手账 / 投票卡片用的人物胸像（从 3D 模型离屏渲染）
 *   evidenceModel(id) —— 证物的 3D 模型（体素挤出 / 卡片），用于「出示证据」转盘与言弹
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, K = DM.K3, C3 = DM.Char3D, Core = DM.Core;
  var A = DM.Art3D = {};
  var cache = {};

  function canvas(w, h, color) { var c = document.createElement('canvas'); c.width = w; c.height = h; if (color) { var g = c.getContext('2d'); g.fillStyle = color; g.fillRect(0, 0, w, h); } return c; }

  A.icon = function (id) {
    var k = 'icon:' + id;
    if (cache[k]) return cache[k];
    var c = null;
    try {
      var HK = DM.HK || DM.HDKit, fn = DM.HDIcon && DM.HDIcon.defs && (DM.HDIcon.defs[id] || DM.HDIcon.defs.generic);
      if (fn && HK && HK.surface) {
        // 第二部：高清矢量图标（与 2D 版 provider.getIcon 相同的调用方式）
        var s = HK.surface(HK.IW || 128, HK.IW || 128, 96 / (HK.IW || 128));
        fn(s.g, { s: s.s, model: 2, tex: 1, light: 1 });
        if (HK.noShadow) HK.noShadow(s.g);
        c = s.canvas;
      } else if (DM.ArtIcons && DM.ArtIcons.draw) {
        var b = DM.ArtIcons.draw(id); c = b && b.toCanvas ? b.toCanvas() : b;
      }
    } catch (e) { console.warn('icon', id, e); }
    return (cache[k] = c || canvas(16, 16, '#777'));
  };

  // 人物胸像（透明背景）
  A.thumb = function (id, ex) {
    ex = ex || 'normal';
    var k = 'thumb:' + id + ':' + ex;
    if (cache[k]) return cache[k];
    if (!DM.Render || !DM.Render.renderThumb || !DM.CHARS[id]) return C3 ? C3.faceCanvas(id, ex, false, false) : canvas(80, 112, '#333');
    var a = C3.build(id);
    a.setExpr(ex); a.update(0.016, 0);
    a.root.position.set(0, 0, 0); a.root.rotation.y = 0.25;
    a.root.updateMatrixWorld(true);
    var head = a.headWorld(new THREE.Vector3());
    var vox = K.voxel(), w = vox ? 96 : 192, h = vox ? 132 : 264;
    var c = DM.Render.renderThumb(a.root, w, h, { fov: 24, pos: new THREE.Vector3(0.25, head.y - 0.05, 2.6), look: new THREE.Vector3(0, head.y - 0.28, 0) });
    K.dispose(a.root);
    return (cache[k] = c);
  };
  A.portrait = A.thumb;
  A.sprite = function (id) { return A.thumb(id, 'normal'); };
  A.bg = function (id) { return canvas(480, 270, id === 'white' ? '#fff' : '#101018'); };
  A.map = function () { return canvas(480, 270, '#0b1a2a'); };

  // 证物 3D 模型
  A.evidenceModel = function (iconId) {
    var src = A.icon(iconId), g = new THREE.Group();
    if (K.voxel() && src.width <= 32) {
      // 体素挤出：每个不透明像素一块小方块
      var w = src.width, h = src.height, cc = document.createElement('canvas'); cc.width = w; cc.height = h;
      var cg = cc.getContext('2d', { willReadFrequently: true }); cg.drawImage(src, 0, 0);
      var d = cg.getImageData(0, 0, w, h).data, list = [];
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var i = (y * w + x) * 4; if (d[i + 3] > 128) list.push([x, y, d[i], d[i + 1], d[i + 2]]); }
      var s = 1 / Math.max(w, h);
      var im = new THREE.InstancedMesh(new THREE.BoxGeometry(s, s, s * 1.6), new THREE.MeshLambertMaterial({ flatShading: true }), Math.max(1, list.length));
      var m = new THREE.Matrix4(), col = new THREE.Color();
      list.forEach(function (p, n) {
        m.makeTranslation((p[0] + 0.5) * s - 0.5, 0.5 - (p[1] + 0.5) * s, 0);
        im.setMatrixAt(n, m);
        col.setRGB(p[2] / 255, p[3] / 255, p[4] / 255, THREE.SRGBColorSpace); im.setColorAt(n, col);
      });
      im.count = list.length; im.castShadow = true; im.material._own = true;
      g.add(im);
    } else {
      var t = new THREE.CanvasTexture(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      var mat = new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.2, roughness: 0.6, side: THREE.DoubleSide }); mat._own = true;
      var pl = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); g.add(pl);
      var back = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); back.position.z = -0.02; back.rotation.y = Math.PI; g.add(back);
    }
    return g;
  };

  // 接入引擎
  Core.loadArt = function () { return Promise.resolve(); };
  Core.isHD = function () { return !K.voxel(); };
  Core.art = {
    bg: A.bg, hasBg: function () { return true; },
    meta: function (id) { return { lights: [], key: null, outdoor: (DM.GAME.outdoor || []).indexOf(id) >= 0 }; },
    portrait: function (id, ex) { return A.thumb(id, ex); }, hasPortrait: function () { return true; },
    thumb: function (id, ex) { return A.thumb(id, ex); },
    sprite: A.sprite, icon: A.icon, map: A.map
  };
})();
