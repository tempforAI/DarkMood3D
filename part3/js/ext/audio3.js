/* 第三部的音乐与音效补丁（部内文件，不改共用引擎）。
 * 共用引擎的曲目表和音效表是封闭的，第三部原作多出的 4 首曲子与 7 个音效在这里用独立的 AudioContext 合成：
 *   曲子：station（发车旋律）、musicbox（八音盒版发车旋律）、nighttrain（夜行列车）、owl（夜枭广播）
 *   音效：owl（报站旋律 + 叮——）、depart（发车旋律）、train、foghorn（雾笛）、vhs、typing、post，
 *        以及 3D 版翻牌时刻表的 p3flap。
 * 全部从 2D 原作 js/engine/audio.js 照搬参数，音色一致；音量跟随设置里的 BGM / 音效音量。
 * 引擎正式加上这些曲目后，本文件可以删掉。
 */
(function () {
  'use strict';
  var DM = window.DM, A = DM.Audio;
  var ctx = null, master, bgmBus, seBus, noiseBuf = null, vol = { bgm: 0.55, se: 0.7 };

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(master);
    bgmBus = ctx.createGain(); bgmBus.gain.value = vol.bgm * 0.5; bgmBus.connect(comp);
    seBus = ctx.createGain(); seBus.gain.value = vol.se; seBus.connect(comp);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0), s = 7654321;
    for (var i = 0; i < d.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = s / 0x3fffffff - 1; }
    if (pending) { var p = pending; pending = null; play(p); }
  }
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function tone(bus, type, freq, t, dur, gain, opt) {
    opt = opt || {};
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (opt.slideTo) o.frequency.exponentialRampToValueAtTime(opt.slideTo, t + dur);
    var a = opt.attack || 0.005, r = opt.release || Math.min(0.12, dur * 0.6);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + a);
    g.gain.setValueAtTime(gain, Math.max(t + a, t + dur - r));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(bus);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(bus, t, dur, gain, ftype, freq, q, opt) {
    opt = opt || {};
    var src = ctx.createBufferSource(); src.buffer = noiseBuf;
    var f = ctx.createBiquadFilter(); f.type = ftype || 'lowpass'; f.frequency.setValueAtTime(freq || 1000, t);
    if (opt.sweepTo) f.frequency.exponentialRampToValueAtTime(opt.sweepTo, t + dur);
    f.Q.value = q || 1;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + (opt.attack || 0.004));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(bus);
    src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
  }

  // ---------- 发车旋律（八音盒） ----------
  var DEPART = '0 . 2 . 4 . 7 - - - 6 . 4 . . . | 5 . 4 . 2 . 4 - - - . . . . . . | 0 . 2 . 4 . 7 - - - 9 . 7 . . . | 8 . 7 . 6 . 7 - - - . . . . . . | ' +
               '9 . 7 . 6 . 4 - - - 5 . 6 . . . | 7 . 6 . 4 . 2 - - - . . . . . . | 4 . 5 . 6 . 4 . 2 . 1 . 0 . . . | 2 - - - 1 - - - 0 - - - . . . . |';
  var DEPART_SE = DEPART.split(/\s+/).filter(function (x) { return x && x !== '|'; });
  var MAJ = [0, 2, 4, 5, 7, 9, 11];
  function degToMidi(d) { var o = Math.floor(d / 7), i = ((d % 7) + 7) % 7; return 72 + o * 12 + MAJ[i]; }
  function mbox(t, notes, step, v) {
    for (var i = 0; i < notes.length; i++) {
      var n = notes[i]; if (n === '-' || n === '.') continue;
      var len = 1; while (notes[i + len] === '-') len++;
      var f = mtof(degToMidi(parseInt(n, 10)));
      tone(seBus, 'sine', f, t + i * step, step * len + 0.6, v, { attack: 0.003, release: 0.6 });
      tone(seBus, 'sine', f * 3, t + i * step, 0.25, v * 0.12, { release: 0.2 });
    }
  }
  var SE = {
    owl: function (t) { mbox(t, ['4', '5', '6', '4', '2', '1', '0'], 0.16, 0.13); tone(seBus, 'sine', 1568, t + 1.35, 2.2, 0.12, { attack: 0.003, release: 2 }); tone(seBus, 'sine', 3136, t + 1.35, 0.8, 0.03, { release: 0.7 }); },
    depart: function (t) { mbox(t, DEPART_SE, 0.2, 0.12); },
    train: function (t) {
      tone(seBus, 'sawtooth', 233, t, 1.4, 0.08, { attack: 0.05, release: 0.4 }); tone(seBus, 'sawtooth', 294, t, 1.4, 0.06, { attack: 0.05, release: 0.4 });
      for (var i = 0; i < 8; i++) noise(seBus, t + 0.3 + i * 0.22, 0.08, 0.22, 'lowpass', 300 + (i % 2) * 120, 1);
    },
    foghorn: function (t) { tone(seBus, 'sawtooth', 73, t, 2.2, 0.16, { attack: 0.25, release: 0.5 }); tone(seBus, 'square', 146, t, 2.2, 0.04, { attack: 0.3, release: 0.5 }); noise(seBus, t, 2.2, 0.08, 'lowpass', 220, 1, { attack: 0.4 }); },
    vhs: function (t) { noise(seBus, t, 0.35, 0.3, 'bandpass', 3200, 0.8); tone(seBus, 'square', 60, t, 0.1, 0.12); noise(seBus, t + 0.3, 0.05, 0.25, 'lowpass', 900, 1); },
    typing: function (t) { for (var i = 0; i < 7; i++) noise(seBus, t + i * 0.09 + (i % 3) * 0.02, 0.025, 0.25, 'highpass', 2600, 1); },
    post: function (t) { tone(seBus, 'sine', 1320, t, 0.06, 0.05); tone(seBus, 'sine', 1760, t + 0.05, 0.08, 0.04); },
    p3flap: function (t) { noise(seBus, t, 0.03, 0.18, 'bandpass', 2400 + Math.random() * 1200, 2); }
  };

  // ---------- 曲子（与引擎相同的步进音序器） ----------
  var SCALES = { major: [0, 2, 4, 5, 7, 9, 11], dorian: [0, 2, 3, 5, 7, 9, 10], phrygian: [0, 1, 3, 5, 7, 8, 10] };
  var TRACKS = {
    station: { bpm: 80, root: 60, scale: 'major', prog: [0, 4, 5, 3, 0, 4, 3, 4], style: 'pad', arp: 'box', mel: DEPART, melWave: 'triangle', melOct: 12, drums: null },
    musicbox: { bpm: 58, root: 60, scale: 'major', prog: [0, 5, 3, 4], style: 'sparse', arp: 'none', mel: DEPART, melWave: 'sine', melOct: 12, drums: null },
    nighttrain: { bpm: 96, root: 50, scale: 'dorian', prog: [0, 3, 0, 4, 0, 3, 5, 4], style: 'walk', arp: 'slow', drums: 'hat', mel: '. . . . 4 - - - 2 - - - . . . . | . . . . 3 - 2 - 0 - - - . . . . | . . . . 4 - - - 7 - - - . . . . | . . . . 6 - 4 - 3 - - - . . . .', melWave: 'triangle', melOct: 12 },
    owl: { bpm: 70, root: 45, scale: 'phrygian', prog: [0, 1, 0, 6], style: 'drone', arp: 'bell', mel: '. . . . 0 - - - . . . . 1 - - - | . . . . 0 - - - . . . . . . . .', melWave: 'sine', melOct: 24, drums: 'tick' }
  };
  var DRUMS = { tick: { k: 'x...............', s: '................', h: '....x.......x...' }, hat: { k: 'x.....x...x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' } };
  function deg(sc, root, d) { var n = sc.length, o = Math.floor(d / n), i = ((d % n) + n) % n; return root + sc[i] + 12 * o; }
  function parseMel(str) {
    var tk = str.trim().split(/\s+/).filter(function (t) { return t !== '|'; }), notes = [], last = null;
    for (var i = 0; i < tk.length; i++) { var t = tk[i]; if (t === '-') { if (last) last.dur++; continue; } if (t === '.') { last = null; continue; } last = { start: i, dur: 1, d: parseInt(t, 10) }; notes.push(last); }
    return { notes: notes, len: tk.length };
  }
  function build(def) {
    var sc = SCALES[def.scale], root = def.root, bars = def.prog.length, steps = bars * 16, ev = [], mel = def.mel ? parseMel(def.mel) : null;
    for (var b = 0; b < bars; b++) {
      var dg = def.prog[b], base = b * 16, chord = [deg(sc, root, dg), deg(sc, root, dg + 2), deg(sc, root, dg + 4)], bass = chord[0] - 12;
      if (def.style === 'pad') { chord.forEach(function (m) { ev.push({ s: base, m: m, d: 16, w: 'triangle', g: 0.05 }); }); ev.push({ s: base, m: bass, d: 8, w: 'triangle', g: 0.12 }); ev.push({ s: base + 8, m: bass, d: 8, w: 'triangle', g: 0.1 }); }
      else if (def.style === 'sparse') { ev.push({ s: base, m: bass, d: 6, w: 'triangle', g: 0.13 }); ev.push({ s: base + 10, m: bass + 1, d: 4, w: 'triangle', g: 0.08 }); }
      else if (def.style === 'walk') [0, 4, 8, 12].forEach(function (k, i) { ev.push({ s: base + k, m: deg(sc, root - 12, dg + [0, 2, 4, 3][i]), d: 3, w: 'triangle', g: 0.13 }); });
      else if (def.style === 'drone') { ev.push({ s: base, m: root - 12, d: 16, w: 'sawtooth', g: 0.03 }); ev.push({ s: base, m: root - 11 + (b % 2), d: 16, w: 'triangle', g: 0.04 }); }
      var ap = def.arp, notes = ap === 'box' ? [[0, 2], [2, 1], [4, 0], [6, 1], [8, 2], [10, 3], [12, 2], [14, 1]] : ap === 'slow' ? [[0, 0], [6, 1], [12, 2]] : ap === 'bell' ? [[0, 3], [7, 2]] : [];
      notes.forEach(function (n) {
        var m = n[1] === 3 ? chord[0] + 12 : chord[n[1]];
        ev.push({ s: base + n[0], m: m + (ap === 'box' || ap === 'bell' ? 12 : 0), d: ap === 'bell' ? 6 : 2, w: ap === 'slow' ? 'triangle' : 'sine', g: ap === 'box' ? 0.05 : ap === 'bell' ? 0.07 : 0.04 });
      });
    }
    if (mel) {
      var reps = Math.max(1, Math.round(steps / mel.len));
      for (var r = 0; r < reps; r++) mel.notes.forEach(function (n) { var st = n.start + r * mel.len; if (st < steps) ev.push({ s: st, m: deg(sc, root, n.d) + (def.melOct || 0), d: n.dur, w: def.melWave || 'square', g: def.melWave === 'square' ? 0.045 : 0.08, lead: true }); });
    }
    var byStep = new Array(steps);
    ev.forEach(function (e) { var s = e.s % steps; (byStep[s] = byStep[s] || []).push(e); });
    return { steps: steps, byStep: byStep, spb: 60 / def.bpm / 4, drums: def.drums ? DRUMS[def.drums] : null };
  }
  var cache = {}, cur = null, curId = null, timer = null, nextT = 0, step = 0, pending = null, trackGain = null;
  function schedule() {
    if (!cur || !ctx) return;
    var ahead = ctx.currentTime + 0.15;
    while (nextT < ahead) {
      var list = cur.byStep[step];
      if (list) for (var i = 0; i < list.length; i++) { var e = list[i]; tone(trackGain, e.w, mtof(e.m), nextT, e.d * cur.spb, e.g, e.lead ? { attack: 0.01 } : null); }
      if (cur.drums) {
        var k = step % 16, dr = cur.drums;
        if (dr.k[k] === 'x') tone(trackGain, 'sine', 120, nextT, 0.12, 0.35, { slideTo: 40 });
        if (dr.s[k] === 'x') noise(trackGain, nextT, 0.11, 0.12, 'bandpass', 1800, 0.8);
        if (dr.h[k] === 'x') noise(trackGain, nextT, 0.03, 0.035, 'highpass', 7000, 1);
      }
      nextT += cur.spb; step = (step + 1) % cur.steps;
    }
  }
  function stopMine() {
    if (trackGain && ctx) { var old = trackGain; old.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25); setTimeout(function () { try { old.disconnect(); } catch (e) { /* ignore */ } }, 1500); }
    trackGain = null; cur = null; curId = null; pending = null;
  }
  function play(id) {
    if (!ctx) { pending = id; curId = id; return; }
    stopMine();
    curId = id;
    cur = cache[id] || (cache[id] = build(TRACKS[id]));
    trackGain = ctx.createGain(); trackGain.gain.value = 0.0001; trackGain.connect(bgmBus);
    trackGain.gain.setTargetAtTime(1, ctx.currentTime, 0.4);
    nextT = ctx.currentTime + 0.08; step = 0;
    if (!timer) timer = setInterval(schedule, 40);
  }

  // ---------- 包装引擎 ----------
  var oInit = A.init, oVol = A.setVolume, oSe = A.se, oBgm = A.bgm, oCur = A.currentBgm, oPause = A.pause, oResume = A.resume;
  A.init = function () { var r = oInit.apply(A, arguments); try { init(); } catch (e) { console.warn('audio3', e); } return r; };
  A.setVolume = function (kind, v) {
    vol[kind] = v;
    if (ctx) { if (kind === 'bgm') bgmBus.gain.setTargetAtTime(v * 0.5, ctx.currentTime, 0.05); else if (kind === 'se') seBus.gain.setTargetAtTime(v, ctx.currentTime, 0.05); }
    return oVol.apply(A, arguments);
  };
  A.se = function (id) {
    if (SE[id]) { if (ctx && A.ready) { try { SE[id](ctx.currentTime + 0.01); } catch (e) { /* ignore */ } } return; }
    return oSe.apply(A, arguments);
  };
  A.bgm = function (id) {
    if (TRACKS[id]) { if (curId === id) return; oBgm.call(A, 'stop'); play(id); return; }
    if (curId) stopMine();
    return oBgm.apply(A, arguments);
  };
  A.currentBgm = function () { return curId || oCur.apply(A, arguments); };
  A.pause = function () { if (ctx && ctx.state === 'running') ctx.suspend(); return oPause.apply(A, arguments); };
  A.resume = function () { if (ctx && ctx.state === 'suspended') ctx.resume(); return oResume.apply(A, arguments); };
  A.P3 = { tracks: Object.keys(TRACKS), se: Object.keys(SE) };
})();
