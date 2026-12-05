/* 第三章「雾笛之声」—— 第三班车，雾笛响，响两遍的是谁的声音。
 * 12/22 午后（起雾）→ 日常（自由行动、自由时间×2）→ 19:00 晚饭 → 21:30 大泽出门 → 22:00 定时广播
 * → 22:40 宫下坠落 → 22:50 「信号所」打来的电话 → 0:10 灯塔下发现尸体 → 夜间搜查 → 早晨搜查 → 12/23 10:00 检票
 * 被害者：宫下透　凶手：大泽源藏　替罪羊：桐生冬马
 * 诡计：共线电话与雾笛——听筒里一声，五秒后窗外又一声（灯塔 1.7 km / 信号所 1.6 km / 声速 330 m/s）
 * 详细时间线与声学核对：docs/chapters/ch3.md
 */
DM.registerChapter({
  id: 'ch3',
  title: '第三章',
  name: '雾笛之声',
  next: 'ch4',
  start: 'ch3_start',

  evidence: {
    ch3_osawa_walk: { name: '大泽的散步', icon: 'testimony',
      desc: '大泽每天下午沿海岸小路走到雾笛灯塔再走回来，单程二十五分钟，四年没断过。「雾笛起雾就响，三十秒一声，一声两秒。」「今晚十点半涨潮，沙滩那一段会淹到脚踝。」' },
    ch3_broadcast22: { name: '22:00 的广播', icon: 'cassette',
      desc: '12/22 22:00，夜枭的广播：「各位旅客。二十二时。因雾，列车延误……」站长室放送机第 3 卡槽的定时器拨在 22:00——是定时播放的。那一刻，铃、小夜、葵三个人在甜点工房打蛋白霜，谁也没有碰过任何按钮。' },
    ch3_osawa_leave: { name: '大泽出门的话', icon: 'testimony',
      desc: '21:30，大泽在候车室提起马灯：「雾这么大，信号所的道岔怕冻住，我去看看。信号所离这儿三百米。有事的话，我从信号所打到站长室。」' },
    ch3_foghorn: { name: '响两遍的雾笛', icon: 'testimony',
      desc: '律自己的经历。22:50～22:58 那通电话里，雾笛每三十秒一声：先是听筒里一声近得震耳的「呜——」，静了一会儿，窗外又远远地传来同样长的一声。律在心里数过：一、二、三、四、五。每一次都一样。' },
    ch3_osawa_call: { name: '大泽的电话', icon: 'phone',
      desc: '22:50，站长室的专用电话。「七濑先生，我在信号所。道岔果然冻住了，我得在这儿敲冰……趁现在没人，我想跟您说说 1997 年的事。」月台远端的灯坏了两个礼拜；融雪剂停撒；日志是事后被改写的。说了八分钟，22:58 挂断。' },
    ch3_body: { name: '宫下的遗体', icon: 'body',
      desc: '灯塔塔身下的岩石上。从约二十米高的瞭望廊坠落，头部与胸部重伤，当场死亡。黑色派克大衣、连帽衫。眼镜不在脸上。大衣口袋里的手机：屏幕碎了，最后的发信记录是 22:36。' },
    ch3_watch: { name: '宫下的潜水表', icon: 'watch',
      desc: '宫下左腕上的潜水表。表蒙撞碎，指针停在 22:41。刈谷：「零下的岩石上，体温不可靠。这块表是眼下最准的东西——不过，表是可以拨的。」' },
    ch3_butts: { name: '海灯的烟蒂', icon: 'generic',
      desc: '灯塔塔门旁的雪地上，三支海灯的烟蒂，都被雾打湿了。这里抽海灯的只有桐生一个人。' },
    ch3_glasses: { name: '瞭望廊上的眼镜', icon: 'glass',
      desc: '宫下的黑框眼镜，落在瞭望廊的铁地板上，离栏杆一步远。一条镜腿折弯了。人从栏杆上翻了下去，眼镜却留在了上面。栏杆高及胸口。' },
    ch3_fibers: { name: '栏杆上的呢料纤维', icon: 'cloth',
      desc: '瞭望廊铁栏杆的锈刺上，挂着几缕深蓝色的呢料纤维。厚实的毛呢，像是制服外套的料子。栏杆上的雾凇，在那一段被蹭掉了一大片。' },
    ch3_hut_phone: { name: '值守小屋的电话', icon: 'phone',
      desc: '灯塔值守小屋墙上的铁路专用电话（摇把式，和站长室、信号所挂在同一条线上）。0:10 时，听筒没有挂正，斜搭在钩子上。话筒的网眼里，结着一层呼气冻成的白霜——不久前，有人对着它说过很长时间的话。' },
    ch3_tide: { name: '潮汐表', icon: 'sand',
      desc: '值守小屋墙上的雾笛港潮汐表。12 月 22 日夜：22:30 起涨潮，满潮零时前后。海岸小路的沙滩段（约八十米）22:30 以后被淹到脚踝，凌晨一点半以后才退。沙滩上的脚印，全被潮水抹平了。' },
    ch3_shed: { name: '渔具仓的煤油圈', icon: 'lantern',
      desc: '海岸小路旁那间废弃渔具仓里。一只倒扣的木箱上，有一圈新鲜的煤油渍——马灯的底座放过的印子。仓里的泥地上，有人站着等过的鞋印，是长筒靴。雾里的小路，从仓门的缝里看得一清二楚。' },
    ch3_sb_frost: { name: '信号所门把手上的雾凇', icon: 'ice',
      desc: '12/23 早上。信号所的铁门把手上，结着一层完整的、毛茸茸的雾凇，像一只白手套。浓雾是昨晚八点前后起来的。只要有人握过一次门把手，雾凇就会被捏碎。' },
    ch3_sb_cold: { name: '冰冷的信号所', icon: 'lever',
      desc: '信号所的铁炉冰冷，炉膛里的灰是旧的，冻成了硬块。一排联锁杠杆的润滑油冻成了白色，没有被扳动过的痕迹。窗外的道岔上，冰壳完整，没有一道敲过的印子。' },
    ch3_sb_log: { name: '信号所的记录簿', icon: 'book',
      desc: '信号所台上的记录簿，大泽的字。最后一条：「12/20 15:10 港川站值班室来电：除雪车预定 25 日晨抵达。」12/22 那一页是空的。——这条专用线，至今还能打通港川站。' },
    ch3_rockshed: { name: '鸣岬的落石棚', icon: 'cable',
      desc: '半岛入口的落石棚，前段塌了，巨石和雪埋住了铁轨。雪面平整，没有任何人从外面翻进来的痕迹。悬崖一侧，铁路信号线的电线杆一根没倒，线还连着港川方向。' },
    ch3_ringcode: { name: '振铃码', icon: 'bell',
      desc: '站长室的交换板只有一盏来电灯，分不出是哪一台打来的；分辨的办法是振铃码。信号所是「长、长」，灯塔是「长、短、短」（12/19 到站那天大泽亲口讲过）。22:50 律接起电话之前，电话铃是这样响的：「叮——、叮、叮。」' },
    ch3_aoi_echo: { name: '葵的证词', icon: 'testimony',
      desc: '「22:52 前后，我从办公室过来，在门口探了个头。律律在打电话，我听见听筒里『呜——』一声，好近好响！然后过了一下下，窗外又『呜——』一声。我还以为是电话里有回声呢。」' },
    ch3_admin_post: { name: '22:36 的管理人帖', icon: 'pc',
      desc: '葵的笔记本电脑里，实况帖的记录。22:36，一条带「★管理人」标记、从手机发出的帖子：「【管理人】现场。今晚有独家。1997 年的『原本』。等着。」之后，再也没有管理人的帖子。' },
    ch3_notebook: { name: '宫下的笔记本', icon: 'note',
      desc: '宫下客房桌上的小笔记本。12/22 那一页：「21:45 桐生 灯塔（后台数据 200）」，下面一行是晚饭后添的，字很潦草：「22:00 ★独家（1997 原本）灯塔小屋」。没有写对方的名字。' },
    ch3_kiryu_word: { name: '桐生的证词', icon: 'testimony',
      desc: '「21:15 出门，21:45 在灯塔下见了宫下。他想把实况帖的 IP 记录卖给我，我说那是一张白纸，吵了一架。22:00 我就走了，那时他还好好的。回来经过沙滩那段，还没淹。走过渔具仓的时候，雾里有一股煤油味。22:25 回到仓库，一个人剪素材到十一点多。」' },
    ch3_hamada_word: { name: '浜田的证词', icon: 'testimony',
      desc: '「晚饭的时候，大泽先生给宫下先生添汤，弯下腰在他耳朵边上说了好一会儿话。说了什么我听不见。宫下先生听完，笑得像捡了钱似的。大泽先生那个人，平时跟谁都不多说一句的。」' },
    ch3_boots: { name: '大泽的靴子', icon: 'shoe',
      desc: '大泽的黑色长筒胶靴，晾在候车室的暖炉边。靴筒内侧，离底约十厘米处，一圈白色的盐渍，缝里卡着灰色的细沙。舔一下指头碰碰，是咸的。从站舍去信号所，只走铁轨旁的碎石路堤。' },
    ch3_printout: { name: '删帖请求与回复', icon: 'letter',
      desc: '大泽胸袋里被雾打湿的打印纸。2000 年 2 月，大泽托人寄给「八百万板」管理人的删帖请求：「我的妻子心脏不好，请删除我家的地址。」下面是管理人的回复：「网络是自由的。老头子，去找你的律师吧ｗ」——这条回复，被管理人自己顶到了帖子最上面。' }
  },

  explore: {
    ch3_day: {
      title: '12月22日 午后·自由行动',
      mode: 'free',
      start: 'platform',
      places: ['platform', 'waiting_room', 'stationmaster', 'patisserie', 'office', 'kiosk', 'yard', 'warehouse', 'maint_car', 'cape_path'],
      filter: 'cold',
      weather: 'fog',
      spots: {
        platform: [
          { anchor: 'lamp_far', label: '远端的月台灯', run: 'ch3_d_lamp' },
          { anchor: 'refuge', label: '待避空间', run: 'ch3_d_refuge' },
          { anchor: 'stop_button', label: '紧急停止按钮', run: 'ch3_d_button' }
        ],
        waiting_room: [
          { anchor: 'gate', label: '检票台', run: 'ch3_d_gate' },
          { anchor: 'speaker', label: '广播喇叭', run: 'ch3_d_speaker' },
          { anchor: 'timetable', label: '老时刻表板', run: 'ch3_d_timetable' }
        ],
        stationmaster: [
          { anchor: 'broadcast', label: '放送机', run: 'ch3_d_broadcast' },
          { anchor: 'switchboard', label: '交换板', run: 'ch3_d_switch' },
          { anchor: 'logbooks', label: '站务日志的书架', run: 'ch3_d_logbooks' }
        ],
        patisserie: [
          { anchor: 'marble', label: '大理石台', run: 'ch3_d_marble' }
        ],
        office: [
          { anchor: 'pc', label: '办公室的电脑', run: 'ch3_d_pc' }
        ],
        kiosk: [
          { anchor: 'shelves', label: '纪念品货架', run: 'ch3_d_shelves' }
        ],
        yard: [
          { anchor: 'signal_box', label: '远处的信号所', run: 'ch3_d_sbview' },
          { anchor: 'roundhouse', label: '扇形车库', run: 'ch3_d_roundhouse' }
        ],
        warehouse: [
          { anchor: 'vhs_decks', label: '录放机', run: 'ch3_d_decks' }
        ],
        maint_car: [
          { anchor: 'bars_window', label: '铁栅窗', run: 'ch3_d_bars' }
        ],
        cape_path: [
          { anchor: 'fishing_shed', label: '废弃的渔具仓', run: 'ch3_d_shed' },
          { anchor: 'beach', label: '沙滩段', run: 'ch3_d_beach' },
          { anchor: 'lighthouse_far', label: '雾里的灯塔', run: 'ch3_d_lfar' }
        ]
      },
      people: {
        waiting_room: [ { char: 'kariya', run: 'ch3_p_kariya', x: 110 }, { char: 'aoi', run: 'ch3_p_aoi', x: 360 } ],
        patisserie: [ { char: 'rin', run: 'ch3_p_rin', x: 250 } ],
        office: [ { char: 'miyashita', run: 'ch3_p_miya', x: 300 } ],
        kiosk: [ { char: 'hamada', run: 'ch3_p_hamada', x: 230 } ],
        yard: [ { char: 'tsuji', run: 'ch3_p_tsuji', x: 200 } ],
        warehouse: [ { char: 'kiryu', run: 'ch3_p_kiryu', x: 340 } ],
        maint_car: [ { char: 'soma', run: 'ch3_p_soma', x: 150 }, { char: 'sakura', run: 'ch3_p_sakura', x: 330 } ],
        cape_path: [ { char: 'osawa', run: 'ch3_p_osawa', x: 260 } ]
      },
      done: { need: ['flag:ch3_d_osawa', 'flag:ch3_d_tsuji', 'flag:ch3_d_miya', 'flag:ch3_d_kiryu', 'flag:ch3_d_rin', 'ch3_osawa_walk'],
              run: 'ch3_day_end', prompt: '雾越来越浓了。回站舍去吧？' }
    },

    ch3_inv1: {
      title: '搜查开始·雾笛岬（深夜）',
      mode: 'investigate',
      start: 'lighthouse',
      places: ['lighthouse', 'lighthouse_top', 'keeper_hut', 'cape_path'],
      filter: 'night',
      weather: 'fog',
      spots: {
        lighthouse: [
          { anchor: 'rocks', label: '岩石上的宫下', run: 'ch3_i_body' },
          { anchor: 'door', label: '塔门', run: 'ch3_i_door' },
          { anchor: 'tower', label: '塔身', run: 'ch3_i_tower' },
          { anchor: 'path', label: '来时的小路', run: 'ch3_i_lpath' }
        ],
        lighthouse_top: [
          { anchor: 'railing', label: '铁栏杆', run: 'ch3_i_railing' },
          { anchor: 'floor', label: '瞭望廊的地板', run: 'ch3_i_gfloor' },
          { anchor: 'lamp', label: '大透镜', run: 'ch3_i_lamp' },
          { anchor: 'fog', label: '雾', run: 'ch3_i_view' }
        ],
        keeper_hut: [
          { anchor: 'phone', label: '墙上的专用电话', run: 'ch3_i_phone' },
          { anchor: 'shelf', label: '旧架子', run: 'ch3_i_shelf' },
          { anchor: 'desk', label: '桌子', run: 'ch3_i_desk' },
          { anchor: 'stove', label: '铁炉', run: 'ch3_i_hstove' }
        ],
        cape_path: [
          { anchor: 'fishing_shed', label: '渔具仓', run: 'ch3_i_shed' },
          { anchor: 'beach', label: '被淹的沙滩段', run: 'ch3_i_beach' },
          { anchor: 'path', label: '雪中的小路', run: 'ch3_i_cpath' }
        ]
      },
      people: {
        lighthouse: [ { char: 'kariya', run: 'ch3_q_kariya1', x: 120 }, { char: 'kiryu', run: 'ch3_q_kiryu1', x: 400 } ]
      },
      done: { need: ['ch3_body', 'ch3_watch', 'ch3_butts', 'ch3_glasses', 'ch3_fibers', 'ch3_hut_phone', 'ch3_tide', 'ch3_shed'],
              run: 'ch3_inv1_end', prompt: '灯塔这边查完了。天亮以前先回站里吧？' }
    },

    ch3_inv2: {
      title: '12月23日 早晨·搜查',
      mode: 'investigate',
      start: 'signal_box',
      places: ['signal_box', 'rock_shed', 'stationmaster', 'office', 'miya_room', 'warehouse', 'waiting_room', 'kiosk', 'patisserie'],
      custom: {
        miya_room: { bg: 'guest_room', name: '客房（宫下的房间）', area: 'station' }
      },
      filter: 'cold',
      weather: 'fog',
      spots: {
        signal_box: [
          { anchor: 'door', label: '铁门的把手', run: 'ch3_i_sbdoor' },
          { anchor: 'stove', label: '铁炉', run: 'ch3_i_sbstove' },
          { anchor: 'levers', label: '联锁杠杆', run: 'ch3_i_levers' },
          { anchor: 'logbook', label: '记录簿', run: 'ch3_i_sblog' },
          { anchor: 'phone', label: '专用电话', run: 'ch3_i_sbphone' },
          { anchor: 'window', label: '大窗', run: 'ch3_i_sbwindow' }
        ],
        rock_shed: [
          { anchor: 'collapse', label: '塌方', run: 'ch3_i_collapse' },
          { anchor: 'cliff', label: '悬崖边的电线杆', run: 'ch3_i_rcable' }
        ],
        stationmaster: [
          { anchor: 'switchboard', label: '交换板', run: 'ch3_i_switch' },
          { anchor: 'broadcast', label: '放送机', run: 'ch3_i_smbroadcast' },
          { anchor: 'window', label: '朝月台的窗', run: 'ch3_i_smwindow' },
          { anchor: 'drawer', label: '写字台的抽屉', run: 'ch3_i_drawer' }
        ],
        office: [
          { anchor: 'pc', label: '电脑', run: 'ch3_i_pc' }
        ],
        miya_room: [
          { anchor: 'desk', label: '书桌', run: 'ch3_i_notebook' },
          { anchor: 'bag', label: '笔记本电脑包', run: 'ch3_i_mbag' },
          { anchor: 'pillow', label: '枕头', run: 'ch3_i_mpillow' }
        ],
        warehouse: [
          { anchor: 'edit_desk', label: '编辑台', run: 'ch3_i_editdesk' }
        ],
        waiting_room: [
          { anchor: 'stove', label: '暖炉边晾着的靴子', run: 'ch3_i_boots' },
          { anchor: 'gate', label: '检票台', run: 'ch3_i_gate' }
        ],
        kiosk: [
          { anchor: 'window', label: '朝月台的小窗', run: 'ch3_i_kwindow' }
        ],
        patisserie: [
          { anchor: 'drying_rack', label: '沥水架', run: 'ch3_i_rack' }
        ]
      },
      people: {
        signal_box: [ { char: 'kariya', run: 'ch3_q_kariya2', x: 100 } ],
        office: [ { char: 'aoi', run: 'ch3_q_aoi', x: 120 } ],
        warehouse: [ { char: 'kiryu', run: 'ch3_q_kiryu2', x: 330 } ],
        waiting_room: [ { char: 'osawa', run: 'ch3_q_osawa', x: 120 }, { char: 'tsuji', run: 'ch3_q_tsuji', x: 380 } ],
        kiosk: [ { char: 'hamada', run: 'ch3_q_hamada', x: 230 } ],
        patisserie: [ { char: 'rin', run: 'ch3_q_rin', x: 220 }, { char: 'sayo', run: 'ch3_q_sayo', x: 340 } ]
      },
      done: { need: ['ch3_sb_frost', 'ch3_sb_cold', 'ch3_sb_log', 'ch3_rockshed', 'ch3_ringcode', 'ch3_aoi_echo', 'ch3_admin_post',
                     'ch3_notebook', 'ch3_kiryu_word', 'ch3_hamada_word', 'ch3_boots', 'flag:ch3_q_osawa'],
              run: 'ch3_inv2_end', prompt: '十点快到了。去候车室——检票吧。' }
    }
  },

  games: {
    // 1. 第一层：「吵架的时候推下去的」→ 22:36 他还在发帖
    ch3_g1: {
      type: 'debate', title: '证言交锋',
      ammo: ['ch3_watch', 'ch3_admin_post', 'ch3_glasses', 'ch3_butts', 'ch3_notebook'],
      lines: [
        { who: 'aoi', expr: 'think', text: '宫下先生的笔记本上写着「21:45 桐生 灯塔」——{约他去灯塔的}，就是桐生先生。' },
        { who: 'hamada', expr: 'angry', text: '灯塔门口一地的 {海灯烟头}！这屋子里抽那个牌子的，还有谁？' },
        { who: 'tsuji', expr: 'shock', text: '那……那就是{九点四十五分吵架的时候}，一下子推下去的吧……' },
        { who: 'kariya', expr: 'think', text: '表停在 22:41。可是表是{可以拨的}。凶手完事之后拨一下，谁也看不出来。' }
      ],
      answer: { line: 2, weak: 0, ammo: 'ch3_admin_post' },
      hint: '「吵架的时候」——那是 21:45 到 22:00。可是在那之后，宫下先生还在做一件谁都看得见的事。',
      wrong: '……不对。要驳倒的是「他什么时候死的」。有一样东西，比表更难拨。'
    },
    // 2. 推理回廊：22:36～22:41，每个人在哪里
    ch3_g2: {
      type: 'logic', title: '推理回廊',
      questions: [
        { q: '22:36 宫下先生还在灯塔顶上发帖，潜水表停在 22:41。他是什么时候坠落的？', opts: ['21:45～22:00 争吵的时候', '22:36～22:41 之间', '23:00 以后'], a: 1 },
        { q: '从站舍沿海岸小路走到灯塔，要多久？', opts: ['十分钟', '二十五分钟', '一个钟头'], a: 1 },
        { q: '22:30 还在候车室打毛线的浜田小姐，能在 22:41 站在灯塔顶上吗？', opts: ['能，跑过去就行', '不能——十一分钟走不完二十五分钟的路', '能，她走的是近路'], a: 1 },
        { q: '22:50 从信号所打来电话的大泽先生呢？', opts: ['能——信号所就在灯塔旁边', '能——他先打电话，再去灯塔', '不能——信号所离灯塔一点六公里，九分钟到不了'], a: 2 },
        { q: '那么，22:36～22:41 之间，没有任何人能说清他在哪里的人是——', opts: ['桐生先生', '辻先生', '刈谷先生'], a: 0 }
      ],
      hint: '把每个人在 22:36～22:41 的位置，和「到灯塔要二十五分钟」放在一起想。'
    },
    // 3. 时刻表推理：22:50 那通电话里的声音
    ch3_g3: {
      type: 'sequence', title: '时刻表推理',
      prompt: '22:50，站长室。把那通电话前后，你听见的声音按先后顺序排好。',
      items: [
        { t: '22:50:00', text: '站长室的来电灯亮起，铃声响了' },
        { t: '22:50:06', text: '律接起电话。大泽的声音：「我在信号所。」' },
        { t: '22:50:21', text: '听筒里：一声近得震耳的「呜——」' },
        { t: '22:50:26', text: '窗外：远远地，同样长的一声「呜——」' },
        { t: '22:50:51', text: '听筒里：下一声「呜——」' },
        { t: '22:52:10', text: '葵在门口探头：「电话里有回声？」' },
        { t: '22:58:00', text: '大泽挂断了电话' }
      ],
      hint: '雾笛三十秒响一次。听筒里那一声和窗外那一声——哪一声先到？两声之间，你数到了几？'
    },
    // 4. 推理回廊：声学
    ch3_g4: {
      type: 'logic', title: '推理回廊',
      questions: [
        { q: '零下的空气里，声音一秒钟大约走多远？', opts: ['三十三米', '三百三十米', '三千三百米'], a: 1 },
        { q: '雾笛从灯塔传到站长室的窗外（一点七公里），要多久？', opts: ['大约半秒', '大约十七秒', '大约五秒'], a: 2 },
        { q: '电话线里的声音，从话筒传到听筒要多久？', opts: ['几乎一瞬间', '和空气里一样，一秒三百三十米', '大约五秒'], a: 0 },
        { q: '如果打电话的人在信号所（离灯塔一点六公里），听筒里的雾笛和窗外的雾笛会相差多少？', opts: ['几乎同时——不到半秒', '大约五秒', '正好三十秒'], a: 0 },
        { q: '实际上，听筒里的那一声「近得震耳」，窗外的那一声晚了五秒。打电话的人离雾笛有多远？', opts: ['一点六公里', '三百米', '就在灯塔旁边'], a: 2 },
        { q: '灯塔旁边，挂在这条共线电话上的话机是——', opts: ['港川站的电话', '灯塔值守小屋的电话', '信号所的电话'], a: 1 }
      ],
      hint: '辻先生在调车场说过：看见汽笛的白汽，要过几秒才听见声音。声音走得慢，电走得快。'
    },
    // 5. 出示证据：振铃码
    ch3_g5: {
      type: 'present',
      prompt: '那通电话不是从信号所打来的——在接起听筒之前，就已经告诉了你这一点的东西是——',
      answer: 'ch3_ringcode',
      hint: '站长室的交换板只有一盏灯。三台话机，靠什么分辨是谁打来的？',
      wrong: '……不对。在我接起电话之前，它就已经响过了。'
    },
    // 6. 证言交锋：信号所
    ch3_g6: {
      type: 'debate', title: '证言交锋',
      ammo: ['ch3_sb_frost', 'ch3_sb_log', 'ch3_fibers', 'ch3_osawa_walk', 'ch3_hut_phone'],
      lines: [
        { who: 'osawa', expr: 'normal', text: '我在信号所，{进进出出}，敲了好几趟道岔上的冰。敲开了，才回来的。' },
        { who: 'kariya', expr: 'think', text: '信号所离站舍{只有三百米}。来回一趟，用不了十分钟。' },
        { who: 'hamada', expr: 'normal', text: '昨晚那么大的雾，从这边{谁也看不见信号所的灯}，这倒是真的。' },
        { who: 'tsuji', expr: 'think', text: '共线电话嘛，{三台话机挂在一条线上}，谁打来，三台都会响……' }
      ],
      answer: { line: 0, weak: 0, ammo: 'ch3_sb_frost' },
      hint: '早上去信号所，你在推开那扇铁门之前，手碰到了什么？',
      wrong: '……不对。要找的，是信号所里「一个晚上都没有人来过」的痕迹。'
    },
    // 7. 对峙：大泽
    ch3_g7: {
      type: 'rebuttal', who: 'osawa',
      blades: ['靴筒里的海水盐渍和细沙', '22:30 以后沙滩段被淹', '他每天走海岸小路散步'],
      lines: [
        { expr: 'normal', text: '我是沿着{铁轨旁的路堤}走的。来回都是。' },
        { expr: 'think', text: '裤脚湿透，是因为{路堤上的雪化了}，渗进了靴子。' },
        { expr: 'sad', text: '那样的雾，从站舍这边，{谁也看不见我在哪里}。' }
      ],
      answer: { line: 1, weak: 0, blade: 0 },
      hint: '雪化成的水，和他靴子里留下的东西——味道一样吗？',
      wrong: '……不，这一刀砍不倒他。他最拿得出手的，是那双湿透的靴子的「理由」。'
    },
    // 8. 真相重演
    ch3_g8: {
      type: 'reconstruct',
      panels: [
        { text: '晚饭时，凶手给宫下添汤，在他耳边用【？】作诱饵，约他十点一个人去灯塔。', opts: ['夜枭的真名', '1997 年的原始站务日志', '一笔钱'], a: 1 },
        { text: '21:30，凶手说要【？】，提着马灯出了门——走上的却是海岸小路。', opts: ['去信号所敲道岔的冰', '去月台巡视', '去保线小屋取工具'], a: 0 },
        { text: '雾里传来灯塔下的争吵声。凶手拧小马灯，躲进【？】，等桐生走过去。', opts: ['值守小屋', '灯塔里', '渔具仓'], a: 2 },
        { text: '22:10，凶手在值守小屋给宫下看了【？】。宫下笑了：「原来是你啊，老头子。」', opts: ['删帖请求和回复的打印件', '原始日志', '夜枭的信'], a: 0 },
        { text: '宫下爬上瞭望廊找信号，22:36 用手机发帖。22:40，凶手【？】。', opts: ['从背后勒住了他', '把他推下了瞭望廊', '把他锁在了塔里'], a: 1 },
        { text: '22:50，凶手在值守小屋摇出振铃【？】，对站长室说：「我在信号所。」', opts: ['长、长', '短、短、短', '长、短、短'], a: 2 },
        { text: '八分钟的通话里，雾笛每三十秒一声——听筒里一遍，【？】之后窗外又一遍。', opts: ['五秒', '半秒', '三十秒'], a: 0 },
        { text: '凶手蹚过【？】走回车站。23:25：「道岔的冰敲开了。」', opts: ['铁轨旁的路堤', '涨潮淹没的沙滩段', '落石棚下的隧道'], a: 1 }
      ]
    },
    // 9. 投票
    ch3_g9: {
      type: 'vote',
      prompt: '把宫下透推下瞭望廊的人是——请投下你的一票。',
      options: ['kiryu', 'osawa', 'hamada', 'tsuji', 'kariya', 'aoi'],
      answer: 'osawa'
    }
  },

  script: String.raw`

# ch3_start
@title 第三章|雾笛之声
@bgm stop
@poem 第三班车，雾笛响，\n响两遍的是谁的声音。
@bg platform
@weather fog
@filter cold
@caption 12月22日 14:10 月台
@bgm snow
: 午后，海上起雾了。
: 白色的雾从调车场那头漫过来，先吞掉了信号所，又吞掉了转车台，最后在月台雨棚的边上停住，像一堵慢慢往前推的墙。
: 上午的检票结束还不到两个钟头。保线车的铁栅窗后面，现在关着两个人。
> 相马先生，佐仓小姐。
> 两个人都承认了。两个人都说，是一封信让他们想起了自己是谁。
> ——而写信的人，还在这座车站里。
@se foghorn
: 呜————。
: 一声低沉的长音，从雾的深处滚过来，震得雨棚的铁皮嗡嗡地响。
@show sayo[surprise] C
sayo: ……哇。吓我一跳～
sayo: 律君，刚才那是什么？鲸鱼？
ritsu: 雾笛。东北边雾笛岬的灯塔，起雾就会自动响。
sayo: 原来这就是「雾笛」……这个车站的名字～
@show tsuji[smile] R
tsuji: 没错没错！就是它！
: 辻一平从雨棚的柱子后面钻出来。红马甲上的徽章叮叮当当，手里捏着一只秒表。
tsuji: 到站那天在调车场掐过一回，今天雾大，再确认一次！七濑先生、乌丸小姐，请安静一下——马上就是下一声了。
@se foghorn
: 呜————。
tsuji: ……停！
: 辻按下秒表，又按了一下。他凑近表盘，眼睛亮得吓人。
tsuji: 三十秒整！一声两秒！跟三十年前的资料上写的一模一样！
tsuji: 雾笛岬的雾笛，昭和七年装的，后来换过两次机器，可是间隔从来没改过——三十秒一声，一声两秒。
tsuji: 整个半岛都听得见。以前的渔船，就是听着它回港的。
sayo[smile]: 辻先生连这个都要掐表啊～
tsuji[smile]: 那当然！这可是雾笛线最后一个冬天的雾笛！
tsuji: 我要把它录下来，三十秒一声，录满一整盘带子……
@hide
: 雾笛又响了一声。辻手忙脚乱地掏出录音机，跑到雨棚外面去了。
@show sayo[sad] C
sayo: ……律君。
ritsu: 嗯。
sayo: 上午检票的时候，铃酱一直站在检票台后面倒茶。
sayo: 大家说她的时候……她的手，一直在抖。茶都洒出来了。
sayo: 我想等一下去工房看看她。……可以吗？
ritsu: 那是你的事，不用问我。
sayo[smile]: 嘿嘿，我就是想听你这么说～
@hide
@se footsteps
: 雨棚下，大泽源藏走了过来。旧站长帽、深蓝色的站长制服外套、白手套。手里提着一盏擦得锃亮的马灯。
@show osawa[normal] C
osawa: 七濑先生。
ritsu: 大泽先生。要出门？
osawa: 散步。每天这个时候，走一趟海岸小路，到灯塔，再回来。
osawa: 雾天，提盏灯。……没别的事。
: 他微微点了一下头，从月台的员工门走了出去。雾很快吞掉了他的背影，只剩马灯的一点黄光，晃了几下，也不见了。
@hide
> 1997 年 12 月 24 日。那一夜，这个人是雾笛站的站长。
> 到站那天，我想看那一年的站务日志，他说：「都是些天气。」
> ——这座车站里，知道那一夜的人，比我以为的要多。
@se foghorn
: 呜————。
@caption 12月22日 14:30 月台
: 检票之前，还有一整个下午，和一整个晚上。
@explore ch3_day

// ================= 日常·调查点 =================

# ch3_d_lamp
: 月台远端，没有雨棚。积雪上立着一盏孤零零的月台灯。
: 雾太浓了，从这里已经看不清站舍的窗户。灯柱上的漆剥落了一块，露出底下更旧的一层绿漆。
> 「八年前坏过。」——大泽先生说完那一句，就闭上了嘴。
> 父亲站过的地方，大概就在这里。
@return

# ch3_d_refuge
: 月台边缘下方的凹槽。深约六十厘米，高约七十厘米。掉下轨道的人，可以缩进去躲过列车。
: 律蹲下来。这一格的里侧，有一根被积雪埋住的排水管，把凹槽挡掉了一半。
> 「大人钻不进去的那一格。」
> 一个孩子，大概正好。
@return

# ch3_d_button
: 远端的柱子上，一只红色的紧急停止按钮。按下去，进站列车的信号会变红，警报会响。
: 盖子上落着一层薄霜。律没有碰它。
> 离月台边缘……三步。
@return

# ch3_d_gate
: 候车室北侧的木造检票口，如今是酒店的茶点台。台面上摆着茶壶、茶杯和一碟蛋白霜饼干。
: 台子靠站长室的那一头，嵌着一只黄铜色的「发车铃按钮」。按下它，全站就会响起发车旋律。
: 铃每天在这里给客人倒茶。上午的检票，她也一直站在这后面。
@return

# ch3_d_speaker
: 挑高的天花板角落里，一只老式广播喇叭。现在它是安静的。
: 窗外，雾笛隔一会儿就响一声。闷闷的，像从很远的水底下传过来。
@return

# ch3_d_timetable
: 老时刻表板。最下面一行的白漆字：「末班　雾笛着　23:40」。
: 有人在旁边用铅笔写了一个很小的「终」字。不知道是哪一年写的。
@return

# ch3_d_broadcast
@if ch3_d_broadcast_done -> ch3_d_broadcast2
@set ch3_d_broadcast_done
: 站长室左墙，1978 年的卡带式放送机。十个卡槽，插着一盘一盘无限循环的广播卡带。每个卡槽下面，有一只小小的定时转盘。
: 律弯腰看着那些卡槽。有几盘卡带的标签角上，用铅笔写着日期；有几盘的标签是空白的。七号和九号卡槽是空的，什么也没插。
@se door
@show rin[surprise] C
rin: 啊——七濑先生？
: 铃端着一只托盘站在门口。托盘上是一壶茶和两只杯子。
rin: 对、对不起！我以为大泽先生在……我每天这个时候给他送茶的。
ritsu: 大泽先生去散步了。
rin[smile]: 啊，对哦。今天有雾，他更不会不去了。
: 铃把托盘放在写字台上，看见律在看放送机，也凑了过来。
rin: 这台机器好老哦。大泽先生说，比我的年纪还大一倍呢。
rin: 卡带坏了的时候，要拆开来，把断掉的带子斜着剪一刀……
: 铃的话停住了。
rin[shock]: ……
rin: ……我、我是说，我好像在哪里……看过别人这么弄。
rin[smile]: 茶、茶要凉了！七濑先生也喝一杯吧！
@hide
: 她倒了茶，几乎是逃出了站长室。托盘上的另一只杯子，忘了拿走。
> 斜着剪一刀。昨天在工房，她剪胶带的时候，也是斜着剪的。
> 她的哥哥，冰见朔。1997 年的站员，负责检票，也负责维护广播装置。
@return

# ch3_d_broadcast2
: 放送机安安静静地蹲在墙边。十个卡槽，十只定时转盘。
: 谁把转盘拨到几点，只要走进这间屋子，谁都做得到。
@return

# ch3_d_switch
: 铁路专用电话的交换板。黑色的面板上，只有一盏小小的「来电」指示灯。
: 站长室、信号所、雾笛灯塔的值守小屋——三台话机挂在同一条线上。哪一台打来，这盏灯都一样地亮。
> 到站那天导览的时候，大泽先生说过分辨的办法。
> 振铃码。信号所打来是「长、长」；灯塔打来是「长、短、短」。
> 一台摇把电话，摇得长一点、短一点，就是名字。
@return

# ch3_d_logbooks
@if ch3_d_logbooks_done -> ch3_d_logbooks2
@set ch3_d_logbooks_done
: 书架上，一排褪色的站务日志，按年份排着。1997 年的那一本，书脊比别的都新一点。
: 律犹豫了一下，把它抽了出来。
: 翻到 12 月 24 日。
: 「天气：雪，22:30 止。月台照明正常。融雪剂已撒布。23:38 下行末班列车，远端，人身事故。」
> 「照明正常」。
> 这一页的字，比前后几页都工整。像是誊写过一遍。
: 律把日志合上，放回原处。
@return

# ch3_d_logbooks2
: 1997 年的那一本，还插在原来的位置。律没有再抽出来。
@return

# ch3_d_marble
: 大理石台上，一只铜盆里打好的蛋白霜，尖角挺挺地立着。旁边摆着一排烤盘，铺好了油纸。
@return

# ch3_d_pc
: 办公室的电脑。显像管屏幕上开着「八百万板」的实况帖，已经是 Part 11 了。
: 帖子滚得飞快。「管理人在吗ｗ」「管理人本人就在雾笛站？真的假的」「八号车票ｗｗｗ」
: 有人在帖子里贴出了宫下的照片。是网友从葵到站那天的博客里扒出来的合影，宫下缩在角落，脸被红圈圈了出来。
@return

# ch3_d_shelves
: 小卖部的货架上，摆着雾笛线的纪念明信片：雪中的蒸汽机车、转车台、雾里的白色灯塔。
: 一张明信片的背面印着：「雾笛岬灯塔　高二十二米　距雾笛站约一点七公里」。
@return

# ch3_d_sbview
: 从站舍北侧望出去，调车场北口的路堤上，本来能看见信号所的小屋。离这里三百米。
: 现在，那里只有一片白。雾把它整个吃掉了。
@return

# ch3_d_roundhouse
: 扇形车库的大门开着一扇。黑暗里，K12-7 蒸汽机车的轮廓蹲在 1 号车位上，后面拖着长长的煤水车。
: 这是整个车站里，最大的一列火车。
@return

# ch3_d_decks
: 剧组的两台便携 VHS 录放机，并排放在编辑台上。旁边堆着标着日期的素材带。
: 最上面一盘的标签是东云的字：「12/21 派对 B 机位」。
@return

# ch3_d_bars
: 保线车木造车厢的窗上，焊着一排铁栅。铁栅上结满了白霜。
: 车厢里的铁炉烧着，从窗缝里透出一点暖黄的光。
@return

# ch3_d_shed
: 海岸小路旁，一间废弃的渔具仓。木门半开，里面堆着烂渔网和倒扣的木箱。
: 从门缝里往外看，小路一清二楚。从小路上往里看，什么都看不见。
@return

# ch3_d_beach
: 小路在这里下到海边，有八十米左右是贴着沙滩走的。沙子被冻得发硬，浪花在几步之外卷上来又退下去。
: 退潮的时候，这里是干的。
@return

# ch3_d_lfar
: 雾的尽头，隐隐约约立着一根白色的影子。雾笛岬的灯塔。
@se foghorn
: 呜————。
: 声音从那根影子的方向推过来。离得越近，就越不像声音，像一面墙。
@return

// ================= 日常·人物 =================

# ch3_p_osawa
@if ch3_d_osawa -> ch3_p_osawa2
@set ch3_d_osawa
: 律沿着海岸小路走了十几分钟，在渔具仓旁边追上了那一点马灯的黄光。
@show osawa[normal] C
osawa: ……七濑先生。
ritsu: 打扰您散步了。
osawa: 没有。
: 两个人并肩走了一段。浪声在左手边，一下一下。
osawa: 每天下午，走到灯塔，再走回来。单程二十五分钟。
osawa: 四年了。下雨下雪，都走。
ritsu: 四年前开始的？
osawa: ……和子走了以后，在家里坐不住。
: 他没有解释「和子」是谁。律也没有问。
@se foghorn
: 呜————。
osawa: 雾笛，起雾就响。三十秒一声，一声两秒。
osawa: 灯塔到站舍，一点七公里。到信号所，一点六公里，差不多远。
osawa: 半岛上不管在哪儿，都听得见。
: 小路下到了海边，贴着一段灰白的沙滩。
osawa: 今晚十点半涨潮。这一段，会淹到脚踝。
osawa: 半夜别走这条路，七濑先生。鞋会湿。
@get ch3_osawa_walk
ritsu: 大泽先生。
ritsu: 1997 年 12 月 24 日的事，您能告诉我吗？
: 大泽的脚步，停了半拍。
: 马灯在他手里轻轻晃了一下。
osawa: ……
osawa: 有些话，当着人的面，我说不出来。
osawa: 对不住，七濑先生。
@hide
: 他朝律欠了欠身，提着马灯，继续往雾里走去。灯塔的方向。
> 当着人的面，说不出来。
> ——那么，不当着人的面呢？
@return

# ch3_p_osawa2
@show osawa[normal] C
osawa: ……散步的路，就这么一条。
osawa: 今晚十点半涨潮。七濑先生，别走海边。
@hide
@return

# ch3_p_tsuji
@if ch3_d_tsuji -> ch3_p_tsuji2
@set ch3_d_tsuji
@show tsuji[smile] C
tsuji: 七濑先生！您听见了吗？刚才那一声，我在这里也录到了！
: 辻蹲在调车场的雪里，录音机的话筒冲着雾。
tsuji: 您知道吗，以前拍蒸汽机车，我最喜欢站在一公里外的山坡上。
tsuji: 机车拉汽笛的时候，先看见烟囱旁边冒出一团白汽——
tsuji: 数一、二、三，才听见「呜——」。
ritsu: 三秒。
tsuji: 对！声音一秒钟大概走三百三十米，冬天冷，还要慢一点点。一公里，就是三秒。
tsuji[smile]: 所以看见白汽的那一刻按快门，录音机里的汽笛声，要往后挪三秒才对得上画面。
tsuji: 嘿嘿，这是只有铁道迷才在乎的事。
ritsu: 不，很有用。
: 辻挠了挠头，像是第一次被人这么说，有点不知道该怎么办。
tsuji: 七濑先生……那个，上午的检票，我一句话也没说上。
tsuji[sad]: 我这个人，一害怕，舌头就打结。
tsuji: 我带了好多东西来。照片，录像，录音……都是雾笛线的。
tsuji: 有些东西，是一辈子只能拍到一次的。
tsuji[think]: 铁道迷最怕的，就是丢东西。房子着火了，先抱出来的不是存折，是底片。
tsuji[smile]: 所以啊——最珍贵的东西，我藏在最大的火车里。
ritsu: ……最大的火车？
tsuji[surprise]: 啊、啊哈哈！开玩笑的！铁道迷的笑话！
tsuji: 我、我去录下一声了！
@hide
: 辻抱着录音机，一溜烟跑进了雾里。
@return

# ch3_p_tsuji2
@show tsuji[smile] C
tsuji: 三十秒一声，一声两秒……七濑先生，雾笛是不会骗人的。
tsuji: 它只会一遍、一遍地响。
@hide
@return

# ch3_p_miya
@if ch3_d_miya -> ch3_p_miya2
@set ch3_d_miya
@show miyashita[dark] C
: 宫下透缩在办公室的转椅里，连帽衫的帽子扣在头上。笔记本电脑的屏幕光照着他苍白的脸。
miyashita: ……侦探君。来看八号车票的笑话？
ritsu: 来上网。
miyashita: 哈。随便你。
miyashita: 夜枭把我扒出来了。管理人本人，独立媒体，ｗｗｗ。
miyashita: 现在全板都在问我「删帖请求能不能处理一下」，模仿我当年的回复。很有创意嘛，这帮人。
ritsu: 你当年是怎么回复的？
miyashita[smile]: 「网络是自由的」。
miyashita: 我到现在也是这么想的。帖子是网友写的，地址是网友扒的，石头是别人扔的。管理人只是房东。
miyashita: 房东不对房客的言论负责。这是常识。
: 宫下的手指在触摸板上滑了一下。屏幕上，实况帖的计数器在跳。
miyashita[dark]: 不过，被人当猴耍，我也不爽。
miyashita: 夜枭在我的板上开帖，用我的服务器放它的「审判」——它的每一个帖子，我都看得见后台。
miyashita: 管理人看得到的东西，比你们想的多得多。
ritsu: 比如？
miyashita[smile]: 比如，等我卖个好价钱的时候，你在电视上就看到了ｗ
miyashita: 我已经约好买家了。今晚。
miyashita: 再比如——灯塔顶上，有一格手机信号。昨天我爬上去试过。全半岛唯一的一格。
miyashita: 到时候，我在那上面直接发帖。谁也拦不住。
ritsu: 宫下先生。这座车站里，已经死了两个人。
miyashita: 所以呢？侦探君要保护我？
miyashita[dark]: ……你父亲的那个帖子，当年是我加的精哦。
miyashita: 「刑警推落事件の犯人特定スレ」。点击数是那一年的板内第三名ｗ
: 律没有说话。
: 宫下看着他的脸，像在等一个反应。等了一会儿，没等到，就无趣地转回了屏幕。
miyashita: ……无聊。侦探君真是不上镜。
@hide
@return

# ch3_p_miya2
@show miyashita[normal] C
miyashita: 还有事？我很忙的。
miyashita: 今晚有大新闻。等着看吧，侦探君ｗ
@hide
@return

# ch3_p_kiryu
@if ch3_d_kiryu -> ch3_p_kiryu2
@set ch3_d_kiryu
@show kiryu[normal] C
: 货物仓库里烟雾缭绕。桐生冬马坐在编辑台前，脚翘在器材箱上，指间夹着一支海灯。
kiryu: 哟，名侦探。
kiryu: 「真相追击」剧组，如今只剩我一个了。导演死了，摄影师进了保线车。
kiryu: 这期节目要是能播，收视率肯定破纪录。
ritsu: 你还在剪素材？
kiryu: 习惯。手上不剪点什么，脑子就停不下来。
: 他吐出一口烟，看着烟在监视器的蓝光里散开。
kiryu: 刚才那个管理人小子来找过我。
kiryu: 说有东西要卖。「电视台一定感兴趣的东西」。开价不低。
ritsu: 你会买吗？
kiryu[dark]: ……名侦探，你知道电视台和那种板子是什么关系吗？
kiryu: 我们喂它，它喂我们。我们播一期，他们扒一个人；他们扒出一个人，我们再做一期。
kiryu: 谁也不用对谁负责。多好的买卖。
: 桐生把烟按灭在一只空罐头里。罐头里已经插满了烟头。
kiryu: 我还没想好去不去。……大概会去吧。去了，至少能当着他的面骂一句。
ritsu: 桐生先生。2000 年的那期节目——
kiryu[angry]: 不聊那个。
: 话说得很快。快得像是早就等着律问出口。
kiryu: ……今天不聊。
@hide
@return

# ch3_p_kiryu2
@show kiryu[normal] C
kiryu: 还有事？我这儿只有烟和素材。
kiryu: 你一样都不要吧。
@hide
@return

# ch3_p_rin
@if ch3_d_rin -> ch3_p_rin2
@set ch3_d_rin
@show rin[normal] C
: 甜点工房里暖烘烘的。铃站在大理石台前，用打蛋器一下一下地打着蛋白。
: 她的眼睛有点肿。
rin: 七濑先生……
rin[smile]: 啊，您要喝茶吗？还是……对了，有刚烤好的饼干边角——
ritsu: 不用忙。
ritsu: 上午的检票，辛苦你了。
rin[sad]: ……
: 铃的手停了一下，又继续打。
rin: 大家说我的时候……我其实觉得，说得也没错。
rin: 我是冰见家的女儿。我用了假名字。我站在检票台后面，什么都没说。
rin[smile]: 被怀疑是应该的。……没关系的。
rin: 相马师傅在保线车里，还托小夜姐带话给我，说黄油要提前一小时拿出来。
rin: 他都那样了，还在担心黄油。……我是不是很没用。
ritsu: 你没有做错的事，不用替它道歉。
: 铃抬起头看着律。看了一会儿，又低下头，把铜盆转了半圈。
rin: ……今晚十点，小夜姐和葵小姐要来工房。我们说好了，一起做蛋白霜饼干。
rin[smile]: 葵小姐说要拍下来放到博客上，说「这个好上镜！」。
rin: 七濑先生也来吗？烤好了，第一盘给您。
ritsu: 我不太上镜。
rin[smile]: 嘿嘿……那就不拍您，只给您吃。
@hide
@return

# ch3_p_rin2
@show rin[smile] C
rin: 十点！小夜姐说她要负责试吃，所以一定会来的～
rin[surprise]: ……啊，我学小夜姐说话了。
@hide
@return

# ch3_p_kariya
@show kariya[normal] C
: 刈谷宗弘坐在暖炉边，黑色长大衣搭在膝上，正在翻他那本警察手册。
kariya: 律君。
kariya: 第二起了。……在我这个当警察的眼皮底下。
kariya: 塌方的另一边，港川署的同事们大概急疯了吧。可是他们过不来，我也出不去。
ritsu: 你一个人撑到现在，已经很了不起了。
kariya[smile]: 被你夸，我可受不起。
kariya[think]: ……宫下那小子，一个人关在办公室里，谁也不理。
kariya: 被夜枭点了名的人，下一个会轮到谁，谁也说不准。今晚我会多巡几趟。
kariya: 律君。
kariya: 你父亲的那一夜……我写在报告里的，都是我看见的。
kariya: 有什么想问的，随时来找我。
@hide
> 刈谷宗弘。1997 年，以「偶然在场的现职警察」的身份接手现场的人。
> 他说「随时」。可这八年，我一次也没有去问过。
@return

# ch3_p_aoi
@show aoi[smile] C
aoi: 律律～！你看你看，实况帖 Part 11 了！
aoi: 每三分钟就满一页，比过年的红白还热闹！
: 葵把笔记本电脑转过来。屏幕上的字一行行往上滚。
aoi: 「八号车票还活着吗？ｗ」「管理人本人，独立媒体ｗｗ」「下一个是谁」……
aoi[sad]: ……
aoi: 有时候我会想，我以前在博客上写的东西，被转出去以后，是不是也被人这样一行一行地看。
aoi[smile]: 啊，不说这个！今晚十点我要去工房拍铃酱做饼干！
aoi: 蛋白霜的尖角，在灯底下亮晶晶的——这个好上镜！
@hide
@return

# ch3_p_hamada
@show hamada[normal] C
hamada: 哎呀，侦探先生。来买明信片？雾笛岬的这张卖得最好。
hamada: 我跟你说啊——那个大泽先生，又去散步了吧？
hamada: 天天去，下刀子都去。走到灯塔，站一会儿，再走回来。
hamada[sad]: 他太太和子，2000 年那年二月走的。心脏不好。
hamada: 那年……他家的窗户被人用石头砸了。半夜，砸进卧室里。
hamada: 就是电视播了那个节目以后。网上把他家地址贴出来了。
hamada: 救护车从港川开过来，开了四十分钟……人已经不行了。
: 浜田摘下挂在脖子上的老花镜，用毛衣下摆擦了擦。
hamada: 那以后，他就不怎么说话了。本来话就少。
hamada[think]: 哎呀，我说多了。侦探先生，你可别说是我说的。
@hide
@return

# ch3_p_soma
@show soma[normal] C
: 保线车的铁栅窗后面，相马彻盘腿坐在长凳上。光头上落着从车顶滴下来的水珠。
soma: 哟，七濑老弟！稀客稀客！
soma: 这里吃得不错，铃那丫头一天送三顿。就是没有烤炉，手痒。
soma[sad]: ……那孩子，还好吗？
ritsu: 今晚要和小夜一起做蛋白霜饼干。
soma[smile]: 是吗。那就好。那就好啊。
soma: 七濑老弟，替我看着她点。
soma: 她那个人啊，什么都自己扛。扛不动了，也不吭声。
@hide
@return

# ch3_p_sakura
@show sakura[normal] C
: 车厢的另一头，佐仓真绪靠着窗坐着。半指手套里的手指，轻轻敲着膝盖上的空摄像机包。
sakura: ……七濑先生。
sakura: 外面起雾了吧。
sakura: 以前拍雾，我最怕。取景器里一片白，什么也看不见。
sakura: 那种时候，只能靠耳朵。……耳朵比眼睛诚实。
sakura[sad]: 可是，耳朵也比眼睛更容易被骗。你听见的声音，不一定是从你以为的方向来的。
sakura: ……这是录音师教我的。我弟弟也喜欢雾。
@hide
@return

// ================= 日常结束 → 自由时间 =================

# ch3_day_end
@bg waiting_room
@filter none
@weather none
@caption 12月22日 17:40 候车室
@bgm station
: 天黑得很早。窗外的雾被站舍的灯照成了一片昏黄，什么也看不见。
: 雾笛隔三十秒就响一声，响得人心里发空。
: 晚饭七点开始。在那之前，还有一点时间。
@freetime 2
@goto ch3_dinner


// ================= 夜 =================

# ch3_dinner
@bg dining
@filter none
@caption 12月22日 19:00 餐厅
@bgm calm
: 水晶吊灯下，长桌比前两天空了许多。
: 鹤见的位子，东云的位子，相马在厨房的身影，佐仓架在角落的三脚架——都没有了。
: 铃一个人在厨房和餐厅之间来回，端汤，摆盘。大泽穿着白手套，帮她把汤一碗一碗端到客人面前。
@show sayo[normal] L
sayo: 律君，今天的汤是海鲜奶油浓汤哦～铃酱说是相马先生的配方。
ritsu: 你已经喝了两碗了。
sayo[smile]: 第二碗是替相马先生喝的～
@show kiryu[normal] R
kiryu: ……替死人吃饭，替关起来的人喝汤。这顿饭真热闹。
@hide kiryu
: 桐生的盘子几乎没动。他和宫下隔着半张桌子，谁也没看谁。
: 葵在桌子底下摆弄着数码相机，浜田在和辻抱怨小卖部的暖气不够。刈谷安静地吃着，偶尔抬头扫一眼众人。
> 大家都在看别人。
> 被夜枭点过名的人，和还没有被点名的人。
: 大泽端着汤走到宫下身边，把碗放下，又弯下腰，替他把歪了的汤匙摆正。
: 他在宫下身边停了好一会儿。
: 宫下忽然笑了。他从连帽衫的口袋里掏出一本小笔记本，飞快地写了一行什么，又塞了回去。
@hide
@show sayo[think] C
sayo: ……宫下先生，今天第一次笑了呢。
ritsu: 嗯。
@hide
: 大泽直起身，面无表情地走回了厨房。
@goto ch3_evening

# ch3_evening
@bg waiting_room
@caption 12月22日 21:10 候车室
@bgm mystery
: 晚饭散了。候车室里，铸铁暖炉烧得通红。
: 刈谷和辻坐在暖炉边，浜田缩在长椅的一头织毛线。窗外的雾更浓了，玻璃上什么也映不出来，只有自己的脸。
@se footsteps
@show kiryu[normal] C
kiryu: ……出去抽根烟。
hamada: 外面那么大的雾，桐生先生……
kiryu: 雾里抽烟，味道比较好。
@hide
@se door
: 21:15。桐生推开玄关的门，走进了雾里。
@wait 600
@show miyashita[normal] C
: 五分钟后，宫下也从二楼下来了。派克大衣的拉链拉到下巴，手里攥着手机。
kariya: 宫下。这么晚了，去哪儿？
miyashita: 找信号。
miyashita: 刑警先生，你管得着吗？夜枭都没管我ｗ
kariya: 夜枭点了你的名。
miyashita[smile]: 所以才要趁现在。
@hide
@se door
: 21:20。宫下也走了。刈谷皱起眉头，看了一眼挂钟。
@wait 600
@se footsteps
@show osawa[normal] C
: 21:30。大泽从站长室出来。他已经换好了长筒胶靴，制服外套的扣子扣得严严实实，手里提着那盏马灯。
osawa: 雾这么大，信号所的道岔怕冻住。我去看看。
osawa: 信号所离这儿三百米。有事的话，我从信号所打到站长室。
ritsu: 我陪您去吧。
osawa: 不用。
osawa: ……七濑先生，您歇着。
@get ch3_osawa_leave
@hide
@se door
: 门开了又关上。马灯的黄光在玻璃外晃了一下，就被雾吞掉了。
@show tsuji[think] C
tsuji: 大泽先生真辛苦啊。明明这条线已经不跑车了，道岔还是每天要看。
tsuji: ……铁道的人，就是这样的。
@hide
@show kariya[think] C
kariya: 桐生，宫下，大泽先生。……一晚上出去了三个。
kariya: 律君，十一点前要是还没人回来，我出去找找。
@hide
@caption 12月22日 21:55 候车室
: 律看了一眼挂钟。
> 九点五十五分。
> 答应过铃，第一盘饼干给我。
@goto ch3_bc22

# ch3_bc22
@bg patisserie
@caption 12月22日 21:58 甜点工房
@bgm daily
: 甜点工房的门半开着。里面暖得像另一个季节。
: 铃站在大理石台前，两只手握着打蛋器，飞快地打着一盆蛋白霜。小夜在旁边按着铜盆，葵举着数码相机，凑得几乎要贴到盆沿上。
@show sayo[smile] L
sayo: 律君！来得正好～第一盘还有二十分钟才出炉哦～
@show aoi[smile] R
aoi: 律律你看！铃酱打的尖角，立起来了！这个好上镜！
@show rin[smile] C
rin: 啊、七濑先生——请等一下，马上就——
@bgm stop
@se owl
@wait 400
: 发车旋律的最后两小节。然后，「叮——」。
: 全站的广播喇叭，一齐响了。
owl: 各位／旅客。／二十二时。
owl: 雾笛线，／因／雾，／延误。／非常／抱歉。
owl: 请／在／候车室／稍候。／……请勿／靠近／月台边缘。
@se chime
@bgm tension
: 铃的打蛋器停在半空中。小夜按着铜盆的手，一动也没动。葵的相机还举着。
: 三个人都在律的眼前。谁的手都没有离开过自己手里的东西。
sayo[shock]: ……又、又来了……
aoi[shock]: 刚、刚才那个……我、我拍到了吗？
rin[shock]: ……
@hide
ritsu: 你们三个待在这里，别出去。
@se footsteps
@goto ch3_smroom

# ch3_smroom
@bg stationmaster
@caption 12月22日 22:05 站长室
@bgm investigate
: 站长室里没有人。放送机的第 3 卡槽，指示灯刚刚熄灭，卡带还在缓缓地转。
: 律蹲下来，看卡槽下面的定时转盘。
: 指针拨在「22:00」。
@show kariya[think] C
kariya: ……律君。
: 刈谷跟在后面进来，呼吸有点急。
kariya: 定时的？
ritsu: 定时的。第 3 卡槽，22:00。
kariya: 那就是说，按下按钮的人，现在不一定在这附近。
kariya: 什么时候拨的都行。昨天、前天……谁进过这间屋子，谁都能拨。
ritsu: 至少，刚才那一刻，铃、小夜、葵三个人在工房里。我亲眼看着。
kariya: ……嗯。那三个人，可以先放一放了。
@get ch3_broadcast22
kariya: 我回候车室去。浜田小姐吓坏了。
@hide
@caption 12月22日 22:20 站长室
: 律一个人留在站长室。他把放送机的十个卡槽一个一个看过去，又把定时转盘一个一个记下来。
@show aoi[smile] C
aoi: 律律～
: 葵从门口探进头来，手里还捏着数码相机。
aoi: 饼干在烤，小夜和铃酱让我先来看看你。……哇，这就是夜枭的机器？
aoi: 这个好上镜！我能拍吗？
ritsu: 别碰任何按钮。
aoi[smile]: 只拍，不碰～
: 葵对着放送机连按了十几下快门，又凑过去看那些卡带的标签。
aoi: 律律，你说夜枭是不是很老派的人啊？用这种机器、这种磁带……
aoi[think]: 现在谁还用磁带呀。
@caption 12月22日 22:35 站长室
aoi: 好啦，我去隔壁办公室，在实况帖里报告一下「22:00 的广播是定时的」！
aoi: 大家肯定要炸了～
@hide
: 葵的脚步声消失在隔壁。办公室的门开了又关，隐隐约约传来敲键盘的声音。
: 站长室里只剩律一个人。窗外是月台，雾把雨棚的灯光泡成了一团一团。
@se foghorn
: 呜————。
: 雾笛从窗外很远的地方传来。闷闷的，隔着玻璃。
> 夜枭的声音，是藤原的旧录音一个词一个词剪出来的。
> 一个连人名都说不出来的人，在这座车站里，看着我们。
@wait 800
@caption 12月22日 22:50 站长室
@bgm stop
: 交换板上，那盏小小的「来电」指示灯，亮了。
@se phone
: 叮——、叮、叮。
: 叮——、叮、叮。
: 律拿起听筒。
ritsu: ……站长室。
osawa{电话里的声音}: ……七濑先生？
osawa{电话里的声音}: 我是大泽。我在信号所。
osawa{电话里的声音}: 道岔果然冻住了，我得在这儿敲冰。……一时半会儿回不去。
ritsu: 需要帮忙吗？
osawa{电话里的声音}: 不用。
osawa{电话里的声音}: ……趁现在没人，七濑先生。我想跟您说说 1997 年的事。
@bgm lament
: 律握着听筒的手，紧了一下。
osawa{电话里的声音}: 那一年的十二月，月台远端的那盏灯，坏了两个礼拜。
osawa{电话里的声音}: 我报了三次修。区域经理——鹤见社长，那时候还不是社长——说线路要废了，维修费没有。
osawa{电话里的声音}: 融雪剂，也从十二月初停了。也是因为钱。
@se foghorn
: 听筒里，忽然灌进来一声低沉的「呜——」。
: 近得震耳。律下意识地把听筒从耳边拿开了一点。
: 两秒。然后，安静。
> ……一、二、三、四、五。
@se foghorn
: 窗外，远远地，隔着玻璃，又传来同样长的一声「呜——」。
osawa{电话里的声音}: ……那天晚上，雪是十点半停的。月台上的雪被踩实了，结成了冰。远端是黑的。
osawa{电话里的声音}: 二十五号早上，鹤见社长让我改日志。「照明正常，融雪剂已撒布。」
osawa{电话里的声音}: 我改了。
ritsu: ……为什么？
osawa{电话里的声音}: 月台上死了人。灯不亮、地上是冰——那是铁道公司的责任。
osawa{电话里的声音}: 写成「照明正常」，就是旅客自己的事了。
: 律没有说话。
: 听筒里，又是一声近得震耳的雾笛。过了五秒，窗外，又是一声。
@se foghorn
@caption 12月22日 22:52 站长室
@show aoi[surprise] C
aoi: 律律——
: 葵从门口探进头来，压低了声音。
aoi: 电话里有回声？我在门口都听见了，「呜——」一声，好近，然后窗外又一声……
: 律朝她摆了摆手。葵吐了吐舌头，缩了回去。
@hide
osawa{电话里的声音}: ……七濑先生，还在听吗？
ritsu: 在听。
osawa{电话里的声音}: 我这辈子，做站长三十年。日志上的每一个字，都是我写的。
osawa{电话里的声音}: 只有那一页，是假的。
ritsu: 大泽先生。那一夜——我父亲，是自己走下月台的吗？
: 听筒那头，沉默了很久。久得雾笛又响了两遍——听筒里一遍，窗外一遍。听筒里一遍，窗外一遍。
osawa{电话里的声音}: ……冰快敲开了。我再敲一会儿，敲开了就回去。
osawa{电话里的声音}: 七濑先生。今晚说的话……您记着就好。
@caption 12月22日 22:58 站长室
: 咔嗒。
: 电话断了。来电灯熄灭了。
@get ch3_osawa_call
@get ch3_foghorn
: 律把听筒挂回钩子上，在写字台前站了很久。
> 灯坏了两个礼拜。地上是冰。日志是假的。
> 八年来，我读了一千遍的那份「自杀」的结论，底下压着的是这些东西。
@se foghorn
: 窗外，雾笛又响了。这一次，只有一声。
@goto ch3_return

# ch3_return
@bg waiting_room
@caption 12月22日 23:10 候车室
@bgm mystery
: 律回到候车室的时候，刈谷和辻还坐在暖炉边。浜田已经回房睡了。
@se door
@show kiryu[normal] C
: 23:10。桐生从通往货物仓库的侧门走进来，一身浓重的烟味。
kiryu: ……别看我。我一直在仓库里剪素材。
kiryu: 这鬼天气，烟都点不着。
@hide
@caption 12月22日 23:20 候车室
@show sayo[smile] L
sayo: 饼干出炉啦～第一盘是律君的！
@show rin[smile] R
rin: 有、有一点烤过头了……对不起！
@hide
: 小夜和铃端着烤盘从工房出来。蛋白霜饼干的甜味，一下子盖过了暖炉的煤烟味。
@caption 12月22日 23:25 候车室
@se door
@show osawa[normal] C
: 玄关的门开了。大泽提着马灯走了进来，帽檐和肩上积着一层细细的白霜。
osawa: ……道岔的冰，敲开了。
@show rin[surprise] R
rin: 大泽先生！裤脚都湿透了……靴子里也进水了吧？我去拿毛巾！
osawa: 路堤上的雪化了。不要紧。
: 大泽在暖炉边坐下，把长筒胶靴脱下来，倒扣在炉边烤着。他没有看律。
@hide
@caption 12月22日 23:30 候车室
@show aoi[think] C
aoi: ……奇怪。
aoi: 宫下先生，十点半以后就再也没发过帖子了。管理人的标记，一直没动。
aoi: 他平时一个钟头要发十几帖骂人的……
kariya: 他回来过吗？
tsuji: 没、没看见……
@hide
: 刈谷站了起来。
@bgm tension
: 二楼宫下的客房是空的。办公室里没有，工房里没有，小卖部、餐厅、货物仓库……都没有。
@caption 12月22日 23:40 候车室
@show kariya[normal] L
kariya: 桐生。你 21:15 出去，23:10 才从仓库出来。
kariya: 宫下 21:20 出去的时候，说「找信号」。全半岛只有一个地方有信号——灯塔顶上。
kariya: 你们是不是见过面？
@show kiryu[angry] R
kiryu: ……
kiryu: ……见过。九点四十五，在灯塔下面。
kiryu: 那小子要卖东西给我，我没买。吵了几句。十点我就走了。
kiryu: 走的时候他好好的，还在骂我。
kariya: 之后呢？
kiryu: 之后我回来了！十点二十五到的仓库！
kariya: 有人看见吗？
kiryu: ……没有。
@hide
: 候车室里，没有人说话。暖炉里的煤块塌了一下。
@show osawa[normal] C
osawa: ……我也去。
kariya: 大泽先生，您刚从外面回来，靴子还湿着。您歇着。
kariya: 律君，跟我走。——桐生，你也来，带路。
@hide
@goto ch3_cape

# ch3_cape
@bg cape_path
@weather fog
@filter night
@caption 12月22日 23:58 海岸小路
@bgm horror
: 手电的光柱照进雾里，只照得出两三米远。
: 雾笛每三十秒响一次。越往前走，声音越大，越像是从脚底下涌上来的。
: 小路下到海边的那一段，沙滩不见了。黑色的海水漫上来，淹过了小路，淹过了脚踝。
@se splash
: 律一脚踩进去，冰得骨头发疼。
@show kiryu[shock] C
kiryu: ……这里，我回来的时候还是干的。
kiryu: 真的。我回来的时候，还没淹。
@show kariya[think] L
kariya: 涨潮了。……走吧，别停。
@hide
: 三个人蹚着水，走过了那八十米。
@goto ch3_found

# ch3_found
@bg lighthouse
@caption 12月23日 0:10 雾笛灯塔
@bgm stop
: 白色的塔身从雾里浮出来，高得看不见顶。塔身中段，朝海的那一面，伸出一只巨大的铁号筒。
@se foghorn
: 呜————。
: 声音近得像打在胸口上。
: 手电的光扫过塔下的岩石。
@se heartbeat
: 光停住了。
: 岩石上，躺着一个人。黑色的派克大衣，连帽衫的帽子翻在脑后。一条手臂以不可能的角度弯着。
@show kiryu[shock] R
kiryu: ……宫下……
@show kariya[normal] L
: 刈谷蹲下去，摘掉手套，按了按宫下的颈侧。过了一会儿，他摇了摇头。
kariya: ……死了。是从上面掉下来的。
: 他抬起手电，照向塔顶。光柱钻进雾里，照不到尽头。
kariya: 瞭望廊。二十米。
@hide
@bgm horror
: 律转过身。塔旁边，值守员的小屋黑着，木门虚掩。
: 他推开门。手电光照进去，照到墙上那台老式的专用电话。
: 听筒没有挂正。斜斜地搭在钩子上。
> ……
@se foghorn
: 呜————。
> 宫下透，八号车票。「你把一个家庭的地址，钉在了八百万人面前。」
> 第三个下车的旅客。
@checkpoint
@explore ch3_inv1

// ================= 搜查一·调查点 =================

# ch3_i_body
@if has:ch3_body -> ch3_i_body2
: 宫下仰面躺在岩石上。从二十米高的地方摔下来，头部和胸部都碎了。雾在他的脸上结了一层薄薄的霜。
: 眼镜不在他脸上。附近的岩石缝里也没有。
: 律翻开他派克大衣的口袋。一部手机，屏幕碎成了蛛网。按了一下，还亮。
: 发信记录：「22:36　送信完了」。
@get ch3_body
: 左手腕上，那块潜水表的表蒙碎了。指针一动不动。
: 22:41。
@get ch3_watch
@return

# ch3_i_body2
: 宫下的遗体。刈谷用自己的围巾盖住了他的脸。
: 潜水表，22:41。手机的最后一条发信，22:36。
@return

# ch3_i_door
@if has:ch3_butts -> ch3_i_door2
: 塔门没有锁，推开就是一道螺旋铁梯。
: 门边的雪地上，三支烟蒂，被雾打湿了，软塌塌地陷在雪里。
: 律用手帕捏起一支。过滤嘴上印着细细的蓝字。海灯。
@get ch3_butts
@show kiryu[angry] C
kiryu: ……是我的。我说了，我九点四十五来过。等他的时候抽的。
kiryu: 我又没说我没来过！
@hide
@return

# ch3_i_door2
: 塔门旁边，桐生的三支烟蒂。他没有否认。
@return

# ch3_i_tower
: 白色的塔身，高二十二米。顶部绕着一圈环形的瞭望廊，铁栏杆在雾里时隐时现。
: 塔身中段朝海的一面，伸出雾笛的铁号筒。值守小屋就在塔脚边，离号筒不过四十米。
@se foghorn
: 呜————。
: 在这里，雾笛不是声音，是一阵风。
@return

# ch3_i_lpath
: 来时的小路。雪地上是他们三个人刚踩出来的脚印，乱七八糟。
: 再往前一点，就是被潮水吞掉的沙滩段。之前不管是谁走过，脚印都已经被海水抹平了。
@return

# ch3_i_railing
@if has:ch3_fibers -> ch3_i_railing2
: 律顺着螺旋铁梯爬上了瞭望廊。铁栏杆高及胸口，结着一层毛茸茸的雾凇。
: 朝岩石的那一侧，有一段栏杆上的雾凇被蹭掉了一大片，露出黑色的铁。
: 栏杆的锈刺上，挂着几缕纤维。律凑近了，用手电照着看。
: 深蓝色的。厚实的毛呢。
@get ch3_fibers
> 宫下穿的是黑色的派克大衣，尼龙面料。
> 桐生是黑色的皮夹克。
@return

# ch3_i_railing2
: 被蹭掉雾凇的那一段栏杆。锈刺上，深蓝色的呢料纤维已经被律收进了证物袋。
@return

# ch3_i_gfloor
@if has:ch3_glasses -> ch3_i_gfloor2
: 瞭望廊的铁地板上，离栏杆一步远的地方，躺着一副黑框眼镜。
: 宫下的眼镜。一条镜腿折弯了，镜片上结着霜。
@get ch3_glasses
> 人翻过了胸口高的栏杆，掉了下去。眼镜却留在了上面。
> 自己失足的人，眼镜会跟着人一起掉下去。——在翻过栏杆之前，有人把它打落了。
@return

# ch3_i_gfloor2
: 眼镜原来躺着的地方，铁地板上的霜，留下了一个镜框形状的印子。
@return

# ch3_i_lamp
: 瞭望廊中央，灯笼里的大透镜缓缓转动。光柱扫进雾里，把雾照成一根旋转的白色柱子。
: 从这里，看不见雾笛站。什么都看不见。
@return

# ch3_i_view
: 栏杆外面是雾。雾的下面，是海。
: 律掏出自己的手机看了一眼。屏幕角上，闪了一下，出现了一格信号。又没了。
> 全半岛唯一的一格。宫下说过，他昨天爬上来试过。
@return

# ch3_i_phone
@if has:ch3_hut_phone -> ch3_i_phone2
: 值守小屋墙上的铁路专用电话。木壳、侧面一只摇把，和站长室那台一模一样。
: 听筒没有挂正，斜斜地搭在钩子上。
: 律把手电凑近话筒。话筒的网眼里，结着一层白霜。
: 不是雾凇。是一小片一小片的，细细的霜——呼出来的气，冻在了上面。
@show kariya[think] C
kariya: ……有人在这里打过电话。而且说了很久。
kariya: 这屋子比外面还冷。呼气结成这样的霜，至少要对着它说上好几分钟。
@hide
@get ch3_hut_phone
> 这条线上挂着三台话机。站长室，信号所，还有这里。
> 今晚，站长室只接到过一通电话。
@return

# ch3_i_phone2
: 斜搭在钩子上的听筒。话筒网眼里的白霜，已经开始化了。
@return

# ch3_i_shelf
@if has:ch3_tide -> ch3_i_shelf2
: 墙边的旧架子上，堆着发黄的气象记录和一只空油灯。架子旁边的墙上，钉着一张今年的潮汐表。
: 雾笛港。12 月 22 日，夜。「22:30 起涨潮，满潮 0:00 前后。」
: 下面有一行手写的小字：「沙滩段　22:30 以后不可通行（淹至脚踝）　1:30 以后退」。
@get ch3_tide
> 我们是 23:58 前后蹚过去的。
> 桐生说，他回来的时候还没淹。
@return

# ch3_i_shelf2
: 潮汐表。22:30 起涨潮。
@return

# ch3_i_desk
: 一张木桌。桌面上落着厚厚的灰，灰上有几道新鲜的手印，像是有人把什么东西摊开过。
: 抽屉里只有几枚生锈的图钉。没有日志，没有文件，什么都没有。
@return

# ch3_i_hstove
: 小屋角落的铁炉，冰冷。炉膛里的灰是很多年以前的。
: 这间屋子，很多年没有人生过火了。
@return

# ch3_i_shed
@if has:ch3_shed -> ch3_i_shed2
: 回程时，律在渔具仓门口停下了。
: 木门半开。手电照进去：烂渔网，倒扣的木箱。
: 一只木箱的顶上，有一圈湿亮的油渍。律凑过去闻了闻。煤油。
: 圆圈的大小，正好是一盏马灯的底座。
: 泥地上，木箱旁边，有一对长筒靴的鞋印，踩得很深。有人在这里站着，等了一阵子。
@get ch3_shed
> 从门缝里看出去，雾里的小路一清二楚。
@return

# ch3_i_shed2
: 木箱上的煤油圈。门缝外的小路。
@return

# ch3_i_beach
: 沙滩段已经完全泡在海水里了。浪一层一层地推上来，又退下去。
: 这里什么脚印都留不下来。22:30 以前的，22:30 以后的，全都一样。
@return

# ch3_i_cpath
: 雪中的小路，一路通回站舍。雾里，雾笛一声一声地追在背后。
@return

# ch3_q_kariya1
@show kariya[normal] C
kariya: 律君。我说一下我的看法。
kariya: 从瞭望廊掉下来，当场死亡。零下的岩石上，体温靠不住，尸僵也难说。
kariya: 能用的，只有那块表。22:41。
kariya[think]: 不过，表是可以拨的。凶手推下他以后，下来拨一下表，谁也看不出来。
kariya: 桐生说九点四十五来过，十点走的。……他没有人证明。
kariya: 我不想先下结论。可是，律君，明天的检票，大家会怎么想，你也知道。
@hide
@return

# ch3_q_kiryu1
@show kiryu[angry] C
kiryu: ……名侦探。你也觉得是我？
kiryu: 九点四十五我来了，十点我走了。那小子当时好好的，站在塔门口骂我是「电视台的狗」。
kiryu: 我回骂了一句「你是板上的跳蚤」，就走了。
kiryu[dark]: ……就这些。
kiryu: 我知道你们会怎么说。电视人和网络人，狗咬狗。
kiryu: 这个故事太好讲了。好讲到……我自己都想这么写。
@hide
@return

# ch3_inv1_end
@bg waiting_room
@filter none
@weather none
@caption 12月23日 1:40 候车室
@bgm sad
: 他们用一块门板把宫下抬了回来，抬进了站舍地下的冷库。和东云、鹤见一样。
: 候车室的暖炉边，没有人去睡。
@show sayo[sad] C
sayo: ……律君，你的裤腿全湿了。
ritsu: 涨潮了。
sayo: 先烤一烤……会冻伤的。
: 小夜把一条毛毯搭在他的膝盖上。她没有像平时那样开玩笑。
sayo: 律君。宫下先生那种人……说了很多很过分的话。
sayo: 可是，这样死掉……
ritsu: 嗯。
sayo[think]: ……桐生先生，一直坐在那个角落里，一根接一根地抽烟。
sayo: 大家都离他远远的。
@hide
: 律看向角落。桐生的脸隐在烟雾里，看不清表情。
: 暖炉的另一边，大泽坐得笔直，帽子放在膝上。炉边倒扣着他的那双长筒胶靴。
> 天亮以后，再查一遍。
> 信号所。还有——这座车站里，每一个人在那个时刻的位置。
@goto ch3_morning

# ch3_morning
@caption 12月23日 7:00 候车室
@bgm investigate
@show aoi[sad] C
aoi: 律律……夜枭发帖了。四点四十七分。
aoi: 「各位旅客。十时，候车室，检票。」
aoi: 还有……实况帖里，已经有人在投票了。
aoi: 九号车票，桐生先生，三百多票。
@hide
@show kariya[normal] C
kariya: 律君。去信号所看看吧。
kariya: 大泽先生昨晚在那里待了两个钟头。如果那边有什么，他应该会看见。
@hide
@explore ch3_inv2


// ================= 搜查二·调查点 =================

# ch3_q_kariya2
@show kariya[think] C
kariya: ……律君。你从昨晚开始，就一直不怎么说话。
kariya: 那通电话的事，我听小夜小姐说了。大泽先生跟你讲了 1997 年。
kariya: 他说了什么，我不问。那是你们之间的事。
kariya[normal]: 我只说一句当刑警的话：一个人的不在场证明，最好不要只有一个证人。
kariya: 尤其是，那个证人想听他说话的时候。
@hide
@return

# ch3_i_sbdoor
@if has:ch3_sb_frost -> ch3_i_sbdoor2
: 调车场北口的路堤上，信号所的小屋从雾里露出来。离站舍三百米，走过来用了不到五分钟。
: 律伸手去推铁门——手停在了半空。
: 铁门把手上，结着一层完整的雾凇。毛茸茸的，白得像一只手套，一根冰针都没有断。
@show kariya[think] C
kariya: ……这个雾凇，是一晚上的雾一层一层冻上去的。
kariya: 浓雾是昨晚八点前后起来的。只要有人握过一次把手，就会被捏碎，再冻也冻不回这个样子。
@hide
@get ch3_sb_frost
: 律用手帕包着手，握住把手。雾凇在手帕底下，碎了。
@return

# ch3_i_sbdoor2
: 被律握碎的雾凇，在把手上留下了一个手形的缺口。在那之前，它是完整的。
@return

# ch3_i_sbstove
@if has:ch3_sb_cold -> ch3_i_sbstove2
: 信号所里，和外面一样冷。铁炉冰冷，炉膛里的灰冻成了灰白的硬块。
: 炉边的煤桶里，煤块上落着一层薄灰，没有被铲动过。
@get ch3_sb_cold
@show kariya[think] C
kariya: 零下十度的屋子，一个六十六岁的人，待了一个多钟头，不生炉子……
kariya: ……他说敲冰的时候身上热，也不是说不通。
@hide
@return

# ch3_i_sbstove2
: 冰冷的铁炉。昨晚没有人在这里生过火。
@return

# ch3_i_levers
: 一排杠杆式联锁杠杆，漆成红、黑、蓝三色。杠杆根部的润滑油冻成了白色的蜡。
: 律试着扳了一下最近的一根。白蜡裂开，发出「咔」的一声。
: 其他的杠杆上，白蜡完好无损。昨晚没有人扳过它们。
@return

# ch3_i_sblog
@if has:ch3_sb_log -> ch3_i_sblog2
: 台上摊着一本记录簿。大泽工工整整的字，一天一行。
: 「12/19 21:40 鸣岬落石棚塌方。线路不通。」
: 「12/20 15:10 港川站值班室来电：除雪车预定 25 日晨抵达。」
: 「12/21 14:00 巡视。道岔正常。」
: 12/22 那一行，是空的。
@get ch3_sb_log
@show kariya[surprise] C
kariya: ……港川站？
kariya: 这条专用线，还能打到港川？
ritsu: 看来是。塌方没有扯断信号线。
kariya[think]: 大泽先生一句也没提过……
kariya: 不过，除雪车二十五号早上到——和道警在网上说的一样。说了也没用，是吧。
@hide
> 一天一行，从不落下的人。
> 昨晚在这里敲了两个钟头的冰，却一个字也没有写。
@return

# ch3_i_sblog2
: 记录簿。12/22 那一行，空白。
@return

# ch3_i_sbphone
: 墙上的铁路专用电话。木壳、摇把，和站长室、值守小屋的那两台一样。
: 话机旁边钉着一块褪色的搪瓷牌子：「信号所　振铃：长·长」。
: 话筒的网眼是干的，积着一层灰。
@return

# ch3_i_sbwindow
: 大窗外面，是雾。本来能望见站舍的灯，现在什么也看不见。
: 窗下就是那组道岔。尖轨和基本轨之间的缝里，塞满了冰。冰壳完整，没有一道敲过的印子。
> 敲开了的冰，会碎，会留下铁锤的白印。
> 这里的冰，一夜之间，没有被任何东西碰过。
@return

# ch3_i_collapse
@if has:ch3_rockshed -> ch3_i_collapse2
@caption 12月23日 7:50 鸣岬·落石棚
: 从信号所沿铁轨往西走了二十多分钟，雾稍微薄了一点。鸣岬的落石棚从雾里露了出来。
: 混凝土的棚顶塌了一半，巨石和雪把铁轨埋得严严实实。
@show kariya[normal] C
kariya: 网上有人说，说不定是外面的网友摸进来了。我得亲眼确认一下。
: 塌方上的积雪平平整整。没有一个脚印，没有一道爬过的痕迹。
kariya: ……没有人从外面进来过。
kariya: 杀宫下的人，昨晚就在雾笛站里。
@hide
@get ch3_rockshed
@return

# ch3_i_collapse2
: 落石棚。没有任何人从外面翻进来的痕迹。
@return

# ch3_i_rcable
: 悬崖一侧，一排老电线杆沿着铁轨伸进雾里。塌方砸断了铁轨，却没碰到它们。
: 黑色的信号线，一根一根，稳稳地挂在横担上，一直连到港川的方向。
@return

# ch3_i_switch
@if has:ch3_ringcode -> ch3_i_switch2
: 站长室的交换板。一盏来电灯。
: 律站在它前面，闭上眼睛。
> 22:50。我在看放送机的定时转盘。来电灯亮了，然后——
> 叮——、叮、叮。
> 叮——、叮、叮。
> 一声长的，两声短的。
: 到站那天的导览里，大泽先生指着这块交换板说过的话，一字一句地回到了耳边。
osawa{回忆中的大泽}: 这盏灯，谁打来都一样亮。要分辨，听铃。信号所是「长、长」，灯塔是「长、短、短」。
@get ch3_ringcode
@return

# ch3_i_switch2
: 交换板上的来电灯。信号所「长、长」，灯塔「长、短、短」。
@return

# ch3_i_smbroadcast
: 放送机第 3 卡槽的定时转盘，还拨在「22:00」。
: 卡带的标签是空白的。谁拨的、什么时候拨的，转盘不会说。
@return

# ch3_i_smwindow
: 朝月台的窗。昨晚 22:50，雾笛就是从这扇窗外传进来的。
@se foghorn
: 呜————。
: 现在也是。闷闷的，远远的。和听筒里的那一声，完全不一样。
@return

# ch3_i_drawer
: 写字台的抽屉。上了锁。大泽的钥匙串上，大概有它的钥匙。
: 这次和宫下的死无关——律没有去撬它。
@return

# ch3_i_pc
: 办公室的电脑。实况帖已经刷到了 Part 13。
: 「桐生确定」「电视人vs网络人　狗咬狗ｗｗ」「管理人乙」「骗子侦探今天又要替谁洗白？」
@return

# ch3_q_aoi
@if has:ch3_aoi_echo -> ch3_q_aoi2
@show aoi[sad] C
aoi: 律律……
aoi: 我一晚上没睡。一直在看实况帖。宫下先生最后的帖子，你要看吗？
: 葵把笔记本电脑转过来。帖子的记录停在一行带着「★管理人」标记的帖子上。
aoi: 22:36。从手机发的——后面这个小标记，就是手机。
aoi: 「【管理人】现场。今晚有独家。1997 年的『原本』。等着。」
aoi: 网友们一直在等。等到现在。
@get ch3_admin_post
> 22:36，他还活着。在灯塔顶上，那唯一的一格信号里。
ritsu: 葵。昨晚 22:50 前后，你来站长室门口探过头。
aoi[think]: 嗯！你在打电话嘛。
aoi: 我听见听筒里「呜——」的一声，好近好响！吓我一跳。
aoi: 然后过了一下下，窗外又「呜——」一声。我还以为电话里有回声呢。
ritsu: 「一下下」是多久？
aoi[think]: 唔……三四秒？五秒？反正不是同时的。是两声。
@get ch3_aoi_echo
@hide
@return

# ch3_q_aoi2
@show aoi[sad] C
aoi: 宫下先生的最后一帖是 22:36……
aoi: 我以前觉得他是个讨厌的人。现在也是。可是……
aoi: 帖子里有人在说「管理人死了，以后谁来删帖ｗ」。……我好想把电脑扔掉。
@hide
@return

# ch3_i_notebook
@if has:ch3_notebook -> ch3_i_notebook2
@caption 12月23日 8:40 宫下的客房
: 宫下的客房。床没有睡过。书桌上，笔记本电脑合着，旁边压着一本小笔记本。
: 律翻开最后写过的那一页。
: 「21:45　桐生　灯塔（后台数据　200）」
: 下面一行，字迹潦草，墨水还有点洇：「22:00　★独家（1997 原本）　灯塔小屋」
> 第二行没有写对方的名字。
> 晚饭的时候，他从口袋里掏出笔记本写了一行——就是这一行。
@get ch3_notebook
@return

# ch3_i_notebook2
: 「21:45 桐生 灯塔」「22:00 ★独家（1997 原本）灯塔小屋」。
@return

# ch3_i_mbag
: 笔记本电脑包。电脑设了密码，打不开。包的侧袋里，有一沓打印出来的论坛后台截图。
: IP 地址、时间、ID……一页一页，密密麻麻。
@return

# ch3_i_mpillow
: 枕头底下，一张硬纸车票。「雾笛 ⇒ 审判　8 号车」。
: 背面：「你把一个家庭的地址，钉在了八百万人面前。」
@return

# ch3_i_editdesk
: 编辑台上，一盘素材带插在录放机里，计数器停在一个很靠后的位置。
: 烟灰缸——一只空罐头——里，海灯的烟头插得像一束枯花。
@return

# ch3_q_kiryu2
@if has:ch3_kiryu_word -> ch3_q_kiryu2b
@show kiryu[dark] C
kiryu: ……名侦探。来录口供？
kiryu: 好啊。从头说。
kiryu: 21:15 我出门。21:45 到灯塔，那小子已经在塔门口等着了。
kiryu: 他要卖给我实况帖的后台数据，IP 记录。说「夜枭的真身就在这里面」，开价两百万。
kiryu: 我说，这栋楼里所有电脑都走同一条 ISDN，你那堆 IP 全是同一个号码。你卖给我的是一张白纸。
kiryu: 他就骂我是电视台的狗。我就骂他是板上的跳蚤。……就这样。
kiryu: 22:00 我走了。他还在塔门口，说「反正今晚有更大的独家」。
ritsu: 回来的路上呢？
kiryu[think]: 沙滩那一段，还是干的。我记得，因为我还在想，退潮的海真难看。
kiryu: 走到那个破渔具仓的时候……雾里有一股煤油味。
kiryu: 像是谁家的马灯。我还回头看了一眼，什么也没看见。
kiryu: 22:25 回到仓库。剪素材，抽烟。一个人。到十一点多。
kiryu[dark]: ……没人证明。我知道。
@get ch3_kiryu_word
@hide
@return

# ch3_q_kiryu2b
@show kiryu[normal] C
kiryu: 该说的都说了。
kiryu: 名侦探，你知道最可笑的是什么吗？
kiryu: 我这辈子，在电视上给多少人安过「凶手」的名字。现在轮到我了，我居然一句漂亮话都想不出来。
@hide
@return

# ch3_i_boots
@if has:ch3_boots -> ch3_i_boots2
: 暖炉边，倒扣着一双黑色的长筒胶靴。大泽的。烤了一夜，外面已经干了。
: 律把一只靴子翻过来，用手电往靴筒里照。
: 靴筒内侧，离底十厘米左右的地方，绕着一圈白色的痕迹。像是水干了以后留下的。
: 律用指尖蹭了一点，碰了碰舌尖。
: 咸的。
: 靴底的纹路和靴筒的缝里，还卡着灰色的细沙。
@get ch3_boots
> 从站舍去信号所，只有铁轨旁的那条碎石路堤。
@return

# ch3_i_boots2
: 大泽的长筒胶靴。靴筒内侧一圈盐渍，缝里的细沙。
@return

# ch3_i_gate
: 检票台。铃已经在准备检票时的茶了。茶壶、茶杯、一碟昨晚烤的蛋白霜饼干。
: 发车铃按钮，嵌在台子靠站长室的那一头。
@return

# ch3_q_osawa
@if ch3_q_osawa -> ch3_q_osawa2
@set ch3_q_osawa
@show osawa[normal] C
osawa: ……七濑先生。
ritsu: 大泽先生。昨晚您在信号所，一直待到十一点多？
osawa: 是。道岔冻住了。敲了好几趟。
ritsu: 信号所的记录簿上，昨晚那一行是空的。
osawa: ……忘了写。冷。
ritsu: 那条专用线，能打到港川站？
osawa: ……能。只通港川站的值班室。站里的人都撤了，偶尔有人接。
osawa: 前天那边说，除雪车二十五号早上到。和道警说的一样。
osawa: 说了，大家只会整夜守着那台电话。……所以没说。
ritsu: 昨晚的电话里，您说的那些——
osawa: 七濑先生。
: 大泽打断了他。声音不大，像报站。
osawa: 检票的时候，我会说我在信号所。
osawa: 您接了我的电话。……您可以作证。
@hide
: 他把站长帽戴回头上，压低了帽檐。
@return

# ch3_q_osawa2
@show osawa[normal] C
osawa: ……检票，十点。
osawa: 七濑先生，请准时。
@hide
@return

# ch3_q_tsuji
@show tsuji[sad] C
tsuji: 七、七濑先生……
tsuji: 昨晚十点半，我在候车室的窗边，想拍一张雾里的信号所。路堤上那盏小灯，在雾里应该很好看……
tsuji: 可是什么也看不见。连一点光都没有。
tsuji[think]: 雾太大了吧。……三百米，雾里是看不见的。
tsuji: 刈谷先生一直和我在一起，我给他看照片，看到十一点半。
tsuji[sad]: 宫下先生……他昨天还说我的徽章土。
@hide
@return

# ch3_q_hamada
@if has:ch3_hamada_word -> ch3_q_hamada2
@show hamada[think] C
hamada: 侦探先生，我跟你说一件事，你可别说是我说的。
hamada: 昨晚吃饭的时候，大泽先生给宫下先生添汤——
hamada: 他弯下腰，在宫下先生耳朵边上，说了好一会儿话。
hamada: 说的什么，我听不见。宫下先生听完，笑得跟捡了钱似的，还掏出个小本子写了什么。
hamada[sad]: 大泽先生那个人，平时跟谁都不多说一句。跟那个小子……更不该有话说的。
hamada: 那个小子的板上，当年贴过他家的地址啊。
@get ch3_hamada_word
@hide
@return

# ch3_q_hamada2
@show hamada[normal] C
hamada: 我昨晚十点半就回房睡了！这把年纪，雾里走到灯塔？侦探先生，别开玩笑了。
@hide
@return

# ch3_i_kwindow
: 小卖部朝月台的小窗。窗外的月台，雾里只看得见第一根雨棚柱子。
@return

# ch3_q_rin
@show rin[normal] C
rin: 七濑先生……
rin: 昨晚十点的广播，我、我真的什么都没碰！我一直在打蛋白霜，小夜姐和葵小姐都看见了……
rin[sad]: ……对不起，我好像一直在说「我没有」。
rin: 从十点到饼干出炉，我和小夜姐一直在工房里。葵小姐十点二十去了站长室。
rin: 宫下先生……他昨天中午还来工房要了一块饼干。说「难吃」，然后吃完了。
@hide
@return

# ch3_q_sayo
@show sayo[think] C
sayo: 律君。昨晚十点到十一点二十，我和铃酱一直在工房。这个我可以保证。
sayo: 广播响的时候，铃酱的两只手都在打蛋器上。我离她不到半米。
sayo[sad]: ……我很高兴。高兴她不是。
sayo: 可是律君，你的表情不太对。
sayo: 从昨晚那通电话以后，你就一直在数什么。
ritsu: ……数什么？
sayo: 嘴唇在动。一、二、三、四、五。
@hide
@return

# ch3_i_rack
: 沥水架上，倒扣着昨晚的铜盆和打蛋器，洗得干干净净。
@return

# ch3_inv2_end
@bg waiting_room
@filter none
@weather none
@caption 12月23日 9:55 候车室
@bgm tension
: 候车室里，长椅被排成了一个半圆。正面是检票口。挂钟的指针，慢慢走向十点。
: 葵的笔记本电脑放在长椅的一头，屏幕朝着众人。实况帖在上面一行一行地滚。
: 检票台后面，铃把茶杯一只一只摆好，往里面倒茶。
: 桐生一个人坐在半圆的最边上。他和左右的人之间，都空着一个位子。
: 大泽坐在暖炉旁，帽子端端正正地戴着，白手套叠放在膝上。
> 他说：「您可以作证。」
> 我接了那通电话。我听见了他的声音。我听见了雾笛。
> ……雾笛，一共响了几遍？
@goto ch3_trial


// ================= 检票 =================

# ch3_trial
@bg waiting_room
@trial on
@bgm trial
@caption 12月23日 10:00 候车室
@forum on 【雾笛站】夜枭审判【実況】Part14
@bgm stop
@se owl
@wait 300
owl: 各位／旅客。／十时。
owl: 请／在／候车室／检票。
owl: 持有／八号／车票的／旅客，／已经／下车。
@se chime
@bgm trial
@post 名無しの乗客 ID:pW3kd8K9|开始了
@post 名無しの乗客 ID:Lq7Mn27g|第三次检票来了——
@post 名無しの乗客 ID:hT0aZ5Qs|管理人辛苦了。真的，辛苦了
: 挂钟敲了十下。候车室的半圆里，坐着八个人。
: 桐生、大泽、浜田、辻、刈谷、葵、小夜、律。检票台后面，铃垂着眼睛，给每一只杯子续上茶。
kariya: ……检票须知，我简单说一遍。
kariya: 讨论，然后投票。被多数人指认的人，关进保线车，交给二十五号来的警察。
kariya: 如果夜枭说「错误」，被指认的人的车票，明天黎明六点会被贴出去。
kariya: 还有律君的约定：只要在这里证明了真凶，谁的车票都不会被贴出去。
ritsu: 证明，从能确定的事开始。
kariya: 好。那我先报告遗体的情况。
kariya: 宫下透。灯塔的瞭望廊，离地约二十米。从那里掉到塔下的岩石上，当场死亡。
kariya: 他手腕上的潜水表撞碎了，停在 22:41。
kariya[think]: 只不过——表是可以拨的。鹤见先生的那块怀表，大家都还记得。
@show hamada[think] C
hamada: 那、那孩子是不是自己掉下去的？
hamada: 他说要上去找信号。那么大的雾，黑灯瞎火的，脚底下一滑——
ritsu: 瞭望廊的栏杆，高到胸口。
ritsu: 而且，宫下先生的眼镜，留在了瞭望廊的地板上，离栏杆一步远，镜腿是弯的。
ritsu: 自己滑下去的人，眼镜会跟着一起掉下去。在他翻过栏杆之前，有人把那副眼镜打落了。
hamada[shock]: ……那、那就是……
kariya: 被人推下去的。我同意律君。
@hide
@post 名無しの乗客 ID:Xe5ruQbs|不是事故吗
@post 名無しの乗客 ID:Bb2Kp9kJ|好，杀人确定
@post 名無しの乗客 ID:Lq7Mn27g|所以犯人是九号吧？
@show aoi[sad] C
aoi: ……实况帖里，从昨晚开始就一直在说同一个名字。
aoi: 「九号车票」。桐生先生。
aoi: 宫下先生的笔记本里写着「21:45 桐生 灯塔」。灯塔下面有海灯的烟头……
@hide
@post 名無しの乗客 ID:pW3kd8K9|电视人和网络人狗咬狗ｗｗｗ
@post 名無しの乗客 ID:Rr8zLmk7|桐生不就是当年写「恶魔园丁」的那个记者吗
@post 名無しの乗客 ID:hT0aZ5Qs|第二个恶魔原来是你啊
@show kiryu[dark] C
kiryu: ……是我。都是我。
kiryu: 九点四十五，我在灯塔下面见了宫下。烟头是我的。我们吵了一架。
kiryu: 十点我就走了。走的时候，他还活蹦乱跳地骂我。
kiryu: 十点二十五，我回到货物仓库，一个人剪素材到十一点多。
kiryu[angry]: 没人看见。行了吧？
@show tsuji[shock] R
tsuji: 那、那……
tsuji: 那就是九点四十五分，吵架的时候，一下子推下去的吧……
tsuji: 吵着吵着，手一推……
@hide
@show hamada[angry] C
hamada: 一定是！电视台的人，嘴巴毒，手也狠！
@hide
> 吵架的时候，一下子推下去的。
> 舆论的直觉，总是比证据先到。——可是那一刻之后，宫下先生做过一件谁都看得见的事。
@game ch3_g1
@shout ritsu 不对！
@bgm debate
ritsu: 辻先生。宫下先生不是在九点四十五分、吵架的时候掉下去的。
ritsu: 葵，请把昨晚 22:36 的那一帖，给大家看看。
@show aoi[normal] C
aoi: ……嗯。
: 葵把笔记本电脑的屏幕转向众人。
aoi: 22:36，带「★管理人」标记，从手机发的。
aoi: 「【管理人】现场。今晚有独家。1997 年的『原本』。等着。」
aoi: 宫下先生的手机里，最后的发信记录也是 22:36。
@hide
ritsu: 全半岛只有一个地方有手机信号——灯塔顶上的瞭望廊。
ritsu: 22:36，他还活着，站在瞭望廊上发帖。五分钟后，22:41，他的表撞碎了。
ritsu: 表可以拨。可是，八百万人看着的帖子，拨不了。
@post 名無しの乗客 ID:Xe5ruQbs|这就是管理人的最后一帖吗……
@post 名無しの乗客 ID:Bb2Kp9kJ|22:36 还活着
@post 名無しの乗客 ID:Rr8zLmk7|所以呢？九号在下面埋伏着呗
@show kiryu[angry] C
kiryu: 听见没有！十点我就走了！
@show kariya[think] L
kariya: ……桐生。你说你十点走、十点二十五回到仓库。
kariya: 这一段，没有任何人能证明。你完全可以在塔下等到他发完帖，再上去。
kiryu: 等什么？等他发帖骂我？
kariya: 我没说是你。我只是说，你说的话，现在谁也没法替你证明。
kariya: 桐生。请你坐到前面来。
@hide
: 桐生啧了一声，站起来，拖着步子走到检票口正前方那张单独的长椅上——被告的位置。
: 他从烟盒里抽出一支海灯，叼了一下，又拿下来夹在指间。没有点。
ritsu: 那就把所有人都摆出来。
ritsu: 22:36 到 22:41，这五分钟里，每一个人在哪里。
@game ch3_g2
@bgm tension
ritsu: ……22:36 到 22:41，宫下先生在灯塔顶上坠落。
ritsu: 从站舍走到灯塔，要二十五分钟。
ritsu: 我在站长室，葵在隔壁的办公室，实况帖上有她的帖子。小夜和铃在工房。刈谷先生和辻先生在候车室，互相证明。
ritsu: 浜田小姐 22:30 还在候车室。十一分钟，走不完二十五分钟的路。
ritsu: 大泽先生 22:50 从信号所打来电话。信号所离灯塔一点六公里，九分钟到不了。
ritsu: 剩下的，只有一个人，没有人能说清他在哪里。
: 半圆里，所有人的眼睛都转向了同一个方向。
: 桐生坐在被告的位置上，指间那支烟还是没有点。他没有动。
ritsu: ……这么说，凶手就是桐生先生——
@bgm stop
: 检票台那边，哐的一声，铃打翻了一只茶杯。
@se owl
owl: 检票／正确。
: 广播喇叭「咔」地响了一声，停了。
@wait 600
@se owl
owl: 下一站——／四。
owl: 请／确认／时刻表。
: 喇叭又「咔」了一声。这一次，再也没有声音了。
: 好几个人下意识地抬起头，看向墙上的时刻表板。第四行的白色字牌。
@poem 第四班车，灯又亮，屏幕里的人不是你。
@wait 400
: 候车室里，静得能听见窗外的雾笛。
@se foghorn
: 呜————。
@show rin[shock] C
rin: 对、对不起！我手一滑……对不起！
: 铃蹲下去捡茶杯的碎片。茶水顺着检票台的边沿，一滴一滴地往下淌。
@hide
@bgm tension
@post 名無しの乗客 ID:Lq7Mn27g|！？！？！？
@post 名無しの乗客 ID:pW3kd8K9|夜枭说「正确」了！！！
@post 名無しの乗客 ID:hT0aZ5Qs|夜枭认证ｗｗｗｗ九号确定ｗｗｗ
@post 名無しの乗客 ID:Rr8zLmk7|骗子侦探这次总算蒙对了一回
@post 名無しの乗客 ID:Xe5ruQbs|连下一句歌词都提前报了ｗ夜枭在嘲笑侦探吧
@show hamada[shock] C
hamada: 夜、夜枭说「正确」……！
@show tsuji[shock] R
tsuji: 夜枭在听……它一直在听我们说话……
@hide
@show kiryu[smile] C
kiryu: ……哈。
kiryu: 哈哈哈。连夜枭都投我了。
kiryu[dark]: 名侦探，你的推理，夜枭盖了章。这下够上镜了吧。
@hide
> ……不对。
> 我刚才说的，不是「凶手是桐生」。
> 是「如果每一个人的不在场证明都是真的，凶手就是桐生」。
> 夜枭为什么偏偏在这一句后面说「正确」？连本该在检票最后才报的下一句歌词，也抢先报了出来。——在嘲笑我们？还是……
: 律还没有想完。暖炉边，有人站了起来。
@show osawa[normal] C
osawa: ……检票正确，就投票吧。
osawa: 各位。我昨晚 22:50，在信号所，给站长室打了电话。
osawa: 接电话的，是七濑先生。说了八分钟。
osawa: 七濑先生可以作证。
@hide
@post 名無しの乗客 ID:Xe5ruQbs|四号的不在场证明，证人是侦探啊
@post 名無しの乗客 ID:Bb2Kp9kJ|侦探作证的话，那就稳了
@show kariya[normal] C
kariya: 律君。
kariya: 大泽先生的不在场证明，证人只有一个——就是你。
kariya: 你确认吗？22:50，他在信号所？
@hide
@bgm stop
> 我接了那通电话。
> 我听见了他的声音。灯，融雪剂，日志。他说的每一个字，都是真的——我知道是真的。
> 我听见了雾笛。
> 听筒里一遍。窗外一遍。
@se foghorn
: 呜————。
@checkpoint
@choice
- 「……我亲耳听见的。大泽先生 22:50 在信号所。」 -> ch3_be_witness
- 「我亲耳听见的——所以我知道，那通电话不是从信号所打来的。」 -> ch3_trial2

# ch3_trial2
@bgm debate
ritsu: 我亲耳听见的。
ritsu: 所以我知道——那通电话，不是从信号所打来的。
@se gavel
: 半圆里一阵骚动。浜田捂住了嘴。辻的眼镜滑到了鼻尖上。
@show osawa[normal] C
osawa: ……七濑先生。
osawa: 您接起电话，听见的是我的声音。我说，我在信号所。
ritsu: 是的。我听见的，不只是您的声音。
ritsu: 还有雾笛。
@hide
@post 名無しの乗客 ID:Lq7Mn27g|啊？
@post 名無しの乗客 ID:Rr8zLmk7|侦探把自己的证词掀了ｗｗｗ
@post 名無しの乗客 ID:pW3kd8K9|雾笛是什么鬼
ritsu: 那通电话说了八分钟。八分钟里，雾笛响了十六次。
ritsu: 我每一次都听得清清楚楚。因为它每一次，都响了两遍。
> 把那八分钟，一秒一秒地排出来。
@game ch3_g3
@shout ritsu 就是这个！
@bgm truth
ritsu: 22:50，来电灯亮了。我接起电话，大泽先生说：「我在信号所。」
ritsu: 然后，听筒里灌进来一声「呜——」。近得震耳，我不得不把听筒从耳边拿开。
ritsu: 两秒。安静。一、二、三、四、五。
ritsu: 然后，窗外，远远地，又是一声同样长的「呜——」。
ritsu: 三十秒以后，又是一样：听筒里一遍，五秒后，窗外一遍。八分钟，十六次，一次都没有变。
@show aoi[surprise] C
aoi: ……我、我也听见了！
aoi: 22:52 我在站长室门口探头的时候，听筒里「呜——」好近，然后过了一下下，窗外又一声！
aoi: 我还问律律，电话里是不是有回声……
@hide
@post 名無しの乗客 ID:Xe5ruQbs|回声？
@post 名無しの乗客 ID:hT0aZ5Qs|差五秒……？
ritsu: 那不是回声。那是同一声雾笛——走了两条路。
ritsu: 一条是电话线。一条是空气。
@game ch3_g4
@bgm truth
ritsu: 零下的空气里，声音一秒钟大约走三百三十米。
ritsu: 雾笛岬的灯塔，离站舍一点七公里。雾笛的声音从灯塔走到站长室的窗外，要五秒多。
ritsu: 可是电话线里的声音，是电。话筒收进去的一瞬间，听筒里就听见了。
ritsu: 如果大泽先生在信号所——信号所离灯塔一点六公里，和站舍几乎一样远。
ritsu: 雾笛走到信号所，要四秒八；走到站长室的窗外，要五秒一。
ritsu: 听筒里那一声，和窗外这一声，只差零点三秒。几乎叠成一声。而且，隔着一点六公里，它会很轻、很远。
ritsu: 可我听见的，是听筒里一声近得震耳的雾笛，静了三秒，窗外才响起第二声。
ritsu: 打电话的人，就站在雾笛的旁边。
@show tsuji[shock] C
tsuji: ……看见白汽，数三秒，才听见汽笛……
tsuji: 我、我昨天跟七濑先生说的……
@hide
@show kariya[think] C
kariya: ……等一下，律君。
kariya: 雾那么浓。雾里的声音，会不会走得慢一点？或者，那是从悬崖上弹回来的回声？
ritsu: 声音走多快，看的是气温，不是雾。昨晚的雾，改变不了五秒。
ritsu: 而且，回声比原来的声音轻。我听见的，是先到的那一声更响。
ritsu: 更响的、先到的那一声，是从听筒里来的。
@hide
@post 名無しの乗客 ID:pW3kd8K9|物理课来了
@post 名無しの乗客 ID:Bb2Kp9kJ|声速330，1.7公里就是5秒……对得上
@post 名無しの乗客 ID:Rr8zLmk7|不对吧，耳朵听错了而已
@show osawa[normal] C
osawa: ……七濑先生，您听错了。
osawa: 那么晚，人又累。雾笛一直在响，听筒里、窗外，哪一声先哪一声后——
osawa: 人的耳朵，靠不住。
osawa: 电话，是我从信号所打的。
@hide
> 耳朵靠不住。
> 那么，在我拿起听筒之前——就已经告诉我「这通电话从哪里来」的东西呢？
@game ch3_g5
@shout ritsu 就是这个！
ritsu: 振铃码。
ritsu: 站长室的交换板上只有一盏来电灯。三台话机，谁打来都一样地亮。
ritsu: 到站那天的导览里，是您亲口告诉我们的，大泽先生：信号所是「长、长」，灯塔是「长、短、短」。
ritsu: 昨晚 22:50，我接起电话之前，铃是这样响的——
ritsu: 叮——、叮、叮。
ritsu: 一声长的，两声短的。
@se heartbeat
@show osawa[normal] C
osawa: ……
@hide
ritsu: 还有。0:10，我们在灯塔下面找到宫下先生的时候，值守小屋墙上那台专用电话的听筒，斜搭在钩子上，没有挂正。
ritsu: 话筒的网眼里，结着一层呼气冻成的白霜。
@show kariya[think] C
kariya: ……是我看的。那间屋子比外面还冷。对着它说上好几分钟，才会结成那样。
kariya: 昨晚，这条线上只有一通电话。
@hide
@post 名無しの乗客 ID:Lq7Mn27g|长短短＝灯塔
@post 名無しの乗客 ID:Xe5ruQbs|诶，那四号当时在灯塔？
@post 名無しの乗客 ID:hT0aZ5Qs|老头！？
@post 名無しの乗客 ID:Rr8zLmk7|不不不，六十六岁的老头在大雾里走1.7公里？
@show hamada[angry] C
hamada: 等、等一下！大泽先生昨晚去的是信号所！他自己说的！
@show tsuji[think] R
tsuji: 那、那个……大泽先生，您在信号所，是怎么敲冰的……？
@hide
@show osawa[normal] C
osawa: ……我在信号所。
osawa: 道岔冻住了。我拿着铁锤，进进出出，敲了好几趟。敲开了，才回来。
@hide
> 进进出出。
> 早上，我推开信号所那扇铁门之前——手碰到的是什么？
@game ch3_g6
@shout ritsu 不对！
@bgm truth
ritsu: 今天早上七点，我和刈谷先生到了信号所。
ritsu: 铁门的把手上，结着一层完整的雾凇。一根冰针都没有断。
ritsu: 浓雾是昨晚八点前后起来的。之后，只要有人握过一次那个把手，雾凇就会碎掉。
ritsu: 昨晚，没有任何人推开过信号所的门。
ritsu: 铁炉是冷的，煤桶没有动过。联锁杠杆上的润滑油冻成了白蜡，没有一根被扳动过。
ritsu: 窗下的道岔，缝里塞满了冰。冰壳完整，没有一道铁锤敲过的印子。
ritsu: 还有记录簿。一天一行、从不落下的那本记录簿——12 月 22 日那一行，是空的。
@show kariya[sad] C
kariya: ……都是我亲眼看见的。我可以作证。
@hide
@post 名無しの乗客 ID:pW3kd8K9|信号所根本没人去过
@post 名無しの乗客 ID:Bb2Kp9kJ|四号的不在场证明崩了
@post 名無しの乗客 ID:Lq7Mn27g|等等，那九号呢？
@show kiryu[surprise] C
kiryu: ……名侦探。你……
kiryu: 你是在替我说话？
ritsu: 我是在替证据说话。
@hide
@show osawa[normal] C
osawa: ……七濑先生。
osawa: 我不在信号所。那么，我在哪里？
osawa: 我去了路堤，在路堤上站了一会儿。雾大，想事情。
osawa: 然后回来了。——这样，不行吗？
@hide
@game ch3_g7
@shout ritsu 不对！
ritsu: 大泽先生。您昨晚回来以后，把长筒胶靴倒扣在暖炉边烤了一夜。
ritsu: 靴筒内侧，离底十厘米，绕着一圈白色的盐渍。缝里卡着灰色的细沙。
ritsu: 我舔过。是咸的。
ritsu: 路堤上的雪化了，是淡水。淡水干了，留不下盐。铁轨旁的碎石路堤上，也没有沙子。
@se heartbeat
ritsu: 能让一个人的靴子里灌进海水和海沙的地方，这附近只有一处。
ritsu: 海岸小路，沙滩的那一段。
@show osawa[sad] C
osawa: ……
@hide
ritsu: 灯塔值守小屋的墙上，有一张潮汐表。昨晚 22:30 起涨潮，沙滩段被淹到脚踝，凌晨一点半以后才退。
ritsu: 桐生先生 22:00 离开灯塔，十几分钟后走过沙滩——他说，那里还是干的。
ritsu: 我们 23:58 走过去的时候，水已经淹过了脚踝。
ritsu: 您的靴子里灌了海水——您在 22:30 以后，蹚过了那一段沙滩。
ritsu: 也就是说，22:30 以后，您还在雾笛岬那一侧。
@show kiryu[think] C
kiryu: ……煤油味。
kiryu: 我回来的时候，走过那个渔具仓，雾里有一股煤油味。像是马灯。
kiryu: ……是你？
@hide
ritsu: 渔具仓里，一只木箱上有一圈新鲜的煤油渍，正好是马灯底座的大小。泥地上，有一对长筒靴站着等过的鞋印。
ritsu: 有人熄了马灯躲在那里，等桐生先生走过去。
@show hamada[shock] C
hamada: 可、可是！大泽先生六十六岁了！那么大的雾，走到灯塔……
@hide
ritsu: 大泽先生每天下午，都沿着海岸小路走到灯塔，再走回来。单程二十五分钟，四年没断过。下雨下雪都走。
ritsu: 昨天下午，他亲口告诉我的。还告诉我：「今晚十点半涨潮，这一段会淹到脚踝。」
ritsu: 这条路，这座车站里，没有人比他走得更熟。
@post 名無しの乗客 ID:Xe5ruQbs|老头每天都走那条路啊
@post 名無しの乗客 ID:hT0aZ5Qs|涨潮，靴子里有盐……
@post 名無しの乗客 ID:Rr8zLmk7|真的假的
ritsu: 还有最后一样。
ritsu: 瞭望廊的铁栏杆上，雾凇被蹭掉了一大片。锈刺上挂着几缕纤维——深蓝色的、厚实的毛呢。
ritsu: 宫下先生穿的是尼龙派克大衣。桐生先生是皮夹克。
ritsu: 这座车站里，穿深蓝色毛呢外套的人——
: 律看着暖炉边那件深蓝色的、钉着金纽扣的站长制服外套。
: 大泽低下头，看了看自己的袖口。袖口的呢料上，有一处起了毛。
@bgm tension
ritsu: 大泽先生。昨晚的晚饭，您给宫下先生添汤的时候，在他耳边说了很久的话。浜田小姐看见了。
ritsu: 宫下先生听完，在笔记本上写了一行：「22:00 ★独家（1997 原本）灯塔小屋」。
ritsu: 22:36，他在灯塔顶上发帖：「今晚有独家。1997 年的『原本』。」
ritsu: 1997 年 12 月 24 日的站务日志的「原本」。能拿它当诱饵的人，只有一个——当年写那本日志的人。
ritsu: 您胸前的口袋里，从昨晚起就揣着一样东西。被雾打湿了，边角露在外面。
ritsu: 能请您拿出来吗？
: 大泽没有说话。
: 很久以后，他摘下白手套，把手伸进了制服外套的胸袋。
: 他拿出来的是两张折起来的打印纸。纸被雾打湿过，又在暖炉边烤干了，皱得像一张旧地图。
: 他没有交给任何人。他把它摊开，放在自己的膝盖上。
@get ch3_printout
@show aoi[shock] C
aoi: ……那、那是……
aoi: 「我的妻子心脏不好，请删除我家的地址」……
aoi: 下面是……「网络是自由的。老头子，去找你的律师吧ｗ」……
aoi[sad]: 这条回复……我知道。2000 年的人肉帖里，被顶在最上面的那一条……
@hide
@post 名無しの乗客 ID:pW3kd8K9|那条回复……
@post 名無しの乗客 ID:Lq7Mn27g|「去找你的律师吧ｗ」原来出处是这个
@post 名無しの乗客 ID:Bb2Kp9kJ|管理人……
@post 名無しの乗客 ID:hT0aZ5Qs|笑不出来
> 把那一夜，从头到尾，排一遍。
@game ch3_g8
@bgm truth
ritsu: 晚饭的时候，您在宫下先生耳边说：1997 年那一夜的原始日志，藏在灯塔的值守小屋里。想要独家，十点一个人来。
ritsu: 21:30，您说要去信号所敲道岔的冰，提着马灯出了门。走上的却是海岸小路。
ritsu: 走到渔具仓附近，您听见雾里有人在灯塔下吵架。宫下先生先约了桐生先生。
ritsu: 您拧小马灯，躲进渔具仓，等桐生先生走过去。他闻到了煤油味。
ritsu: 22:10，您到了值守小屋，把那两张纸给宫下先生看。
ritsu: 宫下先生爬上瞭望廊找信号，22:36 发了那一帖。您跟了上去。22:40，您把他推下了瞭望廊。
ritsu: 22:50，您回到值守小屋，摇出了振铃——长、短、短——打到站长室，对我说：「我在信号所。」
ritsu: 八分钟。雾笛响了十六次。每一次，都从您的话筒里先钻进来，五秒以后，才从窗外走到我耳边。
ritsu: 然后，您蹚过已经涨潮的沙滩走了回来。23:25，您说：「道岔的冰，敲开了。」
ritsu: ……「响两遍的，是谁的声音」。
ritsu: 是雾笛的声音。也是您的。
@post 名無しの乗客 ID:Xe5ruQbs|无话可说
@post 名無しの乗客 ID:pW3kd8K9|给九号投票的人还活着吗？
@post 名無しの乗客 ID:Rr8zLmk7|……是我
kariya: ……投票吧。
@game ch3_g9
@goto ch3_confess


// ================= 自白 =================

# ch3_confess
@bgm sad
: 投票札一张一张落进铁皮的车票箱里。
: 九张里，有八张写着同一个号码。最后一张是空白的——大泽自己的那一张。
@post 名無しの乗客 ID:Lq7Mn27g|四号
@post 名無しの乗客 ID:Xe5ruQbs|……站长
: 大泽坐在暖炉边，看着膝上那两张皱巴巴的纸。看了很久。
: 然后，他抬起手，摘下了那顶旧站长帽。白发在暖炉的光里，薄得像一层霜。
@show osawa[sad] C
osawa: ……和子走的那天晚上，我给那个板子写了第二封信。
osawa: 没有回音。
: 候车室里，没有一个人出声。
osawa: 2000 年 1 月，电视播了那期节目。没有说名字，可是站名、店的招牌、穿着站员制服的背影，都拍进去了。
osawa: 那个板子上，有人贴出了冰见家的地址，也贴出了我家的。说那个站员是我手下的人，说我是包庇杀人犯的站长。
osawa: 半夜，开始有电话。不说话，只是喘气。窗户上被人用油漆写字。
osawa: 和子心脏不好。我外甥懂电脑，我托他，给那个板子的管理人写了一封信。
osawa: 「我的妻子心脏不好，请删除我家的地址。」
osawa: 回来的，是这个。
: 他把那张纸往前推了一下。没有人去拿。
osawa: 「网络是自由的。老头子，去找你的律师吧。」后面还画着一个「ｗ」。外甥告诉我，那是在笑。
osawa: 这一条，被顶到了那个帖子的最上面。来看的人，都在下面跟着笑。
osawa: 第九天，夜里两点，一块石头砸穿了卧室的窗户。
osawa: 和子坐起来，捂着胸口，说了一句「好冷」。
osawa: 我抱着她，等港川的救护车。等了四十分钟。
: 大泽的声音，一直很平。像在念一份很旧的站务日志。
osawa: 那天晚上，我又写了一封信。写的是，我妻子死了。请删除。
osawa: 没有回音。帖子一直挂到了第二年。
osawa: ……十一月，我收到了一封信。夜枭的。
osawa: 里面就是这两张纸。还有一句歌词。
osawa: 「你改写了那一夜的站务日志。」
osawa[dark]: 我一直以为，那个管理人是个看不见脸的东西。
osawa: 前天早上，夜枭在那个板上，把他是谁贴了出来。
osawa: 三十岁。坐在我对面吃饭。嫌汤咸。
@hide
@bgm lament
@show osawa[normal] C
osawa: 晚饭的时候，我对他说，1997 年那一夜的原本日志，藏在灯塔的值守小屋里。
osawa: 他马上就信了。他想用它，在板上「反击」夜枭。
osawa: 灯塔里，什么也没有藏。
osawa: 在小屋里，我把这两张纸给他看。他看了很久，然后笑了。
osawa: 「原来是你啊，老头子。」
osawa: 「删帖？现在你求我，我也不删ｗ」——他是这么说的。他嘴里说出了那个「ｗ」。
osawa: 他说要上去找信号，把这件事也写上去。「删帖请求的本人，就在雾笛站」。
osawa: 我跟着他上了瞭望廊。
osawa: 他发完帖，回过头看着我说：「你老婆的事，是扔石头的人干的。跟我有什么关系。」
osawa[sad]: ……我推了他。
osawa: 就一下。
@hide
: 雾笛，在窗外响了一声。
@se foghorn
: 呜————。
@show osawa[sad] C
osawa: 下来以后，我在值守小屋里坐了很久。
osawa: 我想，打个电话吧。说我在信号所。
osawa: 打过去，谁接都行。——接的是七濑先生。
osawa: 我心里有一半，是松了一口气。
ritsu: ……所以，您说了 1997 年的事。
osawa: 那些话，在我心里放了八年。当着人的面，说不出来。
osawa: 隔着一根电话线，雾里，看不见您的脸……就说出来了。
osawa: 我想让您听见。
osawa: ……我大概，也想被您听出来。
@hide
: 律没有说话。他想起那通电话里，听筒那头那么长的沉默。久得雾笛响了两遍，又两遍。
ritsu: 大泽先生。
ritsu: 1997 年 12 月 24 日。您还看见了什么？
@show osawa[normal] C
osawa: ……末班车进站以后，我从站长室的窗口往外看。
osawa: 月台远端，黑的。列车停在那里，前照灯照着雪。
osawa: 朔那孩子——冰见家的朔——跳下轨道。过了一会儿，他从轨道上捡起一样东西。
osawa: 一只压扁了的蛋糕盒。白色的，系着丝带。
osawa: 他把它抱在怀里，从员工通道跑出去了。
osawa: 我什么也没说。对刈谷警官，没说。对谁，都没说。
@hide
: 检票台那边，有什么东西轻轻碰了一下。茶匙落在了碟子里。
: 刈谷坐在长椅上，手套攥在手里，一动不动。
ritsu: 那本日志，原来的那一页——
@show osawa[normal] C
osawa: ……还留着。
osawa: 不在灯塔。
osawa: 到了那一天，我交给您。
@hide
@wait 600
@se footsteps
: 刈谷和辻站了起来，走到大泽身边。保线车的钥匙，在刈谷手里叮当响了一下。
: 大泽自己站了起来。他把站长帽重新戴好，扶正了帽檐，又把白手套一只一只戴上。
: 他走到律的面前，停住，双脚并拢。
: 然后，他抬起右手，对律敬了一个站长的礼。
@show osawa[normal] C
osawa: 七濑先生。
osawa: 您父亲……那天晚上在检票口，问朔，蛋糕送来没有。
osawa: 他笑着问的。
@hide
@bgm stop
: 律的手，伸进了大衣的内袋。指尖碰到了那张明信片的边角。
> 「律：今年圣诞节，我给你带北海道的蛋糕回去。二十六日见。」
> ……笑着问的。
> 一个在等蛋糕的人。
@wait 800
: 铃把茶壶放回检票台上。
@se depart
@wait 600
: 发车旋律。八小节的音乐盒旋律，从全站的喇叭里流出来，像很多年前一样。
owl: 检票／正确。
owl: 持有／四号／车票的／旅客，／本次／列车的／终点站／是——／保线车。
owl: 下一站——／四。
owl: 请／确认／时刻表。
@se chime
@bgm lament
: 又是「四」。时刻表板上，第四行的字牌在暖炉的火光里泛着白。
@poem 第四班车，灯又亮，屏幕里的人不是你。
@post 名無しの乗客 ID:pW3kd8K9|检票正确
@post 名無しの乗客 ID:hT0aZ5Qs|第四句又报了一遍
@post 名無しの乗客 ID:Rr8zLmk7|屏幕里的人不是你……？
@post 名無しの乗客 ID:Bb2Kp9kJ|九号的人，对不起。……说了也没用吧
: 大泽在两个人中间，走出了候车室。经过检票口的时候，他停了一下，看了一眼台子上的发车铃按钮。
@show osawa[normal] C
osawa: 铃小姐。候车室的钟，每天早上四点半要上弦。
osawa: ……以后，拜托你了。
@show rin[sad] R
rin: ……是。
@hide
: 铃低着头，用一块布擦着台面上早就干了的茶渍。
: 门关上了。雾笛在外面，又响了一声。
@forum off
@trial off
@goto ch3_end

// ================= 章末 =================

# ch3_end
@bg waiting_room
@filter none
@caption 12月23日 15:00 候车室
@bgm calm
: 午后，雾淡了一些。窗外隐约能看见月台的第二根柱子。
: 候车室里只剩下几个人。暖炉边那把大泽常坐的椅子，空着。
@se footsteps
@show kiryu[normal] C
: 桐生推着一辆器材推车走了进来。车上是剧组的一台便携录放机，和一台小小的监视器。
kiryu: ……名侦探。
kiryu: 今天上午，你救了我。我不说谢谢。你不是为了我。
kiryu: 可是有件事，我得问你。
kiryu: 2000 年的那一期——《少年侦探之父的最后一夜》。你看过吗？
ritsu: 没有。
kiryu: 一次也没有？
ritsu: 一次也没有。
kiryu[dark]: ……看看吧。
kiryu: 我是怎么写你父亲的。
@hide
: 他把一盘录像带推进录放机，按下了播放键。辻、刈谷、葵、小夜，都不知什么时候围了过来。
@se vhs
@bg platform past
@filter dark
@bgm horror
: 雪花一样的噪点。然后是一片很暗的画面。
: 月台的远端。一盏灯也没有。雪地反着一点点光。
: 两个男人的轮廓。一个穿着长大衣，背对镜头。另一个面朝这边，脸在暗处，看不清——深色的大衣，在黑暗里，像一件站员的冬季制服。
: 那个人伸出手，一把揪住了长大衣男人的衣领。
: 长大衣的男人挣了一下。
kiryu{解说（桐生，2000 年）}: ……被复仇的刑警？那一夜，月台的暗处，究竟发生了什么——
: 画面停了。八秒。
@se vhs
@bg waiting_room
@filter none
@bgm sad
: 律看着那块已经变黑的屏幕。
: 他的父亲。灰色的长大衣。被人揪着衣领。
@show kiryu[sad] C
kiryu: 我拿到的就是这八秒。东云剪好的。我没有问前面是什么、后面是什么。
kiryu: 我看着这八秒，写了一句「被复仇的刑警」。
kiryu: 宵鸦岛之后，我急着要一个大新闻。一个能把「恶魔园丁」洗掉的大新闻。
kiryu: ……结果我又写了一个恶魔。第二次。
kiryu: 夜枭的车票上，就是这么写的。
@hide
: 小夜悄悄站到了律的身边，什么也没说。
: 刈谷站在人群的最外面。他看了一眼屏幕，就把目光移开了。毛线帽压得很低。
: 辻的脸色白得吓人。他抱着自己的摄像机包，嘴唇在发抖。
@bg corridor
@caption 12月23日 15:20 二楼走廊
@bgm mystery
: 律上楼的时候，辻追了上来，在走廊的东端拦住了他。
@show tsuji[shock] C
tsuji: 七、七濑先生……
: 他左右看了看。走廊里没有人。东窗外，月台雨棚上的彩灯还没有亮。
tsuji: 那个八秒……那个八秒，是我卖给他们的。
tsuji: 1999 年，三十万日元。我、我那天晚上……不该在那里。翻了调车场的栅栏。
tsuji[sad]: 我有那天晚上的全部……
tsuji: 全部。前面，后面，都有。
tsuji: 可是我不敢拿出来。
tsuji: 我不敢……
ritsu: 辻先生——
tsuji[shock]: 对、对不起！我、我再想想……我再想想！
@hide
@se footsteps
: 辻转身跑进了自己的房间。门「砰」地关上了。
: 走廊的拐角，员工楼梯口，有一片黑色的大衣下摆，一闪就不见了。
: 律回过头的时候，那里什么也没有。
> 全部。
> 那一夜，月台上，还有一个镜头。
@goto ch3_interlude

// ================= 幕间「八百万板」4 =================

# ch3_interlude
@fade out
@bgm stop
@bg black
@wait 600
@title 幕间|八百万板 四
@fade in
@bgm owl
@forum on 【雾笛站】夜枭审判【実況】Part12
@caption 12月22日 23:31
: ——12 月 22 日深夜。车站里的人们在雾里寻找宫下透的时候，帖子是这样滚动的。
@post 名無しの乗客 ID:Gm4tQ1Zq|管理人从 22:36 以后就没动静了
@post 名無しの乗客 ID:Vx8eR3mg|「独家」呢？等了一个钟头了
@post 名無しの乗客 ID:Gm4tQ1Zq|是不是被夜枭下车了ｗ
@post 名無しの乗客 ID:Nn2hW7Sm|不好笑
@post 名無しの乗客 ID:Vx8eR3mg|管理人下车→板没人管→无法无天ｗｗｗ
@post 名無しの乗客 ID:Pk6sY0QN|现在就已经无法无天了
@caption 12月23日 0:41
@post 七海葵★现场 ID:A0iBl9Rp|灯塔下面，找到宫下先生了。……对不起，我说不下去
@post 名無しの乗客 ID:Nn2hW7Sm|……
@post 名無しの乗客 ID:Hd3uC5gs|第三个了
@post 名無しの乗客 ID:Gm4tQ1Zq|管理人死了。真的死了
@post 名無しの乗客 ID:Zr1oF89K|自业自得
@post 名無しの乗客 ID:Pk6sY0QN|上面那个，人死了你还说这种话？
@post 名無しの乗客 ID:Zr1oF89K|他当年对别人说的话比这难听一百倍
: 帖子停了一会儿。然后，像什么东西开了闸。
@post 名無しの乗客 ID:Jt9kE2pE|【删帖请求】管理人，请删除我的黑历史ｗ
@post 名無しの乗客 ID:Vx8eR3mg|>>Jt9kE2「网络是自由的」ｗｗｗ
@post 名無しの乗客 ID:Hd3uC5gs|「去找你的律师吧ｗ」
@post 名無しの乗客 ID:Jt9kE2pE|「去找你的律师吧ｗ」
@post 名無しの乗客 ID:Gm4tQ1Zq|「去找你的律师吧ｗ」
@post 名無しの乗客 ID:Nn2hW7Sm|你们真恶心
@caption 12月23日 1:58
@post 名無しの乗客 ID:Lm5aD4qA|整理一下：九号 21:45 约了管理人，灯塔有九号的烟头，22:25 以后没人证明
@post 名無しの乗客 ID:Hd3uC5gs|九号确定
@post 名無しの乗客 ID:Vx8eR3mg|电视人杀了网络人。今年最好的节目
@post 名無しの乗客 ID:Zr1oF89K|桐生，写「恶魔园丁」的那个记者。六年后自己变成恶魔ｗ
@post 名無しの乗客 ID:Lm5aD4qA|【投票】九号 312　四号 3　十号 9　其他 14
@post 名無しの乗客 ID:Pk6sY0QN|四号是谁？
@post 名無しの乗客 ID:Lm5aD4qA|站长爷爷。去信号所敲冰了，侦探接的电话，铁打的不在场证明
@post 名無しの乗客 ID:Hd3uC5gs|骗子侦探作证的东西靠得住？
@post 名無しの乗客 ID:Vx8eR3mg|他自己老爸的事都没搞清楚ｗ
: ——那时候，谁也没有想到四号。
: 包括站在雾里的侦探自己。
@caption 12月23日 3:20
@post 名無しの乗客 ID:Qe7bN6xg|有没有人觉得，夜枭每次都知道得太多了
@post 名無しの乗客 ID:Gm4tQ1Zq|夜枭＝桐生说，再一次
@post 名無しの乗客 ID:Qe7bN6xg|剧组的器材、剪辑、节目噱头，全对得上
@post 名無しの乗客 ID:Nn2hW7Sm|那 22:00 的广播呢？
@post 名無しの乗客 ID:Qe7bN6xg|定时的啊。葵自己发的，「22:00 是定时器」
@post 名無しの乗客 ID:Pk6sY0QN|蛋糕女当时在工房，三个人一起。那她就不是了
@post 名無しの乗客 ID:Jt9kE2pE|蛋糕女白了→桐生更黑了ｗ
@post 名無しの乗客 ID:Nn2hW7Sm|……这里的人，是不是只要有一个人可以恨就行
@post 名無しの乗客 ID:Zr1oF89K|是啊。不然来这里干嘛
: 雾笛站的窗外，雾笛一声一声地响。没有人数它。
@caption 12月23日 4:47
@post 名無しの夜枭 ID:Zp4Lm8Qe|各位／旅客。／十时，／候车室，／检票。
@post 名無しの夜枭 ID:Zp4Lm8Qe|持有／八号／车票的／旅客，／已经／下车。／感谢／您／乘坐／雾笛线。
@wait 1200
@forum off
@fade out
@chapterend

`
  + String.raw`

// ================= 坏结局：第二个恶魔 =================

# ch3_be_witness
@bgm stop
ritsu: ……我亲耳听见的。
ritsu: 大泽先生 22:50 在信号所。
@se gavel
: 话一出口，候车室里像是松了一口气。
@post 名無しの乗客 ID:Bb2Kp9kJ|侦探亲口作证了！
@post 名無しの乗客 ID:hT0aZ5Qs|四号白。九号确定
@post 名無しの乗客 ID:Lq7Mn27g|夜枭也说「正确」了，没悬念了
@show kiryu[smile] C
kiryu: ……哈。
kiryu: 好啊。名侦探。
kiryu: 你作证，夜枭盖章，八百万人鼓掌。——这个故事，好讲极了。
kiryu[dark]: 我当年就是这么写的。
@hide
@show osawa[normal] C
: 大泽坐在暖炉边，戴着白手套的双手叠放在膝上。他朝律微微欠了欠身。
: 他的嘴唇动了一下，像是要说什么。最后什么也没有说。
@hide
@bgm lament
kariya: ……投票吧。
: 投票札一张一张落进铁皮的车票箱里。
: 几乎每一张都写着「九」。只有一张是空白的——不知道是谁的。
@se footsteps
: 桐生没有反抗。他站起来，把烟盒放在长椅上，自己走到了门口。
@show kiryu[normal] C
kiryu: 名侦探。
kiryu: 你十二岁的时候，在宵鸦岛上，指认过一个园丁。报纸上管他叫「恶魔园丁」。
kiryu: 那个词，我们这一行用了很多年。
kiryu: 现在，轮到你替我作证了。
@hide
: 门关上了。
@wait 600
: 检票台那边，铃把茶壶放回台上。
@se depart
@wait 400
owl: 检票／错误。
@se chime
@post 名無しの乗客 ID:pW3kd8K9|！？
@post 名無しの乗客 ID:Xe5ruQbs|错误？？？刚才不是说正确吗
@post 名無しの乗客 ID:Rr8zLmk7|坏掉了吧那个喇叭ｗ
@post 名無しの乗客 ID:Lq7Mn27g|故障故障。九号是犯人，别想太多
: 候车室里有人笑了一声。很短，很干。
: 没有人再提那个广播。
@forum off
@trial off
@bg maint_car
@filter night
@caption 12月23日 23:10 保线车
@bgm sad
: 保线车的铁炉烧得很旺。车厢里关着三个人：相马、佐仓，和桐生。
: 律站在铁栅窗外。雾又起来了。
@show kiryu[smile] C
kiryu: ……来看恶魔？
kiryu: 好啊。这回轮到我当「恶魔」了。
kiryu: 你知道吗，我一点也不意外。
kiryu: 我这辈子，在电视上给多少人安过名字。「恶魔园丁」「被复仇的刑警」「推人下月台的站员」……
kiryu: 每一个，都是这么好讲。
kiryu[dark]: 明天早上六点，我的车票就会贴出去。真名，照片，罪状。「你又写了一个『恶魔』的故事。第二次。」
kiryu: 后面大概还会加一句：「然后他自己杀了人。」
kiryu: 收视率一定很好。
@hide
@show soma[sad] L
soma: ……七濑老弟。你的脸色，比桐生还难看。
@hide
@bg platform
@weather fog
@filter cold
@caption 12月24日 6:00 月台
@bgm lament
: 黎明。雾还没有散。
: 候车室里，葵的笔记本电脑上，实况帖刷新了一下。
@forum on 【雾笛站】夜枭审判【実況】Part21
@post 名無しの夜枭 ID:Wc9Jr3Ty|九号／车票。
@post 名無しの乗客 ID:Hd3uC5gs|来了来了
@post 名無しの乗客 ID:Gm4tQ1Zq|桐生冬马（37）本名・照片・住址全贴出来了ｗｗｗ
@post 名無しの乗客 ID:Zr1oF89K|「你又写了一个恶魔的故事。第二次。」
@post 名無しの乗客 ID:Vx8eR3mg|电视台那边已经在发声明了ｗ
@post 名無しの乗客 ID:Jt9kE2pE|他老家的地址谁有
@post 名無しの乗客 ID:Lm5aD4qA|有了
@forum off
: 律一个人站在月台的远端。没有雨棚的地方。雪地上的那盏月台灯，在雾里亮着一团昏黄。
@se foghorn
: 呜————。
: 雾笛从东北方向滚过来。
: 律站着没有动。他忽然想起了什么。
> ……一、二、三、四、五。
: 站长室的窗户就在身后。那一夜，那通电话。
: 听筒里一遍。五秒以后，窗外一遍。
> 雾笛从灯塔走到这里，要五秒。
> 走到信号所，也要五秒。
> 如果他在信号所，那两声应该是一起到的。
> 听筒里那一声——近得震耳的那一声——是从雾笛的旁边传过来的。
@se heartbeat
> 叮——、叮、叮。
> 长、短、短。
> ……灯塔。
: 律的手在大衣口袋里，攥紧了那张明信片。
: 太迟了。车票已经贴出去了。几百万人已经看过了。删不掉了。
: 月台的另一头，雨棚底下，有一个人影站在雾里。
: 深蓝色的制服外套。旧站长帽。
: 他面朝着雾笛的方向，抬起右手，敬了一个礼。很久，很久，都没有放下来。
@se foghorn
: 呜————。
@wait 800
: 雾笛又响了一遍。
: 这一次，律只听见了一声。
@bg black
@weather none
@filter none
@wait 1000
@poem 十二岁那年，我的证词造出了一个「恶魔」。\n二十七岁，我又亲耳为第二个作了证。
@ending be_ch3
`
});
