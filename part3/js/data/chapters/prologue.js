/* 序章「最后的夜行列车」 —— 2005 年 12 月 18 日夜 ～ 12 月 19 日深夜
 * 设计稿：docs/chapters/prologue.md（分钟级时间线、导览路线、证据表、教学检票流程、伏笔位置）
 */
DM.registerChapter({
  id: 'prologue',
  title: '序章',
  name: '最后的夜行列车',
  next: 'ch1',
  start: 'prologue_start',

  evidence: {
    prologue_letter: { name: '署名「冰见朔」的信', icon: 'letter',
      desc: '十二月初寄到七濑侦探事务所的信。正文是打印的：「1997 年 12 月 24 日，您父亲不是自杀。那一夜的真相，在雾笛站。」附着两张 12 月 18 日告别夜行列车「雾笛号」的寝台券，和终点站酒店的预约——寄信人知道律有一个助手。信封上的地址是手写的，邮戳是港川。手写的「雾」字，雨字头底下本该是四个点，却写成了两道短短的横。' },
    prologue_postcard: { name: '父亲的明信片', icon: 'postcard',
      desc: '1997 年 12 月 23 日，父亲七濑修司从北海道寄给十九岁的律的明信片。父亲死后的 26 日才寄到。\n「律：今年圣诞节，我给你带北海道的蛋糕回去。二十六日见。别熬夜。——父」\n八年来，律把它和那封「给二十一岁的律」的信放在一起，一直带在大衣内袋里。' },
    prologue_refuge: { name: '待避空间', icon: 'footprint',
      desc: '月台边缘下方，每隔一段有一个凹槽（深约 60 厘米、高约 70 厘米）：掉下轨道的人可以缩进去，躲过进站的列车。大泽：「掉下去，就钻进这里。」月台远端的那一格，有一半被积雪下面的排水管挡住，「大人钻不进去」。' },
    prologue_bellbutton: { name: '检票口的发车铃按钮', icon: 'bell',
      desc: '候车室检票台上的老式按钮。按下，全站的喇叭就播放八小节的发车旋律，接着是女播音员藤原的录音「列车即将发车，请注意脚下」。大泽：「按钮也接着站长室的放送机，能触发它的一个卡槽。」检票台如今是酒店的茶点台，铃每天在那里倒茶、摆点心。' },
    prologue_ringcode: { name: '振铃码', icon: 'phone',
      desc: '站长室的铁路专用电话，是站长室、信号所、雾笛灯塔三台话机挂在同一条线上的共线电话，不经过站前的接线箱。交换板上只有一盏「来电」灯，看不出是哪一台打来的——要听振铃：信号所打来是「长、长」，灯塔打来是「长、短、短」。（大泽的说明）' },
    prologue_monitor: { name: '时间字幕坏掉的监控', icon: 'monitor',
      desc: '酒店的监控：①玄关 ②二楼走廊 ③月台 ④甜点工房后门，四个摄像头，四分格画面，录像机放在站长室的写字台上。画面角上本该有日期和时刻，可那一行字幕是一串乱码。大泽：「坏了好几年了。社长说反正没人看。」' },
    prologue_foghorn: { name: '雾笛与灯塔', icon: 'lamp',
      desc: '起雾时，雾笛灯塔的雾笛会自动鸣响：每 30 秒一声，每声持续 2 秒，整个半岛都听得见（辻用秒表掐过）。灯塔在站舍东北 1.7 公里的雾笛岬，沿海岸小路步行约 25 分钟；信号所在调车场北口，离站舍 300 米。（大泽的说明）' },
    prologue_turntable: { name: '转车台的展示模式', icon: 'turntable',
      desc: '调车场的转车台：直径 18 米，坑深 1.2 米，坑中的钢桥北端装着一间木造操纵小屋（小火炉、水壶、操纵杆、定时开关、手摇曲柄）。「展示模式」由小屋里的定时开关启动，20 分钟转一圈，转满设定的圈数后自动停回南北向。停下以后，要有人在坑边把锁定销插进桥端的销孔——大泽的老习惯。' },
    prologue_poison: { name: '保线小屋的杀虫剂', icon: 'can',
      desc: '保线小屋架子上的一只旧铁罐，标签上印着「硫酸尼古丁 40%」和一个骷髅。1970 年代给沿线除虫用的。罐口积着厚厚的灰。大泽：「别碰。那东西能毒死一头熊。」' },
    prologue_roadclosed: { name: '封闭的公路', icon: 'testimony',
      desc: '刈谷在晚宴上说：鸣岬一段的公路，因为暴风雪警报，傍晚 18:00 就被道路管理处拉上了链子封闭。从那之后，没有车能从港川开进半岛。铁路方面，今天也已经没有列车了。' },
    prologue_phonecall: { name: '浜田的电话', icon: 'testimony',
      desc: '晚宴中的 20:15，浜田用酒店前台的电话给港川的妹妹打了电话：「雪太大，今晚住酒店。」——电话打得通。这是今晚最后一次确认线路正常。' },
    prologue_broadcast: { name: '夜枭的广播', icon: 'radio',
      desc: '21:00 整，发车旋律的最后两小节与「叮——」之后，喇叭里一个女人的声音，一个词一个词地拼起来说话：「各位／旅客。／本次／列车的／终点站／是——／审判。」宣布了规则，要每个人「确认车票」，并说「本日／二十三时，／候车室，／检票」。' },
    prologue_rules: { name: '夜枭的规则', icon: 'note',
      desc: '贴在候车室时刻表板旁的打印告示：\n一、雾笛线已经停驶。下一班列车——救援——将在 12 月 25 日清晨到来。\n二、每当有旅客「下车」，全体旅客须在指定时刻到候车室「检票」：讨论、投票、指认凶手。\n三、检票正确：凶手被关进保线车，交给 25 日到来的警察。\n四、检票错误：被指认者的车票——真名、照片、罪状——将在黎明 6:00 被贴上八百万板，寄给所有电视台；真凶将混在旅客中离开。\n五、12 月 24 日 23 时 40 分，末班车的时刻，夜枭将公布 1997 年 12 月 24 日的真相。' },
    prologue_song: { name: '终点站之歌', icon: 'note',
      desc: '老时刻表板上，原本写着列车时刻的白色字牌被换成了六行字：\n第一班车，转盘转，转回来的不是来时的人。\n第二班车，蜡烛灭，甜甜的蛋糕苦苦的心。\n第三班车，雾笛响，响两遍的是谁的声音。\n第四班车，灯又亮，屏幕里的人不是你。\n末班车，开走了——\n月台上，只剩下一盏灯。\n字数正好合得上发车旋律的拍子。' },
    prologue_voice: { name: '藤原的声音', icon: 'cassette',
      desc: '大泽认出了广播里的声音：雾笛站的老播音员藤原，1989 年退休，前年在港川去世。每个词之间，底噪的高低、音色的远近都不一样——是把旧的报站录音一个词一个词剪下来、重新接起来的。所以它说不出人名，只说「持有一号车票的旅客」；也说不出「杀人」。' },
    prologue_timer: { name: '7 号卡槽的定时器', icon: 'cassette',
      desc: '21:08，站长室。放送机 10 个卡槽里，7 号卡槽的定时拨在 21:00，里面是一盘没有标签的无限循环卡带——广播是它放的。不需要有人在场，到点就会响。其余九个卡槽里，是藤原当年录的报站带。卡带由刈谷保管。' },
    prologue_ticket: { name: '律的车票', icon: 'ticket',
      desc: '律的客房枕头下的硬纸车票，像老式的硬券。正面：「雾笛 ⇒ 审判　1号车」。背面：「说出真相的侦探。你的真相，烧掉了一家人。」' },
    prologue_tickets: { name: '众人的车票', icon: 'ticket',
      desc: '每个人的枕头下都有一张（员工住的二楼东端员工宿舍也是）。房间是今天早上 8:00 入住时才分配的。\n1 律「说出真相的侦探。你的真相，烧掉了一家人。」2 小夜「你也曾是判官。」3 鹤见「你让一盏坏掉的灯，变成了一个人的『自杀』。」4 大泽「你改写了那一夜的站务日志。」5 相马「你知道师父的店是怎么没的，却在仇人的厨房里继续揉面。」6 东云「你剪掉了真相，只留下了争吵。」7 佐仓「你拍下了一切，却什么也没有看见。」8 宫下「你把一个家庭的地址，钉在了八百万人面前。」9 桐生「你又写了一个『恶魔』的故事。第二次。」10 浜田「你看见了你没有看见的东西。」11 辻「你藏起了一卷录像带，因为你不该在那里。」12 刈谷「你站在离他三步远的地方。」13 葵「你转发了。只是转发。」14 铃「你还活着。」' },
    prologue_thread: { name: '实况帖与名单', icon: 'pc',
      desc: '匿名论坛「八百万板」上的帖子「【雾笛站】夜枭审判【実況】Part1」。1 楼由「名無しの夜枭」发出，时刻 12/19(月) 21:00:03，ID:R7wQ0mKs。1～3 楼在同一秒内贴出（显然是事先准备好的），2、3 楼是全部十四个人的真名，每个名字前面写着车票号，与各人枕头下的车票一一对得上——包括葵的真名（她在博客上只用网名）和宫下的真名。' },
    prologue_junction: { name: '被剪断的电话线', icon: 'cable',
      desc: '站前广场，玄关右侧墙脚的电话接线箱。箱门被撬开，酒店的普通电话线被剪断。剪口的铜芯发亮，没有锈、也没有结霜——是今晚才剪的。箱子周围的雪被暴风雪吹得平平整整，看不出脚印。办公室的 ISDN 数据线从另一根杆子进站，没有被剪。' },
    prologue_footage: { name: '佐仓的晚宴录像', icon: 'camera',
      desc: '佐仓按东云的吩咐，把告别晚宴从头到尾拍成了「花絮素材」。摄像机的时间码是她出发前对过的，与酒店的挂钟分秒不差。20:58 到 21:02 的几分钟里，餐厅的情形都在带子上。' }
  },

  explore: {
    prologue_train_x: {
      title: '夜行列车「雾笛号」',
      mode: 'free',
      start: 'car3',
      places: ['car3', 'car4', 'car5'],
      custom: {
        car3: { bg: 'train_int', name: '3号车·B寝台（律与小夜的铺位）', area: 'elsewhere' },
        car4: { bg: 'train_int', name: '4号车·B寝台（剧组）', area: 'elsewhere' },
        car5: { bg: 'train_int', name: '5号车·车厢连接处', area: 'elsewhere' }
      },
      filter: 'night',
      spots: {
        car3: [
          { anchor: 'window', label: '车窗', run: 'prologue_tr_s_window' },
          { anchor: 'berths', label: '铺位', run: 'prologue_tr_s_berth' },
          { anchor: 'fold_seat', label: '折叠凳', run: 'prologue_tr_s_foldseat' }
        ],
        car4: [
          { anchor: 'berths', label: '摊开的台本', run: 'prologue_tr_s_scripts' },
          { anchor: 'window', label: '结霜的窗', run: 'prologue_tr_s_frost' }
        ],
        car5: [
          { anchor: 'door_end', label: '连接门', run: 'prologue_tr_s_door' },
          { anchor: 'corridor', label: '走廊', run: 'prologue_tr_s_corridor' }
        ]
      },
      people: {
        car3: [ { char: 'aoi', run: 'prologue_tr_aoi', x: 300 }, { char: 'tsuji', run: 'prologue_tr_tsuji', x: 410 } ],
        car4: [ { char: 'kiryu', run: 'prologue_tr_kiryu', x: 150 }, { char: 'shinonome', run: 'prologue_tr_shinonome', x: 290 }, { char: 'sakura', run: 'prologue_tr_sakura', x: 400 } ],
        car5: [ { char: 'miyashita', run: 'prologue_tr_miyashita', x: 200 }, { char: 'conductor', run: 'prologue_tr_conductor', x: 380 } ]
      },
      done: {
        need: ['flag:prologue_m_aoi', 'flag:prologue_m_tsuji', 'flag:prologue_m_kiryu', 'flag:prologue_m_shinonome', 'flag:prologue_m_sakura', 'flag:prologue_m_miyashita'],
        run: 'prologue_train_night',
        prompt: '车厢里的灯一盏一盏暗了下去。回铺位去吧？'
      }
    },

    prologue_tour: {
      title: '雾笛站·导览',
      mode: 'free',
      start: 'platform',
      places: ['platform', 'waiting_room', 'stationmaster', 'yard', 'turntable', 'roundhouse', 'maint_hut', 'warehouse', 'station_front', 'patisserie', 'kiosk'],
      weather: 'snow',
      spots: {
        platform: [
          { anchor: 'lamp_far', label: '远端的灯', run: 'prologue_s_lamp' },
          { anchor: 'far_end', label: '月台远端', run: 'prologue_s_farend' },
          { anchor: 'refuge', label: '月台下的凹槽', run: 'prologue_s_refuge' },
          { anchor: 'stop_button', label: '红色按钮', run: 'prologue_s_button' },
          { anchor: 'canopy', label: '雨棚与彩灯', run: 'prologue_s_canopy' },
          { anchor: 'track', label: '铁轨', run: 'prologue_s_track' }
        ],
        waiting_room: [
          { anchor: 'bell_button', label: '发车铃按钮', run: 'prologue_s_bell' },
          { anchor: 'timetable', label: '老时刻表板', run: 'prologue_s_timetable' },
          { anchor: 'clock', label: '大挂钟', run: 'prologue_s_clock' },
          { anchor: 'speaker', label: '广播喇叭', run: 'prologue_s_speaker' }
        ],
        stationmaster: [
          { anchor: 'broadcast', label: '放送机', run: 'prologue_s_broadcast' },
          { anchor: 'switchboard', label: '交换板与专用电话', run: 'prologue_s_phone' },
          { anchor: 'logbooks', label: '站务日志', run: 'prologue_s_logbook' },
          { anchor: 'recorder', label: '监控录像机', run: 'prologue_s_monitor' },
          { anchor: 'window', label: '朝月台的窗', run: 'prologue_s_smwindow' }
        ],
        yard: [
          { x: 452, y: 46, label: '雾笛岬的方向', run: 'prologue_s_cape' },
          { anchor: 'signal_box', label: '信号所', run: 'prologue_s_signalbox' },
          { anchor: 'maint_car', label: '保线车', run: 'prologue_s_maintcar' },
          { anchor: 'burn_barrel', label: '铁桶', run: 'prologue_s_barrel' }
        ],
        turntable: [
          { anchor: 'cabin', label: '操纵小屋', run: 'prologue_s_cabin' },
          { anchor: 'pin', label: '锁定销', run: 'prologue_s_pin' },
          { anchor: 'pit', label: '圆坑', run: 'prologue_s_pit' }
        ],
        roundhouse: [
          { anchor: 'k12', label: '蒸汽机车 K12-7', run: 'prologue_s_k12' },
          { anchor: 'tender', label: '煤水车', run: 'prologue_s_tender' },
          { anchor: 'workbench', label: '工作台', run: 'prologue_s_workbench' }
        ],
        maint_hut: [
          { anchor: 'poison_can', label: '骷髅标记的铁罐', run: 'prologue_s_poison' },
          { anchor: 'lanterns', label: '旧马灯', run: 'prologue_s_lanterns' },
          { anchor: 'tools', label: '工具墙', run: 'prologue_s_tools' }
        ],
        warehouse: [
          { anchor: 'vhs_decks', label: '便携录放机', run: 'prologue_s_decks' },
          { anchor: 'monitors', label: '监视器墙', run: 'prologue_s_monitors' },
          { anchor: 'printer', label: '打印机', run: 'prologue_s_printer' }
        ],
        station_front: [
          { anchor: 'shop_front', label: '对面的卷帘门', run: 'prologue_s_shop' },
          { anchor: 'junction_box', label: '墙脚的铁皮箱', run: 'prologue_s_junction' },
          { anchor: 'signboard', label: '站名牌', run: 'prologue_s_signboard' },
          { anchor: 'slope', label: '通往港口的坡道', run: 'prologue_s_slope' }
        ],
        patisserie: [
          { anchor: 'oven', label: '烤炉', run: 'prologue_s_oven' },
          { anchor: 'key_board', label: '钥匙挂板', run: 'prologue_s_keyboard' },
          { anchor: 'fridge', label: '冷藏柜', run: 'prologue_s_fridge' }
        ],
        kiosk: [
          { anchor: 'shelves', label: '货架', run: 'prologue_s_shelves' },
          { anchor: 'register', label: '收银机与圆凳', run: 'prologue_s_register' },
          { anchor: 'window', label: '朝月台的小窗', run: 'prologue_s_kioskwindow' }
        ]
      },
      people: {
        platform: [ { char: 'osawa', run: 'prologue_t_osawa_pf', x: 220 }, { char: 'kariya', run: 'prologue_t_kariya_pf', x: 110 } ],
        waiting_room: [
          { char: 'rin', run: 'prologue_t_rin_gate', x: 270 }, { char: 'tsurumi', run: 'prologue_t_tsurumi', x: 80 },
          { char: 'aoi', run: 'prologue_t_aoi', x: 430 }, { char: 'miyashita', run: 'prologue_t_miyashita', x: 180 }
        ],
        stationmaster: [ { char: 'osawa', run: 'prologue_t_osawa_sm', x: 300 } ],
        yard: [ { char: 'osawa', run: 'prologue_t_osawa_yard', x: 250 } ],
        turntable: [ { char: 'osawa', run: 'prologue_t_osawa_tt', x: 120 } ],
        roundhouse: [ { char: 'tsuji', run: 'prologue_t_tsuji', x: 200 } ],
        warehouse: [ { char: 'shinonome', run: 'prologue_t_shinonome', x: 230 }, { char: 'sakura', run: 'prologue_t_sakura', x: 90 }, { char: 'kiryu', run: 'prologue_t_kiryu', x: 380 } ],
        station_front: [ { char: 'hamada', run: 'prologue_t_hamada', x: 120 } ],
        patisserie: [ { char: 'rin', run: 'prologue_t_rin_pat', x: 240 }, { char: 'soma', run: 'prologue_t_soma', x: 120 } ]
      },
      done: {
        need: ['flag:prologue_f_platform', 'flag:prologue_f_lamp', 'flag:prologue_f_farend', 'flag:prologue_f_refuge', 'flag:prologue_f_button',
               'flag:prologue_f_bell', 'flag:prologue_f_broadcast', 'flag:prologue_f_ringcode', 'flag:prologue_f_logbook', 'flag:prologue_f_monitor',
               'flag:prologue_f_foghorn', 'flag:prologue_f_turntable', 'flag:prologue_f_k12', 'flag:prologue_f_poison',
               'flag:prologue_f_shop', 'flag:prologue_f_hamada', 'flag:prologue_f_rin430'],
        run: 'prologue_tour_end',
        prompt: '天色暗下来了。大泽说，导览到此为止。'
      }
    }
  },

  games: {
    prologue_g1: {
      type: 'debate', title: '证言交锋（练习）',
      ammo: ['prologue_voice', 'prologue_timer', 'prologue_bellbutton', 'prologue_tickets'],
      lines: [
        { who: 'tsurumi', expr: 'angry', text: '那种声音，一听就是电视台的{变声器}！桐生君，你们这帮人最会搞这一套！' },
        { who: 'kiryu', expr: 'normal', text: '……我要是真想搞，台词会写得{比这像样}。' },
        { who: 'shinonome', expr: 'smile', text: '不管是谁弄的，这可是{今年最大的爆点}啊！' },
        { who: 'hamada', expr: 'shock', text: '那、那个声音……我好像{在哪里听过}……' }
      ],
      answer: { line: 0, weak: 0, ammo: 'prologue_voice' },
      hint: '大泽先生听出了那个声音是谁的。变声器，能变出一个已经去世的人的声音吗？',
      wrong: '……不对。这件证据说明不了那个声音是从哪里来的。'
    },
    prologue_g2: {
      type: 'frames', title: '录像逐帧（练习）', src: '佐仓的摄像机·晚宴花絮带',
      prompt: '鹤见说，广播响起的那一刻，桐生不在餐厅。广播是 21:00 整响的——那一刻，桐生在哪里？',
      frames: [
        { tc: '20:58:12', bg: 'dining', text: '铃推着点心车从门口进来，车上是一整条雾笛卷。前景里，鹤见举着怀表看时间。长桌右端桐生的座位空着，椅背上搭着他的黑色皮夹克。' },
        { tc: '20:59:05', bg: 'dining', text: '镜头横扫长桌：小夜盯着蛋糕；辻在擦镜头；宫下低头看笔记本电脑；浜田在剥橘子。桐生的座位依然空着。' },
        { tc: '20:59:48', bg: 'dining', text: '东云对着对讲机说话，手指着蛋糕。画面左边缘，拱形大窗前，有一个背对镜头的人，只拍到半边深灰色的肩膀，看不出是谁。' },
        { tc: '21:00:04', bg: 'dining', text: '喇叭响起，所有人抬头。镜头转向窗边：桐生站在拱形大窗前，嘴里叼着一支没点着的烟，手里攥着打火机和一包海灯，回头望向天花板的喇叭。点心车旁，铃捧着蛋糕刀站着。' },
        { tc: '21:00:31', bg: 'dining', noise: true, text: '镜头晃了一下，画面上横过一道噪声。铃还站在蛋糕旁，捧着蛋糕刀，一动不动。门边的大泽脸色发白，嘴唇在动。' },
        { tc: '21:01:40', bg: 'dining', text: '律、大泽、刈谷先后出门的背影。窗边的桐生把那支烟塞回烟盒里。鹤见在长桌上首拍着桌子说着什么。' }
      ],
      answer: 3,
      hint: '看喇叭刚响起的那一帧。画面里有没有桐生？他在做什么？',
      wrong: '……这一帧，说明不了广播响起「那一刻」他在哪里。'
    },
    prologue_g3: {
      type: 'present',
      prompt: '广播响起时，没有人在站长室——可广播还是在 21:00 整响了。能说明这一点的证据是——',
      answer: 'prologue_timer',
      hint: '放送机有一个「人不在跟前也能响」的功能。21:08 在站长室，大泽先生让我们看了什么？',
      wrong: '……不对。要找的是「不需要人按下去」的东西。'
    },
    prologue_g4: {
      type: 'debate', title: '证言交锋（练习）',
      ammo: ['prologue_junction', 'prologue_roadclosed', 'prologue_phonecall', 'prologue_timer'],
      lines: [
        { who: 'hamada', expr: 'shock', text: '电话不通，那是{塌方把线压断了}！鸣岬那边轰隆一声，大家都听见了！' },
        { who: 'tsurumi', expr: 'angry', text: '对！电话线是{沿着铁路一路拉进来}的，那边一塌，当然断！' },
        { who: 'miyashita', expr: 'normal', text: '……顺便一提，ISDN 那根是{从另一根杆子}进来的。所以网还活着。' },
        { who: 'tsuji', expr: 'think', text: '鸣岬的落石棚，几乎{每年冬天都要塌}一回……' }
      ],
      answer: { line: 0, weak: 0, ammo: 'prologue_junction' },
      hint: '电话线是在哪里断的？断口是什么样子？',
      wrong: '……不对。这件证据推翻不了那句话。'
    },
    prologue_g5: {
      type: 'sequence', title: '时刻表推理（练习）',
      prompt: '把今天傍晚到夜里的事，按发生的先后排好。',
      items: [
        { t: '18:00', text: '鸣岬一段的公路因暴风雪封闭' },
        { t: '19:00', text: '告别晚宴在餐厅开始' },
        { t: '20:15', text: '浜田用前台电话打给港川的妹妹——打得通' },
        { t: '21:00', text: '发车旋律与夜枭的广播；实况帖开出' },
        { t: '21:30', text: '鸣岬方向传来轰鸣——落石棚坍塌' },
        { t: '21:35', text: '鹤见拿起前台电话——没有声音' },
        { t: '21:45', text: '律在站前的接线箱发现被剪断的电话线' }
      ],
      hint: '先找出两个时刻：最后一次确认电话打得通，和第一次发现电话不通。'
    },
    prologue_g6: {
      type: 'present',
      prompt: '东云说「外面的人在网上开个帖子，谁都会」。能证明夜枭知道「只有这座车站里的人才知道的事」的证据是——',
      answer: 'prologue_thread',
      hint: '帖子里不只有一句「终点站是审判」。1 楼到 3 楼贴出的是什么？它和枕头下的车票对得上吗？',
      wrong: '……不对。要找的是夜枭在网上「说出了什么」。'
    },
    prologue_g7: {
      type: 'logic', title: '推理回廊（练习）',
      questions: [
        { q: '广播里的声音，是什么？', opts: ['电视台的变声器', '雾笛站老播音员藤原的旧录音，一个词一个词剪接成的', '夜枭本人用假声说的'], a: 1 },
        { q: '广播是怎么放出来的？', opts: ['有人在 21:00 溜进站长室按下开关', '从站外用无线电传进来', '站长室的放送机，7 号卡槽的定时器拨在 21:00'], a: 2 },
        { q: '电话线是什么时候、被什么人剪断的？', opts: ['20:15 以后，从站里走到站前接线箱的人', '21:30 的塌方压断的', '傍晚以前，从港川开车来的人'], a: 0 },
        { q: '实况帖上的名单说明了什么？', opts: ['夜枭是论坛的老用户', '夜枭知道十四个人的真名，也知道谁的枕头下放着几号车票', '名单是网友们自己拼出来的'], a: 1 },
        { q: '结论是？', opts: ['夜枭是电视台的人，在东京遥控', '夜枭已经趁塌方之前离开了半岛', '夜枭就在这座车站里'], a: 2 }
      ],
      hint: '声音、机器、电话线、名单——每一样都指向同一个方向。'
    }
  },

  script: String.raw`
# prologue_start
@bg black
@bgm stop
@weather none
@filter none
@wait 800
@se depart
: ……是一段音乐盒的旋律。
: 八个小节。升上去，绕一个弯，又轻轻地落下来。像一扇门，在很远的地方开了，又关上。
: 旋律的最后，一个女人的声音，温和得近乎没有起伏。
: 「列车即将发车。请注意脚下。」
@wait 600
@flashback on
@weather snow
: 灰色的大衣。
: 很亮的光。
: 雪。很冷。有人在很近的地方，喘着气。
: 一个声音说——
: 「别怕。」
@flashback off
@weather none
@bg black
@wait 800
@title 序章|最后的夜行列车
@goto prologue_train

# prologue_train
@bg train_ext
@filter night
@weather blizzard
@bgm nighttrain
@caption 2005年12月18日 21:30 札幌
@se train
: 汽笛长长地响了一声。
: 一台橙色的柴油机车，拖着六节蓝色的卧铺车厢，慢慢滑出札幌站的月台。车窗一格一格地亮着暖黄的光，在雪里像一串被拉长的灯笼。
: 告别夜行列车「雾笛号」。
: 经港川，直通雾笛。终点站，雾笛。
: 本月二十五日，雾笛线废线。这是它最后一班载客的夜车。
@bg train_int
@filter night
@weather none
@caption 22:40 3号车·B寝台
: 车轮压过铁轨的接缝，咔哒、咔哒，一下一下，像一只很大很旧的钟。
: 下铺的帘子拉开了一半。律坐在铺位边上，膝头摊着一只牛皮纸信封。
@show sayo[smile] C
sayo[smile]: 律君～又在跟那封信大眼瞪小眼？
: 对面的下铺，乌丸小夜盘着腿，膝上放着一只纸盒。盒盖上印着「札幌·雪原芝士挞」。
sayo[smile]: 要不要来一个？外面一层酥皮，里面是北海道的奶油芝士，烤得焦焦的哦～
ritsu: 那是第三个了。
sayo[smile]: 第四个。侦探先生的观察力下降了～
: 她用左手拈起一只挞。右手戴着一只白手套，搭在膝头。红围巾松松地绕在脖子上，一端垂到了床单上。
sayo[normal]: ……让我也看看吧。从事务所出来，你一直没让我看正文。
ritsu: 嗯。
: 律把信纸抽出来，递了过去。
@letter 七濑律先生：\n\n1997 年 12 月 24 日，您父亲不是自杀。\n\n那一夜的真相，在雾笛站。\n\n随信附上 12 月 18 日告别夜行列车「雾笛号」的寝台券两张，与终点站酒店的预约。\n\n请来。\n\n　　　　　　　　　　　　　冰见 朔
@get prologue_letter
sayo[think]: ……打印的。连署名都是打印的。
sayo[think]: 寝台券「两张」。
ritsu: 嗯。
sayo[normal]: 写信的人知道你有一个助手。也知道，你会带着她来。
ritsu: 知道的事，比我想的多。
: 律把信封翻过来。背面写着寄信人的地址，是用蓝色圆珠笔手写的，一笔一笔，有点用力。
: 「北海道　雾笛郡雾笛町　终点站酒店转」
> 信纸是打印的。只有信封是手写的。
> 「雾」字。雨字头底下，本该是四个点——这里却写成了两道短短的横。
: 两个「雾」字，都是这样写的。
sayo[smile]: 好可爱的写法～雨落下来，落成了两条线。
ritsu: 老派的写法。有人家里是这么教孩子写字的。
ritsu: 或者，只是一个人的习惯。
sayo[normal]: 冰见朔……是谁？
ritsu: 1997 年 12 月 24 日夜里，雾笛站当班的站员。
ritsu: 警方的笔录里，他说，他看见我父亲「自己走下了月台」。
@se heartbeat
sayo[surprise]: ……
sayo[normal]: 说那句话的人，八年以后，写信告诉你「不是自杀」。
ritsu: 我想找他问一问。可是查不到他现在在哪里。
ritsu: 车站的人说他很早以前就辞职了。电话也打不通。
: 律从大衣的内袋里，取出一张边角发软的明信片。
: 明信片正面印着雾笛站的旧照：木造的洋式站舍，雪里的月台。背面，是一行他看了八年的字。
@letter 律：\n\n今年圣诞节，我给你带北海道的蛋糕回去。\n二十六日见。\n别熬夜。\n\n　　　　　　　　　　——父
@get prologue_postcard
ritsu: 我父亲是在这张明信片寄出的第二天死的。
ritsu: 十二月二十四日深夜，雾笛站，末班车进站的时候。他从月台上下去了。
ritsu: 那年我十九岁，在东京读大学。这张明信片，是二十六日才寄到宿舍的。
@show sayo[sad] C
sayo[sad]: ……二十六日见。
sayo[normal]: 律君。
sayo[normal]: ……说要回来的人，会去死吗？
: 车轮的声音，咔哒，咔哒。
ritsu: 我想了八年。
: 小夜没有再说话。她把盒子里最后一只芝士挞拿出来，掰成两半，把大的那一半放在律的手心里。
@hide
> 父亲，七濑修司。前县警警部。宵鸦岛那件事的「掩盖者」之一。
> 1999 年秋天，是我在记者会上，把这件事说了出来。
> 那之后，又有人在电视上说起父亲的死。我没有看。我一次也没有看。
> 我只有这张明信片。和一个说「不是」的人。
@hide
: 隔壁的帘子「唰」地一声拉开了。
@goto prologue_train_free

# prologue_train_free
@show aoi[smile] C
aoi[smile]: 不好意思不好意思～我不是故意偷听的啦！不过——
aoi[surprise]: 你、你是七濑律？那个「说出真相的侦探」？
aoi[smile]: 这个好上镜！可以合影吗？就一张！
ritsu: ……不可以。
aoi[smile]: 那我叫你「律律」好了！七海葵，写博客的～这趟车是酒店请我来宣传「最后一周」的！
@hide
: 走廊里，又有人探出头来。看样子，这节车厢里坐着的，大半都是要去雾笛站的人。
> 先在车厢里走走吧。明天起，大概要和这些人在同一座车站里待上几天。
@explore prologue_train_x

// ---------- 列车：调查点 ----------
# prologue_tr_s_window
: 车窗外是一片看不清的黑。偶尔掠过一盏道口的灯，照亮一瞬间横飞的雪，又被黑吞回去。
: 玻璃上映着车厢里暖黄的灯，和律自己的脸。
> 八年前，父亲大概也坐过这条线。在这样的夜里。
@return

# prologue_tr_s_berth
: 律的铺位上放着他的旅行包。包里是换洗的衣服、一本笔记本，和父亲的案卷复印件。
: 案卷只有薄薄十几页。结论栏里写着两个字：「自杀」。经办人的名字是「刈谷宗弘」。
@return

# prologue_tr_s_foldseat
: 车窗下的折叠小凳。小夜把芝士挞的空盒子立在上面，当成了小桌子。
sayo[smile]: 那是我的。不许碰～
@return

# prologue_tr_s_scripts
: 下铺上摊着一摞复印的台本，封面印着「真相追击　年末特别篇　最后的雾笛线（暂定）」。
: 页角上写满了红笔的批注：「这里要画」「爆点？」「情绪往上推」。
> 电视台来拍雾笛线的最后一周。……「真相追击」。
@return

# prologue_tr_s_frost
: 窗玻璃的内侧结了一层薄霜。有人用指甲在上面画了一列小火车，火车头上冒着三团烟。
@return

# prologue_tr_s_door
: 车厢连接门上的小窗，被风雪拍得白茫茫的。门缝里钻进来的冷气，带着铁和机油的味道。
: 门边贴着一张手写的告示：「感谢您长年来乘坐雾笛线。——雾笛号 列车长」
@return

# prologue_tr_s_corridor
: 走廊很窄，两个人迎面走过要侧着身子。地毯是深红色的，磨得发亮。
: 尽头的车厢里传来电视剧组的人大声讲话的声音，和一阵笑。
@return

// ---------- 列车：人物 ----------
# prologue_tr_aoi
@if prologue_m_aoi -> prologue_tr_aoi2
@show aoi[smile] C
aoi[smile]: 律律～我的博客一天有三万人看哦。「葵的寄り道日记」，没听过吗？
ritsu: 没有。
aoi[surprise]: 好伤人！
aoi[smile]: 酒店的鹤见社长邀请我来的。说是「雾笛线最后一周，要让全日本都知道」。食宿全包～
: 她举起一台银色的小数码相机，对着车窗拍了一张，又对着自己拍了一张。
aoi[smile]: 我还带了笔记本电脑！听说酒店里能上网。到了以后每天直播～
aoi[think]: 不过，那个车站，好像在网上有点什么说法……「雾笛站的诅咒」之类的？
aoi[smile]: 管他呢！诅咒也好上镜！
@set prologue_m_aoi
@note aoi 人气博主，酒店老板鹤见邀请来宣传「最后一周」。带着数码相机和笔记本电脑，打算每天直播。叫律「律律」。
@return

# prologue_tr_aoi2
aoi[smile]: 律律，明天一起拍一张站名牌嘛～
@return

# prologue_tr_tsuji
@if prologue_m_tsuji -> prologue_tr_tsuji2
@show tsuji[smile] C
: 车厢尽头，一个穿红色马甲的男人正把脸贴在车窗上。马甲上别满了铁道徽章，脖子上挂着两台相机，脚边还有一只摄像机包。
tsuji[surprise]: 啊、啊，对不起，挡着您了——
tsuji[smile]: 辻一平。拍铁道的。业余的。……您是去雾笛的吧？这节车厢都是去雾笛的。
tsuji[smile]: 雾笛线，1932 年开通，港川到雾笛 41 公里，最后一段沿着海走，冬天的海是铅灰色的，那个颜色——
tsuji[smile]: 啊，对不起，我一讲起来就停不下来。
ritsu: 没关系。您常来？
tsuji[normal]: 来过好几回了。拍过夏天的，拍过秋天的……
tsuji[think]: 九七年的冬天也来过一回。……啊，那次什么也没拍成。雪太大了。
: 他笑了笑，低头去摆弄相机的镜头盖。拧上，又拧开。
tsuji[smile]: 这一回，我要拍最后一班车。最后一班！一辈子就一次！
@set prologue_m_tsuji
@note tsuji 铁道摄影迷。红马甲上满是徽章，两台相机、一台 Hi8 摄像机。说 1997 年冬天也来过雾笛，「什么也没拍成」。
@return

# prologue_tr_tsuji2
tsuji[smile]: 雾笛站的转车台，全北海道只剩那么几座还能转了。明天一定要去看！
@return

# prologue_tr_kiryu
@if prologue_m_kiryu -> prologue_tr_kiryu2
: 4 号车的下铺上，一个穿黑色皮夹克的男人靠着窗。无框眼镜，下巴上一层胡茬，嘴里叼着一支没点着的烟。
@show kiryu[normal] C
kiryu[normal]: ……哟。
kiryu[smile]: 好久不见，名侦探。
ritsu: 桐生先生。
: 桐生冬马。六年前在宵鸦岛遇见的记者。如今，是午间节目「真相追击」的制作人兼解说。
kiryu[normal]: 卧铺车厢禁烟。一路上叼着它，跟叼着根筷子似的。
: 他把烟从嘴里拿下来，在指间转了一圈。蓝白色的烟盒从皮夹克口袋里露出一角：海灯。
kiryu[normal]: 来北海道干什么？度假，还是案子？
ritsu: 来看最后一班车。
kiryu[normal]: ……是吗。
: 他看了律一会儿。镜片后面的眼睛，像是想说什么，又咽了回去。
kiryu[smile]: 我们来拍雾笛线的最后一周。东云那小子说，「废线、暴风雪、老车站，绝好的画」。
kiryu[normal]: 我就是个跟班的。写写解说词。
@hide
> 他没有提那件事。
> 2000 年 1 月，「真相追击」做过一期关于我父亲的特别篇。解说，就是这个人。
> 那一期，我没有看。他大概也知道我没有看。
@set prologue_m_kiryu
@note kiryu 「真相追击」制作人兼解说。抽海灯。见到律说「好久不见，名侦探」，却没有提 2000 年那期节目。
@return

# prologue_tr_kiryu2
kiryu[normal]: 别在车上找我聊天，名侦探。我想睡觉。……睡不着也想。
@return

# prologue_tr_shinonome
@if prologue_m_shinonome -> prologue_tr_shinonome2
@show shinonome[smile] C
: 戴棒球帽的男人坐在铺位边上，腿上摊着一份台本，腰上别着一只对讲机。羽绒背心是红色的。
shinonome[smile]: 哦！名侦探先生！桐生哥跟我说了，宵鸦岛的那位！
shinonome[smile]: 东云隼人，「真相追击」的导演。这趟可是赚到了——废线、暴风雪、老车站，再加一个名侦探！
shinonome[normal]: 来，你看看这个。第三场，「最后的末班车进站」——
: 他把右手拇指在舌尖上舔了一下，捻开下一页。又舔一下，再翻一页。
shinonome[normal]: 这里，转车台点灯。这里，老站长敬礼。画都是现成的，就差一个爆点……
: 页角被他的拇指捻得发软，右下角一片一片地起了毛。
@show sayo[smile] L
@show shinonome[normal] R
sayo[smile]: 导演先生，要不要尝一个？札幌的芝士挞～
shinonome[think]: ……两口。我在节食。
: 他咬了两口，把剩下的一大半还给了小夜，又舔了舔拇指，继续翻台本。
@hide
@set prologue_m_shinonome
@note shinonome 「真相追击」导演，满口「画」「素材」「爆点」。翻台本时舔右手拇指，台本右下角被捻得起毛。正在节食，甜食只吃两口。
@return

# prologue_tr_shinonome2
shinonome[normal]: 名侦探先生，明天上镜的时候，表情再严肃一点。观众喜欢。
@return

# prologue_tr_sakura
@if prologue_m_sakura -> prologue_tr_sakura2
@show sakura[normal] C
: 车厢最里面，一个扎马尾的女人正对着车窗举着摄像机。工装裤，手上戴着一副半指手套，露出的指尖冻得发红。
sakura[normal]: ……
: 她过了好一会儿才放下摄像机，从腰包里拿出一只橡胶吹气球，对着镜头「噗噗」吹了两下，又用一把软毛刷轻轻扫了扫。
sakura[normal]: 佐仓真绪。摄影。
sakura[normal]: 七濑先生，您站在那里，正好挡住窗外的光。
ritsu: 抱歉。
sakura[normal]: ……不要紧。暗一点，也有暗一点的画。
@set prologue_m_sakura
@note sakura 「真相追击」的摄影师。话少，摄像机不离手。戴半指手套，随身带着吹气球和软毛刷清洁镜头。
@return

# prologue_tr_sakura2
sakura[normal]: ……雪拍不好。拍出来，都像噪声。
@return

# prologue_tr_miyashita
@if prologue_m_miyashita -> prologue_tr_miyashita2
@show miyashita[normal] C
: 连接处的折叠凳上，一个穿连帽衫的男人缩成一团，膝上的笔记本电脑亮着蓝白的光。黑框眼镜，手腕上一块很大的潜水表。
miyashita[normal]: ……没信号。这年头还有没信号的地方，草。
miyashita[normal]: 啊，你是那个侦探君。电视上见过。
ritsu: 你也是去雾笛的？
miyashita[normal]: 「独立媒体合作」。酒店请的。说是要搞网络宣传。……我写写东西，没什么名气。
: 他把电脑屏幕往下扣了一点，像是不想让人看见上面的东西。
miyashita[think]: 酒店有 ISDN 吧？没有的话我真要死了。
@set prologue_m_miyashita
@note miyashita 以「独立媒体合作」名义被酒店邀请。连帽衫、黑框眼镜、潜水表，抱着笔记本电脑，叫律「侦探君」。不愿让人看他的屏幕。
@return

# prologue_tr_miyashita2
miyashita[normal]: 侦探君，别站我后面。看屏幕的人，我一律当成偷窥狂。
@return

# prologue_tr_conductor
@show conductor[normal] C
conductor[normal]: 感谢您乘坐雾笛号。明早 5 点 52 分到港川，之后进入雾笛线，7 点半到达终点站雾笛。
conductor[normal]: 我在这条线上干了二十六年。……这是我最后一次喊「终点站，雾笛」了。
conductor[sad]: 到时候，可别笑我声音发抖啊。
@return

// ---------- 夜 ----------
# prologue_train_night
@bg train_int
@filter night
@bgm nighttrain
@caption 12月19日 0:40 3号车·B寝台
: 熄灯以后，车厢里只剩下走廊尽头一盏蓝色的小夜灯。
: 上铺传来小夜均匀的呼吸声。她睡着以前，嘟囔了一句「芝士挞……还有一个……」。
: 律睡不着。
: 他把帘子拉开一条缝，看着窗外。雪还在下。什么也看不见。
> 冰见朔。
> 1997 年，说「他自己走下了月台」的人。2005 年，说「不是自杀」的人。
> 中间这八年，发生了什么。
: 车轮咔哒，咔哒。不知过了多久，律靠着窗，闭上了眼睛。
@goto prologue_kariya

# prologue_kariya
@bg train_ext
@filter dusk
@weather snow
@bgm snow
@caption 5:52 港川站
@se train
: 天还没亮透。港川站的月台上积着雪，几盏水银灯在晨雾里发着青白的光。
: 雾笛号在这里停了八分钟，从干线拐进雾笛线。
@bg train_int
@filter none
@weather none
@caption 6:05 3号车
@se door
: 车门开合的声音。一阵冷风，带着雪粒，卷进了走廊。
: 一个穿黑色长大衣、戴深色毛线帽的男人走了进来。他拍掉肩上的雪，摘下皮手套，把车票递给列车长。
: 他从律的铺位前经过，忽然停住了。
@show kariya[normal] C
kariya[normal]: ……
kariya[surprise]: 律君？
ritsu: ……您是？
kariya[normal]: 道警港川署，刈谷。刈谷宗弘。
> 刈谷宗弘。
> 案卷的经办人一栏里，写着的就是这个名字。
ritsu: 1997 年……处理我父亲那件事的刑警。
: 刈谷没有马上回答。他把手套握在手里，握了一会儿。
kariya[normal]: ……是我。
kariya[normal]: 那天晚上，我恰好在站里。在等末班车，接一个从港川回来的朋友。
kariya[sad]: 长这么大了啊。……都比我高了。
ritsu: 您也去雾笛？
kariya[normal]: 我住在雾笛町。休假，回家。鹤见社长请我去吃告别晚宴，顺便看看最后一班车。
kariya[normal]: 律君，你呢？
ritsu: 有人给我写了一封信。
kariya[think]: 信？
ritsu: ……到了再说吧。
kariya[normal]: 嗯。……到了再说。
: 他点了点头，走进了下一节车厢。黑色的大衣下摆扫过走廊的地毯，没有一点声音。
@hide
@show sayo[normal] C
: 上铺的帘子拉开了一条缝。小夜探出头来，头发睡得乱蓬蓬的。
sayo[normal]: ……律君。那个人，你认识？
ritsu: 父亲的案卷上，有他的名字。
sayo[think]: 「恰好在站里」。
ritsu: 嗯。案卷上也是这么写的。「现职警察偶然在场」。
sayo[normal]: ……偶然啊。
@hide
@bg train_ext
@weather snow
@caption 6:50 雾笛线·鸣岬
: 天亮了。雾笛号沿着海岸，钻进一段长长的混凝土棚子。
: 鸣岬的落石棚。山一侧的崖壁上挂满了冰，棚顶压着厚厚的雪。车窗外暗了一阵，又亮了。
: 出了棚子，就是雾笛半岛。左边是铅灰色的海，右边是雪。一条公路贴着铁路，弯弯曲曲地伸向前方。
@goto prologue_arrive

# prologue_arrive
@bg platform
@weather snow
@filter none
@bgm station
@caption 7:30 雾笛站·月台
@se train
: 列车长的声音在车厢里响起来，比昨晚哑了一些。
conductor: 各位旅客，长年以来，感谢您乘坐雾笛线。终点站，雾笛。终点站——雾笛。
: 雾笛号慢慢停在了月台上。
: 月台不长。靠站舍的一大段盖着木造的雨棚，棚梁上挂着一串串还没亮的小彩灯。再往前，雨棚断了，月台光秃秃地伸进雪里，尽头立着一盏孤零零的月台灯。
: 站舍是一栋两层的木造洋楼，奶油色的墙，深绿的窗框。屋檐下挂着一块新招牌：「终点站酒店 HOTEL TERMINUS」。
@se snowstep
: 车门一开，冷气像一堵墙似的撞过来。小夜「呀」地一声缩进了红围巾里。
tsurumi: 欢迎！欢迎！欢迎来到雾笛！
@show tsurumi[smile] C
: 一个穿驼绒三件套西装、外罩毛领大衣的男人张开双臂迎上来。灰白的背头梳得一丝不乱，金框眼镜，马甲上垂着一条怀表链子。
tsurumi[smile]: 我是这里的老板，鹤见征四郎！以前是北海旅客铁道的区域经理，这条线的事，问我就对了！
: 他掏出怀表，「啪」地打开盖子看了一眼。
tsurumi[smile]: 七点三十分，分秒不差！好，好！
tsurumi[normal]: 哎呀，冷死了冷死了，大家快进屋，候车室的暖炉我一早就生上了！
: 他一边说，一边自己先往站舍里退，大衣领子竖得高高的。
@hide
: 雨棚下，一个穿深蓝色站长制服外套的老人立正站着。头上一顶旧站长帽，帽徽磨得发白，手上戴着白手套。
@show osawa[normal] C
osawa[normal]: 雾笛。雾笛。终点站，雾笛。
osawa[normal]: 各位旅客，请注意脚下。月台有积雪。
: 他说话不紧不慢，一个字一个字，像在报站。
osawa[normal]: 门房，大泽。……以前是这里的站长。
@hide
rin: 欢、欢迎光临！
@show rin[smile] C
: 一个穿白色厨师服的女孩子小跑过来，手里捧着一只托盘，差点在雪上滑一跤，又站稳了。浅栗色的短发上别着一枚亮晶晶的小发夹。
rin[smile]: 我是酒店的见习甜点师，早濑铃！这是雾笛站的名物——雾笛卷！请尝一尝！
: 托盘上是切成一口大小的蛋糕卷。表面撒着一层薄薄的糖粉，像雾一样。
@show sayo[surprise] L
@show rin[smile] R
sayo[surprise]: ……！
: 小夜拈起一块放进嘴里，整个人停住了。
sayo[surprise]: 海盐……焦糖？奶油里有一点点咸……然后甜味从后面追上来……
sayo[smile]: 好吃！好好吃！我决定了，我要在这里住一辈子～
rin[smile]: 真、真的吗！太好了！
rin[normal]: 这是主厨的手艺。我还只能帮忙卷……
soma: 哈哈哈哈！住一辈子好啊！我天天给你烤！
@show soma[smile] C
: 站舍门口，一个光头的大个子笑得震天响。粗眉毛，厨师服的袖子卷到手肘，围裙上一片面粉。
soma[smile]: 相马彻！甜点主厨！这丫头，嘴甜，有前途！
: 他用力拍了拍铃的后背。铃「呜」地往前踉跄了一步，红着脸笑了。
@hide
: 站舍侧面的小卖部，窗口拉开了一条缝。一个烫着卷发、穿花毛衣的老太太探出头来，老花镜挂在胸前。
@show hamada[smile] C
hamada[smile]: 哎哟，这么多人！明信片要不要？雾笛站最后的纪念哦！一张一百日元！
hamada[smile]: 我是小卖部的浜田。在这儿开了三十年店了。有什么想打听的，问我准没错～
@hide
: 律最后一个下车。
: 他站在雨棚下，往月台的尽头看了一眼。
: 那盏孤零零的灯，在雪里，一动不动地立着。
@goto prologue_checkin

# prologue_checkin
@bg waiting_room
@weather none
@bgm station
@caption 8:00 候车室（酒店大厅）
: 候车室是一间挑高的木造大厅。正面墙上一只大挂钟，左边是一块老式的时刻表板，右边一棵圣诞树挂满了小火车形状的装饰。
: 铸铁暖炉烧得正旺。鹤见站在炉子边上，背对着炉火，搓着手。
tsurumi[smile]: 房间都在二楼！东边六间，西边六间，原来是站员宿舍，现在可是一流的客房！
tsurumi[normal]: 大泽，分一下房间。
osawa: 是。
: 大泽从柜台下取出一本登记簿，用白手套按着，一个一个念着名字，把钥匙递过去。
osawa[normal]: 七濑先生，东1。乌丸小姐，东2。……桐生先生，西1。
: 律接过钥匙，钥匙牌是一块小小的黄铜车票形。
sayo[smile]: 房间是今天才分的？
osawa[normal]: 是。客人到了，才分。……社长的规矩。
> 记住了。房间，是今天早上八点才定下来的。
: 刈谷没有要钥匙。他说他白天回家看看，晚宴前再过来。
: 大泽合上登记簿，正了正站长帽。
osawa[normal]: 九点半，带各位看看车站。
osawa[normal]: 这座车站，开了七十三年。还有六天。
@goto prologue_tour_start

# prologue_tour_start
@bg platform
@weather snow
@bgm station
@caption 9:30 雾笛站·导览
: 雪小了一些。天是一片均匀的灰，海风从月台的那一头一阵一阵地吹过来。
: 大泽站在雨棚下，白手套交叠在身前，等着众人到齐。
osawa: 各位，请随意看。有问题，问我。
osawa: ……不过，转车台和保线小屋，我带着才能进。
> 先四处走走吧。月台、候车室、站长室、调车场、站前……
> 父亲生前看到的最后一座车站。我想，一处一处地看清楚。
@explore prologue_tour

// ================= 白天导览：月台 =================
# prologue_t_osawa_pf
@if prologue_f_platform -> prologue_t_osawa_pf2
@show osawa[normal] C
osawa[normal]: 月台。全长一百二十米。
osawa[normal]: 雨棚，七十米。靠站舍这一段。
osawa[normal]: 岛式月台的一侧。单线。终点站，只有这一条线进来，也只有这一条线出去。
: 他抬起白手套，指了指雨棚的尽头，又放下了。
osawa[normal]: 雨棚以外，冬天要扫雪。……以前，是站员扫。
sayo[normal]: 现在呢？
osawa[normal]: 现在，是我扫。
: 他说完，向律微微点了一下头，像是一句话已经报完了站。
@set prologue_f_platform
@note osawa 雾笛站最后一任站长，如今是酒店门房。说话像报站。月台全长 120 米，雨棚 70 米，单线终点站。
@return

# prologue_t_osawa_pf2
osawa[normal]: 月台有积雪。请注意脚下。
@return

# prologue_s_lamp
@if prologue_f_lamp -> prologue_s_lamp2
: 月台尽头，一根黑色的铁柱，顶上一盏月台灯。灯罩上积着雪。
: 雨棚下所有的灯都换成了新的白色灯管，只有这一盏，还是老式的铁皮灯罩。
@show osawa[normal] C
osawa[normal]: 那盏灯……
osawa[normal]: 八年前，坏过。
: 他说完这一句，就闭上了嘴。白手套在身前握了一下，又松开。
ritsu: 八年前。
osawa[normal]: ……
osawa[normal]: 现在是好的。每天傍晚，四点亮。
@hide
> 八年前。1997 年。
> 他没有说是几月。也没有说，坏了多久。
@set prologue_f_lamp
@return

# prologue_s_lamp2
: 月台尽头的那盏灯。铁皮灯罩上的雪，被风吹掉了一半。
> 「八年前，坏过。」大泽先生说完那一句，就再也没有说话。
@return

# prologue_s_farend
@if prologue_f_farend -> prologue_s_farend2
: 律走出了雨棚。
: 头顶一下子空了。雪直直地落下来，落在他的肩上、围巾上、睫毛上。脚下的积雪没过了鞋面，每一步都发出「咯吱」一声。
@se snowstep
: 月台的远端，一张长椅，一盏灯，一根装着红色按钮的柱子。再往前，就是铁轨伸进弯道的地方。
: 律站在那里。
: 很久。
@show sayo[normal] C
sayo[normal]: ……律君。
sayo[normal]: 鼻子冻红了哦。
ritsu: 嗯。
: 小夜没有催他。她走到他身边，把红围巾的一头绕过来，搭在了他的肩上。
sayo[normal]: 是这里吗？
ritsu: 不知道。
ritsu: 案卷上只写着「月台北端」。
@hide
: 雨棚下，有人在看着他们。律回头的时候，那个人已经转过身去了。
@set prologue_f_farend
@return

# prologue_s_farend2
: 月台远端。没有雨棚，只有雪。脚印一个一个落下去，又一个一个被新雪填平。
@return

# prologue_s_refuge
@if prologue_f_refuge -> prologue_s_refuge2
: 月台边缘的下方，混凝土的侧壁上，每隔一段就凹进去一块，黑洞洞的，像一排小小的门。
@show osawa[normal] C
osawa[normal]: 待避空间。
osawa[normal]: 掉下去，就钻进这里。缩成一团，列车就从头顶上过去。
osawa[normal]: 深六十厘米。高七十厘米。
: 律蹲下来，往最远的那一格看了一眼。凹槽里，有一根粗粗的铁管横着穿过去，上面盖着雪，把凹槽挡掉了一半。
osawa[normal]: 那一格，是排水管挡着。
osawa[normal]: 大人钻不进去。……小孩子，才钻得进去。
@hide
> 月台下的凹槽。掉下去的人，还有一个地方可以躲。
@get prologue_refuge
@set prologue_f_refuge
@return

# prologue_s_refuge2
: 月台下一排黑洞洞的凹槽。最远的那一格，排水管挡掉了一半。
@return

# prologue_s_button
@if prologue_f_button -> prologue_s_button2
: 远端的柱子上，齐胸高的地方，装着一只红色的圆按钮。外面罩着一层透明的塑料盖，盖上落了雪。
: 按钮下面的铭牌上写着：「列车紧急停止」。
@show osawa[normal] C
osawa[normal]: 紧急停止按钮。
osawa[normal]: 掀开盖子，按下去。进站的信号，就变红。警报会响。司机看见了，就拉紧急制动。
sayo[think]: 每一根柱子上都有？
osawa[normal]: 每隔一段，有一个。远端，就这一个。
ritsu: 现在还能用吗？
osawa[normal]: 能用。……列车不来了，也能用。
@hide
@set prologue_f_button
@return

# prologue_s_button2
: 红色的紧急停止按钮。透明的盖子上，雪积了薄薄的一层。
@return

# prologue_s_canopy
: 雨棚的木梁上，挂着一串串小彩灯，红的、绿的、金的，现在都暗着。
osawa: 酒店的彩灯。每晚十点，定时器点亮。半夜一点，熄。
osawa: 社长说，从二楼走廊尽头的窗户看出来，最漂亮。
@return

# prologue_s_track
: 单线铁轨从月台边伸出去，在远处拐了一个弯，消失在雪坡后面。
: 弯道后面是什么也看不见的。列车从那里拐出来以前，月台上的人，看不见它。
@return

# prologue_t_kariya_pf
@if prologue_m_kariya_pf -> prologue_t_kariya_pf2
@show kariya[normal] C
: 刈谷站在雨棚下，两手插在黑大衣的口袋里。他看着月台的远端，却没有往那边走。
kariya[normal]: 律君。
kariya[normal]: ……那边风大。别站太久。
ritsu: 您不过去看看吗？
kariya[normal]: 我在这个町住了十二年。这座车站，闭着眼睛也走得完。
kariya[normal]: 那天晚上的事，我在报告里都写了。
kariya[normal]: 你要是想看，回头我把能给你看的，都拿给你。
: 他说「能给你看的」的时候，声音很平。像是这句话已经说过很多遍了。
@hide
@set prologue_m_kariya_pf
@note kariya 道警港川署刑警，住在雾笛町。1997 年处理七濑修司之死，自称「恰好在站里，在等末班车，接一个从港川回来的朋友」。站在雨棚下，不往月台远端去。
@return

# prologue_t_kariya_pf2
kariya[normal]: 晚宴前我回家一趟。……律君，别着凉了。
@return

// ================= 白天导览：候车室 =================
# prologue_s_bell
@if prologue_f_bell -> prologue_s_bell2
: 检票口是一排木造的栅栏，中间一张宽宽的检票台，台面被几十年的车票和手掌磨得发亮。
: 如今，台上摆着茶壶、茶杯和一碟一碟的小点心。台子的一角，嵌着一只黄铜圈住的黑色按钮。
@show osawa[normal] C
osawa[normal]: 发车铃。
osawa[normal]: 以前，列车要开的时候，站员按这个。
: 他用白手套的食指，轻轻按了下去。
@se depart
: 全站的喇叭里，流出一段音乐盒似的旋律。八个小节，升上去，绕一个弯，又轻轻地落下来。
: 旋律的最后，一个女人的声音：「列车即将发车，请注意脚下。」
: 检票台后面，铃一边摆着茶杯，一边小声地跟着哼。哼到最后一个音，她才发现大家在看她，脸一下子红了。
rin[surprise]: 啊、对、对不起！听惯了，就……
osawa[normal]: 这个按钮，也接着站长室的放送机。
osawa[normal]: 放送机里有十个卡槽。按钮，能触发其中一个。以前是放「末班车即将发车」的录音。
osawa[normal]: 现在，只放这个旋律。……给客人听着玩。
@hide
@get prologue_bellbutton
@set prologue_f_bell
@return

# prologue_s_bell2
: 检票台上的发车铃按钮。黄铜圈被擦得锃亮。
> 按下去，全站都听得见。
@return

# prologue_s_timetable
: 一块老式的时刻表板。黑底，白色的字牌一块一块插在槽里。
: 「雾笛 发　上行　港川方面」……最下面一行：「末班　23:40 着」。
: 字牌边缘的漆已经剥落了。最后一行的「23:40」，比别的字牌新一点，像是后来又换过一次。
@return

# prologue_s_clock
: 大挂钟的钟摆一下一下地摆着。钟面上方刻着「昭和七年　雾笛驿」。
tsurumi: 那是开站时的原物！每周我亲自上一次弦！准得很！
@return

# prologue_s_speaker
: 天花板角落里，一只铁皮的广播喇叭，漆成了和墙一样的奶油色。
: 线从喇叭后面伸出来，顺着墙角，一直钻进站长室的门框里。
@return

# prologue_t_rin_gate
@if prologue_m_rin_gate -> prologue_t_rin_gate2
@show rin[smile] C
rin[smile]: 七濑先生！要喝茶吗？红茶、焙茶，还有酒店特制的海盐热可可！
ritsu: 焙茶。
rin[smile]: 好的！
: 她提起茶壶倒茶。动作很快，快得茶水差点溢出杯沿，她「哇」地一声把壶嘴抬起来。
: 倒茶的那只手，手背上有一块小小的、发亮的旧疤。
sayo[normal]: 铃酱，手上——
rin[normal]: 啊，这个？烫的。烤盘。干这一行，谁手上都有几块～
rin[smile]: 主厨手上有十几块呢！
: 她笑起来的时候，头发上那枚小发夹也跟着闪了一下。是一列小小的火车，银色的车头，后面拖着两节红色的车厢。
sayo[smile]: 发夹好可爱～小火车！
rin[normal]: ……嗯。
rin[smile]: 是哥哥送的。我小时候，他在……他很喜欢火车。
: 她把茶杯推到律的面前，又低头去摆点心碟。
rin[smile]: 检票台现在是茶点台。每天下午三点，我在这里给客人倒茶～
@hide
@set prologue_m_rin_gate
@note rin 酒店的见习甜点师，十八岁。说话快，容易脸红，会哼发车旋律。手背上有烫伤的小疤，头上别着哥哥送的列车形发夹。每天在检票台（茶点台）给客人倒茶。
@return

# prologue_t_rin_gate2
rin[smile]: 茶凉了的话，我再给您换一杯！
@return

# prologue_t_tsurumi
@if prologue_m_tsurumi -> prologue_t_tsurumi2
@show tsurumi[smile] C
: 鹤见背对着暖炉，把大衣的下摆撩起来烤着。
tsurumi[smile]: 七濑君！住得惯吗？北海道的冬天，东京人受不了吧！
tsurumi[normal]: 我啊，最怕冷。进屋第一件事就是生火。哪怕是转车台那间小屋，我也要先把炉子点上！
tsurumi[smile]: 明晚十点，「转车台点灯仪式」！我亲自在小屋里调试，电视台全程拍摄！
tsurumi[smile]: 这座车站，是我 2002 年买下来的。铁道公司要拆，我说不行！这是北海道的宝贝！
tsurumi[normal]: ……当然，维护费也是一大笔钱。哈哈哈！
: 他掏出怀表看了一眼，又「啪」地合上。
@set prologue_m_tsurumi
@note tsurumi 酒店老板，前北海旅客铁道区域经理。声音洪亮、爱讲排场。非常怕冷，「进屋第一件事就是生火」。明晚 22:00 要办转车台点灯仪式。
@return

# prologue_t_tsurumi2
tsurumi[normal]: 七濑君，别站在门口，冷风都灌进来了！
@return

# prologue_t_aoi
@if prologue_m_aoi_tour -> prologue_t_aoi2
@show aoi[smile] C
aoi[smile]: 律律！你看这棵圣诞树！挂的全是小火车！这个好上镜！
: 她举着相机连按了七八下，又把笔记本电脑在长椅上打开，屏幕上是一个粉色的博客页面。
aoi[normal]: 宫下先生说，办公室那边有 ISDN，借根线就能连。今晚开始直播～
aoi[smile]: 「葵在终点站」！标题好不好？
@set prologue_m_aoi_tour
@return

# prologue_t_aoi2
aoi[smile]: 律律，笑一个！……算了，你就那个表情也挺好。
@return

# prologue_t_miyashita
@if prologue_m_miyashita_tour -> prologue_t_miyashita2
@show miyashita[normal] C
miyashita[normal]: 侦探君。办公室那台 ISDN 终端，我看过了。
miyashita[normal]: 数据专用的老型号。只能上网，没有电话口。……这年头还用这个，草。
miyashita[normal]: 不过能用。能用就行。
: 他抱着笔记本电脑，缩在离暖炉最远的那张长椅上，屏幕又往下扣了一点。
@set prologue_m_miyashita_tour
@return

# prologue_t_miyashita2
miyashita[normal]: ……别看我的屏幕。
@return

// ================= 白天导览：站长室 =================
# prologue_t_osawa_sm
@if prologue_m_osawa_sm -> prologue_t_osawa_sm2
@show osawa[normal] C
: 站长室就在检票口旁边，一间不大的屋子。朝月台的窗，一张写字台，一面墙的书架，一面墙的机器。
osawa[normal]: 站长室。我在这里坐了三十一年。
osawa[normal]: 现在，是门房的屋子。
: 他把站长帽摘下来，拂了拂帽檐上的雪，又端端正正地戴了回去。
osawa[normal]: 东西，都还是车站的东西。……社长说，留着，有味道。
@set prologue_m_osawa_sm
@return

# prologue_t_osawa_sm2
osawa[normal]: 机器，请不要乱碰。
@return

# prologue_s_broadcast
@if prologue_f_broadcast -> prologue_s_broadcast2
: 左边的墙上，嵌着一台灰绿色的大机器。上面一排十个长方形的小窗口，每个窗口里插着一盘卡带。机器正面有一排旋钮、几只指针表，和一只钟面似的定时盘。
@show osawa[normal] C
osawa[normal]: 自动广播装置。放送机。1978 年的。
osawa[normal]: 十个卡槽。每一槽，一盘无限循环的卡带。放完，自己回到开头。
osawa[normal]: 每一槽，都可以定时。拨到几点，到点就放。
osawa[normal]: 也可以用检票口的发车铃按钮触发。
ritsu: 卡带里录的是什么？
osawa[normal]: 报站。「列车即将进站」「请勿靠近月台边缘」「末班车即将发车」……
osawa[normal]: 都是藤原小姐录的。雾笛站的播音员。她的声音，在这条线上响了二十多年。
: 他伸出白手套，在机器的外壳上轻轻抹了一下，抹掉了一层几乎看不见的灰。
osawa[normal]: 前年，她在港川走了。
@hide
> 十个卡槽。可以定时，也可以用按钮触发。
> 人不在跟前，也能让整座车站听见。
@set prologue_f_broadcast
@return

# prologue_s_broadcast2
: 放送机的定时盘。十根小指针，各自停在不同的刻度上。大部分都拨在「关」。
@return

# prologue_s_phone
@if prologue_f_ringcode -> prologue_s_phone2
: 写字台旁的墙上，挂着一台黑色的老式手摇电话。旁边是一块木框的交换板，上面只有一盏小小的红灯。
@show osawa[normal] C
osawa[normal]: 铁路专用电话。站长室、信号所、雾笛灯塔。三台话机，挂在同一条线上。
osawa[normal]: 不走外面的电话线。车站自己的线。
sayo[think]: 只有一盏灯？那怎么知道是谁打来的？
osawa[normal]: 听铃。
osawa[normal]: 打电话的人，摇曲柄，按规矩摇出振铃码。
osawa[normal]: 信号所打来，是「长、长」。
osawa[normal]: 灯塔打来，是「长、短、短」。
: 他用戴着白手套的手指，在桌沿上轻轻敲了两遍。嗒——，嗒——。嗒——，嗒，嗒。
osawa[normal]: 灯一亮，铃一响，听一下，就知道。
ritsu: 现在还有人打吗？
osawa[normal]: 信号所和灯塔，都没人了。……线还通着。
@hide
@get prologue_ringcode
@set prologue_f_ringcode
@return

# prologue_s_phone2
: 黑色的手摇电话。交换板上那盏红灯，暗着。
> 信号所「长、长」，灯塔「长、短、短」。
@return

# prologue_s_logbook
@if prologue_f_logbook -> prologue_s_logbook2
: 书架上整整齐齐地排着几十本硬皮的册子，书脊上用白漆写着年份。「昭和五十年」「昭和五十一年」……「平成九年」。
: 律的手指停在「平成九年」上。1997 年。
ritsu: 大泽先生。这一本，可以看看吗？
@show osawa[normal] C
osawa[normal]: ……
osawa[normal]: 站务日志。
osawa[normal]: 都是些天气。几点下雪，几点雪停，几号车晚点几分。
osawa[normal]: 没什么好看的。
: 他没有说「不行」。可他站在书架前面，站得笔直，一步也没有让开。
@hide
> 都是些天气。
> ……那天晚上，也是一个下雪的夜。
@set prologue_f_logbook
@return

# prologue_s_logbook2
: 「平成九年」的书脊。大泽先生站在它前面的样子，律还记得。
@return

# prologue_s_monitor
@if prologue_f_monitor -> prologue_s_monitor2
: 写字台的一角，放着一台小小的监视器和一台录像机。屏幕被分成四格：玄关、二楼走廊、月台、一扇后门。画面是黑白的，有点发灰。
: 画面的右下角，本该显示日期和时刻的地方，是一串跳动的乱码。
@show osawa[normal] C
osawa[normal]: 酒店的监控。玄关、二楼走廊、月台、甜点工房的后门。四个摄像头。
osawa[normal]: 录像机在这里，录二十四小时。
ritsu: 时间字幕……
osawa[normal]: 坏了好几年了。
osawa[normal]: 社长说，反正没人看。
@hide
@get prologue_monitor
@set prologue_f_monitor
@return

# prologue_s_monitor2
: 四分格的监视器。右下角的乱码一闪一闪的。
@return

# prologue_s_smwindow
: 站长室的窗朝着月台。从这里望出去，能看见整段雨棚，和雨棚外面一直延伸到远端的月台。
: 远端的那盏灯，在雪里很小，很远。
> 从这扇窗，看得见月台的尽头。
@return

// ================= 白天导览：调车场 =================
# prologue_t_osawa_yard
@if prologue_m_osawa_yard -> prologue_t_osawa_yard2
@show osawa[normal] C
: 站舍的北边，是一大片被雪盖平的调车场。铁轨在雪下若隐若现，像一张摊开的网。
osawa[normal]: 调车场。
osawa[normal]: 左边，扇形车库。中间，转车台。远处路堤上的小屋，是信号所。
osawa[normal]: 右边，保线小屋。侧线上那节木头车厢，是保线车。货物仓库，现在借给电视台放器材。
osawa[normal]: 以前，这里每天有十几趟车进进出出。
: 他说完，就站在那里，看着那片雪。看了一会儿。
@set prologue_m_osawa_yard
@return

# prologue_t_osawa_yard2
osawa[normal]: 雪地里有铁轨。请注意脚下。
@return

# prologue_s_cape
@if prologue_f_foghorn -> prologue_s_cape2
: 调车场的东北方向，海面上浮着一层薄薄的白雾。雾的那一头，一座白色的灯塔立在岬角上，小得像一根粉笔。
@se foghorn
: 呜——
: 低沉的一声，从海上传过来。不是很响，却像是从脚底下、从骨头里震上来的。整片调车场都在跟着响。
@show tsuji[smile] C
: 不知什么时候，辻跑了过来。他手里捏着一只秒表，眼睛盯着表盘。
tsuji[smile]: 雾笛！起雾的时候，它就自己叫！
tsuji[normal]: 嘘——等一下……二十八、二十九、三十——
@se foghorn
: 呜——
tsuji[smile]: 三十秒！正好三十秒一声！每一声两秒！我上回来就掐过，一秒都不差！
@show osawa[normal] C
osawa[normal]: 雾笛灯塔。站舍东北，一点七公里。
osawa[normal]: 沿海岸的小路，走过去，二十五分钟。涨潮的时候，沙滩那一段会淹到脚踝。
osawa[normal]: 起雾，就响。三十秒一声。整个半岛都听得见。
@hide
@get prologue_foghorn
@set prologue_f_foghorn
@return

# prologue_s_cape2
: 海上的雾散了一些。灯塔还立在那里，白得像一根粉笔。
> 一点七公里。三十秒一声。
@return

# prologue_s_signalbox
: 调车场北口的路堤上，一间小小的木屋，窗户黑着。屋顶上竖着一根细细的烟囱，没有烟。
osawa: 信号所。离站舍三百米。
osawa: 杠杆式的联锁。道岔、信号，都从那里扳。现在没人了。
@return

# prologue_s_maintcar
: 侧线上停着一节老旧的木造车厢，漆成了暗红色。车窗外面焊着一根根铁栅，车顶伸出一截铁炉的烟囱。
osawa: 保线车。以前冬天，保线的人住在里面。铁炉，长凳，能睡四个人。
osawa: 窗上的铁栅，是防熊的。……门的钥匙，在我这里。
@return

# prologue_s_barrel
: 保线车旁边，立着一只锈得发红的铁桶，桶底积着黑色的灰。
: 以前大概是烧废枕木、旧油布用的。
@return

// ================= 白天导览：转车台 =================
# prologue_t_osawa_tt
@if prologue_f_turntable -> prologue_t_osawa_tt2
@show osawa[normal] C
: 一个很大的圆形的坑，坑里横着一座钢桥。钢桥的一头，坐着一间小小的木屋，像一只蹲在桥头的鸟。
osawa[normal]: 转车台。直径十八米。坑深一米二。
osawa[normal]: 机车开上桥，桥绕着中心转，把车头掉个方向。
osawa[normal]: 北端那间，是操纵小屋。
: 他走到坑边，蹲下来，拍了拍桥端的一块铁。
osawa[normal]: 现在是电动的。还有一个「展示模式」。社长让人装的。
osawa[normal]: 小屋里有定时开关。拨好时间、拨好圈数，到点，桥就自己慢慢转。
osawa[normal]: 二十分钟，转一圈。
sayo[surprise]: 二十分钟？好慢～
osawa[normal]: 给客人看的。慢，才好看。
osawa[normal]: 转满了圈数，自己停回原位。南北向。
osawa[normal]: 停下以后，要在坑边，把锁定销插进桥头的销孔里。
: 他指了指坑边一根铁链拴着的粗铁销。
osawa[normal]: 不插，桥会被风吹得晃。……这是我的老习惯。
ritsu: 只有您会操作？
osawa[normal]: 定时开关，谁都会拨。……手摇，只有我会。
@hide
@get prologue_turntable
@set prologue_f_turntable
@return

# prologue_t_osawa_tt2
osawa[normal]: 停下以后，插销。……这是我的老习惯。
@return

# prologue_s_cabin
: 律踩着桥上的积雪，走到北端的操纵小屋前。门没锁。
: 屋里很窄，两个人站进去就转不开身。一张操纵台，一根铁操纵杆，台上方嵌着一只圆形的定时开关。
: 墙角是一只铸铁的小火炉，炉上坐着一把铝水壶。后壁上有一只挂衣服的铁钩。
: 另一面墙的挂架上，横挂着一把铁制的手摇曲柄，像一只大大的「Z」。
tsurumi: 七濑君！那屋子冷吧！我进去头一件事，就是把炉子点上！
: 鹤见的大嗓门从调车场那头远远地传过来。
> 两扇窗。从外面，能看见屋里的人。
@return

# prologue_s_pin
: 坑边，一根粗铁销拴在铁链上，铁链的另一头钉在地上。桥端有一个对应的销孔，现在插着它。
: 从坑边到桥端，隔着一段积雪的空地。站在坑边，够得着桥头，够不着小屋。
@return

# prologue_s_pit
: 圆坑里积了半尺厚的雪。钢桥的影子投在雪上，像一根表针。
@return

// ================= 白天导览：扇形车库 =================
# prologue_t_tsuji
@if prologue_f_k12 -> prologue_t_tsuji2
@show tsuji[shock] C
: 扇形车库里光线昏暗。一台黑色的蒸汽机车静静地停在一号车位上，像一头睡着的大兽。
tsuji[shock]: 是、是真的！K12-7！
tsuji[smile]: 雾笛线最后的蒸汽机车！1975 年停用！上次来看它，还是好多年前了！
: 他围着机车转了三圈，两台相机轮流举起来拍，快门声响个不停。
tsuji[smile]: 这是全国只剩两台的 K12！
tsuji[smile]: 七濑先生，您看这个动轮！这个连杆！保养得多好啊！这是有人一直在擦它！
tsuji[smile]: 后面这节是煤水车。能装十二吨水、五吨煤——这么大一个铁箱子，小孩子都能钻进去捉迷藏！
osawa: ……我擦的。每个月一次。
tsuji[surprise]: 大泽站长！您、您就是大泽站长！我九七年……
: 他说到一半，忽然停住了，咳了一声。
tsuji[smile]: ……我以前在杂志上见过您的照片！
@hide
@set prologue_f_k12
@note tsuji 见到 K12-7 激动不已。差点说出「我九七年……」，又改口。
@return

# prologue_t_tsuji2
tsuji[smile]: 最大的火车，最好的火车！我能在这儿拍一整天！
@return

# prologue_s_k12
: 黑色的锅炉擦得发亮，铭牌上铸着「K12-7」。驾驶室里，压力表的玻璃上落着一层薄灰，汽门把手却是亮的。
@return

# prologue_s_tender
: 机车后面连着一节方方正正的煤水车，上面盖着一大块油布，油布的边用绳子捆着。
: 掀开一角看，里面是空的煤槽，黑黢黢的，很深。
@return

# prologue_s_workbench
: 墙边的工作台上摆着油壶、棉纱和几把扳手。一本笔记本上，用铅笔记着「K12 保养　12/1　大泽」。
@return

// ================= 白天导览：保线小屋 =================
# prologue_s_poison
@if prologue_f_poison -> prologue_s_poison2
: 架子上，一排生锈的铁罐。其中一只的标签还认得出字：「硫酸尼古丁 40%」。字的旁边，画着一个黑色的骷髅。
: 罐口积着厚厚的一层灰。
@show osawa[normal] C
osawa[normal]: 别碰。
: 大泽的声音不大，却让伸手的辻缩回了手。
osawa[normal]: 七十年代，给沿线除虫用的。
osawa[normal]: 那东西，能毒死一头熊。
tsuji[shock]: 熊、熊……
osawa[normal]: 一直想扔。扔不了。要找专门的人来收。
@hide
@get prologue_poison
@set prologue_f_poison
@return

# prologue_s_poison2
: 画着骷髅的铁罐。罐口的灰还是厚厚的一层。
> 「能毒死一头熊。」
@return

# prologue_s_lanterns
: 墙上挂着一排旧马灯。玻璃罩上熏着黑，提手被手掌磨得发亮。
osawa: 雪夜巡线，提着它走。……现在用手电筒了。
@return

# prologue_s_tools
: 工具墙上挂着道钉锤、撬棍、扫雪的长柄扫帚，还有几把铲子。地上一箱生锈的道钉。
@return

// ================= 白天导览：货物仓库 =================
# prologue_t_shinonome
@if prologue_m_shinonome_tour -> prologue_t_shinonome2
@show shinonome[smile] C
: 货物仓库里，监视器、三脚架和一箱一箱的器材堆得满满的。东云戴着耳机，对着对讲机大声说话。
shinonome[smile]: 名侦探先生！看看我们的阵地！
shinonome[normal]: 明晚转车台点灯，佐仓在二楼阳台拍全景，我在下面拍特写。老板在小屋里一转一转——画面多好！
shinonome[normal]: 二十四号的圣诞派对，切最后一条雾笛卷！再后面……
: 他舔了舔拇指，翻着手里的分镜表。
shinonome[think]: 再后面还缺一个爆点。名侦探先生，您要是遇上点什么案子，第一个通知我啊！
@set prologue_m_shinonome_tour
@return

# prologue_t_shinonome2
shinonome[normal]: 画！我要的是画！
@return

# prologue_t_sakura
@if prologue_m_sakura_tour -> prologue_t_sakura2
@show sakura[normal] C
: 佐仓坐在器材箱上，用软毛刷一点一点地扫着镜头。半指手套的指尖上沾着一点灰。
sakura[normal]: 晚宴，东云让我从头拍到尾。花絮素材。
sakura[normal]: 时间码我对过了。和候车室的挂钟，一秒不差。
sakura[normal]: ……东云说，导演工作的样子也要拍进去。他自己的。
@set prologue_m_sakura_tour
@return

# prologue_t_sakura2
sakura[normal]: ……镜头上有雪，就什么也拍不清楚。
@return

# prologue_t_kiryu
@if prologue_m_kiryu_tour -> prologue_t_kiryu2
@show kiryu[normal] C
: 桐生靠在仓库门口，终于点上了那支烟。烟被海风一吹，斜斜地散开。
kiryu[normal]: 名侦探。你在月台那头站了很久。
ritsu: 您看见了？
kiryu[normal]: 干我们这行的，靠的就是看见别人在看什么。
: 他吸了一口烟，眯着眼看向月台的方向。
kiryu[normal]: ……这座车站，你别待太久。
kiryu[normal]: 不是什么好地方。对你来说。
ritsu: 为什么？
kiryu[normal]: 随口说说。
@set prologue_m_kiryu_tour
@return

# prologue_t_kiryu2
kiryu[normal]: 别看我。我就是出来抽根烟。
@return

# prologue_s_decks
: 编辑台旁边，并排放着两台便携式的 VHS 录放机，接着一台小监视器。
: 一堆录像带用橡皮筋捆着，标签上写着「雾笛 素材 #1」「#2」「空镜」。
@return

# prologue_s_monitors
: 一面墙上摞着四台监视器，屏幕都黑着，映出仓库顶上的吊灯。
@return

# prologue_s_printer
: 一台小打印机，旁边一叠打印纸和一只订书机。地上的纸篓里，扔着几张打废的台本。
@return

// ================= 白天导览：站前 =================
# prologue_s_shop
@if prologue_f_shop -> prologue_s_shop2
: 站前广场的对面，是一间关着门的小店。
: 铁皮的卷帘门拉到了底，门上有几道刷过又没刷干净的喷漆痕迹，看不出原来写的是什么。
: 门楣上的招牌褪成了浅灰，还勉强认得出四个字：「冰见洋菓子」。
: 卷帘门旁边的橱窗里，摆着一只落满灰的蛋糕模型。是一条蛋糕卷，表面的糖粉已经发黄了。
> 冰见。
> 和信上那个署名，同一个姓。
@se snowstep
: 有人从站舍里出来，踩着雪，从律的身后走过。
: 是铃。她抱着一只空托盘，低着头，走得很快，一眼也没有往那间店看。
: 走到站舍门口，她才停了一下，轻轻地呼出一口白气，推门进去了。
@set prologue_f_shop
@return

# prologue_s_shop2
: 冰见洋果子店的卷帘门。橱窗里那条落灰的蛋糕卷，像一张褪了色的老照片。
@return

# prologue_s_junction
: 玄关右侧的墙脚，钉着一只灰色的铁皮箱，箱门上印着电话公司的标志。
: 黑色的电话线从路边的电线杆上拉下来，钻进箱子，再从箱子里钻进墙里。
> 酒店的电话，是从这里进来的。
@return

# prologue_s_signboard
: 站舍正面挂着一块白底黑字的木站名牌：「KIRIBUE　雾笛」。左边一个小小的箭头：「港川」。右边，什么也没有。
: 终点站。右边没有下一站。
@return

# prologue_s_slope
: 一条坡道从广场边上往下伸，通向雾笛港。坡下的屋顶大多积着雪，烟囱里没有烟。
hamada: 雾笛町现在只剩两百来人啦。冬天大家都搬去港川。夏天才回来。
@return

# prologue_t_hamada
@if prologue_f_hamada -> prologue_t_hamada2
@show hamada[smile] C
: 浜田披着一件棉袄，在广场边扫雪。看见律，她把扫帚往雪里一插，凑了过来。
hamada[smile]: 侦探先生！明信片买了没有？小卖部今天上午我不在，下午你来啊～
: 她顺着律的视线，看了一眼对面那间关着门的店，声音压低了。
hamada[normal]: ……那家店啊。
hamada[normal]: 侦探先生不知道？以前很有名的。雾笛卷就是那家店做出来的。
hamada[dark]: 后来啊，出了那件事。站里一个年轻站员，把人推下了月台。……就是那家的儿子。
hamada[dark]: 推人下月台的站员家的店。电视上都播过的。后来就开不下去了。
: 她说「电视上都播过的」时，眼睛往旁边溜了一下，又溜回来。
ritsu: 推人下月台？
hamada[shock]: 哎呀，我可什么也没说！都是电视上说的！
hamada[smile]: 侦探先生，下午来买明信片啊～
@hide
> 「推人下月台的站员」。
> 2000 年的那期节目。……原来，是这么讲的。
@set prologue_f_hamada
@note hamada 小卖部老板娘，在站里开了三十年店。爱说闲话。小声说对面关门的冰见洋果子店是「推人下月台的站员家的店」，「电视上都播过的」。
@return

# prologue_t_hamada2
hamada[smile]: 一张一百日元！五张四百！便宜吧～
@return

// ================= 白天导览：甜点工房 =================
# prologue_t_rin_pat
@if prologue_f_rin430 -> prologue_t_rin_pat2
@show rin[smile] C
: 甜点工房里暖烘烘的，弥漫着黄油和焦糖的味道。铃站在大理石台前，正往一只大碗里打蛋白。
rin[smile]: 七濑先生！小夜姐！欢迎来到后台～
sayo[smile]: 哇，这是在做什么？
rin[normal]: 蛋白霜。明天的点心要用。……可是今天怎么打都打不硬，海边太潮了。
sayo[smile]: 我来帮忙！我手很稳的哦～
: 小夜接过打蛋器，用左手飞快地搅了起来。铃在旁边看着，眼睛一下子亮了。
rin[surprise]: 好、好快！小夜姐以前做过？
sayo[smile]: 吃过很多～吃得多了，就会了。
: 铃「噗」地笑了出来。
rin[smile]: 我每天早上四点半起来。烤炉要提前预热，黄油要提前拿出来软化，面团要醒……
rin[normal]: 主厨五点半才来。所以，酒店里每天第一个起床的，就是我。
ritsu: 四点半。冬天，天还黑着。
rin[smile]: 嗯。一个人在工房里，听着雾笛，挺好的。
: 她一边说，一边从台角拿起一卷白色的布胶带，撕下一截，在一只新裱花袋的袋口缠了一圈，用拇指压紧。
rin[normal]: 这样缠一下，袋子就不会从裱花嘴上滑下来了。
@hide
@set prologue_f_rin430
@return

# prologue_t_rin_pat2
rin[smile]: 小夜姐打的蛋白霜，比我打的还挺！
@return

# prologue_t_soma
@if prologue_m_soma -> prologue_t_soma2
@show soma[smile] C
soma[smile]: 七濑老弟！来来来，尝尝这个！刚出炉的边角料！
: 相马把一块切下来的蛋糕卷边塞进律手里，自己也塞了一块进嘴里，嚼得满脸是笑。
soma[smile]: 雾笛卷！海盐焦糖！这个配方啊，是我师父的。
soma[normal]: 我十六岁进他的店当学徒，揉了二十多年面。师父的手艺，我一辈子也赶不上。
: 他说着，看了一眼大理石台那边正在打蛋白的铃，又把目光收了回来。
soma[smile]: 现在嘛，在这儿做！客人吃得开心，师父在天上也开心！哈哈哈！
@set prologue_m_soma
@note soma 甜点主厨，豪爽、大嗓门，叫律「七濑老弟」。雾笛卷的配方是他师父的；十六岁进师父的店当学徒。
@return

# prologue_t_soma2
soma[smile]: 吃完了再来拿！管够！
@return

# prologue_s_oven
: 一座砖砌的大烤炉，炉门上的铁把手被磨得发亮。炉膛里还留着早上的余温。
@return

# prologue_s_keyboard
: 门边一块木钥匙挂板。「冷库」「后门」「冷藏柜」「仓库」……每把钥匙下面写着名字。
@return

# prologue_s_fridge
: 一台大冷藏柜，玻璃门后面一层一层码着蛋糕卷、奶油、一盘一盘的鸡蛋。
: 门上贴着一张手写的便签：「黄油　提前一小时拿出来！」
@return

// ================= 白天导览：小卖部 =================
# prologue_s_shelves
: 货架上摆满了明信片、铁道徽章、印着蒸汽机车的手帕和雾笛卷的包装盒。
: 明信片的架子上，有一种印着旧站舍的照片。木造的洋楼，雪里的月台。
> ……和父亲那一张，是同一张照片。
@return

# prologue_s_register
: 柜台后面放着一台老式的收银机，收银机前摆着一只圆凳。
: 坐在圆凳上数钱的人，正好背对着朝月台的那扇小窗。
@return

# prologue_s_kioskwindow
: 柜台后面有一扇朝月台开的小窗。窗台上积着一层灰，窗玻璃上贴着一张褪色的「末班车 23:40」。
@return

# prologue_tour_end
@bg waiting_room
@weather none
@filter dusk
@bgm calm
@caption 15:40 候车室
: 不到四点，天就黑了。北海道东部的冬天，太阳落得很早。
: 月台远端的那盏灯，准时亮了起来。从候车室的窗户望出去，像一颗很远的星星。
osawa: 导览，到此为止。
osawa: 晚宴，七点。在餐厅。
: 大泽摘下站长帽，向众人鞠了一躬，回站长室去了。
: 暖炉里的火噼噼啪啪地响着。离晚宴还有一段时间。
@freetime 1
@goto prologue_dinner

// ================= 告别晚宴 =================
# prologue_dinner
@bg dining
@filter none
@weather none
@bgm calm
@caption 19:00 餐厅
: 餐厅原是一等候车室。天花板上垂下一盏水晶吊灯，长桌铺着白桌布，角落里一架黑色的钢琴，一棵圣诞树挂满了金色的小铃铛。
: 拱形的大窗外，雪下得更大了。风卷着雪，一阵一阵地拍在玻璃上。
: 佐仓扛着摄像机站在墙角，镜头上的小红灯一直亮着。
@show tsurumi[smile] C
@se glass
tsurumi[smile]: 各位！各位！请安静一下！
tsurumi[smile]: 欢迎来到终点站酒店的告别晚宴！雾笛线七十三年，最后一周，有各位在，我鹤见征四郎，三生有幸！
tsurumi[smile]: 明天晚上十点，调车场的转车台，点灯仪式！转车台会亮起彩灯，慢慢地转上两圈！
tsurumi[smile]: 电视台全程拍摄！到时候，全日本都会看见这座车站最后的样子！
tsurumi[smile]: 干杯！
: 众人举起了杯子。东云在墙角对着对讲机喊：「好！就是这个！再来一次！」
@hide
@se door
: 门口吹进一阵冷风。刈谷拍着肩上的雪走了进来，摘下毛线帽。
@show kariya[normal] C
kariya[normal]: 抱歉，来晚了。
kariya[normal]: 从町里过来，雪已经没过膝盖了。暴风雪警报。
kariya[normal]: 鸣岬那一段的公路，傍晚六点就封了。道路管理处拉了链子，车一辆也进不来。
kariya[normal]: 今晚，谁也别想出半岛。
tsurumi[smile]: 那正好！今晚就住下！刈谷君的房间我早就留好了！
@hide
@get prologue_roadclosed
@bgm daily
: 晚宴热闹起来。
: 相马把一盘盘菜端上来，大嗓门报着菜名。辻在跟大泽讲 K12-7 的动轮，大泽一句话也插不进去。葵举着相机拍每一道菜，宫下在桌子底下偷偷开着笔记本电脑。
@show sayo[smile] L
@show rin[smile] R
sayo[smile]: 铃酱铃酱，甜点是什么？
rin[smile]: 秘密！……最后一道，九点整端上来。
rin[normal]: 社长说，九点，正好是这座车站以前最后一班上行车开出去的时间。
sayo[smile]: 好浪漫～
@hide
@caption 20:15 餐厅
: 浜田从前台那边回来，一边坐下一边嘟囔着。
@show hamada[normal] C
hamada[normal]: 给港川的妹妹打了个电话。我说雪太大，今晚住酒店，不回去了。
hamada[normal]: 她还在那头唠叨，说我一把年纪了还在外面野。哎呀，烦死了～
@hide
@get prologue_phonecall
> 20:15。前台的电话，打得通。
@caption 20:30 餐厅
: 晚宴吃到一半，人开始进进出出。
: 桐生叼着烟站起来，被鹤见一嗓子「餐厅禁烟！」吼了回去，就晃到了窗边。
: 辻说要去站前拍雪夜的站名牌，扛着三脚架出去了一趟。相马回工房去准备甜点，铃跟在他后面。
: 大泽出去看了看候车室的暖炉。宫下说回房拿电源线。葵去洗手间补妆。东云的对讲机一直在响，他出去又进来了两回。
> 谁都出去过。谁都回来了。
> ……也没有人在意，谁出去了多久。
@caption 20:58 餐厅
@se door
: 铃推着一辆点心车，从门口慢慢地进来。
: 车上是一整条雾笛卷，长得几乎占满了车面。表面的糖粉像一层薄雾，上面插着一根小小的蜡烛。
@show rin[smile] C
rin[smile]: 让、让各位久等了！最后一道甜点——雾笛卷！
: 众人鼓起掌来。鹤见站起身，掏出怀表，打开盖子。
tsurumi[smile]: 好！九点整，我们一起——
@hide
@goto prologue_owl

# prologue_owl
@bgm stop
@caption 21:00 餐厅
@wait 600
@se owl
: 天花板角落的喇叭里，响起了两小节旋律。
: 就是早上在检票口听过的那一段。发车旋律的最后两小节。
: 然后，「叮——」。
: 餐厅里一下子安静了。只剩下窗外的风声。
@bgm owl
owl: 各位／旅客。
owl: 感谢您／乘坐／雾笛线。
: 一个女人的声音。温和，平静，像在报站。
: 可是每一个词和下一个词之间，都有一道细细的缝。像一串被重新穿起来的珠子。
owl: 本次／列车的／终点站／是——
owl: 审判。
@se heartbeat
: 没有人说话。
: 铃捧着蛋糕刀站在点心车旁，一动不动。桐生站在窗边，嘴里那支烟忘了拿下来。
owl: 雾笛线，／已经／停车。
owl: 下一班／列车，／是／十二月／二十／五日的／首班车。
owl: 有／旅客／下车的／时候，／各位旅客，／请／到／候车室／检票。
owl: 检票／正确——／这位旅客，／请／在／保线车／等候。
owl: 检票／错误——／这位旅客的／车票，／六时，／向／所有的／旅客／公开。
owl: 十二月／二十四日，／二十三时／四十分。
owl: 末班车的／时刻。
@se heartbeat
: 律的手，在桌布下面握紧了。
> 十二月二十四日。二十三时四十分。
> 八年前，末班车进站的时刻。
owl: 请／确认／您的／车票。
owl: 请／确认／候车室的／时刻表。
owl: 本日／二十三时，／候车室，／检票。
owl: 请／注意／脚下。
@se chime
: 「叮——」
: 喇叭安静了下来。
@bgm tension
@show tsurumi[angry] C
tsurumi[angry]: ……什、什么东西！
tsurumi[angry]: 谁！谁在胡闹！桐生君！是你们电视台的把戏吧！
@hide
@show kiryu[normal] C
kiryu[normal]: ……不是我们。
kiryu[dark]: 要是我们，东云这会儿早就冲上去抢镜头了。
@hide
@show shinonome[surprise] C
shinonome[surprise]: 佐、佐仓！拍了吗？拍下来了吗？
shinonome[smile]: 好画！这是好画啊！
@hide
@show osawa[shock] C
: 大泽站在门边。他的脸色白得吓人。
osawa[shock]: ……藤原小姐。
osawa[shock]: 那是，藤原小姐的声音。
@hide
: 律已经站了起来。
ritsu: 大泽先生。广播是从哪里放的？
osawa[normal]: ……站长室。放送机。
ritsu: 刈谷先生。
kariya[normal]: 嗯。走。
@set owl_rules
@goto prologue_owl_board

# prologue_owl_board
@bg waiting_room
@bgm tension
@caption 21:03 候车室
: 众人涌进了候车室。
: 暖炉还烧着，圣诞树上的小火车还亮着。一切都和傍晚一样——除了那块时刻表板。
: 黑底的时刻表板上，原本写着「上行　港川方面」的那一排排白色字牌，全被换掉了。
: 新的字牌，一行一行地排着。字数正好合得上那段发车旋律的拍子。
@poem 第一班车，转盘转，转回来的不是来时的人。\n第二班车，蜡烛灭，甜甜的蛋糕苦苦的心。\n第三班车，雾笛响，响两遍的是谁的声音。
@poem 第四班车，灯又亮，屏幕里的人不是你。\n末班车，开走了——\n　　月台上，只剩下一盏灯。
@get prologue_song
: 时刻表板旁边的木柱上，用图钉钉着一张打印的告示。
@poem 夜枭的规则\n一、雾笛线已经停驶。下一班列车——救援——将在 12 月 25 日清晨到来。\n二、每当有旅客「下车」，全体旅客须在指定时刻到候车室「检票」：讨论、投票、指认凶手。\n三、检票正确：凶手被关进保线车，交给 25 日到来的警察。
@poem 四、检票错误：被指认者的车票——真名、照片、罪状——将在黎明 6:00 被贴上八百万板，寄给所有电视台；真凶将混在旅客中离开。\n五、12 月 24 日 23 时 40 分，末班车的时刻，夜枭将公布 1997 年 12 月 24 日的真相。\n\n　　　　　　　　　　　　　　　　夜枭
@get prologue_rules
@get prologue_broadcast
@show aoi[shock] C
aoi[shock]: 「下车」……是什么意思？
aoi[shock]: 八百万板……那个论坛？贴上去？我们的照片？
@hide
@show tsuji[shock] C
tsuji[shock]: 转、转盘……转车台？明天晚上的……
@hide
@show hamada[shock] C
hamada[shock]: 一九九七年……十二月二十四日……
: 浜田的脸，一下子没了血色。她往后退了一步，撞在了长椅上。
@hide
: 律看着最后一行。
: 「月台上，只剩下一盏灯。」
> 月台远端。那盏「八年前坏过」的灯。
@goto prologue_owl_sm

# prologue_owl_sm
@bg stationmaster
@bgm mystery
@caption 21:08 站长室
: 站长室的门没有锁。屋里没有人。
: 放送机的指针表上，一根指针还在轻轻地颤着，慢慢落回了零。
: 大泽走到机器前，弯下腰，一个窗口一个窗口地看过去。他的白手套停在第七个窗口上。
@show osawa[normal] C
osawa[normal]: 七号。
osawa[normal]: 定时，拨在二十一点。
: 七号窗口里，插着一盘卡带。灰色的外壳，没有标签。
osawa[normal]: 这一盘，不是车站的。
osawa[normal]: 其余九盘，是藤原小姐的报站带。我每一盘都认得。
@hide
ritsu: 能再放一遍吗？
: 大泽看了刈谷一眼。刈谷点了点头。
: 大泽按下七号卡槽旁边的一只按钮。
@se owl
owl: 各位／旅客。／感谢您／乘坐／雾笛线。
: 律闭上眼睛，听。
> 「各位」和「旅客」之间，底下的沙沙声，高了一点。
> 「感谢您」的声音很近，「乘坐」却远一些，像是在另一间屋子里录的。
> 一个词，一种底噪。一个词，一种远近。
: 律睁开了眼睛。大泽按停了机器。
ritsu: 这不是一个人对着话筒说出来的话。
ritsu: 是把旧的录音，一个词一个词地剪下来，再接起来的。
@show osawa[sad] C
osawa[sad]: ……「各位旅客」，是进站广播的开头。
osawa[sad]: 「感谢您乘坐雾笛线」，是到站广播的结尾。「请注意脚下」，是发车的。
osawa[sad]: 都是藤原小姐的。她 1989 年退休，前年在港川走了。
osawa[normal]: 只有「审判」……我不记得她说过这个词。
@hide
ritsu: 「审」和「判」之间，也有一道缝。
ritsu: 大概是从两个不同的词里，各剪了一个字下来。
@show kariya[think] C
kariya[think]: 所以它说的全是报站的话。「旅客」「车票」「下车」。
ritsu: 也说不出人名。所以它只能说「这位旅客」。
kariya[normal]: ……也说不出「杀人」。
: 屋里静了一下。
@hide
: 刈谷戴上手套，把七号卡槽里的卡带取了出来，装进一只证物袋里。
kariya[normal]: 这个，我先保管。
tsurumi: 把那台破机器的电源拔了！谁知道它还会放出什么来！
ritsu: ……拔掉也没用。
ritsu: 这个人想说话，总有办法。留着它，至少我们知道，声音是从哪里来的。
osawa: 放送机是车站的东西。……我看着它。
@get prologue_voice
@get prologue_timer
@goto prologue_tickets

# prologue_tickets
@bg guest_room
@bgm tension
@caption 21:15 二楼·东1号室
: 律回到房间。
: 床铺得整整齐齐，和早上离开时一模一样。他掀开枕头。
@se heartbeat
: 枕头下，压着一张硬纸片。
: 浅褐色的厚纸板，四角切圆，像是很久以前车站窗口卖的那种硬券车票。正面印着两行字。
@letter 雾笛　⇒　审判\n\n１号车
: 律把它翻过来。
@letter 说出真相的侦探。\n\n你的真相，烧掉了一家人。
@get prologue_ticket
> 烧掉了一家人。
> ……哪一家？
@bg waiting_room
@caption 21:20 候车室
: 一个接一个，所有人都拿着车票回到了候车室。
: 每一张，都在各自的枕头下面。连二楼东端员工宿舍里铃、相马、大泽、浜田的枕头下也有。
@show tsurumi[angry] C
tsurumi[angry]: 都拿出来！都给我拿出来看！有什么见不得人的！
tsurumi[angry]: 我先来！三号车！「你让一盏坏掉的灯，变成了一个人的『自杀』」——胡说八道！
: 他把车票往检票台上一拍。可他拍完以后，又很快地把它收进了马甲口袋里。
@hide
@show sayo[normal] C
sayo[normal]: 二号。「你也曾是判官。」
sayo[smile]: ……写得真简洁呢～
: 她笑着说，戴白手套的右手，却把车票捏得起了皱。
@hide
@show osawa[normal] C
osawa[normal]: 四号。「你改写了那一夜的站务日志。」
: 大泽念完，把车票放进胸前的口袋里，扣上了扣子。他没有再说一个字。
@hide
@show soma[angry] C
soma[angry]: 五号。「你知道师父的店是怎么没的，却在仇人的厨房里继续揉面。」
soma[angry]: ……什么玩意儿！
: 他把车票揉成一团，塞进了围裙的口袋里。
@hide
@show shinonome[smile] C
shinonome[smile]: 六号！「你剪掉了真相，只留下了争吵。」哈！好台词！谁写的？我要了！
@hide
@show sakura[normal] C
sakura[normal]: 七号。「你拍下了一切，却什么也没有看见。」
sakura[normal]: ……
@hide
@show miyashita[angry] C
miyashita[angry]: 八号。「你把一个家庭的地址，钉在了八百万人面前。」……垃圾文案，草。
: 他嘴上这么说，捏着车票的手指却在发抖。
@hide
@show kiryu[dark] C
kiryu[dark]: 九号。「你又写了一个『恶魔』的故事。第二次。」
kiryu[normal]: ……写得不错。比我写的强。
@hide
@show hamada[shock] C
hamada[shock]: 十、十号……「你看见了你没有看见的东西」……这、这是什么意思啊！我什么都不知道！
@hide
@show tsuji[shock] C
tsuji[shock]: 十一号……「你藏起了一卷录像带，因为你不该在那里」……
tsuji[shock]: 我、我是拍铁道的，录像带当然多啊！哈、哈哈……
@hide
@show kariya[normal] C
kariya[normal]: 十二号。
kariya[normal]: 「你站在离他三步远的地方。」
: 他念得很平静，念完，把车票翻过来看了看背面，又翻回去。
kariya[normal]: 1997 年那天晚上，我碰巧在站里等末班车，是离现场最近的警察。大概是说这个吧。
kariya[normal]: ……写这个的人，知道那件事。
@hide
@show aoi[surprise] C
aoi[surprise]: 十三号。「你转发了。只是转发。」……啊？转发什么？我每天都转发好多东西啊？
@hide
: 最后，所有人都看向检票台后面。
@show rin[sad] C
: 铃低着头，手里捏着一张车票。
rin[sad]: 十四号……
rin[sad]: 「你还活着。」
: 她念完，抬起头来，眼睛里一片茫然。
rin[normal]: ……我、我不知道这是什么意思。
soma[normal]: 丫头，别管它。疯子写的东西。
@hide
@get prologue_tickets
> 十四张车票。每一张，都放在今天早上才分好的房间里，那个人的枕头底下。
> 写这些字的人，知道每个人住在哪里。
@goto prologue_forum

# prologue_forum
@bg waiting_room
@bgm tension
@caption 21:25 候车室
@show aoi[shock] C
aoi[shock]: 律、律律！你看这个！
: 葵把笔记本电脑捧过来。一根长长的灰色线，从办公室的门缝里一直拖到候车室的长椅边。
aoi[shock]: 网还通着！我刚想发一篇「终点站惊魂夜」——可是论坛上已经……
@hide
@se typing
@forum on 【雾笛站】夜枭审判【実況】Part1
@post 1 名無しの夜枭 12/19(月) 21:00:03 ID:R7wQ0mKs|各位／旅客。／本次／列车的／终点站／是——／审判。
@post 2 名無しの夜枭 21:00:03 ID:R7wQ0mKs|一号 七濑律／二号 乌丸小夜／三号 鹤见征四郎／四号 大泽源藏／五号 相马彻／六号 东云隼人／七号 佐仓真绪
@post 3 名無しの夜枭 21:00:03 ID:R7wQ0mKs|八号 宫下透／九号 桐生冬马／十号 浜田照子／十一号 辻一平／十二号 刈谷宗弘／十三号 七海葵／十四号 早濑铃
@post 5 名無しの乗客 21:03 ID:pX2kL8eA|什么鬼ｗｗｗ新番宣？
@post 6 名無しの乗客 21:04 ID:Mm4tYq1C|七濑律？是那个「说出真相的侦探」？
@post 9 名無しの乗客 21:06 ID:Zc7nB3wR|雾笛站……那个推人下月台的车站吧
@post 12 名無しの乗客 21:09 ID:Qe0hV5sJ|判官女也在名单里ｗ宵鸦岛同窗会ｗ
@post 15 名無しの乗客 21:14 ID:Lr8dK2uN|有人在那边吗？实况呢？
@post 17 名無しの乗客 21:19 ID:Bw3cF6tP|1 楼的说话方式好恶心。车站广播？
@get prologue_thread
@show aoi[shock] C
aoi[shock]: 我的名字……「七海葵」。我在博客上从来只写「葵」的！
@hide
@show miyashita[shock] C
miyashita[shock]: ……
: 宫下盯着屏幕上「八号　宫下透」那一行，一句话也没有说。他的脸，比屏幕还白。
@hide
@show kiryu[think] C
kiryu[think]: 21:00:03。三帖，同一秒。广播响起来的同一刻。
kiryu[normal]: 人手是按不了这么快的。……跟那台放送机一样，早就准备好了。
@hide
: 帖子下面，新的回复正一条一条地冒出来。
@post 21 名無しの乗客 21:24 ID:Gt6yN0aE|在线人数爆了ｗｗｗ
@post 22 名無しの乗客 21:25 ID:Xk3mQ9vD|这个板子的人肉组，出动吧
@forum off
> 几十万人。
> 他们看得见我们。我们看不见他们。
@goto prologue_collapse

# prologue_collapse
@caption 21:30 候车室
@bgm stop
@se crash
@shake
: 轰——
: 一声闷响，从很远的地方传来。像是大地本身翻了个身。
: 候车室的窗玻璃哗啦啦地响，圣诞树上的小铃铛一齐抖了起来。大挂钟的钟摆晃了一下，又稳住了。
@bg rock_shed
@filter night
@weather blizzard
@caption 21:30 鸣岬·落石棚
: ——鸣岬。
: 暴风雪里，混凝土的落石棚，前段塌了下去。
: 山一侧的崖壁连着积雪，整片整片地压下来。棚顶断成了几截，巨石和雪埋住了铁轨，又一直滚到旁边的公路上。
: 没有人看见。
: 每年冬天，这一段都会塌一点。今年，塌得特别多。
@bg waiting_room
@filter none
@weather none
@bgm tension
@caption 21:35 候车室
@show tsuji[shock] C
tsuji[shock]: 鸣、鸣岬……是鸣岬的落石棚！那个声音，一定是落石棚！
@hide
@show tsurumi[angry] C
tsurumi[angry]: 报警！马上报警！
: 鹤见冲到前台，一把抓起电话的听筒。
@se phone
: 他把听筒贴在耳朵上。按了几下挂钩。又按了几下。
tsurumi[shock]: ……没有声音。
tsurumi[shock]: 什么声音都没有！
@hide
: 好几个人掏出了手机。屏幕的角上，都只有一个小小的叉。
aoi: 没信号……这里本来就没信号……
kariya: 律君。
@show kariya[normal] C
kariya[normal]: 电话线。从哪里进来的，你早上看过吧。
ritsu: 站前。玄关右边的墙脚。
kariya[normal]: 走。
@hide
@goto prologue_junction

# prologue_junction
@bg station_front
@filter night
@weather blizzard
@bgm investigate
@caption 21:45 站前广场
@se wind
: 门一开，暴风雪就灌了进来。
: 站前广场上一片白茫茫。路灯的光被雪搅成了一团晕，三步以外就看不清人影。
: 律和刈谷顶着风，摸到了玄关右侧的墙脚。
: 那只灰色的铁皮接线箱，箱门半开着，在风里一下一下地拍着墙。
: 刈谷打开手电筒。
@se heartbeat
: 箱子里，黑色的电话线被齐齐地剪断了。两截断头垂在箱底，像两根冻僵的手指。
: 律蹲下来，凑近了看。
> 剪口的铜芯，是亮的。
> 没有锈，没有发黑，也没有结霜。箱子里只落进了薄薄一层雪。
ritsu: 刚剪的。最多几个小时。
@show kariya[think] C
kariya[think]: 是。钳子剪的，一刀。……干脆利落。
: 刈谷把手电筒的光往地上扫了一圈。
: 接线箱周围的雪，被风吹得平平整整，像刚铺好的床单。
kariya[normal]: 脚印都盖住了。这种风，半个钟头，什么都留不下。
@hide
: 律站起来，回头看了一眼站舍。
: 二楼的窗户亮着几格灯。办公室的窗口下面，另一根黑色的线从电线杆上拉下来，钻进墙里。那一根，好好的。
> 电话线断了。
> 网线，却留着。
> ……这个人想让我们和外面说不上话。却又想让外面的人，看着我们。
@get prologue_junction
@goto prologue_net

# prologue_net
@bg waiting_room
@filter none
@weather none
@bgm tension
@caption 21:55 候车室
: 回到候车室，律的围巾上落满了雪，一进屋就化成了水。
: 葵的笔记本电脑前，围满了人。
@forum on 【雾笛站】夜枭审判【実況】Part1
@post 58 名無しの乗客 21:41 ID:Kp1wE7mZ|鸣岬落石棚坍塌，电视速报出来了
@post 63 名無しの乗客 21:46 ID:Rn5sH2oX|公路也埋了？那雾笛站岂不是孤岛ｗ
@post 70 葵☆现场 21:50 ID:Ay9fJ0cQ|我是名单上的十三号。我在雾笛站。电话被剪了，是真的。
@post 74 名無しの乗客 21:52 ID:Vu4bT8nL|本人降临ｗｗｗ
@post 81 名無しの乗客 21:54 ID:Hs2qM6kY|我替你们报警了。道警说塌方加暴风雪，进不去
@post 82 名無しの乗客 21:54 ID:Hs2qM6kY|最快也要等雪停、等除雪车。几天不好说
@post 85 名無しの乗客 21:55 ID:Wd7rP3gF|密室杀人开幕ｗｗｗ还没死人呢
@show tsurumi[angry] C
tsurumi[angry]: 那就用这根网线！打电话！叫警察！
@hide
@show miyashita[normal] C
miyashita[normal]: ……打不了。
miyashita[normal]: 办公室那台 ISDN 终端，数据专用的老型号，没有电话口。只能上网。
miyashita[normal]: 发帖、发邮件，可以。打电话，不行。
miyashita[think]: 网友替我们报了警。……这就是现在能做的全部了，草。
@hide
@show osawa[normal] C
osawa[normal]: 站长室的铁路专用电话，只通信号所和灯塔。
osawa[normal]: 两边，都没有人。
@hide
@forum off
: 没有人说话。
: 暖炉里的柴「啪」地爆了一下。窗外的风声越来越响，像有一列看不见的火车，一直不停地从站舍旁边开过去。
: 大挂钟的指针，指着九点五十七分。
: 离「检票」，还有一个小时。
@goto prologue_trial

// ================= 教学检票 =================
# prologue_trial
@bg waiting_room
@trial on
@bgm trial
@caption 23:00 候车室
@se clock
: 大挂钟敲了十一下。
: 十四个人，坐在候车室的长椅上。没有人约好，可是到了十一点，谁也没有缺席。
: 暖炉烧得通红。圣诞树上的小火车一闪一闪。葵的笔记本电脑放在长椅中间的小桌上，屏幕朝着众人。
: 检票台后面，铃给每个人倒了一杯热茶。她的手很稳，一滴也没有洒。
@forum on 【雾笛站】夜枭审判【実況】Part1
@post 203 名無しの乗客 22:58 ID:Ty5mR1kC|还有两分钟ｗ检票开始ｗ
@post 207 名無しの乗客 22:59 ID:Dq8nW4hS|没人死怎么检票？投谁？
@post 211 名無しの乗客 23:00 ID:Jf3vL9pA|投那个侦探啊。骗子侦探ｗ
tsurumi: 好了！我先说！
tsurumi[angry]: 这根本就是电视台的噱头！什么夜枭，什么审判！
tsurumi[angry]: 「真相追击」！你们就是靠这种东西吃饭的！先吓唬人，再拍下来，播出去！
kiryu: ……又来了。
kiryu[normal]: 社长，我们要是真想搞，会先跟你签合同。你那份出场费，可不便宜。
shinonome[smile]: 不过真的是好画啊！有没有人愿意对着镜头再说一遍「审判」？
sakura: ……东云。
hamada[shock]: 我、我不管是谁！我只想回家！
miyashita: ……先说清楚。我跟这事没关系。我只是来写东西的。
aoi[shock]: 那我的真名是谁贴出去的！我从来没在网上写过「七海」两个字！
: 众人的声音一下子乱成了一团。谁都在说，谁都没在听。
@post 215 名無しの乗客 23:01 ID:Cn6pE2xV|吵起来了ｗｗｗ
@post 216 葵☆现场 23:01 ID:Ay9fJ0cQ|大家在互相怀疑。好可怕。
: 律站了起来。
ritsu: 先把能确定的事，排出来。
: 候车室安静了一下。
ritsu: 夜枭是谁，我不知道。
ritsu: 可是今晚发生了什么、是怎么发生的——这些，有证据。
ritsu: 证据能告诉我们的事，先让证据说完。剩下的，再吵。
kariya: ……我赞成。
kariya[normal]: 作为警察，我也想先听听证据。
sayo[smile]: 那，规矩我来讲吧～这可是助手的工作。
sayo[normal]: 律君想说的是——不要用「觉得」，要用「证据」。
: 【检票须知】检票中，众人的发言里会出现橙色的「弱点」。从侦探手账里选出与它矛盾的证据，射向那个弱点——这叫「证言交锋」。发言可以暂停，也可以前后翻看。
: 【检票须知】「出示证据」：针对一个问题，从手账里选出一件证据作答。证据的说明里，常常藏着答案。
: 【检票须知】「录像逐帧」：用 ◀ ▶ 一帧一帧地看录像。每一帧下方的文字，就是画面里能看见的东西——找出与说法矛盾的那一帧。
: 【检票须知】「时刻表推理」：按发生的先后，依次点出每一件事。排对了，那件事的时刻才会显示出来。
: 【检票须知】「推理回廊」：连续回答几道题，把推理一步一步走到结论。
: 【检票须知】推理没有失败。答错只会损失一点「信念」，信念会慢慢恢复。连续答错会出现提示；再答错，正确的证据或选项会亮起来。
: 【检票须知】右上方是八百万板的实况帖，几十万人在看。他们说的话不一定对——可是在某些关键时刻，你的选择会决定：黎明时，谁的车票被贴出去。
sayo[smile]: 简单来说，就是「用证据说话」～律君最擅长的事！
sayo[normal]: ……还有，不要被右上角那些人带着走。
> 鹤见社长认定，那个声音是电视台做出来的。
> 可是大泽先生，听出了那是谁的声音。
@bgm debate
@game prologue_g1
@bgm trial
@shout ritsu 不对！
ritsu: 那不是变声器。
ritsu: 是雾笛站的老播音员，藤原小姐的声音。大泽先生，您听了二十多年，不会认错。
osawa: ……不会认错。
ritsu: 藤原小姐 1989 年退休，前年已经去世了。变声器，变不出一个去世的人的声音。
ritsu: 那是她当年录下的报站。有人把这些旧录音，一个词一个词地剪下来，再拼接起来。
ritsu: 每个词底下的杂音都不一样。远近也不一样。七号卡槽的卡带，大家刚才也听过了。
kariya: 是。我也听出来了。
ritsu: 所以，夜枭只能说报站里有的词。「旅客」「车票」「检票」「下车」。
ritsu: 它说不出任何一个人的名字。只能说「一号车票」「这位旅客」。
kiryu[think]: ……「下车」。说不出「死」，就说「下车」。
kiryu[normal]: 真够费劲的。我可没这份耐心。
@post 224 名無しの乗客 23:08 ID:Ux2sG7bM|拼贴录音？手工活？？
@post 226 名無しの乗客 23:09 ID:Pr9cY4dJ|这个年代谁还玩磁带ｗ
tsurumi[angry]: 哼！声音是旧录音，那又怎样！
tsurumi[angry]: 放出来的人总是活人吧！广播响的时候，桐生君根本不在座位上！我看得清清楚楚！
tsurumi[angry]: 他溜去站长室，按下了开关！
kiryu[dark]: ……我在窗边。想抽烟，被你吼回来了，记得吗？
tsurumi[angry]: 谁看见了！
: 律看向墙角。
ritsu: 佐仓小姐。晚宴，您从头拍到尾。
sakura: ……拍了。东云要的花絮。
sakura[normal]: 时间码和候车室的挂钟对过。一秒不差。
@get prologue_footage
: 佐仓把摄像机接到剧组的小监视器上，倒带，按下了播放。
> 鹤见社长说，广播响起的那一刻，桐生先生不在餐厅。
> 那就看「那一刻」。
@bgm debate
@game prologue_g2
@bgm trial
@shout ritsu 就是这一帧！
ritsu: 21:00:04。喇叭响起来，所有人都抬起了头。
ritsu: 镜头转向窗边——桐生先生就站在那里。叼着一支没点着的烟，手里攥着打火机和海灯，回头看着喇叭。
ritsu: 他的座位是空的。可是人，就在餐厅里。
kiryu[smile]: ……托你的福，名侦探。
kiryu[normal]: 第一次有人用录像替我作证。平时都是反过来的。
tsurumi[shock]: 那、那就是别人！有人趁着大家吃饭，溜进了站长室——
ritsu: 不需要。
> 广播响起的那一刻，站长室里一个人也没有。
> 可它还是在 21:00 整响了。
@game prologue_g3
@shout ritsu 请看这个！
ritsu: 放送机的七号卡槽。定时，拨在 21:00。
ritsu: 那台放送机，可以定时，到点就自己放。不需要有人在跟前。
osawa: ……是。这是放送机本来就有的功能。
ritsu: 卡带什么时候装进去的，定时什么时候拨好的——那都可以是在晚宴以前的任何时候。
ritsu: 所以，21:00 那一刻谁在哪里，说明不了什么。
ritsu: 桐生先生在窗边，这证明不了他就是夜枭。同样也证明不了，他不是。
kiryu[normal]: ……喂。
ritsu: 这对所有人都一样。
@post 241 名無しの乗客 23:15 ID:Ek4bN8qT|定时器ｗ用不着人在场ｗ
@post 243 名無しの乗客 23:16 ID:Ha7wZ1cX|那谁都有可能啊ｗ白查了ｗ
@post 245 名無しの乗客 23:16 ID:Oy3jK6mR|不，等等，这不是排除了「外面的人遥控」吗
tsuji[think]: 那、那电话呢？电话也是夜枭弄断的？
hamada[shock]: 电话不是被塌方压断的吗！轰隆一声，我魂都吓飞了！
> 浜田女士以为，电话是被塌方压断的。
> 可是那根线，是在哪里断的？
@bgm debate
@game prologue_g4
@bgm trial
@shout ritsu 不对！
ritsu: 电话线不是在鸣岬断的。
ritsu: 是在站前——玄关右边墙脚的接线箱里。箱门被撬开，线被钳子一刀剪断。
kariya: 我和律君一起看的。剪口的铜芯是亮的，没有锈，也没有结霜。是今晚剪的。
ritsu: 塌方压断的线，断口不会这么整齐。也不会断在离鸣岬十几公里的站前。
hamada[shock]: 那、那……就是外面的人！从港川开车过来，剪了线，又开回去！
kariya[normal]: 不可能。鸣岬的公路，傍晚六点就封了。我来的时候，链子已经拉上了。
kariya[normal]: 六点以后，没有车能开进半岛。
ritsu: 那就把今晚的事，按时刻排一遍。
@bgm debate
@game prologue_g5
@bgm truth
ritsu: 傍晚六点，公路封闭。外面的车，进不来了。
ritsu: 七点，晚宴开始。
ritsu: 八点十五分，浜田女士在前台打电话给港川——打得通。
hamada: ……是、是打通了……
ritsu: 九点，广播。九点半，塌方。
ritsu: 九点三十五分，鹤见社长拿起电话——不通了。十分钟后，我和刈谷先生在接线箱里看见了剪口。
ritsu: 电话线，是在 20:15 到 21:35 之间被剪断的。
ritsu: 那段时间，外面的车进不来。暴风雪里，从坡下最近的人家走上来，也要二十多分钟。
ritsu: 剪线的人，最可能是从这座站舍里走出去、又走回来的。
soma[shock]: 那段时间……晚宴吃到一半，大家进进出出的……
osawa: ……我出去看过暖炉。
tsuji[shock]: 我、我去站前拍了站名牌……
miyashita: 我回房拿过电源线。……别看我。
ritsu: 嗯。谁都出去过。所以这一条，也指认不了任何人。
@post 261 名無しの乗客 23:24 ID:Lg6tA2wE|这侦探什么都推不出来啊ｗｗｗ
@post 263 名無しの乗客 23:25 ID:Fz9pS5nB|骗子侦探又在拖时间
@post 264 名無しの乗客 23:25 ID:Vm1yR7kD|不，在一个一个排除。看下去
@bgm trial
shinonome[normal]: 名侦探先生，有一点我不服。
shinonome[normal]: 定时器、电话线，这些都好说。可那个帖子呢？
shinonome[smile]: 外面的人在网上开个帖子，谁都会！我在东京就能开！
shinonome[normal]: 说不定夜枭根本不在这里，在东京，在札幌，在哪儿的网吧里看着我们笑呢！
> 外面的人，也能开帖子。
> 可是，那个帖子里写了什么？
@game prologue_g6
@shout ritsu 请看这个！
ritsu: 实况帖的 1 楼到 3 楼，同一秒贴出来。夜枭贴出的，是我们十四个人的真名。
ritsu: 每个名字前面，写着车票号。而那些号码，和我们每个人枕头下的车票，一一对得上。
ritsu: 葵小姐在网上只用「葵」，宫下先生在网上不用真名。可是夜枭知道。
aoi[shock]: ……对。我从来没写过「七海」……
ritsu: 还有。房间，是今天早上八点我们到了以后，大泽先生才分的。
ritsu: 车票，却一张不差地放在了每个人自己的枕头底下——连员工宿舍也是。
ritsu: 知道我们每个人的真名。知道谁住哪一间房。
ritsu: 这些事，从东京的网吧里，是看不见的。
shinonome[surprise]: ……
miyashita[dark]: ……酒店的登记簿。邀请函的名单。
miyashita[normal]: 能看到这些的人，草，没几个。
ritsu: 把今晚的四件事，连起来。
@bgm debate
@game prologue_g7
@bgm truth
ritsu: 第一。那个声音，是雾笛站的旧广播录音，一个词一个词剪接成的。做这件事的人，手里有藤原小姐的录音，也有大把的时间。
ritsu: 第二。广播是站长室的放送机放的，七号卡槽的定时器拨在 21:00。装卡带的人，进过站长室。
ritsu: 第三。电话线是 20:15 以后，在站前被剪断的。那时候，外面的人进不来。
ritsu: 第四。夜枭知道我们每个人的真名，也知道我们每个人今晚睡在哪一张床上。
@se heartbeat
ritsu: 夜枭，就在这座车站里。
@bgm tension
: 候车室里，没有一个人说话。
: 暖炉里的柴「啪」地爆了一下。十四张脸被火光照着，每一张都在偷偷地看别人。
@post 271 名無しの乗客 23:31 ID:Kc4xE9uP|犯人在那十四个人里面？？？
@post 272 名無しの乗客 23:31 ID:Bt2nQ6sY|暴风雪山庄！！！本物来了！！！
@post 274 名無しの乗客 23:32 ID:Rw7gH3mA|我赌电视台的
@post 275 名無しの乗客 23:32 ID:Zp5kD1vL|我赌那个站长。一脸有事的样子
tsurumi[angry]: ……所以呢！是谁！
tsurumi[angry]: 说了这么多，你倒是说出来啊，七濑君！是谁！
ritsu: 我不知道。
tsurumi[shock]: ……什么？
ritsu: 证据只能说到这里。再往前一步，就是「觉得」了。
kiryu[normal]: ……说了一大圈，名侦探还是不知道是谁。
ritsu: 是。
kiryu[smile]: 好。我就喜欢你这一点。
kiryu[dark]: 六年前，宵鸦岛上，要是有人肯这么说一句「我不知道」——
: 他没有说下去。点着打火机，又合上了。
@bgm judge
: 律转过身，抬起头，看着天花板角落里那只奶油色的喇叭。
ritsu: 夜枭。
ritsu: 你在听吧。
: 喇叭没有回答。线顺着墙角，钻进站长室的门框里。
ritsu: 你要的是「检票」。好。
ritsu: 如果有人「下车」，我会在检票里找出真正的凶手。用证据，证明给所有人看——也证明给那几十万人看。
ritsu: 证明了，就把那个人关进保线车，交给二十五日来的警察。
ritsu: 而谁的车票，都不许贴出去。
ritsu: 一张也不许。
@se heartbeat
: 候车室里静得能听见雪落在窗上的声音。
kariya: ……我赞成。
kariya[normal]: 作为警察。被指认的人，由我来看着。等道警来了，我亲手交给他们。
sayo: 我也赞成～
sayo[normal]: ……一张也不许。
@post 281 名無しの乗客 23:36 ID:Gy8wM2fC|侦探跟夜枭谈条件ｗｗｗ
@post 283 名無しの乗客 23:36 ID:Nb3rT7eK|夜枭会理他？
: 检票台那边，铃把茶壶放回了台上。
@se owl
: 发车旋律的最后两小节。「叮——」
owl: 可以。
@se heartbeat
: 只有两个字。
: 喇叭安静了下来。可是那两个字，像一块冰，落进了每个人的领口里。
hamada[shock]: 它、它在听……它一直在听……！
tsurumi[shock]: ……
: 鹤见张了张嘴，什么也没说出来。他掏出怀表，打开，又合上，手指在表盖上抖着。
@post 290 名無しの乗客 23:37 ID:Wa5yK8nX|回、回话了？？？
@post 291 名無しの乗客 23:37 ID:Ep1dV4gZ|鸡皮疙瘩起来了
@post 293 名無しの乗客 23:38 ID:Js6cB9uH|「可以」ｗｗ夜枭大人好说话ｗｗ
> 它在听。
> 它听见了我说的每一个字。然后，回答了。
> ……就在这间屋子里，或者离这里很近的地方。
@forum off
@trial off
@bgm stop
: 十一点四十分。
: 大挂钟的指针，指着八年前末班车进站的时刻。
: 没有列车进站。窗外只有暴风雪，一直下，一直下。
@goto prologue_night

// ================= 深夜 =================
# prologue_night
@bg waiting_room
@filter night
@weather none
@bgm sad
@caption 12月20日 0:05 候车室
: 人都散了。
: 有人把房门锁了两道，有人把椅子抵在了门后。鹤见吼着「明天的仪式照常举行」上了楼。刈谷说他要在站长室守着放送机，过一会儿再去睡。
: 候车室里只剩下暖炉的火光，和圣诞树上一闪一闪的小火车。
: 律坐在长椅上。小夜坐在他旁边，两只手捧着一只空了的茶杯。
@show rin[normal] C
rin[normal]: 七濑先生，小夜姐……还不睡吗？
: 铃从检票台后面走出来，抱着一摞洗好的茶杯。
rin[normal]: 茶具我收走啦。我明天四点半还要起来……要是再不睡，蛋白霜又要打不起来了。
sayo[smile]: 铃酱，晚安～别怕哦。
rin[smile]: ……嗯。
: 铃对他们鞠了一躬。她走到检票口的时候，停了一下，回头看了一眼那块时刻表板。
: 然后，她轻轻地哼着什么，消失在了员工通道的门后。
@hide
: 暖炉里的火，小了下去。
@show sayo[normal] C
sayo[normal]: ……律君。
ritsu: 嗯。
sayo[normal]: 这个人……和我当年很像。
@se heartbeat
: 她的声音里，没有「～」。
sayo[normal]: 广播。不露脸。规则。审判。把所有人关在一个出不去的地方，再告诉他们：你们要自己审判自己。
sayo[dark]: 宵鸦岛上，我就是这么做的。一步一步，一模一样。
sayo[normal]: 连说话的方式都像。冷冰冰的，好像在念一篇早就写好的东西。
sayo[sad]: 可是底下……很难过。
ritsu: 你听得出来？
sayo[sad]: 听得出来。
sayo[normal]: 不一样的地方只有一个。
sayo[normal]: 我那时候，至少还是用自己的声音说话的。
sayo[sad]: 这个人，连自己的声音都不肯用。一个字一个字，借别人的。
sayo[sad]: ……像是不敢。
: 她把右手放在膝盖上。白手套的指尖，轻轻地蜷了起来。
@hide
: 律从大衣的内袋里，取出那张明信片。
: 暖炉的火光照在背面那一行字上。看了八年，每一笔都认得。
: 「二十六日见。」
ritsu: 小夜。
ritsu: 八年前，父亲在这座车站里，等着什么。
ritsu: 他写了「二十六日见」。他订好了回东京的票。他说要给我带北海道的蛋糕。
ritsu: 然后，他在月台上下去了。
sayo[normal]: ……
ritsu: 今天，有一个人，把我们所有人都叫到了这里。用那天晚上的车站，用那天晚上的时刻。
ritsu: 那个人知道那一夜的什么。
ritsu: 也许，知道的比我多。
@show sayo[normal] C
sayo[normal]: 所以，你要留下来。
ritsu: 嗯。
sayo[normal]: 就算这里的人，每一个都有一张写着罪名的车票。
ritsu: 嗯。
ritsu: 包括我。
: 小夜看着他。过了一会儿，她把红围巾解下来，绕了一圈，围在了律的脖子上。
sayo[smile]: ……那我也留下来。助手的工作嘛～
sayo[normal]: 律君。
sayo[normal]: 这一次，我站在你这边。从一开始就是。
@hide
: 律把明信片收回了大衣的内袋，贴着胸口放好。
: 窗外，暴风雪还在下。
: 月台远端，那盏灯，在雪里，亮着。
@goto prologue_interlude

// ================= 幕间「八百万板」一 =================
# prologue_interlude
@fade out
@bgm stop
@bg black
@fade in
@wait 800
@title 八百万板|一
@bg black
@filter none
@weather none
@bgm owl
@forum on 【雾笛站】夜枭审判【実況】Part1
: ——几十万个看不见的人，在看。
@post 412 名無しの乗客 12/20(火) 00:12 ID:Tk7nP2wE|侦探说「我不知道」ｗｗｗ名侦探（笑）
@post 415 名無しの乗客 00:13 ID:Lc3rY8mA|这不就是那个骗子侦探吗。自己老爸的案子都敢在记者会上抖出来的
@post 416 名無しの乗客 00:13 ID:Gw5sK1vB|>>415 七濑修司就是那个掩盖案子的刑警吧
@post 419 名無しの乗客 00:14 ID:Ux9dF4qN|然后他老爸就死在雾笛站。报应ｗ
@post 421 名無しの乗客 00:15 ID:Pm2hZ6cT|等等，「真相追击」2000 年那期我看过。站员推的
@post 422 名無しの乗客 00:15 ID:Pm2hZ6cT|打了马赛克，但是蛋糕店的招牌都拍进去了
@post 425 名無しの乗客 00:16 ID:Ry4bW7jK|那期的解说，就是名单上的九号吧ｗｗ当事人全员集合ｗ
@post 428 名無しの乗客 00:17 ID:Ae8vM3sX|现场的电视台自导自演说，我还是不信是假的
@post 430 名無しの乗客 00:18 ID:Qs1yL5gH|电视台会把自己的导演写成「剪掉了真相」？没那么傻吧
: 谁在骂。谁在笑。谁在打赌。
@post 436 名無しの乗客 00:21 ID:Hj6pC9nV|十四号「早濑铃」是谁？查不到
@post 438 名無しの乗客 00:22 ID:Bk2tE7wR|酒店员工吧。十八岁，见习甜点师（葵的博客上有照片）
@post 441 名無しの乗客 00:23 ID:Xn4mQ8dS|「你还活着」这句最恐怖。什么意思
@post 445 名無しの乗客 00:25 ID:Zf7gV2kP|判官女也在ｗ宵鸦岛的判官 vs 雾笛站的夜枭ｗ梦之对决ｗ
@post 447 名無しの乗客 00:26 ID:Wq3cR6hY|>>445 我赌判官女就是夜枭。前科犯
@post 448 名無しの乗客 00:26 ID:Ld9sN1tB|>>447 她 21:00 在餐厅，录像拍到了啊
@post 449 名無しの乗客 00:27 ID:Wq3cR6hY|>>448 定时器ｗ刚才侦探自己说的ｗ谁都有可能ｗ
: 一条帖子，被几百条盖了过去。又一条帖子，被几百条盖了过去。
@post 455 名無しの乗客 00:41 ID:Ox5jT8mE|十三号七海葵……这不就是去年转那个「雾笛站的诅咒」帖子的博客吗
@post 457 名無しの乗客 00:43 ID:Ag2wY4pC|啊，「推人下月台的站员一家」那个？
@post 458 名無しの乗客 00:44 ID:Ox5jT8mE|对。还配了照片的那个
@post 462 名無しの乗客 00:52 ID:Vs7kH3nU|管它的。等着看黎明谁的车票先被贴出来ｗ
@post 466 名無しの乗客 01:08 ID:Ct1rB6qW|鸣岬的现场照片出来了。整个棚子都塌了
@post 467 名無しの乗客 01:09 ID:Ct1rB6qW|除雪车都过不去。这几天谁也进不去
@post 471 名無しの乗客 01:33 ID:Np8fL2xZ|有人想过吗，名单上那些人是真人。有家里人的
@post 472 名無しの乗客 01:34 ID:Ru3gK9sD|>>471 圣人君子请回ｗ
@post 473 名無しの乗客 01:34 ID:Ib6vT1mH|>>471 那你别看啊ｗ
: 那一条，没有人再回复。
@post 480 名無しの乗客 02:15 ID:Ke4yW7pR|还有人醒着吗
@post 481 名無しの乗客 02:17 ID:Dm9nC2sF|醒着。睡不着
@post 482 名無しの乗客 02:20 ID:Ke4yW7pR|北海道现在零下十度吧。那些人在那个车站里，睡得着吗
@post 488 名無しの乗客 03:41 ID:Ty2hS5bL|顶一下。明天还要上班
: 天快亮的时候，帖子慢了下来。
: 屏幕上，最新的一条，停在 03:41。
: 很久，很久，没有新的回复。
@wait 1200
@se post
@post 489 名無しの夜枭 12/20(火) 04:46 ID:hT4nC9vZ|各位／旅客，／早上好。
@post 490 名無しの夜枭 04:46 ID:hT4nC9vZ|本日／二十二时，／转车台。／请／注意／脚下。
@wait 1200
: 雾笛站的第一个早晨，就要来了。
@forum off
@fade out
@bg black
@fade in
@chapterend
`
});
