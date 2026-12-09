/* 第三部剧本指令（部内文件，不改共用引擎）：
 *   @forum on [帖子标题] / @forum off      —— 「八百万板」实况面板
 *   @post 名字|正文                         —— 发一帖
 * 这里只向解析器登记两条指令的参数格式；执行函数在 js/ext/forum3.js 里注册到引擎的扩展点 DM.CMDS。
 * 本文件不依赖浏览器，可在 Node 里被 tools/validate.js 加载。
 */
(function (root) {
  'use strict';
  var DM = root.DM = root.DM || {};
  var CMD = DM.SCRIPT_COMMANDS;
  if (!CMD) return;
  if (!CMD.forum) CMD.forum = 'words';
  if (!CMD.post) CMD.post = 'text';
})(typeof window !== 'undefined' && window ? window : globalThis);
