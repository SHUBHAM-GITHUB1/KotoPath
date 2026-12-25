import type { LevelPack } from '../../types/curriculum';

const n2: LevelPack = {
  level: 'N2',
  kanji: [
    { id: 'kj-n2-1', char: '経', level: 'N2', meanings: ['pass through', 'manage', 'economy'], onyomi: ['ケイ', 'キョウ'], kunyomi: ['へ.る'], strokes: 11, radical: '糸', radicalName: 'Thread', components: [{ symbol: '糸', name: 'Thread', meaning: 'warp thread', role: 'radical' }, { symbol: '圣', name: 'Flow/craft', meaning: 'passing straight', role: 'phonetic' }], mnemonic: 'Threads (糸) passing continuously across a loom weave both experience and economics.', strokeTip: 'Keep 糸 narrow; on right draw 又/ス crown over 工.', compounds: [{ word: '経済', reading: 'けいざい', romaji: 'keizai', meaning: 'economy', pitch: 1 }, { word: '経験', reading: 'けいけん', romaji: 'keiken', meaning: 'experience', pitch: 0 }], exampleSentence: { jp: '世界経済の動向を分析します。', reading: 'せかいけいざいの どうこうを ぶんせきします。', romaji: 'Sekai keizai no dōkō o bunseki shimasu.', en: 'We analyze trends in the global economy.' } },
    { id: 'kj-n2-2', char: '済', level: 'N2', meanings: ['settle', 'finish', 'relieve'], onyomi: ['サイ', 'セイ'], kunyomi: ['す.む', 'す.ます'], strokes: 11, radical: '氵', radicalName: 'Water', components: [{ symbol: '氵', name: 'Water', meaning: 'river crossing', role: 'radical' }, { symbol: '斉', name: 'Even', meaning: 'aligned', role: 'phonetic' }], mnemonic: 'Crossing a river (氵) until all matters are cleanly leveled and settled (斉).', strokeTip: '3 water drops on left, symmetrical 斉 on right.', compounds: [{ word: '経済', reading: 'けいざい', romaji: 'keizai', meaning: 'economy', pitch: 1 }, { word: '返済', reading: 'へんさい', romaji: 'hensai', meaning: 'repayment', pitch: 0 }], exampleSentence: { jp: '手続きはすでに済ませました。', reading: 'てつづきは すでに すませました。', romaji: 'Tetsuzuki wa sude ni sumasemashita.', en: 'I have already completed the procedure.' } },
    { id: 'kj-n2-3', char: '議', level: 'N2', meanings: ['deliberate', 'discuss', 'debate'], onyomi: ['ギ'], kunyomi: [], strokes: 20, radical: '言', radicalName: 'Speech', components: [{ symbol: '言', name: 'Words', meaning: 'debate', role: 'radical' }, { symbol: '義', name: 'Righteousness', meaning: 'principle / phonetic ギ', role: 'phonetic' }], mnemonic: 'Words (言) exchanged in pursuit of fair judgment (義) form true deliberation.', strokeTip: 'Slim 言 on left; carefully stack 羊 over 我 on right.', compounds: [{ word: '議論', reading: 'ぎろん', romaji: 'giron', meaning: 'debate / argument', pitch: 1 }, { word: '会議', reading: 'かいぎ', romaji: 'kaigi', meaning: 'meeting / conference', pitch: 1 }], exampleSentence: { jp: '活発な議論が行われました。', reading: 'かっぱつな ぎろんが おこなわれました。', romaji: 'Kappatsu na giron ga okonawaremashita.', en: 'A lively debate took place.' } },
    { id: 'kj-n2-4', char: '論', level: 'N2', meanings: ['theory', 'argument', 'essay'], onyomi: ['ロン'], kunyomi: [], strokes: 15, radical: '言', radicalName: 'Speech', components: [{ symbol: '言', name: 'Words', meaning: 'discourse', role: 'radical' }, { symbol: '侖', name: 'Ordered scrolls', meaning: 'structured logic', role: 'phonetic' }], mnemonic: 'Words (言) arranged in neat logical scrolls (侖) build a solid argument.', strokeTip: 'Slim 言, then 人 roof over 一 + 冊.', compounds: [{ word: '論文', reading: 'ろんぶん', romaji: 'ronbun', meaning: 'thesis / academic paper', pitch: 0 }, { word: '結論', reading: 'けつろん', romaji: 'ketsuron', meaning: 'conclusion', pitch: 0 }], exampleSentence: { jp: 'まずは結論から述べてください。', reading: 'まずは けつろんから のべてください。', romaji: 'Mazu wa ketsuron kara nobete kudasai.', en: 'Please state the conclusion first.' } },
    { id: 'kj-n2-5', char: '評', level: 'N2', meanings: ['evaluate', 'critique', 'comment'], onyomi: ['ヒョウ'], kunyomi: [], strokes: 12, radical: '言', radicalName: 'Speech', components: [{ symbol: '言', name: 'Words', meaning: 'judgment', role: 'radical' }, { symbol: '平', name: 'Level/fair', meaning: 'balanced scale', role: 'phonetic' }], mnemonic: 'Balanced, level (平) words (言) give a fair evaluation.', strokeTip: 'Slim 言 on left, clean symmetrical 平 on right.', compounds: [{ word: '評価', reading: 'ひょうか', romaji: 'hyōka', meaning: 'evaluation / rating', pitch: 1 }, { word: '評判', reading: 'ひょうばん', romaji: 'hyōban', meaning: 'reputation', pitch: 0 }], exampleSentence: { jp: '高い評価を得ることができました。', reading: 'たかい ひょうかを えることが できました。', romaji: 'Takai hyōka o eru koto ga dekimashita.', en: 'We were able to earn a high evaluation.' } },
    { id: 'kj-n2-6', char: '証', level: 'N2', meanings: ['proof', 'evidence', 'certificate'], onyomi: ['ショウ'], kunyomi: ['あかし'], strokes: 12, radical: '言', radicalName: 'Speech', components: [{ symbol: '言', name: 'Words', meaning: 'testimony', role: 'radical' }, { symbol: '正', name: 'Correct', meaning: 'verified / phonetic', role: 'phonetic' }], mnemonic: 'Words (言) proven right and straight (正) become undeniable evidence.', strokeTip: 'Slim 言 on left, crisp rectilinear 正 on right.', compounds: [{ word: '証明', reading: 'しょうめい', romaji: 'shōmei', meaning: 'proof / verification', pitch: 0 }, { word: '保証', reading: 'ほしょう', romaji: 'hoshō', meaning: 'guarantee / warranty', pitch: 0 }], exampleSentence: { jp: '身分証明書をご提示ください。', reading: 'みぶんしょうめいしょを ごていじください。', romaji: 'Mibun shōmeisho o goteiji kudasai.', en: 'Please present your photo ID.' } },
    { id: 'kj-n2-7', char: '責', level: 'N2', meanings: ['blame', 'responsibility'], onyomi: ['セキ'], kunyomi: ['せ.める'], strokes: 11, radical: '貝', radicalName: 'Money/shell', components: [{ symbol: '龶', name: 'Thorn/duty', meaning: 'heavy weight', role: 'semantic' }, { symbol: '貝', name: 'Value', meaning: 'accountability', role: 'radical' }], mnemonic: 'Bearing the full cost (貝) placed upon your shoulders (龶) defines responsibility.', strokeTip: 'Aligned 龶 directly centered atop 貝.', compounds: [{ word: '責任', reading: 'せきにん', romaji: 'sekinin', meaning: 'responsibility', pitch: 0 }, { word: '責任感', reading: 'せきにんかん', romaji: 'sekininkan', meaning: 'sense of responsibility', pitch: 3 }], exampleSentence: { jp: '最後まで責任を持って対応します。', reading: 'さいごまで せきにんを もって たいおうします。', romaji: 'Saigo made sekinin o motte taiō shimasu.', en: 'I will handle this responsibly until the very end.' } },
    { id: 'kj-n2-8', char: '企', level: 'N2', meanings: ['plan', 'enterprise', 'project'], onyomi: ['キ'], kunyomi: ['くわだ.てる'], strokes: 6, radical: '人', radicalName: 'Person', components: [{ symbol: '人', name: 'Roof/person', meaning: 'standing on tiptoes', role: 'radical' }, { symbol: '止', name: 'Foot', meaning: 'looking ahead', role: 'semantic' }], mnemonic: 'Standing (止) tall beneath a canopy (人) peering forward to plan a bold venture.', strokeTip: 'Wide roof 人, then centered crisp 止.', compounds: [{ word: '企業', reading: 'きぎょう', romaji: 'kigyō', meaning: 'corporation / enterprise', pitch: 1 }, { word: '企画', reading: 'きかく', romaji: 'kikaku', meaning: 'planning / project proposal', pitch: 0 }], exampleSentence: { jp: '新しい企画を提案しました。', reading: 'あたらしい きかくを ていあんしました。', romaji: 'Atarashii kikaku o teian shimashita.', en: 'I proposed a new project plan.' } },
    { id: 'kj-n2-9', char: '適', level: 'N2', meanings: ['suitable', 'appropriate'], onyomi: ['テキ'], kunyomi: [], strokes: 14, radical: '辶', radicalName: 'Road', components: [{ symbol: '啇', name: 'Exact match', meaning: 'fitting target', role: 'phonetic' }, { symbol: '辶', name: 'Road', meaning: 'reaching right path', role: 'radical' }], mnemonic: 'Walking the road (辶) straight to the exact fitting destination (啇).', strokeTip: 'Complete 啇 first, finish with sweeping 辶 road stroke.', compounds: [{ word: '適切', reading: 'てきせつ', romaji: 'tekisetsu', meaning: 'appropriate', pitch: 0 }, { word: '快適', reading: 'かいてき', romaji: 'kaiteki', meaning: 'comfortable', pitch: 0 }], exampleSentence: { jp: '状況に応じた適切な判断が求められます。', reading: 'じょうきょうに おうじた てきせつな はんだんが もとめられます。', romaji: 'Jōkyō ni ōjita tekisetsu na handan ga motomeraremasu.', en: 'Appropriate judgment tailored to the situation is required.' } },
    { id: 'kj-n2-10', char: '傾', level: 'N2', meanings: ['lean', 'tilt', 'tendency'], onyomi: ['ケイ'], kunyomi: ['かたむ.く'], strokes: 13, radical: '亻', radicalName: 'Person', components: [{ symbol: '亻', name: 'Person', meaning: 'body', role: 'radical' }, { symbol: '頃', name: 'Head tilt', meaning: 'leaning direction', role: 'phonetic' }], mnemonic: 'A person (亻) tilting their head (頃) reveals a clear tendency.', strokeTip: 'Left 亻, middle ヒ, right 頁 balanced.', compounds: [{ word: '傾向', reading: 'けいこう', romaji: 'keikō', meaning: 'trend / tendency', pitch: 0 }, { word: '傾く', reading: 'かたむく', romaji: 'katamuku', meaning: 'to lean / incline', pitch: 3 }], exampleSentence: { jp: '近年、リモートワークが増える傾向にあります。', reading: 'きんねん、リモートワークが ふえる けいこうに あります。', romaji: 'Kinnen, rimōto wāku ga fueru keikō ni arimasu.', en: 'In recent years, remote work has shown a rising tendency.' } },
    { id: 'kj-n2-11', char: '拡', level: 'N2', meanings: ['expand', 'broaden'], onyomi: ['カク'], kunyomi: ['ひろ.げる'], strokes: 8, radical: '扌', radicalName: 'Hand (てへん)', components: [{ symbol: '扌', name: 'Hand', meaning: 'stretching out', role: 'radical' }, { symbol: '広', name: 'Wide', meaning: 'broad', role: 'phonetic' }], mnemonic: 'Using your hands (扌) to push boundaries wide (広).', strokeTip: 'Slim 扌 on left, then sweeping 広.', compounds: [{ word: '拡大', reading: 'かくだい', romaji: 'kakudai', meaning: 'expansion / zoom in', pitch: 0 }, { word: '拡張', reading: 'かくちょう', romaji: 'kakuchō', meaning: 'extension / upgrade', pitch: 0 }], exampleSentence: { jp: '事業を海外へ拡大する計画です。', reading: 'じぎょうを かいがいへ かくだいする けいかくです。', romaji: 'Jigyō o kaigai e kakudai suru keikaku desu.', en: 'We plan to expand our business overseas.' } },
    { id: 'kj-n2-12', char: '尊', level: 'N2', meanings: ['respect', 'revered', 'precious'], onyomi: ['ソン'], kunyomi: ['とうと.い'], strokes: 12, radical: '寸', radicalName: 'Measure/hand', components: [{ symbol: '酋', name: 'Aged vessel', meaning: 'ceremonial offering', role: 'semantic' }, { symbol: '寸', name: 'Offering hand', meaning: 'presenting humbly', role: 'radical' }], mnemonic: 'Presenting a ceremonial vessel with both respectful hands (寸).', strokeTip: 'Stacked 酋 evenly centered above 寸.', compounds: [{ word: '尊重', reading: 'そんちょう', romaji: 'sonchō', meaning: 'respect / esteem', pitch: 0 }, { word: '尊敬', reading: 'そんけい', romaji: 'sonkei', meaning: 'admiration / respect', pitch: 0 }], exampleSentence: { jp: '多様な価値観を尊重する社会を目指します。', reading: 'たような かちかんを そんちょうする しゃかいを めざします。', romaji: 'Tayō na kachikan o sonchō suru shakai o mezashimasu.', en: 'We aim for a society that respects diverse values.' } },
  ],
  vocab: [
    { id: 'vb-n2-1', word: '傾向', reading: 'けいこう', romaji: 'keikō', meaning: 'tendency, trend', level: 'N2', pos: 'noun', category: 'Analysis', pitch: 0, register: 'formal', example: { jp: '若者の消費傾向が変化しています。', reading: 'わかものの しょうひけいこうが へんかしています。', romaji: 'Wakamono no shōhi keikō ga henka shite imasu.', en: 'Consumer trends among young people are shifting.' } },
    { id: 'vb-n2-2', word: '把握', reading: 'はあく', romaji: 'haaku', meaning: 'grasp, full understanding', level: 'N2', pos: 'noun', category: 'Business', pitch: 0, register: 'formal', example: { jp: '現状を正確に把握することが先決です。', reading: 'げんじょうを せいかくに はあくする ことが せんけつです。', romaji: 'Genjō o seikaku ni haaku suru koto ga senketsu desu.', en: 'Accurately grasping the current state comes first.' } },
    { id: 'vb-n2-3', word: '効率的', reading: 'こうりつてき', romaji: 'kōritsuteki', meaning: 'efficient', level: 'N2', pos: 'na-adj', category: 'Business', pitch: 0, register: 'formal', example: { jp: '効率的な学習手順を設計しました。', reading: 'こうりつてきな がくしゅうてじゅんを せっけいしました。', romaji: 'Kōritsuteki na gakushū tejun o sekkei shimashita.', en: 'We designed an efficient study workflow.' } },
    { id: 'vb-n2-4', word: '考慮', reading: 'こうりょ', romaji: 'kōryo', meaning: 'consideration', level: 'N2', pos: 'noun', category: 'Business', pitch: 1, register: 'formal', example: { jp: '予算も考慮して検討いたします。', reading: 'よさんも こうりょして けんとういたします。', romaji: 'Yosan mo kōryo shite kentō itashimasu.', en: 'We will review it taking the budget into consideration.' } },
    { id: 'vb-n2-5', word: '検討', reading: 'けんとう', romaji: 'kentō', meaning: 'examination, review, consideration', level: 'N2', pos: 'noun', category: 'Business', pitch: 0, register: 'formal', example: { jp: 'ご提案を前向きに検討します。', reading: 'ごていあんを まえむきに けんとうします。', romaji: 'Goteian o maemuki ni kentō shimasu.', en: 'We will consider your proposal positively.' } },
    { id: 'vb-n2-6', word: '維持', reading: 'いじ', romaji: 'iji', meaning: 'maintenance, upkeep', level: 'N2', pos: 'noun', category: 'Business', pitch: 1, register: 'formal', example: { jp: '高いモチベーションを維持するコツです。', reading: 'たかい モチベーションを いじする コツです。', romaji: 'Takai mochibēshon o iji suru kotsu desu.', en: 'This is the secret to maintaining high motivation.' } },
    { id: 'vb-n2-7', word: '改善', reading: 'かいぜん', romaji: 'kaizen', meaning: 'improvement (continuous)', level: 'N2', pos: 'noun', category: 'Business', pitch: 0, register: 'formal', example: { jp: '弱点を特定して改善しましょう。', reading: 'じゃくてんを とくていして かいぜんしましょう。', romaji: 'Jakuten o tokutei shite kaizen shimashō.', en: 'Let’s identify weak spots and improve them.' } },
    { id: 'vb-n2-8', word: '抽象的', reading: 'ちゅうしょうてき', romaji: 'chūshōteki', meaning: 'abstract', level: 'N2', pos: 'na-adj', category: 'Academic', pitch: 0, register: 'written', example: { jp: '抽象的な概念を図解で説明します。', reading: 'ちゅうしょうてきな がいねんを ずかいで せつめいします。', romaji: 'Chūshōteki na gainen o zukai de setsumei shimasu.', en: 'I explain abstract concepts with visual diagrams.' } },
    { id: 'vb-n2-9', word: '具体的', reading: 'ぐたいてき', romaji: 'gutaiteki', meaning: 'concrete, specific', level: 'N2', pos: 'na-adj', category: 'Academic', pitch: 0, register: 'formal', example: { jp: '具体的な例文を挙げてください。', reading: 'ぐたいてきな れいぶんを あげてください。', romaji: 'Gutaiteki na reibun o agete kudasai.', en: 'Please provide concrete example sentences.' } },
    { id: 'vb-n2-10', word: '圧倒的', reading: 'あっとうてき', romaji: 'attōteki', meaning: 'overwhelming', level: 'N2', pos: 'na-adj', category: 'Media', pitch: 0, register: 'formal', example: { jp: '圧倒的な支持を集めました。', reading: 'あっとうてきな しじを あつめました。', romaji: 'Attōteki na shiji o atsumemashita.', en: 'It garnered overwhelming support.' } },
    { id: 'vb-n2-11', word: '尊重', reading: 'そんちょう', romaji: 'sonchō', meaning: 'respect, esteem', level: 'N2', pos: 'noun', category: 'Society', pitch: 0, register: 'formal', example: { jp: '相手の意見を尊重します。', reading: 'あいての いけんを そんちょうします。', romaji: 'Aite no iken o sonchō shimasu.', en: 'I respect the other person’s opinion.' } },
    { id: 'vb-n2-12', word: '承知する', reading: 'しょうちする', romaji: 'shōchi suru', meaning: 'to acknowledge (humble)', level: 'N2', pos: 'verb-irregular', category: 'Keigo', pitch: 1, register: 'humble', note: 'Business gold standard: 承知いたしました (Understood / Certainly).', example: { jp: 'ご依頼の件、承知いたしました。', reading: 'ごいらいの けん、しょうちいたしました。', romaji: 'Goirai no ken, shōchi itashimashita.', en: 'Certainly, I have acknowledged your request.' } },
    { id: 'vb-n2-13', word: '不可欠', reading: 'ふかけつ', romaji: 'fukaketsu', meaning: 'indispensable, essential', level: 'N2', pos: 'na-adj', category: 'Academic', pitch: 2, register: 'written', example: { jp: '継続的な復習が不可欠です。', reading: 'けいぞくてきな ふくしゅうが ふかけつです。', romaji: 'Keizokuteki na fukushū ga fukaketsu desu.', en: 'Consistent review is indispensable.' } },
    { id: 'vb-n2-14', word: 'おっしゃる', reading: 'おっしゃる', romaji: 'ossharu', meaning: 'to say (honorific)', level: 'N2', pos: 'verb-godan', category: 'Keigo', pitch: 3, register: 'honorific', example: { jp: '社長のおっしゃる通りです。', reading: 'しゃちょうの おっしゃる とおりです。', romaji: 'Shachō no ossharu tōri desu.', en: 'It is just as the president says.' } },
  ],
  grammar: [
    {
      id: 'gr-n2-1', pattern: '〜にもかかわらず', reading: '〜にもかかわらず', romaji: '~ni mo kakawarazu', title: 'Formal Concession (Despite)', level: 'N2', tag: 'Contrast', register: 'formal',
      formation: ['Verb/Adj plain / Noun (である)', 'にもかかわらず'],
      summary: 'Strong formal equivalent of のに ("in spite of / regardless of"). Very common in news & JLPT N2 reading.',
      visualMetaphor: 'A determined ship sailing straight forward despite heavy waves pushing against it.',
      examples: [
        {
          jp: '悪天候にもかかわらず、予定通り開催されました。', reading: 'あくてんこうに もかかわらず、よていどおり かいさいされました。', romaji: 'Akutenkō ni mo kakawarazu, yotei-dōri kaisai saremashita.', en: 'Despite the bad weather, it was held as scheduled.',
          tokens: [
            { text: '悪天候', reading: 'あくてんこう', gloss: 'bad weather', role: 'modifier' },
            { text: 'にもかかわらず、', gloss: 'despite (formal)', role: 'connector' },
            { text: '予定通り', reading: 'よていどおり', gloss: 'as scheduled', role: 'modifier' },
            { text: '開催されました', reading: 'かいさいされました', gloss: 'was held', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n2-2', pattern: '〜ことから', reading: '〜ことから', romaji: '~koto kara', title: 'Reasoning from an Observable Fact', level: 'N2', tag: 'Inference', register: 'written',
      formation: ['Plain Clause', 'ことから'],
      summary: 'Connects an objective fact/clue to the naming or conclusion drawn from it ("judging from the fact that ~").',
      visualMetaphor: 'A magnifying glass inspecting a clue that points directly to a conclusion label.',
      examples: [
        {
          jp: '形が富士山に似ていることから、そう呼ばれています。', reading: 'かたちが ふじさんに にている ことから、そう よばれています。', romaji: 'Katachi ga Fujisan ni nite iru koto kara, sō yobarete imasu.', en: 'From the fact that its shape resembles Mt. Fuji, it is called that.',
          tokens: [
            { text: '形が富士山に似ている', reading: 'かたちがふじさんににている', gloss: 'shape resembles Fuji', role: 'subject' },
            { text: 'ことから、', gloss: 'from the fact that', role: 'connector' },
            { text: 'そう呼ばれています', reading: 'そうよばれています', gloss: 'is called so', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n2-3', pattern: '〜ばかりでなく', reading: '〜ばかりでなく', romaji: '~bakari de naku', title: 'Not Only A, But Also B', level: 'N2', tag: 'Addition', register: 'formal',
      formation: ['Clause / Noun', 'ばかりでなく、〜も'],
      summary: 'Elevated written structure expanding from one quality or fact to an even stronger addition.',
      visualMetaphor: 'Stacking a second glowing spotlight right on top of the first.',
      examples: [
        {
          jp: '彼は英語ばかりでなく、日本語も流暢に話します。', reading: 'かれは えいごばかりでなく、にほんごも りゅうちょうに はなします。', romaji: 'Kare wa eigo bakari de naku, nihongo mo ryūchō ni hanashimasu.', en: 'He speaks not only English, but also Japanese fluently.',
          tokens: [
            { text: '彼は', reading: 'かれは', gloss: 'he TOPIC', role: 'topic' },
            { text: '英語ばかりでなく、', reading: 'えいごばかりでなく', gloss: 'not only English', role: 'connector' },
            { text: '日本語も', reading: 'にほんごも', gloss: 'Japanese too', role: 'object' },
            { text: '流暢に話します', reading: 'りゅうちょうにはなします', gloss: 'speaks fluently', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n2-4', pattern: '〜につれて / 〜に従って', reading: '〜につれて', romaji: '~ni tsurete', title: 'Proportional Change Together', level: 'N2', tag: 'Change', register: 'formal',
      formation: ['Verb dict. / Noun', 'につれて'],
      summary: 'When variable A shifts, variable B automatically shifts along with it ("as A progresses, B also...").',
      visualMetaphor: 'Two interlocked gears rotating proportionally together.',
      examples: [
        {
          jp: '春が近づくにつれて、日が長くなります。', reading: 'はるが ちかづくに つれて、ひが ながくなります。', romaji: 'Haru ga chikazuku ni tsurete, hi ga nagaku narimasu.', en: 'As spring approaches, the days grow longer.',
          tokens: [
            { text: '春が近づく', reading: 'はるがちかづく', gloss: 'spring approaches', role: 'subject' },
            { text: 'につれて、', gloss: 'along with / as', role: 'connector' },
            { text: '日が長くなります', reading: 'ひがながくなります', gloss: 'days get longer', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n2-5', pattern: '〜ざるを得ない', reading: '〜ざるをえない', romaji: '~zaru o enai', title: 'Unavoidable Obligation (Cannot Help But)', level: 'N2', tag: 'Obligation', register: 'formal',
      formation: ['Verb ない-stem (する→せ)', 'ざるを得ない'],
      summary: 'Classical negative ざる + "cannot obtain otherwise": forced reluctantly by circumstances to do X.',
      visualMetaphor: 'All side exits blocked off, leaving only one reluctant doorway forward.',
      nuance: 'Classic JLPT trap: する becomes せざるを得ない (not しざる!).',
      examples: [
        {
          jp: '日程の都合で、計画を変更せざるを得ません。', reading: 'にっていの つごうで、けいかくを へんこうせざるを えません。', romaji: 'Nittei no tsugō de, keikaku o henkō sezaru o emasen.', en: 'Due to scheduling constraints, we have no choice but to alter the plan.',
          tokens: [
            { text: '日程の都合で、', reading: 'にっていのつごうで', gloss: 'due to schedule', role: 'modifier' },
            { text: '計画を', reading: 'けいかくを', gloss: 'plan OBJ', role: 'object' },
            { text: '変更せざるを得ません', reading: 'へんこうせざるをえません', gloss: 'must reluctantly change', role: 'grammar' },
          ]
        }
      ]
    },
  ],
  readings: [
    {
      id: 'rd-n2-1', level: 'N2', title: '働き方の多様化', titleReading: 'はたらきかたの たようか', titleEn: 'Diversifying Ways of Working', estimatedMinutes: 5, topic: 'Business',
      sentences: [
        { jp: '情報技術が発展するにつれて、場所にとらわれずに働く企業が急増している。', reading: 'じょうほうぎじゅつが はってんするに つれて、ばしょに とらわれずに はたらく きぎょうが きゅうぞうしている。', romaji: 'Jōhō gijutsu ga hatten suru ni tsurete, basho ni torawarezu ni hataraku kigyō ga kyūzō shite iru.', en: 'As information technology advances, companies working untethered from physical locations are rapidly growing.' },
        { jp: '一方で、対面ならではの円滑な意思疎通が不可欠であるという指摘も少なくない。', reading: 'いっぽうで、たいめんならではの えんかつな いしそつうが ふかけつである という してきも すくなくない。', romaji: 'Ippō de, taimen naradewa no enkatsu na ishi sotsū ga fukaketsu de aru to iu shiteki mo sukunakunai.', en: 'On the other hand, many point out that smooth communication unique to in-person interaction remains indispensable.' },
      ],
      glossary: [
        { word: 'とらわれず', reading: 'とらわれず', romaji: 'torawarezu', meaning: 'without being bound by', pos: 'expression' },
        { word: '意思疎通', reading: 'いしそつう', romaji: 'ishi sotsū', meaning: 'mutual communication / understanding', pos: 'noun' },
        { word: '不可欠', reading: 'ふかけつ', romaji: 'fukaketsu', meaning: 'indispensable', pos: 'na-adj' },
      ],
      questions: [
        { prompt: '筆者が挙げている課題はどれですか。', options: ['IT技術が全く発展しない', '円滑な意思疎通の大切さ', '通勤時間の増加', 'オフィスが広すぎること'], answerIndex: 1, explanation: 'Sentence 2 highlights 対面ならではの円滑な意思疎通が不可欠である.' },
      ],
    },
    {
      id: 'rd-n2-2', level: 'N2', title: '持続可能な学習設計', titleReading: 'じぞくかのうな がくしゅうせっけい', titleEn: 'Designing Sustainable Study', estimatedMinutes: 5, topic: 'Education',
      sentences: [
        { jp: '短期的な暗記ばかりでなく、長期記憶へ移行させる仕組みづくりが重要である。', reading: 'たんきてきな あんきばかりでなく、ちょうききおくへ いこうさせる しくみづくりが じゅうようである。', romaji: 'Tankiteki na anki bakari de naku, chōki kioku e ikō saseru shikumizukuri ga jūyō de aru.', en: 'Not only short-term memorization, but building systems that transfer knowledge into long-term memory is crucial.' },
        { jp: '自分の進捗を可視化することで、学習意欲を高く維持する傾向が確認されている。', reading: 'じぶんの しんちょくを かしかする ことで、がくしゅういよくを たかく いじする けいこうが かくにんされている。', romaji: 'Jibun no shinchoku o kashika suru koto de, gakushū iyoku o takaku iji suru keikō ga kakunin sarete iru.', en: 'By visualizing one’s own progress, a clear tendency to sustain high study motivation has been observed.' },
      ],
      glossary: [
        { word: '進捗', reading: 'しんちょく', romaji: 'shinchoku', meaning: 'progress', pos: 'noun' },
        { word: '可視化', reading: 'かしか', romaji: 'kashika', meaning: 'visualization', pos: 'noun' },
        { word: '意欲', reading: 'いよく', romaji: 'iyoku', meaning: 'motivation / drive', pos: 'noun' },
      ],
      questions: [
        { prompt: '進捗を可視化する効果は何ですか。', options: ['試験がなくなる', '学習意欲を高く維持しやすい', '暗記しなくてよくなる', '時間が止まる'], answerIndex: 1, explanation: 'Sentence 2 states 学習意欲を高く維持する傾向が確認されている.' },
      ],
    },
    {
      id: 'rd-n2-3', level: 'N2', title: '敬語が築く距離感', titleReading: 'けいごが きずく きょりかん', titleEn: 'Respectful Distance in Keigo', estimatedMinutes: 5, topic: 'Culture',
      sentences: [
        { jp: '敬語は単なる形式的なルールではなく、相手への尊重を適切に示すための道具だ。', reading: 'けいごは たんなる けいしきてきな ルールではなく、あいてへの そんちょうを てきせつに しめす ための どうぐだ。', romaji: 'Keigo wa tannaru keishikiteki na rūru dewa naku, aite e no sonchō o tekisetsu ni shimesu tame no dōgu da.', en: 'Keigo is not merely a rigid rule, but a tool for appropriately expressing respect toward the other person.' },
        { jp: '誤用を恐れて話さないよりも、誠実な態度で向き合うほうがはるかに好印象を与える。', reading: 'ごようを おそれて はなさない よりも、せいじつな たいどで むきあう ほうが はるかに こういんしょうを あたえる。', romaji: 'Goyō o osorete hanasanai yori mo, seijitsu na taido de mukiau hō ga haruka ni kōinshō o ataeru.', en: 'Rather than staying silent out of fear of mistakes, engaging sincerely leaves a far better impression.' },
      ],
      glossary: [
        { word: '尊重', reading: 'そんちょう', romaji: 'sonchō', meaning: 'respect', pos: 'noun' },
        { word: '誤用', reading: 'ごよう', romaji: 'goyō', meaning: 'misuse / error', pos: 'noun' },
        { word: '誠実', reading: 'せいじつ', romaji: 'seijitsu', meaning: 'sincere', pos: 'na-adj' },
      ],
      questions: [
        { prompt: '敬語を使ううえで筆者が最も重視しているのは？', options: ['完璧な暗記', '誠実な態度', '沈黙', 'カジュアルな口調'], answerIndex: 1, explanation: 'Sentence 2 champions 誠実な態度で向き合う over silence out of fear.' },
      ],
    },
  ],
  examQuestions: [
    { id: 'ex-n2-1', level: 'N2', section: 'kanji', prompt: '「傾向」の読み方は？', options: ['けいけん', 'けいこう', 'こうけい', 'きょうこう'], answerIndex: 1, explanation: '傾 + 向 = けいこう (tendency).' },
    { id: 'ex-n2-2', level: 'N2', section: 'kanji', prompt: '「把握」の意味は？', options: ['release', 'grasp / comprehend', 'interrupt', 'ignore'], answerIndex: 1, explanation: '把握 (はあく) means grasping thoroughly.' },
    { id: 'ex-n2-3', level: 'N2', section: 'vocab', prompt: 'ビジネスで「了解しました」より丁寧な表現は？', options: ['わかった', '承知いたしました', 'いいよ', 'そうかも'], answerIndex: 1, explanation: '承知いたしました is the standard humble business confirmation.' },
    { id: 'ex-n2-4', level: 'N2', section: 'vocab', prompt: '「抽象的」の対義語は？', options: ['効率的', '具体的', '圧倒的', '不可欠'], answerIndex: 1, explanation: '抽象的 (abstract) ↔ 具体的 (concrete).' },
    { id: 'ex-n2-5', level: 'N2', section: 'grammar', prompt: '「大雨（　）、試合は中止されませんでした。」', options: ['のおかげで', 'にもかかわらず', 'につれて', 'せいで'], answerIndex: 1, explanation: 'にもかかわらず = despite / in spite of (formal).' },
    { id: 'ex-n2-6', level: 'N2', section: 'grammar', prompt: '「景気が良くなる（　）、求人も増えています。」', options: ['につれて', 'にもかかわらず', 'ことから', 'ばかりでなく'], answerIndex: 0, explanation: 'につれて expresses proportional change.' },
    { id: 'ex-n2-7', level: 'N2', section: 'grammar', prompt: '「都合が悪く、予定を変更（　）得ません。」', options: ['しざるを', 'せざるを', 'するざるを', 'せずを'], answerIndex: 1, explanation: 'する conjugates irregularly to せざるを得ない.' },
    { id: 'ex-n2-8', level: 'N2', section: 'grammar', prompt: '「英語（　）、中国語も話せる。」', options: ['ばかりでなく', 'にもかかわらず', 'せいで', 'はずで'], answerIndex: 0, explanation: 'ばかりでなく = not only A, but also B.' },
    { id: 'ex-n2-9', level: 'N2', section: 'grammar', prompt: '「駅が近い（　）、この地域は人気がある。」', options: ['ことから', 'ざるを得ず', 'わりに', 'つつも'], answerIndex: 0, explanation: 'ことから states the objective basis/reason.' },
    { id: 'ex-n2-10', level: 'N2', section: 'reading', passage: '進捗を可視化することで、学習意欲を高く維持する傾向が確認されている。', prompt: '最も適切な要約はどれですか。', options: ['記録をつけるとやる気が落ちる', '進捗を見える化すると意欲を保ちやすい', '学習に可視化は関係ない', '短期暗記だけが重要だ'], answerIndex: 1, explanation: 'Visualizing progress sustains motivation.' },
    { id: 'ex-n2-11', level: 'N2', section: 'listening', audioText: 'ご提案いただいた企画ですが、予算面も考慮したうえで、前向きに検討させていただきます。', prompt: 'Listen: What is the speaker’s response?', options: ['Immediate rejection', 'Already signed', 'Will review positively considering budget', 'Asked to cancel'], answerIndex: 2, explanation: '前向きに検討 = positively consider, with budget factored in.' },
    { id: 'ex-n2-12', level: 'N2', section: 'listening', audioText: '雨天にもかかわらず、多くの方々にご来場いただき、誠にありがとうございました。', prompt: 'Listen: How was attendance despite the rain?', options: ['Nobody came', 'Many people attended', 'Moved to next month', 'Held indoors only for staff'], answerIndex: 1, explanation: '多くの方々にご来場いただき = many people attended.' },
  ],
};

export default n2;
