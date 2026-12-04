/* 香港小三每日閱讀室 90 日不重複故事擴充庫 (+30 中文故事 +30 英文故事，與內置 30 篇合併共 90 日零重複) */
(function (global) {
  'use strict';

  const EXTRA_CN = [
    {
      lang: 'zh-HK', title: '小書蟲的漂流角',
      text: '三甲班在課室後方設立了「好書漂流角」。小敏把自己讀完的童話書放進書架，換回一本關於宇宙行星的百科全書。每天午休，同學們都愛坐在這裏安靜看書，分享閱讀心得，班裏的閱讀氣氛變得非常濃厚。',
      questions: [
        { q: '1. 三甲班在課室哪裏設立了「好書漂流角」？', opts: ['課室後方', '操場中央', '校門口', '禮堂舞台'], ans: 0, explain: '第一句寫明「在課室後方設立了好書漂流角」。' },
        { q: '2. 小敏放下了童話書後，換回了甚麼書？', opts: ['關於宇宙行星的百科全書', '一本漫畫書', '一本食譜', '一本字典'], ans: 0, explain: '第二句寫明換回「關於宇宙行星的百科全書」。' },
        { q: '3. 同學們通常在甚麼時間坐在漂流角看書？', opts: ['每天午休', '上體育課時', '放學半夜', '升旗禮時'], ans: 0, explain: '第三句寫明「每天午休」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '天星小輪的黃昏',
      text: '星期六傍晚，小海和爸爸從尖沙咀碼頭乘搭綠白相間的天星小輪前往中環。海風輕輕吹拂臉龐，夕陽把海面染成金黃色。短短十分鐘的航程裏，小海看到了對岸璀璨亮起的萬家燈火，覺得香港的黃昏美極了！',
      questions: [
        { q: '1. 小海和爸爸從哪裏乘搭天星小輪出發？', opts: ['尖沙咀碼頭', '大澳碼頭', '西貢碼頭', '機場碼頭'], ans: 0, explain: '文中寫道「從尖沙咀碼頭乘搭綠白相間的天星小輪前往中環」。' },
        { q: '2. 這次渡輪航程大約用了多少分鐘？', opts: ['十分鐘', '一小時', '三十分鐘', '兩分鐘'], ans: 0, explain: '文中提到「短短十分鐘的航程」。' },
        { q: '3. 夕陽把維港海面染成了甚麼顏色？', opts: ['金黃色', '雪白色', '深綠色', '烏黑色'], ans: 0, explain: '第二句寫明「夕陽把海面染成金黃色」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '不浪費的一粒米',
      text: '午飯時，弟弟把半碗白飯推開說吃不下了。爺爺溫柔地告訴他農夫在烈日下播種、插秧和收割的辛勞，還帶他背誦《憫農》詩句「誰知盤中飧，粒粒皆辛苦」。弟弟聽完紅了臉，從那天起便懂得按食量盛飯，絕不浪費食物。',
      questions: [
        { q: '1. 爺爺用哪一首古詩教導弟弟珍惜食物？', opts: ['《憫農》', '《靜夜思》', '《春曉》', '《詠鵝》'], ans: 0, explain: '文中提到背誦《憫農》詩句「誰知盤中飧，粒粒皆辛苦」。' },
        { q: '2. 弟弟最初在午飯時做了甚麼？', opts: ['把半碗白飯推開說吃不下了', '主動幫忙洗碗', '多吃了三碗飯', '自己煮了一鍋湯'], ans: 0, explain: '第一句提到「弟弟把半碗白飯推開說吃不下了」。' },
        { q: '3. 這個故事想告訴我們甚麼道理？', opts: ['食物得來不易，應該按食量取食不浪費', '農夫只在冬天工作', '小朋友不用吃白飯', '吃飯要越快越好'], ans: 0, explain: '故事強調農夫辛勞，大家要珍惜每一粒米飯。' }
      ]
    },
    {
      lang: 'zh-HK', title: '小小環保分類員',
      text: '星期日早上，小杰把家裏收集了一星期的舊報紙、鋁罐和膠樽搬到屋苑三色回收箱旁。他一邊口中唸着口訣「藍廢紙、黃鋁罐、啡膠樽」，一邊把物品準確放進對應的回收箱。管理員叔叔看到後，豎起大拇指稱讚他做得非常仔細。',
      questions: [
        { q: '1. 根據香港三色回收箱口訣，膠樽應該放進哪個顏色的箱？', opts: ['啡色回收箱', '藍色回收箱', '黃色回收箱', '紅色回收箱'], ans: 0, explain: '口訣為「藍廢紙、黃鋁罐、啡膠樽」，所以膠樽放啡色箱。' },
        { q: '2. 舊報紙應該投進哪個顏色的回收箱？', opts: ['藍色回收箱', '黃色回收箱', '啡色回收箱', '綠色回收箱'], ans: 0, explain: '口訣指明「藍廢紙」，舊報紙投入藍色箱。' },
        { q: '3. 誰在旁邊稱讚小杰做得非常仔細？', opts: ['管理員叔叔', '巴士司機', '郵差叔叔', '圖書管理員'], ans: 0, explain: '最後一句寫明「管理員叔叔看到後，豎起大拇指稱讚他」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '第一次看牙醫',
      text: '小樂平日很愛吃糖果，有一晚牙齒隱隱作痛。媽媽帶他到牙科診所檢查，起初小樂在候診室緊張得手心冒汗。幸好牙醫姐姐笑容親切，溫柔地幫他清洗並補好小蛀洞，原來一點也不痛！小樂決心以後每天早晚認真刷牙，少吃甜食。',
      questions: [
        { q: '1. 小樂為甚麼會牙痛？', opts: ['因為平日很愛吃糖果長了小蛀洞', '因為喝了太多清水', '因為吃了蘋果', '因為每天刷牙三次'], ans: 0, explain: '第一句寫明他平日很愛吃糖果，檢查後發現有小蛀洞。' },
        { q: '2. 小樂在候診室等待時有甚麼反應？', opts: ['緊張得手心冒汗', '開心地唱起歌來', '在地上跑來跑去', '睡着了打呼嚕'], ans: 0, explain: '第二句寫道「起初小樂在候診室緊張得手心冒汗」。' },
        { q: '3. 看完牙醫後，小樂下了甚麼決心？', opts: ['以後早晚認真刷牙、少吃甜食', '以後不再喝牛奶', '以後每天吃十顆糖', '以後不看書'], ans: 0, explain: '最後一句寫明他決心早晚認真刷牙、少吃甜食。' }
      ]
    },
    {
      lang: 'zh-HK', title: '科學館的奇妙鏡子',
      text: '學校旅行那天，三乙班參觀了香港科學館。最受歡迎的是「鏡子世界」展區，小朗站在一面凹凸不平的哈哈鏡前，鏡中的自己突然變得又高又瘦，換到另一面鏡子又變得像個圓球，逗得全班同學哈哈大笑。老師解釋說，這是光線在彎曲鏡面上反射造成的有趣現象。',
      questions: [
        { q: '1. 哪個展區最受三乙班同學歡迎？', opts: ['鏡子世界', '恐龍化石區', '古代陶瓷區', '交通工具區'], ans: 0, explain: '第二句寫明「最受歡迎的是鏡子世界展區」。' },
        { q: '2. 哈哈鏡為甚麼能把人照得又高又瘦或像圓球？', opts: ['因為光線在彎曲鏡面上反射造成', '因為鏡子裏藏着魔術師', '因為房間關了燈', '因為鏡子是紙做的'], ans: 0, explain: '最後一句老師解釋這是光線在彎曲鏡面上反射的現象。' },
        { q: '3. 同學們看到小朗在哈哈鏡裏的樣子時有甚麼反應？', opts: ['逗得全班哈哈大笑', '嚇得哭了起來', '全部轉身離開', '覺得很無聊'], ans: 0, explain: '文中寫道「逗得全班同學哈哈大笑」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '重陽節登高望遠',
      text: '農曆九月初九重陽節，秋高氣爽。小彤和父母帶着水壺、蘋果和風褸，一起沿着港島徑登上太平山頂。雖然上山的路有點斜，令她走得氣喘吁吁，但到達山頂俯瞰碧藍的海港和起伏群山時，涼風迎面吹來，所有疲勞都一掃而空！',
      questions: [
        { q: '1. 重陽節是在農曆哪一天？', opts: ['農曆九月初九', '農曆五月初五', '農曆八月十五', '農曆正月初一'], ans: 0, explain: '第一句寫明「農曆九月初九重陽節」。' },
        { q: '2. 小彤一家帶了哪些物品去登高？', opts: ['水壺、蘋果和風褸', '泳衣、泳鏡和浮板', '羽絨、手套和雪靴', '雨靴、毛毯和枕頭'], ans: 0, explain: '文中提到「帶着水壺、蘋果和風褸」。' },
        { q: '3. 小彤到達山頂後有甚麼感受？', opts: ['涼風吹來，所有疲勞一掃而空', '覺得非常後悔來爬山', '想立刻坐車回家睡覺', '覺得太熱受不了'], ans: 0, explain: '最後一句寫明「所有疲勞都一掃而空」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '巴士上的讓座禮儀',
      text: '星期五放學，小軒乘搭雙層巴士回家。巴士在下一站停靠時，一位挺着大肚子的孕婦阿姨扶着欄杆慢慢走上車廂，可是所有座位都坐滿了。小軒沒有猶豫，立刻站起來微笑着把座位讓給阿姨。阿姨連聲道謝，旁邊的乘客也向他投以讚賞的目光。',
      questions: [
        { q: '1. 小軒在雙層巴士上把座位讓給了誰？', opts: ['一位孕婦阿姨', '一位消防員叔叔', '他的同班同學', '巴士司機'], ans: 0, explain: '文中寫明「立刻站起來微笑着把座位讓給孕婦阿姨」。' },
        { q: '2. 旁邊的乘客看見小軒讓座後有甚麼反應？', opts: ['投以讚賞的目光', '大聲責怪他', '沒有任何反應地睡着了', '叫他不要站起來'], ans: 0, explain: '最後一句寫明「旁邊的乘客也向他投以讚賞的目光」。' },
        { q: '3. 這個故事讚揚了哪種公民美德？', opts: ['尊老愛幼、主動關懷有需要的人', '搶座位速度要快', '在車廂內大聲唱歌', '忘記帶八達通'], ans: 0, explain: '主動讓座給孕婦體現關愛與公德心。' }
      ]
    },
    {
      lang: 'zh-HK', title: '大澳的水上棚屋',
      text: '復活節假期，小欣隨父母坐船來到大嶼山的大澳漁村。河涌兩岸建滿了用木柱支撐在水面上的棚屋，非常具有香港傳統特色。他們不但品嚐了香滑的山水豆腐花和蝦醬炒飯，還看到漁民在陽光下曬鹹魚，小欣拍了許多珍貴照片留念。',
      questions: [
        { q: '1. 大澳漁村位於香港哪個島嶼？', opts: ['大嶼山', '南丫島', '長洲', '坪洲'], ans: 0, explain: '第一句寫明「來到大嶼山的大澳漁村」。' },
        { q: '2. 大澳棚屋最大的建築特色是甚麼？', opts: ['用木柱支撐在水面上', '全部用玻璃蓋成', '建在高山山頂上', '建在地下隧道裏'], ans: 0, explain: '第二句寫明「建滿了用木柱支撐在水面上的棚屋」。' },
        { q: '3. 小欣在大澳沒有品嚐到哪一樣食物？', opts: ['雪糕火鍋', '山水豆腐花', '蝦醬炒飯', '當地美食'], ans: 0, explain: '文中只提及品嚐了山水豆腐花和蝦醬炒飯。' }
      ]
    },
    {
      lang: 'zh-HK', title: '一封給表姐的信',
      text: '表姐移居英國已經一年了，小晴非常想念她。這個星期天，小晴找來淡藍色的信紙，一筆一劃地寫下自己在學校參加朗誦比賽和養小金魚的趣事，還畫了一幅維多利亞港的插圖夾在信封裏。貼上美麗的郵票投入紅色郵筒後，她滿懷期待地盼着表姐回信。',
      questions: [
        { q: '1. 小晴寫信給移居哪個國家的表姐？', opts: ['英國', '日本', '澳洲', '泰國'], ans: 0, explain: '第一句寫明「表姐移居英國已經一年了」。' },
        { q: '2. 小晴在信封裏除了信紙，還夾了甚麼？', opts: ['一幅維多利亞港的插圖', '一盒月餅', '一枝鉛筆', '一條手帕'], ans: 0, explain: '文中寫道「還畫了一幅維多利亞港的插圖夾在信封裏」。' },
        { q: '3. 小晴最後把貼好郵票的信投進哪裏？', opts: ['紅色郵筒', '藍色回收箱', '書包夾層', '學校課室'], ans: 0, explain: '最後一句寫明「投入紅色郵筒後」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '風箏飛上藍天',
      text: '秋風送爽的星期日，小宇和爸爸來到西九海濱大草坪放風箏。他們帶來一隻七彩斑斕的蝴蝶風箏，爸爸負責迎風托起風箏，小宇拉緊線軸逆風快跑。試了兩次後，蝴蝶風箏終於乘風扶搖直上，在蔚藍天空中自由飛翔，小宇開心得歡呼雀躍！',
      questions: [
        { q: '1. 小宇和爸爸去哪裏放風箏？', opts: ['西九海濱大草坪', '香港科學館', '紅磡體育館', '學校課室'], ans: 0, explain: '第一句寫明「來到西九海濱大草坪放風箏」。' },
        { q: '2. 他們的風箏是甚麼形狀的？', opts: ['蝴蝶形', '方形盒子', '長龍形', '大象形'], ans: 0, explain: '第二句寫明「一隻七彩斑斕的蝴蝶風箏」。' },
        { q: '3. 放風箏時需要朝着哪個方向奔跑才容易起飛？', opts: ['逆風（迎着風）快跑', '躲在室內跑', '站在原地不動', '背對風坐着'], ans: 0, explain: '文中寫道「爸爸迎風托起風箏，小宇拉緊線軸逆風快跑」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '濕地公園觀鳥記',
      text: '冬天是候鳥飛來香港過冬的季節。小琪隨常識老師參觀天水圍的香港濕地公園，大家躲在木製觀鳥屋裏輕聲細語，透過望遠鏡觀察遠處泥灘上長着扁平黑嘴的黑臉琵鷺。老師告訴大家黑臉琵鷺十分珍貴，我們一定要好好保護濕地生態。',
      questions: [
        { q: '1. 香港濕地公園位於哪個地區？', opts: ['天水圍', '銅鑼灣', '觀塘', '尖沙咀'], ans: 0, explain: '第二句寫明「天水圍的香港濕地公園」。' },
        { q: '2. 大家用甚麼工具觀察遠處泥灘上的黑臉琵鷺？', opts: ['望遠鏡', '放大鏡', '顯微鏡', '太陽眼鏡'], ans: 0, explain: '文中寫明「透過望遠鏡觀察遠處泥灘上的黑臉琵鷺」。' },
        { q: '3. 大家在觀鳥屋裏為甚麼要輕聲細語？', opts: ['以免驚動正在休息覓食的候鳥', '因為老師喉嚨痛', '因為房間沒有門', '因為快要下雪'], ans: 0, explain: '觀鳥時保持安靜能保護候鳥不被嚇跑。' }
      ]
    },
    {
      lang: 'zh-HK', title: '我的儲蓄小豬',
      text: '小怡有一個粉紅色的小豬錢罌。每當她幫忙整理房間或完成每日學習任務得到零用錢時，都會把一半存進小豬裏。經過三個月的累積，錢罌變得沉甸甸的！她用這筆自己儲蓄的錢買了一套故事書，還買了一對暖和的手套送給怕冷的奶奶。',
      questions: [
        { q: '1. 小怡的錢罌是甚麼形狀和顏色？', opts: ['粉紅色的小豬', '藍色的小熊', '黃色的鴨子', '綠色的青蛙'], ans: 0, explain: '第一句寫明「粉紅色的小豬錢罌」。' },
        { q: '2. 小怡累積儲蓄了多久才打開錢罌？', opts: ['三個月', '三天', '一星期', '兩年'], ans: 0, explain: '第三句寫明「經過三個月的累積」。' },
        { q: '3. 小怡用儲蓄的錢買了甚麼禮物送給奶奶？', opts: ['一對暖和的手套', '一輛單車', '一盒蠟筆', '一個足球'], ans: 0, explain: '最後一句寫明「買了一對暖和的手套送給怕冷的奶奶」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '課室裏的小盆栽',
      text: '老師在課室窗台放了三盆翠綠的黃金葛，由三丙班同學輪流當「綠化小隊長」負責照顧。小文輪值那天，發現泥土乾裂了，連忙打來半杯清水細心澆灌，還用濕布輕輕抹去葉片上的灰塵。一星期後，黃金葛長出了兩片油亮的新葉子！',
      questions: [
        { q: '1. 老師在課室窗台放了幾盆黃金葛？', opts: ['三盆', '一盆', '五盆', '十盆'], ans: 0, explain: '第一句寫明「放了三盆翠綠的黃金葛」。' },
        { q: '2. 小文除了幫黃金葛澆水，還做了甚麼細心舉動？', opts: ['用濕布輕輕抹去葉片上的灰塵', '把葉子全部剪掉', '把花盆藏進書桌', '倒了一杯果汁進去'], ans: 0, explain: '第二句提到「還用濕布輕輕抹去葉片上的灰塵」。' },
        { q: '3. 一星期後，黃金葛有甚麼令人開心的變化？', opts: ['長出了兩片油亮的新葉子', '變成紫色的花了', '枯萎落葉了', '長出蘋果了'], ans: 0, explain: '最後一句寫明「長出了兩片油亮的新葉子」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '下雨天的室內小遊戲',
      text: '星期日下午下着傾盆大雨，原本計劃好的野餐被迫取消，弟弟失望得嘟起了小嘴。哥哥靈機一動，提議在客廳舉辦「家庭桌遊大賽」和「猜謎語比賽」。全家人一起鬥智鬥力，笑聲充滿了整個屋子，弟弟也忘記了壞天氣，玩得樂不可支。',
      questions: [
        { q: '1. 為甚麼原本計劃好的野餐被迫取消？', opts: ['因為下着傾盆大雨', '因為大家生病了', '因為沒買到三文治', '因為公園裝修'], ans: 0, explain: '第一句寫明「下着傾盆大雨，原本計劃好的野餐被迫取消」。' },
        { q: '2. 哥哥想出甚麼點子讓大家在家也很開心？', opts: ['舉辦家庭桌遊大賽和猜謎語比賽', '在客廳踢足球', '整天各自玩手機', '立刻上床睡覺'], ans: 0, explain: '第二句寫明提議舉辦家庭桌遊大賽和猜謎語比賽。' },
        { q: '3. 這個故事告訴我們面對計劃被打亂時應該怎樣？', opts: ['保持積極樂觀，靈活變通尋找新樂趣', '大發脾氣哭鬧', '怪責天氣預報', '從此不再計劃出遊'], ans: 0, explain: '哥哥靈活變通，把雨天變成溫馨的家庭遊戲日。' }
      ]
    },
    {
      lang: 'zh-HK', title: '第一次做早操領隊',
      text: '體育老師選了小嘉在早會上帶領全校同學做早操。前一天晚上，小嘉在鏡子前面反覆練習每個伸展動作，生怕記錯節拍。第二天站上高台時，雖然心跳很快，但她聽着音樂自信地喊出口令，動作整齊有力，結束後台下響起雷鳴般的掌聲。',
      questions: [
        { q: '1. 誰挑選了小嘉在早會上帶領做早操？', opts: ['體育老師', '英文老師', '校工阿姨', '圖書管理員'], ans: 0, explain: '第一句寫明「體育老師選了小嘉」。' },
        { q: '2. 小嘉前一天晚上做了甚麼準備？', opts: ['在鏡子前反覆練習伸展動作', '熬夜看電視劇', '去沙灘游泳', '請弟弟代替她上台'], ans: 0, explain: '第二句寫明「在鏡子前面反覆練習每個伸展動作」。' },
        { q: '3. 早操結束後，全校同學給了小嘉甚麼回饋？', opts: ['響起雷鳴般的掌聲', '沒有人理會她', '叫她重新跳十次', '覺得太吵了'], ans: 0, explain: '最後一句寫明「台下響起雷鳴般的掌聲」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '有趣的火車博物館',
      text: '爸爸帶小浩來到大埔墟的香港鐵路博物館。館內保留着百年前的古舊火車站大樓，戶外軌道上還停放着數節歷史悠久的舊式車廂。小浩坐上木製長椅，想像昔日乘客坐着蒸汽火車穿越新界農田的模樣，對香港交通的演變產生了濃厚興趣。',
      questions: [
        { q: '1. 香港鐵路博物館位於哪個地區？', opts: ['大埔墟', '西營盤', '柴灣', '將軍澳'], ans: 0, explain: '第一句寫明「大埔墟的香港鐵路博物館」。' },
        { q: '2. 舊式火車車廂裏的座位是用甚麼材料做的？', opts: ['木製長椅', '真皮沙發', '充氣墊子', '玻璃凳'], ans: 0, explain: '第三句寫道「小浩坐上木製長椅」。' },
        { q: '3. 參觀完博物館後，小浩對甚麼產生了濃厚興趣？', opts: ['香港交通的演變', '烹飪方法', '恐龍滅絕', '流行音樂'], ans: 0, explain: '最後一句寫明「對香港交通的演變產生了濃厚興趣」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '奶奶的臘八粥',
      text: '天氣轉冷的晚上，奶奶早早把紅豆、蓮子、桂圓、紅棗和糯米洗淨浸泡，用慢火熬煮了一大鍋香甜濃郁的八寶粥。小美喝了一口，暖流立刻傳遍全身。奶奶笑說吃一碗熱粥可以驅寒保暖，一家人一邊品嚐一邊聊天，氣氛溫馨極了。',
      questions: [
        { q: '1. 奶奶用甚麼火候熬煮八寶粥？', opts: ['慢火', '大火燒焦', '微波爐十秒', '冰水浸泡'], ans: 0, explain: '第一句寫明「用慢火熬煮了一大鍋香甜濃郁的八寶粥」。' },
        { q: '2. 下列哪一樣材料沒有出現在奶奶的八寶粥裏？', opts: ['辣椒', '紅豆', '蓮子', '紅棗'], ans: 0, explain: '文中列出的材料是紅豆、蓮子、桂圓、紅棗和糯米，沒有辣椒。' },
        { q: '3. 奶奶說冬天喝熱粥有甚麼好處？', opts: ['可以驅寒保暖', '可以長高一米', '可以不用穿外套', '可以不用刷牙'], ans: 0, explain: '第三句寫明「吃一碗熱粥可以驅寒保暖」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '愛護眼睛小貼士',
      text: '學校邀請了視光師為小三同學舉辦護眼講座。視光師提醒大家看書或使用平板電腦時，眼睛應保持適當距離，而且每閱讀二十分鐘便要望遠方二十秒讓眼睛休息。小誠把「二零二零護眼法則」抄在書桌前，決心好好保護明亮的雙眼。',
      questions: [
        { q: '1. 學校邀請了誰來主講護眼講座？', opts: ['視光師', '消防員', '機師', '麵包師'], ans: 0, explain: '第一句寫明「學校邀請了視光師」。' },
        { q: '2. 每閱讀二十分鐘後，應該怎樣讓眼睛休息？', opts: ['望遠方二十秒', '立刻用力揉眼睛', '把燈全部關掉繼續看', '離書本更近看'], ans: 0, explain: '第二句寫明「每閱讀二十分鐘便要望遠方二十秒」。' },
        { q: '3. 小誠把護眼法則抄在哪裏提醒自己？', opts: ['書桌前', '鞋底上', '書包外面', '操場牆壁'], ans: 0, explain: '最後一句寫道「抄在書桌前」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '小狗旺財學握手',
      text: '剛收養的小黃狗「旺財」非常聰明活潑。小杰每天下午都會拿出幾粒狗餅乾，耐心教旺財「坐下」和「握手」。起初旺財只顧着跳起來聞餅乾，但練習了五天之後，只要小杰伸出手掌說「握手」，旺財便會乖乖抬起前爪放進他手心，全家人都拍手叫好！',
      questions: [
        { q: '1. 小杰家收養的小黃狗叫甚麼名字？', opts: ['旺財', '小白', '黑豆', '叮噹'], ans: 0, explain: '第一句寫明小黃狗叫「旺財」。' },
        { q: '2. 小杰用甚麼獎勵來訓練旺財？', opts: ['狗餅乾', '朱古力', '蘋果片', '薯片'], ans: 0, explain: '第二句寫道「拿出幾粒狗餅乾」。' },
        { q: '3. 旺財練習了多少天後學會了握手？', opts: ['五天', '一天', '一個月', '半年'], ans: 0, explain: '第三句寫明「練習了五天之後」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '奇妙的彩虹實驗',
      text: '雨過天晴的下午，科學老師帶同學來到陽光燦爛的操場，用噴水壺對着背對太陽的方向噴出細密水霧。神奇的一幕出現了：一道迷你七色彩虹在空氣中閃閃發光！老師解釋陽光其實由紅、橙、黃、綠、藍、靛、紫七種色光組成，經過水滴折射就會現身。',
      questions: [
        { q: '1. 老師用甚麼日常物品在操場製造出迷你彩虹？', opts: ['噴水壺', '吹風機', '電風扇', '剪刀'], ans: 0, explain: '第一句寫明「用噴水壺對着背對太陽的方向噴出細密水霧」。' },
        { q: '2. 陽光經過水滴折射會分解出幾種色光？', opts: ['七種', '三種', '兩種', '十種'], ans: 0, explain: '最後一句列出紅、橙、黃、綠、藍、靛、紫共七種色光。' },
        { q: '3. 製造水霧彩虹時，人應該面向還是背對太陽噴水？', opts: ['背對太陽', '在黑房裏', '在晚上沒有陽光時', '閉上眼睛向上噴'], ans: 0, explain: '第一句寫明「背對太陽的方向噴出細密水霧」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '社區長者探訪日',
      text: '農曆新年前夕，小琳隨學校義工隊到屋苑附近的長者中心探訪公公婆婆。同學們先合力演唱了歡快的賀年歌曲，再送上親手寫的紅揮春和溫熱的柑橘。一位婆婆拉着小琳的手笑說：「見到你們這群活潑的小朋友，我好像年輕了十歲呢！」',
      questions: [
        { q: '1. 小琳在甚麼時候跟義工隊探訪長者中心？', opts: ['農曆新年前夕', '端午節當天', '清明節早上', '暑假最後一天'], ans: 0, explain: '第一句寫明「農曆新年前夕」。' },
        { q: '2. 同學們送給公公婆婆甚麼禮物？', opts: ['親手寫的紅揮春和柑橘', '玩具車和貼紙', '書包和間尺', '泳鏡和毛巾'], ans: 0, explain: '第二句寫明「親手寫的紅揮春和溫熱的柑橘」。' },
        { q: '3. 婆婆見到小朋友來探訪後心情怎樣？', opts: ['非常開心，覺得好像年輕了十歲', '覺得非常疲倦', '不想和大家說話', '覺得歌曲太長'], ans: 0, explain: '最後一句婆婆笑說覺得好像年輕了十歲。' }
      ]
    },
    {
      lang: 'zh-HK', title: '城門水塘的白千層',
      text: '星期天早上，小俊和家人來到沙田城門水塘漫步。水塘邊種滿了高大筆直的白千層樹，樹幹上的樹皮一層層像紙一樣柔軟。平靜的水面倒映着藍天白雲和翠綠樹影，宛如一幅美麗的風景畫。媽媽還教他遠遠欣賞山上的野生猴子，記住切勿餵飼牠們。',
      questions: [
        { q: '1. 城門水塘邊種滿了哪一種著名的樹木？', opts: ['白千層樹', '椰子樹', '仙人掌', '櫻花樹'], ans: 0, explain: '第二句寫明「種滿了高大筆直的白千層樹」。' },
        { q: '2. 媽媽提醒小俊見到野生猴子時要注意甚麼？', opts: ['遠遠欣賞，切勿餵飼牠們', '把午餐全部給牠們吃', '跑過去摸牠們的頭', '大聲拍手嚇唬牠們'], ans: 0, explain: '最後一句寫明「遠遠欣賞，記住切勿餵飼牠們」。' },
        { q: '3. 文中把水塘倒映藍天樹影的美景比喻成甚麼？', opts: ['一幅美麗的風景畫', '一面碎鏡子', '一碗濃湯', '一塊黑板'], ans: 0, explain: '第三句寫明「宛如一幅美麗的風景畫」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '整理我的小書桌',
      text: '以前小寶的書桌總是堆滿練習簿、蠟筆和零散的貼紙，每次做功課都要找半天橡皮擦。星期六早上，他決心徹底大整理：把書本按高矮排進書立，把文具收回筆筒，廢紙丟進回收籃。整理完畢後，書桌煥然一新，小寶做功課的速度也快了一倍！',
      questions: [
        { q: '1. 整理書桌之前，小寶常遇到甚麼煩惱？', opts: ['每次做功課都要找半天橡皮擦', '書桌太高坐不到', '房間沒有窗戶', '家裏沒有鉛筆'], ans: 0, explain: '第一句寫明「每次做功課都要找半天橡皮擦」。' },
        { q: '2. 小寶把書本怎樣擺放進書立裏？', opts: ['按高矮排整齊', '全部平疊在地上', '隨便塞進床底', '按顏色撕開'], ans: 0, explain: '第二句寫道「把書本按高矮排進書立」。' },
        { q: '3. 書桌變整潔後帶來甚麼好處？', opts: ['做功課的速度快了一倍', '不用再做功課了', '書本變多了十本', '橡皮擦變大了'], ans: 0, explain: '最後一句寫明「小寶做功課的速度也快了一倍」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '長洲的太平清醮',
      text: '農曆四月初八佛誕日，小慧和家人乘船去長洲觀看一年一度的太平清醮。大街上熱鬧非凡，打扮成歷史人物和神話角色的小朋友高高站在飄色巡遊車上向觀眾揮手。回程前，他們還在餅店排隊買了印有紅色「平安」二字的平安包，寓意全家平平安安。',
      questions: [
        { q: '1. 長洲太平清醮通常在農曆哪一天舉行？', opts: ['農曆四月初八', '農曆八月十五', '農曆正月初一', '農曆五月初五'], ans: 0, explain: '第一句寫明「農曆四月初八佛誕日」。' },
        { q: '2. 飄色巡遊中，站在巡遊車上向觀眾揮手的是誰？', opts: ['打扮成歷史或神話角色的小朋友', '大熊貓', '消防員', '足球隊員'], ans: 0, explain: '第二句寫明是打扮成歷史人物和神話角色的小朋友。' },
        { q: '3. 長洲平安包上面印着哪兩個紅字？', opts: ['平安', '恭喜', '快樂', '成功'], ans: 0, explain: '最後一句寫明「印有紅色平安二字的平安包」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '珍惜每一滴水',
      text: '常識課看完乾旱地區居民長途挑水的短片後，小飛深受觸動，明白了香港食水得來不易。回到家裏，他把洗米和洗菜用過的水收集在桶裏拿去澆陽台的盆栽，刷牙時也改用漱口杯，不再讓水龍頭長流。爸爸稱讚他真是家裏的「節水小先鋒」！',
      questions: [
        { q: '1. 小飛為甚麼深受觸動並決定節約用水？', opts: ['因為常識課看了乾旱地區居民長途挑水的短片', '因為家裏停水了三天', '因為水龍頭壞了', '因為媽媽不讓他洗澡'], ans: 0, explain: '第一句寫明看完乾旱地區挑水短片後深受觸動。' },
        { q: '2. 小飛把洗米和洗菜用過的水拿去幹甚麼？', opts: ['澆陽台的盆栽', '重新煮湯', '拿去刷牙', '倒進魚缸'], ans: 0, explain: '第二句寫明「收集在桶裏拿去澆陽台的盆栽」。' },
        { q: '3. 小飛刷牙時改變了甚麼習慣來省水？', opts: ['改用漱口杯，不讓水龍頭長流', '不再刷牙', '去公園刷牙', '用果汁刷牙'], ans: 0, explain: '第二句寫道「刷牙時也改用漱口杯，不再讓水龍頭長流」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '校園裏的洋紫荊',
      text: '每年秋冬時節，學校操場旁的洋紫荊樹便會開滿紫紅色的花朵。小晴仔細觀察，發現洋紫荊每朵花有五片修長花瓣，葉片則像一對合攏的心形小翅膀，十分特別。老師說香港特別行政區區旗上的圖案正是以洋紫荊花為設計靈感。',
      questions: [
        { q: '1. 洋紫荊花通常在甚麼季節盛開？', opts: ['秋冬時節', '酷熱盛夏', '大雪紛飛時', '只在一天內'], ans: 0, explain: '第一句寫明「每年秋冬時節」。' },
        { q: '2. 每朵洋紫荊花有幾片花瓣？', opts: ['五片', '三片', '八片', '十二片'], ans: 0, explain: '第二句寫明「每朵花有五片修長花瓣」。' },
        { q: '3. 香港哪一個重要標誌以洋紫荊花為設計靈感？', opts: ['香港特別行政區區旗', '巴士車牌', '郵筒蓋子', '學校校徽'], ans: 0, explain: '最後一句寫明「香港特別行政區區旗上的圖案」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '合作完成的手工城堡',
      text: '美術課要求四人一組用廢棄紙盒砌一座「環保夢幻城堡」。最初大家意見不一，有人想塗紅色，有人想畫藍色。組長小強提議分工合作：兩人負責剪貼城牆與塔樓，兩人負責設計彩旗和花園。最後這座色彩和諧的城堡被老師選中放在校門展覽！',
      questions: [
        { q: '1. 美術課要求幾位同學一組製作環保城堡？', opts: ['四人一組', '兩人一組', '一人獨自完成', '十人一組'], ans: 0, explain: '第一句寫明「四人一組」。' },
        { q: '2. 大家最初遇到意見不一的情況時，小強怎樣解決？', opts: ['提議合理分工合作，發揮各人所長', '叫大家停工不做', '全部由他一個人畫', '吵架分開坐'], ans: 0, explain: '第三句寫明小強提議分工合作。' },
        { q: '3. 他們完成的城堡最後獲得甚麼榮譽？', opts: ['被老師選中放在校門展覽', '被丟進垃圾桶', '賣給了書店', '帶去了海灘'], ans: 0, explain: '最後一句寫明「被老師選中放在校門展覽」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '深夜的星星與月兒',
      text: '星期六晚上，小朗一家在西貢露營。遠離城市的光害後，抬頭望去竟然看見滿天繁星閃閃發光，銀河像一條銀白色的絲帶橫跨夜空。爸爸拿出星圖教他辨認形似湯匙的北斗七星，小朗聽得入了迷，覺得大自然是最神奇的課堂。',
      questions: [
        { q: '1. 小朗一家去香港哪裏露營觀星？', opts: ['西貢', '旺角', '中環', '銅鑼灣'], ans: 0, explain: '第一句寫明「在西貢露營」。' },
        { q: '2. 爸爸教小朗辨認哪一個形狀像湯匙的星座？', opts: ['北斗七星', '太陽系', '大月餅', '風箏星'], ans: 0, explain: '第三句寫明「辨認形似湯匙的北斗七星」。' },
        { q: '3. 為甚麼在西貢比在市區更容易看到滿天繁星？', opts: ['因為遠離城市的光害', '因為西貢沒有雲', '因為西貢離太陽近', '因為白天也有星星'], ans: 0, explain: '第二句寫道「遠離城市的光害後，看見滿天繁星」。' }
      ]
    },
    {
      lang: 'zh-HK', title: '我學會了寫毛筆字',
      text: '小敏參加了學校的中國書法班。剛開始拿毛筆時，她的手總是不停發抖，寫出來的「永」字歪歪斜斜。書法老師握着她的手教她挺直腰背、放慢呼吸、穩穩運筆。經過兩個月的勤奮練習，小敏終於寫出端正有力的春聯，高興地貼在家門口！',
      questions: [
        { q: '1. 小敏剛學書法時遇到甚麼困難？', opts: ['手不停發抖，字寫得歪歪斜斜', '忘記帶墨水', '看不懂中文字', '沒有椅子坐'], ans: 0, explain: '第二句寫明「手總是不停發抖，寫出來的永字歪歪斜斜」。' },
        { q: '2. 書法老師教她寫好毛筆字的要訣是甚麼？', opts: ['挺直腰背、放慢呼吸、穩穩運筆', '越快寫完越好', '站着跳起來寫', '閉上眼睛寫'], ans: 0, explain: '第三句清楚列出三個要訣。' },
        { q: '3. 兩個月後，小敏把自己的書法作品做成甚麼貼在家門口？', opts: ['端正有力的春聯', '一張地圖', '購物清單', '成績單'], ans: 0, explain: '最後一句寫明「寫出端正有力的春聯，高興地貼在家門口」。' }
      ]
    }
  ];

  const EXTRA_EN = [
    {
      lang: 'en-GB', title: 'The Colourful Kite Festival',
      text: 'Last Sunday, Mia and her father joined the Kite Festival at West Kowloon Park. The autumn wind was gentle and steady. Mia held the string tightly while her dad lifted a bright butterfly kite into the air. Soon, dozens of colourful kites danced across the blue sky like giant birds. Mia cheered happily and took many photos.',
      questions: [
        { q: '1. Where did Mia and her father fly their kite?', opts: ['At West Kowloon Park', 'At Victoria Peak', 'Inside the library', 'At Repulse Bay'], ans: 0, explain: 'The first sentence states they joined the Kite Festival at West Kowloon Park.' },
        { q: '2. What shape was Mia\'s kite?', opts: ['A butterfly', 'A dragon', 'A rocket', 'A dolphin'], ans: 0, explain: 'Her dad lifted a bright butterfly kite into the air.' },
        { q: '3. What was the weather like on that day?', opts: ['Gentle and steady autumn wind', 'Heavy rain and thunder', 'Freezing snow', 'Thick fog'], ans: 0, explain: 'The story mentions "The autumn wind was gentle and steady."' }
      ]
    },
    {
      lang: 'en-GB', title: 'Our Class Book Swap',
      text: 'Every Friday afternoon, Class 3B has a Book Swap Corner at the back of the classroom. Students bring finished storybooks from home and exchange them with classmates. Yesterday, Lucas brought a comic about space rockets and borrowed a mystery book from Zoe. Everyone loves discovering new stories without spending any money!',
      questions: [
        { q: '1. When does Class 3B hold its Book Swap Corner?', opts: ['Every Friday afternoon', 'Every Monday morning', 'Every Wednesday night', 'Every Sunday noon'], ans: 0, explain: 'The first sentence states "Every Friday afternoon".' },
        { q: '2. What kind of book did Lucas borrow from Zoe?', opts: ['A mystery book', 'A cookery book', 'A dictionary', 'A sports magazine'], ans: 0, explain: 'Lucas borrowed a mystery book from Zoe.' },
        { q: '3. Where is the Book Swap Corner located?', opts: ['At the back of the classroom', 'At the school gate', 'In the canteen', 'On the playground'], ans: 0, explain: 'The first sentence says "at the back of the classroom".' }
      ]
    },
    {
      lang: 'en-GB', title: 'A Polite Bus Passenger',
      text: 'On Thursday afternoon, Eric took a double-decker bus home from school. At the next stop, an elderly grandfather holding a walking stick got onto the bus slowly. All the seats were full. Eric immediately stood up and offered his seat with a warm smile. The grandfather thanked him kindly, and Eric felt happy inside.',
      questions: [
        { q: '1. How did Eric travel home on Thursday afternoon?', opts: ['By double-decker bus', 'By ferry', 'By bicycle', 'By tram'], ans: 0, explain: 'The first sentence says Eric took a double-decker bus home.' },
        { q: '2. Who got onto the bus holding a walking stick?', opts: ['An elderly grandfather', 'A young firefighter', 'Eric\'s PE teacher', 'A little baby'], ans: 0, explain: 'An elderly grandfather holding a walking stick got onto the bus.' },
        { q: '3. What polite action did Eric do?', opts: ['He stood up and offered his seat', 'He sang a loud song', 'He ate snacks on the bus', 'He got off at the wrong stop'], ans: 0, explain: 'Eric immediately stood up and offered his seat with a warm smile.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Saving Water Every Day',
      text: 'After watching a video about dry villages in General Studies class, Ruby decided to become a Water Saver at home. Now she turns off the tap while brushing her teeth and uses a cup to rinse her mouth. She also helps her mother collect water from washing rice to water the balcony plants. Her parents are very proud of her.',
      questions: [
        { q: '1. In which lesson did Ruby watch the video about dry villages?', opts: ['General Studies', 'Music', 'Visual Arts', 'PE'], ans: 0, explain: 'The first sentence mentions General Studies class.' },
        { q: '2. How does Ruby save water when brushing her teeth?', opts: ['She turns off the tap and uses a cup', 'She stops brushing her teeth', 'She uses apple juice', 'She brushes outside'], ans: 0, explain: 'She turns off the tap and uses a cup to rinse her mouth.' },
        { q: '3. How does Ruby reuse the water from washing rice?', opts: ['To water the balcony plants', 'To wash her shoes', 'To make tea', 'To fill the fish tank'], ans: 0, explain: 'She collects it to water the balcony plants.' }
      ]
    },
    {
      lang: 'en-GB', title: 'The Magic Rainbow Experiment',
      text: 'One sunny morning in science club, Mr Ho took the students outside to the courtyard. He stood with his back to the sun and sprayed fine water mist into the air using a garden bottle. Suddenly, a tiny seven-colour rainbow sparkled right in front of them! The children gasped in amazement and learned how sunlight bends through water droplets.',
      questions: [
        { q: '1. What did Mr Ho use to spray fine water mist?', opts: ['A garden bottle', 'A swimming hose', 'A teacup', 'A spoon'], ans: 0, explain: 'He sprayed fine water mist using a garden bottle.' },
        { q: '2. How many colours appeared in the tiny rainbow?', opts: ['Seven colours', 'Two colours', 'Four colours', 'Ten colours'], ans: 0, explain: 'The text mentions "a tiny seven-colour rainbow".' },
        { q: '3. Where did this science club activity take place?', opts: ['Outside in the courtyard', 'Inside a dark basement', 'At the public library', 'On a bus'], ans: 0, explain: 'Mr Ho took the students outside to the courtyard.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Mid-Autumn Lantern Night',
      text: 'On Mid-Autumn Festival night, Hannah and her family walked to Victoria Park after a delicious reunion dinner. The park was glowing with giant panda, jade rabbit and golden mooncake lanterns. Hannah carried a shining star lantern while her little brother wore cute rabbit ears. Under the bright round moon, they shared sweet lotus-seed mooncakes happily.',
      questions: [
        { q: '1. Where did Hannah\'s family go after reunion dinner?', opts: ['To Victoria Park', 'To the cinema', 'To the airport', 'To a bookshop'], ans: 0, explain: 'They walked to Victoria Park after reunion dinner.' },
        { q: '2. What shape of lantern did Hannah carry?', opts: ['A star lantern', 'A dragon lantern', 'A train lantern', 'A flower lantern'], ans: 0, explain: 'Hannah carried a shining star lantern.' },
        { q: '3. What kind of mooncakes did the family share?', opts: ['Sweet lotus-seed mooncakes', 'Cheese mooncakes', 'Spicy beef mooncakes', 'Banana mooncakes'], ans: 0, explain: 'They shared sweet lotus-seed mooncakes happily.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Visiting Hong Kong Wetland Park',
      text: 'In December, Class 3D visited Hong Kong Wetland Park in Tin Shui Wai. Inside a quiet wooden bird hide, students looked through binoculars at black-faced spoonbills resting on the mudflats. Their guide explained that these rare birds fly south every winter to stay warm. Everyone promised to protect wetlands and never litter.',
      questions: [
        { q: '1. Where is Hong Kong Wetland Park located?', opts: ['In Tin Shui Wai', 'In Causeway Bay', 'In Central', 'In Mong Kok'], ans: 0, explain: 'The first sentence states it is in Tin Shui Wai.' },
        { q: '2. What tool did the students use to watch the birds?', opts: ['Binoculars', 'Magnifying glasses', 'Sunglasses', 'Mirrors'], ans: 0, explain: 'They looked through binoculars inside the wooden bird hide.' },
        { q: '3. Why do black-faced spoonbills fly south every winter?', opts: ['To stay warm', 'To find snow', 'To visit schools', 'To watch fireworks'], ans: 0, explain: 'The guide explained they fly south every winter to stay warm.' }
      ]
    },
    {
      lang: 'en-GB', title: 'A Trip to Tai O Village',
      text: 'During the Easter holiday, Max travelled with his parents to Tai O on Lantau Island. Max was amazed to see traditional stilt houses standing over the calm river water. They tried warm silky tofu pudding at a small corner shop and watched colourful wooden fishing boats glide past. Max drew a picture of the stilt houses in his travel diary.',
      questions: [
        { q: '1. What kind of traditional houses did Max see in Tai O?', opts: ['Stilt houses over the water', 'Glass skyscrapers', 'Snow igloos', 'Stone castles'], ans: 0, explain: 'Max saw traditional stilt houses standing over the calm river water.' },
        { q: '2. What sweet snack did Max\'s family try at a corner shop?', opts: ['Warm silky tofu pudding', 'Chocolate ice cream', 'French fries', 'Apple pie'], ans: 0, explain: 'They tried warm silky tofu pudding.' },
        { q: '3. Where did Max draw a picture of the stilt houses?', opts: ['In his travel diary', 'On the classroom wall', 'On a bus ticket', 'On his lunch box'], ans: 0, explain: 'The last sentence says "in his travel diary".' }
      ]
    },
    {
      lang: 'en-GB', title: 'My First Supermarket Errand',
      text: 'On Sunday afternoon, Mum was busy cooking soup, so she gave Tim a short shopping list and fifty dollars. Tim walked to the supermarket downstairs to buy one carton of fresh milk and six eggs. He checked the expiry date on the milk carefully and counted his change at the cashier. Mum gave him a big thumbs-up when he returned!',
      questions: [
        { q: '1. How much money did Mum give Tim for the errand?', opts: ['Fifty dollars', 'Ten dollars', 'One hundred dollars', 'Twenty dollars'], ans: 0, explain: 'Mum gave Tim a short shopping list and fifty dollars.' },
        { q: '2. What two things did Tim buy at the supermarket?', opts: ['Fresh milk and six eggs', 'Bread and apples', 'Noodles and fish', 'Cake and cola'], ans: 0, explain: 'He bought one carton of fresh milk and six eggs.' },
        { q: '3. What careful habit did Tim show before buying the milk?', opts: ['He checked the expiry date', 'He opened the carton to drink it', 'He shook it ten times', 'He asked a stranger to pay'], ans: 0, explain: 'Tim checked the expiry date on the milk carefully.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Dragon Boat Race Day',
      text: 'On Dragon Boat Festival afternoon, Ella went to Shing Mun River in Sha Tin with her grandparents. Loud drumbeats echoed across the water as teams of strong paddlers raced long colourful dragon boats forward. Ella waved a small paper flag and cheered at the top of her voice. Earlier that morning, she had also eaten a tasty sticky rice dumpling!',
      questions: [
        { q: '1. Where did Ella watch the dragon boat races?', opts: ['At Shing Mun River in Sha Tin', 'At Victoria Park', 'At the Science Museum', 'At Disneyland'], ans: 0, explain: 'The first sentence states she went to Shing Mun River in Sha Tin.' },
        { q: '2. What did Ella wave while cheering for the paddlers?', opts: ['A small paper flag', 'Her school bag', 'A big umbrella', 'A wooden spoon'], ans: 0, explain: 'Ella waved a small paper flag and cheered.' },
        { q: '3. What traditional festival food did Ella eat that morning?', opts: ['A sticky rice dumpling', 'A mooncake', 'A birthday cake', 'A hamburger'], ans: 0, explain: 'She ate a tasty sticky rice dumpling (糭子).' }
      ]
    },
    {
      lang: 'en-GB', title: 'A Brave Visit to the Dentist',
      text: 'Last Wednesday, Oscar had a small toothache because he ate too many sweets. His father took him to Dr Kwok\'s dental clinic. At first, Oscar felt nervous sitting in the big chair. However, Dr Kwok was very gentle and fixed the tiny cavity painlessly. Oscar promised to brush his teeth carefully every morning and night from then on.',
      questions: [
        { q: '1. Why did Oscar have a small toothache?', opts: ['He ate too many sweets', 'He drank too much water', 'He brushed too often', 'He ate fresh broccoli'], ans: 0, explain: 'The first sentence explains he ate too many sweets.' },
        { q: '2. What was the dentist\'s name?', opts: ['Dr Kwok', 'Dr Chan', 'Dr Wong', 'Dr Lee'], ans: 0, explain: 'His father took him to Dr Kwok\'s dental clinic.' },
        { q: '3. What did Oscar promise to do from then on?', opts: ['Brush his teeth every morning and night', 'Never eat fruit again', 'Sleep in the clinic', 'Eat more lollipops'], ans: 0, explain: 'Oscar promised to brush his teeth carefully every morning and night.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Recycling Day at Home',
      text: 'Every Saturday morning, Kate and her brother help sort the household recycling. They place old newspapers into the blue bin, clean metal cans into the yellow bin, and rinsed plastic bottles into the brown bin. Dad says recycling helps reduce rubbish in Hong Kong\'s landfills and keeps our city clean and green.',
      questions: [
        { q: '1. Which bin do Kate and her brother put old newspapers into?', opts: ['The blue bin', 'The yellow bin', 'The brown bin', 'The black bin'], ans: 0, explain: 'Old newspapers go into the blue bin.' },
        { q: '2. What do they put into the yellow bin?', opts: ['Clean metal cans', 'Plastic bottles', 'Glass jars', 'Food waste'], ans: 0, explain: 'Clean metal cans go into the yellow bin.' },
        { q: '3. When do they sort the household recycling?', opts: ['Every Saturday morning', 'Every Monday night', 'Every Friday noon', 'Every Wednesday evening'], ans: 0, explain: 'The first sentence states "Every Saturday morning".' }
      ]
    },
    {
      lang: 'en-GB', title: 'The Hong Kong Railway Museum',
      text: 'Last Sunday, Jack visited the Hong Kong Railway Museum in Tai Po Market with his grandfather. They walked inside an old green train carriage with shiny wooden benches. Grandpa smiled and said he used to ride that exact kind of train to work fifty years ago! Jack thought learning history from Grandpa was even better than reading a textbook.',
      questions: [
        { q: '1. Where is the Hong Kong Railway Museum located?', opts: ['In Tai Po Market', 'In Tsim Sha Tsui', 'In Central', 'In Repulse Bay'], ans: 0, explain: 'The first sentence says "in Tai Po Market".' },
        { q: '2. What colour was the old train carriage they walked inside?', opts: ['Green', 'Purple', 'Orange', 'Pink'], ans: 0, explain: 'They walked inside an old green train carriage.' },
        { q: '3. Who used to ride that kind of train fifty years ago?', opts: ['Jack\'s grandfather', 'Jack\'s classmate', 'Jack\'s teacher', 'Jack\'s little sister'], ans: 0, explain: 'Grandpa said he used to ride that exact kind of train fifty years ago.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Our School Music Concert',
      text: 'On Friday evening, our school held its annual Music Concert in the big hall. Sarah played a cheerful tune on her recorder with five classmates. Before going on stage, Sarah\'s hands felt cold, so she took three deep breaths. Their performance went smoothly without a single mistake, and the audience clapped warmly for them!',
      questions: [
        { q: '1. What musical instrument did Sarah play at the concert?', opts: ['The recorder', 'The drums', 'The trumpet', 'The guitar'], ans: 0, explain: 'Sarah played a cheerful tune on her recorder.' },
        { q: '2. How did Sarah calm herself down before going on stage?', opts: ['She took three deep breaths', 'She ran around the hall', 'She drank iced cola', 'She went home early'], ans: 0, explain: 'She took three deep breaths before going on stage.' },
        { q: '3. How many classmates played with Sarah on stage?', opts: ['Five classmates', 'Two classmates', 'Ten classmates', 'Twenty classmates'], ans: 0, explain: 'She played with five classmates.' }
      ]
    },
    {
      lang: 'en-GB', title: 'A Visit to Hong Kong Park',
      text: 'On a sunny Sunday morning, Iris went to Hong Kong Park in Admiralty with her parents. First, they walked through the giant aviary and listened to tropical birds singing high in the trees. Next, they watched small turtles sunbathing on rocks beside the lily pond. Iris loved hearing the peaceful waterfall right in the middle of the busy city.',
      questions: [
        { q: '1. Where is Hong Kong Park located?', opts: ['In Admiralty', 'In Sha Tin', 'In Yuen Long', 'In Sai Kung'], ans: 0, explain: 'The first sentence states Hong Kong Park is in Admiralty.' },
        { q: '2. What animals were sunbathing on rocks beside the lily pond?', opts: ['Small turtles', 'Brown bears', 'White lambs', 'Sea lions'], ans: 0, explain: 'They watched small turtles sunbathing on rocks.' },
        { q: '3. What peaceful sound did Iris love hearing in the park?', opts: ['The waterfall', 'Car horns', 'Loud drums', 'Aeroplanes'], ans: 0, explain: 'The last sentence says she loved hearing the peaceful waterfall.' }
      ]
    },
    {
      lang: 'en-GB', title: 'The Piggy Bank Goal',
      text: 'Nora has a yellow piggy bank on her bookshelf. Every week, she saves ten dollars of her pocket money inside it. After ten weeks, Nora had saved one hundred dollars! She used sixty dollars to buy a watercolour paint set for herself and forty dollars to buy a pretty scarf for her grandmother. Grandma hugged Nora tightly.',
      questions: [
        { q: '1. How much pocket money does Nora save every week?', opts: ['Ten dollars', 'Five dollars', 'Twenty dollars', 'Fifty dollars'], ans: 0, explain: 'She saves ten dollars of her pocket money every week.' },
        { q: '2. How much had Nora saved after ten weeks?', opts: ['One hundred dollars', 'Sixty dollars', 'Forty dollars', 'Two hundred dollars'], ans: 0, explain: '10 dollars × 10 weeks = one hundred dollars.' },
        { q: '3. What gift did Nora buy for her grandmother?', opts: ['A pretty scarf', 'A paint set', 'A piggy bank', 'A storybook'], ans: 0, explain: 'She spent forty dollars to buy a pretty scarf for her grandmother.' }
      ]
    },
    {
      lang: 'en-GB', title: 'A Rainy Sunday Board Game',
      text: 'Last Sunday afternoon, heavy rain cancelled Luke\'s outdoor football match. Luke felt sad at first, so his mother suggested playing a family chess and word-game tournament in the living room. Dad made warm popcorn for everyone. By six o\'clock, Luke had laughed so much that he forgot all about the rain outside!',
      questions: [
        { q: '1. Which outdoor activity was cancelled by the heavy rain?', opts: ['Luke\'s football match', 'A beach swim', 'A mountain hike', 'A kite contest'], ans: 0, explain: 'The first sentence states heavy rain cancelled Luke\'s outdoor football match.' },
        { q: '2. What warm snack did Dad make for everyone?', opts: ['Warm popcorn', 'Fried noodles', 'Apple salad', 'Ice cream'], ans: 0, explain: 'Dad made warm popcorn for everyone.' },
        { q: '3. Who suggested playing indoor board games?', opts: ['Luke\'s mother', 'Luke\'s teacher', 'Luke\'s neighbour', 'Luke\'s coach'], ans: 0, explain: 'His mother suggested playing a family tournament in the living room.' }
      ]
    },
    {
      lang: 'en-GB', title: 'The Honest Finder',
      text: 'During recess, Cathy found a shiny silver watch lying near the drinking fountain in the playground. Instead of keeping it, she walked straight to the staff room and handed it to Miss Fung. At the end of the day, a grateful Primary 5 boy got his watch back and thanked Cathy for her honesty.',
      questions: [
        { q: '1. Where did Cathy find the shiny silver watch?', opts: ['Near the drinking fountain', 'Inside her desk', 'On the school bus', 'In the library'], ans: 0, explain: 'She found it lying near the drinking fountain in the playground.' },
        { q: '2. Who did Cathy hand the watch to?', opts: ['Miss Fung in the staff room', 'Her best friend', 'The bus driver', 'The tuck shop owner'], ans: 0, explain: 'She walked straight to the staff room and handed it to Miss Fung.' },
        { q: '3. Who was the owner of the watch?', opts: ['A Primary 5 boy', 'A Primary 1 girl', 'The school principal', 'Miss Fung'], ans: 0, explain: 'A grateful Primary 5 boy got his watch back.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Stargazing in Sai Kung',
      text: 'One clear Saturday night in October, Alex went camping with his parents at a campsite in Sai Kung. Far away from bright city lights, the dark sky sparkled with hundreds of tiny stars. Dad opened a star map and helped Alex spot the Big Dipper, which looks like a big spoon! Alex thought camping under the stars was unforgettable.',
      questions: [
        { q: '1. In which month did Alex go camping in Sai Kung?', opts: ['October', 'July', 'February', 'May'], ans: 0, explain: 'The first sentence says "One clear Saturday night in October".' },
        { q: '2. What does the Big Dipper look like in the story?', opts: ['A big spoon', 'A giant bicycle', 'A square box', 'A red apple'], ans: 0, explain: 'The text states the Big Dipper "looks like a big spoon".' },
        { q: '3. Why could Alex see so many stars in Sai Kung?', opts: ['Because it was far away from bright city lights', 'Because it was daytime', 'Because he used a flashlight', 'Because it was raining'], ans: 0, explain: 'Far away from bright city lights, the dark sky sparkled with stars.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Caring for Our Eyes',
      text: 'This morning, an eye doctor visited our school hall to talk about eye care. She taught us the simple "20-20-20 rule": every twenty minutes of reading or using a tablet, look at something far away for twenty seconds. She also reminded us to read under bright light and eat carrots and leafy green vegetables.',
      questions: [
        { q: '1. Who visited the school hall this morning?', opts: ['An eye doctor', 'A vet', 'A postman', 'A chef'], ans: 0, explain: 'The first sentence states an eye doctor visited the school hall.' },
        { q: '2. According to the rule, how long should you look far away every 20 minutes?', opts: ['For twenty seconds', 'For twenty hours', 'For one second', 'For ten minutes'], ans: 0, explain: 'Look at something far away for twenty seconds.' },
        { q: '3. Which vegetables did the eye doctor recommend eating?', opts: ['Carrots and leafy green vegetables', 'French fries and crisps', 'Chocolate bars', 'Sweets and biscuits'], ans: 0, explain: 'She reminded students to eat carrots and leafy green vegetables.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Making Paper Lanterns',
      text: 'In Visual Arts lesson, Miss Tse showed us how to make eco-friendly lanterns from clean plastic bottles and coloured tissue paper. First, we cut star shapes carefully and glued them around the bottle. Next, we tied a ribbon handle at the top and put a safe LED tea light inside. Our classroom looked magical when we turned off the lights!',
      questions: [
        { q: '1. What recycled material was used to make the lanterns?', opts: ['Clean plastic bottles', 'Old shoes', 'Glass plates', 'Metal cans'], ans: 0, explain: 'They made eco-friendly lanterns from clean plastic bottles.' },
        { q: '2. What kind of light did the students put inside each lantern?', opts: ['A safe LED tea light', 'A real fire candle', 'A car headlight', 'A computer screen'], ans: 0, explain: 'They put a safe LED tea light inside.' },
        { q: '3. What shapes did the students cut from coloured tissue paper?', opts: ['Star shapes', 'Triangle roofs', 'Car wheels', 'Alphabet letters'], ans: 0, explain: 'First, they cut star shapes carefully.' }
      ]
    },
    {
      lang: 'en-GB', title: 'A Postcard from Japan',
      text: 'Yesterday afternoon, Tina checked the letterbox and found a colourful postcard from her cousin Ken in Tokyo. On the front of the postcard was a snowy photo of Mount Fuji with pink cherry blossoms below. Ken wrote that he ate hot ramen noodles and rode the super-fast bullet train. Tina pinned the postcard proudly beside her study desk.',
      questions: [
        { q: '1. Who sent the postcard from Tokyo to Tina?', opts: ['Her cousin Ken', 'Her classmate Amy', 'Her uncle Ben', 'Her teacher'], ans: 0, explain: 'It was from her cousin Ken in Tokyo.' },
        { q: '2. What famous mountain was shown on the front of the postcard?', opts: ['Mount Fuji', 'Lion Rock', 'Tai Mo Shan', 'Victoria Peak'], ans: 0, explain: 'On the front was a snowy photo of Mount Fuji.' },
        { q: '3. Where did Tina display the postcard?', opts: ['Beside her study desk', 'Inside the fridge', 'On the front door', 'In her backpack'], ans: 0, explain: 'Tina pinned the postcard proudly beside her study desk.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Our Balcony Herb Garden',
      text: 'Last month, Dad and I planted mint, basil and cherry tomatoes in three small pots on our balcony. Every evening after homework, I check the soil with my finger and water the plants if they feel dry. Yesterday, we picked our very first ripe red tomato and added fresh basil leaves to our homemade pasta. It tasted amazing!',
      questions: [
        { q: '1. How many small pots did they plant on the balcony?', opts: ['Three small pots', 'One big pot', 'Ten pots', 'Six pots'], ans: 0, explain: 'They planted mint, basil and cherry tomatoes in three small pots.' },
        { q: '2. When does the writer check the soil?', opts: ['Every evening after homework', 'Every midnight', 'Once a month', 'Only on Sundays'], ans: 0, explain: 'Every evening after homework, the writer checks the soil.' },
        { q: '3. What dish did they add the fresh basil leaves to?', opts: ['Homemade pasta', 'Fruit salad', 'Milk tea', 'Fried rice'], ans: 0, explain: 'They added fresh basil leaves to their homemade pasta.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Cheung Chau Bun Festival',
      text: 'On Buddha\'s Birthday in May, Peter and his aunt took a ferry from Central to Cheung Chau Island. The narrow streets were packed with cheering visitors watching the colourful floating parade, where children dressed like historical heroes waved from high stands. Before leaving, Peter bought two soft "Ping On" buns stamped with red characters for good luck.',
      questions: [
        { q: '1. How did Peter and his aunt get to Cheung Chau Island?', opts: ['By ferry from Central', 'By MTR', 'By tram', 'By cable car'], ans: 0, explain: 'They took a ferry from Central to Cheung Chau Island.' },
        { q: '2. Who waved from high stands during the colourful parade?', opts: ['Children dressed like historical heroes', 'Giant robots', 'Clowns on bicycles', 'Trained dolphins'], ans: 0, explain: 'Children dressed like historical heroes waved from high stands.' },
        { q: '3. What traditional treat did Peter buy before leaving?', opts: ['Two "Ping On" buns', 'A box of mooncakes', 'Ice cream cones', 'Potato chips'], ans: 0, explain: 'Peter bought two soft "Ping On" buns.' }
      ]
    },
    {
      lang: 'en-GB', title: 'The Helpful Monitor',
      text: 'Wendy is the class monitor of Class 3A. Every morning before the first bell rings, she opens the classroom windows to let fresh air in and collects the homework notebooks neatly on the teacher\'s desk. When a new transfer student from Macau joined last week, Wendy showed him around the campus kindly and invited him to play at recess.',
      questions: [
        { q: '1. What is Wendy\'s role in Class 3A?', opts: ['Class monitor', 'Library helper', 'Sports captain', 'Bus prefect'], ans: 0, explain: 'The first sentence states Wendy is the class monitor.' },
        { q: '2. Where did the new transfer student come from?', opts: ['Macau', 'London', 'Sydney', 'Bangkok'], ans: 0, explain: 'The story mentions a new transfer student from Macau.' },
        { q: '3. What does Wendy open every morning before the first bell?', opts: ['The classroom windows', 'The school gate', 'Her lunch box', 'The library cupboard'], ans: 0, explain: 'She opens the classroom windows to let fresh air in.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Hiking to Victoria Peak',
      text: 'On Chung Yeung Festival morning, Mark hiked up to Victoria Peak with his cousins. The autumn air was crisp and cool. Along the shady tree-lined trail, they heard cicadas singing and spotted bright orange butterflies. When they reached the lookout point, the whole glittering harbour and tall skyscrapers spread out below them like a toy city!',
      questions: [
        { q: '1. On which festival did Mark hike up to Victoria Peak?', opts: ['Chung Yeung Festival', 'Dragon Boat Festival', 'Christmas Day', 'Easter Sunday'], ans: 0, explain: 'The first sentence states "On Chung Yeung Festival morning".' },
        { q: '2. What insects did they hear singing along the trail?', opts: ['Cicadas', 'Bees', 'Mosquitoes', 'Ants'], ans: 0, explain: 'They heard cicadas singing along the trail.' },
        { q: '3. What did the harbour and skyscrapers look like from the lookout point?', opts: ['Like a toy city', 'Like a snowy desert', 'Like a dark cave', 'Like a swimming pool'], ans: 0, explain: 'The last sentence compares the view to "a toy city".' }
      ]
    },
    {
      lang: 'en-GB', title: 'Visiting the Elderly Centre',
      text: 'Before Lunar New Year, our school volunteer team visited a neighbourhood elderly centre. First, we sang two cheerful New Year songs together. Then we presented handmade red banners and sweet tangerines to the grandmas and grandpas. An old lady held Anna\'s hand warmly and said our visit brought sunshine into the whole room!',
      questions: [
        { q: '1. When did the school volunteer team visit the elderly centre?', opts: ['Before Lunar New Year', 'During summer exams', 'On Halloween night', 'After Mid-Autumn Festival'], ans: 0, explain: 'The first sentence says "Before Lunar New Year".' },
        { q: '2. What gifts did the students give to the elderly?', opts: ['Handmade red banners and sweet tangerines', 'Toy robots and comic books', 'Pencils and rulers', 'Footballs and caps'], ans: 0, explain: 'They presented handmade red banners and sweet tangerines.' },
        { q: '3. How many New Year songs did the students sing?', opts: ['Two songs', 'Five songs', 'One song', 'Ten songs'], ans: 0, explain: 'First, they sang two cheerful New Year songs together.' }
      ]
    },
    {
      lang: 'en-GB', title: 'The Neat Study Desk',
      text: 'Ben\'s study desk used to be messy with scattered crayons, loose worksheets and missing rubbers. On Saturday morning, Ben decided to tidy everything properly. He placed his textbooks upright between bookends, sorted his pens into a tidy cup, and recycled scrap paper. Now his desk looks spotless and he finishes his homework much faster!',
      questions: [
        { q: '1. What problem did Ben have with his desk before Saturday?', opts: ['It was messy with scattered stationery and worksheets', 'It was too small for a book', 'One leg was broken', 'It had no chair'], ans: 0, explain: 'His desk used to be messy with scattered crayons, worksheets and missing rubbers.' },
        { q: '2. What did Ben do with his scrap paper?', opts: ['He recycled it', 'He hid it under the bed', 'He threw it out the window', 'He glued it to the desk'], ans: 0, explain: 'He recycled the scrap paper.' },
        { q: '3. What good result came from tidying his desk?', opts: ['He finishes his homework much faster', 'He gets no more homework', 'He found fifty dollars', 'His desk changed colour'], ans: 0, explain: 'The last sentence says he finishes his homework much faster.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Our School Bauhinia Trees',
      text: 'Every autumn and winter, the bauhinia trees beside our school playground bloom with bright purplish-red flowers. Looking closely, each flower has five graceful petals, and every green leaf looks like a twin-lobed heart! Our teacher explained that the Hong Kong bauhinia is our city\'s floral emblem and appears proudly on the regional flag.',
      questions: [
        { q: '1. What colour are the bauhinia flowers beside the playground?', opts: ['Purplish-red', 'Bright yellow', 'Sky blue', 'Pure black'], ans: 0, explain: 'The first sentence describes them as "bright purplish-red flowers".' },
        { q: '2. How many petals does each bauhinia flower have?', opts: ['Five petals', 'Three petals', 'Eight petals', 'Ten petals'], ans: 0, explain: 'Each flower has five graceful petals.' },
        { q: '3. Where does the bauhinia emblem proudly appear?', opts: ['On the Hong Kong regional flag', 'On football jerseys only', 'On library bookmarks only', 'On bus tickets only'], ans: 0, explain: 'It appears proudly on the regional flag.' }
      ]
    },
    {
      lang: 'en-GB', title: 'Learning to Swim Freestyle',
      text: 'Last summer, Chloe joined a swimming class at Kowloon Park Pool. At first, she felt nervous putting her face in the water. Her patient coach taught her to blow gentle bubbles underwater and kick smoothly with a foam board. After six lessons, Chloe swam across the whole twenty-five-metre pool on her own and beamed with pride!',
      questions: [
        { q: '1. Where did Chloe attend her swimming class?', opts: ['At Kowloon Park Pool', 'At Repulse Bay Beach', 'At Victoria Park', 'At Sha Tin River'], ans: 0, explain: 'She joined a swimming class at Kowloon Park Pool.' },
        { q: '2. What equipment did Chloe use to practise kicking?', opts: ['A foam board', 'A tennis racket', 'A skipping rope', 'A wooden boat'], ans: 0, explain: 'Her coach taught her to kick smoothly with a foam board.' },
        { q: '3. How far did Chloe swim on her own after six lessons?', opts: ['Twenty-five metres', 'Five metres', 'One hundred metres', 'One kilometre'], ans: 0, explain: 'She swam across the whole twenty-five-metre pool.' }
      ]
    }
  ];

  global.P3_STORIES_90D = {
    cn: EXTRA_CN,
    en: EXTRA_EN
  };
})(window);
