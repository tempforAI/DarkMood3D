/* 第一章「白头巾」 —— 2008 年 9 月 20 日 ～ 21 日 */
DM.registerChapter({
  id: 'ch1',
  title: '第一章',
  name: '白头巾',
  next: 'ch2',
  start: 'ch1_start',

  evidence: {
    // ---------- 日常 ----------
    ch1_bigmouth: { name: '黑须的嘴', icon: 'testimony',
      desc: '黑须自己说的：「我这张嘴，死了都闭不上！」（9 月 19 日晚宴、20 日早餐各说了一次）。他从不让沉默超过三秒，有人叫他，回的永远是一长串话。城之内：「这个人连『嗯』都要说成一段演讲。」' },
    ch1_cane: { name: '黑须的拐杖', icon: 'cane',
      desc: '银头的黑檀木拐杖。黑须的右膝不好，拐杖从不离手：右手拄着，每走一步都要先把杖头点在地上，步子很小，一瘸一拐。他说：「离了它，我三步都走不了。」' },
    ch1_raincoat: { name: '黑须的黄色雨衣', icon: 'raincoat',
      desc: '一件鲜黄色的长雨衣，带兜帽。兜帽有两根系绳，黑须从来不系：「系上勒脖子，我这脖子粗。」兜帽总是被风吹得翻到脑后，系绳耷拉在胸前晃。' },
    ch1_redclay: { name: '谷里的土', icon: 'mud',
      desc: '监狱里的地面：中庭是灰色的砂石和砂泥，中间一条石板路；管理栋西侧去锅炉房是一条水泥路。只有刑场内墙外侧的后巷没有铺路面，是红土——雨一泡，一脚下去鞋帮上全是砖红色的泥，怎么也蹭不干净（律 9 月 20 日上午亲自走过）。' },
    ch1_lottery: { name: '抽签结果', icon: 'buttons',
      desc: '9 月 20 日 14:00，中央看守所。黑须从签箱里抽出三张：有坂骏、吉良美砂、圆城慈海——今晚 22:00「执行体验」按按钮的三个人。签箱里只放了客人的名字，员工（久住、蜂谷）不在其中。' },
    ch1_rehearsal: { name: '彩排的假人', icon: 'hood',
      desc: '9 月 20 日 15:30 的彩排。沙袋做的假人，身高约一米五五，穿着灰色的旧囚衣，头上套着白头巾。久住把绞索套在它脖子上，在天花板的铁环上重新打了结，把绳长调到「脚尖刚好碰到踏板」。地下室的白木棺空着，棺盖靠在墙上。搬出口的铁闩锈着，插得死死的。' },
    ch1_knot: { name: '刑务官结', icon: 'rope',
      desc: '久住（序章导览、20 日彩排各说过一次）：「这种结只有我们会打。打起来要绕三道、反穿一次，解开很难——打的人自己也要解半天。」蜂谷：「我学了三年都没学会。」' },
    ch1_plan: { name: '晚饭后的安排', icon: 'testimony',
      desc: '20:30，黑须在食堂宣布：「21:00 我和久住先去刑场布置，22:00 之前谁也别来——惊喜要留到最后！」20:40，他在食堂门口吩咐蜂谷：「九点半去把前室那盏灯修好。修好就走，别进执行室。」久住、律都在旁边听见。' },
    ch1_2100: { name: '21:00 的两个人', icon: 'testimony',
      desc: '21:00，从食堂的窗口看见：黑须和久住冒雨穿过中庭，走进刑场院门。黑须穿着黄色雨衣，兜帽翻在脑后，右手拄着拐杖，一瘸一拐，走得很慢；久住在旁边给他撑着伞。食堂里的人都看见了。' },
    ch1_kuzumi_alibi: { name: '久住的去向', icon: 'testimony',
      desc: '21:28 久住一个人回到食堂：「老板说要一个人待一会儿，跟『主角』说说话。等会儿他自己回所长室拿讲稿。22:00 我们再去叫他。」21:35：「发电机该加油了，我去锅炉房看一眼。」从厨房后门出去。21:46 从厨房回来：「发电机没问题。」' },

    // ---------- 搜查 ----------
    ch1_body: { name: '黑须的尸体', icon: 'body',
      desc: '刑场地下室，吊在从活板垂下的绳子上。灰色的旧囚衣——假人身上的那一套——套在衬衫和西裤外面，头上是白头巾。西装上衣不见了。皮鞋还穿在脚上。' },
    ch1_neck_marks: { name: '颈部的两道痕', icon: 'autopsy',
      desc: '江间：「两道。一道是水平的，绕颈一周，在颈后交叉，颜色深，有皮下出血——这是勒死他的那一道。另一道是绞索的，只在前侧，斜着往耳朵后面上行，发白，几乎没有出血。」「先被勒死，死后才被吊起来。踏板落下的时候，他早就死了。」' },
    ch1_livor: { name: '尸斑', icon: 'autopsy',
      desc: '江间 22:40 的判断：尸斑沉在两条小腿、脚背和十个指尖，已经连成了片，颜色很深，压上去几乎不褪。「死后他一直是直立、垂着的姿势。到这个程度……一般要一个小时以上。地下室冷，他又胖，我不想说得太死。」' },
    ch1_phone: { name: '黑须的手机', icon: 'phone',
      desc: '囚衣底下、西裤口袋里的银色翻盖手机。谷里没有信号。「未发送」文件夹里存着一条短信，保存时刻 21:11：「明天的记者会，按钮的照片要拍久住，让他穿旧制服站在按钮前面。标题就叫——」写到这里就断了。' },
    ch1_coffin: { name: '白木棺里的假人', icon: 'coffin',
      desc: '地下室墙边的白木棺，棺盖盖着。里面躺着那个沙袋假人——囚衣和白头巾被剥掉了，只剩麻布的身子。假人底下压着黑须的西装上衣，还有一截一米来长的旧绳，两头是刀割的新茬。' },
    ch1_ring_knot: { name: '铁环上的结', icon: 'noose',
      desc: '执行室天花板的铁环上，绳子打着刑务官结。结是新打的，勒得很紧。结下面约十七厘米的地方，绳子上留着一道旧的折痕和压扁的纤维——彩排时打结的位置。有人在彩排之后解开了结，把绳子收短，又重新打了一个同样的结。' },
    ch1_exit_bolt: { name: '搬出口的铁闩', icon: 'door',
      desc: '地下室后墙的搬出口。门从里面上闩——铁闩现在是拉开的，闩槽边落着新掉的锈渣。门外没有把手，从外面关上以后，没法再把闩插回去。下午彩排时，这根闩还锈死在闩槽里。' },
    ch1_alley_prints: { name: '后巷的脚印', icon: 'footprint',
      desc: '搬出口外的后巷，红土泥地上有脚印：从搬出口出来、往厨房后院去，也有从厨房后院回来的——来回好几趟，叠在一起，被雨泡得发胀，看不清鞋码和花纹。没有拐杖点地留下的小圆坑。' },
    ch1_kitchen_mud: { name: '厨房地上的红泥', icon: 'mud',
      desc: '厨房后门进来的水泥地上，有几块砖红色的泥印，一路往食堂那边的门去，越来越淡。有人用抹布擦过，没擦干净。厨房后门外是后院和柴堆，再往外就是后巷。' },
    ch1_kuzumi_shoes: { name: '久住的鞋', icon: 'shoe',
      desc: '久住的黑皮鞋擦得很亮，可是鞋帮和鞋底之间的缝里，嵌着一圈砖红色的土。久住：「大概是中庭的泥。」——他说 21:00 走中庭进刑场、21:28 走中庭回来、21:35 走水泥路去锅炉房。' },
    ch1_hachiya_word: { name: '蜂谷的证言', icon: 'testimony',
      desc: '蜂谷：「21:30 加完油，扛着梯子从中庭过去，三十八九分进的前室。刚搭好梯子，后头有人进来，黄雨衣、兜帽，拿着老板的拐杖。我说『老板？』，他『嗯』了一声，就进执行室了。」「里头走了几步，下楼梯，后来很远的地方『咣』地响了一声。我寻思老板下去看棺材了。」「21:58 修好，隔着门喊了一声，没人应，我就走了。」他的雨靴上只有砂石。' },
    ch1_onizuka_smoke: { name: '鬼塚的证言', icon: 'testimony',
      desc: '鬼塚：「21:20 我去锅炉房的屋檐下抽烟——这破地方就那儿准抽。蜂谷在里头加油，加完在板子上写日志，21:32 扛着梯子、拎着个灯座往刑场去了。我 21:33 回的食堂。」' },
    ch1_boiler_log: { name: '巡视日志', icon: 'logbook',
      desc: '锅炉房日志板上的记录纸。顶上一行印着「加油时刻表（经理 久住 定）：16:30／21:30／2:30」。「16:30 加油完毕・满箱 30L」「20:30 油位 1/5」「21:30 加油完毕・满箱 30L（蜂谷）」，下一条是「23:40 油位 约 1/2（蜂谷）」。21:30 到 23:40 之间没有任何记录，也没有别人的笔迹。' },
    ch1_photos: { name: '吉良的连拍', icon: 'camera',
      desc: '吉良的数码相机，21:38～21:42 隔着食堂的窗玻璃对着刑场上空连拍的六张（DSC_0412～0417），想拍「刑场上空的闪电」。其中几张拍到了走过中庭的黄雨衣。' },
    ch1_whereabouts: { name: '众人的去向', icon: 'testimony',
      desc: '小夜整理的：21:35～21:46，食堂里有律、小夜、雏、鬼塚（21:33 回来）、有坂、城之内、江间、吉良、御堂、柏木、圆城——十一个人，互相看得见。不在食堂的只有两个：久住（「锅炉房」）和蜂谷（前室）。' },
    ch1_speech: { name: '所长室的致辞稿', icon: 'note',
      desc: '所长室写字台上，压在烟灰缸底下的致辞稿，「执行体验 开幕致辞」，黑须的粗钢笔字写了满满三页。上午律来的时候它就压在那里，位置一点没变，烟灰缸里的烟灰也还是上午那一撮。' },
    ch1_hachiya_note: { name: '黑须给蜂谷的便条', icon: 'letter',
      desc: '蜂谷小屋的钉子上挂着的一张便条，黑须的字：「铁男：1994 年你在拘留所里干的事，我替你瞒着。酒店的活，你就别跟我提钱了。」蜂谷：「……那老东西每个月都要这么提一回。」' },
    ch1_kuzumi_letter: { name: '久住收到的「判决书」', icon: 'dossier',
      desc: '前台宿直室抽屉里的牛皮纸信封，八月寄到。一张打印的纸：「判决书　被告人　称呼番号宿直　主文：你按下了按钮。」附两份复印件：①2003 年 3 月、4 月，黑须写给法务省政务官的两封信：「为被害人家属计，恳请尽早执行。」②一份再审准备书（另列）。' },
    ch1_retrial_memo: { name: '2003 年的再审准备书', icon: 'dossier',
      desc: '「再审请求准备书（草案）2003 年 4 月」的复印件。新证据：锯木厂女工的证言摘要——「那晚九点，一树在厂里帮我修锯子。」证人的名字被黑笔涂掉了。预定提出日：2003 年 10 月 15 日。——鸣泷一树在那三周之前被执行。' }
  },

  explore: {
    ch1_day: {
      title: '9月20日·自由行动',
      mode: 'free',
      start: 'dining',
      places: ['dining', 'kitchen', 'front_desk', 'director_room', 'rotunda', 'cellblock', 'boiler_room', 'courtyard', 'back_alley', 'chapel', 'archive'],
      filter: 'none',
      weather: 'rain',
      spots: {
        dining: [
          { anchor: 'windows', label: '高窗', run: 'ch1_ds_window' },
          { anchor: 'radio', label: '旧收音机', run: 'ch1_ds_radio' },
          { anchor: 'slogan', label: '墙上的标语', run: 'ch1_ds_slogan' }
        ],
        kitchen: [
          { anchor: 'back_door', label: '后门', run: 'ch1_ds_backdoor' },
          { anchor: 'woodpile', label: '后院的柴堆', run: 'ch1_ds_woodpile' },
          { anchor: 'flour', label: '面粉袋', run: 'ch1_ds_flour' }
        ],
        front_desk: [
          { anchor: 'key_board', label: '钥匙板', run: 'ch1_ds_keys' },
          { anchor: 'chart', label: '墙上的告示', run: 'ch1_ds_notice' },
          { anchor: 'phone', label: '黑色电话', run: 'ch1_ds_phone' }
        ],
        director_room: [
          { anchor: 'poster', label: '宣传海报', run: 'ch1_ds_poster' },
          { anchor: 'desk', label: '写字台', run: 'ch1_ds_desk' },
          { anchor: 'portraits', label: '历任所长的照片', run: 'ch1_ds_portraits' }
        ],
        rotunda: [
          { anchor: 'clock', label: '杜鹃钟', run: 'ch1_ds_clock' },
          { anchor: 'chairs', label: '十四把椅子', run: 'ch1_ds_chairs' },
          { anchor: 'watch_platform', label: '看守台', run: 'ch1_ds_platform' }
        ],
        cellblock: [
          { anchor: 'shutter', label: '走廊尽头的百叶窗', run: 'ch1_ds_shutter' },
          { anchor: 'cells_left', label: '客房的铁门', run: 'ch1_ds_celldoor' }
        ],
        boiler_room: [
          { anchor: 'log_board', label: '日志板', run: 'ch1_ds_logboard' },
          { anchor: 'generator', label: '柴油发电机', run: 'ch1_ds_gen' },
          { anchor: 'ditch', label: '门外的屋檐', run: 'ch1_ds_eaves' }
        ],
        courtyard: [
          { anchor: 'path', label: '石板路', run: 'ch1_ds_path' },
          { anchor: 'gallows_gate', label: '刑场院门', run: 'ch1_ds_ggate' },
          { anchor: 'lightwell', label: '采光井的格栅', run: 'ch1_ds_lightwell' }
        ],
        back_alley: [
          { anchor: 'mud', label: '红土地', run: 'ch1_ds_mud' },
          { anchor: 'exit_door', label: '矮铁门', run: 'ch1_ds_exitout' },
          { anchor: 'woodpile', label: '巷子尽头', run: 'ch1_ds_alleyend' }
        ],
        chapel: [
          { anchor: 'altar', label: '佛坛', run: 'ch1_ds_altar' }
        ],
        archive: [
          { anchor: 'ledger', label: '执行记录簿', run: 'ch1_ds_ledger' }
        ]
      },
      people: {
        dining: [
          { char: 'kira', run: 'ch1_dt_kira', x: 130 },
          { char: 'kashiwagi', run: 'ch1_dt_kashiwagi', x: 360 }
        ],
        kitchen: [ { char: 'ema', run: 'ch1_dt_ema', x: 220 } ],
        front_desk: [ { char: 'kuzumi', run: 'ch1_dt_kuzumi', x: 240 } ],
        director_room: [ { char: 'kurosu', run: 'ch1_dt_kurosu', x: 260 } ],
        rotunda: [
          { char: 'hina', run: 'ch1_dt_hina', x: 380 },
          { char: 'mido', run: 'ch1_dt_mido', x: 130 }
        ],
        cellblock: [
          { char: 'arisaka', run: 'ch1_dt_arisaka', x: 200 },
          { char: 'sayo', run: 'ch1_dt_sayo', x: 330 }
        ],
        boiler_room: [
          { char: 'hachiya', run: 'ch1_dt_hachiya', x: 200 },
          { char: 'onizuka', run: 'ch1_dt_onizuka', x: 420 }
        ],
        chapel: [ { char: 'enjo', run: 'ch1_dt_enjo', x: 240 } ],
        archive: [ { char: 'jonouchi', run: 'ch1_dt_jonouchi', x: 330 } ]
      },
      done: {
        need: ['ch1_cane', 'ch1_raincoat', 'ch1_redclay', 'flag:ch1_d_arisaka', 'flag:ch1_d_logboard', 'flag:ch1_d_onizuka',
               'flag:ch1_d_window', 'flag:ch1_d_hina', 'flag:ch1_d_poster'],
        run: 'ch1_day_end',
        prompt: '食堂那边传来了碗碟的声音。午饭好了。回去吗？'
      }
    },

    ch1_inv: {
      title: '搜查开始',
      mode: 'investigate',
      start: 'gallows_basement',
      places: ['gallows_basement', 'execution_room', 'button_room', 'viewing_room', 'kyokai_room', 'back_alley', 'kitchen', 'dining', 'boiler_room', 'director_room', 'front_desk', 'courtyard'],
      filter: 'night',
      weather: 'storm',
      spots: {
        gallows_basement: [
          { anchor: 'rope', label: '黑须的尸体', run: 'ch1_i_body' },
          { anchor: 'coffin', label: '白木棺', run: 'ch1_i_coffin' },
          { anchor: 'bolt', label: '搬出口的铁闩', run: 'ch1_i_bolt' },
          { anchor: 'stairs', label: '十三级台阶', run: 'ch1_i_stairs' }
        ],
        execution_room: [
          { anchor: 'ring', label: '天花板的铁环', run: 'ch1_i_ring' },
          { anchor: 'trapdoor', label: '落下的踏板', run: 'ch1_i_trap' },
          { anchor: 'window', label: '立会室的玻璃', run: 'ch1_i_exwindow' }
        ],
        button_room: [
          { anchor: 'buttons', label: '三个按钮', run: 'ch1_i_buttons' },
          { anchor: 'window', label: '小窗', run: 'ch1_i_bwindow' }
        ],
        viewing_room: [
          { anchor: 'curtain', label: '帘子', run: 'ch1_i_vcurtain' }
        ],
        kyokai_room: [
          { anchor: 'curtain', label: '帘子后的前室', run: 'ch1_i_anteroom' },
          { anchor: 'entrance', label: '刑场的入口', run: 'ch1_i_kentrance' }
        ],
        back_alley: [
          { anchor: 'mud', label: '红土上的脚印', run: 'ch1_i_alley' },
          { anchor: 'exit_door', label: '搬出口（外侧）', run: 'ch1_i_exitout' },
          { anchor: 'sky', label: '高墙', run: 'ch1_i_awall' }
        ],
        kitchen: [
          { anchor: 'back_door', label: '后门内的地面', run: 'ch1_i_kbackdoor' },
          { anchor: 'woodpile', label: '后院的柴堆', run: 'ch1_i_kwood' }
        ],
        dining: [
          { anchor: 'windows', label: '高窗', run: 'ch1_i_dwindow' }
        ],
        boiler_room: [
          { anchor: 'log_board', label: '日志板', run: 'ch1_i_log' },
          { anchor: 'fuel_gauge', label: '油位表', run: 'ch1_i_gauge' },
          { anchor: 'tools', label: '隔壁的小屋', run: 'ch1_i_hut' }
        ],
        director_room: [
          { anchor: 'desk', label: '写字台', run: 'ch1_i_speech' },
          { anchor: 'poster', label: '宣传海报', run: 'ch1_i_poster' }
        ],
        front_desk: [
          { anchor: 'counter', label: '柜台后的宿直室', run: 'ch1_i_duty' },
          { anchor: 'key_board', label: '钥匙板', run: 'ch1_i_keys' }
        ],
        courtyard: [
          { anchor: 'path', label: '石板路', run: 'ch1_i_path' },
          { anchor: 'gallows_gate', label: '刑场院门', run: 'ch1_i_ggate' }
        ]
      },
      people: {
        gallows_basement: [ { char: 'ema', run: 'ch1_it_ema', x: 300 } ],
        button_room: [ { char: 'arisaka', run: 'ch1_it_arisaka', x: 380 } ],
        viewing_room: [ { char: 'enjo', run: 'ch1_it_enjo', x: 330 } ],
        kyokai_room: [ { char: 'hachiya', run: 'ch1_it_hachiya', x: 300 } ],
        kitchen: [ { char: 'sayo', run: 'ch1_it_sayo', x: 260 } ],
        dining: [
          { char: 'kira', run: 'ch1_it_kira', x: 110 },
          { char: 'kuzumi', run: 'ch1_it_kuzumi', x: 220 },
          { char: 'onizuka', run: 'ch1_it_onizuka', x: 330 },
          { char: 'kashiwagi', run: 'ch1_it_kashiwagi', x: 430 }
        ],
        director_room: [ { char: 'jonouchi', run: 'ch1_it_jonouchi', x: 120 } ],
        front_desk: [ { char: 'hina', run: 'ch1_it_hina', x: 400 } ]
      },
      done: {
        need: ['ch1_body', 'ch1_neck_marks', 'ch1_livor', 'ch1_phone', 'ch1_coffin', 'ch1_ring_knot', 'ch1_exit_bolt', 'ch1_alley_prints',
               'ch1_kitchen_mud', 'ch1_kuzumi_shoes', 'ch1_hachiya_word', 'ch1_onizuka_smoke', 'ch1_boiler_log', 'ch1_photos',
               'ch1_whereabouts', 'ch1_speech', 'ch1_hachiya_note', 'ch1_kuzumi_letter', 'ch1_retrial_memo', 'flag:ch1_i_raincoat_found'],
        run: 'ch1_inv_end',
        prompt: '雨声小了一点。九点三十三分开庭。结束搜查吗？'
      }
    }
  },

  games: {
    ch1_g1: {
      type: 'debate', title: '证言交锋',
      ammo: ['ch1_neck_marks', 'ch1_livor', 'ch1_lottery', 'ch1_hachiya_note', 'ch1_rehearsal'],
      lines: [
        { who: 'onizuka', expr: 'angry', text: '21:40，黑须{亲自}走进了刑场。之后前室里只有蜂谷一个人。' },
        { who: 'onizuka', expr: 'normal', text: '这家伙从背后勒住他——勒昏了，换上囚衣，套上头巾，吊在踏板上。' },
        { who: 'onizuka', expr: 'dark', text: '22:09，踏板一落，{死因就是绞首}。吊死的痕迹，谁都看得出来。' },
        { who: 'jonouchi', expr: 'normal', text: '也就是说，真正让他断气的，是按下按钮的那三位。' }
      ],
      answer: { line: 2, weak: 0, ammo: 'ch1_neck_marks' },
      hint: '江间老师在地下室看过他的脖子。那上面不止一道痕。哪一道是他活着的时候留下的？',
      wrong: '……不对。要攻击的是「他是怎么死的」。'
    },
    ch1_g2: {
      type: 'debate', title: '证言交锋',
      ammo: ['ch1_bigmouth', 'ch1_cane', 'ch1_plan', 'ch1_2100', 'ch1_lottery'],
      lines: [
        { who: 'hachiya', expr: 'surprise', text: '九点四十，后头有人进来——黄雨衣，兜帽，{手里拿着老板的拐杖}。' },
        { who: 'hachiya', expr: 'normal', text: '我叫了一声「老板？」，老板{像平常一样}应了我一声，就进执行室了。' },
        { who: 'kira', expr: 'angry', text: '我在食堂的窗口也{亲眼看见}了！黄雨衣，就是老板！' },
        { who: 'onizuka', expr: 'angry', text: '那以后，执行室里只有老板，和{这家伙}。' }
      ],
      answer: { line: 1, weak: 0, ammo: 'ch1_bigmouth' },
      hint: '蜂谷先生说「老板？」，对方回了什么？黑须先生是一个怎样回话的人？',
      wrong: '……不对。问题不在他拿着什么，在他「说了什么」。'
    },
    ch1_g3: {
      type: 'frames', title: '照片逐张', src: '吉良的数码相机',
      prompt: '21:38～21:42，隔着食堂的窗玻璃连拍的六张。走过中庭的黄雨衣——有没有哪一张，说明他不是黑须先生？',
      frames: [
        { tc: '21:38:05', ch: 'DSC_0412', bg: 'courtyard', dark: true,
          text: '镜头隔着窗玻璃对着中庭。雨线斜着划过画面。远处刑场的院门开着一条缝，缝里有一点手电的光，晃了一下。玻璃上映着食堂吊灯的影子。' },
        { tc: '21:39:02', ch: 'DSC_0413', bg: 'courtyard', dark: true,
          text: '院门已经合上了。中庭里空无一人，石板路上积着水，反着食堂窗口的灯光。画面右下角糊着一块肉色——吉良自己的手指。' },
        { tc: '21:40:12', ch: 'DSC_0414', bg: 'courtyard', dark: true,
          text: '画面左边，管理栋的墙角走出来一个黄色的人影。黄雨衣，兜帽拉得低低的，看不见脸，身子往前倾着，顶着雨。' },
        { tc: '21:40:31', ch: 'DSC_0415', bg: 'courtyard',
          text: '闪电正落在刑场上空，中庭白得像白天。黄雨衣走在石板路正中：兜帽的系绳在下巴底下勒得紧紧的；右手握着拐杖的中段，拐杖横在身侧，杖头离地；左脚正跨出去，一步跨过了两块石板。' },
        { tc: '21:41:08', ch: 'DSC_0416', bg: 'courtyard', dark: true,
          text: '黄雨衣站在刑场的院门前，背对镜头，正推开门。兜帽和肩膀上的雨水反着一点光。看不清手里拿着什么。' },
        { tc: '21:41:56', ch: 'DSC_0417', bg: 'courtyard', dark: true,
          text: '黄色的人影不见了。院门关着。石板路上的积水还在一圈一圈地荡开。' }
      ],
      answer: 3,
      hint: '黑须先生的右膝不好。21:00 大家从窗口看见他走过中庭的时候，他是怎么走路的？',
      wrong: '……这一张说明不了什么。去看那个人「怎么走路」。'
    },
    ch1_g4: {
      type: 'logic', title: '推理回廊',
      questions: [
        { q: '江间老师 22:40 验尸时，尸斑沉在两条小腿、脚背和指尖。说明他死后一直是——', opts: ['平躺着的', '直立、垂挂着的', '趴着的'], a: 1 },
        { q: '尸斑连成了片、压上去几乎不褪。到这个程度，一般要多久？', opts: ['十几分钟', '一个小时以上', '整整一天'], a: 1 },
        { q: '那么从 22:40 往前推，黑须先生是在什么时候之前死的？', opts: ['22:09 踏板落下之前', '21:40 之前', '19:00 晚饭之前'], a: 1 },
        { q: '他手机里那条没发出去的短信，保存在什么时刻？', opts: ['21:11', '21:40', '21:58'], a: 0 },
        { q: '久住先生说，老板 21:28 以后要回所长室拿讲稿。可所长室的致辞稿原样压在烟灰缸底下。这说明——', opts: ['老板拿了又放了回去', '老板根本没有离开过刑场', '致辞稿不是老板写的'], a: 1 },
        { q: '把这些放在一起：黑须先生死在——', opts: ['21:40 以后的执行室里', '21:11 到 21:40 之间的刑场里，他一步也没有离开过', '22:09 的踏板上'], a: 1 }
      ],
      hint: '不要从「21:40 他还活着」出发。从那些不会说谎的东西出发：尸斑、手机、没有被拿走的讲稿。',
      wrong: '……不对。把「21:40 的黄雨衣」先放下，只看尸体本身告诉我们的。'
    },
    ch1_g5: {
      type: 'pick',
      prompt: '21:40，穿着黄色雨衣、横握着拐杖走过中庭的人是——',
      options: ['hachiya', 'kuzumi', 'onizuka', 'kashiwagi', 'kira'],
      answer: 'kuzumi',
      hint: '那个人走过中庭的时候，蜂谷先生已经在院门里面了（第一张照片、鬼塚先生的证言）。21:35～21:46，不在食堂的人还有谁？',
      wrong: '……这个人那时在食堂里，十一个人都看着。'
    },
    ch1_g6: {
      type: 'compare', title: '调书对照',
      prompt: '久住先生说，21:35～21:46 他在锅炉房。把锅炉房的日志和他的证言对照着读——右边哪一处，与日志对不上？',
      left: { title: '巡视日志（锅炉房，9 月 20 日）', lines: [
        '加油时刻表（经理 久住 定）：16:30／21:30／2:30',
        '16:30　加油完毕・满箱 30L　雨量 31mm　（蜂谷）',
        '20:30　油位 1/5　雨量 28mm　（蜂谷）',
        '21:30　加油完毕・满箱 30L　雨量 27mm　（蜂谷）',
        '23:40　油位 约 1/2　（蜂谷）'
      ] },
      right: { title: '久住宪治的证言（9 月 21 日）', lines: [
        '21:35，我想起{发电机该加油了}，从厨房后门出去。',
        '沿管理栋西侧的{水泥路}走到锅炉房。',
        '看了一眼{油位表}，指针在满格附近，没有问题。',
        '锅炉房里{没有人}。我在那里待了将近十分钟。',
        '21:46，我回到食堂，说「发电机没问题」。'
      ] },
      answer: { line: 0, weak: 0 },
      hint: '加油的时刻是谁定的？21:30，锅炉房里发生了什么？',
      wrong: '……这一句和日志并不矛盾。找他「为什么要去」的那一句。'
    },
    ch1_g7: {
      type: 'rebuttal', who: 'kuzumi',
      blades: ['地下室还有一扇搬出口', '前室的灯 21:58 才修好', '踏板 22:09 才落下'],
      lines: [
        { expr: 'normal', text: '七濑先生。就算 21:40 那个人不是老板，那也{不是我}。' },
        { expr: 'normal', text: '刑场的院门，21:40 以后再没有人出来过。蜂谷一直站在前室的梯子上。' },
        { expr: 'think', text: '走进执行室的人，{不经过前室，怎么出得来}？' }
      ],
      answer: { line: 2, weak: 0, blade: 0 },
      hint: '执行室旁边有十三级台阶。下面的地下室，后墙上有什么？下午彩排时它是什么样子，搜查时又是什么样子？',
      wrong: '……刀刃偏了。他说「出不来」——真的只有一条路吗？'
    },
    ch1_g8: {
      type: 'present',
      prompt: '从搬出口出去、沿后巷走回厨房后院的人，身上一定留下了痕迹。那个痕迹是——',
      answer: 'ch1_kuzumi_shoes',
      hint: '后巷的地面和监狱里别的地方都不一样。昨天上午你自己走过。谁的鞋上，带着那种颜色？'
    },
    ch1_g9: {
      type: 'debate', title: '证言交锋',
      ammo: ['ch1_ring_knot', 'ch1_knot', 'ch1_rehearsal', 'ch1_coffin', 'ch1_exit_bolt'],
      lines: [
        { who: 'kuzumi', expr: 'normal', text: '绞索的结，{下午彩排时}就是我在铁环上打的。夜里谁也没有动过。' },
        { who: 'jonouchi', expr: 'smile', text: '绳结这种东西，{看过一次就学得会}。' },
        { who: 'onizuka', expr: 'angry', text: '蜂谷是修发电机的，手巧得很，{什么结不会打}？' }
      ],
      answer: { line: 0, weak: 0, ammo: 'ch1_ring_knot' },
      hint: '假人一米五五，黑须先生一米七二。脚尖都「刚好碰到踏板」。铁环上那根绳子，还是下午的长度吗？',
      wrong: '……不对。先确认：铁环上的那个结，到底是什么时候打的？'
    },
    ch1_g10: {
      type: 'present',
      prompt: '刑务官结——只有刑务官会打的那种结。昨晚，它还出现在另一件东西上：',
      answer: 'ch1_raincoat',
      hint: '黑须先生从来不系的，是什么？柴堆底下找到它的时候，那里是什么样子？'
    },
    ch1_g11: {
      type: 'sequence', title: '时刻表推理',
      prompt: '把 9 月 20 日夜里，刑场内外发生的事按先后排好。',
      items: [
        { t: '21:00', text: '黑须与久住冒雨走进刑场院门' },
        { t: '21:12 前后', text: '黑须在执行室里被人从背后勒死' },
        { t: '21:25 前后', text: '尸体换上囚衣、套上白头巾，吊在踏板上；假人进了白木棺' },
        { t: '21:28', text: '久住回到食堂：「老板要一个人待一会儿」' },
        { t: '21:35', text: '久住说去锅炉房，从厨房后门出去' },
        { t: '21:40', text: '黄雨衣横握着拐杖走过中庭，对蜂谷「嗯」了一声' },
        { t: '21:46', text: '从搬出口、后巷绕回来，久住进食堂：「发电机没问题」' },
        { t: '22:09', text: '三人按下按钮，踏板落下' }
      ],
      hint: '先把「死」放在最前面。尸斑说他 21:40 之前就死了；手机说 21:11 他还活着。'
    },
    ch1_g12: {
      type: 'vote',
      prompt: '被告人是——请写下称呼番号。',
      options: ['hachiya', 'kuzumi', 'onizuka', 'kira', 'hina'],
      answer: 'kuzumi'
    }
  },

  script: String.raw`
# ch1_start
@bg black
@bgm stop
@weather none
@filter none
@title 第一章|白头巾
@wait 400
@bg dining
@weather rain
@bgm rainy
@caption 9月20日 07:30 管理栋·食堂
: 雨一夜没停。高窗外的天是铅灰色的，雨点横着打在玻璃上，像有人一把一把地往上扔沙子。
: 长桌上摆着江间做的早饭：味噌汤、烤鱼、腌萝卜，和一大锅白粥。热气往上冒，没有人动筷子。
: 每个人的盘子旁边，都放着那张硬纸卡片。昨晚枕头下的东西，谁也没有扔掉。
@show sayo[smile] C
sayo[smile]: 律君，早～
sayo[normal]: 江间老师煮的粥，米和水的比例是一比七，她说是「最适合消化的比例」。
sayo[smile]: 我往里面放了三勺砂糖。
ritsu: ……江间老师看见了吗？
sayo[think]: 看见了。她什么都没说，在本子上记了一笔。
@hide
: 长桌的上座传来一阵大笑。笑声在旧职员食堂的拱顶下面撞来撞去。
@show kurosu[smile] C
kurosu[smile]: 哈哈哈！各位，各位！一大早的，别都哭丧着脸嘛！
kurosu[smile]: 广播、电话线、枕头底下的小卡片——我在县议会、在国会混了三十年，这种把戏见得多了！
kurosu[normal]: 依我看，就是哪位记者小姐给自己的周刊弄的噱头。对不对，吉良小姐？
@hide
@show kira[angry] C
kira[angry]: 黑须先生！我要是有那本事，早就去写小说了！
kira[normal]: 再说了，我的卡片上写的是「你给一个活人起了一个鬼的名字」——谁会给自己写这种东西啊。
@hide
@show kurosu[smile] C
kurosu[smile]: 哈哈！那就当是开业前的余兴节目！隧道塌了？台风一过，县里的挖掘机一天就通！
kurosu[smile]: 所以——今晚十点，「执行体验」，照常举行！下午两点抽签，三点半彩排！
kurosu[normal]: 老实说，这比我花钱请的任何广告都好。「台风夜，被困在监狱里的十四个人」——明天的报纸就这么写！
@hide
@show jonouchi[normal] C
jonouchi[normal]: 黑须先生，您一个人说话的时间，已经超过在座其余十三个人的总和了。
@hide
@show kurosu[smile] C
kurosu[smile]: 城之内律师，您说对了！我这张嘴啊，死了都闭不上！
kurosu[smile]: 当年在县议会，我一个人讲了四个钟头，议长都睡着了，我还在讲！哈哈哈！
@hide
@get ch1_bigmouth
: 鬼塚坐在长桌最末，一口没吃。他手指间夹着一支没点的烟，眼睛一直盯着桌子对面的雏。
@show onizuka[angry] C
onizuka[angry]: 噱头？我看不是记者。
onizuka[normal]: 「本庭」「主文」「称呼番号」——写这种东西的人，懂审判，也懂监狱。
onizuka[dark]: 还有一个人，最有理由恨这里的每一个人。……对吧，鸣泷小姐。
@hide
@show hina[normal] C
hina[normal]: ……鬼塚先生。
hina[normal]: 哥哥在您面前坐了二十三天。您那时候，也是这样看着他的吗？
@hide
: 鬼塚的嘴角抽了一下。他把烟塞回耳朵后面，站起来出去了。
: 食堂门口，久住像一根柱子一样站着，双手垂在身侧，戴着白手套。等鬼塚走过去，他才微微欠了欠身。
@show kuzumi[normal] C
kuzumi[normal]: 各位。本日酒店照常营业。
kuzumi[normal]: 管理栋、中央看守所、一舍至三舍、浴场、锅炉房、教诲堂，均可自由出入。刑场院门在彩排之前上锁。
kuzumi[normal]: 室内禁止吸烟。吸烟请到锅炉房门外的屋檐下。以上。
@hide
@show hachiya[smile] C
hachiya[smile]: 发电机一夜没毛病！柴油还够烧一个礼拜，各位放一百个心！
hachiya[normal]: ……大侦探，你那碗粥还吃不吃？不吃给我。
@hide
> 十四个人。十四张卡片。
> 昨晚我对着广播说：只要在审判中证明了真凶，谁的「判决书」都不许寄出去。杜鹃回答：「可以。」
> 可是「审判」要开庭，得先有人「被执行」。
> ……白天。在什么都还没有发生的时候，先把这座监狱看清楚。
@explore ch1_day

// ════════════════════════════════════════
//  日常·调查点
// ════════════════════════════════════════
# ch1_ds_window
@set ch1_d_window
: 食堂的高窗正对着中庭。雨幕后面，一条石板路穿过灰色的砂石地，一直通到对面红砖内墙上的铁门——刑场的院门。
: 律目测了一下：从这扇窗到院门，八十米上下。中庭里没有遮挡，谁走过那条石板路，从这里都看得见。
> 晚上就不一定了。这么大的雨，只有闪电的时候才看得清。
@return

# ch1_ds_radio
: 一台木壳的旧收音机。律拧开旋钮，沙沙的杂音里，断断续续地传来一个女播音员的声音：
: 「……台风十三号……移动缓慢……今明两天……中部山区……」后面的话被雨声吞掉了。
@return

# ch1_ds_slogan
: 墙上褪了色的标语：「三餐定时　按时就寝」。字是用油漆直接刷在砖墙上的，下面又被人用粉笔添了一行小字：「出狱定时」。
> 不知道是哪一年的哪个看守，开了这个玩笑。
@return

# ch1_ds_backdoor
: 厨房的后门，门上嵌着一块小玻璃。推开门是一个小小的后院，地上铺着碎砖，靠墙码着一大堆劈好的柴。
: 后院的另一头没有门，一条窄巷贴着内墙往东北方向伸过去——那是刑场后面的巷子。
@return

# ch1_ds_woodpile
: 柴堆码得很整齐，上面盖着一块发黑的油布，压着几块砖。油布底下和柴堆之间留着一道缝，黑黢黢的。
: 蜂谷说，锅炉用煤油和柴油，这些柴是厨房大灶烧的。
@return

# ch1_ds_flour
: 墙角堆着几袋二十五公斤的面粉。一袋已经开了口，用晾衣夹夹着。
@show ema[normal] C
ema[normal]: 一周的量。按十四个人、每人每天一百五十克算的。
ema[think]: ……现在可以按十三个人算了吗？抱歉，我只是习惯性地在算数。
@hide
@return

# ch1_ds_keys
: 前台后墙的大钥匙板。一排排铜钥匙挂在钩子上，每个钩子下面有一块小牌子：一舍一号、一舍二号……每间客房两把，一把在这里，一把在客人手里。
: 最下面一排单独挂着几把大钥匙：「刑场院门」的钩子是空的。
@show kuzumi[normal] C
kuzumi[normal]: 刑场院门的钥匙一共三把。我一把，老板一把，蜂谷有一把备用。
kuzumi[normal]: 按规定，刑场的钥匙不挂在板上。
@hide
@return

# ch1_ds_notice
: 钥匙板旁边贴着一张打印的告示，标题是「杜鹃的规则」。昨晚广播之后，不知道是谁贴上去的。
: 第二条：「每有一人『被执行』，全体到中央看守所开庭：审理、评议、表决。」
: 第四条下面，有人用红笔重重地划了一道线。
> 判决错误：被判有罪者的「判决书」——真名、照片、罪状——将寄往全国的报社与电视台。
@return

# ch1_ds_phone
: 柜台上的黑色老式电话。律拿起听筒，里面什么声音也没有，连「嘟」都没有。
: 昨晚 20:50，黑须在这里打完了最后一通外线电话。之后，门卫室外接线箱里的线就被剪断了。
@return

# ch1_ds_poster
@set ch1_d_poster
: 所长室的墙上新挂了一张大海报。黑底，正中印着三个并排的按钮，红字写着：
: 「执行体验——那一刻，由你按下。」
: 下面一行小字：「由当年执行任务的刑务官亲自示范」。
: 印刷厂的样张上，「刑务官」三个字旁边，被人用钢笔加了一行：「（久住，本酒店经理）」。
> 本人的名字。印在要发给全国媒体的海报上。
@return

# ch1_ds_desk
: 厚重的写字台。烟灰缸底下压着三页稿纸，粗钢笔字写着「执行体验 开幕致辞」。
: 「各位，死刑是什么？是正义的最后一道工序！今天，我们把这道工序，交到每一位国民的手里——」
: 烟灰缸里有一撮雪茄灰。
@return

# ch1_ds_portraits
: 历任所长的黑白照片排成一排，从明治末年的大胡子一直排到 2004 年停用前的最后一任。
: 最后一个相框是新的，里面是黑须自己——穿着西装，拄着拐杖，在监狱正门前大笑。
@return

# ch1_ds_clock
@if ch1_d_hina -> ch1_ds_clock2
: 柱子上的杜鹃钟。胡桃木的小屋，屋檐下一扇小门，钟摆上刻着一朵小小的雏菊。
: 分针比律的手表慢了将近四分钟。
@return

# ch1_ds_clock2
: 杜鹃钟的分针刚被拨正，和律的手表一分不差。钟摆在雏菊下面左右地晃。
@return

# ch1_ds_chairs
: 看守台周围，十四把椅子还围成昨晚的那个圆圈。每张椅背上贴着一张纸条：一舍一号、一舍二号……还有三张写的不是号码，是「所长室」「宿直」「锅炉」。
> 杜鹃给不住牢房的三个人，也编了号。
@return

# ch1_ds_platform
: 中央的看守台。站在木栏后面转一圈，五个方向的铁栅门一字排开，每一条走廊都能一眼望到底。
: 值班桌的钩子上挂着一根旧警棍，皮带缠的握柄磨得发亮。
@return

# ch1_ds_shutter
: 一舍走廊尽头的高窗。窗外装着木百叶窗，风一大，百叶就咔嗒咔嗒地响。
: 窗框上有一个铁插销，插得好好的。
@return

# ch1_ds_celldoor
: 客房的铁门。门上有窥视孔和送饭口，里侧新装了一根黄铜门闩，从里面闩上，外面就打不开。
: 门牌上的番号是用油漆写的：一舍一号。律的房间。
@return

# ch1_ds_logboard
@set ch1_d_logboard
: 锅炉房墙上的日志板，夹着一叠记录纸。每小时一行：时刻、雨量、油位、记录人。
: 板子顶上贴着一张打印的纸：「发电机加油时刻表（经理 久住 定）：16:30／21:30／2:30　满箱 30L」。
@show hachiya[normal] C
hachiya[normal]: 那是经理定的。一小时烧六升，满箱三十升，五个钟头一加。
hachiya[smile]: 经理那人，连加油都要排时刻表。跟在牢里一模一样，几点起、几点放风、几点吃饭。
@hide
@return

# ch1_ds_gen
: 柴油发电机轰轰地响着，震得脚底发麻。油箱侧面的油位表，指针在一半往下一点。
@return

# ch1_ds_eaves
: 锅炉房门外有一截宽宽的屋檐，地上扔着几个烟头。这是整座监狱唯一准抽烟的地方。
: 从屋檐下往外看，水泥路沿着管理栋西墙通向中庭。
@return

# ch1_ds_path
: 中庭的石板路。两边是灰色的砂石地，雨水在上面冲出一道道浅沟，鞋底沾上的都是灰扑扑的砂泥。
@return

# ch1_ds_ggate
: 刑场的院门。红砖内墙上一扇厚铁门，门上挂着一把大锁。
: 门后面就是那座小院：教诲室、前室、执行室……一年前还在用的刑场。
@return

# ch1_ds_lightwell
: 中庭角落里有一块铁格栅，比地面低一截，格栅上蒙着一张落叶网。底下黑洞洞的，听得见水声。
> 五舍半地下的采光井。序章导览的时候，久住先生说到这里，没有说下去。
@return

# ch1_ds_mud
@get ch1_redclay
: 律从厨房后院拐进了后巷。
: 一脚下去，鞋就陷进了泥里。不是中庭那种灰色的砂泥——是红的，砖一样的红，黏得像糨糊。
: 他退回后院，在碎砖上蹭了半天。鞋帮上那一圈红，怎么也蹭不掉。
> 中庭是砂石，去锅炉房是水泥路。整座监狱，只有这条巷子是红土。
@return

# ch1_ds_exitout
: 巷子中间，内墙上嵌着一扇矮矮的铁门，比人还矮一头。门上锈迹斑斑，外侧没有把手，也没有锁孔。
> 刑场地下室的搬出口。从里面上闩，一年开不了一次。
@return

# ch1_ds_alleyend
: 后巷从搬出口一直通到厨房后院的柴堆，六十米上下，两边是五米高的红砖墙，头顶只剩一线天。
: 雨从那一线天里直直地落下来。
@return

# ch1_ds_altar
: 教诲堂的佛坛。金色的佛龛，两瓶供花，一卷经。佛坛下面有几个抽屉。
: 长椅上落着薄薄的灰。只有最前排的一张，被人擦得干干净净。
@return

# ch1_ds_ledger
: 资料室长桌上摊开的执行记录簿。皮面，翻到最后写过字的一页：
: 「平成十五年九月二十四日　九时三十三分　执行　称呼番号……」名字被印成了黑块。
: 下面一栏「执行担当」，三个名字。第一个是「久住宪治」。
@return

// ════════════════════════════════════════
//  日常·人物
// ════════════════════════════════════════
# ch1_dt_kira
@if ch1_d_kira -> ch1_dt_kira2
@set ch1_d_kira
@show kira[smile] C
kira[smile]: 侦探先生！来来来，你看这个——
: 吉良把一本胖得合不上的剪报本摊在桌上，又举起脖子上挂着的数码相机。
kira[normal]: 新买的，八百万像素，有连拍。一秒三张，按住不放能一直拍。
kira[smile]: 今晚要是打雷，我就对着刑场的天拍。「刑场上空的闪电」——封面！
kira[think]: ……我知道你想说什么。人家在里面「执行」，我在外面拍封面。
kira[normal]: 十四年前我也是这么干的。「盂兰盆之鬼」——那几个字，是我起的。
@hide
@return

# ch1_dt_kira2
@show kira[normal] C
kira[normal]: 下午要抽签吧？千万别抽到我。……抽到了也好，那就是一手资料了。
@hide
@return

# ch1_dt_kashiwagi
@if ch1_d_kashi -> ch1_dt_kashiwagi2
@set ch1_d_kashi
@show kashiwagi[normal] C
: 柏木坐在长桌的一角，面前一杯冷掉的茶。他身上有一股淡淡的酒味，早上七点半就有了。
kashiwagi[normal]: 七濑先生。……您昨晚提的那个「约定」，很漂亮。
kashiwagi[smile]: 我年轻的时候，也在法庭上说过很漂亮的话。后来就不说了。
kashiwagi[sad]: 说漂亮话，是要付钱的。国选律师，一个案子拿几万日元。
@hide
@return

# ch1_dt_kashiwagi2
@show kashiwagi[normal] C
kashiwagi[normal]: 执行体验？我不去。……开玩笑，我当然去。我的番号卡上写着「你放弃了一个证人」。我这种人，哪有资格不去。
@hide
@return

# ch1_dt_ema
@show ema[normal] C
ema[normal]: 七濑君。午饭是乌丸小姐做，晚饭是吉良小姐和乌丸小姐。我把食材按天分好了。
ema[think]: 十四个人，七天。我算过，如果救援第五天到，还能剩下两成。
ema[sad]: ……数字比人诚实。人说「一定会来」，数字只说「百分之几」。
@hide
@return

# ch1_dt_kuzumi
@if ch1_d_kuzumi -> ch1_dt_kuzumi2
@set ch1_d_kuzumi
@show kuzumi[normal] C
kuzumi[normal]: 七濑先生。有何吩咐。
ritsu: 今晚的执行体验，是您主持吗？
kuzumi[normal]: 是。按老板的指示，执行程序由我宣读，信号由我发出。
kuzumi[normal]: 程序与 2003 年当时一致。……老板说，要「真实」。
: 他说「真实」两个字的时候，戴着白手套的右手，轻轻地握了一下又松开。
ritsu: 您不想做的话，可以拒绝。
kuzumi[normal]: 规定没有「想」与「不想」。只有「做」与「不做」。
kuzumi[normal]: 失陪了。九点三十三分之后，我习惯洗一次手。
: 律看了一眼前台的挂钟。上午九点五十。
@hide
@return

# ch1_dt_kuzumi2
@show kuzumi[normal] C
kuzumi[normal]: 刑场院门下午三点开锁。彩排在三点半。请勿提前进入。
@hide
@return

# ch1_dt_kurosu
@if ch1_d_kurosu -> ch1_dt_kurosu2
@set ch1_d_kurosu
@show kurosu[smile] C
kurosu[smile]: 哦！名侦探先生！来来来，坐！白兰地？太早了？哈哈，在我这儿没有太早这回事！
kurosu[normal]: 你来得正好。海报看了吧？怎么样，有冲击力吧！
kurosu[smile]: 抗议的人越多，明年来住的人就越多。死刑这种东西，大家嘴上骂，心里都想看一眼！
ritsu: 「由当年执行任务的刑务官亲自示范」——久住先生同意了吗？
kurosu[smile]: 同意？他是我的经理！我付他工资！
kurosu[normal]: 再说了，按钮是他按的，又不是我按的。他有什么不好意思的？
: 黑须撑着写字台站起来。他的右手一伸，就握住了靠在桌边的拐杖——银头，黑檀木，被手汗磨得发亮。
kurosu[normal]: 走，我带你看看今晚的「主角」——哎哟。
: 他的右膝一软，整个人往拐杖上一压，才站稳。
kurosu[smile]: 老毛病！右边这条腿，年轻时候在选区里跑断的！离了这根棍子，我三步都走不了！哈哈哈！
@get ch1_cane
: 门边的衣帽架上挂着一件鲜黄色的长雨衣。黑须顺手抓下来，往肩上一搭。
kurosu[normal]: 今晚就穿这个去刑场。黄的，显眼，记者明天拍照片好看。
ritsu: 兜帽不系上吗？雨很大。
kurosu[smile]: 系那玩意儿？勒脖子！我这脖子粗，一系就喘不上气。兜帽爱翻就让它翻！
@get ch1_raincoat
@hide
@return

# ch1_dt_kurosu2
@show kurosu[smile] C
kurosu[smile]: 名侦探先生，下午两点抽签！说不定抽到你！你可是专门「把人送上台」的专家，哈哈哈！
kurosu[normal]: ……开个玩笑。我这张嘴，你别往心里去。
@hide
@return

# ch1_dt_hina
@set ch1_d_hina
@show hina[normal] C
: 雏踮着脚，站在柱子下面，用指尖把杜鹃钟的分针往前拨了一点。
hina[normal]: ……它每天慢三四分钟。哥哥做的时候就是这样。
hina[normal]: 哥哥在信里说，他想过修，可是修好了，就不像他做的了。
ritsu: 您每天都来拨它？
hina[smile]: 嗯。不拨，它就一直慢下去。
: 她收回手，转过身来。刘海很厚，盖住了眉毛。
hina[normal]: 七濑先生。今晚的执行体验，您会去看吗？
ritsu: ……会。您呢？
hina[normal]: 我会站在门口。黑须先生邀请我来，是为了「和解」。和解的人，总要在场。
@hide
@return

# ch1_dt_mido
@show mido[normal] C
: 御堂坐在轮椅上，膝盖上盖着毯子，望着那座杜鹃钟。他望了很久。
mido[normal]: 七濑君。……那个人在狱中做了这座钟。判决书上，写的是他的「残忍」。
mido[normal]: 判决书上没有写，他的手，能做这么细的东西。
@hide
@return

# ch1_dt_arisaka
@if ch1_d_arisaka -> ch1_dt_arisaka2
@set ch1_d_arisaka
@show arisaka[normal] C
: 有坂坐在一舍走廊的铁楼梯上，膝盖上摊着一叠作业纸，正在用红笔批改。旁边放着一个旧帆布包。
arisaka[smile]: 七濑先生。……啊，这个？是学生暑假的自由研究。我是理科老师，带过来想趁这几天改完。
arisaka[smile]: 您看这一份，「用湿纸团做的定时装置」——二年级的孩子做的。
: 他把作业纸翻过来给律看。铅笔画的示意图：一根细线系着一个重物，线头缠在一团纸上。
arisaka[normal]: 把纸团浸湿，线头缠在上面。纸团慢慢泡软、松开，线就滑脱了，重物「咚」地掉下来。
arisaka[normal]: 纸团的大小、浸多少水，可以调——十分钟，二十分钟。孩子们说，这叫「没有电池的定时器」。
: 他从帆布包里掏出一卷透明的尼龙钓鱼线，和半卷厕纸。
arisaka[smile]: 下礼拜的理科课要演示，材料我都带来了。……来这种地方还带着这些，很可笑吧。
arisaka[sad]: 可是不改作业的话，我会一直想着卡片上那句话。「你看见了你被告诉要看见的东西」。
: 他推了推眼镜。手指在发抖。
@hide
@return

# ch1_dt_arisaka2
@show arisaka[normal] C
arisaka[normal]: 下午抽签……我能不能不去。不，我知道。我的卡片上那句话，就是在等我去。
@hide
@return

# ch1_dt_sayo
@show sayo[smile] C
sayo[smile]: 律君～我在数这条走廊上有几扇门。一楼十二扇，二楼十二扇。
sayo[normal]: 从中央的看守台，能看见每一扇门。……被人看着睡觉，好讨厌呀。
sayo[think]: 律君，那个广播的声音，你觉得是男的还是女的？
ritsu: 合成的。听不出来。
sayo[normal]: 嗯。听不出来，才是故意的吧～
@hide
@return

# ch1_dt_hachiya
@if ch1_d_hachiya -> ch1_dt_hachiya2
@set ch1_d_hachiya
@show hachiya[smile] C
hachiya[smile]: 哟，大侦探！这地方又吵又臭，你也来？
hachiya[normal]: 这台老家伙，一小时喝六升，三十升的箱子五个钟头就见底。我一天得跑这儿好几趟。
hachiya[normal]: 晚上九点半那一回，正好赶上老板那个什么体验……他娘的，到时候又要被骂磨蹭。
ritsu: 蜂谷先生在这里做了很久？
hachiya[normal]: 谷里的零活，干了快十年了。锯木厂关了以后，就在这监狱里修修补补。
hachiya[dark]: ……这地方，离那座钟近。
: 他说完就笑了一声，转身去拧发电机的阀门，不再看律。
@hide
@return

# ch1_dt_hachiya2
@show hachiya[normal] C
hachiya[normal]: 刑场的踏板？那机关我修过，咔嚓一声，干脆得很。老板非要我上了三遍油。
@hide
@return

# ch1_dt_onizuka
@set ch1_d_onizuka
@show onizuka[normal] C
: 鬼塚站在锅炉房门外的屋檐下，抽着烟。烟灰掉在湿地上，滋地一声。
onizuka[normal]: 小子。别站在雨里。
onizuka[angry]: 那个经理定的规矩，监狱里只有这儿准抽烟。我一天得来十几趟。
onizuka[normal]: ……我当了四十年刑警。凶手都会说自己是无辜的，没有一个例外。
onizuka[dark]: 你看着吧。这里面要是有谁先动手，我第一个把他按住。
@hide
@return

# ch1_dt_enjo
@show enjo[normal] C
: 圆城站在佛坛前，双手合十。左手的念珠一颗一颗地往下拨。袖子很长，一直盖到手腕。
enjo[normal]: 七濑施主。……这里的佛，贫僧在这里待了四年，每天早上都来上一炷香。
enjo[normal]: 后来监狱停用，佛也没人管了。积了灰的佛，看着人的时候，好像更清楚一些。
: 念珠在他指间停了一下，又继续往下走。
@hide
@return

# ch1_dt_jonouchi
@show jonouchi[normal] C
jonouchi[normal]: 七濑侦探。来查资料？这里的档案，一半是我当年在检察厅见过的。
jonouchi[smile]: 执行记录簿上，有一栏叫「执行担当」。法律规定的格式。三个人，三个按钮。
jonouchi[normal]: 法律是让人睡得着觉的东西。三个按钮也是。
@hide
@return

# ch1_day_end
@bg dining
@filter none
@caption 9月20日 12:00 食堂
: 午饭是小夜做的咖喱。甜得像一碗融化的巧克力。
: 江间尝了一口，放下勺子，在本子上又记了一笔。
> 下午两点抽签。三点半彩排。
> 还有一点时间。
@freetime 2
@goto ch1_lottery_scene

// ════════════════════════════════════════
//  14:00 抽签
// ════════════════════════════════════════
# ch1_lottery_scene
@bg rotunda
@bgm prison
@caption 9月20日 14:00 中央看守所
: 中央看守所。穹顶上的吊灯开着，雨点打在高处的天窗上。
: 十四把椅子还围成一圈，没有人坐。所有人都站着，站在自己番号的椅子后面。
@show kurosu[smile] C
kurosu[smile]: 好！好！都到齐了！开奖！
: 黑须左手拄着拐杖，右手捧着一只木箱。久住站在他身后，白手套搭在箱子上，像在护着一件证物。
kurosu[normal]: 箱子里是各位客人的名字——员工不算！我们是做服务的嘛！
kurosu[smile]: 抽三位，今晚十点，按下那三个按钮！
@hide
: 黑须把手伸进箱子，搅了半天，抽出一张。
@show kurosu[smile] C
kurosu[smile]: 第一位——有坂骏先生！当年勇敢作证的少年！哈哈，这可是你那段证言的续篇啊！
@hide
@show arisaka[shock] C
arisaka[shock]: ……我？
arisaka[sad]: 黑须先生，我、我能不能——
@hide
@show kurosu[smile] C
kurosu[smile]: 第二位——吉良美砂小姐！好啊，记者亲自按，明天的稿子不用愁了！
@hide
@show kira[surprise] C
kira[surprise]: 等、等一下！我是拍照的那一个！
kira[think]: ……算了。一手资料。我按。
@hide
@show kurosu[normal] C
kurosu[normal]: 第三位——圆城慈海先生！
kurosu[smile]: 哎呀，这是天意！当年为那个人念最后一段经的师父，亲手送假人一程！
@hide
@show enjo[normal] C
enjo[normal]: ……这也是缘。贫僧来吧。
: 圆城的声音很低，很稳。只有手里的念珠，停在了同一颗上，很久没有动。
@hide
@get ch1_lottery
@show onizuka[angry] C
onizuka[angry]: 一个证人，一个记者，一个和尚。挑得真好。
onizuka[dark]: 黑须，你自己怎么不按？
@hide
@show kurosu[smile] C
kurosu[smile]: 我？我是老板！老板是给大家鼓掌的！
@hide
: 律看了一眼圆圈外面。雏站在柱子旁边，杜鹃钟底下。她没有看箱子，也没有看任何人。
> 签箱里没有久住先生的名字，没有蜂谷先生的名字，也没有黑须先生自己的名字。
> 按按钮的人，是被挑出来的。

// ════════════════════════════════════════
//  15:30 彩排
// ════════════════════════════════════════
@bg courtyard
@weather rain
@bgm gallows
@caption 9月20日 15:30 中庭→刑场
: 三点半。久住用他腰上的钥匙打开了刑场院门。
: 去的人不多：黑须、久住、蜂谷、抽中的三个人、律、小夜、鬼塚，还有雏。其余的人说什么也不肯来。
@bg kyokai_room
@weather none
: 教诲室。小小的佛坛，两把相对的椅子。雏在门口停住了，没有再往里走。
@show hina[normal] C
hina[normal]: 我在这里等。
@hide
@bg execution_room
@caption 15:35 刑场·执行室
: 穿过蓝色的帘子，过了窄窄的前室——墙上那盏灯一闪一闪的，接触不良——就是执行室。
: 地板正中，一块红框的方形踏板。天花板上垂下一根绳子，绳圈底下，站着一个「人」。
: 灰色的囚衣，袖口和裤脚都挽着。头上套着一只白色的布头巾，一直罩到肩膀。
: 它垂着头，脚尖刚好碰到踏板，微微地晃着。
@se heartbeat
@show sayo[surprise] C
sayo[surprise]: ……律君。
sayo[normal]: 是假人吧？是假人……对吧～
@hide
@show kuzumi[normal] C
kuzumi[normal]: 是沙袋做的假人。身高一米五五，重五十公斤。
kuzumi[normal]: 绳长需要重新调整。请稍候。
@hide
: 久住踩上一架矮梯，把手伸到天花板的铁环那里。他解开铁环上的结——解了很久——把绳子往上收了一截，比了比假人的脚尖，又重新打了一个结。
: 绕三道，反穿一次，勒紧。白手套的手指动得又快又准，像是做过几百遍。
@show kuzumi[normal] C
kuzumi[normal]: 刑务官结。这种结只有我们会打。打起来要绕三道、反穿一次，解开很难——打的人自己也要解半天。
@hide
@show hachiya[smile] C
hachiya[smile]: 我跟经理学了三年，愣是没学会！手笨的人打出来是个死疙瘩！
@hide
@get ch1_knot
@show kurosu[smile] C
kurosu[smile]: 好！好！就是这个画面！白头巾，垂着头，脚尖点着地——这才叫「台上站着的人」！
kurosu[normal]: 今晚，帘子一拉，客人在立会室里看见的，就是这个！
kurosu[smile]: 真正落下去，留到晚上！现在落了，晚上就没惊喜了！
@hide
@show onizuka[normal] C
onizuka[normal]: ……它比真的轻。真的人吊上去，绳子会响。
@hide
: 鬼塚只说了这一句，就转身出去了。
@get ch1_rehearsal

@bg button_room
@caption 15:45 刑场·按钮室
: 隔着一面墙的按钮室。墙上并排三个黑色的大按钮，铜框，上面一盏红灯。
: 有坂、吉良、圆城被领进来，各自站在一个按钮前。
@show kurosu[smile] C
kurosu[smile]: 久住，你站中间，示范一下！吉良小姐，拍！今晚我还要一张——经理穿上旧制服，站在按钮前面！
@hide
@show kuzumi[normal] C
kuzumi[normal]: ……是。
@hide
: 久住走到中间那个按钮前，抬起右手，悬在按钮上面一寸。
: 闪光灯一亮。
: 律看见，那只白手套在半空中抖得很厉害。吉良放下相机的时候，那只手还悬在那里，没有放下来。
@show kira[sad] C
kira[sad]: ……经理先生，可以了。
@hide

@bg gallows_basement
@caption 15:55 刑场·地下室
: 十三级水泥台阶，通到踏板正下方的地下室。天花板上，那块方形的活板从下面看是黑的。
: 地上一条排水沟。墙边一口白木棺，棺盖靠在墙上，里面空空的，铺着一层干净的白布。
: 后墙上，一扇矮矮的铁门。门上一根粗铁闩，锈得发黑，死死地插在闩槽里。
@show hachiya[normal] C
hachiya[normal]: 这闩去年我上过一回油，又锈死了。经理说得对，一年开不了一次。
hachiya[normal]: 门外头就是后巷，红泥巴，下雨能把靴子吸掉。
@hide
> 搬出口。从里面上闩。
> 下午三点五十五分，它锈死在闩槽里。
@bgm stop

// ════════════════════════════════════════
//  19:00 晚饭 → 21:00
// ════════════════════════════════════════
@bg dining
@weather rain
@bgm rainy
@caption 9月20日 19:00 食堂
: 晚饭是吉良和小夜做的。炖菜，炸鸡块，还有小夜坚持要加的一大盘布丁。
: 黑须一个人说了一顿饭。选区的事，国会的事，明年开业的价目表，台风过后的记者会。
: 没有人接话。他也不需要人接话。
@caption 20:30 食堂
@show kurosu[smile] C
kurosu[smile]: 诸位！今晚的流程，我宣布一下！
kurosu[normal]: 九点整，我和久住先去刑场布置！十点之前——谁也别来！惊喜要留到最后！
kurosu[smile]: 十点整，大家到刑场集合！抽中的三位进按钮室，其他人进立会室！
kurosu[smile]: 执行完了，我出来致辞！讲稿我写了三页，哈哈，各位做好心理准备！
@hide
@caption 20:40 食堂门口
: 黑须拄着拐杖走到门口，叫住了正要回锅炉房的蜂谷。久住站在他身边。律正好在门口的水壶那里倒茶。
@show kurosu[normal] C
kurosu[normal]: 铁男！前室那盏灯，下午一闪一闪的，客人进来像什么样子！
kurosu[normal]: 九点半，你去给我修好。修好就走，别进执行室——那是给客人的惊喜，你那张脸别去吓人！
@hide
@show hachiya[smile] C
hachiya[smile]: 是是是。九点半加完油就去。
@hide
@get ch1_plan
@caption 20:50 食堂门口
: 黑须从衣帽架上取下那件黄色雨衣，套在西装外面。兜帽翻在脑后，两根系绳耷拉在胸前晃荡。
: 久住拿起一把大黑伞，站在他身侧。
@show kurosu[smile] C
kurosu[smile]: 名侦探先生，十点见！今晚，你就当个看客，别抢我的戏！
@hide

@caption 21:00 食堂
@se clock
: 九点。黑须和久住走了出去。
: 律站在高窗前。雨里，两个人影走上中庭的石板路——黄色的那一个拄着拐杖，一瘸一拐，每走一步都先把杖头点在石板上；黑色的那一个给他撑着伞，走得很慢，迁就着他。
: 黄色兜帽被风吹得翻起来，又落下去。
: 他们走到院门前。门开了，又关上了。
@get ch1_2100
: 食堂里，众人各自坐着。没有人回房间——十点就要集合，谁也不想一个人在牢房里等。
: 小夜从厨房端来一壶红茶。有坂把自由研究的作业纸摊在膝盖上，一页也没有翻。圆城在角落里拨着念珠。御堂的轮椅停在窗边，柏木坐在他旁边，偷偷往茶里倒了点什么。
: 九点二十分，鬼塚站起来，往耳朵后面摸了一下烟，出去了。
@caption 21:28 食堂
@se door
: 九点二十八分，食堂的门开了。久住一个人走了进来，收起湿透的黑伞，靠在门边。
@show kuzumi[normal] C
kuzumi[normal]: 布置完毕。
kuzumi[normal]: 老板说要一个人待一会儿，跟「主角」说说话。等会儿他自己回所长室拿讲稿。
kuzumi[normal]: 二十二点，我们再去叫他。
@hide
: 他在门边站定，双手垂在身侧。白手套干干净净，一个水点也没有。
@caption 21:33 食堂
: 九点三十三分，鬼塚回来了，身上一股烟味和雨味。
@show onizuka[normal] C
onizuka[normal]: 那个蜂谷，扛着梯子往刑场那边去了。这么大的雨，修什么灯。
@hide
: 久住看了一眼墙上的钟。
@show kuzumi[normal] C
kuzumi[normal]: ……发电机该加油了。我去锅炉房看一眼。
@hide
: 他向众人欠了欠身，从厨房那扇门出去了。厨房后门关上的声音，隔着两道门传过来，闷闷的一声。
@caption 21:38 食堂
@show kira[smile] C
kira[smile]: 来了来了！要打雷了！
: 吉良把数码相机架在窗台上，镜头贴着玻璃，对准刑场的方向，按下快门不放。咔嚓、咔嚓、咔嚓。
kira[normal]: 隔一会儿拍一张。闪电来了就是封面！
@hide
@caption 21:40 食堂
@se thunder
@flash white
: 一道闪电落在刑场的上空。整个中庭一瞬间白得像白天。
: 石板路上，一个黄色的人影正往院门走。
@show kashiwagi[normal] C
kashiwagi[normal]: ……老板回去了。拿讲稿去了吧。
@hide
: 雷声滚过来，窗玻璃嗡嗡地响。等律的眼睛重新适应了黑暗，院门已经关上了。
@caption 21:46 食堂
@se door
: 九点四十六分，久住从厨房那扇门回来了。他在门口的垫子上蹭了很久的鞋。
@show kuzumi[normal] C
kuzumi[normal]: 发电机没问题。
@hide
: 他又欠了欠身，回到门边，站定。
@get ch1_kuzumi_alibi
@caption 21:58 食堂
@se door
: 九点五十八分，蜂谷湿淋淋地进来了，头上的毛巾能拧出水。
@show hachiya[normal] C
hachiya[normal]: 灯修好了。换了个灯座，亮堂得很。
hachiya[think]: 老板在里头……没吭声。我隔着门喊了一嗓子，也没应。八成在地下室看棺材呢。
@hide
@se clock
: 墙上的钟敲了十下。
@show kuzumi[normal] C
kuzumi[normal]: 二十二点。请各位移步刑场。
@hide
@goto ch1_execution

// ════════════════════════════════════════
//  22:00 执行体验
// ════════════════════════════════════════
# ch1_execution
@bg courtyard
@filter night
@weather storm
@bgm gallows
@caption 9月20日 22:00 中庭
@se wind
: 雨下得比下午更大了。十三个人撑着伞，排成一列，踩着石板路往院门走。柏木推着御堂的轮椅，轮子在石板缝里磕磕绊绊。
: 院门没锁。久住推开门，领着众人进去。
@bg kyokai_room
@filter night
@weather none
@caption 22:02 刑场·教诲室
: 教诲室，前室。前室那盏灯果然亮了，又白又稳，照得蓝帘子上的每一道褶子都清清楚楚。梯子还靠在墙角。
: 蜂谷和雏在教诲室门口站住了。
@show hachiya[normal] C
hachiya[normal]: 我就不进去了。老板说的，我这张脸别去吓人。
@hide
: 有坂、吉良、圆城被久住领进了按钮室。其余的人进了立会室，在长椅上坐下。玻璃后面的帘子拉着。
@bg viewing_room
@filter night
@caption 22:05 刑场·立会室
: 久住从执行室那一侧走过来，拉开了帘子。
@se creak
: 玻璃后面，执行室里只开着一盏灯。踏板正中，那个戴白头巾的「人」垂着头站着，脚尖碰着踏板。
: 和下午一模一样。
: ……一模一样吗？
> 下午，它看起来比现在小。
> 是灯光的缘故吗。
: 久住站在踏板旁边，红框外面。他从胸前的口袋里取出一张卡片，面向立会室的玻璃。
@show kuzumi[normal] C
kuzumi[normal]: ……现在，开始执行。
kuzumi[normal]: 被执行者已于教诲室听取教诲，已领受最后的饮食。
kuzumi[normal]: 被执行者已蒙上眼睛。已缚住手足。
: 他的声音在发抖。一个一丝不苟的人，念着一张一丝不苟的卡片，每一个字都在抖。
kuzumi[normal]: 担当刑务官三名，就位。
kuzumi[normal]: 待命。
@hide
: 立会室里没有一个人说话。御堂坐在轮椅上，眼睛闭着。城之内看着玻璃，脸上什么表情也没有。江间的手指在膝盖上数着什么。
@caption 22:09 刑场·立会室
: 久住抬起了右手。
@se heartbeat
: 停在半空。
: 一秒。两秒。
: 手落了下去。
@se trapdoor
@shake
: 踏板落下的声音，像整座刑场的地板被人从底下抽走了。
: 白头巾的人影一下子消失在地板的方洞里。绳子猛地绷直——
@se creak
: 绳子发出了一声很长的、很沉的呻吟，在铁环上来回地晃。
> ……鬼塚先生下午说过。
> 它比真的轻。真的人吊上去，绳子会响。
@bgm stop
: 立会室里一片死寂。只有雨声，和绳子慢慢停下来的吱呀声。
@caption 22:10 刑场
: 帘子拉上了。众人从立会室出来，在执行室门口挤成一团，等着黑须出来致辞。
: 没有人出来。
@show kuzumi[normal] C
kuzumi[normal]: ……老板说，他在地下室看效果。
kuzumi[normal]: 请各位下去。
@hide
@bg gallows_basement
@filter night
@caption 22:12 刑场·地下室
@se footsteps
: 十三级台阶。手电的光在水泥墙上乱晃。
: 绳子从天花板的方洞里垂下来，下面吊着那个戴白头巾的人。囚衣的下摆还在轻轻地晃。
: 地下室里，没有黑须。
@show onizuka[angry] C
onizuka[angry]: ……让开。
@hide
: 鬼塚第一个走过去。他伸手抓住白头巾的下沿，往上一掀。
@se scream
@flash red
: 白头巾下面，是黑须隆之介的脸。
@bgm horror
: 眼睛半睁着。嘴巴张着，像是还要说什么。
: 吉良的相机从手里滑了下去，她整个人往后一倒，被小夜抱住了。有坂顺着墙滑坐在地上，双手捂着嘴。
: 圆城闭上眼睛，低声念起了经。念珠在他指间一颗一颗地落。
: 雏站在台阶的最下面一级。她没有动。
> 台上站着的不是他。
> ……不。台上站着的，就是他。
@goto ch1_aftermath

# ch1_aftermath
@bgm tension
@show ema[normal] C
ema[normal]: ……让我看看。我是法医学的。
ema[normal]: 请先把他放下来。七濑君，蜂谷先生，从下面托住。——铁环上的结和绳子，别碰。
@hide
: 律和蜂谷托住黑须的身体，鬼塚把绳圈从他脖子上取了下来。那具身体又沉又硬，像一袋湿透的水泥。
: 江间跪在水泥地上，戴上从工具包里取出的薄手套，掀开囚衣的领口。她看了很久。
@show ema[think] C
ema[think]: 是勒死的。……其余的，我需要时间。
@hide
@show kira[sad] C
kira[sad]: 我按了……我按了按钮……
kira[shock]: 是我们三个按的！踏板是我们——
@hide
@show arisaka[shock] C
arisaka[shock]: 我们……把黑须先生……
@hide
@show enjo[normal] C
enjo[normal]: ……两位，请先坐下。
@hide

@bg rotunda
@filter night
@weather none
@bgm tension
@caption 9月20日 22:50 中央看守所
: 遗体由江间和律留在地下室，其余的人被鬼塚赶回了中央看守所。等律上来的时候，看守所里已经吵成了一锅粥。
@show onizuka[angry] C
onizuka[angry]: 还用查吗！九点四十，老板活着进了刑场！之后到十点，前室里只有谁？
onizuka[angry]: 蜂谷！只有你！
@hide
@show hachiya[shock] C
hachiya[shock]: 我、我修灯！我一直在梯子上修灯！
hachiya[angry]: 老板在里头，我他娘的敢进去吗！
@hide
@show onizuka[dark] C
onizuka[dark]: 你的卡片上写的什么？「你用一句谎话，换了三个月的刑期」。
onizuka[dark]: 1994 年，拘留所里那个「他跟我说是他干的」的线人——就是你吧，蜂谷铁男。
onizuka[angry]: 我当时就在审讯室外面。你那张脸，我记得。
@hide
: 看守所里一下子安静了。蜂谷张着嘴，脸色从红变成了灰。
@show jonouchi[normal] C
jonouchi[normal]: ……原来如此。黑须先生用这件事握着他。在这里白干活，是这个缘故。
@hide
@show hachiya[sad] C
hachiya[sad]: ……那是十四年前的事。那是……
hachiya[angry]: 可我没杀老板！我连执行室的门都没碰！
@hide
@show mido[normal] C
mido[normal]: ……诸位。
: 御堂的声音不高，看守所里却静了下来。
mido[normal]: 按照那张告示，明天要开庭。审理、评议、表决。
mido[normal]: 老朽判过人。判之前，要先查。……不查就判的事，这座山谷里的人，做得已经够多了。
@hide
ritsu: 我来查。
ritsu: 现场、遗体、每个人九点到十点在哪里。天亮之前，全部查完。
@show onizuka[angry] C
onizuka[angry]: 小子，你查你的。这家伙我看着。
@hide
: 久住站在看守台的木栏边，白手套交握在身前。他的鞋尖一直朝着门口。
@show kuzumi[normal] C
kuzumi[normal]: ……七濑先生。需要哪里的钥匙，请吩咐。
@hide
@caption 9月21日 00:00 中央看守所
@se clock
: 杜鹃钟的小门打开了。木头的杜鹃探出来，叫了十二声。
: 叫声还没有停，墙上的广播喇叭里，响起了三声布谷。
@se cuckoo
@bgm cuckoo
cuckoo: 点名。
cuckoo: 二舍一号。二舍五号。二舍六号。二舍七号。
cuckoo: 依照本庭规则第二条。开庭时刻，九时三十三分。
cuckoo: 以上。
@se cuckoo_tune
: 喇叭沉默了。
: 没有人说话。御堂、江间、城之内、柏木——被念到番号的四个人，谁也没有应声。
@show sayo[normal] C
sayo[normal]: ……一个死人也没有提。
sayo[think]: 律君。这个广播，好像不知道今晚发生了什么呢～
@hide
> 九时三十三分。
> 2003 年 9 月 24 日，那个人被执行的时刻。
@caption 9月21日 00:10 刑场
@bgm investigate
@explore ch1_inv

// ════════════════════════════════════════
//  搜查·地下室
// ════════════════════════════════════════
# ch1_i_body
@if has:ch1_body -> ch1_i_body2
: 黑须躺在水泥地上，身下垫着律的风衣。
: 灰色的旧囚衣——下午假人身上的那一套——套在他自己的衬衫和西裤外面，袖口和裤脚挽着。白头巾放在他胸前。
: 西装上衣不见了。脚上还是那双擦得很亮的皮鞋。
@get ch1_body
: 律把手伸进囚衣底下，摸到西裤的口袋。一只银色的翻盖手机。
: 屏幕亮了。没有信号。「未发送」文件夹里有一条：
@letter 保存：9/20　21:11\n\n明天的记者会，按钮的照片要拍久住，让他穿旧制服站在按钮前面。标题就叫——
> 写到一半就断了。
> 九点十一分，他还在打这条短信。
@get ch1_phone
@return

# ch1_i_body2
: 黑须的脸已经被白头巾重新盖上了。圆城在旁边低声念完了一段经。
@return

# ch1_i_coffin
@if has:ch1_coffin -> ch1_i_coffin2
: 墙边的白木棺。下午棺盖靠在墙上，里面是空的。现在，棺盖盖得严严实实。
: 律掀开棺盖。
@se creak
: 里面躺着那个沙袋假人。囚衣和白头巾被剥掉了，只剩一具麻布缝的身子，像一条巨大的蚕。
: 假人底下压着一件深棕色的西装上衣——黑须的。上衣旁边，盘着一截一米来长的旧绳，两头是刀割的新茬，颜色和绞索一样。
> 下午挂在踏板上的是它。
> 晚上挂在踏板上的，是黑须先生。
@get ch1_coffin
@return

# ch1_i_coffin2
: 白木棺里的假人。麻布的脸上，没有眼睛，没有嘴。
@return

# ch1_i_bolt
@if has:ch1_exit_bolt -> ch1_i_bolt2
: 后墙上的搬出口。律用手电照着那根铁闩。
: 铁闩是拉开的。闩槽边的地上落着一小撮锈渣，是新掉下来的，还没被地上的水泡开。
: 他推了推门。门往外开了一条缝，雨和冷风一下子灌了进来。门外是黑漆漆的后巷。
> 下午三点五十五分，这根闩锈死在闩槽里。蜂谷先生说，一年开不了一次。
> 门外没有把手。从外面关上门，没法再把闩插回去。
@get ch1_exit_bolt
@return

# ch1_i_bolt2
: 搬出口的门虚掩着。门缝里吹进来的风，带着红土的腥味。
@return

# ch1_i_stairs
: 执行室通到地下室的水泥楼梯。律数了一遍：十三级。
: 台阶上湿漉漉的，十几个人踩过，什么脚印也分不出来了。
@return

# ch1_it_ema
@if has:ch1_livor -> ch1_it_ema3
@if has:ch1_neck_marks -> ch1_it_ema2
@show ema[normal] C
ema[normal]: 七濑君。看这里。
: 江间用戴着手套的手指，轻轻拨开黑须颈部的皮肤。
ema[normal]: 两道痕。一道是水平的，绕颈一周，在颈后交叉。颜色深，有皮下出血——活着的时候被勒的。
ema[normal]: 另一道是绞索的。只在前侧，斜着往耳朵后面上行。发白，几乎没有出血。
ema[think]: 这一道是死后才形成的。
ema[normal]: 先被勒死，死后才被吊起来。踏板落下的时候，他早就死了。
: 有坂、吉良、圆城不在这里。律想，这句话，他们最需要听。
@get ch1_neck_marks
@hide
@return

# ch1_it_ema2
@show ema[think] C
: 江间翻开她的小笔记本，指着一行用铅笔写的数字。
ema[normal]: 二十二点四十分，你们上去以后，我看了尸斑。
ema[think]: 两条小腿、脚背，还有十个指尖。已经连成了片，颜色很深。
ema[normal]: 压上去……几乎不褪。
ema[normal]: 死后他一直是直立的、垂着的姿势。死后不久就被吊起来了。
ritsu: 到这个程度，需要多久？
ema[sad]: 一般要一个小时以上。可是地下室冷，他又胖……我不想说得太死。
ema[sad]: 1994 年，我说得太死了一次。
@get ch1_livor
@hide
@return

# ch1_it_ema3
@show ema[normal] C
ema[normal]: 我会在这里陪着他到天亮。……法医学的人，总是最后一个离开的。
@hide
@return

// ════════════════════════════════════════
//  搜查·执行室 / 按钮室 / 立会室 / 教诲室
// ════════════════════════════════════════
# ch1_i_ring
@if has:ch1_ring_knot -> ch1_i_ring2
: 律踩上下午那架矮梯，用手电照着天花板的铁环。
: 绳子在铁环上打着一个结：绕三道，反穿一次，勒得死紧。是刑务官结。
: 结是新打的，绳子上的纤维还翘着。
: 他把手电往下移。结下面大约十七厘米的地方，绳子上有一道旧的折痕，纤维被压扁了，颜色也深一些。
> 下午，久住先生就是在那个位置打的结。
> 有人在彩排之后，把这个结解开了，把绳子往上收了十七厘米，又重新打了一个一模一样的结。
> 假人一米五五。黑须先生一米七二。
@get ch1_ring_knot
@return

# ch1_i_ring2
: 铁环上的刑务官结。打的人自己也要解半天的结。
@return

# ch1_i_trap
: 踏板垂在方洞里，铰链那一侧还连着地板。往下看，地下室的手电光一晃一晃的。
: 方洞边缘的红框上，有两道新鲜的擦痕，像是什么很重的东西蹭过。
@return

# ch1_i_exwindow
: 执行室正面墙上的大玻璃，后面是立会室。帘子已经拉上了。
: 从执行室这一侧看不见立会室。从立会室那一侧，看得见踏板上的一切。
@return

# ch1_i_buttons
: 三个黑色的按钮。中间那个的铜框上，有一点白色的纤维——下午久住先生的手套碰过。
: 哪一个是真的，没有人知道。三个人同时按下。
@return

# ch1_i_bwindow
: 按钮室的小窗，望得见执行室的一角。站在按钮前面，能看见执行室里的人举手。
@return

# ch1_it_arisaka
@show arisaka[sad] C
: 有坂一个人回到了按钮室，站在左边那个按钮前面。他没有碰它。
arisaka[sad]: 七濑先生。江间老师说，他是先死的……
arisaka[sad]: 那我们按下去的时候……我们没有……
ritsu: 你们没有杀人。
arisaka[sad]: ……谢谢。
: 他推了推眼镜，眼镜是湿的。
arisaka[normal]: 十四年前，我也以为自己只是「说出看见的东西」。只是按了一下。
@hide
@return

# ch1_i_vcurtain
: 立会室的帘子。22:05 久住先生从执行室那一侧拉开它的时候，所有人都坐在这排长椅上。
: 那时候，踏板上站着的，已经是黑须先生了。
@return

# ch1_it_enjo
@show enjo[normal] C
: 圆城坐在立会室的长椅上，念珠搭在膝盖上。
enjo[normal]: 七濑施主。贫僧按下去的时候，心里念的是……五年前那个早上的经。
enjo[sad]: 同一段经。
: 他把念珠握紧了。
@hide
@return

# ch1_i_anteroom
: 律掀开教诲室的蓝帘子，进了前室。
: 窄窄的过道间，墙上那盏灯换了新灯座，又白又亮。墙角靠着蜂谷的梯子，地上扔着一只旧灯座和一卷绝缘胶布。
: 前室前后两扇门：一扇通教诲室，一扇通执行室。从院门进来，到执行室，这里是唯一的路。
> 21:40 到 21:58，蜂谷先生一直在这里。
@return

# ch1_i_kentrance
: 刑场的入口。从院门进来第一间就是教诲室。小小的佛坛前，线香早就灭了。
@return

# ch1_it_hachiya
@if has:ch1_hachiya_word -> ch1_it_hachiya2
@show hachiya[sad] C
: 蜂谷蹲在教诲室的门口，鬼塚站在两步外，盯着他。
hachiya[sad]: ……大侦探。我说实话。你信也好不信也好。
hachiya[normal]: 九点半加完油，我拿了灯座，扛着梯子从中庭过去。院门没锁，虚掩着。
hachiya[normal]: 三十八九分进的前室。梯子刚搭好，后头有人进来了。
hachiya[normal]: 黄雨衣，兜帽，拿着老板的拐杖。我说：「老板？」
hachiya[normal]: 他「嗯」了一声，就掀帘子进执行室了。门关上。
ritsu: 只有「嗯」？
hachiya[think]: ……就一声。我寻思老板被雨淋得不痛快。
hachiya[normal]: 里头走了几步，下楼梯，咚咚咚的。过了一会儿，很远的地方「咣」地响了一声，闷闷的。我寻思老板下去看棺材了。
hachiya[normal]: 九点五十八修好，隔着门喊了一嗓子「老板，修好了」，没人应。我就走了。
: 律低头看了一眼他的雨靴。靴面上溅满了灰色的砂泥，靴底的纹路里嵌着碎石子。
@get ch1_hachiya_word
@hide
@return

# ch1_it_hachiya2
@show hachiya[sad] C
hachiya[sad]: 1994 年……我是撒过谎。他们说，说一句「他跟我说是他干的」，刑期减三个月。
hachiya[sad]: 那个人在拘留所里分过我烟。……我这辈子，就撒过那一回要命的谎。
@hide
@return

// ════════════════════════════════════════
//  搜查·后巷 / 厨房
// ════════════════════════════════════════
# ch1_i_alley
@if has:ch1_alley_prints -> ch1_i_alley2
: 律从搬出口钻出去，蹲在后巷的红土上，用手电贴着地面照。
: 有脚印。从搬出口出来，往厨房后院那头去的；也有从后院那头回来的。来来回回，好几趟，叠在一起，被雨泡得发胀，像一排排化开的蜡。
: 看不清鞋码，也看不清花纹。
: 他顺着脚印照了一路。没有拐杖点地留下的小圆坑。
@get ch1_alley_prints
@return

# ch1_i_alley2
: 雨还在下。红土上的脚印一点一点地被抹平。
@return

# ch1_i_exitout
: 从后巷这一侧看，搬出口的铁门严丝合缝，没有把手，也没有锁孔。门边的砖墙上，有一块被手掌按过的红泥印。
@return

# ch1_i_awall
: 两边五米高的红砖墙。头顶只剩一线天，雨从那里直直地落下来。从食堂的窗口，看不见这条巷子。
@return

# ch1_i_kbackdoor
@if has:ch1_kitchen_mud -> ch1_i_kbackdoor2
: 厨房后门内侧的水泥地。律蹲下来，用手电斜着照。
: 几块砖红色的泥印，从后门一路往食堂那边的门去，越来越淡。泥印上有抹布擦过的弧线，没擦干净。
> 红的。不是中庭那种灰。
@get ch1_kitchen_mud
@return

# ch1_i_kbackdoor2
: 厨房地上的红泥印。从后门，到食堂。
@return

# ch1_i_kwood
@if ch1_i_raincoat_found -> ch1_i_kwood2
@show sayo[surprise] C
sayo[surprise]: 律君！这边～
: 小夜蹲在后院的柴堆旁边，掀着那块发黑的油布。油布底下，柴堆和墙之间的缝里，露出一角鲜黄色。
sayo[normal]: 我来拿柴生灶，烧点热水给江间老师……摸到了一个滑溜溜的东西。
@hide
: 律把它拽了出来。
: 一件黄色的长雨衣，湿透了，团成一团。裹在里面的，是一根银头的黑檀木拐杖。
@se thunder
: 他把雨衣抖开。兜帽的两根系绳，在下巴的位置打着一个结——绕三道，反穿一次，勒得死紧。
@show sayo[think] C
sayo[think]: 黑须先生不是说……这个系上勒脖子，从来不系的吗？
@hide
: 律又看那根拐杖。杖头的橡胶套干干净净，一粒砂石也没有嵌进去。
> 拄着走过中庭的拐杖，杖头上该嵌着灰色的砂粒。
> 这根拐杖，今晚没有在地上点过一下。
@set ch1_i_raincoat_found
@update ch1_raincoat 一件鲜黄色的长雨衣，带兜帽。黑须从来不系兜帽的系绳（「系上勒脖子」）。——9 月 21 日凌晨，小夜在厨房后院的柴堆底下找到它，湿透了，团成一团：兜帽的两根系绳在下巴的位置打着一个绕三道、反穿一次的结。是刑务官结。
@update ch1_cane 银头的黑檀木拐杖。黑须的右膝不好，拐杖从不离手：右手拄着，每走一步都先把杖头点在地上，步子很小。——和黄雨衣一起裹在厨房后院的柴堆底下。杖头的橡胶套干干净净，一粒砂石也没有嵌进去。
@return

# ch1_i_kwood2
: 柴堆底下那道黑黢黢的缝。从这里到后巷，到搬出口，六十米。
@return

# ch1_it_sayo
@if has:ch1_whereabouts -> ch1_it_sayo2
@show sayo[normal] C
sayo[normal]: 律君，我把大家九点半到十点在哪里，记下来了～
sayo[normal]: 九点三十五分到九点四十六分，食堂里有：律君、我、雏小姐、鬼塚先生——他三十三分回来的——有坂先生、城之内律师、江间老师、吉良小姐、御堂先生、柏木先生、圆城先生。
sayo[think]: 十一个人。大家都看着窗外等打雷，谁出去谁进来，一清二楚。
sayo[normal]: 不在食堂的，只有两个人。久住先生说去了锅炉房。蜂谷先生在前室。
@get ch1_whereabouts
@hide
@return

# ch1_it_sayo2
@show sayo[smile] C
sayo[smile]: 律君，热水烧好了。给江间老师送一杯，给你留一杯～放了糖的。
@hide
@return

// ════════════════════════════════════════
//  搜查·食堂
// ════════════════════════════════════════
# ch1_i_dwindow
: 食堂的高窗。窗台上还留着吉良架相机时压出来的一圈水印。
: 从这里看得见中庭的石板路和刑场院门。看不见院门里面，也看不见刑场后面的巷子。
@return

# ch1_it_kira
@if has:ch1_photos -> ch1_it_kira2
@show kira[sad] C
: 吉良裹着毯子坐在食堂的长椅上，脸色还是白的。相机攥在手里。
kira[sad]: ……照片？有。九点三十八分到四十二分，隔一会儿一张，一共六张。
kira[normal]: 本来想拍闪电的。……黄雨衣也拍进去了。就是老板吧。
: 她把相机的液晶屏转过来给律看。小小的屏幕上，一张一张地翻过去。
@get ch1_photos
@hide
@return

# ch1_it_kira2
@show kira[sad] C
kira[sad]: 侦探先生，我按的是哪一个按钮？左边？中间？……我记不清了。
@hide
@return

# ch1_it_kuzumi
@if has:ch1_kuzumi_shoes -> ch1_it_kuzumi2
@show kuzumi[normal] C
: 久住站在食堂门边，和三个小时之前站的是同一块地砖。
kuzumi[normal]: 七濑先生。
ritsu: 久住先生，请再说一遍您今晚的行动。
kuzumi[normal]: 二十一时，与老板进入刑场，布置。二十一时二十八分，返回食堂。
kuzumi[normal]: 二十一时三十五分，前往锅炉房，确认发电机。二十一时四十六分，返回。以上。
ritsu: 锅炉房怎么走？
kuzumi[normal]: 厨房后门出去，沿管理栋西侧的水泥路。
: 律的目光落在他的鞋上。黑皮鞋擦得很亮——可是鞋帮和鞋底之间的那道缝里，嵌着一圈砖红色的土。
ritsu: 鞋上的泥呢？
kuzumi[normal]: ……大概是中庭的泥。来回走了两趟。
@get ch1_kuzumi_shoes
@hide
@return

# ch1_it_kuzumi2
@show kuzumi[normal] C
kuzumi[normal]: ……老板说「按钮是你按的，又不是我」。这是他常说的话。
kuzumi[normal]: 失陪。我去确认一下各舍的门锁。
@hide
@return

# ch1_it_onizuka
@if has:ch1_onizuka_smoke -> ch1_it_onizuka2
@show onizuka[normal] C
onizuka[normal]: 小子，查得怎么样？证据都指着那家伙吧。
onizuka[normal]: 我告诉你一件事。九点二十，我去锅炉房门口抽烟。
onizuka[normal]: 蜂谷在里头加油，加完在板子上写了几笔，九点三十二，扛着梯子、拎着个灯座往刑场去了。我亲眼看着的。
onizuka[dark]: 九点三十二出发，九点四十老板进去。时间正好。
@get ch1_onizuka_smoke
@hide
@return

# ch1_it_onizuka2
@show onizuka[normal] C
onizuka[normal]: 我审了二十三天的那个人，最后也说「不是我」。……凶手都这么说。
@hide
@return

# ch1_it_kashiwagi
@show kashiwagi[normal] C
kashiwagi[normal]: 七濑先生。明天的审判，我就不当辩护人了。
kashiwagi[sad]: 我当过一回。辩护的那个人，后来被吊死了。
@hide
@return

// ════════════════════════════════════════
//  搜查·锅炉房
// ════════════════════════════════════════
# ch1_i_log
@if has:ch1_boiler_log -> ch1_i_log2
: 锅炉房的日志板。律把记录纸取下来，凑到灯下。
@letter 发电机加油时刻表（经理 久住 定）：16:30／21:30／2:30　满箱 30L\n\n16:30　加油完毕・满箱 30L　雨量 31mm　蜂谷\n17:30　油位 4/5　雨量 30mm　蜂谷\n18:30　油位 3/5　雨量 30mm　蜂谷\n19:30　油位 2/5　雨量 29mm　蜂谷\n20:30　油位 1/5　雨量 28mm　蜂谷\n21:30　加油完毕・满箱 30L　雨量 27mm　蜂谷\n23:40　油位 约 1/2　蜂谷
> 二十一时三十分，加满。
> 之后两个多钟头，一行也没有。没有别人的笔迹。
@get ch1_boiler_log
@return

# ch1_i_log2
: 日志板顶上那张时刻表。「经理 久住 定」。
@return

# ch1_i_gauge
: 发电机的油位表。指针在一半附近。
: 九点半加满，一小时六升。九点四十五的时候，指针应该还贴着满格。
@return

# ch1_i_hut
@if has:ch1_hachiya_note -> ch1_i_hut2
: 锅炉房隔壁，蜂谷住的小屋。一张铁床，一只电炉，墙上钉着几根钉子挂衣服。
: 一根钉子上挂着一张折了几折的便条，黑须的粗钢笔字：
@letter 铁男：\n1994 年你在拘留所里干的事，我替你瞒着。\n酒店的活，你就别跟我提钱了。\n——黑须
> 鬼塚先生说的动机，在这里。
@get ch1_hachiya_note
@return

# ch1_i_hut2
: 小屋的枕头边，放着一包压扁了的香烟。很旧的牌子，十几年前就不卖了。
@return

// ════════════════════════════════════════
//  搜查·所长室 / 前台 / 中庭
// ════════════════════════════════════════
# ch1_i_speech
@if has:ch1_speech -> ch1_i_speech2
: 所长室的写字台。烟灰缸底下，压着那三页致辞稿。
: 律回想上午来的时候——它就是这样压在烟灰缸底下的，右下角卷起来的那个角朝着窗。位置一点也没有变。烟灰缸里，还是上午那一撮雪茄灰。
> 久住先生说，老板 21:28 以后要回所长室拿讲稿。
> 讲稿还在这里。
@get ch1_speech
@return

# ch1_i_speech2
: 「死刑是什么？是正义的最后一道工序！」——没有人来念它了。
@return

# ch1_i_poster
: 「由当年执行任务的刑务官亲自示范（久住，本酒店经理）」。
: 海报的一角被撕开了一道小口，又被人用手抚平了。
@return

# ch1_it_jonouchi
@show jonouchi[normal] C
: 城之内站在所长室的保险柜前面，双手抱在胸前。
jonouchi[normal]: 七濑侦探。别误会，我只是确认一下这位前众议员有没有留下什么「法律上的麻烦」。
jonouchi[smile]: 死人留下的文件，比活人说的话危险得多。
@hide
@return

# ch1_i_duty
@if has:ch1_kuzumi_letter -> ch1_i_duty2
: 前台柜台后面一扇小门，是久住住的宿直室。三张榻榻米大小，被褥叠得像豆腐块，桌上一只闹钟。
: 律征得了久住的同意。久住只说了一句：「按规定，搜查时经理室也应接受检查。」
: 桌子的抽屉里，一只牛皮纸信封，邮戳是八月。
@se page
@letter 判决书\n\n被告人　称呼番号宿直\n\n主文　你按下了按钮。\n\n理由　附件两件。
: 附件一：两封信的复印件。2003 年 3 月与 4 月，黑须隆之介写给法务省政务官。
: 「为被害人家属计，恳请尽早执行。」
@get ch1_kuzumi_letter
: 附件二：一份再审准备书的复印件。
@letter 再审请求准备书（草案）　2003 年 4 月\n\n新证据：证人证言摘要\n「那晚九点，一树在厂里帮我修锯子。」\n\n证人：■■■■（锯木厂女工）\n\n预定提出日：2003 年 10 月 15 日
@get ch1_retrial_memo
> 十月十五日。
> 那个人在九月二十四日被执行。三个礼拜之前。
@return

# ch1_i_duty2
: 宿直室墙上贴着一张手写的作息表：「5:30 起床　6:00 巡视　9:33 洗手」。
> 九点三十三分，洗手。
@return

# ch1_i_keys
: 钥匙板最下面一排。「刑场院门」的钩子空着——久住的那把在他腰上，黑须的那把在他自己的西裤口袋里，蜂谷的备用钥匙在他的钥匙串上。
: 今晚，院门一直没有锁。
@return

# ch1_it_hina
@show hina[normal] C
: 雏一个人坐在前台的长椅上，膝盖上放着她那只文件夹。
hina[normal]: 七濑先生。……我没有进刑场。我一直站在教诲室的门口。
hina[normal]: 哥哥最后的那天早上，也是从那扇门进去的。
hina[sad]: 黑须先生说要「和解」。他还没有跟我说过一句话。
@hide
@return

# ch1_i_path
: 中庭的石板路，两边的砂石被雨冲得发白。律抓起一把湿砂看了看——灰色的。
@return

# ch1_i_ggate
: 刑场院门。门轴上的油是新的，开关都没有声音。
: 从院门到食堂的窗下，八十米。
@return

// ════════════════════════════════════════
//  搜查结束
// ════════════════════════════════════════
# ch1_inv_end
@bg cell
@filter night
@weather none
@bgm calm
@caption 9月21日 03:40 一舍一号·律的房间
: 搜查结束以后，江间、律和蜂谷把黑须的遗体抬进了那口白木棺。假人被搬到了地下室的角落。
: 律回到房间的时候，雨声小了一点。
: 他把手账摊在小桌上。小夜跟了进来，在床沿坐下，抱着膝盖，红围巾裹住了半张脸。
> 两道痕。一道活着的时候，一道死了以后。
> 连成了片的尸斑。九点十一分的短信。烟灰缸底下没有动过的讲稿。
> 柴堆底下的黄雨衣，系着一个只有刑务官会打的结。没有沾过一粒砂的拐杖。
> 拉开的铁闩。后巷的红泥。厨房地上的红泥。
@show sayo[normal] C
sayo[normal]: 律君。
sayo[think]: 九点四十分，我们所有人都看着窗外，看着那件黄雨衣说：「老板回去了。」
sayo[sad]: 我们看见的……到底是谁呀。
@hide
> 戴上白头巾，台上站着的不是他。
> ……九点三十三分。开庭。
@fade out
@wait 600
@goto ch1_trial

// ════════════════════════════════════════
//  审判
// ════════════════════════════════════════
# ch1_trial
@bg rotunda
@filter none
@weather none
@fade in
@bgm prison
@caption 9月21日 09:20 中央看守所
: 天亮了，雨还在下。穹顶的天窗上，雨水一道一道地往下淌，把落进来的光切成了碎片。
: 十四把椅子围成一圈。「所长室」那一把空着，椅背上的纸条被人揭掉了，又被人贴了回去。
: 蜂谷坐在「锅炉」的椅子上，两只手夹在膝盖中间。鬼塚坐在他旁边，一条胳膊搭在他的椅背上，像一道门闩。
: 久住坐在「宿直」的椅子上。背挺得笔直，白手套放在膝盖上。
: 雏坐在三舍九号的椅子上，抬头看了一眼柱子上的杜鹃钟。
> 九点三十三分。
@se clock
@trial on
@se cuckoo
@bgm cuckoo
cuckoo: 九时三十三分。
cuckoo: 开庭。
cuckoo: 依照本庭规则第二条。审理，评议，表决。
cuckoo: 判决错误时，依照本庭规则第四条。
@se cuckoo_tune
@bgm trial
: 【审理须知】众人发言中的橙色字句是「弱点」，用证据射向与之矛盾的那一句；一对一时，用「反驳之刃」。
: 【审理须知】答错不会失败，只会扣掉一点「信念」。最后，全体投票。但有些时刻，没有提示——那是你自己的选择。
@show jonouchi[angry] C
jonouchi[angry]: 一台连脸都不露的机器，宣布「开庭」。笑话。
jonouchi[normal]: 没有法官，没有检察官，没有辩护人。这不是审判，是私刑。
@hide
@show kashiwagi[sad] C
kashiwagi[sad]: ……城之内女士。私刑也好，审判也好，规则第四条写着什么，您也看过了。
kashiwagi[normal]: 判错了，要受罚。不判，那封「判决书」照样寄出去。
@hide
@show kira[sad] C
kira[sad]: 寄去哪儿啊……寄给谁啊……
kira[angry]: 我们什么都没做！是那个、那个踏板自己——
@hide
@show onizuka[angry] C
onizuka[angry]: 谁说我们不照做？凶手就坐在这儿。判了他，大家回房间睡觉。
@hide
@show arisaka[sad] C
arisaka[sad]: ……按钮，是我们三个人按的。
arisaka[sad]: 我的手指，现在还记得那个按钮有多硬。
@hide
@show enjo[sad] C
enjo[sad]: 有坂施主。按钮只是按钮。……阿弥陀佛。
@hide
: 雏把手放在膝盖上，看着律。她的声音很轻，只有律听得见。
@show hina[normal] C
hina[normal]: ……七濑先生。昨晚，您睡了吗？
@hide
ritsu: 没有。
@show hina[normal] C
hina[normal]: 我也没有。
@hide
@show mido[normal] C
mido[normal]: ……老朽不主持。
mido[normal]: 老朽只念一遍程序。先陈述案情，再各自陈述意见，然后评议，最后表决。
mido[normal]: 鬼塚君。你昨晚说，你有话要说。
@hide
@show onizuka[normal] C
onizuka[normal]: 有。事情简单得很。
onizuka[normal]: 二十一点，老板和经理进了刑场。二十一点二十八分，经理一个人回来，说老板要一个人待一会儿。
onizuka[normal]: 二十一点四十分，老板穿着黄雨衣，拄着拐杖，回了刑场。我们都看见了，吉良还拍了照片。
onizuka[angry]: 那以后到二十一点五十八分，刑场里只有一个人——在前室「修灯」的蜂谷。
@hide
@show hachiya[angry] C
hachiya[angry]: 我是在修灯！
@hide
@show onizuka[dark] C
onizuka[dark]: 闭嘴。
@hide
@bgm debate
@game ch1_g1
@bgm trial
@shout ritsu 不对！
ritsu: 踏板落下的时候，黑须先生已经死了。
ritsu: 江间老师在地下室看过他的脖子。上面有两道痕。
ritsu: 一道是水平的，绕颈一周，在颈后交叉，有皮下出血——这是活着的时候被勒的。
ritsu: 另一道是绞索留下的，只在前侧斜着往上走，发白，几乎没有出血。这是死后才吊上去的。
@show ema[normal] C
ema[normal]: ……七濑君说得对。死因是勒颈窒息。吊起来的时候，心脏已经停了。
ema[normal]: 二十二点零九分落下的，是一具遗体。
@hide
: 圆圈的一角，有坂捂住了脸。他的肩膀一抽一抽的，没有发出声音。
@show kira[sad] C
kira[sad]: ……我们没有杀人。我们……没有……
@hide
@show enjo[normal] C
enjo[normal]: 吉良施主。……阿弥陀佛。
@hide
@show onizuka[angry] C
onizuka[angry]: 好，勒死的就勒死的！那就更简单了。
onizuka[angry]: 蜂谷九点四十以后进执行室，从背后勒死他，换衣服，吊上去，把假人塞进棺材。九点五十八出来，装没事人。
@hide
@show ema[sad] C
ema[sad]: 尸斑的程度，我昨晚说过……一般要一个小时以上。
ema[sad]: 可是地下室冷，他的体格……我不能说得太死。
@hide
@show onizuka[normal] C
onizuka[normal]: 你听见了，小子。专家都说不准。
onizuka[normal]: 可九点四十老板活着走进刑场，是十几双眼睛看见的。这个准。
@hide
@show jonouchi[normal] C
jonouchi[normal]: 动机也清楚。蜂谷先生的小屋里，挂着黑须先生的便条：「1994 年你在拘留所里干的事，我替你瞒着。」
jonouchi[smile]: 被人握着把柄白干活十年。够了。
@hide
@show hachiya[sad] C
hachiya[sad]: ……我是被他握着。我是恨他。
hachiya[angry]: 可那天晚上，老板进来的时候还跟我说了话！他活着进的执行室！我怎么会——
@hide
> 「他活着进的执行室」。
> 所有人都相信这一句。连蜂谷先生自己也相信。
> 蜂谷先生，请再说一遍。九点四十分，你看见了什么，听见了什么。
@bgm debate
@game ch1_g2
@bgm trial
@shout ritsu 就是这里！
ritsu: 「像平常一样应了一声」——蜂谷先生，对方回的到底是什么？
@show hachiya[think] C
hachiya[think]: ……「嗯」。就一个「嗯」。
@hide
ritsu: 黑须先生是一个怎样回话的人，在座的各位都知道。
ritsu: 昨天早饭的时候，他自己说的：「我这张嘴，死了都闭不上。」
ritsu: 有人叫他，他回的永远是一长串话。他从来不会只回一个字。
@show jonouchi[normal] C
jonouchi[normal]: ……确实。那位先生连「嗯」都要说成一段演讲。
@hide
@show kashiwagi[normal] C
kashiwagi[normal]: 被雨淋成那样，他至少要骂三句「这鬼天气」。
@hide
@show kira[think] C
kira[think]: 他要是看见蜂谷在梯子上，一定会说「磨蹭什么！」……
@hide
ritsu: 九点四十分走进执行室的人，不说话。
ritsu: 因为一开口，蜂谷先生就会听出来——那不是黑须先生的声音。
@bgm stop
: 看守所里静了下来。雨打在天窗上。
@show onizuka[normal] C
onizuka[normal]: ……小子。
onizuka[normal]: 你从刚才开始，靠的就是这家伙的一句话。「嗯」了一声。只有一声。
onizuka[dark]: 你别忘了：这个人在 1994 年就撒过一次谎。
onizuka[dark]: 一句「他跟我说是他干的」，换了三个月的刑期。那句话把一个人送上了绞刑台。
onizuka[angry]: 撒过谎的人，你还信？
@hide
: 蜂谷低下头。他的手在膝盖中间绞在一起，指节发白。
: 圆圈对面，雏抬起眼睛，看着律。她什么也没有说。
> 1994 年，这个人撒了谎。那句谎话，是这座山谷里一切的开头之一。
> 现在，他说：「嗯，只有一声。」
> 我要相信谁？
@checkpoint
@choice
- ……撒过一次谎的人，会再撒一次。 -> ch1_be_liar
- 撒过一次谎的人，这一次说的也可能是真的。 -> ch1_t_photos

# ch1_t_photos
ritsu: 撒过一次谎的人，这一次说的，也可能是真的。
ritsu: 鬼塚先生。1994 年，您也是这样想的吧——前科犯说的话，一句也不用信。
@show onizuka[angry] C
onizuka[angry]: 你——
@hide
ritsu: 不用信蜂谷先生也可以。还有一样东西，不会撒谎，也没有前科。
@shout ritsu 吉良小姐，请把相机给我！
@bgm trial
@show kira[surprise] C
kira[surprise]: 我、我的？
kira[normal]: ……九点三十八分到四十二分，一共六张。你看吧。
@hide
> 黑须先生的右膝。九点整，我们从这扇窗看见他走过中庭的样子。
> 六张照片里，有没有哪一张，和那个样子对不上？
@game ch1_g3
@bgm truth
@shout ritsu 就是这一张！
ritsu: 第四张，DSC_0415。九点四十分三十一秒，闪电正落在刑场的上空。
ritsu: 请看他的右手。拐杖握在中段，横在身侧，杖头离地。
ritsu: 他没有拄。
ritsu: 左脚正跨出去，一步跨过了两块石板。
@show kira[shock] C
kira[shock]: ……老板的腿……
@hide
ritsu: 黑须先生的右膝不好。九点整，他和久住先生走过同一条石板路的时候，每一步都先把杖头点在地上，一瘸一拐，走得很慢。
ritsu: 他自己说的：「离了这根棍子，我三步都走不了。」
ritsu: 还有兜帽。系绳在下巴底下勒得紧紧的。黑须先生从来不系——「勒脖子」。
ritsu: 九点四十分走过中庭的，是一个膝盖很好、步子很大、会把兜帽系紧的人。
@shout ritsu 那不是黑须先生！
@bgm trial
: 看守所里一阵骚动。吉良把相机抱在胸前，像抱着一块烫手的石头。
@show kira[sad] C
kira[sad]: ……我拍的时候，光想着闪电。想着「刑场上空的闪电」，标题都想好了。
kira[sad]: 走过去的是谁，我连看都没看一眼。
@hide
@show kashiwagi[think] C
kashiwagi[think]: 人总是看见自己以为会看见的东西。……我们这一行，见得太多了。
@hide
@show jonouchi[normal] C
jonouchi[normal]: 一张照片，一根拐杖。很有意思，但还不够。
@hide
@show onizuka[angry] C
onizuka[angry]: ……那老板在哪儿？
onizuka[normal]: 好，就算那个黄雨衣是个冒牌货——老板九点以后本来就在刑场里。蜂谷九点三十八进去，照样能杀他。
@hide
ritsu: 那就看他是什么时候死的。
ritsu: 这一次，不要从「九点四十分他还活着」出发。从尸体本身出发。
@game ch1_g4
@bgm truth
ritsu: 江间老师二十二点四十分看到的尸斑，沉在小腿、脚背和指尖，连成了片，压上去几乎不褪。
ritsu: 他死后一直是直立、垂挂的姿势，而且到那个程度，要一个小时以上——他在二十一点四十分之前就已经死了。
ritsu: 他手机里那条没发出去的短信，保存在二十一点十一分。那时候他还活着。
ritsu: 久住先生说，老板二十一点二十八分以后要回所长室拿讲稿。可讲稿原样压在烟灰缸底下，和上午一模一样。
ritsu: 黑须先生九点走进刑场以后，一步也没有出来过。
ritsu: 他死在二十一点十一分到二十一点四十分之间，死在刑场里。
@show ema[normal] C
ema[normal]: ……二十一点十一分以后。二十二点四十分的时候，一个半小时上下。
ema[normal]: 和尸斑的程度，对得上。
ema[sad]: 我昨晚就该说得更肯定一些。……是我不敢。
@hide
@show kashiwagi[normal] C
kashiwagi[normal]: 专家说「不能说得太死」，外行就会替她说死。江间老师，这不怪你。
@hide
ritsu: 至于蜂谷先生——
ritsu: 鬼塚先生，您昨晚自己说的。九点二十分到三十二分，您在锅炉房的屋檐下抽烟，亲眼看着他加油、写日志，九点三十二分才扛着梯子出门。
ritsu: 吉良小姐的第一张照片，九点三十八分，院门的缝里有一点手电的光——那是他刚进去。
ritsu: 两分钟以后，黄雨衣就到了。
ritsu: 换衣服、解开铁环上的结、改绳长、把五十公斤的假人搬下十三级台阶放进棺材——两分钟，做不完。
@show onizuka[normal] C
onizuka[normal]: ……
: 鬼塚张了张嘴，没有说出话来。他搭在蜂谷椅背上的那条胳膊，慢慢地放了下来。
@hide
@show hachiya[sad] C
hachiya[sad]: ……鬼塚的老爷子，替我作了证？
@hide
@show onizuka[angry] C
onizuka[angry]: 闭嘴。我说的是我看见的。
@hide
> 我看见的。
> 十四年前，如果有人也只说自己看见的——
ritsu: 那么，九点四十分穿着黄雨衣、横握着拐杖走过中庭的人，是谁？
ritsu: 那个时候，蜂谷先生已经在院门里面了。
@game ch1_g5
@bgm tension
ritsu: 小夜记下了。九点三十五分到九点四十六分，食堂里有十一个人，互相看得见。
ritsu: 不在食堂的，只有两个人。一个在前室的梯子上。
ritsu: 另一个，九点三十五分说「发电机该加油了」，从厨房后门出去，九点四十六分从厨房回来。
@shout ritsu 久住先生，是您！
@bgm stop
: 所有人的目光，一起转向了「宿直」的椅子。
@show hachiya[shock] C
hachiya[shock]: ……经、经理？
hachiya[shock]: 不可能。经理连一根烟头都不会乱扔。
@hide
@show sayo[think] C
sayo[think]: ……九点三十五分。我记得很清楚，久住先生说完「发电机」，还对大家鞠了一躬，才出的门～
sayo[normal]: 回来的时候也是。鞠躬，「发电机没问题」。
@hide
@show arisaka[surprise] C
arisaka[surprise]: 可、可是久住先生一直很照顾大家……下午彩排的时候，还提醒我按钮的时候不要用力过猛……
@hide
: 久住没有动。他的背还是挺得笔直，白手套还是放在膝盖上。
@show kuzumi[normal] C
kuzumi[normal]: ……七濑先生。
kuzumi[normal]: 二十一时三十五分至四十六分，我在锅炉房。确认发电机。
kuzumi[normal]: 锅炉房里没有人，没有人能为我作证。但这不能证明我不在那里。
@hide
@bgm trial
> 他在锅炉房。——为什么要去？
> 锅炉房的日志板上，写着那一晚的一切。
@game ch1_g6
@shout ritsu 对不上！
ritsu: 「发电机该加油了」。
ritsu: 日志上写着：二十一点三十分，加油完毕，满箱三十升。蜂谷先生刚刚加满。
ritsu: 而且日志板顶上贴着加油的时刻表——十六点半、二十一点半、两点半。「经理 久住 定」。
ritsu: 定时刻表的人，不会不知道九点半刚加过油。五分钟以后，没有任何理由去看。
@show hachiya[surprise] C
hachiya[surprise]: ……对啊，经理。九点半那一回，是你自个儿排的。
@hide
@show kuzumi[normal] C
kuzumi[normal]: ……我记错了。
kuzumi[normal]: 记错了时刻。这是我的失职。但我确实去了锅炉房。
kuzumi[think]: 七濑先生，退一万步说——
@hide
@bgm debate
@game ch1_g7
@bgm trial
@shout ritsu 那就斩开它！
ritsu: 执行室旁边，有十三级台阶。台阶下面的地下室，后墙上有一扇门。
ritsu: 搬出口。从里面上闩，一年开不了一次——这是您自己在导览的时候说的。
ritsu: 昨天下午三点五十五分，我们在地下室的时候，那根铁闩锈死在闩槽里。
ritsu: 今天凌晨，它是拉开的。闩槽边落着新掉的锈渣。门外没有把手，从外面关上，就没法再把闩插回去。
ritsu: 门外的后巷，红土上有来来回回的脚印，一直通到厨房后院的柴堆。
ritsu: 九点四十分走进执行室的人，没有经过前室出来。他下了十三级台阶，从搬出口出去，沿着后巷，走回了厨房。
ritsu: 蜂谷先生听见的那一声，很远的、闷闷的「咣」——就是搬出口的铁门。
@show hachiya[shock] C
hachiya[shock]: ……那一声。是那扇门……
@hide
@show jonouchi[normal] C
jonouchi[normal]: 很漂亮的推理，七濑侦探。可是后巷的脚印，你自己说了，看不清鞋码。
jonouchi[smile]: 谁都可以走那条巷子。
@hide
> 谁都可以走。可是走过的人，不会什么也不留下。
> 那条巷子和监狱里别的地方，有一点不一样。
@game ch1_g8
@shout ritsu 就是这个！
ritsu: 久住先生的鞋。
ritsu: 鞋帮和鞋底之间的缝里，嵌着一圈砖红色的土。
ritsu: 这座监狱里，中庭是灰色的砂石，去锅炉房是水泥路。只有刑场后面那条巷子，是红土。
ritsu: 久住先生说，他今晚走了两趟中庭，一趟水泥路。他不应该踩到一粒红土。
ritsu: 厨房后门进来的地上，也有红泥印，一路通到食堂的门。有人用抹布擦过。
ritsu: 九点四十六分，久住先生从厨房回到食堂的时候，在门口的垫子上蹭了很久的鞋。
@show kuzumi[normal] C
kuzumi[normal]: ……
: 久住低头看了一眼自己的鞋。他的白手套在膝盖上，握紧了，又松开。
@hide
@show kira[think] C
kira[think]: ……蹭鞋。我看见了，我以为他是爱干净。
@hide
@show ema[normal] C
ema[normal]: 红土的颗粒很细，含铁。嵌进鞋帮的缝里，用垫子是蹭不掉的。
@hide
@show onizuka[angry] C
onizuka[angry]: 等等。红泥谁都能沾上。厨房的柴堆就在后巷口。
onizuka[normal]: 还有——那具尸体是怎么吊上去的？经理是吊了五年绳子的人，蜂谷也是修了十年机关的人。
@hide
@show kuzumi[normal] C
kuzumi[normal]: 鬼塚先生说得对。
@hide
@bgm debate
@game ch1_g9
@bgm trial
@shout ritsu 不对！
ritsu: 铁环上的结，不是下午打的那一个。
ritsu: 结是新的，纤维还翘着。结下面十七厘米的地方，绳子上有一道旧的折痕——那是下午彩排时打结的位置。
ritsu: 下午挂的假人，一米五五。晚上挂的黑须先生，一米七二。两次都是「脚尖刚好碰到踏板」。
ritsu: 有人在彩排之后解开了那个结，把绳子收短了十七厘米，又打了一个一模一样的结。
ritsu: 刑务官结。绕三道，反穿一次。「这种结只有我们会打。」
@show hachiya[angry] C
hachiya[angry]: 我学了三年都没学会！我打出来就是个死疙瘩！经理你自己说过的！
@hide
@show kuzumi[normal] C
kuzumi[normal]: ……绳结，不是我一个人会打。这座监狱里，曾经有三十个刑务官。
kuzumi[normal]: 七濑先生。您手里有的，是一根绳子、一双鞋、一扇门。没有一样，上面写着我的名字。
@hide
@show sayo[normal] C
sayo[normal]: 律君～　写着名字的东西，有吗？
@hide
ritsu: ……有。
ritsu: 不是写在纸上的名字。是写在手指上的。
@show onizuka[think] C
onizuka[think]: 手指？
@hide
> 写着名字的东西。
> 那个人不会说话，不会拄拐，可是有一样东西，他习惯成自然，改不掉。
@game ch1_g10
@bgm truth
@shout ritsu 就是这件雨衣！
ritsu: 凌晨，小夜在厨房后院的柴堆底下，找到了黑须先生的黄雨衣。裹在里面的，是他的拐杖。
ritsu: 拐杖的橡胶头干干净净，一粒砂石也没有——昨晚它没有在中庭的石板路上点过一下。
ritsu: 雨衣兜帽的两根系绳，在下巴的位置打着一个结。
ritsu: 绕三道，反穿一次。刑务官结。
ritsu: 黑须先生从来不系这两根绳子。照片里，那个人把它们系得紧紧的——为了在闪电里不让兜帽翻起来，不让人看见脸。
ritsu: 系的时候，手指自己打出了五年来、二十年来打过几百遍的那个结。
: 久住慢慢地抬起了右手。
: 他看着那只白手套。像在看一只不属于自己的手。
@bgm stop
@show kuzumi[normal] C
kuzumi[normal]: ……手指。
kuzumi[sad]: 是的。手指会自己动。
@hide
> 最后一步。把那一夜，从头到尾，排出来。
@bgm trial
@game ch1_g11
@bgm truth
ritsu: 那么，我把昨晚的事，从头说一遍。
@flashback on
@bg execution_room
@filter dark
@caption 9月20日 21:05 刑场·执行室（推理）
: 九点。黑须先生和久住先生冒雨走进刑场。黑须先生脱下黄雨衣，靠着拐杖，对着踏板上的假人，兴致勃勃地讲着明天的记者会。
: 九点十一分，他掏出手机，打一条发不出去的短信：「按钮的照片要拍久住，让他穿旧制服站在按钮前面。」
: 久住先生把一个信封递给他。杜鹃寄来的「判决书」。黑须先生看完了，笑了。
: 「按钮是你按的，又不是我。」
: 他转过身去。久住先生手里，是一截从备用的旧绳上割下来的绳子。
@se heartbeat
: 九点十二分前后。
: 久住先生剥下假人的囚衣和白头巾，给黑须先生穿上、套上。他解开铁环上下午打的结，把绳子收短十七厘米，重新打了一个刑务官结，把黑须先生吊在踏板上方——脚尖刚好碰到踏板。
: 假人、西装上衣、那截勒人的绳子，放进地下室的白木棺，盖上盖子。
: 九点二十四分前后，他拉开搬出口的铁闩，抱着黄雨衣和拐杖，沿后巷走到厨房后院，塞进柴堆底下，又沿后巷走回来。
@bg courtyard
@filter night
@caption 9月20日 21:28～21:46（推理）
: 九点二十八分，他从院门出来，走过中庭，回到食堂。「老板说要一个人待一会儿。等会儿他回所长室拿讲稿。」
: 九点三十五分，「发电机该加油了」。他从厨房后门出去，在后院套上黄雨衣，系紧兜帽，拿起拐杖，从管理栋的墙角走进中庭。
@se thunder
@flash white
: 九点四十分，闪电。所有人都看见了「黑须先生」。
: 前室里，梯子上的蜂谷先生回头：「老板？」——「嗯。」
: 他穿过执行室，从吊着的黑须先生身边走过，下了十三级台阶，拉开搬出口的门出去。门在身后「咣」地合上。
: 后巷，红土，柴堆。雨衣和拐杖回到油布底下。
: 九点四十六分，他从厨房回到食堂，在垫子上蹭了很久的鞋。「发电机没问题。」
@flashback off
@trial on
@bgm truth
ritsu: 二十二点零五分，帘子拉开。踏板上站着的，是戴着白头巾的黑须先生。
ritsu: 久住先生站在他的身边，念完了真正的执行程序，然后举起了右手。
ritsu: 二十二点零九分，三个人按下按钮。踏板落下。
ritsu: 这样一来，所有人都会相信：黑须先生九点四十分还活着走进刑场。九点四十分以后，刑场里只有蜂谷先生一个人。
ritsu: 一个有钥匙、有前科、有动机、在 1994 年撒过谎的人。
ritsu: 戴上白头巾，台上站着的不是他——我们都以为，台上站的是假人。
ritsu: 可是九点四十分走过中庭的那个「他」，才是假的。
@se heartbeat
: 律的话停了。
: 杜鹃钟的钟摆，在雏菊下面一左一右地晃。
@show mido[normal] C
mido[normal]: ……陈述完毕。
mido[normal]: 评议，到此为止。各位，请写下称呼番号。
@hide
: 小夜把从前台拿来的便笺纸裁成小条，一人一张，又发了铅笔。众人把纸条折起来，投进看守台上的一只铁皮饭盒里。
: 雏接过纸条，用右手在上面写下番号，折好，投了进去。
@set ch1_hina_right
@bgm judge
@game ch1_g12
@se gavel
: 御堂一张一张地打开纸条。他念，柏木在旁边记。
@show mido[normal] C
mido[normal]: 宿直。宿直。宿直……
mido[normal]: 宿直，十三票。
@hide
: 十三票。在场的十三个人，每一张纸条上都写着同一个番号。
: 最后一张纸条上的字，一笔一画，端端正正，像是用尺子量着写的。
: 那是久住自己的字。
@goto ch1_confess

// ════════════════════════════════════════
//  自白
// ════════════════════════════════════════
# ch1_confess
@bgm sad
@show kuzumi[normal] C
kuzumi[normal]: ……七濑先生。您说得一点都没错。
kuzumi[normal]: 连结都没错。
@hide
: 久住站了起来。他从西装内袋里取出一只牛皮纸信封——昨夜律在宿直室抽屉里看过的那一只——双手捧着，放在看守台的值班桌上。
@show kuzumi[normal] C
kuzumi[normal]: 八月寄到的。称呼番号宿直。主文：你按下了按钮。
kuzumi[normal]: 附件两件。老板写给法务省的信。「为被害人家属计，恳请尽早执行。」
kuzumi[normal]: 还有一份再审的准备书。锯木厂的一个女工作证：那天晚上九点，那个人在厂里帮她修锯子。
kuzumi[sad]: 预定在十月十五日提出。
kuzumi[sad]: 执行命令，是九月签下来的。
@hide
: 雏坐在三舍九号的椅子上。她低着头，刘海遮住了眼睛。
@show mido[think] C
mido[think]: ……三周。
mido[normal]: 老朽在法庭上坐了四十年。从签字到执行，通常要等多久，老朽知道。
@hide
: 御堂没有说下去。他的手搭在轮椅的扶手上，一动不动。
@show enjo[sad] C
enjo[sad]: ……那天早上，贫僧也在。
enjo[sad]: 久住施主站在门外。贫僧在里面，念经。
@hide
@show kuzumi[normal] C
kuzumi[normal]: 是的。教诲师先生也在。
kuzumi[normal]: 那天早上九点三十三分，我站在中间的按钮前面。
kuzumi[normal]: 三个人同时按。只有一个是真的，谁也不知道是哪一个。是为了让人睡得着觉。
kuzumi[sad]: ……五年了。我一次也没有睡着过。
kuzumi[sad]: 每天早上九点三十三分，我的手都会自己抬起来。
@hide
@bgm lament
@show kuzumi[normal] C
kuzumi[normal]: 我按下去的那个，也许是假的。
kuzumi[dark]: 可是我按了。
kuzumi[normal]: 后来监狱停用了。我想，这样也好，再也不用站在那面墙前面了。
kuzumi[normal]: 然后老板买下了这里。要我当经理，要我每天给客人示范按钮。海报上印着「当年的刑务官」。明天的记者会，要我穿上旧制服。
@hide
: 他的声音还是很平，像在念规章。只是越来越慢。
@show kuzumi[normal] C
kuzumi[normal]: 昨晚在执行室，我把信给他看了。
kuzumi[normal]: 我只想听他说一句——哪怕一句——「是我催的」。
kuzumi[dark]: 他看完了，笑了。他说：「按钮是你按的，又不是我。」
kuzumi[dark]: 然后他转过身去，对着那个假人，继续讲他的记者会。
kuzumi[sad]: ……回过神来的时候，绳子已经在我手里了。
@hide
@show hachiya[sad] C
hachiya[sad]: 经理……那你、那你让我去修灯，是……
@hide
@show kuzumi[normal] C
kuzumi[normal]: 修灯是老板吩咐的。我只是听见了。
kuzumi[sad]: 蜂谷。对不起。
kuzumi[sad]: 你在 1994 年说了一句谎。我想，这样的人被判有罪，大家不会多想。
kuzumi[sad]: ……我和当年的那些人，做了一模一样的事。
@hide
: 蜂谷张着嘴，看着他。过了很久，他把头上的毛巾扯下来，攥在手里，什么也没说。
@show kuzumi[normal] C
kuzumi[normal]: 七濑先生。
kuzumi[normal]: 昨晚二十二点零九分，我举起手。三个人按了下去。
kuzumi[dark]: 这一次，你们也知道了按下按钮的感觉。
@hide
: 有坂、吉良、圆城。三个人谁也没有抬头。
@bgm stop
: 雏站了起来。
: 她穿过圆圈，走到柱子前面，抬头看着那座杜鹃钟。
@show hina[normal] C
hina[normal]: ……钟又慢了。
@hide
: 她踮起脚，用指尖把分针往前拨了一点。
: 长针走到了十二。
@se cuckoo
@bgm cuckoo
@filter dark
: 杜鹃钟的小门打开，木头的杜鹃探出来，叫了一声。
: 墙上的广播喇叭里，紧接着响起了三声布谷。
cuckoo: 判决。
cuckoo: 主文。
cuckoo: 本庭认定，被告人，称呼番号宿直，有罪。
cuckoo: 依照本庭规则第三条。被告人收监于独居房，交给到来的警察。
cuckoo: 以上。
@se cuckoo_tune
@filter none
: 喇叭沉默了。八音盒似的旋律，在穹顶下面绕了一圈，散了。
@poem 二声杜鹃，看守不睡觉，看守看见的是谁。
@bgm lament
@show onizuka[normal] C
onizuka[normal]: ……有罪。
onizuka[dark]: 一台机器，说「有罪」。说得跟真的一样。
@hide
@show jonouchi[normal] C
jonouchi[normal]: 它在等我们投完票。投完了，它才开口。
jonouchi[think]: 判决书一样的措辞。……写这种东西的人，读过很多判决书。
@hide
@show mido[normal] C
mido[normal]: ……
: 御堂闭上了眼睛。轮椅的扶手上，他的手指一下一下地敲着，像是在数什么。
@hide
@show hachiya[sad] C
hachiya[sad]: 律老弟。……不，大侦探。
hachiya[sad]: 我这辈子，头一回有人替我说「这一次说的也可能是真的」。
hachiya[normal]: 他娘的。……谢了。
@hide
> 杜鹃在听。
> 听着我们投票，听着久住先生说完，听着钟叫——然后才开口。
> 下一句，已经念出来了。
@trial off

// ════════════════════════════════════════
//  独居房
// ════════════════════════════════════════
@bg cellblock
@filter none
@caption 9月21日 11:20 四舍·二楼
@se footsteps
: 四舍没有改装。一楼堆满了旧家具和建材，铁楼梯上落着灰。
: 鬼塚拿着钥匙走在前面。律、小夜、蜂谷跟在后面。久住走在中间，没有人绑他。
: 二楼的铁走廊尽头，是独居房。
@bg solitary
@caption 11:25 四舍二楼·独居房
: 厚铁门，门上一个小窥视孔。里面三张榻榻米大，一床薄被，一张矮桌，天花板上一盏昼夜不灭的小灯。
: 久住在门口停了一下，脱了鞋，并排摆好，鞋尖朝外。
: 然后他自己走了进去，走到最里面的墙前，转过身来，背对着墙，面对着门。
: 立正。
@show kuzumi[normal] C
kuzumi[normal]: 鬼塚先生。请上锁。
kuzumi[normal]: 规定是从外面锁。
@hide
@show onizuka[normal] C
onizuka[normal]: ……
: 鬼塚把钥匙插进锁孔。他的手停了一下，才转了下去。
@hide
@se latch
: 咔嗒。
@show hachiya[sad] C
hachiya[sad]: ……经理。饭我会送来。
hachiya[sad]: 你那双鞋……我给你擦干净。
@hide
: 铁门里面没有回答。
@bg rotunda
@caption 9月21日 12:00 中央看守所
@bgm rainy
: 看守所里只剩下律和小夜。十四把椅子，空了两把。
: 雏不知什么时候走了。柱子上的杜鹃钟，分针和律的手表一分不差。
@show sayo[normal] C
sayo[normal]: 律君。
sayo[think]: 杜鹃说「可以」，说「有罪」，说下一句歌词。
sayo[normal]: 可是它从来没有说过，黑须先生死了。
sayo[sad]: 好像这个人死不死，它一点也不在乎。它在乎的，只是有没有人「被判」。
@hide
ritsu: ……「看守不睡觉，看守看见的是谁」。
@show sayo[smile] C
sayo[smile]: 今晚，我们大概都睡不着了～
sayo[normal]: 律君，巧克力。分你一半。
@hide
: 律接过那半块巧克力。小夜的白手套上，沾着一点昨晚柴堆的灰。
> 一声杜鹃。戴上白头巾，台上站着的不是他。
> 十四年前，台上站着的，也不是他。
@fade out
@bgm stop
@goto ch1_interlude

// ════════════════════════════════════════
//  幕间「独居房」一
// ════════════════════════════════════════
# ch1_interlude
@bg black
@fade in
@wait 600
@title 独居房|一
@bg solitary
@filter night
@bgm sad
@caption 9月21日 深夜 四舍二楼·独居房
: 天花板上的小灯，昼夜不灭。
: 久住宪治坐在薄被上，背挺得笔直。两只手放在膝盖上。白手套已经摘了，叠好，放在矮桌的一角。
@show kuzumi[normal] C
kuzumi[normal]: ……二十二时。熄灯。
kuzumi[normal]: 独居房不熄灯。规定是为了随时能从窥视孔里看见。
kuzumi[normal]: 我在这条走廊上巡视过很多年。每两个小时一次，从窥视孔里看一眼。
kuzumi[normal]: 那个人每次都醒着。坐在这块地方，对着那盏灯，手里削着一块木头。
@hide
: 他看着自己的手。没有手套的手，指节粗大，掌心有一道一道的细纹。
@show kuzumi[normal] C
kuzumi[normal]: 2003 年 9 月 24 日。
kuzumi[normal]: 七时，通知。八时四十分，教诲室。九时二十分，前室。九时三十分，执行室。
kuzumi[normal]: 九时三十三分。
kuzumi[normal]: 八时四十分到九时二十分，我在教诲室门外警戒。门开着一条缝。教诲师先生在一本黑皮的本子上写了很久。
kuzumi[sad]: 出来的时候，他对我说了一句：「他说，钟慢了。」
kuzumi[sad]: 我以为是犯人糊涂了。
kuzumi[normal]: 执行台上，那个人什么也没有说。记录簿上，我写的是：本人最后陈述，无。
@hide
: 小灯嗡嗡地响。铁窗外，雨小了一点，风还在刮。
@show kuzumi[normal] C
kuzumi[normal]: 规定是让人睡得着觉的东西。
kuzumi[normal]: 三个按钮。只有一个是真的。谁也不知道是哪一个。
kuzumi[dark]: 可是三个人都知道，自己按了。
kuzumi[normal]: ……老板说，按钮是你按的，又不是我。
kuzumi[sad]: 他说得对。这一句，他说得对。
@hide
: 他把右手抬起来。抬到胸前那么高，停在半空。
: 过了很久，他把手放了回去。
@show kuzumi[normal] C
kuzumi[normal]: 明天早上九点三十三分，它还会抬起来。
kuzumi[normal]: 后天也会。
@hide
@se footsteps
: 走廊里，有脚步声。
: 很轻。不是鬼塚那种拖着鞋跟的脚步，也不是蜂谷的雨靴。
: 脚步声走过铁走廊，在独居房的铁门前停了下来。
@wait 800
: 窥视孔外面，有一点影子晃了一下。
: 送饭口被轻轻地拉开了。一只搪瓷杯从外面推了进来，放在门内的地上。杯子里是水，还冒着一点热气。
: 没有人说话。
: 久住没有动。他看着那只杯子。
@show kuzumi[normal] C
kuzumi[normal]: ……谢谢。
@hide
: 门外的人没有回答。
: 送饭口轻轻地合上了。脚步声又响起来，沿着铁走廊，慢慢地，走远了。
@wait 600
: 久住站起来，走到门前，捧起那只杯子。
: 他喝了一口。
: 然后他又坐回原来的地方，背挺得笔直，面对着那扇从外面锁上的门。
@fade out
@bgm stop
@bg black
@fade in
@chapterend

// ════════════════════════════════════════
//  BAD END「按钮前的手」
// ════════════════════════════════════════
# ch1_be_liar
@bgm stop
> ……撒过一次谎的人，会再撒一次。
> 一个「嗯」。只有他一个人听见的一个「嗯」。照片里，九点四十分，老板活着走进了刑场。
> 那么，九点四十分以后，刑场里只有一个人——
ritsu: ……鬼塚先生说得对。
ritsu: 能证明「嗯」只有一声的，只有蜂谷先生自己。九点四十分以后，刑场里只有他。
: 蜂谷抬起头，看着律。他的嘴张了张，又闭上了。
: 他把头上的毛巾扯下来，攥在手里。
@show hachiya[sad] C
hachiya[sad]: ……又是这样。
hachiya[sad]: 1994 年，也是这样。我说什么，都没人信。
@hide
@show mido[normal] C
mido[normal]: ……评议，到此为止。请写下称呼番号。
@hide
@bgm lament
: 投票箱是看守台上的一只铁皮饭盒。一个人一张纸条。
: 律在纸条上写下了番号。他的手没有抖。
: 御堂念票的声音，不紧不慢。
: 「锅炉。」「锅炉。」「锅炉。」……「锅炉。」
: 只有一张纸条上，写着别的番号。御堂看了一眼，把它折起来，没有念。
: 锅炉，十二票。
@show kuzumi[normal] C
: 久住坐在「宿直」的椅子上，背挺得笔直。他的右手在膝盖上，微微抬起了一点。
: 然后，他又把它放了回去。
@hide
: 雏站起来，穿过圆圈，走到柱子前面。
@show hina[normal] C
hina[normal]: ……钟又慢了。
@hide
: 她踮起脚，拨了一下分针。
@se cuckoo
@filter dark
cuckoo: 判决。
cuckoo: 本庭认定，判决错误。
cuckoo: 依照本庭规则第四条。被告人，称呼番号锅炉，收监于独居房。判决书，于今日寄出。
cuckoo: 以上。
@se cuckoo_tune
@filter none
: 喇叭沉默了。
: 看守所里没有一个人动。
@show sayo[shock] C
sayo[shock]: ……错误？
sayo[shock]: 律君，「判决错误」……那真正的犯人呢？
@hide
@trial off

@bg solitary
@filter night
@caption 9月21日 11:30 四舍二楼·独居房
@se footsteps
: 规则就是规则。
: 鬼塚拿着钥匙走在前面。蜂谷走在中间，没有人绑他。
: 他在门口站了一下，没有脱靴子，就那么走了进去，在薄被上坐下，背对着门。
@show onizuka[normal] C
onizuka[normal]: ……
: 鬼塚把钥匙插进锁孔，转了下去。他没有看律。
@hide
@se latch
: 咔嗒。
: 铁门里面，传来一声很轻的笑。
@show hachiya[dark] C
hachiya[dark]: ……我这回，真没撒谎。
hachiya[sad]: 他娘的。说了也白说。
@hide

@bg button_room
@filter dark
@weather rain
@caption 9月21日 深夜 刑场·按钮室
: 按钮室里没有开灯。
: 三个按钮并排嵌在墙上。窗外的雨，一下一下地打在执行室的铁窗上。
: 久住站在中间的按钮前面，白手套贴在墙上。
: 他的手在按钮旁边停着，没有按下去，也没有放下来。
> 撒谎的人会再撒一次。
> 十四年前，有人也是这样想的。把一个前科犯的话当成证据，把一个人送上了台子。
> 而我，站在那些人的一边，又做了一遍。
> 九点四十分走过中庭的那个人，我看了六张照片，一次也没有好好看过他的腿。
@bg black
@filter none
@caption 9月22日 09:33
: 九点三十三分。
: 按钮室里，那只白手套还按在墙上。从昨天到现在，一直没有放下来。
: 杜鹃钟没有叫。
: 律站在雨里，看着刑场的院门。他的手表，比钟快了一分钟。
@poem 一声杜鹃，戴上白头巾，台上站着的不是他。
@fade out
@bgm stop
@ending be_ch1
`
});
