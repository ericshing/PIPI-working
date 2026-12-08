/* 特別專區：英文 Ch.6 快餐飲品情境默書填充（小二簡易閱讀程度・仿校內默書卷，共 22 篇 × 10 空位 = 220 題，無零用錢・可無限重複） */
(function (global) {
  'use strict';

  const VOCAB_12 = [
    { id: 'pizza',         phrase: 'a slice of pizza',         zh: '一片薄餅',     emoji: '🍕', container: 'a slice of',  hint: 'triangle bread with hot cheese & tomato' },
    { id: 'chicken_wings', phrase: 'a box of chicken wings',   zh: '一盒雞翼',     emoji: '🍗', container: 'a box of',    hint: 'fried meat wings in a box (plural: wings)' },
    { id: 'french_fries',  phrase: 'a packet of french fries', zh: '一包薯條',     emoji: '🍟', container: 'a packet of', hint: 'long hot fried potato sticks (plural: fries)' },
    { id: 'potato_chips',  phrase: 'a packet of potato chips', zh: '一包薯片',     emoji: '🥔', container: 'a packet of', hint: 'thin round cold crunchy slices (plural: chips)' },
    { id: 'corn',          phrase: 'a bowl of corn',           zh: '一碗粟米',     emoji: '🌽', container: 'a bowl of',   hint: 'sweet yellow seeds in a bowl' },
    { id: 'hamburger',     phrase: 'a hamburger',              zh: '一個漢堡包',   emoji: '🍔', container: 'a',           hint: 'round bread with meat & lettuce' },
    { id: 'hot_dog',       phrase: 'a hot dog',                zh: '一隻熱狗',     emoji: '🌭', container: 'a',           hint: 'long soft bread with a sausage' },
    { id: 'apple_pie',     phrase: 'an apple pie',             zh: '一個蘋果批',   emoji: '🥧', container: 'an',          hint: 'warm sweet fruit dessert with apples (use "an"!)' },
    { id: 'lemon_tea',     phrase: 'a cup of lemon tea',       zh: '一杯檸檬茶',   emoji: '🍋', container: 'a cup of',    hint: 'tea with sour yellow slices in a cup' },
    { id: 'hot_chocolate', phrase: 'a cup of hot chocolate',   zh: '一杯熱朱古力', emoji: '☕', container: 'a cup of',    hint: 'warm sweet brown cocoa drink in a cup' },
    { id: 'water',         phrase: 'a bottle of water',        zh: '一支水',       emoji: '💧', container: 'a bottle of', hint: 'clear healthy drink with no sugar in a bottle' },
    { id: 'cola',          phrase: 'a can of cola',            zh: '一罐可樂',     emoji: '🥫', container: 'a can of',    hint: 'cold dark fizzy drink in a metal tin' }
  ];

  // 共 22 篇小二簡易英文短文（短句、常見字，每篇 3 段 × 10 個空位，0 洩題、同篇不重複）
  const PASSAGES = [
    {
      id: 'en_sp_01',
      title: '1. Lunch at the Fast Food Shop',
      subtitle: '在快餐店吃午餐',
      paragraphs: [
        'Today is Saturday. My family goes to a fast food shop for lunch. Dad eats {{1}}. It is round bread with meat and green lettuce inside. My brother eats {{2}}. It is long soft bread with a warm pink sausage inside.',
        'Mum buys {{3}} for us to share. There are six yummy fried wings in the box. I like {{4}} best. They are long, hot yellow potato sticks. Grandma eats {{5}} with a spoon. The sweet yellow seeds are warm and soft.',
        'We are thirsty now. Dad drinks {{6}} from a plastic bottle. It is clear and has no sugar. My brother opens {{7}}. It is a cold dark bubbly drink in a metal tin. Mum drinks {{8}} with two yellow sour slices in her cup. I drink {{9}}, a warm sweet brown cocoa drink, and eat {{10}} with sweet apples inside.'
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
      title: '2. A Picnic in the Park',
      subtitle: '公園快樂野餐',
      paragraphs: [
        'It is a sunny Sunday. Mum, Dad and I go to the park. First, I eat {{1}}. It is a triangle piece of hot bread with cheese and tomato on top. Dad eats {{2}} with a meat patty inside two round buns.',
        'My sister opens {{3}}. They are thin, round and cold crunchy potato slices in a snack bag. I like hot snacks, so I eat {{4}}. They are long hot fried potato sticks. Uncle Ben brings {{5}}. The tasty brown wings are inside a paper box.',
        'We run on the grass and feel thirsty. I drink {{6}}. It is clear, healthy and comes in a plastic bottle. My sister drinks {{7}} with fresh yellow sour fruit in her cup. Dad opens {{8}}, a cold fizzy brown drink in a tin. At last, we eat {{9}} with warm sweet apples inside, and share {{10}} from a small yellow bowl.'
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
      title: '3. My Birthday Party',
      subtitle: '我的生日派對',
      paragraphs: [
        'Today is my birthday! My good friends come to my home. On the table, there is {{1}} for each child. It is a hot triangle with melted cheese. Leo eats {{2}}. It has a yummy sausage inside a long soft bun.',
        'Mum puts {{3}} in the middle of the table. We all take the crispy wings out of the box. Kitty opens {{4}}. The thin round potato slices are cold and salty. Sam eats {{5}} with a spoon. The yellow seeds are very sweet.',
        'After singing the birthday song, we want drinks. Tim opens {{6}}, a cold dark bubbly drink from a metal tin. Amy drinks {{7}} because it is warm, sweet brown cocoa in a cup. Grandma drinks {{8}} with sour yellow fruit slices. Grandpa drinks {{9}} from a clear plastic bottle. For dessert, we share {{10}} filled with warm sweet apples.'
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
      title: '4. Hungry After School',
      subtitle: '放學後肚餓了',
      paragraphs: [
        'School is over! Tom and I play football and feel very hungry. We go to a shop near school. Tom buys {{1}}. It has beef and cheese inside a round bun. I buy {{2}}. It is a hot triangle with red tomato sauce and cheese.',
        'Next, we share {{3}}. We dip the long hot fried potato sticks in tomato sauce. Tom also eats {{4}} from a small bowl. The warm yellow seeds taste good. I buy {{5}} for my sister. She loves thin round crunchy potato slices in a bag.',
        'I am very thirsty after football. I drink {{6}} because clear plain drink in a bottle is healthy. Tom drinks {{7}} with yellow sour slices in his cup. Mum comes to meet us. She drinks {{8}}, a warm brown cocoa drink. She also buys {{9}} (long bread with a sausage) and {{10}} (warm sweet dessert with apples).'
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
      title: '5. A Rainy Day',
      subtitle: '下雨天的下午茶',
      paragraphs: [
        'It is raining outside on Friday. Mum and I sit inside a warm shop. I am cold, so I drink {{1}}. It is a hot sweet brown cocoa drink in a cup. Mum drinks {{2}}. It is hot tea with yellow sour fruit slices.',
        'We want some warm food too. Mum eats {{3}} with a spoon. The sweet yellow seeds are hot in the bowl. I eat {{4}}. It is crispy outside and has hot sweet apples inside. We also share {{5}} — six yummy fried wings in a box.',
        'Soon Dad comes with his umbrella. He eats {{6}} (a round bun with meat and lettuce) and {{7}} (long hot fried potato sticks). He buys {{8}} because he likes clear healthy drink in a bottle. Before we go home, Dad buys {{9}} (a long bun with a sausage) and {{10}} (a hot triangle with cheese) for Grandma.'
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
      title: '6. Going to the Cinema',
      subtitle: '和爺爺去看電影',
      paragraphs: [
        'On Friday night, Grandpa takes me to watch a funny cartoon film. Before the film starts, I buy {{1}}. I love thin round crunchy potato slices in a bag. Grandpa buys {{2}}. It is a long soft bun with a warm sausage inside.',
        'Earlier, we had dinner at a fast food shop. Grandpa ate {{3}} with a small spoon. The yellow seeds were sweet and warm in the bowl. I ate {{4}} with melted cheese on a triangle crust. We also shared {{5}} from a small box of crispy wings.',
        'At dinner, I drank {{6}} from a cold metal tin. It was dark brown and bubbly. Grandpa drank {{7}} from a plastic bottle because it has no sugar. After the film, it is cool outside. We drink {{8}} (hot brown cocoa in a cup) and share {{9}} (warm crispy apple dessert). Mum waits at home with {{10}} with fresh lemon slices.'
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
      title: '7. School Sports Day',
      subtitle: '學校運動日',
      paragraphs: [
        'Today is our School Sports Day! I run very fast in my race. After the race, Mum gives me {{1}}. The clear cool drink in the plastic bottle is very healthy. My friend Eric opens {{2}}. He likes the cold bubbly dark drink in a tin.',
        'At twelve o\'clock, we sit down for lunch. I eat {{3}}. It is a big round bun with a beef patty and cheese. Eric eats {{4}} — a warm sausage in a long bread roll. Maya shares {{5}} with us. The thin round potato slices are salty and cold.',
        'In the afternoon, Dad brings {{6}}, a box full of crispy wings, and {{7}} of hot long fried potato sticks. My little sister eats {{8}} carefully from her bowl of sweet yellow seeds. To say "Well done!", Mum gives me {{9}} (a warm sweet apple dessert) and {{10}} (a warm cup of sweet brown cocoa).'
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
      title: '8. A Fun Day at Ocean Park',
      subtitle: '海洋公園開心遊',
      paragraphs: [
        'On Sunday, my family goes to Ocean Park to see the pandas. At lunchtime, we are very hungry. My sister eats {{1}}. It is a hot triangle with lots of cheese. I eat {{2}}. It has meat and tomato between two round buns.',
        'Dad buys {{3}} for us. The long golden fried potato sticks are still hot! Mum wants a light dish, so she eats {{4}}. The warm sweet yellow seeds come in a small bowl. We also share {{5}}. We finish all the yummy wings in the box.',
        'It is a hot day. Mum drinks {{6}} with ice and yellow sour slices in her cup. Dad drinks {{7}} from a plastic bottle with clear plain drink. My sister drinks {{8}} from a cold metal tin of fizzy brown soda. Before going home, we eat {{9}} (warm sweet apple dessert) and buy {{10}} (thin cold crunchy potato slices in a bag) for the bus.'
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
      title: '9. Visiting Cousin Tim',
      subtitle: '探望表哥 Tim',
      paragraphs: [
        'On Saturday morning, I go to my cousin Tim\'s home. Auntie Amy buys fast food for our lunch. Tim eats {{1}}. He loves a warm sausage in a long soft bun. I eat {{2}}. It is a hot triangle with melted cheese and ham.',
        'Auntie Amy puts {{3}} on the table. We take the fried wings from the box. She gives Tim {{4}} because he likes long hot fried potato sticks. Auntie Amy eats {{5}} with a spoon. She likes sweet yellow seeds in a bowl.',
        'After lunch, we play games and open {{6}}. The thin round potato slices are cold and crunchy. When we are thirsty, Auntie Amy gives me {{7}} with yellow sour slices in a cup. Tim drinks {{8}}, a cold fizzy brown drink from a tin. Later, she makes me {{9}} (warm sweet cocoa in a cup) to eat with {{10}} (warm crispy apple dessert).'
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
      title: '10. A Trip to the Beach',
      subtitle: '海灘家庭樂',
      paragraphs: [
        'On Sunday, my family goes to the beach by bus. Before we play in the sand, we eat lunch. Dad eats {{1}}. It is a round bun with a beef patty inside. Mum eats {{2}}. It is a hot triangle with cheese and tomato.',
        'My brother buys {{3}} (long hot fried potato sticks in a paper bag) and {{4}} (crispy fried wings in a box). Grandma likes soft food, so she eats {{5}}. The sweet yellow seeds are warm in her bowl.',
        'After walking by the sea, we sit down to rest. Grandma drinks {{6}} from a plastic bottle of clear plain drink. Dad drinks {{7}} with fresh yellow lemon slices in his cup. My brother drinks {{8}} from a cold metal tin of dark fizzy soda. At teatime, Mum buys {{9}} (warm crispy apple dessert) and {{10}} (warm brown cocoa in a cup).'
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
      title: '11. Our Class Christmas Party',
      subtitle: '課室聖誕聯歡會',
      paragraphs: [
        'Hooray! Today is our Christmas party at school. Everyone brings yummy food. Peter brings {{1}}. It is a long soft bun with a sausage inside. Mary brings {{2}}. It is a triangle piece of hot cheesy bread.',
        'Kevin puts {{3}} on the desk. Everyone loves the crispy brown wings in the box. Chloe brings {{4}}. She opens the bag of thin round cold potato slices. Miss Chan brings {{5}} so we can eat sweet yellow seeds from a bowl.',
        'Now it is time for drinks! David drinks {{6}} with tea and yellow sour slices in a cup. Ben opens {{7}}, a cold dark fizzy drink in a tin. Lily drinks {{8}} from a plastic bottle because it is clear and healthy. At the end, Miss Chan gives us {{9}} (warm sweet apple dessert) and {{10}} (hot brown cocoa in a cup).'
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
      title: '12. At the Shopping Mall',
      subtitle: '逛商場吃午餐',
      paragraphs: [
        'Mum buys me new white school shoes at the shopping mall. Then we eat lunch there. I order {{1}}. It is a round bun with beef and lettuce. I also order {{2}} because I love long hot yellow potato sticks.',
        'Mum buys {{3}}. There are six hot fried wings inside the box. She also eats {{4}} with a spoon. The sweet yellow seeds are warm in the small bowl. Next to us, a boy eats {{5}} with cheese on a triangle crust.',
        'For drinks, Mum has {{6}} with yellow sour slices in her cup. I drink {{7}} from a plastic bottle because clear plain drink is good for me. After lunch, I drink {{8}} (hot sweet brown cocoa) and eat {{9}} (warm crispy apple dessert). Mum also buys {{10}} (thin cold crunchy potato slices in a bag) for Dad.'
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
      title: '13. Dinner with Grandma',
      subtitle: '和嫲嫲吃外賣晚餐',
      paragraphs: [
        'Tonight Mum comes home late, so Grandma buys fast food for dinner. Grandma buys {{1}} for me. It is round bread with a juicy beef patty inside. For my little sister, she buys {{2}}. It is a long soft bun with a sausage.',
        'Grandma puts {{3}} on the table so we can share the yummy wings from the box. She also buys {{4}} (long hot fried potato sticks in a paper bag) and {{5}} (sweet yellow seeds in a bowl).',
        'We sit down and drink together. Grandma drinks {{6}} with yellow sour fruit slices in her cup. I open {{7}} to drink clear plain liquid from a plastic bottle. Uncle Sam opens {{8}}, a cold fizzy dark drink in a tin. After dinner, Grandma gives us {{9}} (warm crispy apple dessert) and {{10}} (hot sweet brown cocoa in a cup).'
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
      title: '14. After Swimming Class',
      subtitle: '游泳課後的點心',
      paragraphs: [
        'Every Wednesday, I go to my swimming class. After swimming, I am always very hungry! Dad buys me {{1}}. It is a hot triangle with cheese and ham. Dad eats {{2}}. It has a warm sausage inside a long soft bun.',
        'Dad also buys {{3}} for me. I love eating the long hot fried potato sticks with red sauce. My sister eats {{4}} with a spoon. The sweet yellow seeds are in a warm bowl. We also share {{5}}, taking the fried wings out of the box.',
        'I am thirsty, so I drink {{6}} from a plastic bottle of clear plain drink. Then I feel a bit cold, so I drink {{7}}, a warm sweet brown cocoa drink in a cup. Dad drinks {{8}} with yellow lemon slices in his cup. I eat {{9}} (warm apple dessert), and my sister eats {{10}} (thin cold crunchy potato slices in a bag).'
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
      title: '15. Our School Trip',
      subtitle: '學校參觀日午休',
      paragraphs: [
        'Today my class goes to the museum. At one o\'clock, we eat lunch at a fast food shop. My best friend Ryan eats {{1}}. It is a round bun with a beef patty and lettuce. I eat {{2}}. It has a tasty sausage in a long bread roll.',
        'We share {{3}}. The crispy brown wings come in a small box. Ryan also eats {{4}}. They are long hot fried potato sticks in a paper bag. Our friend Grace eats {{5}}. She likes sweet yellow seeds in a bowl.',
        'Next, we buy our drinks. Grace drinks {{6}} from a plastic bottle because clear plain drink is healthy. Ryan opens {{7}}, a cold fizzy brown drink from a metal tin. I drink {{8}} with yellow sour fruit slices in my cup. Before we get on the school bus, we eat {{9}} (warm apple dessert) and buy {{10}} (thin cold potato slices in a bag).'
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
      title: '16. Riding Bikes with Dad',
      subtitle: '和爸爸踏單車',
      paragraphs: [
        'On Saturday morning, Dad and I ride our bikes in the park. We stop at a small food shop to rest. First, I drink {{1}}. The clear cool drink in the plastic bottle is great! Dad opens {{2}}. It is a cold bubbly dark drink in a tin.',
        'We sit under a big tree for lunch. Dad eats {{3}}. It is a hot triangle with melted cheese. I eat {{4}}. It is a round soft bun with beef inside. We also open {{5}} and eat the thin round cold potato slices.',
        'Mum comes to see us with hot food! She gives me {{6}} (long hot fried potato sticks in a paper bag) and {{7}} (sweet yellow seeds in a small bowl). She also brings {{8}} full of crispy wings in a box. Mum drinks {{9}} (tea with yellow sour slices in a cup), and I eat {{10}} (warm sweet apple dessert).'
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
      title: '17. Watching TV at Home',
      subtitle: '在家睇波吃小食',
      paragraphs: [
        'Tonight there is a big football game on TV! Dad makes yummy snacks for us. First, we each get {{1}}. It is a hot triangle with cheese and tomato. My brother eats {{2}}. It has a warm sausage inside a long bun.',
        'Mum brings {{3}} to the sofa. There are crispy fried wings inside the box. Dad opens {{4}} so we can eat thin round crunchy potato slices while we watch. I eat {{5}} with a spoon. The sweet yellow seeds are warm in the bowl.',
        'At break time, we have drinks. Dad opens {{6}}, a cold dark fizzy drink in a metal tin. Mum drinks {{7}} with yellow sour slices in her cup. I drink {{8}} (hot sweet brown cocoa in a cup) and keep {{9}} (clear healthy drink in a bottle) on the table. When our team wins, we eat {{10}} with warm sweet apples inside!'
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
      subtitle: '幫爸爸洗車有獎賞',
      paragraphs: [
        'On Sunday morning, my sister and I help Dad wash his car. The car is very clean now! Dad takes us to a fast food shop. I order {{1}}. It is a round bun with beef and cheese. My sister orders {{2}} because she loves long hot fried potato sticks.',
        'Dad eats {{3}}. It is a soft long bun with a warm sausage inside. He buys {{4}} so we can all share the fried wings from the box. Mum calls Dad and asks for {{5}} — sweet warm yellow seeds in a bowl.',
        'For drinks, Dad buys {{6}} (tea with yellow sour slices in a cup) for Mum. He drinks {{7}} (clear plain drink in a plastic bottle). My sister drinks {{8}}, a cold fizzy brown drink from a tin. I drink {{9}}, a warm cup of sweet brown cocoa. Dad also buys {{10}} (warm sweet apple dessert) to thank us!'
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
      title: '19. A Happy Day at the Theme Park',
      subtitle: '主題樂園快樂午餐',
      paragraphs: [
        'During the holiday, my family goes to a big theme park. After riding the train, we go to a restaurant for lunch. I eat {{1}}. It is a hot triangle with melted cheese. Dad eats {{2}}. It has beef and lettuce in a round bun.',
        'My cousin wants finger food. Auntie buys {{3}} (long hot fried potato sticks in a paper bag) and {{4}} (crispy fried wings in a box). Auntie eats {{5}} with a spoon. She likes sweet yellow seeds in a small bowl.',
        'Walking in the park makes us thirsty. Dad drinks {{6}} from a plastic bottle with clear sugar-free drink. My cousin drinks {{7}}, a cold bubbly brown soda in a metal tin. Auntie drinks {{8}} with fresh yellow sour slices in her cup. At night, it is cool, so we enjoy {{9}} (warm sweet cocoa in a cup) and {{10}} (warm sweet apple dessert).'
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
      title: '20. Tea Time After Piano Lesson',
      subtitle: '鋼琴課後的下午茶',
      paragraphs: [
        'Every Thursday at four o\'clock, I finish my piano class. Mum takes me to a small shop for tea time. Today I do well, so I pick {{1}}. It is a warm crispy dessert with sweet apples inside. I also drink {{2}}, a warm sweet brown cocoa drink in a cup.',
        'Mum is hungry too. She eats {{3}} (a long soft bun with a sausage) and {{4}} (sweet yellow seeds in a small bowl). We also share {{5}}. The long hot fried potato sticks are crispy and nice.',
        'Mum drinks {{6}} because she likes tea with yellow sour slices in a cup. Before we go home, Mum puts {{7}} (clear plain drink in a plastic bottle) into my school bag. She also buys {{8}} (thin cold crunchy potato slices in a bag), {{9}} (six fried wings in a box) and {{10}} (a hot cheesy triangle) for Dad.'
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
      title: '21. Fun Night at the Camp',
      subtitle: '開心宿營派對夜',
      paragraphs: [
        'My class goes to a holiday camp for two days! On the first night, we have a big party dinner. Every child gets {{1}}, a round bun with meat and cheese, and {{2}}, a hot triangle with cheese and tomato.',
        'Our teacher puts {{3}} on our table. We are happy to see the fried wings in the box! Our friend opens {{4}}. Everyone takes some thin round cold potato slices from the bag. Next to it is {{5}} full of sweet warm yellow seeds.',
        'After singing songs, we get drinks and dessert. I drink {{6}} because I love hot sweet brown cocoa at night. Jason opens {{7}}, a cold fizzy brown drink in a tin. Sarah drinks {{8}} from a plastic bottle with clear plain drink. Our teacher drinks {{9}} with yellow lemon slices, and we all eat {{10}} with warm sweet apples inside!'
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
      title: '22. A Happy Holiday Meal',
      subtitle: '考完試去慶祝！',
      paragraphs: [
        'Our school tests are all finished! Dad takes Mum, my sister and me to a fast food shop. I am very happy and order {{1}} — a big round bun with beef and cheese. I also order {{2}}, a paper bag of long hot fried potato sticks.',
        'My sister orders {{3}} (a soft long bun with a warm sausage) and {{4}} (sweet yellow seeds in a small bowl). Mum orders {{5}} with melted cheese on a triangle crust. She also buys {{6}} so we can share the yummy wings in the box.',
        'We say "Cheers!" with our drinks. Mum drinks {{7}} with yellow sour slices in her cup. Dad drinks {{8}} from a plastic bottle of clear healthy drink. My sister drinks {{9}} from a cold metal tin of dark bubbly soda. At last, we drink {{10}} — warm sweet brown cocoa in a cup — and smile!'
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
