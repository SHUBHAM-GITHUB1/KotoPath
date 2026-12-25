import type { LevelPack } from '../../types/curriculum';

const n3: LevelPack = {
  level: 'N3',
  kanji: [
    { id: 'kj-n3-1', char: '感', level: 'N3', meanings: ['emotion', 'feeling', 'sense'], onyomi: ['カン'], kunyomi: [], strokes: 13, radical: '心', radicalName: 'Heart', components: [{ symbol: '咸', name: 'All / bite', meaning: 'touched deeply', role: 'phonetic' }, { symbol: '心', name: 'Heart', meaning: 'emotion', role: 'radical' }], mnemonic: 'When something touches every corner (咸) of your heart (心), you truly feel it.', strokeTip: 'Keep upper 咸 compact so the curved 心 anchors the bottom cleanly.', compounds: [{ word: '感謝', reading: 'かんしゃ', romaji: 'kansha', meaning: 'gratitude', pitch: 1 }, { word: '感想', reading: 'かんそう', romaji: 'kansō', meaning: 'impressions', pitch: 0 }], exampleSentence: { jp: '映画の感想を聞かせてください。', reading: 'えいがの かんそうを きかせてください。', romaji: 'Eiga no kansō o kikasete kudasai.', en: 'Please share your impressions of the movie.' } },
    { id: 'kj-n3-2', char: '想', level: 'N3', meanings: ['concept', 'idea', 'thought'], onyomi: ['ソウ'], kunyomi: ['おも.う'], strokes: 13, radical: '心', radicalName: 'Heart', components: [{ symbol: '相', name: 'Mutual / image', meaning: 'mental picture', role: 'phonetic' }, { symbol: '心', name: 'Heart', meaning: 'inner mind', role: 'radical' }], mnemonic: 'Holding an image (相) inside your heart (心) creates imagination and thought.', strokeTip: '相 (木 + 目) occupies the top two-thirds, 心 below.', compounds: [{ word: '想像', reading: 'そうぞう', romaji: 'sōzō', meaning: 'imagination', pitch: 0 }, { word: '理想', reading: 'りそう', romaji: 'risō', meaning: 'ideal', pitch: 0 }], exampleSentence: { jp: '想像以上に美しい景色でした。', reading: 'そうぞういじょうに うつくしい けしきでした。', romaji: 'Sōzō ijō ni utsukushii keshiki deshita.', en: 'It was a view more beautiful than I imagined.' } },
    { id: 'kj-n3-3', char: '決', level: 'N3', meanings: ['decide', 'settle'], onyomi: ['ケツ'], kunyomi: ['き.める', 'き.まる'], strokes: 7, radical: '氵', radicalName: 'Water (さんずい)', components: [{ symbol: '氵', name: 'Water', meaning: 'bursting channel', role: 'radical' }, { symbol: '夬', name: 'Breach', meaning: 'cutting through', role: 'phonetic' }], mnemonic: 'Water (氵) bursting through a dam decisively settles which direction it flows.', strokeTip: '3 curved water dots on left, then right 夬 with sweeping legs.', compounds: [{ word: '決める', reading: 'きめる', romaji: 'kimeru', meaning: 'to decide', pitch: 0 }, { word: '解決', reading: 'かいけつ', romaji: 'kaiketsu', meaning: 'resolution / solution', pitch: 0 }], exampleSentence: { jp: '問題を無事に解決しました。', reading: 'もんだいを ぶじに かいけつしました。', romaji: 'Mondai o buji ni kaiketsu shimashita.', en: 'We safely resolved the problem.' } },
    { id: 'kj-n3-4', char: '変', level: 'N3', meanings: ['change', 'strange'], onyomi: ['ヘン'], kunyomi: ['か.わる', 'か.える'], strokes: 9, radical: '夂', radicalName: 'Winter legs', components: [{ symbol: '亦', name: 'Shift', meaning: 'symmetrical sway', role: 'semantic' }, { symbol: '夂', name: 'Walk', meaning: 'moving on', role: 'radical' }], mnemonic: 'Everything shifts (亦) as time walks onward (夂).', strokeTip: 'Symmetric top lid + vertical lines + crossing 夂 base.', compounds: [{ word: '変わる', reading: 'かわる', romaji: 'kawaru', meaning: 'to change (intrans.)', pitch: 0 }, { word: '大変', reading: 'たいへん', romaji: 'taihen', meaning: 'tough / very', pitch: 0 }], exampleSentence: { jp: '最近、季節の変わり目ですね。', reading: 'さいきん、きせつの かわりめですね。', romaji: 'Saikin, kisetsu no kawarime desu ne.', en: 'We are right at the change of seasons lately.' } },
    { id: 'kj-n3-5', char: '実', level: 'N3', meanings: ['reality', 'truth', 'fruit'], onyomi: ['ジツ'], kunyomi: ['み', 'みの.る'], strokes: 8, radical: '宀', radicalName: 'Roof (うかんむり)', components: [{ symbol: '宀', name: 'Roof', meaning: 'granary', role: 'radical' }, { symbol: '夫', name: 'Person/wealth', meaning: 'stored harvest', role: 'semantic' }], mnemonic: 'A storehouse roof (宀) brimming with real harvest fruit.', strokeTip: 'Draw 宀 first, three neat stacked bars, central pierce, spreading legs.', compounds: [{ word: '実は', reading: 'じつは', romaji: 'jitsu wa', meaning: 'actually / to be honest', pitch: 2 }, { word: '実現', reading: 'じつげん', romaji: 'jitsugen', meaning: 'realization', pitch: 0 }], exampleSentence: { jp: '実は来月引っ越すんです。', reading: 'じつは らいげつ ひっこすんです。', romaji: 'Jitsu wa raigetsu hikkosu n desu.', en: 'Actually, I am moving next month.' } },
    { id: 'kj-n3-6', char: '必', level: 'N3', meanings: ['certainly', 'necessary'], onyomi: ['ヒツ'], kunyomi: ['かなら.ず'], strokes: 5, radical: '心', radicalName: 'Heart', components: [{ symbol: '心', name: 'Heart', meaning: 'resolve', role: 'radical' }, { symbol: 'ノ', name: 'Seal slash', meaning: 'decisive mark', role: 'semantic' }], mnemonic: 'A firm seal drawn straight across your heart (心) — certainty!', strokeTip: 'Dot, diagonal-sweep-cross, then outer curved heart bowl and two flanking dots.', compounds: [{ word: '必要', reading: 'ひつよう', romaji: 'hitsuyō', meaning: 'necessary', pitch: 0 }, { word: '必ず', reading: 'かならず', romaji: 'kanarazu', meaning: 'without fail', pitch: 0 }], exampleSentence: { jp: 'パスポートが必要です。', reading: 'パスポートが ひつようです。', romaji: 'Pasupōto ga hitsuyō desu.', en: 'A passport is required.' } },
    { id: 'kj-n3-7', char: '関', level: 'N3', meanings: ['connection', 'barrier', 'related'], onyomi: ['カン'], kunyomi: ['せき', 'かか.わる'], strokes: 14, radical: '門', radicalName: 'Gate (もんがまえ)', components: [{ symbol: '門', name: 'Double gate', meaning: 'checkpoint', role: 'radical' }, { symbol: '关', name: 'Bolt', meaning: 'connecting bar', role: 'semantic' }], mnemonic: 'A double city gate (門) bolted together connects what is inside and outside.', strokeTip: 'Draw both side pillars of 門 cleanly before filling inner 关.', compounds: [{ word: '関係', reading: 'かんけい', romaji: 'kankei', meaning: 'relationship', pitch: 0 }, { word: '関心', reading: 'かんしん', romaji: 'kanshin', meaning: 'interest / concern', pitch: 0 }], exampleSentence: { jp: '環境問題に関心を持っています。', reading: 'かんきょうもんだいに かんしんを もっています。', romaji: 'Kankyō mondai ni kanshin o motte imasu.', en: 'I take an interest in environmental issues.' } },
    { id: 'kj-n3-8', char: '係', level: 'N3', meanings: ['charge', 'duty', 'relate'], onyomi: ['ケイ'], kunyomi: ['かか.る', 'かかり'], strokes: 9, radical: '亻', radicalName: 'Person', components: [{ symbol: '亻', name: 'Person', meaning: 'staff member', role: 'radical' }, { symbol: '系', name: 'Lineage/thread', meaning: 'tied link', role: 'phonetic' }], mnemonic: 'A person (亻) linked by a thread (系) to a specific responsibility.', strokeTip: 'Slim 亻, then top slant over condensed 糸.', compounds: [{ word: '関係', reading: 'かんけい', romaji: 'kankei', meaning: 'connection', pitch: 0 }, { word: '係員', reading: 'かかりいん', romaji: 'kakariin', meaning: 'attendant in charge', pitch: 2 }], exampleSentence: { jp: '係員の指示に従ってください。', reading: 'かかりいんの しじに したがって ください。', romaji: 'Kakariin no shiji ni shitagatte kudasai.', en: 'Please follow the attendant’s instructions.' } },
    { id: 'kj-n3-9', char: '希', level: 'N3', meanings: ['hope', 'rare'], onyomi: ['キ'], kunyomi: ['まれ'], strokes: 7, radical: '巾', radicalName: 'Cloth (はば)', components: [{ symbol: 'メ', name: 'Cross stitch', meaning: 'weaving', role: 'semantic' }, { symbol: '布', name: 'Cloth', meaning: 'flag of hope', role: 'radical' }], mnemonic: 'A rare, fine woven banner (布) fluttering as a symbol of hope.', strokeTip: 'Cross X first, then horizontal + slant of 布, finishing with lower 巾.', compounds: [{ word: '希望', reading: 'きぼう', romaji: 'kibō', meaning: 'hope / aspiration', pitch: 0 }, { word: '希少', reading: 'きしょう', romaji: 'kishō', meaning: 'rare / scarce', pitch: 0 }], exampleSentence: { jp: '将来の希望を話しました。', reading: 'しょうらいの きぼうを はなしました。', romaji: 'Shōrai no kibō o hanashimashita.', en: 'I talked about my hopes for the future.' } },
    { id: 'kj-n3-10', char: '望', level: 'N3', meanings: ['hope', 'desire', 'look toward'], onyomi: ['ボウ', 'モウ'], kunyomi: ['のぞ.む'], strokes: 11, radical: '月', radicalName: 'Moon', components: [{ symbol: '亡', name: 'Stretch', meaning: 'gazing afar', role: 'phonetic' }, { symbol: '月', name: 'Moon', meaning: 'horizon', role: 'radical' }, { symbol: '王', name: 'Stand tall', meaning: 'tiptoeing', role: 'semantic' }], mnemonic: 'Standing tall (王) gazing toward the distant moon (月) in quiet hope.', strokeTip: 'Top left 亡, top right 月, centered wide 王 across base.', compounds: [{ word: '望む', reading: 'のぞむ', romaji: 'nozomu', meaning: 'to hope / wish', pitch: 0 }, { word: '展望', reading: 'てんぼう', romaji: 'tenbō', meaning: 'outlook / panoramic view', pitch: 0 }], exampleSentence: { jp: '平和な世界を望んでいます。', reading: 'へいわな せかいを のぞんでいます。', romaji: 'Heiwa na sekai o nozonde imasu.', en: 'I wish for a peaceful world.' } },
    { id: 'kj-n3-11', char: '信', level: 'N3', meanings: ['trust', 'believe', 'message'], onyomi: ['シン'], kunyomi: [], strokes: 9, radical: '亻', radicalName: 'Person', components: [{ symbol: '亻', name: 'Person', meaning: 'human', role: 'radical' }, { symbol: '言', name: 'Words', meaning: 'honest promise', role: 'semantic' }], mnemonic: 'A person (亻) who stands firmly behind their word (言) earns trust.', strokeTip: 'Slim 亻, cleanly stacked 言 on the right.', compounds: [{ word: '信じる', reading: 'しんじる', romaji: 'shinjiru', meaning: 'to believe', pitch: 3 }, { word: '自信', reading: 'じしん', romaji: 'jishin', meaning: 'self-confidence', pitch: 0 }], exampleSentence: { jp: '自分の努力を信じてください。', reading: 'じぶんの どりょくを しんじてください。', romaji: 'Jibun no doryoku o shinjite kudasai.', en: 'Please believe in your own effort.' } },
    { id: 'kj-n3-12', char: '努', level: 'N3', meanings: ['effort', 'exert', 'strive'], onyomi: ['ド'], kunyomi: ['つと.める'], strokes: 7, radical: '力', radicalName: 'Power', components: [{ symbol: '奴', name: 'Labor', meaning: 'hand at work', role: 'phonetic' }, { symbol: '力', name: 'Strength', meaning: 'sustained force', role: 'radical' }], mnemonic: 'Putting steady hand-to-work strength (力) into every task builds real effort.', strokeTip: '女 + 又 side by side on top, wide sweeping 力 below.', compounds: [{ word: '努力', reading: 'どりょく', romaji: 'doryoku', meaning: 'effort', pitch: 1 }, { word: '努める', reading: 'つとめる', romaji: 'tsutomeru', meaning: 'to strive', pitch: 3 }], exampleSentence: { jp: '毎日の小さな努力が実を結びます。', reading: 'まいにちの ちいさな どりょくが みを むすびます。', romaji: 'Mainichi no chiisana doryoku ga mi o musubimasu.', en: 'Small daily efforts bear fruit.' } },
    { id: 'kj-n3-13', char: '伝', level: 'N3', meanings: ['convey', 'transmit', 'tell'], onyomi: ['デン'], kunyomi: ['つた.える', 'つた.わる'], strokes: 6, radical: '亻', radicalName: 'Person', components: [{ symbol: '亻', name: 'Person', meaning: 'messenger', role: 'radical' }, { symbol: '云', name: 'Speak', meaning: 'message', role: 'semantic' }], mnemonic: 'A person (亻) passing a spoken message (云) onward to the next.', strokeTip: 'Left 亻, then two horizontal bars and curved ム.', compounds: [{ word: '伝える', reading: 'つたえる', romaji: 'tsutaeru', meaning: 'to convey', pitch: 0 }, { word: '伝統', reading: 'でんとう', romaji: 'dentō', meaning: 'tradition', pitch: 0 }], exampleSentence: { jp: '気持ちを言葉で伝えるのは大切です。', reading: 'きもちを ことばで つたえるのは たいせつです。', romaji: 'Kimochi o kotoba de tsutaeru no wa taisetsu desu.', en: 'Conveying your feelings in words matters.' } },
    { id: 'kj-n3-14', char: '続', level: 'N3', meanings: ['continue', 'follow'], onyomi: ['ゾク'], kunyomi: ['つづ.く', 'つづ.ける'], strokes: 13, radical: '糸', radicalName: 'Thread', components: [{ symbol: '糸', name: 'Thread', meaning: 'unbroken strand', role: 'radical' }, { symbol: '売', name: 'Sell/extend', meaning: 'carrying on', role: 'phonetic' }], mnemonic: 'Spinning an unbroken thread (糸) forward keeps the story going.', strokeTip: 'Slim 糸 on left, then clean 士 + 冖 + 儿 stack on right.', compounds: [{ word: '続ける', reading: 'つづける', romaji: 'tsuzukeru', meaning: 'to continue', pitch: 0 }, { word: '連続', reading: 'れんぞく', romaji: 'renzoku', meaning: 'consecutive', pitch: 0 }], exampleSentence: { jp: '十日間連続で勉強しました。', reading: 'とおかかん れんぞくで べんきょうしました。', romaji: 'Tōkakan renzoku de benkyō shimashita.', en: 'I studied for ten consecutive days.' } },
    { id: 'kj-n3-15', char: '残', level: 'N3', meanings: ['remain', 'leftover'], onyomi: ['ザン'], kunyomi: ['のこ.る', 'のこ.す'], strokes: 10, radical: '歹', radicalName: 'Fragment (かばねへん)', components: [{ symbol: '歹', name: 'Remainder', meaning: 'bones left', role: 'radical' }, { symbol: '戋', name: 'Two blades', meaning: 'shaved thin', role: 'phonetic' }], mnemonic: 'What remains after the rest is trimmed away.', strokeTip: 'Keep 歹 slim on left; on right draw stacked bars cleanly crossed by sweeping curve.', compounds: [{ word: '残念', reading: 'ざんねん', romaji: 'zannen', meaning: 'unfortunate / pity', pitch: 3 }, { word: '残業', reading: 'ざんぎょう', romaji: 'zangyō', meaning: 'overtime work', pitch: 0 }], exampleSentence: { jp: '来られなくて残念です。', reading: 'こられなくて ざんねんです。', romaji: 'Korarenakute zannen desu.', en: 'It is a pity you cannot come.' } },
    { id: 'kj-n3-16', char: '記', level: 'N3', meanings: ['record', 'write down'], onyomi: ['キ'], kunyomi: ['しる.す'], strokes: 10, radical: '言', radicalName: 'Speech', components: [{ symbol: '言', name: 'Words', meaning: 'spoken facts', role: 'radical' }, { symbol: '己', name: 'Self', meaning: 'phonetic キ / coil', role: 'phonetic' }], mnemonic: 'Preserving one’s own (己) words (言) permanently on paper.', strokeTip: 'Slim 言 radical on left, open clean 己 on right.', compounds: [{ word: '日記', reading: 'にっき', romaji: 'nikki', meaning: 'diary', pitch: 0 }, { word: '記事', reading: 'きじ', romaji: 'kiji', meaning: 'article', pitch: 1 }], exampleSentence: { jp: '日本語で短い記事を読みました。', reading: 'にほんごで みじかい きじを よみました。', romaji: 'Nihongo de mijikai kiji o yomimashita.', en: 'I read a short article in Japanese.' } },
  ],
  vocab: [
    { id: 'vb-n3-1', word: '影響', reading: 'えいきょう', romaji: 'eikyō', meaning: 'influence, effect', level: 'N3', pos: 'noun', category: 'Society', pitch: 0, register: 'neutral', example: { jp: '天気が予定に影響しました。', reading: 'てんきが よていに えいきょうしました。', romaji: 'Tenki ga yotei ni eikyō shimashita.', en: 'The weather affected our plans.' } },
    { id: 'vb-n3-2', word: '環境', reading: 'かんきょう', romaji: 'kankyō', meaning: 'environment', level: 'N3', pos: 'noun', category: 'Society', pitch: 0, register: 'neutral', example: { jp: '静かな環境で集中できます。', reading: 'しずかな かんきょうで しゅうちゅうできます。', romaji: 'Shizuka na kankyō de shūchū dekimasu.', en: 'I can focus in a quiet environment.' } },
    { id: 'vb-n3-3', word: '機会', reading: 'きかい', romaji: 'kikai', meaning: 'opportunity, chance', level: 'N3', pos: 'noun', category: 'Abstract', pitch: 2, register: 'neutral', note: 'Same reading as 機械 (machine)! Distinguish by context and kanji.', example: { jp: 'またお会いできる機会を楽しみにしています。', reading: 'また おあいできる きかいを たのしみに しています。', romaji: 'Mata oai dekiru kikai o tanoshimi ni shite imasu.', en: 'I look forward to a chance to meet you again.' } },
    { id: 'vb-n3-4', word: '目的', reading: 'もくてき', romaji: 'mokuteki', meaning: 'purpose, goal', level: 'N3', pos: 'noun', category: 'Abstract', pitch: 0, register: 'neutral', example: { jp: '学習の目的をはっきりさせましょう。', reading: 'がくしゅうの もくてきを はっきりさせましょう。', romaji: 'Gakushū no mokuteki o hakkiri sasemashō.', en: 'Let’s make our study purpose clear.' } },
    { id: 'vb-n3-5', word: '努力', reading: 'どりょく', romaji: 'doryoku', meaning: 'effort', level: 'N3', pos: 'noun', category: 'Growth', pitch: 1, register: 'neutral', example: { jp: 'あなたの努力はきっと報われます。', reading: 'あなたの どりょくは きっと むくわれます。', romaji: 'Anata no doryoku wa kitto mukuwaremasu.', en: 'Your effort will surely pay off.' } },
    { id: 'vb-n3-6', word: '解決', reading: 'かいけつ', romaji: 'kaiketsu', meaning: 'solution, settlement', level: 'N3', pos: 'noun', category: 'Problem Solving', pitch: 0, register: 'neutral', example: { jp: 'みんなで解決策を考えます。', reading: 'みんなで かいけつさくを かんがえます。', romaji: 'Minna de kaiketsusaku o kangaemasu.', en: 'Everyone will think of a solution together.' } },
    { id: 'vb-n3-7', word: '感謝', reading: 'かんしゃ', romaji: 'kansha', meaning: 'gratitude, thanks', level: 'N3', pos: 'noun', category: 'Feelings', pitch: 1, register: 'polite', example: { jp: 'いつも応援してくれて感謝しています。', reading: 'いつも おうえんしてくれて かんしゃしています。', romaji: 'Itsumo ōen shite kurete kansha shite imasu.', en: 'I am grateful for your constant support.' } },
    { id: 'vb-n3-8', word: '集中', reading: 'しゅうちゅう', romaji: 'shūchū', meaning: 'concentration, focus', level: 'N3', pos: 'noun', category: 'Study', pitch: 0, register: 'neutral', example: { jp: '二十五分間集中して勉強します。', reading: 'にじゅうごふんかん しゅうちゅうして べんきょうします。', romaji: 'Nijūgo-funkan shūchū shite benkyō shimasu.', en: 'I study with focus for 25 minutes.' } },
    { id: 'vb-n3-9', word: '比較', reading: 'ひかく', romaji: 'hikaku', meaning: 'comparison', level: 'N3', pos: 'noun', category: 'Analysis', pitch: 0, register: 'neutral', example: { jp: '二つの表現を比較しましょう。', reading: 'ふたつの ひょうげんを ひかくしましょう。', romaji: 'Futatsu no hyōgen o hikaku shimashō.', en: 'Let’s compare the two expressions.' } },
    { id: 'vb-n3-10', word: '表現', reading: 'ひょうげん', romaji: 'hyōgen', meaning: 'expression, phrasing', level: 'N3', pos: 'noun', category: 'Language', pitch: 3, register: 'neutral', example: { jp: '自然な日本語の表現を学びます。', reading: 'しぜんな にほんごの ひょうげんを まなびます。', romaji: 'Shizen na nihongo no hyōgen o manabimasu.', en: 'I learn natural Japanese expressions.' } },
    { id: 'vb-n3-11', word: '自然', reading: 'しぜん', romaji: 'shizen', meaning: 'nature / natural', level: 'N3', pos: 'na-adj', category: 'Nature', pitch: 0, register: 'neutral', example: { jp: 'とても自然な発音ですね。', reading: 'とても しぜんな はつおんですね。', romaji: 'Totemo shizen na hatsuon desu ne.', en: 'That is very natural pronunciation.' } },
    { id: 'vb-n3-12', word: '実は', reading: 'じつは', romaji: 'jitsu wa', meaning: 'actually, in fact', level: 'N3', pos: 'adverb', category: 'Conversation', pitch: 2, register: 'neutral', example: { jp: '実はまだ読んでいません。', reading: 'じつは まだ よんでいません。', romaji: 'Jitsu wa mada yonde imasen.', en: 'Actually, I haven’t read it yet.' } },
    { id: 'vb-n3-13', word: '徐々に', reading: 'じょじょに', romaji: 'jojo ni', meaning: 'gradually', level: 'N3', pos: 'adverb', category: 'Change', pitch: 1, register: 'formal', example: { jp: '徐々に慣れてきました。', reading: 'じょじょに なれてきました。', romaji: 'Jojo ni narete kimashita.', en: 'I have gradually gotten used to it.' } },
    { id: 'vb-n3-14', word: '諦める', reading: 'あきらめる', romaji: 'akirameru', meaning: 'to give up', level: 'N3', pos: 'verb-ichidan', category: 'Growth', pitch: 4, register: 'neutral', example: { jp: '最後まで諦めないでください。', reading: 'さいごまで あきらめないでください。', romaji: 'Saigo made akiramenaide kudasai.', en: 'Please do not give up until the end.' } },
    { id: 'vb-n3-15', word: '増える', reading: 'ふえる', romaji: 'fueru', meaning: 'to increase (intrans.)', level: 'N3', pos: 'verb-ichidan', category: 'Change', pitch: 2, register: 'neutral', example: { jp: '語彙が少しずつ増えています。', reading: 'ごいが すこしずつ ふえています。', romaji: 'Goi ga sukoshizutsu fuete imasu.', en: 'My vocabulary is increasing little by little.' } },
    { id: 'vb-n3-16', word: '減る', reading: 'へる', romaji: 'heru', meaning: 'to decrease (intrans.)', level: 'N3', pos: 'verb-godan', category: 'Change', pitch: 0, register: 'neutral', example: { jp: '間違いが減ってきました。', reading: 'まちがいが へってきました。', romaji: 'Machigai ga hette kimashita.', en: 'My mistakes have started decreasing.' } },
    { id: 'vb-n3-17', word: '確か', reading: 'たしか', romaji: 'tashika', meaning: 'certain / if I recall', level: 'N3', pos: 'na-adj', category: 'Conversation', pitch: 1, register: 'neutral', example: { jp: '確か三時に始まったはずです。', reading: 'たしか さんじに はじまったはずです。', romaji: 'Tashika san-ji ni hajimatta hazu desu.', en: 'If I recall correctly, it should have started at three.' } },
    { id: 'vb-n3-18', word: '印象', reading: 'いんしょう', romaji: 'inshō', meaning: 'impression', level: 'N3', pos: 'noun', category: 'Feelings', pitch: 0, register: 'neutral', example: { jp: '第一印象はとても大切です。', reading: 'だいいちいんしょうは とても たいせつです。', romaji: 'Daiichi inshō wa totemo taisetsu desu.', en: 'First impressions are very important.' } },
  ],
  grammar: [
    {
      id: 'gr-n3-1', pattern: '〜ようになる', reading: '〜ようになる', romaji: '~yō ni naru', title: 'Gradual Change in Ability or Habit', level: 'N3', tag: 'Change', register: 'neutral',
      formation: ['Verb dict. / Potential / ない-form', 'ようになる'],
      summary: 'Describes arriving at a new state, ability, or habit over time ("came to be able to / started to").',
      visualMetaphor: 'A smooth uphill ramp leading from "couldn’t before" to "can naturally now".',
      examples: [
        {
          jp: '漢字が読めるようになりました。', reading: 'かんじが よめるように なりました。', romaji: 'Kanji ga yomeru yō ni narimashita.', en: 'I became able to read kanji.',
          tokens: [
            { text: '漢字が', reading: 'かんじが', gloss: 'kanji SUBJ', role: 'subject' },
            { text: '読める', reading: 'よめる', gloss: 'can read', role: 'verb' },
            { text: 'ようになりました', gloss: 'came to be', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n3-2', pattern: '〜おかげで / 〜せいで', reading: '〜おかげで / 〜せいで', romaji: '~okage de / ~sei de', title: 'Positive vs Negative Attribution', level: 'N3', tag: 'Cause', register: 'neutral',
      formation: ['Plain Clause / Noun の', 'おかげで (thanks to) | せいで (blame)'],
      summary: 'Two sides of "because of": おかげで thanks a positive cause; せいで blames a negative outcome.',
      visualMetaphor: 'Two medals: golden gratitude ribbon (おかげで) vs storm-cloud blame arrow (せいで).',
      examples: [
        {
          jp: '先生のおかげで合格できました。', reading: 'せんせいの おかげで ごうかくできました。', romaji: 'Sensei no okage de gōkaku dekimashita.', en: 'Thanks to my teacher, I was able to pass.',
          tokens: [
            { text: '先生の', reading: 'せんせいの', gloss: 'teacher’s', role: 'modifier' },
            { text: 'おかげで', gloss: 'thanks to', role: 'connector' },
            { text: '合格できました', reading: 'ごうかくできました', gloss: 'could pass', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n3-3', pattern: '〜はずだ', reading: '〜はずだ', romaji: '~hazu da', title: 'Logical Expectation (Should Be)', level: 'N3', tag: 'Inference', register: 'neutral',
      formation: ['Plain Verb / い-adj / な-adj+な / Noun+の', 'はずだ'],
      summary: 'Signals a reasoned expectation grounded in evidence ("it is supposed to / should be").',
      visualMetaphor: 'Connecting two verified puzzle pieces and pointing confidently at the missing slot.',
      examples: [
        {
          jp: 'もうすぐ電車が来るはずです。', reading: 'もうすぐ でんしゃが くるはずです。', romaji: 'Mō sugu densha ga kuru hazu desu.', en: 'The train should be arriving soon.',
          tokens: [
            { text: 'もうすぐ', gloss: 'soon', role: 'time' },
            { text: '電車が', reading: 'でんしゃが', gloss: 'train SUBJ', role: 'subject' },
            { text: '来る', reading: 'くる', gloss: 'come', role: 'verb' },
            { text: 'はずです', gloss: 'should (expected)', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n3-4', pattern: '〜わけではない', reading: '〜わけではない', romaji: '~wake dewa nai', title: 'Partial Negation (Not Necessarily)', level: 'N3', tag: 'Nuance', register: 'neutral',
      formation: ['Plain Clause', 'わけではない'],
      summary: 'Softens an absolute conclusion: "It doesn’t mean that ~ / Not that I ~." Crucial for nuanced N3 reading!',
      visualMetaphor: 'A dimmer switch lowering a harsh black-and-white claim down to a thoughtful gray.',
      examples: [
        {
          jp: '日本料理が嫌いなわけではありません。', reading: 'にほんりょうりが きらいな わけでは ありません。', romaji: 'Nihon ryōri ga kirai na wake dewa arimasen.', en: 'It’s not that I dislike Japanese food.',
          tokens: [
            { text: '日本料理が', reading: 'にほんりょうりが', gloss: 'Japanese food', role: 'subject' },
            { text: '嫌いな', reading: 'きらいな', gloss: 'disliked', role: 'modifier' },
            { text: 'わけではありません', gloss: 'doesn’t mean that', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n3-5', pattern: '〜について / 〜にとって', reading: '〜について / 〜にとって', romaji: '~ni tsuite / ~ni totte', title: 'Topic Scope vs Perspective', level: 'N3', tag: 'Framing', register: 'neutral',
      formation: ['Noun', 'について (regarding) | にとって (from the viewpoint of)'],
      summary: 'について defines WHAT you are speaking/researching about; にとって defines WHO holds that evaluation or viewpoint.',
      visualMetaphor: 'について points at the subject under a microscope; にとって puts glasses on a specific observer.',
      examples: [
        {
          jp: '私にとって、読書は大切な時間です。', reading: 'わたしに とって、どくしょは たいせつな じかんです。', romaji: 'Watashi ni totte, dokusho wa taisetsu na jikan desu.', en: 'To me, reading is precious time.',
          tokens: [
            { text: '私にとって、', reading: 'わたしにとって', gloss: 'from my perspective', role: 'topic' },
            { text: '読書は', reading: 'どくしょは', gloss: 'reading TOPIC', role: 'subject' },
            { text: '大切な時間です', reading: 'たいせつなじかんです', gloss: 'is precious time', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n3-6', pattern: '〜ことにする / 〜ことになる', reading: '〜ことにする / 〜ことになる', romaji: '~koto ni suru / naru', title: 'Personal Decision vs Outcome Decided', level: 'N3', tag: 'Decisions', register: 'neutral',
      formation: ['Verb dict. / ない-form', 'ことにする (I decide) | ことになる (it was decided)'],
      summary: 'ことにする attributes the choice to your own will; ことになる presents it as decided by circumstances or a group.',
      visualMetaphor: 'Active hand flipping a switch (する) vs passive wind turning the weathervane (なる).',
      examples: [
        {
          jp: '来月から東京で働くことになりました。', reading: 'らいげつから とうきょうで はたらくことに なりました。', romaji: 'Raigetsu kara Tōkyō de hataraku koto ni narimashita.', en: 'It has been decided that I will work in Tokyo from next month.',
          tokens: [
            { text: '来月から', reading: 'らいげつから', gloss: 'from next month', role: 'time' },
            { text: '東京で', reading: 'とうきょうで', gloss: 'in Tokyo', role: 'location' },
            { text: '働く', reading: 'はたらく', gloss: 'work', role: 'verb' },
            { text: 'ことになりました', gloss: 'it turned out / decided', role: 'grammar' },
          ]
        }
      ]
    },
  ],
  readings: [
    {
      id: 'rd-n3-1', level: 'N3', title: '言葉のニュアンス', titleReading: 'ことばの ニュアンス', titleEn: 'The Subtlety of Nuance', estimatedMinutes: 4, topic: 'Language',
      sentences: [
        { jp: '日本語を勉強し始めたころ、直訳すれば通じると思っていました。', reading: 'にほんごを べんきょうしはじめた ころ、ちょくやくすれば つうじると おもっていました。', romaji: 'Nihongo o benkyō shihajimeta koro, chokuyaku sureba tsūjiru to omotte imashita.', en: 'When I first began studying Japanese, I thought literal translation would get my point across.' },
        { jp: 'しかし実際には、同じ意味でも場面によって自然な表現が変わることに気づきました。', reading: 'しかし じっさいには、おなじ いみでも ばめんによって しぜんな ひょうげんが かわることに きづきました。', romaji: 'Shikashi jissai ni wa, onaji imi demo bamen ni yotte shizen na hyōgen ga kawaru koto ni kizukimashita.', en: 'In reality, however, I noticed that natural expressions shift by context even for the same meaning.' },
        { jp: '文章をたくさん読むうちに、少しずつ言葉の使い分けができるようになりました。', reading: 'ぶんしょうを たくさん よむうちに、すこしずつ ことばの つかいわけが できるように なりました。', romaji: 'Bunshō o takusan yomu uchi ni, sukoshizutsu kotoba no tsukaiwake ga dekiru yō ni narimashita.', en: 'While reading many passages, I gradually became able to choose the right wording for each context.' },
      ],
      glossary: [
        { word: '直訳', reading: 'ちょくやく', romaji: 'chokuyaku', meaning: 'literal translation', pos: 'noun' },
        { word: '場面', reading: 'ばめん', romaji: 'bamen', meaning: 'situation / scene', pos: 'noun' },
        { word: '使い分け', reading: 'つかいわけ', romaji: 'tsukaiwake', meaning: 'using appropriately by context', pos: 'noun' },
      ],
      questions: [
        { prompt: '筆者が気づいたことは何ですか。', options: ['直訳が一番自然だ', '場面によって自然な表現が変わる', '文法は覚える必要がない', '漢字は読めないほうがいい'], answerIndex: 1, explanation: 'Sentence 2 explicitly states 場面によって自然な表現が変わることに気づきました.' },
      ],
    },
    {
      id: 'rd-n3-2', level: 'N3', title: '集中のコツ', titleReading: 'しゅうちゅうの コツ', titleEn: 'The Secret to Deep Focus', estimatedMinutes: 4, topic: 'Productivity',
      sentences: [
        { jp: '長時間机に向かっているからといって、必ずしも効率がいいわけではありません。', reading: 'ちょうじかん つくえに むかっている からといって、かならずしも こうりつが いい わけでは ありません。', romaji: 'Chōjikan tsukue ni mukatte iru kara to itte, kanarazushimo kōritsu ga ii wake dewa arimasen.', en: 'Just because you sit at a desk for long hours does not necessarily mean you are efficient.' },
        { jp: '短い休憩をはさみながら取り組むおかげで、記憶が定着しやすくなります。', reading: 'みじかい きゅうけいを はさみながら とりくむ おかげで、きおくが ていちゃくしやすく なります。', romaji: 'Mijikai kyūkei o hasaminagara torikumu okage de, kioku ga teichaku shiyasuku narimasu.', en: 'Thanks to weaving in short breaks as you work, memories become much easier to retain.' },
      ],
      glossary: [
        { word: '効率', reading: 'こうりつ', romaji: 'kōritsu', meaning: 'efficiency', pos: 'noun' },
        { word: '定着', reading: 'ていちゃく', romaji: 'teichaku', meaning: 'retention / taking root', pos: 'noun' },
      ],
      questions: [
        { prompt: '記憶が定着しやすくなる理由は何ですか。', options: ['一晩中勉強するから', '短い休憩をはさみながら取り組むから', '全く休まないから', '朝早く寝るから'], answerIndex: 1, explanation: 'Sentence 2 attributes better retention to taking short breaks (短い休憩をはさみながら).' },
      ],
    },
    {
      id: 'rd-n3-3', level: 'N3', title: '地域の小さな変化', titleReading: 'ちいきの ちいさな へんか', titleEn: 'Small Shifts in a Neighborhood', estimatedMinutes: 4, topic: 'Society',
      sentences: [
        { jp: '最近、駅前の古い商店街に若い店主の店が増えてきました。', reading: 'さいきん、えきまえの ふるい しょうてんがいに わかい てんしゅの みせが ふえてきました。', romaji: 'Saikin, ekimae no furui shōtengai ni wakai tenshu no mise ga fuete kimashita.', en: 'Recently, shops run by young owners have been increasing in the old shopping street by the station.' },
        { jp: '地域の人にとって、世代を超えて交流できる場所があるのは大きな魅力です。', reading: 'ちいきの ひとに とって、せだいを こえて こうりゅうできる ばしょが あるのは おおきな みりょくです。', romaji: 'Chiiki no hito ni totte, sedai o koete kōryū dekiru basho ga aru no wa ōkina miryoku desu.', en: 'For local residents, having a place to connect across generations is a huge attraction.' },
      ],
      glossary: [
        { word: '商店街', reading: 'しょうてんがい', romaji: 'shōtengai', meaning: 'shopping street', pos: 'noun' },
        { word: '交流', reading: 'こうりゅう', romaji: 'kōryū', meaning: 'exchange / interaction', pos: 'noun' },
        { word: '魅力', reading: 'みりょく', romaji: 'miryoku', meaning: 'charm / appeal', pos: 'noun' },
      ],
      questions: [
        { prompt: '商店街で何が起きていますか。', options: ['店が全部閉まった', '若い店主の店が増えてきた', '駅がなくなった', '車が走れなくなった'], answerIndex: 1, explanation: 'Sentence 1 says 若い店主の店が増えてきました.' },
      ],
    },
  ],
  examQuestions: [
    { id: 'ex-n3-1', level: 'N3', section: 'kanji', prompt: '「感謝」の読み方は？', options: ['かんそう', 'かんしゃ', 'かんしん', 'かんじょう'], answerIndex: 1, explanation: '感謝 = かんしゃ (gratitude).' },
    { id: 'ex-n3-2', level: 'N3', section: 'kanji', prompt: '「伝統」の意味は？', options: ['resolution', 'tradition', 'imagination', 'comparison'], answerIndex: 1, explanation: '伝統 (でんとう) = tradition.' },
    { id: 'ex-n3-3', level: 'N3', section: 'vocab', prompt: '「少しずつ」に近い副詞は？', options: ['急に', '徐々に', '必ず', '実は'], answerIndex: 1, explanation: '徐々に (jojo ni) means gradually.' },
    { id: 'ex-n3-4', level: 'N3', section: 'vocab', prompt: '「問題を（　）する。」', options: ['解決', '感想', '印象', '希望'], answerIndex: 0, explanation: '解決する = solve / resolve a problem.' },
    { id: 'ex-n3-5', level: 'N3', section: 'grammar', prompt: '「毎日練習して、やっと弾ける（　）なりました。」', options: ['ことに', 'そうに', 'ように', 'ために'], answerIndex: 2, explanation: '〜ようになる describes a gradual change in ability.' },
    { id: 'ex-n3-6', level: 'N3', section: 'grammar', prompt: '「先生の（　）で無事に合格できました。」', options: ['せい', 'おかげ', 'はず', 'わけ'], answerIndex: 1, explanation: 'Use おかげで for thanking a positive cause.' },
    { id: 'ex-n3-7', level: 'N3', section: 'grammar', prompt: '「高いからといって、いいものだとは限らない（　）。」', options: ['わけだ', 'わけではない', 'はずだ', 'ことにする'], answerIndex: 1, explanation: 'わけではない marks partial negation ("doesn’t necessarily mean").' },
    { id: 'ex-n3-8', level: 'N3', section: 'grammar', prompt: '「私（　）、家族が一番大切です。」', options: ['について', 'にとって', 'に対して', 'によって'], answerIndex: 1, explanation: 'にとって sets personal evaluation perspective ("to me").' },
    { id: 'ex-n3-9', level: 'N3', section: 'grammar', prompt: '「来月から海外支店で働くことに（　）。」 (company decision)', options: ['しました', 'なりました', 'おきました', 'みました'], answerIndex: 1, explanation: 'ことになる expresses an outcome decided by external factors/organization.' },
    { id: 'ex-n3-10', level: 'N3', section: 'reading', passage: '長時間勉強したからといって、必ずしも記憶に残るわけではありません。短い休憩を入れることが効果的です。', prompt: '筆者の主張に合うのはどれですか。', options: ['休憩は不要だ', '長時間勉強すれば十分だ', '短い休憩が記憶に効果的だ', '毎日十時間机に向かうべきだ'], answerIndex: 2, explanation: 'The author recommends short breaks for better retention.' },
    { id: 'ex-n3-11', level: 'N3', section: 'listening', audioText: '実は来月から大阪へ転勤することになったんです。えっ、そうなんですか。寂しくなりますね。', prompt: 'Listen: What is happening next month?', options: ['A vacation to Osaka', 'A job transfer to Osaka', 'A friend visiting from Osaka', 'Buying a house in Osaka'], answerIndex: 1, explanation: '転勤 (てんきん) means job transfer.' },
    { id: 'ex-n3-12', level: 'N3', section: 'listening', audioText: '田中さんが送ってくれた資料のおかげで、会議の準備が予定より早く終わりました。', prompt: 'Listen: Why did prep finish early?', options: ['The meeting was cancelled', 'Tanaka sent helpful materials', 'It rained outside', 'Everyone stayed overnight'], answerIndex: 1, explanation: '田中さんが送ってくれた資料のおかげで (thanks to the materials Tanaka sent).' },
  ],
};

export default n3;
