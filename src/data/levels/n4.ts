import type { LevelPack } from '../../types/curriculum';

const n4: LevelPack = {
  level: 'N4',
  kanji: [
    { id: 'kj-n4-1', char: '会', level: 'N4', meanings: ['meet', 'society'], onyomi: ['カイ'], kunyomi: ['あ.う'], strokes: 6, radical: '人', radicalName: 'Person', components: [{ symbol: '人', name: 'Roof', meaning: 'gathering hall', role: 'radical' }, { symbol: '云', name: 'Clouds/words', meaning: 'voices rising', role: 'semantic' }], mnemonic: 'People gather under one roof (人) sharing words (云) — a meeting!', strokeTip: 'Top roof sweeping wide, then inner two bars and hooked base.', compounds: [{ word: '会う', reading: 'あう', romaji: 'au', meaning: 'to meet', pitch: 1 }, { word: '会社', reading: 'かいしゃ', romaji: 'kaisha', meaning: 'company', pitch: 0 }, { word: '会話', reading: 'かいわ', romaji: 'kaiwa', meaning: 'conversation', pitch: 0 }], exampleSentence: { jp: '週末に友達と会います。', reading: 'しゅうまつに ともだちと あいます。', romaji: 'Shūmatsu ni tomodachi to aimasu.', en: 'I will meet my friend this weekend.' } },
    { id: 'kj-n4-2', char: '社', level: 'N4', meanings: ['company', 'shrine'], onyomi: ['シャ'], kunyomi: ['やしろ'], strokes: 7, radical: '示', radicalName: 'Altar (しめすへん)', components: [{ symbol: '礻', name: 'Altar', meaning: 'sacred', role: 'radical' }, { symbol: '土', name: 'Earth', meaning: 'ground', role: 'semantic' }], mnemonic: 'An altar (礻) on the sacred earth (土) — a Shinto shrine and village community.', strokeTip: 'Keep the 礻 radical (4 strokes) compact on the left, then 土.', compounds: [{ word: '会社員', reading: 'かいしゃいん', romaji: 'kaishain', meaning: 'office worker', pitch: 3 }, { word: '神社', reading: 'じんじゃ', romaji: 'jinja', meaning: 'Shinto shrine', pitch: 1 }, { word: '社会', reading: 'しゃかい', romaji: 'shakai', meaning: 'society', pitch: 1 }], exampleSentence: { jp: '正月に神社へ行きます。', reading: 'しょうがつに じんじゃへ いきます。', romaji: 'Shōgatsu ni jinja e ikimasu.', en: 'I go to a shrine on New Year’s.' } },
    { id: 'kj-n4-3', char: '病', level: 'N4', meanings: ['illness', 'sick'], onyomi: ['ビョウ'], kunyomi: ['や.む', 'やまい'], strokes: 10, radical: '疒', radicalName: 'Sickness (やまいだれ)', components: [{ symbol: '疒', name: 'Bed/roof', meaning: 'sickbed', role: 'radical' }, { symbol: '丙', name: 'Third', meaning: 'phonetic cue / flame', role: 'phonetic' }], mnemonic: 'Resting under a feverish sickbed canopy (疒).', strokeTip: 'Build the entire 疒 enclosure first before placing 丙 inside.', compounds: [{ word: '病院', reading: 'びょういん', romaji: 'byōin', meaning: 'hospital', pitch: 0 }, { word: '病気', reading: 'びょうき', romaji: 'byōki', meaning: 'illness', pitch: 0 }], exampleSentence: { jp: '病気で会社を休みました。', reading: 'びょうきで かいしゃを やすみました。', romaji: 'Byōki de kaisha o yasumimashita.', en: 'I took off work because of illness.' } },
    { id: 'kj-n4-4', char: '院', level: 'N4', meanings: ['institution', 'hospital'], onyomi: ['イン'], kunyomi: [], strokes: 10, radical: '阝', radicalName: 'Mound (こざとへん)', components: [{ symbol: '阝', name: 'Hill/wall', meaning: 'walled compound', role: 'radical' }, { symbol: '完', name: 'Complete', meaning: 'whole recovery / phonetic', role: 'phonetic' }], mnemonic: 'A walled compound (阝) where you recover completely (完).', strokeTip: 'Slim left 阝, then roof 宀 over 元.', compounds: [{ word: '大学院', reading: 'だいがくいん', romaji: 'daigakuin', meaning: 'graduate school', pitch: 4 }, { word: '入院', reading: 'にゅういん', romaji: 'nyūin', meaning: 'hospitalization', pitch: 0 }], exampleSentence: { jp: '兄は大学院で研究しています。', reading: 'あには だいがくいんで けんきゅうしています。', romaji: 'Ani wa daigakuin de kenkyū shite imasu.', en: 'My brother is doing research in grad school.' } },
    { id: 'kj-n4-5', char: '思', level: 'N4', meanings: ['think', 'feel'], onyomi: ['シ'], kunyomi: ['おも.う'], strokes: 9, radical: '心', radicalName: 'Heart (こころ)', components: [{ symbol: '田', name: 'Rice field / brain', meaning: 'mind grid', role: 'semantic' }, { symbol: '心', name: 'Heart', meaning: 'emotion & thought', role: 'radical' }], mnemonic: 'Your mind-grid (田) resting directly over your heart (心): deep thinking!', strokeTip: 'Complete 田 symmetrically first, then draw the wide curved 心 below.', compounds: [{ word: '思う', reading: 'おもう', romaji: 'omou', meaning: 'to think', pitch: 2 }, { word: '思い出', reading: 'おもいで', romaji: 'omoide', meaning: 'memory', pitch: 0 }], exampleSentence: { jp: '明日は晴れると思います。', reading: 'あしたは はれると おもいます。', romaji: 'Ashita wa hareru to omoimasu.', en: 'I think it will be sunny tomorrow.' } },
    { id: 'kj-n4-6', char: '知', level: 'N4', meanings: ['know', 'wisdom'], onyomi: ['チ'], kunyomi: ['し.る'], strokes: 8, radical: '矢', radicalName: 'Arrow (や)', components: [{ symbol: '矢', name: 'Arrow', meaning: 'straight fast', role: 'radical' }, { symbol: '口', name: 'Mouth', meaning: 'speak accurately', role: 'semantic' }], mnemonic: 'Speaking (口) as straight and sharp as an arrow (矢) means you truly know.', strokeTip: 'Left 矢 (5 strokes), then crisp square 口 positioned slightly lower on right.', compounds: [{ word: '知る', reading: 'しる', romaji: 'shiru', meaning: 'to know / learn', pitch: 0 }, { word: '知識', reading: 'ちしき', romaji: 'chishiki', meaning: 'knowledge', pitch: 1 }], exampleSentence: { jp: '彼の電話番号を知っていますか。', reading: 'かれの でんわばんごうを しっていますか。', romaji: 'Kare no denwa bangō o shitte imasu ka.', en: 'Do you know his phone number?' } },
    { id: 'kj-n4-7', char: '作', level: 'N4', meanings: ['make', 'create'], onyomi: ['サク', 'サ'], kunyomi: ['つく.る'], strokes: 7, radical: '亻', radicalName: 'Person (にんべん)', components: [{ symbol: '亻', name: 'Person', meaning: 'craftsperson', role: 'radical' }, { symbol: '乍', name: 'Saw/start', meaning: 'cutting wood', role: 'phonetic' }], mnemonic: 'A person (亻) crafting timber into something new.', strokeTip: 'Draw 亻 cleanly, then top slant, horizontal bar, vertical stem, two lower ribs.', compounds: [{ word: '作る', reading: 'つくる', romaji: 'tsukuru', meaning: 'to make', pitch: 2 }, { word: '作文', reading: 'さくぶん', romaji: 'sakubun', meaning: 'essay / composition', pitch: 0 }], exampleSentence: { jp: '自分でカレーを作りました。', reading: 'じぶんで カレーを つくりました。', romaji: 'Jibun de karē o tsukurimashita.', en: 'I made curry myself.' } },
    { id: 'kj-n4-8', char: '使', level: 'N4', meanings: ['use', 'envoy'], onyomi: ['シ'], kunyomi: ['つか.う'], strokes: 8, radical: '亻', radicalName: 'Person', components: [{ symbol: '亻', name: 'Person', meaning: 'user', role: 'radical' }, { symbol: '吏', name: 'Official', meaning: 'delegated task', role: 'phonetic' }], mnemonic: 'A person (亻) delegating an official (吏) to use a tool effectively.', strokeTip: '亻 on left; on right top bar, 口, then long cross-sweeps.', compounds: [{ word: '使う', reading: 'つかう', romaji: 'tsukau', meaning: 'to use', pitch: 0 }, { word: '大使館', reading: 'たいしかん', romaji: 'taishikan', meaning: 'embassy', pitch: 3 }], exampleSentence: { jp: 'このパソコンを使ってもいいですか。', reading: 'この パソコンを つかっても いいですか。', romaji: 'Kono pasokon o tsukattemo ii desu ka.', en: 'May I use this computer?' } },
    { id: 'kj-n4-9', char: '始', level: 'N4', meanings: ['begin', 'start'], onyomi: ['シ'], kunyomi: ['はじ.める', 'はじ.まる'], strokes: 8, radical: '女', radicalName: 'Woman (おんなへん)', components: [{ symbol: '女', name: 'Woman', meaning: 'origin of life', role: 'radical' }, { symbol: '台', name: 'Platform', meaning: 'phonetic シ', role: 'phonetic' }], mnemonic: 'Every new story begins on a stage (台) with life’s origin (女).', strokeTip: 'Compact 女 on the left, then ム stacked above 口.', compounds: [{ word: '始める', reading: 'はじめる', romaji: 'hajimeru', meaning: 'to start (trans.)', pitch: 0 }, { word: '開始', reading: 'かいし', romaji: 'kaishi', meaning: 'commencement', pitch: 0 }], exampleSentence: { jp: '九時から試験を始めます。', reading: 'くじから しけんを はじめます。', romaji: 'Ku-ji kara shiken o hajimemasu.', en: 'We will start the exam at 9.' } },
    { id: 'kj-n4-10', char: '終', level: 'N4', meanings: ['end', 'finish'], onyomi: ['シュウ'], kunyomi: ['お.わる', 'お.える'], strokes: 11, radical: '糸', radicalName: 'Thread (いとへん)', components: [{ symbol: '糸', name: 'Thread', meaning: 'tying off', role: 'radical' }, { symbol: '冬', name: 'Winter', meaning: 'end of year', role: 'semantic' }], mnemonic: 'Winter (冬) ties off the final knot of the year’s thread (糸).', strokeTip: 'Slim 糸 (6 strokes), then 冬 with two lower stacked ice dots.', compounds: [{ word: '終わる', reading: 'おわる', romaji: 'owaru', meaning: 'to end (intrans.)', pitch: 0 }, { word: '最終', reading: 'さいしゅう', romaji: 'saishū', meaning: 'final / last', pitch: 0 }], exampleSentence: { jp: '仕事は五時に終わります。', reading: 'しごとは ごじに おわります。', romaji: 'Shigoto wa go-ji ni owarimasu.', en: 'Work finishes at five.' } },
    { id: 'kj-n4-11', char: '旅', level: 'N4', meanings: ['trip', 'travel'], onyomi: ['リョ'], kunyomi: ['たび'], strokes: 10, radical: '方', radicalName: 'Direction (かたへん)', components: [{ symbol: '方', name: 'Direction', meaning: 'banner', role: 'radical' }, { symbol: '𠂉', name: 'Traveler', meaning: 'walking under flag', role: 'semantic' }], mnemonic: 'Travelers marching beneath a swaying banner toward a new direction (方).', strokeTip: 'Draw 方 first, then upper flag hook, and lower sweeping person strokes.', compounds: [{ word: '旅行', reading: 'りょこう', romaji: 'ryokō', meaning: 'travel', pitch: 0 }, { word: '旅館', reading: 'りょかん', romaji: 'ryokan', meaning: 'Japanese inn', pitch: 0 }], exampleSentence: { jp: '春に京都の旅館へ泊まります。', reading: 'はるに きょうとの りょかんへ とまります。', romaji: 'Haru ni Kyōto no ryokan e tomarimasu.', en: 'In spring I will stay at a ryokan in Kyoto.' } },
    { id: 'kj-n4-12', char: '味', level: 'N4', meanings: ['taste', 'flavor'], onyomi: ['ミ'], kunyomi: ['あじ', 'あじ.わう'], strokes: 8, radical: '口', radicalName: 'Mouth', components: [{ symbol: '口', name: 'Mouth', meaning: 'tasting', role: 'radical' }, { symbol: '未', name: 'Not yet', meaning: 'phonetic ミ', role: 'phonetic' }], mnemonic: 'Savoring something on the mouth (口) that is not yet (未) swallowed.', strokeTip: 'Small raised 口 on left, then 未 (shorter upper bar, wider lower bar!).', compounds: [{ word: '意味', reading: 'いみ', romaji: 'imi', meaning: 'meaning', pitch: 1 }, { word: '趣味', reading: 'しゅみ', romaji: 'shumi', meaning: 'hobby', pitch: 1 }], exampleSentence: { jp: 'この言葉の意味を教えてください。', reading: 'この ことばの いみを おしえてください。', romaji: 'Kono kotoba no imi o oshiete kudasai.', en: 'Please tell me the meaning of this word.' } },
    { id: 'kj-n4-13', char: '急', level: 'N4', meanings: ['hurry', 'steep', 'sudden'], onyomi: ['キュウ'], kunyomi: ['いそ.ぐ'], strokes: 9, radical: '心', radicalName: 'Heart', components: [{ symbol: '𠂊', name: 'Hand', meaning: 'grabbing', role: 'semantic' }, { symbol: 'ヨ', name: 'Clutch', meaning: 'gripping tight', role: 'semantic' }, { symbol: '心', name: 'Heart', meaning: 'racing pulse', role: 'radical' }], mnemonic: 'When a hand grabs onto urgency, your heart (心) races — hurry!', strokeTip: 'Top roof angle, ヨ middle, wide Heart 心 beneath.', compounds: [{ word: '急ぐ', reading: 'いそぐ', romaji: 'isogu', meaning: 'to hurry', pitch: 2 }, { word: '急行', reading: 'きゅうこう', romaji: 'kyūkō', meaning: 'express train', pitch: 0 }], exampleSentence: { jp: '急がないと遅れますよ。', reading: 'いそがないと おくれますよ。', romaji: 'Isoganai to okuremasu yo.', en: 'If we don’t hurry, we’ll be late!' } },
    { id: 'kj-n4-14', char: '貸', level: 'N4', meanings: ['lend', 'rent out'], onyomi: ['タイ'], kunyomi: ['か.す'], strokes: 12, radical: '貝', radicalName: 'Shell/money (かい)', components: [{ symbol: '代', name: 'Replace', meaning: 'substitute / phonetic', role: 'phonetic' }, { symbol: '貝', name: 'Money shell', meaning: 'value', role: 'radical' }], mnemonic: 'Handing over value (貝) temporarily for someone to use in your place (代).', strokeTip: '代 cleanly across the top half, balanced 貝 underneath.', compounds: [{ word: '貸す', reading: 'かす', romaji: 'kasu', meaning: 'to lend', pitch: 0 }, { word: '賃貸', reading: 'ちんたい', romaji: 'chintai', meaning: 'rental lease', pitch: 1 }], exampleSentence: { jp: '傘を貸していただけますか。', reading: 'かさを かして いただけますか。', romaji: 'Kasa o kashite itadakemasu ka.', en: 'Could you lend me an umbrella?' } },
    { id: 'kj-n4-15', char: '借', level: 'N4', meanings: ['borrow', 'rent'], onyomi: ['シャク'], kunyomi: ['か.りる'], strokes: 10, radical: '亻', radicalName: 'Person', components: [{ symbol: '亻', name: 'Person', meaning: 'borrower', role: 'radical' }, { symbol: '昔', name: 'Long ago', meaning: 'time borrowed', role: 'phonetic' }], mnemonic: 'A person (亻) borrowing something passed down from long ago (昔).', strokeTip: '亻 on left, 昔 (stacked horizontal grid over 日) on right.', compounds: [{ word: '借りる', reading: 'かりる', romaji: 'kariru', meaning: 'to borrow', pitch: 0 }, { word: '借金', reading: 'しゃっきん', romaji: 'shakkin', meaning: 'debt', pitch: 3 }], exampleSentence: { jp: '図書館で辞書を借りました。', reading: 'としょかんで じしょを かりました。', romaji: 'Toshokan de jisho o karimashita.', en: 'I borrowed a dictionary from the library.' } },
    { id: 'kj-n4-16', char: '運', level: 'N4', meanings: ['carry', 'transport', 'luck'], onyomi: ['ウン'], kunyomi: ['はこ.ぶ'], strokes: 12, radical: '辶', radicalName: 'Road (しんにょう)', components: [{ symbol: '軍', name: 'Army/wheel', meaning: 'wagon', role: 'phonetic' }, { symbol: '辶', name: 'Road', meaning: 'movement', role: 'radical' }], mnemonic: 'A covered wagon (軍) rolling down the road (辶) carries goods — and fortune!', strokeTip: 'Always draw 軍 first, then wrap the sweeping 辶 road stroke LAST.', compounds: [{ word: '運転', reading: 'うんてん', romaji: 'unten', meaning: 'driving', pitch: 0 }, { word: '運動', reading: 'うんどう', romaji: 'undō', meaning: 'exercise', pitch: 0 }], exampleSentence: { jp: '健康のために毎日運動します。', reading: 'けんこうの ために まいにち うんどうします。', romaji: 'Kenkō no tame ni mainichi undō shimasu.', en: 'I exercise every day for my health.' } },
    { id: 'kj-n4-17', char: '動', level: 'N4', meanings: ['move', 'motion'], onyomi: ['ドウ'], kunyomi: ['うご.く', 'うご.かす'], strokes: 11, radical: '力', radicalName: 'Power (ちから)', components: [{ symbol: '重', name: 'Heavy', meaning: 'weight', role: 'semantic' }, { symbol: '力', name: 'Power', meaning: 'muscle force', role: 'radical' }], mnemonic: 'It takes real power (力) to move something heavy (重).', strokeTip: 'Complete 重 compactly on left, then sweep 力 dynamically on right.', compounds: [{ word: '動く', reading: 'うごく', romaji: 'ugoku', meaning: 'to move', pitch: 2 }, { word: '動物', reading: 'どうぶつ', romaji: 'dōbutsu', meaning: 'animal', pitch: 0 }], exampleSentence: { jp: '動物園へ行きたいです。', reading: 'どうぶつえんへ いきたいです。', romaji: 'Dōbutsuen e ikitai desu.', en: 'I want to go to the zoo.' } },
    { id: 'kj-n4-18', char: '建', level: 'N4', meanings: ['build', 'construct'], onyomi: ['ケン'], kunyomi: ['た.てる', 'た.つ'], strokes: 9, radical: '廴', radicalName: 'Long stride (えんにょう)', components: [{ symbol: '聿', name: 'Brush/plans', meaning: 'blueprints', role: 'semantic' }, { symbol: '廴', name: 'Foundation', meaning: 'long stride base', role: 'radical' }], mnemonic: 'Drafting a blueprint (聿) and laying a sweeping foundation (廴) builds a structure.', strokeTip: 'Draw 聿 carefully first, then cradle it with 廴 last.', compounds: [{ word: '建物', reading: 'たてもの', romaji: 'tatemono', meaning: 'building', pitch: 2 }, { word: '建築', reading: 'けんちく', romaji: 'kenchiku', meaning: 'architecture', pitch: 0 }], exampleSentence: { jp: 'あの高い建物はホテルです。', reading: 'あの たかい たてものは ホテルです。', romaji: 'Ano takai tatemono wa hoteru desu.', en: 'That tall building is a hotel.' } },
    { id: 'kj-n4-19', char: '音', level: 'N4', meanings: ['sound', 'noise'], onyomi: ['オン', 'イン'], kunyomi: ['おと', 'ね'], strokes: 9, radical: '音', radicalName: 'Sound (おと)', components: [{ symbol: '立', name: 'Stand', meaning: 'rising voice', role: 'semantic' }, { symbol: '日', name: 'Sun/mouth', meaning: 'resonance box', role: 'semantic' }], mnemonic: 'Standing tall (立) singing out to the sun (日) fills the air with sound.', strokeTip: 'Write 立 over 日 tightly aligned along center spine.', compounds: [{ word: '音楽', reading: 'おんがく', romaji: 'ongaku', meaning: 'music', pitch: 1 }, { word: '発音', reading: 'はつおん', romaji: 'hatsuon', meaning: 'pronunciation', pitch: 0 }], exampleSentence: { jp: '発音を練習しています。', reading: 'はつおんを れんしゅうしています。', romaji: 'Hatsuon o renshū shite imasu.', en: 'I am practicing pronunciation.' } },
    { id: 'kj-n4-20', char: '楽', level: 'N4', meanings: ['music', 'comfort', 'fun'], onyomi: ['ガク', 'ラク'], kunyomi: ['たの.しい', 'たの.しむ'], strokes: 13, radical: '木', radicalName: 'Tree (き)', components: [{ symbol: '白', name: 'Drum', meaning: 'center bell', role: 'semantic' }, { symbol: '木', name: 'Stand', meaning: 'wooden frame', role: 'radical' }], mnemonic: 'A wooden stand (木) holding hanging bells and a drum (白) creates music and joy!', strokeTip: 'White drum + two side tassels first, then strong 木 supporting it below.', compounds: [{ word: '楽しい', reading: 'たのしい', romaji: 'tanoshii', meaning: 'fun', pitch: 3 }, { word: '楽', reading: 'らく', romaji: 'raku', meaning: 'comfortable / easy', pitch: 2 }], exampleSentence: { jp: '日本語の授業はとても楽しいです。', reading: 'にほんごの じゅぎょうは とても たのしいです。', romaji: 'Nihongo no jugyō wa totemo tanoshii desu.', en: 'Japanese class is very fun.' } },
  ],
  vocab: [
    { id: 'vb-n4-1', word: '経験', reading: 'けいけん', romaji: 'keiken', meaning: 'experience', level: 'N4', pos: 'noun', category: 'Work & Study', pitch: 0, register: 'neutral', example: { jp: '日本に住んだ経験があります。', reading: 'にほんに すんだ けいけんが あります。', romaji: 'Nihon ni sunda keiken ga arimasu.', en: 'I have the experience of living in Japan.' } },
    { id: 'vb-n4-2', word: '準備', reading: 'じゅんび', romaji: 'junbi', meaning: 'preparation', level: 'N4', pos: 'noun', category: 'Daily Life', pitch: 1, register: 'neutral', example: { jp: '旅行の準備をしました。', reading: 'りょこうの じゅんびを しました。', romaji: 'Ryokō no junbi o shimashita.', en: 'I prepared for the trip.' } },
    { id: 'vb-n4-3', word: '予定', reading: 'よてい', romaji: 'yotei', meaning: 'schedule, plan', level: 'N4', pos: 'noun', category: 'Daily Life', pitch: 0, register: 'neutral', example: { jp: '明日の予定を教えてください。', reading: 'あしたの よていを おしえてください。', romaji: 'Ashita no yotei o oshiete kudasai.', en: 'Please tell me tomorrow’s schedule.' } },
    { id: 'vb-n4-4', word: '約束', reading: 'やくそく', romaji: 'yakusoku', meaning: 'promise, appointment', level: 'N4', pos: 'noun', category: 'Relationships', pitch: 0, register: 'neutral', example: { jp: '友達と約束があります。', reading: 'ともだちと やくそくが あります。', romaji: 'Tomodachi to yakusoku ga arimasu.', en: 'I have plans with a friend.' } },
    { id: 'vb-n4-5', word: '意見', reading: 'いけん', romaji: 'iken', meaning: 'opinion', level: 'N4', pos: 'noun', category: 'Communication', pitch: 1, register: 'neutral', example: { jp: 'あなたの意見を聞きたいです。', reading: 'あなたの いけんを ききたいです。', romaji: 'Anata no iken o kikitai desu.', en: 'I want to hear your opinion.' } },
    { id: 'vb-n4-6', word: '習慣', reading: 'しゅうかん', romaji: 'shūkan', meaning: 'custom, habit', level: 'N4', pos: 'noun', category: 'Culture', pitch: 0, register: 'neutral', example: { jp: '毎朝走るのが習慣です。', reading: 'まいあさ はしるのが しゅうかんです。', romaji: 'Maiasa hashiru no ga shūkan desu.', en: 'Running every morning is a habit of mine.' } },
    { id: 'vb-n4-7', word: '説明', reading: 'せつめい', romaji: 'setsumei', meaning: 'explanation', level: 'N4', pos: 'noun', category: 'Communication', pitch: 0, register: 'neutral', example: { jp: 'もう一度説明してください。', reading: 'もういちど せつめいしてください。', romaji: 'Mō ichido setsumei shite kudasai.', en: 'Please explain one more time.' } },
    { id: 'vb-n4-8', word: '相談する', reading: 'そうだんする', romaji: 'sōdan suru', meaning: 'to consult, discuss', level: 'N4', pos: 'verb-irregular', category: 'Communication', pitch: 0, register: 'neutral', example: { jp: '先生に相談してみます。', reading: 'せんせいに そうだんしてみます。', romaji: 'Sensei ni sōdan shite mimasu.', en: 'I will try consulting my teacher.' } },
    { id: 'vb-n4-9', word: '翻訳', reading: 'ほんやく', romaji: 'honyaku', meaning: 'translation (written)', level: 'N4', pos: 'noun', category: 'Work & Study', pitch: 0, register: 'neutral', example: { jp: '日本語を英語に翻訳します。', reading: 'にほんごを えいごに ほんやくします。', romaji: 'Nihongo o eigo ni honyaku shimasu.', en: 'I translate Japanese into English.' } },
    { id: 'vb-n4-10', word: '通訳', reading: 'つうやく', romaji: 'tsūyaku', meaning: 'interpreting (spoken)', level: 'N4', pos: 'noun', category: 'Work & Study', pitch: 1, register: 'neutral', example: { jp: '会議で通訳をしました。', reading: 'かいぎで つうやくを しました。', romaji: 'Kaigi de tsūyaku o shimashita.', en: 'I interpreted at the meeting.' } },
    { id: 'vb-n4-11', word: '選ぶ', reading: 'えらぶ', romaji: 'erabu', meaning: 'to choose, select', level: 'N4', pos: 'verb-godan', category: 'Actions', pitch: 2, register: 'neutral', example: { jp: '好きな色を選んでください。', reading: 'すきな いろを えらんでください。', romaji: 'Suki na iro o erande kudasai.', en: 'Please choose your favorite color.' } },
    { id: 'vb-n4-12', word: '続ける', reading: 'つづける', romaji: 'tsuzukeru', meaning: 'to continue (trans.)', level: 'N4', pos: 'verb-ichidan', category: 'Actions', pitch: 0, register: 'neutral', example: { jp: '毎日勉強を続けます。', reading: 'まいにち べんきょうを つづけます。', romaji: 'Mainichi benkyō o tsuzukemasu.', en: 'I will continue studying every day.' } },
    { id: 'vb-n4-13', word: '見つける', reading: 'みつける', romaji: 'mitsukeru', meaning: 'to find (trans.)', level: 'N4', pos: 'verb-ichidan', category: 'Actions', pitch: 0, register: 'neutral', example: { jp: 'いい仕事を見つけました。', reading: 'いい しごとを みつけました。', romaji: 'Ii shigoto o mitsukemashita.', en: 'I found a good job.' } },
    { id: 'vb-n4-14', word: '集める', reading: 'あつめる', romaji: 'atsumeru', meaning: 'to gather, collect', level: 'N4', pos: 'verb-ichidan', category: 'Actions', pitch: 3, register: 'neutral', example: { jp: '資料を集めています。', reading: 'しりょうを あつめています。', romaji: 'Shiryō o atsumete imasu.', en: 'I am gathering materials.' } },
    { id: 'vb-n4-15', word: '褒める', reading: 'ほめる', romaji: 'homeru', meaning: 'to praise', level: 'N4', pos: 'verb-ichidan', category: 'Relationships', pitch: 2, register: 'neutral', example: { jp: '部長に褒められました。', reading: 'ぶちょうに ほめられました。', romaji: 'Buchō ni homeraremashita.', en: 'I was praised by the department manager.' } },
    { id: 'vb-n4-16', word: '間違える', reading: 'まちがえる', romaji: 'machigaeru', meaning: 'to make a mistake', level: 'N4', pos: 'verb-ichidan', category: 'Actions', pitch: 4, register: 'neutral', example: { jp: '道を間違えてしまいました。', reading: 'みちを まちがえて しまいました。', romaji: 'Michi o machigaete shimaimashita.', en: 'I accidentally took the wrong road.' } },
    { id: 'vb-n4-17', word: '確かめる', reading: 'たしかめる', romaji: 'tashikameru', meaning: 'to confirm, verify', level: 'N4', pos: 'verb-ichidan', category: 'Actions', pitch: 4, register: 'neutral', example: { jp: '出発時間を確かめます。', reading: 'しゅっぱつじかんを たしかめます。', romaji: 'Shuppatsu jikan o tashikamemasu.', en: 'I will check the departure time.' } },
    { id: 'vb-n4-18', word: '厳しい', reading: 'きびしい', romaji: 'kibishii', meaning: 'strict, harsh', level: 'N4', pos: 'i-adj', category: 'Adjectives', pitch: 3, register: 'neutral', example: { jp: 'ルールが少し厳しいです。', reading: 'ルールが すこし きびしいです。', romaji: 'Rūru ga sukoshi kibishii desu.', en: 'The rules are a bit strict.' } },
    { id: 'vb-n4-19', word: '優しい', reading: 'やさしい', romaji: 'yasashii', meaning: 'kind, gentle', level: 'N4', pos: 'i-adj', category: 'Adjectives', pitch: 3, register: 'neutral', example: { jp: '姉はとても優しいです。', reading: 'あねは とても やさしいです。', romaji: 'Ane wa totemo yasashii desu.', en: 'My older sister is very kind.' } },
    { id: 'vb-n4-20', word: '安心する', reading: 'あんしんする', romaji: 'anshin suru', meaning: 'to feel relieved', level: 'N4', pos: 'verb-irregular', category: 'Feelings', pitch: 0, register: 'neutral', example: { jp: 'それを聞いて安心しました。', reading: 'それを きいて あんしんしました。', romaji: 'Sore o kiite anshin shimashita.', en: 'I felt relieved to hear that.' } },
    { id: 'vb-n4-21', word: '複雑', reading: 'ふくざつ', romaji: 'fukuzatsu', meaning: 'complex, complicated', level: 'N4', pos: 'na-adj', category: 'Adjectives', pitch: 0, register: 'neutral', example: { jp: 'この問題は複雑ですね。', reading: 'この もんだいは ふくざつですね。', romaji: 'Kono mondai wa fukuzatsu desu ne.', en: 'This problem is complicated, isn’t it?' } },
    { id: 'vb-n4-22', word: '丁寧', reading: 'ていねい', romaji: 'teinei', meaning: 'polite, careful', level: 'N4', pos: 'na-adj', category: 'Adjectives', pitch: 1, register: 'neutral', example: { jp: '丁寧に説明してくれました。', reading: 'ていねいに せつめいしてくれました。', romaji: 'Teinei ni setsumei shite kuremashita.', en: 'They kindly explained carefully.' } },
    { id: 'vb-n4-23', word: '急に', reading: 'きゅうに', romaji: 'kyū ni', meaning: 'suddenly', level: 'N4', pos: 'adverb', category: 'Adverbs', pitch: 0, register: 'neutral', example: { jp: '急に雨が降り出しました。', reading: 'きゅうに あめが ふりだしました。', romaji: 'Kyū ni ame ga furidashimashita.', en: 'It suddenly started raining.' } },
    { id: 'vb-n4-24', word: '必ず', reading: 'かならず', romaji: 'kanarazu', meaning: 'certainly, without fail', level: 'N4', pos: 'adverb', category: 'Adverbs', pitch: 0, register: 'neutral', example: { jp: '必ず連絡してください。', reading: 'かならず れんらくしてください。', romaji: 'Kanarazu renraku shite kudasai.', en: 'Please be sure to contact me.' } },
    { id: 'vb-n4-25', word: '運転手', reading: 'うんてんしゅ', romaji: 'untenshu', meaning: 'driver', level: 'N4', pos: 'noun', category: 'Travel', pitch: 3, register: 'neutral', example: { jp: 'バスの運転手さんに聞きました。', reading: 'バスの うんてんしゅさんに ききました。', romaji: 'Basu no untenshu-san ni kikimashita.', en: 'I asked the bus driver.' } },
    { id: 'vb-n4-26', word: '地図', reading: 'ちず', romaji: 'chizu', meaning: 'map', level: 'N4', pos: 'noun', category: 'Travel', pitch: 1, register: 'neutral', example: { jp: '地図を見ながら歩きます。', reading: 'ちずを みながら あるきます。', romaji: 'Chizu o minagara arukimasu.', en: 'I walk while looking at a map.' } },
    { id: 'vb-n4-27', word: '空港', reading: 'くうこう', romaji: 'kūkō', meaning: 'airport', level: 'N4', pos: 'noun', category: 'Travel', pitch: 0, register: 'neutral', example: { jp: '空港までバスで一時間かかります。', reading: 'くうこうまで バスで いちじかん かかります。', romaji: 'Kūkō made basu de ichi-jikan kakarimasu.', en: 'It takes an hour to the airport by bus.' } },
    { id: 'vb-n4-28', word: '技術', reading: 'ぎじゅつ', romaji: 'gijutsu', meaning: 'technology, technique', level: 'N4', pos: 'noun', category: 'Work & Study', pitch: 1, register: 'neutral', example: { jp: '日本の技術は高いです。', reading: 'にほんの ぎじゅつは たかいです。', romaji: 'Nihon no gijutsu wa takai desu.', en: 'Japanese technology is advanced.' } },
    { id: 'vb-n4-29', word: '文化', reading: 'ぶんか', romaji: 'bunka', meaning: 'culture', level: 'N4', pos: 'noun', category: 'Culture', pitch: 1, register: 'neutral', example: { jp: '日本の文化に興味があります。', reading: 'にほんの ぶんかに きょうみが あります。', romaji: 'Nihon no bunka ni kyōmi ga arimasu.', en: 'I am interested in Japanese culture.' } },
    { id: 'vb-n4-30', word: '連絡', reading: 'れんらく', romaji: 'renraku', meaning: 'contact, communication', level: 'N4', pos: 'noun', category: 'Communication', pitch: 0, register: 'neutral', example: { jp: '着いたら連絡しますね。', reading: 'ついたら れんらくしますね。', romaji: 'Tsuitara renraku shimasu ne.', en: 'I will message you when I arrive.' } },
  ],
  grammar: [
    {
      id: 'gr-n4-1', pattern: '〜たことがある', reading: '〜たことがある', romaji: '~ta koto ga aru', title: 'Have Experience Doing', level: 'N4', tag: 'Experience', register: 'neutral',
      formation: ['Verb た-form', 'ことが', 'あります / ない'],
      summary: 'Says you have had the life experience of doing something at least once ("I have ~ed before").',
      visualMetaphor: 'A passport stamp collected on a past memory shelf (こと = intangible event).',
      nuance: 'Use for memorable life experiences, NOT recent completed chores (for "already ate", use もう食べた!).',
      examples: [
        {
          jp: '富士山に登ったことがあります。', reading: 'ふじさんに のぼったことが あります。', romaji: 'Fujisan ni nobotta koto ga arimasu.', en: 'I have climbed Mt. Fuji before.',
          tokens: [
            { text: '富士山に', reading: 'ふじさんに', gloss: 'Mt. Fuji', role: 'target' },
            { text: '登った', reading: 'のぼった', gloss: 'climbed (ta)', role: 'verb' },
            { text: 'ことが', gloss: 'event SUBJ', role: 'grammar' },
            { text: 'あります', gloss: 'exists/have', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n4-2', pattern: '〜てしまう / 〜ちゃう', reading: '〜てしまう', romaji: '~te shimau', title: 'Completion or Accidental Regret', level: 'N4', tag: 'Aspect', register: 'neutral',
      formation: ['Verb て-form', 'しまう / しまいました'],
      summary: 'Shows an action is finished completely OR happened unexpectedly/regrettably ("ended up doing").',
      visualMetaphor: 'Snapping a lid firmly shut on a box — done for good, oops or hooray!',
      nuance: 'In casual conversation, てしまう compresses to 〜ちゃう and でしまう compresses to 〜じゃう.',
      examples: [
        {
          jp: '財布を忘れてしまいました。', reading: 'さいふを わすれて しまいました。', romaji: 'Saifu o wasurete shimaimashita.', en: 'I accidentally left my wallet behind.',
          tokens: [
            { text: '財布を', reading: 'さいふを', gloss: 'wallet OBJ', role: 'object' },
            { text: '忘れて', reading: 'わすれて', gloss: 'forgot (te)', role: 'verb' },
            { text: 'しまいました', gloss: 'ended up (regret)', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n4-3', pattern: '〜てみる', reading: '〜てみる', romaji: '~te miru', title: 'Try Doing Something', level: 'N4', tag: 'Te-form', register: 'neutral',
      formation: ['Verb て-form', 'みる / みます'],
      summary: 'Literally "do X and see what happens" — trying something out to test or experience it.',
      visualMetaphor: 'Taking a small tasting spoon and watching (みる) the result.',
      examples: [
        {
          jp: '日本の納豆を食べてみます。', reading: 'にほんの なっとうを たべてみます。', romaji: 'Nihon no nattō o tabete mimasu.', en: 'I will try eating Japanese natto.',
          tokens: [
            { text: '日本の納豆を', reading: 'にほんのなっとうを', gloss: 'Japanese natto', role: 'object' },
            { text: '食べてみます', reading: 'たべてみます', gloss: 'try eating', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n4-4', pattern: '〜なければなりません', reading: '〜なければなりません', romaji: '~nakereba narimasen', title: 'Must / Have To', level: 'N4', tag: 'Obligation', register: 'polite',
      formation: ['Verb ない-stem', 'なければ', 'なりません / いけません'],
      summary: 'Literally "if I do NOT do X, it won’t do" — Japanese double negative meaning obligation ("must").',
      visualMetaphor: 'A locked side-door: without pressing this key, the mechanism will not proceed.',
      examples: [
        {
          jp: '毎日薬を飲まなければなりません。', reading: 'まいにち くすりを のまなければ なりません。', romaji: 'Mainichi kusuri o nomanakereba narimasen.', en: 'I must take medicine every day.',
          tokens: [
            { text: '毎日', reading: 'まいにち', gloss: 'every day', role: 'time' },
            { text: '薬を', reading: 'くすりを', gloss: 'medicine OBJ', role: 'object' },
            { text: '飲まなければ', reading: 'のまなければ', gloss: 'if I don’t drink', role: 'grammar' },
            { text: 'なりません', gloss: 'won’t do (=must)', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n4-5', pattern: '〜たら (If / When)', reading: '〜たら', romaji: '~tara', title: 'Versatile Conditional', level: 'N4', tag: 'Conditionals', register: 'neutral',
      formation: ['Verb / Adj た-form', 'ら'],
      summary: 'The most natural everyday "if / when" conditional — works for future plans, hypotheses, and surprising discoveries.',
      visualMetaphor: 'Check off event A (た-form), THEN door B swings open (ら).',
      contrast: { withPattern: '〜たら vs 〜ば', difference: '〜たら fits one-time sequential events ("when I arrive, I’ll call"). 〜ば fits general rules and advice.' },
      examples: [
        {
          jp: '駅に着いたら連絡します。', reading: 'えきに ついたら れんらくします。', romaji: 'Eki ni tsuitara renraku shimasu.', en: 'I will contact you when I arrive at the station.',
          tokens: [
            { text: '駅に', reading: 'えきに', gloss: 'at station', role: 'target' },
            { text: '着いたら', reading: 'ついたら', gloss: 'once arrived', role: 'connector' },
            { text: '連絡します', reading: 'れんらくします', gloss: 'will contact', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n4-6', pattern: '〜ために (Purpose / Cause)', reading: '〜ために', romaji: '~tame ni', title: 'In Order To / For the Sake Of', level: 'N4', tag: 'Purpose', register: 'neutral',
      formation: ['Verb dict. / Noun の', 'ために'],
      summary: 'Expresses clear deliberate goal ("in order to ~") or benefit ("for someone’s sake").',
      visualMetaphor: 'An arrow pointing straight at a bullseye goal worth effort.',
      contrast: { withPattern: '〜ために vs 〜ように', difference: 'Use ために for controllable volitional actions (合格するために勉強する). Use ように for states/potential abilities (話せるように練習する).' },
      examples: [
        {
          jp: '日本へ行くためにお金を貯めています。', reading: 'にほんへ いく ために おかねを ためています。', romaji: 'Nihon e iku tame ni okane o tamete imasu.', en: 'I am saving money in order to go to Japan.',
          tokens: [
            { text: '日本へ行く', reading: 'にほんへいく', gloss: 'go to Japan', role: 'verb' },
            { text: 'ために', gloss: 'in order to', role: 'connector' },
            { text: 'お金を', reading: 'おかねを', gloss: 'money OBJ', role: 'object' },
            { text: '貯めています', reading: 'ためています', gloss: 'am saving', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n4-7', pattern: '〜のに (Despite / Even Though)', reading: '〜のに', romaji: '~noni', title: 'Unexpected Contrast & Frustration', level: 'N4', tag: 'Contrast', register: 'neutral',
      formation: ['Plain Verb / い-adj / な-adj+な / Noun+な', 'のに'],
      summary: 'Expresses "even though A, unexpectedly B" — often carries surprise, disappointment, or frustration.',
      visualMetaphor: 'Expecting a sunny bridge (A), yet hitting an unexpected storm wall (B).',
      examples: [
        {
          jp: '一生懸命勉強したのに、合格できませんでした。', reading: 'いっしょうけんめい べんきょうしたのに、ごうかくできませんでした。', romaji: 'Isshōkenmei benkyō shita noni, gōkaku dekimasen deshita.', en: 'Even though I studied so hard, I could not pass.',
          tokens: [
            { text: '一生懸命', reading: 'いっしょうけんめい', gloss: 'with all effort', role: 'modifier' },
            { text: '勉強したのに、', reading: 'べんきょうしたのに', gloss: 'even though studied', role: 'connector' },
            { text: '合格できませんでした', reading: 'ごうかくできませんでした', gloss: 'couldn’t pass', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n4-8', pattern: '〜てあげる / くれる / もらう', reading: '〜てあげる / くれる / もらう', romaji: '~te ageru / kureru / morau', title: 'Giving & Receiving Favors', level: 'N4', tag: 'Perspective', register: 'polite',
      formation: ['Verb て-form', 'あげる (I give) / くれる (given to me) / もらう (I receive)'],
      summary: 'Japanese tracks the camera angle of kindness! あげる points outward; くれる points inward toward you; もらう places you as receiver.',
      visualMetaphor: 'Three directional arrows: OUT (あげる), IN-TO-ME (くれる), PULLED-FROM-THEM (もらう).',
      examples: [
        {
          jp: '友達が駅まで送ってくれました。', reading: 'ともだちが えきまで おくってくれました。', romaji: 'Tomodachi ga eki made okutte kuremashita.', en: 'My friend kindly drove/walked me to the station.',
          tokens: [
            { text: '友達が', reading: 'ともだちが', gloss: 'friend SUBJ', role: 'subject' },
            { text: '駅まで', reading: 'えきまで', gloss: 'to station', role: 'target' },
            { text: '送ってくれました', reading: 'おくってくれました', gloss: 'saw me off (kindness)', role: 'grammar' },
          ]
        }
      ]
    },
  ],
  readings: [
    {
      id: 'rd-n4-1', level: 'N4', title: '初めての日本旅行', titleReading: 'はじめての にほんりょこう', titleEn: 'First Trip to Japan', estimatedMinutes: 3, topic: 'Travel',
      sentences: [
        { jp: '去年、初めて日本へ旅行したことがあります。', reading: 'きょねん、はじめて にほんへ りょこうしたことが あります。', romaji: 'Kyonen, hajimete Nihon e ryokō shita koto ga arimasu.', en: 'Last year I traveled to Japan for the first time.' },
        { jp: '最初は少し道に迷ってしまいましたが、駅員さんが丁寧に教えてくれました。', reading: 'さいしょは すこし みちに まよってしまいましたが、えきいんさんが ていねいに おしえてくれました。', romaji: 'Saisho wa sukoshi michi ni mayotte shimaimashita ga, ekiin-san ga teinei ni oshiete kuremashita.', en: 'At first I ended up getting a bit lost, but the station staff kindly showed me the way.' },
        { jp: '京都の古いお寺を見て、日本文化にますます興味を持ちました。', reading: 'きょうとの ふるい おてらを みて、にほんぶんかに ますます きょうみを もちました。', romaji: 'Kyōto no furui otera o mite, Nihon bunka ni masumasu kyōmi o mochimashita.', en: 'Seeing Kyoto’s old temples, I grew even more interested in Japanese culture.' },
      ],
      glossary: [
        { word: '初めて', reading: 'はじめて', romaji: 'hajimete', meaning: 'for the first time', pos: 'adverb' },
        { word: '迷う', reading: 'まよう', romaji: 'mayou', meaning: 'get lost / hesitate', pos: 'verb' },
        { word: '丁寧', reading: 'ていねい', romaji: 'teinei', meaning: 'polite / careful', pos: 'na-adj' },
        { word: '興味', reading: 'きょうみ', romaji: 'kyōmi', meaning: 'interest', pos: 'noun' },
      ],
      questions: [
        { prompt: '道に迷ったとき、誰が手伝ってくれましたか。', options: ['友達', '駅員さん', 'バスの運転手', '先生'], answerIndex: 1, explanation: '駅員さんが丁寧に教えてくれました.' },
      ],
    },
    {
      id: 'rd-n4-2', level: 'N4', title: '毎日の習慣', titleReading: 'まいにちの しゅうかん', titleEn: 'Daily Habits That Stick', estimatedMinutes: 3, topic: 'Productivity',
      sentences: [
        { jp: '新しい言葉を覚えるために、毎朝十分だけ復習しています。', reading: 'あたらしい ことばを おぼえる ために、まいあさ じゅっぷんだけ ふくしゅうしています。', romaji: 'Atarashii kotoba o oboeru tame ni, maiasa juppun dake fukushū shite imasu.', en: 'In order to remember new words, I review for just ten minutes every morning.' },
        { jp: '一度にたくさん勉強しても、すぐ忘れてしまうからです。', reading: 'いちどに たくさん べんきょうしても、すぐ わすれてしまう からです。', romaji: 'Ichido ni takusan benkyō shitemo, sugu wasurete shimau kara desu.', en: 'Because even if I study a lot at once, I end up forgetting quickly.' },
        { jp: '少しずつ続けることが一番大切だと思います。', reading: 'すこしずつ つづけることが いちばん たいせつだと おもいます。', romaji: 'Sukoshizutsu tsuzukeru koto ga ichiban taisetsu da to omoimasu.', en: 'I think continuing little by little is the most important thing.' },
      ],
      glossary: [
        { word: '復習', reading: 'ふくしゅう', romaji: 'fukushū', meaning: 'review (of learned material)', pos: 'noun' },
        { word: '一度に', reading: 'いちどに', romaji: 'ichido ni', meaning: 'all at once', pos: 'adverb' },
        { word: '少しずつ', reading: 'すこしずつ', romaji: 'sukoshizutsu', meaning: 'little by little', pos: 'adverb' },
      ],
      questions: [
        { prompt: 'どうして毎朝十分だけ復習していますか。', options: ['時間がないから', '一度にたくさん勉強すると忘れてしまうから', '試験がないから', '友達に言われたから'], answerIndex: 1, explanation: 'Sentence 2 explains 一度にたくさん勉強しても、すぐ忘れてしまうからです.' },
      ],
    },
    {
      id: 'rd-n4-3', level: 'N4', title: '仕事の相談メール', titleReading: 'しごとの そうだんメール', titleEn: 'Work Advice Email', estimatedMinutes: 3, topic: 'Workplace',
      sentences: [
        { jp: '山田部長、来週の会議の資料について相談したいことがあります。', reading: 'やまだぶちょう、らいしゅうの かいぎの しりょうに ついて そうだんしたい ことが あります。', romaji: 'Yamada-buchō, raishū no kaigi no shiryō ni tsuite sōdan shitai koto ga arimasu.', en: 'Manager Yamada, there is something I would like to consult you about regarding next week’s meeting materials.' },
        { jp: '木曜日までに準備する予定ですが、少し確認していただけますか。', reading: 'もくようびまでに じゅんびする よていですが、すこし かくにんして いただけますか。', romaji: 'Mokuyōbi made ni junbi suru yotei desu ga, sukoshi kakunin shite itadakemasu ka.', en: 'I plan to prepare them by Thursday, so could you please review them briefly?' },
        { jp: 'お忙しいところすみませんが、よろしくお願いいたします。', reading: 'おいそがしい ところ すみませんが、よろしく おねがいいたします。', romaji: 'Oisogashii tokoro sumimasen ga, yoroshiku onegai itashimasu.', en: 'I apologize for troubling you while you are busy, and thank you very much.' },
      ],
      glossary: [
        { word: '部長', reading: 'ぶちょう', romaji: 'buchō', meaning: 'department manager', pos: 'noun' },
        { word: '資料', reading: 'しりょう', romaji: 'shiryō', meaning: 'documents / materials', pos: 'noun' },
        { word: '確認', reading: 'かくにん', romaji: 'kakunin', meaning: 'confirmation / check', pos: 'noun' },
      ],
      questions: [
        { prompt: '資料はいつまでに準備する予定ですか。', options: ['火曜日まで', '水曜日まで', '木曜日まで', '金曜日まで'], answerIndex: 2, explanation: 'Sentence 2 says 木曜日までに準備する予定です.' },
      ],
    },
  ],
  examQuestions: [
    { id: 'ex-n4-1', level: 'N4', section: 'kanji', prompt: '「運転」の読み方はどれですか。', options: ['うんどう', 'うんてん', 'あんてん', 'かいてん'], answerIndex: 1, explanation: '運 + 転 = うんてん (driving).' },
    { id: 'ex-n4-2', level: 'N4', section: 'kanji', prompt: '「借りる」の意味はどれですか。', options: ['to lend', 'to borrow', 'to buy', 'to return'], answerIndex: 1, explanation: '借りる (かりる) = borrow; 貸す (かす) = lend.' },
    { id: 'ex-n4-3', level: 'N4', section: 'vocab', prompt: '「必ず」と同じニュアンスは？', options: ['ときどき', 'ぜったいに', 'あまり', 'ぜんぜん'], answerIndex: 1, explanation: '必ず (kanarazu) means certainly / without fail.' },
    { id: 'ex-n4-4', level: 'N4', section: 'vocab', prompt: '声を通訳する仕事の漢字は？', options: ['翻訳', '説明', '通訳', '相談'], answerIndex: 2, explanation: '通訳 (つうやく) is spoken interpretation; 翻訳 is written translation.' },
    { id: 'ex-n4-5', level: 'N4', section: 'grammar', prompt: '「日本に（　）ことがあります。」', options: ['行く', '行って', '行った', '行きます'], answerIndex: 2, explanation: 'Use た-form before ことがあります to express life experience.' },
    { id: 'ex-n4-6', level: 'N4', section: 'grammar', prompt: '「傘を忘れて（　）。」 (regrettably left it)', options: ['みました', 'しまいました', 'おきました', 'ありました'], answerIndex: 1, explanation: '〜てしまう marks an accidental or regrettable completion.' },
    { id: 'ex-n4-7', level: 'N4', section: 'grammar', prompt: '「薬を（　）なりません。」 (must take medicine)', options: ['飲むと', '飲まなければ', '飲んだら', '飲めば'], answerIndex: 1, explanation: '〜なければなりません = must / have to.' },
    { id: 'ex-n4-8', level: 'N4', section: 'grammar', prompt: '「毎日練習した（　）、上手になりませんでした。」', options: ['ために', 'ので', 'のに', 'から'], answerIndex: 2, explanation: 'のに expresses unexpected contrast / frustration ("even though").' },
    { id: 'ex-n4-9', level: 'N4', section: 'grammar', prompt: '「先生が丁寧に説明して（　）。」', options: ['あげました', 'くれました', 'やりました', 'さしあげました'], answerIndex: 1, explanation: 'When someone else performs a kind action FOR you, use 〜てくれました.' },
    { id: 'ex-n4-10', level: 'N4', section: 'reading', passage: '来週、大切な会議があるので、木曜日までに資料を準備しなければなりません。', prompt: '正しいのはどれですか。', options: ['会議は昨日ありました', '木曜日までに準備します', '資料はいりません', '会議は来月です'], answerIndex: 1, explanation: 'The text requires preparing materials by Thursday.' },
    { id: 'ex-n4-11', level: 'N4', section: 'listening', audioText: 'もしもし、田中です。今、駅に着いたところです。これから十分くらいで着きます。', prompt: 'Listen: How long until Tanaka arrives?', options: ['About 5 min', 'About 10 min', 'About 20 min', 'Already arrived'], answerIndex: 1, explanation: 'Tanaka said これから十分くらいで着きます (about 10 minutes).' },
    { id: 'ex-n4-12', level: 'N4', section: 'listening', audioText: 'この問題、すごく難しいですね。よかったら一緒にやってみませんか。はい、お願いします。', prompt: 'Listen: What did they agree to do?', options: ['Skip the problem', 'Ask the teacher', 'Try solving it together', 'Finish tomorrow'], answerIndex: 2, explanation: 'They agreed to 一緒にやってみる (try doing it together).' },
  ],
};

export default n4;
