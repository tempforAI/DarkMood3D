/* 本作配置 —— DARK MOOD 3D Ⅲ：终点站审判
 * 引擎在仓库根目录的 engine/（各部共用）；第三部新增的玩法（剪辑台逐帧、翻牌时刻表、八百万板、夜枭广播）在 js/ext/。
 * 剧情文本（chapters/*.js、freetime.js、characters.js、locations.js、endings.js）与 2D 原版完全相同。
 */
(function (root) {
  var DM = root.DM = root.DM || {};
  DM.GAME = {
    id: 'darkmood3d_3',
    storage: 'darkmood3d3_',
    saveFolder: 'DarkMood3D_终点站审判',  // 存档文件夹里本作使用的子文件夹名
    title: 'DARK MOOD 3D Ⅲ',
    subtitle: '终点站审判',
    version: 'v3D-1.0',
    footer: '程序化 3D　·　合成音乐　·　原创作品',
    titleBg: 'title', titleWeather: 'snow', titleBgm: 'station',
    mapTitle: '雾笛半岛',
    hpName: '信念',
    judgeId: 'owl',                    // 审判中「广播」发言者（背后显示红色光晕）
    trialBg: 'waiting_room', trialMirrorText: true,           // 审判全景使用的背景（候车室）
    // 3D 画风：hd = 平滑高清（第三部原作就是高清美术）
    look: 'hd',
    // 审判厅形式：waitingroom = 候车室里围成马蹄形、开口朝向检票口（见 js/ext/hall3.js）
    trialStyle: 'waitingroom',
    chapters: ['prologue', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5'],
    chapterNames: {
      prologue: '序章 最后的夜行列车', ch1: '第一章 转车台之夜', ch2: '第二章 圣诞蛋糕之毒', ch3: '第三章 雾笛之声',
      ch4: '第四章 直播之夜', ch5: '终章 终点站审判'
    },
    seats: ['ritsu', 'sayo', 'rin', 'kiryu', 'tsurumi', 'osawa', 'soma', 'shinonome', 'sakura', 'miyashita', 'hamada', 'tsuji', 'kariya', 'aoi'],
    outdoor: ['train_ext', 'platform', 'station_front', 'yard', 'turntable', 'cape_path', 'lighthouse', 'lighthouse_top', 'rock_shed', 'grave', 'title', 'map'],
    cast: ['ritsu', 'sayo', 'rin', 'kiryu', 'tsurumi', 'osawa', 'soma', 'shinonome', 'sakura', 'miyashita', 'hamada', 'tsuji', 'kariya', 'aoi'],
    noBond: ['ritsu', 'tsurumi'],
    fates: {
      tsurumi: [2, '死亡'], soma: [2, '保线车'], shinonome: [3, '死亡'], sakura: [3, '保线车'],
      miyashita: [4, '死亡'], osawa: [4, '保线车'], tsuji: [5, '死亡'], kariya: [5, '保线车']
    },
    fateOverride: function () { return null; },
    rules: {
      title: '夜枭的规则',
      lines: ['一、雾笛线已经停驶。下一班列车——救援——将在 12 月 25 日清晨到来。',
        '二、每当有旅客「下车」，全体旅客到候车室「检票」：讨论、投票、指认凶手。',
        '三、检票正确：凶手被关进保线车，交给 25 日到来的警察。',
        '四、检票错误：被指认者的车票——真名、照片、罪状——将在黎明六点被贴上「八百万板」，寄给所有电视台；真凶混在旅客中离开。',
        '五、12 月 24 日 23 时 40 分，末班车的时刻，夜枭将公布 1997 年 12 月 24 日的真相。',
        '——律的约定：若能在检票中证明真凶，真凶将被关进保线车、交给警察，谁的车票都不许贴出去。']
    },
    verses: {
      title: '终点站之歌',
      lines: ['第一班车，转盘转，转回来的不是来时的人。', '第二班车，蜡烛灭，甜甜的蛋糕苦苦的心。', '第三班车，雾笛响，响两遍的是谁的声音。',
        '第四班车，灯又亮，屏幕里的人不是你。', '末班车，开走了——', '月台上，只剩下一盏灯。'],
      shownFrom: 0
    },
    trialNotes: ['检票中的推理没有失败。答错会扣除「信念」，信念耗尽时会自动恢复。',
      '连续答错会出现提示，再答错会高亮正确的证据或选项。',
      '证言交锋（3D）：证言会化作发光的字幕在候车室里飘过。先选证据，再点击与之矛盾的橙色字句。',
      '剪辑台逐帧（3D）：转动飞梭旋钮（或 ◀ ▶、方向键）一帧一帧地看监视器，找到出现矛盾的那一帧。翻牌时刻表（3D）：按发生的先后，依次「剪」检票台上的车票，时刻表板会一格一格翻出来。',
      '屏幕右侧会滚动「八百万板」上的匿名评论——几十万人在看。但在某些关键时刻，你的选择会决定：黎明时，谁的车票会被贴出去。'],
    about: '《DARK MOOD 3D Ⅲ：终点站审判》\n\n' +
      '2005 年 12 月，北海道东部的雾笛半岛。即将废线的「雾笛线」迎来最后一周。\n' +
      '侦探七濑律收到一封信：「1997 年 12 月 24 日，您父亲不是自杀。」——八年前，律的父亲就死在雾笛站的月台上。\n\n' +
      '旧站舍改成的酒店里，戴夜枭面具的人用车站广播宣告：「本次列车的终点站是——审判。」\n' +
      '暴风雪封住了半岛，只有一条网线还通着——匿名论坛上，几十万人在看。\n' +
      '投错了票，被指认的人的真名、照片与「罪状」，就会在黎明被钉在所有人面前。\n\n' +
      '本格推理 × 审判冒险。所有线索都会在检票前呈现给你。\n' +
      '游戏中的所有 3D 画面与音乐均由程序实时生成。存档保存在本浏览器中（与 2D 版分开）。\n' +
      '本作为原创作品，人物、地点、事件均属虚构。',
    credits: {
      cast: ['ritsu', 'sayo', 'rin', 'kiryu', 'tsurumi', 'osawa', 'soma', 'shinonome', 'sakura', 'miyashita', 'hamada', 'tsuji', 'kariya', 'aoi'],
      also: ['七濑 修司', '冰见 朔', '冰见 周作', '冰见 早苗', '大泽 和子', '佐仓 优', '藤原 静江（广播录音）'],
      closingTitle: '月台上的灯',
      closing: '末班车开走了。<br>月台上，灯亮着。'
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
