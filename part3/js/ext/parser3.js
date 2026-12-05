/* 第三部剧本指令补丁（部内文件，不改共用引擎）：
 *   @forum on [帖子标题] / @forum off      —— 「八百万板」实况面板
 *   @post 名字|正文                         —— 发一帖
 * 共用引擎的解释器还没有这两个指令。这里先把它们登记进解析器，再把解析结果改写成
 * 解释器认识的 se 指令（带一个不会和真实音效重名的标记），由 js/ext/forum3.js 接住执行。
 * 引擎正式支持 forum / post 之后，本文件可以删掉。
 * 本文件不依赖浏览器，可在 Node 里被 tools/validate.js 加载。
 */
(function (root) {
  'use strict';
  var DM = root.DM = root.DM || {};
  var CMD = DM.SCRIPT_COMMANDS;
  if (!CMD || !DM.parseScript) return;
  var native = !!CMD.forum && !!CMD.post && !DM.parseScript._p3;
  if (native) return;          // 引擎已经原生支持
  CMD.forum = 'words';
  CMD.post = 'text';
  var MARK = '\u0001p3:';
  DM.P3_MARK = MARK;
  var orig = DM.parseScript;
  DM.parseScript = function (src, name) {
    var p = orig.apply(this, arguments);
    var out = [], map = {};
    p.ops.forEach(function (op, i) {
      map[i] = out.length;
      if (op.op === 'forum') { out.push({ op: 'se', args: [MARK + 'forum\u0002' + (op.args || []).join(' ')], line: op.line, p3: 'forum' }); return; }
      if (op.op === 'post') {
        out.push({ op: 'se', args: [MARK + 'post\u0002' + (op.text || '')], line: op.line, p3: 'post' });
        // 原作：每帖之后停顿一小会儿（380ms + 每字 18ms，最多 1.4s），快进时不停
        var pv = String(op.text || ''), k = pv.indexOf('|'); pv = k >= 0 ? pv.slice(k + 1) : pv;
        out.push({ op: 'wait', args: [String(Math.min(1400, 380 + pv.trim().length * 18))], line: op.line, p3: 'postwait' });
        return;
      }
      out.push(op);
    });
    map[p.ops.length] = out.length;
    // 标签与跳转目标都是指令下标：按插入的条数重新映射
    var labels = {};
    Object.keys(p.labels).forEach(function (k) { labels[k] = map[p.labels[k]] != null ? map[p.labels[k]] : p.labels[k]; });
    p.ops = out; p.labels = labels;
    return p;
  };
  DM.parseScript._p3 = true;
})(typeof window !== 'undefined' && window ? window : globalThis);
