/* 第三章「暗房」—— 三声杜鹃，雨落进暗房，敲门的人没人回答。
 * 9/22 午后（暴雨）→ 日常（自由行动、自由时间×2）→ 18:30 晚饭 → 21:20 江间「去洗澡」→ 21:30 暗房 → 21:50 小夜去女浴
 * → 23:08～23:37 吉良在半地下 → 23:40 溺亡 → 23:45 广播 → 0:00 点名 → 0:20 发现 → 搜查 → 9/23 9:33 审判
 * 被害者：城之内礼子　凶手：江间晶子　替罪羊：吉良美砂
 * 诡计：堵住中庭排水沟，让雨水灌进第二间暗房的采光井；用女浴的橡胶塞塞住暗房的排水孔。
 * 数值（圣经 §11.1）：2.0×2.4×2.6 m；雨量 60～70 mm/h；汇水约 70 m²；约 4.5 m³/h；到 2 m 约 2 小时 10 分；21:30 关门；约 23:40 死亡。
 * 详细时间线：docs/chapters/ch3.md
 */
DM.registerChapter({
  id: 'ch3',
  title: '第三章',
  name: '暗房',
  next: 'ch4',
  start: 'ch3_start',

  evidence: {
    ch3_quarrel: { name: '晚饭时的争吵', icon: 'testimony',
      desc: '9/22 18:30，食堂。吉良问起 1994 年的公诉，城之内冷笑：「你敢在你那本下三滥的周刊上写我一个字，我就让它关门。」「你那本剪报本里，我的脸上画着红叉吧。」吉良摔了汤匙：「你当年对着我的镜头说『无可奉告』！」' },
    ch3_broadcast: { name: '23:45 的广播', icon: 'radio',
      desc: '9/22 23:45，三声布谷之后，合成的声音只说了一句：「三号房，没有回答。」那时雏和小夜两个人在食堂煮可可，其余的人都在中央看守所。城之内是二舍六号。' },
    ch3_twenty: { name: '江间的检视「二十分钟」', icon: 'testimony',
      desc: '0:30，江间在暗房里检视遗体：「溺死。死后四十分钟左右——23:40 前后。」「这么小的房间，这样的雨，二十分钟就满了。」——她是这里唯一的法医学者。' },
    ch3_chain: { name: '门闩上的铁链', icon: 'plug',
      desc: '惩罚房第二间的门外。铁闩插着，闩柄上紧紧缠了三圈铁链。铁链从门上的送饭口穿进去，另一头是一个拳头大的黑色橡胶塞，死死塞在暗房地上的排水孔里。是女浴大浴池的塞子，链子末端的铜环上刻着「女」。' },
    ch3_cell: { name: '第二间暗房', icon: 'door',
      desc: '五舍半地下惩罚房第二间：2.0 米 × 2.4 米，天花板高 2.6 米，没有窗。天花板角落是采光井的铁格栅，雨水从那里灌进来。墙上一圈新的水线，离天花板约六十厘米。靠墙一张约四十厘米高的铁床。隔音，门从走廊一侧上闩。' },
    ch3_body: { name: '城之内的遗体', icon: 'body',
      desc: '城之内礼子，溺死。发现时漂在暗房的水里，蜂谷拔闩、水冲出去之后，落在铁床边。两手的指节擦破了——她敲过门、敲过墙。左腕的防水手表还在走，一分不差。她身高一米六四，不会游泳。' },
    ch3_note: { name: '口袋里的字条', icon: 'note',
      desc: '城之内外套内袋里一张泡烂了一半的纸。印刷体的铅笔字，还认得出：「21:30　五舍惩罚房。1994 年鉴定的原始笔记在我手里。——一个知道的人」' },
    ch3_envelope: { name: '水里的信封', icon: 'letter',
      desc: '漂在暗房角落的牛皮纸信封，封口没有封。里面是三张对折的白纸，一个字也没有。城之内就是为了它，走进了这间房。' },
    ch3_photos: { name: '吉良的数码相机', icon: 'camera',
      desc: '吉良的数码相机。9/22 23:12～23:31，五舍半地下惩罚房走廊，共八张（DSC_0430～0437）。律核对过：相机的时钟比他的手表快约四十秒。吉良 23:08 在中央看守所当众说「去拍几张进水的照片」，23:37 回来。' },
    ch3_rainfigure: { name: '下午四点的照片', icon: 'photo',
      desc: '吉良相机里的 DSC_0391，9/22 16:04，从食堂的窗口拍的中庭雨景。画面深处，一个披着透明雨衣的人影弯着腰，蹲在排水沟的格栅边。太远，雨太大，看不出是谁。' },
    ch3_towel: { name: '干的浴巾（吉良的证言）', icon: 'testimony',
      desc: '吉良：「江间老师 21:40 回来的时候，头发湿得往下滴水，可肩上搭的那条浴巾叠得方方正正的，一点水都没沾。我还想，洗完澡怎么不拿浴巾擦擦头呢。」' },
    ch3_sayo_word: { name: '小夜的证言', icon: 'testimony',
      desc: '小夜：「21:50 我去了女浴。更衣处没有人。大浴池里一滴水也没有，池底的瓷砖是干的。挂塞子的钩子空着，塞子连链子都不见了，我只好冲了个淋浴～。还有，后门边挂着的一件雨衣，湿淋淋的，还在往下滴水。」' },
    ch3_ema_word: { name: '江间的证言', icon: 'testimony',
      desc: '江间：「21:20，我拿着浴巾去了女浴。更衣处一个人也没有。我放了一池热水，泡了大约二十分钟。头发没擦干就出来了，外面冷，我急着回去。21:40 回到中央看守所。」' },
    ch3_bath: { name: '女浴的大浴池', icon: 'generic',
      desc: '女浴的大浴池，池底和池壁都是干的，瓷砖的缝里积着一点灰。池底的排水孔敞着。墙上挂塞子的铁钩空着。热水龙头的周围也是干的。' },
    ch3_raincoat: { name: '浴场后门的雨衣', icon: 'raincoat',
      desc: '浴场后门边挂钩上的酒店备用透明雨衣。下午四点半已经湿过一次，21:50 小夜看见它又在滴水，深夜还是潮的。下摆沾着中庭红褐色的泥水，还粘着一片碎落叶。从浴场后门出去，沿着中庭的屋檐，能走到每一舍的侧门。' },
    ch3_patrol_log: { name: '蜂谷的巡视日志', icon: 'logbook',
      desc: '锅炉房的巡视日志，蜂谷每小时记一次。雨量（每小时）：17:00 61 毫米，21:00 62 毫米，22:00 68 毫米，23:00 65 毫米。备注：「17:00 中庭积水多，排水沟下水慢（落叶？雨小了再捅）」「18:00 浴场清扫，塞子挂回」「22:00 热水：少量（淋浴）」。21:00 那一格的热水栏是空的。' },
    ch3_catchment: { name: '采光井的汇水（蜂谷的证言）', icon: 'testimony',
      desc: '蜂谷：「第二间那口采光井，接的是五舍屋顶一段落水管，还有暗房头顶那一小块中庭。排水沟通着，中庭的水都让沟分走了；沟一堵，那一块的水全往井里灌。屋顶加中庭，拢共七十来个平方。」' },
    ch3_uniforms: { name: '排水沟里的旧囚衣', icon: 'cloth',
      desc: '中庭排水沟的格栅底下，塞着五六件灰蓝色的旧囚衣，泡得发胀，把沟堵得死死的。是浴场更衣处当抹布用的那一摞。袖子和下摆被剪开过，剪口又直又齐，像是用尺子比着剪的。' },
    ch3_leafnet: { name: '采光井的落叶网', icon: 'generic',
      desc: '第二间暗房那口采光井的绿色落叶网。本该罩在中庭地面的铁格栅上，却被拆了下来，卷成一卷，塞在墙角的排水管后面。四个固定的铁钩被一一掰开过——不是风刮走的。' },
    ch3_scissors: { name: '江间的解剖剪', icon: 'scissors',
      desc: '江间随身工具包里的一把解剖剪，刃很长，尖头是圆的。刃的根部卡着几根灰蓝色的棉纤维。江间说：「剪过绷带。」绷带是白的。' },
    ch3_recant: { name: '鉴定撤回意见书（2006）与城之内的便条', icon: 'dossier',
      desc: '城之内房里，一只写着「杜鹃」的信封。里面是一份复印件：江间晶子 2006 年写给再审法院的「鉴定撤回意见书」——「1994 年的鉴定结论有误。现场毛发为剃发后长出的短发，与被告人的毛发不一致。」右上角盖着城之内律师事务所的收文章。旁边一行手写：「这东西不必转交。——城」' },
    ch3_scrapbook: { name: '吉良的剪报本', icon: 'scrapbook',
      desc: '吉良从 1994 年带到现在的剪报本。1996 年地方法院门口的一张照片上，城之内的脸被红笔打了个叉。往后翻，黑须、御堂的照片上也有红叉，旁边都写着同一行小字：「拒绝采访」。' },
    ch3_ema_notebook: { name: '江间的原始鉴定笔记（1994）', icon: 'hair',
      desc: '江间藏了十四年的科搜研鉴定笔记，1994 年 8 月的那一页：「现场毛发三根。长约 3 毫米的毛干，断面平齐——推测为剃发后长出的短发。被告人毛发长约 5 厘米。特征：不一致。」「不一致」三个字上，后来没有任何涂改。' }
  },

  explore: {
    ch3_day: {
      title: '9月22日 午后·自由行动',
      mode: 'free',
      start: 'dining',
      places: ['dining', 'kitchen', 'rotunda', 'front_desk', 'wing2', 'courtyard', 'bath', 'boiler_room', 'workshop', 'punish_corridor', 'chapel', 'solitary'],
      custom: {
        wing2: { bg: 'cellblock', name: '二舍走廊', area: 'wings' }
      },
      weather: 'storm',
      spots: {
        dining: [
          { anchor: 'windows', label: '雨打的高窗', run: 'ch3_d_window' },
          { anchor: 'radio', label: '旧收音机', run: 'ch3_d_radio' }
        ],
        kitchen: [
          { anchor: 'stove', label: '灶台上的大锅', run: 'ch3_d_stove' },
          { anchor: 'flour', label: '面粉袋', run: 'ch3_d_flour' },
          { anchor: 'back_door', label: '后门', run: 'ch3_d_kback' }
        ],
        rotunda: [
          { anchor: 'clock', label: '杜鹃钟', run: 'ch3_d_clock' },
          { anchor: 'chairs', label: '十四把椅子', run: 'ch3_d_chairs' },
          { anchor: 'watch_platform', label: '看守台', run: 'ch3_d_platform' },
          { anchor: 'speaker', label: '广播喇叭', run: 'ch3_d_speaker' }
        ],
        front_desk: [
          { anchor: 'key_board', label: '钥匙板', run: 'ch3_d_keys' },
          { anchor: 'phone', label: '黑色电话', run: 'ch3_d_phone' }
        ],
        wing2: [
          { anchor: 'end_window', label: '走廊尽头的高窗', run: 'ch3_d_w2window' },
          { anchor: 'cells_left', label: '二舍五号的门', run: 'ch3_d_emadoor' }
        ],
        courtyard: [
          { anchor: 'drain', label: '排水沟', run: 'ch3_d_cdrain' },
          { anchor: 'lightwell', label: '采光井的格栅', run: 'ch3_d_clight' },
          { anchor: 'wings', label: '各舍的侧门', run: 'ch3_d_cwings' },
          { anchor: 'gallows_gate', label: '刑场的院门', run: 'ch3_d_cgate' }
        ],
        bath: [
          { anchor: 'tub', label: '大浴池', run: 'ch3_d_tub' },
          { anchor: 'plug_hook', label: '挂钩上的塞子', run: 'ch3_d_plug' },
          { anchor: 'back_door', label: '后门的挂钩', run: 'ch3_d_bback' },
          { anchor: 'baskets', label: '更衣处的架子', run: 'ch3_d_rags' }
        ],
        boiler_room: [
          { anchor: 'log_board', label: '巡视日志', run: 'ch3_d_log' },
          { anchor: 'rain_gauge', label: '雨量计', run: 'ch3_d_gauge' }
        ],
        workshop: [
          { anchor: 'photo', label: '「优秀作品」的照片', run: 'ch3_d_wphoto' },
          { anchor: 'ledger', label: '工具借用簿', run: 'ch3_d_ledger' }
        ],
        punish_corridor: [
          { anchor: 'doors', label: '四扇铁门', run: 'ch3_d_pdoors' },
          { anchor: 'door2', label: '第二间', run: 'ch3_d_pdoor2' },
          { anchor: 'drain', label: '走廊的排水沟', run: 'ch3_d_pdrain' },
          { anchor: 'library_door', label: '书库的门', run: 'ch3_d_library' }
        ],
        chapel: [
          { anchor: 'altar', label: '佛坛', run: 'ch3_d_altar' },
          { anchor: 'organ', label: '风琴', run: 'ch3_d_organ' }
        ],
        solitary: [
          { anchor: 'door', label: '独居房的铁门', run: 'ch3_d_sdoor' }
        ]
      },
      people: {
        dining: [ { char: 'hina', run: 'ch3_p_hina', x: 300 }, { char: 'kira', run: 'ch3_p_kira', x: 150 }, { char: 'kashiwagi', run: 'ch3_p_kashiwagi', x: 410 } ],
        kitchen: [ { char: 'ema', run: 'ch3_p_ema', x: 200 } ],
        rotunda: [ { char: 'mido', run: 'ch3_p_mido', x: 120 } ],
        wing2: [ { char: 'jonouchi', run: 'ch3_p_jono', x: 370 } ],
        boiler_room: [ { char: 'hachiya', run: 'ch3_p_hachiya', x: 240 } ],
        chapel: [ { char: 'enjo', run: 'ch3_p_enjo', x: 260 } ],
        solitary: [ { char: 'kuzumi', run: 'ch3_p_kuzumi', x: 150 }, { char: 'arisaka', run: 'ch3_p_arisaka', x: 330 } ]
      },
      done: { need: ['flag:ch3_d_hina', 'flag:ch3_d_jono', 'flag:ch3_d_hachiya', 'flag:ch3_d_ema', 'flag:ch3_d_kira', 'flag:ch3_d_plug'],
              run: 'ch3_day_end', prompt: '天色暗得像夜里。晚饭前，还有一点时间。' }
    },

    ch3_inv: {
      title: '9月23日 0:40·搜查开始',
      mode: 'investigate',
      start: 'pcor',
      places: ['pcor', 'pcell', 'cyard', 'bath', 'boiler_room', 'jroom', 'eroom', 'kroom', 'rotunda', 'broadcast_room', 'dining'],
      custom: {
        pcor: { bg: 'punish_corridor', variant: 'flood', name: '惩罚房走廊（五舍半地下）', area: 'wings' },
        pcell: { bg: 'punish_cell', name: '惩罚房·第二间', area: 'wings' },
        cyard: { bg: 'courtyard', variant: 'flood', name: '中庭', area: 'yard' },
        jroom: { bg: 'cell', name: '客房（二舍六号·城之内）', area: 'wings' },
        eroom: { bg: 'cell', name: '客房（二舍五号·江间）', area: 'wings' },
        kroom: { bg: 'cell', name: '客房（一舍三号·吉良）', area: 'wings' }
      },
      filter: 'night',
      weather: 'storm',
      spots: {
        pcor: [
          { anchor: 'bolt2', label: '第二间的门闩', run: 'ch3_i_bolt' },
          { anchor: 'slot2', label: '送饭口', run: 'ch3_i_slot' },
          { anchor: 'doors', label: '其他三间', run: 'ch3_i_others' },
          { anchor: 'drain', label: '走廊的排水沟', run: 'ch3_i_cdrainc' },
          { anchor: 'library_door', label: '书库门口', run: 'ch3_i_library' },
          { anchor: 'steps', label: '水泥台阶', run: 'ch3_i_steps' }
        ],
        pcell: [
          { anchor: 'bed', label: '铁床边的城之内', run: 'ch3_i_body' },
          { anchor: 'walls', label: '墙上的水线', run: 'ch3_i_walls' },
          { anchor: 'lightwell', label: '采光井口', run: 'ch3_i_well' },
          { anchor: 'drain', label: '排水孔', run: 'ch3_i_hole' },
          { anchor: 'door', label: '门的内侧', run: 'ch3_i_door' },
          { x: 110, y: 232, label: '漂着的信封', run: 'ch3_i_envelope' }
        ],
        cyard: [
          { anchor: 'drain', label: '排水沟的格栅', run: 'ch3_i_ydrain' },
          { anchor: 'lightwell', label: '采光井', run: 'ch3_i_ylight' },
          { anchor: 'wings', label: '五舍的侧门', run: 'ch3_i_yside' }
        ],
        bath: [
          { anchor: 'tub', label: '大浴池', run: 'ch3_i_tub' },
          { anchor: 'plug_hook', label: '空着的挂钩', run: 'ch3_i_hook' },
          { anchor: 'back_door', label: '后门的雨衣', run: 'ch3_i_raincoat' },
          { anchor: 'baskets', label: '更衣处的架子', run: 'ch3_i_rags' }
        ],
        boiler_room: [
          { anchor: 'log_board', label: '巡视日志', run: 'ch3_i_log' },
          { anchor: 'boiler', label: '锅炉的热水阀', run: 'ch3_i_hotwater' }
        ],
        jroom: [
          { anchor: 'desk', label: '书桌', run: 'ch3_i_jdesk' },
          { anchor: 'latch', label: '门闩', run: 'ch3_i_jlatch' },
          { anchor: 'bed', label: '床', run: 'ch3_i_jbed' }
        ],
        eroom: [
          { anchor: 'desk', label: '工具包', run: 'ch3_i_pouch' },
          { anchor: 'pillow', label: '枕边的番号卡', run: 'ch3_i_ecard' },
          { anchor: 'sink', label: '洗手池', run: 'ch3_i_esink' }
        ],
        kroom: [
          { anchor: 'desk', label: '桌上的剪报本', run: 'ch3_i_scrap' },
          { anchor: 'bed', label: '床脚的鞋', run: 'ch3_i_kshoes' }
        ],
        rotunda: [
          { anchor: 'chairs', label: '昨夜的座位', run: 'ch3_i_seats' },
          { anchor: 'clock', label: '杜鹃钟', run: 'ch3_i_clock' }
        ],
        broadcast_room: [
          { anchor: 'laptop', label: '笔记本电脑', run: 'ch3_i_laptop' },
          { anchor: 'zone_panel', label: '分区开关板', run: 'ch3_i_zone' }
        ],
        dining: [
          { anchor: 'table', label: '两只可可杯', run: 'ch3_i_cups' }
        ]
      },
      people: {
        cyard: [ { char: 'hachiya', run: 'ch3_q_hachiya', x: 150 } ],
        eroom: [ { char: 'ema', run: 'ch3_q_ema', x: 380 } ],
        rotunda: [ { char: 'kira', run: 'ch3_q_kira', x: 100 }, { char: 'mido', run: 'ch3_q_mido', x: 250 }, { char: 'kashiwagi', run: 'ch3_q_kashiwagi', x: 400 } ],
        dining: [ { char: 'sayo', run: 'ch3_q_sayo', x: 160 }, { char: 'hina', run: 'ch3_q_hina', x: 330 } ],
        broadcast_room: [ { char: 'enjo', run: 'ch3_q_enjo', x: 120 } ]
      },
      done: { need: ['ch3_chain', 'ch3_cell', 'ch3_body', 'ch3_note', 'ch3_envelope', 'ch3_photos', 'ch3_rainfigure', 'ch3_towel',
                     'ch3_sayo_word', 'ch3_ema_word', 'ch3_bath', 'ch3_raincoat', 'ch3_patrol_log', 'ch3_catchment',
                     'ch3_uniforms', 'ch3_leafnet', 'ch3_scissors', 'ch3_recant', 'ch3_scrapbook', 'flag:ch3_q_hina'],
              run: 'ch3_inv_end', prompt: '窗外的雨声小了一点。天快亮了——回中央看守所吧？' }
    }
  },

  games: {
    // 1. 意外？——门闩上缠着三圈铁链
    ch3_g1: {
      type: 'debate', title: '证言交锋',
      ammo: ['ch3_chain', 'ch3_note', 'ch3_cell', 'ch3_envelope', 'ch3_broadcast'],
      lines: [
        { who: 'kashiwagi', expr: 'sad', text: '城之内女士是{自己走下去的}吧。她晚饭时就说了，不想和我们这些人待在一起。' },
        { who: 'hachiya', expr: 'think', text: '那几扇铁门老得掉渣，闩松垮垮的。门一撞，{闩自己就落进去了}——以前就出过这种事！' },
        { who: 'enjo', expr: 'sad', text: '暗房是隔音的。她在里面呼救，{谁也听不见}……这是何等的不幸。' },
        { who: 'mido', expr: 'think', text: '若是意外，本庭便{无人可审}。' }
      ],
      answer: { line: 1, weak: 0, ammo: 'ch3_chain' },
      hint: '闩「自己落进去」，是可能的。可是那根闩上，还多了一样东西。',
      wrong: '……不对。要驳倒的是「意外」。门外的闩上，留着谁的手的痕迹？'
    },
    // 2. 吉良的照片——二十分钟，对不上
    ch3_g2: {
      type: 'frames', title: '照片逐张', src: '吉良的数码相机',
      prompt: '江间老师说「二十分钟就满了」——那么门是 23:20 前后关上的。八张照片里，有哪一张和「二十分钟」对不上？',
      frames: [
        { tc: '23:12:40', bg: 'punish_corridor', variant: 'flood', dark: true, ch: 'DSC_0430',
          text: '从台阶顶上往下拍。水泥台阶上淌着一层水，走廊尽头的灯泡昏黄。闪光灯只照亮了最下面三级台阶，再往里是一片黑。' },
        { tc: '23:15:05', bg: 'punish_corridor', variant: 'flood', dark: true, ch: 'DSC_0431',
          text: '走廊的天花板特写。一道裂缝在滴水，水珠挂成一排。画面边缘，一只手电的光斑照在湿漉漉的墙上。' },
        { tc: '23:17:31', bg: 'punish_corridor', variant: 'flood', dark: true, ch: 'DSC_0432',
          text: '走廊地上的排水沟。水满到沟沿，打着旋往下灌，漂着烟头和碎叶。走廊的地面湿了一大片。' },
        { tc: '23:20:12', bg: 'punish_corridor', variant: 'flood', dark: true, ch: 'DSC_0433',
          text: '尽头书库的门。门槛前积了一摊水。门开着一条缝，里面堆着纸箱，看不清。' },
        { tc: '23:23:48', bg: 'punish_cell', dark: true, ch: 'DSC_0434',
          text: '第一间暗房的里面（门开着）。天花板角落的采光井口往下滴水，地上只有薄薄一层水，排水孔「咕嘟咕嘟」地把水吞下去。铁床是干的。' },
        { tc: '23:26:02', bg: 'punish_corridor', variant: 'flood', dark: true, ch: 'DSC_0435',
          text: '从第一间门口往走廊里面拍。闪光灯只照到两米远，第二间的门隐在暗处，看得见门闩横着的影子，插着。' },
        { tc: '23:29:17', bg: 'punish_corridor', variant: 'flood', dark: true, ch: 'DSC_0436',
          text: '第二间的门的特写。门的半腰，送饭口的铁盖板被顶开一条缝，水从缝里往外喷，喷出一尺多远。再往上，门板和门框上沿之间的缝里，水也一线一线地渗下来。闩柄上缠着一圈一圈的铁链。' },
        { tc: '23:31:40', bg: 'punish_corridor', variant: 'flood', dark: true, noise: true, ch: 'DSC_0437',
          text: '画面糊成一片，斜着。只看得出是台阶，和一只踩在台阶上的运动鞋——拍的人在跑。' }
      ],
      answer: 6,
      hint: '二十分钟灌满的话，门关上九分钟以后，水该涨到哪里？门的上沿是多高？',
      wrong: '……不对。要找的是一张能看出「门里的水有多深」的照片。'
    },
    // 3. 推理回廊：雨量与进水
    ch3_g3: {
      type: 'logic', title: '推理回廊',
      questions: [
        { q: '蜂谷先生的巡视日志：21:00 62 毫米，22:00 68 毫米，23:00 65 毫米。每小时落下来的雨，大约有多深？', opts: ['约 6.5 厘米', '约 65 厘米', '约 6.5 米'], a: 0 },
        { q: '排水沟堵住以后，第二间的采光井接住了约七十平方米的雨。一小时灌进暗房的水是——', opts: ['约 0.45 立方米', '约 4.5 立方米', '约 45 立方米'], a: 1 },
        { q: '第二间暗房：两米乘两米四。它的地面面积是——', opts: ['2.4 平方米', '4.8 平方米', '8.8 平方米'], a: 1 },
        { q: '每小时 4.5 立方米的水，灌进地面 4.8 平方米的房间。水面每小时上升——', opts: ['约九厘米', '约九十多厘米', '约四米'], a: 1 },
        { q: '城之内女士身高一米六四，站在约四十厘米高的铁床上，又不会游泳。水深到两米，就没过了她的口鼻。从地面涨到两米，要——', opts: ['约二十分钟', '约一小时', '约两小时十分'], a: 2 },
        { q: '她在 23:40 前后溺亡。那么，暗房的门被关上、水开始积起来，是在——', opts: ['23:20 前后', '21:30 前后', '零时前后'], a: 1 }
      ],
      hint: '雨量是「深度」。乘上接雨的面积，就是水的体积；再除以房间的地面，就是水涨的高度。',
      wrong: '……算错了。一步一步来：深度 × 面积 = 体积，体积 ÷ 地面 = 高度。'
    },
    // 4. 出示证据：21:30
    ch3_g4: {
      type: 'present',
      prompt: '城之内女士是在 21:30 走进那间暗房的——能说明这一点的东西是——',
      answer: 'ch3_note',
      hint: '那么讨厌我们的人，为什么会在暴雨的夜里，一个人走到五舍的地下去？',
      wrong: '……不对。是什么，把她叫去了那里？'
    },
    // 5. 指认：21:20～21:40 不在的人
    ch3_g5: {
      type: 'pick',
      prompt: '昨晚 21:20 到 21:40，不在中央看守所的人是——',
      options: ['kira', 'ema', 'hachiya', 'kashiwagi', 'enjo', 'hina'],
      answer: 'ema',
      hint: '那二十分钟里，柏木先生、蜂谷先生、吉良小姐、圆城先生在打牌。御堂先生在一旁，雏小姐坐在钟下面。谁说了一句「我去去就回」？',
      wrong: '……不，那时候，这个人就在我眼前。'
    },
    // 6. 调书对照：小夜 vs 江间
    ch3_g6: {
      type: 'compare', title: '证言对照',
      prompt: '把小夜的证言和江间老师的证言对照着读。右边哪一处，和左边对不上？',
      left: { title: '乌丸小夜的证言（9 月 22 日 21:50）', lines: [
        '21:50，我去了女浴。',
        '更衣处的竹篮都是空的，一个人也没有。',
        '大浴池里一滴水也没有，池底的瓷砖是干的，白白的。',
        '挂塞子的钩子空着，塞子连着链子一起不见了。',
        '没办法，我只好冲了个淋浴～。',
        '后门边挂着的一件雨衣，湿淋淋的，还在往下滴水。'
      ] },
      right: { title: '江间晶子的证言（9 月 22 日 21:20～21:40）', lines: [
        '21:20，我拿着{浴巾}去了女浴。',
        '更衣处{一个人也没有}，很安静。',
        '我{放了一池热水}，泡了大约二十分钟。',
        '头发{没擦干}就出来了——外面冷，我急着回去。',
        '{21:40} 回到了中央看守所。'
      ] },
      answer: { line: 2, weak: 0 },
      hint: '二十分钟前放满、泡过、放掉的一池热水——十分钟以后，池底会是什么样子？',
      wrong: '……这一处，和小夜说的并不矛盾。'
    },
    // 7. 出示证据：塞子在哪里
    ch3_g7: {
      type: 'present',
      prompt: '18:00 挂回钩子上、21:50 就不见了的女浴的塞子——它现在在哪里？',
      answer: 'ch3_chain',
      hint: '一个带铁链的橡胶塞。昨晚，有一个地方的排水孔被堵住了。',
      wrong: '……不对。那只塞子，我们在零点二十分亲眼见过。'
    },
    // 8. 证言交锋：湿头发
    ch3_g8: {
      type: 'debate', title: '证言交锋',
      ammo: ['ch3_towel', 'ch3_raincoat', 'ch3_bath', 'ch3_patrol_log', 'ch3_photos'],
      lines: [
        { who: 'ema', expr: 'normal', text: '塞子不见了，是在我{洗完以后}的事。我走的时候，它还挂在钩子上。' },
        { who: 'ema', expr: 'think', text: '我回来的时候，头发是湿的——{那是洗澡弄湿的}。各位都看见了。' },
        { who: 'kashiwagi', expr: 'think', text: '说的也是……浴场到这里，{一路都有屋顶}，淋不着雨。' },
        { who: 'enjo', expr: 'sad', text: '江间施主{一向爱干净}。贫僧也见她每晚都去浴场。' }
      ],
      answer: { line: 1, weak: 0, ammo: 'ch3_towel' },
      hint: '洗完澡、头发湿着出来的人，手边一定有一样东西。',
      wrong: '……不对。头发是什么弄湿的——她带去的那样东西，说得比她清楚。'
    },
    // 9. 出示证据：剪开囚衣的东西
    ch3_g9: {
      type: 'present',
      prompt: '把那几件旧囚衣剪得又直又齐、塞进排水沟的人，手里拿着的东西是——',
      answer: 'ch3_scissors',
      hint: '剪口像用尺子比过一样直。这座监狱里，谁随身带着一把好剪刀？',
      wrong: '……不对。剪刀的刃上，会留下布的痕迹。'
    },
    // 10. 对峙：江间
    ch3_g10: {
      type: 'rebuttal', who: 'ema',
      blades: ['关上门的那一刻，就已经动手了', '落叶网是被人拆下来的', '小夜 21:50 看见池子是干的'],
      lines: [
        { expr: 'normal', text: '七濑君。我 21:40 以后，{一直和各位坐在一起}。' },
        { expr: 'think', text: '她是 {23:40 才死的}。那个时候，我就坐在这里，你们每一个人都看着我。' },
        { expr: 'sad', text: '{采光井进水}，是这座百年的老房子自己的毛病。这样的雨，哪里都在漏。' }
      ],
      answer: { line: 1, weak: 0, blade: 0 },
      hint: '一个从外面闩上、谁也打不开的房间。水一厘米一厘米地涨——凶手是在哪一刻杀了她？',
      wrong: '……不，这一刀砍不倒她。她最后的盾牌，是「死亡的时刻」。'
    },
    // 11. 真相重演
    ch3_g11: {
      type: 'reconstruct',
      panels: [
        { text: '午饭时，凶手把一张印刷体的字条塞进城之内的门缝：「21:30 五舍惩罚房。【？】在我手里。」', opts: ['1994 年鉴定的原始笔记', '杜鹃的真名', '吉良的底片'], a: 0 },
        { text: '16:00，凶手披上浴场后门的雨衣，把剪开的【？】塞进中庭的排水沟，又拆下采光井的落叶网。', opts: ['浴巾', '旧囚衣', '报纸'], a: 1 },
        { text: '21:20，凶手说「去洗个澡」，拔走了女浴大浴池的【？】，从浴场后门出去，沿着中庭的屋檐走到五舍。', opts: ['热水阀', '橡胶塞', '排水沟的格栅'], a: 1 },
        { text: '凶手用塞子塞住第二间暗房的排水孔，把铁链从【？】穿到门外，在床上放了一个装着白纸的信封。', opts: ['送饭口', '采光井', '门缝底下'], a: 0 },
        { text: '21:30，城之内走进暗房去拿信封。凶手关上门，插上铁闩，把铁链在闩上【？】。', opts: ['剪断了', '缠了三圈', '扔进了排水沟'], a: 1 },
        { text: '21:40，凶手回到中央看守所。头发被雨淋湿了，肩上的浴巾却是【？】的。', opts: ['湿', '干', '破'], a: 1 },
        { text: '采光井每小时灌进约 4.5 立方米的雨水。暗房里的水一点一点地涨，约【？】后涨到了两米。', opts: ['二十分钟', '两小时十分', '五个小时'], a: 1 },
        { text: '23:40 前后，城之内溺亡。凶手在中央看守所，和所有人坐在一起。后来她对我们说：「【？】就满了。」', opts: ['二十分钟', '一个钟头', '三个钟头'], a: 0 }
      ]
    },
    // 12. 投票
    ch3_g12: {
      type: 'vote',
      prompt: '把城之内礼子关进暗房的人是——请投下你的一票。',
      options: ['ema', 'kira', 'hachiya', 'kashiwagi', 'enjo', 'hina', 'mido'],
      answer: 'ema'
    }
  },

  script: String.raw`

# ch3_start
@title 第三章|暗房
@bgm stop
@poem 三声杜鹃，雨落进暗房，\n敲门的人没人回答。
@bg rotunda
@weather storm
@caption 9月22日 12:40 中央看守所
@bgm rainy
@se thunder
: 雨砸在穹顶上。不是落，是砸——像有人在头顶的木板上一把一把地撒碎石。
: 第二次审判结束，还不到一个钟头。十四把椅子仍旧围成一圈，有五把空着。
: 黑须的、鬼塚的。久住的、有坂的。还有一把，是谁也不愿意坐的被告席。
> 有坂先生被带进独居房之前，回头看了我一眼。
> 「七濑先生，你说，我和你有什么不一样？」
> ——我没有回答他。我到现在也回答不出来。
@show sayo[normal] C
sayo: 律君。张嘴～
ritsu: ……
: 小夜把半块巧克力塞进律的手心，自己咬着另一半。
sayo: 不想说话的时候，就吃甜的。这是乌丸家的家规～
ritsu: 什么时候定的。
sayo[smile]: 刚刚～
@hide
: 杜鹃钟下面，雏还站在柱子旁边。审判结束的时候，她又去拨了一次分针。现在钟走得很准，钟摆上那朵小小的雏菊，一下一下地晃。
@se door
@show hachiya[angry] C
hachiya: 他娘的，这是要把整座山冲下来啊！
: 蜂谷从五舍那边的铁栅门钻进来，连胶靴里都灌满了水，往地上一跺，溅出一圈泥点。
hachiya: 大侦探，锅炉房的雨量计，十二点那一格，四十五毫米！一个钟头！
hachiya: 这才中午。台风的屁股还没过来呢。
ritsu: 发电机呢？
hachiya: 油够。我盯着呢，一个钟头记一回，不敢偷懒。
hachiya[sad]: ……现在这破地方，就剩我一个打杂的了。
@hide
@show jonouchi[normal] L
: 二舍的铁栅门边，城之内礼子抱着手臂靠在墙上。银灰色的短发一丝不乱。
jonouchi: 两个杀人犯已经关起来了。剩下的人里，还有一个戴面具的。
jonouchi: 七濑侦探，你打算等到第几个人被淹死、被吊死，才把那只杜鹃揪出来？
@show hina[normal] R
: 她说话的时候，眼睛看着柱子边的雏。
: 雏没有回头。
jonouchi: ……也罢。我回房间了。今天谁也别来敲我的门。
@hide jonouchi
@hide hina
: 她的鞋跟敲着铁栅门前的地砖，走进了二舍。
@show sayo[think] C
sayo: ……「淹死」呢。
sayo: 下一句歌词，是「雨落进暗房」吧？
ritsu: 嗯。
sayo[sad]: 律君，今天这雨……我有点不喜欢。
@hide
@se thunder
> 三声杜鹃，雨落进暗房，敲门的人没人回答。
> 杜鹃把歌词寄在前面，然后等着有人替它把这一句唱完。
@caption 9月22日 午后 不归谷监狱
: 下午过得很慢。雨一刻也没有停过，窗外白茫茫一片，四点刚过天就暗了下来。
: 律在监狱里走着。他想在天黑以前，把每一扇门都看一遍。
@explore ch3_day

// ================= 日常·调查点 =================

# ch3_d_window
: 食堂的高窗外面就是中庭。雨水在碎石地上横着流，汇成一条一条浑黄的小河。
: 远处刑场的内墙在雨幕里只剩一道灰影。中庭的另一头，五舍那边的地面积水最深，水面上打着一个一个的旋。
> 水在往那个角落里走。
@return

# ch3_d_radio
@se wind
: 律拧开那台旧收音机。杂音里，断断续续地漏出一个播音员的声音。
: 「……台风十三号……移动缓慢……中部山区今夜……每小时降雨量可能超过六十毫米……请勿靠近河流与低洼……」
: 接着又是一片沙沙声。律把它关了。
@return

# ch3_d_stove
: 灶台上炖着一大锅汤。萝卜、土豆、胡萝卜，切得一样大小，一块一块码在汤里，像是用尺子比过的。
: 锅边的砧板上放着一把菜刀，刀刃擦得干干净净。
@return

# ch3_d_flour
: 角落的面粉袋。袋口扎着，比两天前瘪了一截。
: 鬼塚撒在三舍走廊上的那一层，就是从这里舀的。
> 「谁来过，一目了然。」——他是这么说的。
@return

# ch3_d_kback
: 厨房的后门。门上的小窗外是后院的柴堆，雨把柴堆上的塑料布打得噼啪作响。
: 第一章那件黄色的雨衣，就是在这堆柴下面找到的。
@return

# ch3_d_clock
@if ch3_d_clock_done -> ch3_d_clock2
@set ch3_d_clock_done
: 胡桃木的杜鹃钟。屋檐下的小门关着，钟摆上刻着一朵雏菊。
: 现在是四点五十一分。律对了一下自己的手表——四点五十二分。
> 中午刚拨过，已经慢了将近一分钟。
> 一天慢三四分钟。所以每一次审判结束，雏都要去拨它。
@return

# ch3_d_clock2
: 钟摆一下一下地晃。小门后面，那只木头杜鹃在等下一个整点。
@return

# ch3_d_chairs
: 十四把椅子，椅背上贴着称呼番号。
: 所长室。三舍八号。宿直。一舍四号。——空着的椅子，一天比一天多。
: 二舍六号的椅子还在原处。城之内坐的时候，总是把椅子往外挪半尺，离旁边的人远一点。
@return

# ch3_d_platform
: 看守台。值班桌上摊着第二章的值班日志，「0:35 江间老师返回，异常无」那一行，被律用铅笔圈了起来。
: 挂警棍的钩子空着。警棍现在是证据，锁在前台。
: 今晚，没有人提值班的事。
@return

# ch3_d_speaker
: 墙上的广播喇叭。现在它是安静的。
: 每天零点，它会念一遍称呼番号。不回答的人——就是出了事的人。
@return

# ch3_d_keys
: 前台墙上的钥匙板。每间客房两把钥匙，一把挂在这里，一把在客人身上。
: 律数了一下：二舍六号的那一把挂着，二舍五号的也挂着。
: 五舍半地下的惩罚房没有钥匙——那几扇门是从走廊一侧用铁闩闩上的，用不着钥匙。
@return

# ch3_d_phone
: 黑色的老电话。律拿起听筒，里面什么声音也没有。
: 接线箱的线是十九日夜里被剪断的。从那以后，这座山谷就只剩下雨声。
@return

# ch3_d_w2window
: 二舍走廊尽头的高窗。木百叶窗关得严严实实，可风从缝里钻进来，呜呜地响。
: 窗台上积了一小摊水。
@return

# ch3_d_emadoor
: 二舍五号。江间晶子的房间。门关着，门牌下面贴着一张小小的手写便签：「厨房 16:30～」
: 字很工整，每一笔都一样长。
@return

# ch3_d_cdrain
@weather storm
: 中庭的排水沟。铁格栅上压着一层落叶和泥。
: 律蹲下来看——雨水漫过格栅，却不往下走，只在上面打转，然后顺着地势，往五舍那边流过去。
: 格栅底下好像塞着什么东西，黑乎乎的一团。雨太大，看不清。
> 序章导览的时候，这条沟下水很快。
@return

# ch3_d_clight
@weather storm
: 中庭的角落，五舍的墙根下。地面上嵌着一块铁格栅，比周围的碎石地低一截——这是半地下惩罚房的采光井口。
: 中庭的积水正打着旋，从四面八方往这块格栅里灌。
: 律记得，导览那天，这块格栅上罩着一层绿色的落叶网。
: 现在格栅光秃秃的。落叶和泥水，直接往下掉。
@return

# ch3_d_cwings
@weather storm
: 一舍到五舍，每一舍靠中庭的一头都有一扇小小的侧门，外面是一条窄窄的屋檐。
: 侧门都没有上锁。导览那天久住说过：「以前是为了出操。现在是为了逃生。」
: 沿着屋檐走，不用穿过中央看守所，也能从一舍走到五舍。只是这样的雨，屋檐下也会淋湿半边身子。
@return

# ch3_d_cgate
@weather storm
: 刑场的院门。铁门锁着。雨水从门上的铁锈里渗出来，红红的一道。
: 门里面，就是那块踏板。
@return

# ch3_d_tub
: 女浴的大浴池。现在池子是空的、干的，池底的排水孔敞着。
: 墙上贴着一张蜂谷写的纸：「热水请节约！用的人自己放，用完拔塞子放掉，塞子挂回钩子。——发电机」
> 「发电机」署名，倒是很像他。
@return

# ch3_d_plug
@set ch3_d_plug
: 浴池边的铁钩上，挂着大浴池的排水塞。
: 拳头大的一个黑色橡胶塞，连着一根一米多长的铁链。链子末端的铜环上，用钉子刻着一个「女」字。
: 律提起来掂了掂。很沉。塞进排水孔里，大概怎么拔都很费劲。
@return

# ch3_d_bback
: 浴场的后门。门边一排挂钩，挂着几件酒店备用的透明雨衣。
: 最靠门的那一件，湿淋淋的，下摆还在往地上滴水，地砖上积了一小摊。
> 下午有人穿着它出去过。
: 推开后门，外面就是中庭的屋檐。雨横着打进来。
@return

# ch3_d_rags
: 更衣处的角落，一个木架子。上面叠着一摞灰蓝色的旧囚衣，当抹布用。
: 架子上最上面的一层空出了一块，叠痕还压在木板上。
@return

# ch3_d_log
: 锅炉房墙上的巡视日志板，夹着一沓记录纸。蜂谷的字歪歪扭扭，可是一格也没有空。
: 「13:00 雨量 48 毫米　发电机 油位 4/5」
: 「14:00 雨量 52 毫米」「15:00 雨量 55 毫米」「16:00 雨量 58 毫米　加油（满）」
: 「17:00 雨量 61 毫米　中庭积水多，排水沟下水慢（落叶？雨小了再捅）」
> 一个钟头，六十毫米。
@return

# ch3_d_gauge
: 锅炉房的窗外装着一个雨量计，旁边的读数表是铜的，指针一格一格地爬。
: 「这东西是以前监狱的气象观测用的，」蜂谷说过，「准得很。」
@return

# ch3_d_wphoto
: 木工场墙上泛黄的照片：「优秀作品　2003」。照片里是那座杜鹃钟，刚刚上过漆。
: 照片的角落里，有一只入了镜的手——手腕很瘦，袖口沾着刨花。
@return

# ch3_d_ledger
: 工具借用簿。最后一条还是第一章之前的。久住收监以后，工具架的锁归蜂谷管。
: 「锥子　1　凿子　3　刨子　2　剪刀　1」——数目都对得上。
@return

# ch3_d_pdoors
: 五舍半地下。低矮的水泥走廊，一侧四扇厚铁门，门上都有送饭口，铁闩在走廊这一侧。
: 门都敞着。每一间的天花板角落都有一口采光井，雨水从格栅上滴下来，落进地上的排水孔，咕嘟咕嘟地被吞下去。
: 导览那天久住说过：「隔音。里面喊破喉咙，楼上也听不见。」
@return

# ch3_d_pdoor2
@if ch3_d_pdoor2_done -> ch3_d_pdoor2b
@set ch3_d_pdoor2_done
: 第二间。门边钉着一块生锈的铁牌：「第二室　二·〇×二·四」
: 里面比别的三间更暗。天花板角落的采光井口，水滴得比别处密，滴答、滴答，连成了线。
: 地上的排水孔在吞水，吞得很急。靠墙一张矮矮的铁床，离地四十厘米上下。
> 采光井的格栅在中庭最低的那一块地底下。
@return

# ch3_d_pdoor2b
: 第二间的采光井，滴得比别处密。排水孔在吞水。
@return

# ch3_d_pdrain
: 走廊地上的排水沟，水流得哗哗响。这里比楼上冷，水泥墙上渗着一层水珠。
@return

# ch3_d_library
: 走廊尽头是书库的门。门开着一条缝，里面一股霉味，堆满了装旧档案的纸箱。
: 门后很窄，站一个人刚好。
@return

# ch3_d_altar
: 教诲堂的佛坛。供花已经蔫了。佛坛下面一排抽屉，最下面的一只拉手被摸得发亮。
@return

# ch3_d_organ
: 一架旧风琴。律按下一个键，风箱里吐出一口潮湿的气，没有声音。
@return

# ch3_d_sdoor
: 四舍二楼，独居房。铁门从外面锁着，门上只有一个小小的窥视孔。
: 久住和有坂，各在一间里。昼夜不灭的小灯，从窥视孔里漏出一点黄光。
@return

// ================= 日常·人物 =================

# ch3_p_hina
@if ch3_d_hina -> ch3_p_hina2
@set ch3_d_hina
@se door
: 食堂的门被推开，带进一股冷雨。
@show hina[sad] C
: 是雏。她从中庭那边回来，灰色的开衫湿透了，长长的刘海贴在额头上，往下滴水。手里拿着一小把被雨打蔫的雏菊。
@show sayo[surprise] L
sayo: 雏酱！你去哪里了，淋成这个样子～
hina: ……无缘墓。我想给他们换一下花。
hina: 墙角那边的风太大了，伞撑不住。
sayo: 真是的。坐下坐下，毛巾——
: 小夜从椅背上抓起一条干毛巾，不由分说地按在雏的头上，像擦一只淋湿的小猫一样揉起来。
hina[surprise]: 乌、乌丸小姐，我自己来……
sayo[smile]: 不行～。头发湿着会感冒的。
: 小夜把毛巾拿开，用手指替她把湿透的刘海往两边拨开。
: 雏的左眉上，有一道细细的、发白的旧疤。
sayo: 啊，这里有一道小小的疤呢～
hina: ……小时候摔的。
: 雏低下头，自己用手把刘海拨了回去，盖得严严实实。
@set ch3_scar_seen
sayo: 摔得很疼吧？
hina: 不记得了。……很久以前的事。
@hide
@show sayo[normal] C
: 小夜去厨房倒了一杯热茶回来，塞进雏的手里。雏用两只手捧着杯子，指尖还在发白。
sayo: 雏酱，你看，这样的天气真讨厌～。我小时候最喜欢夏天的夜祭了，可是只要一下雨，就全泡汤了。
sayo: 浴衣的带子我总是系不好，每年都要妈妈帮忙。
@show hina[normal] R
hina: 那年夏天我六年级。第一次自己系浴衣的带子，系了一个钟头……
: 雏的话停住了。
: 她看着杯子里的茶，过了一会儿，才轻轻地说：
hina: ……我是说，小时候的事。
@set ch3_sixth_grade
sayo[smile]: 雏酱也有那样的时候呀～。我还以为你从小就什么都会呢。
hina[smile]: ……没有的事。
@hide
> 那年夏天。
> 她说「那年」的时候，好像说的是某一个确定的夏天。
@return

# ch3_p_hina2
@show hina[normal] C
hina: ……乌丸小姐的茶，很烫。
hina: 七濑先生，钟又慢了一点。晚上我再去拨。
@hide
@return

# ch3_p_kira
@if ch3_d_kira -> ch3_p_kira2
@set ch3_d_kira
@show kira[normal] C
: 吉良把相机抵在食堂的窗玻璃上，对着中庭咔嚓咔嚓地按快门。
kira: 啊，侦探先生！你看你看，这雨——「百年监狱，暴雨围城」！标题我都想好了！
ritsu: 你还在写报道？
kira[smile]: 记者嘛，人在哪里，稿子就在哪里。等救援一到，我就是全日本唯一的现场目击者！
kira: ……说是这么说。
kira[sad]: 老实说，我怕得要死。死了两个人了，七濑老师。两个！
: 她放下相机，从腋下抽出那本胖胖的剪报本，拍了拍封面。
kira: 「盂兰盆之鬼」这个名字，是我起的。1994 年，我二十八岁，跑社会版的新人。
kira: 那时候觉得，这个名字起得真好。读者一看就记住了。
kira[think]: 杜鹃给我的罪状是：「你给一个活人起了一个鬼的名字」。……鬼的名字啊。
@show kira[normal] C
kira: 对了对了！刚才四点多的时候，我在这儿拍雨景，看见中庭里有个人。
kira: 披着那种透明雨衣，在排水沟那边弯着腰，蹲了好一会儿。太远了，看不清是谁——
kira: 我拍下来了！可惜糊得一塌糊涂。大概是蜂谷先生在通沟吧？这种天还干活，真敬业。
> 四点多。中庭。透明雨衣。
@hide
@return

# ch3_p_kira2
@show kira[normal] C
kira: 晚上我想去五舍地下拍几张进水的照片。「暗房」嘛，歌词里都写了。
kira[smile]: 独家，独家～。……你可别告诉御堂先生，他会瞪我。
@hide
@return

# ch3_p_kashiwagi
@if ch3_d_kashi_done -> ch3_p_kashiwagi2
@set ch3_d_kashi_done
@show kashiwagi[normal] C
: 柏木坐在长桌的尽头，面前一只茶杯，杯子里不是茶。
kashiwagi: 七濑先生。来一口？厨房的料理酒，难喝得要命。
ritsu: 不用了。
kashiwagi[sad]: 也是。侦探要清醒。律师嘛……国选的律师，醉着醒着都一样。
kashiwagi: 有坂那孩子，1994 年在法庭上作证的时候，我是辩护人。我问了他三个问题。
kashiwagi: 三个。就三个。剩下的时间，我在看表。
: 他把杯子里的东西一口喝干，咂了咂嘴。
kashiwagi: 今晚，我跟大家待在一起。一个人待着的话，会想起太多事情。
@hide
@return

# ch3_p_kashiwagi2
@show kashiwagi[normal] C
kashiwagi: 七濑先生，人老了，就只剩下两件事：喝酒，和后悔。
kashiwagi: 我比较擅长前一件。
@hide
@return

# ch3_p_ema
@if ch3_d_ema -> ch3_p_ema2
@set ch3_d_ema
@show ema[normal] C
: 江间站在灶台前，把切好的土豆一块一块放进锅里。白大褂换成了一条深色的围裙。
ema: 七濑君。晚饭还要一个钟头。今天轮到我和乌丸小姐。
: 她的袖口湿了一圈，颜色比别处深。
ritsu: 袖子湿了。
ema: 洗菜的时候溅的。这里的水龙头，水压很不稳定。
ema: ……土豆切成二点五厘米见方，炖四十分钟刚好。我做饭，和做实验差不多。
ema[think]: 人会说谎，数字不会。这是我当鉴定员时，前辈教我的第一句话。
ritsu: 江间老师收到的番号卡上，写的是什么？
: 江间切菜的手停了一下。
ema: 「你在报告上改了一个字。」
ema[sad]: ……七濑君。有些字，一旦写下去，就会自己长大。长成一个人的一辈子。
: 她不再说话。刀落在砧板上，一下，一下，间隔分毫不差。
@hide
@return

# ch3_p_ema2
@show ema[normal] C
ema: 汤还要炖一会儿。七濑君，饿了的话，柜子里有饼干。
@hide
@return

# ch3_p_mido
@if ch3_d_mido_done -> ch3_p_mido2
@set ch3_d_mido_done
@show mido[normal] C
: 御堂坐在轮椅上，停在十四把椅子的圆圈外面。膝上的毛毯滑下来一角，他没有去拉。
mido: 七濑君。今日的审判，你做得很好。
mido: 老朽在法庭上坐了三十二年。有一件事，比你更清楚。
mido[think]: 法庭上最难推翻的，不是证人，也不是自白。
mido: 是专家。
mido: 证人会忘，被告会改口。专家说一句「科学上可以认定」，法官便睡得着觉。
ritsu: 您是说，1994 年？
mido: ……老朽什么也没有说。
: 他把毛毯拉回膝上，闭上了眼睛。
@hide
@return

# ch3_p_mido2
@show mido[normal] C
mido: 今晚，大家不要分开。老朽晚饭时会提出来。
@hide
@return

# ch3_p_jono
@if ch3_d_jono -> ch3_p_jono2
@set ch3_d_jono
@show jonouchi[normal] C
: 二舍六号的门口，城之内正低头看着一张小纸片。
: 听见脚步声，她把纸片对折，飞快地塞进外套的内袋里。
jonouchi: ……七濑侦探。我说过，今天谁也别来敲我的门。
ritsu: 我没有敲。我只是路过。
jonouchi: 你们侦探的「路过」，和记者的「偶然」，一个意思。
: 走廊尽头的百叶窗被风撞得哐哐响。城之内朝那边看了一眼，嘴角往下撇了撇。
jonouchi: 这种雨。我小时候，家门口的河涨过一次水，漫进了屋里。
jonouchi: 我不会游泳。到现在也不会。……这跟你有什么关系。
ritsu: 城之内律师。您收到的番号卡上，写的是什么？
jonouchi[angry]: 「你把一张纸锁进了柜子。」——满意了？
jonouchi: 律师的柜子里，锁着几百张纸。杜鹃想要哪一张，让他自己来拿。
@hide
: 门在律的面前关上了。门闩「咔」的一声，从里面插上。
> 内袋里的那张纸，是她自己的东西吗？
@return

# ch3_p_jono2
: 二舍六号的门关着，门闩插着。里面没有声音。
@return

# ch3_p_hachiya
@if ch3_d_hachiya -> ch3_p_hachiya2
@set ch3_d_hachiya
@show hachiya[normal] C
: 发电机轰轰地响。蜂谷趴在油箱边上，拿一块脏毛巾擦着油位表。
hachiya: 哟，大侦探。来看我这条老狗干活？
ritsu: 中庭的排水沟堵了。
hachiya[angry]: 可不是！五点钟我从窗口看了一眼，水全淤在那儿了。早上还好好的！
hachiya: 我想去捅，刚一出门，帽子就飞了，人差点也飞了。等雨小一点再说吧。
hachiya: 怪事，那沟我上个月才掏过一遍落叶。
ritsu: 吉良小姐说，四点多看见有人在排水沟边上。是您吗？
hachiya[surprise]: 我？我一下午都在跟这破锅炉较劲，屁股都没离开过这块地。
hachiya: 下午来过这儿的，就江间老师一个。三点前后吧，跑来问我雨量——一个钟头几毫米、哪个钟头最大，问得可细了。
hachiya: 说是写什么论文要用的数字。教授就是教授。
: 蜂谷用大拇指指了指墙上的日志板。
hachiya: 我一个钟头记一回：雨量、油位、热水。热水也得记——一池热水，锅炉要烧半个钟头，发电机吃不消。
hachiya[sad]: 以前在拘留所……算了，不说了。
@hide
@show hachiya[think] C
hachiya: 哦对了，五舍底下那几间暗房，大侦探你别往里钻。
hachiya: 第二间那口采光井，正好在中庭最低的那一块底下。听以前的看守说，七几年下大雨的时候，倒灌过一回。
hachiya: 排水孔吞不过来，里面关着的那个家伙站在床上喊了一夜。——命大，没淹死。
hachiya: 久住那个木头导览的时候说到一半不说了，就是这个事。
@hide
@return

# ch3_p_hachiya2
@show hachiya[normal] C
hachiya: 一个钟头记一回，记到我死为止。……呸呸呸，不吉利。
@hide
@return

# ch3_p_enjo
@if ch3_d_enjo_done -> ch3_p_enjo2
@set ch3_d_enjo_done
@show enjo[normal] C
: 教诲堂里，圆城跪坐在佛坛前。念珠一颗一颗地从他的指间滑过去。
: 黑色作务衣的袖子放得很长，盖住了手腕。
enjo: 七濑施主。外面风雨大，进来坐吧。
enjo: 贫僧在为黑须施主、鬼塚施主念经。……也为有坂施主，和久住施主。
ritsu: 为凶手也念？
enjo: 佛前没有凶手，只有众生。
: 念珠停了一下，又接着滑动。
enjo[sad]: 「三声杜鹃，雨落进暗房。」——暗房，就是五舍地下的惩罚房吧。
enjo: 贫僧在这里做教诲师的时候，下过一次去。那里很黑，很静。人在里面，听得见自己的心跳。
enjo: 敲门的人没人回答……
: 他没有说完，低下头，又念起经来。
@hide
@return

# ch3_p_enjo2
@show enjo[normal] C
enjo: 南无……七濑施主，雨夜不要独行。
@hide
@return

# ch3_p_kuzumi
@if ch3_d_kuzumi_done -> ch3_p_kuzumi2
@set ch3_d_kuzumi_done
: 律凑到窥视孔前。久住背对着门，站得笔直，像在站岗。
kuzumi: ……七濑先生吗。
ritsu: 您怎么知道？
kuzumi: 脚步。在这里待久了，谁走过走廊，听得出来。
kuzumi: 雨夜，惩罚房的采光井会进水。我当看守的时候，大雨夜要下去巡两次。
kuzumi: 现在，没有人巡了。
: 他沉默了一会儿。
kuzumi: 七濑先生。每天早上九点三十三分，我的手还是会自己抬起来。
kuzumi: 在这里，也一样。
@return

# ch3_p_kuzumi2
: 窥视孔后面，久住仍然背对着门，站得笔直。
@return

# ch3_p_arisaka
@if ch3_d_arisaka_done -> ch3_p_arisaka2
@set ch3_d_arisaka_done
: 另一扇铁门后面，有坂坐在薄薄的被褥上，抱着膝盖。眼镜放在矮桌上。
arisaka: ……七濑先生。
arisaka: 刚才雏小姐来过。给我送了一杯水。她什么也没说。
arisaka[sad]: 我杀了鬼塚先生，她却给我送水。……我不明白。
arisaka: 七濑先生，你明白吗？
ritsu: ……我也不明白。
arisaka: 是吗。……那就好。至少，不是只有我一个人不明白。
@return

# ch3_p_arisaka2
: 有坂抱着膝盖，没有抬头。
@return

// ================= 傍晚 =================

# ch3_day_end
@bg rotunda
@weather storm
@caption 9月22日 17:50 中央看守所
@bgm rainy
: 天黑透了。穹顶上的雨声大得盖过了发电机的嗡嗡声。
: 厨房里飘来炖菜的味道。晚饭六点半开始。在那之前，还有一点时间。
@freetime 2
@goto ch3_dinner

// ================= 夜 =================

# ch3_dinner
@bg dining
@caption 9月22日 18:30 食堂
@bgm prison
: 长桌上摆着一大锅炖菜和一筐面包。九个人，坐得稀稀拉拉。
: 小夜盛汤，江间分面包。每一片面包，切得一样厚。
@show sayo[smile] L
sayo: 今天的炖菜是江间老师掌勺的哦～，土豆块大小都一样，我量过！
@show ema[normal] R
ema: 二点五厘米。这样熟得均匀。
@hide
: 城之内最后一个进来，在离所有人最远的一头坐下，只盛了半碗汤。
: 吉良咬着面包，眼睛一直在往她那边瞟。过了一会儿，终于憋不住了。
@show kira[normal] L
kira: 城之内律师。我想问一句——1994 年，鸣泷一树的自白调书，是您亲自看过才起诉的吗？
@show jonouchi[normal] R
jonouchi: 吃饭的时候问这个？你们周刊的人，连饭都要拿来写。
kira: 我是认真的。我打算写一篇「十四年后的盂兰盆之鬼」，每一个人都要写。
jonouchi[angry]: 你敢在你那本下三滥的周刊上写我一个字，我就让它关门。
jonouchi: 我在检察厅二十年，在律师会十年。告倒一本周刊，用不了一个月。
kira[angry]: 您又来了！1996 年在法院门口，我把话筒递过去，您就是这副表情，说「无可奉告」！
jonouchi: 你那本剪报本里，我的脸上画着红叉吧。我见过。
@se glass
: 吉良把汤匙往碗里一摔，汤溅到了桌布上。
kira: ……画了又怎样！
@hide
@get ch3_quarrel
@show mido[normal] C
mido: 够了。
: 御堂的声音不大，可是整张桌子一下子安静了。
mido: 诸位。前天夜里，值班的人杀了人。从今晚起，值班一事，作罢。
mido: 老朽提议：今晚所有人待在中央看守所，彼此看着，一直到零点点名。点名之后，各自回房，闩上门。
@show kashiwagi[normal] R
kashiwagi: 赞成。我正好不想一个人待着。
@hide kashiwagi
@show jonouchi[normal] R
jonouchi: 我不参加。
jonouchi: 和一群杀人犯、证人、记者坐在一个圈里过夜——我宁可一个人锁在房里。
jonouchi: 我的门闩在里面。谁也别来敲。
@hide
: 她放下汤匙，站起来，看了一眼手腕上那块结实的手表，走出了食堂。
: 二十几秒后，中央看守所那边传来二舍铁栅门开合的声音。
@show sayo[think] C
sayo: ……城之内律师，汤都没喝完呢。
ritsu: 嗯。
@hide
> 她看了手表。像是在算什么时间。
@goto ch3_evening

# ch3_evening
@bg rotunda
@caption 9月22日 20:30 中央看守所
@bgm rainy
: 看守台上点着发电机供电的工作灯，十四把椅子的圆圈中间，蜂谷搬来一张小桌子。
: 柏木、蜂谷、吉良、圆城围着小桌打牌。御堂的轮椅停在旁边，看着。雏坐在杜鹃钟下面的椅子上，膝上放着一个文件夹。
: 江间坐在圆圈的另一边，翻着一本旧杂志。律和小夜坐在看守台的台阶上。
@show sayo[smile] C
sayo: 律君，要不要赌巧克力～？我还有三块。
ritsu: 你会输光的。
sayo: 那就输给你嘛～
@hide
@se clock
: 20:55，蜂谷扔下牌：「到点了，记日志去。」披上雨衣往锅炉房跑。21:05 他湿淋淋地回来：「六十二毫米！」
@caption 9月22日 21:20 中央看守所
: 21:20，江间合上杂志，站了起来。
@show ema[normal] C
ema: 我去洗个澡。身上冷得厉害。
@show sayo[normal] R
sayo: 江间老师，要我陪你去吗～？一个人不安全。
ema: 不用。二十分钟就回来。
ema: 浴场离这里不远，路上都有灯。
@hide
: 她拿起叠在椅子上的浴巾，从管理栋那边的走廊出去了。
: 牌局还在继续。柏木输了，蜂谷在骂人，吉良笑得很大声，圆城赢了也不笑。御堂一直看着。雏一页一页地翻着文件夹。
: 没有人离开。
@caption 9月22日 21:40 中央看守所
@se door
: 21:40，江间回来了。
@show ema[normal] C
: 她的头发湿漉漉地贴在额头和脖子上，发梢还在往下滴水。肩上搭着一条浴巾，叠得方方正正。
ema: 浴池的水很热。好多了。
@hide
: 她回到原来的椅子上坐下，重新翻开那本旧杂志。
@caption 9月22日 21:50 中央看守所
@show sayo[smile] C
sayo: 我也去泡一下～。律君，不许偷看哦。
ritsu: 谁要看。
@hide
: 21:50，小夜抱着毛巾出去了。
@caption 9月22日 22:10 中央看守所
@se door
@show sayo[angry] C
sayo: 讨厌讨厌讨厌～！
sayo: 大浴池的塞子不见了！连链子一起！池子里干巴巴的，根本没法放水！
sayo: 我只好冲了个淋浴，冷死我了～
@show hachiya[angry] R
hachiya: 放屁！我六点刚把那浴场刷了一遍，塞子是我亲手挂回钩子上的！
@hide hachiya
@show kira[smile] R
kira: 说不定是杜鹃拿去了～「雨落进暗房」嘛，它要塞住哪里的水——
@show kashiwagi[sad] L
kashiwagi: 吉良小姐，这个笑话不好笑。
@hide
@show sayo[think] C
sayo: ……还有啊，后门那件雨衣湿嗒嗒的，谁这种天气还出去过呀～
@hide
: 江间低着头翻她的杂志，没有说话。
: 21:55，蜂谷又去了一趟锅炉房。22:05 回来：「六十八！他娘的，越下越大了！」
@caption 9月22日 23:08 中央看守所
: 22:55 到 23:05，蜂谷第三次跑去锅炉房：「六十五。总算没再涨。」
@show kira[normal] C
kira: 我去五舍地下拍几张进水的照片。「暗房」嘛，现在不拍，就没机会了。
@show mido[angry] R
mido: 一个人？
kira[smile]: 我是记者嘛。二十分钟就回来。
@hide
: 23:08，吉良挎着相机，从五舍的铁栅门出去了。
@caption 9月22日 23:30 中央看守所
@show sayo[smile] C
sayo: 律君，我和雏酱去食堂煮可可～。大家都要喝吧？
@show hina[normal] R
hina: ……我去帮乌丸小姐。
@hide
: 23:30，小夜和雏一起去了管理栋的食堂。
@caption 9月22日 23:37 中央看守所
@se door
@show kira[shock] C
: 23:37，吉良回来了。脸色白得像纸，运动鞋湿透了，相机紧紧抱在怀里。
ritsu: 拍到了？
kira: ……没、没什么好拍的。全是水。
: 她在牌桌边坐下，手指一直在抖。柏木递给她一杯「茶」，她一口喝了下去，呛得直咳嗽。
@hide
> 二十分钟就回来。她去了将近半个钟头。
@caption 9月22日 23:45 中央看守所
@bgm stop
@wait 400
@se cuckoo
: 三声布谷。广播喇叭里，那个平板的、合成的声音。
cuckoo: 三号房，没有回答。
@se cuckoo_tune
: 八音盒的旋律响了几小节，断了。
: 中央看守所里，谁也没有动。
@get ch3_broadcast
@show kira[shock] C
kira: 三、三号房……？
kira: 一舍三号……是我的房间！是在说我吗！？
@show enjo[sad] R
enjo: 三舍……也是三。贫僧的房间，在三舍。
@hide enjo
@show kashiwagi[think] R
kashiwagi: 不，是「三」吧。三声杜鹃。第三个人……
@hide
@se footsteps
: 走廊那边传来脚步声。小夜端着托盘跑进来，雏跟在她身后。托盘上的可可洒了一半。
@show sayo[shock] C
sayo: 律君！刚才的广播——我们在食堂听见了！
@show hina[normal] R
hina: ……「没有回答」。
@hide
> 小夜和雏，刚才两个人在食堂。
> 其余的人，全在我眼前。
> ——三号房。城之内律师住的，是二舍六号。
@caption 9月23日 0:00 中央看守所
@bgm tension
@se cuckoo
cuckoo: 点名。
: 番号一个一个念了下去。一舍一号，一舍二号，一舍三号。每一个都有人应「到」。吉良的声音在发抖。
cuckoo: 二舍一号。
mido: 到。
cuckoo: 二舍五号。
ema: 到。
cuckoo: 二舍六号。
@wait 1500
: 没有人回答。
cuckoo: 二舍七号。
kashiwagi: ……到。
: 点名念完了。喇叭「咔」的一声，安静了。
@show hachiya[shock] C
hachiya: 城之内那个女人……锁在房里，听不见吧？
ritsu: 去看看。
@hide
@bg cellblock
@caption 9月23日 0:04 二舍走廊
@se knock
: 二舍六号的门，一推就开了。门闩没有闩。
: 房间里没有人。床铺得整整齐齐，台灯关着。桌上放着她的公文包。
> 她说过，门闩在里面，谁也别来敲。
> ——可是她自己出去了。
@show hachiya[think] C
hachiya: 大侦探……这雨，五舍地下怕是淹了。
hachiya: 惩罚房那地方，第二间那口井……
ritsu: 走。
@hide
: 律和蜂谷往五舍跑。其余的人分头去找：柏木和圆城去一舍、三舍，小夜和雏去管理栋，江间说去浴场那边看看。御堂留在中央看守所。
: 吉良站在原地，脸色比刚才更白。
@goto ch3_found

# ch3_found
@bg punish_corridor flood
@filter night
@caption 9月23日 0:20 五舍半地下·惩罚房走廊
@bgm horror
@se water
: 水泥台阶上淌着水。走到最下面一级，水没过了脚踝，冷得刺骨。
: 走廊的灯泡在头顶摇晃。四扇铁门里，三扇敞着。
: 第二间的门关着。门的半腰，送饭口的盖板缝里，水一股一股地往外喷。
@show hachiya[shock] C
hachiya: ……他娘的。
: 门闩插着。闩柄上，一圈一圈地缠着一根铁链，铁链从送饭口钻进门里去。
hachiya: 谁、谁把链子缠在这上面的！
: 蜂谷扑上去解链子。手冻得发僵，铁链湿滑，他骂着，一圈，两圈，三圈。
@se latch
: 他抓住闩柄，用力一拔。
@shake
@se splash
: 门被水从里面撞开了。
: 齐胸高的水墙冲出来，把两个人撞倒在走廊的积水里。水哗哗地流进排水沟，流上台阶，流过脚边。
@hide
: 过了很久，水才流得慢下来。
: 律爬起来，走进那间房。
@bg punish_cell
@bgm stop
: 很小的房间。手电筒的光照过去，墙上全是湿的，一直湿到离天花板很近的地方。
: 铁床边，城之内礼子仰面躺在剩下的一层积水里。
: 银灰色的短发散开着。眼睛半睁着，望着天花板角落的那口采光井。雨水还在从那里往下滴。
@wait 800
: 律跪下去，摸她的脖子。很冷。什么也没有。
> 「敲门的人，没人回答。」
@bgm sad
@se footsteps
: 台阶上有人跑下来。江间、柏木、圆城。小夜和雏。吉良最后一个，扶着墙，站在台阶顶上，不肯下来。
@show ema[normal] C
ema: ……让我看看。
: 江间蹚着水走进来，蹲在城之内身边。她的动作很稳，像在一间明亮的解剖室里。
ema: 溺死。口鼻有细小的泡沫，指甲里有水泥的碎屑。两手的指节都擦破了——她敲过门，敲过墙。
ema: 体温，尸僵的程度……死后四十分钟左右。23:40 前后。
@show kashiwagi[shock] R
kashiwagi: 四十分钟……我们那时候，就在楼上……
@hide kashiwagi
: 江间站起来，用手电照了照天花板角落的采光井，又照了照墙上的水痕。
: 台阶顶上，吉良的声音发着抖传下来：
kira{台阶上的声音}: 我……我 23:10 到 23:35 就在这条走廊里……我什么也……
ema: ……吉良小姐，你一直在这里？
: 江间停了一下。
ema: 这么小的房间，这样的雨——二十分钟就满了。
ema: 门是在她死前二十分钟左右关上的。23:20 前后。
@get ch3_twenty
@hide
: 所有的人，都慢慢地抬起头，看向台阶顶上。
: 吉良抱着相机，往后退了一步。
@show sayo[sad] C
sayo: ……律君。
ritsu: 嗯。
ritsu: 谁也别碰这间房里的东西。天亮以前，我要把这里查清楚。
ritsu: 每个人的房间，也请让我看一看。两个人一组，谁也不要落单。
@hide
@show hachiya[sad] C
hachiya: ……那个女人，嘴那么毒。
hachiya: 可是让人在这种地方……他娘的。
@hide
@caption 9月23日 0:40 惩罚房走廊
@bgm investigate
@explore ch3_inv

// ================= 搜查·调查点 =================

# ch3_i_bolt
@if has:ch3_chain -> ch3_i_bolt2
: 第二间门外的铁闩。蜂谷拔开以后，闩柄上还挂着那根铁链，刚才解下来的三圈，在闩柄上留下了三道擦亮的痕迹。
: 律顺着铁链往门里看。链子从送饭口穿进去，垂到地上，在积水里一直拖到房间中央的排水孔。
: 另一头，是一个拳头大的黑色橡胶塞，死死地塞在排水孔里。律用力拔了两下，才拔出来。
: 链子末端的铜环上，刻着一个「女」字。
> 女浴大浴池的塞子。
> 塞子在房间里面，链子缠在门外的闩上。——塞住排水孔的人，是从门外插上了闩。
@get ch3_chain
@return

# ch3_i_bolt2
: 铁闩、铁链、橡胶塞。塞子在里面，链子在外面。
@return

# ch3_i_slot
: 送饭口的铁盖板。从走廊一侧往上掀，从里面推不开。
: 铁链穿过的地方，盖板合不严，留着一指宽的缝。水就是从这条缝里喷出来的。
: 律把手伸进送饭口——够不到地面，离排水孔还远得很。
> 塞子不是从这里塞进去的。是有人先进了房间，塞好塞子，再把链子从里面递出来。
@return

# ch3_i_others
: 第一、第三、第四间，门都敞着。地上只有薄薄一层水，排水孔还在咕嘟咕嘟地往下吞。
: 每一间的天花板角落都有采光井，都在滴水。可是只有第二间，灌满了。
@return

# ch3_i_cdrainc
: 走廊的排水沟，水流得很急，满到了沟沿。刚才从第二间冲出来的水，大半是从这里走掉的。
@return

# ch3_i_library
: 走廊尽头的书库门。门后那一小块地面上，留着一对湿鞋印，重重叠叠，像是有人在这里站了很久，换过好几次脚。
: 鞋印已经被后来的水泡得模糊了。看不出鞋码。
> 站在这里，可以看见整条走廊，走廊上的人却看不见门后。
@return

# ch3_i_steps
: 通往楼上的水泥台阶。台阶顶上是五舍一楼，往左是木工场，往右是通中庭的侧门。
: 吉良下来、上去，都走的是这里。
@return

# ch3_i_body
@if has:ch3_body -> ch3_i_body2
: 城之内的遗体。小夜找来一条毯子，盖到她的胸口。
: 银灰色的短发贴在脸颊上。外套湿透了，扣子扣得整整齐齐。两手的指节擦破了，指甲劈了一片——不是挣扎，是敲。
: 左手腕上，那块结实的防水手表还在走，秒针一格一格地跳。0:52。分秒不差。
> 表没有停。它什么也不能告诉我。
@get ch3_body
@return

# ch3_i_body2
@if has:ch3_note -> ch3_i_body3
: 律轻轻翻开她外套的前襟。内袋里有一张纸，泡烂了一半。
: 是下午在二舍走廊，她慌忙塞进去的那一张。
@letter 21:30　五舍惩罚房。\n1994 年鉴定的原始笔记在我手里。\n——一个知道的人
: 印刷体，铅笔写的。一笔一画，像是比着字帖描出来的。看不出是谁的字。
> 21:30。她是被叫来的。
> 「1994 年鉴定的原始笔记」——她来这里，是为了把它拿走。或者，毁掉。
@get ch3_note
@return

# ch3_i_body3
: 城之内的遗体。小夜替她合上了眼睛。手表还在走。
@return

# ch3_i_walls
@if has:ch3_cell -> ch3_i_walls2
: 律用手电照着墙。水泥墙上，一圈新的水线，又湿又亮，离天花板大约六十厘米。
: 门边的铁牌：「第二室　二·〇×二·四」。天花板很低，伸手差不多能摸到——两米六。
: 铁床靠着墙，离地四十厘米上下。城之内站在上面，头顶离天花板还有半米。
> 水到两米。她站在床上，踮着脚，水也到了下巴。她不会游泳。
@get ch3_cell
@return

# ch3_i_walls2
: 水线离天花板大约六十厘米。两米乘两米四，两米六高。
@return

# ch3_i_well
: 天花板角落的采光井口，铁格栅外面是一条斜斜往上的水泥井道，通到中庭的地面。
: 雨水还在往下灌，夹着泥沙和碎叶。手电往上照，井口外面只看见一团黑，和不停落下来的水。
@return

# ch3_i_hole
: 地上的排水孔。塞子被拔掉以后，剩下的积水正打着旋往下走，咕嘟、咕嘟。
: 孔的边缘有一圈新鲜的擦痕，是橡胶塞被硬塞进去时蹭出来的。
@return

# ch3_i_door
: 门的内侧，是一整块铁皮。离地一米五到一米八的高度上，铁皮上的锈被擦掉了一大片，凌乱的，一片叠着一片。
: 再往上，天花板的水泥上也有。
: 律没有再看下去。
@return

# ch3_i_envelope
@if has:ch3_envelope -> ch3_i_envelope2
: 房间的角落里，漂着一个泡软了的牛皮纸信封。封口没有封。
: 里面是三张对折的白纸。律一张一张打开——一个字也没有。
> 她就是为了这个，走进了这间房。
@get ch3_envelope
@return

# ch3_i_envelope2
: 三张白纸。什么也没有写。
@return

# ch3_i_ydrain
@if has:ch3_uniforms -> ch3_i_ydrain2
@weather storm
: 中庭已经成了一片浅湖。律蹚过去，跪在排水沟的格栅边，把手伸进泥水里。
: 格栅底下，塞着一团软乎乎的东西。他用力扯——扯出来一件，又一件。
: 灰蓝色的旧囚衣。五件，六件，泡得发胀，把沟塞得死死的。
: 袖子和下摆被剪开过。剪口又直又齐，一刀到底，一点毛边也没有。
> 不是风刮进去的。是一件一件塞进去的。
@get ch3_uniforms
@return

# ch3_i_ydrain2
: 拔掉囚衣的排水沟，咕咚咕咚地吞着水。中庭的水面，慢慢地退了一点。
@return

# ch3_i_ylight
@if has:ch3_leafnet -> ch3_i_ylight2
@weather storm
: 五舍墙根的采光井格栅。中庭的积水还在往这里灌，打着漩涡。
: 律在墙角的落水管后面，摸到一卷湿透的绿色网子。
: 是采光井的落叶网。卷得好好的，塞在管子后面。网边四个固定用的铁钩，每一个都被掰开过。
@get ch3_leafnet
@return

# ch3_i_ylight2
: 格栅光秃秃的。水往井里灌。
@return

# ch3_i_yside
@weather storm
: 五舍的侧门。没有锁。门里就是通往半地下的水泥台阶。
: 门口的屋檐下，地上全是泥水，一层叠一层的脚印——今晚从这里进出的人，不止一个。
: 沿着屋檐往左，雨水里隐约看得见浴场后门的灯。往右，是二舍的侧门。
@return

# ch3_i_tub
@if has:ch3_bath -> ch3_i_tub2
: 女浴的大浴池。池底和池壁都是干的，瓷砖的缝里积着一点灰。
: 律摸了摸池底。没有一点潮气。热水龙头的出水口周围，也是干的。
: 淋浴那一边的地上倒是湿的——小夜冲过淋浴。
> 江间老师说，她在这里放了一池热水，泡了二十分钟。那是 21:20 到 21:40 的事。
@get ch3_bath
@return

# ch3_i_tub2
: 干的浴池。只有淋浴那一角是湿的。
@return

# ch3_i_hook
: 墙上挂塞子的铁钩，空着。
: 「18:00 浴场清扫，塞子挂回」——蜂谷是这么说的。
@return

# ch3_i_raincoat
@if has:ch3_raincoat -> ch3_i_raincoat2
: 浴场后门边的挂钩上，那件透明的备用雨衣还是潮的。下午四点半律看见它时，它在滴水。小夜说，21:50 它又在滴水。
: 下摆上沾着红褐色的泥水，还粘着一片碎落叶。
: 律推开后门。外面就是中庭的屋檐，雨横着打进来。沿着屋檐往右走，就是五舍的侧门。
> 不穿过中央看守所，也能到五舍。
@get ch3_raincoat
@return

# ch3_i_raincoat2
: 透明的雨衣，下摆的泥水。后门外就是中庭。
@return

# ch3_i_rags
: 更衣处的架子。那一摞旧囚衣，下午就少了一块。
: 架子下面的废纸篓里，有几截剪下来的灰蓝色布条，和一小撮线头。
> 是在这里剪的。
@return

# ch3_i_log
@if has:ch3_patrol_log -> ch3_i_log2
: 锅炉房的巡视日志。蜂谷一个钟头一格，一格也没有空——零点那一格除外。那时候他在找人。
: 「21:00 雨量 62 毫米」「22:00 雨量 68 毫米」「23:00 雨量 65 毫米」
: 备注栏：「17:00 中庭积水多，排水沟下水慢（落叶？雨小了再捅）」「18:00 浴场清扫，塞子挂回」
: 热水栏：「22:00 热水：少量（淋浴）」。21:00 和 21:30 前后，什么也没有记。
@get ch3_patrol_log
@return

# ch3_i_log2
: 一个钟头六十多毫米。蜂谷的字歪歪扭扭，一格也没有空。
@return

# ch3_i_hotwater
: 锅炉侧面的热水压力表。蜂谷说过，一池热水要烧半个钟头，表针会掉一大截。
: 律想起他的话：「热水也得记。」
: 今晚表针掉得最多的一次，是 22:00 前后——小夜的那一次淋浴。
@return

# ch3_i_jdesk
@if has:ch3_recant -> ch3_i_jdesk2
: 二舍六号，城之内的房间。书桌上放着她的公文包。
: 公文包的内层里，有一只写着「杜鹃」两个字的信封，和众人收到的番号卡是同一种打印字。
: 里面是一份复印件。
@letter 鉴定撤回意见书\n致　再审法院\n本人于 1994 年所作之毛发鉴定，结论有误。\n现场毛发为剃发后长出之短发，\n与被告人之毛发不一致。\n2006 年 5 月　江间晶子
: 右上角，盖着一个红色的收文章：「城之内律师事务所　2006.5.19 收」。
: 收文章旁边，一行手写的小字，笔锋锋利：「这东西不必转交。——城」
> 「你把一张纸锁进了柜子。」
> 杜鹃把这张纸，寄给了锁它的人。
@get ch3_recant
@return

# ch3_i_jdesk2
: 鉴定撤回意见书的复印件。「这东西不必转交。」
@return

# ch3_i_jlatch
: 房门内侧的黄铜门闩。没有闩上，也没有坏。
: 她是自己拉开门闩，走出这间房的。门轻轻带上，从外面看，和锁着一样。
@return

# ch3_i_jbed
: 床铺得整整齐齐。枕边放着她的番号卡：「被告人二舍六号：你把一张纸锁进了柜子。」
: 卡的背面，用红笔写着一行字：「诽谤。」
@return

# ch3_i_pouch
@if has:ch3_scissors -> ch3_i_pouch2
: 江间的房间。书桌上放着她随身的皮质工具包，摊开着：镊子、放大镜、几支玻璃滴管、一卷纱布。
: 还有一把解剖剪。刃很长，尖头是圆的，擦得发亮。
: 律把它拿起来，对着台灯看。刃的根部，两片刀刃咬合的地方，卡着几根细细的纤维。
: 灰蓝色的。棉的。
@show ema[normal] C
ema: 那是我剪绷带用的。
ritsu: 绷带是白的。
ema: ……
@hide
@get ch3_scissors
@return

# ch3_i_pouch2
: 解剖剪。刃的根部卡着灰蓝色的棉纤维。
@return

# ch3_i_ecard
: 江间的枕边，放着她的番号卡：「被告人二舍五号：你在报告上改了一个字。」
: 卡片被捏得起了皱，四个角都磨圆了。
@return

# ch3_i_esink
: 洗手池边搭着一条浴巾，叠得方方正正。摸上去是干的。
: 旁边的毛巾架上，另一条毛巾湿透了，皱成一团。
@return

# ch3_i_scrap
@if has:ch3_scrapbook -> ch3_i_scrap2
: 一舍三号，吉良的房间。桌上摊着那本胖胖的剪报本。
: 1994 年的标题一页一页地翻过去：「盂兰盆之鬼」「鬼的自白」「鬼，死刑」。
: 1996 年，地方法院门口的一张照片。城之内的脸上，被红笔打了一个大大的叉。
: 律又往后翻了几页。黑须的照片上，也有一个红叉。御堂的照片上，也有。每一个叉旁边，都写着同一行小字：「拒绝采访」。
@get ch3_scrapbook
@return

# ch3_i_scrap2
: 红叉，和「拒绝采访」。吉良的剪报本。
@return

# ch3_i_kshoes
: 床脚扔着一双湿透的运动鞋，鞋底沾着半地下的灰泥水。
: 鞋帮上的泥只到脚踝。她没有走进过齐胸深的水里。
@return

# ch3_i_seats
: 中央看守所。昨夜打牌的小桌还在，扑克牌散了一桌。
: 律在心里把昨夜的座位摆了一遍。牌桌：柏木、蜂谷、吉良、圆城。旁边：御堂。钟下面：雏。圆圈的另一边：江间。看守台的台阶上：自己和小夜。
: 21:20 到 21:40，这个圈里空出来的位子，只有一个。
@return

# ch3_i_clock
: 杜鹃钟。现在是 1:47。律对了一下手表——1:48。
: 23:45 那一声广播之前，钟没有叫。广播不是钟触发的。
> 是定时的。……谁定的？
@return

# ch3_i_laptop
: 放送室。调音台旁边那台黑色笔记本电脑，屏幕锁着。USB 口上插着一个白色的小盒子。
: 风扇在轻轻地转。它一直开着。
> 23:45，没有人碰过它——所有人都在楼下，或者在食堂。
@return

# ch3_i_zone
: 墙上的分区开关板：一舍、二舍、三舍、四舍、五舍、刑场、管理栋。开关全都拨在「开」。
: 23:45 那句「三号房」，是全监狱一起响的。
@return

# ch3_i_cups
: 食堂的长桌上，两只可可杯，一只喝了一半，一只满着，已经凉透了。
: 小夜说，广播响的时候，她正在往杯子里倒可可，雏站在她旁边。
@return

// ================= 搜查·人物 =================

# ch3_q_hachiya
@if has:ch3_catchment -> ch3_q_hachiya2
@weather storm
@show hachiya[sad] C
: 蜂谷站在采光井的格栅边，雨衣的帽子早就被风掀掉了，光秃秃的头顶淌着水。
hachiya: ……大侦探。我下午就该来捅这条沟的。
hachiya: 我要是来了……
ritsu: 蜂谷先生。第二间这口井，平常接的是哪里的水？
hachiya: 五舍屋顶的一段落水管，喏，就那根。还有暗房头顶上这一小块中庭。
hachiya: 排水沟通着的时候，中庭这块的水都让沟分走了，井里只进落水管那一点，排水孔吞得过来。
hachiya[angry]: 沟一堵——这一块的水，全往井里灌！
hachiya: 屋顶那段，加上这块中庭，拢共七十来个平方。我修过那根落水管，量过的。
@get ch3_catchment
hachiya[sad]: 七几年那回，就是沟堵了。里面那个人站在床上喊了一夜……
hachiya: 那回是排水孔通着的。今晚呢？今晚连孔都塞上了。
@hide
@return

# ch3_q_hachiya2
@show hachiya[sad] C
hachiya: 七十来个平方。沟一堵，全往井里灌。
@hide
@return

# ch3_q_ema
@if has:ch3_ema_word -> ch3_q_ema2
@show ema[normal] C
: 江间坐在自己房间的床沿上，膝上放着一条毛巾，头发已经半干了。
ema: 七濑君。要问我昨晚的事？
ritsu: 21:20 到 21:40，您在哪里？
ema: 女浴。
ema: 21:20，我拿着浴巾去了女浴。更衣处一个人也没有，很安静。
ema: 我放了一池热水，泡了大约二十分钟。头发没擦干就出来了——外面冷，我急着回去。
ema: 21:40 回到了中央看守所。各位都看见了。
@get ch3_ema_word
ritsu: 您在暗房里说，二十分钟就满了。
ema[think]: 这么小的房间，这样的雨。数字不会说谎，七濑君。
ema: 吉良小姐 23:10 到 23:35 一个人在那条走廊里。这也是数字。
@hide
@return

# ch3_q_ema2
@show ema[normal] C
ema: 我泡了二十分钟。二十分钟，和那间房灌满的时间一样长。巧合罢了。
@hide
@return

# ch3_q_kira
@if has:ch3_photos -> ch3_q_kira2
@show kira[shock] C
: 吉良缩在牌桌边的椅子上，相机抱在怀里，像抱着一个婴儿。
kira: 我没有！我没有关那扇门！我只是拍照！
ritsu: 那就让我看看你拍的照片。
kira: ……
: 她犹豫了很久，才把相机递过来。
: 律按着回放键，一张一张往回翻。23:31，23:29，23:26……一直翻到 23:12，台阶。
: 他看了一眼相机的时钟，又看了一眼自己的手表。相机快了四十秒左右。
@get ch3_photos
: 再往前翻，是下午的照片。食堂窗外的雨景，一张又一张。
: 16:04。中庭的深处，一个披着透明雨衣的人影，弯着腰，蹲在排水沟的格栅边。
kira: ……就是这张。我下午说的。我以为是蜂谷先生。
ritsu: 蜂谷先生说，他一下午没离开过锅炉房。
kira[shock]: 那……那是谁？
@get ch3_rainfigure
@hide
@return

# ch3_q_kira2
@if has:ch3_towel -> ch3_q_kira3
@show kira[sad] C
kira: 侦探先生……你也觉得是我吧。大家都是这么看我的。
ritsu: 我只想知道昨晚你看见了什么。从 21:20 开始。
kira: 21:20？那会儿我在打牌啊！输了柏木先生两块巧克力……
kira[think]: 啊，对了。江间老师洗完澡回来那会儿——
kira: 她头发湿得往下滴水，可肩上搭的那条浴巾，叠得方方正正的，一点水都没沾。
kira: 我还想，洗完澡怎么不拿浴巾擦擦头呢。大学教授都这么怪吗？
@get ch3_towel
ritsu: 23:10 到 23:35 呢？你在那条走廊里，听见了什么？
kira[shock]: ……
kira: 什、什么也没听见。全是水声。
: 她把相机抱得更紧了。
@hide
> 她在说谎。
@return

# ch3_q_kira3
@show kira[sad] C
kira: ……我什么也没听见。真的。
@hide
@return

# ch3_q_mido
@show mido[normal] C
mido: 七濑君。江间女士是法医学者。二十分钟，是专家的意见。
mido: 明日的法庭上，你若要推翻它，须有比专家更硬的东西。
mido[sad]: ……城之内检察官。1994 年，她站在老朽的面前，说「科学上可以认定」。
mido: 如今，她自己成了被认定的那一方。
@hide
@return

# ch3_q_kashiwagi
@show kashiwagi[sad] C
kashiwagi: 七濑先生，我从九点到十二点，一步也没离开过那张牌桌。输得精光。
kashiwagi: 城之内……1995 年，她在法庭上把我驳得体无完肤。我那时候恨她。
kashiwagi: 现在……只觉得冷。
@hide
@return

# ch3_q_enjo
@show enjo[sad] C
: 圆城站在放送室的门口，看着那台笔记本电脑。念珠在他的指间停着。
enjo: 七濑施主。23:45 的那一句，贫僧一直在想。
enjo: 「三号房，没有回答。」——杜鹃在看着我们。它知道城之内施主出了事。
enjo: 可是，它为什么说「三号」呢……
@hide
@return

# ch3_q_sayo
@if has:ch3_sayo_word -> ch3_q_sayo2
@show sayo[think] C
sayo: 律君。我想了一下昨晚的事～……不，一点也不好玩。
sayo: 21:50 我去了女浴。更衣处的竹篮都是空的，一个人也没有。
sayo: 大浴池里一滴水也没有，池底的瓷砖是干的，白白的。挂塞子的钩子空着，塞子连链子都不见了。
sayo: 没办法，我只好冲了个淋浴～，冷得要命。
sayo: 还有，后门边挂着的一件雨衣，湿淋淋的，还在往下滴水。我还以为是蜂谷先生的。
@get ch3_sayo_word
ritsu: 池底是干的？
sayo: 嗯。干的。我还蹲下去摸了一下，想看看是不是有人刚用过……
sayo[surprise]: ……啊。
@hide
@return

# ch3_q_sayo2
@show sayo[sad] C
sayo: 池子是干的，律君。干的。
@hide
@return

# ch3_q_hina
@if ch3_q_hina -> ch3_q_hina2
@set ch3_q_hina
@show hina[normal] C
hina: 七濑先生。23:45 的事，乌丸小姐都和你说了吧。
hina: 我们在食堂。她在倒可可，我在旁边。喇叭在门上面。
hina: 「三号房，没有回答。」……
@show sayo[normal] L
sayo: 雏酱一直在我旁边哦。我可以作证～
@hide sayo
hina: ……这么一来，大家就不会再说我是杜鹃了吧。
: 雏说这句话的时候，声音很轻。听不出是高兴，还是别的什么。
@hide
@return

# ch3_q_hina2
@show hina[normal] C
hina: 七濑先生。……钟，明天我会去拨的。
@hide
@return

// ================= 搜查结束 =================

# ch3_inv_end
@bg rotunda
@filter night
@caption 9月23日 3:20 中央看守所
@bgm calm
: 雨声小了一点。穹顶上不再是砸碎石，只是一下一下地敲。
: 众人各自回房，闩上了门。中央看守所里只剩下律和小夜。
@show sayo[sad] C
sayo: 律君。吉良小姐……一直在发抖。
sayo: 她在那条走廊里，待了二十五分钟。
ritsu: 二十五分钟。和「二十分钟」，刚好对得上。
sayo: ……你也这么想？
ritsu: 不。正因为对得上，我才不信。
ritsu: 数字太合适的时候，往往是有人替它挑过。
sayo[smile]: ……嘿嘿。律君说这种话的时候，最像侦探了～
@hide
: 杜鹃钟的钟摆，一下一下地晃。
> 一个从外面闩上的房间。一个塞住的排水孔。一池没有人泡过的热水。
> 还有一张字条：21:30。
@fade out
@caption 9月23日 9:33 中央看守所
@goto ch3_trial

// ================= 审判 =================

# ch3_trial
@bg rotunda
@filter none
@trial on
@caption 9月23日 9:33 中央看守所
@bgm stop
@wait 300
@se cuckoo
cuckoo: 开庭。
cuckoo: 被执行者，称呼番号二舍六号。
cuckoo: 依照本庭规则第二条，全体在中央看守所审理、评议、表决。
@se cuckoo_tune
@bgm trial
: 雨还在下，只是没有昨夜那么凶了。穹顶上的声音，像有人在远处一下一下地敲门。
: 十四把椅子，坐着九个人。律、小夜、雏、蜂谷、江间、吉良、御堂、柏木、圆城。
: 二舍六号的椅子空着。椅子还是往外挪了半尺，没有人把它挪回去。
@show mido[normal] C
mido: ……鬼塚刑警不在了，城之内检察官也不在了。
mido: 既然无人愿意，便由老朽来主持。老朽来问，七濑君来答。诸位有异议，随时说。
mido: 审理须知，诸位都已听过两遍。讨论，评议，表决。判错了，判决书寄往全国。判对了，被告人收监——还有七濑君的约定。
ritsu: 证明，从能确定的事开始。
mido: 好。江间女士，请报告遗体的情况。
@show ema[normal] C
ema: 城之内礼子。五十七岁。死因是溺死。
ema: 发现时，她在五舍半地下惩罚房第二间的水里。房间几乎被水灌满。
ema: 死亡时刻，23:40 前后，前后不超过十分钟。手表是防水的，没有停，不能作参考。
@show kashiwagi[sad] R
kashiwagi: ……也就是说，她是一个人跑到那种地方去，被雨淹了？
kashiwagi: 城之内女士晚饭时说了，不想跟我们待在一起。她自己走下去的。
@hide kashiwagi
@show hachiya[think] R
hachiya: 那几扇铁门老得掉渣了！闩松垮垮的，门一撞，闩自己就落进去——以前真出过这种事！
@hide hachiya
@show enjo[sad] R
enjo: 暗房是隔音的。她在里面呼救，谁也听不见……何等的不幸。
@hide
@show mido[think] C
mido: 若是意外，本庭便无人可审。
@hide
> 意外。如果真是意外，杜鹃的那一句「雨落进暗房」，就只是一个巧合。
> ——可是那扇门的外面，留着一样不会自己长出来的东西。
@game ch3_g1
@shout ritsu 不对！
@bgm debate
ritsu: 蜂谷先生。闩，也许会自己落进去。
ritsu: 可是，闩柄上缠着的三圈铁链，不会自己缠上去。
@show hachiya[shock] C
hachiya: ……链子！对，是我解下来的！一圈，两圈，三圈，缠得死紧！
@hide
ritsu: 铁链从送饭口穿进门里，另一头，是一个橡胶塞，塞在暗房地上的排水孔里。
ritsu: 送饭口的高度，手伸进去够不到地面。也就是说——有人先走进那间房，塞好塞子，把链子从里面递出来，再从外面关上门，插上闩，把链子缠在闩上。
ritsu: 排水孔塞住了，门从外面闩上了。采光井的水灌进来，出不去。
ritsu: 这不是意外。是有人把城之内律师关进了一间会灌满水的房间。
@show mido[normal] C
mido: ……他杀。本庭认定。
mido: 那么，下一个问题：谁，在什么时候，关上了那扇门。
@hide
@show ema[think] C
ema: 关于时刻，我在现场已经说过。
ema: 那么小的房间，这样的雨，二十分钟就满了。
ema: 她死于 23:40 前后。门被关上，是在那之前二十分钟左右——23:20 前后。
@show kashiwagi[think] R
kashiwagi: 23:20……那时候，五舍地下……
@hide
: 圆圈里，八双眼睛，慢慢地转向同一个方向。
@show kira[shock] C
kira: ……干、干什么！
kira: 我是去拍照的！23:08 我出去的时候，大家都看见了！我说了我去拍进水的照片！
@show hachiya[angry] R
hachiya: 是啊，你自己说的。23:10 到 23:35，那条走廊里就你一个。
@hide hachiya
@show kashiwagi[sad] R
kashiwagi: 而且……吉良小姐，晚饭的时候，你和城之内女士吵得很凶。
kashiwagi: 她说要让你的周刊关门。
@hide kashiwagi
@show enjo[sad] R
enjo: 剪报本上，城之内施主的照片，打了红叉……城之内施主自己是这么说的。
@hide
kira[angry]: 那是「拒绝采访」的记号！黑须先生、御堂先生的照片上也有！侦探先生翻过的，他知道！
@show mido[surprise] R
mido: ……老朽的照片上，也有？
kira: 1996 年，判决之后，您连车窗都没摇下来！
@hide mido
kira[sad]: 我是想写她。我是讨厌她。可是我没有……
kira: 我没有关那扇门……
@hide
@show ema[normal] C
ema: 吉良小姐。我不是在指控你。
ema: 我只是说出数字。23:20 前后，门被关上。那个时候，在那里的人，是你。
@hide
> 二十分钟。专家的数字，和吉良小姐的二十五分钟，严丝合缝地扣在一起。
> 太合适了。
> ——吉良小姐自己的相机，拍下了那扇门。
ritsu: 吉良小姐的相机里，有她昨晚在那条走廊里拍的八张照片。
ritsu: 那是她在那里的证据。——也是那扇门里的水，涨到了哪里的证据。
@game ch3_g2
@shout ritsu 就是这一张！
@bgm tension
ritsu: 23:29，DSC_0436。第二间的门。
ritsu: 门的半腰，送饭口的盖板缝里，水在往外喷，喷出一尺多远。
ritsu: 再往上——门板和门框上沿之间的缝里，水也在一线一线地渗下来。
ritsu: 23:29，那间房里的水，已经涨到门顶了。
@show kashiwagi[surprise] C
kashiwagi: 那、那又怎么样？二十分钟就满的话……
@hide
ritsu: 江间老师说，门是 23:20 前后关上的，二十分钟灌满。
ritsu: 那么 23:29，门关上才九分钟。九分钟，还不到一半——门的上沿，不可能渗水。
ritsu: 反过来，如果照片里的水已经快满了，按「二十分钟」往回倒推，门就该在 23:09 前后关上。
ritsu: 23:09，吉良小姐还坐在这张牌桌边。她 23:08 才站起来，第一张照片是 23:12，在台阶顶上。
ritsu: 「二十分钟」，两头都对不上。
ritsu: 照片说明的只有一件事：那间房里的水，早在吉良小姐走下去以前，就已经在涨了。
@show ema[think] C
ema: ……
@hide
: 律转向吉良。她抱着相机，缩在椅子上。
ritsu: 吉良小姐。23:29，你站在那扇门前，拍下了这张照片。
ritsu: 两分钟以后，23:31，你拍了最后一张。糊的，斜的，只有台阶和你自己的鞋。
ritsu: 你在跑。
ritsu: 你听见了什么？
@show kira[shock] C
kira: ……
kira: 我……
@bgm stop
kira[sad]: 咚。咚。
kira: 从那扇门里面。很闷，很慢。咚……咚……
kira: 我拍完那张，正要走，就听见了。门里面有人在敲。
kira: 我以为……我以为是鬼。
kira[shock]: 盂兰盆的鬼。是我自己起的名字。十四年了，我每次写到这个名字，都觉得好得意……
kira: 我、我就跑了。我什么也没有说。我怕说了，你们会说是我干的……
: 吉良捂住了脸。
@show mido[angry] R
mido: 你听见了。却没有开门。
@hide mido
@show sayo[sad] L
sayo: ……御堂先生。
@hide
@bgm sad
: 圆圈里，谁也没有再说话。只有穹顶上的雨，一下一下地敲。
> 23:30，城之内律师还活着。还在敲。
> 走廊里的人，就在门外两步远的地方。
ritsu: 吉良小姐。你没有开那扇门。这件事，你会一直记着。
ritsu: 可是今天在这里要审的，是谁关上了它。
ritsu: 23:30 她还在敲门——这说明的是她死去的时刻，不是门被关上的时刻。
@bgm debate
@show ema[normal] C
ema: 七濑君。
ema: 照片能说明的，只有门外看得见的东西。
ema: 数码相机的时钟，谁都能调。门缝渗水，可能是走廊的积水溅上去的；送饭口喷出来的，可能只是一时的压力。
ema: 照片不是测量。我是法医学者，七濑君。我说的是测量。
ritsu: 相机的时钟，我昨晚和自己的手表核对过。快了四十秒。
ema: 四十秒也好，四十分钟也好。你凭一张照片，就要推翻专家的意见吗。
ritsu: 不。那就不靠照片。
ritsu: 靠雨。
ritsu: 蜂谷先生，请把你的巡视日志念一遍。
@show hachiya[normal] C
hachiya: ……21:00，六十二毫米。22:00，六十八毫米。23:00，六十五毫米。一个钟头一格，我没偷过懒。
ritsu: 第二间那口采光井，接多少雨？
hachiya: 五舍屋顶一段落水管，加上暗房头顶那一小块中庭——排水沟一堵，全往井里灌。七十来个平方。我量过。
@hide
ritsu: 第二间，门边的铁牌：二·〇乘二·四。天花板两米六。
ritsu: 有这几个数字，外行也算得出来。
@game ch3_g3
@bgm truth
ritsu: 一个钟头六十五毫米，六厘米半。落在七十平方米上，就是四点五立方米。
ritsu: 四点五立方米的水，灌进四点八平方米的地面——一个钟头，水面涨九十多厘米。一分钟，一厘米半。
ritsu: 城之内律师一米六四，站在四十厘米高的铁床上。她不会游泳——这是她自己告诉我的。
ritsu: 水深两米，就没过了她的口鼻。从零到两米，要两小时十分。
ritsu: 23:40 往回倒推两小时十分——21:30。
ritsu: 23:29 那张照片，也是一样。21:30 开始涨，涨了两个钟头，一米八十多——正好是门的上沿。
ritsu: 照片和雨，说的是同一件事。
ritsu: 那扇门，不是 23:20 关上的。是 21:30。
: 圆圈里，有人倒吸了一口凉气。
@show kashiwagi[shock] C
kashiwagi: 21:30……那时候，吉良小姐就坐在我对面打牌……她一把都没赢过……
@hide
@show ema[think] C
ema: ……
: 江间的手放在膝上，指尖交叠着。很稳。一动也没有动。
@hide
@bgm stop
@show mido[normal] C
mido: ……七濑君。
mido: 你的计算，老朽听明白了。
mido: 然而，这里是法庭。
mido[think]: 本案唯一的专家证人认定，二十分钟。
mido: 法庭不能以外行的计算，推翻专家。
@hide
> 不能以外行的计算，推翻专家。
> ——那句话，我在哪里听过。
> 不是听过。是读过。一份十四年前的判决书。
@checkpoint
@choice
- 「……法庭应当采信专家。」 -> ch3_be_expert
- 「1994 年，法庭也采信了专家。」 -> ch3_trial2

# ch3_trial2
@bgm debate
ritsu: 御堂先生。
ritsu: 1994 年，法庭也采信了专家。
@se gavel
: 那一瞬间，江间的脸色一下子白了。
: 御堂的手握住了轮椅的扶手，握得指节发白。他很久没有说话。
@show mido[sad] C
mido: ……
mido: ……说下去，七濑君。
@hide
ritsu: 专家也是人。人会说谎，数字不会——这句话，是江间老师昨天告诉我的。
ritsu: 二十分钟，是一个人说的话。两小时十分，是雨说的话。
ritsu: 门在 21:30 关上。那么，城之内律师为什么会在那个时刻，一个人走到五舍的地下去？
@game ch3_g4
ritsu: 城之内律师外套内袋里的字条。
@show sayo[think] C
sayo: 「21:30　五舍惩罚房。1994 年鉴定的原始笔记在我手里。——一个知道的人」……
@hide
ritsu: 下午我在二舍走廊遇见她的时候，她正在看这张纸。看见我，就塞进了内袋。
ritsu: 晚饭时她不肯留下来，说要一个人锁在房里。走之前，她看了一眼手表。
ritsu: 她是被叫去的。21:30，五舍惩罚房。为了拿走——或者毁掉——「1994 年鉴定的原始笔记」。
@show ema[normal] C
ema: 「原始笔记在我手里」。
ema: 七濑君，这种话，最像谁会说的？「材料在我手里」——是记者的口头禅。
@show kira[angry] R
kira: 我才没写过那种东西！我连那个女人的门都没敢敲过！
@hide kira
ema: 我只是说，谁都可以写。
@hide
ritsu: 谁都可以写。可是，不是谁都能在 21:30 关上那扇门。
ritsu: 21:30 前后，吉良小姐在这张牌桌边。御堂先生看着牌局，雏小姐坐在钟下面，我和小夜在看守台的台阶上。
ritsu: 那二十分钟里，只有一个人，站起来说了一句「我去去就回」。
@game ch3_g5
ritsu: 江间老师。
ritsu: 21:20 到 21:40，你不在这里。
@bgm tension
@show ema[normal] C
ema: 我在女浴。
ema: 21:20，我拿着浴巾去了女浴。更衣处一个人也没有。我放了一池热水，泡了二十分钟。
ema: 头发没擦干就出来了。21:40 回来，各位都看见了。
@hide
@show sayo[think] C
sayo: ……江间老师。
sayo: 我是 21:50 去的女浴。就在你回来十分钟以后。
@hide
> 二十分钟前放满、泡过、放掉的一池热水。
> 小夜看见的那个浴池——
@game ch3_g6
@shout ritsu 对不上！
ritsu: 「我放了一池热水，泡了二十分钟。」
ritsu: 可是十分钟以后，小夜走进女浴的时候，大浴池里一滴水也没有。池底的瓷砖是干的。
@show sayo[normal] C
sayo: 嗯。干的。我还蹲下去摸了一下～，一点潮气都没有。我以为好几天没人用过了呢。
@hide
ritsu: 一池热水刚放掉十分钟，池底不会是干的。瓷砖的缝里会积着水，池壁上会挂着水珠，整间浴场都是蒸汽。
ritsu: 我昨夜去看过。池底的缝里积着灰。热水龙头的出水口，也是干的。
ritsu: 还有，蜂谷先生的日志——热水栏。
@show hachiya[surprise] C
hachiya: ……热水！对，我每个钟头都记！
hachiya: 一池热水，锅炉要烧半个钟头，表针掉一大截，我不可能看漏！
hachiya: 21:00 那会儿，什么也没有。22:00 那一格，只掉了一点点——是小夜小姐冲淋浴的那一回！
@hide
ritsu: 21:20 到 21:40，没有人放过热水。
ritsu: 那个浴池里，从来就没有过一池热水。
@show ema[think] C
ema: ……我记错了。我是冲了个淋浴。
ema: 浴池的塞子不见了，没法放水——就像乌丸小姐一样。所以我冲了淋浴。
ema: 塞子是谁拿走的，与我何干。
@hide
ritsu: 大有关系。
ritsu: 蜂谷先生 18:00 把塞子挂回钩子上。小夜 21:50 去的时候，它不见了。
ritsu: 这段时间里，走进女浴的人，只有你一个。
ritsu: 而那只塞子——
@game ch3_g7
ritsu: 女浴大浴池的塞子，就在第二间暗房的排水孔里。
ritsu: 链子末端的铜环上，刻着一个「女」字。
@show hachiya[angry] C
hachiya: 我挂上去的那个！铜环上的字，是我拿钉子刻的！
@hide
@show kashiwagi[shock] C
kashiwagi: 所以……21:20，江间老师去女浴，不是去洗澡，是去拿那个塞子……
@hide
@show ema[normal] C
ema: 我回来的时候，头发是湿的。
ema: 你们每一个人都看见了。湿透了，往下滴水。不洗澡，头发怎么会湿？
@hide
@game ch3_g8
@shout ritsu 不对！
ritsu: 吉良小姐。你昨晚看见的，请再说一遍。
@show kira[think] C
kira: ……江间老师回来的时候，头发湿得往下滴水。
kira: 可是肩上搭的那条浴巾，叠得方方正正的，一点水都没沾。
kira: 我当时就觉得怪。洗完澡，怎么不拿浴巾擦擦头呢？
@hide
ritsu: 我昨夜在江间老师房里，也看见了那条浴巾。叠得方方正正，是干的。
ritsu: 头发湿透，浴巾是干的。头发，不是洗澡弄湿的。
ritsu: 是雨。
ritsu: 浴场的后门边，挂着一件酒店备用的透明雨衣。21:50，小夜看见它湿淋淋的，在往下滴水。下摆上，沾着中庭的红泥和碎叶。
ritsu: 推开浴场的后门，外面就是中庭的屋檐。沿着屋檐，不经过中央看守所，就能走到五舍的侧门——下到半地下。
ritsu: 这样的风，屋檐底下也会淋湿半边身子。雨衣的帽子，是兜不住头发的。
@show sayo[think] C
sayo: ……所以那件雨衣，21:50 还在滴水。是刚穿回来的。
@hide
@show hachiya[think] C
hachiya: 等、等一下。那口井……那口井平常哪灌得进这么多水？
hachiya: 是排水沟堵了！我下午五点就看见了，下水慢……我还以为是落叶！
@hide
ritsu: 不是落叶。
ritsu: 排水沟的格栅底下，塞着五六件灰蓝色的旧囚衣。是浴场更衣处当抹布用的那一摞。
ritsu: 采光井的落叶网，被拆下来卷好，塞在墙角的落水管后面。四个铁钩，一个一个掰开过。
ritsu: 下午四点零四分，吉良小姐从食堂的窗口拍下了一个人影——披着透明雨衣，蹲在排水沟的格栅边。
@show kira[surprise] C
kira: 那、那张照片！我以为是蜂谷先生……
@show hachiya[angry] R
hachiya: 我一下午屁股都没离开过锅炉房！
@hide
ritsu: 下午我去厨房的时候，江间老师在切土豆。她的袖口湿了一圈。她说，是洗菜溅的。
ritsu: 同一个下午，浴场后门的那件雨衣，下摆在往地上滴水。
ritsu: 而排水沟里的囚衣，袖子和下摆都被剪开过。剪口又直又齐，一刀到底，像用尺子比过一样。
ritsu: 把那几件囚衣剪成这样的东西——
@game ch3_g9
ritsu: 江间老师随身带着的，解剖剪。
ritsu: 刃的根部，卡着几根灰蓝色的棉纤维。江间老师说，是剪绷带用的。
ritsu: 绷带是白的。
ritsu: 更衣处的废纸篓里，还有几截剪下来的灰蓝色布条。
@show ema[sad] C
ema: ……
@hide
: 江间抬起头。她的眼睛很干，很平静。
@bgm tension
@game ch3_g10
@shout ritsu 不对！
ritsu: 江间老师。你说得对。23:40，你坐在这里。我们每一个人都看着你。
ritsu: 可是，那不是你动手的时刻。
ritsu: 一个从外面闩上、谁也打不开、隔音的房间。排水孔塞住了。采光井的水一分钟一厘米半地往上涨。
ritsu: 门被关上、闩插上的那一刻——21:30——杀人就已经开始了。剩下的两个钟头，只是水在替你干活。
ritsu: 21:40，你回到这里，坐下，翻开那本杂志的时候，那间房里的水，已经没过了她的脚背。
ritsu: 23:40，你在这里，有完整的不在场证明。——那只证明了，你不必在场。
@show ema[sad] C
ema: ……
ema: 数字。
ema: 你们这些人，总是用我的数字。
@hide
ritsu: 还有一件事。城之内律师的房间里，有一只写着「杜鹃」的信封。
ritsu: 里面是一份复印件。2006 年，江间晶子写给再审法院的「鉴定撤回意见书」。
ritsu: 「1994 年的鉴定结论有误。现场毛发为剃发后长出的短发，与被告人的毛发不一致。」
ritsu: 右上角，盖着城之内律师事务所的收文章。旁边一行手写的字：「这东西不必转交。」
: 圆圈里一片死寂。
: 雏一直看着江间。她的手放在膝上的文件夹上，指尖按得发白。
@show mido[sad] C
mido: ……撤回。
mido: 2006 年……再审法院，从来没有收到过这样一份东西。
@hide
ritsu: 把一切重新排一遍。
@game ch3_g11
@bgm truth
ritsu: 午饭的时候，凶手把一张印刷体的字条，塞进了城之内律师的门缝。「21:30，五舍惩罚房。1994 年鉴定的原始笔记在我手里。」
ritsu: 下午三点，凶手去锅炉房问了蜂谷先生雨量——一个钟头几毫米。
ritsu: 下午四点，凶手在浴场更衣处用解剖剪剪开了几件旧囚衣，披上后门的雨衣，把它们塞进中庭的排水沟，又拆下了第二间采光井的落叶网。中庭的水，开始往那口井里灌。
ritsu: 21:20，凶手说：「我去洗个澡。二十分钟就回来。」她拔走了女浴大浴池的塞子，穿上雨衣，沿着中庭的屋檐走到五舍，下到半地下。
ritsu: 她走进第二间，用塞子塞住排水孔，把铁链从送饭口递出去，在床上放了一个装着白纸的信封，躲进书库的门后面。
ritsu: 21:30，城之内律师拿着手电下来，走进那间房去拿信封。凶手关上门，插上闩，把铁链在闩上缠了三圈。
ritsu: 21:40，凶手回到这里。头发被雨淋透了，肩上的浴巾却叠得方方正正，是干的。
ritsu: 接下来的两个钟头，她坐在这里，翻着杂志。水一厘米一厘米地涨。
ritsu: 23:30，城之内律师还在敲门。门外的人，跑了。
ritsu: 23:40，水到了两米。
ritsu: 0:30，凶手蹲在遗体旁边，听见吉良小姐说「我 23:10 就在这里」——她说：「二十分钟就满了。」
ritsu: 她改了一个数字。
ritsu: ——江间晶子老师。是你，把城之内礼子关进了那间暗房。
@show ema[sad] C
ema: ……
: 江间摘下挂在胸前的老花镜，慢慢地折好，放在膝上。
ema: 一个字，一个数字。
ema: ……投票吧，七濑君。
@hide
@game ch3_g12
@bgm sad
: 九张投票纸。一张一张展开。
: 八张写着「二舍五号」。最后一张，是江间自己的。上面也写着「二舍五号」，字很工整，每一笔都一样长。
@goto ch3_confess

# ch3_confess
@show ema[sad] C
ema: 1994 年 8 月，我三十七岁。科搜研，毛发鉴定员。
ema: 现场的芦苇滩上，找到了三根毛发。我在显微镜下看了一个晚上。
ema: 长约三毫米的毛干。断面平齐。是剃过的头，刚长出来的那种短发。被告人的头发，有五厘米。
ema: 我在笔记上写：「不一致」。
ema: 第二天，城之内检察官来了科搜研。她把那份自白调书放在我的桌子上。
ema[dark]: 「嫌疑人已经自白了。你的报告，只是一个形式。」
ema: 我改了一个字。「不一致」，改成了「一致」。
ema: ……只有一个字。在报告上，看起来就像一处笔误。
: 她的声音很平，像在宣读一份鉴定书。
ema: 九年。他在拘置所里等了九年。我在大学里升了教授，上课的时候，跟学生讲「鉴定人的良心」。
ema: 2003 年 9 月，他被执行了。那天我在上课。下课的时候，才看到新闻。
ema[sad]: 2006 年，我终于写了那份撤回意见书。写了三个月，改了四十遍。
ema: 我不知道该寄到哪里。再审的事，我一窍不通。我能想到的、懂得这件事该怎么办的人，只有一个——当年的检察官，那时已经当了律师。
ema: 我把它交给了她。她说：「交给我吧。」
ema: 两年。什么也没有发生。
ema: 然后，杜鹃寄来了一封信。是我写的那份东西的复印件。右上角，她事务所的收文章。旁边，她的字：「这东西不必转交。」
ema[dark]: 两年前，我想把那个字改回来。她又把它锁进了柜子。
ema: 十四年里，她第二次改了我的一个字。
ema: 这一次，她把整张纸改成了「不存在」。
: 江间低下头，看着自己交叠在膝上的手。
ema: 我想让她知道。
ema: 在一个打不开的房间里，等着有人来开门，是什么感觉。
ema: 那个人，在拘置所里等了九年。等一个人来开门。我是可以开门的人之一。她也是。
ema: 我们都没有开。
@bgm lament
ema: 吉良小姐。
@show kira[shock] R
kira: ……
ema: 你说你 23:10 就在那里的时候，我脑子里一下子就浮出了一个数字。「二十分钟」。
ema: 就像十四年前一样。有人已经站在那里了，我只要改一个数字，一切就都对得上。
ema: 我又改了一次。对不起。
@hide kira
@show ema[normal] C
ema: ……七濑君。
: 江间从开衫的内袋里，取出一本薄薄的、封皮发黄的笔记本，双手递给律。
ema: 这是我藏了十四年的东西。科搜研的鉴定笔记，1994 年 8 月的那一页。
ema: 「不一致」三个字，我一直没有改。这是我唯一没有改的东西。
@get ch3_ema_notebook
ema: 七濑君。那个人当时，留的不是短发。
ema: 是光头刚长出来的那种。
@hide
: 不知道是谁的念珠，在圆圈的某一处，轻轻地碰响了一声。
> 剃过的头。刚长出来的、三毫米的短发。
> 鸣泷一树的头发，是五厘米。
@wait 600
@show hina[normal] C
hina: ……钟又慢了。
@hide
: 雏站起来，走到柱子前。她踮起脚，用右手捏住杜鹃钟的分针，往前拨。
: 小夜轻轻碰了碰律的袖子。她没有说话，只是看着雏的手。
: 那只捏着分针的手，在抖。
@bgm stop
@se cuckoo1
: 钟的小门弹开，木头杜鹃探出头，叫了一声。
@wait 500
@se cuckoo
cuckoo: 判决。
cuckoo: 主文。本庭认定，被告人二舍五号，有罪。
cuckoo: 依照本庭规则第三条，被告人收监于独居房，交给到来的警察。
@se cuckoo_tune
@bgm lament
@poem 四声杜鹃，灯灭了，\n黑暗中有人睁着一只眼。
@wait 400
: 江间站了起来。蜂谷和律走到她身边。她摇了摇头，自己往四舍的铁栅门走去。
: 走到二舍六号的那把椅子前面，她停了一下，把那把往外挪了半尺的椅子，轻轻地推回了圆圈里。
@trial off
@goto ch3_end

// ================= 章末 =================

# ch3_end
@fade out
@bg dining
@filter none
@weather storm
@caption 9月23日 12:10 食堂
@fade in
@bgm rainy
: 雨小了一些。食堂的窗玻璃上，水还是一道一道地往下淌。
: 午饭是昨天剩下的土豆炖肉。切成二点五厘米见方的土豆，在锅里炖得刚好。谁也没有动筷子。
@show kira[sad] C
: 吉良坐在窗边，膝上摊着那本剪报本。翻到 1994 年那一页，停着，没有往下翻。
kira: ……侦探先生。
kira: 我昨天晚上，要是开了那扇门……
ritsu: 23:30，水已经快到天花板了。门一开，你会被水冲倒在走廊里。闩，你一个人也拔不开。
ritsu: 可是你可以跑上来，叫人。
kira: ……嗯。
kira: 我可以。
: 吉良用手指慢慢地摸着剪报上那行粗黑的标题。「盂兰盆之鬼」。是她十四年前自己写的。
kira: 我以为我是在追真相。其实我只是在追一个好标题。
kira: 侦探先生。这一次，我想写一篇没有标题的报道。……写完了，先给你看。
@hide
@show sayo[think] L
sayo: 律君。
ritsu: 嗯。
sayo: 雏小姐拨钟的时候，她的手在抖。
sayo: 不是冷的那种抖。我给她倒过热茶，昨天晚上她捧着杯子，手是稳的。
ritsu: ……江间老师说出「光头刚长出来的那种」的时候。
sayo: 嗯。就是那之后。
@show hina[normal] R
: 雏从厨房出来，端着一个托盘。托盘上是一杯水，和一块用纸巾包着的面包。
ritsu: 雏小姐。
hina[smile]: 七濑先生，钟今天又慢了两分钟。明天早上，我再去拨。
: 她端着托盘，从四舍的铁栅门走了出去。脚步声很轻，很快就听不见了。
@hide
sayo[sad]: ……律君。还剩一天。
> 9 月 24 日 9 时 33 分。
> 十四年前，有人在法庭上采信了专家。
> 而那个专家，在十四年前的一个晚上，改了一个字——在另一个人的面前。
> 「嫌疑人已经自白了。」
> 那一份自白，是谁让他写出来的。
@bgm stop
@goto ch3_interlude

// ================= 幕间「独居房」 =================

# ch3_interlude
@fade out
@bg solitary
@filter night
@weather rain
@caption 幕间　独居房
@fade in
@bgm prison
: 四舍二楼。铁门从外面锁上了。
: 天窗上的雨声，比中央看守所里的更近。一下，一下，像在数什么。
@show ema[normal] C
> 二点〇乘二点四。
> 这间独居房，也差不多是这个大小。
> 天花板高一些。没有采光井。不会进水。
> ……我量过了。进来的第一件事，就是用脚量了一遍地面。
> 改不掉的习惯。
> 鉴定员的第一课：先量，再看，最后才下结论。
> 那天晚上，我先下了结论。
> 「嫌疑人已经自白了。」
> 我连显微镜都没有再看第二眼。
@wait 500
> 九年。他在一间和这里差不多大的房间里，等了九年。
> 他每天听见走廊上的脚步声，都在想——是不是今天。
> 是来开门的，还是来带他走的。
> 最后来的，是来带他走的。
@se drip
> 城之内检察官在那间暗房里，敲了两个钟头的门。
> 她一定也在想：会有人来的。会有人来开门的。
> 门外，一直有人。
> 吉良小姐站在门外两步远的地方。我坐在中央看守所里，翻着一本杂志。
> 我一页也没有看进去。每一页，我都在算水位。
> 21:50，三十厘米。22:30，九十厘米。23:00，一米四。
> 23:30，她还在敲吗？
> 我不知道。我只知道数字。
@wait 500
> 我原以为，这样做了以后，会有什么东西放下来。
> 十四年来压在胸口的那块石头。
> 没有。
> 它还在原来的地方。只是又重了一个人。
@se footsteps
: 走廊上，有脚步声。
: 很轻。一步，一步。在每一扇铁门前，停一下。
: 久住的门前。有坂的门前。
: 然后，停在了这扇门前。
: 送饭口的盖板被轻轻掀开。一只手把一杯水放在了里面的窄台上。接着，是一块用纸巾包着的面包。
: 那只手没有马上缩回去。
ema: ……
: 江间看着那只手。手背很白，指尖有一点发红，是被冷水泡过的颜色。
: 她认得这只手。今天上午，这只手在她的视线里，踮着脚，捏住了钟的分针。
@show ema[sad] C
ema: 谢谢。
: 手没有动。
ema: 你每天晚上都来吗。久住先生那里，有坂小姐那里。
: 没有回答。
ema: 你不恨我们。
ema: 如果恨的话，送来的就不会是水了。
: 没有回答。只有雨声。
ema: 我说「光头刚长出来的那种」的时候。
ema: 我看见了。我是鉴定员，我的眼睛只会看这种东西。
@bgm stop
ema: ……你的手，在抖。
@wait 1200
: 脚步声没有响起。
: 送饭口外面，那只手还停在那里。很久。
: 久到天窗上的雨，好像也停了一下。
@wait 1500
: 然后，盖板轻轻地合上了。
@se footsteps
: 脚步声沿着走廊，慢慢地走远。
@hide
> 我没有问她是谁。
> 问了，又能怎样呢。
> 我这一辈子，已经说了太多的结论了。
@wait 800
@poem 四声杜鹃，灯灭了，\n黑暗中有人睁着一只眼。
@fade out
@chapterend

// ================= BAD END：暗房的敲门声 =================

# ch3_be_expert
@bgm stop
ritsu: ……法庭应当采信专家。
@show mido[normal] C
mido: ……那么，本庭采信江间女士的鉴定。门于 23:20 前后关上。
mido: 23:10 至 23:35，在五舍半地下的，只有一个人。
@hide
@show kira[shock] C
kira: 侦探先生……？
kira: 你算出来的……刚才那个，两个小时……不算了吗？
ritsu: ……
kira: 我没有……我没有关那扇门……我只是跑了……
@hide
@show ema[normal] C
ema: 七濑君。你的判断是对的。
: 江间的手放在膝上，指尖交叠着。很稳。
@hide
@bgm sad
: 九张投票纸。一张一张展开。
: 「二舍五号」……不，一张也没有。
: 「一舍三号」。「一舍三号」。「一舍三号」。
: 吉良自己那一张，是白纸。
@wait 500
: 雏站起来，走到柱子前，踮起脚，拨了拨钟的分针。
: 她的手，很稳。
@se cuckoo1
@wait 400
@se cuckoo
cuckoo: 判决。
cuckoo: 本庭认定，判决错误。
@se thunder
@flash
: 穹顶上，雷声滚了过去。
cuckoo: 依照本庭规则第四条，被判有罪者的「判决书」，寄往全国。
@trial off
@fade out
@bg solitary
@filter night
@caption 9月23日 独居房
@fade in
@bgm lament
@letter 判决书\n\n被告人　吉良美砂（四十二岁·周刊记者）\n\n罪状　为了独家新闻，把人关进了暗房的记者。\n\n二〇〇八年九月二十二日夜，被告人将城之内礼子关入不归谷监狱五舍惩罚房，任雨水灌满，致其溺亡。被告人自知门内有人敲门求救，弃之而逃。\n\n——杜鹃
@show kira[sad] C
: 独居房里，吉良坐在铁床上。膝上是那本剪报本。
: 她撕下一页。又撕下一页。
: 1999 年。1998 年。1997 年。1996 年。纸撕开的声音，在铁门之间来回地响。
: 撕到 1994 年那一页，她的手停住了。
: 粗黑的标题。「盂兰盆之鬼」。照片上，一个瘦瘦的、短发的年轻人，被两个警察夹着，低着头。
kira: ……
kira: 我写你的时候……也没有人替你算过。
kira: 谁也没有算过。
: 天窗上的雨，一下一下地敲着。像有人在敲门。
: 这一次，谁也没有来开。
@hide
@wait 800
@poem 1994 年，法庭采信了专家。\n2008 年，法庭也采信了专家。\n暗房里的敲门声，没有人回答。
@fade out
@ending be_ch3
`
});
