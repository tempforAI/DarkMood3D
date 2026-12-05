/* 第四部补丁（不改共用引擎，只在本作里包一层）：
 *   1. 证物图标：第四部用 DM.HK（js/art/hk.js）+ DM.HDIcon 的高清矢量图标，按原作的质量参数绘制。
 *   2. 读档 / ?ch= 直接开章：先载入前面各章的剧本——手账与「出示」会用到前面章节的证据
 *      （终章要出示第三章的「江间的笔记本」）。原作 interp.js 也是这样做的。
 */
(function () {
  'use strict';
  var DM = window.DM, Core = DM.Core, St = DM.State, I = DM.Interp, GM = DM.GAME;

  // ---------- 1. 证物图标 ----------
  var A = DM.Art3D, iconCache = {};
  function hdIcon(id) {
    if (iconCache[id]) return iconCache[id];
    var HK = DM.HK, defs = DM.HDIcon && DM.HDIcon.defs, c = null;
    try {
      if (HK && defs) {
        var S = HK.surface(HK.IW, HK.IW, 96 / HK.IW);
        var fn = defs[id] || defs.generic;
        if (fn) fn(S.g, { s: S.s, model: 2, tex: 1, light: 2 });
        if (HK.noShadow) HK.noShadow(S.g);
        c = S.canvas;
      }
    } catch (e) { console.warn('icon', id, e); c = null; }
    if (!c) { c = document.createElement('canvas'); c.width = c.height = 96; var g = c.getContext('2d'); g.fillStyle = '#887'; g.fillRect(16, 16, 64, 64); }
    return (iconCache[id] = c);
  }
  if (A) A.icon = hdIcon;          // evidenceModel() 通过 A.icon 取图，所以 3D 证物卡片也用这套图标
  if (Core.art) Core.art.icon = hdIcon;

  // ---------- 2. 读档 / 开章前载入前面各章 ----------
  function earlier(ch) {
    var ord = GM.chapters || [], i = ord.indexOf(ch);
    return i > 0 ? ord.slice(0, i) : [];
  }
  function missing(ch) { return earlier(ch).filter(function (c) { return !DM.chapters[c]; }); }
  function preloadEarlier(ch) {
    var need = missing(ch);
    return Promise.all(need.map(function (c) { return I.loadChapter(c).catch(function (e) { console.warn('载入前章失败', c, e); }); }));
  }
  var origLoad = I.loadSnapshot;
  I.loadSnapshot = function (snap) {
    if (!snap || !snap.s || !missing(snap.s.chapter).length) return origLoad.apply(this, arguments);
    var self = this, args = arguments;
    return preloadEarlier(snap.s.chapter).then(function () { return origLoad.apply(self, args); });
  };
  var origStart = I.startChapter;
  I.startChapter = function (id) {
    if (!missing(id).length) return origStart.apply(this, arguments);
    var self = this, args = arguments;
    return preloadEarlier(id).then(function () { return origStart.apply(self, args); });
  };
})();
