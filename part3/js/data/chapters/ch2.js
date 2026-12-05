/* 第二章「圣诞蛋糕之毒」—— 第二班车，蜡烛灭，甜甜的蛋糕苦苦的心。
 * 12/21 11:40 迟到的早餐 → 14:00 自由行动 → 自由时间 → 19:00 圣诞派对 → 20:10 发作 → 20:40 东云死亡
 * → 12/22 7:00 搜查 → 10:00 检票 → 佐仓自白 → 判决广播 → 章末 → 幕间「八百万板」3
 * 被害者：东云隼人（6 号）　凶手：佐仓真绪（7 号）　替罪羊：早濑铃＝冰见铃（14 号）
 * 诡计：毒不在蛋糕里，而在修改版台本第 3～8 页的右下角——东云舔着拇指翻页。
 * 坏结局分歧：检票中段 @checkpoint → ch2_be_bitter（be_ch2「苦涩的蛋糕」）
 * 设计稿：docs/chapters/ch2.md
 */
DM.registerChapter({
  id: 'ch2',
  title: '第二章',
  name: '圣诞蛋糕之毒',
  next: 'ch3',
  start: 'ch2_start',

  evidence: {
    ch2_body: { name: '东云的遗体', icon: 'body',
      desc: '20:10 突然大汗、流口水、呕吐、手脚抽搐，20:40 呼吸停止。身上没有任何外伤。刈谷翻开眼睑看过瞳孔。' },
    ch2_kariya: { name: '刈谷的判断', icon: 'testimony',
      desc: '「瞳孔……这是神经毒。」刈谷说，这一类毒发作得很快，不会隔上很久。站里能找到的毒物，他第一个想到的是保线小屋那罐旧杀虫剂。' },
    ch2_thermos: { name: '东云的保温杯', icon: 'cup',
      desc: '东云自己带来的不锈钢保温杯，装着无糖黑咖啡（节食中）。派对上一整晚都攥在他的左手里，指挥时也没放下。杯里剩下的咖啡没有任何异味。' },
    ch2_cake: { name: '东云盘子里的雾笛卷', icon: 'cake',
      desc: '60 厘米的整条雾笛卷切成 14 块：在场 12 人各一块，一块送去保线车给相马，一块供在鹤见的遗照前。东云只吃了两口，剩下的大半块还在盘子上，闻起来只有焦糖和海盐的味道。吃了蛋糕的人里，只有东云一个人倒下。' },
    ch2_partytape: { name: '佐仓的派对录像', icon: 'vhs',
      desc: '佐仓从 19:00 起一直开着机器。拍下了切蛋糕、分盘子、吹蜡烛，以及东云自己要求拍进「花絮」的导演工作的样子——19:45 到 20:05，他一边指挥一边翻台本。20:10，画面里的他倒了下去。' },
    ch2_dropper: { name: '铃的小滴瓶', icon: 'bottle',
      desc: '铃围裙口袋里的棕色小滴瓶。浜田说「那是毒瓶」。小夜闻了闻、又舔了一下：香草精。铃：「打奶油的时候点两滴。」' },
    ch2_script: { name: '东云的修改版台本', icon: 'book',
      desc: '「派对环节修改版」，8 页，左上角一枚订书钉。第 3～8 页的右下角都发皱、微微发黄，凑近闻有一点烟草味；第 1～2 页（封面与人员表）的纸角平整洁白。东云倒下时它掉在桌下，刈谷当场封进了纸箱。' },
    ch2_kiryu_script: { name: '桐生的原版台本', icon: 'note',
      desc: '16:00 东云在仓库发给桐生的原版「派对环节」，6 页。东云当时舔着拇指替桐生从头翻了一遍（律在场）。纸角平整洁白，没有发黄，也没有烟草味。和修改版是同一台打印机、同一种纸。' },
    ch2_misprint: { name: '废纸篓里印坏的纸', icon: 'note',
      desc: '货物仓库打印机旁废纸篓里的一张纸：修改版的第 3 页，卡纸印歪了一截。刚从打印机里出来的样子——右下角平整洁白，什么味道也没有。' },
    ch2_sakura: { name: '佐仓的证词', icon: 'testimony',
      desc: '「导演 17:30 口述改稿，我在旁边记。18:30 在仓库重新打印、装订。19:40 递给他。」改了哪几页、怎么改的，佐仓都清楚。' },
    ch2_brush: { name: '佐仓的镜头清洁套装', icon: 'generic',
      desc: '摄像机包侧袋里的皮套：吹气球、软毛刷，还有一个空着的细长插槽（佐仓：「滴管前几天摔碎了」）。软毛刷的毛尖发黄，凑近闻，有一点烟草味。' },
    ch2_gloves: { name: '佐仓的乳胶手套', icon: 'glove',
      desc: '佐仓平时戴的是露出指尖的半指手套。那天中午起，她换成了全指的乳胶手套。派对上小夜问起，她说「冻手」。小夜：「……乳胶的不是更冷吗？」' },
    ch2_can: { name: '保线小屋的杀虫剂罐', icon: 'can',
      desc: '架子上那罐 1970 年代的旧杀虫剂，罐身画着骷髅。罐口一圈的灰被擦掉了，罐子比架子上留下的灰印往右挪了两指宽。' },
    ch2_footprints: { name: '架子前的新鞋印', icon: 'footprint',
      desc: '保线小屋的地板积着薄灰。从门口到放药罐的架子前，有一行新鞋印，去一趟、回一趟。粗齿的工装靴底纹，尺码不大。' },
    ch2_noontape: { name: '佐仓中午的素材带', icon: 'cassette',
      desc: '佐仓 12/21 中午拍的「空镜」。时间码 12:20:14，保线小屋的架子：杀虫剂罐端端正正地坐在自己的灰印里，罐口积着一圈厚灰。' },
    ch2_soma: { name: '相马的证词', icon: 'testimony',
      desc: '保线车的铁窗正对保线小屋。「十二点一刻到一点多，摄影的姑娘在那间小屋进进出出。最后一趟待得最久，出来的时候没扛机器，两只手插在兜里。中午没有别人去过。」' },
    ch2_osawa: { name: '大泽的证词', icon: 'testimony',
      desc: '「那罐东西，我说过——能毒死一头熊。」保线小屋不上锁。罐子几十年没人碰过，大泽每次进去都绕着那个架子走。' },
    ch2_devil_tape: { name: '《恶魔教师》原始素材', icon: 'vhs',
      desc: '佐仓交给律的一盘录像带，白标签上写着「2002.6　恶魔教师　原素材」。镜头外，东云的声音在教一个学生：「再哭一点。说他打了你。」佐仓：「请让它被看见。」' },
    ch2_sayo_alibi: { name: '小夜的证词', icon: 'testimony',
      desc: '「21:00 广播响的时候，铃酱和我在甜点工房烧热水。她一直在我旁边，手抖得连水壶都拿不稳。」' }
  },

  explore: {
    // ---------- 日常（12/21 14:00～17:30） ----------
    ch2_day: {
      title: '自由行动',
      mode: 'free',
      start: 'patisserie',
      places: ['patisserie', 'warehouse', 'waiting_room', 'stationmaster', 'platform', 'kiosk', 'office', 'maint_car', 'station_front'],
      weather: 'snow',
      spots: {
        patisserie: [
          { anchor: 'marble', label: '大理石台', run: 'ch2_d_marble' },
          { anchor: 'key_board', label: '钥匙挂板', run: 'ch2_d_keys' },
          { anchor: 'fridge', label: '冷藏柜', run: 'ch2_d_fridge' }
        ],
        warehouse: [
          { anchor: 'monitors', label: '监视器墙', run: 'ch2_d_monitors' },
          { anchor: 'printer', label: '打印机', run: 'ch2_d_printer' },
          { anchor: 'cases', label: '器材箱', run: 'ch2_d_cases' }
        ],
        waiting_room: [
          { anchor: 'tea_counter', label: '检票台', run: 'ch2_d_counter' },
          { anchor: 'tree', label: '圣诞树', run: 'ch2_d_tree' },
          { anchor: 'timetable', label: '时刻表板', run: 'ch2_d_timetable' }
        ],
        stationmaster: [
          { anchor: 'broadcast', label: '放送机', run: 'ch2_d_broadcast' },
          { anchor: 'logbooks', label: '站务日志', run: 'ch2_d_logbooks' }
        ],
        platform: [
          { anchor: 'lights', label: '雨棚的彩灯', run: 'ch2_d_lights' },
          { anchor: 'far_end', label: '月台远端', run: 'ch2_d_farend' }
        ],
        kiosk: [
          { anchor: 'shelves', label: '货架', run: 'ch2_d_shelves' },
          { anchor: 'window', label: '朝月台的小窗', run: 'ch2_d_kioskwin' }
        ],
        office: [
          { anchor: 'pc', label: '电脑', run: 'ch2_d_pc' },
          { anchor: 'typewriter', label: '旧打字机', run: 'ch2_d_typewriter' },
          { anchor: 'key_board', label: '钥匙挂板', run: 'ch2_d_officekeys' }
        ],
        maint_car: [
          { anchor: 'stove', label: '铁炉', run: 'ch2_d_carstove' }
        ],
        station_front: [
          { anchor: 'shop_front', label: '冰见洋果子店', run: 'ch2_d_shop' },
          { anchor: 'junction_box', label: '电话接线箱', run: 'ch2_d_junction' }
        ]
      },
      people: {
        patisserie: [ { char: 'rin', run: 'ch2_d_rin', x: 230 }, { char: 'sayo', run: 'ch2_d_sayo', x: 330 } ],
        warehouse: [ { char: 'shinonome', run: 'ch2_d_shinonome', x: 220 }, { char: 'sakura', run: 'ch2_d_sakura', x: 90 } ],
        waiting_room: [ { char: 'kiryu', run: 'ch2_d_kiryu', x: 100 }, { char: 'aoi', run: 'ch2_d_aoi', x: 200 }, { char: 'kariya', run: 'ch2_d_kariya', x: 380 } ],
        stationmaster: [ { char: 'osawa', run: 'ch2_d_osawa', x: 300 } ],
        platform: [ { char: 'tsuji', run: 'ch2_d_tsuji', x: 260 } ],
        kiosk: [ { char: 'hamada', run: 'ch2_d_hamada', x: 240 } ],
        office: [ { char: 'miyashita', run: 'ch2_d_miyashita', x: 300 } ],
        maint_car: [ { char: 'soma', run: 'ch2_d_soma', x: 280 } ]
      },
      done: {
        need: ['flag:ch2_d_rin', 'flag:ch2_d_sayo', 'flag:ch2_d_shinonome', 'flag:ch2_d_sakura', 'flag:ch2_d_osawa'],
        run: 'ch2_day_end',
        prompt: '窗外暗下来了。派对七点开始。要结束自由行动吗？'
      }
    },

    // ---------- 搜查（12/22 7:00～9:50） ----------
    ch2_inv: {
      title: '搜查开始',
      mode: 'investigate',
      start: 'party_room',
      places: ['party_room', 'warehouse', 'maint_hut', 'patisserie', 'waiting_room', 'stationmaster', 'maint_car'],
      custom: {
        party_room: { bg: 'dining', variant: 'party', name: '餐厅（派对现场）', area: 'station' }
      },
      spots: {
        party_room: [
          { anchor: 'table', label: '东云的座位', run: 'ch2_i_seat' },
          { anchor: 'cake_stand', label: '蛋糕台', run: 'ch2_i_cakestand' },
          { anchor: 'piano', label: '钢琴上的纸箱', run: 'ch2_i_box' },
          { anchor: 'tree', label: '圣诞树下', run: 'ch2_i_tree' },
          { anchor: 'window', label: '窗', run: 'ch2_i_window' }
        ],
        warehouse: [
          { anchor: 'vhs_decks', label: '录放机', run: 'ch2_i_decks' },
          { anchor: 'printer', label: '打印机', run: 'ch2_i_printer' },
          { anchor: 'trash', label: '废纸篓', run: 'ch2_i_trash' },
          { anchor: 'cameras', label: '佐仓的摄像机包', run: 'ch2_i_kit' },
          { anchor: 'edit_desk', label: '编辑台', run: 'ch2_i_editdesk' }
        ],
        maint_hut: [
          { anchor: 'poison_can', label: '骷髅标记的罐子', run: 'ch2_i_can' },
          { anchor: 'floor', label: '地板的灰', run: 'ch2_i_floor' },
          { anchor: 'door', label: '门', run: 'ch2_i_hutdoor' },
          { anchor: 'lanterns', label: '旧马灯', run: 'ch2_i_lanterns' }
        ],
        patisserie: [
          { anchor: 'marble', label: '大理石台', run: 'ch2_i_marble' },
          { anchor: 'sink', label: '水槽', run: 'ch2_i_sink' }
        ],
        waiting_room: [
          { anchor: 'tea_counter', label: '检票台', run: 'ch2_i_counter' }
        ],
        stationmaster: [
          { anchor: 'broadcast', label: '放送机', run: 'ch2_i_broadcast' }
        ],
        maint_car: [
          { anchor: 'bars_window', label: '铁栅窗', run: 'ch2_i_carwindow' }
        ]
      },
      people: {
        party_room: [ { char: 'kariya', run: 'ch2_i_kariya', x: 400 } ],
        warehouse: [ { char: 'sakura', run: 'ch2_i_sakura', x: 90 } ],
        patisserie: [ { char: 'rin', run: 'ch2_i_rin', x: 220 }, { char: 'sayo', run: 'ch2_i_sayo', x: 320 } ],
        waiting_room: [ { char: 'kiryu', run: 'ch2_i_kiryu', x: 110 }, { char: 'hamada', run: 'ch2_i_hamada', x: 230 },
                        { char: 'aoi', run: 'ch2_i_aoi', x: 330 }, { char: 'miyashita', run: 'ch2_i_miyashita', x: 430 } ],
        stationmaster: [ { char: 'osawa', run: 'ch2_i_osawa', x: 300 } ],
        maint_car: [ { char: 'soma', run: 'ch2_i_soma', x: 280 } ]
      },
      done: {
        need: ['ch2_thermos', 'ch2_cake', 'ch2_script', 'ch2_partytape', 'ch2_noontape', 'ch2_misprint', 'ch2_brush',
               'ch2_sakura', 'ch2_can', 'ch2_footprints', 'ch2_dropper', 'ch2_kiryu_script', 'ch2_osawa', 'ch2_soma'],
        run: 'ch2_inv_end',
        prompt: '该看的都看过了。十点，候车室，检票。结束搜查吗？'
      }
    }
  },

  games: {
    // 1. 「毒瓶」
    ch2_g1: { type: 'debate', title: '证言交锋',
      ammo: ['ch2_dropper', 'ch2_cake', 'ch2_kariya', 'ch2_thermos', 'ch2_sayo_alibi'],
      lines: [
        { who: 'hamada', expr: 'angry', text: '那丫头围裙口袋里的{小瓶子}，就是毒瓶！我昨晚亲眼看见她往奶油里点了好几滴！' },
        { who: 'miyashita', expr: 'smile', text: '冰见家的女儿，导演是那期节目的导演——{动机满分}ｗ' },
        { who: 'tsuji', expr: 'sad', text: '雾笛卷……从头到尾，都是她{一个人做的}吧……' },
        { who: 'aoi', expr: 'shock', text: '论坛上有人说……那么{香}，就是为了盖住毒的味道……' }
      ],
      answer: { line: 0, weak: 0, ammo: 'ch2_dropper' },
      hint: '那只小瓶子里装的是什么？昨天早上，在甜点工房里，有人亲自尝过。' },

    // 2. 录像逐帧：分蛋糕的随机性
    ch2_g2: { type: 'frames', title: '录像逐帧', src: '佐仓的录像带 #4　派对',
      prompt: '「她切的，她就能决定哪一块给导演。」——铃真的能让「那一块」落到东云手里吗？找出证明她做不到的那一帧。',
      frames: [
        { tc: '19:14:40', bg: 'dining', variant: 'party', text: '长桌一端，铃站在蛋糕台后面。60 厘米的雾笛卷横在案板上，最中间立着一只白色的砂糖夜枭。东云在画面右边举着对讲机：「好，开切！」' },
        { tc: '19:15:31', bg: 'dining', variant: 'party', text: '铃的刀一刀一刀落下。切到中间，砂糖夜枭歪倒，滚到了旁边那一块上。铃的两只手只碰刀和案板。' },
        { tc: '19:16:05', bg: 'dining', variant: 'party', text: '十四块排成一排。铃退后半步，把刀放进水盆里，两只手背到身后。小夜和葵走到台前，从旁边的一摞白盘子上各拿起盘子。' },
        { tc: '19:16:48', bg: 'dining', variant: 'party', text: '葵扭着头对镜头比剪刀手，嘴里说着「这个好上镜！」，看也不看，从排好的蛋糕里随手铲起两块装盘，转身把其中一盘塞给身后的东云。铃站在台子后面，离东云有两米远。' },
        { tc: '19:17:20', bg: 'dining', variant: 'party', text: '葵自己那一盘上，躺着那只砂糖夜枭。她尖叫着把盘子举到镜头前。小夜端着四盘，分给浜田、辻、宫下和桐生。' },
        { tc: '19:18:02', bg: 'dining', variant: 'party', text: '东云左手攥着保温杯，右手拿叉子吃了两口，把盘子放回桌上：「节食。」盘子里还剩大半块。' },
        { tc: '19:47:12', bg: 'dining', variant: 'party', text: '近景。东云举着对讲机指挥辻站到钢琴边。他把台本翻到下一页——翻之前，先舔了一下右手拇指。' },
        { tc: '20:10:36', bg: 'dining', variant: 'party', dark: true, noise: true, text: '画面猛地一晃。东云弯下腰，扶着桌子。台本从他手里滑落，掉到桌子底下。有人在尖叫。' }
      ],
      answer: 3,
      hint: '东云手里那一盘，是谁拿起来、谁递给他的？拿的时候，那个人在看哪里？那时铃在哪里？' },

    // 3. 时刻表推理
    ch2_g3: { type: 'sequence', title: '时刻表推理',
      prompt: '把 12 月 21 日派对上东云入口、经手的事，按时间排好。',
      items: [
        { t: '19:00', text: '派对开始，东云攥着自己的保温杯' },
        { t: '19:15', text: '铃切开雾笛卷，葵随手把一盘递给东云' },
        { t: '19:18', text: '东云吃了两口蛋糕，放下叉子' },
        { t: '19:30', text: '熄灯，众人一起吹灭蜡烛' },
        { t: '19:40', text: '佐仓把修改版台本递给东云' },
        { t: '19:45', text: '东云舔着拇指，开始一页一页翻台本' },
        { t: '20:05', text: '东云翻到最后一页' },
        { t: '20:10', text: '东云大汗、呕吐、抽搐，倒下' },
        { t: '20:40', text: '东云呼吸停止' }
      ],
      hint: '佐仓的录像带上，每一个画面都有时间码。毒「发作得快」——离 20:10 最近的，是哪一件事？' },

    // 4. 出示：台本
    ch2_g4: { type: 'present', prompt: '19:45 到 20:05，东云一遍又一遍地舔着拇指去碰的东西——就是它。', answer: 'ch2_script',
      hint: '录像里，东云的右手一直在做同一个动作。他的右手拇指，碰的是什么？' },

    // 5. 「是口水」
    ch2_g5: { type: 'debate', title: '证言交锋',
      ammo: ['ch2_kiryu_script', 'ch2_misprint', 'ch2_script', 'ch2_thermos', 'ch2_brush'],
      lines: [
        { who: 'miyashita', expr: 'smile', text: '纸角发黄发皱？那不就是导演自己的{口水}嘛ｗ 舔了二十分钟，泡也泡黄了。' },
        { who: 'hamada', expr: 'think', text: '仓库那么潮，纸放久了，自己就会发黄……' },
        { who: 'sakura', expr: 'normal', text: '……打印机是剧组从东京带来的旧机器。墨粉有时候会{蹭到纸边}。' },
        { who: 'kiryu', expr: 'think', text: '烟草味？东云最讨厌烟味。我在仓库抽一根，他能骂半个钟头。' }
      ],
      answer: { line: 0, weak: 0, ammo: 'ch2_kiryu_script' },
      hint: '昨天下午四点，东云也舔着拇指，翻过另一份台本。那一份的纸角，现在是什么样子？' },

    // 6. 推理回廊：为什么只有第 3～8 页
    ch2_g6: { type: 'logic', title: '推理回廊', questions: [
      { q: '修改版台本上，发黄、带烟草味的是哪几页的纸角？', opts: ['全部 8 页', '第 3～8 页', '只有最后一页'], a: 1 },
      { q: '第 3～8 页和第 1～2 页，有什么不同？', opts: ['用的纸不一样', '第 3～8 页是 17:30 改写后重印的新页', '第 1～2 页东云没有翻过'], a: 1 },
      { q: '印坏扔掉的那张第 3 页，纸角干干净净。这说明？', opts: ['毒是印好以后才涂上去的', '打印机只坏了一次', '那张纸是另一种纸'], a: 0 },
      { q: '知道「哪几页是新的」的人是谁？', opts: ['只拿到原版的桐生', '17:30 在旁边记下改稿、18:30 亲手重印的人', '论坛上的网友'], a: 1 },
      { q: '从印好到 19:40 递到东云手里，台本一直在谁那里？', opts: ['放在仓库的桌上，谁都能碰', '递交它的那个人手里', '东云自己的口袋里'], a: 1 }
    ], hint: '发黄的纸角不在第一页，也不在第二页——涂毒的人跳过了它们。为什么？什么样的人，才知道该从第三页开始？' },

    // 7. 对峙佐仓
    ch2_g7: { type: 'rebuttal', who: 'sakura',
      blades: ['毛尖的烟草味，和台本纸角上的一样', '乳胶手套一点也不保暖', '中午只有你去过保线小屋'],
      lines: [
        { expr: 'normal', text: '我打印、装订、递给他。那又怎样？递东西的人，{不一定是做手脚的人}。' },
        { expr: 'think', text: '镜头刷的毛尖发黄……是{镜头油}。用了三年的刷子，谁的不黄？' },
        { expr: 'normal', text: '七濑先生。你透过取景器看过一个人吗？……{我只是在拍}。' }
      ],
      answer: { line: 1, weak: 0, blade: 0 },
      hint: '镜头油是什么味道？凑近闻那把刷子的时候，你闻到的，和台本纸角上闻到的，是不是同一种味道？' },

    // 8. 真相重演
    ch2_g8: { type: 'reconstruct', panels: [
      { text: '12 月 21 日中午，凶手扛着摄像机去拍「空镜」，戴着【？】走进保线小屋。', opts: ['全指的乳胶手套', '半指手套', '小夜的白手套'], a: 0 },
      { text: '13:00 前后，凶手从架子上那罐【？】里偷偷取走了一点，罐口的灰被擦掉了一圈。', opts: ['香草精', '画着骷髅的旧杀虫剂', '镜头清洁液'], a: 1 },
      { text: '18:30，凶手在货物仓库重印了修改版台本，用【？】把毒涂在第 3～8 页的右下角。', opts: ['镜头清洁套装里的软毛刷', '裱花袋', '东云的钢笔'], a: 0 },
      { text: '19:15，铃切开雾笛卷，蛋糕【？】地分到每个人手里。东云只吃了两口。', opts: ['按车票号码', '随手', '由凶手指定'], a: 1 },
      { text: '19:40，凶手把台本递给东云。19:45～20:05，东云每翻一页，就【？】，捏住右下角。', opts: ['舔一下右手拇指', '喝一口保温杯', '戴上手套'], a: 0 },
      { text: '20:10 毒性发作，20:40 东云死去。整个过程，都被拍进了【？】。', opts: ['葵的数码相机', '凶手自己的摄像机', '大泽的旧手账'], a: 1 }
    ] },

    // 9. 投票
    ch2_g9: { type: 'vote', options: ['rin', 'sakura', 'kiryu', 'aoi', 'hamada', 'miyashita'], answer: 'sakura' }
  },

  script: String.raw`
// ====================================================================
//  开场：迟到的早餐（12/21 11:40）
// ====================================================================

# ch2_start
@bgm stop
@fade out
@title 第二章|圣诞蛋糕之毒
@poem 第二班车，蜡烛灭，甜甜的蛋糕苦苦的心。
@bg dining
@weather none
@filter none
@fade in
@bgm daily
@caption 12月21日 11:40 餐厅
: 没有人吃过早饭。检票从十点开到十一点多，谁也没有心思。
: 等大家回过神来，餐厅的长桌上已经摆好了热汤、烤吐司、炒蛋，和一小碟一小碟的果酱。
: 是铃一个人做的。
@show rin[smile] C
rin[smile]: 那个……早饭晚了，对不起！叫早午饭也行……请、请趁热吃。
rin: 吐司是昨天的面团，汤是……是相马师傅前天熬的高汤。
: 她说话很快，像是怕一停下来，就会想起什么。
@show sayo[smile] L
sayo[smile]: 铃酱～ 这个炒蛋，好软好香！
rin[smile]: 真的吗！太好了……
@hide
@show rin[sad] C
rin[sad]: 本来……还想做蛋白霜饼干的。
rin: 今天早上四点半，我打了一盆蛋白霜。打得好好的，尖角都立起来了——
rin[sad]: 一个钟头就塌了。全消泡了，软趴趴的，像融掉的雪。
@show sayo[think] L
sayo[think]: 诶～ 消泡啊……
rin: 冬天、海边，湿气重……在这里做了一年，每到冬天就这样。我在想是不是糖放得太早了……
sayo: 糖要分三次加哦。还有，打蛋的盆一滴油都不能沾——用柠檬汁擦一遍会好很多～
rin[surprise]: 柠檬汁！……我记下了！
: 铃从厨师服的口袋里掏出一个小本子，认认真真地写了一行。
sayo[smile]: 下次一起打吧～ 我宵鸦岛那会儿，可是靠蛋白霜活下来的。
rin[smile]: 哈哈……那是什么意思嘛。
@hide
> 小夜和她说话的时候，会不自觉地弯下一点腰，像是在跟一个比自己小很多的孩子说话。
> 铃十八岁。小夜第一次站在审判台上的时候，十九岁。

@show shinonome[normal] C
: 长桌的另一头，东云把棒球帽往后一推，啪地拍了一下桌子。
shinonome: 各位！吃着听我说。
shinonome: 节目照拍。
@show kariya[think] R
kariya[think]: ……东云先生。昨天晚上死了一个人。今天上午，我们刚投票把一个人送进保线车。
shinonome: 所以才要拍。这是素材，刈谷先生。真实的素材。
: 他从羽绒背心的口袋里抽出一卷台本，舔了一下右手的拇指，「哗啦哗啦」地翻。
shinonome: 鹤见社长原定二十四号的圣诞派对——提前到今天晚上。十九点，就在这间餐厅。
shinonome: 主菜是雾笛卷。最后的雾笛卷。废线前最后的圣诞节，最后的蛋糕——最好的画。
: 他又舔了一下拇指，翻到下一页，用笔在上面圈了个圈。
@hide
@show kiryu[smile] C
kiryu[smile]: 东云。你这个人，真是三句话离不开「画」。
shinonome: 桐生前辈，您解说词准备好就行。
kiryu: 被害人刚进冷库，我们就在楼上切蛋糕。……观众会喜欢的。
: 桐生的语气听不出是讽刺还是赞同。他点上一支海灯，被刈谷看了一眼，又掐掉了。
@hide
@show rin[shock] C
rin[shock]: 可、可是……雾笛卷，一直是相马师傅……
shinonome: 你不是跟他学了一年吗？一整条，六十厘米，做得出来吧？
rin: ……
@show sayo[normal] L
sayo: 我来帮忙～ 打蛋白、打奶油，我都可以哦。
rin: ……做得出来。
rin: 我做。
: 她的声音很轻，可是没有发抖。
@hide
@show sakura[normal] C
: 一直站在墙边扛着摄像机的佐仓，放下了取景器。
sakura: ……导演。
shinonome: 嗯？
sakura: 切蛋糕之前，关灯，大家一起吹蜡烛。……那个画面，应该很好看。
shinonome: ——好！就这个！佐仓，你难得开一次口，就是好东西！
: 佐仓没有笑。她重新把眼睛贴回取景器上。
: 律注意到，她今天戴的不是平时那副露出指尖的半指手套，而是一双薄薄的、全指的白色乳胶手套。
sakura: 我吃完去拍几个空镜。调车场、保线车……雪景。
shinonome: 去吧去吧，空镜越多越好。
@hide
> 吹蜡烛。
> 第二班车，蜡烛灭，甜甜的蛋糕苦苦的心。
> ……夜枭的歌词，我们每个人都听过。东云不可能不知道。
> 他知道，所以才要拍。
@set ch2_saw_gloves

@bg yard
@weather snow
@filter none
@bgm sad
@caption 12月21日 12:15 调车场·侧线
: 刈谷的手搭在保线车的门上。门正要关上。
: 铁栅窗后面，相马那颗光头动了动。他的大嗓门，今天只剩下一半。
soma: ……铃。
@show rin[sad] C
rin[sad]: 我在。
soma: 黄油要提前一小时拿出来。别忘了。
rin[sad]: ……嗯。
: 她点头的时候，发夹上那只小小的铁皮列车，在雪光里闪了一下。
@hide
: 门关上了。刈谷转动钥匙，铁锁「咔嗒」一声，在雪地里听起来格外响。
: 大泽站在一旁，白手套的指尖攥得发皱。
: 调车场的那一头，佐仓扛着摄像机，踩着雪往保线小屋走去。
> 第一班车，转盘转，转回来的不是来时的人。
> 我们投了票。凶手被关进了保线车。夜枭说：「检票／正确。」
> 可是，这一点也不像是「结束」。
: 雪落在保线车的铁皮顶上，悄无声息地积起来。
@weather none

// ====================================================================
//  13:30 宫下被揭穿
// ====================================================================

@bg waiting_room
@bgm tension
@caption 12月21日 13:30 候车室
: 下午一点半。候车室的铸铁暖炉烧得正旺。
: 葵的笔记本电脑摊在长椅前的矮桌上，屏幕朝外。她一边吃着铃给的饼干，一边滚动着实况帖。
@forum on 【雾笛站】夜枭审判【実況】Part6
@post 名無しの乗客 ID:pL2rVx8c|检票正确ｗ 甜点师傅进笼子了
@post 名無しの乗客 ID:Hh0qZ3mE|所以站长是冤枉的？前一帖骂站长的出来道歉
@post 名無しの乗客 ID:Yt6uNw1A|道歉是什么能吃吗
@show aoi[normal] C
aoi: 嗯……都在讲上午的检票……
aoi[surprise]: 诶？等等。往上翻……今天早上四点四十五分那帖「十时检票」的下面……
@post 名無しの夜枭 12/21(水) 04:46 ID:Fq8sT2nW|八号／车票的／旅客——宫下透。／就是／本板的／管理人。
@post 名無しの乗客 ID:Hh0qZ3mE|>>夜枭 真的假的
@post 名無しの乗客 ID:c9VbM4sK|翻了2000年的加精记录 管理人的回复口气一模一样ｗｗｗ
@post 名無しの乗客 ID:Yt6uNw1A|管理人本人在现场直播里吗ｗｗｗ笑死
aoi[shock]: 夜枭……发了「十时检票」那帖，一分钟后，同一个 ID 又追加了一帖。大家都在吵检票，这一帖被冲到了几百楼后面……
aoi[shock]: 「八号车票的旅客，宫下透，就是这个板的管理人。」
@hide
: 候车室里，好几个人同时转过头。
: 宫下缩在角落的长椅上，抱着自己的笔记本电脑。黑框眼镜后面的眼睛，飞快地眨了两下。
@show miyashita[normal] C
miyashita: ……ｗ 什么啊。
@show hamada[angry] L
hamada[angry]: 你、你就是那个板子的头头？那个……把人家地址都贴出来的板子？
@show tsuji[shock] R
tsuji[shock]: 管理人……那个把「犯人特定帖」加精的……
miyashita: 加精是因为讨论热度高。删不删帖，看规则。
miyashita[smile]: 规则是我定的ｗ
@hide
@show kiryu[smile] C
kiryu[smile]: 哈。原来如此。「独立媒体合作」。
kiryu: 宫下君，你那块板子，当年可帮我们节目炒了不少热度。我是不是该谢谢你？
@hide
@show miyashita[angry] C
miyashita[angry]: 你们想怎样？在这里开个人肉帖？
miyashita[smile]: 网络是自由的。不爽的话，去找你的律师吧ｗ
@hide
: 那句话落下的时候，律听见身后「啪」的一声。
: 是大泽。他站在站长室的门口，手里的旧手账掉在地板上。
@show osawa[dark] C
: 他弯腰捡起手账，掸了掸上面的灰。白手套在发抖。
: 他什么也没说。他看了宫下一眼——只有一眼——然后转身，走进了站长室，轻轻关上门。
@hide
> 大泽先生。
> 那个眼神，我在别的地方见过。在一个被审判的人的眼睛里。
@forum off
@show kariya[normal] C
kariya: ……好了。各位，冷静一下。
kariya: 不管他是谁，他也是被困在这里的旅客。私刑是最坏的结局——昨天的检票，我们好不容易才没走到那一步。
@hide
: 人群慢慢散开了。宫下抱着电脑，一个人上了二楼。
: 律走到窗边。窗外，雪还在下，不大，像筛子筛下来的糖粉。
> 夜枭不只在广播里说话。
> 它也在论坛上发帖。凌晨四点四十五分。
> ……那个时间，这座车站里，谁会醒着？
@bgm daily
: 下午两点。派对之前，还有很多时间。
@explore ch2_day

// ====================================================================
//  日常：甜点工房
// ====================================================================

# ch2_d_rin
@if ch2_d_rin -> ch2_d_rin2
@set ch2_d_rin
@bgm station
: 甜点工房里暖烘烘的，弥漫着焦糖和黄油的味道。
: 铃站在大理石台前，手里的打蛋器转得飞快。不锈钢盆里的鲜奶油，一点一点地变得浓稠。
: 她在哼歌。
: 八个小节的、音乐盒一样的旋律。昨天大泽在检票口按下发车铃的时候，律听过一模一样的调子。
ritsu: 发车铃的曲子？
@show rin[surprise] C
rin[surprise]: 啊！……七濑先生。您、您什么时候来的。
rin[smile]: 嗯，是发车铃。这一带的小孩……都会哼的。每天早上的第一班车，都放这个。
rin: 打奶油的时候哼它，节奏刚刚好。八个小节，转八十下。
ritsu: 雾笛卷，一个人来得及吗？
rin: 来得及！……应该。
rin[sad]: 相马师傅说过，雾笛卷最难的是卷。蛋糕片要趁热卷，卷得太紧会裂，太松会塌。
rin[sad]: 六十厘米……我只卷过三十厘米的。
: 她低头看着那盆奶油。打蛋器停了一下，又转起来。
rin[smile]: 不过，没关系。小夜姐说会帮我。
@hide
: 大理石台的一角，摆着一叠裁好的白卡纸。最上面一张，写了一半。
: 「雾笛卷　海盐焦糖」
: 字写得很工整，一笔一画，像小学的习字帖。
: 律多看了一眼那个「雾」字。
: 雨字头的四个点，没有写成点，而是写成了两道并排的短横。
> ……有点特别的写法。
> 好像在哪里见过。
@note rin 写「雾」字时，雨字头的四点写成两道并排的短横。
@show rin[surprise] C
rin[surprise]: 啊，那个是派对用的价目卡……不对，不要钱的，是名牌卡。东云先生说要拍进去。
rin[smile]: 字很丑吧。
ritsu: 很工整。
rin: 是爸——
rin: ……是以前的师傅教的。他说写字和裱花一样，手不能抖。
@hide
: 她转过身去，从挂板上取下一卷装饰用的金色胶带，拿起裁纸用的单面刀片，「嚓」地斜着切下一截。
: 刀口斜斜的，整整齐齐，像用尺子量过。
@show sayo[surprise] L
sayo[surprise]: 哇～ 铃酱，剪胶带好利落！还是斜着剪的。
@show rin[smile] R
rin[smile]: 嘿嘿。小时候哥哥教我剪胶带玩，说斜着切，接起来的地方才不会——
: 话说到一半，停住了。
rin[shock]: ……
rin[smile]: 啊，不、不是。我没有哥哥。是……是邻居家的大哥哥。
sayo[smile]: 邻居家的大哥哥～ 好有青春感～
rin[smile]: 才、才不是那种！
: 铃红着脸，把那截胶带贴在蛋糕盒的边上，压了好几遍。
@hide
> 「接起来的地方才不会」——什么？
> 她没有说完。我也没有问。
@if ft_rin_2_seen -> ch2_d_rin_brother
@return

# ch2_d_rin_brother
> ……可是，站前广场扫雪的时候，她捧着那枚小火车发夹，说的是「哥哥送的」。
> 「哥哥去本州工作」「前年冬天，在山路上出了车祸」——那时候，她说得清清楚楚。
> 那个哥哥，现在却成了「邻居家的大哥哥」。
@note rin 自称「没有哥哥，是邻居家的大哥哥」教她斜着剪胶带。可她在站前说过，列车发夹是「哥哥送的」，哥哥前年冬天出了车祸。两种说法对不上。
@return

# ch2_d_rin2
@show rin[normal] C
rin: 七濑先生，奶油还要再打一会儿……四点以后，要开始烤蛋糕片了。
rin[smile]: 派对的时候，请一定要吃！
@hide
@return

# ch2_d_sayo
@if ch2_d_sayo -> ch2_d_sayo2
@set ch2_d_sayo
@show sayo[smile] C
: 小夜把驼色大衣挂在门后，袖子挽到手肘，正在筛面粉。红围巾还围在脖子上，围巾的一角沾了一点白。
sayo[smile]: 律君～ 来视察吗？今天的小夜是见习甜点师的见习哦。
ritsu: 围巾沾上面粉了。
sayo[surprise]: 诶！……真的。
: 她低头拍了拍，没拍掉，干脆把围巾绕到背后打了个结。
sayo[smile]: 这条不能弄脏。是我自己买的第一条围巾呢。
@show sayo[normal] C
sayo: ……呐，律君。
sayo: 铃酱，好像有一点像我。
ritsu: 哪里？
sayo: 说不上来。笑的时候……很用力。像是不笑就会被看出什么来。
sayo[sad]: 十九岁的时候，我也是那样笑的。
: 她把筛好的面粉倒进铃的盆里，铃回头朝她笑了一下。小夜也笑了。
sayo[smile]: 不过她做的点心是真的好吃～ 律君，晚上的雾笛卷，我帮你抢最大的那一块！
ritsu: 东云说要切成一样大。
sayo[smile]: 那就抢有砂糖夜枭的那一块～
@hide
@return

# ch2_d_sayo2
@show sayo[smile] C
sayo[smile]: 蛋白霜……糖分三次加，盆用柠檬汁擦过。这次一定不会塌～
@hide
@return

# ch2_d_marble
: 大理石台冰凉光滑。台面上排着一排小碗：海盐、焦糖、香草荚，还有一只棕色的小滴瓶。
: 铃说，那是香草精。打奶油的时候点两滴。
@return

# ch2_d_keys
: 钥匙挂板上挂着冷库、储藏室、后门的钥匙。最边上一个钩子空着——相马的储物柜钥匙，上午作为证物被刈谷收走了。
@return

# ch2_d_fridge
: 冷藏柜里码着黄油、鲜奶油和一盒盒鸡蛋。黄油的包装纸上，用记号笔写着「16:00 取出」。
: 相马的那句话，她写下来了。
@return

// ====================================================================
//  日常：货物仓库
// ====================================================================

# ch2_d_shinonome
@if ch2_d_shinonome -> ch2_d_shinonome2
@set ch2_d_shinonome
@bgm mystery
@caption 12月21日 16:00 货物仓库
: 货物仓库里堆满了剧组的器材箱。监视器墙上，几块小屏幕亮着雪花。
: 东云坐在编辑台前，面前摊着一叠刚印出来的纸。桐生靠着器材箱，嘴里叼着一支没点的烟。
@show shinonome[normal] C
shinonome: 来得正好，名侦探先生。今晚的流程，你也看看。
shinonome: 派对环节。一共六页。前两页是封面和人员表，第三页起是正片。
: 他拿起一份递给桐生，又收回来，舔了舔右手拇指，替桐生「哗、哗」地翻开。
shinonome: 前辈，您看这里——第三页，切蛋糕。第四页，吃。第五页，各位旅客的「一句话」。第六页，收尾，您的解说词。
: 每翻一页，他就舔一下拇指，捏住纸的右下角，翻过去。
@show kiryu[smile] R
kiryu[smile]: 东云，你那个舔手指的毛病，迟早要吃坏肚子。
shinonome: 这叫手感。前辈您不懂。
: 他把台本塞回桐生手里。桐生随手卷成一卷，插进了皮夹克的内袋。
@hide
> 东云先生翻页之前，一定会舔一下拇指。夜行列车上是这样，今天上午检票之前也是这样。
> 他自己大概从来没有意识到。
@return

# ch2_d_shinonome2
@show shinonome[normal] C
shinonome: 晚上七点，准时开拍。谁也别给我掉链子。
@hide
@return

# ch2_d_sakura
@if ch2_d_sakura -> ch2_d_sakura2
@set ch2_d_sakura
@show sakura[normal] C
: 佐仓蹲在器材箱旁，正在把一盘盘录像带贴上标签。手上还是那双薄薄的乳胶手套。
sakura: ……七濑先生。
ritsu: 中午拍了空镜？
sakura: 嗯。调车场、保线车、保线小屋。雪里的旧东西，很上画。
ritsu: 今天不戴那副半指手套了？
sakura: ……冻手。
: 她没有抬头。标签纸的边，被她用指甲压得平平整整。
sakura: 七濑先生，你知道摄影师最怕什么吗？
ritsu: 什么？
sakura: 拍下了，却没看见。
sakura: 事后回放的时候才发现——那个人一直在哭，就在画面的角落里。可是拍的时候，你只顾着对焦。
: 她把最后一盘录像带放进箱子，扣上搭扣。
sakura: ……我去餐厅看看机位。
@hide
@return

# ch2_d_sakura2
@show sakura[normal] C
sakura: 机位定好了。长桌一端，三脚架。……能拍到每一个人。
@hide
@return

# ch2_d_monitors
: 监视器墙上的小屏幕都亮着雪花。最下面一台连着录放机，暂停在一个画面上：雪中的保线车，铁栅窗。
: 画面左上角的时间码：12:31:05。
@return

# ch2_d_printer
: 一台剧组从东京带来的旧激光打印机。出纸口还是温的，旁边放着一包拆开的复印纸。
@return

// ====================================================================
//  日常：候车室
// ====================================================================

# ch2_d_kiryu
@if ch2_d_kiryu -> ch2_d_kiryu2
@set ch2_d_kiryu
@show kiryu[normal] C
: 桐生坐在暖炉边的长椅上，终于点着了那支海灯。他朝刈谷的方向举了举烟，算是打过招呼。
kiryu: 名侦探。上午那场检票，打得漂亮。
ritsu: 你那期节目的解说词，写得也很漂亮吧。
kiryu[smile]: ……你没看过？
ritsu: 没有。
kiryu: 也好。
: 他吐出一口烟，看着烟在暖炉上方散开。
kiryu: 宵鸦岛之后，我被叫了三年「恶魔园丁的记者」。你知道那是什么滋味吗？
kiryu[dark]: 想洗掉一个故事，最快的办法，是讲一个更大的故事。
@hide
@return

# ch2_d_kiryu2
@show kiryu[normal] C
kiryu: 派对？我去。不去的话，东云要在台本上把我写成「缺席的解说员」。
@hide
@return

# ch2_d_aoi
@if ch2_d_aoi -> ch2_d_aoi2
@set ch2_d_aoi
@show aoi[normal] C
aoi: 律律～ 你看，现在同时在线的人，有这么多了。
: 她把屏幕转过来。实况帖的标题后面，Part 的数字又加了一。
aoi[sad]: ……宫下先生的事，我是不是不该念出来？
ritsu: 迟早会有人看见。
aoi: 嗯……
aoi[smile]: 晚上的派对，我要拍好多照片！雾笛卷、圣诞树、小夜姐的红围巾……这个好上镜！
@hide
@return

# ch2_d_aoi2
@show aoi[smile] C
aoi[smile]: 电池充满了，存储卡也清空了。今晚的照片，一张都不会漏～
@hide
@return

# ch2_d_kariya
@if ch2_d_kariya -> ch2_d_kariya2
@set ch2_d_kariya
@show kariya[normal] C
kariya: 律君。
kariya: 派对的事，我还是反对。可是东云先生不听，鹤见社长不在了，这里也没人能让他听。
kariya: 至少，今晚我会一直在餐厅里看着。
ritsu: 拜托了。
kariya: 嗯。
: 刈谷摘下毛线帽，掸了掸上面的雪，又戴上。
kariya: ……你父亲也是这样。案子一结，从来不说「辛苦了」，只说「拜托了」。
@hide
@return

# ch2_d_kariya2
@show kariya[normal] C
kariya: 别太累了，律君。今晚还长。
@hide
@return

# ch2_d_counter
: 木造的检票台，如今铺着一块白桌布，摆着茶壶、茶杯和一盘饼干。
: 台子右边，嵌着一个圆圆的黄铜按钮——发车铃。按钮的边缘被几十年的手指磨得发亮。
@return

# ch2_d_tree
: 圣诞树下摆着几只空礼物盒，是鹤见生前让人布置的。树顶的星星歪了，没有人去扶。
@return

# ch2_d_timetable
: 老时刻表板。最后一行写着「雾笛 23:40 着」——末班车。下面用红漆补了一行小字：「平成 17 年 12 月 25 日 废止」。
@return

// ====================================================================
//  日常：站长室、月台
// ====================================================================

# ch2_d_osawa
@if ch2_d_osawa -> ch2_d_osawa2
@set ch2_d_osawa
@bgm calm
@show osawa[normal] C
: 大泽坐在写字台前，面前摊着那本旧手账。他没有在写，只是看着。
osawa: ……七濑先生。
ritsu: 刚才的事——
osawa: 没什么。上了年纪，手不稳。
: 他合上手账，揣回怀里。
ritsu: 今晚派对，月台那边会亮灯吗？
osawa: 雨棚的彩灯，每天晚上十点由定时器点亮，一点熄灭。社长定的规矩。
osawa: 社长不在了，定时器还在走。……机器比人守规矩。
: 他朝墙边那台放送机看了一眼。十个卡槽，除了空着的七号，都插着卡带。定时器的小灯一闪一闪。
osawa: 那台放送机也是。到了时间，它就会响。谁也拦不住。
@hide
@return

# ch2_d_osawa2
@show osawa[normal] C
osawa: 晚上的派对，我会把一份蛋糕送去保线车。相马……也该吃一口他师父的雾笛卷。
@hide
@return

# ch2_d_broadcast
: 1978 年的卡带式放送机，十个卡槽。每个卡槽上贴着褪色的标签：「始发」「末班」「雪害」「延误」……
: 定时器的小灯在闪。有一个卡槽的时刻被设定过——可是表盘上的数字太小，又蒙着灰，看不清。
@return

# ch2_d_logbooks
: 一排站务日志，按年份排列。1997 年的那一本也在。律伸出手，又停住了。
: 现在不是时候。
@return

# ch2_d_tsuji
@if ch2_d_tsuji -> ch2_d_tsuji2
@set ch2_d_tsuji
@weather snow
@show tsuji[smile] C
: 辻站在雨棚下，两台相机挂在胸前，正对着雨棚梁上的一串串小灯泡比划。
tsuji[smile]: 七濑先生！您看，这些彩灯！
tsuji: 每天晚上十点，准时，「啪」的一下全亮。红的、绿的、金的，映在雪里，像一列停着的圣诞列车！
tsuji: 一点钟熄灭。我昨天数过了，一共三百一十二盏。
ritsu: 你一直数？
tsuji[surprise]: 铁道迷就是这样的人嘛。时刻、编号、盏数……数清楚了，心里才踏实。
tsuji[sad]: ……只是远端那里，雨棚到头了，一盏也没有。黑乎乎的。
@hide
@weather none
@return

# ch2_d_tsuji2
@show tsuji[smile] C
tsuji[smile]: 今晚十点，彩灯一亮，我一定要拍下来！
@hide
@return

# ch2_d_lights
: 雨棚的梁上，一串串没亮的小灯泡，挂满了薄薄的雪。电线顺着柱子爬下去，接进一只灰色的定时器盒子。
: 盒子上写着：「点灯 22:00　消灯 1:00」。
@return

# ch2_d_farend
: 月台远端，雨棚到了尽头。没有彩灯，只有一盏孤零零的月台灯，和一张积满雪的长椅。
: 柱子上的红色紧急停止按钮，被雪糊住了一半。
: 律站了一会儿，回去了。
@return

// ====================================================================
//  日常：小卖部、办公室、保线车、站前
// ====================================================================

# ch2_d_hamada
@if ch2_d_hamada -> ch2_d_hamada2
@set ch2_d_hamada
@show hamada[normal] C
hamada: 哎呀，侦探先生。买点什么？明信片、铁道饼干、雾笛站纪念章……废线前最后几天，都打八折哦。
hamada: 那个宫下……我就说嘛，一看就不是好人。阴沉沉的。
hamada[think]: 当年那个板子啊，把对面冰见家的店贴得一塌糊涂。
hamada: 店关了以后，冰见家的老太太病死了，女儿……听说后来不知道去哪儿了。
ritsu: 女儿？
hamada: 小丫头一个。当年还在柜台后面帮忙呢。现在嘛……
hamada[smile]: 唉，人家的事，不说了不说了。
: 浜田把老花镜往鼻梁上一推，低头数起了零钱。数得很快，像是要把什么数过去。
@hide
@return

# ch2_d_hamada2
@show hamada[smile] C
hamada[smile]: 派对的蛋糕？我当然吃！铃那丫头的手艺，可比她……可好着呢。
@hide
@return

# ch2_d_cases
: 器材箱上贴着剧组的标签：「三脚架」「照明」「VHS 素材 12/19～」。最上面一只箱子开着，里面码着一排贴好标签的录像带。
: 佐仓的字很小，很整齐。「12/20 转车台　阳台」「12/21 空镜　调车场」。
@return

# ch2_d_officekeys
: 办公室的钥匙挂板。客房、仓库、冷库、站长室……每一把都挂在写着名字的钩子上。
: 货物仓库有两把钥匙：一把挂在这里，另一把在剧组手上。
@return

# ch2_d_kioskwin
: 小卖部朝月台的小窗。从这里望出去，只看得见雨棚下的那一段月台。远端，被柱子挡住了。
: 浜田的圆凳，背对着这扇窗。
@return

# ch2_d_shelves
: 货架上摆着雾笛站的纪念章、铁道明信片，还有一排褪色的「雾笛卷」包装盒——空的，只是样品。
@return

# ch2_d_miyashita
@if ch2_d_miyashita -> ch2_d_miyashita2
@set ch2_d_miyashita
@show miyashita[normal] C
: 酒店办公室。宫下坐在那台老旧的电脑前，屏幕上开着好几个窗口。他听见门响，飞快地按了一下 Alt+Tab。
miyashita: ……侦探君。来抓我？
ritsu: 来看看。
miyashita: 看什么。看管理人的脸？截图发论坛？ｗ
miyashita: 我在查那个夜枭的帖子。发帖的 IP——当然，我现在不是在后台，看不到。
miyashita[angry]: 可是你知道吗，它发帖的时候是凌晨四点四十五。这间破酒店，四点四十五醒着的，能有几个？
: 他的手指在潜水表的表带上转来转去。
miyashita: ……算了。说了你也不懂。
@hide
@return

# ch2_d_miyashita2
@show miyashita[normal] C
miyashita: 派对？去啊。免费的蛋糕不吃白不吃ｗ
@hide
@return

# ch2_d_pc
: 酒店办公室的电脑。旁边是一台 ISDN 终端，绿灯亮着——半岛唯一一条还通着的线。
@return

# ch2_d_typewriter
: 一台旧英文打字机，罩着防尘布。布上的灰积得很厚，很久没人碰过了。
@return

# ch2_d_soma
@if ch2_d_soma -> ch2_d_soma2
@set ch2_d_soma
@bgm sad
@show soma[normal] C
: 保线车的铁栅窗后面，相马的大脸挤在栏杆之间。看见律，他咧嘴笑了，笑得有点勉强。
soma: 七濑老弟！来探监啊？
soma: 别板着脸嘛。这里有炉子，有毯子，比我年轻时住的员工宿舍还暖和。
soma[sad]: ……那孩子，一个人做得来雾笛卷吗？
ritsu: 她说做得来。小夜在帮她。
soma: 那就好。那就好。
soma: 雾笛卷啊，最难的是卷。卷的那一下，手不能犹豫。犹豫了，蛋糕就裂。
soma[sad]: 那孩子……什么都好，就是太爱犹豫。
: 他把一只手从栏杆间伸出来，接了一片雪，看它在掌心化掉。
soma: 老弟。帮我看着她点。
@hide
@return

# ch2_d_soma2
@show soma[normal] C
soma: 中午那个摄影的姑娘，在外面拍了好一阵。雪里扛着机器，也不嫌冷。
@hide
@return

# ch2_d_carstove
: 保线车外，烟囱冒着细细的烟。车厢的铁皮墙上结着一层白霜，铁栅窗里透出一点橘黄的火光。
@return

# ch2_d_shop
@bgm sad
: 站前广场对面，「冰见洋菓子」的招牌褪成了灰白色。卷帘门上的喷漆被人刷过，可是还看得出一个「杀」字的轮廓。
: 橱窗里，一只落灰的蛋糕模型，歪在玻璃后面。
: 律想起早上，铃端着托盘从这里经过时，低着头，脚步快了一点。
@return

# ch2_d_junction
: 电话接线箱的盖子上，还留着到站那晚被剪断的电线头，裹着一层冰。
@return

// ====================================================================
//  日常结束 → 自由时间 → 派对
// ====================================================================

# ch2_day_end
@bg patisserie
@bgm station
@caption 12月21日 17:30 甜点工房
: 傍晚五点半。烤炉里飘出蛋糕片的甜香。
: 六十厘米的蛋糕片铺在烘焙纸上，抹满了海盐焦糖奶油。铃深吸一口气，两只手托住烘焙纸的边。
@show rin[normal] C
rin: ……卷了。
: 一下。没有犹豫。
: 蛋糕片顺着她的手卷起来，一圈，两圈，严丝合缝。小夜在旁边轻轻地鼓掌。
@show sayo[smile] L
sayo[smile]: 漂亮～！
rin[smile]: 卷、卷上了！没有裂！
: 铃在雾笛卷上撒满糖粉，像下了一层雾。最后，她把一只白色的砂糖夜枭，轻轻立在了正中间。
rin: 东云先生说……要有夜枭。「主题」。
sayo[think]: ……好可爱的夜枭呢。
: 小夜这么说的时候，没有笑。
@hide
: 走廊里，东云一边往仓库走，一边对着对讲机大声喊佐仓：台本要改，蜡烛、砂糖夜枭的特写、辻的铁道小讲座，还有——
: 「把我导演工作的样子也拍进花絮！」
: 那声音大得整个工房都听得见。
@freetime 2
@goto ch2_party
`
  + String.raw`
// ====================================================================
//  19:00 圣诞派对
// ====================================================================

# ch2_party
@bg dining party
@weather none
@filter none
@bgm daily
@caption 12月21日 19:00 餐厅·圣诞派对
: 晚上七点。餐厅的水晶吊灯全亮了。
: 长桌铺上了白桌布，一排银烛台点着蜡烛。气球和彩带从吊灯上垂下来，钢琴上摆着一束冬青。
: 圣诞树下，鹤见的遗照用黑缎带围着，前面放着一只空盘子。
: 长桌一端，佐仓的摄像机架在三脚架上，红色的录制灯亮着。
@show shinonome[smile] C
shinonome[smile]: 好！各位，自然一点！就当摄像机不存在！
: 他左手攥着一只不锈钢保温杯，右手举着对讲机——对讲机的另一头，大概谁也没有。
shinonome: 我节食，别给我倒酒，别给我倒果汁。我喝自己的。
@hide
: 葵举着数码相机到处拍。辻和宫下隔着三个座位，谁也不看谁。浜田坐在离门最近的位置。
: 大泽站在墙边，没有坐。刈谷靠着窗，大衣也没脱。
: 小夜把红围巾重新围好，挨着律坐下。
@show aoi[smile] C
aoi[smile]: 小夜姐！红围巾配圣诞树，这个好上镜！看这边～
@show sayo[smile] L
sayo[smile]: 耶～
@hide
@show sayo[think] C
: 拍完照，小夜朝三脚架那边歪了歪头。
sayo: 真绪小姐，今天怎么戴乳胶手套？平时那副露手指的呢？
@show sakura[normal] R
sakura: ……冻手。
sayo[think]: 乳胶的……不是更冷吗？
: 佐仓没有回答。她把眼睛贴回取景器，转了一下对焦环。
@hide
@get ch2_gloves
> 冻手。
> 那双薄薄的乳胶手套，连指尖都包住了。

@bgm station
@caption 12月21日 19:14 餐厅
: 七点十四分。灯光暗下来一半。
: 铃推着小推车走进餐厅。推车上，是一条长长的、撒满糖粉的雾笛卷。六十厘米。正中间立着那只白色的砂糖夜枭。
: 有人吹了一声口哨。是辻。
@show rin[normal] C
rin: 那个……这是雾笛卷。海盐焦糖。
rin: 是……是冰——是以前的师傅的配方。相马师傅教我的。
rin: 今天，我一个人做的。
@show shinonome[smile] R
shinonome[smile]: 好！切！一边切一边说，「最后的雾笛卷」——
rin: 十四块。
shinonome: 啊？
rin: 车票是十四张。……所以，切十四块。
: 餐厅里静了一下。
: 铃拿起刀。佐仓的镜头推了过去。
@hide
@caption 12月21日 19:15 餐厅
: 一刀，一刀。刀落在案板上，声音很轻。
: 切到中间的时候，那只砂糖夜枭歪了一下，滚到旁边那一块上。
: 十四块排成一排。铃退后半步，把刀放进水盆，两只手背到了身后。
@show aoi[smile] C
aoi[smile]: 我来分！我来分！
: 葵和小夜走到蛋糕台前，从旁边那摞白盘子上拿盘子。
: 葵一边扭头对着佐仓的镜头比剪刀手，一边看也不看地铲起两块装盘，转身把一盘塞给了身后的东云。
aoi[surprise]: 啊——我这一块上，有夜枭！
aoi[smile]: 砂糖夜枭！这个好上镜！
@hide
: 小夜端着盘子，一盘一盘地分下去。桐生、浜田、辻、宫下、刈谷、大泽、律……
: 最后两块，铃用油纸包好一块，交给大泽。
@show osawa[normal] C
osawa: ……我送去保线车。
: 另一块，铃自己端着，走到圣诞树下，放在鹤见遗照前那只空盘子里。
: 她在遗照前站了一会儿。没有人看得清她的表情。
@hide
@caption 12月21日 19:18 餐厅
@show shinonome[normal] C
: 东云左手攥着保温杯，右手拿叉子，吃了一口，又吃了一口。
shinonome: 嗯。好吃。……节食。
: 他把盘子放回桌上。盘子里还剩大半块。
@hide
@show sayo[smile] C
sayo[smile]: ……好吃。
sayo: 铃酱，真的好吃。焦糖的苦，刚刚好。
@show rin[smile] R
rin[smile]: ……谢谢。
: 铃笑了。这一次，笑得一点也不用力。
@hide
> 好吃。
> 海盐的咸，焦糖的苦，奶油的甜。像雪一样化在嘴里。
> 所有人都吃了。连刈谷先生也吃了两块——他把浜田吃不下的那半块也吃了。

@bgm calm
@caption 12月21日 19:30 餐厅
@show shinonome[smile] C
shinonome[smile]: 好，下一个画面！关灯！
shinonome: 大家一起，吹蜡烛！
@hide
: 吊灯熄了。长桌上只剩一排烛火，映着每个人的脸。
: 「一、二、三——」
: 十几个人一起吹气。烛火一下子全灭了。
@se wind
: 黑暗。
: 很短的、几秒钟的黑暗。有人笑了一声，笑声在黑暗里显得很怪。
> 第二班车，蜡烛灭。
: 吊灯重新亮起来。小夜拿起火柴，把烛台一支一支地重新点上。
@show sakura[normal] C
: 佐仓离开三脚架，从脚边的摄像机包里拿出一叠订好的纸，走到东云身边。
sakura: 导演。修改版。
@show shinonome[angry] R
shinonome[angry]: 这么慢！十八点半就说印好了，现在才拿来？
sakura: ……装订机卡了。
shinonome: 算了算了。机位回去，拍我！花絮！
: 佐仓回到三脚架后，把镜头对准了东云。
@hide

@caption 12月21日 19:45 餐厅
@bgm daily
: 七点四十五分。东云开始「工作」了。
@show shinonome[normal] C
shinonome: 辻先生，铁道小讲座！站到钢琴边上！
: 他舔了一下右手拇指，翻过一页台本。
shinonome: 浜田阿姨，下一个是您，「一句话」，雾笛站的回忆——
: 舔拇指，翻页。
shinonome: 桐生前辈，这里的解说词再短一点……
: 舔拇指，翻页。
@hide
: 他一边指挥，一边翻，一边舔。佐仓的镜头跟着他的手，一动不动。
@show tsuji[smile] C
tsuji[smile]: 雾笛线，昭和七年开通！全长四十一公里！最后的蒸汽机车是 K12 型——
@hide
: 辻讲得满脸通红。浜田讲了一个大家都听过的故事。宫下被点名，只说了一句「免费的蛋糕不错」。
: 律一直看着东云。
: 他每翻一页，都要舔一下拇指。左手的保温杯，一次也没有放下。
@caption 12月21日 20:05 餐厅
@show shinonome[normal] C
shinonome: ……好，第八页，收尾。前辈，到您了。
: 他舔了舔拇指，把台本翻到最后一页。
@show kiryu[normal] R
kiryu: 「废线前最后的圣诞节。雾笛站的灯，还亮着——」
kiryu: 东云，这句你写的？太酸了。
shinonome[smile]: 酸才好！观众就爱——
@hide

// ====================================================================
//  20:10 发作 → 20:40 死亡
// ====================================================================

@bgm stop
@caption 12月21日 20:10 餐厅
@show shinonome[surprise] C
shinonome[surprise]: ……
: 东云的话停住了。
shinonome: ……热。怎么……这么热……
: 他的额头上一下子冒出了汗，一颗一颗，大得像雨点。他用手背去擦，手在抖。
@se heartbeat
@shake
: 他弯下腰，扶住桌子。台本从他手里滑下去，掉进了桌子底下。
@hide
@bgm horror
: 他吐了。
: 有人尖叫。是浜田。椅子倒了一片。
: 东云倒在地板上，四肢一阵一阵地抽搐。嘴角流着口水，喉咙里发出咯咯的声音。
@show kariya[shock] C
kariya[shock]: 让开！都让开！
kariya: 小夜小姐，帮我按住他的肩膀！侧过来，别让他呛着！
@show sayo[shock] L
sayo[shock]: 是！
@hide
: 刈谷跪在地上，扒开东云的眼睑看了一眼，脸色变了。
@show kariya[dark] C
kariya[dark]: 瞳孔……
kariya[dark]: 这是神经毒。
@hide
@get ch2_kariya
: 葵捂着嘴往后退，撞在钢琴上，「咚」的一声。辻抱着相机，脸色煞白。
: 佐仓的摄像机，红灯一直亮着。
: 律看了她一眼。她站在三脚架后面，眼睛没有离开取景器。
> 拍下了，却没看见——
> 她下午说的那句话，在这种时候浮了上来。
@caption 12月21日 20:25 餐厅
: 小夜一直在做心肺复苏。她的白手套上沾满了东西，她没有停。
@show sayo[shock] C
sayo[shock]: 东云先生！东云先生，听得见吗！
sayo: 一、二、三、四……
@hide
: 东云的抽搐慢慢停了。胸口的起伏，越来越浅。
@caption 12月21日 20:40 餐厅
@bgm stop
: 八点四十分。
@se heartbeat
: 刈谷把两根手指按在东云的脖子上，按了很久。
@show kariya[sad] C
kariya[sad]: ……小夜小姐。可以了。
@show sayo[sad] L
sayo[sad]: 再一下……再一下就……
kariya[sad]: 可以了。
@hide
: 小夜的手停在东云的胸口上。很久，才慢慢地收回来。
: 长桌上，一支烧到了底的蜡烛，火苗晃了晃，灭了。
: 一缕细细的白烟，升到吊灯底下，散开了。
@get ch2_body
> 蜡烛灭。
> 第二班车。

@bgm tension
@show hamada[shock] C
hamada[shock]: 蛋糕……
hamada[shock]: 是蛋糕！我们都吃了！我们都吃了那个蛋糕！
@hide
: 餐厅里一下子炸开了。有人冲向洗手间，有人把手指往喉咙里抠。
@show kariya[angry] C
kariya[angry]: 都冷静！
kariya: 有没有人头晕、恶心、出汗、手发抖？——有的举手！
@hide
: 没有人举手。
: 浜田摸着自己的额头，摸了半天，干的。辻掐着自己的手腕数脉搏，数完又数了一遍。
@show kariya[think] C
kariya[think]: ……东云先生倒下，是吃完蛋糕快一个小时以后。
kariya[think]: 我们吃的是同一条雾笛卷。到现在，只有他一个。
kariya: 谁也别碰桌上的东西。东云先生的随身物品，我来收。
: 刈谷从厨房要来一只纸箱，把掉在桌下的台本、保温杯、对讲机、棒球帽一样一样放进去，用胶带封好，签上自己的名字，放在了钢琴上。
@hide
@show rin[shock] C
: 铃一直站在蛋糕台后面。从东云倒下的那一刻起，她就没有动过。
: 两只手背在身后，攥得发白。
rin[shock]: ……毛巾。
rin[shock]: 我……我去拿干净的毛巾。
@hide
: 她跑出了餐厅。脚步声在走廊里越来越远。
: 律看了一眼大挂钟。二十点四十四分。
@wait 600
: 八分钟后，铃抱着一大叠白毛巾回来了。头发乱了，发夹歪在一边。
: 小夜接过毛巾，盖在东云的脸上。然后她握住了铃的手。
@show sayo[normal] C
sayo: 铃酱，手好冰。……我们去工房烧点热水，好不好？
@show rin[sad] R
rin[sad]: ……嗯。
@hide
: 二十点五十五分。小夜扶着铃，走出了餐厅。

// ====================================================================
//  21:00 夜枭广播（定时器）
// ====================================================================

@caption 12月21日 21:00 餐厅
@wait 800
@se owl
@bgm owl
: 墙上的广播喇叭，响起了那段旋律的最后两小节。然后是「叮——」。
owl: 各位／旅客。
owl: 本次／列车／即将／停车。
owl: 明天／十时，／请／在／候车室／检票。
owl: 请／注意／脚下。
@se chime
@bgm stop
: 喇叭沉默了。
: 餐厅里，没有一个人说话。
@show kiryu[dark] C
kiryu[dark]: ……准时啊。
kiryu: 九点整。它连我们今晚会死人，都算好了？
@hide
@show kariya[think] C
kariya[think]: 站长室的放送机，有定时器。……不需要有人在场。
@hide
> 定时器。
> 那么，它是什么时候设好的？
: 律站起来，穿过候车室，推开了甜点工房的门。
@bg patisserie
@bgm sad
@caption 12月21日 21:02 甜点工房
: 工房里，水壶在炉子上咕嘟咕嘟地响。
: 铃坐在小凳上，两只手捧着一只茶杯。茶杯在她手里抖，热水洒出来，烫红了手背。她好像没有感觉。
: 小夜蹲在她面前，用毛巾替她擦。
@show sayo[sad] C
sayo[sad]: 律君。广播……我们在这里听见了。
sayo: 九点的时候，铃酱一直在我旁边。她连水壶都拿不稳，是我灌的水。
@hide
@get ch2_sayo_alibi
@show rin[sad] C
rin[sad]: 七濑先生……
rin[sad]: 是我的蛋糕吗？
rin[sad]: 是我做的蛋糕……害死了他吗？
ritsu: 现在还不知道。
ritsu: 能知道的时候，我会第一个告诉你。
rin[sad]: ……
: 她低下头。发夹上的小火车，在灯下一闪一闪。
@hide

// ====================================================================
//  22:00 彩灯
// ====================================================================

@bg dining party
@bgm mystery
@caption 12月21日 21:30 餐厅
: 九点半。刈谷、律和辻用一块桌布裹好东云，抬进了站舍地下的冷库。
: 鹤见在那里，已经躺了一天。现在，又多了一个。
@show tsuji[sad] C
tsuji[sad]: ……我刚才还在给他讲 K12 呢。他说「讲得好，再激动一点」。
tsuji[sad]: 他就是这样的人。死之前，还在导演别人。
@hide
@caption 12月21日 22:00 餐厅
: 十点整。
: 餐厅拱形大窗的外面，「啪」的一下，亮了。
: 月台雨棚的梁上，三百一十二盏彩灯同时亮起。红的、绿的、金的，映在雪里，映在窗玻璃上，映在每一个人的脸上。
: 定时器。和每天晚上一样。
@show tsuji[sad] C
tsuji[sad]: ……十点了。
: 辻举起相机，按了一下快门，又慢慢放下。
tsuji[sad]: 今晚，就不拍了吧。
@hide
> 社长定的规矩，机器还在守。
> 有人死了，彩灯也照样会亮。广播也照样会响。

@bg waiting_room
@bgm sad
@caption 12月21日 23:10 候车室
: 深夜十一点。谁也不想回房间，大家都缩在候车室的暖炉边。
: 葵的笔记本电脑开着。她没有念，可是屏幕朝着众人，谁都看得见。
@forum on 【雾笛站】夜枭审判【実況】Part7
@post 名無しの乗客 ID:v3NnQe7T|导演死了？？？？
@post 名無しの乗客 ID:Pq1zWk5L|蛋糕里下毒确定ｗ 甜点师呢？还有一个甜点师吧
@post 名無しの乗客 ID:sR8mDf2Y|昨天关进去的是甜点主厨 今天的是见习 甜点组全灭ｗｗｗ
@post 名無しの乗客 ID:v3NnQe7T|圣诞蛋糕毒杀 这标题明天能上所有早间节目
@post 名無しの乗客 ID:gT4kBc0X|冷静点 所有人都吃了蛋糕 只死了一个
@post 名無しの乗客 ID:Pq1zWk5L|>>gT4kBc0X 那就是只往一块里下了ｗ 你是侦探吗
@show aoi[sad] C
aoi[sad]: ……对不起。我、我关掉吧。
ritsu: 开着吧。
ritsu: 他们在看。我们也得知道，他们在看什么。
@hide
@forum off
: 暖炉的火噼啪地响。
: 桐生坐在最远的那张长椅上，烟夹在手指间，烧出了长长的一截烟灰，他也没弹。
: 他在看铃。
: 铃靠在小夜的肩上，已经睡着了。浅栗色的短发上，那枚小小的列车发夹歪着。
: 桐生盯着那枚发夹，看了很久，很久。
@show kiryu[think] C
kiryu[think]: ……
@hide
> 桐生的那个眼神，像是在一盘很旧的录像带里，找一张脸。
@bg waiting_room
@bgm calm
@caption 12月22日 0:20 候车室
: 零点二十分。人一个一个回了房间。暖炉边只剩下律和小夜，还有靠在小夜肩上睡着的铃。
: 小夜把自己的红围巾解下来，轻轻盖在铃的膝盖上。
@show sayo[normal] C
sayo: ……律君。
sayo: 东云先生倒下的时候，我在按他的胸口。按了三十分钟。
sayo[sad]: 宵鸦岛的时候，我什么都不会。只会在旁边看着。所以后来去学了急救。
sayo[sad]: 学会了，还是一样。
ritsu: 不一样。你按了三十分钟。
sayo: ……嗯。
: 她低头看着铃。铃睡得很浅，眉头一直皱着，嘴唇动了动，像是在说梦话。
sayo: 她刚才问我，「是我的蛋糕害死了他吗」。
sayo: 问了好几遍。好像……这种事，她以前就想过很多遍似的。
sayo[think]: 一个十八岁的女孩子，为什么会那么快就觉得「是我的错」呢。
ritsu: ……
sayo[smile]: 呐，律君。明天，帮她。
sayo: 我知道你本来就会帮的。我只是想说出来～
ritsu: 嗯。
: 铃在梦里哼了一声。很短的一声，是那段旋律的第一个音。
@hide

@bg guest_room
@bgm calm
@caption 12月22日 1:20 客房
: 凌晨一点二十分。窗外的彩灯熄了。雪停了，月台上一片黑。
: 律坐在床沿，从大衣的内袋里拿出那张明信片。
: 「律：今年圣诞节，我给你带北海道的蛋糕回去。二十六日见。别熬夜。——父」
> 蛋糕。
> 父亲说要给我带蛋糕回来。他没有回来。
> 八年后，在同一座车站，一个人吃了蛋糕，然后死了。
> ……不。不对。
> 他是吃完蛋糕快一个小时以后才倒下的。那一个小时里，他做了什么？
: 律合上眼睛。脑子里，是东云的右手。舔一下，翻一页。舔一下，翻一页。
: 他没有睡。
@goto ch2_morning
`
  + String.raw`
// ====================================================================
//  12/22 清晨 → 搜查
// ====================================================================

# ch2_morning
@bg waiting_room
@filter none
@weather none
@bgm investigate
@caption 12月22日 7:00 候车室
: 早上七点。天还没有全亮，窗外是一片青灰色。
: 检票台上已经摆好了茶壶和一盘烤得金黄的吐司。铃站在台子后面，眼睛下面有一圈青。
@show rin[sad] C
rin[sad]: ……早。请、请喝茶。
@hide
@show kariya[normal] C
kariya: 律君。十点检票之前，我们还有三个钟头。
kariya: 我昨晚想了一夜。所有人都吃了蛋糕，可是只有他一个人倒下。……要么是有人在他那一块里下了毒，要么，毒根本就不在蛋糕里。
ritsu: 我也是这么想的。
kariya: 遗体在冷库，我早上又看过一次。有一件事，你应该知道。
kariya: 他右手拇指的指腹，有一点发黄。凑近闻，有烟草味。
@show kiryu[think] R
kiryu[think]: 烟草味？东云不抽烟。他说烟熏坏器材，连我都不许在他的仓库里抽。
@hide
@update ch2_body 20:10 突然大汗、流口水、呕吐、手脚抽搐，20:40 呼吸停止。身上没有任何外伤。右手拇指的指腹有一点发黄，凑近闻有烟草味——东云不抽烟（桐生）。
> 右手拇指。
> 舔一下，翻一页。
@show kariya[normal] C
kariya: 搜查吧。站里所有的地方，你想看哪里，我陪你看。
@hide
@checkpoint
@explore ch2_inv

// ====================================================================
//  搜查：餐厅
// ====================================================================

# ch2_i_kariya
@if ch2_i_kariya_done -> ch2_i_kariya2
@set ch2_i_kariya_done
@show kariya[normal] C
kariya: 这间餐厅，昨晚十点以后我锁上了。钥匙一直在我身上。
kariya: 桌上的东西，都和昨晚一样。纸箱的胶带上有我的签名——你看，没人动过。
kariya[think]: 毒的事……我在港川署干了十几年，见过农药自杀的老人。东云先生的样子，很像。
kariya: 站里能找到的那种东西，我第一个想到的，是保线小屋那罐旧杀虫剂。
@hide
@return

# ch2_i_kariya2
@show kariya[normal] C
kariya: 想看纸箱里的东西，就打开吧。我在场就行。
@hide
@return

# ch2_i_seat
: 东云的座位。白桌布上溅着几点咖啡渍，椅子倒在一边。
: 他的盘子还在原处。盘子里剩着大半块雾笛卷，切面上的奶油已经干了，糖粉塌成一层薄壳。叉子搁在盘边，叉尖上只沾着一点点奶油。
: 律弯下腰，凑近闻了闻。焦糖、海盐、奶油。没有别的味道。
@get ch2_cake
: 盘子旁边，是那只不锈钢保温杯——昨晚刈谷把它装进纸箱之前，律记下了它的样子；现在刈谷把它拿出来，放回了原位。
@show kariya[normal] C
kariya: 他自己带来的。无糖黑咖啡。昨晚我看了一整晚——这只杯子，一直攥在他左手里。
: 律拧开杯盖。剩下的咖啡已经凉透了，除了咖啡，什么味道也没有。
@hide
@get ch2_thermos
@return

# ch2_i_cakestand
: 蛋糕台上，切蛋糕的案板和刀都还在。案板上排着十四道刀痕。刀泡在旁边的水盆里。
: 那摞白盘子，少了十三只。剩下的一只，最底下那只，干干净净。
> 葵从这摞盘子里随手拿，小夜从这摞盘子里随手拿。
> 盘子是谁拿的，蛋糕是哪一块，都是那几秒钟里随手定下来的。
@return

# ch2_i_box
@if has:ch2_script -> ch2_i_box2
: 钢琴上的纸箱。封口的胶带上，是刈谷的签名，没有被撕开的痕迹。
@show kariya[normal] C
kariya: 我来开。
@hide
: 刈谷撕开胶带。对讲机、棒球帽，还有一叠订好的纸。
: 「派对环节修改版」。8 页，左上角一枚订书钉。
: 律戴上手套，一页一页地翻开。
: 第 1 页，封面。第 2 页，人员表。纸角平整洁白。
: 第 3 页。右下角——发皱了。微微发黄，像被水泡过又晾干的纸。
: 第 4 页，第 5 页……一直到第 8 页。每一页的右下角，都是一样的。
: 律把纸角凑近鼻子。
: 很淡的，烟草的味道。
@get ch2_script
@show kariya[shock] C
kariya[shock]: ……烟草味。和他的拇指一样。
@hide
> 只有右下角。只有第 3 页到第 8 页。
> 舔一下，捏住右下角，翻过去。
@return

# ch2_i_box2
: 纸箱里的台本，律已经看过了。第 3～8 页的右下角，发皱、发黄、有烟草味。
@return

# ch2_i_tree
: 圣诞树下，鹤见的遗照前，那块雾笛卷还摆在盘子里。一夜过去，糖粉塌了，奶油干了。
: 旁边，有人放了一小杯热茶。茶早就凉了。
@return

# ch2_i_window
: 拱形大窗外，月台雨棚的彩灯没有亮——白天定时器不走。
: 梁上一串一串的小灯泡，挂着昨夜新落的雪。
@return

// ====================================================================
//  搜查：货物仓库
// ====================================================================

# ch2_i_sakura
@if ch2_i_sakura_done -> ch2_i_sakura2
@set ch2_i_sakura_done
@bgm mystery
@show sakura[normal] C
: 佐仓坐在编辑台前，正在倒带。今天她戴回了那副露出指尖的半指手套。
sakura: ……七濑先生。录像带，我准备好了。昨晚派对的，还有我中午拍的空镜。
sakura: 检票的时候，大概会用得到。
ritsu: 修改版台本，是你印的？
sakura: 嗯。导演 17:30 在这里口述改稿，我在旁边记。第 3 页起整个重写了——蜡烛、砂糖夜枭的特写、辻先生的讲座、导演的花絮。前两页没动。
sakura: 18:30 我在这里重新打印、装订。19:40 递给他。
ritsu: 手套换回来了。
sakura: ……今天不冷。
@hide
@get ch2_sakura
@return

# ch2_i_sakura2
@show sakura[normal] C
sakura: 录放机里的带子，你随便看。
@hide
@return

# ch2_i_decks
@if has:ch2_partytape -> ch2_i_decks2
: 两台便携 VHS 录放机，连着监视器。佐仓已经把带子放好了。
@se vhs
: 第一盘：派对。
: 切蛋糕、葵和小夜分盘子、砂糖夜枭滚到葵的那一块上、东云吃了两口、熄灯吹蜡烛。
: 19:47，东云的近景。他举着对讲机指挥辻，舔一下右手拇指，翻过一页台本。
: 19:51，舔一下，翻一页。19:55，舔一下，翻一页。佐仓的镜头一直推得很近，连他拇指上的纹路都看得清。
: 20:10，画面猛地一晃。
@get ch2_partytape
@se vhs
: 第二盘：中午的空镜。雪中的保线车、扇形车库的门、转车台。
: 然后是保线小屋。时间码 12:20:14。镜头扫过架子：道钉、马灯、一罐画着骷髅的旧铁罐。
: 罐子端端正正地坐在它自己的灰印里。罐口积着一圈厚厚的灰。
@get ch2_noontape
> 12:20，罐子还没有人碰过。
@return

# ch2_i_decks2
: 两盘带子都看过了。派对的录像，和 12:20 的保线小屋。
@return

# ch2_i_printer
: 剧组的旧激光打印机。出纸托盘上还剩几张白纸。
: 律抽出一张，摸了摸纸角——平整、干燥、洁白。和修改版台本是同一种纸。
@return

# ch2_i_trash
@if has:ch2_misprint -> ch2_i_trash2
: 打印机旁的废纸篓。几团揉皱的纸，还有一张没揉的。
: 律把它展开。「派对环节修改版　3」——印歪了一截，一行字斜着冲出了纸边。卡纸了。
: 律看了看它的右下角。平整，洁白，什么味道也没有。
@get ch2_misprint
> 刚从打印机里出来的第 3 页，纸角是干净的。
> 那么，东云手里那份的第 3 页——是印好以后，才变成那个样子的。
@return

# ch2_i_trash2
: 废纸篓里剩下的，都是没用的草稿。
@return

# ch2_i_kit
@if has:ch2_brush -> ch2_i_kit2
: 三脚架旁边，是佐仓的摄像机包。侧袋里插着一只皮套——镜头清洁套装。
@show sakura[normal] C
sakura: ……看吧。
@hide
: 皮套里有一只吹气球、一支软毛刷。旁边还有一个细长的插槽，空着。
ritsu: 这里原本插着什么？
@show sakura[normal] C
sakura: 滴管。装镜头清洁液的。前几天摔碎了。
@hide
: 律抽出那支软毛刷。毛尖不是白的，有一点发黄。
: 他把它凑近鼻子。
: 很淡。很淡的烟草味。
@get ch2_brush
@show sakura[normal] C
sakura: 是镜头油。用了三年的刷子，谁的都会黄。
@hide
@return

# ch2_i_kit2
: 镜头清洁套装：吹气球、毛尖发黄的软毛刷，和一个空着的插槽。
@return

# ch2_i_editdesk
: 编辑台上摊着东云的手写笔记，字迹潦草：「蜡烛！」「砂糖夜枭 特写」「辻 K12 讲座 3 分」「我也拍 花絮」。
: 最后一行，被红笔圈了好几圈：「最后的雾笛卷＝最好的画」。
@return

// ====================================================================
//  搜查：保线小屋
// ====================================================================

# ch2_i_can
@if has:ch2_can -> ch2_i_can2
: 保线小屋里很冷，比外面好不了多少。工具墙上挂着道钉锤、撬棍，墙角一排旧马灯。
: 架子上，那罐画着骷髅的旧铁罐还在。
: 可是，和录像里不一样了。
: 罐子不在它自己的灰印里——比灰印往右挪了两指宽。罐口一圈的灰，被擦掉了，露出发暗的铁皮。
@get ch2_can
> 12:20，罐子还在原处，罐口满是灰。
> 那之后，有人动过它。
@return

# ch2_i_can2
: 罐口的灰被擦掉了一圈。罐子挪动过。
@return

# ch2_i_floor
@if has:ch2_footprints -> ch2_i_floor2
: 地板上积着一层薄灰。门口被踩得乱七八糟——是律和刈谷刚才进来时的脚印。
: 可是再往里，从门口到架子前，有一行旧一点的鞋印。去一趟，回一趟。
: 粗齿的工装靴底纹。尺码不大。
: 律和刈谷穿的都是平底的皮靴。
@get ch2_footprints
@return

# ch2_i_floor2
: 门口到架子前，一行粗齿的工装靴鞋印，去一趟，回一趟。
@return

# ch2_i_hutdoor
: 小屋的门没有锁，只有一根木插销。大泽说过，这里几十年都不上锁——谁会来偷道钉呢。
@return

# ch2_i_lanterns
: 一排旧马灯，玻璃罩上蒙着灰。最边上那一盏的玻璃上，有一个小小的、圆圆的指印。
: 是很久以前的——灰已经把它盖住了一半。
@return

// ====================================================================
//  搜查：甜点工房
// ====================================================================

# ch2_i_rin
@if has:ch2_dropper -> ch2_i_rin2
@bgm sad
@show rin[sad] C
: 铃在水槽前洗盘子。洗过的盘子已经很干净了，她还在洗。
rin[sad]: ……七濑先生。
rin[sad]: 浜田阿姨今天早上说……说她看见我往奶油里点了什么东西。说那是毒瓶。
: 她从围裙口袋里掏出一只棕色的小滴瓶，放在大理石台上。
rin: 这个。香草精。打奶油的时候点两滴……
@show sayo[normal] L
sayo: 我闻闻。
: 小夜拿起瓶子，拧开，闻了一下。然后，在律来得及开口之前，往指尖上点了一滴，舔了。
ritsu: 小夜。
sayo[smile]: 香草精～ 而且是好的那种，不是香精。甜甜的，有一点点酒味。
sayo: 律君，别那么看我嘛。我的舌头，可比你的鼻子灵多了。
@hide
@get ch2_dropper
@show rin[sad] C
rin[sad]: ……谢谢你，小夜姐。
@hide
@return

# ch2_i_rin2
@show rin[sad] C
rin[sad]: 剩下的雾笛卷……我切边的时候留下的那两截，还在冷藏柜里。
rin[sad]: 不知道该怎么办。扔掉……好像不对。
@hide
@return

# ch2_i_sayo
@if ch2_i_sayo_done -> ch2_i_sayo2
@set ch2_i_sayo_done
@show sayo[normal] C
sayo: 律君。昨晚，我一直陪着铃酱。九点的广播，我们是在这里听见的。
sayo: 她一直在发抖。……蛋糕的事，她比谁都怕。
sayo[think]: 还有啊——佐仓小姐的手套。
sayo: 今天早上我看见她了，戴回了那副露手指的。昨天说「冻手」，今天就不冻了？
@hide
@return

# ch2_i_sayo2
@show sayo[smile] C
sayo[smile]: 检票的时候，我坐律君旁边～
@hide
@return

# ch2_i_marble
: 大理石台上，昨天那叠名牌卡还在。「雾笛卷　海盐焦糖」——雨字头的两道短横。
@return

# ch2_i_sink
: 水槽里泡着昨晚的锅和盆。沥水架上倒扣着一排洗干净的打蛋盆。
@return

// ====================================================================
//  搜查：候车室
// ====================================================================

# ch2_i_kiryu
@if has:ch2_kiryu_script -> ch2_i_kiryu2
@show kiryu[normal] C
kiryu: 名侦探，早。……台本？我这里有一份。
: 他从皮夹克的内袋里抽出一卷纸，展开。卷得太久，纸往里弯着。
kiryu: 原版。昨天下午四点东云塞给我的那份。修改版他没给我——我只是个解说员，「到时候念就行」。
: 律接过来。6 页。东云昨天当着他的面，舔着拇指一页一页翻过的那一份。
: 纸角平整洁白。没有发黄，也没有烟草味。
@get ch2_kiryu_script
kiryu[think]: ……怎么，这份有问题？
ritsu: 正因为没问题。
@hide
@return

# ch2_i_kiryu2
@show kiryu[think] C
kiryu[think]: 那个女孩……
kiryu: 没什么。检票的时候再说。
@hide
@return

# ch2_i_hamada
@if ch2_i_hamada_done -> ch2_i_hamada2
@set ch2_i_hamada_done
@show hamada[angry] C
hamada[angry]: 侦探先生！我可是看见了！那丫头往奶油里点了东西！一个小瓶子！
hamada: 你们不信就算了。检票的时候，我要说！
hamada[shock]: 我、我也吃了那个蛋糕啊……我还有孙子……
@hide
@return

# ch2_i_hamada2
@show hamada[think] C
hamada[think]: 冰见家的……不，没什么。
@hide
@return

# ch2_i_aoi
@if ch2_i_aoi_done -> ch2_i_aoi2
@set ch2_i_aoi_done
@show aoi[sad] C
aoi[sad]: 律律……实况帖从昨晚到现在，涨了快两千楼。
aoi: 全是在说蛋糕，说铃酱……
aoi[think]: 啊，还有一个好奇怪的。凌晨四点多，有人把料理板的帖子贴过来了，问蛋白霜消泡怎么办……大家都在笑。
aoi: 然后四点四十七，夜枭又发帖了。
@hide
@return

# ch2_i_aoi2
@show aoi[normal] C
aoi: 检票的时候，我还是把屏幕转过来吧。……他们在看。
@hide
@return

# ch2_i_miyashita
@if ch2_i_miyashita_done -> ch2_i_miyashita2
@set ch2_i_miyashita_done
@show miyashita[smile] C
miyashita[smile]: 侦探君，早。网上已经判完了哦——「圣诞蛋糕毒杀事件，犯人甜点师」。
miyashita: 你检你的票，他们投他们的票ｗ
@hide
@return

# ch2_i_miyashita2
@show miyashita[normal] C
miyashita: ……我昨晚也吃了那个蛋糕。没死。所以呢？
@hide
@return

# ch2_i_counter
: 检票台上的茶壶冒着热气。台子右边的黄铜按钮，被白桌布遮住了一半。
@return

// ====================================================================
//  搜查：站长室、保线车
// ====================================================================

# ch2_i_osawa
@if has:ch2_osawa -> ch2_i_osawa2
@show osawa[normal] C
osawa: ……保线小屋的那罐东西。
osawa: 我说过的。别碰，那东西能毒死一头熊。
osawa: 那是线路上还有人除虫的年代剩下来的。几十年了，没人碰过。我每次进去，都绕着那个架子走。
ritsu: 小屋锁门吗？
osawa: 不锁。只有一根插销。……是我的疏忽。
@hide
@get ch2_osawa
@return

# ch2_i_osawa2
@show osawa[normal] C
osawa: 检票，十点。我会在。
@hide
@return

# ch2_i_broadcast
: 放送机。十个卡槽里，有一盘卡带的位置不一样——像是最近被换过。定时器的表盘，昨晚 21:00 的那一格已经走过去了。
: 定时器不需要有人站在旁边。设好了，到时候就会响。
@return

# ch2_i_soma
@if has:ch2_soma -> ch2_i_soma2
@show soma[normal] C
soma: 七濑老弟！昨晚的蛋糕，大泽给我送来了。……好吃。那孩子，真的卷上了。
soma[sad]: 可是……听说导演死了？说是蛋糕？
soma[angry]: 胡扯！那孩子的蛋糕，我吃了，我好好的！
ritsu: 昨天中午，你在这里看得见保线小屋吗？
soma: 看得见。这扇窗正对着它。我一个人关着，除了看雪，就是看那间破小屋。
soma: 十二点一刻左右到一点多，摄影的那个姑娘，在那边进进出出拍了好一阵。
soma: 最后一趟进去得最久。出来的时候没扛机器，两只手插在兜里。
soma: 中午别的人？没有。一个都没有。
@hide
@get ch2_soma
@show soma[sad] C
soma[sad]: ……老弟。
soma[sad]: 不管别人说什么——别伤害那孩子。
@hide
@return

# ch2_i_soma2
@show soma[sad] C
soma[sad]: 那孩子……今天早上还给我送了吐司。
@hide
@return

# ch2_i_carwindow
: 保线车的铁栅窗。从这里望出去，保线小屋的门正好在正前方，二十步远。
@return

// ====================================================================
//  搜查结束
// ====================================================================

# ch2_inv_end
@bg platform
@weather snow
@bgm mystery
@caption 12月22日 9:50 月台
: 九点五十分。律一个人站在雨棚下。
: 雪又开始下了。梁上的彩灯，一盏也没亮。
> 先把能确定的事排出来。
> 所有人都吃了蛋糕，只有东云倒下。他只吃了两口，剩下的大半块里，只有焦糖和海盐的味道。
> 他喝的，是自己的保温杯。
> 他的右手拇指发黄，有烟草味。他的台本，第 3 页到第 8 页的右下角，发黄，有烟草味。
> 保线小屋的罐子，在 12:20 之后被人动过。
> 舆论已经判完了。「圣诞蛋糕毒杀事件，犯人甜点师」。
> 甜甜的蛋糕，苦苦的心。
> 苦的究竟是什么？
@goto ch2_trial
`
  + String.raw`
// ====================================================================
//  检票（12/22 10:00 候车室）
// ====================================================================

# ch2_trial
@bg waiting_room
@trial on
@filter none
@weather none
@bgm trial
@caption 12月22日 10:00 候车室
: 十点整。候车室的大挂钟敲响了。
@se owl
owl: 各位／旅客。
owl: 十时。／请／在／候车室／检票。
@se chime
: 长椅排成一个半圆。暖炉烧得很旺，可是没有人觉得暖和。
: 检票台后面，铃在倒茶。一杯，一杯。她的手很稳，稳得不像她。
: 葵把笔记本电脑放在矮桌上，屏幕朝向所有人。
@forum on 【雾笛站】夜枭审判【実況】Part8
@post 名無しの乗客 ID:Lm5tXa2V|来了来了 第二次检票
@post 名無しの乗客 ID:e8RcJh3N|圣诞蛋糕毒杀事件ｗ 甜点师一票
@post 名無しの乗客 ID:Bw0yUq6P|甜点师一票
@post 名無しの乗客 ID:Lm5tXa2V|骗子侦探这次又要怎么洗
: ——检票须知。讨论，投票，指认凶手。检票正确，凶手被关进保线车；检票错误，被指认者的车票将在黎明六点被贴出。
: 律的约定还在：只要在检票中证明真凶，谁的车票都不许贴出去。
kariya: ……那么，开始吧。我来主持，各位没有意见吧。
kariya: 东云隼人先生，昨晚 20:10 发作，20:40 死亡。大汗、流涎、呕吐、抽搐。瞳孔的样子，是神经毒。
kariya: 站里能找到的，最像的东西，是保线小屋那罐旧杀虫剂。
osawa: ……那东西，能毒死一头熊。到站那天，我当着大家的面说过。
osawa: 小屋不上锁。谁都进得去。
hamada[angry]: 那还用说吗！毒就在蛋糕里！
hamada: 蛋糕是那丫头一个人做的，那丫头一个人切的！
miyashita[smile]: 实况帖那边也是全票通过ｗ「犯人甜点师」。
tsuji[sad]: 可是……我们都吃了那个蛋糕啊。
hamada[angry]: 那就是她只在一块里下了毒！
: 检票台后面，铃握着茶壶的手，停了一下。
kiryu: ……我有件事，要先说。
: 桐生把烟从嘴边拿下来。他没有点。
kiryu: 动机。你们都在找动机吧。
kiryu: 2000 年 1 月，「真相追击」特别篇。《少年侦探之父的最后一夜》。解说，我。导演——东云隼人。
: 律的肩膀，僵了一下。
kiryu: 那一期，我们拍过站前那家店。冰见洋果子店。「推人下月台的站员」的家。
kiryu: 柜台后面，有一个小女孩。扎着短短的头发，发夹是一只铁皮的小火车。
kiryu[dark]: 我昨晚盯着那枚发夹看了一夜。……没错。
kiryu: 早濑铃小姐。你是冰见家的女儿吧。
@bgm stop
: 候车室里，一下子没有了声音。
: 只有暖炉里的火，噼啪地响了一声。
osawa[sad]: ……是的。
osawa[sad]: 她是周作师傅的女儿。我看着她长大的。
rin[sad]: ……
rin: ……是的。
rin: 我叫冰见铃。早濑……是我妈妈的旧姓。
rin[sad]: 雾笛站的冰见家的女儿，没有人会雇的。所以……
@bgm tension
@post 名無しの乗客 ID:e8RcJh3N|！！！！！
@post 名無しの乗客 ID:Q4dWsZ9m|冰见家的女儿？？推人站员的妹妹？？
@post 名無しの乗客 ID:Bw0yUq6P|动机来了ｗｗｗｗ 导演就是拍她家的那个导演
@post 名無しの乗客 ID:Lm5tXa2V|复仇的甜点师 剧本都写好了
@post 名無しの乗客 ID:k1NeGy7R|一家都是杀人犯ｗ
hamada[shock]: 冰见……冰见家的丫头……我、我就说怎么看着眼熟！
miyashita[smile]: 哥哥推人下月台，妹妹在蛋糕里下毒。这家人ｗ
kariya[think]: ……冰见铃小姐。你一直隐瞒身份，在这里工作？
rin[sad]: ……对不起。
: 她在道歉。她甚至不知道自己在为什么道歉。
> 冰见。
> 那个写信给我的人，署名是「冰见朔」。
> ……现在不是想那个的时候。
hamada[angry]: 我还看见了！昨天那丫头往奶油里点了好几滴什么东西！从一个小瓶子里！
hamada[angry]: 那就是毒瓶！
> 小瓶子。
> 在甜点工房里，有人亲自确认过那瓶子里装的是什么。
@game ch2_g1
@bgm debate
@shout ritsu 不对！
ritsu: 浜田女士。那只小瓶子，今天早上就摆在甜点工房的大理石台上。
ritsu: 小夜闻过。然后——尝过。
sayo[smile]: 嗯，舔了一下～ 香草精。好的那种，有一点点酒味。
sayo: 我现在好好地坐在这里哦。
hamada[shock]: 舔、舔了……
kariya: ……这位小姐的胆子，比我们警察还大。
ritsu: 打奶油的时候点两滴香草精。甜点工房里，这是最普通不过的事。
@post 名無しの乗客 ID:Q4dWsZ9m|舔了ｗｗｗ判官女舔了ｗｗｗ
@post 名無しの乗客 ID:Bw0yUq6P|瓶子不是 那也可能是别的办法
@post 名無しの乗客 ID:e8RcJh3N|蛋糕是她切的 她想给谁哪块就给谁哪块
miyashita: 瓶子是香草精，那又怎样？毒可以藏在别的地方。
miyashita[smile]: 蛋糕是她切的。哪一块有毒，她心里清楚，再「顺手」递给导演就行了嘛。
tsuji: 可是……昨晚，蛋糕好像不是她分的……
hamada[angry]: 谁记得那么清楚！
ritsu: 有一样东西记得。
ritsu: 佐仓小姐的摄像机。从 19:00 起，红灯一直亮着。
sakura: ……带子在这里。
: 佐仓把一盘录像带插进剧组的便携录放机。葵把监视器转向众人。
> 东云手里那一盘，是怎么到他手里的？
> 一帧一帧地看。
@game ch2_g2
@bgm truth
@shout ritsu 就是这一帧！
ritsu: 19:16:48。
ritsu: 葵小姐扭着头对镜头比剪刀手，看也不看，从排好的蛋糕里铲起两块，转身把其中一盘塞给了东云先生。
ritsu: 这时候，铃站在台子后面，离东云先生两米远。刀已经放进水盆里了，两只手背在身后。
aoi[shock]: ……我、我是随手拿的……我根本没看……
ritsu: 葵小姐自己都不知道，自己会把哪一块给谁。铃更不可能知道。
ritsu: 还有，砂糖夜枭滚到了葵小姐那一块上——如果真有一块「特别的蛋糕」，连蛋糕上的装饰都不听她的话。
ritsu: 14 块蛋糕。在场的 12 个人，还有保线车里的相马先生，都吃了。没有一个人有任何不适。
ritsu: 东云先生只吃了两口。剩下的大半块还在盘子上——我闻过。只有焦糖和海盐的味道。
@post 名無しの乗客 ID:Lm5tXa2V|……随机的？
@post 名無しの乗客 ID:g2HvPn8E|剪刀手妹妹随手给的ｗ这下尴尬了
@post 名無しの乗客 ID:e8RcJh3N|那就是叉子 盘子 总之是她碰过的东西
hamada[think]: 那、那叉子呢……盘子呢……
ritsu: 盘子是从同一摞里随手拿的，叉子插在同一只杯子里，谁拿到哪一把，都是那几秒钟里定下来的。
miyashita: 那就是饮料。她不是一直在倒茶吗？
ritsu: 东云先生喝的，是他自己带来的保温杯。
ritsu: 「我节食，别给我倒酒，别给我倒果汁。我喝自己的。」——他一进门就这么说。
ritsu: 录像里的每一帧，那只保温杯都攥在他的左手里。指挥的时候，翻台本的时候，一次都没有放下。
kariya: ……确实。我也看了一整晚。杯子里剩下的咖啡，我早上闻过，没有异味。
@bgm tension
: 候车室里静了一会儿。
: 可是那种安静，不是被说服的安静。是还没想好下一句该说什么的安静。
@post 名無しの乗客 ID:k1NeGy7R|所以呢？毒总是有人下的吧
@post 名無しの乗客 ID:Q4dWsZ9m|方法不知道而已 动机摆在那里
@post 名無しの乗客 ID:Bw0yUq6P|冰见家的女儿 一票
@post 名無しの乗客 ID:e8RcJh3N|冰见家的女儿 一票
@post 名無しの乗客 ID:Lm5tXa2V|冰见家的女儿 一票
hamada[angry]: 你说的那些我听不懂！我只知道，死的是拍她家的导演，蛋糕是她做的！
miyashita: 侦探君只是证明了「我们不知道怎么下的毒」。不等于「她没下」ｗ
tsuji[sad]: ……我、我也不知道该信谁了……
: 检票台后面，铃放下了茶壶。
rin[sad]: ……也许，是我。
: 所有人都转过头去看她。
rin[sad]: 也许是我……弄错了什么……
rin[sad]: 我端来的蛋糕……我做的……我一个人做的……也许什么东西混进去了，我没有注意到……
rin[sad]: 每次都是这样……我拿着蛋糕……然后……
: 她说不下去了。眼泪一颗一颗地掉在白桌布上。
: 小夜站了起来，又停住了。她看着铃，眉头轻轻皱了一下。
kariya: ……各位。
kariya: 我有一个提议。
kariya: 为了大家的安全，先把她关进保线车。不是投票——是保护。
kariya: 关起来之后，我们再慢慢查清楚。如果查出来不是她，再放她出来就是了。
kariya: 律君。这样，对她也是一种保护——你看看实况帖。现在放她在外面，谁也不知道会发生什么。
hamada: 对、对！先关起来！我晚上可不敢睡！
miyashita: 刑警先生说得有道理ｗ
@post 名無しの乗客 ID:Q4dWsZ9m|关起来！
@post 名無しの乗客 ID:k1NeGy7R|刑警大叔正论
@bgm stop
> 刈谷先生说得没错。实况帖上的话，越来越难听。
> 关起来，查清楚，再放出来。听起来，谁也不会受伤。
> 铃自己也……在说「也许是我」。
@checkpoint
@choice
- 「……这样也好。先保护大家。」 -> ch2_be_bitter
- 「不。关起来，就等于投了票。」 -> ch2_trial_refuse

# ch2_trial_refuse
@bgm debate
ritsu: 不。
ritsu: 刈谷先生。关起来，就等于投了票。
kariya[surprise]: ……律君？
ritsu: 「检票」是什么？讨论，投票，把一个人关进保线车。
ritsu: 现在把她关进去，这场检票就结束了。剩下的人会松一口气，实况帖会说「果然是她」。没有人会再去「慢慢查清楚」。
ritsu: 而真正下毒的人，会坐在这些长椅中间，看着她被带走。
kariya[think]: ……
ritsu: 还有，铃小姐。
ritsu: 你说「也许是你弄错了什么」。可是你没有弄错。蛋糕里没有毒——这一点，我已经证明了。
ritsu: 你只是太累了，太怕了。怕到愿意把别人的罪背到自己身上。
rin[sad]: ……七濑先生……
sayo: ……铃酱。坐下吧。茶我来倒。
: 小夜走到检票台后面，从铃手里接过茶壶。铃没有坐下。她站在小夜旁边，攥着围裙的边。
kariya: ……好。我收回。
kariya: 律君，那你说。毒不在蛋糕里，也不在杯子里——那它在哪里？
ritsu: 先看时间。
ritsu: 刈谷先生昨晚说过，这一类毒发作得很快。
ritsu: 那就把东云先生入口的东西、碰过的东西，按时间排一排。
@game ch2_g3
@bgm truth
ritsu: 19:15 切蛋糕，19:18 东云先生吃了两口。到 20:10 发作，中间隔了将近一个小时。
ritsu: 对「发作得很快」的毒来说，太晚了。
kariya[think]: ……确实。如果毒在蛋糕里，我们吃了蛋糕的人里，早就该有人倒下。他也该倒得更早。
ritsu: 离 20:10 最近的，是 19:45 到 20:05。
ritsu: 那二十分钟里，东云先生在做什么——录像里拍得清清楚楚。
@post 名無しの乗客 ID:g2HvPn8E|19:45～20:05？导演不是在指挥吗
@post 名無しの乗客 ID:Lm5tXa2V|指挥的时候手里拿着啥
> 他的左手，攥着保温杯。
> 他的右手——
@game ch2_g4
@bgm truth
@shout ritsu 就是这个！
ritsu: 台本。
ritsu: 「派对环节修改版」。19:40 递到他手里，19:45 开始翻，20:05 翻到最后一页。
ritsu: 东云先生翻页之前，一定要舔一下右手拇指。夜行列车上是这样，昨天下午在仓库也是这样——舔一下，捏住右下角，翻过去。
kiryu[surprise]: ……那个毛病。
kariya: 纸箱在这里。封条是我签的。
: 刈谷把纸箱放在矮桌上，当众撕开胶带。律取出那叠订好的纸，一页一页翻给所有人看。
ritsu: 第 1 页，第 2 页——纸角是干净的。
ritsu: 第 3 页到第 8 页。每一页的右下角，都发皱、发黄，有烟草味。
kariya: 还有东云先生的右手拇指。指腹发黄，有烟草味。……东云先生不抽烟。
kiryu: 他连我在仓库里抽一根都要骂半个钟头。
@post 名無しの乗客 ID:e8RcJh3N|台本？？？？
@post 名無しの乗客 ID:Q4dWsZ9m|舔手指翻页的那种人ｗｗｗ我们部长也是
@post 名無しの乗客 ID:k1NeGy7R|等等 那蛋糕呢 甜点师呢
miyashita: ……发黄发皱，你就说是毒？
@bgm debate
> 纸角会发黄，理由有很多。
> 要一个一个排除掉。
@game ch2_g5
@bgm truth
@shout ritsu 不对！
ritsu: 宫下先生。如果发黄的是口水——那这一份，也该是黄的。
: 律举起另一卷纸。卷得太久，纸往里弯着。
ritsu: 桐生先生的原版台本。昨天下午四点，东云先生在仓库里，当着我的面，舔着拇指替桐生先生一页一页翻过它。
ritsu: 纸角平整洁白。没有发黄，也没有烟草味。
kiryu: ……没错。我在场。他翻得我烦死了。
ritsu: 同一个人，同样的口水，同样的翻法。原版是白的，修改版是黄的。
ritsu: 至于纸和打印机——
: 律拿出那张印歪的纸。
ritsu: 这是货物仓库废纸篓里找到的。修改版的第 3 页，卡纸印坏了扔掉的。刚从打印机里出来的样子。
ritsu: 右下角，干干净净。
ritsu: 同一台打印机，同一种纸，同一页的内容。从打印机出来的时候，它是白的。
kariya: ……那么，是印好以后，才有人在上面涂了什么。
@post 名無しの乗客 ID:Lm5tXa2V|反转来了？
@post 名無しの乗客 ID:g2HvPn8E|印好以后涂的 那就是拿着台本的人
@post 名無しの乗客 ID:Bw0yUq6P|甜点师也能溜进仓库吧
hamada: 那、那丫头也可以溜进仓库，在台本上涂……
ritsu: 那就来想一想，为什么只有第 3 页到第 8 页。
@game ch2_g6
@bgm truth
ritsu: 第 1、2 页是封面和人员表，和原版一模一样。第 3 页到第 8 页，是昨天 17:30 改写之后重新印的新页。
ritsu: 涂毒的人，跳过了前两页。只涂了新页。
ritsu: 因为东云先生只会认真地翻新的部分——旧的那两页，他早就看过了。
ritsu: 知道「从第几页开始是新的」的人，只有两个。改稿的东云先生自己——
ritsu: 和 17:30 在旁边记下改稿、18:30 亲手重印、装订，19:40 从自己的摄像机包里拿出来，递到他手里的人。
: 所有人的目光，慢慢地转向三脚架的方向。
: 佐仓坐在摄像机后面。取景器的盖子开着。
ritsu: 佐仓真绪小姐。
@bgm stop
@post 名無しの乗客 ID:e8RcJh3N|摄影师？？？？
@post 名無しの乗客 ID:Q4dWsZ9m|一直在拍的那个？
@post 名無しの乗客 ID:k1NeGy7R|等等等等 冰见家的女儿呢
sakura: ……
sakura: 我打印，我装订，我递给他。那又怎样。
@bgm debate
@game ch2_g7
@bgm truth
@shout ritsu 不对！
ritsu: 镜头油，是没有味道的。
ritsu: 你那支软毛刷的毛尖——今天早上我闻过。是烟草味。和台本纸角上的，和东云先生拇指上的，是同一种味道。
sakura: ……
ritsu: 还有你的镜头清洁套装。吹气球、软毛刷，和一个空着的插槽。你说滴管前几天摔碎了。
ritsu: 昨天中午起，你不戴那副露指尖的半指手套，换成了全指的乳胶手套。小夜问你，你说「冻手」。
sayo: ……乳胶手套，一点也不保暖。我说过的。
ritsu: 你不是怕冷。你是怕你的指尖，沾上和纸角一样的东西。
ritsu: 保线小屋。你中午 12:20 拍的空镜里，那罐杀虫剂端端正正地坐在灰印里，罐口满是灰。
ritsu: 今天早上，罐子挪了两指宽，罐口的灰被擦掉了一圈。从门口到架子前，有一行工装靴的鞋印，去一趟，回一趟。
: 律看了一眼佐仓脚上的工装靴。粗齿的鞋底，沾着一点干掉的雪泥。
ritsu: 相马先生从保线车的铁窗里，看了一中午。十二点一刻到一点多，进出那间小屋的，只有你一个人。
ritsu: 最后一趟，你在里面待得最久。出来的时候，没扛机器。两只手插在兜里。
@post 名無しの乗客 ID:g2HvPn8E|……全对上了
@post 名無しの乗客 ID:Lm5tXa2V|摄影师ｗｗｗ谁猜得到
@post 名無しの乗客 ID:Bw0yUq6P|骗子侦探……这次好像不是骗子
@post 名無しの乗客 ID:k1NeGy7R|那冰见家的女儿呢？她也有动机啊
sakura: ……
: 佐仓低下头，看着自己的手。半指手套露出的指尖，干干净净的。
sakura: ……七濑先生。
sakura: 你把它，从头讲一遍吧。
sakura: 我想听听，从别人的取景器里看，是什么样子。
@goto ch2_reconstruct
`
  + String.raw`
// ====================================================================
//  真相重演 → 投票 → 自白
// ====================================================================

# ch2_reconstruct
@bgm truth
@game ch2_g8
ritsu: 12 月 21 日中午，你扛着摄像机去拍「空镜」。那天起，你戴上了全指的乳胶手套。
ritsu: 12:20，你拍下了保线小屋的架子。那时罐子还没有人碰过。
ritsu: 一点前后，你最后一次走进小屋，从那罐「能毒死一头熊」的旧杀虫剂里，偷偷取走了一点。罐口的灰，被擦掉了一圈。
ritsu: 17:30，东云先生在仓库口述改稿，你在旁边记。第 3 页起整个重写——你知道了，哪几页是新的。
ritsu: 18:30，你在仓库重新打印。第一次卡了纸，印坏的第 3 页被你扔进废纸篓。
ritsu: 然后，你用镜头清洁套装里的软毛刷，在第 3 页到第 8 页的右下角，一页一页地涂了上去。
ritsu: 你把台本收进自己的摄像机包。19:40，派对上，你把它递给东云先生。「装订机卡了」。
ritsu: 19:15 的蛋糕是随手分的，谁也决定不了哪一块给谁——你也不需要决定。你要的只是让所有人都看见：他吃了蛋糕。
ritsu: 19:45 到 20:05，东云先生每翻一页，就舔一下右手拇指，捏住右下角。
ritsu: 你的镜头推得很近。他自己要求的——「把导演工作的样子也拍进花絮」。
ritsu: 20:10，他倒下了。20:40，他死了。
ritsu: 从头到尾，都在你自己的摄像机里。
@bgm judge
kariya: ……投票吧。
@forum off
@game ch2_g9
@bgm stop
: 葵把笔记本电脑合上了一半。屏幕的光，从缝里漏出来。
: 票数，全部指向一个名字。
: 佐仓真绪。

# ch2_confession
@bgm sad
sakura: ……谢谢你，七濑先生。
sakura: 讲得很准。比我自己剪的还准。
: 她站起来，走到三脚架前，把摄像机从云台上取下来，抱在怀里。像抱着一个睡着的孩子。
sakura: 十二月初，我在东京的公寓，收到了一个信封。
sakura: 里面是一封打印的信，和一盘录像带。2002 年，「真相追击」，《恶魔教师》那一期的原始素材。
kiryu[shock]: 《恶魔教师》……那期是东云做的。
sakura: 嗯。我那时候在别的组。我不知道是他做的。
sakura: 被报道的那个老师……叫佐仓优。
sakura[sad]: 我弟弟。
: 候车室里，没有一个人出声。
sakura: 素材带里，镜头外面，有一个声音在教那个学生。
sakura[sad]: 「再哭一点。说他打了你。对，就这样，再哭一点。」
sakura[sad]: 是东云的声音。
sakura: 节目播出以后，优被停职。板子上贴出了他的名字、学校、住址。有人往他的信箱里塞剃刀片。
sakura: 那年九月，他在自己的公寓里……
: 她没有说下去。
@post 名無しの乗客 ID:Lm5tXa2V|……
@post 名無しの乗客 ID:g2HvPn8E|恶魔教师那个……我当年也骂过
miyashita[dark]: ……
: 宫下低着头，抱着自己的电脑。他的手指，在潜水表的表带上停住了。
sakura: 信上写着：「十二月，雾笛站。他也会来。」还有一句歌词。
sakura: 「第二班车，蜡烛灭，甜甜的蛋糕苦苦的心。」
sakura: 我本来，只是想来问他一句话。问他记不记得优的名字。
sakura: 第一天的导览，大泽先生说，保线小屋那罐东西，能毒死一头熊。我记住了。
sakura: 鹤见先生死了。昨天上午检票一结束，他就说「节目照拍」。他说「好画面」。
sakura[dark]: 我透过取景器，看着他说「好画面」。
sakura: 那时候我就知道了。他不会记得的。他这辈子，只记得画。
: 她把摄像机举到眼前，对着空空的长椅，按下了录制键。红灯亮了。
sakura: 我透过取景器看了十年。
sakura[sad]: 我拍下了弟弟最后一次上电视的样子，却什么也没有看见。
sakura: 他在画面的角落里，一直在发抖。我对着焦，没有看见。
sakura: 我在剪辑室里待过很多年。听过很多次他说「这个不卖钱」。……我也从来没有问过，那些不卖钱的画面里，有什么。
: 红灯灭了。她放下摄像机。
sakura: 所以这一次，我想让他死在我的镜头前。
sakura: 他教那孩子哭的时候，镜头是开着的。
sakura: ……我只是，也把镜头开着。
: 她转向检票台的方向。铃站在小夜旁边，脸色白得像糖粉。
sakura: 冰见小姐。
sakura: 你的蛋糕，很好吃。
sakura[sad]: 对不起。让你背了一个晚上。
rin[sad]: ……
: 铃张了张嘴，什么也没说出来。她只是摇了摇头，一下，又一下。
: 佐仓从摄像机包的最里层，拿出一盘贴着白标签的录像带，走到律面前。
: 标签上，是用圆珠笔写的字：「2002.6　恶魔教师　原素材」。
sakura: 七濑先生。
sakura: 请让它被看见。
ritsu: ……我答应你。
@get ch2_devil_tape
: 律接过那盘带子。很轻。轻得不像一个人的一辈子。

// ====================================================================
//  判决广播
// ====================================================================

@wait 600
: 检票台那边，小夜把茶壶递还给铃。
: 铃接过茶壶，看了它一眼。
: 铃把茶壶放回检票台上。
@se depart
@bgm owl
: 发车铃的旋律，响彻了整座车站。八个小节。音乐盒一样的声音。
: 然后是「叮——」。
owl: 七号／车票的／旅客。
owl: 检票／正确。
owl: 感谢您／乘坐／雾笛线。
owl: 下一站——／三。
owl: 请／确认／时刻表。
@se chime
@bgm stop
: 喇叭沉默了。
: 所有人的眼睛，都转向了墙上那块黑底的时刻表板。第三行的白色字牌，一个字一个字地排着。
@poem 第三班车，雾笛响，响两遍的是谁的声音。
: 候车室里，很久都没有人动。
> 第三班车。雾笛响。
> 雾笛岬的灯塔，起雾就响，每三十秒一声。这几天，它只在我们到站那天响过一回。
hamada[sad]: ……冰见家的丫头。
hamada: 我……我说你点了毒瓶……
hamada[sad]: 对、对不住了。我这张嘴……
rin[smile]: ……没关系的，浜田阿姨。
: 铃笑了。用力地、很亮地笑了。浜田却像被什么东西刺了一下，别开了脸。
kiryu: 冰见小姐。
kiryu: 2000 年那一期，是我写的解说词。你家的店，是我们拍的。
kiryu[dark]: ……我没什么要辩解的。
rin: ……桐生先生。
rin: 那一期节目，我看过很多遍。
rin: 每一遍，您的声音都很好听。
: 桐生的烟，从手指间掉在了地板上。他弯腰去捡，捡了很久。
miyashita: ……ｗ
: 宫下想笑，没有笑出来。他合上电脑，第一个离开了候车室。经过大泽身边的时候，大泽没有看他。
: 大泽在看自己的手。白手套的指尖，攥得发皱。
@trial off

// ====================================================================
//  押送 → 章末
// ====================================================================

@bg yard
@weather snow
@bgm sad
@caption 12月22日 12:30 调车场·侧线
: 十二点半。雪下得很细。
: 刈谷和大泽一左一右，陪着佐仓走向侧线上的保线车。她没有戴手铐。她自己走得很直。
: 保线车的门开了。车厢里，相马站起来，让出了长凳的一半。
@show soma[sad] C
soma[sad]: ……进来吧。炉子烧着呢。
@hide
: 佐仓在门口停了一下，回头看了一眼站舍。二楼走廊东端的窗，正对着这边。
: 然后她弯腰，走了进去。
: 铁锁「咔嗒」一声。
@show kariya[normal] C
kariya: ……律君。
kariya: 刚才，是我错了。差一点，我就把一个孩子关进去了。
kariya: 当了三十年警察，还是会在最要紧的时候，选最省事的那条路。
ritsu: ……刈谷先生是为了大家的安全。
kariya: 不。
kariya[sad]: 是为了我自己能睡得着。
: 他摘下毛线帽，在雪里站了一会儿，才又戴上。
@hide
> 刈谷先生的那句话，我记了很久。
> 选最省事的那条路。

@bg waiting_room
@weather none
@bgm mystery
@caption 12月22日 12:45 候车室
: 候车室里只剩下桐生一个人。他站在时刻表板前，看着最后一行「雾笛 23:40 着」。
@show kiryu[normal] C
kiryu: 名侦探。
kiryu: 你不问吗？2000 年那一期。冰见家的店，那个「推人的站员」。你父亲。
ritsu: ……现在不问。
kiryu[smile]: 怕了？
ritsu: 我想先自己看清楚。
kiryu: ……哈。
kiryu: 你父亲那一期，我只看过剪好的八秒。我那时候急着要一个大新闻——宵鸦岛之后，谁都在叫我「恶魔园丁的记者」。
kiryu[dark]: 八秒，够了。我就是那样想的。
: 他把没点的海灯放回烟盒，扣上。
kiryu: 佐仓说，她在剪辑室里听过很多次「不卖钱」。
kiryu: 我也听过。我也从来没有问过。
@hide
> 八秒。
> 我刻意不看的那一期节目，在这座车站里，一点一点地向我走过来。

@bg patisserie
@weather none
@bgm musicbox
@caption 12月22日 13:00 甜点工房
: 下午一点。小夜抱着一摞洗干净的毛巾，走到甜点工房门口，停住了。
: 工房里没有开灯。只有窗外的雪光，照在大理石台上。
: 铃一个人站在冷藏柜前。手里端着一只盘子，盘子里是两截雾笛卷——切边时留下的头和尾。
: 她走到垃圾桶前，把盘子一斜。
: 两截雾笛卷，滚了进去。
: 她站在那里，看着垃圾桶。很久。
: 然后，她蹲下来，把手伸进去，把它们一截一截地捡了回来，放回盘子里。
: 糖粉沾了她一手。她用另一只手，一点一点地，把它们上面的灰掸干净。
: 她没有哭。她在哼歌。
: 很小声的，断断续续的，那段八个小节的旋律。
@show sayo[sad] C
sayo[sad]: ……
@hide
: 小夜没有进去。
: 她把毛巾放在门口的架子上，红围巾的一角，从毛巾堆上滑了下来。她没有去捡。
: 她转身，轻轻地走了。
> ——那天下午，小夜什么也没有告诉我。
> 我是很久以后，才知道她在门口看见了什么。
@fade out
@goto ch2_interlude
`
  + String.raw`
// ====================================================================
//  幕间「八百万板」3
// ====================================================================

# ch2_interlude
@bgm stop
@bg black
@wait 600
@title 八百万板|三
@fade in
@bgm owl
@forum on 【雾笛站】夜枭审判【実況】Part9
: ——12 月 22 日，正午过后。实况帖 Part9。
@post 名無しの乗客 12/22 12:14 ID:Ty7cMq2D|摄影师？？？？结局是摄影师？？？？
@post 名無しの乗客 12/22 12:14 ID:aR3xVz8N|冰见家的女儿无罪ｗ 我的一票还我
@post 名無しの乗客 12/22 12:15 ID:Ty7cMq2D|恶魔教师那期 原来是导演教学生哭的
@post 名無しの乗客 12/22 12:15 ID:fH9pLs1W|当年那个老师的地址 也是这个板贴的吧
@post 名無しの乗客 12/22 12:16 ID:aR3xVz8N|>>fH9pLs1W 不记得了 那时候谁都在贴
@post 名無しの乗客 12/22 12:17 ID:n6YbKw4E|骗子侦探又赢了 没意思
@post 名無しの乗客 12/22 12:17 ID:Ty7cMq2D|但是冰见家的女儿还是可疑吧 为什么要改名混进去
@post 名無しの乗客 12/22 12:18 ID:Cz2uRd5J|哥哥推人 妹妹混进酒店 这家人绝对有事
@post 名無しの乗客 12/22 12:19 ID:fH9pLs1W|夜枭＝冰见家的女儿 说！
@post 名無しの乗客 12/22 12:19 ID:m0QeTj7S|>>fH9pLs1W 昨晚九点广播的时候她在厨房 判官女作证了
@post 名無しの乗客 12/22 12:20 ID:Cz2uRd5J|判官女的证词你也信ｗ
@post 名無しの乗客 12/22 12:21 ID:n6YbKw4E|下一个谁死 开盘了
@post 名無しの乗客 12/22 12:21 ID:aR3xVz8N|管理人一票ｗｗｗ
@post 名無しの乗客 12/22 12:22 ID:m0QeTj7S|……你们不觉得我们才是最恶心的吗
@post 名無しの乗客 12/22 12:22 ID:Ty7cMq2D|>>m0QeTj7S 那你别看啊ｗ
: 「那你别看啊」。下面一百多帖，没有人再回那一句话。
: ……
: 往上翻。翻过检票，翻过派对，翻到检票前一夜的凌晨四点。
: 那是实况帖最安静的时候。在线的人，只剩下几千。
@post 名無しの乗客 12/22 04:31 ID:Wv5gNx3H|还有人醒着吗
@post 名無しの乗客 12/22 04:33 ID:Pq1zWk5L|醒着 等十点的检票
@post 名無しの乗客 12/22 04:36 ID:Wv5gNx3H|甜点师明天必关 赌一顿饭
@post 名無しの乗客 12/22 04:38 ID:hJ8sYc2B|雾笛卷能网购吗 突然想吃
@post 名無しの乗客 12/22 04:39 ID:Pq1zWk5L|>>hJ8sYc2B 毒蛋糕你也想吃ｗ
@post 名無しの乗客 12/22 04:44 ID:Xo4rLe9U|料理板看到这个ｗ「【再问】蛋白霜还是消泡（北海道・冬・海边）」ID:k7Rw2Pq0
@post 名無しの乗客 12/22 04:44 ID:Xo4rLe9U|有人在这种时候问蛋白霜ｗ
@post 名無しの乗客 12/22 04:45 ID:Wv5gNx3H|北海道海边ｗｗ 该不会是现场的人吧
@post 名無しの乗客 12/22 04:45 ID:Pq1zWk5L|现场的人这时候还有心思打蛋白ｗ 不可能
@post 名無しの乗客 12/22 04:46 ID:hJ8sYc2B|北海道海边多了去了 北海道全是海边
: 4 时 47 分。
@se post
@post 名無しの夜枭 12/22 04:47 ID:k7Rw2Pq0|各位／旅客。／十时，／请／在／候车室／检票。／请／注意／脚下。
@wait 1200
: 那天，这一帖之后，实况帖安静了很久。
@wait 800
@forum off
@fade out
@chapterend

// ====================================================================
//  坏结局 be_ch2「苦涩的蛋糕」
// ====================================================================

# ch2_be_bitter
@bgm stop
ritsu: ……这样也好。
ritsu: 先保护大家。
: 说出这句话的时候，律没有看铃。
kariya: ……谢谢你，律君。
kariya: 铃小姐，跟我来。只是暂时的。查清楚了，就放你出来。
rin[sad]: ……嗯。
: 铃放下茶壶。她解下围裙，叠好，放在检票台上。叠得整整齐齐。
: 小夜站起来。
sayo: ……律君。
: 她只说了这两个字。
@post 名無しの乗客 ID:Q4dWsZ9m|关进去了ｗｗｗ
@post 名無しの乗客 ID:e8RcJh3N|检票完毕 冰见家的女儿
@post 名無しの乗客 ID:Bw0yUq6P|骗子侦探这次站在了正确的一边
@forum off
@trial off
@bg yard
@weather snow
@bgm lament
@caption 12月22日 11:20 调车场·侧线
: 雪下得很大。
: 保线车的门开了。相马在铁窗里看见了来的人，一下子扑到门口。
@show soma[angry] C
soma[angry]: 刈谷！你干什么！那孩子什么也没做！
soma[angry]: 七濑老弟！你——你说过会看着她的！
@hide
: 律没有回答。
: 铃弯腰钻进车厢，在长凳的一角坐下。相马把自己的毯子披在她肩上，手在抖。
: 铁锁「咔嗒」一声。
: 没有人说「检票」。也没有人投票。
: 可是候车室里的人散开的时候，每个人都松了一口气。浜田回房间睡觉去了。宫下又打开了电脑。
: 「暂时的」。「查清楚」。
: 那天下午，没有一个人再去仓库，再去保线小屋，再去看那份台本。
: 三脚架后面，佐仓放下了摄像机，很久，很久，没有再举起来。
@bg guest_room
@weather none
@bgm sad
@caption 12月22日 23:40 客房
: 夜里，律睡不着。
: 他拿出明信片，又放回去。拿出来，又放回去。
> 关起来，查清楚，再放出来。
> 我查了什么？
> 我什么也没有查。我只是让所有人，都能睡个好觉。
> ……也让我自己。
: 窗外，彩灯在十点准时亮了，一点准时灭了。机器比人守规矩。
@bg maint_car
@filter night
@bgm musicbox
@caption 12月23日 4:30 保线车
: 凌晨四点半。
: 铁炉里的火只剩下一点暗红。相马靠着车厢壁，打着鼾。
: 铃没有睡。
: 她坐在铁栅窗前，两只手抓着栏杆，望着站舍。
: 不是望着二楼的客房，也不是望着候车室。
: 是望着站长室的那扇窗。
: 她在哼歌。
: 很小声的，那段八个小节的旋律。一遍，又一遍。
: 四点四十五分，什么也没有发生。
: 那一天的凌晨，实况帖里第一次没有夜枭的帖子。没有人注意到。
@bg waiting_room
@filter none
@bgm stop
@caption 12月23日 5:58 候车室
: 五点五十八分。葵在长椅上醒过来，笔记本电脑还开着。
: 实况帖刷新了一下。
@forum on 【雾笛站】夜枭审判【実況】Part13
@post 名無しの乗客 ID:dV6wHs0K|【检票结果】14号车票 公开
@post 名無しの乗客 ID:dV6wHs0K|冰见铃（18）推人站员的妹妹 在雾笛站毒杀导演 照片↓
@post 名無しの乗客 ID:Jq3nPb8F|夜枭没贴 我们替它贴ｗｗｗ
@post 名無しの乗客 ID:Uo1mGx5C|昨天派对的照片截下来了 发夹那个就是
@post 名無しの乗客 ID:Jq3nPb8F|港川的超市 她妈妈以前打工的 还有人记得吗
@post 名無しの乗客 ID:Rk9tWa2L|电视台的邮箱我已经发了
@show aoi[shock] C
aoi[shock]: ……这、这张照片……
aoi[shock]: 是我拍的……昨天晚上……我发在博客上的……
@hide
: 贴出车票的，不是夜枭。
: 是几十万人里的一个。然后是第二个，第三个。
@caption 12月23日 6:00 候车室
@se depart
@bgm owl
: 六点整。
: 发车铃响了。
: 八个小节，音乐盒一样的旋律，响彻了整座车站。没有「叮——」，没有剪接的声音。只有旋律。
: 检票台后面，没有人。茶壶冷冰冰地放在白桌布上。
: 远处，保线车的铁窗里，有一个很小的声音，跟着它哼。一个音也没有错。
@bgm stop
@forum off
@bg yard
@weather snow
@bgm lament
@caption 12月23日 6:10 调车场
: 律站在雪里，望着保线车。
: 铁窗后面，铃看见了他。她笑了一下。用力地，很亮地，笑了一下。
: 然后，她转过头去，继续望着站长室的方向。
: 三脚架立在站舍二楼的走廊窗边。佐仓的摄像机对着保线车，红灯亮着。
: 二十五日的早上，救援会来。真凶会混在旅客中间，离开雾笛站。
: 而冰见铃的名字，会一直钉在那里。和她哥哥的名字，钉在一起。
> 我把她关了起来。为了保护她。
> 和八年前，把一个站员的脸钉在电视上的那些人，有什么不同？
> 甜甜的蛋糕。
> 苦苦的心。
@fade out
@ending be_ch2
`
});
