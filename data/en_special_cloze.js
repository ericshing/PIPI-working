/* 特別專區：英文 Ch.6 快餐飲品情境默書填充（仿校內 P.3 默書卷格式，共 22 篇 × 10 空位 = 220 題，無零用錢・可無限重複） */
(function (global) {
  'use strict';

  const VOCAB_12 = [
    { id: 'pizza',         phrase: 'a slice of pizza',         zh: '一片薄餅',     emoji: '🍕', container: 'a slice of',  hint: 'triangular, melted cheese & tomato sauce' },
    { id: 'chicken_wings', phrase: 'a box of chicken wings',   zh: '一盒雞翼',     emoji: '🍗', container: 'a box of',    hint: 'crispy meat wings in a box (plural: wings)' },
    { id: 'french_fries',  phrase: 'a packet of french fries', zh: '一包薯條',     emoji: '🍟', container: 'a packet of', hint: 'long hot fried potato sticks (plural: fries)' },
    { id: 'potato_chips',  phrase: 'a packet of potato chips', zh: '一包薯片',     emoji: '🥔', container: 'a packet of', hint: 'thin round crunchy slices in a bag (plural: chips)' },
    { id: 'corn',          phrase: 'a bowl of corn',           zh: '一碗粟米',     emoji: '🌽', container: 'a bowl of',   hint: 'sweet yellow kernels in a bowl' },
    { id: 'hamburger',     phrase: 'a hamburger',              zh: '一個漢堡包',   emoji: '🍔', container: 'a',           hint: 'round bun with beef patty & lettuce' },
    { id: 'hot_dog',       phrase: 'a hot dog',                zh: '一隻熱狗',     emoji: '🌭', container: 'a',           hint: 'long soft bun with a sausage inside' },
    { id: 'apple_pie',     phrase: 'an apple pie',             zh: '一個蘋果批',   emoji: '🥧', container: 'an',          hint: 'crispy warm pastry with sweet apple filling (use "an"!)' },
    { id: 'lemon_tea',     phrase: 'a cup of lemon tea',       zh: '一杯檸檬茶',   emoji: '🍋', container: 'a cup of',    hint: 'tea with sour yellow lemon slices in a cup' },
    { id: 'hot_chocolate', phrase: 'a cup of hot chocolate',   zh: '一杯熱朱古力', emoji: '☕', container: 'a cup of',    hint: 'warm sweet brown cocoa drink in a cup' },
    { id: 'water',         phrase: 'a bottle of water',        zh: '一支水',       emoji: '💧', container: 'a bottle of', hint: 'clear healthy plain drink in a bottle' },
    { id: 'cola',          phrase: 'a can of cola',            zh: '一罐可樂',     emoji: '🥫', container: 'a can of',    hint: 'cold dark fizzy soft drink in a metal can' }
  ];

  // 共 22 篇完整 3 段式默書填空（每篇 10 個空位 {{1}}..{{10}}，每空位對應 VOCAB_12 其中一項，同篇絕不重複）
  const PASSAGES = [
    {
      id: 'en_sp_01',
      title: '1. Lunch at the Fast Food Shop',
      subtitle: '在快餐店吃午餐',
      paragraphs: [
        'On Saturday afternoon, my family goes to a bright fast food shop near our flat. First, my dad orders {{1}}. It is a round bread bun with a juicy beef patty and green lettuce inside. Beside him, my little brother chooses {{2}}. It is a long soft roll with a warm sausage and red ketchup in the middle.',
        'Next, Mum wants something crispy to share at the table. She buys {{3}}, which are six golden fried wings packed in a paper box. She also picks {{4}} for me because I love eating long, hot potato sticks dipped in tomato sauce. For something healthy and sweet, Grandma eats {{5}} with a small plastic spoon. The warm yellow kernels taste great!',
        'After the main meal, everyone feels thirsty. Dad drinks {{6}} because it is clear, healthy and has no sugar at all. My brother opens {{7}} and hears the cold, dark brown fizzy drink pop inside the metal tin. Mum enjoys {{8}} with two fresh yellow citrus slices in it. Finally, I finish my meal with {{9}}, a warm brown cocoa drink, and {{10}}, a crispy baked dessert filled with sweet cooked apples.'
      ],
      answers: [
        'a hamburger',
        'a hot dog',
        'a box of chicken wings',
        'a packet of french fries',
        'a bowl of corn',
        'a bottle of water',
        'a can of cola',
        'a cup of lemon tea',
        'a cup of hot chocolate',
        'an apple pie'
      ]
    },
    {
      id: 'en_sp_02',
      title: '2. Sunny Picnic at Victoria Park',
      subtitle: '維多利亞公園野餐日',
      paragraphs: [
        'Today is a sunny Sunday, so my parents take me to Victoria Park for a picnic. Mum spreads a big mat on the grass and takes out {{1}} from the picnic basket. It is triangular and topped with melted yellow cheese and red tomato sauce. Dad eats {{2}} with a thick beef patty and cheese between two round buns.',
        'My sister loves crunchy cold snacks, so she opens {{3}} and shares the thin, round salted slices with us. I prefer hot snacks, so I enjoy {{4}} — those long, golden potato sticks are my favourite! Uncle Ben also brings {{5}} from the shop; the tasty roasted wings come neatly inside a cardboard box.',
        'Running on the grass makes us very thirsty. I twist open {{6}} to drink some cool, clear plain drink. My sister sips {{7}}, which tastes both sweet and sour with slices of yellow fruit. Dad chills with {{8}}, a cold fizzy brown drink from a red metal tin. For dessert, Mum cuts {{9}} with warm sweet apples inside, and we share {{10}} topped with butter using spoons.'
      ],
      answers: [
        'a slice of pizza',
        'a hamburger',
        'a packet of potato chips',
        'a packet of french fries',
        'a box of chicken wings',
        'a bottle of water',
        'a cup of lemon tea',
        'a can of cola',
        'an apple pie',
        'a bowl of corn'
      ]
    },
    {
      id: 'en_sp_03',
      title: '3. Jonas\'s Birthday Party',
      subtitle: '快樂生日派對',
      paragraphs: [
        'It is my ninth birthday today and five classmates come to my home for a party! On the dining table, there is {{1}} for each child, with hot melted cheese on a triangular piece of baked dough. Next to it, Leo picks up {{2}}, which has a long yummy sausage tucked inside a soft bread roll.',
        'In the middle of the table, Mum places {{3}} — everyone loves grabbing the crispy brown wings out of the box! Nearby, Kitty opens {{4}} and munches on the thin, crunchy potato slices while playing card games. Sam scoops up sweet yellow kernels from {{5}} with a fork.',
        'When we feel thirsty after singing the birthday song, Mum serves drinks. Tim chooses {{6}}, a cold dark fizzy soda in a shiny metal tin. Amy prefers {{7}} because it is warm, rich and tastes like melted cocoa. Grandma drinks {{8}} with fresh sour citrus slices, while Grandpa takes {{9}} to stay healthy with a clear, plain, sugar-free drink in a plastic bottle. At last, we eat {{10}} — the crispy golden pastry has warm sweet apple filling!'
      ],
      answers: [
        'a slice of pizza',
        'a hot dog',
        'a box of chicken wings',
        'a packet of potato chips',
        'a bowl of corn',
        'a can of cola',
        'a cup of hot chocolate',
        'a cup of lemon tea',
        'a bottle of water',
        'an apple pie'
      ]
    },
    {
      id: 'en_sp_04',
      title: '4. Hungry After PE Lesson',
      subtitle: '體育課後的下午茶',
      paragraphs: [
        'After a tiring PE lesson and football practice, Tom and I walk to the fast food restaurant across the street. Tom is starving, so he orders {{1}} with a juicy meat patty and tomato inside a round bun. I am hungry too, so I pick {{2}} with crispy crust and melted cheese shaped like a triangle.',
        'We also order two side dishes to share. First, we get {{3}} because we love dipping the hot, long fried potato sticks in ketchup. Next, Tom gets {{4}}, eating the sweet golden yellow kernels straight from the small bowl. Before we leave, I buy {{5}} to take home for my sister who loves crispy cold potato slices in a foil bag.',
        'After running for an hour, I quickly drink {{6}} because plain clear drink is best after exercise. Tom orders {{7}} and adds sugar to his cup of tea with yellow lemon slices. Because the restaurant is air-conditioned and cool, Mum joins us and orders {{8}}, a steaming sweet cocoa drink. She also buys {{9}} with a warm sausage in a long bun, and {{10}} filled with hot sweet apples for dessert.'
      ],
      answers: [
        'a hamburger',
        'a slice of pizza',
        'a packet of french fries',
        'a bowl of corn',
        'a packet of potato chips',
        'a bottle of water',
        'a cup of lemon tea',
        'a cup of hot chocolate',
        'a hot dog',
        'an apple pie'
      ]
    },
    {
      id: 'en_sp_05',
      title: '5. A Rainy Afternoon in the Café',
      subtitle: '雨天咖啡店暖笠笠',
      paragraphs: [
        'Raindrops tap on the window on Friday afternoon, so Mum and I step into a cosy café to stay dry. To warm up, I immediately order {{1}}. The rich brown cocoa drink smells wonderful in its warm cup. Mum likes tea better, so she orders {{2}} with fresh yellow citrus slices floating on top.',
        'We are a bit hungry after walking in the rain. Mum orders {{3}} for herself — the soft sweet yellow kernels are served steaming hot in a small bowl. I choose {{4}} because I love the crispy warm pastry stuffed with sweet cooked apples. For a savoury bite, we share {{5}}, picking up the juicy fried wings from the cardboard box.',
        'Half an hour later, Dad arrives from work with his umbrella. He orders {{6}} with a thick beef patty in a round bun and {{7}} so he can munch on hot fried potato sticks. He also buys {{8}} for his long train ride later, preferring a clear, plain healthy drink in a plastic bottle. Before leaving, Dad packs {{9}} (a long roll with a sausage) and {{10}} (a cheesy triangular slice) for Grandpa.'
      ],
      answers: [
        'a cup of hot chocolate',
        'a cup of lemon tea',
        'a bowl of corn',
        'an apple pie',
        'a box of chicken wings',
        'a hamburger',
        'a packet of french fries',
        'a bottle of water',
        'a hot dog',
        'a slice of pizza'
      ]
    },
    {
      id: 'en_sp_06',
      title: '6. Cinema Night with Grandpa',
      subtitle: '和爺爺去看電影',
      paragraphs: [
        'On Friday evening, Grandpa takes me to the cinema to watch a funny cartoon film. Before entering the theatre, we stop at the snack counter. I buy {{1}} because I love eating crispy, thin round potato slices while watching movies. Grandpa buys {{2}} — a long bun holding a warm sausage with yellow mustard.',
        'At the nearby fast food shop, we also buy dinner to eat before the movie starts. Grandpa enjoys {{3}}, eating the sweet warm yellow kernels with a spoon. I happily eat {{4}}, biting into the melted cheese and pineapple on the triangular flatbread. We also share {{5}}, taking turns grabbing the crispy roasted wings from the box.',
        'For drinks, I ask for {{6}}, a cold bubbly brown soda in a metal tin, though Grandpa reminds me not to drink too much sweet soda. Grandpa buys {{7}} because he always carries plain clear drink in a plastic bottle. After the movie, the night breeze is chilly, so we each drink {{8}}, a steaming brown cocoa drink, and share {{9}} with warm apple filling. On the way home, we spot a shop selling {{10}} with fresh lemon slices.'
      ],
      answers: [
        'a packet of potato chips',
        'a hot dog',
        'a bowl of corn',
        'a slice of pizza',
        'a box of chicken wings',
        'a can of cola',
        'a bottle of water',
        'a cup of hot chocolate',
        'an apple pie',
        'a cup of lemon tea'
      ]
    },
    {
      id: 'en_sp_07',
      title: '7. School Sports Day at the Stadium',
      subtitle: '學校陸運會加油站',
      paragraphs: [
        'Today is our annual School Sports Day! After I finish the 100-metre race, my mum hands me {{1}} right away. Drinking plain clear liquid from a plastic bottle cools me down quickly. Next to me, my teammate Eric opens {{2}} and enjoys the icy fizzy dark soda from the tin.',
        'At lunchtime, we sit in the spectator stand and open our lunch bags. Mum prepared {{3}} for me — a big round bun with beef, cheese and lettuce inside. Eric eats {{4}}, which has a tasty grilled sausage inside a soft long roll. Our friend Maya shares {{5}} with us, passing around the foil bag of crunchy salted potato slices.',
        'In the afternoon, Dad visits the nearby shop and brings back {{6}}, a box full of crispy honey-glazed wings, and {{7}} of hot golden potato sticks. My little sister eats {{8}} carefully so she does not drop any sweet yellow kernels from the bowl. To celebrate my bronze medal, Mum treats me to {{9}} (warm crispy apple pastry) and {{10}} (sweet brown cocoa in a cup).'
      ],
      answers: [
        'a bottle of water',
        'a can of cola',
        'a hamburger',
        'a hot dog',
        'a packet of potato chips',
        'a box of chicken wings',
        'a packet of french fries',
        'a bowl of corn',
        'an apple pie',
        'a cup of hot chocolate'
      ]
    },
    {
      id: 'en_sp_08',
      title: '8. A Wonderful Trip to Ocean Park',
      subtitle: '海洋公園一日遊',
      paragraphs: [
        'Last Sunday, my family visited Ocean Park to see the giant pandas and penguins. At noon, we felt very hungry and sat down at an outdoor kiosk. My sister ordered {{1}} because she loves triangular baked dough covered in gooey cheese. I ordered {{2}}, taking a big bite of the round bun with a beef patty inside.',
        'Beside our main dishes, Dad bought {{3}} — the crispy, salty fried potato sticks were still piping hot in the paper packet! Mum wanted something lighter, so she picked {{4}}, enjoying the sweet warm yellow kernels with a little butter. We also shared {{5}}, finishing all the crispy golden wings inside the box in five minutes.',
        'The sun was very bright, so we needed cool drinks. Mum drank {{6}}, a refreshing tea with slices of yellow lemon in a cup. Dad drank {{7}} from a clear plastic bottle to stay hydrated. My sister chose {{8}}, popping open the metal tin of fizzy brown soda. Before riding the cable car, we shared {{9}} filled with sweet baked apples, and Dad packed {{10}} (a bag of crunchy thin potato slices) for the bus ride home.'
      ],
      answers: [
        'a slice of pizza',
        'a hamburger',
        'a packet of french fries',
        'a bowl of corn',
        'a box of chicken wings',
        'a cup of lemon tea',
        'a bottle of water',
        'a can of cola',
        'an apple pie',
        'a packet of potato chips'
      ]
    },
    {
      id: 'en_sp_09',
      title: '9. Visiting Cousin Tim in Sha Tin',
      subtitle: '到沙田探望表哥',
      paragraphs: [
        'On Saturday morning, I go to Sha Tin to visit my cousin Tim. At lunchtime, Auntie Amy orders takeaway fast food for us. Tim immediately picks {{1}}, smiling at the long soft bun with a juicy sausage inside. I choose {{2}} because the melted cheese and ham on the triangular crust smell delicious!',
        'Auntie Amy places {{3}} in the centre of the table so we can all grab crispy garlic wings from the box. She also hands Tim {{4}} because he loves long, hot fried potato sticks. For herself, Auntie Amy scoops sweet yellow kernels from {{5}} while chatting with my mum.',
        'After lunch, we play board games in the living room and open {{6}} — the crunchy, salty round potato slices make a loud crunching sound! When we get thirsty, Auntie Amy pours me {{7}} with fresh lemon slices and hands Tim {{8}}, a cold fizzy brown drink in a tin. Because I prefer something warm in the afternoon, she later makes me {{9}} (sweet hot cocoa in a cup) to go with {{10}} (crispy pastry with warm apple slices inside).'
      ],
      answers: [
        'a hot dog',
        'a slice of pizza',
        'a box of chicken wings',
        'a packet of french fries',
        'a bowl of corn',
        'a packet of potato chips',
        'a cup of lemon tea',
        'a can of cola',
        'a cup of hot chocolate',
        'an apple pie'
      ]
    },
    {
      id: 'en_sp_10',
      title: '10. Sunday Outing to Sai Kung',
      subtitle: '西貢海旁星期日',
      paragraphs: [
        'On Sunday, our family takes a bus to Sai Kung Pier to enjoy the cool sea breeze. Before walking along the waterfront, we grab a quick lunch. Dad buys {{1}} with a grilled beef patty and pickles inside a round bun. Mum buys {{2}} — a hot cheesy triangular slice fresh from the oven.',
        'My brother wants finger food, so he asks for {{3}}, a paper packet of long golden potato sticks, and {{4}}, a box packed with crispy roasted wings. Grandma prefers soft food, so she eats {{5}} with a spoon, saying the sweet yellow kernels are very fresh.',
        'After strolling by the boats, we sit on a bench to rest. Grandma drinks {{6}} from a plastic bottle because plain clear liquid is her favourite. Dad sips {{7}}, stirring the yellow lemon slices inside his cup. My brother drinks {{8}} from a cold metal tin of dark bubbly soda. For a sweet snack before taking the bus home, Mum buys {{9}} (a warm crispy pie with apple filling) and {{10}} (a warm cup of sweet cocoa).'
      ],
      answers: [
        'a hamburger',
        'a slice of pizza',
        'a packet of french fries',
        'a box of chicken wings',
        'a bowl of corn',
        'a bottle of water',
        'a cup of lemon tea',
        'a can of cola',
        'an apple pie',
        'a cup of hot chocolate'
      ]
    },
    {
      id: 'en_sp_11',
      title: '11. Class 3A Christmas Party',
      subtitle: '小三甲班聖誕聯歡會',
      paragraphs: [
        'Hooray! Today is the Class 3A Christmas Party in our classroom. Every student brings food to share on the long table. Peter brings {{1}}, and everyone loves the hot sausage tucked inside a soft long bun. Mary brings {{2}} cut into triangles with melted mozzarella cheese and tomatoes.',
        'Next, Kevin puts {{3}} on the table — the crispy fried wings inside the cardboard box disappear in two minutes! Chloe brings {{4}}, opening the colourful bag of thin crunchy potato slices for her friends. Miss Chan brings {{5}} so students can enjoy healthy sweet yellow kernels in a bowl.',
        'We also have a drink corner near the whiteboard. David pours himself {{6}} with fragrant tea and yellow lemon slices. Ben grabs {{7}} from the ice bucket, enjoying the cold fizzy dark soda from the tin. Lily chooses {{8}} because she only drinks clear plain liquid from a plastic bottle. At the end of the party, Miss Chan surprises us with {{9}} (warm baked apple pastry) and {{10}} (hot sweet cocoa drink) to celebrate winter!'
      ],
      answers: [
        'a hot dog',
        'a slice of pizza',
        'a box of chicken wings',
        'a packet of potato chips',
        'a bowl of corn',
        'a cup of lemon tea',
        'a can of cola',
        'a bottle of water',
        'an apple pie',
        'a cup of hot chocolate'
      ]
    },
    {
      id: 'en_sp_12',
      title: '12. Food Court at the Shopping Mall',
      subtitle: '商場美食廣場午餐',
      paragraphs: [
        'After buying new white school shoes at the shopping mall, Mum and I go up to the food court for lunch. I walk to the burger stall and order {{1}} with beef, lettuce and cheese in a round bun. I also add {{2}} so I can munch on hot, long golden potato sticks on the side.',
        'Mum visits the grill stall and picks {{3}}, which comes with six crispy fried wings in a neat box. She also gets {{4}} because she loves eating sweet steamed yellow kernels from a small bowl. While waiting for our buzzer to ring, we see a boy at the next table eating {{5}} with lots of pepperoni on the triangular crust.',
        'When we sit down, Mum drinks {{6}} — the iced tea with yellow citrus slices is very refreshing. I drink {{7}} from a plastic bottle because I want something clear and healthy. After lunch, Mum buys {{8}} for a winter treat; the warm sweet cocoa drink warms my hands! She also lets me share {{9}} (a hot baked apple pastry) and take {{10}} (a bag of thin crunchy potato slices) home for Dad.'
      ],
      answers: [
        'a hamburger',
        'a packet of french fries',
        'a box of chicken wings',
        'a bowl of corn',
        'a slice of pizza',
        'a cup of lemon tea',
        'a bottle of water',
        'a cup of hot chocolate',
        'an apple pie',
        'a packet of potato chips'
      ]
    },
    {
      id: 'en_sp_13',
      title: '13. Grandma\'s Takeaway Dinner Night',
      subtitle: '嫲嫲的外賣派對夜',
      paragraphs: [
        'Tonight Mum has to work late, so Grandma says we can order fast food takeaway for dinner! First, Grandma orders {{1}} for me — a big round bun with a tender meat patty and tomato. For my little sister, she orders {{2}}, because my sister loves a warm sausage in a soft long roll.',
        'Grandma also orders {{3}} so the whole family can share the crispy baked wings out of the box. Beside that, she adds {{4}} (long fried potato sticks in a paper packet) and {{5}} (sweet golden kernels in a small bowl) so we have vegetables too!',
        'When the delivery arrives, we open our drinks. Grandma drinks {{6}} with two slices of sour yellow fruit in her cup. I twist open {{7}} to drink cool, plain clear liquid. My uncle drops by and opens {{8}}, enjoying the cold dark fizzy soda from the metal tin. For dessert, Grandma serves {{9}} — the hot crispy crust hides sweet cooked apples — alongside {{10}}, a comforting cup of warm brown cocoa.'
      ],
      answers: [
        'a hamburger',
        'a hot dog',
        'a box of chicken wings',
        'a packet of french fries',
        'a bowl of corn',
        'a cup of lemon tea',
        'a bottle of water',
        'a can of cola',
        'an apple pie',
        'a cup of hot chocolate'
      ]
    },
    {
      id: 'en_sp_14',
      title: '14. Hungry After Swimming Class',
      subtitle: '游泳課後的點心時間',
      paragraphs: [
        'Every Wednesday, I have a swimming lesson at the public swimming pool. Swimming always makes me super hungry! Right outside the pool, Dad buys me {{1}} — a warm triangular slice topped with melted cheese and sweet ham. Dad eats {{2}}, enjoying a juicy sausage inside a long soft bun.',
        'Because I swam ten laps, Dad also lets me have {{3}} so I can dip the hot, crispy potato sticks into ketchup. My sister waits for us in the café while eating {{4}}, scooping up the sweet warm yellow kernels with a spoon. On the tray, there is also {{5}} full of crunchy fried wings for us to share.',
        'Swimming makes my throat dry, so I first finish {{6}} — cool plain drink from a plastic bottle feels amazing! Next, to warm up after being in the cold pool, I sip {{7}}, a steaming brown cocoa drink in a cup. Dad relaxes with {{8}} (hot tea with yellow lemon slices) and buys {{9}} (a warm baked pastry with sweet apples) for me. On the walk home, my sister snacks on {{10}} from a crinkly bag of thin potato slices.'
      ],
      answers: [
        'a slice of pizza',
        'a hot dog',
        'a packet of french fries',
        'a bowl of corn',
        'a box of chicken wings',
        'a bottle of water',
        'a cup of hot chocolate',
        'a cup of lemon tea',
        'an apple pie',
        'a packet of potato chips'
      ]
    },
    {
      id: 'en_sp_15',
      title: '15. Science Museum Excursion',
      subtitle: '香港科學館考察午休',
      paragraphs: [
        'Today our Primary 3 class visits the Hong Kong Science Museum in Tsim Sha Tsui. At one o\'clock, we take a lunch break at the nearby fast food café. My best friend Ryan orders {{1}}, happily biting into the beef patty and lettuce inside a round bun. I order {{2}} with a tasty sausage in a long bread roll.',
        'We pool our pocket money to share {{3}} — the crispy roasted wings in the box smell heavenly! Ryan also gets {{4}}, eating the hot golden potato sticks one by one from the paper packet. Our classmate Grace chooses {{5}}, enjoying the sweet bright yellow kernels in a bowl.',
        'Before going back to see the dinosaur robots, we buy drinks. Grace chooses {{6}} because plain clear liquid in a bottle keeps her alert. Ryan pops open {{7}}, sipping the cold fizzy dark soda from the tin. I drink {{8}} with fresh sour lemon slices in my cup. Finally, we spot {{9}} on the dessert menu — a hot flaky pastry filled with sweet apples — and buy {{10}} (crunchy salted potato slices in a bag) for the coach ride back to school.'
      ],
      answers: [
        'a hamburger',
        'a hot dog',
        'a box of chicken wings',
        'a packet of french fries',
        'a bowl of corn',
        'a bottle of water',
        'a can of cola',
        'a cup of lemon tea',
        'an apple pie',
        'a packet of potato chips'
      ]
    },
    {
      id: 'en_sp_16',
      title: '16. Cycling Along Tai Po Waterfront',
      subtitle: '大埔海濱踏單車',
      paragraphs: [
        'On Saturday morning, Dad and I rent two bicycles and cycle along the Tai Po Waterfront track. Halfway through the ride, we stop at a small food kiosk to recharge. I buy {{1}} first because drinking clear plain liquid from a plastic bottle is essential when cycling! Dad opens {{2}}, enjoying a cold fizzy brown drink from a red metal tin.',
        'We sit under a shady tree to eat lunch. Dad has {{3}} — a hot triangular slice with cheese and mushrooms. I eat {{4}}, smiling at the thick meat patty inside the round soft bun. We also share {{5}}, grabbing crispy thin salted potato slices straight from the foil packet.',
        'At the next stall, Mum meets us with warm snacks! She hands me {{6}}, a paper packet of long hot fried potato sticks, and {{7}}, a small bowl of sweet buttered yellow kernels. She also carries {{8}} with crispy honey wings inside the box. Before cycling back, Mum enjoys {{9}} (tea with fresh yellow lemon slices) while I eat {{10}} (warm crispy pastry with sweet apple filling).'
      ],
      answers: [
        'a bottle of water',
        'a can of cola',
        'a slice of pizza',
        'a hamburger',
        'a packet of potato chips',
        'a packet of french fries',
        'a bowl of corn',
        'a box of chicken wings',
        'a cup of lemon tea',
        'an apple pie'
      ]
    },
    {
      id: 'en_sp_17',
      title: '17. Watching the Football Match at Home',
      subtitle: '在家睇波美食夜',
      paragraphs: [
        'Tonight is the exciting football cup final on television! Dad prepares lots of delicious snacks in the living room. First, he serves {{1}} for each of us, cutting the hot cheesy flatbread into neat triangles. He also makes {{2}} for my brother, placing a grilled sausage inside a long bun.',
        'Next, Mum brings out {{3}} from the kitchen — the golden crispy wings sit nicely inside a paper box. Beside the TV remote, Dad opens {{4}} so we can crunch on thin salted potato slices while cheering. For me, Mum warms up {{5}} because I love spooning sweet yellow kernels out of a bowl.',
        'At half-time, everyone gets a drink. Dad cracks open {{6}}, hearing the fizzy dark brown soda hiss inside the tin. Mum makes herself {{7}} with fragrant tea and two lemon slices. I choose {{8}}, a sweet warm cocoa drink in my favourite mug, and keep {{9}} beside me in case I want plain clear drink from a bottle. When our team scores the winning goal, we celebrate by sharing {{10}} filled with warm sweet apples!'
      ],
      answers: [
        'a slice of pizza',
        'a hot dog',
        'a box of chicken wings',
        'a packet of potato chips',
        'a bowl of corn',
        'a can of cola',
        'a cup of lemon tea',
        'a cup of hot chocolate',
        'a bottle of water',
        'an apple pie'
      ]
    },
    {
      id: 'en_sp_18',
      title: '18. Helping Dad Wash the Car',
      subtitle: '幫爸爸洗車的大獎勵',
      paragraphs: [
        'On Sunday morning, my sister and I help Dad wash and polish his car until it shines! To thank us, Dad drives us to our favourite drive-through fast food shop. I order {{1}} with a juicy beef patty and melted cheese in a round bun. My sister orders {{2}} because she loves long, hot fried potato sticks.',
        'Dad orders {{3}} for himself — a warm sausage in a soft long roll topped with tomato sauce. He also buys {{4}} so the three of us can share the tasty crispy wings in the box. Mum phones Dad and asks him to buy {{5}}, saying she wants a warm bowl of sweet yellow kernels.',
        'For drinks, Dad gets {{6}} (iced tea with slices of yellow lemon) for Mum and {{7}} (clear plain drink in a plastic bottle) for himself. My sister asks for {{8}}, a cold fizzy brown drink in a metal tin, while I pick {{9}}, a steaming cup of sweet cocoa. As a special bonus for working so hard, Dad buys {{10}} — warm crispy pastry stuffed with sweet apples!'
      ],
      answers: [
        'a hamburger',
        'a packet of french fries',
        'a hot dog',
        'a box of chicken wings',
        'a bowl of corn',
        'a cup of lemon tea',
        'a bottle of water',
        'a can of cola',
        'a cup of hot chocolate',
        'an apple pie'
      ]
    },
    {
      id: 'en_sp_19',
      title: '19. A Magical Day at Disneyland',
      subtitle: '香港迪士尼樂園美食記',
      paragraphs: [
        'During the school holiday, my family spends a magical day at Hong Kong Disneyland. After riding the roller coaster, we walk into a cheerful restaurant for lunch. I pick {{1}} shaped like a triangle with melted cheese and sweet corn on top. Dad picks {{2}}, biting happily into the beef patty inside a round bun.',
        'My little cousin wants finger snacks, so Auntie orders {{3}} (long hot golden potato sticks in a packet) and {{4}} (crispy fried wings packed in a box). Auntie herself prefers something light and warm, so she enjoys {{5}} with a spoon, loving the sweet yellow kernels.',
        'Walking around the theme park makes everyone thirsty. Dad buys {{6}} from a cart because a clear, sugar-free drink in a plastic bottle is easy to carry. My cousin drinks {{7}} from a cold metal tin of bubbly brown soda. Auntie sips {{8}} with fresh yellow citrus slices in her cup. Before the evening fireworks, the air turns cool, so we warm up with {{9}} (a sweet hot cocoa drink) and {{10}} (a warm crispy pie with apple filling).'
      ],
      answers: [
        'a slice of pizza',
        'a hamburger',
        'a packet of french fries',
        'a box of chicken wings',
        'a bowl of corn',
        'a bottle of water',
        'a can of cola',
        'a cup of lemon tea',
        'a cup of hot chocolate',
        'an apple pie'
      ]
    },
    {
      id: 'en_sp_20',
      title: '20. Afternoon Tea After Piano Class',
      subtitle: '鋼琴課後的快樂下午茶',
      paragraphs: [
        'Every Thursday at four o\'clock, I finish my piano lesson and meet Mum at the corner fast food café. Today my teacher gave me a gold sticker, so Mum lets me pick my afternoon tea! First, I choose {{1}} — a warm crispy baked pastry filled with sweet cooked apples. Alongside it, I order {{2}}, a cosy warm brown cocoa drink in a cup.',
        'Mum is hungry too, so she orders {{3}} (a soft long bun with a warm sausage) and {{4}} (sweet golden kernels served in a small bowl). She also buys {{5}} so we can nibble on hot fried potato sticks while reviewing my piano notes.',
        'For her drink, Mum chooses {{6}} because she loves the sour-sweet taste of tea with lemon slices. Before we head to the supermarket, Mum packs {{7}} (clear plain drink in a plastic bottle) into my school bag for tomorrow. She also buys {{8}} (thin crunchy salted potato slices in a bag), {{9}} (a box of six crispy wings) and {{10}} (a hot triangular slice of cheesy flatbread) for Dad\'s dinner!'
      ],
      answers: [
        'an apple pie',
        'a cup of hot chocolate',
        'a hot dog',
        'a bowl of corn',
        'a packet of french fries',
        'a cup of lemon tea',
        'a bottle of water',
        'a packet of potato chips',
        'a box of chicken wings',
        'a slice of pizza'
      ]
    },
    {
      id: 'en_sp_21',
      title: '21. Fun Evening at the School Camp',
      subtitle: '小三學校宿營歡樂夜',
      paragraphs: [
        'Our Primary 3 class goes to a holiday camp in Sai Kung for two days! On the first evening, the camp kitchen prepares a fun party meal. Each camper gets {{1}}, a juicy beef patty with cheese inside a round bun, plus {{2}}, a warm triangular slice topped with tomato sauce and cheese.',
        'At our group table, the teacher places {{3}} — everyone cheers when they see the crispy fried wings inside the box! Our group leader also passes around {{4}}, so each of us can take a handful of thin crunchy potato slices from the bag. Beside it sits {{5}}, steaming with sweet yellow kernels.',
        'After singing camp songs, we line up for drinks and dessert. I ask for {{6}} because I love warm sweet brown cocoa at night! My buddy Jason takes {{7}}, a cold fizzy brown drink from a metal tin, while Sarah takes {{8}} because she wants healthy plain clear drink from a bottle. Our teacher drinks {{9}} with slices of yellow lemon, and every student gets {{10}} — a golden baked pastry with sweet apples inside!'
      ],
      answers: [
        'a hamburger',
        'a slice of pizza',
        'a box of chicken wings',
        'a packet of potato chips',
        'a bowl of corn',
        'a cup of hot chocolate',
        'a can of cola',
        'a bottle of water',
        'a cup of lemon tea',
        'an apple pie'
      ]
    },
    {
      id: 'en_sp_22',
      title: '22. Celebrating the End of Exams!',
      subtitle: '考完試的大慶祝！',
      paragraphs: [
        'Finally, our school exams are all over! To celebrate our hard work, Dad takes Mum, my sister and me to a big fast food restaurant. I celebrate by ordering {{1}} — a big round bun with a beef patty and cheese — and {{2}}, a paper packet of long, hot crispy potato sticks.',
        'My sister chooses {{3}} (a soft long roll with a grilled sausage) and {{4}} (sweet buttered yellow kernels in a small bowl). Mum orders {{5}} with melted cheese on a triangular crust, plus {{6}} so everyone can grab crispy honey wings from the cardboard box!',
        'We raise our drinks to say "Cheers!" Mum sips {{7}} with fresh lemon slices in her cup. Dad drinks {{8}} from a plastic bottle because plain clear liquid keeps him healthy. My sister enjoys {{9}}, opening a cold tin of dark fizzy soda. At the end of our happy meal, we clink cups of {{10}} — warm sweet brown cocoa — and smile about our coming holiday!'
      ],
      answers: [
        'a hamburger',
        'a packet of french fries',
        'a hot dog',
        'a bowl of corn',
        'a slice of pizza',
        'a box of chicken wings',
        'a cup of lemon tea',
        'a bottle of water',
        'a can of cola',
        'a cup of hot chocolate'
      ]
    }
  ];

  global.P3_EN_SPECIAL_CLOZE = { VOCAB_12, PASSAGES };
})(window);
