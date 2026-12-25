import type { JLPTLevel, TokenRole } from '../types/curriculum';

export interface SentenceBlock {
  id: string;
  text: string;
  reading: string;
  gloss: string;
  role: TokenRole;
}

export interface SentenceChallenge {
  id: string;
  level: JLPTLevel;
  promptEn: string;
  hint: string;
  targetJp: string;
  targetReading: string;
  targetRomaji: string;
  blocks: SentenceBlock[]; // ordered correctly; UI shuffles them!
  distractors?: SentenceBlock[];
  grammarNote: string;
}

export const SENTENCE_CHALLENGES: SentenceChallenge[] = [
  // N5
  {
    id: 'sb-n5-1',
    level: 'N5',
    promptEn: 'I eat bread in the morning.',
    hint: 'Pattern: [Time] [Topic は] [Object を] [Verb at the end]',
    targetJp: '朝、私はパンを食べます。',
    targetReading: 'あさ、わたしは パンを たべます。',
    targetRomaji: 'Asa, watashi wa pan o tabemasu.',
    blocks: [
      { id: 'b1', text: '朝、', reading: 'あさ', gloss: 'morning', role: 'time' },
      { id: 'b2', text: '私は', reading: 'わたしは', gloss: 'I (topic)', role: 'topic' },
      { id: 'b3', text: 'パンを', reading: 'ぱんを', gloss: 'bread (obj)', role: 'object' },
      { id: 'b4', text: '食べます', reading: 'たべます', gloss: 'eat', role: 'verb' },
    ],
    distractors: [
      { id: 'd1', text: 'パンに', reading: 'ぱんに', gloss: 'at bread', role: 'target' },
    ],
    grammarNote: 'In Japanese, the action verb ALWAYS goes last — and を marks the object being eaten!',
  },
  {
    id: 'sb-n5-2',
    level: 'N5',
    promptEn: 'I read a book at the library.',
    hint: 'Active action location takes で (not に!).',
    targetJp: '図書館で本を読みます。',
    targetReading: 'としょかんで ほんを よみます。',
    targetRomaji: 'Toshokan de hon o yomimasu.',
    blocks: [
      { id: 'b1', text: '図書館で', reading: 'としょかんで', gloss: 'at library', role: 'location' },
      { id: 'b2', text: '本を', reading: 'ほんを', gloss: 'book (obj)', role: 'object' },
      { id: 'b3', text: '読みます', reading: 'よみます', gloss: 'read', role: 'verb' },
    ],
    distractors: [
      { id: 'd1', text: '図書館に', reading: 'としょかんに', gloss: 'to library', role: 'target' },
    ],
    grammarNote: 'Use で for the stage where an action happens (図書館で読む). Use に for static existence or arrival.',
  },
  {
    id: 'sb-n5-3',
    level: 'N5',
    promptEn: 'I will go to Japan tomorrow.',
    hint: 'Put relative time first, destination + へ/に next, verb last.',
    targetJp: '明日日本へ行きます。',
    targetReading: 'あした にほんへ いきます。',
    targetRomaji: 'Ashita Nihon e ikimasu.',
    blocks: [
      { id: 'b1', text: '明日', reading: 'あした', gloss: 'tomorrow', role: 'time' },
      { id: 'b2', text: '日本へ', reading: 'にほんへ', gloss: 'to Japan', role: 'target' },
      { id: 'b3', text: '行きます', reading: 'いきます', gloss: 'will go', role: 'verb' },
    ],
    distractors: [
      { id: 'd1', text: '明日 に', reading: 'あしたに', gloss: 'wrong に', role: 'grammar' },
    ],
    grammarNote: 'Never add に after relative time words like 今日 (today), 明日 (tomorrow), or 毎日 (every day).',
  },
  {
    id: 'sb-n5-4',
    level: 'N5',
    promptEn: 'There is a small cat in the garden.',
    hint: 'Existence of animals uses が + います.',
    targetJp: '庭に小さい猫がいます。',
    targetReading: 'にわに ちいさい ねこが います。',
    targetRomaji: 'Niwa ni chiisai neko ga imasu.',
    blocks: [
      { id: 'b1', text: '庭に', reading: 'にわに', gloss: 'in garden', role: 'location' },
      { id: 'b2', text: '小さい', reading: 'ちいさい', gloss: 'small', role: 'modifier' },
      { id: 'b3', text: '猫が', reading: 'ねこが', gloss: 'cat (subj)', role: 'subject' },
      { id: 'b4', text: 'います', reading: 'います', gloss: 'exists (living)', role: 'verb' },
    ],
    distractors: [
      { id: 'd1', text: 'あります', reading: 'あります', gloss: 'exists (non-living)', role: 'verb' },
    ],
    grammarNote: 'Living creatures (people, pets) always take います; objects and plants take あります.',
  },
  // N4
  {
    id: 'sb-n4-1',
    level: 'N4',
    promptEn: 'I have climbed Mt. Fuji before.',
    hint: 'Use た-form + ことが + あります for past life experiences.',
    targetJp: '富士山に登ったことがあります。',
    targetReading: 'ふじさんに のぼったことが あります。',
    targetRomaji: 'Fujisan ni nobotta koto ga arimasu.',
    blocks: [
      { id: 'b1', text: '富士山に', reading: 'ふじさんに', gloss: 'Mt. Fuji', role: 'target' },
      { id: 'b2', text: '登った', reading: 'のぼった', gloss: 'climbed (ta)', role: 'verb' },
      { id: 'b3', text: 'ことが', reading: 'ことが', gloss: 'event (subj)', role: 'grammar' },
      { id: 'b4', text: 'あります', reading: 'あります', gloss: 'have', role: 'grammar' },
    ],
    distractors: [
      { id: 'd1', text: '登る', reading: 'のぼる', gloss: 'climb (dict.)', role: 'verb' },
    ],
    grammarNote: 'Remember: experience grammar always requires the plain past た-form right before ことがあります.',
  },
  {
    id: 'sb-n4-2',
    level: 'N4',
    promptEn: 'I will contact you when I arrive at the station.',
    hint: 'Sequential conditional: [Destination に] [た-form + ら] [Action].',
    targetJp: '駅に着いたら連絡します。',
    targetReading: 'えきに ついたら れんらくします。',
    targetRomaji: 'Eki ni tsuitara renraku shimasu.',
    blocks: [
      { id: 'b1', text: '駅に', reading: 'えきに', gloss: 'at station', role: 'target' },
      { id: 'b2', text: '着いたら', reading: 'ついたら', gloss: 'when arrived', role: 'connector' },
      { id: 'b3', text: '連絡します', reading: 'れんらくします', gloss: 'will contact', role: 'verb' },
    ],
    grammarNote: '〜たら expresses a clear sequence: first arrive at the station, THEN immediately contact.',
  },
  // N3
  {
    id: 'sb-n3-1',
    level: 'N3',
    promptEn: 'Thanks to my teacher, I was able to pass.',
    hint: 'Use の + おかげで to credit a positive cause.',
    targetJp: '先生のおかげで合格できました。',
    targetReading: 'せんせいの おかげで ごうかくできました。',
    targetRomaji: 'Sensei no okage de gōkaku dekimashita.',
    blocks: [
      { id: 'b1', text: '先生の', reading: 'せんせいの', gloss: 'teacher’s', role: 'modifier' },
      { id: 'b2', text: 'おかげで', reading: 'おかげで', gloss: 'thanks to', role: 'connector' },
      { id: 'b3', text: '合格できました', reading: 'ごうかくできました', gloss: 'could pass', role: 'verb' },
    ],
    distractors: [
      { id: 'd1', text: 'せいで', reading: 'せいで', gloss: 'blame / fault', role: 'connector' },
    ],
    grammarNote: 'おかげで expresses gratitude for a positive result; せいで blames a negative result!',
  },
  // N2
  {
    id: 'sb-n2-1',
    level: 'N2',
    promptEn: 'Despite the bad weather, it was held as scheduled.',
    hint: 'Formal concession: [Noun] + にもかかわらず + [Result].',
    targetJp: '悪天候にもかかわらず予定通り開催されました。',
    targetReading: 'あくてんこうに もかかわらず よていどおり かいさいされました。',
    targetRomaji: 'Akutenkō ni mo kakawarazu yotei-dōri kaisai saremashita.',
    blocks: [
      { id: 'b1', text: '悪天候', reading: 'あくてんこう', gloss: 'bad weather', role: 'modifier' },
      { id: 'b2', text: 'にもかかわらず', reading: 'にもかかわらず', gloss: 'despite (formal)', role: 'connector' },
      { id: 'b3', text: '予定通り', reading: 'よていどおり', gloss: 'as scheduled', role: 'modifier' },
      { id: 'b4', text: '開催されました', reading: 'かいさいされました', gloss: 'was held', role: 'verb' },
    ],
    grammarNote: 'にもかかわらず is a high-frequency JLPT N2 formal equivalent of のに ("in spite of").',
  },
  // N1
  {
    id: 'sb-n1-1',
    level: 'N1',
    promptEn: 'Today’s result is nothing other than steady effort.',
    hint: 'Emphatic assertion ends with にほかならない.',
    targetJp: '今日の成果は地道な努力にほかならない。',
    targetReading: 'きょうの せいかは じみちな どりょくに ほかならない。',
    targetRomaji: 'Kyō no seika wa jimichi na doryoku ni hoka naranai.',
    blocks: [
      { id: 'b1', text: '今日の成果は', reading: 'きょうのせいかは', gloss: 'today’s result', role: 'topic' },
      { id: 'b2', text: '地道な努力', reading: 'じみちなどりょく', gloss: 'steady effort', role: 'subject' },
      { id: 'b3', text: 'にほかならない', reading: 'にほかならない', gloss: 'is nothing but', role: 'grammar' },
    ],
    grammarNote: '〜にほかならない emphasizes that one single factor is the true essence/cause.',
  },
];

export interface SovExample {
  id: string;
  en: { subj: string; verb: string; obj: string };
  jp: { subj: string; obj: string; verb: string; particles: [string, string]; reading: string };
}

export const SOV_EXAMPLES: SovExample[] = [
  {
    id: 'ex1',
    en: { subj: 'I', verb: 'eat', obj: 'apples' },
    jp: { subj: '私', obj: 'りんご', verb: '食べます', particles: ['は', 'を'], reading: 'わたしは りんごを たべます' },
  },
  {
    id: 'ex2',
    en: { subj: 'She', verb: 'drinks', obj: 'green tea' },
    jp: { subj: '彼女', obj: 'お茶', verb: '飲みます', particles: ['は', 'を'], reading: 'かのじょは おちゃを のみます' },
  },
  {
    id: 'ex3',
    en: { subj: 'Students', verb: 'study', obj: 'Japanese' },
    jp: { subj: '学生', obj: '日本語', verb: '勉強します', particles: ['は', 'を'], reading: 'がくせいは にほんごを べんきょうします' },
  },
];

export const WRITING_SYSTEM_GUIDE = [
  {
    script: 'Hiragana',
    jp: 'ひらがな',
    sample: 'あ・い・う・食べます',
    color: '#C84B31',
    role: 'Native words, particles & grammar endings',
    when: 'Learn FIRST (3–7 days). Every Japanese sentence relies on it!',
  },
  {
    script: 'Katakana',
    jp: 'カタカナ',
    sample: 'ア・イ・ウ・コーヒー',
    color: '#2E4F82',
    role: 'Loanwords, foreign names, sound effects & emphasis',
    when: 'Learn SECOND (3–7 days). Same exact sounds as Hiragana!',
  },
  {
    script: 'Kanji',
    jp: '漢字',
    sample: '日・本・語・学',
    color: '#2E6F5E',
    role: 'Core meaning blocks (nouns, verb/adj stems)',
    when: 'Build steadily N5 → N1 using radicals & visual stories.',
  },
];

export interface KanjiFusionChallenge {
  id: string;
  parts: [string, string];
  partLabels: [string, string];
  result: string;
  meaning: string;
  reading: string;
  options: string[];
  answerIndex: number;
  story: string;
}

export const KANJI_FUSION_CHALLENGES: KanjiFusionChallenge[] = [
  { id: 'kf1', parts: ['日', '寺'], partLabels: ['sun', 'temple'], result: '時', meaning: 'time / hour', reading: 'じ / とき', options: ['時 (time)', '明 (bright)', '曜 (weekday)', '朝 (morning)'], answerIndex: 0, story: 'The sun rising past the temple bell announces the hour.' },
  { id: 'kf2', parts: ['目', '儿'], partLabels: ['eye', 'legs'], result: '見', meaning: 'see / look', reading: 'ケン / みる', options: ['休 (rest)', '見 (see)', '立 (stand)', '食 (eat)'], answerIndex: 1, story: 'An eye strolling around on two legs looks at the world.' },
  { id: 'kf3', parts: ['田', '心'], partLabels: ['mind-grid', 'heart'], result: '思', meaning: 'think / feel', reading: 'シ / おもう', options: ['忘 (forget)', '怒 (anger)', '思 (think)', '急 (hurry)'], answerIndex: 2, story: 'Your mind-grid resting over your heart creates deep thought.' },
  { id: 'kf4', parts: ['亻', '言'], partLabels: ['person', 'words'], result: '信', meaning: 'trust / believe', reading: 'シン', options: ['話 (speak)', '記 (record)', '語 (language)', '信 (trust)'], answerIndex: 3, story: 'A person standing firmly behind their words earns trust.' },
  { id: 'kf5', parts: ['重', '力'], partLabels: ['heavy', 'power'], result: '動', meaning: 'move / motion', reading: 'ドウ / うごく', options: ['動 (move)', '運 (carry)', '働 (work)', '使 (use)'], answerIndex: 0, story: 'It takes real power to move something heavy.' },
  { id: 'kf6', parts: ['木', '一'], partLabels: ['tree', 'root notch'], result: '本', meaning: 'book / origin', reading: 'ホン / もと', options: ['林 (woods)', '休 (rest)', '本 (book/origin)', '森 (forest)'], answerIndex: 2, story: 'Marking the base root of a tree shows origin (and books come from wood!).' },
  { id: 'kf7', parts: ['矢', '口'], partLabels: ['arrow', 'mouth'], result: '知', meaning: 'know / wisdom', reading: 'チ / しる', options: ['和 (harmony)', '知 (know)', '味 (taste)', '名 (name)'], answerIndex: 1, story: 'Speaking straight and accurate as an arrow shows true knowledge.' },
  { id: 'kf8', parts: ['言', '吾'], partLabels: ['words', 'I/myself'], result: '語', meaning: 'language / word', reading: 'ゴ / かたる', options: ['読 (read)', '説 (explain)', '語 (language)', '議 (debate)'], answerIndex: 2, story: 'My own spoken words form a language.' },
];
