/* 夜枭广播（第三部）——部内文件，不改共用引擎。
 * 原作里「夜枭」只是喇叭里的声音，从不现身。共用引擎遇到 owl 的台词会把它当成人物摆上舞台，
 * 所以这里接管：
 *   · 审判以外：不摆任何人物；画面上方出现「广播」面板，喇叭随声音脉动，
 *     台词按原作的「／」切成一截一截的磁带片段依次亮起——原作的线索本来就写在台词格式里（每个词之间有一道缝），
 *     3D 版只是把它画出来，不增加任何信息。
 *   · 审判中：判官席就是检票口上方的广播喇叭（见 hall3.js），镜头照常切过去；同样显示广播面板。
 */
(function () {
  'use strict';
  var DM = window.DM, R = DM.Render, UI = DM.UI, Core = DM.Core, el = Core.el;
  var GM = DM.GAME, OWL = GM.judgeId || 'owl';
  var O = DM.P3Owl = { talking: false, level: 0 };
  var box = null, segEl = null, timers = [];

  function ensure() {
    if (box) return;
    var root = document.getElementById('ui');
    box = el('div', 'p3-owl hidden', root);
    var horn = el('div', 'horn', box);
    el('span', 'bell', horn); el('span', 'w1', horn); el('span', 'w2', horn);
    var right = el('div', 'r', box);
    el('div', 'lab', right, '站内广播');
    segEl = el('div', 'tape', right);
    var dlg = document.getElementById('dlg');
    if (dlg) root.insertBefore(box, dlg);
  }
  function clearT() { timers.forEach(clearTimeout); timers = []; }
  function show(text) {
    ensure(); clearT();
    Core.clear(segEl);
    var parts = String(text || '').split('／'), acc = 0, fast = UI.skipping && UI.skipping();
    parts.forEach(function (p, i) {
      var s = el('span', 'seg', segEl, p.replace(/[「」]/g, '') || '…');
      if (i < parts.length - 1) el('i', 'cut', segEl);
      var d = fast ? 0 : acc * 45 + i * 60;
      timers.push(setTimeout(function () { s.classList.add('on'); }, d));
      acc += p.length;
    });
    box.classList.remove('hidden');
    O.talking = true;
  }
  function hide() { clearT(); O.talking = false; if (box) box.classList.add('hidden'); }
  O.hide = hide;

  var say = UI.say;
  UI.say = function (o) {
    if (o && o.kind === 'say' && o.who === OWL) show(o.text); else hide();
    return say.apply(UI, arguments);
  };
  var showDialog = UI.showDialog;
  UI.showDialog = function (on) { if (!on) hide(); return showDialog.apply(UI, arguments); };
  var reset = UI.resetAll;
  if (reset) UI.resetAll = function () { hide(); return reset.apply(UI, arguments); };

  // 审判以外，夜枭不上舞台
  var speak = R.speak, rshow = R.show;
  R.speak = function (id) {
    if (id === OWL && !R.view.trial) { R.narrate(); return; }
    return speak.apply(R, arguments);
  };
  R.show = function (id) {
    if (id === OWL && !R.view.trial) return;
    return rshow.apply(R, arguments);
  };

  // 喇叭的响度（给 hall3.js 的喇叭模型用）
  R.addTicker(function (dt, t) {
    var want = O.talking ? 0.55 + 0.45 * Math.abs(Math.sin(t * 9.0) * Math.sin(t * 3.1 + 1)) : 0;
    O.level += (want - O.level) * Math.min(1, dt * 14);
  });
})();
