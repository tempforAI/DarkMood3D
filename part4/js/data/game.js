/* 第四部 3D 版配置 —— 与 2D 原作相同，只改了存档键、标题，并加上 3D 字段（look / trialStyle）。
 * 剧情、证据、小游戏全部原样保留；3D 专用的代码在 js/p4/ 里。 */
(function (root) {
  var DM = root.DM = root.DM || {};
  DM.GAME = {
    id: 'darkmood3d_4',
    storage: 'darkmood3d4_',
    saveFolder: 'DarkMood3D_不归谷审判',  // 存档文件夹里本作使用的子文件夹名
    title: 'DARK MOOD 3D Ⅳ',
    subtitle: '不归谷审判',
    version: 'v3D-4.0',
    footer: '程序化高清 3D　·　合成音乐　·　原创作品',
    titleBg: 'title', titleWeather: 'rain', titleBgm: 'prison',
    mapTitle: '不归谷',
    hpName: '信念',
    judgeId: 'cuckoo',                 // 审判中「广播」发言者（背后显示红色光晕）
    trialBg: 'rotunda', trialMirrorText: true,           // 审判全景使用的背景（中央看守所）
    look: 'hd',                        // 3D：平滑高清画风（红砖监狱的光影比体素更需要细节）
    trialStyle: 'rotunda',             // 3D：审判在中央看守所的八角穹顶下进行（js/p4/hall4.js）
    playerId: 'ritsu',
    chapters: ['prologue', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5'],
    chapterNames: {
      prologue: '序章 不归谷', ch1: '第一章 白头巾', ch2: '第二章 看守不睡觉', ch3: '第三章 暗房',
      ch4: '第四章 一只眼', ch5: '终章 不归谷审判'
    },
    seats: ['ritsu', 'sayo', 'hina', 'kurosu', 'kuzumi', 'hachiya', 'onizuka', 'arisaka', 'jonouchi', 'ema', 'kira', 'mido', 'kashiwagi', 'enjo'],
    outdoor: ['tunnel', 'front_gate', 'courtyard', 'back_alley', 'bridge', 'temple', 'sawmill', 'graves', 'grave_hill', 'title'],
    cast: ['ritsu', 'sayo', 'hina', 'kurosu', 'kuzumi', 'hachiya', 'onizuka', 'arisaka', 'jonouchi', 'ema', 'kira', 'mido', 'kashiwagi', 'enjo'],
    noBond: ['ritsu', 'kurosu'],
    fates: {
      kurosu: [2, '死亡'], kuzumi: [2, '独居房'], onizuka: [3, '死亡'], arisaka: [3, '独居房'],
      jonouchi: [4, '死亡'], ema: [4, '独居房'], mido: [5, '死亡'], kashiwagi: [5, '独居房']
    },
    fateOverride: function () { return null; },
    rules: {
      title: '杜鹃的规则',
      lines: ['一、本谷已与外界隔绝。直到台风过去、道路打通，任何人不得离开。',
        '二、每有一人「被执行」，全体到中央看守所开庭：审理、评议、表决。',
        '三、判决正确：被告人收监于独居房，交给到来的警察。',
        '四、判决错误：被判有罪者的「判决书」——真名、照片、罪状——将寄往全国的报社与电视台。真凶无罪，离开本谷。',
        '五、9 月 24 日 9 时 33 分——鸣泷一树被执行的时刻——本庭宣读「真正的判决」。',
        '——律的约定：只要在审判中证明了真凶，谁的「判决书」都不许寄出去。']
    },
    verses: {
      title: '杜鹃之歌',
      lines: ['一声杜鹃，戴上白头巾，台上站着的不是他。', '二声杜鹃，看守不睡觉，看守看见的是谁。', '三声杜鹃，雨落进暗房，敲门的人没人回答。',
        '四声杜鹃，灯灭了，黑暗中有人睁着一只眼。', '末声杜鹃，十三级台阶——', '不如归去，不如归去。'],
      shownFrom: 0
    },
    trialNotes: ['审判中的推理没有失败。答错会扣除「信念」，信念耗尽时会自动恢复。',
      '连续答错会出现提示，再答错会高亮正确的证据或选项。',
      '证言交锋：先选择证据，再点击发言中与之矛盾的橙色字句。可随时暂停、前后翻看发言。',
      '调书对照：左边是一份可靠的记录，右边是另一份文书。找出右边与左边矛盾的那一处字句。',
      '录像逐帧：用 ◀ ▶ 一张一张地看，找到出现矛盾的那一张。时刻表：按发生的先后，依次点出每一件事。',
      '投错了票，被判有罪的人的「判决书」就会寄往全国。'],
    about: '《DARK MOOD Ⅳ：不归谷审判》\n\n' +
      '2008 年 9 月，台风之夜。中部山中的不归谷，一座停用的百年红砖监狱正被改建成「监狱酒店」。\n' +
      '侦探七濑律收到一封署名「杜鹃」的信：「十四年前的判决里有一个错误。请您来看看。」\n\n' +
      '受邀而来的，是十四年前那桩少女命案里，把一个人送上绞刑台的每一双手。\n' +
      '隧道塌了，监狱的广播响起合成的声音：「每有一人被执行，即行开庭。」\n' +
      '判错了，被判有罪的人的「判决书」就会寄往全国。9 月 24 日 9 时 33 分——那个人被执行的时刻——杜鹃将宣读真正的判决。\n\n' +
      '本格推理 × 审判冒险。所有线索都会在审判前呈现给你。\n' +
      '游戏中的所有画面与音乐均由程序实时生成。存档保存在本浏览器中。\n' +
      '本作为原创作品，人物、地点、事件均属虚构。',
    credits: {
      cast: ['ritsu', 'sayo', 'hina', 'kurosu', 'kuzumi', 'hachiya', 'onizuka', 'arisaka', 'jonouchi', 'ema', 'kira', 'mido', 'kashiwagi', 'enjo'],
      also: ['鸣泷 一树', '槙野 千夏', '鸣泷 雏', '田代 ふみ（锯木厂的证言）'],
      closingTitle: '不如归去',
      closing: '杜鹃叫了。<br>它不慢了。'
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
