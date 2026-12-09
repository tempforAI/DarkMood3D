/* 「八百万板」实况面板（第三部）——从 2D 原作 js/engine/forum.js 移植，规则不变：
 *   @forum on [帖子标题] / @forum off
 *   @post 名字|正文      —— 名字可含 ID，例：@post 名無しの乗客 ID:Xk3mQ9|判官女又是她ｗｗｗ
 * 面板状态写入 scene.forum，读档时恢复；只保留最近 14 帖。
 * 3D 版：面板外观是 2005 年的显像管浏览器窗口；审判中葵的笔记本电脑屏幕上同步显示（见 hall3.js，订阅 F.listen）。
 * 指令格式由 parser3.js 登记，处理函数挂在引擎的 DM.CMDS 上（forum / post）。
 */
(function () {
  'use strict';
  var DM = window.DM, Core = DM.Core, St = DM.State, UI = DM.UI, I = DM.Interp;
  var el = Core.el;
  var F = DM.Forum = {};
  var MAX = 14;
  var panel = null, listEl = null, titleEl = null, countEl = null, subs = [];

  function scene() { return St.s && St.s.scene; }
  function ensure() {
    if (panel) return;
    var root = document.getElementById('ui');
    panel = el('div', 'forum p3crt hidden', root);
    var bar = el('div', 'fwin', panel);
    el('span', 'fbtn', bar); el('span', 'fbtn', bar); el('span', 'fbtn', bar);
    el('span', 'furl', bar, '八百万板');   // 原作只给出论坛名，不编网址
    var hd = el('div', 'fh', panel);
    el('span', 'dot', hd);
    titleEl = el('span', 'ft', hd, '');
    countEl = el('span', 'fc', hd, '');
    listEl = el('div', 'fl', panel);
    el('div', 'fscan', panel);
    // 放在对话框之下、游戏层之下
    var dlg = document.getElementById('dlg');
    if (dlg) root.insertBefore(panel, dlg);
  }
  function defTitle() { return '【実況】雾笛站夜枭审判'; }
  function state() {
    var s = scene(); if (!s) return null;
    if (!s.forum) s.forum = { on: false, title: defTitle(), posts: [], n: 0 };
    return s.forum;
  }
  function notify() { var f = state(); subs.forEach(function (fn) { try { fn(f); } catch (e) { console.warn(e); } }); }
  F.listen = function (fn) { subs.push(fn); return function () { var i = subs.indexOf(fn); if (i >= 0) subs.splice(i, 1); }; };
  F.state = function () { return state(); };
  function row(p, fresh) {
    var r = el('div', 'fp' + (fresh ? ' in' : '') + (p.owl ? ' owl' : ''), listEl);
    var h = el('div', 'fn', r);
    el('span', 'no', h, String(p.no));
    el('span', 'nm', h, p.name);
    el('div', 'fb', r, p.text);
    return r;
  }
  function redraw() {
    var f = state(); if (!f) return;
    ensure();
    panel.classList.toggle('hidden', !f.on);
    titleEl.textContent = f.title || defTitle();
    countEl.textContent = f.n ? (f.n > 999 ? '999+' : String(f.n)) : '';
    Core.clear(listEl);
    f.posts.forEach(function (p) { row(p, false); });
    listEl.scrollTop = listEl.scrollHeight;
  }

  F.set = function (on, title) {
    var f = state(); if (!f) return;
    f.on = !!on;
    if (on) { if (title) f.title = title; }
    else f.posts = [];
    redraw(); notify();
  };
  F.post = function (raw) {
    var f = state(); if (!f) return '';
    var s = String(raw || ''), k = s.indexOf('|');
    var name = k >= 0 ? s.slice(0, k).trim() : '名無しの乗客';
    var text = k >= 0 ? s.slice(k + 1).trim() : s.trim();
    f.n = (f.n || 0) + 1 + Math.floor(((f.n || 0) * 7919) % 5);  // 帖号跳动：中间有别人发的帖
    var p = { no: f.n, name: name, text: text, owl: /夜枭/.test(name) };
    f.posts.push(p);
    while (f.posts.length > MAX) f.posts.shift();
    if (!f.on) { f.on = true; }
    ensure();
    panel.classList.remove('hidden');
    titleEl.textContent = f.title || defTitle();
    countEl.textContent = f.n > 999 ? '999+' : String(f.n);
    while (listEl.children.length >= MAX) listEl.removeChild(listEl.firstChild);
    row(p, true);
    listEl.scrollTop = listEl.scrollHeight;
    if (UI.log) UI.log.push({ kind: 'narr', name: '', text: '【八百万板】' + name + '：' + text });
    if (DM.Audio && !UI.skipping()) DM.Audio.se('post');
    notify();
    return text;
  };
  F.restore = function (fs) {
    ensure();
    if (!fs || !fs.on) { panel.classList.add('hidden'); Core.clear(listEl); notify(); return; }
    redraw(); notify();
  };
  F.hide = function () { if (panel) { panel.classList.add('hidden'); Core.clear(listEl); } };

  // 回到标题 / 读档时清空
  var reset = UI.resetAll;
  if (reset) UI.resetAll = function () { reset.apply(UI, arguments); F.hide(); };

  // ---- 剧本指令（引擎扩展点 DM.CMDS），行为照原作 interp.js ----
  DM.CMDS = DM.CMDS || {};
  DM.CMDS.forum = function (a) { F.set(a[0] === 'on', a.slice(1).join(' ')); };
  DM.CMDS.post = function (a, op) {
    var pv = F.post(op.text);
    if (UI.skipping()) return;
    return Core.wait(Math.min(1400, 380 + (pv || '').length * 18));   // 原作：每帖之后停顿一小会儿
  };
  // 读档 / 回到某个场景时恢复面板
  var apply = I.applyScene;
  I.applyScene = function (scene) {
    var r = apply.apply(this, arguments);
    F.restore(scene && scene.forum);
    return r;
  };
})();
