/* 角色注册表 —— DARK MOOD Ⅲ：终点站审判
 * 所有剧本中出现的角色 id 必须在此定义。
 * 时代：2005 年 12 月，北海道东部的雾笛半岛——除回忆角色外，所有人都穿冬装。
 */
(function (root) {
  var DM = root.DM = root.DM || {};

  // 表情列表（立绘生成器为每个角色生成这些表情）
  DM.EXPRS = ['normal', 'smile', 'sad', 'angry', 'surprise', 'think', 'shock', 'dark'];

  // visual 字段供立绘生成器参考：发型/发色/肤色/眼睛/服装/配饰
  DM.CHARS = {
    // ---------- 主角组 ----------
    ritsu: {
      name: '七濑 律', color: '#8fb8ff', title: '侦探', age: 27, height: 176,
      visual: { hair: 'short_messy', hairColor: '#2a2f3a', skin: '#f1d2b8', eyes: 'sharp', eyeColor: '#3a5a8a',
        outfit: 'long_wool_coat_dark_grey', outfitColor: '#3a3d44', inner: '#2a3550',
        accessory: 'grey_knit_scarf,scar_left_palm,navy_turtleneck,postcard_in_pocket' },
      desc: '主人公。六年前公开推翻自己少年时代的推理，被称为「说出真相的侦探」。冷静、内省，有点冷幽默。八年前，父亲死在北海道一个车站的月台上。'
    },
    sayo: {
      name: '乌丸 小夜', color: '#ff9fb5', title: '侦探助手', age: 25, height: 160,
      visual: { hair: 'shoulder_length_straight_a_bit_longer', hairColor: '#15151c', skin: '#f6dcc8', eyes: 'round', eyeColor: '#7a3040',
        outfit: 'camel_duffle_coat_toggles', outfitColor: '#c8b48a', inner: '#8a2a3a',
        accessory: 'red_muffler,white_glove_right_hand_only' },
      desc: '律的助手。开朗、爱捉弄人、嗜甜，说话爱拖长音。右手总戴着一只白手套，脖子上是一条红围巾。'
    },

    // ---------- 终点站酒店 ----------
    rin: {
      name: '早濑 铃', color: '#ffc46a', title: '见习甜点师', age: 18, height: 154,
      visual: { hair: 'short_bob_light_chestnut', hairColor: '#8a5a3a', skin: '#f8e0cc', eyes: 'bright_round', eyeColor: '#6a4028',
        outfit: 'white_double_breasted_chef_jacket', outfitColor: '#f4f2ee', inner: '#e8e2d8',
        accessory: 'small_train_shaped_hairclip,tiny_burn_scar_back_of_hand,apron_with_flour' },
      desc: '终点站酒店的见习甜点师。认真、有点笨拙、笑起来很亮，说话快、容易脸红。每天清晨四点半起床备料。浅栗色短发上别着一枚小火车形状的发夹。'
    },
    tsurumi: {
      name: '鹤见 征四郎', color: '#d4a84a', title: '酒店老板', age: 58, height: 172,
      visual: { hair: 'grey_slicked_back', hairColor: '#8a8680', skin: '#ecc8a8', eyes: 'shrewd_behind_glasses', eyeColor: '#3a3028',
        outfit: 'camel_three_piece_suit', outfitColor: '#a8865a', inner: '#f0ece0',
        accessory: 'gold_rimmed_glasses,pocket_watch_chain,fur_collar_overcoat' },
      desc: '终点站酒店的老板，前北海旅客铁道的区域经理。精明、圆滑、爱讲排场，声音洪亮。非常怕冷。'
    },
    osawa: {
      name: '大泽 源藏', color: '#6a8ab0', title: '门房（最后的站长）', age: 66, height: 168,
      visual: { hair: 'short_white', hairColor: '#e0ddd8', skin: '#d8b090', eyes: 'calm_wrinkled', eyeColor: '#2a2420',
        outfit: 'navy_stationmaster_uniform_coat_gold_buttons', outfitColor: '#1e2a48', inner: '#e8e4dc',
        accessory: 'old_stationmaster_cap,white_gloves,worn_pocket_notebook' },
      desc: '雾笛站最后一任站长，如今是酒店的门房。寡言、刻板、温和，说话像在报站。转车台只有他会操作。'
    },
    soma: {
      name: '相马 彻', color: '#e08a5a', title: '甜点主厨', age: 46, height: 182,
      visual: { hair: 'shaved_bald', hairColor: '#3a2a20', skin: '#d8a880', eyes: 'big_cheerful_thick_brows', eyeColor: '#2a1a10',
        outfit: 'white_chef_jacket_rolled_sleeves', outfitColor: '#f0eee8', inner: '#c8c0b0',
        accessory: 'flour_on_apron,thick_eyebrows,strong_forearms' },
      desc: '酒店的甜点主厨，当年冰见洋果子店店主的弟子。豪爽、大嗓门、手很巧，是酒店的开心果。'
    },
    hamada: {
      name: '浜田 照子', color: '#c88ab8', title: '小卖部老板娘', age: 61, height: 152,
      visual: { hair: 'permed_short_dyed_brown', hairColor: '#6a4030', skin: '#ecc8b0', eyes: 'narrow_gossipy', eyeColor: '#3a2a20',
        outfit: 'floral_knit_cardigan', outfitColor: '#b8607a', inner: '#e8d8c0',
        accessory: 'reading_glasses_on_chain,apron' },
      desc: '车站小卖部的老板娘，在这里开了三十年店。爱说闲话，精明又胆小。'
    },

    // ---------- 客人 ----------
    kiryu: {
      name: '桐生 冬马', color: '#9aa4b4', title: '电视节目制作人', age: 37, height: 180,
      visual: { hair: 'messy_medium_swept', hairColor: '#1e1c1c', skin: '#e4c4a8', eyes: 'cynical_tired', eyeColor: '#2a2a2a',
        outfit: 'black_leather_jacket', outfitColor: '#1a1a1e', inner: '#4a4a52',
        accessory: 'rimless_glasses,stubble,cigarette_pack_in_pocket' },
      desc: '电视台午间综艺「真相追击」的制作人兼解说。六年前在宵鸦岛与律相识的记者。尖刻、玩世不恭，烟不离手。'
    },
    shinonome: {
      name: '东云 隼人', color: '#e06a4a', title: '节目导演', age: 34, height: 174,
      visual: { hair: 'short_under_cap', hairColor: '#2a221c', skin: '#e8c8a8', eyes: 'impatient_sharp', eyeColor: '#2a2018',
        outfit: 'red_down_vest_over_hoodie', outfitColor: '#b8382a', inner: '#3a3a40',
        accessory: 'baseball_cap,walkie_talkie,rolled_script' },
      desc: '「真相追击」的导演。自信、急躁、满口业界词。翻台本时有舔右手拇指的习惯。'
    },
    sakura: {
      name: '佐仓 真绪', color: '#7ac0a0', title: '摄影师', age: 29, height: 164,
      visual: { hair: 'high_ponytail', hairColor: '#2a1e18', skin: '#f0d0b8', eyes: 'focused_quiet', eyeColor: '#3a2a20',
        outfit: 'olive_cargo_work_jacket_and_pants', outfitColor: '#5a6a48', inner: '#2a2a2a',
        accessory: 'fingerless_gloves,camera_on_shoulder,lens_brush_kit_pouch' },
      desc: '「真相追击」的摄影师。话少、专注，总是透过取景器看世界。'
    },
    miyashita: {
      name: '宫下 透', color: '#8a7ae0', title: '网络论坛管理人', age: 30, height: 170,
      visual: { hair: 'shaggy_unkempt', hairColor: '#161418', skin: '#f2e0d4', eyes: 'sleepy_behind_thick_glasses', eyeColor: '#2a2a30',
        outfit: 'grey_hoodie_under_black_parka', outfitColor: '#4a4a52', inner: '#6a6a72',
        accessory: 'thick_black_frame_glasses,dive_watch,laptop_bag' },
      desc: '以「独立媒体」名义受邀的男人。阴沉、尖刻，满口网络用语，躲在笔记本电脑后面。'
    },
    tsuji: {
      name: '辻 一平', color: '#d84a4a', title: '铁道摄影迷', age: 41, height: 166,
      visual: { hair: 'thinning_short_with_bandana', hairColor: '#3a3028', skin: '#e8c4a0', eyes: 'eager_round', eyeColor: '#2a2018',
        outfit: 'red_photographer_vest_covered_in_railway_pins', outfitColor: '#c03a32', inner: '#e0d8c8',
        accessory: 'two_cameras_on_straps,hi8_camcorder_bag' },
      desc: '为了拍雾笛线最后一班车而来的铁道摄影迷。热情、话多，一讲到铁道就停不下来。'
    },
    kariya: {
      name: '刈谷 宗弘', color: '#5a6a5a', title: '道警刑警', age: 52, height: 178,
      visual: { hair: 'short_grey_under_knit_cap', hairColor: '#6a6a66', skin: '#d8b496', eyes: 'steady_deep_set', eyeColor: '#2a2420',
        outfit: 'long_black_overcoat', outfitColor: '#1c1e22', inner: '#5a5a60',
        accessory: 'dark_knit_cap,leather_gloves,police_notebook' },
      desc: '北海道警港川署的刑警，住在雾笛町。沉稳、老练，说话不紧不慢，看起来是这里最可靠的人。'
    },
    aoi: {
      name: '七海 葵', color: '#ff7ac8', title: '人气博主', age: 23, height: 158,
      visual: { hair: 'long_wavy_two_side_ups', hairColor: '#4a2a2a', skin: '#fbe4d6', eyes: 'sparkly_big', eyeColor: '#6a3040',
        outfit: 'pink_puffer_down_jacket', outfitColor: '#f08ab8', inner: '#ffffff',
        accessory: 'white_fluffy_earmuffs,compact_digital_camera,laptop_in_arms' },
      desc: '人气博主。活泼、轻快，什么都想拍、什么都想发，口头禅是「这个好上镜！」。'
    },

    // ---------- 夜枭 ----------
    owl: {
      name: '夜枭', color: '#d8c8a0', title: '？？？', age: 0, height: 160,
      visual: { hair: 'hood', hairColor: '#2a2420', skin: '#f0e0d0', eyes: 'mask', eyeColor: '#e8c070',
        outfit: 'dark_hooded_cloak', outfitColor: '#2a2420', inner: '#1a1410',
        accessory: 'owl_mask_white_and_brown_feathers,old_railway_station_badge_on_forehead' },
      desc: '用车站广播说话的人。声音是旧广播录音一个词一个词剪接成的。'
    },

    // ---------- 回忆 / 其他 ----------
    shuji: {
      name: '七濑 修司', color: '#a0a8b8', title: '1997 年', age: 51, height: 180,
      visual: { hair: 'short_greying', hairColor: '#7a7a78', skin: '#e4c4a8', eyes: 'tired_gentle_like_ritsu', eyeColor: '#3a4a6a',
        outfit: 'long_grey_overcoat', outfitColor: '#6a6c72', inner: '#2a2e3a',
        accessory: 'dark_grey_scarf,brown_envelope' },
      desc: '律的父亲。前县警警部。1997 年 12 月 24 日深夜，死在雾笛站的月台上。'
    },
    saku: {
      name: '冰见 朔', color: '#7aa0c8', title: '1997 年·站员', age: 20, height: 174,
      visual: { hair: 'short_neat_under_cap', hairColor: '#1e1a18', skin: '#f0d4bc', eyes: 'gentle_earnest', eyeColor: '#3a2a20',
        outfit: 'navy_railway_staff_winter_uniform', outfitColor: '#22304a', inner: '#e8e4dc',
        accessory: 'station_staff_cap,white_gloves' },
      desc: '1997 年的雾笛站站员，冰见洋果子店的长子。'
    },
    young_rin: {
      name: '小女孩', color: '#ff8a7a', title: '1997 年', age: 10, height: 132,
      visual: { hair: 'short_bob_light_chestnut', hairColor: '#8a5a3a', skin: '#fae4d2', eyes: 'big_round_child', eyeColor: '#6a4028',
        outfit: 'red_hooded_duffle_coat', outfitColor: '#d0383a', inner: '#f0e0c8',
        accessory: 'knitted_mittens,cake_box_with_ribbon,child' },
      desc: '1997 年，抱着蛋糕盒跑过月台的小女孩。'
    },
    shusaku: {
      name: '冰见 周作', color: '#c8a070', title: '冰见洋果子店店主', age: 50, height: 170,
      visual: { hair: 'short_grey_mustache', hairColor: '#7a6a5a', skin: '#e8c4a0', eyes: 'kind_crinkled', eyeColor: '#3a2a1a',
        outfit: 'white_chef_jacket_and_tall_toque', outfitColor: '#f2f0ea', inner: '#d8d0c0',
        accessory: 'mustache,tall_chef_hat' },
      desc: '冰见洋果子店的店主。雾笛卷的创始人。2000 年去世。'
    },
    conductor: {
      name: '列车长', color: '#8a9ab0', title: '雾笛号', age: 50, height: 170,
      visual: { hair: 'short_under_cap', hairColor: '#3a3a3a', skin: '#e4c4a4', eyes: 'polite', eyeColor: '#2a2a2a',
        outfit: 'railway_conductor_uniform_navy', outfitColor: '#1e2840', inner: '#e8e4dc',
        accessory: 'conductor_cap,ticket_punch' },
      desc: '告别夜行列车「雾笛号」的列车长。'
    },
    officer: {
      name: '道警', color: '#6a7a8a', title: '警察', age: 40, height: 175,
      visual: { hair: 'short_under_cap', hairColor: '#2a2a2a', skin: '#e0c0a0', eyes: 'serious', eyeColor: '#2a2a2a',
        outfit: 'police_winter_parka_dark_blue', outfitColor: '#1e2a40', inner: '#3a4a5a',
        accessory: 'police_cap,radio' },
      desc: '12 月 25 日清晨赶到的北海道警。'
    },
    fujiwara: {
      name: '藤原（录音）', color: '#c8b8a0', title: '车站播音员', age: 0, height: 160,
      visual: { hair: 'none', hairColor: '#000', skin: '#000', eyes: 'none', eyeColor: '#000', outfit: 'none', outfitColor: '#000', inner: '#000', accessory: 'voice_only' },
      desc: '雾笛站的老播音员。只有她的录音还在。（只出现声音，没有立绘。）'
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
