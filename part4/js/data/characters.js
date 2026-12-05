/* 角色注册表 —— DARK MOOD Ⅳ：不归谷审判
 * 所有剧本中出现的角色 id 必须在此定义。
 * 时代：2008 年 9 月，中部山中的不归谷，台风夜——夏末秋初，雨衣、薄外套、长袖衬衫；回忆角色是 1994 年盛夏。
 */
(function (root) {
  var DM = root.DM = root.DM || {};

  // 表情列表（立绘生成器为每个角色生成这些表情）
  DM.EXPRS = ['normal', 'smile', 'sad', 'angry', 'surprise', 'think', 'shock', 'dark'];

  // visual 字段供立绘生成器参考：发型/发色/肤色/眼睛/服装/配饰
  DM.CHARS = {
    // ---------- 主角组 ----------
    ritsu: {
      name: '七濑 律', color: '#8fb8ff', title: '侦探', age: 30, height: 176,
      visual: { hair: 'short_messy', hairColor: '#2a2f3a', skin: '#f1d2b8', eyes: 'sharp', eyeColor: '#3a5a8a',
        outfit: 'dark_charcoal_trench_coat_open', outfitColor: '#33363d', inner: '#d8dde6',
        accessory: 'white_shirt_no_tie,scar_left_palm,wet_hair_strand' },
      desc: '主人公。十二岁那年在一座洋馆里指错了凶手，后来花了很多年把那句话一句一句地收回来。冷静、内省，有点冷幽默。收到一封署名「杜鹃」的信：「十四年前的判决里有一个错误。」'
    },
    sayo: {
      name: '乌丸 小夜', color: '#ff9fb5', title: '侦探助手', age: 28, height: 160,
      visual: { hair: 'shoulder_length_straight', hairColor: '#15151c', skin: '#f6dcc8', eyes: 'round', eyeColor: '#7a3040',
        outfit: 'navy_rain_parka_hood_down', outfitColor: '#2a3550', inner: '#f2ede4',
        accessory: 'thin_red_scarf,white_glove_right_hand_only,chocolate_bar_in_pocket' },
      desc: '律的助手。开朗、爱捉弄人、嗜甜，说话爱拖长音。右手总戴着一只白手套，脖子上系着一条细细的红围巾。她也曾以「审判」之名，设下过一座孤岛。'
    },

    // ---------- 杜鹃 ----------
    hina: {
      name: '鸣泷 雏', color: '#c8d8a8', title: '再审调查员', age: 28, height: 158,
      visual: { hair: 'long_straight_black_heavy_bangs', hairColor: '#1a1a1e', skin: '#f4e0d0', eyes: 'calm_downcast', eyeColor: '#3a3a30',
        outfit: 'plain_grey_cardigan_long_skirt', outfitColor: '#8a8a82', inner: '#e8e4da',
        accessory: 'small_daisy_hairpin,thin_scar_left_eyebrow_hidden_by_bangs,document_folder' },
      desc: '再审辩护团的调查员，十四年前被处决的鸣泷一树的妹妹。安静、礼貌，说话很轻，偶尔很锋利。中央看守所的杜鹃钟是她哥哥做的——「它总是慢。」'
    },
    akari: {
      name: '槙野 灯', color: '#c8d8a8', title: '千夏的妹妹', age: 26, height: 158,
      visual: { hair: 'long_straight_black_bangs_swept', hairColor: '#1a1a1e', skin: '#f4e0d0', eyes: 'calm_downcast', eyeColor: '#3a3a30',
        outfit: 'plain_grey_cardigan_long_skirt', outfitColor: '#8a8a82', inner: '#e8e4da',
        accessory: 'small_daisy_hairpin,thin_scar_left_eyebrow_visible' },
      desc: '槙野千夏的妹妹。十二岁那年，她在集会上对着话筒说：「请判他死刑。」（立绘与「鸣泷雏」相同。）'
    },
    cuckoo: {
      name: '杜鹃', color: '#c86a5a', title: '？？？', age: 0, height: 160,
      visual: { hair: 'hood', hairColor: '#1a1816', skin: '#f0e0d0', eyes: 'mask', eyeColor: '#c84a3a',
        outfit: 'black_judge_robe_hooded', outfitColor: '#16151a', inner: '#0e0d12',
        accessory: 'carved_wooden_cuckoo_mask_grey_barred_chest,red_eye_ring,folded_verdict_paper' },
      desc: '用监狱广播宣读「判决书」的人。合成的声音，只叫称呼番号，自称「本庭」。'
    },

    // ---------- 不归谷监狱酒店 ----------
    kurosu: {
      name: '黑须 隆之介', color: '#d4a84a', title: '酒店老板', age: 58, height: 172,
      visual: { hair: 'slicked_back_grey_streaks', hairColor: '#3a3632', skin: '#e8c4a0', eyes: 'narrow_smiling', eyeColor: '#3a2a1a',
        outfit: 'expensive_brown_three_piece_suit', outfitColor: '#5a3a24', inner: '#e8dcc0',
        accessory: 'gold_tie_pin,walking_cane_silver_head,yellow_raincoat_over_arm,heavy_jowls' },
      desc: '不归谷监狱酒店的老板，前众议员。洪亮、自来熟、生意人的笑。右膝不好，拐杖不离手。「我这张嘴，死了都闭不上。」1994 年，他组织了「要求早日执行」的联署。'
    },
    kuzumi: {
      name: '久住 宪治', color: '#7a8aa0', title: '酒店经理', age: 52, height: 174,
      visual: { hair: 'very_short_grey_crew_cut', hairColor: '#6a6a6a', skin: '#e0c4a8', eyes: 'stern_tired', eyeColor: '#2a2a2a',
        outfit: 'dark_navy_hotel_manager_suit_like_uniform', outfitColor: '#1e2638', inner: '#e8e8e8',
        accessory: 'white_cotton_gloves,ring_of_keys_on_belt,ramrod_posture' },
      desc: '酒店经理兼导览。原本是这座监狱的刑务官，五年前按下按钮的三个人之一。一丝不苟，说话像在念规章。每天早上九点三十三分，他的手都会自己抬起来。'
    },
    hachiya: {
      name: '蜂谷 铁男', color: '#c8884a', title: '杂务', age: 47, height: 168,
      visual: { hair: 'buzz_cut_with_bald_spot', hairColor: '#2a2420', skin: '#d4a880', eyes: 'small_wary', eyeColor: '#2a1a10',
        outfit: 'oil_stained_khaki_work_jumpsuit', outfitColor: '#6a6448', inner: '#4a4434',
        accessory: 'big_wrench_in_belt,towel_round_neck,old_tattoo_on_wrist,rubber_boots' },
      desc: '酒店的杂务兼锅炉工，前科犯。粗声、自卑、讨好，满嘴粗话，手却很巧。1994 年，他在拘留所里当过「线人」。'
    },

    // ---------- 1994 年的人们 ----------
    onizuka: {
      name: '鬼塚 刚', color: '#a05a4a', title: '退休刑警', age: 63, height: 170,
      visual: { hair: 'cropped_white_receding', hairColor: '#d8d4cc', skin: '#d8b090', eyes: 'glaring_heavy_lids', eyeColor: '#2a1a10',
        outfit: 'rumpled_grey_jacket_open_collar', outfitColor: '#5a5650', inner: '#c8c0a8',
        accessory: 'cigarette_behind_ear,deep_frown_lines,old_police_notebook' },
      desc: '退休刑警，1994 年的主审讯官。多疑、粗暴、老派。不信任何人，晚上在自己门前撒面粉。「凶手都会说自己是无辜的。」'
    },
    arisaka: {
      name: '有坂 骏', color: '#88b8a0', title: '中学教师', age: 29, height: 172,
      visual: { hair: 'neat_short_side_part', hairColor: '#2a2a2e', skin: '#f0d4bc', eyes: 'gentle_behind_glasses', eyeColor: '#3a3a3a',
        outfit: 'beige_cardigan_over_shirt_and_tie', outfitColor: '#c8b898', inner: '#e8ecf0',
        accessory: 'thin_rimmed_glasses,teacher_canvas_bag,pen_in_breast_pocket' },
      desc: '中学教师。温和、认真、有点神经质。1994 年，十五岁的他是这桩案子唯一的目击证人。'
    },
    jonouchi: {
      name: '城之内 礼子', color: '#b06a9a', title: '律师', age: 57, height: 164,
      visual: { hair: 'sharp_silver_bob', hairColor: '#b8b4b8', skin: '#f0d8c8', eyes: 'cold_sharp', eyeColor: '#2a2028',
        outfit: 'black_tailored_pantsuit', outfitColor: '#1a1a20', inner: '#f0f0f0',
        accessory: 'pearl_earrings,lawyer_badge_on_lapel,thin_red_lipstick' },
      desc: '律师，前检察官，1994 年案的公诉检察官。冷、精明、强势，句句带刺，从不认错。「法律是让人睡得着觉的东西。」'
    },
    ema: {
      name: '江间 晶子', color: '#8a9ac8', title: '法医学教授', age: 51, height: 162,
      visual: { hair: 'low_bun_grey_strands', hairColor: '#4a4448', skin: '#f2dccc', eyes: 'tired_precise', eyeColor: '#3a3438',
        outfit: 'long_white_lab_coat_over_dark_knit', outfitColor: '#ecece6', inner: '#3a3a44',
        accessory: 'reading_glasses_on_chain,small_leather_tool_pouch,ink_stain_finger' },
      desc: '大学法医学教授，原科搜研的毛发鉴定员。学者式的精确，疲惫而礼貌，讲话带数字。'
    },
    kira: {
      name: '吉良 美砂', color: '#e8a050', title: '周刊记者', age: 42, height: 163,
      visual: { hair: 'wavy_permed_brown_ponytail', hairColor: '#6a4428', skin: '#f0d0b0', eyes: 'lively_wide', eyeColor: '#4a2a18',
        outfit: 'khaki_photographer_vest_over_tshirt', outfitColor: '#8a7a50', inner: '#d84a4a',
        accessory: 'digital_camera_strap,fat_scrapbook_under_arm,press_armband' },
      desc: '周刊记者。精力旺盛、八卦、厚脸皮，相机不离手。1994 年，「盂兰盆之鬼」这个名字是她起的。'
    },
    mido: {
      name: '御堂 征一', color: '#a8a088', title: '退休审判长', age: 72, height: 168,
      visual: { hair: 'thin_white_combed_back', hairColor: '#e8e6e0', skin: '#e8ccb4', eyes: 'deep_set_grave', eyeColor: '#2a2a2a',
        outfit: 'dark_kimono_haori_over_shirt', outfitColor: '#2a2a30', inner: '#c8c4b8',
        accessory: 'wheelchair,blanket_over_knees,old_judges_notebook,liver_spots' },
      desc: '退休审判长，1994 年案的一审审判长。坐轮椅。威严、缓慢、深思，说话像宣读判决。「判决书最后一页，我一直没有写完。」'
    },
    kashiwagi: {
      name: '柏木 浩二', color: '#9a8a6a', title: '律师', age: 61, height: 170,
      visual: { hair: 'messy_thin_grey_comb_over', hairColor: '#7a7470', skin: '#e8c0a0', eyes: 'bleary_drooping', eyeColor: '#3a3028',
        outfit: 'wrinkled_brown_suit_loose_tie', outfitColor: '#6a5a44', inner: '#d8d0b8',
        accessory: 'sunflower_lawyer_badge,silver_cufflinks,flask_in_pocket,stubble' },
      desc: '律师，1994 年的国选辩护人。疲惫、自嘲、温吞，身上总有酒气。「我是个没用的律师。」'
    },
    enjo: {
      name: '圆城 慈海', color: '#b8a8d8', title: '住持', age: 44, height: 175,
      visual: { hair: 'shaved_head', hairColor: '#4a4040', skin: '#ecd0b8', eyes: 'gentle_lowered', eyeColor: '#3a2a2a',
        outfit: 'black_samue_monk_work_clothes_long_sleeves', outfitColor: '#22222a', inner: '#f0ece4',
        accessory: 'long_dark_wooden_prayer_beads_in_hand,kesa_stole_brown' },
      desc: '鹃川寺的住持，原监狱教诲师。温和、慈悲，声音低沉好听，手里总数着念珠。他为那个人念了最后一段经。'
    },

    // ---------- 回忆（1994 / 2003） ----------
    narutaki: {
      name: '鸣泷 一树', color: '#a8b8a0', title: '死刑囚', age: 29, height: 171,
      visual: { hair: 'short_cropped_black', hairColor: '#1e1e1e', skin: '#e0c0a0', eyes: 'quiet_tired_kind', eyeColor: '#2a2a2a',
        outfit: 'pale_grey_prisoner_uniform', outfitColor: '#a8aaa4', inner: '#c8c8c0',
        accessory: 'wood_shavings_on_sleeve,carving_knife_callus,old_small_scar_forearm' },
      desc: '1994 年被逮捕、2003 年 9 月 24 日 9 时 33 分被执行的死刑囚。沉默，手巧，笑起来很憨。在狱中木工场做了一座杜鹃钟。'
    },
    chinatsu: {
      name: '槙野 千夏', color: '#7a9ad8', title: '高中生', age: 17, height: 158,
      visual: { hair: 'long_black_hair_up_in_bun_for_festival', hairColor: '#141418', skin: '#f6e0cc', eyes: 'bright_gentle', eyeColor: '#3a2a20',
        outfit: 'indigo_yukata_white_iris_pattern', outfitColor: '#1e2a5a', inner: '#e8e8f0',
        accessory: 'yellow_obi,paper_fan,kanzashi_hairpin' },
      desc: '1994 年 8 月 15 日盂兰盆夜祭的晚上，在不归桥下被勒死的高中生。'
    },
    young_akari: {
      name: '小女孩', color: '#d88a8a', title: '1994 年', age: 12, height: 142,
      visual: { hair: 'short_black_bob_bangs', hairColor: '#141418', skin: '#f6e0cc', eyes: 'round_tearful', eyeColor: '#3a2a20',
        outfit: 'red_yukata_goldfish_pattern', outfitColor: '#c83a3a', inner: '#f0e8e0',
        accessory: 'small_plaster_on_left_eyebrow,holding_a_microphone_too_big' },
      desc: '1994 年的夏天，十二岁的女孩。'
    },
    officer: {
      name: '县警', color: '#6a7a8a', title: '警察', age: 40, height: 175,
      visual: { hair: 'short_under_cap', hairColor: '#2a2a2a', skin: '#e0c0a0', eyes: 'serious', eyeColor: '#2a2a2a',
        outfit: 'police_raincoat_dark_blue', outfitColor: '#1e2a40', inner: '#3a4a5a',
        accessory: 'police_cap,radio' },
      desc: '9 月 24 日上午打通便道赶到的县警。'
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
