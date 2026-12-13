/* 3D 工具包：画风、材质与程序化纹理、几何辅助、文字纹理
 * 所有纹理都由 Canvas 在运行时生成（灰度图案 × 材质颜色），不依赖任何外部图片。
 * 画风（DM.GAME.look）：
 *   voxel —— 体素像素风：最近邻纹理、平直着色、低分辨率渲染后整数放大（对应 2D 像素版）
 *   hd    —— 平滑高清：线性纹理、更高分辨率、柔和阴影（对应 2D 高清版）
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE;
  var K = DM.K3 = {};

  K.voxel = function () { return (DM.GAME.look || 'voxel') === 'voxel'; };
  K.color = function (c) { return new THREE.Color(c); };

  // 简单确定性随机
  K.rng = function (seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };
  K.hash = function (s) {
    var h = 2166136261; s = String(s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };

  // 颜色运算（字符串 #rrggbb）
  K.shade = function (hex, k) {
    var c = new THREE.Color(hex);
    if (k >= 0) c.lerp(new THREE.Color('#ffffff'), k); else c.multiplyScalar(1 + k);
    return '#' + c.getHexString();
  };
  K.mix = function (a, b, t) { var c = new THREE.Color(a); c.lerp(new THREE.Color(b), t); return '#' + c.getHexString(); };

  // ---------- 程序化纹理 ----------
  var texCache = {};
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  var PAT = {
    plain: function (g, n, r) { g.fillStyle = '#f4f4f4'; g.fillRect(0, 0, n, n); for (var i = 0; i < n * 2; i++) { g.fillStyle = 'rgba(0,0,0,' + (r() * 0.06) + ')'; g.fillRect(r() * n | 0, r() * n | 0, 1, 1); } },
    wood: function (g, n, r) {
      g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, n, n);
      var pw = n / 4;
      for (var i = 0; i < 4; i++) {
        var v = 200 + (r() * 40 | 0);
        g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.fillRect(0, i * pw, n, pw - 1);
        g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, i * pw + pw - 1, n, 1);
        g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect((r() * n) | 0, i * pw, 1, pw - 1);
        for (var k = 0; k < 6; k++) { g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(r() * n | 0, i * pw + (r() * (pw - 1) | 0), 3 + r() * 6 | 0, 1); }
      }
    },
    planks_v: function (g, n, r) {
      g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, n, n);
      var pw = n / 4;
      for (var i = 0; i < 4; i++) {
        var v = 196 + (r() * 44 | 0);
        g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.fillRect(i * pw, 0, pw - 1, n);
        g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(i * pw + pw - 1, 0, 1, n);
        for (var k = 0; k < 5; k++) { g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(i * pw + (r() * (pw - 1) | 0), r() * n | 0, 1, 3 + r() * 6 | 0); }
      }
    },
    stone: function (g, n, r) {
      g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, n, n);
      var rows = 4, bh = n / rows;
      for (var y = 0; y < rows; y++) {
        var off = (y % 2) * (n / 4), bw = n / 2;
        for (var x = -1; x < 3; x++) {
          var v = 190 + (r() * 50 | 0);
          g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
          g.fillRect(x * bw + off + 1, y * bh + 1, bw - 2, bh - 2);
        }
      }
      for (var i = 0; i < n * 1.5; i++) { g.fillStyle = 'rgba(0,0,0,' + (r() * 0.12) + ')'; g.fillRect(r() * n | 0, r() * n | 0, 1, 1); }
    },
    brick: function (g, n, r) {
      g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, n, n);
      var rows = 8, bh = n / rows;
      for (var y = 0; y < rows; y++) {
        var off = (y % 2) * (n / 8), bw = n / 4;
        for (var x = -1; x < 5; x++) { var v = 180 + (r() * 60 | 0); g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.fillRect(x * bw + off + 1, y * bh + 1, bw - 1, bh - 1); }
      }
    },
    wallpaper: function (g, n, r) {
      g.fillStyle = '#dcdcdc'; g.fillRect(0, 0, n, n);
      g.fillStyle = 'rgba(255,255,255,0.35)';
      for (var x = 0; x < n; x += n / 4) g.fillRect(x, 0, n / 16, n);
      g.fillStyle = 'rgba(0,0,0,0.10)';
      for (var y = 0; y < n; y += n / 4) for (var x2 = 0; x2 < n; x2 += n / 4) { g.fillRect(x2 + n / 8 - 1, y + n / 8 - 2, 2, 4); g.fillRect(x2 + n / 8 - 2, y + n / 8 - 1, 4, 2); }
    },
    plaster: function (g, n, r) {
      g.fillStyle = '#e6e6e6'; g.fillRect(0, 0, n, n);
      for (var i = 0; i < n * 3; i++) { var a = r() * 0.08; g.fillStyle = 'rgba(0,0,0,' + a + ')'; g.fillRect(r() * n | 0, r() * n | 0, 2, 1); }
    },
    tatami: function (g, n, r) {
      g.fillStyle = '#d8d8c8'; g.fillRect(0, 0, n, n);
      for (var y = 0; y < n; y += 2) { g.fillStyle = 'rgba(0,0,0,' + (0.05 + (y % 4 ? 0.04 : 0)) + ')'; g.fillRect(0, y, n, 1); }
      g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 0, n, 2); g.fillRect(0, n / 2, n, 2);
    },
    shoji: function (g, n, r) {
      g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, n, n);
      g.fillStyle = 'rgba(40,30,20,0.6)';
      for (var x = 0; x <= n; x += n / 4) g.fillRect(Math.min(n - 1, x), 0, 1, n);
      for (var y = 0; y <= n; y += n / 4) g.fillRect(0, Math.min(n - 1, y), n, 1);
    },
    snow: function (g, n, r) {
      g.fillStyle = '#f2f4f8'; g.fillRect(0, 0, n, n);
      for (var i = 0; i < n * 2; i++) { g.fillStyle = 'rgba(120,140,170,' + (r() * 0.12) + ')'; g.fillRect(r() * n | 0, r() * n | 0, 2, 1); }
      for (var j = 0; j < n; j++) { g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(r() * n | 0, r() * n | 0, 1, 1); }
    },
    grass: function (g, n, r) {
      g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, n, n);
      for (var i = 0; i < n * 4; i++) { var v = 150 + (r() * 100 | 0); g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.fillRect(r() * n | 0, r() * n | 0, 1, 2); }
    },
    sand: function (g, n, r) {
      g.fillStyle = '#e8e8e8'; g.fillRect(0, 0, n, n);
      for (var i = 0; i < n * 4; i++) { g.fillStyle = 'rgba(0,0,0,' + (r() * 0.1) + ')'; g.fillRect(r() * n | 0, r() * n | 0, 1, 1); }
    },
    rock: function (g, n, r) {
      g.fillStyle = '#b4b4b4'; g.fillRect(0, 0, n, n);
      for (var i = 0; i < 14; i++) { var v = 150 + (r() * 90 | 0); g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.fillRect(r() * n | 0, r() * n | 0, 3 + r() * 9 | 0, 2 + r() * 6 | 0); }
    },
    carpet: function (g, n, r) {
      g.fillStyle = '#cfcfcf'; g.fillRect(0, 0, n, n);
      g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(2, 2, n - 4, 2); g.fillRect(2, n - 4, n - 4, 2); g.fillRect(2, 2, 2, n - 4); g.fillRect(n - 4, 2, 2, n - 4);
      g.fillStyle = 'rgba(0,0,0,0.12)';
      for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(6 + i * (n - 12) / 4, 6 + j * (n - 12) / 4, (n - 12) / 4, (n - 12) / 4);
    },
    roof: function (g, n, r) {
      g.fillStyle = '#c0c0c0'; g.fillRect(0, 0, n, n);
      for (var y = 0; y < n; y += 4) { g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(0, y, n, 1); for (var x = (y / 4 % 2) * 4; x < n; x += 8) g.fillRect(x, y, 1, 4); }
    },
    metal: function (g, n, r) {
      g.fillStyle = '#d0d0d0'; g.fillRect(0, 0, n, n);
      for (var y = 0; y < n; y++) { g.fillStyle = 'rgba(255,255,255,' + (r() * 0.12) + ')'; g.fillRect(0, y, n, 1); }
      g.fillStyle = 'rgba(0,0,0,0.3)'; for (var i = 0; i < 4; i++) g.fillRect(3 + i * n / 4, 3, 2, 2);
    },
    books: function (g, n, r) {
      g.fillStyle = '#303030'; g.fillRect(0, 0, n, n);
      var rows = 4, rh = n / rows;
      for (var y = 0; y < rows; y++) {
        var x = 0;
        while (x < n) {
          var w = 2 + (r() * 3 | 0), hh = rh - 2 - (r() * 3 | 0);
          var cols = ['#a03030', '#305090', '#307040', '#a08030', '#603070', '#c0c0b0', '#704020'];
          g.fillStyle = cols[(r() * cols.length) | 0];
          g.fillRect(x, y * rh + (rh - hh) - 1, w, hh);
          x += w + (r() < 0.2 ? 1 : 0);
        }
        g.fillStyle = '#806040'; g.fillRect(0, y * rh + rh - 1, n, 1);
      }
    },
    water: function (g, n, r) {
      g.fillStyle = '#d8e0e8'; g.fillRect(0, 0, n, n);
      for (var i = 0; i < n; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.15 + r() * 0.3) + ')'; g.fillRect(r() * n | 0, r() * n | 0, 3 + r() * 6 | 0, 1); }
    },
    fabric: function (g, n, r) {
      g.fillStyle = '#e0e0e0'; g.fillRect(0, 0, n, n);
      for (var y = 0; y < n; y += 2) { g.fillStyle = 'rgba(0,0,0,0.05)'; g.fillRect(0, y, n, 1); }
      for (var x = 0; x < n; x += 2) { g.fillStyle = 'rgba(0,0,0,0.04)'; g.fillRect(x, 0, 1, n); }
    }
  };
  K.tex = function (name, repeatX, repeatY) {
    if (!name || !PAT[name]) return null;
    var key = name;
    var base = texCache[key];
    if (!base) {
      var n = K.voxel() ? 32 : 64, c = canvas(n, n), g = c.getContext('2d');
      PAT[name](g, n, K.rng(K.hash(name)));
      base = texCache[key] = c;
    }
    var t = new THREE.CanvasTexture(base);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX || 1, repeatY || 1);
    t.colorSpace = THREE.SRGBColorSpace;
    if (K.voxel()) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestMipmapNearestFilter; }
    else t.anisotropy = 4;
    return t;
  };

  // ---------- 材质 ----------
  var matCache = {};
  // o: {color, tex, rx, ry, emissive, ei, transparent, opacity, side, flat}
  K.mat = function (o) {
    if (typeof o === 'string') o = { color: o };
    var key = JSON.stringify(o);
    if (!o.unique && matCache[key]) return matCache[key];
    var p = { color: new THREE.Color(o.color || '#888888') };
    if (o.tex) p.map = K.tex(o.tex, o.rx, o.ry);
    if (o.emissive) { p.emissive = new THREE.Color(o.emissive); p.emissiveIntensity = o.ei == null ? 1 : o.ei; }
    if (o.transparent || o.opacity != null) { p.transparent = true; p.opacity = o.opacity == null ? 1 : o.opacity; p.depthWrite = o.opacity == null || o.opacity > 0.6; }
    if (o.side === 'double') p.side = THREE.DoubleSide;
    if (o.side === 'back') p.side = THREE.BackSide;
    var m;
    if (o.basic) m = new THREE.MeshBasicMaterial(p);
    else if (K.voxel()) { p.flatShading = true; m = new THREE.MeshLambertMaterial(p); }
    else { p.roughness = o.rough == null ? 0.85 : o.rough; p.metalness = o.metal || 0; m = new THREE.MeshStandardMaterial(p); }
    if (!o.unique) matCache[key] = m;
    return m;
  };

  // ---------- 几何 ----------
  var geoBox = new THREE.BoxGeometry(1, 1, 1);
  var geoCyl = {}, geoSph = null;
  // 以底面中心为原点的盒子：box(parent, w, h, d, mat, x, y, z)
  K.box = function (parent, w, h, d, mat, x, y, z, ry) {
    var m = new THREE.Mesh(geoBox, typeof mat === 'string' ? K.mat(mat) : mat);
    m.scale.set(Math.max(0.001, w), Math.max(0.001, h), Math.max(0.001, d));
    m.position.set(x || 0, (y || 0) + h / 2, z || 0);
    if (ry) m.rotation.y = ry;
    m.castShadow = true; m.receiveShadow = true;
    if (parent) parent.add(m);
    return m;
  };
  K.cyl = function (parent, rTop, rBot, h, mat, x, y, z, seg) {
    seg = seg || (K.voxel() ? 8 : 16);
    var k = rTop + ':' + rBot + ':' + seg;
    var g = geoCyl[k]; if (!g) { g = geoCyl[k] = new THREE.CylinderGeometry(rTop, rBot, 1, seg); g._shared = true; }
    var m = new THREE.Mesh(g, typeof mat === 'string' ? K.mat(mat) : mat);
    m.scale.y = h;
    m.position.set(x || 0, (y || 0) + h / 2, z || 0);
    m.castShadow = true; m.receiveShadow = true;
    if (parent) parent.add(m);
    return m;
  };
  K.sphere = function (parent, r, mat, x, y, z) {
    if (!geoSph) { geoSph = new THREE.SphereGeometry(1, K.voxel() ? 8 : 16, K.voxel() ? 6 : 12); geoSph._shared = true; }
    var m = new THREE.Mesh(geoSph, typeof mat === 'string' ? K.mat(mat) : mat);
    m.scale.set(r, r, r); m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = true;
    if (parent) parent.add(m);
    return m;
  };
  K.plane = function (parent, w, h, mat, x, y, z) {
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), typeof mat === 'string' ? K.mat(mat) : mat);
    m.position.set(x || 0, y || 0, z || 0);
    m.receiveShadow = true;
    if (parent) parent.add(m);
    return m;
  };
  K.group = function (parent, x, y, z) {
    var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0);
    if (parent) parent.add(g);
    return g;
  };


  // 圆角盒（高清画风用）：在细分盒的基础上把顶点推到圆角面上；按尺寸缓存
  var rboxCache = {};
  K.rboxGeo = function (w, h, d, r, seg) {
    seg = seg || 3;
    var key = [w, h, d, r, seg].map(function (v) { return Math.round(v * 1000); }).join(':');
    if (rboxCache[key]) return rboxCache[key];
    var g = new THREE.BoxGeometry(w, h, d, seg * 2, seg * 2, seg * 2);
    var p = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3();
    var hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r;
    for (var i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      c.set(Math.max(-hx, Math.min(hx, v.x)), Math.max(-hy, Math.min(hy, v.y)), Math.max(-hz, Math.min(hz, v.z)));
      v.sub(c); if (v.lengthSq() > 0) v.setLength(r);
      v.add(c); p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    g._shared = true;
    return (rboxCache[key] = g);
  };
  // 画风自适应的身体部件盒：voxel 用直角盒，hd 用圆角盒（以底面中心为原点）
  K.part = function (parent, w, h, d, mat, x, y, z, round) {
    if (K.voxel() || !round) return K.box(parent, w, h, d, mat, x, y, z);
    var r = Math.min(round, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
    var m = new THREE.Mesh(K.rboxGeo(w, h, d, Math.max(0.002, r), 2), typeof mat === 'string' ? K.mat(mat) : mat);
    m.position.set(x || 0, (y || 0) + h / 2, z || 0);
    m.castShadow = true; m.receiveShadow = true;
    if (parent) parent.add(m);
    return m;
  };

  // 发光体（不受光照）
  K.glow = function (color, opacity) { return K.mat({ color: color, basic: true, transparent: true, opacity: opacity == null ? 1 : opacity }); };

  // ---------- 文字纹理 ----------
  K.FONT = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC","WenQuanYi Zen Hei",sans-serif';
  // 生成一张写着字的画布纹理；返回 {tex, w, h, canvas}
  K.textCanvas = function (text, o) {
    o = o || {};
    var size = o.size || 48, pad = o.pad == null ? size * 0.4 : o.pad;
    var c = canvas(8, 8), g = c.getContext('2d');
    g.font = (o.weight || 'bold') + ' ' + size + 'px ' + K.FONT;
    var w = Math.ceil(g.measureText(text).width + pad * 2), h = Math.ceil(size * 1.4 + pad * 2);
    c.width = w; c.height = h;
    g = c.getContext('2d');
    g.font = (o.weight || 'bold') + ' ' + size + 'px ' + K.FONT;
    if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, w, h); }
    g.textBaseline = 'middle';
    if (o.stroke) { g.lineWidth = o.strokeW || size * 0.16; g.strokeStyle = o.stroke; g.strokeText(text, pad, h / 2); }
    g.fillStyle = o.color || '#ffffff';
    g.fillText(text, pad, h / 2);
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
    return { tex: t, w: w, h: h, canvas: c };
  };
  // 一块面向相机的文字板（Sprite），高度 hWorld
  K.textSprite = function (text, hWorld, o) {
    var tc = K.textCanvas(text, o);
    var m = new THREE.SpriteMaterial({ map: tc.tex, transparent: true, depthTest: o && o.depthTest === false ? false : true });
    var s = new THREE.Sprite(m);
    s.scale.set(hWorld * tc.w / tc.h, hWorld, 1);
    return s;
  };

  // 释放一棵对象树的几何/纹理（材质缓存共享，不释放）
  K.dispose = function (obj) {
    obj.traverse(function (o) {
      if (o.geometry && o.geometry !== geoBox && !o.geometry._shared) o.geometry.dispose();
      if (o.material && o.material._own) {
        var ms = Array.isArray(o.material) ? o.material : [o.material];
        ms.forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); });
      }
    });
  };
})();
