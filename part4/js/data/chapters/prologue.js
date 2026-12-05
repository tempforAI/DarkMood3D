/* 序章「不归谷」 —— 2008 年 9 月 19 日（周五）午后 ～ 9 月 20 日 0:05
 * 设计稿：docs/chapters/prologue.md（分钟级时间线、导览路线、证据表、教学审判流程、伏笔位置、与圣经的偏差）
 */
DM.registerChapter({
  id: 'prologue',
  title: '序章',
  name: '不归谷',
  next: 'ch1',
  start: 'prologue_start',

  evidence: {
    prologue_letter: { name: '杜鹃的信', icon: 'letter',
      desc: '八月底寄到七濑侦探事务所的信。白色信封，没有寄信人地址，邮戳是中部地方的一个山间小镇。正文是打印的，只有两行：「十四年前的判决里有一个错误。请您来看看。」署名也是打印的：「杜鹃」。信里另附一张不归谷监狱酒店的宣传单，背面用打印的字写着：「9 月 19 日 13:20，鹃川口站前，有酒店的车。」' },
    prologue_clipping: { name: '报纸的复印件', icon: 'note',
      desc: '和信装在同一个信封里的一张复印件。2000 年的一份地方报纸，社会版：「盂兰盆之鬼　死刑确定」——1994 年盂兰盆夜，不归谷鹃川的芦苇滩上，十七岁的高中生槙野千夏被勒死；最高法院驳回被告人鸣泷一树的上诉。报道的角落里有一张被告人的小照片：短发，瘦，看着镜头，像是不知道该做什么表情。' },
    prologue_keyboard: { name: '前台的钥匙板', icon: 'key',
      desc: '前台柜台后墙上的大钥匙板。每间客房（改装的牢房）有两把钥匙：一把交给客人本人，一把挂在这里，按舍串成一串，每个钩子下面写着番号。前台夜里不一定有人。刑场院门的钥匙不挂在板上——只有久住和黑须各有一把，蜂谷有一把备用。（久住的说明）' },
    prologue_cuckoo_clock: { name: '杜鹃钟', icon: 'cuckoo_clock',
      desc: '中央看守所穹顶下的柱子上挂着的布谷鸟钟。胡桃木，屋形，屋檐下的小门里住着一只木杜鹃：整点叫几下报几点，半点叫一下。钟摆上刻着一朵小小的雏菊。死刑囚鸣泷一树 2001～2003 年在狱中木工场做的，今年由他的妹妹鸣泷雏捐给酒店。分针总是慢——每天慢三四分钟。雏：「它总是慢。」' },
    prologue_dome: { name: '木穹顶', icon: 'fire',
      desc: '中央看守所八角形的高穹顶是木结构，明治末年的老木头，干透了。久住：「看守所内，禁止明火。烟也不行。」看守所里只有电灯；停电的时候，只能靠发电机供电的工作灯和手电。' },
    prologue_watch: { name: '看守台', icon: 'baton',
      desc: '中央看守所正中高起的看守台。站在台上，五道铁栅门后的五条走廊一眼就能望穿——放射状监狱的设计。台上有值班桌、值班日志（最后一本停在 2004 年 3 月）、一支圆珠笔，台边的钩子上挂着一根旧警棍。久住：「从这里能看见每一条走廊。看守不睡觉。」' },
    prologue_latch: { name: '客房的门闩与手电', icon: 'door',
      desc: '改装成客房的牢房：铁门外面有锁（钥匙两把），里面新装了一道黄铜门闩——从里面闩上，外面就算有钥匙也推不开。门上留着窥视孔和送饭口。每间客房的桌上放着一支手电筒，久住：「山里常停电。」' },
    prologue_solitary: { name: '独居房', icon: 'cage',
      desc: '四舍二楼，旧死刑囚房。比客房更窄、更暗。厚铁门只能从外面上锁；里面没有门闩，也没有门把手。天花板上一盏小灯昼夜不灭，高处一线小窗。久住：「从里面，什么也做不了。」' },
    prologue_toolbook: { name: '木工场的工具借用簿', icon: 'book',
      desc: '五舍一楼木工场，工具架旁挂着的借用簿：日期、工具名、借出时刻、归还时刻、签名。工具架上每一件工具（凿子、刨子、锥子……）下面都用白漆画着轮廓，少了哪一件一眼就看得出来。久住：「借了就要写。这是规矩。」' },
    prologue_lightwell: { name: '惩罚房的采光井', icon: 'window',
      desc: '五舍半地下的惩罚房（暗房）：2.0 米乘 2.4 米，天花板高 2.6 米，没有窗，门从走廊一侧用铁闩闩上，隔音。天花板角落有一口铁格栅的采光井，一直通到中庭的地面，井口的格栅比中庭的地面略低，盖着落叶网。地上一个排水孔。久住：「采光井通到地面。下大雨的时候……」他没有说下去。' },
    prologue_generator: { name: '柴油发电机', icon: 'fuel',
      desc: '锅炉房里的柴油发电机。山谷外线停电时由它供电。蜂谷：「满箱三十升，一小时烧六升，五个钟头。停了电，我就得每五个钟头来喂它一回。」燃料箱上有油位表，底部有排放阀；旁边是一排油桶和一台手摇泵。蜂谷每小时在墙上的巡视日志里记一次雨量和油位。' },
    prologue_trapdoor: { name: '踏板与检修插销', icon: 'lever',
      desc: '执行室地板正中的踏板：红框，约 1.1 米见方，下面是落差约 2.6 米的地下室。由按钮室的电磁锁控制。蜂谷：「这个机关我修过。」去年它生了锈落不下来，是他钻到底下上的油。踏板下面有一根检修用的插销，插上了，按钮怎么按都落不下来。' },
    prologue_knot: { name: '刑务官结', icon: 'noose',
      desc: '执行室天花板的铁环上垂下的绞索（酒店展示用的旧绳）。绳圈上的结打得很特别，一圈压一圈，像一节一节的竹子。久住：「刑务官结。这种结，只有我们会打。解开很难。」' },
    prologue_buttons: { name: '三个按钮', icon: 'buttons',
      desc: '按钮室的墙上并排三个黑色的大按钮，铜框，上方一盏红灯。三名刑务官同时按下，只有一个真正连着踏板的电磁锁，谁也不知道是哪一个。久住：「是为了让人睡得着觉。」他说这句话的时候，白手套在发抖。' },
    prologue_exit: { name: '搬出口', icon: 'door',
      desc: '刑场地下室后墙的矮铁门，遗体从这里运出去。门闩在里面，又粗又涩。久住：「搬出口从里面上闩，一年开不了一次。」门外是一条没铺路面的后巷。导览时久住拉开门闩给众人看了一眼，又亲手闩上了。' },
    prologue_redclay: { name: '后巷的红土', icon: 'mud',
      desc: '刑场内墙外侧、贴着外墙的一条窄巷，约 60 米，沿内墙通到厨房后院的柴堆。没铺路面，是红土；雨一下就成了泥。只有这里是红土——中庭是砂石，锅炉房那一侧是水泥地。小夜的鞋尖踩了一下，就沾上了一圈红泥。' },
    prologue_ledger: { name: '执行记录簿', icon: 'book',
      desc: '资料室长桌上摊开的皮面执行记录簿。最后一行：「2003 年 9 月 24 日　9 时 33 分　执行　鸣泷一树（38）」，下面是立会检察官、所长、医务官和教诲师的签名栏，以及「执行担当刑务官　三名」。久住：「其中一名，是本人。」' },
    prologue_experience: { name: '执行体验', icon: 'testimony',
      desc: '晚宴上黑须宣布：明晚 22:00，刑场举行「执行体验」。踏板上挂一个套着白头巾的沙袋假人，由三位客人同时按下三个按钮，「亲身体会那一刻」。三个人明天下午抽签决定。由前刑务官久住主持。东京的电视台会来采访。' },
    prologue_lastcall: { name: '最后一通外线电话', icon: 'phone',
      desc: '晚宴中的 20:45，黑须离席去前台，20:50 给东京的电视台打完了电话（敲定执行体验的采访），20:55 回到食堂。电话打得通——这是今晚最后一次确认外线正常。谷里没有手机信号，这是唯一的外线。' },
    prologue_broadcast: { name: '杜鹃的广播', icon: 'radio',
      desc: '21:00 整，喇叭里三声布谷，然后是一个平板、没有起伏的声音，像宣读判决书：宣告开庭、念规则与杜鹃之歌、念出十四个人的称呼番号与罪状，最后说「本日二十三时，中央看守所，开庭」「每夜零时，本庭点名」。只叫番号，不叫名字，自称「本庭」。\n有坂：学校电脑教室里给看不见字的学生用的读屏软件，就是这个声音。江间：每个音节的长度几乎一样，人说话做不到。\n律 21:02 跑到放送室时，声音还在响——屋里一个人也没有。' },
    prologue_laptop: { name: '放送室的笔记本电脑', icon: 'laptop',
      desc: '管理栋二楼放送室，调音台旁一台黑色的笔记本电脑。屏幕锁着，要密码。一根音频线从它的耳机孔插进调音台的「外部输入」；分区开关全部拨在「全馆」。旁边的老式卡座是空的，没有磁带。机身是温的，USB 口上插着一个白色的小盒子。久住：「这不是本馆的东西。」放送室的门锁坏了，谁都进得去。' },
    prologue_rules: { name: '杜鹃的规则', icon: 'note',
      desc: '贴在前台墙上、旧监狱组织图上面的一张打印告示，判决书的格式。黑须 20:50 在那里打电话时还没有；21:06 律从放送室下来时，已经贴在那里了。\n一、本谷已与外界隔绝。直到台风过去、道路打通，任何人不得离开。\n二、每有一人「被执行」，全体到中央看守所开庭：审理、评议、表决。\n三、判决正确：被告人收监于独居房，交给到来的警察。\n四、判决错误：被判有罪者的「判决书」——真名、照片、罪状——将寄往全国的报社与电视台。真凶无罪，离开本谷。\n五、9 月 24 日 9 时 33 分——鸣泷一树被执行的时刻——本庭宣读「真正的判决」。\n（广播里另有一句：每夜零时，本庭点名。）' },
    prologue_song: { name: '杜鹃之歌', icon: 'note',
      desc: '告示下半张印着的六行字，广播里也念了一遍：\n一声杜鹃，戴上白头巾，台上站着的不是他。\n二声杜鹃，看守不睡觉，看守看见的是谁。\n三声杜鹃，雨落进暗房，敲门的人没人回答。\n四声杜鹃，灯灭了，黑暗中有人睁着一只眼。\n末声杜鹃，十三级台阶——\n不如归去，不如归去。' },
    prologue_card: { name: '律的称呼番号卡', icon: 'numcard',
      desc: '一舍一号（律的客房）枕头下的硬纸卡片，像旧监狱里挂在囚衣胸前的名牌。正面：「被告人　一舍一号」。背面：「你也曾让无辜的人走上十三级台阶。」' },
    prologue_pillow: { name: '枕头下的笔记本', icon: 'testimony',
      desc: '18:50，律回房换湿透的衬衫，顺手把笔记本塞到了枕头底下（他的老习惯）——那时枕头下除了笔记本，什么也没有。之后他锁上门去了食堂，钥匙一直在身上。21:10 掀开枕头：番号卡压在笔记本的上面。' },
    prologue_cards: { name: '众人的称呼番号卡', icon: 'numcard',
      desc: '十四个人的枕头下都有一张（所长室、前台后的宿直室、锅炉房旁蜂谷的小屋也是）。番号就是房间号：\n一舍一号 律「你也曾让无辜的人走上十三级台阶」／一舍二号 小夜「你也曾以审判之名，设下一座孤岛」／一舍三号 吉良「你给一个活人起了一个鬼的名字」／一舍四号 有坂「你看见了你被告诉要看见的东西」\n二舍一号 御堂「你判了，然后你选择不看」／二舍五号 江间「你在报告上改了一个字」／二舍六号 城之内「你把一张纸锁进了柜子」／二舍七号 柏木「你放弃了一个证人」\n三舍八号 鬼塚「你用二十三天，造了一个凶手」／三舍九号 雏「你也按下了按钮」／三舍十号 圆城「你为他念了最后一段经」\n所长室 黑须「你把一个人的死，卖了两次」／宿直 久住「你按下了按钮，五年来每晚都在洗手」／锅炉 蜂谷「你用一句谎话，换了三个月的刑期」' },
    prologue_sparekeys: { name: '挂错的备用钥匙', icon: 'key',
      desc: '久住的证言：晚宴期间（19:00～20:30）前台没有人——他在食堂上菜。20:30 他回前台做夜间点检，发现一舍的备用钥匙串挂在了二舍的钩子上。他以为是哪位客人拿着玩，挂回原处，没有声张。钥匙一把也没有少。' },
    prologue_light: { name: '黑须看见的光', icon: 'testimony',
      desc: '黑须的证言：21:20，他回所长室找自己的番号卡，从窗口往下看，前庭里有「一道光，一晃一晃的」，朝门卫室那边去了。他说那是外面开进来的车的车灯。' },
    prologue_cutline: { name: '被剪断的电话线', icon: 'cable',
      desc: '21:50，正门门卫室朝前庭一侧的外墙上，灰色的电话接线箱。箱门开着，进谷的外线被齐齐剪断。剪口的铜芯发亮，一点锈也没有，雨水还没来得及把它泡暗——是今晚剪的。箱子在正门的里面（墙内）。前台的电话 21:45 已经没有声音。' },
    prologue_gatelog: { name: '正门出入记录', icon: 'logbook',
      desc: '门卫室里蜂谷记的出入记录（9 月 19 日）：\n11:40 面包车返回（江间、御堂、鸣泷）。上锁。\n12:30 鬼塚（自驾）到达。13:10 城之内（自驾）到达。\n14:00 面包车返回（七濑、乌丸、吉良、有坂、柏木）。上锁。\n14:20 圆城住持（步行）到达。上锁。\n19:00 大门、小门上锁。钥匙随身。（蜂谷）\n21:50 门卫室检查电话接线箱（蜂谷、久住、七濑）。正门未开。\n正门的钥匙只有一把，挂在蜂谷的裤腰上。外墙是五米高的红砖墙。' },
    prologue_collapse: { name: '隧道的塌方', icon: 'testimony',
      desc: '21:40，南方一声闷响，随即停电。22:10 蜂谷开面包车载律和鬼塚开进鹃川隧道：南口被泥石和断木封死，一直堵到洞顶。没有火药味（鬼塚），滚下来的石头上长着青苔。蜂谷：「那座山本来就有裂缝。去年梅雨，南口就塌过一回小的，路封了三天。」' },
    prologue_photos: { name: '吉良的连拍（晚宴）', icon: 'camera',
      desc: '吉良用数码相机拍下的晚宴照片。20:58 黑须回来第二次干杯，她一口气拍到了 21:00 以后。相机里的时刻是她自己设的，未必准——可是喇叭响起的那一刻，所有人都抬起了头，那一张一看就知道。' }
  },

  explore: {
    prologue_tour: {
      title: '不归谷监狱·导览',
      mode: 'free',
      start: 'rotunda',
      places: ['front_desk', 'rotunda', 'watch_desk', 'cellblock', 'cell', 'solitary', 'workshop', 'punish_corridor', 'punish_cell', 'bath', 'boiler_room', 'courtyard'],
      custom: {
        cellblock: { bg: 'cellblock', name: '一舍走廊', area: 'wings' },
        cell: { bg: 'cell', name: '一舍一号（律的客房）', area: 'wings' },
        solitary: { bg: 'solitary', name: '四舍二楼·独居房', area: 'wings' },
        punish_cell: { bg: 'punish_cell', name: '惩罚房（第二间）', area: 'wings' }
      },
      weather: 'rain',
      spots: {
        front_desk: [
          { anchor: 'key_board', label: '钥匙板', run: 'prologue_s_keys' },
          { anchor: 'phone', label: '黑色电话', run: 'prologue_s_phone' },
          { anchor: 'chart', label: '旧组织图', run: 'prologue_s_chart' },
          { anchor: 'clock', label: '墙上的挂钟', run: 'prologue_s_deskclock' }
        ],
        rotunda: [
          { anchor: 'clock', label: '杜鹃钟', run: 'prologue_s_clock' },
          { anchor: 'dome', label: '穹顶', run: 'prologue_s_dome' },
          { anchor: 'speaker', label: '广播喇叭', run: 'prologue_s_speaker' },
          { anchor: 'chairs', label: '围成一圈的椅子', run: 'prologue_s_chairs' }
        ],
        watch_desk: [
          { anchor: 'railing', label: '看守台的栏杆', run: 'prologue_s_watch' },
          { anchor: 'baton_hook', label: '钩子上的警棍', run: 'prologue_s_baton' },
          { anchor: 'log', label: '值班日志', run: 'prologue_s_watchlog' }
        ],
        cellblock: [
          { anchor: 'cells_left', label: '牢房的铁门', run: 'prologue_s_celldoors' },
          { anchor: 'end_window', label: '走廊尽头的高窗', run: 'prologue_s_endwindow' },
          { anchor: 'catwalk', label: '二楼的铁走廊', run: 'prologue_s_catwalk' }
        ],
        cell: [
          { anchor: 'latch', label: '黄铜门闩', run: 'prologue_s_latch' },
          { anchor: 'desk', label: '桌上的手电', run: 'prologue_s_flashlight' },
          { anchor: 'marks', label: '墙上的刻痕', run: 'prologue_s_marks' },
          { anchor: 'window', label: '铁栅小窗', run: 'prologue_s_cellwindow' }
        ],
        solitary: [
          { anchor: 'door', label: '厚铁门', run: 'prologue_s_solitary' },
          { anchor: 'lamp', label: '天花板的小灯', run: 'prologue_s_sollamp' },
          { anchor: 'futon', label: '薄被褥', run: 'prologue_s_solfuton' }
        ],
        workshop: [
          { anchor: 'ledger', label: '工具借用簿', run: 'prologue_s_tools' },
          { anchor: 'tool_rack', label: '工具架', run: 'prologue_s_rack' },
          { anchor: 'photo', label: '泛黄的照片', run: 'prologue_s_wsphoto' },
          { anchor: 'shavings', label: '刨花', run: 'prologue_s_shavings' }
        ],
        punish_corridor: [
          { anchor: 'bolt2', label: '门外的铁闩', run: 'prologue_s_bolt' },
          { anchor: 'slot2', label: '送饭口', run: 'prologue_s_slot' },
          { anchor: 'library_door', label: '书库的门', run: 'prologue_s_library' }
        ],
        punish_cell: [
          { anchor: 'lightwell', label: '天花板角落的格栅', run: 'prologue_s_lightwell' },
          { anchor: 'drain', label: '排水孔', run: 'prologue_s_pdrain' },
          { anchor: 'walls', label: '水泥墙', run: 'prologue_s_pwalls' }
        ],
        bath: [
          { anchor: 'plug_hook', label: '池边的挂钩', run: 'prologue_s_plug' },
          { anchor: 'tub', label: '大浴池', run: 'prologue_s_tub' },
          { anchor: 'window', label: '蒸汽痕的高窗', run: 'prologue_s_bathwindow' }
        ],
        boiler_room: [
          { anchor: 'generator', label: '柴油发电机', run: 'prologue_s_generator' },
          { anchor: 'log_board', label: '巡视日志', run: 'prologue_s_patrollog' },
          { anchor: 'rain_gauge', label: '雨量计', run: 'prologue_s_raingauge' }
        ],
        courtyard: [
          { anchor: 'gallows_gate', label: '内墙的铁门', run: 'prologue_s_gallowsgate' },
          { anchor: 'lightwell', label: '地上的格栅', run: 'prologue_s_cylightwell' },
          { anchor: 'drain', label: '排水沟', run: 'prologue_s_cydrain' }
        ]
      },
      people: {
        front_desk: [ { char: 'kuzumi', run: 'prologue_t_kuzumi1', x: 250 } ],
        rotunda: [ { char: 'hina', run: 'prologue_t_hina1', x: 380 }, { char: 'mido', run: 'prologue_t_mido1', x: 120 } ],
        cellblock: [ { char: 'kira', run: 'prologue_t_kira1', x: 360 } ],
        cell: [ { char: 'sayo', run: 'prologue_t_sayo1', x: 220 } ],
        workshop: [ { char: 'arisaka', run: 'prologue_t_arisaka1', x: 300 } ],
        punish_corridor: [ { char: 'kashiwagi', run: 'prologue_t_kashiwagi1', x: 90 } ],
        punish_cell: [ { char: 'ema', run: 'prologue_t_ema1', x: 140 } ],
        boiler_room: [ { char: 'hachiya', run: 'prologue_t_hachiya1', x: 380 } ],
        courtyard: [ { char: 'onizuka', run: 'prologue_t_onizuka1', x: 90 }, { char: 'enjo', run: 'prologue_t_enjo1', x: 400 } ]
      },
      done: {
        need: ['flag:prologue_f_keys', 'flag:prologue_f_phone', 'flag:prologue_f_clock', 'flag:prologue_f_dome', 'flag:prologue_f_watch',
               'flag:prologue_f_latch', 'flag:prologue_f_solitary', 'flag:prologue_f_tools', 'flag:prologue_f_lightwell',
               'flag:prologue_f_bath', 'flag:prologue_f_generator'],
        run: 'prologue_tour_mid',
        prompt: '久住看了看表：「接下来，是刑场。」跟上去吗？'
      }
    },

    prologue_gallows: {
      title: '刑场',
      mode: 'free',
      start: 'kyokai_room',
      places: ['kyokai_room', 'execution_room', 'button_room', 'viewing_room', 'gallows_basement', 'back_alley'],
      weather: 'rain',
      spots: {
        kyokai_room: [
          { anchor: 'altar', label: '小佛坛', run: 'prologue_g_altar' },
          { anchor: 'chairs', label: '两把椅子', run: 'prologue_g_chairs' },
          { anchor: 'curtain', label: '蓝色的帘子', run: 'prologue_g_curtain' }
        ],
        execution_room: [
          { anchor: 'trapdoor', label: '红框的踏板', run: 'prologue_g_trapdoor' },
          { anchor: 'noose', label: '垂下来的绞索', run: 'prologue_g_noose' },
          { anchor: 'stairs', label: '往下的楼梯', run: 'prologue_g_stairs' },
          { anchor: 'window', label: '大玻璃窗', run: 'prologue_g_exwindow' }
        ],
        button_room: [
          { anchor: 'buttons', label: '三个按钮', run: 'prologue_g_buttons' },
          { anchor: 'panel', label: '配电箱', run: 'prologue_g_panel' }
        ],
        viewing_room: [
          { anchor: 'glass', label: '玻璃与帘子', run: 'prologue_g_glass' }
        ],
        gallows_basement: [
          { anchor: 'exit_door', label: '矮铁门', run: 'prologue_g_exit' },
          { anchor: 'coffin', label: '白木棺', run: 'prologue_g_coffin' },
          { anchor: 'trap_above', label: '头顶的活板', run: 'prologue_g_trapabove' }
        ],
        back_alley: [
          { anchor: 'mud', label: '红土', run: 'prologue_g_mud' },
          { anchor: 'woodpile', label: '巷子尽头的柴堆', run: 'prologue_g_alleywood' }
        ]
      },
      people: {
        kyokai_room: [ { char: 'enjo', run: 'prologue_t_enjo2', x: 140 } ],
        execution_room: [ { char: 'hachiya', run: 'prologue_t_hachiya2', x: 400 } ],
        button_room: [ { char: 'kuzumi', run: 'prologue_t_kuzumi2', x: 400 } ],
        viewing_room: [ { char: 'mido', run: 'prologue_t_mido2', x: 330 } ],
        gallows_basement: [ { char: 'onizuka', run: 'prologue_t_onizuka2', x: 280 } ],
        back_alley: [ { char: 'sayo', run: 'prologue_t_sayo2', x: 220 } ]
      },
      done: {
        need: ['flag:prologue_f_kyokai', 'flag:prologue_f_trapdoor', 'flag:prologue_f_knot', 'flag:prologue_f_buttons',
               'flag:prologue_f_viewing', 'flag:prologue_f_exit', 'flag:prologue_f_redclay'],
        run: 'prologue_gallows_end',
        prompt: '久住摘下帽子，又戴上：「刑场，到此为止。」离开刑场吗？'
      }
    },

    prologue_free: {
      title: '自由行动',
      mode: 'free',
      start: 'rotunda',
      places: ['rotunda', 'front_desk', 'dining', 'kitchen', 'director_room', 'visiting_room', 'courtyard', 'front_gate', 'chapel', 'archive', 'boiler_room'],
      weather: 'rain',
      spots: {
        rotunda: [ { anchor: 'clock', label: '杜鹃钟', run: 'prologue_f_clock2' } ],
        front_desk: [ { anchor: 'key_board', label: '钥匙板', run: 'prologue_f_keys2' } ],
        dining: [
          { anchor: 'windows', label: '雨打着的高窗', run: 'prologue_f_dwindow' },
          { anchor: 'slogan', label: '墙上的标语', run: 'prologue_f_slogan' }
        ],
        kitchen: [
          { anchor: 'flour', label: '面粉袋', run: 'prologue_f_flour' },
          { anchor: 'back_door', label: '后门', run: 'prologue_f_backdoor' }
        ],
        director_room: [
          { anchor: 'poster', label: '海报', run: 'prologue_f_poster' },
          { anchor: 'liquor', label: '酒柜', run: 'prologue_f_liquor' }
        ],
        visiting_room: [ { anchor: 'holes', label: '玻璃上的通话孔', run: 'prologue_f_holes' } ],
        front_gate: [
          { anchor: 'junction_box', label: '门卫室墙上的灰箱子', run: 'prologue_f_junction' },
          { anchor: 'camphor', label: '老樟树', run: 'prologue_f_camphor' }
        ],
        chapel: [
          { anchor: 'altar', label: '佛坛', run: 'prologue_f_chapelaltar' }
        ],
        archive: [
          { anchor: 'panels', label: '监狱史展板', run: 'prologue_f_panels' },
          { anchor: 'ledger', label: '执行记录簿', run: 'prologue_f_ledger2' }
        ]
      },
      people: {
        rotunda: [ { char: 'hina', run: 'prologue_p_hina', x: 380 } ],
        front_desk: [ { char: 'kuzumi', run: 'prologue_p_kuzumi', x: 250 } ],
        dining: [ { char: 'jonouchi', run: 'prologue_p_jonouchi', x: 150 }, { char: 'arisaka', run: 'prologue_p_arisaka', x: 360 } ],
        kitchen: [ { char: 'ema', run: 'prologue_p_ema', x: 200 }, { char: 'sayo', run: 'prologue_p_sayo', x: 320 } ],
        director_room: [ { char: 'kurosu', run: 'prologue_p_kurosu', x: 260 } ],
        visiting_room: [ { char: 'mido', run: 'prologue_p_mido', x: 240 } ],
        courtyard: [ { char: 'kashiwagi', run: 'prologue_p_kashiwagi', x: 90 } ],
        front_gate: [ { char: 'onizuka', run: 'prologue_p_onizuka', x: 80 } ],
        chapel: [ { char: 'enjo', run: 'prologue_p_enjo', x: 240 } ],
        archive: [ { char: 'kira', run: 'prologue_p_kira', x: 120 } ],
        boiler_room: [ { char: 'hachiya', run: 'prologue_p_hachiya', x: 380 } ]
      },
      done: {
        need: ['flag:prologue_m_hina', 'flag:prologue_m_kurosu', 'flag:prologue_m_onizuka', 'flag:prologue_m_jonouchi', 'flag:prologue_m_ema',
               'flag:prologue_m_kira', 'flag:prologue_m_mido', 'flag:prologue_m_kashiwagi', 'flag:prologue_m_enjo', 'flag:prologue_m_arisaka',
               'flag:prologue_m_hachiya'],
        run: 'prologue_free_end',
        prompt: '雨声大了。离晚宴还有一点时间。'
      }
    }
  },

  games: {
    prologue_g1: {
      type: 'debate', title: '证言交锋（练习）',
      ammo: ['prologue_laptop', 'prologue_broadcast', 'prologue_keyboard', 'prologue_cards'],
      lines: [
        { who: 'kurosu', expr: 'angry', text: '还用审？就是你，吉良！你带了一盘{录音带}，塞进放送室的卡座里，到点一放！' },
        { who: 'kira', expr: 'surprise', text: '我的录音笔{一直在我口袋里}！喏，你看！我要是有这么好的料，早就登出去了！' },
        { who: 'onizuka', expr: 'angry', text: '录音也好什么也好，按开关的总得有个人。{那个丫头}，九点前后可不在桌上。' },
        { who: 'jonouchi', expr: 'normal', text: '放送室的门{锁是坏的}。谁都进得去。这一点，倒是事实。' }
      ],
      answer: { line: 0, weak: 0, ammo: 'prologue_laptop' },
      hint: '律在放送室看见的卡座里，装着什么？声音是从哪台机器里出来的？',
      wrong: '……不对。这件证据推翻不了那句话。'
    },
    prologue_g2: {
      type: 'frames', title: '录像逐帧（练习）', src: '吉良的数码相机',
      prompt: '鬼塚说，广播开始的时候，雏不在食堂。喇叭响起的那一刻，她在哪里？',
      frames: [
        { tc: '20:58:31', ch: 'DSC_0412', bg: 'dining', text: '长桌上首，黑须举着酒杯站着，嘴张得很大，拐杖靠在椅背上。久住背着手立在他身后。桌子右侧，雏的座位空着，杯子里的茶还冒着热气。' },
        { tc: '20:59:02', ch: 'DSC_0413', bg: 'dining', text: '镜头转向厨房的门。门上的小圆窗里透出灯光，窗后有一个模糊的人影，低着头，看不清是谁。门边的地上有一小滩水。' },
        { tc: '20:59:40', ch: 'DSC_0414', bg: 'dining', text: '城之内低头看手表。鬼塚耳朵上夹着一支没点的烟，朝黑须翻了个白眼。柏木的杯子空了，正伸手去够酒瓶。' },
        { tc: '21:00:02', ch: 'DSC_0415', bg: 'dining', text: '所有人都抬起了头，望着墙角旧收音机上方的广播喇叭。厨房门口，雏两手提着一把大搪瓷水壶，半个身子还在门里，也仰着脸看喇叭。' },
        { tc: '21:00:09', ch: 'DSC_0416', bg: 'dining', text: '画面晃得厉害。七濑律的背影冲出食堂的门，久住跟在后面。黑须的酒杯倒在桌上，酒流到了桌边。' },
        { tc: '21:00:41', ch: 'DSC_0417', bg: 'dining', text: '雏把水壶放在长桌上，双手垂着站在桌边。小夜回头望着门口。圆城的念珠停在指间。' }
      ],
      answer: 3,
      hint: '找喇叭刚响起的那一张：所有人都在抬头的那一刻。画面里能看见雏吗？',
      wrong: '……这一张，说明不了喇叭响起「那一刻」她在哪里。'
    },
    prologue_g3: {
      type: 'present',
      prompt: '「那就是别的什么人，在楼上对着话筒念的。」——那个声音不是人念的，放送室里也没有人。能证明这两点的证据是——',
      answer: 'prologue_broadcast',
      hint: '有坂和江间说过那个声音是什么。律跑到放送室的时候，声音停了吗？屋里有人吗？',
      wrong: '……不对。要找的是关于「那个声音」本身的证据。'
    },
    prologue_g4: {
      type: 'compare', title: '调书对照（练习）',
      prompt: '把正门的出入记录，和黑须先生刚才的证言对照着读。右边哪一处，与左边的记录对不上？',
      left: { title: '正门出入记录（门卫室，蜂谷记）', lines: [
        '11:40　面包车返回（江间、御堂、鸣泷）。上锁。',
        '12:30　鬼塚（自驾）到达。13:10　城之内（自驾）到达。',
        '14:00　面包车返回（七濑、乌丸、吉良、有坂、柏木）。上锁。',
        '14:20　圆城住持（步行）到达。上锁。',
        '19:00　大门、小门上锁。钥匙随身。（蜂谷）',
        '21:50　门卫室检查电话接线箱（蜂谷、久住、七濑）。正门未开。'
      ] },
      right: { title: '黑须隆之介的证言（23:10，吉良记录）', lines: [
        '九点二十分，我在{所长室的窗口}往下看。',
        '前庭里有{一道光}，一晃一晃的，往门卫室那边去了。',
        '那是{车灯}！有一辆车{从正门开进来了}！',
        '是吉良的{同伙}，开车进来，剪了电话线！'
      ] },
      answer: { line: 2, weak: 1 },
      hint: '晚上七点以后，正门是什么状态？钥匙在谁身上？——前庭里本来就停着几辆车，「车灯」本身并不矛盾。',
      wrong: '……这一处和出入记录并不矛盾。'
    },
    prologue_g5: {
      type: 'debate', title: '证言交锋（练习）',
      ammo: ['prologue_pillow', 'prologue_sparekeys', 'prologue_latch', 'prologue_keyboard'],
      lines: [
        { who: 'jonouchi', expr: 'normal', text: '番号卡？{下午导览的时候}就放好了。那时候，每一间客房的门都开着。' },
        { who: 'onizuka', expr: 'angry', text: '放卡的人手里有{每一间的钥匙}？笑话。那就是管钥匙的人干的。' },
        { who: 'kashiwagi', expr: 'normal', text: '我回房的时候……{门是锁着的}。我记得。……大概记得。' },
        { who: 'kira', expr: 'surprise', text: '我的那张，{压得平平整整的}，跟酒店的床单一样平！' }
      ],
      answer: { line: 0, weak: 0, ammo: 'prologue_pillow' },
      hint: '律自己的枕头下面，傍晚的时候有什么、没有什么？',
      wrong: '……不对。这件证据推翻不了那句话。'
    },
    prologue_g6: {
      type: 'sequence', title: '时刻表推理（练习）',
      prompt: '把今天傍晚到夜里的事，按发生的先后排好。',
      items: [
        { t: '18:50', text: '律回房，把笔记本塞到枕头下——枕头下没有别的东西' },
        { t: '19:00', text: '晚宴开始；蜂谷锁上正门，前台从此无人' },
        { t: '20:30', text: '久住回到前台，发现一舍的备用钥匙挂错了钩' },
        { t: '20:50', text: '黑须在前台打出最后一通外线电话——打得通' },
        { t: '21:00', text: '杜鹃的广播：番号卡「置于各位枕下」' },
        { t: '21:20', text: '黑须从所长室的窗口看见前庭有一道光' },
        { t: '21:40', text: '南方一声闷响，停电，发电机启动' },
        { t: '21:50', text: '门卫室的接线箱：电话线被剪断，剪口发亮' }
      ],
      hint: '先找出两组时刻：番号卡「还没有」和「已经有」；电话「还打得通」和「已经不通」。'
    },
    prologue_g7: {
      type: 'logic', title: '推理回廊（练习）',
      questions: [
        { q: '21:00 的广播，是怎么响起来的？', opts: ['有人在放送室对着话筒念', '吉良塞进卡座的录音带', '放送室那台陌生的电脑，到点播放的合成语音'], a: 2 },
        { q: '电话线是谁剪的？', opts: ['塌方把线压断了', '20:50 以后、正门里面的某个人', '开车从隧道进来的外人'], a: 1 },
        { q: '番号卡是什么时候放进枕头下的？', opts: ['下午导览的时候', '广播之后，大家乱成一团的时候', '晚宴期间，用前台无人看管的备用钥匙'], a: 2 },
        { q: '隧道的塌方呢？', opts: ['自然的塌方。杜鹃没有炸山——它只是在等台风', '杜鹃用炸药炸塌的', '塌方和杜鹃毫无关系，只是巧合'], a: 0 },
        { q: '那么，杜鹃在哪里？', opts: ['在东京，用电话遥控', '在塌方之前就离开了山谷', '就在这座监狱里——在我们十四个人中间'], a: 2 }
      ],
      hint: '声音、电话线、番号卡、塌方——每一样都指向同一个方向。'
    }
  },

  script: String.raw`
# prologue_start
@bg black
@bgm stop
@weather none
@filter none
@wait 800
@se cuckoo1
: 布谷。
: ……很远的地方，有一只钟在叫。木头做的鸟，从木头做的小门里探出头来，叫一声，又缩回去。
@wait 500
@flashback on
@bg rally
: 礼堂里很热。电风扇在头顶慢慢地转，横幅上的四个大字被吹得一鼓一鼓的。
: 讲台太高了。有人给女孩搬来一只小凳子，又把话筒往下弯了弯。
young_akari{女孩的声音}[sad]: ……请。
young_akari{女孩的声音}[sad]: 请判他死刑。
@se heartbeat
: 掌声。很多很多的掌声，像下大雨。闪光灯一下一下地亮。
: 女孩站在小凳子上，看着台下鼓掌的大人们，不知道该把手放在哪里。
@flashback off
@bg black
@wait 700
@se cuckoo1
: 布谷。
@wait 600
@title 序章|不归谷
@goto prologue_van

# prologue_van
@bg tunnel
@weather rain
@filter none
@bgm rainy
@caption 2008年9月19日 13:52 鹃川隧道
: 雨刷一左一右地刮着挡风玻璃。
: 酒店的白色面包车从山路上拐过最后一道弯，一头扎进了山壁上的黑洞里。石砌的拱门顶上嵌着一块石匾，字被青苔吃掉了一半：「鹃川隧道」。
: 昏黄的隧道灯一盏一盏往里伸。车顶上「嗒、嗒」地响，是洞顶渗下来的水。
@show hachiya[smile] C
hachiya[smile]: 各位，抓稳喽。这条隧道是昭和初年挖的，比老子爷爷岁数还大，六百来米，一路漏水。
hachiya[smile]: 漏得跟筛子似的——你们听，嗒、嗒、嗒，跟老和尚敲木鱼一个样。
hachiya[normal]: 出了这个洞，就是不归谷。谷里就这么一条路，进来是它，出去还是它。
hachiya[smile]: 所以说嘛，进了不归谷，想走也走不了，哈哈哈……呃，开玩笑，开玩笑。
@hide
: 开车的男人四十七八岁，脖子上搭着一条毛巾，工作服上全是油渍，腰带上插着一把大扳手，跟着他的笑声一颠一颠。
: 后排，柏木律师抱着手臂打盹，身上有一股淡淡的酒气。
: 前面一排，周刊记者吉良把相机贴在车窗上，对着隧道灯拍个不停；她旁边的有坂老师推了推眼镜，看着窗外那一片黑，像是有点晕车。
: 最后一排的角落里，律膝头摊着一只白色信封。
@show sayo[smile] C
sayo[smile]: 律君～又在跟那封信大眼瞪小眼？
: 乌丸小夜把一块巧克力掰成两半，大的那一半塞进律的手心。她右手戴着一只白手套，脖子上系着一条细细的红围巾。
sayo[smile]: 吃吧。山里冷，糖分要先存起来～
ritsu: 你从出门到现在，吃掉的是第三块了。
sayo[smile]: 第四块。侦探先生的观察力下降了哦～
sayo[normal]: ……让我再看一遍吧。
: 律把信纸抽出来，递给她。
@letter 七濑律先生：\n\n十四年前的判决里有一个错误。\n请您来看看。\n\n　　　　　　　　　　　　　　杜鹃
@get prologue_letter
sayo[think]: 打印的。连署名都是打印的。
sayo[think]: 「杜鹃」……鸟的名字？
ritsu: 嗯。没有寄信人的地址。邮戳是这一带山下的小镇。
ritsu: 信封里还有一张酒店的宣传单，背面打印着今天的日期和接站的时间。还有这个。
: 律从信封里抽出一张折了两折的复印件。是一份旧报纸的社会版，标题印得很黑。
@letter 盂兰盆之鬼　死刑确定\n\n1994 年 8 月 15 日盂兰盆夜，不归谷鹃川的芦苇滩上，十七岁的高中生槙野千夏被勒死。\n最高法院驳回被告人鸣泷一树的上诉，一审、二审的死刑判决确定。\n\n（2000 年的地方报纸）
@get prologue_clipping
sayo[normal]: 十四年前……1994 年。
ritsu: 那个人，五年前在这座山谷里的监狱被执行了。
ritsu: 出发前我去调了判决书。厚厚的一本。自白调书，目击证人，毛发鉴定，同一间拘留所里的证言。
ritsu: 证据一样一样都在，判决写得很干净。
sayo[normal]: 可是，有人说「有一个错误」。
ritsu: 嗯。
sayo[normal]: 而且这个人，偏偏写信给你。
: 律没有回答。车顶上，嗒，嗒。
@show sayo[smile] C
sayo[smile]: ……律君，又是一座孤岛呢～
ritsu: 这次是一座监狱。
sayo[sad]: ……哈哈。那更糟了嘛。
@hide
: 前排的吉良忽然转过身来，相机还挂在脖子上，一双眼睛亮得像发现了猎物。
@show kira[smile] C
kira[smile]: 哎，后面那位先生——你是不是那个侦探？七濑……七濑律！对吧？
kira[smile]: 我就说嘛，在站前看着就眼熟！我是周刊的，吉良美砂。这是名片！
kira[normal]: 你也是被请去「开业招待」的？监狱酒店的那个？
ritsu: ……算是。
kira[smile]: 我是去写报道的。「住进死刑囚的牢房！」——多好的标题啊。
: 她拍了拍膝头那本鼓鼓囊囊的剪贴本。封面用马克笔写着几个字，被翻得起了毛。
kira[normal]: 老实说，这个谷，我十四年前就来过。那时候我还是个新人，跑社会版。
kira[smile]: 我这本剪报，从那时候一直带到现在。
@hide
@show arisaka[normal] C
arisaka[normal]: ……十四年前？
: 有坂老师转过头来。他推了推眼镜，手指有点抖。
arisaka[normal]: 那、那个……我是中学的老师，有坂。我也收到了邀请函。说是「当年为案件作证的市民，诚邀共同见证新的开始」……
arisaka[think]: 我还以为，只请了我一个人。
@hide
: 后排传来一声咳嗽。柏木律师睁开一只眼睛，从上衣内袋里摸出一只扁扁的小酒壶，拧开，喝了一口。
@show kashiwagi[normal] C
kashiwagi[normal]: ……我的邀请函上写的是「和解」。
kashiwagi[normal]: 一个快退休的律师，被请去跟谁和解呢。我也想知道。
kira[think]: 律师？……柏木，柏木……这名字我在哪儿见过。
kashiwagi[smile]: 律师这一行，叫柏木的多得很。
@hide
> 柏木浩二。1994 年那桩案子的国选辩护人。判决书的第一页，印着他的名字。
> 目击证人是当年十五岁的少年。名字没有见报。……今年，二十九岁。
: 车里安静了一会儿。只有雨刷，和洞顶的水。
@show hachiya[smile] C
hachiya[smile]: 哎哟，怎么都不说话了？来来来，我给各位讲个笑话。
hachiya[smile]: 有个贼进了监狱，第一天就问看守：「大哥，这儿的饭管饱不？」看守说：「管饱，管一辈子。」
hachiya[smile]: 哈哈哈哈——
hachiya[normal]: ……不好笑啊。不好笑就算了。老子……我本来就不会说话。
@hide
: 隧道的出口，像一枚越变越大的灰色硬币，迎面压过来。
@se wind
: 面包车冲出隧道。雨一下子大了，噼里啪啦地砸在车顶上。
@goto prologue_arrive

# prologue_arrive
@bg front_gate
@weather rain
@bgm prison
@caption 14:00 不归谷监狱 正门
: 红砖。
: 五米高的红砖墙沿着山谷一直延伸出去，看不到头。墙头上锈着一圈铁刺。墙的正中，是一道双开的大铁门，门边嵌着一扇供人出入的小门。
: 门右边是一间小小的门卫室。门里，一条砂石路通向前庭深处的管理栋，楼顶的山墙上新挂了一块招牌：「不归谷监狱酒店」。
: 前庭左边，一棵老樟树撑着巨大的树冠，雨从叶子上一层一层地漏下来。
: 蜂谷跳下车，从裤腰上解下一串钥匙，哗啦一声打开大门。车开进去，他又把门锁上了。
@se gate
: 大门后面，一个男人拄着拐杖，张开双臂站在雨里，身后有人替他撑着伞。
@show kurosu[smile] C
kurosu[smile]: 欢迎！欢迎入狱！哈哈哈哈！
kurosu[smile]: 我是这里的老板，黑须隆之介！以前在永田町混过几年，现在是个开旅馆的！
kurosu[smile]: 怎么样，这墙！明治末年的砖，一块一块都是犯人烧的！全国都找不出第二座！
: 他右手拄着一根银头的拐杖，膝盖那里有点不灵便，可是嗓门大得能盖过雨声。
kurosu[smile]: 哎呀，这位就是名侦探先生吧！久仰久仰！我一看名单就说，好！侦探都来了，这开业招待，档次一下子就上去了！
ritsu: ……七濑律。这位是我的助手，乌丸。
kurosu[smile]: 好好好！助手小姐好！来来来，别站在雨里，进去进去！
@hide
: 撑伞的男人把伞往黑须头上又挪了挪，自己半边肩膀淋在雨里。他五十出头，灰白的平头，深蓝色的西装熨得像制服，腰间挂着一大串钥匙，戴着白棉手套。
@show kuzumi[normal] C
kuzumi[normal]: 本馆经理，久住。
: 他并拢脚跟，向众人敬了一个礼。手掌平平地抬到眉边，又干脆地放下——不是酒店员工的鞠躬，是别的什么地方的礼。
kuzumi[normal]: 各位远道而来，辛苦了。入住手续在前台办理。之后，由本人为各位导览馆内。
kuzumi[normal]: 请随我来。
@hide
: 樟树底下，有一个人蹲着抽烟，背对着众人。一件皱巴巴的灰夹克，满头白发剃得很短。
: 他把烟头在湿漉漉的树根上摁灭，回过头，眯着眼睛把新来的人一个一个看过去。目光在有坂的脸上多停了一下。
> ……刑警的眼睛。
: 那人什么也没说，又摸出一根烟，叼在嘴上。
@goto prologue_checkin

# prologue_checkin
@bg front_desk
@weather none
@bgm prison
@caption 14:10 管理栋 前台
: 前台原本是看守事务室。一张长长的木柜台，柜台后面整面墙都是钥匙板，一排排黄铜钥匙挂在钩子上，每个钩子下面写着番号。
: 久住站在柜台后，摊开一本登记簿，一丝不苟地念：
@show kuzumi[normal] C
kuzumi[normal]: 七濑律先生，一舍一号。乌丸小夜小姐，一舍二号。吉良美砂女士，一舍三号。有坂骏先生，一舍四号。柏木浩二先生，二舍七号。
kuzumi[normal]: 房间按预约表分配。预约表是一个月前，老板的事务所传真过来的。
: 他把钥匙一把一把放在柜台上。每把钥匙上挂着一块小木牌，木牌上烙着番号。
@hide
@show kurosu[smile] C
kurosu[smile]: 事务所？哦，哦，那帮小子办事利索！我只交代了一句：要热闹！
kurosu[smile]: 哈哈，看看，这不就热闹起来了吗！
@hide
: 他笑得很响。可是律看见，他接过登记簿扫了一眼名单，笑声里有极短的一下，卡住了。
: 登记簿上，已经入住的那几行字，律也看见了。
: 二舍一号，御堂征一。二舍五号，江间晶子。二舍六号，城之内礼子。三舍八号，鬼塚刚。三舍九号，鸣泷雏。
> 御堂。城之内。江间。
> 判决书上的名字。审判长，检察官，鉴定人。
> ……鬼塚。主审讯官的名字，在调书的末尾。
> 还有，鸣泷。
: 小夜碰了碰律的胳膊。她也看见了。她没有说话。
@se door
: 玄关的门开了。一个穿黑色作务衣的高个子男人收起雨伞，在门口跺了跺脚上的泥。
: 剃得发青的光头。手里一串深色的长念珠。九月的天，他的袖子却一直放到手腕。
@show enjo[smile] C
enjo[smile]: 打扰了。我是鹃川寺的圆城。从寺里走过来，雨大了些，来迟了。
enjo[normal]: 黑须施主说，今晚是开业前的招待……也请我这个山里的和尚来坐坐。
kuzumi: 圆城住持。三舍十号。
enjo[smile]: 多谢。……久住先生，好久不见了。
kuzumi: ……是。好久不见。
@hide
: 两人之间，有一瞬间很短的沉默。圆城低下头，手里的念珠一颗一颗地拨过去。
@show kuzumi[normal] C
kuzumi[normal]: 那么，导览从中央看守所开始。
kuzumi[normal]: 请各位把行李交给本人，随我来。
@hide
@goto prologue_rotunda

# prologue_rotunda
@bg rotunda
@bgm calm
@caption 14:25 中央看守所
: 穿过前台旁边的走廊，一道铁栅门，然后——
: 天花板一下子高了上去。
: 八角形的大厅。头顶是木造的穹顶，一根根深褐色的梁从四面八方汇到正中，吊着一盏大灯。
: 大厅正中，一座木栏围着的高台。高台后面，五道拱门，五道铁栅门，门上漆着「一」到「五」。铁栅后面，是五条笔直地伸向远处的走廊。
: 地上，十四把椅子围成一个圈。
: 右前方的一根粗柱子前，有一个人踮着脚尖，伸着手。
@se clock
: 柱子上挂着一座钟。屋形的布谷鸟钟，胡桃木，屋檐下一扇小小的门，下面一根钟摆，慢慢地左、右，左、右。
: 那个人用指尖轻轻推着分针，把它往前拨了一格，又一格。
: 是个年轻的女人。灰色的开衫，长裙，长长的黑发，厚厚的刘海一直盖到眉毛。她拨好了，退后一步，看了一会儿。
@show hina[normal] C
hina[normal]: ……
: 她这才发现身后站满了人，微微吃了一惊，然后安静地鞠了一躬。
hina[normal]: 对不起。挡住路了。
kuzumi: 鸣泷雏小姐。这座钟的捐赠者。今天上午到的。
@hide
@show kira[shock] C
kira[shock]: 鸣泷……？
: 吉良的相机，从脸前慢慢放了下来。
@hide
: 有坂的脸色，一下子白了。柏木把手伸进内袋，摸到那只酒壶，又停住了。
@show hina[normal] C
hina[normal]: 是我哥哥做的。
hina[normal]: 它总是慢。
: 她抬头看着那座钟。说话的声音很轻，像是怕吵醒什么。
@hide
ritsu: ……您的哥哥，是——
@show hina[normal] C
hina[normal]: 鸣泷一树。
hina[normal]: 七濑先生，对吧。……谢谢您来。
@hide
: 她说完，又鞠了一躬，从众人身边走过去，进了三舍的铁栅门。
> 「谢谢您来」。
> ……她知道我会来？
: 钟摆，左、右，左、右。
: 柱子旁边，一台轮椅静静地停着。轮椅上的老人膝上盖着毯子，一头稀疏的白发梳得一丝不乱，正抬头看着那座钟。他一直没有动。
@show kuzumi[normal] C
kuzumi[normal]: 那么，开始导览。
kuzumi[normal]: 本馆的设施，请各位按自己的步调参观。本人会在各处等候、说明。导览结束后，前往刑场。
kuzumi[normal]: 走廊铁栅门的钥匙，由本人保管。请勿擅自进入未开放的区域。
@hide
> 先四处看看吧。这座监狱里的每一扇门，大概都要记住。
@explore prologue_tour

// ================= 导览：调查点 =================
# prologue_s_keys
@if prologue_f_keys -> prologue_s_keys2
: 柜台后面的钥匙板。黄铜钥匙按舍串成一串一串，挂在写着番号的钩子上：一舍、二舍、三舍……还有几个单独的钩子，「所长室」「宿直」「锅炉」。
@show kuzumi[normal] C
kuzumi[normal]: 客房的钥匙，每间两把。一把交给客人本人，一把挂在这里，作为备用。
kuzumi[normal]: 前台夜间不一定有人值守。客人遗失钥匙时，请到宿直室叫醒本人。
ritsu: 刑场的钥匙呢？
kuzumi[normal]: 刑场院门的钥匙，不挂在这里。
kuzumi[normal]: 本人一把。老板一把。蜂谷有一把备用。……仅此三把。
: 他说「刑场」两个字的时候，声音没有任何变化。
@hide
@get prologue_keyboard
@set prologue_f_keys
@return

# prologue_s_keys2
: 钥匙板。一舍的那一串，四把；二舍的一串，七把。钩子下面的番号是用白漆一笔一笔写上去的。
@return

# prologue_s_phone
: 柜台上一台黑色的老式电话，转盘的那种。听筒上的漆被手磨得发亮。
@show kuzumi[normal] C
kuzumi[normal]: 本馆的外线电话，只有这一台。门卫室有一台分机。
kuzumi[normal]: 另外，谷内没有手机信号。
kuzumi[normal]: 这里，连狗都打不通电话。
: 他说得一本正经，像在念一条规章。吉良「噗」地笑出了声，又赶紧捂住嘴。
@hide
: 律看了一眼自己的手机。屏幕右上角，一格信号也没有。
@set prologue_f_phone
@return

# prologue_s_chart
: 墙上挂着一张旧的「不归谷监狱组织图」：所长、管理部长、处遇部长……一个个方框，用细线连在一起。最底下一排，密密麻麻的「看守」。
: 方框里的名字都被白纸条盖住了。只有角落里写着一行小字：「2004 年 3 月　停用」。
@return

# prologue_s_deskclock
: 前台墙上的挂钟。白色表盘，电钟，秒针一格一格地跳，跟律的手表分秒不差。
: 中央看守所里那座布谷鸟钟，大概就没有这么准了。
@return

# prologue_s_clock
@if prologue_f_clock -> prologue_s_clock2
: 柱子上的杜鹃钟，近看比想象的大，有一只小箱子那么大。胡桃木的屋顶，屋檐雕着细细的花纹。屋檐下的小门紧闭着。
: 钟摆是一块薄薄的木片，左、右，左、右。木片的正中，刻着一朵小小的花。
> ……雏菊。
@show kuzumi[normal] C
kuzumi[normal]: 整点，杜鹃出来，几点叫几声。半点，叫一声。
kuzumi[normal]: 这座钟是 2001 年到 2003 年之间，在本监狱五舍的木工场做的。
kuzumi[normal]: ……做钟的人，在 2003 年 9 月离开了本监狱。今年春天，鸣泷小姐把钟捐给了本馆。老板说，要挂在最显眼的地方。
ritsu: 它慢吗？
kuzumi[normal]: 每天慢三四分钟。……鸣泷小姐每天都来拨。
@hide
@get prologue_cuckoo_clock
@set prologue_f_clock
@return

# prologue_s_clock2
: 杜鹃钟。钟摆上的雏菊，左、右，左、右。分针刚被拨过，和律的手表对得上。
@return

# prologue_s_dome
@if prologue_f_dome -> prologue_s_dome2
: 律抬起头。穹顶的木梁一根根汇向正中，木头是深褐色的，干得发白的地方像骨头。
@show kuzumi[normal] C
kuzumi[normal]: 穹顶是明治末年的木结构。一百年，没有换过一根梁。
kuzumi[normal]: 因此，看守所内，禁止明火。
kuzumi[normal]: 烟也不行。
: 他说完，转过头，看向铁栅门外——樟树下抽烟的那个白发男人，不知什么时候也晃了进来，耳朵上夹着一支烟。
@hide
@show onizuka[angry] C
onizuka[angry]: ……知道了知道了。老子又没点。
@hide
@get prologue_dome
@set prologue_f_dome
@return

# prologue_s_dome2
: 木造的穹顶。看守所内禁止明火。照明只有电灯。
@return

# prologue_s_speaker
: 左上方的墙上，一只灰色的老式广播喇叭，铁皮外壳，网罩上积着灰。一根电线顺着墙角往管理栋的方向爬过去。
: 以前，这里每天早上大概都会响起起床号吧。
@return

# prologue_s_chairs
: 十四把木椅子，围成一个圈，椅背朝外。椅背上空空的，什么也没有贴。
@show kurosu[smile] C
kurosu[smile]: 哦，这个啊！我的点子！开业以后，在这里搞「监狱法庭」！
kurosu[smile]: 客人坐成一圈，审一个案子！模拟的嘛！你们看，这穹顶，这回音——多有气氛！
@hide
: 黑须拄着拐杖，咚咚地走过去，又咚咚地走回来。他一刻也停不下来，好像怕那座大厅安静下来。
@return

# prologue_s_watch
@if prologue_f_watch -> prologue_s_watch2
: 律踏上看守台的木台阶。台子比想象的高，站上去，五道铁栅门在眼前一字排开。
: 每一道门后面，都是一条笔直的走廊，从这里一直望到尽头的高窗。一条，两条，三条，四条，五条。哪一条走廊上有人走动，一眼就看得见。
@show kuzumi[normal] C
kuzumi[normal]: 放射状监狱的设计。看守站在这里，不必走动，就能看见每一条走廊。
kuzumi[normal]: 以前，这里二十四小时有人。
kuzumi[normal]: 看守不睡觉。
@hide
@get prologue_watch
@set prologue_f_watch
@return

# prologue_s_watch2
: 看守台。五条走廊，从这里一眼望穿。
@return

# prologue_s_baton
: 看守台边的铁钩子上，挂着一根旧警棍。黑色的硬木，握柄缠着磨旧的皮带，比律的手腕还粗一圈。
: 好像随时还有人会伸手把它摘下来。
@return

# prologue_s_watchlog
: 值班桌上摊着一本发黄的值班日志。最后一页的日期是 2004 年 3 月 31 日：「6:00　交班。异常无。」
: 「异常无」。往前翻，每一页每一行的结尾，都是这三个字。
@return

# prologue_s_celldoors
: 一扇扇刷着灰绿色漆的铁门。门上齐眼高的地方一个小小的窥视孔，往下一点是一个扁扁的送饭口，都从外面拉开。
: 门上的番号牌：一舍一号、一舍二号、一舍三号、一舍四号。再往里的门都关着。
@return

# prologue_s_endwindow
: 走廊尽头，高高的一扇窗，外面装着木百叶窗。雨打在百叶上，啪嗒啪嗒。
: 百叶窗用一根铁插销固定在窗框上。风一大，大概会砰砰地响。
@return

# prologue_s_catwalk
: 二楼是贴着墙的铁走廊，铁栏杆，铁楼梯。人走在上面，整条走廊都会嗡嗡地响。
: 二楼的牢房没有改装，门都锁着。从看守台望过来，一楼、二楼，都看得清清楚楚。
@return

# prologue_s_latch
@if prologue_f_latch -> prologue_s_latch2
: 客房的铁门内侧，新装了一道黄铜门闩，亮得和这间屋子格格不入。
@show kuzumi[normal] C
kuzumi[normal]: 请看。
: 久住走进房间，把门带上，拉过门闩。「咔」的一声。
@se latch
kuzumi[normal]: 这样闩上以后，从外面，用钥匙也打不开。
: 他从外面的走廊里，用钥匙插进锁孔，转了一圈，推了推门。门纹丝不动——闩是从里面闩着的。
: 久住又走回屋里，拉开门闩。
kuzumi[normal]: 这是本馆改装时加的。老板说，客人住进牢房，最怕的是「被关起来」。所以要让客人自己从里面闩上。
kuzumi[normal]: ……以前的这扇门，只能从外面锁。
@hide
@get prologue_latch
@set prologue_f_latch
@return

# prologue_s_latch2
: 黄铜门闩。从里面闩上，外面用钥匙也推不开。
@return

# prologue_s_flashlight
: 小书桌上，台灯旁边放着一支银色的手电筒。按一下，光是白的，很亮。
: 久住说，每一间客房都放了一支。「山里常停电。」
@return

# prologue_s_marks
: 床头的墙上，刻着一排一排的「正」字。用指甲，或者勺子柄，一笔一笔划进灰墙里的。
: 数了数，大约三百多天。最后一个「正」字只划了三笔。
@return

# prologue_s_cellwindow
: 高处一扇小窗，嵌着铁栅。踮起脚也只能看见一小块灰色的天，雨丝斜斜地划过去。
@return

# prologue_s_solitary
@if prologue_f_solitary -> prologue_s_solitary2
@bgm gallows
: 四舍没有改装。一楼堆满了蒙着塑料布的家具和建材，空气里一股石灰和潮气的味道。
: 铁楼梯上到二楼，走廊尽头的一间。门比别处厚一倍，漆成了黑色。
@show kuzumi[normal] C
kuzumi[normal]: 独居房。以前，死刑确定者住在这一层。
kuzumi[normal]: 门只能从外面上锁。里面没有门闩，没有把手。
: 他推开门让众人看。门的里侧是平平的一块铁板，什么也没有。
kuzumi[normal]: 从里面，什么也做不了。
kuzumi[normal]: ……本馆开业以后，这一间不对客人开放。
@hide
: 有坂往门里看了一眼，又飞快地退了出来。
@get prologue_solitary
@set prologue_f_solitary
@return

# prologue_s_solitary2
: 独居房的黑铁门。门只能从外面锁，里面没有门闩，没有把手。
@return

# prologue_s_sollamp
: 天花板正中一盏很小的灯泡，罩着铁丝网，亮着。开关不在屋里。
: 久住说，这盏灯以前昼夜不灭。睡觉的时候也亮着——为了让看守从窥视孔看得见。
@return

# prologue_s_solfuton
: 叠得方方正正的一床薄被褥，放在水泥地上。被角上用墨写着一个番号，被洗得快看不清了。
@return

# prologue_s_tools
@if prologue_f_tools -> prologue_s_tools2
: 五舍一楼，木工场。长长的木工台，一股木屑和桐油的味道。
: 工具架旁边，钉子上挂着一本厚厚的簿子：「工具借用簿」。日期、工具名、借出时刻、归还时刻、签名，一栏一栏划得整整齐齐。
@show kuzumi[normal] C
kuzumi[normal]: 以前，受刑者在这里做家具、做木箱。工具一律登记。借出，归还，签名。少了一件，全舍不准吃饭。
kuzumi[normal]: 本馆开业以后，木工场作为「体验工坊」开放。工具照旧登记。
kuzumi[normal]: 借了就要写。这是规矩。
@hide
@get prologue_toolbook
@set prologue_f_tools
@return

# prologue_s_tools2
: 工具借用簿。最近的一页还是空白的。
@return

# prologue_s_rack
: 墙上的工具架，凿子、刨子、锉刀、锥子，一件一件挂着。每件工具后面的木板上，都用白漆画着它的轮廓。
: 少了哪一件，那里就会留下一个白色的影子，一眼就看得出来。
@return

# prologue_s_wsphoto
: 墙上一张泛黄的照片，镶在玻璃框里。标题：「优秀作品」。
: 照片里是一座屋形的布谷鸟钟——就是中央看守所柱子上那一座。照片里没有人。做钟的人，被裁掉了。
@return

# prologue_s_shavings
: 木工台下面，扫成一小堆的刨花，卷成一个个薄薄的圈。有几片是胡桃木的颜色。
: 不知道是谁，最近还在这里刨过木头。
@return

# prologue_s_bolt
: 五舍半地下，惩罚房的走廊。低矮，潮湿，头顶的灯泡昏昏的。一侧四扇厚铁门，每扇门外都横着一根粗铁闩。
: 铁闩是从走廊这一侧插进门框的铁环里的。人在门里，碰不到它。
@return

# prologue_s_slot
: 门上齐腰高的地方，一个扁扁的送饭口，铁板从外面拉开。拉开以后，能伸进去一只手，也能递进去一只碗。
@return

# prologue_s_library
: 走廊尽头一扇木门，门上写着「书库」。里面是一排排落满灰的旧书架。以前，受刑者可以借书。
@return

# prologue_s_lightwell
@if prologue_f_lightwell -> prologue_s_lightwell2
: 惩罚房里面。两米见方的水泥小间，没有窗。一张铁床靠着墙。
: 门一关，大概连自己的呼吸都听得见。
: 天花板的角落，有一个铁格栅的方口，漏下一点灰灰的光。
@show kuzumi[normal] C
kuzumi[normal]: 采光井。一直通到上面中庭的地面。
kuzumi[normal]: 以前，暗房里唯一的光，就是从那里来的。
kuzumi[normal]: 下大雨的时候……
: 他停住了。
: 雨声从格栅里传下来，空空地回响着。
kuzumi[normal]: ……没什么。请往这边走。
@hide
> 下大雨的时候，怎么了？
@get prologue_lightwell
@set prologue_f_lightwell
@return

# prologue_s_lightwell2
: 天花板角落的采光井。雨声从上面传下来。久住那句话，没有说完。
@return

# prologue_s_pdrain
: 水泥地的正中，一个小小的排水孔，盖着铁箅子。黑洞洞的，看不见底。
@return

# prologue_s_pwalls
: 墙很厚。律用指节敲了敲，声音闷得像敲在土里。
: 门一关上，在这里喊叫，外面大概什么也听不见。
@return

# prologue_s_plug
@if prologue_f_bath -> prologue_s_plug2
: 女浴的大浴池，瓷砖贴得严严实实，能同时泡十几个人。池底正中是排水孔。
: 池边墙上一只铜挂钩，挂着一个黑色的橡胶塞子，塞子上连着一截细铁链。
@show kuzumi[normal] C
kuzumi[normal]: 放水时塞上，用完挂回钩上。男浴同样。
kuzumi[normal]: 以前，受刑者五日入浴一次，每次十五分钟。
@hide
@show sayo[smile] C
sayo[smile]: 十五分钟……我连头发都洗不完呢～
@hide
@set prologue_f_bath
@return

# prologue_s_plug2
: 挂钩上的橡胶塞，连着细铁链。
@return

# prologue_s_tub
: 空空的大浴池。池壁上留着一圈淡黄色的水线，是很多年的水泡出来的。
@return

# prologue_s_bathwindow
: 高窗的玻璃上留着一道一道蒸汽流下的痕迹，外面的雨把它们又冲花了。
@return

# prologue_s_generator
@if prologue_f_generator -> prologue_s_generator2
: 锅炉房里，老锅炉的旁边，蹲着一台绿漆的柴油发电机，个头像一头小牛。燃料箱上一只圆圆的油位表，指针顶在「满」上。
@show hachiya[smile] C
hachiya[smile]: 哟，大侦探，看上这玩意儿了？
hachiya[smile]: 山谷外头的电线一断，整座监狱就靠它了。去年刮台风断了两回，都是它顶上的。
ritsu: 能撑多久？
hachiya[normal]: 满箱三十升，一小时烧六升，五个钟头。
hachiya[smile]: 停了电，我就得每五个钟头来喂它一回，跟喂奶似的。油桶在那边，手摇泵一压，咕嘟咕嘟。
hachiya[normal]: 哦对，底下那个是排放阀，修的时候放油用的。别瞎碰啊，碰开了一地柴油，老板能扒了老子的皮。
@hide
@get prologue_generator
@set prologue_f_generator
@return

# prologue_s_generator2
: 柴油发电机。满箱三十升，一小时六升，五个钟头。
@return

# prologue_s_patrollog
: 墙上钉着一块木板，夹着一叠记录纸：「巡视日志」。每小时一行：时刻、雨量、发电机油位、签名「蜂谷」。
: 今天的几行字歪歪扭扭的，可是一个钟头也没有漏。
@return

# prologue_s_raingauge
: 雨量计的读数表，指针在一格一格地往上爬。下午两点到三点，十二毫米。
@return


# prologue_s_gallowsgate
: 中庭的石板路尽头，一道高高的内墙，墙上一扇铁门，挂着一把大锁。
: 门后面是什么，从这里看不见。只看得见墙头上一截灰色的屋顶。
: 久住说，最后去那里。
@return

# prologue_s_cylightwell
: 中庭角落的地面上，嵌着一块铁格栅，比周围的地面低了一截，上面盖着一张落叶网。格栅底下黑黑的，传来空洞的水声。
> 这下面……是刚才那间暗房的采光井。
: 旁边的排水沟里，雨水哗哗地流着，往低处去。
@return

# prologue_s_cydrain
: 中庭的排水沟，铁箅子盖着。雨水顺着砂石地面流过来，流进沟里，再往中庭外面去。
: 久住说，中庭的积水全靠这几条沟分走。
@return

// ================= 导览：人物 =================
# prologue_t_kuzumi1
@if prologue_m_kuzumi1 -> prologue_t_kuzumi1b
@show kuzumi[normal] C
kuzumi[normal]: 七濑先生。有什么问题，请问。
ritsu: 久住先生以前是这里的……
kuzumi[normal]: 刑务官。本监狱停用之前，在此服务十九年。
kuzumi[normal]: 停用以后，老板买下这里，问本人愿不愿意留下来。……本人对这座建筑，比对任何地方都熟。
ritsu: 「本人」。您说话，一直是这样的吗？
kuzumi[normal]: ……习惯了。请见谅。
@hide
@set prologue_m_kuzumi1
@return

# prologue_t_kuzumi1b
@show kuzumi[normal] C
kuzumi[normal]: 导览路线：中央看守所、看守台、一舍、四舍、五舍、浴场、锅炉房、中庭。最后，刑场。
@hide
@return

# prologue_t_hina1
@if prologue_m_hina1 -> prologue_t_hina1b
: 雏又从三舍那边回来了，站在柱子下面，仰头看着钟。
@show hina[normal] C
hina[normal]: ……七濑先生。
hina[normal]: 钟摆上的那朵花，看见了吗？是雏菊。
hina[normal]: 哥哥说，那是我。我小时候，头发上总别着一朵雏菊的发卡。
: 她的发间，也别着一枚小小的雏菊发卡。
hina[normal]: 他在信里写过，「做钟的时候，一刀一刀地刻，就好像你在旁边看着」。
hina[sad]: 可是我一次也没来看过他做钟。
ritsu: ……为什么把它捐给这里？
hina[normal]: 因为它是在这里做的。
hina[normal]: 它应该挂在它出生的地方。……也应该挂在，大家看得见的地方。
@hide
@set prologue_m_hina1
@return

# prologue_t_hina1b
@show hina[normal] C
hina[normal]: 它总是慢。每天三四分钟。……所以我每天都要来拨一拨。
@hide
@return

# prologue_t_mido1
@if prologue_m_mido1 -> prologue_t_mido1b
@show mido[normal] C
: 轮椅上的老人缓缓转过头来。眼窝很深，眼睛却很清楚。
mido[normal]: ……七濑君。
mido[normal]: 我在报纸上见过你的名字。说出了真相的侦探。
mido[normal]: 我叫御堂。退休很多年了。现在，只是一个坐轮椅的老人。
: 他又抬头看了一眼那座钟，然后闭上了眼睛。
mido[normal]: 这座钟……走得很慢。
mido[normal]: 慢一点，也好。
@hide
@set prologue_m_mido1
@return

# prologue_t_mido1b
@show mido[normal] C
mido[normal]: ……
: 御堂闭着眼睛，没有回答。膝上的毯子下面，一只手握着一本很旧的黑皮笔记本。
@hide
@return

# prologue_t_kira1
@if prologue_m_kira1 -> prologue_t_kira1b
@show kira[smile] C
kira[smile]: 侦探先生！看这个看这个——窥视孔！从外面往里看，牢房里看得清清楚楚！
kira[smile]: 「今夜，您将被看守注视着入睡」——这句能当标题吧？
kira[normal]: ……喂，侦探先生。那个鸣泷雏，你认识？
ritsu: 今天第一次见。
kira[think]: 鸣泷一树的妹妹。……当年我采访过他们家。门都没让我进。
: 她拍了拍胳膊底下的剪贴本，没有翻开。
kira[normal]: 有意思。这个开业招待，越来越有意思了。
@hide
@set prologue_m_kira1
@return

# prologue_t_kira1b
@show kira[smile] C
kira[smile]: 我的房间在三号！侦探先生在一号，半夜有什么动静，记得叫我哦！独家！
@hide
@return

# prologue_t_sayo1
@if prologue_m_sayo1 -> prologue_t_sayo1b
@show sayo[smile] C
sayo[smile]: 律君的房间和我的房间，只隔一面墙呢～
sayo[smile]: 半夜敲敲墙，就能说悄悄话了。牢房电话～
ritsu: 敲墙是受刑者之间传暗号的方法。
sayo[smile]: 那正好嘛。
sayo[normal]: ……律君。登记簿上的那些名字，你也看见了吧。
ritsu: 嗯。
sayo[normal]: 不是「开业招待」。这是……把当年的人，一个一个叫回来。
@hide
@set prologue_m_sayo1
@return

# prologue_t_sayo1b
@show sayo[smile] C
sayo[smile]: 床好硬～晚上要多吃一点甜的才睡得着了～
@hide
@return

# prologue_t_arisaka1
@if prologue_m_arisaka1 -> prologue_t_arisaka1b
@show arisaka[normal] C
arisaka[normal]: 啊，七濑先生……
arisaka[smile]: 我在看这些工具。教技术课的同事要是看见，大概会高兴坏了。
arisaka[normal]: 我们学校暑假有「自由研究」，学生自己选题目做实验。去年有个孩子做了「定时装置」，用冰块和绳子，让窗户在半夜自己关上……
arisaka[smile]: 哈哈，做得可好了。我带他去区里拿了奖。
: 他说起学生的时候，脸上的紧张一下子松开了。说完，又推了推眼镜。
arisaka[normal]: ……七濑先生。这座监狱，十四年前那个人……就是在这里做的钟吗？
ritsu: 看照片，是的。
arisaka[sad]: ……是吗。
@hide
@set prologue_m_arisaka1
@return

# prologue_t_arisaka1b
@show arisaka[normal] C
arisaka[normal]: 我、我没事。只是有点……闷。
@hide
@return

# prologue_t_kashiwagi1
@if prologue_m_kashiwagi1 -> prologue_t_kashiwagi1b
@show kashiwagi[normal] C
kashiwagi[normal]: 哎呀……这种地方，不适合我这把老骨头。
: 柏木靠在台阶边的墙上，又拧开了那只扁酒壶。
kashiwagi[smile]: 七濑先生，来一口？暖身子的。不要？也是，侦探要清醒。
kashiwagi[normal]: 律师嘛，清醒不清醒，都差不多。
kashiwagi[normal]: 我年轻的时候，会见当事人，就是在这种走廊里排队。一道铁门，又一道铁门。
kashiwagi[dark]: 走到最里面，隔着一块玻璃，跟一个人说：「放心，我会尽力。」
@hide
@set prologue_m_kashiwagi1
@return

# prologue_t_kashiwagi1b
@show kashiwagi[normal] C
kashiwagi[normal]: 不用管我。我在这儿喘口气。
@hide
@return

# prologue_t_ema1
@if prologue_m_ema1 -> prologue_t_ema1b
: 一个穿着长长白外套的女人，站在暗房的正中，抬头看着天花板，嘴唇无声地动着。
@show ema[normal] C
ema[normal]: ……两米，乘两米四。天花板，二米六。
: 她这才注意到律，微微点了点头。
ema[normal]: 失礼了。江间。在大学里教法医学。……职业病。看到一个房间，就想知道它的容积。
ema[normal]: 十二点四八立方米。一个成年人，在这里面关上一天，氧气是够的。
ema[think]: 只是，人不是靠氧气活着的。
ema[normal]: 七濑君，对吧。……请别介意。我说话总是带着数字。数字比人诚实。
@hide
@set prologue_m_ema1
@return

# prologue_t_ema1b
@show ema[normal] C
ema[normal]: 采光井的截面，大约四十厘米见方。……人钻不过去。
@hide
@return

# prologue_t_hachiya1
@if prologue_m_hachiya1 -> prologue_t_hachiya1b
@show hachiya[smile] C
hachiya[smile]: 大侦探！律老弟！我能这么叫你不？叫「先生」太别扭了。
hachiya[smile]: 我啊，这谷里打了十来年零工了。锯木厂关门以后，修房子、劈柴、开车，什么都干。老板买下这儿，就把我捡回来烧锅炉。
: 他拍了拍腰带上的大扳手，扳手被摸得锃亮。
hachiya[smile]: 这家伙跟了我二十年。螺丝、阀门、水管，没有它拧不开的。
hachiya[normal]: ……你别看我这样。我这双手，比我这张嘴有用多了。
@hide
@set prologue_m_hachiya1
@return

# prologue_t_hachiya1b
@show hachiya[smile] C
hachiya[smile]: 发电机我天天伺候，放心！灯灭了也不怕，有老子在！
@hide
@return

# prologue_t_onizuka1
@if prologue_m_onizuka1 -> prologue_t_onizuka1b
@show onizuka[normal] C
: 白发的男人蹲在屋檐下，雨水沿着瓦当滴成一串。他叼着烟，没点。
onizuka[normal]: ……侦探？
onizuka[dark]: 哼。我干了四十年刑警，最看不惯的就是你们这种人。案子破完了，跑出来指手画脚。
onizuka[normal]: 鬼塚。退休了。……别问我来干什么。我自己也不知道。
onizuka[angry]: 那个戴眼镜的小鬼，跟你一辆车来的？
ritsu: 有坂老师。
onizuka[dark]: ……老师。哼。长大了啊。
@hide
@set prologue_m_onizuka1
@return

# prologue_t_onizuka1b
@show onizuka[angry] C
onizuka[angry]: 看什么看。看守所里不让抽，老子在外头抽总行吧。
@hide
@return

# prologue_t_enjo1
@if prologue_m_enjo1 -> prologue_t_enjo1b
@show enjo[smile] C
enjo[smile]: 七濑施主。
enjo[normal]: 这雨，要下好几天了。山里的人都说，今年的台风走得慢。
: 他手里的念珠一颗一颗地拨着。深色的木珠，颗颗一样大，间距匀称。
ritsu: 住持以前也在这里？
enjo[normal]: 嗯。2000 年到监狱停用，我在这里做教诲师。每周来两次，给愿意听的人讲经。
enjo[smile]: 寺就在河那边，走过来半个钟头。
ritsu: 这么热的天，您一直穿长袖。
enjo[normal]: ……出家人的习惯。手臂上有些旧伤，不好看。
: 他把右边的袖口往下拉了拉。念珠停了一下，又继续拨了下去。
@hide
@set prologue_m_enjo1
@return

# prologue_t_enjo1b
@show enjo[smile] C
enjo[smile]: 杜鹃叫的是「不如归去」。山里的老人这么说。……回去吧，回去吧。
@hide
@return

# prologue_tour_mid
@bg courtyard
@weather rain
@bgm gallows
@caption 16:10 中庭 刑场院门前
: 雨下得密了。
: 中庭的石板路尽头，那道内墙上的铁门前，久住停下了脚步。他从腰间那一大串钥匙里，挑出一把单独系着红绳的。
@show kuzumi[normal] C
kuzumi[normal]: 刑场。
kuzumi[normal]: 本监狱是全国少数几座设有刑场的监狱之一。最后一次执行，是 2003 年 9 月 24 日。
kuzumi[normal]: 开业以后，这里作为「展示设施」对客人开放。今天，先请各位看一看。
@hide
@se keys
: 钥匙插进锁孔。锁很涩，久住用了两次力，才拧开。
@se gate
: 铁门向里打开了。门后是一个小小的院子，铺着碎石，院子尽头一栋低矮的平房。灰色的墙，没有窗。
: 跟进来的人比刚才少了。城之内没有来。黑须在所长室接电话。江间和吉良、有坂、柏木站在院门口，犹豫了一下，还是进来了。
: 鬼塚叼着烟，最后一个跨过门槛。蜂谷不知什么时候也到了，手里拎着一只工具箱。御堂的轮椅，由雏推着。
@show kuzumi[normal] C
kuzumi[normal]: 第一间，教诲室。
kuzumi[normal]: 执行当日的早上，死刑确定者在这里，最后一次听经。
@hide
@explore prologue_gallows

// ================= 刑场：调查点 =================
# prologue_g_altar
@if prologue_f_kyokai -> prologue_g_altar2
: 教诲室比想象的小。正面一座小小的佛坛：一尊巴掌大的佛像，一卷经，一只插着残香的香炉。
: 佛坛前，两把木椅子相对放着，中间一张矮桌，桌上一套茶具。
: 圆城站在佛坛前，双手合十，很久没有动。
@show enjo[sad] C
enjo[sad]: ……这里，一点都没有变。
enjo[normal]: 那天早上，我在这里念完了经。他喝了一杯茶，说了声「多谢」。
enjo[normal]: 然后，帘子拉开了。
: 他的手指捏着一颗念珠，没有拨过去。
@hide
@set prologue_f_kyokai
@return

# prologue_g_altar2
: 小佛坛。香炉里的残香，是很多年前的。
@return

# prologue_g_chairs
: 两把相对的木椅子。一把的扶手被磨得发白，一把还是新的颜色。
: 坐在这一把上的人，每周都不一样。坐在那一把上的人，大概从来没有换过。
@return

# prologue_g_curtain
: 墙上一幅蓝色的帘子，垂到地面。帘子后面是一道门，通往下一间。
: 帘子的下摆有一处磨破了，像是被很多只手掀开过。
@return

# prologue_g_trapdoor
@if prologue_f_trapdoor -> prologue_g_trapdoor2
@bgm gallows
: 执行室。方方正正的一间屋，四壁刷着淡绿色的漆。
: 地板的正中，一块红色边框围起来的方形活板，大约一米见方。木板是灰色的，边缘一圈细细的缝。
@show kuzumi[normal] C
kuzumi[normal]: 踏板。一点一米见方。下面是地下室，落差二点六米。
kuzumi[normal]: 三个按钮按下，电磁锁松开，踏板向下打开。
@hide
@show hachiya[normal] C
hachiya[normal]: ……这个机关，我修过。
: 蜂谷蹲在踏板边上，用指头抠了抠那道缝。
hachiya[normal]: 去年老板说要搞那个什么体验，叫我来看看。一按，它不动，锈死了。
hachiya[normal]: 老子……我钻到底下，一个合页一个合页地上油，弄了两个礼拜。
hachiya[normal]: 底下还有根检修用的插销。插上它，上面按钮怎么按，这板子都落不下来。修的时候就靠它保命。
hachiya[smile]: 嘿……这玩意儿修得再好，也不是什么好东西。
@hide
@get prologue_trapdoor
@set prologue_f_trapdoor
@return

# prologue_g_trapdoor2
: 红框的踏板。下面落差二点六米。底下有一根检修插销。
@return

# prologue_g_noose
@if prologue_f_knot -> prologue_g_noose2
: 天花板正中一只铁环，铁环上垂下一根粗麻绳，末端结成一个圈，停在人的胸口那么高。
: 绳圈上的结打得很特别。一圈压着一圈，紧紧的，像一节一节的竹子。
@show kuzumi[normal] C
kuzumi[normal]: 酒店展示用的旧绳。……结，是本人打的。
kuzumi[normal]: 刑务官结。
kuzumi[normal]: 这种结，只有我们会打。解开很难。
: 他看着那个结，像在看一件自己做过的、做得很好的活儿。然后移开了目光。
@hide
@get prologue_knot
@set prologue_f_knot
@return

# prologue_g_noose2
: 刑务官结。一圈压一圈。只有他们会打。
@return

# prologue_g_stairs
: 执行室的一角，一道水泥楼梯往下走，通往地下室。
: 律一级一级地数下去。
: 十三。
@se footsteps
> 十三级台阶。……真的是十三级。
@return

# prologue_g_exwindow
: 正面墙上一面很大的玻璃窗。玻璃后面是另一间屋子，帘子半拉着，看得见一排长椅的轮廓。
: 站在踏板上的人，看得见玻璃后面的人吗？
@return

# prologue_g_buttons
@if prologue_f_buttons -> prologue_g_buttons2
: 按钮室。和执行室只隔一面墙的一间窄屋。
: 墙上并排三个黑色的大按钮，嵌在铜框里，擦得很亮。按钮上方一盏小红灯，没有亮。
@show kuzumi[normal] C
kuzumi[normal]: 执行时，三名刑务官站在这里。看见那边的信号，三个人同时按下。
kuzumi[normal]: 三个按钮里，只有一个真正连着踏板的电磁锁。另外两个，什么也不连。
kuzumi[normal]: 哪一个是真的，谁也不知道。
kuzumi[normal]: ……是为了让人睡得着觉。
@hide
: 他说完，把双手背到身后去。可是律已经看见了——那两只白手套，在发抖。
@show sayo[sad] C
sayo[sad]: ……
: 小夜也看见了。她没有说话，只是把自己戴着手套的右手，轻轻握了起来。
@hide
@get prologue_buttons
@set prologue_f_buttons
@return

# prologue_g_buttons2
: 三个按钮。只有一个是真的。谁也不知道是哪一个。
@return

# prologue_g_panel
: 按钮室的墙角，一只灰色的铁皮配电箱，锁着。箱子上贴着一张褪色的标签：「电磁锁　踏板」。
: 一根旧电线管从配电箱顶上爬出来，钻进隔壁执行室的墙里。
@return


# prologue_g_glass
@if prologue_f_viewing -> prologue_g_glass2
: 立会室。一排长椅，正面一面大玻璃，深色的帘子拉开了一半。玻璃那边，绞索垂着，踏板方方正正。
: 御堂的轮椅停在玻璃前面，正对着那根绳子。
: 他一言不发。毯子下面，那只握着黑皮笔记本的手，指节发白。
: 雏站在轮椅后面，双手还扶着轮椅的把手。她也看着玻璃那边。看了很久。
@set prologue_f_viewing
@return

# prologue_g_glass2
: 玻璃那边的踏板与绞索。从这一侧看过去，像一张画。
@return


# prologue_g_exit
@if prologue_f_exit -> prologue_g_exit2
: 地下室。水泥地，四壁潮得发黑。头顶就是那块踏板，从下面看，是一块方方的木板，四边是铁合页。
: 后墙上一扇矮矮的铁门，门上横着一根粗门闩。
@show kuzumi[normal] C
kuzumi[normal]: 搬出口。遗体从这里运出去。
kuzumi[normal]: 搬出口从里面上闩，一年开不了一次。
: 他双手握住门闩，用力往外拉。门闩发出生锈的、很难听的声音，一点一点地挪开了。
@se latch
: 铁门推开一条缝。外面的雨声一下子涌了进来，带着湿泥的味道。
kuzumi[normal]: 外面是后巷。……请小心脚下。
@hide
@get prologue_exit
@set prologue_f_exit
@return

# prologue_g_exit2
: 搬出口的矮铁门。门闩很涩。一年开不了一次。
@return

# prologue_g_coffin
: 墙边放着一口白木棺。没有上漆的白木，盖子合着，四角钉着木楔。
: 蜂谷说，那是酒店的「展品」。可是没有人走过去掀开它看。
@return

# prologue_g_trapabove
: 从下面往上看，踏板是一块方方的木板，被四只粗铁合页吊着。合页上的油还是新的，亮亮的。
: 合页旁边，一根铁插销收在卡槽里——蜂谷说的检修插销。
@return

# prologue_g_mud
@if prologue_f_redclay -> prologue_g_mud2
: 搬出口外面，是一条很窄的巷子。一边是刑场的内墙，一边是五米高的外墙，头顶只剩一线灰色的天。
: 地上没有铺路面，是红土。雨一泡，红得像铁锈，又黏又软。
@show kuzumi[normal] C
kuzumi[normal]: 后巷。沿着内墙走六十米，通到厨房的后院。以前，送遗体的车停在那边。
kuzumi[normal]: 本监狱里，只有这一段是红土。中庭是砂石，锅炉房那一侧是水泥。
@hide
@get prologue_redclay
@set prologue_f_redclay
@return

# prologue_g_mud2
: 后巷的红土。踩一脚，就是一个深深的鞋印。
@return

# prologue_g_alleywood
: 巷子的尽头，隐约看得见厨房后院的柴堆，盖着一块蓝色的塑料布，被雨打得噼噼啪啪响。
@return

// ================= 刑场：人物 =================
# prologue_t_enjo2
@if prologue_m_enjo2 -> prologue_t_enjo2b
@show enjo[normal] C
enjo[normal]: ……七濑施主。
enjo[normal]: 这两把椅子，我坐的是这一把。
: 他指了指扶手还是新颜色的那一把。
enjo[sad]: 他坐的那一把，扶手是他自己磨白的。四年，每周两次。他一边听经，一边用手指摸扶手。
enjo[normal]: 他话很少。听经的时候，会跟着念。念得很慢，有的字念错了，我也不去纠正他。
@hide
@set prologue_m_enjo2
@return

# prologue_t_enjo2b
@show enjo[normal] C
enjo[normal]: 请先走吧。我想在这里，再站一会儿。
@hide
@return

# prologue_t_hachiya2
@if prologue_m_hachiya2 -> prologue_t_hachiya2b
@show hachiya[dark] C
hachiya[dark]: ……大侦探。你说，人站在这块板子上的时候，想什么？
hachiya[normal]: 我想了一年。修它的时候，躺在底下，一边上油一边想。
hachiya[smile]: 想不出来。老子脑子不好使。哈。
@hide
@set prologue_m_hachiya2
@return

# prologue_t_hachiya2b
@show hachiya[normal] C
hachiya[normal]: 别往踏板上站啊。插销没插，我可不保证。
@hide
@return

# prologue_t_kuzumi2
@if prologue_m_kuzumi2 -> prologue_t_kuzumi2b
@show kuzumi[normal] C
kuzumi[normal]: ……七濑先生。有问题，请问。
ritsu: 您按过这里的按钮吗？
: 久住没有马上回答。他看着墙上的三个按钮，像在等它们之中的一个先开口。
kuzumi[normal]: 按过。
kuzumi[normal]: ……请往下一间走。
@hide
@set prologue_m_kuzumi2
@return

# prologue_t_kuzumi2b
@show kuzumi[normal] C
kuzumi[normal]: 地下室在楼梯下面。请扶着墙走。
@hide
@return

# prologue_t_mido2
@if prologue_m_mido2 -> prologue_t_mido2b
@show mido[normal] C
mido[normal]: ……
: 御堂没有回头。
: 律在他旁边站了一会儿，什么也没有问。玻璃那边的绳子，一动不动。
@hide
@set prologue_m_mido2
@return

# prologue_t_mido2b
@show mido[normal] C
mido[normal]: ……七濑君。让我一个人，看一会儿。
@hide
@return

# prologue_t_onizuka2
@if prologue_m_onizuka2 -> prologue_t_onizuka2b
@show onizuka[dark] C
onizuka[dark]: 哼。就是这里啊。
onizuka[normal]: 我抓的人，判了死刑的，一共三个。这是第一次来看他们走完的地方。
onizuka[angry]: ……别那么看我，小子。抓人是我的活儿，判是法官的活儿，按按钮是别人的活儿。
onizuka[dark]: 一人一份。谁也别多拿。
@hide
@set prologue_m_onizuka2
@return

# prologue_t_onizuka2b
@show onizuka[angry] C
onizuka[angry]: 走了走了。这地方，烟都点不着。
@hide
@return

# prologue_t_sayo2
@if prologue_m_sayo2 -> prologue_t_sayo2b
@show sayo[surprise] C
sayo[surprise]: 哇，律君，我的鞋！
: 小夜的鞋尖踩进了红泥里，拔出来，鞋头裹了一圈铁锈色的泥。
sayo[sad]: 新买的呢……这个颜色洗得掉吗～
sayo[normal]: ……律君。刚才在按钮室，久住先生的手。
ritsu: 嗯。我看见了。
sayo[normal]: 五年了，还在抖。
@hide
@set prologue_m_sayo2
@return

# prologue_t_sayo2b
@show sayo[sad] C
sayo[sad]: 红红的……像是踩到了什么不该踩的东西。
@hide
@return

# prologue_gallows_end
@bg gallows_basement
@bgm gallows
@caption 16:38 刑场 地下室
: 众人从后巷回到地下室。久住拉上铁门，双手握住门闩，一点一点地推回去。
@se latch
: 生锈的声音。然后，「咚」的一声，闩到底了。
@show kuzumi[normal] C
kuzumi[normal]: 刑场，到此为止。
kuzumi[normal]: 院门由本人上锁。……请各位往教诲堂走。
@hide
: 走上那十三级台阶的时候，没有人说话。
@goto prologue_chapel

# prologue_chapel
@bg chapel
@bgm calm
@caption 16:42 教诲堂
: 教诲堂在中央看守所旁边，是一间小小的礼堂。一排排木长椅，正面一座金色的佛坛，佛坛下有几只抽屉。墙角一架旧风琴。
: 高窗透进雨天灰白的光，落在佛坛的供花上。花是新的，大概是谁今天刚换的。
@show kuzumi[normal] C
kuzumi[normal]: 教诲堂。以前，受刑者在这里听宗教讲话、唱歌、过节。
kuzumi[normal]: 开业以后，打算做成婚礼的会场。……老板的意思。
@hide
: 吉良「噗」地笑了一声，又没笑下去。
: 众人在长椅间走了一圈，看了看风琴，看了看匾额。久住说，资料室在管理栋二楼，是导览的最后一处。
: 大家往外走。
: 圆城没有动。
: 他站在佛坛前，双手合十，念珠垂在指间。没有念经，也没有拨珠子，就那样站着。
: 律走到门口，回头看了一眼。圆城还站在那里。雨光照在他的光头上，照在他放到手腕的袖口上。
> ……他在想什么？
: 律等了一会儿。圆城一直没有回头。
@goto prologue_archive

# prologue_archive
@bg archive
@bgm mystery
@caption 16:50 管理栋二楼 资料室
: 资料室里一排排铁皮档案柜，靠窗一张长桌。墙上的展板贴着监狱的老照片和建筑图纸：明治年间的奠基仪式、穿着囚衣排着队的人、五翼放射状的平面图。
: 长桌正中，摊开着一本厚厚的皮面簿子，玻璃罩子罩着。
@show kuzumi[normal] C
kuzumi[normal]: 执行记录簿。本监狱刑场的全部执行，都记在这里。
kuzumi[normal]: 老板的意思，作为「历史资料」展示。
@hide
: 律走到玻璃罩前。簿子翻在最后一页，最后一行。
@letter 执行记录簿（末页）\n\n2003 年 9 月 24 日　9 时 33 分　执行\n鸣泷一树（38）\n\n立会检察官　……\n所长　……\n医务官　……\n教诲师　圆城慈海\n执行担当刑务官　三名
@get prologue_ledger
: 签名栏上的名字，一个一个都是手写的。教诲师那一栏，字写得很端正。
@show kuzumi[normal] C
kuzumi[normal]: 当日执行担当刑务官，三名。
kuzumi[normal]: 其中一名，是本人。
@hide
: 资料室里一下子没有声音了。窗外的雨，打着玻璃。
@show kira[shock] C
kira[shock]: ……
: 吉良举起相机，又放下了。这一次，她没有按快门。
@hide
@show kuzumi[normal] C
kuzumi[normal]: 导览到此结束。
kuzumi[normal]: 隔壁是放送室。监狱的广播设备还能用，开业以后用来报时、放音乐。门锁坏了，还没有换。请勿入内。
kuzumi[normal]: 晚宴七点开始，在一楼食堂。在那之前，请各位自由活动。
@hide
: 他又敬了一个礼。转身的时候，脚跟碰在一起，咔的一声。
> 九点三十三分。
> 五年前。……再过五天，就是那一天。九月二十四日。
@goto prologue_free_start

# prologue_free_start
@bg rotunda
@bgm prison
@caption 17:00 中央看守所
: 离晚宴还有两个钟头。
: 雨一直下。穹顶上传来细细密密的沙沙声，像有很多只手在轻轻地挠着木头。
> 去和这里的每一个人说说话吧。
> 十四个人。今晚之前，我至少应该知道他们是谁。
@explore prologue_free

// ================= 自由行动：调查点 =================
# prologue_f_clock2
: 杜鹃钟。钟摆上的雏菊左、右，左、右。
: 分针和律的手表对比了一下：慢了不到半分钟。下午刚拨过。
@return

# prologue_f_keys2
: 钥匙板。一串一串的备用钥匙，静静地挂着。柜台后面没有人——久住去厨房准备晚宴了。
: 前台的柜台没有门，谁都可以绕进去。
@return

# prologue_f_dwindow
: 食堂的高窗。从这里望出去，雨中的中庭，远处是刑场那道内墙，墙上的铁门，门后低低的屋顶。
: 坐在这张长桌边吃饭的人，抬头就能看见刑场。
@return

# prologue_f_slogan
: 墙上一条褪色的旧标语：「三餐定时　细嚼慢咽」。下面有人用铅笔小小地添了一行：「不归不归」。
@return

# prologue_f_flour
: 厨房角落里，一摞面粉袋子，二十公斤一袋。有一袋开了口，用夹子夹着。
@show ema[normal] C
ema[normal]: 一周的食材，久住先生都备齐了。面粉够做两百个馒头。
@hide
@return

# prologue_f_backdoor
: 厨房的后门，门上有一扇小窗。窗外是后院，一大堆劈好的柴盖着蓝色塑料布。
: 柴堆那边，是刚才那条红土后巷的另一头。
@return

# prologue_f_poster
: 所长室墙上，一张新印的大海报。黑底，红字，正中画着三个并排的按钮。
@letter 不归谷监狱酒店　特别企划\n\n「执行体验」\n——那一刻，由您亲手按下。\n\n前刑务官亲自主持\n三个按钮，只有一个是真的。
: 海报下面印着一张小照片：按钮室，三个按钮前站着一个穿制服的背影。
> ……久住先生。
@return

# prologue_f_liquor
: 酒柜里一排洋酒，最显眼的位置上是一瓶开了封的白兰地，旁边两只水晶杯。
: 酒柜的玻璃门上，贴着一张剪下来的报纸：几年前的选举，黑须拄着拐杖，举着双手的照片。
@return

# prologue_f_holes
: 面会室。一道厚玻璃把屋子隔成两半，玻璃上开着一圈小小的圆孔，用来说话。
: 玻璃那边也有一把椅子。坐在那边的人，说话的声音穿过这些小孔，会变成什么样子？
@return

# prologue_f_junction
: 前庭，正门旁的门卫室。朝前庭的这一面外墙上，钉着一只灰色的铁皮箱子，一根黑色的电线从墙头钻进来，接进箱子里，再从箱底伸出去，往管理栋的方向埋进地里。
: 箱门上印着电话公司的标记。
> 电话线。整座山谷，就靠这一根线，和外面连着。
@return

# prologue_f_camphor
: 老樟树。树干要三个人才抱得过来，树根把砂石地拱起了一大块。雨打在叶子上，香气被泡得浓浓的。
: 树根边上，有几个被摁灭的烟头。
@return

# prologue_f_chapelaltar
: 教诲堂的佛坛。金色的佛龛，供花，经卷。佛坛下面一排几只木抽屉，抽屉的铜拉手被擦得很亮。
: 佛坛前的地板上，有两块颜色稍浅的地方——像是有人在这里跪过很多次。
@return


# prologue_f_panels
: 监狱史展板。明治四十一年的奠基照片；昭和年间的运动会；最后一张，2004 年 3 月的停用仪式，一排穿制服的刑务官对着镜头敬礼。
: 前排最右边的那一个，是年轻一些的久住。
@return

# prologue_f_ledger2
: 玻璃罩下的执行记录簿。往前翻不了——罩子锁着。最后一行的墨水，比前面几行都要黑一些。
@return

// ================= 自由行动：人物 =================
# prologue_p_hina
@if prologue_m_hina -> prologue_p_hina2
@set prologue_m_hina
@show hina[normal] C
: 雏坐在柱子下的一把椅子上，膝上放着一只文件夹，抬头看着钟。
hina[normal]: 七濑先生。
hina[normal]: 我现在在一家律师事务所做调查员。……再审的辩护团。
hina[normal]: 哥哥死了以后，也可以申请再审。法律上叫「死后再审」。
ritsu: 您是为这个来的？
hina[normal]: 黑须先生写信给我，说想「和解」。说开业那天，要请死刑犯的家属来，跟大家握手。
hina[normal]: 我想，来看看也好。
hina[normal]: 看看那些人，现在是什么样子。
: 她说得很平静。文件夹的边角，被她的手指压出了一道白痕。
ritsu: 「那些人」。
hina[normal]: ……七濑先生，您也收到信了吧。
hina[normal]: 不是黑须先生的。是另一封。
@se heartbeat
ritsu: ……您怎么知道？
hina[normal]: 您下车的时候，手一直按在大衣的内袋上。像是怕它丢了。
hina[smile]: 我做调查员，看人看惯了。……对不起，我多嘴了。
@hide
@return

# prologue_p_hina2
@show hina[normal] C
hina[normal]: 钟又走了一会儿了。……晚宴之前，我再来拨一次。
@hide
@return

# prologue_p_kuzumi
@if prologue_m_kuzumi -> prologue_p_kuzumi2
@set prologue_m_kuzumi
@show kuzumi[normal] C
kuzumi[normal]: 七濑先生。
kuzumi[normal]: 晚宴之前，本人要在厨房准备。晚宴期间也在食堂上菜。前台暂时无人值守。有事请到食堂找本人。
ritsu: 晚饭是久住先生做？
kuzumi[normal]: 本人，乌丸小姐，江间女士。乌丸小姐主动要求帮忙。……她说，甜点归她。
ritsu: ……那就放心了。
@hide
@return

# prologue_p_kuzumi2
@show kuzumi[normal] C
kuzumi[normal]: 晚宴七点。请勿迟到。
@hide
@return

# prologue_p_jonouchi
@if prologue_m_jonouchi -> prologue_p_jonouchi2
@set prologue_m_jonouchi
@show jonouchi[normal] C
: 长桌的一端，一个穿黑色套装的女人摊着一叠文件，银灰色的短发剪得像刀锋一样齐。领口别着律师徽章。
jonouchi[normal]: ……七濑侦探。
jonouchi[normal]: 不用自我介绍，我知道你是谁。几年前你在记者会上说的那些话，我看过报道。
jonouchi[smile]: 勇敢。也很幼稚。
jonouchi[normal]: 我是律师。城之内。顺便一提，我是作为黑须先生的法律顾问来的，不是来度假的。
ritsu: 法律顾问也去看刑场吗？
jonouchi[normal]: 刑场？我没有兴趣参观已经结束的东西。
jonouchi[dark]: ……你还有事吗？我在工作。
@hide
@return

# prologue_p_jonouchi2
@show jonouchi[normal] C
jonouchi[normal]: 侦探。你知道「法律」是什么吗？是让人睡得着觉的东西。……请让我安静工作。
@hide
@return

# prologue_p_arisaka
@if prologue_m_arisaka -> prologue_p_arisaka2
@set prologue_m_arisaka
@show arisaka[smile] C
: 有坂坐在长桌的另一头，在一叠明信片上写着什么。
arisaka[smile]: 啊，七濑先生。我在给班上的孩子写明信片。说好了出门要寄一张回去。
arisaka[normal]: ……可是这里，好像连邮筒都没有。
arisaka[smile]: 回去的时候再寄吧。「老师住进了真正的监狱」——他们一定会笑死的。
: 他笑了一下。笑容很快就没了。
arisaka[normal]: 七濑先生……您在车上听见了吧。十四年前，我……作过证。
arisaka[normal]: 那年我十五岁。我看见了一个人，从桥那边走过来。
arisaka[smile]: 我在班上讲过很多次。「要勇敢地说出自己看见的东西」。
arisaka[normal]: ……可是到了这里，我忽然不太想讲了。
@hide
@return

# prologue_p_arisaka2
@show arisaka[normal] C
arisaka[normal]: 我、我先把明信片写完。
@hide
@return

# prologue_p_ema
@if prologue_m_ema -> prologue_p_ema2
@set prologue_m_ema
@show ema[normal] C
: 江间把白外套脱了，挽着袖子在灶台前切萝卜。每一片的厚度都一样。
ema[normal]: 七濑君。……我在这里帮忙，算是赎罪吧。我做饭难吃，只会切。
ema[normal]: 汤里的盐，四克。乌丸小姐说要放「一小撮」，我量了一下，她的一小撮是二点三克。
ema[smile]: 不够。
ema[normal]: 我以前在县警的科搜研工作。毛发、纤维。显微镜下面的东西。
ema[normal]: 后来去了大学。……人到了一定的年纪，就不想再看显微镜了。
@hide
@return

# prologue_p_ema2
@show ema[normal] C
ema[normal]: 萝卜，二十八片。……够了。
@hide
@return

# prologue_p_sayo
@show sayo[smile] C
sayo[smile]: 律君！来得正好，尝尝这个！
: 小夜把一勺奶油塞进律的嘴里。
sayo[smile]: 今晚的甜点，布丁～山里的鸡蛋，好浓！
sayo[normal]: ……江间老师刀工好厉害。萝卜切得跟尺子量过一样。
sayo[normal]: 不过她切菜的时候，一句话都不说。切完一根，就看一会儿窗外。
@hide
@return

# prologue_p_kurosu
@if prologue_m_kurosu -> prologue_p_kurosu2
@set prologue_m_kurosu
@show kurosu[smile] C
kurosu[smile]: 名侦探先生！来来来，坐坐坐！白兰地？不喝？哈哈，侦探都这样！
kurosu[smile]: 怎么样，我这海报！「执行体验」！东京的电视台下礼拜就来拍！
kurosu[smile]: 抗议？有啊！报纸写我「不道德」！哈哈哈，越骂越好，骂得越凶，预约越多！
ritsu: 前刑务官亲自主持——是久住先生？
kurosu[smile]: 当然！真家伙！别的地方哪找得到真按过按钮的人！
kurosu[normal]: 他不太愿意。我说，久住啊，你按都按过了，示范一下有什么。
: 黑须把拐杖靠在写字台边上，又拿起来，又靠回去。
kurosu[smile]: 我这个人啊，一辈子靠这张嘴吃饭。选举靠它，生意靠它。
kurosu[smile]: 我老婆说，我这张嘴，死了都闭不上。哈哈哈哈！
kurosu[normal]: ……对了，名侦探先生是谁请来的？我的事务所？哦，哦，对，对，事务所。
@hide
@return

# prologue_p_kurosu2
@show kurosu[smile] C
kurosu[smile]: 晚宴上我还要讲话！好好听啊！
@hide
@return

# prologue_p_mido
@if prologue_m_mido -> prologue_p_mido2
@set prologue_m_mido
@show mido[normal] C
: 面会室里，御堂的轮椅停在厚玻璃的这一边。玻璃那边的椅子空着。
mido[normal]: ……七濑君。
mido[normal]: 我年轻的时候，常来这种地方。不是面会，是去看。看被告人，看他们的家属，隔着一块玻璃。
mido[normal]: 后来，我坐到了法庭上面。法台很高。从上面往下看，被告人很小。
mido[normal]: 比隔着玻璃，还要远。
: 他把手放在玻璃上。手背上布满了老人斑。
mido[normal]: ……人老了，话就多了。你去吧。
@hide
@return

# prologue_p_mido2
@show mido[normal] C
mido[normal]: 我在这里，再坐一会儿。
@hide
@return

# prologue_p_kashiwagi
@if prologue_m_kashiwagi -> prologue_p_kashiwagi2
@set prologue_m_kashiwagi
@show kashiwagi[normal] C
: 柏木坐在中庭的屋檐下，背靠着红砖墙，望着雨。酒壶放在脚边。
kashiwagi[normal]: 七濑先生。……我刚想起来，吉良小姐在车上问我，在哪儿见过我的名字。
kashiwagi[smile]: 在报纸上。十四年前。「国选辩护人柏木浩二律师表示，将尽全力」。
kashiwagi[normal]: 那是我这辈子，唯一一次上报纸。
kashiwagi[dark]: 尽全力。……我说过这种话啊。
: 他拿起酒壶，晃了晃。是空的。
kashiwagi[smile]: 我是个没用的律师。这句话，你可以记下来。
@hide
@return

# prologue_p_kashiwagi2
@show kashiwagi[normal] C
kashiwagi[normal]: 晚饭有酒吗？……有就好。
@hide
@return

# prologue_p_onizuka
@if prologue_m_onizuka -> prologue_p_onizuka2
@set prologue_m_onizuka
@show onizuka[normal] C
: 鬼塚又蹲回了樟树下。这一次，烟点着了。
onizuka[normal]: 侦探。我问你一句。
onizuka[dark]: 那个姓鸣泷的丫头，你觉得她来干什么？
ritsu: 她说，来看看。
onizuka[dark]: 哼。死刑犯的妹妹，看看。
onizuka[angry]: 我抓过的人，家里人没有一个不恨我的。有的往我家门口泼油漆，有的写信说要我偿命。
onizuka[dark]: 那丫头见了我，鞠了一躬。
onizuka[normal]: 一个恨你的人，冲你鞠躬。你说，这是什么意思？
: 他把烟头弹进雨里。
onizuka[normal]: 凶手都会说自己是无辜的，小子。家属也一样。
@hide
@return

# prologue_p_onizuka2
@show onizuka[angry] C
onizuka[angry]: 少跟我套近乎。
@hide
@return

# prologue_p_enjo
@if prologue_m_enjo -> prologue_p_enjo2
@set prologue_m_enjo
@show enjo[smile] C
: 教诲堂里，圆城已经不站在佛坛前了。他坐在最前排的长椅上，正在给供花换水。
enjo[smile]: 七濑施主。刚才失礼了。
enjo[normal]: 人老了，站在佛前面，就会想起很多事。
ritsu: 您说「人老了」。您才四十几岁吧。
enjo[smile]: 出家人，比一般人老得快。
enjo[normal]: 七濑施主知道杜鹃为什么叫「不如归去」吗？
enjo[normal]: 古时候，有个国王丢了国家，死后化成了杜鹃，一直叫，叫到嘴里吐血。叫的就是这四个字。
enjo[normal]: 回去吧，回去吧。可是，回不去了。
: 念珠一颗一颗从他指间滑过去。这一次，他没有停。
@hide
@return

# prologue_p_enjo2
@show enjo[normal] C
enjo[normal]: 寺里的钟楼，傍晚我本该去撞的。……今天，就让它歇一天吧。
@hide
@return

# prologue_p_kira
@if prologue_m_kira -> prologue_p_kira2
@set prologue_m_kira
@show kira[smile] C
: 资料室里，吉良趴在长桌上，剪贴本摊开着，旁边是她从档案柜里翻出来的几本旧刊物。
kira[smile]: 侦探先生！你看你看——这是我当年的连载！
: 剪贴本里，一页一页贴着发黄的周刊内页。大字标题：「盂兰盆之鬼」。
kira[normal]: 这名字，是我起的。那时候我刚进周刊，主编说标题要「吓人」。
kira[smile]: 盂兰盆夜，鬼回来的日子，一个前科犯在桥下……多好的标题。卖疯了。
kira[normal]: 那个人后来一直被叫做「鬼」。审判的时候，执行的时候，报纸上都这么叫。
: 她翻页的手慢了下来。
kira[think]: ……喂，侦探先生。我刚才在这边档案柜里，看见一个名字。
kira[think]: 鬼塚刚。当年的主审讯官。还有城之内礼子——检察官。江间晶子——科搜研的毛发鉴定。御堂征一，审判长。
kira[shock]: 全在这里。今天，全在这座监狱里。
@hide
@return

# prologue_p_kira2
@show kira[normal] C
kira[normal]: 我得把今天的照片整理一下。……不知道为什么，手有点抖。
@hide
@return

# prologue_p_hachiya
@if prologue_m_hachiya -> prologue_p_hachiya2
@set prologue_m_hachiya
@show hachiya[smile] C
hachiya[smile]: 哟，律老弟！来烤烤火？锅炉边上暖和。
: 蜂谷正往锅炉里添柴，脸被火光映得通红。
hachiya[normal]: 晚上七点我还得去锁大门。老板定的规矩，天黑锁门，钥匙我揣着。
hachiya[smile]: 这么大的雨，谁还会来？连鬼都不来。哈哈。
hachiya[normal]: ……律老弟。今天来的那些人，你都认识？
ritsu: 正在认识。
hachiya[dark]: 我认识几个。
hachiya[normal]: 不，不是认识。是……见过。很久以前。
: 他往火里又塞了一根柴，不说话了。
@hide
@return

# prologue_p_hachiya2
@show hachiya[normal] C
hachiya[normal]: 去吧去吧。晚饭别迟了，久住那家伙最讨厌人迟到。
@hide
@return

# prologue_free_end
@bg rotunda
@bgm calm
@caption 18:30 中央看守所
: 雨声大了。穹顶上的沙沙声，变成了一阵一阵的哗哗声。
: 柱子上的杜鹃钟，小门弹开，木杜鹃探出头来，叫了一声。
@se cuckoo1
: 半点。
: 雏从三舍的铁栅门里走出来，站到柱子下面，踮起脚，把分针轻轻往前推了一点点。
: 离晚宴，还有半个钟头。
@freetime 1
@goto prologue_1850

# prologue_1850
@bg cell
@weather rain
@bgm rainy
@caption 18:50 一舍一号
: 律回到自己的房间。大衣和衬衫都被雨打湿了，贴在背上。
: 他换了一件干衬衫，把从车上一直带着的笔记本从大衣口袋里拿出来，掀开枕头，塞了进去。
: 枕头底下是白白的床单，除了笔记本，什么也没有。
> 老习惯。睡前想到的事，要记下来。笔记本放在手边。
@se knock
sayo: 律君～开饭啦～布丁在等你哦～
: 律关上门，用钥匙锁好，把钥匙放进口袋。
@se door
@goto prologue_dinner

// ================= 19:00 晚宴 =================
# prologue_dinner
@bg dining
@weather none
@bgm daily
@caption 19:00 食堂
: 食堂是旧监狱的「集体食堂」。一张长长的木桌，两边是固定在地上的长凳，长凳上铺了新的红坐垫。
: 墙角一台旧收音机，收音机上方挂着一只广播喇叭。高窗外面，雨把中庭的灯打得一晃一晃。
: 桌上摆着久住的炖菜、江间切的萝卜沙拉、山里的蘑菇饭，还有一壶又一壶热茶。
: 黑须坐在上首，拐杖靠在椅背上。久住背着手，站在他身后。
@show hachiya[normal] C
hachiya[normal]: 门锁好了！大门、小门，都锁了！
: 蜂谷从外面跑进来，雨衣上的水滴了一地。他拍了拍裤腰上的一串钥匙。
hachiya[smile]: 钥匙在老子……在我这儿。今晚谁也别想溜！哈哈！
@hide
: 七点十五分，人都到齐了。御堂的轮椅停在桌子的一角，雏在他旁边坐下。
: 有人说汤好喝。有人说雨好大。说完这些，桌上就没有别的话了。
: 打破沉默的，是吉良。
@show kira[smile] C
kira[smile]: 喂，各位。我有个发现。下午在资料室，我翻出了点好东西。
: 她把那本厚厚的剪贴本「啪」地放在桌上，翻开。
kira[smile]: 十四年前，「盂兰盆之鬼」。我写的。各位，看看这一页的照片——
kira[think]: 主审讯官，鬼塚刚警部补。
kira[think]: 公诉检察官，城之内礼子。
kira[think]: 毛发鉴定，县警科搜研，江间晶子技官。
kira[think]: 一审审判长，御堂征一。国选辩护人，柏木浩二。
kira[think]: 目击证人，当时十五岁的「少年 A」——
@hide
: 吉良的手指，停在一个人的脸上。
@show arisaka[shock] C
arisaka[shock]: ……
arisaka[shock]: 我、我……是的。是我。
@hide
@show jonouchi[normal] L
@show onizuka[angry] R
onizuka[angry]: ……你是那个检察官。
jonouchi[normal]: 你是那个刑警。审讯室里抽烟抽到警报响的那一个。
onizuka[angry]: 你还有脸说？调书是你一个字一个字逼着我们改的！
jonouchi[smile]: 我只是要求「文书齐全」。改的是你们。
@hide
@show ema[sad] C
ema[sad]: ……城之内检察官。好久不见。
ema[normal]: 您还是一样，说话的时候不看人。
@hide
@show kashiwagi[smile] C
kashiwagi[smile]: 哈……审判长阁下也在啊。我当年，在您面前，一句像样的话都没说出来。
@hide
@show mido[normal] C
mido[normal]: ……
: 御堂没有回答。他低着头，看着自己的汤碗。汤碗里映着天花板上的灯。
@hide
@show kira[shock] C
kira[shock]: 还有……支援会的组织者，县议员黑须隆之介先生。
kira[shock]: 当年执行担当的刑务官。当年在拘留所里的……
: 她看了一眼蜂谷，没有说下去。
kira[think]: 当年在不归谷监狱，陪他到最后的教诲师。
kira[shock]: ……然后，是他的妹妹。
@hide
: 桌上的空气，像是一下子凝固了。
: 蜂谷低下头，往嘴里扒饭。圆城的念珠停在了指间。雏把茶杯放回桌上，没有发出一点声音。
@show sayo[normal] C
sayo[normal]: ……律君。
sayo[normal]: 一张桌子，坐满了当年的人。
ritsu: ……嗯。
sayo[sad]: 只少一个。
@hide
> 那个被判了死刑的人。
> 不，不止。还少一个——被勒死在芦苇滩上的女孩。
@goto prologue_dinner2

# prologue_dinner2
@bgm tension
@show kurosu[smile] C
kurosu[smile]: 哈哈哈哈！好啊！好啊！叙旧！这就是我要的！
: 黑须拄着拐杖站起来，一只手举着白兰地酒杯。他的声音大得让桌上的碗都在嗡嗡响。
kurosu[smile]: 各位！十四年前，我们都在同一条船上！为了正义，为了被害人的家属！
kurosu[smile]: 今天，我把大家请到一起，是为了——「和解」！
kurosu[smile]: 鸣泷小姐，你也来了，我真是太高兴了！这就是和解！这就是新时代！
@hide
: 雏低下头，鞠了一躬。没有说话。
@show kurosu[smile] C
kurosu[smile]: 然后！我要宣布一件大事！
kurosu[smile]: 明天晚上十点！刑场！「执行体验」！正式开业前的特别预演！
kurosu[smile]: 踏板上挂一个假人，套上白头巾！三位客人，同时按下三个按钮！
kurosu[smile]: 只有一个是真的！踏板「咚」地落下去——那一刻，亲身体会！
kurosu[smile]: 由前刑务官，久住宪治，亲自主持！
@hide
: 久住站在他身后，背着手。白手套攥成了拳头。他的脸上，什么表情也没有。
@show kurosu[smile] C
kurosu[smile]: 按按钮的三位，明天下午抽签决定！公平！公正！哈哈哈！
kurosu[smile]: 东京的电视台下礼拜就来拍！各位都是「当事人」，好好想想到时候说什么！
@hide
@get prologue_experience
@show jonouchi[smile] C
jonouchi[smile]: ……低俗。
jonouchi[normal]: 黑须先生，作为您的法律顾问，我建议您取消。这种东西，诉讼的风险比收益大。
jonouchi[smile]: 不过您不会听的。您从来不听。
@hide
@show onizuka[angry] C
onizuka[angry]: 混账东西！
: 鬼塚一拳砸在桌上。碗跳了起来。
onizuka[angry]: 拿死人做买卖，还要拉老子一起上电视？你当年拉我去集会的时候，也是这副嘴脸！
@hide
@show kurosu[smile] C
kurosu[smile]: 哎呀，鬼塚君，火气还是这么大！喝酒，喝酒！
kurosu[smile]: 我这个人啊，一辈子靠这张嘴。我老婆说——我这张嘴，死了都闭不上！哈哈哈哈！
@hide
@se door
: 一阵轮子转动的声音。御堂的轮椅，从桌边退了出去。
@show mido[normal] C
mido[normal]: ……失陪了。
: 他没有看黑须一眼。
@hide
: 雏站起来，推着御堂的轮椅出了食堂。墙上的钟，七点四十分。
: 黑须愣了一下，马上又笑起来：「审判长累了！累了！」
@goto prologue_dinner3

# prologue_dinner3
@bgm calm
@caption 19:40～20:55 食堂
: 晚宴后来变得很奇怪。没有人提前离席，可是也没有人一直坐着。
: 律一边吃，一边记下了进进出出的人。这也是老习惯。
: 七点五十五分，雏推着空轮椅回来——她说御堂先生想一个人在房间里休息，轮椅就放在食堂门口。
: 鬼塚出去抽了三次烟。穹顶下不许明火，他每次都要走到中庭的屋檐下去。
: 柏木去了两次洗手间。城之内回了一趟房间，拿来一叠文件，又被黑须拉着喝酒，没看成。
: 吉良说相机的电池没电了，回房换了一块。圆城去教诲堂给供花换水，十几分钟才回来。
: 有坂出去了一次，回来的时候眼镜上全是雨水。蜂谷八点多去锅炉房添了一回柴。
: 小夜和江间在厨房和食堂之间来回端菜。雏去厨房烧了好几回开水。
: 久住一直在上菜。八点半，他向黑须行了个礼：「本人去做夜间点检。」出去了十几分钟。
> ……每个人都出去过。
> 一舍、二舍、三舍、所长室——离食堂都不过一两分钟。
@show kuzumi[think] C
kuzumi[think]: ……
: 久住回来的时候，眉头皱着。他走到黑须身边，弯下腰，说了句什么。
: 黑须挥了挥手：「小事，小事！」
@hide
@show kurosu[smile] C
kurosu[smile]: 对了！电视台！我得给电视台打个电话！明天的采访要敲定！
: 八点四十五分，黑须拄着拐杖去了前台。八点五十五分，他满面红光地回来了。
kurosu[smile]: 打通了！说好了！下礼拜三，摄影组进山！哈哈哈！
kurosu[smile]: 这破山谷，就这一根电话线——总算还靠得住！
@hide
@get prologue_lastcall
@show sayo[smile] C
sayo[smile]: 律君，布丁！我做的！第一个给你～
: 小白瓷杯里，布丁颤巍巍的，上面淋着深色的焦糖。
sayo[smile]: 怎么样？怎么样～？
ritsu: ……好吃。
sayo[smile]: 嘿嘿～
@hide
@show kurosu[smile] C
kurosu[smile]: 来！各位！再干一杯！为了明天！为了不归谷！
@hide
: 八点五十八分。黑须第二次站起来举杯。吉良举起了数码相机，咔嚓、咔嚓，一张接一张地拍。
: 雏的座位空着。她又去厨房烧水了。
: 律看了一眼墙上的钟。秒针，正一格一格地走向十二。
@goto prologue_broadcast

// ================= 21:00 广播 =================
# prologue_broadcast
@bgm stop
@se cuckoo
: 布谷。
: 布谷。
: 布谷。
: 声音是从墙角那只广播喇叭里出来的。
: 所有人都抬起了头。
@bgm cuckoo
cuckoo: 判决。
cuckoo: 开庭。
cuckoo: 本庭，自即日起，于不归谷开庭。
cuckoo: 主文。
cuckoo: 本庭，重新审理一九九四年盂兰盆夜，不归桥下一案。
cuckoo: 理由。
cuckoo: 十四年前的判决里，有一个错误。
@show kurosu[surprise] C
kurosu[surprise]: 什、什么……？
@hide
: 律站了起来。
> 放送室。管理栋二楼。——久住说过，门锁坏了。
ritsu: 久住先生！
@goto prologue_broadcast_run

# prologue_broadcast_run
@bg broadcast_room
@filter night
@se footsteps
@caption 21:02 管理栋二楼 放送室
: 律冲上楼梯。走廊里，每一只喇叭都在说话。声音在走廊里来回撞着，像好几个人在同时宣读同一份文书。
cuckoo: 本庭规则。
cuckoo: 一。本谷已与外界隔绝。直到台风过去、道路打通，任何人不得离开。
@se door
: 律一把推开放送室的门。
: 没有人。
: 调音台的指示灯亮着。旁边一台老式的卡座，仓门开着，里面是空的。
: 调音台旁边，摆着一台黑色的笔记本电脑。屏幕亮着，是锁屏的画面。一根音频线从它的耳机孔里伸出来，插进调音台上标着「外部输入」的孔。
cuckoo: 二。每有一人「被执行」，全体到中央看守所开庭：审理、评议、表决。
: 声音还在响。喇叭里在响，调音台的电平表一跳一跳——可是屋子里，一个人也没有。
@se footsteps
@show kuzumi[shock] C
kuzumi[shock]: ……七濑先生！
: 久住喘着气，站在门口。
ritsu: 这台电脑，是本馆的吗？
kuzumi[shock]: 不。这不是本馆的东西。
@hide
: 律伸手摸了摸机身。是温的。USB 口上插着一个白色的小盒子，盒子上一盏小绿灯，一闪一闪。
: 分区开关，全部拨在「全馆」。
cuckoo: 三。判决正确：被告人收监于独居房，交给到来的警察。
cuckoo: 四。判决错误：被判有罪者的「判决书」——真名、照片、罪状——将寄往全国的报社与电视台。真凶无罪，离开本谷。
cuckoo: 五。九月二十四日，九时三十三分，本庭宣读「真正的判决」。
cuckoo: 另。每夜零时，本庭点名。
: 律没有去拔那根线。
> 拔了它，声音就停了。
> 可是要停的，不是声音。
cuckoo: 杜鹃之歌。
@poem 一声杜鹃，戴上白头巾，台上站着的不是他。\n二声杜鹃，看守不睡觉，看守看见的是谁。\n三声杜鹃，雨落进暗房，敲门的人没人回答。
@poem 四声杜鹃，灯灭了，黑暗中有人睁着一只眼。\n末声杜鹃，十三级台阶——\n　　不如归去，不如归去。
@goto prologue_broadcast_charges

# prologue_broadcast_charges
cuckoo: 被告人，称呼番号，一舍一号。
cuckoo: 你也曾让无辜的人走上十三级台阶。
@se heartbeat
> ……
cuckoo: 被告人，称呼番号，一舍二号。你也曾以审判之名，设下一座孤岛。
cuckoo: 被告人，称呼番号，一舍三号。你给一个活人起了一个鬼的名字。
cuckoo: 被告人，称呼番号，一舍四号。你看见了你被告诉要看见的东西。
cuckoo: 被告人，称呼番号，二舍一号。你判了，然后你选择不看。
cuckoo: 被告人，称呼番号，二舍五号。你在报告上改了一个字。
cuckoo: 被告人，称呼番号，二舍六号。你把一张纸锁进了柜子。
cuckoo: 被告人，称呼番号，二舍七号。你放弃了一个证人。
cuckoo: 被告人，称呼番号，三舍八号。你用二十三天，造了一个凶手。
cuckoo: 被告人，称呼番号，三舍九号。你也按下了按钮。
cuckoo: 被告人，称呼番号，三舍十号。你为他念了最后一段经。
cuckoo: 被告人，称呼番号，所长室。你把一个人的死，卖了两次。
cuckoo: 被告人，称呼番号，宿直。你按下了按钮，五年来每晚都在洗手。
@show kuzumi[dark] C
kuzumi[dark]: ……
: 久住低下头，看着自己的手。白手套，干干净净的。
: 他把两只手慢慢背到身后去。
@hide
cuckoo: 被告人，称呼番号，锅炉。你用一句谎话，换了三个月的刑期。
cuckoo: 各被告人的称呼番号卡，已置于各位枕下。
cuckoo: 本日二十三时，于中央看守所，开庭。
cuckoo: 审理事项：本庭，在何处。
cuckoo: 以上。
@se cuckoo_tune
: 喇叭里流出一段小小的旋律。叮叮咚咚的，像八音盒。
: 然后，什么声音也没有了。电平表落回了零。
: 窗外，只有雨。
@filter none
> 「本庭，在何处。」
> ……它在问我们。不，它是在出题。
@goto prologue_notice

# prologue_notice
@bg front_desk
@bgm tension
@caption 21:06 前台
: 律和久住从管理栋下来的时候，前台已经站满了人。
: 柜台后面的墙上，旧监狱的组织图上面，用图钉钉着一张打印的纸。
@show kira[shock] C
kira[shock]: 侦探先生！这、这个……刚才还没有吧！
@hide
@show kurosu[angry] C
kurosu[angry]: 没有！绝对没有！八点五十分，我就站在这里打电话！墙上什么都没有！
@hide
: 判决书的格式。上半张是五条规则，和广播里念的一字不差。下半张，是那首歌。
@get prologue_rules
@get prologue_song
@set cuckoo_rules
@show arisaka[shock] C
arisaka[shock]: 那个声音……我、我听过。
arisaka[normal]: 学校的电脑教室，给看不见字的学生用的读屏软件。把文字念出来的那种。
arisaka[normal]: 就是这个声音。一模一样。平平的，没有高低。
@hide
@show ema[think] C
ema[think]: 我也注意到了。
ema[normal]: 每一个音节的长度，几乎一样。「被、告、人」——每个字都是零点二秒左右。
ema[normal]: 人说话做不到。人一紧张，就会快；一难过，就会慢。
@hide
@get prologue_broadcast
@get prologue_laptop
@show onizuka[angry] C
onizuka[angry]: 机器也好人也好，按开关的总得有个人！报警！马上报警！
@hide
@show kurosu[angry] C
kurosu[angry]: 不许报警！
: 黑须用拐杖重重地敲了一下地板。
kurosu[angry]: 报警？警察进山，下礼拜的电视台怎么办！开业怎么办！
kurosu[angry]: 这是恶作剧！是噱头！吉良！是不是你！你们周刊的人最喜欢这一套！
@hide
@show kira[angry] C
kira[angry]: 我？！我的名字也在里面好不好！「给活人起了鬼的名字」——那是在骂我！
@hide
@show jonouchi[normal] C
jonouchi[normal]: 黑须先生说得对。报了警，明天全国的报纸都会登。
jonouchi[smile]: 对在座的诸位，没有一个人有好处。
@hide
@show hina[normal] C
hina[normal]: ……
: 雏站在人群的最后面，两只手交握在身前。她看着墙上的那张纸，看了很久。
@hide
@show sayo[normal] C
sayo[normal]: 律君。「已置于各位枕下」。
ritsu: 嗯。
@hide
@goto prologue_cards

# prologue_cards
@bg cell
@bgm horror
@caption 21:10 一舍一号
: 律的房门，锁着。和他七点前离开时一样。
: 钥匙在他的口袋里，一直没有离过身。
@se latch
: 他开了门，走到床边，掀开枕头。
: 笔记本还在那里。
: 笔记本的上面，压着一张硬纸卡片。
@letter 被告人　一舍一号\n\n——你也曾让无辜的人走上十三级台阶。
@get prologue_card
@get prologue_pillow
> 七点前，枕头下只有笔记本。
> 现在，卡片压在笔记本的上面。
> ……放卡的人，是在我离开之后、九点之前进来的。门是锁着的。
: 走廊那头，传来小夜的声音。
sayo: 律君～我的也有。
@show sayo[normal] C
sayo[normal]: 「你也曾以审判之名，设下一座孤岛」。
sayo[smile]: ……说得真准呢。
: 她笑了。手套里的手指，却把那张卡捏出了一道折痕。
@hide
@goto prologue_cards2

# prologue_cards2
@bg rotunda
@bgm tension
@caption 21:15 中央看守所
: 十几个人，各自捏着一张卡片，聚到了穹顶下面。
: 每个人的枕头下都有。所长室有。前台后面的宿直室有。连锅炉房旁边蜂谷的小屋里都有。
@show hachiya[shock] C
hachiya[shock]: 我、我那间连锁都没有！谁进来都行！这算什么！
: 他手里的卡片在发抖。他把它翻过去，扣在胸口，不让别人看。
@hide
@show kuzumi[normal] C
kuzumi[normal]: ……本人，有一件事要报告。
kuzumi[normal]: 晚宴期间，七点到八点半，前台无人。本人在食堂上菜。
kuzumi[normal]: 八点半，本人回前台做夜间点检。发现一舍的备用钥匙串，挂在了二舍的钩子上。
kuzumi[normal]: 本人以为是哪位客人拿着玩。挂回了原处，没有声张。钥匙，一把也没有少。
@hide
@get prologue_sparekeys
@get prologue_cards
@show onizuka[angry] C
onizuka[angry]: 钥匙板！放在没人看着的地方！你们这是什么酒店！
@hide
@show mido[normal] C
: 御堂坐在轮椅上——是雏把他从二舍推出来的。毯子上，放着一张卡片。
mido[normal]: 「你判了，然后你选择不看」。
mido[normal]: ……
: 他把卡片翻了过去，再也没有看它。
@hide
@show enjo[sad] C
enjo[sad]: 「你为他念了最后一段经」。
enjo[normal]: ……这是事实。
: 圆城的念珠，一颗一颗地从指间滑过去。比平时快了一些。
@hide
@show kurosu[angry] C
kurosu[angry]: 我的呢？我的卡呢？所长室！我去看看！
: 黑须拄着拐杖，急匆匆地往管理栋去了。
@hide
: 人群散了。有人回房间锁门，有人在走廊里来回地走。谁也没有再提报警。
: 九点三十分。杜鹃钟的小门弹开，木杜鹃叫了一声。
@se cuckoo1
@goto prologue_collapse

# prologue_collapse
@bg rotunda
@caption 21:40 中央看守所
@bgm stop
: 轰——
@shake
@se crash
: 一声沉沉的闷响，从很远的南边传过来。地板在脚下轻轻地抖了一下。
@se powerdown
@bg rotunda dark
: 灯，灭了。
: 黑暗里有人尖叫。有人撞翻了椅子。穹顶上的雨声，一下子大得吓人。
hachiya: 发电机！我去开发电机！
@se footsteps
: 律摸出口袋里的手电。房间桌上的那一支，他下午顺手揣上了。
: 一道道手电的光，在穹顶下乱晃。
@wait 800
@se generator
: 远处传来「突突突」的马达声。
@bg rotunda
: 灯，一盏一盏地亮了。比刚才暗，黄黄的，一闪一闪。
@show kurosu[angry] C
kurosu[angry]: 名侦探先生！名侦探先生！
: 黑须从管理栋那边跑过来，跑得一瘸一拐，拐杖都快拄不稳了。
kurosu[angry]: 我看见了！刚才，九点二十分，我在所长室找我的卡，从窗口往下看——
kurosu[angry]: 前庭里有一道光！一晃一晃的，往门卫室那边去了！
kurosu[angry]: 是车灯！一定是外面的人开车进来了！是吉良的同伙！
@hide
@get prologue_light
@show kuzumi[normal] C
kuzumi[normal]: ……本人去打电话。
@hide
@bg front_desk
@se phone
: 久住拿起前台的电话。贴在耳朵上，等了几秒。按了几下叉簧，又等了几秒。
@show kuzumi[shock] C
kuzumi[shock]: ……没有声音。
@hide
: 九点四十五分。前台的电话，死了。
@show onizuka[angry] C
onizuka[angry]: 现在想报警，也报不了了！
@hide
@goto prologue_gatehouse

# prologue_gatehouse
@bg front_gate
@weather storm
@bgm tension
@caption 21:50 前庭 门卫室
: 律、久住、蜂谷三个人，打着手电冒雨穿过前庭。
: 雨大得睁不开眼。老樟树在风里哗哗地响，前庭里停着的几辆车——鬼塚的、城之内的、酒店的面包车——车顶上溅起一片白花。
: 正门关着。大门和小门，都锁得好好的。
@show hachiya[normal] C
hachiya[normal]: 锁着！七点锁的，钥匙一直在老子裤腰上！一步都没离身！
@hide
: 门卫室朝前庭的这一面墙上，那只灰色的铁皮接线箱，门开着。
: 律把手电照进去。
@se thunder
@flash
: 进谷的那根黑色的电话线，被齐齐地剪断了。
: 剪口里的铜芯，亮晶晶的。一点锈也没有。雨水还没有来得及把它泡暗。
> 新的。是今晚剪的。
> 而且——这只箱子，在正门的里面。
@get prologue_cutline
: 门卫室的桌上，摊着蜂谷的出入记录本。律翻开今天的那一页。
@show hachiya[normal] C
hachiya[normal]: 老板说了，进出都要记。我、我都记了。字丑，你凑合着看。
@hide
: 蜂谷在最后一行加上：「21:50　门卫室检查电话接线箱（蜂谷、久住、七濑）。正门未开。」
@get prologue_gatelog
@show kuzumi[normal] C
kuzumi[normal]: ……刚才那一声，是从隧道那边来的。
@hide
@show hachiya[shock] C
hachiya[shock]: 隧、隧道？……去看看！我开车，带上鬼塚那老头！
@hide
@goto prologue_tunnel

# prologue_tunnel
@bg tunnel collapse
@bgm horror
@se depart
@caption 22:10 鹃川隧道 南口
: 面包车的大灯照进隧道。照到一半，就照不过去了。
: 南口被封死了。泥、石头、断成几截的树，一直堆到洞顶。泥水还在从石头缝里往外渗，「哗哗」地流过车轮底下。
@show onizuka[think] C
onizuka[think]: ……
: 鬼塚下了车，蹲在泥石堆前面，用手电照着，嗅了嗅。
onizuka[normal]: 没有火药味。
onizuka[normal]: 炸的话，会有一股味道，石头会是新的断口。你看这些——
: 他捡起一块石头。石头的一面长着厚厚的青苔。
onizuka[normal]: 是从上面整片滑下来的。
@hide
@show hachiya[dark] C
hachiya[dark]: 那座山本来就有裂缝。去年梅雨，南口就塌过一回小的，路封了三天。
hachiya[dark]: 这回……这回可不是三天的事了。台风还在后头呢。
@hide
@get prologue_collapse
: 律站在雨里，看着那堵泥墙。
> 「本谷已与外界隔绝。」
> 杜鹃说这句话的时候，是九点。隧道，是九点四十分塌的。
@bg front_gate
@caption 22:40 前庭
: 回来的时候，蜂谷重新锁上了正门，又在记录本上补了一行。
: 中央看守所的灯，在雨里黄黄地亮着。
: 离十一点，还有二十分钟。
@goto prologue_trial

// ================= 23:00 教学审判 =================
# prologue_trial
@bg rotunda
@weather none
@trial on
@bgm trial
@caption 23:00 中央看守所
@se clock
: 杜鹃钟的小门弹开。木杜鹃探出头，叫了十一下。
: 律看了一眼手表：十一点零一分。又慢了一点点。
: 穹顶下面，那一圈椅子还在下午的地方。可是每一把椅子的椅背上，不知什么时候，都贴上了一张小小的白纸条。
: 「一舍一号」「一舍二号」……「所长室」「宿直」「锅炉」。
: 没有人约好。可是到了十一点，十四个人，谁也没有缺席。
: 御堂的轮椅停在「二舍一号」的椅子旁边。他没有坐过去，只是看着那张纸条。
@show kurosu[angry] C
kurosu[angry]: 好了！都到齐了！我先说！
kurosu[angry]: 这根本就是噱头！周刊的噱头！吉良，你给我老实交代！
@hide
@show kira[angry] C
kira[angry]: 又是我！我说多少遍了，我的名字也在里面！
@hide
@show onizuka[angry] C
onizuka[angry]: 记者没这个胆子。
onizuka[dark]: 要我说，答案再明白不过。被判死刑的人的妹妹。十四年前的人，一个不落地请来。
onizuka[angry]: 复仇。除了她，还有谁？
@hide
: 所有人的目光，都落到了雏的身上。
@show hina[normal] C
hina[normal]: ……
hina[normal]: 鬼塚先生。十四年前，您也是这样。
hina[normal]: 先决定了是谁，再去找理由。
@hide
@show onizuka[angry] C
onizuka[angry]: 你说什么！
@hide
: 众人的声音一下子乱成了一团。谁都在说，谁都没有在听。
: 律站了起来。
ritsu: 先把能确定的事，排出来。
: 穹顶下面，安静了一下。
ritsu: 杜鹃是谁，我不知道。
ritsu: 可是今晚发生了什么、是怎么发生的——这些，有证据。
ritsu: 证据能告诉我们的，先让证据说完。剩下的，再吵。
@show mido[normal] C
mido[normal]: ……准许。
: 御堂的声音不大，却让所有人都转过了头。
mido[normal]: 老人的习惯。不必在意。……七濑君，请。
@hide
@show sayo[smile] C
sayo[smile]: 那，规矩我来讲吧～这可是助手的工作。
sayo[normal]: 律君想说的是——不要用「觉得」，要用「证据」。
@hide
: 【审理须知】审理中，众人的发言里会出现橙色的「弱点」。从侦探手账里选出与它矛盾的证据，射向那个弱点——这叫「证言交锋」。发言可以暂停，也可以前后翻看。
: 【审理须知】「出示证据」：针对一个问题，从手账里选出一件证据作答。证据的说明里，常常藏着答案。
: 【审理须知】「调书对照」：左右两份文书并排摆着。在右边的文字里，找出与左边的记录对不上的那一处。
: 【审理须知】「录像逐帧」：用 ◀ ▶ 一帧一帧地看。每一帧下方的文字，就是画面里能看见的东西——找出能回答问题的那一帧。
: 【审理须知】「时刻表推理」：按发生的先后，依次点出每一件事。排对了，那件事的时刻才会显示出来。
: 【审理须知】「推理回廊」：连续回答几道题，把推理一步一步走到结论。
: 【审理须知】推理没有失败。答错只会损失一点「信念」，信念会慢慢恢复。连续答错会出现提示；再答错，正确的证据或选项会亮起来。
@show sayo[smile] C
sayo[smile]: 简单来说，就是「用证据说话」～律君最擅长的事！
@hide
ritsu: 今晚的事，有四件。
ritsu: 广播。电话线。番号卡。隧道。一件一件来。
@goto prologue_trial_1

# prologue_trial_1
@caption 审理之一：广播
@show kurosu[angry] C
kurosu[angry]: 广播还用审？我早就想明白了！
@hide
> 黑须先生认定，那是吉良小姐放的录音。
> 可是我在放送室里，亲眼看见了那台机器。
@bgm debate
@game prologue_g1
@bgm trial
@shout ritsu 不对！
ritsu: 放送室的卡座，仓门开着，里面是空的。没有磁带。
ritsu: 声音是从一台笔记本电脑里出来的。一根线，从电脑的耳机孔，插进调音台的「外部输入」。
@show kuzumi[normal] C
kuzumi[normal]: ……本人可以作证。那台电脑，不是本馆的东西。
@hide
@show kurosu[surprise] C
kurosu[surprise]: 电、电脑？
@hide
@show onizuka[angry] C
onizuka[angry]: 电脑也好磁带也好，总得有人去按。
onizuka[angry]: 九点那会儿，那个丫头不在桌上。侦探，你也看见了吧。座位是空的。
onizuka[dark]: 她溜上楼，对着话筒念了一遍。然后回来，装作什么都不知道。
@hide
@show kira[think] C
kira[think]: ……等一下。九点前后，我一直在拍。黑须先生第二次干杯的时候，我一口气拍了好多张。
kira[smile]: 侦探先生，给！我的宝贝相机！
@hide
@get prologue_photos
ritsu: 喇叭响起的那一刻，她在哪里——照片会说。
@game prologue_g2
@shout ritsu 就是这一张！
ritsu: 二十一点零零分零二秒。所有人都抬着头，看着喇叭。
ritsu: 厨房门口，雏小姐两手提着一把大水壶，半个身子还在门里。也仰着脸，看着喇叭。
@show hina[normal] C
hina[normal]: ……水开了。我去提水壶。
hina[normal]: 喇叭响的时候，我正好走到门口。
@hide
@show onizuka[angry] C
onizuka[angry]: ……哼。
@hide
@show jonouchi[normal] C
jonouchi[normal]: 那就不是她。是别的什么人。
jonouchi[normal]: 在楼上，对着话筒念的。放送室的门锁是坏的，谁都进得去。
jonouchi[smile]: 九点前后不在桌上的人，又不止她一个。
@hide
> 不。
> 那个声音，不是任何人念的。
@game prologue_g3
@shout ritsu 请看这个！
ritsu: 我在九点零二分推开放送室的门。那时候，喇叭里正在念规则的第一条。
ritsu: 屋子里没有人。可是声音一直在响。我站在那台电脑前面，听完了整个广播。
ritsu: 有坂先生说，那是读屏软件的声音。江间老师说，每个音节的长度几乎一样——人说话做不到。
@show arisaka[normal] C
arisaka[normal]: 是、是的。读屏软件可以把一整篇文字念出来。电脑也可以设成，到了几点几分自动打开一个文件。
arisaka[normal]: 学校的放学广播，就是这么放的。
@hide
@show ema[normal] C
ema[normal]: 二十一点零零分整开始。吉良小姐的照片，前后差了两秒。
ema[normal]: 这么准的时刻，要么是一个非常守时的人，要么是一台机器。
@hide
ritsu: 杜鹃不需要在放送室里。九点整，它在哪里都可以。
ritsu: 所以——九点那一刻谁在桌边、谁不在，什么也说明不了。
ritsu: 雏小姐在厨房门口这件事，不能证明她是杜鹃。也不能证明她不是。
@show hina[normal] C
hina[normal]: ……您说得对，七濑先生。
@hide
@goto prologue_trial_2

# prologue_trial_2
@caption 审理之二：电话线
ritsu: 第二件。电话线。
ritsu: 前庭门卫室的墙上，有一只接线箱。进谷的电话线被剪断了。剪口的铜芯是亮的，没有锈——是今晚剪的。
@show hachiya[normal] C
hachiya[normal]: 我、我也看见了！亮晶晶的！
@hide
@show kurosu[angry] C
kurosu[angry]: 我就说嘛！我看见的那道光！
kurosu[angry]: 九点二十分！外面开进来一辆车！是那辆车上的人剪的！吉良的同伙！
@hide
@show kira[angry] C
kira[angry]: 我哪来的同伙！我连编辑部的人都没告诉我来这儿！
@hide
> 黑须先生的证言。还有门卫室里，蜂谷先生的出入记录。
> 把这两份东西放在一起看。
@game prologue_g4
@shout ritsu 不对！
ritsu: 「有一辆车从正门开进来了」——这不可能。
ritsu: 晚上七点，蜂谷先生锁上了大门和小门。钥匙一直挂在他的裤腰上。
ritsu: 九点五十分，我们三个人到门卫室的时候，门还锁得好好的。出入记录上，七点以后，没有一辆车、一个人进出过。
@show hachiya[smile] C
hachiya[smile]: 对！对！钥匙就这一把，老子……我连上厕所都揣着！
@hide
@show kurosu[angry] C
kurosu[angry]: 那、那道光又是什么！我亲眼看见的！一晃一晃的！
@hide
ritsu: 我相信您看见了光。
ritsu: 可是，一晃一晃的光，不是车灯。车灯是两道，平平地往前照。
ritsu: 一晃一晃的，是一个人手里拿着的手电。……每一间客房的桌上，都放着一支。
@show kuzumi[normal] C
kuzumi[normal]: ……山里常停电。本人放的。
@hide
ritsu: 黑须先生八点五十分打的电话，是通的。九点四十五分，久住先生拿起电话，已经没有声音了。
ritsu: 电话线，是在这五十五分钟里剪断的。
ritsu: 接线箱在正门的里面。正门锁着。外墙有五米高。
ritsu: 剪线的人，没有从外面进来。……他本来就在墙里面。
@show kashiwagi[normal] C
kashiwagi[normal]: ……九点以后，大家乱成一团。回房找卡的，在走廊上走来走去的……
kashiwagi[dark]: 谁出去过前庭，谁也说不清。……我也说不清。
@hide
@goto prologue_trial_3

# prologue_trial_3
@caption 审理之三：番号卡
ritsu: 第三件。番号卡。
ritsu: 广播说，番号卡「已置于各位枕下」。九点的时候，它已经在那里了。……什么时候放进去的？
@bgm debate
@game prologue_g5
@bgm trial
@shout ritsu 不对！
ritsu: 下午的导览结束以后，我回过一次房间。六点五十分，我把笔记本塞到了枕头下面。
ritsu: 那时候，枕头下面除了笔记本，什么也没有。
ritsu: 九点十分我掀开枕头——卡片压在笔记本的上面。
ritsu: 卡是六点五十分以后放进去的。也就是说，是在晚宴的时候。
@show jonouchi[normal] C
jonouchi[normal]: ……你的房间，你锁门了吗？
ritsu: 锁了。钥匙一直在我身上。
@hide
@show onizuka[angry] C
onizuka[angry]: 那就是有钥匙的人！一间一间开进去！管钥匙的是谁？
@hide
: 所有人看向久住。
@show kuzumi[normal] C
kuzumi[normal]: ……前台的备用钥匙。晚宴期间，七点到八点半，前台无人。
kuzumi[normal]: 八点半，一舍的钥匙串挂在二舍的钩子上。本人已经报告过了。
@hide
ritsu: 钥匙板在没人看着的柜台后面。前台的柜台没有门。
ritsu: 晚宴的时候，每个人都离开过食堂——抽烟的，去洗手间的，回房的，去厨房的，去点检的。
ritsu: 有人拿走了备用钥匙串，一间一间放好卡，再挂回去。挂得太急，挂错了一个钩子。
@show ema[think] C
ema[think]: 一舍、二舍、三舍、所长室、宿直室、锅炉房。走一圈，快的话十五分钟。
ema[normal]: 晚宴两个钟头。时间，是够的。
@hide
@show enjo[normal] C
enjo[normal]: ……这么说，那个人，和我们一起吃了晚饭。
: 圆城的念珠停住了。
enjo[normal]: 和我们，坐在同一张桌子边。
@hide
ritsu: 把今晚的事情，按顺序排一排。
@game prologue_g6
@shout ritsu 请看这个！
ritsu: 六点五十分，卡还没有。九点，卡已经有了。中间，是晚宴。
ritsu: 八点五十分，电话还通。九点四十五分，电话已经不通。中间，是广播之后的那一阵混乱。
ritsu: 前台墙上的告示也一样。八点五十分黑须先生在那里打电话的时候还没有，九点零六分我们下楼的时候已经贴上了。
ritsu: 每一件事，都是在「墙里面」、在「我们身边」做的。
@goto prologue_trial_4

# prologue_trial_4
@caption 审理之四：隧道
@show kurosu[angry] C
kurosu[angry]: 那隧道呢！隧道塌了！那也是杜鹃炸的？
@hide
@show onizuka[normal] C
onizuka[normal]: 我去看过了。没有火药味。石头上长着青苔，是整片从山上滑下来的。
@hide
@show hachiya[dark] C
hachiya[dark]: 那座山本来就有裂缝。去年梅雨就塌过一回小的。今年这么大的雨……
@hide
ritsu: 塌方是自然的。
ritsu: 可是，杜鹃的规则第一条，是九点念的：「本谷已与外界隔绝。」
ritsu: 那时候，隧道还没有塌。
@show mido[normal] C
mido[normal]: ……它知道会塌。
mido[normal]: 或者说，它不在乎会不会塌。台风要来，路迟早会断。它只要等。
@hide
ritsu: 杜鹃不需要炸山。它挑了一个台风的周末，把我们请到一个只有一条路的山谷里。
ritsu: 然后，剪断唯一的一根电话线。
ritsu: 它在等台风，替它关上门。
@show arisaka[shock] C
arisaka[shock]: 那、那它自己……也出不去了啊。
@hide
ritsu: ……对。
@game prologue_g7
@bgm truth
ritsu: 广播，是电脑定时放的。杜鹃不必在放送室。
ritsu: 电话线，是八点五十分以后，在正门里面剪断的。正门七点就锁了，没有人进出。
ritsu: 番号卡，是晚宴的时候，用前台的备用钥匙放进去的。
ritsu: 隧道塌了，可是杜鹃早就宣布了我们出不去。它自己，也留在了这里。
ritsu: 所以，杜鹃就在这座监狱里。
ritsu: 就在我们十四个人中间。
@se thunder
: 雨声，一下子大了起来。
: 没有人说话。每一个人，都在看自己旁边的人。
@show kashiwagi[smile] C
kashiwagi[smile]: ……哈。那么，是谁呢，七濑先生？
@hide
ritsu: 不知道。
ritsu: 证据走到这里，就停了。
ritsu: 再往前走一步，就是「觉得」。
: 他顿了一下。
ritsu: 十二岁那年，我往前多走过一步。
@show sayo[sad] C
sayo[sad]: ……律君。
@hide
@goto prologue_pact

// ================= 约定 =================
# prologue_pact
@bgm sad
@caption 23:52 中央看守所
: 律抬起头，看着穹顶下面，那一只灰色的广播喇叭。
ritsu: 杜鹃。你在听吧。
ritsu: 你说你要审判。那好。
ritsu: 我和你，做一个约定。
ritsu: 只要审判中证明了真凶——不管那个人是谁，不管你恨的是谁——谁的「判决书」，都不许寄出去。
ritsu: 判决错了，你再寄。判决对了，你一张也不许寄。
@show kurosu[surprise] C
kurosu[surprise]: 你、你跟一个喇叭讲条件？
@hide
@show mido[normal] C
mido[normal]: ……七濑君。
mido[normal]: 法庭，不和当事人讲条件。
ritsu: 那它就不是法庭。
: 御堂看着他。很久，没有说话。
@hide
: 喇叭里，什么声音也没有。
: 只有雨。
: 雏站了起来。
@show hina[normal] C
hina[normal]: ……钟又慢了。
@hide
: 她走到柱子前面，踮起脚，把杜鹃钟的分针轻轻往前推，推到了十二。
: 律看了一眼手表。十一点五十八分。
@se cuckoo1
: 小门弹开。木杜鹃探出头，叫了一声。
@se cuckoo
: 布谷。布谷。布谷。
: ——喇叭里。
cuckoo: 可以。
@se cuckoo_tune
@set pact
: 八音盒的旋律。叮叮咚咚，很短，就停了。
: 柱子上，钟里的杜鹃还在叫。三声，四声，五声……一直叫到了十二下。
: 雏站在钟下面，仰着脸，听它叫完。然后回到自己的椅子上，坐下了。
@show kira[shock] C
kira[shock]: 回、回话了……？
@hide
@show kuzumi[normal] C
kuzumi[normal]: ……
: 久住看着喇叭，慢慢地举起手，像是要敬礼，又放下了。
@hide
@show onizuka[angry] C
onizuka[angry]: ……它在听。混账，它一直在听。
@hide
> 它在听。
> 它听见了我说的每一个字。然后，回答了。
> 就在这间屋子里，或者离这里很近的地方。
@trial off
@bgm stop
: 十一点五十九分。黑须第一个站起来，嚷着「明天的体验照常举行」，拄着拐杖回了所长室。
: 有人把房门锁了两道。有人闩上了门里的黄铜门闩，又试了三次。
@goto prologue_rollcall

// ================= 0:00 点名 =================
# prologue_rollcall
@bg cellblock
@filter night
@weather rain
@bgm rainy
@caption 9月20日 0:00 一舍走廊
: 律和小夜走在一舍的走廊上。两个人的房间，门挨着门。
: 走廊尽头的高窗外，雨一直下。
@se cuckoo
: 布谷。布谷。布谷。
cuckoo: 点名。
cuckoo: 一舍一号。
@wait 1200
cuckoo: 一舍二号。
@wait 1200
cuckoo: 一舍三号。
@wait 1200
cuckoo: 一舍四号。
@wait 800
cuckoo: 以上。
@se cuckoo_tune
: 叮叮咚咚。然后，没有声音了。
@show sayo[surprise] C
sayo[surprise]: ……律君，你答「到」了吗？
ritsu: 没有。
ritsu: 它也没有等。
: 吉良的房门开了一条缝，又关上了。有坂的门里，有人小声地说了一句「到」。很晚，已经太晚了。
ritsu: 每念一个番号，停两秒。不管有没有人回答，就念下一个。
ritsu: 点名，本来是要听回答的。
sayo[normal]: ……它不想听。
ritsu: 或者，它听不见。
@hide
: 两个人站在走廊里，听着雨。
@show sayo[normal] C
sayo[normal]: ……律君。
ritsu: 嗯。
sayo[normal]: 广播。规则。审判。把所有人关在一个出不去的地方。
sayo[dark]: 我知道这种人。……我以前，就是这种人。
sayo[sad]: 可是这个人，跟我不一样。
sayo[normal]: 我那时候，是想让大家怕。
sayo[sad]: 这个人……
: 她把戴着白手套的右手，放在铁栏杆上。
sayo[normal]: 律君，这个人……在等我们替他做完一件事。
@se heartbeat
@hide
: 律没有回答。
: 他想起放送室里那台温热的电脑，想起压在笔记本上的那张卡片，想起钟下面，那个仰着脸听杜鹃叫完的背影。
> 「十四年前的判决里，有一个错误。」
> ……它要我们找的，不是它自己。
@bg cellblock
@filter none
: 律进了房间，闩上了黄铜门闩。
: 枕头下，笔记本还在。卡片，他放进了大衣的内袋，和那封信放在一起。
: 窗外，雨。
: 雨一直下。
: 穹顶上，雨。走廊里，雨。刑场的屋顶上，雨。后巷的红土上，雨。
: 不归谷，雨一直下。
@fade out
@wait 1500
@chapterend
`
});
