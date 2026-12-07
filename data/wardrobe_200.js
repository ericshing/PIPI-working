/* 學習夥伴造型屋 200 款高星級獎勵圖鑑（40 夥伴 + 40 頭飾 + 40 眼飾 + 40 法寶 + 40 舞台背景 = 200 款） */
(function (global) {
  'use strict';

  const pet = [
    // 🌱 初心免費（3 位）
    { id: 'pet_lion', code: 'lion', name: '勇敢小獅子', emoji: '🦁', cost: 0 },
    { id: 'pet_bunny', code: 'bunny', name: '機靈小兔兔', emoji: '🐰', cost: 0 },
    { id: 'pet_cat', code: 'cat', name: '乖巧小花貓', emoji: '🐱', cost: 0 },
    // 🥉 銅星精選（15 - 80⭐）
    { id: 'pet_panda', code: 'panda', name: '功夫小熊貓', emoji: '🐼', cost: 15 },
    { id: 'pet_dog', code: 'dog', name: '忠誠小柴犬', emoji: '🐶', cost: 20 },
    { id: 'pet_hamster', code: 'hamster', name: '可愛小倉鼠', emoji: '🐹', cost: 25 },
    { id: 'pet_bear', code: 'bear', name: '蜂蜜小棕熊', emoji: '🐻', cost: 30 },
    { id: 'pet_owl', code: 'owl', name: '博士小貓頭鷹', emoji: '🦉', cost: 36 },
    { id: 'pet_koala', code: 'koala', name: '悠閒小樹熊', emoji: '🐨', cost: 42 },
    { id: 'pet_fox', code: 'fox', name: '聰明小狐狸', emoji: '🦊', cost: 50 },
    { id: 'pet_penguin', code: 'penguin', name: '雪地小企鵝', emoji: '🐧', cost: 58 },
    { id: 'pet_chick', code: 'chick', name: '元氣小雞仔', emoji: '🐣', cost: 66 },
    { id: 'pet_frog', code: 'frog', name: '跳躍小青蛙', emoji: '🐸', cost: 74 },
    { id: 'pet_monkey', code: 'monkey', name: '活潑小靈猴', emoji: '🐵', cost: 80 },
    // 🥈 銀星進階（90 - 220⭐）
    { id: 'pet_tiger', code: 'tiger', name: '威風小老虎', emoji: '🐯', cost: 92 },
    { id: 'pet_dolphin', code: 'dolphin', name: '海洋小海豚', emoji: '🐬', cost: 105 },
    { id: 'pet_unicorn', code: 'unicorn', name: '星光獨角獸', emoji: '🦄', cost: 120 },
    { id: 'pet_dragon', code: 'dragon', name: '智慧小恐龍', emoji: '🦖', cost: 135 },
    { id: 'pet_hedgehog', code: 'hedgehog', name: '呆萌小刺蝟', emoji: '🦔', cost: 150 },
    { id: 'pet_otter', code: 'otter', name: '牽手小水獺', emoji: '🦦', cost: 165 },
    { id: 'pet_deer', code: 'deer', name: '森林小梅花鹿', emoji: '🦌', cost: 180 },
    { id: 'pet_turtle', code: 'turtle', name: '穩重小海龜', emoji: '🐢', cost: 195 },
    { id: 'pet_parrot', code: 'parrot', name: '彩虹小鸚鵡', emoji: '🦜', cost: 210 },
    { id: 'pet_polar', code: 'polar', name: '極地小白熊', emoji: '🐻‍❄️', cost: 220 },
    // 🥇 金星大師（240 - 480⭐）
    { id: 'pet_seal', code: 'seal', name: '海灣小海豹', emoji: '🦭', cost: 245 },
    { id: 'pet_flamingo', code: 'flamingo', name: '粉紅紅鶴公主', emoji: '🦩', cost: 270 },
    { id: 'pet_peacock', code: 'peacock', name: '開屏金孔雀', emoji: '🦚', cost: 300 },
    { id: 'pet_whale', code: 'whale', name: '深海藍鯨王', emoji: '🐋', cost: 330 },
    { id: 'pet_swan', code: 'swan', name: '湖畔白天鵝', emoji: '🦢', cost: 360 },
    { id: 'pet_wolf', code: 'wolf', name: '銀月雪狼', emoji: '🐺', cost: 390 },
    { id: 'pet_eagle', code: 'eagle', name: '蒼穹金鵰', emoji: '🦅', cost: 420 },
    { id: 'pet_kangaroo', code: 'kangaroo', name: '拳擊袋鼠俠', emoji: '🦘', cost: 450 },
    { id: 'pet_alpaca', code: 'alpaca', name: '雲朵小羊駝', emoji: '🦙', cost: 480 },
    // 💎 鑽石史詩（520 - 850⭐）
    { id: 'pet_shark', code: 'shark', name: '浪花小鯊魚', emoji: '🦈', cost: 520 },
    { id: 'pet_octopus', code: 'octopus', name: '智多星章魚', emoji: '🐙', cost: 580 },
    { id: 'pet_sauropod', code: 'sauropod', name: '長頸星龍', emoji: '🦕', cost: 640 },
    { id: 'pet_butterfly', code: 'butterfly', name: '幻彩精靈蝶', emoji: '🦋', cost: 720 },
    { id: 'pet_robot', code: 'robot', name: '未來學習機械人', emoji: '🤖', cost: 800 },
    // 👑 傳說神話（950 - 1200⭐）
    { id: 'pet_phoenix', code: 'phoenix', name: '烈焰金鳳凰', emoji: '🐦‍🔥', cost: 980 },
    { id: 'pet_celestial_dragon', code: 'celestial_dragon', name: '九天祥瑞神龍', emoji: '🐉', cost: 1200 }
  ];

  const hat = [
    // 🌱 初心免費（2 款）
    { id: 'hat_none', code: 'none', name: '不戴帽子', emoji: '🚫', cost: 0 },
    { id: 'hat_bow', code: 'bow', name: '甜美蝴蝶結', emoji: '🎀', cost: 0 },
    // 🥉 銅星精選（15 - 80⭐）
    { id: 'hat_cap', code: 'cap', name: '探險鴨舌帽', emoji: '🧢', cost: 15 },
    { id: 'hat_beret', code: 'beret', name: '小畫家貝雷帽', emoji: '🎨', cost: 22 },
    { id: 'hat_sunhat', code: 'sunhat', name: '海灘草編帽', emoji: '👒', cost: 30 },
    { id: 'hat_grad', code: 'grad', name: '小博士四方帽', emoji: '🎓', cost: 38 },
    { id: 'hat_flower', code: 'flower', name: '春日小花環', emoji: '🌸', cost: 46 },
    { id: 'hat_clover', code: 'clover', name: '幸運四葉草冠', emoji: '🍀', cost: 54 },
    { id: 'hat_sprout', code: 'sprout', name: '嫩綠小芽飾', emoji: '🌱', cost: 62 },
    { id: 'hat_sunflower', code: 'sunflower', name: '向日葵花冠', emoji: '🌻', cost: 70 },
    { id: 'hat_hibiscus', code: 'hibiscus', name: '夏日扶桑花', emoji: '🌺', cost: 78 },
    // 🥈 銀星進階（90 - 220⭐）
    { id: 'hat_crown', code: 'crown', name: '黃金勇者皇冠', emoji: '👑', cost: 95 },
    { id: 'hat_astro', code: 'astro', name: '太空探險頭盔', emoji: '🪐', cost: 110 },
    { id: 'hat_wizard', code: 'wizard', name: '魔法星空禮帽', emoji: '🎩', cost: 125 },
    { id: 'hat_party', code: 'party', name: '派對慶祝帽', emoji: '🥳', cost: 140 },
    { id: 'hat_chef', code: 'chef', name: '小小廚神帽', emoji: '👨‍🍳', cost: 155 },
    { id: 'hat_pilot', code: 'pilot', name: '飛天機師頭盔', emoji: '🪖', cost: 170 },
    { id: 'hat_rescue', code: 'rescue', name: '勇敢救援頭盔', emoji: '⛑️', cost: 185 },
    { id: 'hat_scarf', code: 'scarf', name: '暖冬蝴蝶頭帶', emoji: '🧣', cost: 200 },
    { id: 'hat_headphones', code: 'headphones', name: '潮人音樂耳機', emoji: '🎧', cost: 215 },
    // 🥇 金星大師（240 - 480⭐）
    { id: 'hat_tulip', code: 'tulip', name: '鬱金香皇冠', emoji: '🌷', cost: 240 },
    { id: 'hat_rose', code: 'rose', name: '紅玫瑰貴族飾', emoji: '🌹', cost: 265 },
    { id: 'hat_maple', code: 'maple', name: '秋日楓葉髮飾', emoji: '🍁', cost: 290 },
    { id: 'hat_snowflake', code: 'snowflake', name: '冰雪結晶冠', emoji: '❄️', cost: 315 },
    { id: 'hat_shell', code: 'shell', name: '珍珠貝殼冠', emoji: '🐚', cost: 340 },
    { id: 'hat_coral', code: 'coral', name: '深海珊瑚王冠', emoji: '🪸', cost: 370 },
    { id: 'hat_crescent', code: 'crescent', name: '月神彎月冠', emoji: '🌙', cost: 400 },
    { id: 'hat_sun', code: 'sun', name: '太陽神光環', emoji: '☀️', cost: 430 },
    { id: 'hat_lightning', code: 'lightning', name: '閃電戰神角', emoji: '⚡', cost: 460 },
    { id: 'hat_cloud', code: 'cloud', name: '軟綿白雲帽', emoji: '☁️', cost: 480 },
    // 💎 鑽石史詩（520 - 850⭐）
    { id: 'hat_flame', code: 'flame', name: '熾熱烈焰冠', emoji: '🔥', cost: 520 },
    { id: 'hat_feather', code: 'feather', name: '天使白羽頭飾', emoji: '🪶', cost: 560 },
    { id: 'hat_sakura_tiara', code: 'sakura_tiara', name: '櫻花琉璃后冠', emoji: '💮', cost: 610 },
    { id: 'hat_star_crown', code: 'star_crown', name: '閃耀群星皇冠', emoji: '🌟', cost: 660 },
    { id: 'hat_halo', code: 'halo', name: '守護天使光環', emoji: '😇', cost: 720 },
    { id: 'hat_diamond_crown', code: 'diamond_crown', name: '鑽石晶瑩王冠', emoji: '💎', cost: 780 },
    { id: 'hat_comet', code: 'comet', name: '彗星流光冠', emoji: '☄️', cost: 840 },
    // 👑 傳說神話（920 - 1200⭐）
    { id: 'hat_rainbow_tiara', code: 'rainbow_tiara', name: '七彩極光聖冠', emoji: '🌈', cost: 940 },
    { id: 'hat_galaxy_helm', code: 'galaxy_helm', name: '銀河星穹戰盔', emoji: '🌌', cost: 1060 },
    { id: 'hat_mythic_emperor', code: 'mythic_emperor', name: '傳說至尊勇者冠', emoji: '🏆', cost: 1200 }
  ];

  const glasses = [
    // 🌱 初心免費（1 款）
    { id: 'glasses_none', code: 'none', name: '不戴眼鏡', emoji: '🚫', cost: 0 },
    // 🥉 銅星精選（16 - 80⭐）
    { id: 'glasses_round', code: 'round', name: '學霸圓眼鏡', emoji: '👓', cost: 16 },
    { id: 'glasses_cool', code: 'cool', name: '酷炫太陽鏡', emoji: '🕶️', cost: 24 },
    { id: 'glasses_goggle', code: 'goggle', name: '潛水護目鏡', emoji: '🤿', cost: 32 },
    { id: 'glasses_monocle', code: 'monocle', name: '小偵探單片鏡', emoji: '🧐', cost: 40 },
    { id: 'glasses_star', code: 'star', name: '閃亮星探鏡', emoji: '🥽', cost: 48 },
    { id: 'glasses_blush', code: 'blush', name: '害羞粉紅腮紅', emoji: '😊', cost: 56 },
    { id: 'glasses_heart', code: 'heart', name: '愛心閃亮眼飾', emoji: '💖', cost: 64 },
    { id: 'glasses_music', code: 'music', name: '音符跳動眼飾', emoji: '🎵', cost: 72 },
    { id: 'glasses_sparkle', code: 'sparkle', name: '星星閃亮眼', emoji: '✨', cost: 80 },
    // 🥈 銀星進階（95 - 220⭐）
    { id: 'glasses_hero', code: 'hero', name: '超能英雄眼罩', emoji: '🦸', cost: 95 },
    { id: 'glasses_nerd', code: 'nerd', name: '金絲知識眼鏡', emoji: '🤓', cost: 110 },
    { id: 'glasses_starstruck', code: 'starstruck', name: '星眸奇蹟眼', emoji: '🤩', cost: 125 },
    { id: 'glasses_mask', code: 'mask', name: '嘉年華舞會面具', emoji: '🎭', cost: 140 },
    { id: 'glasses_magnify', code: 'magnify', name: '科學放大鏡片', emoji: '🔍', cost: 155 },
    { id: 'glasses_telescope', code: 'telescope', name: '天文觀星鏡', emoji: '🔭', cost: 170 },
    { id: 'glasses_camera', code: 'camera', name: '智能攝影鏡', emoji: '📷', cost: 185 },
    { id: 'glasses_clover_eye', code: 'clover_eye', name: '幸運草眼貼', emoji: '☘️', cost: 200 },
    { id: 'glasses_ribbon_eye', code: 'ribbon_eye', name: '絲帶淚痣妝', emoji: '🎀', cost: 215 },
    // 🥇 金星大師（240 - 480⭐）
    { id: 'glasses_blue_heart', code: 'blue_heart', name: '海洋藍心貼', emoji: '💙', cost: 240 },
    { id: 'glasses_purple_heart', code: 'purple_heart', name: '紫晶夢幻眼飾', emoji: '💜', cost: 265 },
    { id: 'glasses_gold_heart', code: 'gold_heart', name: '黃金閃耀眼飾', emoji: '💛', cost: 290 },
    { id: 'glasses_dizzy', code: 'dizzy', name: '流星旋光眼飾', emoji: '💫', cost: 315 },
    { id: 'glasses_ice', code: 'ice', name: '寒冰晶鑽目鏡', emoji: '🧊', cost: 345 },
    { id: 'glasses_cyber', code: 'cyber', name: '未來雷射護鏡', emoji: '🤖', cost: 375 },
    { id: 'glasses_ninja', code: 'ninja', name: '疾風忍者護額', emoji: '🥷', cost: 405 },
    { id: 'glasses_fairy', code: 'fairy', name: '花仙子星粉妝', emoji: '🧚', cost: 435 },
    { id: 'glasses_moon_eye', code: 'moon_eye', name: '新月銀輝眼飾', emoji: '🌜', cost: 465 },
    { id: 'glasses_prism', code: 'prism', name: '稜鏡七彩目鏡', emoji: '🔮', cost: 485 },
    // 💎 鑽石史詩（520 - 850⭐）
    { id: 'glasses_bolt', code: 'bolt', name: '雷霆充能目鏡', emoji: '⚡', cost: 525 },
    { id: 'glasses_fire_eye', code: 'fire_eye', name: '烈火鬥志眼紋', emoji: '🔥', cost: 570 },
    { id: 'glasses_diamond_eye', code: 'diamond_eye', name: '鑽石璀璨眼鏡', emoji: '💎', cost: 620 },
    { id: 'glasses_wing_eye', code: 'wing_eye', name: '飛翼天使眼飾', emoji: '🪽', cost: 670 },
    { id: 'glasses_aurora', code: 'aurora', name: '極光炫彩目鏡', emoji: '🌠', cost: 730 },
    { id: 'glasses_orbit', code: 'orbit', name: '行星軌道光鏡', emoji: '🪐', cost: 790 },
    { id: 'glasses_supernova', code: 'supernova', name: '超新星閃耀目鏡', emoji: '💥', cost: 850 },
    // 👑 傳說神話（930 - 1200⭐）
    { id: 'glasses_royal_visor', code: 'royal_visor', name: '皇家星光面甲', emoji: '👑', cost: 930 },
    { id: 'glasses_galaxy_eye', code: 'galaxy_eye', name: '星河全息戰鏡', emoji: '🌌', cost: 1030 },
    { id: 'glasses_infinity_eye', code: 'infinity_eye', name: '無限智慧聖瞳', emoji: '♾️', cost: 1120 },
    { id: 'glasses_mythic_star', code: 'mythic_star', name: '神話天穹星眼', emoji: '🌟', cost: 1200 }
  ];

  const prop = [
    // 🌱 初心免費（1 款）
    { id: 'prop_book', code: 'book', name: '魔法故事書', emoji: '📘', cost: 0 },
    // 🥉 銅星精選（15 - 80⭐）
    { id: 'prop_pencil', code: 'pencil', name: '黃金神筆', emoji: '✏️', cost: 15 },
    { id: 'prop_wand', code: 'wand', name: '星星魔法棒', emoji: '🪄', cost: 24 },
    { id: 'prop_paintbrush', code: 'paintbrush', name: '七彩神畫筆', emoji: '🖌️', cost: 32 },
    { id: 'prop_lantern', code: 'lantern', name: '中秋紅燈籠', emoji: '🏮', cost: 40 },
    { id: 'prop_balloon', code: 'balloon', name: '歡樂紅氣球', emoji: '🎈', cost: 48 },
    { id: 'prop_kite', code: 'kite', name: '高飛小風箏', emoji: '🪁', cost: 56 },
    { id: 'prop_soccer', code: 'soccer', name: '冠軍足球', emoji: '⚽', cost: 64 },
    { id: 'prop_basketball', code: 'basketball', name: '灌籃籃球', emoji: '🏀', cost: 72 },
    { id: 'prop_medal', code: 'medal', name: '金牌榮譽章', emoji: '🏅', cost: 80 },
    // 🥈 銀星進階（95 - 220⭐）
    { id: 'prop_guitar', code: 'guitar', name: '搖滾小結他', emoji: '🎸', cost: 95 },
    { id: 'prop_violin', code: 'violin', name: '優雅小提琴', emoji: '🎻', cost: 110 },
    { id: 'prop_trophy', code: 'trophy', name: '冠軍大獎盃', emoji: '🏆', cost: 125 },
    { id: 'prop_rocket', code: 'rocket', name: '知識小火箭', emoji: '🚀', cost: 140 },
    { id: 'prop_rainbow', code: 'rainbow', name: '彩虹許願星', emoji: '🌈', cost: 155 },
    { id: 'prop_compass', code: 'compass', name: '冒險指南針', emoji: '🧭', cost: 170 },
    { id: 'prop_microscope', code: 'microscope', name: '小小顯微鏡', emoji: '🔬', cost: 185 },
    { id: 'prop_globe', code: 'globe', name: '環遊地球儀', emoji: '🌍', cost: 200 },
    { id: 'prop_skateboard', code: 'skateboard', name: '疾風滑板', emoji: '🛹', cost: 215 },
    // 🥇 金星大師（240 - 480⭐）
    { id: 'prop_cake', code: 'cake', name: '夢想大蛋糕', emoji: '🎂', cost: 240 },
    { id: 'prop_icecream', code: 'icecream', name: '雙球雪糕筒', emoji: '🍨', cost: 265 },
    { id: 'prop_boba', code: 'boba', name: '開心珍珠奶茶', emoji: '🧋', cost: 290 },
    { id: 'prop_gift', code: 'gift', name: '驚喜大禮盒', emoji: '🎁', cost: 315 },
    { id: 'prop_umbrella', code: 'umbrella', name: '晴天彩虹傘', emoji: '☂️', cost: 345 },
    { id: 'prop_hourglass', code: 'hourglass', name: '時光魔法沙漏', emoji: '⏳', cost: 375 },
    { id: 'prop_crystal', code: 'crystal', name: '預言水晶球', emoji: '🔮', cost: 405 },
    { id: 'prop_shield', code: 'shield', name: '勇者聖盾', emoji: '🛡️', cost: 435 },
    { id: 'prop_sword', code: 'sword', name: '星光騎士劍', emoji: '⚔️', cost: 465 },
    { id: 'prop_key', code: 'key', name: '黃金寶藏匙', emoji: '🗝️', cost: 485 },
    // 💎 鑽石史詩（520 - 850⭐）
    { id: 'prop_scroll', code: 'scroll', name: '古文明卷軸', emoji: '📜', cost: 525 },
    { id: 'prop_potion', code: 'potion', name: '智慧能量藥水', emoji: '🧪', cost: 575 },
    { id: 'prop_lamp', code: 'lamp', name: '阿拉丁神燈', emoji: '🪔', cost: 630 },
    { id: 'prop_gem', code: 'gem', name: '永恆藍寶石', emoji: '💎', cost: 690 },
    { id: 'prop_trident', code: 'trident', name: '海皇三叉戟', emoji: '🔱', cost: 750 },
    { id: 'prop_ufo', code: 'ufo', name: '迷你飛碟艦', emoji: '🛸', cost: 810 },
    { id: 'prop_castle', code: 'castle', name: '天空微縮城堡', emoji: '🏰', cost: 860 },
    // 👑 傳說神話（940 - 1200⭐）
    { id: 'prop_firework', code: 'firework', name: '盛世煙花筒', emoji: '🎆', cost: 940 },
    { id: 'prop_milkyway', code: 'milkyway', name: '掌心小銀河', emoji: '🌌', cost: 1030 },
    { id: 'prop_dragon_pearl', code: 'dragon_pearl', name: '神龍許願寶珠', emoji: '🪩', cost: 1120 },
    { id: 'prop_supreme_scepter', code: 'supreme_scepter', name: '傳說至尊權杖', emoji: '👑', cost: 1200 }
  ];

  const bg = [
    // 🌱 初心免費（1 款）
    { id: 'bg_sunny', code: 'sunny', name: '暖陽金黃舞台', emoji: '☀️', grad: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #fef3c7 70%, #fde68a 100%)', cost: 0 },
    // 🥉 銅星精選（18 - 80⭐）
    { id: 'bg_sky', code: 'sky', name: '晴空藍天白雲', emoji: '☁️', grad: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #e0f2fe 70%, #bae6fd 100%)', cost: 18 },
    { id: 'bg_mint', code: 'mint', name: '薄荷清新草原', emoji: '🍃', grad: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #d1fae5 68%, #6ee7b7 100%)', cost: 26 },
    { id: 'bg_peach', code: 'peach', name: '蜜桃甜心泡泡', emoji: '🍑', grad: 'radial-gradient(circle at 50% 45%, #fff7ed 0%, #ffedd5 65%, #fdba74 100%)', cost: 34 },
    { id: 'bg_forest', code: 'forest', name: '森林綠野仙蹤', emoji: '🌿', grad: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #dcfce7 70%, #86efac 100%)', cost: 42 },
    { id: 'bg_lemon', code: 'lemon', name: '檸檬陽光海灘', emoji: '🍋', grad: 'linear-gradient(135deg, #fef9c3 0%, #fde047 55%, #facc15 100%)', cost: 50 },
    { id: 'bg_lavender', code: 'lavender', name: '薰衣草花田', emoji: '🪻', grad: 'radial-gradient(circle at 50% 45%, #faf5ff 0%, #e9d5ff 68%, #c084fc 100%)', cost: 58 },
    { id: 'bg_sakura', code: 'sakura', name: '櫻花粉紅城堡', emoji: '🌸', grad: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #fce7f3 70%, #fbcfe8 100%)', cost: 68 },
    { id: 'bg_sea', code: 'sea', name: '碧藍淺水海灣', emoji: '🌊', grad: 'linear-gradient(135deg, #ecfeff 0%, #a5f3fc 52%, #38bdf8 100%)', cost: 78 },
    // 🥈 銀星進階（95 - 220⭐）
    { id: 'bg_sunset', code: 'sunset', name: '維港晚霞落日', emoji: '🌅', grad: 'linear-gradient(135deg, #fef08a 0%, #fb923c 55%, #f43f5e 100%)', cost: 95 },
    { id: 'bg_galaxy', code: 'galaxy', name: '紫晶星空宇宙', emoji: '🌌', grad: 'radial-gradient(circle at 50% 45%, #f5f3ff 0%, #ddd6fe 70%, #c4b5fd 100%)', cost: 110 },
    { id: 'bg_candy', code: 'candy', name: '棉花糖遊樂園', emoji: '🍭', grad: 'linear-gradient(135deg, #fbcfe8 0%, #e9d5ff 50%, #bae6fd 100%)', cost: 125 },
    { id: 'bg_autumn', code: 'autumn', name: '金秋楓葉大道', emoji: '🍁', grad: 'linear-gradient(135deg, #fef3c7 0%, #fdba74 52%, #f97316 100%)', cost: 140 },
    { id: 'bg_snow', code: 'snow', name: '冬日雪國仙境', emoji: '❄️', grad: 'radial-gradient(circle at 50% 40%, #ffffff 0%, #e0f2fe 65%, #93c5fd 100%)', cost: 155 },
    { id: 'bg_bamboo', code: 'bamboo', name: '翠竹幽谷亭園', emoji: '🎋', grad: 'linear-gradient(135deg, #f0fdf4 0%, #86efac 52%, #22c55e 100%)', cost: 170 },
    { id: 'bg_coral', code: 'coral', name: '珊瑚礁海底宮', emoji: '🪸', grad: 'linear-gradient(135deg, #ccfbf1 0%, #5eead4 48%, #fb7185 100%)', cost: 185 },
    { id: 'bg_honey', code: 'honey', name: '黃金蜂蜜花園', emoji: '🍯', grad: 'radial-gradient(circle at 50% 45%, #fffbeb 0%, #fde68a 60%, #f59e0b 100%)', cost: 200 },
    { id: 'bg_berry', code: 'berry', name: '藍莓雪酪星空', emoji: '🫐', grad: 'linear-gradient(135deg, #e0e7ff 0%, #a5b4fc 52%, #6366f1 100%)', cost: 218 },
    // 🥇 金星大師（245 - 480⭐）
    { id: 'bg_rainbow', code: 'rainbow', name: '七色彩虹雲海', emoji: '🌈', grad: 'linear-gradient(135deg, #fecaca 0%, #fde68a 28%, #bbf7d0 56%, #bae6fd 80%, #ddd6fe 100%)', cost: 245 },
    { id: 'bg_matcha', code: 'matcha', name: '京都抹茶竹林', emoji: '🍵', grad: 'radial-gradient(circle at 50% 45%, #f7fee7 0%, #bef264 68%, #65a30d 100%)', cost: 270 },
    { id: 'bg_rose_gold', code: 'rose_gold', name: '玫瑰金殿堂', emoji: '🌹', grad: 'linear-gradient(135deg, #fff1f2 0%, #fda4af 48%, #fbbf24 100%)', cost: 295 },
    { id: 'bg_midautumn', code: 'midautumn', name: '中秋賞月花燈夜', emoji: '🏮', grad: 'radial-gradient(circle at 50% 35%, #fef08a 0%, #f59e0b 45%, #312e81 100%)', cost: 325 },
    { id: 'bg_desert', code: 'desert', name: '絲路黃金綠洲', emoji: '🏜️', grad: 'linear-gradient(135deg, #fef3c7 0%, #f59e0b 55%, #b45309 100%)', cost: 355 },
    { id: 'bg_volcano', code: 'volcano', name: '熔岩赤焰山谷', emoji: '🌋', grad: 'linear-gradient(135deg, #fde047 0%, #f97316 50%, #dc2626 100%)', cost: 385 },
    { id: 'bg_emerald', code: 'emerald', name: '翡翠秘境瀑布', emoji: '💚', grad: 'radial-gradient(circle at 50% 45%, #ecfdf5 0%, #34d399 60%, #047857 100%)', cost: 415 },
    { id: 'bg_sapphire', code: 'sapphire', name: '藍寶石深海殿', emoji: '💙', grad: 'radial-gradient(circle at 50% 45%, #dbeafe 0%, #3b82f6 62%, #1e3a8a 100%)', cost: 445 },
    { id: 'bg_sakura_night', code: 'sakura_night', name: '夜櫻星月庭園', emoji: '🌙', grad: 'linear-gradient(135deg, #fbcfe8 0%, #a855f7 52%, #1e1b4b 100%)', cost: 475 },
    // 💎 鑽石史詩（520 - 860⭐）
    { id: 'bg_aurora', code: 'aurora', name: '北極夢幻極光', emoji: '🌌', grad: 'linear-gradient(135deg, #6ee7b7 0%, #38bdf8 48%, #818cf8 78%, #312e81 100%)', cost: 520 },
    { id: 'bg_crystal', code: 'crystal', name: '水晶宮殿冰川', emoji: '🧊', grad: 'linear-gradient(135deg, #ffffff 0%, #bae6fd 42%, #e0e7ff 74%, #c084fc 100%)', cost: 565 },
    { id: 'bg_neon', code: 'neon', name: '霓虹賽博香港夜', emoji: '🏙️', grad: 'linear-gradient(135deg, #22d3ee 0%, #a855f7 52%, #ec4899 100%)', cost: 615 },
    { id: 'bg_meteor', code: 'meteor', name: '英仙座流星雨', emoji: '🌠', grad: 'radial-gradient(circle at 30% 30%, #fef08a 0%, #6366f1 48%, #0f172a 100%)', cost: 665 },
    { id: 'bg_cloud_castle', code: 'cloud_castle', name: '天空之城浮島', emoji: '🏰', grad: 'linear-gradient(180deg, #7dd3fc 0%, #e0f2fe 52%, #fef3c7 100%)', cost: 720 },
    { id: 'bg_amethyst', code: 'amethyst', name: '紫水晶星雲洞', emoji: '🔮', grad: 'radial-gradient(circle at 50% 45%, #fae8ff 0%, #d946ef 55%, #581c87 100%)', cost: 775 },
    { id: 'bg_golden_palace', code: 'golden_palace', name: '黃金太陽神殿', emoji: '🏛️', grad: 'radial-gradient(circle at 50% 40%, #fefce8 0%, #facc15 55%, #b45309 100%)', cost: 830 },
    { id: 'bg_prism_dream', code: 'prism_dream', name: '鑽石稜鏡光穹', emoji: '💎', grad: 'conic-gradient(from 45deg, #e0f2fe, #fce7f3, #fef3c7, #dcfce7, #e0e7ff, #e0f2fe)', cost: 880 },
    // 👑 傳說神話（940 - 1200⭐）
    { id: 'bg_phoenix_sky', code: 'phoenix_sky', name: '鳳凰涅槃彩霞', emoji: '🔥', grad: 'radial-gradient(circle at 50% 45%, #fef08a 0%, #fb923c 45%, #e11d48 80%, #4c0519 100%)', cost: 940 },
    { id: 'bg_dragon_realm', code: 'dragon_realm', name: '祥龍騰雲仙境', emoji: '🐉', grad: 'radial-gradient(circle at 50% 40%, #fef9c3 0%, #34d399 48%, #0369a1 82%, #1e1b4b 100%)', cost: 1020 },
    { id: 'bg_milkyway_throne', code: 'milkyway_throne', name: '銀河星穹王座', emoji: '🪐', grad: 'radial-gradient(circle at 50% 35%, #f5d0fe 0%, #7c3aed 48%, #1e1b4b 85%, #020617 100%)', cost: 1100 },
    { id: 'bg_eternal_aurora', code: 'eternal_aurora', name: '永恆星耀極光殿', emoji: '✨', grad: 'linear-gradient(135deg, #fde047 0%, #34d399 34%, #38bdf8 66%, #a855f7 100%)', cost: 1150 },
    { id: 'bg_mythic_paradise', code: 'mythic_paradise', name: '傳說勇者榮耀聖殿', emoji: '👑', grad: 'radial-gradient(circle at 50% 40%, #ffffff 0%, #fef08a 35%, #f59e0b 65%, #7c3aed 100%)', cost: 1200 }
  ];

  global.P3_WARDROBE_200 = { pet, hat, glasses, prop, bg };
})(window);
