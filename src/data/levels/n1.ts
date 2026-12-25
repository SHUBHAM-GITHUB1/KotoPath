import type { LevelPack } from '../../types/curriculum';

const n1: LevelPack = {
  level: 'N1',
  kanji: [
    { id: 'kj-n1-1', char: '凛', level: 'N1', meanings: ['dignified', 'crisp', 'cold'], onyomi: ['リン'], kunyomi: [], strokes: 15, radical: '冫', radicalName: 'Ice (にすい)', components: [{ symbol: '冫', name: 'Ice', meaning: 'crisp chill', role: 'radical' }, { symbol: '稟', name: 'Granary', meaning: 'upright posture', role: 'phonetic' }], mnemonic: 'Bracing like crisp winter ice (冫), yet standing upright and dignified (稟).', strokeTip: 'Two sharp ice ticks on left; cleanly align 亠, 回, 示 on right.', compounds: [{ word: '凛々しい', reading: 'りりしい', romaji: 'ririshii', meaning: 'gallant / dignified', pitch: 3 }, { word: '凛然', reading: 'りんぜん', romaji: 'rinzen', meaning: 'commanding / crisp dignity', pitch: 0 }], exampleSentence: { jp: '冬の朝、凛とした空気に包まれました。', reading: 'ふゆの あさ、りんとした くうきに つつまれました。', romaji: 'Fuyu no asa, rin to shita kūki ni tsutsumaremashita.', en: 'On a winter morning, we were wrapped in crisp, dignified air.' } },
    { id: 'kj-n1-2', char: '繊', level: 'N1', meanings: ['slender', 'delicate', 'fiber'], onyomi: ['セン'], kunyomi: [], strokes: 17, radical: '糸', radicalName: 'Thread', components: [{ symbol: '糸', name: 'Thread', meaning: 'fine filament', role: 'radical' }, { symbol: '韯', name: 'Fine cut', meaning: 'slender', role: 'phonetic' }], mnemonic: 'Silk threads (糸) split into impossibly fine, delicate fibers.', strokeTip: 'Keep 糸 compact; balance tall right spear sweep gracefully.', compounds: [{ word: '繊細', reading: 'せんさい', romaji: 'sensai', meaning: 'delicate / sensitive', pitch: 0 }, { word: '繊維', reading: 'せんい', romaji: 'sen-i', meaning: 'fiber / textile', pitch: 1 }], exampleSentence: { jp: '繊細な筆遣いに圧倒されました。', reading: 'せんさいな ふでづかいに あっとうされました。', romaji: 'Sensai na fudezukai ni attō saremashita.', en: 'I was overwhelmed by the delicate brushwork.' } },
    { id: 'kj-n1-3', char: '貫', level: 'N1', meanings: ['pierce', 'carry through', 'penetrate'], onyomi: ['カン'], kunyomi: ['つらぬ.く'], strokes: 11, radical: '貝', radicalName: 'Shell/money', components: [{ symbol: '毋', name: 'String through', meaning: 'coins threaded', role: 'semantic' }, { symbol: '貝', name: 'Shells', meaning: 'value', role: 'radical' }], mnemonic: 'Threading a strong cord straight through ancient shell coins to unite them.', strokeTip: 'Top pierced box cleanly centered over 貝.', compounds: [{ word: '一貫性', reading: 'いっかんせい', romaji: 'ikkansei', meaning: 'consistency', pitch: 3 }, { word: '貫く', reading: 'つらぬく', romaji: 'tsuranuku', meaning: 'see through to the end', pitch: 3 }], exampleSentence: { jp: '最後まで自分の信念を貫きました。', reading: 'さいごまで じぶんの しんねんを つらぬきました。', romaji: 'Saigo made jibun no shinnen o tsuranukimashita.', en: 'She stayed true to her conviction to the very end.' } },
    { id: 'kj-n1-4', char: '曖', level: 'N1', meanings: ['dark', 'unclear', 'ambiguous'], onyomi: ['アイ'], kunyomi: [], strokes: 17, radical: '日', radicalName: 'Sun', components: [{ symbol: '日', name: 'Sun', meaning: 'light', role: 'radical' }, { symbol: '愛', name: 'Love/clouded', meaning: 'phonetic アイ', role: 'phonetic' }], mnemonic: 'Sunlight (日) veiled softly behind feeling/mist (愛) turns blurred and ambiguous.', strokeTip: 'Small slim 日 on left; crisp symmetrical 愛 on right.', compounds: [{ word: '曖昧', reading: 'あいまい', romaji: 'aimai', meaning: 'vague / ambiguous', pitch: 0 }], exampleSentence: { jp: '曖昧な表現を避けて明確に述べましょう。', reading: 'あいまいな ひょうげんを さけて めいかくに のべましょう。', romaji: 'Aimai na hyōgen o sakete meikaku ni nobemashō.', en: 'Let’s avoid vague expressions and state it clearly.' } },
    { id: 'kj-n1-5', char: '昧', level: 'N1', meanings: ['obscure', 'unfamiliar', 'dark'], onyomi: ['マイ'], kunyomi: [], strokes: 9, radical: '日', radicalName: 'Sun', components: [{ symbol: '日', name: 'Sun', meaning: 'clarity', role: 'radical' }, { symbol: '未', name: 'Not yet', meaning: 'not yet dawned', role: 'phonetic' }], mnemonic: 'Before the sun (日) has yet (未) fully dawned, meaning stays dim and hazy.', strokeTip: 'Slim 日 on left, crisp 未 (short upper bar) on right.', compounds: [{ word: '曖昧', reading: 'あいまい', romaji: 'aimai', meaning: 'ambiguous / vague', pitch: 0 }, { word: '三昧', reading: 'ざんまい', romaji: 'zanmai', meaning: 'absorbed completely in', pitch: 1 }], exampleSentence: { jp: '読書三昧の休日を過ごしました。', reading: 'どくしょざんまいの きゅうじつを すごしました。', romaji: 'Dokusho zanmai no kyūjitsu o sugoshimashita.', en: 'I spent a holiday wholly absorbed in reading.' } },
    { id: 'kj-n1-6', char: '啓', level: 'N1', meanings: ['enlighten', 'open', 'disclose'], onyomi: ['ケイ'], kunyomi: [], strokes: 11, radical: '口', radicalName: 'Mouth', components: [{ symbol: '戸', name: 'Door', meaning: 'gate', role: 'semantic' }, { symbol: '攵', name: 'Tap', meaning: 'knocking', role: 'semantic' }, { symbol: '口', name: 'Mouth', meaning: 'speaking truth', role: 'radical' }], mnemonic: 'Opening a closed door (戸) with enlightening words (口) awakens understanding.', strokeTip: '戸 + 攵 cleanly aligned over centered 口.', compounds: [{ word: '啓発', reading: 'けいはつ', romaji: 'keihatsu', meaning: 'enlightenment / awareness', pitch: 0 }, { word: '拝啓', reading: 'はいけい', romaji: 'haikei', meaning: 'Dear Sir/Madam (formal letter)', pitch: 0 }], exampleSentence: { jp: '環境保護の啓発活動に参加しました。', reading: 'かんきょうほごの けいはつかつどうに さんかしました。', romaji: 'Kankyō hogo no keihatsu katsudō ni sanka shimashita.', en: 'I joined an awareness campaign for environmental protection.' } },
    { id: 'kj-n1-7', char: '培', level: 'N1', meanings: ['cultivate', 'foster'], onyomi: ['バイ'], kunyomi: ['つちか.う'], strokes: 11, radical: '土', radicalName: 'Earth', components: [{ symbol: '土', name: 'Soil', meaning: 'garden bed', role: 'radical' }, { symbol: '咅', name: 'Stand/mouth', meaning: 'phonetic バイ', role: 'phonetic' }], mnemonic: 'Tending rich earth (土) patiently cultivates mastery over years.', strokeTip: 'Compact left 土, balanced 立 over 口 on right.', compounds: [{ word: '培う', reading: 'つちかう', romaji: 'tsuchikau', meaning: 'to cultivate / foster', pitch: 3 }, { word: '栽培', reading: 'さいばい', romaji: 'saibai', meaning: 'cultivation / growing', pitch: 0 }], exampleSentence: { jp: '長年の経験で培った判断力です。', reading: 'ながねんの けいけんで つちかった はんだんりょくです。', romaji: 'Naganen no keiken de tsuchikatta handanryoku desu.', en: 'It is judgment cultivated through years of experience.' } },
    { id: 'kj-n1-8', char: '倫', level: 'N1', meanings: ['ethics', 'morals', 'order'], onyomi: ['リン'], kunyomi: [], strokes: 10, radical: '亻', radicalName: 'Person', components: [{ symbol: '亻', name: 'Person', meaning: 'human conduct', role: 'radical' }, { symbol: '侖', name: 'Order', meaning: 'shared harmony', role: 'phonetic' }], mnemonic: 'Human beings (亻) upholding ordered principles (侖) form ethics.', strokeTip: 'Slim 亻 left; roof 人 over 一 + 冊 right.', compounds: [{ word: '倫理', reading: 'りんり', romaji: 'rinri', meaning: 'ethics / morality', pitch: 1 }, { word: '倫理観', reading: 'りんりかん', romaji: 'rinrikan', meaning: 'sense of ethics', pitch: 3 }], exampleSentence: { jp: 'AI開発における倫理的課題が議論されています。', reading: 'エーアイかいはつにおける りんりてき かだいが ぎろんされています。', romaji: 'AI kaihatsu ni okeru rinriteki kadai ga giron sarete imasu.', en: 'Ethical challenges in AI development are being debated.' } },
    { id: 'kj-n1-9', char: '挑', level: 'N1', meanings: ['challenge', 'contend'], onyomi: ['チョウ'], kunyomi: ['いど.む'], strokes: 9, radical: '扌', radicalName: 'Hand', components: [{ symbol: '扌', name: 'Hand', meaning: 'reaching out', role: 'radical' }, { symbol: '兆', name: 'Omen/trillion', meaning: 'sparking test', role: 'phonetic' }], mnemonic: 'Reaching out with a bold hand (扌) toward a daring sign (兆) means accepting the challenge.', strokeTip: 'Slim 扌 on left, symmetrical flared strokes of 兆 on right.', compounds: [{ word: '挑戦', reading: 'ちょうせん', romaji: 'chōsen', meaning: 'challenge', pitch: 0 }, { word: '挑む', reading: 'いどむ', romaji: 'idomu', meaning: 'to take on / challenge', pitch: 2 }], exampleSentence: { jp: '難解な課題にも果敢に挑みます。', reading: 'なんかいな かだいにも かかんに いどみます。', romaji: 'Nankai na kadai ni mo kakan ni idomimasu.', en: 'We boldly take on even difficult challenges.' } },
    { id: 'kj-n1-10', char: '網', level: 'N1', meanings: ['net', 'network'], onyomi: ['モウ'], kunyomi: ['あみ'], strokes: 14, radical: '糸', radicalName: 'Thread', components: [{ symbol: '糸', name: 'Thread', meaning: 'woven cord', role: 'radical' }, { symbol: '罔', name: 'Mesh', meaning: 'lattice', role: 'phonetic' }], mnemonic: 'Threads (糸) woven tightly into a lattice (罔) catch every detail in a network.', strokeTip: 'Compact 糸 left; tall outer frame of 罔 filled cleanly top-down.', compounds: [{ word: '網羅', reading: 'もうら', romaji: 'mōra', meaning: 'comprehensive coverage', pitch: 1 }, { word: '通信網', reading: 'つうしんもう', romaji: 'tsūshinmō', meaning: 'communications network', pitch: 3 }], exampleSentence: { jp: 'N5からN1までの核心を網羅した教材です。', reading: 'エヌごから エヌいちまでの かくしんを もうらした きょうざいです。', romaji: 'N5 kara N1 made no kakushin o mōra shita kyōzai desu.', en: 'It is a curriculum comprehensively covering the core from N5 to N1.' } },
  ],
  vocab: [
    { id: 'vb-n1-1', word: '網羅', reading: 'もうら', romaji: 'mōra', meaning: 'comprehensive coverage', level: 'N1', pos: 'noun', category: 'Academic', pitch: 1, register: 'written', example: { jp: '主要論点を漏れなく網羅しています。', reading: 'しゅようろんてんを もれなく もうらしています。', romaji: 'Shuyō ronten o morenaku mōra shite imasu.', en: 'It covers all major points without omission.' } },
    { id: 'vb-n1-2', word: '一貫性', reading: 'いっかんせい', romaji: 'ikkansei', meaning: 'consistency, coherence', level: 'N1', pos: 'noun', category: 'Rhetoric', pitch: 3, register: 'formal', example: { jp: '主張に一貫性が欠けています。', reading: 'しゅちょうに いっかんせいが かけています。', romaji: 'Shuchō ni ikkansei ga kakete imasu.', en: 'The argument lacks consistency.' } },
    { id: 'vb-n1-3', word: '曖昧', reading: 'あいまい', romaji: 'aimai', meaning: 'ambiguous, vague', level: 'N1', pos: 'na-adj', category: 'Rhetoric', pitch: 0, register: 'neutral', example: { jp: '曖昧な記憶に頼らず検証します。', reading: 'あいまいな きおくに たよらず けんしょうします。', romaji: 'Aimai na kioku ni tayorazu kenshō shimasu.', en: 'We verify rather than relying on vague memory.' } },
    { id: 'vb-n1-4', word: '培う', reading: 'つちかう', romaji: 'tsuchikau', meaning: 'to cultivate, foster', level: 'N1', pos: 'verb-godan', category: 'Growth', pitch: 3, register: 'written', example: { jp: '日々の積み重ねで読解力を培います。', reading: 'ひびの つみかさねで どっかいりょくを つちかいます。', romaji: 'Hibi no tsumikasane de dokkairyoku o tsuchikaimasu.', en: 'We cultivate reading comprehension through daily accumulation.' } },
    { id: 'vb-n1-5', word: '抜本的', reading: 'ばっぽんてき', romaji: 'bapponteki', meaning: 'drastic, fundamental, sweeping', level: 'N1', pos: 'na-adj', category: 'Policy', pitch: 0, register: 'written', example: { jp: '抜本的な構造改革が求められています。', reading: 'ばっぽんてきな こうぞうかいかくが もとめられています。', romaji: 'Bapponteki na kōzō kaikaku ga motomerarete imasu.', en: 'Fundamental structural reform is demanded.' } },
    { id: 'vb-n1-6', word: '極めて', reading: 'きわめて', romaji: 'kiwamete', meaning: 'extremely, exceedingly', level: 'N1', pos: 'adverb', category: 'Rhetoric', pitch: 2, register: 'written', example: { jp: '極めて稀な現象が観測されました。', reading: 'きわめて まれな げんしょうが かんそくされました。', romaji: 'Kiwamete mare na genshō ga kansoku saremashita.', en: 'An exceedingly rare phenomenon was observed.' } },
    { id: 'vb-n1-7', word: '示唆', reading: 'しさ', romaji: 'shisa', meaning: 'suggestion, implication', level: 'N1', pos: 'noun', category: 'Academic', pitch: 1, register: 'written', example: { jp: 'この結果は新たな可能性を示唆している。', reading: 'この けっかは あらたな かのうせいを しさしている。', romaji: 'Kono kekka wa arata na kanōsei o shisa shite iru.', en: 'This result implies new possibilities.' } },
    { id: 'vb-n1-8', word: '頓挫', reading: 'とんざ', romaji: 'tonza', meaning: 'setback, stalling', level: 'N1', pos: 'noun', category: 'Policy', pitch: 1, register: 'written', example: { jp: '資金難により計画が頓挫しかけている。', reading: 'しきんなんにより けいかくが とんざしかけている。', romaji: 'Shikinnan ni yori keikaku ga tonza shikakete iru.', en: 'The project is on the verge of stalling due to funding shortages.' } },
    { id: 'vb-n1-9', word: '洗練', reading: 'せんれん', romaji: 'senren', meaning: 'refined, polished', level: 'N1', pos: 'noun', category: 'Aesthetics', pitch: 0, register: 'formal', example: { jp: '洗練された意匠が印象的です。', reading: 'せんれんされた いしょうが いんしょうてきです。', romaji: 'Senren sareta ishō ga inshōteki desu.', en: 'The refined design is striking.' } },
    { id: 'vb-n1-10', word: '妥当', reading: 'だとう', romaji: 'datō', meaning: 'valid, reasonable, sound', level: 'N1', pos: 'na-adj', category: 'Academic', pitch: 0, register: 'formal', example: { jp: 'その解釈は極めて妥当だと言える。', reading: 'その かいしゃくは きわめて だとうだと いえる。', romaji: 'Sono kaishaku wa kiwamete datō da to ieru.', en: 'That interpretation can be called thoroughly sound.' } },
    { id: 'vb-n1-11', word: '齟齬', reading: 'そご', romaji: 'sogo', meaning: 'discrepancy, mismatch', level: 'N1', pos: 'noun', category: 'Rhetoric', pitch: 1, register: 'written', example: { jp: '認識の齟齬を早急に解消しましょう。', reading: 'にんしきの そごを そうきゅうに かいしょうしましょう。', romaji: 'Ninshiki no sogo o sōkyū ni kaishō shimashō.', en: 'Let’s promptly resolve the discrepancy in understanding.' } },
    { id: 'vb-n1-12', word: '不可欠', reading: 'ふかけつ', romaji: 'fukaketsu', meaning: 'essential, indispensable', level: 'N1', pos: 'na-adj', category: 'Academic', pitch: 2, register: 'written', example: { jp: '深い読解には背景知識が不可欠である。', reading: 'ふかい どっかいには はいけいちしきが ふかけつである。', romaji: 'Fukai dokkai ni wa haikei chishiki ga fukaketsu de aru.', en: 'Background knowledge is essential for deep reading comprehension.' } },
  ],
  grammar: [
    {
      id: 'gr-n1-1', pattern: '〜といえども', reading: '〜といえども', romaji: '~to iedomo', title: 'Even Though / Granted That (Elevated)', level: 'N1', tag: 'Concession', register: 'written',
      formation: ['Noun / Plain Clause', 'といえども'],
      summary: 'High-register literary concession meaning "even granting that X is true (an exception still applies)".',
      visualMetaphor: 'A stately velvet rope holding back even a VIP exception.',
      examples: [
        {
          jp: 'どれほど熟練した職人といえども、油断すれば誤る。', reading: 'どれほど じゅくれんした しょくにん といえども、ゆだんすれば あやまる。', romaji: 'Dorehodo jukuren shita shokunin to iedomo, yudan sureba ayamaru.', en: 'Even a deeply seasoned artisan will err if careless.',
          tokens: [
            { text: '熟練した職人', reading: 'じゅくれんしたしょくにん', gloss: 'seasoned artisan', role: 'topic' },
            { text: 'といえども、', gloss: 'even though / be it', role: 'connector' },
            { text: '油断すれば誤る', reading: 'ゆだんすればあやまる', gloss: 'errs if careless', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n1-2', pattern: '〜を余儀なくされる', reading: '〜をよぎなくされる', romaji: '~o yoginaku sareru', title: 'Forced Into Doing (No Alternative)', level: 'N1', tag: 'Compulsion', register: 'written',
      formation: ['Action Noun', 'を余儀なくされる'],
      summary: 'Formal editorial phrase indicating that sweeping external forces left no option but to take action.',
      visualMetaphor: 'A landslide closing every alternate route in an official report.',
      examples: [
        {
          jp: '市場の急変により、方針転換を余儀なくされた。', reading: 'しじょうの きゅうへんにより、ほうしんてんかんを よぎなくされた。', romaji: 'Shijō no kyūhen ni yori, hōshin tenkan o yoginaku sareta.', en: 'Due to sudden market shifts, a policy reversal was forced upon them.',
          tokens: [
            { text: '市場の急変により、', reading: 'しじょうのきゅうへんにより', gloss: 'due to sudden shift', role: 'modifier' },
            { text: '方針転換を', reading: 'ほうしんてんかんを', gloss: 'policy pivot OBJ', role: 'object' },
            { text: '余儀なくされた', reading: 'よぎなくされた', gloss: 'was forced into', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n1-3', pattern: '〜にほかならない', reading: '〜にほかならない', romaji: '~ni hoka naranai', title: 'Nothing Other Than (Emphatic Cause)', level: 'N1', tag: 'Assertion', register: 'written',
      formation: ['Noun / の', 'にほかならない'],
      summary: 'Asserts decisively that X is the ONE sole essence/reason — literally "cannot be anything other than".',
      visualMetaphor: 'Eliminating every decoy until only a single golden pillar stands lit.',
      examples: [
        {
          jp: '今日の成果は、地道な積み重ねにほかならない。', reading: 'きょうの せいかは、じみちな つみかさねに ほかならない。', romaji: 'Kyō no seika wa, jimichi na tsumikasane ni hoka naranai.', en: 'Today’s result is nothing other than steady accumulation.',
          tokens: [
            { text: '今日の成果は、', reading: 'きょうのせいかは', gloss: 'today’s achievement', role: 'topic' },
            { text: '地道な積み重ね', reading: 'じみちなつみかさね', gloss: 'steady accumulation', role: 'subject' },
            { text: 'にほかならない', gloss: 'is nothing other than', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n1-4', pattern: '〜ともあろうものが', reading: '〜ともあろうものが', romaji: '~to mo arō mono ga', title: 'For Someone of Such Standing To...', level: 'N1', tag: 'Critique', register: 'formal',
      formation: ['High-Status Noun', 'ともあろうものが'],
      summary: 'Expresses sharp disappointment or surprise that a person of respected status behaved unexpectedly poorly.',
      visualMetaphor: 'Holding up a high standard ruler next to a surprising slip.',
      examples: [
        {
          jp: '専門家ともあろうものが、初歩的な検証を怠るとは。', reading: 'せんもんかとも あろうものが、しょほてきな けんしょうを おこたるとは。', romaji: 'Senmonka to mo arō mono ga, shohoteki na kenshō o okotaru to wa.', en: 'To think someone of an expert’s stature would neglect basic verification!',
          tokens: [
            { text: '専門家', reading: 'せんもんか', gloss: 'expert', role: 'topic' },
            { text: 'ともあろうものが、', gloss: 'of such standing', role: 'connector' },
            { text: '初歩的な検証を怠るとは', reading: 'しょほてきなけんしょうをおこたるとは', gloss: 'neglect basic check!', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n1-5', pattern: '〜かたわら', reading: '〜かたわら', romaji: '~katawara', title: 'Alongside / While Simultaneously Engaging In', level: 'N1', tag: 'Parallel', register: 'written',
      formation: ['Verb dict. / Noun の', 'かたわら'],
      summary: 'Elegant formal expression for pursuing a secondary passion or role alongside one’s primary occupation.',
      visualMetaphor: 'Two parallel paths running neatly side by side through a garden.',
      examples: [
        {
          jp: '会社勤めのかたわら、小説を執筆し続けている。', reading: 'かいしゃづとめの かたわら、しょうせつを しっぴつしつづけている。', romaji: 'Kaisha-zutome no katawara, shōsetsu o shippitsu shitsuzukete iru.', en: 'Alongside working at a company, they continue writing novels.',
          tokens: [
            { text: '会社勤めの', reading: 'かいしゃづとめの', gloss: 'company job', role: 'modifier' },
            { text: 'かたわら、', gloss: 'alongside / while', role: 'connector' },
            { text: '小説を執筆し続けている', reading: 'しょうせつをしっぴつしつづけている', gloss: 'continues writing novels', role: 'verb' },
          ]
        }
      ]
    },
  ],
  readings: [
    {
      id: 'rd-n1-1', level: 'N1', title: '言葉の余白と推論', titleReading: 'ことばの よはくと すいろん', titleEn: 'Negative Space and Inference', estimatedMinutes: 6, topic: 'Literature',
      sentences: [
        { jp: '優れた文章とは、すべてを言い尽くすことではなく、読み手が思考を巡らせる余白を残すことにほかならない。', reading: 'すぐれた ぶんしょうとは、すべてを いいつくすこと ではなく、よみてが しこうを めぐらせる よはくを のこすことに ほかならない。', romaji: 'Sugureta bunshō to wa, subete o iitsukusu koto dewa naku, yomite ga shikō o meguraseru yohaku o nokosu koto ni hoka naranai.', en: 'Superb prose is nothing other than leaving space for the reader’s thought to roam, rather than exhausting everything explicitly.' },
        { jp: '曖昧さと洗練された余白は、一見似て非なるものである。', reading: 'あいまいさと せんれんされた よはくは、いっけん にてひなる ものである。', romaji: 'Aimaisa to senren sareta yohaku wa, ikken nite hinaru mono de aru.', en: 'Ambiguity and refined negative space are things that look alike at first glance, yet are fundamentally distinct.' },
      ],
      glossary: [
        { word: '余白', reading: 'よはく', romaji: 'yohaku', meaning: 'margin / deliberate negative space', pos: 'noun' },
        { word: '言い尽くす', reading: 'いいつくす', romaji: 'iitsukusu', meaning: 'exhaust verbally / state everything', pos: 'verb' },
        { word: '似て非なる', reading: 'にてひなる', romaji: 'nite hinaru', meaning: 'seemingly alike yet essentially different', pos: 'expression' },
      ],
      questions: [
        { prompt: '筆者は「曖昧さ」と「余白」をどう捉えているか。', options: ['完全に同義である', '似て見えるが本質的に異なる', 'どちらも避けるべきだ', '余白は不要である'], answerIndex: 1, explanation: '似て非なるもの = superficially similar yet fundamentally different.' },
      ],
    },
    {
      id: 'rd-n1-2', level: 'N1', title: '構造的理解の価値', titleReading: 'こうぞうてき りかいの かち', titleEn: 'The Value of Structural Understanding', estimatedMinutes: 6, topic: 'Philosophy',
      sentences: [
        { jp: 'どれほど膨大な語彙を暗記したといえども、文脈の骨格を捉え損ねれば本質的な読解には至らない。', reading: 'どれほど ぼうだいな ごいを あんきした といえども、ぶんみゃくの こっかくを とらえそこねれば ほんしつてきな どっかいには いたらない。', romaji: 'Dorehodo bōdai na goi o anki shita to iedomo, bunmyaku no kokkaku o toraesokonereba honshitsuteki na dokkai ni wa itaranai.', en: 'No matter how vast a vocabulary one memorizes, failing to grasp the skeleton of context prevents true comprehension.' },
        { jp: 'だからこそ、構文を視覚的に解剖し、意味の連鎖を体得する営みが極めて有効なのである。', reading: 'だからこそ、こうぶんを しかくてきに かいぼうし、いみの れんさを たいとくする いとなみが きわめて ゆうこうなのである。', romaji: 'Dakara koso, kōbun o shikakuteki ni kaibō shi, imi no rensa o taitoku suru itonami ga kiwamete yūkō na no de aru.', en: 'Precisely for that reason, visually dissecting sentence structure to internalize chains of meaning is exceedingly effective.' },
      ],
      glossary: [
        { word: '骨格', reading: 'こっかく', romaji: 'kokkaku', meaning: 'framework / skeleton', pos: 'noun' },
        { word: '解剖', reading: 'かいぼう', romaji: 'kaibō', meaning: 'dissection / structural analysis', pos: 'noun' },
        { word: '体得', reading: 'たいとく', romaji: 'taitoku', meaning: 'internalization through practice', pos: 'noun' },
      ],
      questions: [
        { prompt: '本質的な読解に至るために有効とされているのは何か。', options: ['単語帳を閉じること', '構文を視覚的に分析し意味の連鎖を体得すること', '音読だけ繰り返すこと', '長文を避けること'], answerIndex: 1, explanation: 'Sentence 2 highlights visual structural dissection and internalizing meaning chains.' },
      ],
    },
    {
      id: 'rd-n1-3', level: 'N1', title: '伝統と革新の均衡', titleReading: 'でんとうと かくしんの きんこう', titleEn: 'Balance of Tradition and Innovation', estimatedMinutes: 6, topic: 'Culture',
      sentences: [
        { jp: '変化の激しい現代にあって、既存の枠組みを踏襲するだけでは持続的な発展は望み難い。', reading: 'へんかの はげしい げんだいに あって、きぞんの わくぐみを とうしゅうするだけでは じぞくてきな はってんは のぞみがたい。', romaji: 'Henka no hageshii gendai ni atte, kizon no wakugumi o tōshū suru dake dewa jizokuteki na hatten wa nozomigatai.', en: 'In an era of rapid change, merely following existing frameworks makes sustainable growth hard to expect.' },
        { jp: '培われた美意識を核として貫きつつも、時代に即した再解釈を恐れぬ姿勢が肝要だ。', reading: 'つちかわれた びいしきを かくとして つらぬきつつも、じだいに そくした さいかいしゃくを おそれぬ しせいが かんようだ。', romaji: 'Tsuchikawareta biishiki o kaku to shite tsuranukitsutsu mo, jidai ni sokushita saikaishaku o osorenu shisei ga kanyō da.', en: 'What is vital is preserving cultivated aesthetics at the core while daring to reinterpret them for the times.' },
      ],
      glossary: [
        { word: '踏襲', reading: 'とうしゅう', romaji: 'tōshū', meaning: 'follow / adhere to precedent', pos: 'noun' },
        { word: '美意識', reading: 'びいしき', romaji: 'biishiki', meaning: 'aesthetic sensibility', pos: 'noun' },
        { word: '肝要', reading: 'かんよう', romaji: 'kanyō', meaning: 'vital / crucial', pos: 'na-adj' },
      ],
      questions: [
        { prompt: '筆者が提唱する姿勢はどれか。', options: ['伝統をすべて捨てる', '既存の形だけ守る', '美意識を核に残しつつ時代に合わせた再解釈を行う', '革新を禁じる'], answerIndex: 2, explanation: 'Sentence 2 advocates holding core aesthetics while bravely reinterpreting for the era.' },
      ],
    },
  ],
  examQuestions: [
    { id: 'ex-n1-1', level: 'N1', section: 'kanji', prompt: '「網羅」の読み方は？', options: ['あみら', 'もうら', 'こうら', 'ぼうら'], answerIndex: 1, explanation: '網 + 羅 = もうら (comprehensive coverage).' },
    { id: 'ex-n1-2', level: 'N1', section: 'kanji', prompt: '「齟齬」の意味に最も近いものは？', options: ['調和', '食い違い', '一致', '飛躍'], answerIndex: 1, explanation: '齟齬 (そご) means discrepancy / mismatch.' },
    { id: 'ex-n1-3', level: 'N1', section: 'vocab', prompt: '「極めて妥当だ」の意味は？', options: ['非常に無理がある', '非常に適切・もっともである', '全く関係ない', '少し曖昧である'], answerIndex: 1, explanation: '極めて (exceedingly) + 妥当 (sound/valid).' },
    { id: 'ex-n1-4', level: 'N1', section: 'vocab', prompt: '長年の経験を通じて力を（　）う。', options: ['頓挫', '示唆', '培', '網羅'], answerIndex: 2, explanation: '培う (つちかう) = cultivate / foster.' },
    { id: 'ex-n1-5', level: 'N1', section: 'grammar', prompt: '「どれほど熟練者（　）、誤りを完全に防ぐことは難しい。」', options: ['かたわら', 'といえども', 'にほかならず', 'を余儀なくされ'], answerIndex: 1, explanation: 'といえども = even though / even granting that.' },
    { id: 'ex-n1-6', level: 'N1', section: 'grammar', prompt: '「急激な円安により、価格改定（　）。」', options: ['を余儀なくされた', 'にほかならない', 'かたわらだった', 'ともあろうものが'], answerIndex: 0, explanation: 'を余儀なくされる = forced into by external forces.' },
    { id: 'ex-n1-7', level: 'N1', section: 'grammar', prompt: '「この成功は不断の努力の賜物（　）。」', options: ['といえどもだ', 'にほかならない', 'かたわらだ', 'を余儀なくする'], answerIndex: 1, explanation: 'にほかならない = is nothing other than.' },
    { id: 'ex-n1-8', level: 'N1', section: 'grammar', prompt: '「大学で研究する（　）、翻訳の仕事もしている。」', options: ['かたわら', 'といえども', 'ともあろうものが', 'にしては'], answerIndex: 0, explanation: 'かたわら = alongside / while simultaneously doing.' },
    { id: 'ex-n1-9', level: 'N1', section: 'grammar', prompt: '「著名な評論家（　）、事実確認を怠るとは嘆かわしい。」', options: ['といえども', 'ともあろうものが', 'にほかならない', 'かたわら'], answerIndex: 1, explanation: 'ともあろうものが criticizes behavior beneath someone’s stature.' },
    { id: 'ex-n1-10', level: 'N1', section: 'reading', passage: '曖昧さと洗練された余白は、一見似て非なるものである。前者は思考の放棄であり、後者は意図的な美意識である。', prompt: '本文の内容に合致するのはどれか。', options: ['曖昧さと余白は同じ概念だ', '余白は意図的な表現手法である', '曖昧さは洗練の証である', 'どちらも思考の放棄だ'], answerIndex: 1, explanation: 'The passage distinguishes refined space (intentional aesthetics) from ambiguity.' },
    { id: 'ex-n1-11', level: 'N1', section: 'listening', audioText: '今回の事業見直しは、抜本的な構造改革を余儀なくされた結果にほかなりません。', prompt: 'Listen: What led to the business review?', options: ['A minor holiday bonus', 'Forced fundamental structural reform', 'Temporary staff vacation', 'An internal party'], answerIndex: 1, explanation: '抜本的な構造改革を余儀なくされた結果 = result of unavoidable sweeping reform.' },
    { id: 'ex-n1-12', level: 'N1', section: 'listening', audioText: '研究者として教壇に立つかたわら、地域社会への啓発活動にも長年取り組んでいらっしゃいます。', prompt: 'Listen: What does the professor do alongside teaching?', options: ['Runs a café', 'Community awareness outreach', 'Writes sports commentary', 'Travels full time'], answerIndex: 1, explanation: '地域社会への啓発活動 = community awareness/outreach activities.' },
  ],
};

export default n1;
