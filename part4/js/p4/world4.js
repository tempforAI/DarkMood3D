/* 第四部的世界补丁（包在共用 world.js 外面）：
 *   1. 「杜鹃」只从广播里说话：审判以外它开口时，不让任何人物上台，画面四周泛起红光，
 *      场景里的广播喇叭（sets3d.js 里挂上的）红圈随话音闪动。审判中它的席位就是看守台上方的喇叭（hall4.js）。
 *   2. 台风夜：@weather storm = 斜打的大雨 + 远处的闪电；剧本里 @se thunder 时，闪电与雷声同步。
 *   3. 场景模式下中央看守所的杜鹃钟摆也会动。
 */
(function () {
  'use strict';
  var DM = window.DM, THREE = window.THREE, R = DM.Render, GM = DM.GAME;
  var JUDGE = GM.judgeId || 'cuckoo';
  var fx = { glow: null, flash: null };
  var bc = { on: false, level: 0 };

  var init = R.init;
  R.init = function (canvas) {
    var r = init.apply(this, arguments);
    var box = document.getElementById('fx3d');
    if (box) {
      fx.glow = document.createElement('div'); fx.glow.className = 'fx-broadcast'; box.appendChild(fx.glow);
      fx.flash = document.createElement('div'); fx.flash.className = 'fx-lightning'; box.appendChild(fx.flash);
    }
    R.addTicker(tick);
    return r;
  };

  // ---------- 1. 广播 ----------
  function broadcast(on) { bc.on = !!on; R.markDirty(); }
  var speak = R.speak, narrate = R.narrate, think = R.think, show = R.show, setTrial = R.setTrial;
  R.speak = function (id, expr) {
    if (id === JUDGE) {
      broadcast(true);
      if (R.view.trial) return speak.apply(this, arguments);
      R.view.speaking = null; R.view.thinking = false; R.markDirty();
      return;
    }
    broadcast(false);
    return speak.apply(this, arguments);
  };
  R.narrate = function () { broadcast(false); return narrate.apply(this, arguments); };
  if (think) R.think = function () { broadcast(false); return think.apply(this, arguments); };
  R.show = function (id) { if (id === JUDGE) return; return show.apply(this, arguments); };
  R.setTrial = function () { broadcast(false); return setTrial.apply(this, arguments); };

  // ---------- 2. 台风与闪电 ----------
  var storm = { on: false, next: 0, flash: 0, light: null, inside: false };
  var setWeather = R.setWeather;
  R.setWeather = function (w) {
    storm.on = w === 'storm';
    var r = setWeather.call(this, storm.on ? 'rain' : w);
    storm.next = 2 + Math.random() * 4;
    return r;
  };
  function strike(power) {
    storm.flash = Math.max(storm.flash, power || 1);
    if (!storm.light && R.three) {
      storm.light = new THREE.DirectionalLight('#c8d8ff', 0);
      storm.light.position.set(-6, 14, 8); R.three.scene.add(storm.light);
    }
  }
  var se = DM.Audio && DM.Audio.se;
  if (se) DM.Audio.se = function (id) { if (id === 'thunder') strike(1.2); return se.apply(this, arguments); };

  var t0 = 0;
  function tick(dt, t) {
    // 广播红光
    bc.level += ((bc.on ? 1 : 0) - bc.level) * Math.min(1, dt * 6);
    if (fx.glow) fx.glow.style.opacity = (bc.level * (0.7 + 0.3 * Math.sin(t * 6))).toFixed(3);
    var set = R.view.set;
    if (set && set.horn) {
      var p = bc.level * (0.7 + 0.3 * Math.sin(t * 17) * Math.sin(t * 4.1));
      set.horn.ring.material.opacity = p;
      if (set.horn.light) set.horn.light.intensity = p * 1.8;
    }
    // 场景模式下的看守所时钟
    if (set && set.group && set.group.userData.animate && !R.view.trial) set.group.userData.animate(t, dt);
    else if (set && set.hallAnimate && !R.view.trial) set.hallAnimate(t, dt);
    // 闪电
    if (storm.on) {
      storm.next -= dt;
      if (storm.next <= 0) { strike(0.45 + Math.random() * 0.4); storm.next = 5 + Math.random() * 9; }
    }
    if (storm.flash > 0.001) {
      var inside = set && !set.outdoor;
      var k = storm.flash * (0.6 + 0.4 * Math.abs(Math.sin(t * 40)));
      if (storm.light) storm.light.intensity = k * (inside ? 0.6 : 3.2);
      if (fx.flash) fx.flash.style.opacity = (k * (inside ? 0.18 : 0.45)).toFixed(3);
      storm.flash *= Math.pow(0.02, dt);
      R.markDirty();
    } else if (storm.light && storm.light.intensity) { storm.light.intensity = 0; if (fx.flash) fx.flash.style.opacity = 0; }
  }

  // ---------- 3. 场景模式下的审判厅动画 ----------
  var hallSet = R.hallSet;
  if (hallSet) R.hallSet = function () {
    var s = hallSet.apply(this, arguments);
    var h = s.group && s.group.userData && s.group.userData.animate;
    if (h) s.hallAnimate = h;
    return s;
  };
})();
