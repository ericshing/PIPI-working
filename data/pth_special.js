/* 特別任務：普通話韻母拼對（第 3–5 課）＋聲調辨析（全卷 44 詞），無零用錢、可無限重複 */
(function (global) {
  'use strict';

  const TILE_COLORS = {
    // 第 3 課 單韻母
    a:   { bg: '#fef08a', border: '#eab308', text: '#854d0e' },
    o:   { bg: '#fed7aa', border: '#f97316', text: '#9a3412' },
    e:   { bg: '#bbf7d0', border: '#22c55e', text: '#166534' },
    i:   { bg: '#bfdbfe', border: '#3b82f6', text: '#1e40af' },
    u:   { bg: '#e9d5ff', border: '#a855f7', text: '#6b21a8' },
    'ü': { bg: '#fbcfe8', border: '#ec4899', text: '#9d174d' },
    // 第 4 課 複韻母（對應溫習紙螢光筆顏色）
    ai:  { bg: '#fef08a', border: '#eab308', text: '#854d0e' },
    ei:  { bg: '#fbcfe8', border: '#ec4899', text: '#9d174d' },
    ao:  { bg: '#a5f3fc', border: '#06b6d4', text: '#155e75' },
    ou:  { bg: '#fed7aa', border: '#f97316', text: '#9a3412' },
    // 第 5 課 複韻母（對應溫習紙螢光筆顏色）
    an:  { bg: '#fef08a', border: '#eab308', text: '#854d0e' },
    en:  { bg: '#bbf7d0', border: '#22c55e', text: '#166534' },
    ang: { bg: '#fed7aa', border: '#f97316', text: '#9a3412' },
    eng: { bg: '#99f6e4', border: '#14b8a6', text: '#115e59' },
    ong: { bg: '#f5d0fe', border: '#d946ef', text: '#86198f' }
  };

  const TONE_DEFS = [
    { id: '1', mark: 'ˉ', label: '第一聲', short: '1聲 ˉ', example: 'ā', bg: '#dbeafe', border: '#3b82f6', text: '#1e40af' },
    { id: '2', mark: 'ˊ', label: '第二聲', short: '2聲 ˊ', example: 'á', bg: '#dcfce7', border: '#22c55e', text: '#166534' },
    { id: '3', mark: 'ˇ', label: '第三聲', short: '3聲 ˇ', example: 'ǎ', bg: '#fef3c7', border: '#f59e0b', text: '#92400e' },
    { id: '4', mark: 'ˋ', label: '第四聲', short: '4聲 ˋ', example: 'à', bg: '#fce7f3', border: '#ec4899', text: '#9d174d' },
    { id: '0', mark: '·', label: '輕聲',   short: '輕聲 ·', example: 'a', bg: '#f3e8ff', border: '#a855f7', text: '#6b21a8' }
  ];

  const TONE_MAP = {
    a: ['a', 'ā', 'á', 'ǎ', 'à'],
    o: ['o', 'ō', 'ó', 'ǒ', 'ò'],
    e: ['e', 'ē', 'é', 'ě', 'è'],
    i: ['i', 'ī', 'í', 'ǐ', 'ì'],
    u: ['u', 'ū', 'ú', 'ǔ', 'ù'],
    'ü': ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ']
  };

  const CHAR_TO_PLAIN_TONE = {};
  Object.entries(TONE_MAP).forEach(([base, arr]) => {
    arr.forEach((ch, idx) => {
      if (idx > 0) CHAR_TO_PLAIN_TONE[ch] = { base, tone: String(idx) };
    });
  });

  function detectTone(syllable) {
    for (const ch of String(syllable || '')) {
      if (CHAR_TO_PLAIN_TONE[ch]) return CHAR_TO_PLAIN_TONE[ch].tone;
    }
    return '0';
  }

  function stripTone(syllable) {
    let out = '';
    for (const ch of String(syllable || '')) {
      out += CHAR_TO_PLAIN_TONE[ch] ? CHAR_TO_PLAIN_TONE[ch].base : ch;
    }
    return out;
  }

  function applyTone(plainSyl, toneId) {
    const s = String(plainSyl || '');
    const t = Number(toneId);
    if (!t || t < 1 || t > 4) return s;
    // 標準漢語拼音標調規則：a > o > e；i/u 並列標在後（iu 標 u、ui 標 i）
    if (s.includes('a')) return s.replace('a', TONE_MAP.a[t]);
    if (s.includes('o')) return s.replace('o', TONE_MAP.o[t]);
    if (s.includes('e')) return s.replace('e', TONE_MAP.e[t]);
    if (s.includes('iu')) return s.replace('iu', 'i' + TONE_MAP.u[t]);
    if (s.includes('ui')) return s.replace('ui', 'u' + TONE_MAP.i[t]);
    if (s.includes('i')) return s.replace('i', TONE_MAP.i[t]);
    if (s.includes('u')) return s.replace('u', TONE_MAP.u[t]);
    if (s.includes('ü')) return s.replace('ü', TONE_MAP['ü'][t]);
    return s;
  }

  const SECTIONS = [
    {
      id: 'sec3',
      badge: '第 3 課',
      title: '3. 複習單韻母：a  o  e  i  u  ü',
      shortTitle: '3️⃣ 單韻母 (a o e i u ü)',
      desc: '把正確的單韻母（a / o / e / i / u / ü）拖放到空位中，拼出完整普通話拼音！',
      finals: ['a', 'o', 'e', 'i', 'u', 'ü'],
      words: [
        { id: 's3_1', word: '伯父', speak: '伯父', fullPinyin: 'bó fù', parts: [{ ch: '伯', pre: 'b', ans: 'o', full: 'bó' }, { ch: '父', pre: 'f', ans: 'u', full: 'fù' }] },
        { id: 's3_2', word: '長大', speak: '长大', fullPinyin: 'zhǎng dà', parts: [{ ch: '長', shown: 'zhǎng' }, { ch: '大', pre: 'd', ans: 'a', full: 'dà' }] },
        { id: 's3_3', word: '幾乎', speak: '几乎', fullPinyin: 'jī hū', parts: [{ ch: '幾', pre: 'j', ans: 'i', full: 'jī' }, { ch: '乎', pre: 'h', ans: 'u', full: 'hū' }] },
        { id: 's3_4', word: '辦法', speak: '办法', fullPinyin: 'bàn fǎ', parts: [{ ch: '辦', shown: 'bàn' }, { ch: '法', pre: 'f', ans: 'a', full: 'fǎ' }] },
        { id: 's3_5', word: '可是', speak: '可是', fullPinyin: 'kě shì', parts: [{ ch: '可', pre: 'k', ans: 'e', full: 'kě' }, { ch: '是', pre: 'sh', ans: 'i', full: 'shì' }] },
        { id: 's3_6', word: '巴黎', speak: '巴黎', fullPinyin: 'bā lí', parts: [{ ch: '巴', pre: 'b', ans: 'a', full: 'bā' }, { ch: '黎', pre: 'l', ans: 'i', full: 'lí' }] },
        { id: 's3_7', word: '了不起', speak: '了不起', fullPinyin: 'liǎo bu qǐ', parts: [{ ch: '了', shown: 'liǎo' }, { ch: '不', pre: 'b', ans: 'u', full: 'bu' }, { ch: '起', pre: 'q', ans: 'i', full: 'qǐ' }] },
        { id: 's3_8', word: '拼圖', speak: '拼图', fullPinyin: 'pīn tú', parts: [{ ch: '拼', shown: 'pīn' }, { ch: '圖', pre: 't', ans: 'u', full: 'tú' }] },
        { id: 's3_9', word: '盡力', speak: '尽力', fullPinyin: 'jìn lì', parts: [{ ch: '盡', shown: 'jìn' }, { ch: '力', pre: 'l', ans: 'i', full: 'lì' }] },
        { id: 's3_10', word: '小路', speak: '小路', fullPinyin: 'xiǎo lù', parts: [{ ch: '小', shown: 'xiǎo' }, { ch: '路', pre: 'l', ans: 'u', full: 'lù' }] }
      ]
    },
    {
      id: 'sec4',
      badge: '第 4 課',
      title: '4. 複習複韻母：ai  ei  ao  ou',
      shortTitle: '4️⃣ 複韻母 (ai ei ao ou)',
      desc: '把正確的複韻母（ai / ei / ao / ou）拖放到空位中，完成 12 個詞語拼對！',
      finals: ['ai', 'ei', 'ao', 'ou'],
      words: [
        { id: 's4_1', word: '都', speak: '都', fullPinyin: 'dōu', parts: [{ ch: '都', pre: 'd', ans: 'ou', full: 'dōu' }] },
        { id: 's4_2', word: '背景', speak: '背景', fullPinyin: 'bèi jǐng', parts: [{ ch: '背', pre: 'b', ans: 'ei', full: 'bèi' }, { ch: '景', shown: 'jǐng' }] },
        { id: 's4_3', word: '再見', speak: '再见', fullPinyin: 'zài jiàn', parts: [{ ch: '再', pre: 'z', ans: 'ai', full: 'zài' }, { ch: '見', shown: 'jiàn' }] },
        { id: 's4_4', word: '長跑', speak: '长跑', fullPinyin: 'cháng pǎo', parts: [{ ch: '長', shown: 'cháng' }, { ch: '跑', pre: 'p', ans: 'ao', full: 'pǎo' }] },
        { id: 's4_5', word: '在', speak: '在', fullPinyin: 'zài', parts: [{ ch: '在', pre: 'z', ans: 'ai', full: 'zài' }] },
        { id: 's4_6', word: '美食', speak: '美食', fullPinyin: 'měi shí', parts: [{ ch: '美', pre: 'm', ans: 'ei', full: 'měi' }, { ch: '食', shown: 'shí' }] },
        { id: 's4_7', word: '將來', speak: '将来', fullPinyin: 'jiāng lái', parts: [{ ch: '將', shown: 'jiāng' }, { ch: '來', pre: 'l', ans: 'ai', full: 'lái' }] },
        { id: 's4_8', word: '放學後', speak: '放学后', fullPinyin: 'fàng xué hòu', parts: [{ ch: '放', shown: 'fàng' }, { ch: '學', shown: 'xué' }, { ch: '後', pre: 'h', ans: 'ou', full: 'hòu' }] },
        { id: 's4_9', word: '拖累', speak: '拖累', fullPinyin: 'tuō lěi', parts: [{ ch: '拖', shown: 'tuō' }, { ch: '累', pre: 'l', ans: 'ei', full: 'lěi' }] },
        { id: 's4_10', word: '分類', speak: '分类', fullPinyin: 'fēn lèi', parts: [{ ch: '分', shown: 'fēn' }, { ch: '類', pre: 'l', ans: 'ei', full: 'lèi' }] },
        { id: 's4_11', word: '拼好', speak: '拼好', fullPinyin: 'pīn hǎo', parts: [{ ch: '拼', shown: 'pīn' }, { ch: '好', pre: 'h', ans: 'ao', full: 'hǎo' }] },
        { id: 's4_12', word: '轉告', speak: '转告', fullPinyin: 'zhuǎn gào', parts: [{ ch: '轉', shown: 'zhuǎn' }, { ch: '告', pre: 'g', ans: 'ao', full: 'gào' }] }
      ]
    },
    {
      id: 'sec5',
      badge: '第 5 課',
      title: '5. 複韻母：an  en  ang  eng  ong',
      shortTitle: '5️⃣ 鼻韻母 (an en ang eng ong)',
      desc: '把正確的前後鼻音韻母（an / en / ang / eng / ong）拖放到空位中，完成 12 個詞語拼對！',
      finals: ['an', 'en', 'ang', 'eng', 'ong'],
      words: [
        { id: 's5_1', word: '工作', speak: '工作', fullPinyin: 'gōng zuò', parts: [{ ch: '工', pre: 'g', ans: 'ong', full: 'gōng' }, { ch: '作', shown: 'zuò' }] },
        { id: 's5_2', word: '恐怕', speak: '恐怕', fullPinyin: 'kǒng pà', parts: [{ ch: '恐', pre: 'k', ans: 'ong', full: 'kǒng' }, { ch: '怕', shown: 'pà' }] },
        { id: 's5_3', word: '怎麼辦', speak: '怎么办', fullPinyin: 'zěn me bàn', parts: [{ ch: '怎', pre: 'z', ans: 'en', full: 'zěn' }, { ch: '麼', shown: 'me' }, { ch: '辦', pre: 'b', ans: 'an', full: 'bàn' }] },
        { id: 's5_4', word: '分類', speak: '分类', fullPinyin: 'fēn lèi', parts: [{ ch: '分', pre: 'f', ans: 'en', full: 'fēn' }, { ch: '類', shown: 'lèi' }] },
        { id: 's5_5', word: '放學', speak: '放学', fullPinyin: 'fàng xué', parts: [{ ch: '放', pre: 'f', ans: 'ang', full: 'fàng' }, { ch: '學', shown: 'xué' }] },
        { id: 's5_6', word: '成功', speak: '成功', fullPinyin: 'chéng gōng', parts: [{ ch: '成', pre: 'ch', ans: 'eng', full: 'chéng' }, { ch: '功', pre: 'g', ans: 'ong', full: 'gōng' }] },
        { id: 's5_7', word: '爭光', speak: '争光', fullPinyin: 'zhēng guāng', parts: [{ ch: '爭', pre: 'zh', ans: 'eng', full: 'zhēng' }, { ch: '光', pre: 'gu', ans: 'ang', full: 'guāng' }] },
        { id: 's5_8', word: '參加', speak: '参加', fullPinyin: 'cān jiā', parts: [{ ch: '參', pre: 'c', ans: 'an', full: 'cān' }, { ch: '加', shown: 'jiā' }] },
        { id: 's5_9', word: '按照', speak: '按照', fullPinyin: 'àn zhào', parts: [{ ch: '按', pre: '', ans: 'an', full: 'àn' }, { ch: '照', shown: 'zhào' }] },
        { id: 's5_10', word: '天空', speak: '天空', fullPinyin: 'tiān kōng', parts: [{ ch: '天', pre: 'ti', ans: 'an', full: 'tiān' }, { ch: '空', pre: 'k', ans: 'ong', full: 'kōng' }] },
        { id: 's5_11', word: '跳繩', speak: '跳绳', fullPinyin: 'tiào shéng', parts: [{ ch: '跳', shown: 'tiào' }, { ch: '繩', pre: 'sh', ans: 'eng', full: 'shéng' }] },
        { id: 's5_12', word: '房子', speak: '房子', fullPinyin: 'fáng zi', parts: [{ ch: '房', pre: 'f', ans: 'ang', full: 'fáng' }, { ch: '子', shown: 'zi' }] }
      ]
    }
  ];

  // 第 2 節（卷頭聲母表下方重點 10 詞）
  const SECTION2_WORDS = [
    { id: 's2_1', word: '大家', speak: '大家', fullPinyin: 'dà jiā', badge: '重點詞', parts: [{ ch: '大', full: 'dà' }, { ch: '家', full: 'jiā' }] },
    { id: 's2_2', word: '缺人', speak: '缺人', fullPinyin: 'quē rén', badge: '重點詞', parts: [{ ch: '缺', full: 'quē' }, { ch: '人', full: 'rén' }] },
    { id: 's2_3', word: '冠軍', speak: '冠军', fullPinyin: 'guàn jūn', badge: '重點詞', parts: [{ ch: '冠', full: 'guàn' }, { ch: '軍', full: 'jūn' }] },
    { id: 's2_4', word: '當然', speak: '当然', fullPinyin: 'dāng rán', badge: '重點詞', parts: [{ ch: '當', full: 'dāng' }, { ch: '然', full: 'rán' }] },
    { id: 's2_5', word: '蘋果', speak: '苹果', fullPinyin: 'píng guǒ', badge: '重點詞', parts: [{ ch: '蘋', full: 'píng' }, { ch: '果', full: 'guǒ' }] },
    { id: 's2_6', word: '不錯', speak: '不错', fullPinyin: 'bú cuò', badge: '重點詞', parts: [{ ch: '不', full: 'bú' }, { ch: '錯', full: 'cuò' }] },
    { id: 's2_7', word: '信心', speak: '信心', fullPinyin: 'xìn xīn', badge: '重點詞', parts: [{ ch: '信', full: 'xìn' }, { ch: '心', full: 'xīn' }] },
    { id: 's2_8', word: '相似', speak: '相似', fullPinyin: 'xiāng sì', badge: '重點詞', parts: [{ ch: '相', full: 'xiāng' }, { ch: '似', full: 'sì' }] },
    { id: 's2_9', word: '訓練', speak: '训练', fullPinyin: 'xùn liàn', badge: '重點詞', parts: [{ ch: '訓', full: 'xùn' }, { ch: '練', full: 'liàn' }] },
    { id: 's2_10', word: '葡萄', speak: '葡萄', fullPinyin: 'pú tao', badge: '重點詞', parts: [{ ch: '葡', full: 'pú' }, { ch: '萄', full: 'tao' }] }
  ];

  // 將任何詞語轉為「聲調辨析」題目格式（每個音節都有 plain 無調拼音與 tone 答案 '1'/'2'/'3'/'4'/'0'）
  function toToneWord(w, badge) {
    return {
      id: `t_${w.id}`,
      word: w.word,
      speak: w.speak || w.word,
      fullPinyin: w.fullPinyin,
      _secBadge: badge || w.badge || '',
      toneParts: w.parts.map(p => {
        const full = p.full || p.shown || '';
        return {
          ch: p.ch,
          full,
          plain: stripTone(full),
          ansTone: detectTone(full)
        };
      })
    };
  }

  const TONE_BANK_SEC2 = SECTION2_WORDS.map(w => toToneWord(w, '第 1–2 課'));
  // 合併第 3–5 課去重（例如「分類」在第 4、5 課都出現，保留 1 次）
  const seenWords345 = new Set();
  const TONE_BANK_345 = [];
  SECTIONS.forEach(sec => {
    sec.words.forEach(w => {
      if (seenWords345.has(w.word)) return;
      seenWords345.add(w.word);
      TONE_BANK_345.push(toToneWord(w, sec.badge));
    });
  });
  const TONE_BANK_ALL = [...TONE_BANK_SEC2, ...TONE_BANK_345];

  global.P3_PTH_SPECIAL = {
    TILE_COLORS,
    TONE_DEFS,
    SECTIONS,
    TONE_BANK_SEC2,
    TONE_BANK_345,
    TONE_BANK_ALL,
    applyTone,
    stripTone,
    detectTone
  };
})(window);
