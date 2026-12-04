/* 香港小三英文科 90 日不重複題庫引擎 (en1: 460+, en2: 90 篇海報通告, en3: 270 串字詞彙, en4: 90 篇長答短文) */
(function (global) {
  'use strict';

  /* ==================== 1. 270 個香港小三必考英文串字詞彙（90 日 × 3 字零重複） ==================== */
  const SPELLING_270 = [
    // Food & Drinks (45)
    { emoji: '🥢', word: 'chopsticks', zh: '筷子' }, { emoji: '🥄', word: 'spoon', zh: '湯匙' },
    { emoji: '🍴', word: 'fork', zh: '叉子' }, { emoji: '🔪', word: 'knife', zh: '餐刀' },
    { emoji: '🥣', word: 'bowl', zh: '碗' }, { emoji: '🍽️', word: 'plate', zh: '碟子' },
    { emoji: '🥗', word: 'salad', zh: '沙律' }, { emoji: '🍕', word: 'pizza', zh: '薄餅' },
    { emoji: '🍜', word: 'noodles', zh: '麵條' }, { emoji: '🥟', word: 'dumplings', zh: '餃子' },
    { emoji: '🥞', word: 'pancakes', zh: '班戟' }, { emoji: '🥪', word: 'sandwich', zh: '三文治' },
    { emoji: '🍳', word: 'fried egg', zh: '煎蛋' }, { emoji: '🍓', word: 'strawberry', zh: '士多啤梨' },
    { emoji: '🍉', word: 'watermelon', zh: '西瓜' }, { emoji: '🍍', word: 'pineapple', zh: '菠蘿' },
    { emoji: '🍌', word: 'banana', zh: '香蕉' }, { emoji: '🍎', word: 'apple', zh: '蘋果' },
    { emoji: '🍊', word: 'orange', zh: '橙' }, { emoji: '🍇', word: 'grapes', zh: '提子' },
    { emoji: '🥭', word: 'mango', zh: '芒果' }, { emoji: '🍑', word: 'peach', zh: '桃子' },
    { emoji: '🍐', word: 'pear', zh: '雪梨' }, { emoji: '🍒', word: 'cherry', zh: '櫻桃' },
    { emoji: '🥕', word: 'carrot', zh: '紅蘿蔔' }, { emoji: '🍅', word: 'tomato', zh: '番茄' },
    { emoji: '🥦', word: 'broccoli', zh: '西蘭花' }, { emoji: '🥔', word: 'potato', zh: '薯仔' },
    { emoji: '🌽', word: 'corn', zh: '粟米' }, { emoji: '🍄', word: 'mushroom', zh: '蘑菇' },
    { emoji: '🧀', word: 'cheese', zh: '芝士' }, { emoji: '🍞', word: 'bread', zh: '麵包' },
    { emoji: '🧈', word: 'butter', zh: '牛油' }, { emoji: '🍚', word: 'rice', zh: '白飯' },
    { emoji: '🍲', word: 'soup', zh: '湯' }, { emoji: '🍗', word: 'chicken', zh: '雞肉' },
    { emoji: '🐟', word: 'fish', zh: '魚' }, { emoji: '🍤', word: 'shrimp', zh: '蝦' },
    { emoji: '🍔', word: 'hamburger', zh: '漢堡包' }, { emoji: '🎂', word: 'cake', zh: '蛋糕' },
    { emoji: '🍪', word: 'biscuit', zh: '餅乾' }, { emoji: '🍦', word: 'ice cream', zh: '雪糕' },
    { emoji: '🥛', word: 'milk', zh: '牛奶' }, { emoji: '🧃', word: 'juice', zh: '果汁' },
    { emoji: '🍵', word: 'tea', zh: '茶' },
    // School & Stationery (35)
    { emoji: '🎒', word: 'school bag', zh: '書包' }, { emoji: '✏️', word: 'pencil', zh: '鉛筆' },
    { emoji: '🖊️', word: 'pen', zh: '原子筆' }, { emoji: '📏', word: 'ruler', zh: '間尺' },
    { emoji: '🧽', word: 'rubber', zh: '擦膠' }, { emoji: '✂️', word: 'scissors', zh: '剪刀' },
    { emoji: '📓', word: 'notebook', zh: '筆記簿' }, { emoji: '📖', word: 'storybook', zh: '故事書' },
    { emoji: '📕', word: 'dictionary', zh: '字典' }, { emoji: '📚', word: 'library', zh: '圖書館' },
    { emoji: '🏫', word: 'classroom', zh: '課室' }, { emoji: '🛝', word: 'playground', zh: '操場' },
    { emoji: '🖥️', word: 'computer', zh: '電腦' }, { emoji: '🖍️', word: 'crayon', zh: '蠟筆' },
    { emoji: '🎨', word: 'paint', zh: '顏料' }, { emoji: '🖌️', word: 'brush', zh: '畫筆' },
    { emoji: '📝', word: 'homework', zh: '功課' }, { emoji: '📅', word: 'timetable', zh: '時間表' },
    { emoji: '🔖', word: 'bookmark', zh: '書籤' }, { emoji: '👩‍🏫', word: 'teacher', zh: '老師' },
    { emoji: '🧑‍🎓', word: 'student', zh: '學生' }, { emoji: '👦', word: 'classmate', zh: '同學' },
    { emoji: '🔔', word: 'bell', zh: '鐘聲' }, { emoji: '🪑', word: 'chair', zh: '椅子' },
    { emoji: '🪧', word: 'blackboard', zh: '黑板' }, { emoji: '📐', word: 'maths', zh: '數學' },
    { emoji: '🔬', word: 'science', zh: '科學' }, { emoji: '🎵', word: 'music', zh: '音樂' },
    { emoji: '⚽', word: 'sports', zh: '體育運動' }, { emoji: '🇬🇧', word: 'english', zh: '英文' },
    { emoji: '🏮', word: 'chinese', zh: '中文' }, { emoji: '🧪', word: 'lesson', zh: '課堂' },
    { emoji: '🏅', word: 'prize', zh: '獎品' }, { emoji: '📄', word: 'worksheet', zh: '工作紙' },
    { emoji: '📎', word: 'glue', zh: '膠水' },
    // Animals & Nature (45)
    { emoji: '🐶', word: 'puppy', zh: '小狗' }, { emoji: '🐱', word: 'kitten', zh: '小貓' },
    { emoji: '🐰', word: 'rabbit', zh: '兔子' }, { emoji: '🐹', word: 'hamster', zh: '倉鼠' },
    { emoji: '🐼', word: 'panda', zh: '熊貓' }, { emoji: '🦁', word: 'lion', zh: '獅子' },
    { emoji: '🐯', word: 'tiger', zh: '老虎' }, { emoji: '🐘', word: 'elephant', zh: '大象' },
    { emoji: '🦒', word: 'giraffe', zh: '長頸鹿' }, { emoji: '🦓', word: 'zebra', zh: '斑馬' },
    { emoji: '🐵', word: 'monkey', zh: '猴子' }, { emoji: '🐻', word: 'bear', zh: '熊' },
    { emoji: '🦊', word: 'fox', zh: '狐狸' }, { emoji: '🐴', word: 'horse', zh: '馬' },
    { emoji: '🐄', word: 'cow', zh: '乳牛' }, { emoji: '🐑', word: 'sheep', zh: '綿羊' },
    { emoji: '🐑', word: 'lamb', zh: '小羊' }, { emoji: '🐷', word: 'pig', zh: '豬' },
    { emoji: '🦆', word: 'duck', zh: '鴨子' }, { emoji: '🐔', word: 'hen', zh: '母雞' },
    { emoji: '🦜', word: 'parrot', zh: '鸚鵡' }, { emoji: '🦉', word: 'owl', zh: '貓頭鷹' },
    { emoji: '🐧', word: 'penguin', zh: '企鵝' }, { emoji: '🐬', word: 'dolphin', zh: '海豚' },
    { emoji: '🐋', word: 'whale', zh: '鯨魚' }, { emoji: '🦈', word: 'shark', zh: '鯊魚' },
    { emoji: '🐢', word: 'turtle', zh: '海龜' }, { emoji: '🐸', word: 'frog', zh: '青蛙' },
    { emoji: '🦋', word: 'butterfly', zh: '蝴蝶' }, { emoji: '🐝', word: 'bee', zh: '蜜蜂' },
    { emoji: '🐜', word: 'ant', zh: '螞蟻' }, { emoji: '🐌', word: 'snail', zh: '蝸牛' },
    { emoji: '🌻', word: 'sunflower', zh: '向日葵' }, { emoji: '🌹', word: 'rose', zh: '玫瑰' },
    { emoji: '🌸', word: 'flower', zh: '花朵' }, { emoji: '🌳', word: 'tree', zh: '大樹' },
    { emoji: '🍃', word: 'leaf', zh: '樹葉' }, { emoji: '🌱', word: 'seed', zh: '種子' },
    { emoji: '🌿', word: 'grass', zh: '青草' }, { emoji: '⛰️', word: 'mountain', zh: '高山' },
    { emoji: '🏞️', word: 'river', zh: '河流' }, { emoji: '🌊', word: 'ocean', zh: '海洋' },
    { emoji: '🏖️', word: 'beach', zh: '沙灘' }, { emoji: '🏝️', word: 'island', zh: '島嶼' },
    { emoji: '🌲', word: 'forest', zh: '森林' },
    // Transport & Places (35)
    { emoji: '🚌', word: 'school bus', zh: '校巴' }, { emoji: '🚆', word: 'train', zh: '火車' },
    { emoji: '🚋', word: 'tram', zh: '電車' }, { emoji: '🚕', word: 'taxi', zh: '的士' },
    { emoji: '⛴️', word: 'ferry', zh: '渡輪' }, { emoji: '✈️', word: 'plane', zh: '飛機' },
    { emoji: '🚲', word: 'bicycle', zh: '單車' }, { emoji: '🚗', word: 'car', zh: '私家車' },
    { emoji: '🚢', word: 'ship', zh: '輪船' }, { emoji: '🚠', word: 'cable car', zh: '纜車' },
    { emoji: '🏥', word: 'hospital', zh: '醫院' }, { emoji: '🏪', word: 'supermarket', zh: '超級市場' },
    { emoji: '🥖', word: 'bakery', zh: '麵包店' }, { emoji: '🏛️', word: 'museum', zh: '博物館' },
    { emoji: '🌳', word: 'park', zh: '公園' }, { emoji: '🦁', word: 'zoo', zh: '動物園' },
    { emoji: '🌾', word: 'farm', zh: '農場' }, { emoji: '🍽️', word: 'restaurant', zh: '餐廳' },
    { emoji: '🎬', word: 'cinema', zh: '戲院' }, { emoji: '📮', word: 'post office', zh: '郵政局' },
    { emoji: '🚒', word: 'fire station', zh: '消防局' }, { emoji: '👮', word: 'police station', zh: '警署' },
    { emoji: '🏦', word: 'bank', zh: '銀行' }, { emoji: '🏬', word: 'shopping mall', zh: '商場' },
    { emoji: '🏬', word: 'bookshop', zh: '書店' }, { emoji: '🐾', word: 'pet shop', zh: '寵物店' },
    { emoji: '🏊', word: 'swimming pool', zh: '泳池' }, { emoji: '🏟️', word: 'stadium', zh: '運動場' },
    { emoji: '🚉', word: 'station', zh: '車站' }, { emoji: '🛫', word: 'airport', zh: '機場' },
    { emoji: '🌉', word: 'bridge', zh: '橋樑' }, { emoji: '🛣️', word: 'street', zh: '街道' },
    { emoji: '🛒', word: 'market', zh: '街市' }, { emoji: '🏖️', word: 'harbour', zh: '海港' },
    { emoji: '🏘️', word: 'village', zh: '鄉村' },
    // Home & Everyday Objects (30)
    { emoji: '🏠', word: 'flat', zh: '住宅單位' }, { emoji: '🛋️', word: 'sofa', zh: '沙發' },
    { emoji: '🛏️', word: 'bedroom', zh: '睡房' }, { emoji: '🍳', word: 'kitchen', zh: '廚房' },
    { emoji: '🛁', word: 'bathroom', zh: '浴室' }, { emoji: '🪴', word: 'balcony', zh: '露台' },
    { emoji: '🪟', word: 'window', zh: '窗戶' }, { emoji: '🚪', word: 'door', zh: '門' },
    { emoji: '🪑', word: 'table', zh: '桌子' }, { emoji: '⏰', word: 'clock', zh: '時鐘' },
    { emoji: '💡', word: 'lamp', zh: '檯燈' }, { emoji: '🪞', word: 'mirror', zh: '鏡子' },
    { emoji: '🧹', word: 'broom', zh: '掃把' }, { emoji: '🪣', word: 'bucket', zh: '水桶' },
    { emoji: '🧻', word: 'towel', zh: '毛巾' }, { emoji: '🧼', word: 'soap', zh: '肥皂' },
    { emoji: '🪥', word: 'toothbrush', zh: '牙刷' }, { emoji: '🛏️', word: 'pillow', zh: '枕頭' },
    { emoji: '🛌', word: 'blanket', zh: '毛毯' }, { emoji: '📺', word: 'television', zh: '電視機' },
    { emoji: '☎️', word: 'telephone', zh: '電話' }, { emoji: '📷', word: 'camera', zh: '相機' },
    { emoji: '🔑', word: 'key', zh: '鑰匙' }, { emoji: '👛', word: 'wallet', zh: '銀包' },
    { emoji: '☂️', word: 'umbrella', zh: '雨傘' }, { emoji: '🧴', word: 'bottle', zh: '水樽' },
    { emoji: '🎁', word: 'present', zh: '禮物' }, { emoji: '✉️', word: 'letter', zh: '信件' },
    { emoji: '📮', word: 'stamp', zh: '郵票' }, { emoji: '🏮', word: 'lantern', zh: '燈籠' },
    // Family, Jobs & People (25)
    { emoji: '👨', word: 'father', zh: '爸爸' }, { emoji: '👩', word: 'mother', zh: '媽媽' },
    { emoji: '👴', word: 'grandfather', zh: '爺爺／公公' }, { emoji: '👵', word: 'grandmother', zh: '奶奶／婆婆' },
    { emoji: '👦', word: 'brother', zh: '兄弟' }, { emoji: '👧', word: 'sister', zh: '姊妹' },
    { emoji: '👨', word: 'uncle', zh: '叔叔／舅父' }, { emoji: '👩', word: 'aunt', zh: '阿姨／姑姑' },
    { emoji: '🧒', word: 'cousin', zh: '堂表兄弟姊妹' }, { emoji: '🤝', word: 'friend', zh: '朋友' },
    { emoji: '🏘️', word: 'neighbour', zh: '鄰居' }, { emoji: '👨‍⚕️', word: 'doctor', zh: '醫生' },
    { emoji: '👩‍⚕️', word: 'nurse', zh: '護士' }, { emoji: '🦷', word: 'dentist', zh: '牙醫' },
    { emoji: '🐾', word: 'vet', zh: '獸醫' }, { emoji: '👨‍🚒', word: 'fireman', zh: '消防員' },
    { emoji: '👮', word: 'policeman', zh: '警察' }, { emoji: '👨‍🍳', word: 'chef', zh: '廚師' },
    { emoji: '🚌', word: 'driver', zh: '司機' }, { emoji: '📮', word: 'postman', zh: '郵差' },
    { emoji: '👨‍🌾', word: 'farmer', zh: '農夫' }, { emoji: '🎨', word: 'artist', zh: '畫家' },
    { emoji: '🎤', word: 'singer', zh: '歌手' }, { emoji: '📚', word: 'librarian', zh: '圖書管理員' },
    { emoji: '✈️', word: 'pilot', zh: '機師' },
    // Clothes, Body & Weather (30)
    { emoji: '👕', word: 'shirt', zh: '恤衫' }, { emoji: '👗', word: 'dress', zh: '連身裙' },
    { emoji: '👖', word: 'trousers', zh: '長褲' }, { emoji: '🩳', word: 'shorts', zh: '短褲' },
    { emoji: '🧥', word: 'jacket', zh: '外套' }, { emoji: '🧣', word: 'scarf', zh: '頸巾' },
    { emoji: '🧤', word: 'gloves', zh: '手套' }, { emoji: '🧦', word: 'socks', zh: '襪子' },
    { emoji: '👟', word: 'shoes', zh: '鞋子' }, { emoji: '🧢', word: 'cap', zh: '鴨舌帽' },
    { emoji: '👓', word: 'glasses', zh: '眼鏡' }, { emoji: '🎽', word: 'uniform', zh: '校服' },
    { emoji: '👁️', word: 'eyes', zh: '眼睛' }, { emoji: '👂', word: 'ears', zh: '耳朵' },
    { emoji: '👃', word: 'nose', zh: '鼻子' }, { emoji: '👄', word: 'mouth', zh: '嘴巴' },
    { emoji: '🦷', word: 'teeth', zh: '牙齒' }, { emoji: '💪', word: 'shoulder', zh: '肩膀' },
    { emoji: '🦵', word: 'knee', zh: '膝蓋' }, { emoji: '🦶', word: 'foot', zh: '腳' },
    { emoji: '☀️', word: 'sunny', zh: '晴朗的' }, { emoji: '🌧️', word: 'rainy', zh: '下雨的' },
    { emoji: '☁️', word: 'cloudy', zh: '多雲的' }, { emoji: '🌬️', word: 'windy', zh: '大風的' },
    { emoji: '🌫️', word: 'foggy', zh: '有霧的' }, { emoji: '🌈', word: 'rainbow', zh: '彩虹' },
    { emoji: '🌸', word: 'spring', zh: '春天' }, { emoji: '🏖️', word: 'summer', zh: '夏天' },
    { emoji: '🍂', word: 'autumn', zh: '秋天' }, { emoji: '❄️', word: 'winter', zh: '冬天' },
    // Hobbies, Festivals & Adjectives (25)
    { emoji: '🏊', word: 'swimming', zh: '游泳' }, { emoji: '🚴', word: 'cycling', zh: '踏單車' },
    { emoji: '📖', word: 'reading', zh: '閱讀' }, { emoji: '🎨', word: 'drawing', zh: '畫畫' },
    { emoji: '🎤', word: 'singing', zh: '唱歌' }, { emoji: '💃', word: 'dancing', zh: '跳舞' },
    { emoji: '🥾', word: 'hiking', zh: '遠足' }, { emoji: '🧺', word: 'picnic', zh: '野餐' },
    { emoji: '🪁', word: 'kite', zh: '風箏' }, { emoji: '🎹', word: 'piano', zh: '鋼琴' },
    { emoji: '🎻', word: 'violin', zh: '小提琴' }, { emoji: '⚽', word: 'football', zh: '足球' },
    { emoji: '🏀', word: 'basketball', zh: '籃球' }, { emoji: '🏸', word: 'badminton', zh: '羽毛球' },
    { emoji: '🎈', word: 'birthday', zh: '生日' }, { emoji: '🎄', word: 'christmas', zh: '聖誕節' },
    { emoji: '🎆', word: 'fireworks', zh: '煙花' }, { emoji: '🌕', word: 'mooncake', zh: '月餅' },
    { emoji: '😊', word: 'happy', zh: '開心的' }, { emoji: '😋', word: 'delicious', zh: '美味的' },
    { emoji: '🤫', word: 'quiet', zh: '安靜的' }, { emoji: '💪', word: 'brave', zh: '勇敢的' },
    { emoji: '🤝', word: 'helpful', zh: '樂於助人的' }, { emoji: '💛', word: 'honest', zh: '誠實的' },
    { emoji: '🌟', word: 'excited', zh: '興奮的' }
  ];

  /* ==================== 2. 460+ 條香港小三 Grammar 題目（90+ 日零重複） ==================== */
  function buildGrammarBank() {
    const qs = [];

    // A. Present Simple 3rd person vs plural (60 Qs)
    const psSingle = [
      ['Hailey', 'write', 'writes', 'writing', 'an email to her cousin every Sunday'],
      ['Tom', 'brush', 'brushes', 'brushing', 'his teeth twice every day'],
      ['She', 'drink', 'drinks', 'drinking', 'a glass of warm milk before bed every night'],
      ['My father', 'read', 'reads', 'reading', 'the newspaper after breakfast every morning'],
      ['Leo', 'walk', 'walks', 'walking', 'to school with his sister every weekday'],
      ['Grandma', 'cook', 'cooks', 'cooking', 'delicious soup for dinner every Friday'],
      ['Ken', 'play', 'plays', 'playing', 'badminton at the sports centre every Saturday'],
      ['Amy', 'study', 'studies', 'studying', 'English spelling for twenty minutes every evening'],
      ['My little cat', 'sleep', 'sleeps', 'sleeping', 'on the soft sofa every afternoon'],
      ['Benny', 'wash', 'washes', 'washing', 'his hands carefully before every meal'],
      ['Miss Chan', 'teach', 'teaches', 'teaching', 'Primary 3 Maths at our school'],
      ['Our school bus', 'arrive', 'arrives', 'arriving', 'at the gate at 7:45 a.m.'],
      ['Chloe', 'carry', 'carries', 'carrying', 'a pink water bottle to school every day'],
      ['Peter', 'watch', 'watches', 'watching', 'a nature programme every Sunday afternoon'],
      ['The postman', 'deliver', 'delivers', 'delivering', 'letters to our building every morning'],
      ['My uncle', 'drive', 'drives', 'driving', 'a green minibus in Kowloon'],
      ['Sophie', 'practise', 'practises', 'practising', 'the piano every afternoon after homework'],
      ['He', 'help', 'helps', 'helping', 'his mother sweep the floor every weekend'],
      ['The baker', 'bake', 'bakes', 'baking', 'fresh pineapple buns every morning'],
      ['This shop', 'open', 'opens', 'opening', 'at nine o\'clock on weekdays'],
      ['My dog', 'bark', 'barks', 'barking', 'happily whenever Dad comes home'],
      ['Ethan', 'tidy', 'tidies', 'tidying', 'his desk before going to bed every night'],
      ['Grace', 'water', 'waters', 'watering', 'her sunflower pot every morning'],
      ['Sam', 'catch', 'catches', 'catching', 'the 8:00 a.m. ferry to Central every day'],
      ['Lily', 'draw', 'draws', 'drawing', 'cute cartoons in her art club every Tuesday'],
      ['Marcus', 'eat', 'eats', 'eating', 'fresh fruit after lunch every day'],
      ['Olivia', 'borrow', 'borrows', 'borrowing', 'two storybooks from the library every week'],
      ['Ryan', 'swim', 'swims', 'swimming', 'at the public pool every Saturday morning'],
      ['Zoe', 'feed', 'feeds', 'feeding', 'her goldfish before breakfast every day'],
      ['Daniel', 'finish', 'finishes', 'finishing', 'his homework before six o\'clock every day']
    ];
    psSingle.forEach(([subj, base, third, ing, rest]) => {
      qs.push({
        q: `${subj} ______ ${rest}.`,
        opts: [third, base, ing, `is ${base}`],
        ans: 0,
        explain: `主語「${subj}」是第三人稱單數，表示習慣動作（現在簡單式），動詞必須用「${third}」。`
      });
    });

    const psPlural = [
      ['My parents', 'go', 'goes', 'going', 'hiking in Sai Kung every autumn'],
      ['We', 'eat', 'eats', 'eating', 'mooncakes at Mid-Autumn Festival every year'],
      ['The students', 'wear', 'wears', 'wearing', 'PE uniforms on Wednesdays'],
      ['You', 'speak', 'speaks', 'speaking', 'English very clearly in class'],
      ['I', 'visit', 'visits', 'visiting', 'my grandparents in Sha Tin every Sunday'],
      ['They', 'play', 'plays', 'playing', 'basketball in the playground during recess'],
      ['Tom and Ben', 'ride', 'rides', 'riding', 'their bicycles in the park every weekend'],
      ['Birds', 'fly', 'flies', 'flying', 'south when winter comes'],
      ['Pandas', 'love', 'loves', 'loving', 'eating fresh green bamboo leaves'],
      ['My sister and I', 'clean', 'cleans', 'cleaning', 'our bedroom every Saturday morning'],
      ['The children', 'sing', 'sings', 'singing', 'the school song at morning assembly'],
      ['Our teachers', 'check', 'checks', 'checking', 'our exercise books carefully'],
      ['We', 'recycle', 'recycles', 'recycling', 'plastic bottles and paper at home'],
      ['Dolphins', 'jump', 'jumps', 'jumping', 'high out of the blue water'],
      ['I', 'pack', 'packs', 'packing', 'my school bag before bed every night'],
      ['Amy and Zoe', 'walk', 'walks', 'walking', 'home together after school'],
      ['They', 'listen', 'listens', 'listening', 'to Cantonese stories before bedtime'],
      ['My cousins', 'live', 'lives', 'living', 'near Kowloon Park'],
      ['We', 'drink', 'drinks', 'drinking', 'plenty of water after PE lessons'],
      ['You', 'always keep', 'always keeps', 'always keeping', 'your desk neat and tidy']
    ];
    psPlural.forEach(([subj, base, third, ing, rest]) => {
      qs.push({
        q: `${subj} ______ ${rest}.`,
        opts: [base, third, ing, `is ${base}`],
        ans: 0,
        explain: `主語「${subj}」不是第三人稱單數，現在簡單式動詞保持原形「${base}」。`
      });
    });

    // Does / Do questions (10 Qs)
    const doDoes = [
      ['Does Peter ______ playing football after school?', 'like', ['likes', 'liked', 'liking'], '助動詞 Does 後面必須接動詞原形 like。'],
      ['Does your sister ______ to school by tram?', 'go', ['goes', 'went', 'going'], '助動詞 Does 後面必須接動詞原形 go。'],
      ['Do they ______ in Tai Po?', 'live', ['lives', 'lived', 'living'], '助動詞 Do 後面必須接動詞原形 live。'],
      ['Does Emma ______ a pet rabbit at home?', 'have', ['has', 'had', 'having'], '助動詞 Does 後面必須接動詞原形 have（不是 has）。'],
      ['Do you ______ how to make dumplings?', 'know', ['knows', 'knew', 'knowing'], '助動詞 Do 後面用動詞原形 know。'],
      ['He does not ______ spicy noodles.', 'eat', ['eats', 'ate', 'eating'], 'does not 後面必須用動詞原形 eat。'],
      ['She does not ______ any brothers or sisters.', 'have', ['has', 'had', 'having'], 'does not 後面用動詞原形 have。'],
      ['We do not ______ rubbish in the country park.', 'throw', ['throws', 'threw', 'throwing'], 'do not 後面用動詞原形 throw。'],
      ['______ your father work in Central?', 'Does', ['Do', 'Is', 'Are'], '主語 your father 是第三人稱單數，配一般動詞 work 用 Does。'],
      ['______ the children enjoy the dolphin show?', 'Do', ['Does', 'Is', 'Was'], '主語 the children 是複數，配一般動詞 enjoy 用 Do。']
    ];
    doDoes.forEach(([q, ans, dist, exp]) => qs.push({ q, opts: [ans, ...dist], ans: 0, explain: exp }));

    // B. Present Continuous (50 Qs)
    const pcItems = [
      ['Look! The lambs', 'are eating', ['is eating', 'eat', 'ate'], 'grass on the farm now', 'now 與 Look! 提示現在進行式，複數 lambs 配 are eating。'],
      ['Listen! The birds', 'are singing', ['is singing', 'sings', 'sang'], 'sweetly in the trees', 'Listen! 提示現在進行式，複數 birds 配 are singing。'],
      ['Be quiet! The baby', 'is sleeping', ['are sleeping', 'sleeps', 'slept'], 'in the bedroom right now', 'right now 提示現在進行式，單數 baby 配 is sleeping。'],
      ['My father', 'is reading', ['are reading', 'reads', 'readed'], 'a newspaper on the sofa at the moment', 'at the moment 提示現在進行式，單數配 is reading。'],
      ['Look! The boys', 'are running', ['is running', 'run', 'ran'], 'on the red track now', '複數 boys 配 are running。'],
      ['I', 'am writing', ['is writing', 'are writing', 'writes'], 'a birthday card for Grandma now', '主語 I 在現在進行式配 am writing。'],
      ['Look! A white rabbit', 'is hopping', ['are hopping', 'hop', 'hopped'], 'across the green grass', '單數 a white rabbit 配 is hopping。'],
      ['Listen! Someone', 'is knocking', ['are knocking', 'knock', 'knocked'], 'at the front door', 'Someone 視為單數，配 is knocking。'],
      ['The chef', 'is cooking', ['are cooking', 'cook', 'cooked'], 'fried rice in the kitchen right now', '單數 The chef 配 is cooking。'],
      ['We', 'are waiting', ['is waiting', 'am waiting', 'waited'], 'for the school bus at the stop now', '主語 We 配 are waiting。'],
      ['Look! Two dolphins', 'are jumping', ['is jumping', 'jumps', 'jumped'], 'through the hoops', '複數 two dolphins 配 are jumping。'],
      ['Chloe', 'is drawing', ['are drawing', 'draw', 'drew'], 'a colourful rainbow at the moment', '單數 Chloe 配 is drawing。'],
      ['My cousins', 'are swimming', ['is swimming', 'swims', 'swam'], 'in the pool right now', '複數 My cousins 配 are swimming。'],
      ['Look! It', 'is raining', ['are raining', 'rains', 'rained'], 'heavily outside — take your umbrella', '單數 It 配 is raining。'],
      ['The pupils', 'are tidying', ['is tidying', 'tidies', 'tidied'], 'the classroom right now', '複數 The pupils 配 are tidying。'],
      ['Look! Grandpa', 'is pouring', ['are pouring', 'pour', 'poured'], 'hot jasmine tea for us', '單數 Grandpa 配 is pouring。'],
      ['I', 'am packing', ['is packing', 'are packing', 'packed'], 'my picnic basket at the moment', '主語 I 配 am packing。'],
      ['Listen! Miss Wong', 'is playing', ['are playing', 'play', 'played'], 'the piano in the music room', '單數 Miss Wong 配 is playing。'],
      ['The kittens', 'are chasing', ['is chasing', 'chases', 'chased'], 'a yellow ball now', '複數 The kittens 配 are chasing。'],
      ['Look! The ferry', 'is crossing', ['are crossing', 'cross', 'crossed'], 'Victoria Harbour right now', '單數 The ferry 配 is crossing。'],
      ['You', 'are doing', ['is doing', 'am doing', 'does'], 'a wonderful job right now', '主語 You 配 are doing。'],
      ['They', 'are making', ['is making', 'makes', 'made'], 'pork dumplings in the kitchen now', '複數 They 配 are making。'],
      ['Look! A butterfly', 'is flying', ['are flying', 'fly', 'flew'], 'around the pink rose', '單數 a butterfly 配 is flying。'],
      ['My brother', 'is riding', ['are riding', 'ride', 'rode'], 'his new bicycle in the park now', '單數 My brother 配 is riding。'],
      ['The children', 'are clapping', ['is clapping', 'claps', 'clapped'], 'their hands happily at the show', '複數 The children 配 are clapping。'],
      ['Look! The sun', 'is shining', ['are shining', 'shine', 'shone'], 'brightly over the beach', '單數 The sun 配 is shining。'],
      ['I', 'am helping', ['is helping', 'are helping', 'helps'], 'Dad wash the car right now', '主語 I 配 am helping。'],
      ['The vet', 'is checking', ['are checking', 'check', 'checked'], 'the puppy\'s paw at the moment', '單數 The vet 配 is checking。'],
      ['Look! Many people', 'are admiring', ['is admiring', 'admire', 'admired'], 'the glowing lanterns in the park', 'people 是複數名詞，配 are admiring。'],
      ['She', 'is wearing', ['are wearing', 'wear', 'wore'], 'a warm red scarf today', '單數 She 配 is wearing。'],
      ['Look! The monkeys', 'are climbing', ['is climbing', 'climbs', 'climbed'], 'up the tall trees', '複數 monkeys 配 are climbing。'],
      ['My sister', 'is baking', ['are baking', 'bake', 'baked'], 'chocolate cookies right now', '單數 My sister 配 is baking。'],
      ['We', 'are learning', ['is learning', 'am learning', 'learns'], 'about fractions in Maths class now', '主語 We 配 are learning。'],
      ['Listen! The wind', 'is blowing', ['are blowing', 'blow', 'blew'], 'strongly outside the window', '不可數名詞 The wind 視為單數，配 is blowing。'],
      ['The runners', 'are sprinting', ['is sprinting', 'sprints', 'sprinted'], 'towards the finish line now', '複數 runners 配 are sprinting。'],
      ['Look! That boy', 'is flying', ['are flying', 'fly', 'flew'], 'a diamond kite on the lawn', '單數 That boy 配 is flying。'],
      ['I', 'am reading', ['is reading', 'are reading', 'reads'], 'an adventure storybook at the moment', '主語 I 配 am reading。'],
      ['The ducks', 'are swimming', ['is swimming', 'swims', 'swam'], 'quietly in the pond now', '複數 ducks 配 are swimming。'],
      ['Mum', 'is cutting', ['are cutting', 'cut', 'cuts'], 'fresh watermelon in the kitchen right now', '單數 Mum 配 is cutting。'],
      ['Look! The kids', 'are picking', ['is picking', 'picks', 'picked'], 'up rubbish on the beach', '複數 kids 配 are picking。'],
      ['He', 'is watering', ['are watering', 'water', 'watered'], 'the green plants on the balcony now', '單數 He 配 is watering。'],
      ['They', 'are cheering', ['is cheering', 'cheers', 'cheered'], 'loudly for their class team right now', '複數 They 配 are cheering。'],
      ['Look! The turtle', 'is gliding', ['are gliding', 'glide', 'glided'], 'slowly in the aquarium tunnel', '單數 turtle 配 is gliding。'],
      ['We', 'are sitting', ['is sitting', 'am sitting', 'sat'], 'on the checkered picnic mat now', '主語 We 配 are sitting。'],
      ['Listen! The school bell', 'is ringing', ['are ringing', 'ring', 'rang'], 'for recess', '單數 bell 配 is ringing。'],
      ['The librarian', 'is putting', ['are putting', 'put', 'puts'], 'the books back onto the shelf now', '單數 librarian 配 is putting。'],
      ['I', 'am brushing', ['is brushing', 'are brushing', 'brushes'], 'my teeth in the bathroom right now', '主語 I 配 am brushing。'],
      ['Look! Two squirrels', 'are hiding', ['is hiding', 'hides', 'hid'], 'nuts under the oak tree', '複數 squirrels 配 are hiding。'],
      ['My grandparents', 'are smiling', ['is smiling', 'smiles', 'smiled'], 'warmly at the family photo now', '複數 grandparents 配 are smiling。'],
      ['She', 'is tying', ['are tying', 'tie', 'tied'], 'her shoelaces carefully before the race', '單數 She 配 is tying。']
    ];
    pcItems.forEach(([subj, ans, dist, rest, exp]) => {
      qs.push({ q: `${subj} ______ ${rest}.`, opts: [ans, ...dist], ans: 0, explain: exp });
    });

    // C. Past Simple (irregular + regular + Did) (70 Qs)
    const pastItems = [
      ['My mother', 'went', ['go', 'goes', 'going'], 'to the supermarket yesterday morning', 'yesterday 是過去時間，go 的過去式是 went。'],
      ['We', 'had', ['have', 'has', 'having'], 'a picnic in Sai Kung last Sunday', 'last Sunday 是過去時間，have 的過去式是 had。'],
      ['My dog', 'ran', ['run', 'runs', 'running'], 'very fast when it saw the ball yesterday', 'run 的不規則過去式是 ran。'],
      ['They', 'were', ['is', 'are', 'was'], 'not at home last Friday evening', '過去式複數主語 They 配 were。'],
      ['My sister and I', 'watched', ['watch', 'watches', 'watching'], 'a funny cartoon last night', 'last night 是過去時間，watch 過去式是 watched。'],
      ['I', 'ate', ['eat', 'eats', 'eating'], 'two pineapple buns for breakfast this morning', 'eat 的不規則過去式是 ate。'],
      ['Leo', 'drank', ['drink', 'drinks', 'drinking'], 'a carton of fresh milk an hour ago', 'an hour ago 是過去時間，drink 的過去式是 drank。'],
      ['Chloe', 'found', ['find', 'finds', 'finding'], 'a lost puppy behind the bush yesterday', 'find 的不規則過去式是 found。'],
      ['He', 'gave', ['give', 'gives', 'giving'], 'Grandma a handmade birthday card last week', 'give 的不規則過去式是 gave。'],
      ['We', 'saw', ['see', 'sees', 'seeing'], 'colourful coral fish at Ocean Park last month', 'see 的不規則過去式是 saw。'],
      ['Tom', 'wrote', ['write', 'writes', 'writing'], 'a thank-you letter to his teacher yesterday', 'write 的不規則過去式是 wrote。'],
      ['She', 'bought', ['buy', 'buys', 'buying'], 'a cute dolphin plush toy last Saturday', 'buy 的不規則過去式是 bought。'],
      ['My dad', 'made', ['make', 'makes', 'making'], 'a strawberry birthday cake last Sunday', 'make 的不規則過去式是 made。'],
      ['They', 'took', ['take', 'takes', 'taking'], 'the Star Ferry to Central last evening', 'take 的不規則過去式是 took。'],
      ['Sam', 'rode', ['ride', 'rides', 'riding'], 'a brown pony at the farm last weekend', 'ride 的不規則過去式是 rode。'],
      ['Our class', 'won', ['win', 'wins', 'winning'], 'the silver medal on Sports Day last week', 'win 的不規則過去式是 won。'],
      ['I', 'swam', ['swim', 'swims', 'swimming'], 'for half an hour at the pool yesterday', 'swim 的不規則過去式是 swam。'],
      ['Amy', 'drew', ['draw', 'draws', 'drawing'], 'a bright sunflower in her notebook yesterday', 'draw 的不規則過去式是 drew。'],
      ['The choir', 'sang', ['sing', 'sings', 'singing'], 'two joyful songs at the concert last Friday', 'sing 的不規則過去式是 sang。'],
      ['Ben', 'fell', ['fall', 'falls', 'falling'], 'onto the soft grass while cycling yesterday', 'fall 的不規則過去式是 fell。'],
      ['The boy', 'forgot', ['forget', 'forgets', 'forgetting'], 'to bring his umbrella yesterday afternoon', 'forget 的不規則過去式是 forgot。'],
      ['Grandpa', 'told', ['tell', 'tells', 'telling'], 'us an interesting story last night', 'tell 的不規則過去式是 told。'],
      ['She', 'kept', ['keep', 'keeps', 'keeping'], 'her promise and returned the book on time', 'keep 的不規則過去式是 kept。'],
      ['We', 'felt', ['feel', 'feels', 'feeling'], 'very proud after cleaning Repulse Bay beach', 'feel 的不規則過去式是 felt。'],
      ['He', 'slept', ['sleep', 'sleeps', 'sleeping'], 'early at nine o\'clock last night', 'sleep 的不規則過去式是 slept。'],
      ['The children', 'wore', ['wear', 'wears', 'wearing'], 'white gloves for the beach clean-up yesterday', 'wear 的不規則過去式是 wore。'],
      ['Ken', 'brought', ['bring', 'brings', 'bringing'], 'his favourite comic book to share last Monday', 'bring 的不規則過去式是 brought。'],
      ['Miss Lam', 'taught', ['teach', 'teaches', 'teaching'], 'us a new English poem yesterday', 'teach 的不規則過去式是 taught。'],
      ['The kitten', 'caught', ['catch', 'catches', 'catching'], 'the toy mouse quickly last night', 'catch 的不規則過去式是 caught。'],
      ['I', 'thought', ['think', 'thinks', 'thinking'], 'the science show was amazing yesterday', 'think 的不規則過去式是 thought。'],
      ['She', 'spoke', ['speak', 'speaks', 'speaking'], 'politely to the elderly lady this morning', 'speak 的不規則過去式是 spoke。'],
      ['He', 'broke', ['break', 'breaks', 'breaking'], 'a blue vase by accident yesterday', 'break 的不規則過去式是 broke。'],
      ['We', 'heard', ['hear', 'hears', 'hearing'], 'a soft cry from the bushes yesterday', 'hear 的不規則過去式是 heard。'],
      ['They', 'flew', ['fly', 'flies', 'flying'], 'a colourful kite on the hill last autumn', 'fly 的不規則過去式是 flew。'],
      ['My cousin', 'sent', ['send', 'sends', 'sending'], 'me a postcard from Japan last month', 'send 的不規則過去式是 sent。'],
      ['Dad', 'built', ['build', 'builds', 'building'], 'a wooden bookshelf for my room last weekend', 'build 的不規則過去式是 built。'],
      ['She', 'met', ['meet', 'meets', 'meeting'], 'her classmate at the MTR station yesterday', 'meet 的不規則過去式是 met。'],
      ['I', 'sat', ['sit', 'sits', 'sitting'], 'near the window on the ferry last Sunday', 'sit 的不規則過去式是 sat。'],
      ['The boy', 'stood', ['stand', 'stands', 'standing'], 'up to offer his seat on the bus yesterday', 'stand 的不規則過去式是 stood。'],
      ['We', 'fed', ['feed', 'feeds', 'feeding'], 'the white lambs with fresh grass last Sunday', 'feed 的不規則過去式是 fed。'],
      ['It', 'was', ['is', 'are', 'were'], 'sunny and warm at the park yesterday', '單數主語 It 在過去式配 was。'],
      ['I', 'was', ['am', 'are', 'were'], 'excited about my first ferry ride last week', '主語 I 在過去式配 was。'],
      ['The cake', 'tasted', ['taste', 'tastes', 'tasting'], 'sweet and delicious last night', '規則動詞 taste 過去式為 tasted。'],
      ['Everyone', 'clapped', ['clap', 'claps', 'clapping'], 'loudly when the dolphins jumped yesterday', '單音節短元音 clap 雙寫 p 加 ed 為 clapped。'],
      ['Grace', 'planted', ['plant', 'plants', 'planting'], 'sunflower seeds in spring last year', '規則動詞 plant 過去式為 planted。'],
      ['Marcus', 'carried', ['carry', 'carries', 'carrying'], 'a heavy bag for his neighbour yesterday', '輔音+y 結尾的 carry 去 y 加 ied 為 carried。'],
      ['Daniel', 'wiped', ['wipe', 'wipes', 'wiping'], 'the whiteboard clean after class yesterday', '規則動詞 wipe 過去式為 wiped。'],
      ['Olivia', 'visited', ['visit', 'visits', 'visiting'], 'the Hong Kong Space Museum last Saturday', '規則動詞 visit 過去式為 visited。'],
      ['The librarian', 'praised', ['praise', 'praises', 'praising'], 'Ethan for returning the bookmark last week', '規則動詞 praise 過去式為 praised。'],
      ['We', 'shared', ['share', 'shares', 'sharing'], 'an umbrella on our way home yesterday', '規則動詞 share 過去式為 shared。'],
      ['He', 'tidied', ['tidy', 'tidies', 'tidying'], 'his study desk before dinner last night', '輔音+y 結尾的 tidy 過去式為 tidied。'],
      ['The bus', 'stopped', ['stop', 'stops', 'stopping'], 'safely behind the zebra crossing just now', 'stop 雙寫 p 加 ed 為 stopped。'],
      ['She', 'smiled', ['smile', 'smiles', 'smiling'], 'warmly when she opened her gift yesterday', '規則動詞 smile 過去式為 smiled。'],
      ['They', 'picked', ['pick', 'picks', 'picking'], 'up thirty plastic bottles on the beach yesterday', '規則動詞 pick 過去式為 picked。'],
      ['My parents', 'cooked', ['cook', 'cooks', 'cooking'], 'a big reunion dinner last Mid-Autumn night', '規則動詞 cook 過去式為 cooked。'],
      ['Did you', 'finish', ['finishes', 'finished', 'finishing'], 'your homework before dinner yesterday?', 'Did 後面必須接動詞原形 finish。'],
      ['Did Leo', 'visit', ['visits', 'visited', 'visiting'], 'the Science Museum last weekend?', 'Did 後面用動詞原形 visit。'],
      ['Did they', 'go', ['goes', 'went', 'going'], 'to Repulse Bay last Sunday?', 'Did 後面用動詞原形 go。'],
      ['Did she', 'bring', ['brings', 'brought', 'bringing'], 'her lunch box to school today?', 'Did 後面用動詞原形 bring。'],
      ['Did Tom', 'eat', ['eats', 'ate', 'eating'], 'the mango pudding at the restaurant?', 'Did 後面用動詞原形 eat。'],
      ['I did not', 'see', ['sees', 'saw', 'seeing'], 'any rain clouds yesterday morning', 'did not 後面必須用動詞原形 see。'],
      ['He did not', 'forget', ['forgets', 'forgot', 'forgetting'], 'to brush his teeth last night', 'did not 後面用動詞原形 forget。'],
      ['We did not', 'throw', ['throws', 'threw', 'throwing'], 'any litter on the grass last Sunday', 'did not 後面用動詞原形 throw。'],
      ['She did not', 'give', ['gives', 'gave', 'giving'], 'up when she fell on the running track', 'did not 後面用動詞原形 give。'],
      ['They did not', 'arrive', ['arrives', 'arrived', 'arriving'], 'late for morning assembly yesterday', 'did not 後面用動詞原形 arrive。'],
      ['What did you', 'do', ['does', 'did', 'doing'], 'during the Easter holiday?', '疑問句中有 did，實義動詞用原形 do。'],
      ['Where did Amy', 'buy', ['buys', 'bought', 'buying'], 'that lovely yellow umbrella?', 'did 後面用動詞原形 buy。'],
      ['When did the show', 'start', ['starts', 'started', 'starting'], 'yesterday afternoon?', 'did 後面用動詞原形 start。'],
      ['Who', 'helped', ['help', 'helps', 'helping'], 'the old lady cross the road yesterday?', 'yesterday 提示過去式，Who 作主語直接接過去式 helped。'],
      ['Last night, the fireworks', 'lit', ['light', 'lights', 'lighting'], 'up the dark sky over Victoria Harbour', 'light 的過去式可以是 lit（或 lighted）。']
    ];
    pastItems.forEach(([subj, ans, dist, rest, exp]) => {
      const endP = rest.endsWith('?') ? '' : '.';
      qs.push({ q: `${subj} ______ ${rest}${endP}`, opts: [ans, ...dist], ans: 0, explain: exp });
    });

    // D. Prepositions (in / on / at / from / to / by / with / between / under) (60 Qs)
    const prepItems = [
      ['Liam\'s birthday party is ______ Saturday afternoon.', 'on', ['in', 'at', 'under'], '星期幾（Saturday）前面必須用介詞 on。'],
      ['We usually have dinner ______ seven o\'clock in the evening.', 'at', ['on', 'in', 'to'], '具體鐘點前面用介詞 at。'],
      ['Children\'s Day in Hong Kong is ______ April.', 'in', ['on', 'at', 'to'], '月份（April）前面用介詞 in。'],
      ['Christmas Day is ______ 25th December.', 'on', ['in', 'at', 'by'], '具體日期（25th December）前面用介詞 on。'],
      ['The museum is open ______ 9:00 a.m. to 5:00 p.m.', 'from', ['at', 'in', 'on'], '固定搭配 from ... to ... 表示「從……到……」。'],
      ['My grandparents live ______ Kowloon.', 'in', ['on', 'at', 'under'], '地區／城市（Kowloon、Hong Kong）前用 in。'],
      ['It is cool and dry ______ autumn in Hong Kong.', 'in', ['on', 'at', 'by'], '季節（spring, summer, autumn, winter）前用 in。'],
      ['We can see bright stars in the sky ______ night.', 'at', ['in', 'on', 'under'], '固定搭配 at night（在晚上）。'],
      ['My brother goes to school ______ bus every morning.', 'by', ['on', 'in', 'at'], 'by + 交通工具（無冠詞）表示交通方式：by bus。'],
      ['She goes to school ______ foot because she lives nearby.', 'on', ['by', 'in', 'at'], '步行固定搭配是 on foot。'],
      ['We eat dim sum ______ chopsticks.', 'with', ['by', 'in', 'on'], '使用某種工具（with chopsticks）用介詞 with。'],
      ['The school picnic is ______ Friday morning.', 'on', ['in', 'at', 'by'], '特定星期幾的上午／下午用 on（on Friday morning）。'],
      ['Let\'s meet ______ the MTR station entrance at 10:00 a.m.', 'at', ['in', 'on', 'from'], '具體會合點（at the entrance / at the bus stop）用 at。'],
      ['There is a brown wallet lying ______ the wooden bench.', 'on', ['in', 'at', 'to'], '在長椅表面上用 on the bench。'],
      ['The frightened puppy was hiding ______ the flower bush.', 'behind', ['on', 'at', 'from'], '在花叢後面用 behind。'],
      ['A big manta ray is swimming ______ our heads in the tunnel.', 'above', ['under', 'in', 'on'], '在頭頂上方游過用 above。'],
      ['We had lunch ______ a big shady oak tree.', 'under', ['on', 'in', 'at'], '在大樹蔭下用 under the tree。'],
      ['The bakery is ______ the bookshop and the bank.', 'between', ['in', 'on', 'at'], '在兩者之間固定用 between A and B。'],
      ['Please put the plastic bottles ______ the recycling bin.', 'into', ['on', 'at', 'by'], '放進回收箱裏面用 into（表示進入動作）。'],
      ['School starts ______ 8:00 a.m. every weekday.', 'at', ['in', 'on', 'to'], '具體鐘點前用 at。'],
      ['Mid-Autumn Festival is usually ______ September or October.', 'in', ['on', 'at', 'by'], '月份前用 in。'],
      ['We watch fireworks ______ New Year\'s Eve.', 'on', ['in', 'at', 'by'], '特定節日當天／前夕（New Year\'s Eve）用 on。'],
      ['My father gets up early ______ the morning.', 'in', ['on', 'at', 'by'], '固定搭配 in the morning。'],
      ['We have lunch together ______ noon.', 'at', ['in', 'on', 'to'], '固定搭配 at noon（在正午）。'],
      ['Look! The apples are ______ the picnic basket.', 'in', ['on', 'at', 'by'], '在籃子裏面用 in。'],
      ['The clock is hanging ______ the classroom wall.', 'on', ['in', 'at', 'under'], '掛在牆面上用 on the wall。'],
      ['Ken is good ______ drawing cartoons.', 'at', ['in', 'on', 'with'], '固定搭配 be good at（擅長）。'],
      ['Thank you ______ helping me carry the heavy bag!', 'for', ['to', 'in', 'at'], '固定搭配 Thank you for + V-ing。'],
      ['My sister is afraid ______ big dogs.', 'of', ['at', 'in', 'on'], '固定搭配 be afraid of（害怕）。'],
      ['I am interested ______ reading science books.', 'in', ['on', 'at', 'of'], '固定搭配 be interested in（對……有興趣）。'],
      ['We must be polite ______ our teachers and elders.', 'to', ['in', 'at', 'of'], '固定搭配 be polite to（對……有禮貌）。'],
      ['She is very kind ______ stray animals.', 'to', ['at', 'in', 'from'], '固定搭配 be kind to（對……仁慈友善）。'],
      ['Please listen ______ the teacher carefully in class.', 'to', ['at', 'in', 'on'], '固定搭配 listen to（聆聽）。'],
      ['Look ______ the beautiful rainbow in the sky!', 'at', ['to', 'in', 'on'], '固定搭配 look at（看著）。'],
      ['I am looking ______ my lost pencil case.', 'for', ['at', 'in', 'on'], '固定搭配 look for（尋找）。'],
      ['Grandma looks ______ my baby brother when Mum works.', 'after', ['for', 'at', 'in'], '固定搭配 look after（照顧）。'],
      ['Let\'s wait ______ the green light before crossing.', 'for', ['at', 'to', 'in'], '固定搭配 wait for（等候）。'],
      ['The Star Ferry travels ______ Tsim Sha Tsui to Central.', 'from', ['at', 'in', 'on'], '固定搭配 from A to B（從 A 到 B）。'],
      ['My aunt lives ______ the ninth floor.', 'on', ['in', 'at', 'by'], '第幾層樓（on the ninth floor）用介詞 on。'],
      ['Hong Kong is famous ______ its delicious dim sum.', 'for', ['in', 'on', 'to'], '固定搭配 be famous for（以……聞名）。'],
      ['Don\'t laugh ______ your classmates when they make mistakes.', 'at', ['to', 'in', 'on'], '固定搭配 laugh at（嘲笑）。'],
      ['We usually go swimming ______ summer.', 'in', ['on', 'at', 'by'], '季節（summer）前面用 in。'],
      ['The Book Fair is closed ______ Mondays.', 'on', ['in', 'at', 'by'], '星期幾複數（on Mondays）用介詞 on。'],
      ['We arrived ______ the theme park at half past nine.', 'at', ['in', 'on', 'to'], '到達小地點／場館用 arrive at。'],
      ['My cousin comes ______ Singapore.', 'from', ['at', 'on', 'by'], '來自某地用 come from。'],
      ['Please hand ______ your worksheets to the monitor.', 'in', ['at', 'on', 'by'], '交功課／交工作紙用 hand in。'],
      ['Remember to turn ______ the lights when you leave.', 'off', ['in', 'at', 'by'], '關燈用 turn off。'],
      ['Put ______ your jacket — it is windy outside!', 'on', ['in', 'at', 'off'], '穿上衣服用 put on。'],
      ['Take ______ your muddy shoes before entering the house.', 'off', ['on', 'in', 'at'], '脫下鞋子用 take off。'],
      ['Please pick ______ the rubbish on the floor.', 'up', ['in', 'at', 'on'], '撿起用 pick up。'],
      ['Don\'t give ______! Keep trying and you will succeed.', 'up', ['in', 'at', 'on'], '放棄用 give up。'],
      ['He woke ______ at seven o\'clock this morning.', 'up', ['in', 'on', 'at'], '醒來用 wake up。'],
      ['We get ______ early on school days.', 'up', ['in', 'at', 'on'], '起床用 get up。'],
      ['The train goes ______ a long tunnel under the sea.', 'through', ['on', 'at', 'above'], '穿過隧道用 through。'],
      ['Walk carefully ______ the zebra crossing.', 'across', ['in', 'at', 'under'], '橫過馬路／斑馬線用 across。'],
      ['There is a nice café next ______ the post office.', 'to', ['at', 'in', 'on'], '在……旁邊固定用 next to。'],
      ['Our school is opposite ______ the public library.', 'to', ['in', 'on', 'at'], '香港小三常用 opposite (to) the library（或選最貼合介詞 to）。'],
      ['I borrowed this book ______ the school library.', 'from', ['to', 'at', 'on'], '從某處借用 borrow ... from ...。'],
      ['She shared her umbrella ______ her best friend.', 'with', ['to', 'at', 'in'], '與某人分享固定用 share ... with ...。'],
      ['My birthday is ______ 10th May.', 'on', ['in', 'at', 'by'], '具體日期前必須用 on。']
    ];
    prepItems.forEach(([q, ans, dist, exp]) => qs.push({ q, opts: [ans, ...dist], ans: 0, explain: exp }));

    // E. Wh- / How Questions (60 Qs)
    const whItems = [
      ['______ does Liam want to go to the farm? — Because he likes animals.', 'Why', ['Who', 'Where', 'How old'], '答句用 Because 回答原因，問句用 Why。'],
      ['______ is your brother now? — He is five years old.', 'How old', ['How many', 'What', 'Where'], '詢問年齡用 How old。'],
      ['______ books are there in your school bag? — There are six books.', 'How many', ['How much', 'How old', 'Who'], '可數名詞複數問數量用 How many。'],
      ['______ is this red schoolbag? — It is eighty dollars.', 'How much', ['How many', 'How old', 'How tall'], '問價錢用 How much。'],
      ['______ do you go to school? — I go to school by MTR.', 'How', ['What', 'Where', 'When'], '問交通方式用 How。'],
      ['______ is your favourite teacher? — Miss Wong is my favourite.', 'Who', ['What', 'Which', 'Whose'], '問「誰」用 Who。'],
      ['______ is the Hong Kong Science Museum? — It is in Tsim Sha Tsui.', 'Where', ['When', 'Who', 'Why'], '問地點用 Where。'],
      ['______ is the School Sports Day? — It is on 28th February.', 'When', ['Where', 'Who', 'Why'], '問日期／時間用 When。'],
      ['______ scarf is this? — It is Amy\'s scarf.', 'Whose', ['Who', 'Which', 'What'], '問物主（「誰的」）用 Whose。'],
      ['______ colour do you like best, blue or green? — Blue.', 'Which', ['Who', 'Where', 'Why'], '在有限選項中選擇（「哪一個」）用 Which。'],
      ['______ time does the first lesson start? — At 8:15 a.m.', 'What', ['Where', 'Who', 'Why'], '詢問幾點鐘固定用 What time。'],
      ['______ is the weather like today? — It is sunny and warm.', 'What', ['How', 'Where', 'When'], '固定句型 What is the weather like?（若有 like 用 What）。'],
      ['______ is the weather today? — It is cool and windy.', 'How', ['What', 'Where', 'Who'], '句尾沒有 like 時，詢問天氣用 How is the weather?'],
      ['______ water is there in the bottle? — Only a little.', 'How much', ['How many', 'How old', 'Who'], 'water 是不可數名詞，問分量用 How much。'],
      ['______ apples did Mum buy? — She bought eight apples.', 'How many', ['How much', 'How old', 'Where'], 'apples 是可數複數，問數量用 How many。'],
      ['______ did you go last Sunday? — We went to Ocean Park.', 'Where', ['Who', 'Why', 'How old'], '答句是地點（Ocean Park），用 Where。'],
      ['______ did you eat for breakfast? — I ate pancakes and milk.', 'What', ['Where', 'Who', 'When'], '答句是事物（pancakes and milk），用 What。'],
      ['______ helped the old man find his wallet? — Leo did.', 'Who', ['What', 'Where', 'When'], '答句是人名（Leo），用 Who。'],
      ['______ were you late this morning? — Because the bus broke down.', 'Why', ['Where', 'Who', 'How old'], '答句以 Because 解釋原因，用 Why。'],
      ['______ does the ferry ride take? — About ten minutes.', 'How long', ['How many', 'How old', 'Who'], '詢問所需時間長度用 How long。'],
      ['______ do you visit your grandparents? — Once a week.', 'How often', ['How many', 'How much', 'Where'], '詢問頻率（Once a week）用 How often。'],
      ['______ subject do you like best, Maths or Music? — Maths.', 'Which', ['Who', 'Where', 'When'], '在兩個選項中挑選用 Which。'],
      ['______ pencil case is on the floor? — It is Benny\'s.', 'Whose', ['Who', 'What', 'Where'], '回答某人的物品（Benny\'s），問句用 Whose。'],
      ['______ is your class teacher? — Mr Chan is my class teacher.', 'Who', ['Where', 'When', 'Why'], '詢問人物用 Who。'],
      ['______ do pandas eat? — They eat bamboo leaves.', 'What', ['Who', 'Where', 'When'], '詢問食物內容用 What。'],
      ['______ are the children clapping? — Because the dolphins are amazing!', 'Why', ['Where', 'Who', 'When'], '答句用 Because，問句用 Why。'],
      ['______ students are there in Class 3B? — Twenty-eight students.', 'How many', ['How much', 'How old', 'How long'], 'students 可數複數，用 How many。'],
      ['______ is a pineapple bun at Yummy Bakery? — Ten dollars.', 'How much', ['How many', 'How old', 'How often'], '問價錢用 How much。'],
      ['______ do you celebrate Mid-Autumn Festival? — In September or October.', 'When', ['Where', 'Who', 'Why'], '答句是月份時間，用 When。'],
      ['______ do you feel today? — I feel happy and energetic!', 'How', ['What', 'Where', 'Who'], '問感受狀態用 How do you feel?'],
      ['______ did Sophie make with her grandma? — Pork dumplings.', 'What', ['Who', 'Where', 'When'], '問製作的東西用 What。'],
      ['______ floor does Mrs Cheung live on? — The ninth floor.', 'Which', ['Who', 'Why', 'How much'], '問哪一層樓用 Which floor。'],
      ['______ did you get to Lamma Island? — By ferry.', 'How', ['Where', 'Who', 'When'], '答句是交通工具 By ferry，用 How。'],
      ['______ is standing at the school gate? — My mother.', 'Who', ['What', 'Where', 'When'], '答句是人 My mother，用 Who。'],
      ['______ should we put the used newspapers? — In the recycling bin.', 'Where', ['When', 'Who', 'Why'], '答句是位置 In the recycling bin，用 Where。'],
      ['______ tall is that sunflower? — About one metre tall.', 'How', ['What', 'Where', 'Who'], '問高度用 How tall。'],
      ['______ days are there in a week? — Seven days.', 'How many', ['How much', 'How old', 'How long'], 'days 可數複數，用 How many。'],
      ['______ milk do we need for the cake? — One cup of milk.', 'How much', ['How many', 'How old', 'Who'], 'milk 不可數名詞，用 How much。'],
      ['______ is your birthday? — It is on 14th August.', 'When', ['Where', 'Who', 'Why'], '問日期用 When。'],
      ['______ pet do you want, a cat or a rabbit? — A rabbit.', 'Which', ['Who', 'Where', 'Why'], '二選一用 Which。'],
      ['______ umbrella is yellow? — Kelly\'s umbrella is yellow.', 'Whose', ['Who', 'Where', 'When'], '問誰的雨傘用 Whose。'],
      ['______ are you wearing a scarf? — Because it is cold today.', 'Why', ['Where', 'Who', 'When'], '答句用 Because，用 Why。'],
      ['______ is the capital of China? — Beijing.', 'What', ['Who', 'When', 'Why'], '詢問名稱用 What。'],
      ['______ does the library close? — At seven o\'clock.', 'When', ['Where', 'Who', 'Why'], '答句是時間，用 When（或 What time）。'],
      ['______ is the boy in the blue shirt? — He is my cousin Sam.', 'Who', ['What', 'Where', 'When'], '問人物身份用 Who。'],
      ['______ far is the park from your home? — Ten minutes on foot.', 'How', ['What', 'Where', 'Who'], '問距離用 How far。'],
      ['______ eggs are left in the fridge? — Four eggs.', 'How many', ['How much', 'How old', 'How long'], 'eggs 可數複數，用 How many。'],
      ['______ sugar is in the bowl? — Two spoonfuls.', 'How much', ['How many', 'How old', 'Who'], 'sugar 不可數名詞，用 How much。'],
      ['______ did Class 3A visit last Friday? — The Science Museum.', 'Where', ['Who', 'Why', 'How old'], '答句是地點，用 Where。'],
      ['______ did Ethan find in the science book? — A bookmark.', 'What', ['Who', 'Where', 'When'], '答句是物品，用 What。']
    ];
    whItems.forEach(([q, ans, dist, exp]) => qs.push({ q, opts: [ans, ...dist], ans: 0, explain: exp }));

    // F. There is/are, Articles, Quantifiers, Pronouns, Comparatives, Modals, Conjunctions, Plurals (180 Qs)
    const miscItems = [
      ['There ______ some apple juice and two sandwiches on the table.', 'is', ['are', 'am', 'be'], 'There be 就近原則：apple juice 不可數，用 is。'],
      ['There ______ three mangoes and a banana in the basket.', 'are', ['is', 'was', 'has'], '就近名詞 three mangoes 是複數，用 are。'],
      ['There ______ a big oak tree in the middle of the farm.', 'is', ['are', 'am', 'were'], '單數 a big oak tree 配 There is。'],
      ['There ______ many colourful lanterns in Victoria Park tonight.', 'are', ['is', 'am', 'was'], '複數 many colourful lanterns 配 There are。'],
      ['Is there ______ orange juice left in the fridge?', 'any', ['some', 'many', 'a'], '疑問句問「有沒有一些」用 any。'],
      ['We have ______ fresh strawberries for the birthday cake.', 'some', ['any', 'a', 'an'], '肯定句配複數名詞表示「一些」用 some。'],
      ['There isn\'t ______ milk left in the carton.', 'any', ['some', 'many', 'a'], '否定句表示「沒有任何」用 any。'],
      ['I have ______ umbrella in my school bag.', 'an', ['a', 'two', 'many'], 'umbrella 以元音音素開頭，用 an。'],
      ['She ate ______ egg tart at the bakery.', 'an', ['a', 'some', 'many'], 'egg 以元音音素開頭，單數用 an。'],
      ['He wants to buy ______ uniform for school.', 'a', ['an', 'some', 'many'], 'uniform 發音以輔音 /j/ 開頭，用 a uniform。'],
      ['It takes half ______ hour to walk to the park.', 'an', ['a', 'the', 'some'], 'hour 的 h 不發音，以元音開頭，用 an hour。'],
      ['I would like ______ bowl of hot noodles, please.', 'a', ['an', 'some', 'many'], 'a bowl of 表示「一碗」。'],
      ['Can I have a ______ of water, please?', 'glass', ['pair', 'slice', 'loaf'], '一杯水是 a glass of water。'],
      ['We use a ______ of chopsticks to eat dumplings.', 'pair', ['cup', 'bottle', 'bar'], '一雙筷子是 a pair of chopsticks。'],
      ['Mum bought a ______ of bread from the bakery.', 'loaf', ['pair', 'cup', 'can'], '一條麵包是 a loaf of bread。'],
      ['He ate a ______ of chocolate after lunch.', 'bar', ['pair', 'bowl', 'bottle'], '一條朱古力是 a bar of chocolate。'],
      ['I have a cute cat. ______ tail is long and white.', 'Its', ['It', 'It\'s', 'They'], '「它的尾巴」用所有格形容詞 Its（沒有撇號）。'],
      ['Can you pass ______ the salt, please?', 'me', ['I', 'my', 'mine'], '動詞 pass 後面接受格代名詞 me。'],
      ['This is my sister. ______ name is Chloe.', 'Her', ['She', 'His', 'Him'], '女性所有格形容詞用 Her。'],
      ['Look at Leo! ______ is riding a brown pony.', 'He', ['Him', 'His', 'She'], '句子主語用主格代名詞 He。'],
      ['The teacher praised ______ for being honest.', 'him', ['he', 'his', 'they'], '動詞 praised 後面接受格 him。'],
      ['These storybooks belong to us. They are ______ books.', 'our', ['we', 'us', 'ours'], '名詞 books 前面用所有格形容詞 our。'],
      ['The puppies are hungry. Let\'s feed ______ now.', 'them', ['they', 'their', 'it'], '複數受格代名詞用 them。'],
      ['Whose pencil is this? — It is ______.', 'mine', ['my', 'I', 'me'], '後面沒有名詞時用名詞性物主代詞 mine。'],
      ['My parents love ______ very much.', 'me', ['I', 'my', 'mine'], '動詞 love 後面接受格 me。'],
      ['This red bag is not yours; it is ______.', 'hers', ['her', 'she', 'him'], '後面沒有名詞用 hers（她的）。'],
      ['An elephant is ______ than a rabbit.', 'heavier', ['heavy', 'heaviest', 'more heavy'], '有 than 用比較級，heavy 變 heavier。'],
      ['Amy\'s hair is ______ than her little sister\'s hair.', 'longer', ['long', 'longest', 'more long'], '有 than 用比較級 longer。'],
      ['Summer in Hong Kong is ______ than winter.', 'hotter', ['hot', 'hottest', 'hoter'], 'hot 雙寫 t 加 er 變成 hotter。'],
      ['A train is ______ than a bicycle.', 'faster', ['fast', 'fastest', 'more fast'], '有 than 用比較級 faster。'],
      ['A giraffe is ______ than a zebra.', 'taller', ['tall', 'tallest', 'more tall'], '有 than 用比較級 taller。'],
      ['This watermelon is ______ than that apple.', 'bigger', ['big', 'biggest', 'biger'], 'big 雙寫 g 加 er 變成 bigger。'],
      ['The blue whale is the ______ animal in the ocean.', 'largest', ['large', 'larger', 'more large'], 'the 後面配最高級 largest。'],
      ['Tai Mo Shan is the ______ mountain in Hong Kong.', 'highest', ['high', 'higher', 'more high'], 'the 後面配最高級 highest。'],
      ['You must ______ quiet in the public library.', 'keep', ['keeps', 'keeping', 'kept'], 'must 後面接動詞原形 keep。'],
      ['We should not ______ rubbish on the beach.', 'throw', ['throws', 'threw', 'throwing'], 'should not 後面接動詞原形 throw。'],
      ['Can you ______ a two-wheel bicycle?', 'ride', ['rides', 'rode', 'riding'], 'Can 後面接動詞原形 ride。'],
      ['You must not ______ in the school corridor.', 'run', ['runs', 'ran', 'running'], 'must not 後面接動詞原形 run。'],
      ['We should ______ our hands before eating.', 'wash', ['washes', 'washed', 'washing'], 'should 後面接動詞原形 wash。'],
      ['Let\'s ______ a birthday card for Grandma together!', 'make', ['makes', 'made', 'making'], 'Let\'s 後面接動詞原形 make。'],
      ['Shall we ______ to the Science Museum this Saturday?', 'go', ['goes', 'went', 'going'], 'Shall we 後面接動詞原形 go。'],
      ['May I ______ to the washroom, Miss Chan?', 'go', ['goes', 'went', 'going'], 'May I 後面接動詞原形 go。'],
      ['It is raining heavily, ______ please take an umbrella.', 'so', ['but', 'because', 'or'], '因果關係（下雨所以帶傘）用 so。'],
      ['He wanted to play outside, ______ it was too cold.', 'but', ['and', 'so', 'because'], '前後轉折用 but。'],
      ['She likes lambs ______ they are soft and cute.', 'because', ['so', 'but', 'or'], '解釋原因用 because。'],
      ['I like eating apples ______ bananas.', 'and', ['but', 'because', 'so'], '並列喜歡兩樣事物用 and。'],
      ['Would you like apple juice ______ fresh milk?', 'or', ['and', 'but', 'because'], '疑問句提供二選一用 or。'],
      ['Although we were tired, we felt very happy.', 'Although', ['Because', 'So', 'And'], '「雖然……但是……」英文只用一個連接詞 Although。'],
      ['How many ______ can you see on the farm?', 'sheep', ['sheeps', 'sheepes', 'a sheep'], 'sheep 單複數同形。'],
      ['Look at those ______! They are jumping in the pool.', 'children', ['child', 'childs', 'childrens'], 'child 的不規則複數是 children。'],
      ['There are twelve ______ in a year.', 'months', ['month', 'monthes', 'a month'], 'twelve 後接複數 months。'],
      ['I brush my ______ every morning and night.', 'teeth', ['tooth', 'tooths', 'toothes'], 'tooth 的不規則複數是 teeth。'],
      ['My ______ hurt after walking five kilometres.', 'feet', ['foot', 'foots', 'feets'], 'foot 的不規則複數是 feet。'],
      ['Two white ______ are nibbling carrots in the cage.', 'mice', ['mouse', 'mouses', 'mices'], 'mouse 的不規則複數是 mice。'],
      ['Autumn leaves fall from the trees — look at those yellow ______!', 'leaves', ['leaf', 'leafs', 'leavs'], 'f 結尾的 leaf 變複數要去 f 加 ves 成 leaves。'],
      ['Mum cut the watermelon into eight ______. ', 'pieces', ['piece', 'a piece', 'piecs'], 'eight 後面用複數 pieces。'],
      ['There are five red ______ in the kitchen.', 'tomatoes', ['tomato', 'tomatos', 'tomatoe'], 'tomato 的複數加 es 成為 tomatoes。'],
      ['Two ______ are helping the children cross the street.', 'policemen', ['policeman', 'policemans', 'policemens'], 'policeman 的複數是 policemen。'],
      ['Please put all your ______ back on the shelf.', 'storybooks', ['storybook', 'storybooks\'s', 'a storybook'], 'all your 後面配可數複數 storybooks。'],
      ['My hobby is ______ storybooks in my free time.', 'reading', ['read', 'reads', 'readed'], '表示興趣愛好常用動名詞 reading。'],
      ['I enjoy ______ sandcastles at the beach.', 'building', ['build', 'builds', 'built'], 'enjoy 後面必須接 V-ing（building）。'],
      ['She loves ______ photos of colourful butterflies.', 'taking', ['take', 'takes', 'took'], 'love + V-ing 表示喜愛做某事。'],
      ['Stop ______! The baby is sleeping.', 'shouting', ['shout', 'shouts', 'shouted'], 'stop + V-ing 表示停止正在做的動作。'],
      ['I want ______ a dolphin show at Ocean Park.', 'to watch', ['watch', 'watching', 'watched'], 'want 後面固定接 to + 動詞原形（want to watch）。'],
      ['He needs ______ his homework before dinner.', 'to finish', ['finish', 'finishing', 'finished'], 'need to + 動詞原形。'],
      ['We decided ______ the stray puppy.', 'to adopt', ['adopt', 'adopting', 'adopted'], 'decide to + 動詞原形。'],
      ['Remember ______ a cap for the school picnic!', 'to bring', ['bring', 'bringing', 'brought'], 'remember to + 動詞原形表示記得要做某事。'],
      ['Don\'t forget ______ off the tap after washing hands.', 'to turn', ['turn', 'turning', 'turned'], 'forget to + 動詞原形。'],
      ['______ quiet in the library, please!', 'Keep', ['Keeps', 'Keeping', 'Kept'], '祈使句句首必須用動詞原形 Keep。'],
      ['______ touch the hot oven! It is dangerous.', 'Don\'t', ['Doesn\'t', 'Isn\'t', 'Not'], '否定祈使句用 Don\'t + 動詞原形。'],
      ['______ a lovely puppy this is!', 'What', ['How', 'Who', 'Which'], '感嘆句修飾名詞短語（a lovely puppy）用 What。'],
      ['______ delicious the dumplings are!', 'How', ['What', 'Who', 'Where'], '感嘆句直接修飾形容詞（delicious）用 How。'],
      ['My cousin is ______ honest boy.', 'an', ['a', 'the', 'some'], 'honest 的 h 不發音，以元音開頭，用 an honest boy。'],
      ['We will visit the Space Museum ______ next Sunday.', '— (不填介詞)', ['on', 'in', 'at'], 'next / last / this / every 前面不加介詞 in/on/at。'],
      ['The students are excited ______ the school trip.', 'about', ['in', 'on', 'of'], '固定搭配 be excited about（對……感到興奮）。'],
      ['We are proud ______ our clean classroom.', 'of', ['in', 'at', 'on'], '固定搭配 be proud of（為……感到自豪）。'],
      ['Please be careful ______ the sharp scissors.', 'with', ['in', 'on', 'at'], '固定搭配 be careful with（小心使用）。'],
      ['This cake is sweet ______ crunchy.', 'and', ['but', 'or', 'because'], '並列兩個正面形容詞用 and。'],
      ['Today is ______ than yesterday.', 'cooler', ['cool', 'coolest', 'more cool'], '有 than 用比較級 cooler。'],
      ['This storybook is ______ interesting than that one.', 'more', ['most', 'very', 'much'], '多音節形容詞 interesting 的比較級前面加 more。'],
      ['Which animal runs ______, a cheetah or a horse?', 'faster', ['fast', 'fastest', 'more fast'], '兩者比較用比較級 faster。'],
      ['We ______ recycle paper to save trees.', 'should', ['mustn\'t', 'cannot', 'did'], '表達應該做的環保建議用 should。'],
      ['You ______ cross the road when the red light is on.', 'must not', ['should', 'can', 'may'], '表達嚴格禁止用 must not。'],
      ['There ______ a lot of rain in Hong Kong in June.', 'is', ['are', 'were', 'have'], 'rain 是不可數名詞，配 There is。'],
      ['There ______ twenty-five desks in Room 3A.', 'are', ['is', 'was', 'has'], '複數 twenty-five desks 配 There are。'],
      ['Neither Tom nor Ben ______ late today.', 'is', ['are', 'am', 'were'], '就近原則：單數 Ben 配 is。'],
      ['Both Lily and Grace ______ good at painting.', 'are', ['is', 'am', 'was'], 'Both A and B 是複數主語，配 are。'],
      ['Everyone in our class ______ reading comics.', 'enjoys', ['enjoy', 'enjoying', 'are enjoy'], 'Everyone 視為第三人稱單數，動詞加 s 用 enjoys。'],
      ['Somebody ______ left a blue umbrella here.', 'has', ['have', 'are', 'were'], 'Somebody 視為第三人稱單數，配 has。'],
      ['Would you like ______ cup of hot jasmine tea?', 'a', ['an', 'any', 'many'], 'a cup of 表示「一杯」。'],
      ['How ______ does this train ticket cost?', 'much', ['many', 'old', 'long'], '詢問費用多少用 How much。'],
      ['How ______ times a week do you swim?', 'many', ['much', 'old', 'far'], 'times（次數）是可數複數，用 How many。'],
      ['The little girl smiled ______ when she got a star.', 'happily', ['happy', 'happiness', 'happier'], '修飾動詞 smiled 要用副詞 happily。'],
      ['The snail moved ______ across the wet leaf.', 'slowly', ['slow', 'slower', 'slowness'], '修飾動詞 moved 用副詞 slowly。'],
      ['Please speak ______ in the reading corner.', 'softly', ['soft', 'softer', 'softness'], '修飾動詞 speak 用副詞 softly。'],
      ['He checked his answers ______ before handing in the paper.', 'carefully', ['careful', 'care', 'careless'], '修飾動詞 checked 用副詞 carefully。'],
      ['The class cheered ______ for the relay runners.', 'loudly', ['loud', 'louder', 'loudness'], '修飾動詞 cheered 用副詞 loudly。'],
      ['Wait for me! I am ______ my shoes now.', 'tying', ['tie', 'ties', 'tied'], 'tie 變現在分詞去 ie 加 ying 成為 tying。'],
      ['My father is ______ than my uncle.', 'older', ['old', 'oldest', 'more old'], '有 than 用比較級 older。'],
      ['This is the ______ day of my summer holiday!', 'best', ['good', 'better', 'goodest'], 'the 後面接 good 的最高級 best。'],
      ['My drawing is ______ than it was last year.', 'better', ['good', 'best', 'more good'], 'good 的不規則比較級是 better。'],
      ['We should be ______ to animals.', 'gentle', ['gently', 'gentleness', 'gentler'], 'be 動詞後面直接接形容詞 gentle。'],
      ['The soup smells ______. I can\'t wait to eat!', 'delicious', ['deliciously', 'delicacy', 'more'], '感官動詞 smells 後面接形容詞 delicious。'],
      ['The lamb\'s wool feels very ______.', 'soft', ['softly', 'softness', 'softer'], '感官動詞 feels 後面接形容詞 soft。'],
      ['Your new backpack looks very ______!', 'nice', ['nicely', 'niceness', 'more'], '感官動詞 looks 後面接形容詞 nice。'],
      ['That music sounds so ______.', 'sweet', ['sweetly', 'sweetness', 'sweets'], '感官動詞 sounds 後面接形容詞 sweet。'],
      ['I am ______ sorry for breaking your ruler.', 'very', ['many', 'much', 'any'], '修飾形容詞 sorry 用副詞 very。'],
      ['There is ______ milk in the glass, enough for one cup.', 'a little', ['a few', 'many', 'several'], 'milk 不可數名詞，表示「有一點」用 a little。'],
      ['There are ______ apples left in the fruit bowl.', 'a few', ['a little', 'much', 'any'], 'apples 可數複數，表示「有幾個」用 a few。'],
      ['Too ______ sweets are bad for your teeth.', 'many', ['much', 'a little', 'any'], 'sweets 可數複數用 Too many。'],
      ['Don\'t drink too ______ sugary cola.', 'much', ['many', 'a few', 'some'], 'cola 不可數名詞用 too much。'],
      ['We saw ______ interesting animals at the zoo.', 'many', ['much', 'a little', 'an'], 'animals 可數複數用 many。'],
      ['She didn\'t buy ______ toys at the market.', 'any', ['some', 'a', 'an'], '否定句中用 any。'],
      ['I have two brothers. ______ of them like cycling.', 'Both', ['All', 'Every', 'Each'], '指兩個人都……用 Both。'],
      ['There are four seasons. ______ of them has its own beauty.', 'Each', ['Both', 'All', 'Many'], '後面動詞是單數 has，用 Each。'],
      ['______ student in Class 3A brought a water bottle.', 'Every', ['All', 'Both', 'Many'], '單數名詞 student 前用 Every。'],
      ['Look at the sky! It is going ______ soon.', 'to rain', ['rain', 'raining', 'rained'], 'be going to + 動詞原形表示即將發生。'],
      ['We are going ______ a tree in the garden tomorrow.', 'to plant', ['plant', 'planting', 'planted'], 'be going to + 動詞原形（to plant）。'],
      ['Tomorrow ______ be a sunny Sunday.', 'will', ['is', 'was', 'did'], 'will 後接動詞原形 be，表示將來。'],
      ['I ______ help Mum wash the dishes tonight.', 'will', ['am', 'was', 'did'], 'will + 動詞原形 help 表示今晚將會做。'],
      ['My family ______ going to visit Lantau Island next week.', 'is', ['are', 'am', 'be'], 'family 視為整體單數時配 is going to。'],
      ['Are you going ______ the drawing contest?', 'to join', ['join', 'joining', 'joined'], 'be going to + 動詞原形（to join）。'],
      ['Next Monday ______ my tenth birthday!', 'will be', ['was', 'were', 'being'], 'Next Monday 是將來時間，用 will be。'],
      ['Where ______ you go during the coming holiday?', 'will', ['did', 'were', 'was'], 'coming holiday 是將來時間，用 will。'],
      ['She ______ not eat carrots when she was five.', 'did', ['does', 'is', 'was'], 'when she was five 是過去時間，配一般動詞 eat 用 did。'],
      ['When I was a baby, I ______ not walk.', 'could', ['can', 'am', 'do'], '過去能力用 can 的過去式 could。'],
      ['Now I am eight years old and I ______ swim well!', 'can', ['could', 'was', 'did'], '現在能力用 can。'],
      ['Please sit down and ______ your storybook.', 'open', ['opens', 'opened', 'opening'], 'and 連接兩個祈使句動詞原形 sit ... and open。'],
      ['Wash the apples first, ______ cut them into slices.', 'then', ['but', 'because', 'or'], '描述步驟順序（先……然後……）用 then。'],
      ['First, mix the flour and eggs. ______, bake the cake.', 'Finally', ['Because', 'Although', 'Between'], '描述最後一步驟用 Finally。'],
      ['This pencil is too short. Can I have ______ one?', 'another', ['other', 'others', 'any'], '單數「另一個」用 another one。'],
      ['One boy is reading and the ______ boy is drawing.', 'other', ['another', 'others', 'every'], '兩者中的「另一個」固定用 the other。'],
      ['Some kids like football; ______ prefer badminton.', 'others', ['another', 'other', 'each'], '固定句型 Some ..., others ...（有些……另一些……）。'],
      ['I made this card all by ______!', 'myself', ['me', 'my', 'I'], '固定搭配 by myself（靠我自己親手）。'],
      ['Little Leo tied his shoelaces by ______.', 'himself', ['him', 'his', 'he'], '男生靠自己用 by himself。'],
      ['Chloe baked the muffins by ______.', 'herself', ['her', 'she', 'hers'], '女生靠自己用 by herself。'],
      ['We cleaned the whole classroom by ______.', 'ourselves', ['us', 'our', 'we'], '我們靠自己用 by ourselves。'],
      ['Did you enjoy ______ at the beach party?', 'yourself', ['you', 'your', 'yours'], '固定搭配 enjoy yourself（玩得盡興）。'],
      ['The cat washed ______ after eating fish.', 'itself', ['it', 'its', 'it\'s'], '動物替自己清理用 itself。'],
      ['A doctor works in a ______.', 'hospital', ['bakery', 'library', 'farm'], '醫生工作的地點是 hospital。'],
      ['A librarian works in a ______.', 'library', ['zoo', 'bakery', 'station'], '圖書管理員在 library 工作。'],
      ['A baker makes fresh bread in a ______.', 'bakery', ['cinema', 'hospital', 'bank'], '麵包師在 bakery 工作。'],
      ['We can buy stamps and send parcels at a ______.', 'post office', ['pet shop', 'swimming pool', 'stadium'], '買郵票寄包裹去 post office。'],
      ['We watch movies on a big screen at a ______.', 'cinema', ['library', 'farm', 'museum'], '看電影去 cinema。'],
      ['We can borrow books for free at a public ______.', 'library', ['bookshop', 'bakery', 'market'], '免費借書的地方是 library（書店 bookshop 是買書）。'],
      ['A ______ takes care of sick animals.', 'vet', ['chef', 'pilot', 'driver'], '醫治動物的是 vet（獸醫）。'],
      ['A ______ checks our teeth to keep them healthy.', 'dentist', ['farmer', 'postman', 'singer'], '檢查牙齒的是 dentist（牙醫）。'],
      ['A ______ flies aeroplanes across the sky.', 'pilot', ['baker', 'nurse', 'librarian'], '駕駛飛機的是 pilot（機師）。'],
      ['A ______ grows fresh vegetables on a farm.', 'farmer', ['dentist', 'pilot', 'artist'], '在農場種菜的是 farmer（農夫）。'],
      ['There are sixty ______ in one hour.', 'minutes', ['seconds', 'days', 'hours'], '1 小時有 60 分鐘（minutes）。'],
      ['There are twenty-four ______ in one day.', 'hours', ['minutes', 'weeks', 'months'], '1 日有 24 小時（hours）。'],
      ['The day after Wednesday is ______.', 'Thursday', ['Tuesday', 'Friday', 'Monday'], '星期三之後是星期四（Thursday）。'],
      ['The month after May is ______.', 'June', ['April', 'July', 'March'], '五月之後是六月（June）。'],
      ['The month before November is ______.', 'October', ['December', 'September', 'August'], '十一月之前是十月（October）。'],
      ['In Hong Kong, Dragon Boat Festival is in ______.', 'summer', ['winter', 'autumn', 'spring'], '端午節（農曆五月初五）在夏天（summer）。'],
      ['Mid-Autumn Festival is a joyful ______ festival.', 'autumn', ['winter', 'spring', 'summer'], '中秋節是秋天（autumn）的傳統節日。'],
      ['Please queue up and let passengers get ______ first.', 'off', ['on', 'in', 'up'], '先讓車廂乘客下車：get off。'],
      ['Look left and right before you ______ the street.', 'cross', ['crosses', 'crossed', 'crossing'], '主語 you 在一般現在式配動詞原形 cross。'],
      ['The sign says "No ______" in the library.', 'eating', ['eat', 'eats', 'ate'], '禁止標誌固定用 No + V-ing（No eating / No running）。'],
      ['The sign in the corridor says "No ______".', 'running', ['run', 'runs', 'ran'], '禁止奔跑標誌是 No running。'],
      ['We should save ______ by turning off taps tightly.', 'water', ['waters', 'a water', 'many water'], 'water 是不可數名詞，不加 s。'],
      ['Eating too much junk food is not ______ for you.', 'good', ['well', 'best', 'better'], '固定搭配 be good for（對……有益）。'],
      ['My grandfather is seventy years ______.', 'old', ['age', 'older', 'tall'], '表達歲數用 ... years old。'],
      ['It is polite to say "______" when someone helps you.', 'Thank you', ['Sorry', 'Goodbye', 'Good night'], '得到幫助要說 Thank you。'],
      ['I am full! That dinner was ______ delicious!', 'so', ['such', 'many', 'any'], '修飾單獨形容詞 delicious 用 so delicious。'],
      ['What a ______ day for flying a kite!', 'windy', ['wind', 'rain', 'snow'], '放風箏適合有風的天氣（windy）。'],
      ['Bring a raincoat because the forecast says it will be ______.', 'rainy', ['sunny', 'dry', 'bright'], '帶雨衣是因為會下雨（rainy）。'],
      ['Look at the dark clouds — a ______ is coming!', 'storm', ['rainbow', 'sunshine', 'breeze'], '烏雲密布預示暴風雨（storm）快來了。'],
      ['We put our old newspapers in the ______ bin.', 'blue', ['red', 'purple', 'pink'], '香港三色回收箱中，藍色回收箱（blue bin）回收廢紙。'],
      ['We put clean plastic bottles in the ______ recycling bin.', 'brown', ['blue', 'white', 'black'], '香港三色回收箱：藍廢紙、黃鋁罐、啡膠樽（brown bin）。'],
      ['We put clean aluminium cans in the ______ recycling bin.', 'yellow', ['blue', 'brown', 'green'], '香港三色回收箱中，黃色回收箱（yellow bin）回收金屬鋁罐。'],
      ['She always says "______" when she asks for help.', 'please', ['goodbye', 'hello', 'sorry'], '請求幫忙時加 please 很有禮貌。'],
      ['We had a ______ time at Hong Kong Disneyland.', 'wonderful', ['wonderfully', 'wonder', 'wonders'], '修飾名詞 time 用形容詞 wonderful。'],
      ['The children walked ______ in a straight line.', 'neatly', ['neat', 'neater', 'neatness'], '修飾動詞 walked 用副詞 neatly。'],
      ['My brother is taller ______ I am.', 'than', ['then', 'that', 'to'], '比較級配連接詞 than（不要誤寫成 then）。'],
      ['We must always tell the ______.', 'truth', ['true', 'truly', 'truths'], '固定搭配 tell the truth（說實話）。'],
      ['She gave me a ______ of her orange.', 'slice', ['pair', 'cup', 'loaf'], '一片橙／一片蛋糕用 a slice of。'],
      ['The stars shine brightly in the ______ sky.', 'night', ['morning', 'noon', 'afternoon'], '星星在夜空（night sky）閃耀。'],
      ['I love Hong Kong ______ it is my home.', 'because', ['but', 'so', 'or'], '解釋原因用 because。'],
      ['Keep practising every day ______ you will improve!', 'and', ['but', 'because', 'or'], '祈使句 + and + 將來結果表示「只要堅持就會進步」。']
    ];
    miscItems.forEach(([q, ans, dist, exp]) => qs.push({ q, opts: [ans, ...dist], ans: 0, explain: exp }));

    return qs; // 60 + 50 + 70 + 60 + 50 + 180 = 470 unique Grammar Qs!
  }

  /* ==================== 3. 90 篇香港小三海報／通告／餐牌閱讀理解（90 日零重複） ==================== */
  function buildReadingSets90() {
    const sets = [];
    const days = ['Saturday', 'Sunday', 'Friday', 'Wednesday', 'Thursday', 'Tuesday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'September', 'October', 'November', 'December'];

    // Category 1: 15 Farm / Nature Day Camps
    const camps = [
      ['Happy Farm Day Camp', '12th December', 'Saturday', '9:30 a.m. – 4:00 p.m.', '10:00 a.m.', 'Feed the cows and lambs', '11:30 a.m.', 'Make a fruit salad', '2:00 p.m.', 'Ride a horse', 8, 'Pizza and apple juice'],
      ['Green Valley Eco Camp', '15th March', 'Saturday', '9:00 a.m. – 3:30 p.m.', '9:30 a.m.', 'Plant sunflower seeds', '11:00 a.m.', 'Pick fresh strawberries', '1:30 p.m.', 'Climb the tree bridge', 9, 'Chicken sandwiches and milk'],
      ['Yuen Long Sunny Farm Visit', '22nd November', 'Sunday', '10:00 a.m. – 4:30 p.m.', '10:30 a.m.', 'Feed the fluffy rabbits', '12:00 noon', 'Bake corn bread', '2:30 p.m.', 'Row a wooden boat', 8, 'Fried rice and orange juice'],
      ['Tai Po Organic Garden Day', '6th April', 'Sunday', '9:15 a.m. – 3:45 p.m.', '10:00 a.m.', 'Water the cherry tomatoes', '11:15 a.m.', 'Make mint lemonade', '2:00 p.m.', 'Try archery games', 10, 'Noodles and soy milk'],
      ['Lantau Nature Adventure', '18th October', 'Saturday', '8:45 a.m. – 4:15 p.m.', '9:30 a.m.', 'Watch colourful butterflies', '11:30 a.m.', 'Paint leaf bookmarks', '2:15 p.m.', 'Join the zip-line ride', 9, 'Ham sandwiches and water'],
      ['Sai Kung Sea Breeze Camp', '9th May', 'Saturday', '9:00 a.m. – 4:00 p.m.', '9:45 a.m.', 'Clean the sandy shore', '11:30 a.m.', 'Make shell photo frames', '2:00 p.m.', 'Try kayaking', 10, 'Fish balls and lemon tea'],
      ['Fanling Honey Bee Farm', '14th February', 'Saturday', '9:30 a.m. – 3:30 p.m.', '10:00 a.m.', 'Observe bees behind glass', '11:30 a.m.', 'Taste warm honey toast', '1:45 p.m.', 'Make beeswax candles', 7, 'Spaghetti and apple juice'],
      ['Wetland Bird Watcher Day', '29th November', 'Sunday', '9:00 a.m. – 3:00 p.m.', '9:30 a.m.', 'Spot black-faced spoonbills', '11:00 a.m.', 'Fold paper birds', '1:30 p.m.', 'Join the camera workshop', 8, 'Egg sandwiches and green tea'],
      ['Kadoorie Hill Discovery', '11th January', 'Sunday', '9:30 a.m. – 4:00 p.m.', '10:15 a.m.', 'Meet rescued owls', '11:45 a.m.', 'Draw local wild flowers', '2:00 p.m.', 'Hike to the high tower', 9, 'Vegetable dumplings and water'],
      ['Ma Wan Eco Fun Day', '20th September', 'Saturday', '10:00 a.m. – 4:30 p.m.', '10:30 a.m.', 'Explore the solar garden', '12:00 noon', 'Build mini wind cars', '2:30 p.m.', 'Try rock climbing', 8, 'Cheese pizza and mango juice'],
      ['Sheung Shui Berry Picnic', '25th January', 'Sunday', '9:30 a.m. – 3:30 p.m.', '10:00 a.m.', 'Pick sweet red berries', '11:30 a.m.', 'Make berry jam jars', '1:45 p.m.', 'Ride a mini tractor', 8, 'Pancakes and fresh milk'],
      ['Tuen Mun Butterfly Trail', '19th April', 'Sunday', '9:00 a.m. – 3:00 p.m.', '9:30 a.m.', 'Count garden butterflies', '11:00 a.m.', 'Create pressed-leaf cards', '1:30 p.m.', 'Join the night-bug talk', 7, 'Chicken wings and pear juice'],
      ['Clear Water Bay Kite Camp', '1st November', 'Saturday', '10:00 a.m. – 4:00 p.m.', '10:30 a.m.', 'Paint diamond kites', '12:00 noon', 'Fly kites on the hill', '2:30 p.m.', 'Try rope balancing', 9, 'Pork buns and chrysanthemum tea'],
      ['Lamma Eco Village Trip', '27th September', 'Sunday', '9:00 a.m. – 4:30 p.m.', '9:45 a.m.', 'Visit the wind turbine', '11:30 a.m.', 'Taste sweet tofu pudding', '2:00 p.m.', 'Cycle along the coast', 8, 'Seafood noodles and water'],
      ['Sha Tin Green Farm Day', '10th May', 'Sunday', '9:30 a.m. – 3:30 p.m.', '10:00 a.m.', 'Feed baby goats', '11:30 a.m.', 'Harvest crisp lettuce', '2:00 p.m.', 'Ride a pony', 7, 'Beef burgers and orange juice']
    ];
    const allWeekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const otherDays = (day) => allWeekDays.filter(d => d !== day).slice(0, 3);
    camps.forEach(([name, date, day, hours, t1, a1, t2, a2, t3, a3, minAge, lunch]) => {
      const passage = `Poster: ${name}\nDate: ${date} (${day})\nTime: ${hours}\nActivities:\n${t1} ${a1}\n${t2} ${a2}\n${t3} ${a3} (For children aged ${minAge} or above)\nLunch: ${lunch}`;
      const dDays = otherDays(day);
      sets.push([
        { passage, q: `On which day of the week is the ${name}?`, opts: [`On ${day}`, `On ${dDays[0]}`, `On ${dDays[1]}`, `On ${dDays[2]}`], ans: 0, explain: `海報寫明 Date: ${date} (${day})。` },
        { passage, q: `What time can children "${a2}"?`, opts: [`At ${t2}`, `At ${t1}`, `At ${t3}`, 'At 5:00 p.m.'], ans: 0, explain: `時間表清楚寫明 ${t2} ${a2}。` },
        { passage, q: `A child aged ${minAge - 2} joins the camp. Which activity can he NOT join?`, opts: [a3, a1, a2, 'Having lunch'], ans: 0, explain: `${a3} 註明須滿 ${minAge} 歲或以上（aged ${minAge} or above）。` },
        { passage, q: 'What is served for lunch at this camp?', opts: [lunch, 'Steak and cola', 'Sushi and coffee', 'Curry rice and ice cream'], ans: 0, explain: `海報最後寫明 Lunch: ${lunch}。` },
        { passage, q: `Which activity begins at ${t1}?`, opts: [a1, a2, a3, 'Packing bags'], ans: 0, explain: `${t1} 的活動是 ${a1}。` }
      ]);
    });

    // Category 2: 15 School Notices (Picnic / Trip / Clean-up)
    const notices = [
      ['School Picnic Day', '20th November', 'Friday', 'Sai Kung Country Park', '8:15 a.m.', 'the school hall', 'a water bottle, a cap and lunch box', 'electronic games'],
      ['Autumn Hiking Day', '14th October', 'Wednesday', 'Shing Mun Reservoir', '8:00 a.m.', 'the covered playground', 'sports shoes, tissues and snacks', 'mobile phones'],
      ['Ocean Park Study Trip', '6th March', 'Friday', 'Ocean Park Hong Kong', '8:30 a.m.', 'the main gate', 'a clipboard, pencil and rain jacket', 'toy cameras'],
      ['Science Museum Visit', '17th January', 'Thursday', 'Hong Kong Science Museum', '8:45 a.m.', 'Room 3A', 'a notebook, pen and Octopus card', 'chewing gum'],
      ['Heritage Trail Walk', '23rd February', 'Friday', 'Ping Shan Heritage Trail', '8:10 a.m.', 'the school lobby', 'a sun hat, water bottle and towel', 'glass bottles'],
      ['Beach Clean-Up Service', '12th April', 'Saturday', 'Repulse Bay Beach', '9:00 a.m.', 'the bus bay', 'reusable gloves, sunscreen and cap', 'plastic straws'],
      ['Space Museum Excursion', '28th May', 'Thursday', 'Hong Kong Space Museum', '8:30 a.m.', 'the library entrance', 'a worksheet, jacket and water', 'flash cameras'],
      ['Zoo Discovery Morning', '8th November', 'Friday', 'HK Zoological Gardens', '8:20 a.m.', 'the school hall', 'a sketchbook, crayons and snacks', 'loud whistles'],
      ['Railway Museum Trip', '19th September', 'Thursday', 'HK Railway Museum', '8:15 a.m.', 'the playground', 'a water bottle, pen and tissues', 'skateboards'],
      ['Botanical Garden Tour', '10th December', 'Wednesday', 'Hong Kong Park', '8:40 a.m.', 'the south gate', 'a magnifying glass, hat and lunch', 'selfie sticks'],
      ['Fire Station Visit', '3rd March', 'Tuesday', 'Sha Tin Fire Station', '8:30 a.m.', 'the school courtyard', 'PE uniform, notebook and water', 'umbrellas with sharp tips'],
      ['History Museum Walk', '21st October', 'Tuesday', 'HK Museum of History', '8:25 a.m.', 'the school hall', 'a pencil case, jacket and bottle', 'fizzy drinks'],
      ['Tai O Cultural Visit', '15th November', 'Saturday', 'Tai O Fishing Village', '8:00 a.m.', 'the school carpark', 'a cap, towel, lunch and water', 'expensive jewellery'],
      ['Cheung Chau Field Trip', '2nd May', 'Friday', 'Cheung Chau Island', '7:50 a.m.', 'Central Pier No. 5', 'a windbreaker, hat and tissues', 'portable speakers'],
      ['Library Reading Visit', '11th February', 'Wednesday', 'Central Library', '8:50 a.m.', 'the main entrance', 'a library card, tote bag and pen', 'snacks and drinks']
    ];
    notices.forEach(([title, date, day, place, gTime, gSpot, bring, forbid]) => {
      const passage = `Notice: ${title}\nDate: ${date} (${day})\nPlace: ${place}\nGathering Time: ${gTime} at ${gSpot}\nThings to bring: ${bring}\n* Do not bring ${forbid}.`;
      const dDays = otherDays(day);
      sets.push([
        { passage, q: `Where will students go for the ${title}?`, opts: [place, 'Hong Kong Airport', 'Victoria Peak', 'Disneyland'], ans: 0, explain: `通告寫明 Place: ${place}。` },
        { passage, q: `Where should students gather at ${gTime}?`, opts: [`At ${gSpot}`, 'At the MTR exit', 'At the rooftop', 'At the tuck shop'], ans: 0, explain: `集合地點為 ${gSpot}。` },
        { passage, q: 'Which item are students NOT allowed to bring?', opts: [forbid, 'A smile', 'Their school uniform', 'Clean tissues'], ans: 0, explain: `最後一行註明 Do not bring ${forbid}。` },
        { passage, q: `On which day of the week is the ${title}?`, opts: [day, dDays[0], dDays[1], dDays[2]], ans: 0, explain: `Date 括號寫明 (${day})。` },
        { passage, q: 'What time must students gather?', opts: [gTime, '10:30 a.m.', '1:00 p.m.', '7:00 a.m.'], ans: 0, explain: `Gathering Time 為 ${gTime}。` }
      ]);
    });

    // Category 3: 15 Book Fairs & School Events
    const fairs = [
      ['Star Book Fair', '5th – 7th March', 'Three days', 'School Playground', '10:00 a.m. – 5:30 p.m.', 'Buy 2 storybooks and get 1 bookmark free', '2:30 p.m.', 'Miss Lam'],
      ['Spring Reading Week', '12th – 15th April', 'Four days', 'School Hall', '9:30 a.m. – 4:30 p.m.', 'Buy 3 comics and get 1 pencil case free', '3:00 p.m.', 'Mr Chan'],
      ['Autumn Book Carnival', '10th – 11th October', 'Two days', 'School Library', '10:00 a.m. – 5:00 p.m.', 'Spend $100 and get 1 tote bag free', '2:00 p.m.', 'Miss Wong'],
      ['English Story Festival', '18th – 20th November', 'Three days', 'English Room 202', '9:00 a.m. – 4:00 p.m.', 'Borrow 2 books and get 2 stickers free', '1:30 p.m.', 'Mr Smith'],
      ['Winter Charity Book Sale', '8th – 9th December', 'Two days', 'Covered Playground', '10:30 a.m. – 5:00 p.m.', 'All second-hand picture books at $10 each', '3:15 p.m.', 'Miss Ho'],
      ['Fun Science Book Fair', '14th – 16th January', 'Three days', 'Activity Room 105', '9:30 a.m. – 4:30 p.m.', 'Buy 1 encyclopaedia and get 1 magnifying glass free', '2:45 p.m.', 'Mr Cheung'],
      ['Junior Authors Showcase', '21st – 24th February', 'Four days', 'School Courtyard', '10:00 a.m. – 4:00 p.m.', 'Free handmade badge for every young reader', '1:45 p.m.', 'Miss Tse'],
      ['Green Reading Bazaar', '4th – 5th May', 'Two days', 'School Hall', '9:00 a.m. – 3:30 p.m.', 'Swap 1 old storybook for 1 new book free', '2:15 p.m.', 'Mr Ng'],
      ['Summer Holiday Book Expo', '2nd – 4th June', 'Three days', 'Multi-purpose Hall', '10:00 a.m. – 5:30 p.m.', 'Buy 2 English readers and get 1 notebook free', '3:30 p.m.', 'Miss Lau'],
      ['Mid-Autumn Poem Fair', '22nd – 23rd September', 'Two days', 'Chinese Room 301', '9:30 a.m. – 4:00 p.m.', 'Answer 3 riddles and win 1 paper lantern', '2:00 p.m.', 'Miss Fung'],
      ['Comic & Art Book Day', '16th – 18th October', 'Three days', 'Art Room 204', '10:00 a.m. – 5:00 p.m.', 'Buy 2 art books and get 1 set of crayons free', '3:00 p.m.', 'Mr Kwok'],
      ['Happy Readers Market', '6th – 8th November', 'Three days', 'School Playground', '9:00 a.m. – 4:30 p.m.', 'Buy 2 fairy tales and get 1 ruler free', '2:30 p.m.', 'Miss Mak'],
      ['World Tales Book Fair', '1st – 4th December', 'Four days', 'School Library', '10:00 a.m. – 5:00 p.m.', 'Every visitor receives a free reading passport', '2:15 p.m.', 'Mr Leung'],
      ['Easter Picture Book Fair', '10th – 12th April', 'Three days', 'School Hall', '9:30 a.m. – 5:00 p.m.', 'Buy 2 picture books and get 1 bunny eraser free', '1:30 p.m.', 'Miss Yip'],
      ['Music & Stories Festival', '25th – 26th May', 'Two days', 'Music Room 108', '10:00 a.m. – 4:30 p.m.', 'Buy 1 songbook and get 1 folder free', '3:00 p.m.', 'Miss Chow']
    ];
    fairs.forEach(([title, dates, dur, venue, hours, offer, sTime, host]) => {
      const closeTime = hours.split('–')[1].trim();
      const passage = `Poster: ${title}\nDate: ${dates}\nVenue: ${venue}\nOpening Hours: ${hours}\nSpecial Offer: ${offer}!\nStorytelling Corner: ${sTime} every day (Hosted by ${host})`;
      sets.push([
        { passage, q: `How long does the ${title} last?`, opts: [dur, 'One week', 'Ten days', 'One month'], ans: 0, explain: `日期 ${dates} 共為期 ${dur}。` },
        { passage, q: `Where is the ${title} held?`, opts: [venue, 'At the swimming pool', 'At the bus station', 'In the canteen'], ans: 0, explain: `Venue 寫明 ${venue}。` },
        { passage, q: 'Who hosts the Storytelling Corner?', opts: [host, 'Principal Lee', 'Coach Tam', 'Nurse Ma'], ans: 0, explain: `括號註明 Hosted by ${host}。` },
        { passage, q: `What time does the ${title} close?`, opts: [closeTime, '12:00 noon', '7:30 p.m.', '9:00 p.m.'], ans: 0, explain: `Opening Hours 結束時間為 ${closeTime}。` },
        { passage, q: 'What is the Special Offer at this event?', opts: [offer, 'Free pizza for all guests', 'Half price on bicycles', 'Free movie tickets'], ans: 0, explain: `Special Offer 寫明：${offer}。` }
      ]);
    });

    // Category 4: 15 Weekend Workshops
    const workshops = [
      ['Build Your Own Mini Windmill', '18th May', 'Saturday', '1:30 p.m. – 3:30 p.m.', 'Two hours', '$40', 'a plastic bottle'],
      ['DIY Paper Star Lantern', '14th September', 'Sunday', '2:00 p.m. – 3:00 p.m.', 'One hour', '$30', 'a small torch'],
      ['Make Healthy Fruit Skewers', '22nd March', 'Saturday', '10:00 a.m. – 12:00 noon', 'Two hours', '$50', 'an apron'],
      ['Clay Lion Pencil Holder', '9th November', 'Sunday', '1:00 p.m. – 3:00 p.m.', 'Two hours', '$45', 'wet wipes'],
      ['Watercolour Rainbow Painting', '4th April', 'Saturday', '2:30 p.m. – 4:30 p.m.', 'Two hours', '$35', 'an old T-shirt'],
      ['Eco Tote Bag Printing', '19th October', 'Sunday', '10:30 a.m. – 11:30 a.m.', 'One hour', '$40', 'a cotton bag'],
      ['Simple Solar Car Lab', '25th January', 'Saturday', '1:30 p.m. – 4:30 p.m.', 'Three hours', '$60', 'a small ruler'],
      ['Origami Sea Animals', '7th June', 'Sunday', '3:00 p.m. – 4:00 p.m.', 'One hour', '$25', 'a folder'],
      ['Handmade Mother\'s Day Card', '3rd May', 'Saturday', '10:00 a.m. – 11:30 a.m.', 'One and a half hours', '$30', 'family photos'],
      ['Mini Terrarium Jar Garden', '15th February', 'Sunday', '2:00 p.m. – 4:00 p.m.', 'Two hours', '$55', 'a clean glass jar'],
      ['Chinese Calligraphy Fun', '12th January', 'Sunday', '9:30 a.m. – 11:30 a.m.', 'Two hours', '$35', 'old newspapers'],
      ['Recycled Paper Making', '26th April', 'Saturday', '1:00 p.m. – 2:30 p.m.', 'One and a half hours', '$30', 'used waste paper'],
      ['Junior Robotics Coding', '28th September', 'Sunday', '2:00 p.m. – 4:00 p.m.', 'Two hours', '$70', 'a tablet or notebook'],
      ['Bake Cute Star Cookies', '16th November', 'Saturday', '10:00 a.m. – 12:00 noon', 'Two hours', '$65', 'a food container'],
      ['Christmas Snow Globe Craft', '6th December', 'Saturday', '2:30 p.m. – 3:30 p.m.', 'One hour', '$40', 'a mini plastic toy']
    ];
    workshops.forEach(([topic, date, day, time, dur, fee, bring]) => {
      const month = date.split(' ')[1];
      const passage = `Hong Kong Youth Club — Weekend Workshop\nTopic: ${topic}\nDate: ${date} (${day})\nTime: ${time}\nFee: ${fee} (Free for club members)\nNote: Basic tools will be provided. Please bring ${bring}.`;
      sets.push([
        { passage, q: 'What is the topic of this workshop?', opts: [topic, 'Learn Ice Skating', 'Play Chess Online', 'Cook Hotpot'], ans: 0, explain: `Topic 寫明 ${topic}。` },
        { passage, q: 'How long does the workshop last?', opts: [dur, 'Four hours', 'Half an hour', 'Five hours'], ans: 0, explain: `時間為 ${time}，共 ${dur}。` },
        { passage, q: 'A club member joins the workshop. How much must she pay?', opts: ['$0 (Free)', fee, '$100', '$15'], ans: 0, explain: 'Fee 註明 Free for club members（會員免費）。' },
        { passage, q: 'What must participants bring by themselves?', opts: [bring, 'A bicycle', 'A pillow', 'A frying pan'], ans: 0, explain: `Note 寫明 Please bring ${bring}。` },
        { passage, q: 'In which month is the workshop held?', opts: [month, months.find(m => m !== month), 'July', 'August'], ans: 0, explain: `Date 寫明 ${date}，月份為 ${month}。` }
      ]);
    });

    // Category 5: 15 Bakery / Cafe Weekend Menus (with accurate math!)
    const menus = [
      ['Yummy Bakery', 'Egg Tart', 8, 'Pineapple Bun', 10, 'Strawberry Cake', 24, 'Fresh Milk', 12, 18, '8:00 a.m. – 11:00 a.m.'],
      ['Sunny Cafe', 'Butter Toast', 9, 'Cheese Bun', 12, 'Mango Pudding', 26, 'Apple Juice', 10, 17, '7:30 a.m. – 10:30 a.m.'],
      ['Happy Pastry Shop', 'Sesame Cookie', 7, 'Sausage Roll', 14, 'Blueberry Muffin', 22, 'Soy Milk', 8, 18, '8:00 a.m. – 10:30 a.m.'],
      ['Star Tea House', 'Red Bean Bun', 10, 'Ham Sandwich', 16, 'Chocolate Tart', 25, 'Lemon Tea', 12, 22, '2:00 p.m. – 5:00 p.m.'],
      ['Golden Oven', 'Coconut Tart', 9, 'Egg Sandwich', 15, 'Banana Cake', 24, 'Orange Juice', 11, 20, '8:30 a.m. – 11:00 a.m.'],
      ['Sweet Corner', 'Mini Donut', 8, 'Tuna Bun', 13, 'Matcha Roll', 28, 'Hot Cocoa', 14, 21, '3:00 p.m. – 5:30 p.m.'],
      ['Morning Breads', 'Corn Muffin', 11, 'Chicken Pie', 18, 'Fruit Tart', 26, 'Warm Milk', 10, 23, '7:00 a.m. – 10:00 a.m.'],
      ['Harbour Snacks', 'Fish Siu Mai', 12, 'Pork Bun', 14, 'Durian Pancake', 30, 'Jasmine Tea', 10, 19, '2:30 p.m. – 5:00 p.m.'],
      ['Kowloon Delights', 'Walnut Cookie', 8, 'Beef Bun', 15, 'Cheese Cake', 29, 'Pear Juice', 12, 22, '8:00 a.m. – 11:30 a.m.'],
      ['Green Leaf Cafe', 'Oat Biscuit', 7, 'Veggie Wrap', 16, 'Berry Yogurt Cup', 24, 'Mint Tea', 10, 21, '9:00 a.m. – 11:30 a.m.'],
      ['Rainbow Bakery', 'Sugar Puff', 9, 'Bacon Roll', 14, 'Peach Cake Slice', 27, 'Fresh Milk', 12, 20, '8:00 a.m. – 10:30 a.m.'],
      ['Panda Snack Bar', 'Steamed Bun', 8, 'Egg Waffle', 18, 'Mango Waffle', 30, 'Soy Milk', 10, 23, '3:00 p.m. – 6:00 p.m.'],
      ['Little Chef Shop', 'Butter Scone', 10, 'Tomato Toast', 14, 'Apple Pie', 25, 'Apple Juice', 12, 20, '8:30 a.m. – 11:00 a.m.'],
      ['Corner Dim Sum', 'Spring Roll', 12, 'Shrimp Dumpling', 20, 'Lotus Bun Set', 28, 'Pu-erh Tea', 8, 24, '7:30 a.m. – 11:00 a.m.'],
      ['Ocean View Bakery', 'Butter Roll', 8, 'Pizza Slice', 18, 'Tiramisu Cup', 32, 'Orange Juice', 12, 24, '1:00 p.m. – 4:00 p.m.']
    ];
    menus.forEach(([shop, i1, p1, i2, p2, i3, p3, i4, p4, comboP, cTime]) => {
      const save = (p2 + p4) - comboP;
      const passage = `${shop} — Weekend Menu\n${i1} .................... $${p1} each\n${i2} .................... $${p2} each\n${i3} .................... $${p3} each\n${i4} .................... $${p4} each\n* Special Combo (${cTime}): 1 ${i2} + 1 ${i4} = $${comboP} only!`;
      sets.push([
        { passage, q: `How much is one ${i1}?`, opts: [`$${p1}`, `$${p2}`, `$${p3}`, `$${comboP}`], ans: 0, explain: `Menu 列出 ${i1} 售價 $${p1}。` },
        { passage, q: 'Which item is the most expensive single item on the menu?', opts: [i3, i1, i2, i4], ans: 0, explain: `${i3} 售 $${p3}，是單品中最貴。` },
        { passage, q: 'When is the Special Combo available?', opts: [`From ${cTime}`, 'From 6:00 a.m. to 7:00 a.m.', 'After 8:00 p.m.', 'Midnight only'], ans: 0, explain: `括號寫明 (${cTime})。` },
        { passage, q: `How much do you save by buying the Special Combo instead of buying 1 ${i2} and 1 ${i4} separately?`, opts: [`$${save}`, `$${save + 3}`, `$${save + 5}`, `$${Math.max(1, save - 2)}`], ans: 0, explain: `分開買為 $${p2} + $${p4} = $${p2 + p4}，套餐 $${comboP}，節省 $${save}。` },
        { passage, q: 'What is included in the Special Combo?', opts: [`1 ${i2} and 1 ${i4}`, `1 ${i1} and 1 ${i3}`, `2 ${i1}s`, `1 ${i3} and 1 ${i4}`], ans: 0, explain: `套餐為 1 ${i2} + 1 ${i4}。` }
      ]);
    });

    // Category 6: 15 Drawing / Writing / Sports Contests & Library Rules
    const contests = [
      ['Green Earth Drawing Contest', 'Save Water and Protect Trees', 'A3 drawing paper', '15th October', 'Art Room 204', 'a $300 book coupon and a gold medal'],
      ['Love Animals Poster Contest', 'Be Kind to Stray Pets', 'A4 white card', '20th November', 'Room 103', 'a $250 stationery voucher and a trophy'],
      ['My Dream Hong Kong Art Contest', 'Future Green City', 'A3 sketch paper', '10th March', 'Art Room 302', 'a paint set and a certificate'],
      ['Healthy Eating Bookmark Contest', 'Eat Fruit Every Day', '18cm x 6cm card', '28th April', 'Library Counter', 'a $200 book coupon and a medal'],
      ['Mid-Autumn Lantern Design', 'Eco-Friendly Moon Lantern', 'recycled materials only', '12th September', 'School Hall', 'a family dinner voucher and a ribbon'],
      ['Fire Safety Slogan Contest', 'Prevent Home Fires', 'the official entry form', '5th December', 'General Office', 'a toy fire engine and a book'],
      ['Happy Family Photo Contest', 'Warm Moments at Home', '4R glossy photo', '18th May', 'Student Council Room', 'a photo frame and a $150 coupon'],
      ['Clean Ocean Comic Contest', 'Say No to Plastic Waste', '4-panel comic sheet', '22nd February', 'Art Room 201', 'a drawing tablet and a medal'],
      ['Polite Citizen Essay Contest', 'Helping Others in Need', 'lined writing paper', '14th January', 'Chinese Room 206', 'a $300 book coupon and a pen set'],
      ['Kindness Card Design Contest', 'Thank You, Teachers!', 'folded A5 card', '30th September', 'Staff Room', 'a box of markers and a badge'],
      ['Space Explorer Model Contest', 'Build a Mini Rocket', 'cardboard boxes only', '11th June', 'Science Lab 101', 'a telescope set and a trophy'],
      ['Reading Star Review Contest', 'My Favourite Storybook', 'library review sheet', '25th March', 'School Library', 'five storybooks and a gold star'],
      ['School Mascot Drawing Contest', 'Design a Brave Lion', 'A3 drawing paper', '19th October', 'Art Room 204', 'a plush mascot and a $200 coupon'],
      ['Save Energy Sticker Contest', 'Switch Off Before Leaving', 'round sticker template', '8th November', 'Eco Club Room', 'a solar desk lamp and a medal'],
      ['Spring Flower Sketch Contest', 'Hong Kong Bauhinia', 'A4 watercolour paper', '27th April', 'Art Room 305', 'a watercolour box and a certificate']
    ];
    contests.forEach(([name, theme, paper, deadline, submitTo, prize]) => {
      const passage = `Poster: ${name}\nTheme: ${theme}\nWho can join: Primary 1 to Primary 6 students\nFormat: ${paper}\nClosing Date: ${deadline} (Submit to ${submitTo})\nPrize: The Champion wins ${prize}!`;
      sets.push([
        { passage, q: `What is the theme of the ${name}?`, opts: [theme, 'Fast Racing Cars', 'Scary Monsters', 'Winter Snowmen'], ans: 0, explain: `Theme 寫明 ${theme}。` },
        { passage, q: 'What format or material must students use?', opts: [paper, 'Newspaper pages', 'Wooden boards', 'Plastic bags'], ans: 0, explain: `Format 要求使用 ${paper}。` },
        { passage, q: 'Where should students submit their entries?', opts: [submitTo, 'The school tuck shop', 'The bus stop', 'The rooftop'], ans: 0, explain: `Submit to ${submitTo}。` },
        { passage, q: 'What is the closing date for the contest?', opts: [deadline, '31st December', '1st July', '1st August'], ans: 0, explain: `Closing Date 為 ${deadline}。` },
        { passage, q: 'What will the Champion win?', opts: [prize, 'A new bicycle', 'Two plane tickets', 'A giant television'], ans: 0, explain: `Prize 寫明 The Champion wins ${prize}。` }
      ]);
    });

    return sets; // 15 × 6 = 90 completely unique HK P3 posters/notices/menus!
  }

  /* ==================== 4. 90 篇香港小三英文長答題短文（90 日零重複） ==================== */
  function buildLongSets90() {
    const sets = [];

    // 15 Farm / Birthday Emails
    const emails = [
      ['Hailey', 'Joyce', 'Liam', 'sixth', 'five', 'farm', 'lambs', 'horses', 'fruit salad'],
      ['Chloe', 'Emma', 'Ben', 'seventh', 'six', 'zoo', 'pandas', 'lions', 'banana muffins'],
      ['Grace', 'Lily', 'Sam', 'ninth', 'eight', 'aquarium', 'dolphins', 'sharks', 'mango pudding'],
      ['Sophie', 'Amy', 'Leo', 'eighth', 'seven', 'bird park', 'parrots', 'eagles', 'apple pies'],
      ['Zoe', 'Mia', 'Noah', 'fifth', 'four', 'pet cafe', 'rabbits', 'big dogs', 'berry pancakes'],
      ['Olivia', 'Kate', 'Ryan', 'tenth', 'nine', 'safari park', 'giraffes', 'tigers', 'cheese pizza'],
      ['May', 'Ruby', 'Ken', 'sixth', 'five', 'butterfly garden', 'butterflies', 'spiders', 'honey toast'],
      ['Kelly', 'Anna', 'Tom', 'seventh', 'six', 'country farm', 'baby goats', 'bulls', 'corn soup'],
      ['Cathy', 'Ella', 'Max', 'eighth', 'seven', 'marine park', 'sea turtles', 'crocodiles', 'egg tarts'],
      ['Jenny', 'Iris', 'Tim', 'ninth', 'eight', 'animal farm', 'ducks', 'geese', 'chocolate cookies'],
      ['Vicky', 'Nora', 'Alex', 'sixth', 'five', 'nature park', 'squirrels', 'snakes', 'lemon juice'],
      ['Mandy', 'Lucy', 'Jack', 'seventh', 'six', 'panda house', 'red pandas', 'bears', 'carrot cakes'],
      ['Winnie', 'Eva', 'Eric', 'eighth', 'seven', 'wetland park', 'turtles', 'frogs', 'tuna sandwiches'],
      ['Sonia', 'Tina', 'Mark', 'fifth', 'four', 'pony club', 'ponies', 'tall horses', 'milk tea'],
      ['Doris', 'Cora', 'Luke', 'ninth', 'eight', 'insect museum', 'ladybirds', 'beetles', 'strawberry jam']
    ];
    emails.forEach(([from, to, bro, ordAge, curAge, place, fav, scary, food]) => {
      const passage = `To: ${to.toLowerCase()}@hkmail.com\nFrom: ${from.toLowerCase()}@hkmail.com\n\nDear ${to},\nNext Saturday is my brother ${bro}'s birthday. It is his ${ordAge} birthday. He wants to go to the ${place} because he loves animals. He likes the ${fav} best because they are cute. We can also learn how to make ${food}! I like ${scary}, but ${bro} doesn't like them because they are scary.\n\nLove,\n${from}`;
      sets.push([
        {
          passage, q: '1. Who writes the email? (Answer in a complete sentence)', type: 'en-long',
          sample: `${from} writes the email.`,
          rules: { must: [from.toLowerCase(), 'writes'], forbid: ['is writes'], properNouns: [from] },
          explain: `句首與人名 ${from} 必須大寫，用現在簡單式 writes：${from} writes the email.`
        },
        {
          passage, q: `2. How old is ${bro} now? (Answer in a complete sentence)`, type: 'en-long',
          sample: `${bro} is ${curAge} years old now.`,
          rules: { must: [curAge, 'years old'], forbid: [ordAge], properNouns: [bro] },
          explain: `下星期六才是他的 ${ordAge} birthday，所以他現在是 ${curAge} 歲：${bro} is ${curAge} years old now.`
        },
        {
          passage, q: `3. Which animals does ${bro} like best? (Answer in a complete sentence)`, type: 'en-long',
          sample: `${bro} likes the ${fav} best.`,
          rules: { must: [fav.toLowerCase()], forbid: [], properNouns: [bro] },
          explain: `文中寫明 He likes the ${fav} best：${bro} likes the ${fav} best.`
        }
      ]);
    });

    // 15 Family Birthday / Festival Diaries
    const diaries = [
      ['15th November', 'grandmother', 'Tsim Sha Tsui', 'shrimp dumplings', 'a handmade birthday card'],
      ['8th December', 'grandfather', 'Sha Tin', 'barbecue pork buns', 'a warm red scarf'],
      ['12th January', 'mother', 'Causeway Bay', 'mango pudding', 'a bunch of pink roses'],
      ['24th February', 'father', 'Mong Kok', 'roasted duck', 'a painted coffee mug'],
      ['19th March', 'aunt', 'Central', 'egg tarts', 'a colourful silk bookmark'],
      ['6th April', 'uncle', 'Wan Chai', 'beef noodles', 'a wooden photo frame'],
      ['14th May', 'grandmother', 'Tai Po', 'steamed fish', 'a paper sunflower'],
      ['21st June', 'sister', 'Tsuen Wan', 'strawberry cake', 'a cute dolphin keychain'],
      ['10th September', 'brother', 'Kowloon Tong', 'cheese pizza', 'a toy fire engine'],
      ['28th October', 'grandfather', 'Yuen Long', 'crispy spring rolls', 'a calligraphy brush'],
      ['3rd November', 'mother', 'Tseung Kwan O', 'pineapple buns', 'a knitted pencil pouch'],
      ['17th December', 'cousin', 'Quarry Bay', 'chocolate waffles', 'an adventure storybook'],
      ['9th January', 'father', 'Hung Hom', 'pork dumplings', 'a handmade thank-you card'],
      ['22nd April', 'grandmother', 'Aberdeen', 'sweet tofu pudding', 'a basket of sweet apples'],
      ['30th May', 'aunt', 'Sai Kung', 'fried rice', 'a seashell bracelet']
    ];
    diaries.forEach(([date, rel, dist, food, gift]) => {
      const passage = `Sunday, ${date} (Sunny)\nToday is my ${rel}'s birthday. My family went to a nice restaurant in ${dist} for lunch. My ${rel} likes ${food} best. After lunch, I gave ${gift} to my ${rel}. Everyone smiled happily and took a wonderful family photo!`;
      sets.push([
        {
          passage, q: '1. Whose birthday is it today? (Answer in a complete sentence)', type: 'en-long',
          sample: `It is the writer's ${rel}'s birthday today.`,
          rules: { must: [rel, 'birthday'], forbid: [] },
          explain: `第一句寫明 Today is my ${rel}'s birthday.`
        },
        {
          passage, q: '2. Where did the family go for lunch? (Answer in a complete sentence)', type: 'en-long',
          sample: `They went to a restaurant in ${dist}.`,
          rules: { must: ['restaurant', dist.toLowerCase()], forbid: [], properNouns: [dist] },
          explain: `專有名詞地區 ${dist} 首字母必須大寫。`
        },
        {
          passage, q: `3. What did the writer give to the ${rel} after lunch? (Answer in a complete sentence)`, type: 'en-long',
          sample: `The writer gave ${gift}.`,
          rules: { must: [gift.split(' ').slice(-1)[0].toLowerCase()], forbid: [] },
          explain: `文中寫道 I gave ${gift}，答句用過去式 gave。`
        }
      ]);
    });

    // 15 Rainy Day / Kind Friend Diaries
    const rainies = [
      ['Kelly', 'yellow', 'MTR station', 'Thursday'],
      ['Noah', 'blue', 'bus stop', 'Tuesday'],
      ['Jason', 'green', 'tram stop', 'Monday'],
      ['Grace', 'pink', 'ferry pier', 'Wednesday'],
      ['Benny', 'red', 'library entrance', 'Friday'],
      ['Emma', 'orange', 'shopping mall', 'Tuesday'],
      ['Oscar', 'purple', 'footbridge', 'Thursday'],
      ['Lily', 'white', 'taxi stand', 'Monday'],
      ['Marcus', 'dark blue', 'minibus stop', 'Wednesday'],
      ['Zoe', 'light green', 'bookshop', 'Friday'],
      ['Daniel', 'sky blue', 'park gate', 'Tuesday'],
      ['Chloe', 'bright red', 'bakery', 'Thursday'],
      ['Ethan', 'sunny yellow', 'post office', 'Monday'],
      ['Amy', 'navy blue', 'community hall', 'Wednesday'],
      ['Sam', 'silver', 'supermarket', 'Friday']
    ];
    rainies.forEach(([friend, col, dest, day]) => {
      const passage = `${day} (Rainy)\nIt rained heavily after school today. I forgot to bring my umbrella, so I felt very worried at the school gate. Luckily, my kind classmate ${friend} shared a ${col} umbrella with me. We walked safely to the ${dest} together and laughed all the way!`;
      sets.push([
        {
          passage, q: '1. Why did the writer feel worried at the school gate? (Answer in a complete sentence)', type: 'en-long',
          sample: 'The writer felt worried because he forgot to bring his umbrella.',
          rules: { must: ['umbrella'], forbid: [] },
          explain: '因為忘記帶雨傘（forgot to bring an umbrella）。'
        },
        {
          passage, q: `2. What colour was ${friend}'s umbrella? (Answer in a complete sentence)`, type: 'en-long',
          sample: `${friend}'s umbrella was ${col}.`,
          rules: { must: [col.toLowerCase()], forbid: [], properNouns: [friend] },
          explain: `文中寫明 shared a ${col} umbrella with me。`
        },
        {
          passage, q: '3. Where did they walk safely together? (Answer in a complete sentence)', type: 'en-long',
          sample: `They walked to the ${dest} together.`,
          rules: { must: [dest.toLowerCase()], forbid: [] },
          explain: `文中寫道 We walked safely to the ${dest} together.`
        }
      ]);
    });

    // 15 Weekend Baking / Cooking Stories
    const bakings = [
      ['father', 'chocolate cookies', 'stars', 'fifteen minutes'],
      ['mother', 'banana muffins', 'hearts', 'twenty minutes'],
      ['grandmother', 'pork dumplings', 'little boats', 'ten minutes'],
      ['sister', 'butter biscuits', 'rabbits', 'twelve minutes'],
      ['brother', 'cheese pizzas', 'circles', 'eighteen minutes'],
      ['aunt', 'apple tarts', 'flowers', 'twenty-five minutes'],
      ['uncle', 'strawberry cupcakes', 'crowns', 'sixteen minutes'],
      ['father', 'honey pancakes', 'bears', 'eight minutes'],
      ['mother', 'egg waffles', 'honeycombs', 'five minutes'],
      ['grandmother', 'sweet rice balls', 'round pearls', 'seven minutes'],
      ['sister', 'oatmeal cookies', 'moons', 'fourteen minutes'],
      ['father', 'pineapple buns', 'shells', 'twenty minutes'],
      ['mother', 'mango tarts', 'diamonds', 'fifteen minutes'],
      ['aunt', 'almond biscuits', 'leaves', 'thirteen minutes'],
      ['grandmother', 'carrot cakes', 'squares', 'thirty minutes']
    ];
    bakings.forEach(([who, item, shape, mins]) => {
      const passage = `Saturday Afternoon (Cloudy)\nToday I helped my ${who} make ${item} in the kitchen. First, we washed our hands and prepared all the fresh ingredients on the table. Next, we shaped them into cute ${shape} and cooked them for ${mins}. They smelled wonderful and tasted super delicious!`;
      sets.push([
        {
          passage, q: `1. Who did the writer make ${item} with? (Answer in a complete sentence)`, type: 'en-long',
          sample: `The writer made ${item} with his ${who}.`,
          rules: { must: [who], forbid: [] },
          explain: `第一句寫明 I helped my ${who} make ${item}.`
        },
        {
          passage, q: `2. What shape did they make the ${item} into? (Answer in a complete sentence)`, type: 'en-long',
          sample: `They shaped them into cute ${shape}.`,
          rules: { must: [shape.split(' ').slice(-1)[0].toLowerCase()], forbid: [] },
          explain: `文中提到 shaped them into cute ${shape}。`
        },
        {
          passage, q: `3. How long did they cook the ${item}? (Answer in a complete sentence)`, type: 'en-long',
          sample: `They cooked them for ${mins}.`,
          rules: { must: [mins.split(' ')[0].toLowerCase(), 'minutes'], forbid: [] },
          explain: `文中寫明 cooked them for ${mins}。`
        }
      ]);
    });

    // 15 School Trips / Zoo / Museum Emails
    const trips = [
      ['Oscar', 'Benny', 'Hong Kong Zoo', 'bus', 'monkeys', 'Science Museum'],
      ['Leo', 'Sam', 'Ocean Park', 'MTR', 'dolphins', 'Space Museum'],
      ['Ryan', 'Tim', 'Wetland Park', 'light rail', 'turtles', 'Railway Museum'],
      ['Kevin', 'Max', 'Kadoorie Farm', 'school bus', 'owls', 'History Museum'],
      ['Ethan', 'Jack', 'Hong Kong Park', 'tram', 'parrots', 'Heritage Museum'],
      ['Noah', 'Eric', 'Science Museum', 'ferry', 'robots', 'Central Library'],
      ['Jason', 'Luke', 'Space Museum', 'MTR', 'planets', 'Botanical Gardens'],
      ['Marcus', 'Alex', 'Railway Museum', 'train', 'old trains', 'Tai O Village'],
      ['Daniel', 'Ken', 'Sha Tin Park', 'bicycle', 'swans', 'Peak Tower'],
      ['Peter', 'Tom', 'Ma Wan Park', 'ferry', 'windmills', 'Stanley Market'],
      ['Ben', 'Leo', 'Tai Po Park', 'bus', 'butterflies', 'Repulse Bay'],
      ['Sam', 'Noah', 'Victoria Park', 'tram', 'lanterns', 'Lamma Island'],
      ['Tim', 'Ryan', 'Kowloon Park', 'MTR', 'flamingos', 'Sai Kung Pier'],
      ['Alex', 'Oscar', 'Lantau Island', 'cable car', 'cows', 'Cheung Chau'],
      ['Luke', 'Kevin', 'Tsuen Wan Park', 'bus', 'goldfish', 'Tsing Yi Park']
    ];
    trips.forEach(([from, to, place, trans, fav, nextPlace]) => {
      const passage = `To: ${to.toLowerCase()}@school.hk\nFrom: ${from.toLowerCase()}@school.hk\n\nDear ${to},\nYesterday my family visited ${place}. We went there by ${trans} in the morning. Everything was so interesting! My favourite part was watching the ${fav}. Next month, I hope we can visit ${nextPlace} together!\n\nBest wishes,\n${from}`;
      sets.push([
        {
          passage, q: `1. How did ${from}'s family travel to ${place}? (Answer in a complete sentence)`, type: 'en-long',
          sample: `They travelled there by ${trans}.`,
          rules: { must: [trans.toLowerCase()], forbid: [] },
          explain: `文中寫明 We went there by ${trans}。`
        },
        {
          passage, q: `2. What was ${from}'s favourite part of the visit? (Answer in a complete sentence)`, type: 'en-long',
          sample: `${from}'s favourite part was watching the ${fav}.`,
          rules: { must: [fav.toLowerCase()], forbid: [] },
          explain: `文中寫明 My favourite part was watching the ${fav}.`
        },
        {
          passage, q: `3. Where does ${from} hope to visit next month? (Answer in a complete sentence)`, type: 'en-long',
          sample: `${from} hopes to visit ${nextPlace} next month.`,
          rules: { must: [nextPlace.toLowerCase()], forbid: [], properNouns: [nextPlace] },
          explain: `注意專有名詞 ${nextPlace} 開頭大寫。`
        }
      ]);
    });

    // 15 Sports Day / Environmental Service Letters
    const letters = [
      ['Chloe', 'Auntie Mary', '100m running race', 'silver medal', 'strawberry ice cream'],
      ['Amy', 'Uncle John', '60m sprint', 'gold medal', 'mango pancakes'],
      ['Grace', 'Grandma', 'class relay race', 'bronze medal', 'fresh orange juice'],
      ['Lily', 'Auntie May', 'beanbag throw', 'gold medal', 'chocolate waffles'],
      ['Sophie', 'Uncle Peter', 'long jump', 'silver medal', 'egg tarts'],
      ['Zoe', 'Grandpa', 'skipping contest', 'gold medal', 'pineapple buns'],
      ['Olivia', 'Auntie Rose', '50m freestyle swim', 'silver medal', 'vanilla ice cream'],
      ['Emma', 'Uncle Tom', 'badminton match', 'bronze medal', 'apple pie'],
      ['Mia', 'Grandma', '200m running race', 'gold medal', 'hot cocoa'],
      ['Kate', 'Auntie Linda', 'table tennis game', 'silver medal', 'fruit salad'],
      ['Ruby', 'Uncle David', 'hurdles race', 'bronze medal', 'cheese toast'],
      ['Ella', 'Grandpa', 'cycling race', 'gold medal', 'lemon tea'],
      ['Anna', 'Auntie Sally', 'ball throwing event', 'silver medal', 'banana cake'],
      ['Iris', 'Uncle Ben', 'three-legged race', 'gold medal', 'steamed dumplings'],
      ['Lucy', 'Grandma', '4x100m relay', 'bronze medal', 'blueberry muffins']
    ];
    letters.forEach(([writer, to, event, medal, treat]) => {
      const passage = `Dear ${to},\nYesterday was our School Sports Day! I joined the ${event}. At first I felt a bit nervous, but my classmates cheered loudly for me. I tried my best and won the ${medal}! After the competition, my parents treated me to ${treat}.\n\nLove,\n${writer}`;
      sets.push([
        {
          passage, q: `1. Which event did ${writer} join on Sports Day? (Answer in a complete sentence)`, type: 'en-long',
          sample: `${writer} joined the ${event}.`,
          rules: { must: [event.split(' ')[0].toLowerCase()], forbid: [], properNouns: [writer] },
          explain: `文中寫明 I joined the ${event}.`
        },
        {
          passage, q: `2. What medal did ${writer} win? (Answer in a complete sentence)`, type: 'en-long',
          sample: `${writer} won the ${medal}.`,
          rules: { must: [medal.toLowerCase()], forbid: [] },
          explain: `文中寫明 won the ${medal}.`
        },
        {
          passage, q: `3. What treat did ${writer}'s parents buy after the competition? (Answer in a complete sentence)`, type: 'en-long',
          sample: `Her parents treated her to ${treat}.`,
          rules: { must: [treat.split(' ').slice(-1)[0].toLowerCase()], forbid: [] },
          explain: `最後一句寫道 my parents treated me to ${treat}.`
        }
      ]);
    });

    return sets; // 15 × 6 = 90 completely unique HK P3 English long-answer passages!
  }

  global.P3_EN_90D = {
    grammar: buildGrammarBank(),
    readingSets: buildReadingSets90(),
    spelling: SPELLING_270,
    longSets: buildLongSets90()
  };
})(window);
