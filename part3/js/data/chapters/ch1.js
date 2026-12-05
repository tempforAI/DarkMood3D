/* 第一章「转车台之夜」 —— 2005 年 12 月 20 日 ～ 21 日 */
DM.registerChapter({
  id: 'ch1',
  title: '第一章',
  name: '转车台之夜',
  next: 'ch2',
  start: 'ch1_start',

  evidence: {
    ch1_tickets: { name: '夜枭的车票（三·四·五号）', icon: 'ticket',
      desc: '前夜枕头下的硬纸车票，「雾笛 ⇒ 审判」。三号（鹤见）：「你让一盏坏掉的灯，变成了一个人的『自杀』。」四号（大泽）：「你改写了那一夜的站务日志。」五号（相马）：「你知道师父的店是怎么没的，却在仇人的厨房里继续揉面。」' },
    ch1_timer: { name: '展示模式的定时开关', icon: 'lever',
      desc: '操纵小屋里的定时开关。12 月 20 日上午，鹤见当着大泽和律的面亲手设好：22:00 启动展示模式，20 分钟一圈，转两圈，22:40 自动停回南北向。之后谁也不用碰它。停下以后，要有人在坑边插锁定销。' },
    ch1_cocoa_recipe: { name: '相马的海盐热可可', icon: 'cup',
      desc: '冰见周作传下来的配方：焦糖熬到发苦的前一刻，再撒一撮雾笛的海盐。酒店里只有相马会做（铃：「我学了一年，还差一口。」）。相马说今晚仪式时给观众煮一大锅，十点前后端上阳台。' },
    ch1_quarrel: { name: '下午的争吵', icon: 'testimony',
      desc: '15:30 候车室。鹤见当众对大泽说：「废线以后，转车台和那堆废铁我都卖了。你？2001 年你是怎么求我的，忘了？」「夜枭说你改了日志？那是你自己改的，跟我无关。」大泽只答了一声「……是。」律、浜田、宫下在场。' },
    ch1_alibi: { name: '候车室的一个小时', icon: 'testimony',
      desc: '律自己的经历：20:50～21:50，律和刈谷坐在候车室的暖炉边说话，大泽一直在照看暖炉，葵在窗边长椅上用笔记本上网。21:05，鹤见戴着毛皮帽、提着一只小铁壶和手电，穿过候车室去了调车场。21:50，四个人一起上了二楼。' },
    ch1_snowstop: { name: '雪停的时刻', icon: 'snow',
      desc: '18:30 起下了一晚上的大雪。22:00 整，转车台和月台的彩灯亮起的时候，最后几片雪落完了——律在阳台上看了表。此后一直到早上，再没有下过雪。' },
    ch1_body: { name: '鹤见的尸体', icon: 'body',
      desc: '操纵小屋里，鹤见坐在操纵台前的凳子上，背靠后壁，头微微低着。大衣的毛领挂在后壁的挂钩上，撑着上身不倒。右手搭在操纵杆的握柄上，手肘支着操纵台边。毛皮帽戴得端端正正。后脑有一处重击伤，血已经冻住了。身体冻得发硬。' },
    ch1_kariya_exam: { name: '刈谷的初步判断', icon: 'testimony',
      desc: '刈谷：「后脑被棍状的重物打了一下，是从背后打的。没有挣扎的伤。」「体温跟室温差不多，尸僵……零下十度的地方说不准。死后两小时以内都有可能，再早也不是不可能——我不是法医。」' },
    ch1_watch: { name: '鹤见的怀表', icon: 'watch',
      desc: '背心口袋里的金怀表，表蒙裂了一道，指针停在 21:12。操纵台的铁角上有一点刮痕和血迹——像是倒下时撞上去的。表冠可以拔出来拨针。' },
    ch1_stove: { name: '冰冷的火炉', icon: 'fire',
      desc: '小屋里的铸铁小火炉。炉膛里，引火的木刨花和劈柴整整齐齐地摆着（大泽早上摆的），一根也没有烧过，没有灰。炉身冰冷。大泽：「社长怕冷，进屋头一件事就是生火。冬天在小屋里待一个半钟头不生火，人会冻僵的。」' },
    ch1_match: { name: '划过的火柴', icon: 'candle',
      desc: '炉子前的地板上，一根划过的火柴：只烧黑了头，就灭了。炉顶上，火柴盒开着，一根也没少别的。——有人蹲在炉子前，划着了第一根火柴，就再也没有划第二根。' },
    ch1_kettle: { name: '冻实的水壶', icon: 'ice',
      desc: '炉子上的一升小铁壶，里面的水冻成了实心的冰，敲上去当当响。21:05 鹤见从餐厅配膳间灌好水提去的（小屋的水管冬天冻着）。大泽：「在没火的屋子里，零下十度，一壶水一个半钟头就冻实了。我在信号所值夜班的时候见过。」' },
    ch1_roof: { name: '屋顶与烟囱的积雪', icon: 'snow',
      desc: '操纵小屋的屋顶上，积雪六七厘米，厚薄均匀；两扇窗的窗台上也是一样。铁皮烟囱的口子被一团雪堵得严严实实。22:00 以后再没下过雪——这些全是 22:00 之前落的雪。' },
    ch1_cocoa: { name: '操纵台上的杯子', icon: 'cup',
      desc: '操纵台上，小屋里的一只白色搪瓷杯。里面的东西冻成了褐色的冰，凑近闻，是焦糖和海盐的味道——海盐热可可。液面比杯沿低了两指，杯沿上有一个模糊的唇印：有人喝过几口。' },
    ch1_crank: { name: '坑底的手摇曲柄', icon: 'crank',
      desc: '转车台坑底，扫开雪才找到的铁制手摇曲柄（平时挂在小屋墙上的挂架上，停电时用来手摇转桥）。曲柄的头上沾着冻住的血。它压在下层的雪上，上面又盖着五六厘米的雪——扔下去的时候，雪还在下。' },
    ch1_tape_sakura: { name: '佐仓的录像', icon: 'vhs',
      desc: '佐仓从二楼阳台用三脚架拍下的录像带（#2）：22:00 彩灯亮起到 22:40 两圈转完，一刀没剪。亮着灯的操纵小屋转过来、转过去，窗里是鹤见坐在操纵台前的剪影——时而正脸，时而侧脸，时而背影。' },
    ch1_tape_tsuji: { name: '辻的录像', icon: 'camera',
      desc: '辻在扇形车库门口用 Hi8 拍的录像。小屋门那一侧对着车库时，门缝里透出一条白色的、一动不动的电灯光——没有炉火那种橙红色的、一跳一跳的光。辻：「冬天的小屋，炉子一烧，烟囱口的雪最先化。我拍过很多转车台，错不了。」' },
    ch1_osawa: { name: '大泽的证词', icon: 'testimony',
      desc: '大泽：「22:45，我提着马灯走到坑边，照老规矩把锁定销插上。窗里社长坐着。我喊了一声『社长，结束了』，没有回答。下午惹社长生了气……我以为他不想理我，就回来了。」他说自己没有走上桥——坑边到小屋还有九米。' },
    ch1_footprints: { name: '雪上的脚印', icon: 'footprint',
      desc: '雪停（22:00）之后调车场里的脚印只有三组：①站舍北侧到转车台坑边、又折回的一行，来回重叠（大泽 22:45）；②车库门口到站舍后门的一行（辻 22:42）；③23:30 去发现尸体的三个人。大泽提着马灯抢先跑过桥面，桥面上的雪被踩乱了。' },
    ch1_whereabouts: { name: '众人的行踪', icon: 'testimony',
      desc: '刈谷连夜问来的：21:00～21:50，律、刈谷、大泽、葵在候车室；小夜、铃在甜点工房；桐生、东云、佐仓在货物仓库。一个人、没有人看见的：相马（21:00～21:35「在地下冷库」）、宫下（房间里）、浜田（21:30 前在小卖部数钱）、辻（车库里架三脚架）。' },
    ch1_sayo: { name: '小夜的证词', icon: 'testimony',
      desc: '小夜：「21:00，相马先生把刚煮好的海盐可可装了一保温瓶，说『去地下冷库拿黄油』，从后门出去了。21:35 回来，手里拿着一块黄油，说『冷库里的黄油冻得太硬了』——可那块黄油，我一按就是一个坑。21:40，他才开始煮给大家的第二锅。」' },
    ch1_rin: { name: '铃的证词', icon: 'testimony',
      desc: '铃：「21:20，我去冷库拿奶油。钥匙挂在挂板上，冷库的门锁着，里面没有人……相马先生不在。21:25 我把钥匙挂回去了。21:45，我看见保温瓶已经洗干净，倒扣在沥水架上了。」' },
    ch1_key: { name: '冷库钥匙', icon: 'key',
      desc: '地下冷库的钥匙，挂在甜点工房的钥匙挂板上。冷库只有这一把钥匙，门不用钥匙从外面打不开。铃：「相马先生下冷库，都是先从挂板上拿钥匙的。」' },
    ch1_thermos: { name: '沥水架上的保温瓶', icon: 'bottle',
      desc: '甜点工房沥水架上倒扣着的不锈钢保温瓶，洗得干干净净，瓶口还挂着水珠。只有瓶塞的螺纹缝里，留着一点褐色——凑近闻，是焦糖和海盐。' }
  },

  explore: {
    ch1_day: {
      title: '12月20日·自由行动',
      mode: 'free',
      start: 'waiting_room',
      places: ['waiting_room', 'patisserie', 'dining', 'corridor', 'balcony', 'turntable', 'cabin', 'roundhouse', 'platform', 'station_front'],
      custom: {
        balcony: { bg: 'yard', name: '二楼阳台（俯瞰调车场）', area: 'station' }
      },
      filter: 'none',
      weather: 'none',
      spots: {
        waiting_room: [
          { anchor: 'timetable', label: '老时刻表板', run: 'ch1_ds_timetable' },
          { anchor: 'bell_button', label: '发车铃按钮', run: 'ch1_ds_bell' },
          { anchor: 'stove', label: '铸铁暖炉', run: 'ch1_ds_wstove' }
        ],
        patisserie: [
          { anchor: 'key_board', label: '钥匙挂板', run: 'ch1_ds_keyboard' },
          { anchor: 'cellar_door', label: '冷库的门', run: 'ch1_ds_cellar' },
          { anchor: 'drying_rack', label: '沥水架', run: 'ch1_ds_rack' }
        ],
        dining: [
          { anchor: 'window', label: '拱形大窗', run: 'ch1_ds_dwindow' },
          { anchor: 'piano', label: '钢琴', run: 'ch1_ds_piano' }
        ],
        corridor: [
          { anchor: 'east_window', label: '走廊东窗', run: 'ch1_ds_eastwin' },
          { anchor: 'camera', label: '监控摄像头', run: 'ch1_ds_camera' }
        ],
        balcony: [
          { anchor: 'turntable', label: '转车台', run: 'ch1_ds_bal_tt' },
          { anchor: 'maint_car', label: '保线车', run: 'ch1_ds_bal_car' }
        ],
        turntable: [
          { anchor: 'pin', label: '锁定销', run: 'ch1_ds_pin' },
          { anchor: 'pit', label: '转车台的坑', run: 'ch1_ds_pit' }
        ],
        cabin: [
          { anchor: 'stove', label: '小火炉', run: 'ch1_ds_cstove' },
          { anchor: 'crank_mount', label: '曲柄挂架', run: 'ch1_ds_crank' },
          { anchor: 'hook', label: '后壁的挂钩', run: 'ch1_ds_hook' },
          { anchor: 'timer', label: '定时开关', run: 'ch1_ds_timer' }
        ],
        roundhouse: [
          { anchor: 'k12', label: 'K12-7', run: 'ch1_ds_k12' }
        ],
        platform: [
          { anchor: 'lights', label: '雨棚的彩灯', run: 'ch1_ds_plights' },
          { anchor: 'far_end', label: '月台远端', run: 'ch1_ds_farend' }
        ],
        station_front: [
          { anchor: 'shop_front', label: '冰见洋果子店', run: 'ch1_ds_shop' },
          { anchor: 'junction_box', label: '电话接线箱', run: 'ch1_ds_junction' }
        ]
      },
      people: {
        waiting_room: [
          { char: 'aoi', run: 'ch1_dt_aoi', x: 120 },
          { char: 'hamada', run: 'ch1_dt_hamada', x: 380 }
        ],
        patisserie: [
          { char: 'rin', run: 'ch1_dt_rin', x: 200 },
          { char: 'soma', run: 'ch1_dt_soma', x: 330 }
        ],
        dining: [
          { char: 'shinonome', run: 'ch1_dt_shinonome', x: 170 },
          { char: 'sakura', run: 'ch1_dt_sakura', x: 330 }
        ],
        corridor: [ { char: 'miyashita', run: 'ch1_dt_miyashita', x: 380 } ],
        turntable: [
          { char: 'tsurumi', run: 'ch1_dt_tsurumi', x: 200 },
          { char: 'osawa', run: 'ch1_dt_osawa', x: 330 }
        ],
        roundhouse: [ { char: 'tsuji', run: 'ch1_dt_tsuji', x: 380 } ],
        platform: [ { char: 'sayo', run: 'ch1_dt_sayo', x: 200 } ],
        station_front: [ { char: 'kiryu', run: 'ch1_dt_kiryu', x: 120 } ]
      },
      done: {
        need: ['ch1_timer', 'ch1_cocoa_recipe', 'flag:ch1_d_rin', 'flag:ch1_d_cabin', 'flag:ch1_d_sakura', 'flag:ch1_d_tsuji',
               'flag:ch1_d_key', 'flag:ch1_d_eastwin'],
        run: 'ch1_day_end',
        prompt: '快到中午了。餐厅那边飘来了炖菜的香味。回去吧？'
      }
    },

    ch1_inv: {
      title: '搜查开始',
      mode: 'investigate',
      start: 'turntable',
      places: ['turntable', 'cabin', 'roundhouse', 'warehouse', 'patisserie', 'waiting_room', 'corridor'],
      filter: 'night',
      weather: 'none',
      spots: {
        turntable: [
          { anchor: 'cabin', label: '小屋的屋顶', run: 'ch1_i_roof' },
          { anchor: 'pit', label: '坑底', run: 'ch1_i_pit' },
          { anchor: 'pin', label: '锁定销', run: 'ch1_i_pin' }
        ],
        cabin: [
          { anchor: 'stool', label: '鹤见的尸体', run: 'ch1_i_body' },
          { anchor: 'console', label: '操纵台', run: 'ch1_i_console' },
          { anchor: 'cup', label: '搪瓷杯', run: 'ch1_i_cup' },
          { anchor: 'stove', label: '小火炉', run: 'ch1_i_stove' },
          { anchor: 'kettle', label: '水壶', run: 'ch1_i_kettle' },
          { anchor: 'crank_mount', label: '曲柄挂架', run: 'ch1_i_mount' },
          { anchor: 'hook', label: '后壁的挂钩', run: 'ch1_i_hook' },
          { anchor: 'timer', label: '定时开关', run: 'ch1_i_timer' }
        ],
        roundhouse: [
          { anchor: 'k12', label: 'K12-7', run: 'ch1_i_k12' }
        ],
        warehouse: [
          { anchor: 'monitors', label: '监视器', run: 'ch1_i_monitors' },
          { anchor: 'vhs_decks', label: '录放机', run: 'ch1_i_decks' }
        ],
        patisserie: [
          { anchor: 'key_board', label: '钥匙挂板', run: 'ch1_i_keyboard' },
          { anchor: 'drying_rack', label: '沥水架', run: 'ch1_i_rack' },
          { anchor: 'fridge', label: '冷藏柜', run: 'ch1_i_fridge' },
          { anchor: 'back_door', label: '后门', run: 'ch1_i_backdoor' }
        ],
        waiting_room: [
          { anchor: 'tea_counter', label: '检票台', run: 'ch1_i_counter' },
          { anchor: 'stove', label: '暖炉', run: 'ch1_i_wstove' }
        ],
        corridor: [
          { anchor: 'east_window', label: '走廊东窗', run: 'ch1_i_eastwin' },
          { anchor: 'staff_stairs', label: '员工楼梯', run: 'ch1_i_stairs' }
        ]
      },
      people: {
        turntable: [
          { char: 'kariya', run: 'ch1_it_kariya', x: 130 },
          { char: 'osawa', run: 'ch1_it_osawa', x: 400 }
        ],
        roundhouse: [ { char: 'tsuji', run: 'ch1_it_tsuji', x: 380 } ],
        warehouse: [
          { char: 'sakura', run: 'ch1_it_sakura', x: 110 },
          { char: 'shinonome', run: 'ch1_it_shinonome', x: 260 },
          { char: 'kiryu', run: 'ch1_it_kiryu', x: 410 }
        ],
        patisserie: [
          { char: 'rin', run: 'ch1_it_rin', x: 180 },
          { char: 'soma', run: 'ch1_it_soma', x: 300 }
        ],
        waiting_room: [
          { char: 'sayo', run: 'ch1_it_sayo', x: 110 },
          { char: 'aoi', run: 'ch1_it_aoi', x: 200 },
          { char: 'hamada', run: 'ch1_it_hamada', x: 290 },
          { char: 'miyashita', run: 'ch1_it_miyashita', x: 400 }
        ]
      },
      done: {
        need: ['ch1_body', 'ch1_kariya_exam', 'ch1_watch', 'ch1_stove', 'ch1_match', 'ch1_kettle', 'ch1_roof', 'ch1_cocoa',
               'ch1_crank', 'ch1_tape_sakura', 'ch1_tape_tsuji', 'ch1_osawa', 'ch1_footprints', 'ch1_whereabouts',
               'ch1_sayo', 'ch1_rin', 'ch1_key', 'ch1_thermos'],
        run: 'ch1_inv_end',
        prompt: '天快亮了。十点，就是检票。结束搜查吗？'
      }
    }
  },

  games: {
    ch1_g1: {
      type: 'debate', title: '证言交锋',
      ammo: ['ch1_timer', 'ch1_footprints', 'ch1_quarrel', 'ch1_osawa', 'ch1_watch'],
      lines: [
        { who: 'hamada', expr: 'angry', text: '下午我亲耳听见的！社长说要把大泽先生{赶出去}，跟 2001 年一样！' },
        { who: 'miyashita', expr: 'smile', text: '这转车台，全酒店只有大泽会开。转不转、停不停，都是他说了算ｗ' },
        { who: 'shinonome', expr: 'angry', text: '所以那四十分钟的「好画」，是大泽{在背后操纵}的掩护！' },
        { who: 'kiryu', expr: 'think', text: '转完了，一个人提着马灯走过去——{22:45}。干净利落。' }
      ],
      answer: { line: 2, weak: 0, ammo: 'ch1_timer' },
      hint: '转车台那四十分钟，真的需要有人在背后「操纵」吗？昨天上午，在操纵小屋里，是谁、把什么设好的？',
      wrong: '……不对。要攻击的，是「转车台是怎么转起来的」这一点。'
    },
    ch1_g2: {
      type: 'frames', title: '录像逐帧', src: '佐仓的录像带 #2',
      prompt: '两圈，四十分钟。窗里的「社长」一直在操作——录像里，有没有哪一帧恰恰说明，他不是活着的？',
      frames: [
        { tc: '22:00:31', bg: 'turntable', dark: true,
          text: '彩灯刚亮。小屋的前窗正对阳台。窗里的人影坐在操纵台前：头向左低垂，下巴几乎碰到衣领；右手搭在操纵杆的握柄上，拇指翘着；毛皮帽的帽檐朝右歪。' },
        { tc: '22:05:12', bg: 'turntable', dark: true,
          text: '小屋转过去四分之一。斜着透过窗，看得见人影的左侧脸：鼻梁、眼镜框的一点反光。右手还搭在握柄上。东云的声音：「老板在操作呢，好画面！」' },
        { tc: '22:10:06', bg: 'turntable', dark: true,
          text: '后窗转到了正面。窗里是一个背影：后脑勺，宽宽的肩膀。毛领的一个尖角高高地支在后脑勺旁边。屋顶的积雪在彩灯下白得发亮，烟囱口没有烟。' },
        { tc: '22:15:40', bg: 'turntable', dark: true,
          text: '右侧脸。人影的另一边，远处信号所的一点灯光，正从小屋的另一扇窗里透过来，慢慢地在窗框里往左移。' },
        { tc: '22:20:29', bg: 'turntable', dark: true,
          text: '第二圈，前窗又转回了正面。窗里的人影：头向左低垂，下巴几乎碰到衣领；右手搭在操纵杆的握柄上，拇指翘着；毛皮帽的帽檐朝右歪。' },
        { tc: '22:31:18', bg: 'turntable', dark: true, noise: true,
          text: '画面猛地一晃，人影的轮廓糊成一团，像是动了一下。画外有人「哎哟」一声；东云：「喂，谁碰了三脚架！」佐仓重新对焦。' },
        { tc: '22:40:02', bg: 'turntable', dark: true,
          text: '两圈转完，桥停回南北向，前窗朝着阳台。人影：头向左低垂，下巴几乎碰到衣领；右手搭在握柄上，拇指翘着；帽檐朝右歪。佐仓：「……停机。」' }
      ],
      answer: [4, 6],
      hint: '一个活着的人，在零下十度的小屋里坐了二十分钟、四十分钟。把正脸朝着阳台的几帧，和第一帧并排放在一起比一比。',
      wrong: '……这一帧说明不了什么。再把每一次「正脸」的样子对一对。'
    },
    ch1_g3: {
      type: 'debate', title: '证言交锋',
      ammo: ['ch1_tape_tsuji', 'ch1_watch', 'ch1_cocoa', 'ch1_timer', 'ch1_footprints'],
      lines: [
        { who: 'aoi', expr: 'think', text: '一动不动……会不会是社长{坐着睡着了}呀？' },
        { who: 'shinonome', expr: 'normal', text: '大冷天的，人坐着本来就{不爱动}。' },
        { who: 'miyashita', expr: 'smile', text: '小屋里{炉子烧得正旺}，暖洋洋的，换我也睡ｗ' },
        { who: 'hamada', expr: 'normal', text: '窗户里一直{亮堂堂的}嘛。' }
      ],
      answer: { line: 2, weak: 0, ammo: 'ch1_tape_tsuji' },
      hint: '那四十分钟里，小屋的门那一侧也对着过扇形车库。有人从那边拍着。门缝里透出来的，是什么样的光？',
      wrong: '……不对。那四十分钟里，小屋里到底暖不暖和？'
    },
    ch1_g4: {
      type: 'present',
      prompt: '社长走进小屋以后，做的第一件事——而且没能做完的事，留下的痕迹是——',
      answer: 'ch1_match',
      hint: '大泽先生说，社长怕冷，进屋头一件事是什么？炉子前面的地板上，掉着什么？'
    },
    ch1_g5: {
      type: 'logic', title: '推理回廊',
      questions: [
        { q: '炉子上那壶水，是什么时候灌进去的？', opts: ['下午大泽备好的', '22:40 转完之后', '21:05 社长自己提着水壶进了小屋'], a: 2 },
        { q: '零下十度、没有火的屋子里，一壶水冻成实心要多久？', opts: ['十分钟左右', '一个半钟头以上', '一整天'], a: 1 },
        { q: '那么 21:05 以后，小屋的炉子——', opts: ['一次也没有点过', '烧了一会儿又灭了', '一直烧着'], a: 0 },
        { q: '坑底的曲柄上盖着五六厘米的雪。它是什么时候被扔下去的？', opts: ['23:30 发现尸体之后', '22:00 雪停之前', '22:45 大泽去插销的时候'], a: 1 },
        { q: '屋顶的积雪均匀，烟囱口堵着雪。这又说明——', opts: ['22:00 之前，炉子就没烧过', '22:00 之后有人爬上屋顶', '烟囱本来就是坏的'], a: 0 },
        { q: '把这些放在一起：社长是在什么时候遇害的？', opts: ['22:40 转完之后', '22:00 旋转开始前一刻', '21:05 进屋后不久，刚划着第一根火柴'], a: 2 }
      ],
      hint: '不看怀表。只看那些不会被人拨动的东西：水、雪、火柴。',
      wrong: '……不对。别去看怀表，看那些「拨不动」的东西。'
    },
    ch1_g6: {
      type: 'sequence', title: '时刻表推理',
      prompt: '把 12 月 20 日夜里，转车台上发生的事按先后排好。',
      items: [
        { t: '21:05', text: '社长提着水壶和手电，走进操纵小屋' },
        { t: '21:12', text: '社长蹲在炉前划着第一根火柴——后脑被曲柄击中' },
        { t: '21:30 前后', text: '凶手把尸体摆在凳子上，把曲柄扔进坑里' },
        { t: '21:35 前', text: '凶手冒雪离开，大雪盖住了来回的脚印' },
        { t: '22:00', text: '雪停，彩灯亮起，转车台开始旋转' },
        { t: '22:40', text: '两圈转完，桥停回南北向' },
        { t: '22:45', text: '大泽走到坑边插上锁定销，喊了一声' },
        { t: '23:30', text: '律、刈谷、大泽发现尸体' }
      ],
      hint: '先放下「录像里的人还活着」。从那些不会说谎的东西排起：社长进屋的时刻、火柴、雪下的曲柄、雪停的时刻。'
    },
    ch1_g7: {
      type: 'present',
      prompt: '凶手在小屋里留下了一样东西。这家酒店里，只有一个人做得出来——',
      answer: 'ch1_cocoa',
      hint: '操纵台上放着什么？里面冻住的东西，是什么味道？那味道，昨天上午在甜点工房里闻到过。'
    },
    ch1_g8: {
      type: 'rebuttal', who: 'soma',
      blades: ['冷库钥匙一直挂在挂板上', '第二锅可可 21:40 以后才开始煮', '雪 22:00 才停'],
      lines: [
        { expr: 'angry', text: '九点到九点半，我{在地下冷库}跟冻成石头的黄油较劲！' },
        { expr: 'normal', text: '保温瓶里的可可？我{自己喝光了}。干活的人，嘴馋。' },
        { expr: 'smile', text: '七濑老弟，你这么{盯着一个做蛋糕的}，有什么意思？哈哈！' }
      ],
      answer: { line: 0, weak: 0, blade: 0 },
      hint: '21:20，有人去过地下冷库。冷库的门是怎么开的？那个人看见了什么？',
      wrong: '……刀刃偏了。他的话里，哪一句有人亲眼看过反面？'
    },
    ch1_g9: {
      type: 'present',
      prompt: '相马先生 21:35 回到工房，第一件急着处理掉的东西是——',
      answer: 'ch1_thermos',
      hint: '21:00 他提出去的是什么？21:45，铃在沥水架上看见了什么？'
    },
    ch1_g10: {
      type: 'reconstruct', title: '真相重演',
      panels: [
        { text: '20:30，社长当众宣布：仪式之前，他要一个人在【？】里调试，谁也别去烦他。', opts: ['站长室', '操纵小屋', '扇形车库'], a: 1 },
        { text: '21:00，凶手对工房里的两个人说「去【？】拿黄油」，提着一保温瓶刚煮好的海盐热可可，从后门出去了。', opts: ['地下冷库', '保线小屋', '餐厅的配膳间'], a: 0 },
        { text: '21:10，凶手进了小屋。社长刚划着第一根火柴，喝了几口可可，看了凶手摔在他面前的【？】，冷笑了一声。', opts: ['车票', '账本', '夜枭的信'], a: 2 },
        { text: '21:12，社长转身去点火。凶手抓起墙上的【？】，砸向他的后脑。怀表撞在操纵台的铁角上，停了。', opts: ['锁定销', '手摇曲柄', '水壶'], a: 1 },
        { text: '凶手把尸体放在凳子上，把大衣的毛领挂上后壁的【？】，让他坐得笔直，右手搭在握柄上。', opts: ['挂钩', '窗框', '操纵杆'], a: 0 },
        { text: '凶手把曲柄扔进坑里，带走了【？】，21:35 回到工房。大雪盖住了来回的脚印。', opts: ['杯子', '怀表', '保温瓶'], a: 2 },
        { text: '22:00，雪停，定时开关启动。窗里的剪影「转身」了——转的不是人，是【？】。', opts: ['录像', '小屋', '彩灯'], a: 1 },
        { text: '22:45，大泽先生只走到【？】插上锁定销，喊了一声「社长，结束了」。没有人回答。', opts: ['坑边', '小屋门口', '桥中间'], a: 0 }
      ]
    },
    ch1_g11: {
      type: 'vote',
      options: ['osawa', 'soma', 'miyashita', 'tsuji', 'hamada'],
      answer: 'soma'
    }
  },

  script: String.raw`
# ch1_start
@bg black
@bgm stop
@weather none
@filter none
@forum off
@title 第一章|转车台之夜
@wait 400
@bg dining
@bgm station
@caption 12月20日 07:30 终点站酒店·餐厅
: 天亮了。暴风雪在后半夜停了，窗外的天是一种洗过很多遍的灰。
: 水晶吊灯底下，长桌上摆着刚出炉的面包、黄油、热牛奶和一大壶咖啡。面包的香味，和昨晚那个声音，一起落在每个人的盘子里。
: 谁也没怎么说话。
@show sayo[smile] C
sayo[smile]: 律君，早～
sayo[normal]: 铃说她四点半就起来揉面了。这个可颂，是她今天早上烤的哦。
sayo[smile]: 我已经吃了三个。
ritsu: ……第四个呢？
sayo[think]: 在我手里。
@hide
: 长桌的上座，鹤见征四郎一边用餐巾擦着金框眼镜，一边用他洪亮的嗓门说话。
: 他背后的暖炉烧得通红。他进屋第一件事，就是让大泽把火捅旺。
@show tsurumi[smile] C
tsurumi[smile]: 各位，各位！一大早的，别都哭丧着脸嘛！
tsurumi[smile]: 塌方、电话线、那个什么「夜枭」——哈！我在铁道公司干了三十年，什么样的恶作剧没见过？
tsurumi[normal]: 依我看，就是哪位电视台的先生，给节目弄的噱头。
: 他的目光意味深长地扫过桐生。桐生没抬头，只是把一支没点的海灯在桌面上顿了顿。
tsurumi[smile]: 总之！救援二十五号早上就到。在那之前，咱们照常过日子。
tsurumi[smile]: 今晚十点，转车台点灯仪式，照常举行！东云导演，电视也照常拍！
@hide
@show shinonome[smile] C
shinonome[smile]: 当然！「废线前夜，雪中的转车台」——这画，全日本只有我们拍得到。
shinonome[normal]: 夜枭也好、塌方也好，都是素材。观众就爱看这种。
@hide
: 刈谷坐在长桌最靠门的位置，黑色的长大衣搭在椅背上。他慢慢地喝着咖啡，什么也没说。
: 律看着窗外。窗外的雪地上，调车场的扇形车库、转车台、远处路堤上的信号所，一样一样地浮在灰色里。
> 「如果我在检票中证明了真凶，就把真凶关进保线车，交给警察，谁的车票都不许贴出去。」
> 我昨晚说的话。夜枭回答：「可以。」
> 可是，被关进保线车之前，得先有人「下车」。
: 律从大衣内袋里摸出手账。昨晚枕头下那几张车票上的字，他全抄了下来。
@get ch1_tickets
> 三号，鹤见先生。四号，大泽先生。五号，相马先生。
> 夜枭写的每一句，都像是一根钉子，钉在一个人的胸口上。
@show osawa[normal] C
osawa[normal]: ……七濑先生。
: 大泽不知什么时候站到了律的身边。旧站长帽，深蓝的站长外套，白手套。他的声音像在报站，不高也不低。
osawa[normal]: 今天上午，酒店照常营业。各处都可以走动。
osawa[normal]: 调车场的雪，我已经铲出了一条路。请注意脚下。
ritsu: 谢谢您，大泽先生。
osawa[normal]: ……是。
: 他微微欠了欠身，走开了。律注意到，他走路的时候，右手一直按着胸口——制服外套的内袋里，鼓鼓地揣着什么。
@hide
> 天亮了，人总要吃饭、喝茶、说话。说话的时候，就会露出一点什么。
> 先在站里走走吧。
@explore ch1_day

// ════════════════════════════════════════
//  日常·调查点
// ════════════════════════════════════════
# ch1_ds_timetable
: 墙上的老时刻表板。黑底，白色的字牌。上面几排还是到站那晚被换上去的六行歌词，没有人去把它们换回来。
: 只有最后一行没被动过：「下行　末班　23:40　雾笛　终点」。字牌被人用手摸得发亮。
> 二十三时四十分。八年前，父亲等的就是这一班车。
@return

# ch1_ds_bell
: 检票台上，一只黄铜框的旧按钮，玻璃罩已经取掉了。旁边立着一块小牌子：「发车铃（请勿按）」。
: 台面上摆着茶壶、茶杯和一碟小饼干。如今这里是酒店的茶点台。
> 按下去，全站都会响起发车旋律，然后是那个女播音员的声音——「列车即将发车，请注意脚下」。
> 昨夜，那个声音回答了我：「可以。」
@return

# ch1_ds_wstove
: 铸铁暖炉烧得正旺，炉上搁着一只大铜壶，咕嘟咕嘟地冒着白气。
: 鹤见社长怕冷，酒店里每一间屋子的炉子都要一大早生起来——大泽说，这是社长定下的头一条规矩。
@return

# ch1_ds_keyboard
@set ch1_d_key
: 工房墙上一块小小的钥匙挂板，挂着四把钥匙：后门、餐厅配膳间、仓库……还有一把黄铜的大钥匙，挂牌上写着「冷库」。
@show rin[normal] C
rin[normal]: 冷库在地下，以前是车站放货的地窖。那个门不用钥匙，从外面打不开的。
rin[smile]: 冷库的钥匙只有这一把。相马先生下冷库，也都是先从这里拿钥匙。
rin[normal]: 用完要马上挂回来——相马先生说，钥匙不在板上，就是有人在下面。
@hide
@return

# ch1_ds_cellar
: 工房角落里一扇厚厚的木门，门后是往下的窄楼梯。冷气从门缝里渗出来。
: 律听相马说过，后门外的小门厅里还有一道旧楼梯，原来行李房搬货用的，也通到地下。
: 不过不管从哪边下去，冷库那扇铁门，都得用钥匙开。
@return

# ch1_ds_rack
: 水槽边的沥水架上，倒扣着几只碗、一只打蛋盆，还有一只不锈钢的保温瓶。
: 保温瓶上贴着一条胶布，写着「相马」。
@return

# ch1_ds_dwindow
: 拱形的大窗外，是站前的小广场。广场对面，关着卷帘门的冰见洋果子店。褪色的招牌上，「冰见洋菓子」几个字被雪埋了一半。
@return

# ch1_ds_piano
: 一架旧立式钢琴，琴盖上落着一层薄灰。谱架上放着一张手抄的乐谱，只有八小节，标题是「发车」。
> 雾笛站的发车旋律。有人把它扒下来，写成了钢琴谱。
@return

# ch1_ds_eastwin
@set ch1_d_eastwin
: 走廊东端的窗。窗外正对着月台的雨棚，雨棚的梁上挂着一串串还没亮的灯泡，红的、绿的、黄的。
@show aoi[smile] C
aoi[smile]: 律律！你也来看彩灯？
ritsu: ……请不要那样叫我。
aoi[smile]: 门房大泽先生说的，雨棚的彩灯，每天晚上十点由定时器点亮，一点钟熄灭。
aoi[smile]: 从这扇窗看最漂亮！红红绿绿的光映在玻璃上，像圣诞卡片一样。这个好上镜！
aoi[normal]: 社长说今晚转车台上也挂了一串，接在同一个定时器上。十点一到，「啪」地一起亮。
@hide
> 每晚十点。月台的灯会亮。
> 八年前，那一头的灯是黑的。
@return

# ch1_ds_camera
: 走廊天花板上，一只灰色的监控摄像头，红色的小灯一闪一闪。
: 大泽在前天的导览里说过：录像机放在站长室，画面上的时间字幕坏了好几年了，一直没修。
: 走廊东端的拐角，有一道窄窄的员工楼梯，通到楼下甜点工房的后门旁边。摄像头的镜头，照不到那个拐角。
@return

# ch1_ds_bal_tt
: 从二楼阳台往下看，转车台像一只放在雪地上的大圆盘。坑里横着一座钢桥，桥的一头，是那间木头的操纵小屋。
: 桥栏上缠着一圈新挂的彩灯电线，雪地上拖着长长的黑线，一直通到站舍这边。
> 今晚，这里就是全场最好的位置。
@return

# ch1_ds_bal_car
: 侧线上停着一节老旧的保线车。木头车厢，窗上焊着铁栅。
: 夜枭的规则里说，「检票正确」的凶手，会被关进那里。
@return

# ch1_ds_pin
: 坑边一根粗粗的铁桩，桩上挂着一根铁销，用链子拴着。
@if has:ch1_timer -> ch1_ds_pin2
: 大泽说，桥停下以后，要把这根锁定销插进桥头的销孔里，桥才不会被风推着打转。
@return

# ch1_ds_pin2
: 锁定销。转完以后，要有人走到坑边，把它插上。
: 社长说那是大泽的事。大泽什么也没说。
@return

# ch1_ds_pit
: 圆形的坑，直径十八米，深一米二。坑底积着雪，中央是钢桥的转轴，坑沿一圈是桥脚走的圆形铁轨。
: 掉下去不至于摔死，可是爬上来要费一番力气。
@return

# ch1_ds_cstove
@set ch1_d_cabin
: 操纵小屋只有两米见方。前窗在操纵台上方，后窗在凳子背后，门开在侧面。
: 墙角是一只铸铁的小火炉，铁皮烟囱从屋顶伸出去。炉膛里，木刨花和劈柴已经整整齐齐地摆好了。炉顶上放着一盒火柴、一只空的小铁壶。
@show osawa[normal] C
osawa[normal]: 柴是我早上摆的。社长怕冷，进屋头一件事，就是生火。
osawa[normal]: 小屋的水管，冬天冻着。要烧水，得从屋里提水来。
osawa[normal]: ……冬天在这屋里不生火，待不了多久。人会冻僵的。
@hide
@return

# ch1_ds_crank
: 墙上的铁挂架上，挂着一把铁制的手摇曲柄，L 字形，比小臂还长，沉甸甸的。
@show osawa[normal] C
osawa[normal]: 停电的时候，把它插进轴上的孔里，用手摇着转桥。一圈要摇四十分钟。
osawa[normal]: 我年轻的时候，摇过一整夜。
@hide
@return

# ch1_ds_hook
: 凳子背后的墙上，钉着一只粗铁挂钩，是挂大衣和马灯用的。挂钩离地一米多高，正好在坐着的人的肩膀后面。
@return

# ch1_ds_timer
: 操纵台右边，一只圆形的定时开关，刻度盘上有两根指针：一根指启动时刻，一根指圈数。
@if has:ch1_timer -> ch1_ds_timer2
> 展示模式的定时开关。谁来设，什么时候设？去问问外面的人吧。
@return

# ch1_ds_timer2
: 启动指针停在「22:00」，圈数指针停在「2」。社长亲手拧上去的。
@return

# ch1_ds_k12
: 扇形车库的一号车位里，黑色的蒸汽机车 K12-7 安静地停着，后面连着高高的煤水车，盖着一块旧油布。
: 锅炉上的铜牌擦得锃亮。那是辻一大早就来擦的。
@return

# ch1_ds_plights
: 雨棚的梁下，一串串彩灯沿着整条雨棚挂过去，一直挂到雨棚的尽头。再往前，就是没有雨棚的月台远端。
: 那里只有一盏孤零零的月台灯，和一张长椅。
@return

# ch1_ds_farend
@if ch1_d_farend -> ch1_ds_farend2
@set ch1_d_farend
: 律一个人走到月台的尽头。
: 雨棚到这里就没有了。灰色的天直接压在头顶上。脚下的雪被大泽铲过，露出一块一块结冰的水泥。
: 月台边缘下面，是那个凹槽——待避空间。前天大泽说过：掉下去，就钻进这里。远端这一格，被积雪底下的排水管挡掉了一半，大人钻不进去。
: 三步远的柱子上，是红色的紧急停止按钮。
@se wind
> 父亲是在这里死的。
> 末班车进站的时候，他「自己走下了月台」。站员是这么说的，警察是这么写的。
> 那张明信片上写着「二十六日见」。
: 风从海那边吹过来。律把手揣进大衣口袋，碰到了那张明信片的硬角。
: 他在那里站了很久。
@return

# ch1_ds_farend2
: 月台的尽头。那盏灯，那张长椅，那个凹槽，那只红色的按钮。
> 还不是时候。先把眼前的事做完。
@return

# ch1_ds_shop
: 站前广场对面，冰见洋果子店的卷帘门紧紧地关着，门上有一块颜色比别处新的油漆——像是盖住了什么字。
: 橱窗里落着灰的蛋糕模型，一条长长的瑞士卷，表面撒着假的糖粉。
> 雾笛卷。昨天铃端出来的那个味道，就是从这里来的。
@return

# ch1_ds_junction
: 玄关右侧墙脚的电话接线箱，箱门用铁丝重新拧上了。里面那几根被剪断的线头，昨晚在雪里看过。
: 箱门上的雪又积了一层，什么新的痕迹也没有。
@return

// ════════════════════════════════════════
//  日常·人物
// ════════════════════════════════════════
# ch1_dt_aoi
@if ch1_d_aoi -> ch1_dt_aoi2
@set ch1_d_aoi
@show aoi[smile] C
: 葵窝在窗边的长椅上，粉色的羽绒服都没脱，膝盖上摊着笔记本电脑。屏幕上是一页一页滚动的文字。
aoi[smile]: 律律，早～你看你看，实况帖已经到 Part3 了！
aoi[normal]: 一个晚上，几万人在看我们。好多人在猜夜枭是谁，有人说是电视台，有人说是酒店的人……
aoi[think]: 还有人说是「说出真相的侦探」自导自演的ｗ
ritsu: ……他们想说什么，就说什么吧。
aoi[smile]: 我也发了几张照片。暖炉，圣诞树，雪里的转车台——反响超好！这个好上镜！
aoi[normal]: 酒店办公室的电脑也能上，ISDN，就是有点慢。早上我下来的时候，办公室的灯已经亮着了，大概是谁在查东西吧。
@hide
@note aoi 用笔记本电脑在候车室看八百万板的实况帖，「这个好上镜！」。说一大早办公室的灯已经亮着了。
@return

# ch1_dt_aoi2
aoi[smile]: 晚上十点！转车台！我要把阳台最好的位置占下来～
@return

# ch1_dt_hamada
@if ch1_d_hamada -> ch1_dt_hamada2
@set ch1_d_hamada
@show hamada[normal] C
: 浜田照子坐在小卖部的窗口后面，老花镜挂在脖子上，正往货架上摆铁道纪念明信片。
hamada[smile]: 哎呀，侦探先生。来张明信片？雾笛线最后一周，限定的哦。
hamada[normal]: ……昨天晚上那个声音，吓死我了。说什么「你看见了你没有看见的东西」。
hamada[angry]: 我在这车站开了三十年小卖部，什么没看见过？乱说八道。
: 她说着，眼睛却往检票口那边瞟了一下，又飞快地收了回来。
hamada[normal]: 侦探先生，你可别听那些网上的人瞎说。社长是好人，给我这把年纪的人一口饭吃。
@hide
@note hamada 车站小卖部的老板娘，三十年。说社长是好人。提到自己的车票「你看见了你没有看见的东西」时，眼睛瞟了检票口一下。
@return

# ch1_dt_hamada2
hamada[smile]: 明信片，三张五百日元。买不买？
@return

# ch1_dt_rin
@if ch1_d_rin -> ch1_dt_rin2
@set ch1_d_rin
@bgm calm
: 甜点工房里暖烘烘的，烤炉里烤着什么，满屋子都是黄油和砂糖的香味。
: 铃站在大理石台前，正用刮刀把一团面糊抹平。她一边干活，一边小声地哼着一段旋律。
: 八个小节。很短，很轻，像音乐盒。
> 发车旋律。
: 律在门口站了一会儿，铃才发现他。她的脸一下子红了。
@show rin[surprise] C
rin[surprise]: 啊！七、七濑先生！您什么时候……
rin[smile]: 对不起，我一干活就会哼。小时候就这样，改不掉。
ritsu: 那是车站的发车铃吧。
rin[normal]: ……嗯。在这个镇上长大的孩子，谁都会哼的。
rin[smile]: 每天听，每天听，耳朵里就住下了。
@hide
@show sayo[smile] L
@show rin[smile] R
sayo[smile]: 律君～我在帮铃打蛋白霜！今晚酒会的饼干！
: 小夜系着一条借来的围裙，脖子上还缠着那条红围巾，右手的白手套沾了一点面粉。
rin[smile]: 小夜姐的围巾，好漂亮。红色的……看着就很暖和。
sayo[smile]: 是吧～在东京一眼就看中的。我冬天离不开它。
rin[normal]: 我小时候也有一件红色的大衣。……后来不知道放到哪里去了。
: 铃说完，低下头，继续抹面糊。她的手背上，有一个小小的、发白的烫伤疤。浅栗色的短发上，别着一枚火车形状的小发夹。
@hide
@note rin 干活时会哼发车旋律（「在这个镇上长大的孩子，谁都会哼」）。夸小夜的红围巾暖和；说自己小时候也有一件红色的大衣。
@bgm station
@return

# ch1_dt_rin2
rin[smile]: 七濑先生，饼干晚上才烤好。……小夜姐已经偷吃了两块面糊了。
sayo{小夜的声音}: 我没有～
@return

# ch1_dt_soma
@if ch1_d_soma -> ch1_dt_soma2
@set ch1_d_soma
@show soma[smile] C
soma[smile]: 哟！七濑老弟！来得正好！
: 相马彻的嗓门大得能把屋顶掀掉。光头上冒着热气，粗眉毛底下一双眼睛笑得眯成一条缝。他手里端着一只小锅。
soma[smile]: 尝尝！海盐热可可！今晚仪式的时候，我给大家煮一大锅，十点前后端上阳台。
: 律接过小杯，喝了一口。浓得发苦的焦糖味，紧跟着一点海水一样的咸，咽下去以后，喉咙里才慢慢甜起来。
soma[smile]: 怎么样！这是我师父的方子——焦糖熬到发苦的前一刻，再撒一撮雾笛的海盐。
soma[normal]: 全北海道，只有我会做。
@show rin[smile] R
rin[smile]: 真的哦。我学了一年，还是差一口。
soma[smile]: 差一口就对了！差一口，我才有饭吃！哈哈哈！
@hide
@show soma[normal] C
soma[normal]: ……师父做的雾笛卷，我也做了二十年。
: 他的笑声停了一下。很短的一下。然后他又大笑起来，把锅放回炉子上。
soma[smile]: 去去去，别在我这儿碍手碍脚！晚上来喝！
@hide
@get ch1_cocoa_recipe
@note soma 甜点主厨。海盐热可可是师父（冰见周作）的方子，「全北海道只有我会做」。今晚十点前后给观众煮一大锅端上阳台。
@return

# ch1_dt_soma2
soma[smile]: 七濑老弟，晚上的可可管够！哈哈！
@return

# ch1_dt_shinonome
@if ch1_d_shino -> ch1_dt_shinonome2
@set ch1_d_shino
@show shinonome[normal] C
: 东云坐在餐厅的长桌边，面前摊着一叠打印的拍摄计划，对讲机搁在手边。棒球帽的帽檐压得很低。
shinonome[normal]: 名侦探先生。来得正好，帮我看看这个画面怎么样。
: 他翻了一页。翻之前，伸出右手的拇指在舌头上舔了一下，捏着纸的右下角掀过去。
shinonome[smile]: 22:00，彩灯亮，转车台开始转。社长坐在小屋里，亲手「送别」转车台——这是爆点。
shinonome[normal]: 机位一，二楼阳台，佐仓，全景，四十分钟一刀不剪。机位二，扇形车库门口，那个铁道宅自己的摄像机，我借他的素材。
: 又舔一下拇指，又翻一页。
shinonome[normal]: 转完以后，社长在小屋里暖和一下，23:00 酒会上举杯。完美。
ritsu: 那个夜枭的事，你不担心吗？
shinonome[smile]: 担心？我高兴还来不及。真人真事，实况直播，几万人在线——你知道这是多大的素材吗？
@hide
@note shinonome 导演。翻纸页时会舔右手拇指，捏着纸的右下角翻。拍摄计划：佐仓在二楼阳台拍全景四十分钟，辻在扇形车库门口拍。
@return

# ch1_dt_shinonome2
shinonome[normal]: 名侦探先生，晚上别挡着机位啊。
@return

# ch1_dt_sakura
@if ch1_d_sakura -> ch1_dt_sakura2
@set ch1_d_sakura
@show sakura[normal] C
: 佐仓真绪坐在窗边，正用一只小小的吹气球，噗、噗地吹着镜头上的灰。半指手套露出来的指尖冻得发红。
sakura[normal]: ……七濑先生。
sakura[normal]: 晚上我在阳台上拍。三脚架，从十点拍到转完。中间不换带，不关机。
ritsu: 四十分钟，一直对着那间小屋？
sakura[normal]: 嗯。导演要「一个长镜头」。
: 她把软毛刷收回腰包里，又低头看了看取景器，好像那里面才是真正的世界。
sakura[normal]: 透过取景器，什么都看得很清楚。……只是有时候，看得太清楚，反而什么也没看见。
@hide
@note sakura 摄影师。今晚在二楼阳台用三脚架从 22:00 拍到转完，中间不换带不关机。随身带镜头清洁工具（吹气球、软毛刷）。
@return

# ch1_dt_sakura2
sakura[normal]: ……阳台的栏杆会结冰。别靠太近。
@return

# ch1_dt_miyashita
@if ch1_d_miya -> ch1_dt_miyashita2
@set ch1_d_miya
@show miyashita[normal] C
: 宫下坐在走廊的窗台上，笔记本电脑搁在膝盖上，屏幕的光把他苍白的脸照得发青。
miyashita[smile]: 哟，侦探君。说出真相的侦探ｗ
miyashita[normal]: 板上的人都在等你出场呢。「骗子侦探这次要推理谁」「赌一包烟，第一个死的是老板」——
ritsu: 你也在那个板上？
miyashita[smile]: 谁不在啊。几十万人呢。我只是个看热闹的「独立媒体」ｗ
: 他抬起手腕看了一眼潜水表，把电脑合上，溜回了自己的房间。
@hide
@note miyashita 以「独立媒体」名义受邀。整天盯着八百万板的实况帖，叫律「侦探君」。
@return

# ch1_dt_miyashita2
miyashita[normal]: 别看我，侦探君。我只是个看客。
@return

# ch1_dt_tsurumi
@if ch1_d_tsurumi -> ch1_dt_tsurumi2
@set ch1_d_tsurumi
@bgm daily
: 转车台边，鹤见社长裹着一件毛领大衣，戴着毛皮帽，正对着大泽指手画脚。他的鼻尖冻得通红，嗓门却一点也没小。
@show tsurumi[smile] L
@show osawa[normal] R
tsurumi[smile]: 七濑君！来得正好，给我做个见证！
tsurumi[smile]: 今晚的仪式，我要亲手来——我，北海旅客铁道雾笛线最后一任区域经理，亲手送别这座转车台！
: 他拉着律走上桥面，钻进了操纵小屋。小屋里冷得像冰窖，鹤见搓着手，弯腰去拧操纵台右边那只圆形的定时开关。
tsurumi[normal]: 大泽，你说，是这样吧？启动，二十二点。圈数，两圈。
osawa[normal]: ……是。二十分钟一圈。两圈，四十分钟。二十二时四十分，自动停回南北向。
tsurumi[smile]: 好！设好了！今晚谁也不许碰这个！
osawa[normal]: 社长。停下以后，要插锁定销。
tsurumi[angry]: 那是你的事！你就是干这个的！
@hide
@show tsurumi[smile] C
tsurumi[smile]: 七濑君，你看。十点整，桥栏的彩灯和月台雨棚的灯一起亮——我让人接在同一个定时器上了。灯一亮，桥一转，我坐在这里，窗里亮着灯……
tsurumi[smile]: 啊，画面！东云导演说的，「画面」！
tsurumi[normal]: 转完了，我就在小屋里暖和暖和，酒会上见。
: 他从背心口袋里摸出那只金怀表，咔嗒一声打开，看了一眼，又啪地合上。
@hide
@get ch1_timer
@note tsurumi 酒店老板。上午亲手把展示模式的定时开关设成 22:00 启动、两圈、22:40 自动停。今晚要坐在操纵小屋里「亲手送别转车台」，转完后在小屋里暖和一下，23:00 酒会上见。
@bgm station
@return

# ch1_dt_tsurumi2
tsurumi[smile]: 七濑君，晚上记得上阳台！最好的画面！
@return

# ch1_dt_osawa
@if ch1_d_osawa -> ch1_dt_osawa2
@set ch1_d_osawa
@show osawa[normal] C
: 大泽站在坑边，看着那座钢桥。他的白手套上沾着铁锈。
osawa[normal]: ……这座转车台，是昭和七年开站的时候造的。
osawa[normal]: 我十九岁进的铁道。头一天，站长就带我来这里，教我插锁定销。
osawa[normal]: 四十七年了。
: 他没有再说下去。
ritsu: 废线以后，它会怎么样？
osawa[normal]: ……社长说了算。
@hide
@note osawa 雾笛站最后一任站长，十九岁进铁道，四十七年。转车台只有他会操作；停下后插锁定销是他的老习惯。
@return

# ch1_dt_osawa2
osawa[normal]: 请注意脚下。坑边的雪下面，有冰。
@return

# ch1_dt_tsuji
@if ch1_d_tsuji -> ch1_dt_tsuji2
@set ch1_d_tsuji
@show tsuji[smile] C
: 辻一平穿着那件缀满徽章的红马甲，正蹲在 K12-7 的动轮边，用一块软布擦着连杆。听见脚步声，他一下子跳了起来。
tsuji[smile]: 七濑先生！您来看 K12 了！您看您看，这是雾笛线最后一台蒸汽机车，昭和五十年停用，三十年了，锅炉还是原装的——
tsuji[smile]: 还有这个煤水车！水十二吨、煤五吨！全日本保存状态这么好的——
ritsu: ……辻先生，晚上你在这里拍？
tsuji[normal]: 啊、对！我在车库门口架 Hi8，从侧面拍转车台！转车台转起来的时候，小屋的门会对着车库——
tsuji[smile]: 我拍过全国三十七座转车台，冬天的、夏天的，烧炉子的、不烧炉子的，什么样的我都拍过！
tsuji[normal]: 雪夜里的转车台，烟囱冒着烟，门缝里透着炉火……那是最美的画。
: 他说着，下意识地把挂在身上的摄像机包往怀里拢了拢。
@hide
@note tsuji 铁道摄影迷，红马甲。今晚在扇形车库门口用自己的 Hi8 拍转车台。「全国三十七座转车台都拍过」。
@return

# ch1_dt_tsuji2
tsuji[smile]: K12 的汽笛，要是还能拉一次就好了……
@return

# ch1_dt_sayo
@if ch1_d_sayo -> ch1_dt_sayo2
@set ch1_d_sayo
@show sayo[normal] C
: 小夜站在雨棚底下，没有往远端走。她把红围巾往上拉了拉，遮住半张脸。
sayo[normal]: ……律君，刚才你一个人在那头站了好久。
ritsu: 嗯。
sayo[normal]: 我没过去。我觉得，那里是你一个人去的地方。
sayo[smile]: 不过，下次你站太久，我就过去把你拖回来。冻成冰棍的侦探，可不好用～
ritsu: ……谢谢。
@hide
@return

# ch1_dt_sayo2
sayo[smile]: 律君，回屋吧。铃说中午有炖菜～
@return

# ch1_dt_kiryu
@if ch1_d_kiryu -> ch1_dt_kiryu2
@set ch1_d_kiryu
@show kiryu[normal] C
: 桐生靠在站前的路灯柱上抽烟。海灯的蓝白色烟盒从皮夹克的口袋里露出一角。
kiryu[normal]: ……名侦探。
kiryu[normal]: 这家店，你看过了？
: 他用下巴指了指对面关着卷帘门的冰见洋果子店。
ritsu: 看过了。
kiryu[dark]: 是吗。
: 他把烟灰弹在雪上，没有再说话。烟雾在冷空气里一下子就散了。
@hide
@note kiryu 电视制作人，抽海灯。在站前看着关门的冰见洋果子店，什么也没说。
@return

# ch1_dt_kiryu2
kiryu[normal]: 我抽完这根就进去。别管我。
@return

// ════════════════════════════════════════
//  日常结束 → 自由时间 → 下午
// ════════════════════════════════════════
# ch1_day_end
@bg dining
@filter none
@weather none
@bgm station
@caption 12:00 餐厅
: 午饭是热腾腾的奶油炖菜。相马的大嗓门在餐厅里回荡，铃端着面包篮在长桌之间小跑。
: 鹤见在上座讲他当区域经理时的「光荣事迹」，没有人认真听。
> 下午还有一点时间。
@freetime 2
@goto ch1_afternoon

# ch1_afternoon
@bg waiting_room
@filter none
@bgm tension
@caption 15:30 候车室
: 下午，律从二楼下来，想去检票台倒一杯茶。
: 候车室里的空气不对。
: 鹤见站在暖炉前，脸涨得通红。大泽站在他对面，站长帽拿在手里。
@show tsurumi[angry] L
@show osawa[normal] R
tsurumi[angry]: 卖了！废线以后，这座转车台，还有车库里那堆废铁，我全卖给废铁商！
tsurumi[angry]: 你以为那是什么？文物？那是铁！按斤卖的铁！
osawa[normal]: ……社长。K12 是雾笛线的……
tsurumi[angry]: 闭嘴！你？你还想说话？
tsurumi[angry]: 2001 年你是怎么求我的，忘了？铁道公司把你一脚踢出来，是谁给你一口饭吃？
tsurumi[angry]: 还有——昨晚那个什么夜枭，说你改了日志？
tsurumi[smile]: 哈！那是你自己改的。跟我无关。你记住了，跟我，无关。
@se heartbeat
: 大泽一动不动地站着。他的右手慢慢地抬起来，按在了胸口的内袋上。
osawa[normal]: ……是。
: 只有一个字。
: 鹤见哼了一声，甩手上了楼。
@hide
: 小卖部的窗口后面，浜田缩着脖子，假装在数明信片。走廊口的楼梯上，宫下抱着电脑，嘴角挂着一点笑。
@show osawa[normal] C
: 大泽把站长帽戴回头上，扶正了。然后他转向律，微微欠了欠身。
osawa[normal]: 让您见笑了，七濑先生。
osawa[normal]: ……暖炉的柴快烧完了。我去添一点。
@hide
@get ch1_quarrel
> 「跟我无关」。
> 鹤见先生说这句话的时候，声音比别的话都大。
@bgm stop

@bg dining
@weather none
@bgm daily
@caption 19:00 餐厅
: 傍晚六点半，雪下起来了。不是昨晚那样横着刮的暴风雪，是大片大片的、静静的鹅毛大雪。
: 不到半个钟头，窗外的广场就白得看不见路了。
: 晚餐时，鹤见又恢复了他洪亮的嗓门，好像下午什么也没有发生过。

@bg waiting_room
@bgm station
@caption 20:30 候车室
: 晚饭后，众人聚在候车室里，喝着铃送来的红茶。窗外的雪越下越大。
@show tsurumi[smile] C
tsurumi[smile]: 诸位！仪式在十点整开始！请大家十点之前到二楼阳台，或者走廊东头的窗边！
tsurumi[normal]: 点灯仪式前，我在小屋里调试一下。谁也别来烦我！
tsurumi[smile]: 转完了，我在小屋里暖和暖和。二十三点，餐厅酒会，我给大家举杯！
@hide
@show shinonome[normal] C
: 东云拿着那叠拍摄计划，站在鹤见旁边。他每翻一页，就把右手拇指往舌头上舔一下，捏着纸的右下角掀过去。
shinonome[normal]: 佐仓，阳台，全景，三脚架，四十分钟不关机。
: 舔一下，翻一页。
shinonome[normal]: 车库门口是辻先生的机位。桐生先生，你九点四十五跟我们一起上阳台。
: 舔一下，翻一页。
shinonome[smile]: 好画，好画。
@hide
@show kiryu[normal] C
kiryu[normal]: ……知道了。
: 桐生懒洋洋地应了一声，跟着东云和佐仓去了货物仓库。剧组的器材都在那边。
@hide
: 小卖部的灯也还亮着。浜田在窗口后面一张一张地数着今天的零钱。
: 宫下说要回房间「盯着帖子」，抱着电脑上了楼。辻背着摄像机包，早早地去了扇形车库。
: 小夜被铃拉着去了甜点工房，说要把酒会的饼干烤出来。相马也跟着过去了。
> 律坐在暖炉边的长椅上。
> 大泽蹲在暖炉前，往炉膛里一根一根地添柴。葵窝在窗边的长椅上，噼里啪啦地敲着键盘。

@caption 20:50 候车室
@bgm calm
@show kariya[normal] C
kariya[normal]: ……坐这里，可以吗？
: 刈谷端着一杯茶，在律的身边坐了下来。黑色的长大衣，毛线帽搭在膝盖上。他慢慢地吹着茶，等着茶凉一点。
kariya[normal]: 昨晚的检票，我在一边看着。
kariya[smile]: 说话的样子，跟你父亲一模一样。
ritsu: ……您认识我父亲？
kariya[normal]: 我当刑警的第一年，就分在修司先生手下。那时候你才三岁。
kariya[smile]: 律君。我抱过小时候的你。
kariya[smile]: 你在修司先生家的门口哭，怎么也不肯让我抱。我一抱你，你就揪我的帽子。
: 律不记得。他只记得父亲的背影，和他晚归时大衣上的烟草味。
@hide
@caption 21:00 候车室
: 挂钟敲了九下。
@se clock
: 餐厅那边的门开了。鹤见提着一只小铁壶走出来，另一只手拿着手电。毛皮帽，毛领大衣，裹得像一头熊。
@show tsurumi[smile] C
tsurumi[smile]: 小屋的水管冻着，自己带水！烧壶热茶，调试调试！
@hide
@show osawa[normal] C
osawa[normal]: 社长，雪大。我送您过去。
@hide
@show tsurumi[angry] C
tsurumi[angry]: 不用！你给我在这儿待着！
@hide
: 鹤见穿过候车室，从检票口出去了。检票口外面就是月台，从月台北端下去，踩着雪，就到调车场。
: 挂钟的指针，指着九点零五分。
: 大泽在暖炉前站了一会儿，又蹲了下来，继续添柴。
@show kariya[normal] C
kariya[normal]: ……修司先生是个了不起的人。
kariya[normal]: 1990 年那件案子，你也知道。宵鸦岛。那时候大家都慌了，只有他一个人，冷静地把所有的事扛了下来。
kariya[smile]: 我那时候想，当刑警，就要当他那样的刑警。
: 他说「扛了下来」的时候，眼睛看着茶杯里的叶子。
ritsu: 1997 年那天晚上……您也在这个车站。
kariya[normal]: ……嗯。
kariya[sad]: 我那天晚上也在。就在这间候车室里，等末班车。
kariya[sad]: 听见出事，跑上月台的时候……已经太晚了。
kariya[sad]: 律君，这句话我欠了你八年。……对不起。
> 「太晚了」。
> 那份报告书上写着：「现职警察偶然在场」。签名的，就是这个人。
ritsu: ……谢谢您告诉我。
: 律没有再问。刈谷也没有再说。两个人就那样坐着，看着暖炉里的火。窗外的雪，一片一片落进黑暗里。
@hide
: 葵的键盘声停了一下，又响了起来。
@caption 21:50 候车室
: 挂钟的长针走到十的时候，大泽站了起来，拍了拍膝盖上的木屑。
@show osawa[normal] C
osawa[normal]: 各位。差不多了。我先上去，把阳台的门打开，扫扫雪。
@hide
: 律、刈谷、葵，跟着大泽一起上了二楼。
@get ch1_alibi
@goto ch1_ceremony

// ════════════════════════════════════════
//  22:00 点灯仪式
// ════════════════════════════════════════
# ch1_ceremony
@bg yard
@filter night
@weather snow
@bgm snow
@caption 21:52 二楼阳台
@se wind
: 阳台的门一打开，雪就扑了进来。
: 大泽拿着扫帚，把栏杆前的雪一下一下扫到下面去。佐仓已经在阳台的一角架好了三脚架，正弯着腰看取景器。东云和桐生站在她身后，对讲机沙沙地响。
: 往下看，调车场是一片翻滚的白。扇形车库的大门开着一扇，门口有一点小小的红光——辻的摄像机。
: 转车台在雪里只剩一个模糊的轮廓。桥北头的操纵小屋亮着灯，窗里有一个黑黑的人影。
@show aoi[smile] C
aoi[smile]: 看到了看到了！社长在里面！这个好上镜！
@hide
@show shinonome[normal] C
shinonome[normal]: 佐仓，还有八分钟。白平衡。
@hide
@show sakura[normal] C
sakura[normal]: ……好了。
@hide
: 走廊那边，浜田和宫下挤在东窗前。浜田嘀咕着「冷死了冷死了」，宫下一边看窗外一边看电脑屏幕。
@caption 21:58 二楼阳台
: 雪小了。
: 大片的雪花变成了细细的粉，又变成了零零星星的几片，在黑暗里慢慢地飘。
: 律低头看了一眼手表。
@caption 22:00 二楼阳台
@weather none
@bgm station
@se clock
: ——咔哒。
@flash white
: 灯亮了。
: 转车台的桥栏上，一圈红、绿、黄的小灯泡一齐亮了起来。雪地被映成一片斑斓的颜色。
: 与此同时，站舍另一边，月台雨棚的彩灯也亮了。走廊的东窗玻璃上，一下子落满了红红绿绿的光点。
: 最后几片雪，在灯光里落完了。
: 律看了看表。二十二点整。
@get ch1_snowstop
@se creak
: 桥动了。
: 很慢，很慢。巨大的钢桥带着那间亮着灯的小屋，在圆形的坑里，像钟表的指针一样，开始转动。
@show shinonome[smile] C
shinonome[smile]: 来了来了！佐仓，推上去！
shinonome[smile]: 看见没有，老板在操作呢！好画面！
@hide
: 小屋转过来了。前窗正对着阳台。窗里，鹤见坐在操纵台前，头微微低着，好像在专心地看着什么仪表。毛皮帽的帽檐歪向一边。
@show aoi[smile] C
aoi[smile]: 社长好认真！我要拍下来发帖！
: 葵举起数码相机，咔嚓咔嚓地按着快门。
@hide

@caption 22:05 二楼阳台
@se footsteps
@show soma[smile] C
soma[smile]: 来啦——！海盐热可可！一人一杯，管够！
: 相马抱着一口大锅上了阳台，铃和小夜一人捧着一摞杯子跟在后面。锅里冒着白气，焦糖和海盐的味道一下子就把冷空气推开了。
@hide
@show sayo[smile] L
@show rin[smile] R
sayo[smile]: 好香～律君，你的！
: 小夜把一杯塞进律的手里，自己捧着一杯，把那条红围巾一直缠到鼻子底下，只露出两只眼睛。
rin[smile]: 小夜姐，小心烫。
sayo[smile]: 不烫不烫～冷死了，越烫越好～
@hide
: 铃站在栏杆边上，看着那座慢慢旋转的桥。她的脸被彩灯映得一会儿红，一会儿绿。
: 她没有说话。
@caption 22:10 二楼阳台
: 小屋转到了另一边。后窗朝着阳台，窗里的人影背对着他们。
: 再过五分钟，又是侧脸。再过五分钟，又是正脸。
@show kiryu[normal] C
kiryu[normal]: ……社长倒是坐得住。
@hide
@show kariya[normal] C
kariya[normal]: 当了三十年区域经理的人。坐办公桌，比谁都坐得住。
@hide
@bg corridor
@caption 22:20 二楼走廊
: 律端着杯子，走到走廊的东窗前。
: 窗外，月台雨棚下的彩灯一串一串地亮着，红的、绿的、黄的光，倒映在窗玻璃上，把窗里看风景的人也染成了彩色。
: 雨棚的尽头，月台的远端，那盏孤零零的月台灯也亮着。
@show hamada[normal] C
hamada[normal]: 侦探先生，这边看不见转车台。还是那边好。
hamada[smile]: 不过这灯真漂亮。每天晚上十点都亮，我天天看，也看不腻。
@hide
> 每天晚上十点。
> 八年前，那一头的灯，是黑的。
@bg yard
@caption 22:31 二楼阳台
: 回到阳台的时候，正赶上葵踮着脚，从佐仓的背后挤过去拍照。
@se crash
: 胳膊肘撞在了三脚架上。
@show shinonome[angry] C
shinonome[angry]: 喂！谁碰了三脚架！
@hide
@show aoi[surprise] C
aoi[surprise]: 哎哟——对、对不起！
@hide
@show sakura[normal] C
sakura[normal]: ……没事。对好了。
@hide
@caption 22:40 二楼阳台
: 第二圈。小屋又转回了正面，桥慢慢地慢慢地，停回了南北向。
@se creak
: 不动了。
@show sakura[normal] C
sakura[normal]: ……停机。
@hide
@show shinonome[smile] C
shinonome[smile]: 完美！四十分钟一个长镜头，一刀不剪！
shinonome[normal]: 好了好了，冷死了，都进去吧！二十三点酒会，老板举杯，第二机位！
@hide
: 众人搓着手，一个接一个地回到屋里。
: 律最后一个进门。回头的时候，他看见小屋还亮着灯，窗里的人影还坐在操纵台前，头低着。
: 一动不动。
@show osawa[normal] C
osawa[normal]: 我去插锁定销。
: 大泽从门厅的钉子上取下一盏马灯，点亮，推开了北边的侧门。
@hide

@bg dining
@filter none
@bgm daily
@caption 22:55 餐厅
: 酒会的长桌上摆满了铃和相马做的点心。小夜的蛋白霜饼干堆成一座小山，雾笛卷切成了整整齐齐的片。
: 大泽从外面回来，肩上落着灯光照出来的一点湿。他把马灯挂回门厅，站长帽上的雪已经化成了水珠。
@show osawa[normal] C
osawa[normal]: ……锁定销，插好了。
osawa[sad]: 我喊了一声「社长，结束了」。社长没有理我。
osawa[normal]: 下午惹社长生了气。大概……还不想见我。
@hide
@caption 23:25 餐厅
: 二十三点过去了。鹤见没有来。
: 二十三点十五分，二十三点二十分。东云不停地看手表，对讲机在手里转来转去。
@show shinonome[angry] C
shinonome[angry]: 老板呢？举杯的画还没拍！灯光都打好了！
@hide
@show osawa[normal] C
osawa[normal]: ……我去请社长。
@hide
@show kariya[normal] C
kariya[normal]: 我陪你去。律君，你也来吧。
@hide

@bg turntable
@filter night
@weather none
@bgm tension
@caption 23:30 转车台
@se snowstep
: 雪停之后，调车场安静得可怕。脚下的新雪咯吱咯吱地响。
: 彩灯还亮着，把转车台映得像一只圣诞节的玩具。操纵小屋的灯也还亮着，窗里的人影还坐在那里。
: 坑边的锁定销已经插好了。雪地上，有一行从站舍过来、又折回去的脚印，在销桩前面踩得乱七八糟。
: 大泽提着马灯，没等任何人，一脚踏上了桥面。
@show osawa[sad] C
osawa[sad]: 社长！社长——！
@hide
: 他几乎是跑着过去的。马灯在他手里一晃一晃，桥面上的雪被他踩得一塌糊涂。律想喊住他，已经来不及了。
@se door
: 小屋的门开了。
@bgm horror
: 屋里很亮，也很冷。冷得像一只冰箱。
: 鹤见坐在操纵台前的凳子上。头低着，右手搭在操纵杆上，毛皮帽戴得端端正正。
: 和窗外看见的，一模一样。
@show kariya[normal] C
kariya[normal]: ……社长？
: 刈谷伸手碰了碰他的肩膀。那个身体没有晃，也没有倒——像一块冻住的木头。
: 刈谷的手停在半空。他慢慢地摘下手套，把两根手指按在鹤见的脖子上。
@se heartbeat
kariya[dark]: ……死了。
kariya[normal]: 谁也别碰任何东西。大泽先生，请出去。律君，手电。
@hide
: 律把手电照向鹤见的后脑。花白的头发里，一片黑红色的东西，已经冻成了硬壳。
> 窗里的人影。转了两圈，四十分钟。
> 我们所有人，都看着他。
: 屋里的炉子是黑的。操纵台上放着一只白色的杯子。电灯泡在头顶上，嗡嗡地响。
: 门口，大泽扶着门框，慢慢地蹲了下去。马灯落在雪里，玻璃罩裂了。

@bg waiting_room
@filter night
@bgm lament
@caption 23:55 候车室
: 所有人都被叫到了候车室。
: 刈谷简短地说了他看到的东西。没有人哭。浜田捂着嘴，宫下的脸比平时还白，东云在原地打转。
: 铃站在检票台后面，给每个人倒了一杯热茶。她的手很稳。倒完最后一杯，她把茶壶放回了检票台上。壶盖轻轻地响了一声。
@se owl
@bgm owl
@filter dark
: 发车旋律的最后两小节。然后是「叮——」的一声。
owl: 各位／旅客。
owl: 持有／三号／车票的／旅客，／已经／下车。
owl: 明天／十时，／请／在／候车室／检票。
owl: 请／注意／脚下。
@se chime
: 喇叭沉默了。
@filter night
@bgm lament
@forum on 【雾笛站】夜枭审判【実況】Part3
@post 名無しの乗客 ID:k2Rf9aQe|广播了！！「三号车票的旅客已经下车」
@post 名無しの乗客 ID:Pz7wTn3c|三号＝老板。名单里有。
@post 名無しの乗客 ID:Lm0xV8yK|下车＝死了？？真的假的
@post 名無しの乗客 ID:Uq4sJd1H|明天十点检票ｗｗｗ开庭了
@post 名無しの乗客 ID:Bc9eHw2N|现场的人快说话
: 葵的笔记本电脑屏幕朝着众人，帖子一条一条地往上跳。葵自己盯着屏幕，嘴唇在发抖。她什么也没有打。
@show kariya[normal] C
kariya[normal]: ……律君。
kariya[normal]: 外面联系不上，警察进不来。可我还是警察。
kariya[normal]: 现场我已经让大家别靠近了。天亮之前，我陪你查。
ritsu: ……拜托了，刈谷先生。
@hide
@forum off
> 三号车票的旅客，「下车」了。
> 十点，检票。投错了，被指认的人的车票，就会在黎明被贴出去。
> 天亮之前，全部查完。
@checkpoint
@caption 12月21日 00:10 雾笛站
@bgm investigate
@explore ch1_inv

// ════════════════════════════════════════
//  搜查·转车台
// ════════════════════════════════════════
# ch1_i_roof
: 律踩着桥栏的横档爬上去，用手电照着操纵小屋的屋顶。
: 屋顶上的积雪有六七厘米厚，厚薄均匀，平平整整，像一块切好的蛋糕。两扇窗的窗台上，也积着一样厚的雪。
: 铁皮烟囱从屋顶西侧伸出来，口子上顶着一团圆圆的雪帽，堵得严严实实。
> 二十二点以后，再没下过雪。
> 这一层，全是二十二点之前落的。
@get ch1_roof
@return

# ch1_i_pit
@if has:ch1_crank -> ch1_i_pit3
@if ch1_kariya_talked -> ch1_i_pit2
: 律跳进坑里。坑底的雪没过了脚踝，彩灯的光照在雪面上，一片斑斓，什么也看不出来。
> 一个人扫不完。去找刈谷先生帮忙吧。
@return

# ch1_i_pit2
@show kariya[normal] C
kariya[normal]: 扫雪？……好。从小屋底下开始，一圈一圈往外扫。
@hide
: 两个人用从保线小屋拿来的竹扫帚，一下一下地扫开坑底的雪。
: 扫到小屋正下方、靠坑壁的地方，扫帚头碰到了一样硬东西。
@se crash
: 律蹲下来，用手套拨开雪。
: 一把铁制的手摇曲柄。L 字形，比小臂还长。曲柄头上，沾着一片冻住的黑红色。
@show kariya[normal] C
kariya[normal]: ……这是凶器。
@hide
: 律没有马上把它拿起来。他用手电贴着雪面照。
: 曲柄压在下面一层雪上，上面又盖着一层雪——刚才扫开的那一层，五六厘米厚。
> 扔下去的时候，雪还在下。
> 而雪，在二十二点就停了。
@get ch1_crank
@return

# ch1_i_pit3
: 坑底被扫出了一大片。曲柄躺过的地方，雪面上留着一个 L 字形的印子，上下都是雪。
@return

# ch1_i_pin
: 锁定销牢牢地插在桥头的销孔里。销桩前面的雪被踩得乱七八糟——大泽 22:45 来插销时踩的，和 23:30 三个人来的时候踩的，混在一起。
: 销桩到小屋门口，隔着九米长的桥面。桥面上的雪，已经被大泽抢先跑过去的时候踩烂了。
> 大泽先生 22:45 有没有走上桥——雪已经不会说了。
@return

# ch1_it_kariya
@if ch1_kariya_talked -> ch1_it_kariya2
@set ch1_kariya_talked
@show kariya[normal] C
: 刈谷打着手电，沿着雪地一圈一圈地走，一边走一边在警察手账上画着什么。
kariya[normal]: 律君，你来看。雪停以后的脚印，我都看过了。
kariya[normal]: 一共三组。
kariya[normal]: 一，从站舍北侧的侧门出来，到坑边的销桩，又折回去。来回踩在同一条线上，重重叠叠——大泽先生插销的时候踩的，他自己也承认了。
kariya[normal]: 二，从扇形车库门口到站舍后门，一行。辻先生说，他 22:42 收了机器走回去的。
kariya[normal]: 三，我们三个，刚才来的时候踩的。
kariya[normal]: 除此之外，转车台周围，一个脚印都没有。
kariya[dark]: 社长九点零五分走过来的脚印，也没有了。九点多的那场大雪，把什么都盖住了。
ritsu: 桥面上呢？
kariya[sad]: ……大泽先生跑在最前面。桥面上的雪，已经看不出什么了。
@hide
@get ch1_footprints
@return

# ch1_it_kariya2
@if has:ch1_whereabouts -> ch1_it_kariya3
@if has:ch1_body -> ch1_it_kariya_wb
@show kariya[normal] C
kariya[normal]: 先看看小屋里面吧。看完了，再来找我。
@hide
@return

# ch1_it_kariya_wb
@show kariya[normal] C
: 刈谷翻开警察手账，借着手电的光念给律听。
kariya[normal]: 刚才在候车室，我挨个问了一遍。九点到十点之间，每个人在哪里。
kariya[normal]: 你、我、大泽先生、葵小姐，在候车室，到九点五十。这个你知道。
kariya[normal]: 小夜小姐和铃小姐在甜点工房。桐生、东云、佐仓三个人在货物仓库弄器材，九点四十五一起上的阳台。
kariya[normal]: 一个人待着、没有人看见的——四个。
kariya[normal]: 相马先生：九点到九点三十五，说是在地下冷库。宫下先生：在自己房间。浜田小姐：小卖部数钱，九点半回房。辻先生：一个人在车库里架三脚架。
kariya[think]: 当然，要是社长 22:40 以后才死，这些都不重要。
@hide
@get ch1_whereabouts
@return

# ch1_it_kariya3
@show kariya[normal] C
kariya[normal]: 律君，别冻坏了。天亮之前，还有时间。
@hide
@return

# ch1_it_osawa
@if has:ch1_osawa -> ch1_it_osawa2
@show osawa[sad] C
: 大泽站在坑边的销桩旁，一动不动。站长帽上落着彩灯的光。他的马灯碎了，手里什么也没有拿。
osawa[normal]: ……七濑先生。
osawa[normal]: 二十二时四十五分，我提着马灯，从侧门出来，走到这里。照老规矩，把锁定销插上了。
osawa[normal]: 小屋的灯亮着。窗里，社长坐着。
osawa[sad]: 我喊了一声：「社长，结束了。」
osawa[sad]: 没有回答。
osawa[normal]: 下午……惹社长生了气。我以为，社长不想理我。就回来了。
ritsu: 您没有走上桥？
osawa[normal]: 是。从这里到小屋，还有九米。我没有走过去。
osawa[sad]: ……我要是走过去就好了。
: 他说完，又不说话了。白手套握着那根冰冷的销桩，握得很紧。
@hide
@get ch1_osawa
@return

# ch1_it_osawa2
@show osawa[normal] C
osawa[normal]: ……请注意脚下。坑边的雪底下，有冰。
@hide
@return

// ════════════════════════════════════════
//  搜查·操纵小屋
// ════════════════════════════════════════
# ch1_i_body
@if has:ch1_body -> ch1_i_body2
: 小屋里，电灯泡还亮着，嗡嗡地响。冷气从地板缝里往上钻。
: 鹤见坐在操纵台前的凳子上，背靠着后壁，头微微低着。
: 律绕到他身后。大衣的毛领，被挂在后壁的那只粗铁挂钩上——是挂钩把他的上身吊着，他才没有倒下去。
: 右手搭在操纵杆的握柄上，手肘支着操纵台的边沿。毛皮帽戴得端端正正，帽檐有点歪。
: 后脑，花白的头发里，一片冻硬的血。
@get ch1_body
@show kariya[normal] C
kariya[normal]: ……后脑被棍状的重物打了一下。从背后打的。
kariya[normal]: 手上、胳膊上，没有挣扎的伤。他是背对着凶手的——没防备。
ritsu: 死亡时间呢？
kariya[think]: 难说。体温跟这屋里差不多，零下十度。尸僵……这么冷的地方，尸僵来得慢，人又冻得快，两样搅在一起，说不准。
kariya[normal]: 死后两小时以内都有可能。再早，也不是不可能——我不是法医，律君。
@hide
@get ch1_kariya_exam
> 两小时以内。
> 二十二点四十分，窗里的人还坐着。二十三点三十分，他死了。
> 这五十分钟里，只有一个人走近过这里。
@return

# ch1_i_body2
: 鹤见坐在那里，头低着。和窗外看见的样子一模一样。
> 和窗外看见的样子，一模一样。
@return

# ch1_i_console
@if has:ch1_watch -> ch1_i_console2
: 操纵台是一张铁皮包边的木台子。右手边的铁角上，有一道新鲜的刮痕，沾着一点血。
: 律小心地从鹤见背心的口袋里拉出那根金表链。
: 金怀表。表蒙裂了一道，像一根头发丝横在表盘上。指针停着。
: 二十一时十二分。
@se clock
> 二十一时十二分。
> 倒下的时候，撞在这只铁角上——表停了。
> ……如果，表没有被人拨过的话。
: 表冠可以拔出来。谁都可以拨。
@get ch1_watch
@return

# ch1_i_console2
: 操纵台铁角上的刮痕。怀表停在 21:12。
@return

# ch1_i_cup
@if has:ch1_cocoa -> ch1_i_cup2
: 操纵台上，一只白色的搪瓷杯，小屋里的东西，杯身上印着褪色的铁道公司标志。
: 杯子里的东西冻成了一块褐色的冰。律凑近闻了闻。
: 焦糖。还有一点点海水一样的咸。
> 海盐热可可。
> 昨天上午，在甜点工房喝过的那个味道。
: 冻住的液面比杯沿低了两指。杯沿上，有一个模糊的唇印。
> 有人喝过。喝了几口。
@get ch1_cocoa
@return

# ch1_i_cup2
: 冻成冰的海盐热可可。被喝过几口。
@return

# ch1_i_stove
@if has:ch1_stove -> ch1_i_stove2
: 墙角的铸铁小火炉。律摘下手套，把手掌贴在炉身上。
: 冰的。
: 打开炉门。木刨花、细柴、劈柴，整整齐齐地摆在炉膛里，和早上大泽摆好的时候一样。一根也没有烧过，炉底连一点灰都没有。
> 「社长怕冷，进屋头一件事，就是生火。」
> 「冬天在这屋里不生火，待不了多久。人会冻僵的。」
@get ch1_stove
: 律用手电照着炉子前面的地板。
: 木地板的缝里，夹着一根火柴。火柴头烧黑了，火柴梗还是白的——划着了，没烧多久就灭了。
: 炉顶上，火柴盒开着。
> 划着了第一根。
> 然后，就再也没有划第二根。
@get ch1_match
@return

# ch1_i_stove2
: 冰冷的炉子。没烧过的柴。地板缝里，只烧黑了头的一根火柴。
@return

# ch1_i_kettle
@if has:ch1_kettle -> ch1_i_kettle2
: 炉顶上那只一升的小铁壶。律拎起来——比想象的沉。
: 晃一晃，里面一点声音都没有。打开壶盖，壶里是一整块实心的冰，敲上去当当地响。
> 九点零五分，社长提着这只壶，从候车室走出去。那时候壶里是水。
osawa{门口的大泽}: ……冻实了。
: 大泽站在门口，望着那只壶。
osawa{门口的大泽}: 在没火的屋子里，零下十度，一壶水，一个半钟头就冻实了。
osawa{门口的大泽}: 我年轻时在信号所值夜班，炉子灭了，早上起来，壶就是这样。
@get ch1_kettle
@return

# ch1_i_kettle2
: 冻成实心的一壶水。
@return

# ch1_i_mount
: 墙上的铁挂架空着。早上，那把手摇曲柄就挂在这里。
@if has:ch1_crank -> ch1_i_mount2
> 凶器，大概就是它。它去了哪里？
@return

# ch1_i_mount2
> 那把曲柄，现在在坑底的雪里。
@return

# ch1_i_hook
: 后壁上的粗铁挂钩，离地一米多。鹤见大衣的毛领挂在上面，绷得紧紧的。
: 是这只钩子撑着他的上身。没有它，他早就从凳子上滑下去了。
> 一个死人，不会自己把衣领挂到钩子上。
@return

# ch1_i_timer
: 定时开关。启动指针停在「22:00」，圈数指针停在「2」，旁边的小红灯已经灭了——两圈走完了。
: 和上午社长亲手拧上去的时候，一模一样。没有被人动过的样子。
@return

// ════════════════════════════════════════
//  搜查·扇形车库
// ════════════════════════════════════════
# ch1_i_k12
: 黑色的 K12-7 在黑暗里，像一头睡着的巨兽。煤水车上的油布积了一层薄灰。
: 车库的大门开着一扇，从这里正好看得见转车台和那间小屋。
@return

# ch1_it_tsuji
@if has:ch1_tape_tsuji -> ch1_it_tsuji2
@show tsuji[sad] C
: 辻蹲在车库门口的三脚架旁边，抱着膝盖。红马甲上的徽章在彩灯下一闪一闪。
tsuji[sad]: 七濑先生……社长他……我一直在拍他……我一直在拍……
ritsu: 辻先生。你的录像，能让我看看吗？
tsuji[normal]: ……嗯、嗯。
: 辻从三脚架上取下 Hi8 摄像机，翻开小小的液晶取景器，倒带，按下播放。
@se vhs
: 小小的画面里，转车台在彩灯中慢慢地转。从侧面拍过去，小屋转着转着，门的那一侧对着了车库。
: 门缝里，透出一条白色的光。笔直的，一动不动。
tsuji[normal]: 你看，就是这里……门对着我的时候。
tsuji[think]: ……奇怪。
tsuji[think]: 冬天的操纵小屋，炉子一烧，门缝里的光是橙红色的，一跳一跳。这一条是白的——只有电灯。
tsuji[normal]: 还有烟囱，你看，彩灯照着的地方。一点烟都没有，雪帽子顶得好好的。
tsuji[normal]: 炉子一烧，烟囱口的雪最先化，屋顶上会化出一圈黑的湿印子。我拍过全国三十七座转车台，错不了！
tsuji[sad]: 我拍的时候光顾着构图……一点都没觉得……
@hide
@get ch1_tape_tsuji
: 辻把摄像机收回包里，又把那只鼓鼓的摄像机包紧紧抱在怀里。律的手电光扫过包的时候，他的肩膀缩了一下。
@return

# ch1_it_tsuji2
@show tsuji[sad] C
tsuji[sad]: 七濑先生，别、别碰我的包……里面都是带子……很珍贵的带子。
@hide
@return

// ════════════════════════════════════════
//  搜查·货物仓库
// ════════════════════════════════════════
# ch1_i_monitors
: 仓库里一面墙的监视器，大大小小，大部分黑着。剧组的器材箱堆得到处都是。
@return

# ch1_i_decks
: 编辑台上两台便携的 VHS 录放机，连着一台监视器。旁边一摞贴着标签的录像带：「#1　12/19 到站」「#2　12/20 转车台」……
@return

# ch1_it_sakura
@if has:ch1_tape_sakura -> ch1_it_sakura2
@show sakura[normal] C
: 佐仓坐在编辑台前，半指手套的指尖按在录放机的按钮上。监视器里，是她从阳台拍下的画面。
sakura[normal]: ……七濑先生。#2，从头到尾。
sakura[normal]: 二十二点，彩灯亮，到二十二点四十分，停。一刀没剪。
: 她按下了播放。
@se vhs
: 雪地，彩灯，慢慢旋转的桥，亮着灯的小屋。窗里，鹤见的剪影——正脸，侧脸，背影，侧脸，又是正脸。
: 四十分钟。佐仓一言不发地快进，又倒回去，又快进。
sakura[normal]: 我一直对着取景器。四十分钟。
sakura[dark]: ……我一直看着他。
@hide
@get ch1_tape_sakura
> 四十分钟里，所有人都看着他。
> 这卷录像带，就是「鹤见 22:40 还活着」的证据。——至少，所有人都会这么想。
@return

# ch1_it_sakura2
@show sakura[normal] C
sakura[normal]: 带子我不会动。检票的时候，可以接在候车室的电视上放。
@hide
@return

# ch1_it_shinonome
@show shinonome[normal] C
: 东云在仓库里来回踱步，对讲机攥在手里，捏得咯吱响。
shinonome[normal]: 名侦探先生……这、这可是……
shinonome[smile]: 这可是真正的「爆点」……不对，我在说什么。
: 他摘下棒球帽，抓了抓头发，又戴了回去。
shinonome[normal]: 九点前后？我们三个一直在这里，调白平衡、换电池、试对讲机。九点四十五上的阳台。佐仓、桐生先生都在。
@hide
@return

# ch1_it_kiryu
@show kiryu[normal] C
: 桐生靠在器材箱上抽烟。仓库里不许抽烟，他也不管。
kiryu[normal]: 我？九点前后一直在这儿，听东云那家伙念叨机位。
kiryu[dark]: 名侦探。别看我。这回，我可没写什么解说词。
: 他吐出一口烟，眯着眼睛看着监视器上定格的那个剪影。
kiryu[normal]: ……坐得真稳啊，社长。
@hide
@return

// ════════════════════════════════════════
//  搜查·甜点工房
// ════════════════════════════════════════
# ch1_i_keyboard
@if has:ch1_key -> ch1_i_keyboard2
: 工房墙上的钥匙挂板。后门、配膳间、仓库……还有那把黄铜的大钥匙，挂牌上写着「冷库」。
: 冷库只有这一把钥匙。门不用钥匙，从外面打不开。
@get ch1_key
@return

# ch1_i_keyboard2
: 冷库的钥匙，挂在挂板上。
@return

# ch1_i_rack
@if has:ch1_thermos -> ch1_i_rack2
: 水槽边的沥水架上，倒扣着那只贴着「相马」胶布的不锈钢保温瓶。
: 律把它拿起来。瓶身干干净净，瓶口还挂着几颗没干透的水珠。
: 拧开瓶塞，凑近闻。
: 瓶塞的螺纹缝里，卡着一点点褐色的东西。焦糖。海盐。
@get ch1_thermos
@return

# ch1_i_rack2
: 洗得干干净净的保温瓶。瓶塞的缝里，还有一点焦糖和海盐的味道。
@return

# ch1_i_fridge
: 工房的冷藏柜里，整整齐齐地码着一块块黄油，每块一磅，用蜡纸包着。最上面一层，空了一块的位置。
: 律用指尖按了按旁边的一块。冷藏的黄油是硬的，可是一按，就是一个浅浅的坑。
> 地下冷库里的黄油，是冻成石头的。冷藏柜里的，不是。
@return

# ch1_i_backdoor
: 工房的后门。门外是一个小门厅，一边是员工楼梯，一边是一道往下的旧楼梯，再推开一扇门，就是外面的雪地。
: 从这里到转车台，走得快的话，三分钟。
@return

# ch1_it_rin
@if has:ch1_rin -> ch1_it_rin2
@show rin[sad] C
: 铃一个人站在大理石台前，手里拿着一块抹布，在已经很干净的台面上，一遍一遍地擦。
rin[sad]: ……七濑先生。
ritsu: 能告诉我，九点到十点之间，这里的事吗？
rin[normal]: ……嗯。
rin[normal]: 九点钟，相马先生说去地下冷库拿黄油，就出去了。
rin[normal]: 九点二十，我做饼干的奶油不够了，去冷库拿。我从挂板上取了钥匙，从那边的门下去。
rin[sad]: 冷库的门锁着。……里面没有人。
rin[normal]: 我拿了奶油，二十五分上来，把钥匙挂回去了。我以为……相马先生去别的地方了。去找大泽先生说话什么的。
rin[normal]: 九点三十五，相马先生回来了。说冷库的黄油冻得太硬了。
rin[sad]: 九点四十五，我去洗打蛋盆的时候，看见保温瓶已经洗好了，倒扣在架子上。
: 她说完，把抹布攥成一团，攥得手背上那个小小的烫疤都发白了。
rin[sad]: ……七濑先生。相马先生，是好人。
@hide
@get ch1_rin
@return

# ch1_it_rin2
@show rin[sad] C
rin[sad]: ……我说的，都是真的。
@hide
@return

# ch1_it_soma
@show soma[normal] C
: 相马坐在工房角落的小凳上，两只粗大的手搭在膝盖上。他没有笑。
soma[normal]: 七濑老弟。
soma[normal]: 九点到九点半？我在冷库里，跟冻成石头的黄油较劲。
soma[smile]: 冬天的冷库，黄油冻得跟砖头一样。我搬了半天，最后只拿了一块上来，哈哈。
: 他笑了一声，没有笑完。
soma[normal]: ……社长那个人，死得这么冷清。
@hide
@return

// ════════════════════════════════════════
//  搜查·候车室
// ════════════════════════════════════════
# ch1_i_counter
: 检票台上，铃收拾过的茶壶和茶杯整整齐齐地摆着。黄铜的发车铃按钮，在灯下发着暗光。
> 刚才的广播，是从这里的按钮响起来的吗？还是站长室的定时器？
> ……先查眼前的案子。
@return

# ch1_i_wstove
: 暖炉的火已经压小了。炉上的铜壶里，水还热着。
: 晚上九点到九点五十，大泽一直蹲在这里添柴。律、刈谷、葵，都看着。
@return

# ch1_it_sayo
@if has:ch1_sayo -> ch1_it_sayo2
@show sayo[normal] C
: 小夜坐在长椅上，红围巾松松地搭在肩上。她手里捧着一杯已经凉了的茶，没有喝。
sayo[normal]: ……律君。
sayo[normal]: 九点钟的事？嗯，我记得很清楚。
sayo[normal]: 相马先生把刚煮好的一小锅海盐可可，装进了那个贴着他名字的保温瓶。说「去地下冷库拿黄油」，从后门出去了。
sayo[think]: 我还想，去冷库干嘛要带可可。他说冷库里冷，带着暖暖手。
sayo[normal]: 九点二十，铃去冷库拿奶油，五分钟就上来了。
sayo[normal]: 九点三十五，相马先生回来，手里拿着一块黄油。他说「冷库里的黄油冻得太硬了」。
sayo[think]: 可是那块黄油……我帮他接过来的时候，大拇指一按，就是一个坑。
sayo[normal]: 九点四十，他才开始煮给大家的那一大锅。十点零五分端上阳台的，就是那锅。
@hide
@get ch1_sayo
@update ch1_cocoa_recipe 冰见周作传下来的配方：焦糖熬到发苦的前一刻，再撒一撮雾笛的海盐。酒店里只有相马会做（铃：「我学了一年，还差一口。」）。12 月 20 日晚上：第一锅 21:00 煮好，装进了相马的保温瓶；给观众的第二锅 21:40 才开始煮，22:05 端上阳台。
@return

# ch1_it_sayo2
@show sayo[normal] C
sayo[normal]: 律君，铃在发抖。……我去陪陪她。
@hide
@return

# ch1_it_aoi
@show aoi[sad] C
: 葵抱着笔记本电脑缩在长椅上。屏幕上的帖子还在跳，她没有看。
aoi[sad]: ……律律。我九点到九点五十一直在这里，你知道的。
aoi[sad]: 我拍了好多社长坐在小屋里的照片……还发到了板上……「社长好认真」……
aoi[sad]: 板上的人现在都在说，是大泽先生。说录像拍到社长 22:40 还活着，后来只有大泽先生一个人去了。
@hide
@return

# ch1_it_hamada
@show hamada[angry] C
: 浜田的老花镜歪在鼻梁上，手里攥着一条手帕。
hamada[angry]: 我？我九点在小卖部数钱！九点半数完就回房了！一步都没出过站！
hamada[normal]: 侦探先生，你想想——下午社长当着大家的面，那样骂大泽先生……
hamada[normal]: 2001 年，社长也是那样把他赶出去过一次的。人嘛，忍久了……
@hide
@return

# ch1_it_miyashita
@show miyashita[normal] C
: 宫下抱着电脑坐在角落，眼镜片上映着屏幕的光。
miyashita[normal]: 我在房间，一个人盯着帖子。证人？板上几万人ｗ
miyashita[smile]: 开玩笑的。侦探君，结论不是很明显吗？录像、脚印、动机。站长三连ｗ
miyashita[normal]: 板上已经有人把站长家的旧地址翻出来了。2000 年那个帖子里有。
: 他说得很轻松，手指却在键盘上停了一下。
@hide
@return

// ════════════════════════════════════════
//  搜查·二楼走廊
// ════════════════════════════════════════
# ch1_i_eastwin
: 半夜零点多，走廊东窗外的月台雨棚下，彩灯还亮着。红的、绿的、黄的光倒映在窗玻璃上，整扇窗都是彩色的。
> 每晚十点亮，一点熄。
> 从这扇窗看出去，什么时候都知道，现在是不是十点以后。
@return

# ch1_i_stairs
: 走廊东端拐角的员工楼梯。头顶的监控摄像头照着走廊，照不到这个拐角。
: 楼梯下去，就是甜点工房的后门旁边。
> 今晚的事，跟这道楼梯没有关系。相马先生是从工房的后门直接出去的。
> ……可是记住吧。这座车站里，有一条谁也看不见的路。
@return

// ════════════════════════════════════════
//  搜查结束
// ════════════════════════════════════════
# ch1_inv_end
@bg guest_room
@filter night
@weather none
@bgm calm
@caption 12月21日 04:30 二楼·律的房间
: 调查结束以后，刈谷和大泽卸下一扇门板，把社长的遗体抬进了地下冷库。黄铜钥匙用完，又挂回了工房的挂板上。
: 律回到房间的时候，窗外还是一片漆黑。
: 他把手账摊在书桌上。小夜不知什么时候跟了进来，抱着膝盖坐在床边，红围巾裹着半张脸，已经睡着了。
> 窗里的剪影。转了两圈，四十分钟。
> 冰冷的炉子。只划了一根的火柴。冻实的水壶。屋顶上完整的雪。
> 雪底下的曲柄。停在二十一时十二分的怀表。
> 一只喝过几口的、冻成冰的杯子。
: 他翻到下一页，停住了。
> 九点零五分，鹤见先生提着水壶，从我面前走过去。
> 九点到九点三十五分，有一个人，说他在一个锁着的冷库里。
: 走廊里传来轻轻的脚步声。是铃——她每天四点半起床备料。脚步声下了楼梯，往一楼去了。
: 窗外，天边一点一点泛白。
> 十点。检票。
> 几十万人在看。投错了，被指认的人的名字、照片、罪状，就会在黎明被贴出去。
> ……这一次，不会错。
@fade out
@wait 600
@goto ch1_trial

// ════════════════════════════════════════
//  检票
// ════════════════════════════════════════
# ch1_trial
@bg waiting_room
@filter none
@weather none
@fade in
@bgm mystery
@caption 12月21日 09:50 候车室
: 雪没有再下。窗外的天是铅灰色的，云压得很低。
: 候车室的长椅被摆成了一个圆圈，像昨晚的检票一样。暖炉烧得很旺，却没有人觉得暖和。
: 佐仓把剧组的录放机接在了候车室角落那台旧电视上。葵的笔记本电脑放在长椅中间的小桌上，屏幕朝着众人。
: 检票台后面，铃系着白围裙，安静地往一只只茶杯里倒茶。
: 大泽坐在圆圈的一角。站长帽端端正正地戴着，白手套放在膝盖上。他左右的两张长椅，都空着。
> 所有人都已经替他留好了位置。
@se clock
: 大挂钟敲响了。一下，两下……十下。
@trial on
@se owl
@bgm owl
: 发车旋律的最后两小节。「叮——」
owl: 各位／旅客。／十时。
owl: 请／在／候车室／检票。
owl: 持有／三号／车票的／旅客，／已经／下车。
owl: 请／注意／脚下。
@se chime
@bgm trial
@forum on 【雾笛站】夜枭审判【実況】Part4
@post 名無しの乗客 ID:Gt5mWq8e|来了来了检票开始
@post 名無しの乗客 ID:Nv2cLp7x|今天的被告是站长吧？已经确定了吧
@post 名無しの乗客 ID:Yh8kRb3u|录像都拍到了还检什么票ｗ
@post 名無しの乗客 ID:Ds0fEj4n|骗子侦探今天又要表演了
: 【检票须知】检票中，众人的发言里会出现橙色的「弱点」。选出与之矛盾的证据射向它；一对一时，用「反驳之刃」砍向破绽。
: 【检票须知】此外还有出示证据、推理回廊、录像逐帧、时刻表推理与真相重演。最后，全体投票。
: 【检票须知】答错不会失败，只会扣掉一点「信念」。但有些时刻，没有提示，也没有重来——那是你自己的选择。
@show kariya[normal] C
kariya: 我来说明一下案情。
kariya: 死者，鹤见征四郎先生。昨晚二十三点三十分，我和律君、大泽先生在转车台的操纵小屋里发现了他。
kariya: 后脑被棍状的重物打了一下。凶器，是坑底找到的那把手摇曲柄。
kariya: 社长九点零五分离开候车室，去了小屋。二十二点到二十二点四十分，转车台转了两圈，所有人都看着他坐在里面。
kariya: 二十二点之后雪就停了。往转车台去的脚印，只有大泽先生 22:45 去插锁定销的那一行。
: 刈谷说完，看了大泽一眼，没有再说下去。
@hide
@show miyashita[smile] C
miyashita[smile]: 那不就完了ｗ
miyashita: 22:40，录像里社长还活着坐着。23:30，死了。中间只有一个人去过。
miyashita: 四号车票，「你改写了那一夜的站务日志」。前科都写好了。
@hide
@post 名無しの乗客 ID:Fq1zXo6m|站长三连：录像、脚印、动机
@post 名無しの乗客 ID:Wk7aHs2r|掩盖杀人的站长，又杀了人
@post 名無しの乗客 ID:Jp3eTn9c|2000 年那个帖子里有站长家地址，还在
@show hamada[angry] C
hamada[angry]: 下午的事，大家都看见了！社长当着我们的面，说要把大泽先生赶出去，跟 2001 年一样！
hamada: 人嘛，忍了那么多年……
@hide
@show shinonome[angry] C
shinonome[angry]: 还有那座转车台！全酒店只有他一个人会开！
shinonome: 我拍了四十分钟的「好画」——原来全是给凶手打掩护！
@hide
@show osawa[normal] C
osawa: ……
: 大泽没有说话。他坐得笔直，眼睛看着前面的地板，像一个站在月台上等车的人。
@hide
> 录像。脚印。转车台。下午的争吵。夜枭的车票。
> 每一样都看起来说得通。
> 可是「看起来说得通」，不是证据。先从最容易站不住的那一句开始。
@bgm debate
@game ch1_g1
@bgm trial
@shout ritsu 不对！
ritsu: 那四十分钟，没有人在「背后操纵」转车台。
ritsu: 转车台的展示模式，是定时开关控制的。二十二点启动，二十分钟一圈，转满两圈，二十二点四十分自动停下。
ritsu: 设定时开关的人，是社长自己。昨天上午，在操纵小屋里，他当着我和大泽先生的面亲手拧上去的——「今晚谁也不许碰这个」。
ritsu: 我刚才看过，开关的指针，和上午一模一样，没有被人动过。
ritsu: 那四十分钟里，转车台不需要任何人。
@post 名無しの乗客 ID:Mh6bUe0w|定时的？那站长会不会开都无所谓了啊
@post 名無しの乗客 ID:Fq1zXo6m|无所谓，22:45 还是只有他
@show kiryu[normal] C
kiryu: ……没错。会不会开转车台，本来就不重要。
kiryu: 重要的是，22:40 社长还坐在窗里。22:45，大泽先生一个人提着马灯走过去了。
@hide
@show osawa[normal] C
osawa: ……我只走到坑边。
osawa: 插上锁定销，喊了一声「社长，结束了」。没有回答。我就回来了。
osawa: 从坑边到小屋，还有九米。我没有走上桥。
@hide
@show miyashita[smile] C
miyashita[smile]: 九米？走上去，再踩着自己的脚印退回来不就行了ｗ
miyashita: 来回一条线，谁看得出走了多远？
miyashita: 而且桥上的雪——昨晚是谁抢先跑过去，踩得一塌糊涂的？
@hide
@show hamada[angry] C
hamada[angry]: 就是他！大泽先生自己踩的！故意的！
@hide
> ……桥面上的雪，确实已经说不清了。
> 大泽先生 22:45 有没有走上桥，雪不会告诉我们。
> 那么，这一条先放下。要问的，是另一件事。
ritsu: 刈谷先生。社长的死亡时间，能确定吗？
@show kariya[think] C
kariya[think]: ……零下十度的小屋。体温和室温一样。尸僵来得慢，人又冻得快。
kariya: 两小时以内，都有可能。再早，也不是不可能。我不是法医，说不准。
kariya: 能确定时间的东西——只有一样。
@hide
@show sakura[normal] C
sakura: ……录像。
sakura: 二十二点四十分零二秒，停机的那一帧，社长还坐在那里。
@hide
@post 名無しの乗客 ID:Yh8kRb3u|录像是铁证
@post 名無しの乗客 ID:Cx4nVr8t|录像还能有假？？电视台拍的
@post 名無しの乗客 ID:Lb9gKm1q|侦探快认输吧
@bgm stop
: 候车室里安静下来。
: 大泽慢慢地摘下了站长帽，放在膝盖上。花白的头发，在暖炉的光里显得很薄。
@show osawa[sad] C
osawa[sad]: ……各位。如果大家都这么认为。
osawa: 我不说什么了。
@hide
: 刈谷转过头，看着律。他的声音不紧不慢，和昨晚在暖炉边说话的时候一样温和。
@show kariya[normal] C
kariya: 律君。
kariya: 我当了三十年刑警。人的证词会变，人的记忆会错，人会说谎。
kariya: 可是录像不会。
kariya[sad]: 录像是最客观的证据。……你要否定录像吗？
@hide
@post 名無しの乗客 ID:Ds0fEj4n|侦探要否定录像ｗｗｗ
@post 名無しの乗客 ID:Wk7aHs2r|说出真相的侦探，这回要说什么真相
> 录像，拍下了四十分钟。几十万人看着它。
> 我也看着它。我站在阳台上，亲眼看着那个人影转过来，转过去。
> 录像不会说谎。
> ……那么，说谎的是什么？
@checkpoint
@choice
- ……录像不会说谎。 -> ch1_be_salute
- 录像没有说谎。是我们看错了它。 -> ch1_t_video

# ch1_t_video
ritsu: 录像没有说谎。
@shout ritsu 是我们看错了它！
@bgm trial
ritsu: 佐仓小姐。请把 #2 再放一遍。从头到尾。
@show sakura[normal] C
sakura: ……好。
@hide
@se vhs
: 旧电视的屏幕亮了。雪地，彩灯，慢慢旋转的桥，亮着灯的小屋。
: 窗里的剪影——正脸，侧脸，背影，侧脸，又是正脸。
> 四十分钟。我们看到的，到底是什么？
> 一帧一帧地看。
@bgm debate
@game ch1_g2
@bgm truth
ritsu: 请看二十二点零零分三十一秒，和二十二点二十分二十九秒。
ritsu: 头向左低垂，下巴几乎碰到衣领。右手搭在操纵杆的握柄上，拇指翘着。毛皮帽的帽檐朝右歪。
ritsu: 两帧，一模一样。
ritsu: 再看二十二点四十分零二秒，停机的那一帧。还是一模一样。
@show sakura[surprise] C
sakura[surprise]: ……
: 佐仓把两帧画面并排定格在屏幕上。剪影的每一根线条，都叠在了一起。
sakura: ……一样的。头的角度，手的位置，帽子……
sakura[dark]: 我对着取景器看了四十分钟。……我没有看见。
@hide
ritsu: 零下十度的小屋里，一个活着的人坐了四十分钟。
ritsu: 他不会挠一下鼻子，不会扶一下眼镜，不会把帽子扶正，不会看一眼怀表。连头都不会抬一下。
ritsu: 我们以为他在「转身」。正脸，侧脸，背影——可是转过去的不是他。
ritsu: 是小屋。
ritsu: 小屋装在桥上，桥转，小屋就跟着转。前窗对着阳台，我们看见正脸；后窗对着阳台，我们看见背影。
ritsu: 二十二点十五分那一帧，远处信号所的灯光，正从小屋的另一扇窗里透过来，在窗框里慢慢地移动——人影「转身」的时候，窗外的东西也跟着转了。
ritsu: 四十分钟里，窗里的那个人，一毫米都没有动过。
@post 名無しの乗客 ID:Mh6bUe0w|……等等
@post 名無しの乗客 ID:Rz2pQd5k|一模一样？？？
@post 名無しの乗客 ID:Cx4nVr8t|录像里的是死人？？？
@show aoi[think] C
aoi[think]: 可、可是……一动不动，也可能是……
@hide
> 来了。下一层。
@bgm debate
@game ch1_g3
@bgm truth
@shout ritsu 不对！
ritsu: 小屋里的炉子，没有烧。
ritsu: 辻先生。你的录像。
@show tsuji[normal] C
tsuji: 啊、是、是！
tsuji: 我在扇形车库门口拍的。转车台转的时候，小屋的门那一侧对着过车库好几次——
tsuji: 门缝里透出来的光，是白色的，笔直的，一动不动。只有电灯。
tsuji: 冬天的小屋，炉子一烧，门缝里是橙红色的，一跳一跳的。我拍过全国三十七座转车台，错不了！
tsuji: 还有烟囱。一点烟都没有，雪帽子顶得好好的。炉子一烧，烟囱口的雪最先化。
@hide
ritsu: 我们发现尸体以后，我打开了炉门。木刨花和劈柴整整齐齐地摆着，是大泽先生早上摆好的样子。一根也没有烧过，炉底连灰都没有。
ritsu: 大泽先生。昨天上午，您对我说过什么？
@show osawa[normal] C
osawa: ……社长怕冷。进屋头一件事，就是生火。
osawa: 冬天在那间屋里待一个半钟头不生火——人会冻僵的。
@hide
ritsu: 社长九点零五分走进小屋。如果他二十二点四十分还活着，他在零下十度、没有火的小屋里坐了一个半钟头以上。
ritsu: 那个连餐厅的暖炉都要一大早捅旺的人。
ritsu: 不是睡着了。他在二十二点、灯亮起来之前——就已经死了。
@post 名無しの乗客 ID:Gt5mWq8e|卧槽
@post 名無しの乗客 ID:Jp3eTn9c|那 22:45 站长去的时候已经死了？
@post 名無しの乗客 ID:Lb9gKm1q|别急，没烧炉子不等于死了ｗ
@show kiryu[normal] C
kiryu: ……有意思。
kiryu: 可是名侦探，「没有生火」，不一定是「已经死了」。
kiryu: 也许炉子不好烧。也许社长那天晚上突然不怕冷了。也许他压根就没打算生火。
@hide
@show hamada[angry] C
hamada[angry]: 对、对啊！社长自己不想烧，谁管得着！
@hide
> 他想生火。
> 而且，他已经开始了。
@game ch1_g4
@shout ritsu 就是这个！
ritsu: 炉子前面的地板缝里，有一根划过的火柴。火柴头烧黑了，梗还是白的——划着了，没烧多久就灭了。炉顶上，火柴盒开着。
ritsu: 社长进了小屋，把水壶放上炉子，蹲下来，划着了第一根火柴。
ritsu: 然后，他就再也没有划第二根。
ritsu: 刈谷先生说，社长是被人从背后打的。背对着凶手，没有防备。
ritsu: 一个蹲在炉子前点火的人，正好背对着门。
@show kariya[think] C
kariya[think]: ……蹲在炉前，背对着门。后脑。
kariya: 和伤口的位置……对得上。
@hide
@show miyashita[smile] C
miyashita[smile]: 好好好，社长刚进门就被打了。那几点进门？九点零五分？
miyashita: 证据呢？怀表停在 21:12？ｗｗ
miyashita: 表冠一拔，想拨几点拨几点。推理小说的老梗了吧ｗ
@hide
@post 名無しの乗客 ID:Ds0fEj4n|怀表能拨，常识
@post 名無しの乗客 ID:Fq1zXo6m|管理人……不是，那个宫下说得对
ritsu: 对。
ritsu: 所以，不看怀表。
@show miyashita[surprise] C
miyashita[surprise]: ……啊？
@hide
ritsu: 怀表能拨。可是有些东西，是谁也拨不动的。
ritsu: 水。雪。还有一根火柴。
@game ch1_g5
@bgm truth
ritsu: 整理一下。
ritsu: 九点零五分，社长提着一只装满水的小铁壶，从这间候车室走出去。我、刈谷先生、大泽先生、葵小姐都看见了。
ritsu: 那只壶在炉子上，冻成了实心的冰。零下十度、没有火的屋子，一壶水冻实，要一个半钟头以上。
ritsu: 小屋的屋顶上，积雪厚薄均匀。烟囱口堵着雪。二十二点以后再没下过雪——这些都是二十二点之前落的。只要炉子烧过哪怕一会儿，烟囱口的雪最先化。
ritsu: 炉子，从九点零五分到二十三点三十分，一次也没有点过。
ritsu: 还有坑底的曲柄。我和刈谷先生扫开雪，曲柄压在下面一层雪上，上面又盖着五六厘米的雪。
ritsu: 它被扔下去的时候，雪还在下。也就是说——凶手扔掉凶器，是在二十二点雪停之前。
@show kariya[normal] C
kariya: ……我在场。曲柄的上面，确实盖着一层雪。
@hide
ritsu: 一个蹲下来点火、刚划着第一根火柴的人。一根就灭了的火柴。冻实的水。没有融化过的烟囱口。雪下面的凶器。
ritsu: 这些东西，没有一样能被人「拨」。
ritsu: 社长是九点零五分进屋以后不久遇害的。——而那只怀表，停在二十一时十二分。
ritsu: 怀表没有被拨过。它说的，是真话。
@post 名無しの乗客 ID:Rz2pQd5k|21:12……
@post 名無しの乗客 ID:Mh6bUe0w|那录像拍了四十分钟的尸体？？
@post 名無しの乗客 ID:Yh8kRb3u|我吐了
> 把那一夜，按顺序排出来。
@game ch1_g6
@bgm truth
ritsu: 九点零五分，社长走进小屋。九点十二分，他在炉前被曲柄击中了后脑。
ritsu: 九点三十分前后，凶手把尸体摆在凳子上，把衣领挂上挂钩，把曲柄扔进坑里。九点三十五分之前，冒着大雪离开。雪在二十二点停之前，盖住了所有来回的脚印。
ritsu: 二十二点，雪停，彩灯亮起，定时开关启动。转车台带着一具尸体，转了四十分钟。
ritsu: 二十二点四十五分，大泽先生走到坑边，插上锁定销。窗里的社长「不理他」——因为社长那时候，已经死了一个半钟头。
@shout ritsu 大泽先生不是凶手！
ritsu: 晚上九点到九点五十分，大泽先生一直在这间候车室里，蹲在那只暖炉前添柴。
ritsu: 我坐在旁边的长椅上，刈谷先生坐在我身边，葵小姐在窗边。九点五十分，我们四个人一起上了二楼。之后，他在阳台上，一直到二十二点四十分。
@show aoi[surprise] C
aoi[surprise]: ……对！我、我作证！大泽先生一直在添柴，我还拍了暖炉的照片！
@hide
@show kariya[normal] C
kariya: ……是。我也一直看着。
@hide
@show osawa[surprise] C
osawa[surprise]: ……
: 大泽抬起头。他看着律，嘴唇动了一下，什么也没说出来。他慢慢地把膝盖上的站长帽拿起来，又戴回了头上。
@hide
@bgm trial
@post 名無しの乗客 ID:Cx4nVr8t|站长无罪？？？
@post 名無しの乗客 ID:Lb9gKm1q|侦探有一套啊
@post 名無しの乗客 ID:Ds0fEj4n|骗子侦探又开始了，等着看翻车
@post 名無しの乗客 ID:Wk7aHs2r|……那是谁
@post 名無しの乗客 ID:Jp3eTn9c|刚才贴地址的那个，删了吧
@show kiryu[normal] C
kiryu: ……那么。九点五分到九点三十五分。
kiryu: 那段时间，不在别人眼前的，是谁？
@hide
@show kariya[normal] C
: 刈谷翻开警察手账。
kariya: 昨晚我挨个问过了。九点到九点五十，一个人待着、没有人看见的——
kariya: 相马先生，说是在地下冷库。宫下先生，在自己房间。浜田小姐，在小卖部数钱，九点半回房。辻先生，在扇形车库里架三脚架。
@hide
@show hamada[shock] C
hamada[shock]: 我、我？我一步都没出过站！我一个老太婆，能抡得动那么重的铁棍子吗！
@hide
@show tsuji[shock] C
tsuji[shock]: 我、我在车库里！车库离转车台最近，可、可我一直在擦镜头……
@hide
@show miyashita[angry] C
miyashita[angry]: 我在房间里发帖！那段时间我在板上——
: 他说到一半，突然闭上了嘴。
miyashita[normal]: ……算了。我不想说我的 ID。
@hide
@post 名無しの乗客 ID:Nv2cLp7x|那个宫下不肯报 ID ｗｗ可疑
@post 名無しの乗客 ID:Gt5mWq8e|铁道宅离转车台最近
@show soma[smile] C
soma[smile]: 哈哈！七濑老弟，冷库里冻了半个钟头，原来还有这种好处！
soma: 我在冷库里跟黄油较劲，谁也没看见，那也没办法嘛！
@hide
> 四个人。谁都没有人证。
> 可是凶手，在那间小屋里，留下了一样东西。
> 一样，这座车站里只有一个人做得出来的东西。
@game ch1_g7
@shout ritsu 就是这个！
ritsu: 操纵台上，有一只小屋里的搪瓷杯。
ritsu: 杯子里的东西冻成了褐色的冰。焦糖，还有海盐的味道。
ritsu: 海盐热可可。
: 候车室里，所有人的目光，一下子都转向了一个人。
ritsu: 相马先生。昨天上午，您亲口对我说过：这是您师父的方子，全北海道只有您会做。
@show rin[sad] C
rin[sad]: ……
: 检票台后面，铃握着茶壶的手停住了。
@hide
@show soma[smile] C
soma[smile]: 哈哈哈！没错！海盐热可可，我做的！
soma: 可是七濑老弟，昨晚我煮了一大锅，端上阳台，一人一杯，管够！
soma[normal]: 谁都能舀一杯，送到小屋里去！
@hide
ritsu: 送到小屋里去——什么时候？
ritsu: 那杯可可，被喝过几口。液面低了两指，杯沿上有唇印。
ritsu: 可可送到的时候，社长还活着。而社长，是进屋不久、刚划着第一根火柴的时候遇害的。
ritsu: 小夜。昨晚给大家的那一大锅，是几点开始煮的？
@show sayo[normal] C
sayo: ……九点四十分。
sayo: 九点四十分，相马先生才开始煮那一锅。十点零五分，端上的阳台。
sayo[sad]: 在那之前……只有九点钟煮好的一小锅。相马先生把它装进了保温瓶，说「去地下冷库拿黄油」，从后门出去了。
@hide
ritsu: 社长九点十二分遇害的时候，那一大锅还不存在。
ritsu: 能送进小屋的可可，只有九点钟的那一瓶——相马先生自己提出去的那一瓶。
@post 名無しの乗客 ID:Rz2pQd5k|甜点师？？？
@post 名無しの乗客 ID:Yh8kRb3u|做蛋糕的大叔ｗｗ
@post 名無しの乗客 ID:Mh6bUe0w|五号车票：在仇人的厨房里继续揉面
@show soma[angry] C
soma[angry]: ……那又怎么样！
soma: 我是提着保温瓶出去了。我去冷库！冷库里冷，带着暖手！
soma: 我在冷库里待了半个钟头，出来的时候，就拿了一块黄油！
@hide
> 他的话里，有一句，有人亲眼看过反面。
@bgm debate
@game ch1_g8
@bgm truth
@shout ritsu 不对！
ritsu: 相马先生。冷库的门，不用钥匙，从外面打不开。
ritsu: 冷库的钥匙只有一把，挂在甜点工房的挂板上。您下冷库，都是先从挂板上取钥匙。
ritsu: 九点二十分，有人去过冷库。
ritsu: ……铃小姐。
@show rin[sad] C
rin[sad]: ……
: 铃站在检票台后面。她的脸色白得像她的厨师服。
rin[sad]: 我……
@hide
@show soma[normal] C
soma[normal]: ……铃。
: 相马的声音一下子低了下来。不是吼，是很低、很稳的声音。
soma[normal]: 照实说。没事的。
@hide
@show rin[sad] C
rin[sad]: ……九点二十分，我去冷库拿奶油。钥匙，挂在挂板上。
rin[sad]: 冷库的门，锁着。里面……没有人。
rin[sad]: 我拿了奶油，二十五分上来，把钥匙挂回去了……
: 她说完，把茶壶放在台上，两只手紧紧地攥着围裙。
@hide
@show sayo[normal] C
sayo: ……还有。九点三十五分，相马先生拿回来的那块黄油。
sayo[sad]: 我接过来的时候，一按，就是一个坑。
sayo: 地下冷库里的黄油是冻成石头的。那块，是工房冷藏柜里的——冷藏柜最上面一层，空了一块。
@hide
ritsu: 九点到九点三十五分，相马先生不在冷库里。
@show soma[normal] C
soma[normal]: ……
soma: ……我去外面透了透气。
soma[smile]: 工房里太热了。我在后门外面站了一会儿。这也犯法吗，七濑老弟？
@hide
> 透气。站了三十五分钟。
> 可是他回到工房以后，做的第一件事——
@game ch1_g9
@shout ritsu 就是这个！
ritsu: 九点四十五分，铃小姐去洗打蛋盆的时候，看见那只贴着「相马」胶布的保温瓶，已经洗得干干净净，倒扣在沥水架上了。
ritsu: 九点三十五分回来，九点四十分开始煮大锅。中间那五分钟，您做的事，是洗保温瓶。
ritsu: 我昨晚把它拿起来看过。瓶口还挂着水珠。可是瓶塞的螺纹缝里，留着一点褐色的东西。
ritsu: 焦糖和海盐。
ritsu: 和小屋操纵台上那只杯子里的东西，一模一样。
@post 名無しの乗客 ID:Gt5mWq8e|洗了！！！
@post 名無しの乗客 ID:Lb9gKm1q|这还用说吗
@post 名無しの乗客 ID:Cx4nVr8t|可是动机呢？甜点师为啥杀老板
@show soma[normal] C
soma[normal]: ……
: 相马没有再笑。他坐在长椅上，两只粗大的手搭在膝盖上，看着自己围裙上的面粉。
@hide
ritsu: 相马先生的车票，是五号。
ritsu: 「你知道师父的店是怎么没的，却在仇人的厨房里继续揉面。」
ritsu: 您的师父，是冰见周作先生——站前那家关了门的冰见洋果子店的店主。雾笛卷的方子，海盐热可可的方子，都是他的。
ritsu: 2001 年，那家店关了门。店里的设备、方子、招牌，被社长买了下来。
@show kiryu[dark] C
kiryu[dark]: ……冰见洋果子店。
: 桐生低声念了一句，把一支没点的烟，捏扁在指间。他没有说下去。
@hide
> 还有一件事，我没有说。
> 「冰见」——寄信给我的人，也姓冰见。
> 现在不是说这个的时候。
ritsu: 我把昨晚发生的事，从头说一遍。
ritsu: 如果哪里错了，请您告诉我，相马先生。
@game ch1_g10
@bgm truth
ritsu: 昨天晚上八点半，社长在这里宣布：仪式之前，他要一个人在小屋里调试，谁也别去烦他。
ritsu: 九点钟，相马先生煮好了一小锅海盐热可可，装进保温瓶。他对铃小姐和小夜说，去地下冷库拿黄油。出门之前，顺手从工房的冷藏柜里拿了一块黄油，揣进围裙。
ritsu: 他从后门出去，冒着大雪，三分钟就走到了调车场。他在暗处等着。九点零五分，社长提着水壶和手电，走进了小屋。
@flashback on
@bg cabin
@filter dark
@caption 12月20日 21:10 操纵小屋（推理）
: 小屋的灯亮着。社长刚把水壶放上炉子，蹲在炉前，划着了一根火柴。
: 门开了。相马提着保温瓶站在门口，满身是雪。「社长，天冷，暖暖身子。」
: 他把可可倒进墙边架子上的一只搪瓷杯里。社长接过去，喝了几口。火柴在他手里灭了。
: 相马从怀里掏出一封信，摔在操纵台上。
: 社长看完了。他冷笑了一声，说了什么。然后转过身去，蹲回炉子前面，要划第二根火柴。
: 他背对着门。
: 墙上的挂架上，挂着那把手摇曲柄。
@se crash
: 九点十二分。社长倒下去的时候，背心口袋里的怀表撞在操纵台的铁角上。
: 相马把他抱上凳子，让他背靠着后壁坐好，把大衣的毛领挂在后壁的挂钩上。右手放在操纵杆的握柄上，手肘支着台边。毛皮帽扶正。
: 定时开关已经设好了，社长自己设的。他没有碰。
: 电灯，他也没有关。小屋亮着灯，窗里坐着一个人——谁看了，都会以为社长还在调试。
: 九点半，他把曲柄扔进坑里，提起保温瓶，走进了雪里。
: 操纵台上那只喝过几口的杯子，他忘了。
@flashback off
@trial on
@bgm truth
ritsu: 九点三十五分，相马先生回到工房，拿着那块冷藏柜里的黄油说：「冷库里的黄油冻得太硬了。」然后洗掉了保温瓶，开始煮给大家的那一大锅。
ritsu: 大雪在二十二点停之前，盖住了社长的脚印，也盖住了凶手来回的脚印。
ritsu: 二十二点，雪停了。彩灯亮了。定时开关启动，转车台载着一具冻硬的尸体，转了四十分钟。
ritsu: 正脸，侧脸，背影。我们所有人都站在阳台上，喝着相马先生端上来的热可可，看着那个人影，说：「社长好认真。」
ritsu: 二十二点四十五分，大泽先生走到坑边，插上锁定销，喊了一声。没有人回答。
ritsu: 转盘转回来的——不是走进去的那个人。
@se heartbeat
: 律的话停了。
: 暖炉里的柴，噼啪地爆了一声。
@show kariya[normal] C
kariya: ……投票吧。
kariya: 按夜枭的规则。每人一张纸，写上你认为的凶手，投进检票台上的那只旧检票箱里。
@hide
@bgm judge
@game ch1_g11
@se gavel
: 刈谷和葵一张一张地打开纸条。刈谷念，葵在笔记本上记。
@show kariya[normal] C
kariya: 相马彻……十二票。
kariya: 大泽源藏……一票。
kariya: 相马彻。多数。
@hide
: 那一票是谁写的，没有人问。
@post 名無しの乗客 ID:Rz2pQd5k|甜点师！
@post 名無しの乗客 ID:Wk7aHs2r|……站长那一票是谁啊
@post 名無しの乗客 ID:Nv2cLp7x|反转了反转了
@goto ch1_confess

// ════════════════════════════════════════
//  自白
// ════════════════════════════════════════
# ch1_confess
@bgm sad
@show soma[normal] C
soma[normal]: ……哈。
: 相马笑了一声。很短，很轻，不像他。
soma[normal]: 七濑老弟。你说得一点都没错。
soma[normal]: 连黄油那一块都没错。……我做了一辈子点心，到头来，栽在一块黄油上。
@hide
: 他从厨师服的胸袋里掏出一只折了好几折的信封，放在面前的小桌上。信封上的地址是手写的。
@show soma[normal] C
soma[normal]: 一个月前寄到的。没有署名。
soma[normal]: 里面三样东西。
@hide
@letter 一、银行汇款单的复印件　2000 年 1 月　汇款人：鹤见征四郎　金额：五十万日元　附言：「证言谢礼」\n\n二、店铺设备・配方・招牌转让合同的复印件　2001 年 4 月　冰见洋果子店 → 鹤见征四郎　成交价：估价的五分之一\n\n三、一张便条（鹤见的笔迹）：「冰见那边再加一把火就倒了。」
@show soma[normal] C
soma[normal]: 汇款单上收钱的那个人，我不说名字。那个人……也是被他用钱买的。
: 小卖部的方向，浜田的脸一下子没有了血色。她把老花镜摘下来，又戴上，又摘下来。
soma[normal]: 2000 年，电视播了那期节目。师父的店门口，被人喷了漆。「杀人犯的店」。
soma[normal]: 每天夜里，电话响个不停。玻璃被砸了三次。
soma[sad]: 十一月，师父在烤炉前面倒下了。脑溢血。手里还攥着一卷没卷完的雾笛卷。
soma[sad]: 第二年春天，店关了。社长来了，说：「冰见的手艺不能断。」他把烤炉、模具、方子、招牌，全买了下来。请我来这里当主厨。
soma[sad]: 我给他鞠了一躬。……我还给他鞠了一躬。
@hide
@bgm lament
@show soma[normal] C
soma[normal]: 昨晚，我提着可可去小屋。我想听他亲口说一句。哪怕一句也好。
soma[normal]: 我把信摔在他面前。他看完了，笑了。
soma[angry]: 他说：「那种小店，倒了是迟早的事。我只是推了一把，省得它多受几年罪。」
soma[angry]: 然后他转过身去，蹲下来点他的火。像我根本不在那里一样。
soma[dark]: ……我回过神来的时候，曲柄已经在我手里了。
@hide
: 相马低下头，看着自己的两只手。那双手揉了二十年的面，手指粗大，指节上全是烫伤留下的旧疤。
@show soma[normal] C
soma[normal]: 他倒下去以后，我看见了操纵台上的定时开关。十点，两圈。他自己设的。
soma[normal]: 我想，要是他坐在那里，亮着灯，让所有人看着他转……大家就会以为，他十点以后还活着。
soma[normal]: 十点以后，我端着可可站在阳台上。所有人都看着我。
soma[sad]: 我没有想到大泽先生。没有想到他会照老习惯，一个人走过去插销。
: 他转过身，对着大泽，慢慢地、深深地低下了光头。
soma[sad]: 大泽先生。对不起。
soma[sad]: 刚才大家投您的时候……要是真的投了您，我会不会站起来——我不知道。
soma[sad]: 这是我最丢人的地方。
@hide
@show osawa[normal] C
osawa[normal]: ……
: 大泽看着他，很久。然后，他把站长帽摘了下来，放在膝盖上。
osawa[normal]: ……周作先生的雾笛卷。我每年圣诞节，都买一条，给和子。
osawa[sad]: 和子走了以后，我也每年买。买了，放在佛龛前面。
: 他没有再说下去。
@hide
@show soma[normal] C
soma[normal]: 师父的雾笛卷，我做了二十年。
soma[sad]: 每一卷，都是在那个人的厨房里做的。
@hide
: 相马抬起头。他的目光越过了律，越过了刈谷，落在检票台后面——那里站着一个系着白围裙的女孩。
: 他看了她一眼。
: 什么也没有说。
@hide
@show rin[sad] C
: 铃一直站在那里，一动也没有动。过了很久，她才轻轻地拿起茶壶，倒了一杯热茶，绕过检票台，端到相马面前。
rin[sad]: ……相马先生。茶。
soma[smile]: ……嗯。谢谢。
: 相马接过茶杯，两只大手捧着，喝了一口。
: 铃回到检票台后面。
@hide
: 铃把茶壶放回检票台上。
@se depart
: ——全站的喇叭里，响起了发车铃。
@se owl
@bgm owl
@filter dark
: 发车旋律的最后两小节。「叮——」
owl: 检票／正确。
owl: 感谢您／乘坐／雾笛线。
owl: 下一站——／二。
owl: 请／确认／时刻表。
@se chime
: 喇叭沉默了。
@filter none
> 时刻表。——到站那天晚上，候车室里那块被换掉了字牌的时刻表板。
> 第一行的转盘，已经转过了。下面是第二行。
@poem 第二班车，蜡烛灭，甜甜的蛋糕苦苦的心。
@post 名無しの乗客 ID:Gt5mWq8e|广播说正确！！！
@post 名無しの乗客 ID:Lb9gKm1q|第二班车……蛋糕？？
@post 名無しの乗客 ID:Mh6bUe0w|下一个是谁
@forum off
> 夜枭在听。
> 听着我们投票，听着相马先生说完——然后才开口。
> 「甜甜的蛋糕，苦苦的心」。……下一班车，已经在月台上了。
@trial off

// ════════════════════════════════════════
//  保线车
// ════════════════════════════════════════
@bg yard
@filter none
@weather snow
@bgm lament
@caption 12月21日 12:10 调车场·侧线
@se snowstep
: 又下起了小雪。
: 刈谷走在前面，手里拿着保线车的钥匙。大泽走在相马的身边。谁也没有绑他。相马自己走着，围裙还系在身上。
: 律、小夜和铃，跟在后面。
@bg maint_car
@filter cold
@caption 12:15 保线车
: 保线车的车厢里，铁炉已经生起了火。木头长凳，铁栅的窗。车顶的灯泡昏黄地亮着。
: 大泽往炉子里添了两块柴，又拿来一条毯子，叠好，放在长凳上。
@show osawa[normal] C
osawa[normal]: ……炉子，夜里要添两次柴。我会来添。
@hide
@show soma[smile] C
soma[smile]: 哈哈，站长亲自添柴，五星级待遇。
: 相马在长凳上坐下来，把围裙解下来，叠好，放在膝盖上。
: 刈谷站在门口，手搭在门上。
@hide
@show soma[normal] C
soma[normal]: 七濑老弟。
soma[normal]: 那封信上写的，每一样都是真的。
soma[normal]: 寄信的人……没有骗我。
ritsu: ……我知道。
@hide
: 刈谷要关门的时候，相马忽然抬起头。
@show soma[normal] C
soma[normal]: 铃。
@hide
@show rin[sad] C
rin[sad]: ……是。
@hide
@show soma[smile] C
soma[smile]: 黄油要提前一小时拿出来。别忘了。
@hide
@show rin[sad] C
rin[sad]: ……嗯。
: 铃点了点头。她想说什么，嘴唇动了好几次，最后只是又点了点头。
@hide
@se door
: 门关上了。刈谷转动钥匙，锁舌咔嗒一声落进锁扣。
: 铁栅的窗里，相马坐在长凳上，捧着那条叠好的围裙，看着炉子里的火。
@show osawa[normal] C
: 大泽站在保线车前，摘下站长帽，对着律，深深地鞠了一躬。
osawa[normal]: ……七濑先生。
osawa[normal]: 谢谢您。
@hide
@show sayo[normal] C
sayo[normal]: ……律君。
sayo[normal]: 相马先生刚才，看了铃一眼。
ritsu: 嗯。
sayo[think]: 他什么也没说。……好像，有什么话，是不能说的。
: 小夜的声音里，没有「～」。
@hide

// ════════════════════════════════════════
//  章末
// ════════════════════════════════════════
@bg waiting_room
@filter none
@weather none
@bgm calm
@caption 12月21日 13:00 候车室
: 候车室里只剩下几个人。葵抱着笔记本电脑坐在窗边，屏幕上的帖子还在一条一条地往上跳。
@forum on 【雾笛站】夜枭审判【実況】Part4
@post 名無しの乗客 ID:Cx4nVr8t|甜点师确定。散了散了
@post 名無しの乗客 ID:Yh8kRb3u|录像拍了四十分钟的尸体，这个我要做噩梦
@post 名無しの乗客 ID:Wk7aHs2r|早上说站长杀人的出来道歉
@post 名無しの乗客 ID:Fq1zXo6m|我又没说错，是录像骗人ｗ
@post 名無しの乗客 ID:Ds0fEj4n|骗子侦探……行吧，这回算他的
@post 名無しの乗客 ID:Nv2cLp7x|甜点师的师父，就是那个冰见洋果子店？2000年那期节目里那家？
@post 名無しの乗客 ID:Jp3eTn9c|推人站员的店ｗ绕了一圈又回来了
@post 名無しの乗客 ID:Rz2pQd5k|旧帖还在，地址照片都有
@show aoi[sad] C
aoi[sad]: ……
: 葵看着屏幕，手指搭在触摸板上，很久没有动。然后她把电脑合上了。
aoi[sad]: 律律。……我出去拍点雪。
@hide
@forum off
: 她抱着电脑走了。粉色的羽绒服，在玄关的门口停了一下，没有回头。
> 冰见洋果子店。推人站员的店。
> 寄信给我的人，署名「冰见朔」。
> 「1997 年 12 月 24 日，您父亲不是自杀。」
: 律把手伸进大衣内袋，摸到了那张明信片的硬角。
> 二十六日见。
> 父亲，你在那天晚上，到底等着什么。

@bg patisserie
@bgm musicbox
@caption 12月21日 14:00 甜点工房
: 甜点工房里，只有铃一个人。
: 她打开冷藏柜，取出两块黄油，剥掉蜡纸，放在大理石台的一角。离晚上用，还有很久。
: 然后她站在那里，看着那两块黄油，慢慢地，哼起了那段旋律。
: 八个小节。发车铃。
: 哼到第六小节的时候，声音断了。
: 她用手背擦了一下眼睛，把剩下的两小节哼完了。
: 门外的走廊里，小夜靠着墙站着，红围巾垂在胸前。她没有进去。

@bg turntable
@weather snow
@filter dusk
@bgm lament
@caption 12月21日 16:20 转车台
: 傍晚，律一个人去了转车台。
: 操纵小屋的门用一根绳子拴着，那是刈谷拴的。桥栏上的彩灯电线，在雪里垂着。
: 桥停在南北向。锁定销插得牢牢的。
: 律站在坑边，看着那间小屋。窗里是黑的。
> 第一班车，转盘转，转回来的不是来时的人。
> 夜枭知道。
> 夜枭知道相马先生会收到那封信，知道社长会一个人坐进小屋，知道转盘会转。
> 夜枭什么也没有做。它只是把真相，交给了一个人。
: 雪落在桥上，落在小屋的屋顶上，落在那根锁定销上。
: 一点声音也没有。
@fade out
@bgm stop
@weather none
@filter none
@goto ch1_interlude

// ════════════════════════════════════════
//  幕间「八百万板」二
// ════════════════════════════════════════
# ch1_interlude
@bg black
// （技术修正）引擎的黑场遮罩在标题卡之上，先在黑底上淡入，标题卡才看得见
@fade in
@wait 600
@title 八百万板|二
@bgm owl
@forum on 【雾笛站】夜枭审判【実況】Part3
: ——12 月 20 日深夜。检票的十个小时之前。
@post 名無しの乗客 12/20(火) 23:58 ID:k2Rf9aQe|现场的人说了，老板死在转车台的小屋里
@post 名無しの乗客 12/20(火) 23:58 ID:Tm6vXc0p|真死了？？不是节目？？
@post 名無しの乗客 12/20(火) 23:59 ID:Pz7wTn3c|博主十点多发的那张照片，老板坐在小屋里那张
@post 名無しの乗客 12/20(火) 23:59 ID:Ae3kQw9s|「社长好认真」ｗｗ那时候还活着啊
@post 名無しの乗客 12/21(水) 00:02 ID:Jx8bLe5r|活着，录像都拍了，四十分钟
@post 名無しの乗客 12/21(水) 00:03 ID:Uo1nGd7k|那之后谁去过小屋？
@post 名無しの乗客 12/21(水) 00:05 ID:Wc5hRm2t|门房。最后的站长。一个人去插什么销
: 帖子一页一页地翻。每一页，都有几十个人同时在打字。
@post 名無しの乗客 12/21(水) 00:09 ID:Bq9fTy4e|四号车票：「你改写了那一夜的站务日志」
@post 名無しの乗客 12/21(水) 00:10 ID:Lr2mNa8w|1997 年刑警被推下月台那件事的站长？
@post 名無しの乗客 12/21(水) 00:11 ID:Ke7sWp3x|掩盖杀人的站长，又杀了人
@post 名無しの乗客 12/21(水) 00:11 ID:Ae3kQw9s|标题党ｗ不过我信
@post 名無しの乗客 12/21(水) 00:14 ID:Hv0cUz6j|2000 年那个人肉帖还在，站长家地址也在
@post 名無しの乗客 12/21(水) 00:15 ID:Tm6vXc0p|别贴了
@post 名無しの乗客 12/21(水) 00:15 ID:Hv0cUz6j|又不是我写的，早就在那儿了ｗ
@post 名無しの乗客 12/21(水) 00:18 ID:Ny4gEo1b|当年站长家还发过删帖请求，被回了一句「去找你的律师吧」ｗ
@post 名無しの乗客 12/21(水) 00:19 ID:Pz7wTn3c|那句回复谁写的来着
@post 名無しの乗客 12/21(水) 00:19 ID:Wc5hRm2t|谁记得啊
: 一条帖子，被下面的几十条冲了上去，看不见了。
@post 名無しの乗客 12/21(水) 00:31 ID:Fe6tJr0m|说出真相的侦探在干嘛
@post 名無しの乗客 12/21(水) 00:32 ID:Ce1wPq7v|他爸就是死在那个车站的吧？那个月台
@post 名無しの乗客 12/21(水) 00:33 ID:Uo1nGd7k|父子两代雾笛站ｗｗｗ
@post 名無しの乗客 12/21(水) 00:33 ID:Xd3kVb8n|不好笑
@post 名無しの乗客 12/21(水) 00:35 ID:Ke7sWp3x|骗子侦探。六年前推翻自己推理那个
@post 名無しの乗客 12/21(水) 00:36 ID:Ce1wPq7v|自己的爹都能卖，什么做不出来ｗ
@post 名無しの乗客 12/21(水) 00:40 ID:Xd3kVb8n|你们是不是忘了，几个小时以前还有人活着
@post 名無しの乗客 12/21(水) 00:41 ID:Lr2mNa8w|圣人来了ｗ
@post 名無しの乗客 12/21(水) 00:41 ID:Jx8bLe5r|圣人也是看客
: 凌晨一点。帖子慢了下来。
@post 名無しの乗客 12/21(水) 01:12 ID:Gs8mYk2q|北海道东部今晚零下十一度
@post 名無しの乗客 12/21(水) 01:13 ID:Gs8mYk2q|那个小屋坐四十分钟不冷吗，老板穿得跟熊一样
@post 名無しの乗客 12/21(水) 01:14 ID:Ae3kQw9s|冷才一动不动啊ｗ
@post 名無しの乗客 12/21(水) 01:15 ID:Bq9fTy4e|老板一看就是怕冷的那种人
@post 名無しの乗客 12/21(水) 01:20 ID:Hv0cUz6j|管他冷不冷，十点检票，站长坐牢，散会
@post 名無しの乗客 12/21(水) 01:22 ID:Gs8mYk2q|……
@post 名無しの乗客 12/21(水) 01:46 ID:Ny4gEo1b|歌词想起来了没有
@post 名無しの乗客 12/21(水) 01:47 ID:Ny4gEo1b|「第一班车，转盘转，转回来的不是来时的人」
@post 名無しの乗客 12/21(水) 01:47 ID:Fe6tJr0m|卧槽，转盘＝转车台
@post 名無しの乗客 12/21(水) 01:48 ID:Tm6vXc0p|夜枭两天前就写好了？？
@post 名無しの乗客 12/21(水) 01:50 ID:Wc5hRm2t|第一班车。后面还有四班
@post 名無しの乗客 12/21(水) 01:51 ID:Ce1wPq7v|末班车是 24 号 23:40
@post 名無しの乗客 12/21(水) 01:51 ID:Xd3kVb8n|别数了
: 凌晨三点。还醒着的人，已经不多了。
@post 名無しの乗客 12/21(水) 03:08 ID:Rk5pDn9v|还有人吗
@post 名無しの乗客 12/21(水) 03:09 ID:Gs8mYk2q|有
@post 名無しの乗客 12/21(水) 03:10 ID:Rk5pDn9v|睡不着。一闭眼就是那个小屋转啊转
@post 名無しの乗客 12/21(水) 03:12 ID:Gs8mYk2q|我也是
@post 名無しの乗客 12/21(水) 03:30 ID:Uo1nGd7k|站长家附近有没有人去拍一下ｗ
@post 名無しの乗客 12/21(水) 03:31 ID:Rk5pDn9v|塌方了进不去
@post 名無しの乗客 12/21(水) 03:31 ID:Uo1nGd7k|港川那边呢
: 天快亮了。帖子里只剩下零零星星的几个人。
@post 名無しの乗客 12/21(水) 04:38 ID:Mz2eHq6c|早起组报到
@post 名無しの乗客 12/21(水) 04:40 ID:Mz2eHq6c|检票还有五个多小时
@post 名無しの乗客 12/21(水) 04:43 ID:Vy7nTk3a|料理板看到的ｗ「蛋白霜打发后总是消泡，怎么办？（北海道、冬天、海边）」ID:Fq8sT2nW 有人在这种时候问蛋白霜ｗ
@post 名無しの乗客 12/21(水) 04:44 ID:Mz2eHq6c|北海道、海边ｗｗ该不会是现场的人吧
@post 名無しの乗客 12/21(水) 04:44 ID:Vy7nTk3a|现场是酒店，有做点心的也正常
@post 名無しの乗客 12/21(水) 04:44 ID:Mz2eHq6c|这种时候还在烤蛋糕，心真大ｗ
: 帖子停了一下。
: 然后，跳出了一行红色的字。
@post 名無しの夜枭 12/21(水) 04:45 ID:Fq8sT2nW|各位／旅客。／十时／检票。／请／注意／脚下。
@wait 1200
: ……
@forum off
@fade out
@bgm stop
@bg black
@fade in
@chapterend

// ════════════════════════════════════════
//  BAD END「站长的敬礼」
// ════════════════════════════════════════
# ch1_be_salute
@bgm stop
> ……录像不会说谎。
> 几十万人看着它。我也看着它。二十二点四十分，那个人还坐在那里。
> 那么，二十二点四十二分以后，走上桥的那个人——
ritsu: ……刈谷先生说得对。
ritsu: 录像拍到了社长二十二点四十分还活着。之后走进小屋的，只有一个人。
: 大泽没有抬头。他只是把膝盖上的站长帽，往里挪了一点。
@post 名無しの乗客 ID:Yh8kRb3u|侦探认了ｗ
@post 名無しの乗客 ID:Ke7sWp3x|掩盖杀人的站长，又杀了人
@post 名無しの乗客 ID:Cx4nVr8t|投站长投站长
@se owl
owl: 各位／旅客。／请／投票。
@bgm lament
: 投票箱是检票台上的一只铁皮饼干罐。一个人一张纸条。
: 律在纸条上写下了一个名字。他的手没有抖。
: 刈谷数票的声音，不紧不慢。
: 「大泽。」「大泽。」「大泽。」……「大泽。」
: 只有一张纸条上，写着别的名字。刈谷看了一眼，把它折起来，没有念。
: 大泽，十二票。
@show soma[normal] C
: 相马坐在角落里，两只大手搭在膝盖上。他的嘴唇动了一下。
: 然后，他把头低了下去。
@hide
: 铃把茶壶放回检票台上。
@se depart
: ——全站的喇叭里，响起了发车铃。
@se owl
@filter dark
owl: 检票／错误。
owl: 非常／抱歉。／本次列车／的／乘客，／请／继续／乘车。
@se chime
@filter none
@post 名無しの乗客 ID:Lb9gKm1q|广播说错误？？？
@post 名無しの乗客 ID:Mh6bUe0w|错误？？？站长不是犯人？？
@forum off
@trial off

@bg maint_car
@filter cold
@weather snow
@caption 12月21日 12:20 保线车
: 规则就是规则。
: 刈谷打开保线车的门。大泽自己走了进去，没有人推他。
: 他在木头长凳上坐下，把站长帽端端正正地戴好，正了正帽檐。
: 然后，他站起来，面朝着门口的律，抬起右手，敬了一个礼。
: 最后的站长。白手套的指尖贴着帽檐，一丝不苟。
@show osawa[normal] C
osawa[normal]: ……七濑先生。
osawa[normal]: 请注意脚下。
@hide
@se door
: 门关上了。锁舌咔嗒一声落下。
: 律站在雪里。他没有回礼。他的手，抬不起来。

@bg black
@caption 12月22日 06:00
@forum on 【雾笛站】夜枭审判【実況】Part5
@post 名無しの乗客 ID:Rz2pQd5k|【贴出来了】四号车票・大泽源藏　照片・旧住址・1997年站务日志
@post 名無しの乗客 ID:Hv0cUz6j|掩盖杀人的站长，又杀了人
@post 名無しの乗客 ID:Jp3eTn9c|雾笛町那栋老房子还在，2000年就有人去拍过了
@post 名無しの乗客 ID:Uo1nGd7k|错了也贴？？夜枭说的是错误啊
@post 名無しの乗客 ID:Ke7sWp3x|错不错的，日志是他改的，这总没错吧ｗ
@post 名無しの乗客 ID:Xd3kVb8n|……那真正的犯人呢
@post 名無しの乗客 ID:Ds0fEj4n|骗子侦探。又一次
@forum off
@bg maint_car
@filter cold
: 保线车的铁栅窗里，炉子灭了。
: 没有人来添柴。
> 录像没有说谎。
> 说谎的，是看录像的我。
> 我看见一个人影转过去、转过来，就相信他活着。……我想要相信。
> 六年前，我也是这样。
@poem 第一班车，转盘转，转回来的不是来时的人。
@fade out
@bgm stop
@ending be_ch1
`
});
