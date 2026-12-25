import type { LevelPack } from '../../types/curriculum';

const n5: LevelPack = {
  level: 'N5',
  kanji: [
    {
      id: 'kj-n5-1', char: '一', level: 'N5', meanings: ['one', 'single'], onyomi: ['イチ', 'イツ'], kunyomi: ['ひと-', 'ひと.つ'], strokes: 1, radical: '一', radicalName: 'One (いち)',
      components: [{ symbol: '一', name: 'Horizontal stroke', meaning: 'one line', role: 'radical' }],
      mnemonic: 'One single horizontal brush stroke laid cleanly across the page.', strokeTip: 'Sweep gently left to right with slight upward tilt and firm stop.',
      strokePaths: ['M 16 50 L 84 48'],
      compounds: [{ word: '一つ', reading: 'ひとつ', romaji: 'hitotsu', meaning: 'one (thing)', pitch: 2 }, { word: '一日', reading: 'いちにち', romaji: 'ichinichi', meaning: 'one day', pitch: 4 }, { word: '一人', reading: 'ひとり', romaji: 'hitori', meaning: 'one person', pitch: 2 }],
      exampleSentence: { jp: 'りんごを一つください。', reading: 'りんごを ひとつ ください。', romaji: 'Ringo o hitotsu kudasai.', en: 'Please give me one apple.' }
    },
    {
      id: 'kj-n5-2', char: '二', level: 'N5', meanings: ['two'], onyomi: ['ニ'], kunyomi: ['ふた', 'ふた.つ'], strokes: 2, radical: '二', radicalName: 'Two (に)',
      components: [{ symbol: '一', name: 'Upper line', meaning: 'first', role: 'semantic' }, { symbol: '一', name: 'Lower line', meaning: 'second (longer)', role: 'semantic' }],
      mnemonic: 'Two stacked lines — the sky above and the broader earth below.', strokeTip: 'Top to bottom; draw the upper line shorter than the base line.',
      strokePaths: ['M 26 36 L 74 34', 'M 14 70 L 86 68'],
      compounds: [{ word: '二つ', reading: 'ふたつ', romaji: 'futatsu', meaning: 'two (things)', pitch: 3 }, { word: '二人', reading: 'ふたり', romaji: 'futari', meaning: 'two people', pitch: 3 }, { word: '二月', reading: 'にがつ', romaji: 'nigatsu', meaning: 'February', pitch: 1 }],
      exampleSentence: { jp: '二人で映画を見ました。', reading: 'ふたりで えいがを みました。', romaji: 'Futari de eiga o mimashita.', en: 'The two of us watched a movie.' }
    },
    {
      id: 'kj-n5-3', char: '三', level: 'N5', meanings: ['three'], onyomi: ['サン'], kunyomi: ['み', 'み.つ', 'みっ.つ'], strokes: 3, radical: '一', radicalName: 'One (いち)',
      components: [{ symbol: '一', name: 'Three bars', meaning: 'heaven, human, earth', role: 'semantic' }],
      mnemonic: 'Three parallel lines: heaven (top), humanity (short middle), earth (wide bottom).', strokeTip: 'Strictly top to bottom; keep the middle stroke shortest for visual balance.',
      strokePaths: ['M 24 26 L 76 24', 'M 32 50 L 68 49', 'M 14 76 L 86 74'],
      compounds: [{ word: '三つ', reading: 'みっつ', romaji: 'mittsu', meaning: 'three (things)', pitch: 3 }, { word: '三月', reading: 'さんがつ', romaji: 'sangatsu', meaning: 'March', pitch: 1 }, { word: '三日', reading: 'みっか', romaji: 'mikka', meaning: '3rd day of month', pitch: 0 }],
      exampleSentence: { jp: '駅まで三時間かかります。', reading: 'えきまで さんじかん かかります。', romaji: 'Eki made san-jikan kakarimasu.', en: 'It takes three hours to the station.' }
    },
    {
      id: 'kj-n5-4', char: '四', level: 'N5', meanings: ['four'], onyomi: ['シ'], kunyomi: ['よ', 'よ.つ', 'よん'], strokes: 5, radical: '囗', radicalName: 'Enclosure (くにがまえ)',
      components: [{ symbol: '囗', name: 'Box frame', meaning: 'window', role: 'radical' }, { symbol: '儿', name: 'Curtains', meaning: 'legs/drapes', role: 'semantic' }],
      mnemonic: 'A square window frame with two curtains hanging inside — four corners!', strokeTip: 'Left wall, top+right wall, two inner strokes, seal the bottom last.',
      compounds: [{ word: '四つ', reading: 'よっつ', romaji: 'yottsu', meaning: 'four (things)', pitch: 3 }, { word: '四月', reading: 'しがつ', romaji: 'shigatsu', meaning: 'April', pitch: 0 }, { word: '四日', reading: 'よっか', romaji: 'yokka', meaning: '4th day of month', pitch: 0 }],
      exampleSentence: { jp: '四時に駅で会いましょう。', reading: 'よじに えきで あいましょう。', romaji: 'Yo-ji ni eki de aimashō.', en: 'Let’s meet at the station at four o’clock.' }
    },
    {
      id: 'kj-n5-5', char: '五', level: 'N5', meanings: ['five'], onyomi: ['ゴ'], kunyomi: ['いつ', 'いつ.つ'], strokes: 4, radical: '二', radicalName: 'Two (に)',
      components: [{ symbol: '一', name: 'Top bar', meaning: 'roof', role: 'semantic' }, { symbol: '工', name: 'Cross beam', meaning: 'five intersections', role: 'semantic' }],
      mnemonic: 'Count the endpoints and center of a stylized hourglass holding five fingers.', strokeTip: 'Top horizontal, slanted down stroke, middle horizontal-down corner, bottom base.',
      compounds: [{ word: '五つ', reading: 'いつつ', romaji: 'itsutsu', meaning: 'five (things)', pitch: 2 }, { word: '五月', reading: 'ごがつ', romaji: 'gogatsu', meaning: 'May', pitch: 1 }, { word: '五分', reading: 'ごふん', romaji: 'gofun', meaning: 'five minutes', pitch: 1 }],
      exampleSentence: { jp: 'もう五分だけ待ってください。', reading: 'もう ごふんだけ まってください。', romaji: 'Mō gofun dake matte kudasai.', en: 'Please wait just five more minutes.' }
    },
    {
      id: 'kj-n5-6', char: '六', level: 'N5', meanings: ['six'], onyomi: ['ロク'], kunyomi: ['む', 'む.つ', 'むっ.つ'], strokes: 4, radical: '八', radicalName: 'Eight / Legs (はち)',
      components: [{ symbol: '亠', name: 'Top hat', meaning: 'lid', role: 'semantic' }, { symbol: '八', name: 'Split legs', meaning: 'foundation', role: 'radical' }],
      mnemonic: 'A small lid over a wide table with two flaring legs — resembles a figure balancing six plates.', strokeTip: 'Short top dot, horizontal line, left diagonal tick, right diagonal dot.',
      compounds: [{ word: '六つ', reading: 'むっつ', romaji: 'muttsu', meaning: 'six (things)', pitch: 3 }, { word: '六百', reading: 'ろっぴゃく', romaji: 'roppyaku', meaning: '600', pitch: 0 }, { word: '六時', reading: 'ろくじ', romaji: 'rokuji', meaning: '6 o’clock', pitch: 2 }],
      exampleSentence: { jp: '六時に朝ごはんを食べます。', reading: 'ろくじに あさごはんを たべます。', romaji: 'Roku-ji ni asagohan o tabemasu.', en: 'I eat breakfast at six.' }
    },
    {
      id: 'kj-n5-7', char: '七', level: 'N5', meanings: ['seven'], onyomi: ['シチ'], kunyomi: ['なな', 'なな.つ'], strokes: 2, radical: '一', radicalName: 'One (いち)',
      components: [{ symbol: '一', name: 'Slanted bar', meaning: 'cut', role: 'radical' }, { symbol: '乚', name: 'Curved hook', meaning: '7 upside down', role: 'semantic' }],
      mnemonic: 'Flip it upside down and it literally looks like a lucky digit 7!', strokeTip: 'Start with the slightly angled cross-line, then drop vertically and curve cleanly right with an upward flick.',
      compounds: [{ word: '七つ', reading: 'ななつ', romaji: 'nanatsu', meaning: 'seven (things)', pitch: 2 }, { word: '七月', reading: 'しちがつ', romaji: 'shichigatsu', meaning: 'July', pitch: 0 }, { word: '七日', reading: 'なのか', romaji: 'nanoka', meaning: '7th day / 7 days', pitch: 0 }],
      exampleSentence: { jp: '毎日七時に起きます。', reading: 'まいにち しちじに おきます。', romaji: 'Mainichi shichi-ji ni okimasu.', en: 'I wake up at seven every day.' }
    },
    {
      id: 'kj-n5-8', char: '八', level: 'N5', meanings: ['eight'], onyomi: ['ハチ'], kunyomi: ['や', 'や.つ', 'やっ.つ'], strokes: 2, radical: '八', radicalName: 'Eight (はち)',
      components: [{ symbol: '八', name: 'Two spreading strokes', meaning: 'opening toward prosperity', role: 'radical' }],
      mnemonic: 'A volcano mouth opening wide — considered lucky in Japan because it widens outward (末広がり).', strokeTip: 'Left shorter sweeping stroke first, then taller right stroke starting slightly higher.',
      compounds: [{ word: '八つ', reading: 'やっつ', romaji: 'yattsu', meaning: 'eight (things)', pitch: 3 }, { word: '八百', reading: 'はっぴゃく', romaji: 'happyaku', meaning: '800', pitch: 0 }, { word: '八日', reading: 'ようか', romaji: 'yōka', meaning: '8th day of month', pitch: 0 }],
      exampleSentence: { jp: '八月はとても暑いです。', reading: 'はちがつは とても あついです。', romaji: 'Hachigatsu wa totemo atsui desu.', en: 'August is very hot.' }
    },
    {
      id: 'kj-n5-9', char: '九', level: 'N5', meanings: ['nine'], onyomi: ['キュウ', 'ク'], kunyomi: ['ここの', 'ここの.つ'], strokes: 2, radical: '乙', radicalName: 'Second (おつ)',
      components: [{ symbol: 'ノ', name: 'Sweeping curve', meaning: 'arm', role: 'semantic' }, { symbol: '乙', name: 'Hooked tail', meaning: 'bending curl', role: 'radical' }],
      mnemonic: 'A bent arm curling up in strength — almost hitting ten (looks like lowercase "n"!).', strokeTip: 'Draw the left curving sweep first, then across, down, and hook upward.',
      compounds: [{ word: '九つ', reading: 'ここのつ', romaji: 'kokonotsu', meaning: 'nine (things)', pitch: 2 }, { word: '九月', reading: 'くがつ', romaji: 'kugatsu', meaning: 'September', pitch: 1 }, { word: '九時', reading: 'くじ', romaji: 'kuji', meaning: '9 o’clock', pitch: 1 }],
      exampleSentence: { jp: '授業は九時に始まります。', reading: 'じゅぎょうは くじに はじまります。', romaji: 'Jugyō wa ku-ji ni hajimarimasu.', en: 'Class starts at nine.' }
    },
    {
      id: 'kj-n5-10', char: '十', level: 'N5', meanings: ['ten'], onyomi: ['ジュウ', 'ジッ'], kunyomi: ['とお', 'と'], strokes: 2, radical: '十', radicalName: 'Ten (じゅう)',
      components: [{ symbol: '一', name: 'Horizontal line', meaning: 'east–west', role: 'semantic' }, { symbol: '丨', name: 'Vertical line', meaning: 'north–south', role: 'semantic' }],
      mnemonic: 'All four compass directions intersecting — complete ten!', strokeTip: 'Golden rule #3: horizontal stroke FIRST, then center vertical stroke top to bottom.',
      strokePaths: ['M 14 48 L 86 46', 'M 50 14 L 50 88'],
      compounds: [{ word: '十日', reading: 'とおか', romaji: 'tōka', meaning: '10th day of month', pitch: 0 }, { word: '十分', reading: 'じゅっぷん', romaji: 'juppun', meaning: 'ten minutes', pitch: 1 }, { word: '十月', reading: 'じゅうがつ', romaji: 'jūgatsu', meaning: 'October', pitch: 0 }],
      exampleSentence: { jp: '家から十分歩きます。', reading: 'いえから じゅっぷん あるきます。', romaji: 'Ie kara juppun arukimasu.', en: 'I walk ten minutes from home.' }
    },
    {
      id: 'kj-n5-11', char: '百', level: 'N5', meanings: ['hundred'], onyomi: ['ヒャク'], kunyomi: [], strokes: 6, radical: '白', radicalName: 'White (しろ)',
      components: [{ symbol: '一', name: 'One', meaning: '1', role: 'semantic' }, { symbol: '白', name: 'White', meaning: 'clean base / phonetic cue', role: 'radical' }],
      mnemonic: 'One (一) placed atop white (白): a hundred pure pearls stacked together.', strokeTip: 'Top bar, short drop tick, then draw 白 (outer frame, middle bar, close bottom last).',
      compounds: [{ word: '百円', reading: 'ひゃくえん', romaji: 'hyakuen', meaning: '100 yen', pitch: 0 }, { word: '三百', reading: 'さんびゃく', romaji: 'sanbyaku', meaning: '300', pitch: 1 }, { word: '百貨店', reading: 'ひゃっかてん', romaji: 'hyakkaten', meaning: 'department store', pitch: 3 }],
      exampleSentence: { jp: 'このペンは百円です。', reading: 'この ペンは ひゃくえんです。', romaji: 'Kono pen wa hyaku-en desu.', en: 'This pen is 100 yen.' }
    },
    {
      id: 'kj-n5-12', char: '千', level: 'N5', meanings: ['thousand'], onyomi: ['セン'], kunyomi: ['ち'], strokes: 3, radical: '十', radicalName: 'Ten (じゅう)',
      components: [{ symbol: 'ノ', name: 'Roof slant', meaning: 'person', role: 'semantic' }, { symbol: '十', name: 'Ten', meaning: 'multiplied', role: 'radical' }],
      mnemonic: 'A single sweeping slash turns ten (十) into a towering thousand (千).', strokeTip: 'Top diagonal stroke left-leaning, then long horizontal, then center vertical down.',
      compounds: [{ word: '千円', reading: 'せんえん', romaji: 'sen-en', meaning: '1,000 yen', pitch: 1 }, { word: '三千', reading: 'さんぜん', romaji: 'sanzen', meaning: '3,000', pitch: 3 }, { word: '千葉', reading: 'ちば', romaji: 'Chiba', meaning: 'Chiba (prefecture)', pitch: 1 }],
      exampleSentence: { jp: '千円札を持っています。', reading: 'せんえんさつを もっています。', romaji: 'Sen-en-satsu o motte imasu.', en: 'I have a 1,000-yen bill.' }
    },
    {
      id: 'kj-n5-13', char: '万', level: 'N5', meanings: ['ten thousand'], onyomi: ['マン', 'バン'], kunyomi: ['よろず'], strokes: 3, radical: '一', radicalName: 'One (いち)',
      components: [{ symbol: '一', name: 'Cap line', meaning: 'banner', role: 'radical' }, { symbol: '刀', name: 'Hooked blade', meaning: 'myriad sweep', role: 'semantic' }],
      mnemonic: 'Japanese groups large numbers by 10,000s (一万 = 10k, 十万 = 100k). Looks like a waving banner holding myriad counts.', strokeTip: 'Horizontal bar first, then hooked right stroke, finally left sweeping diagonal.',
      compounds: [{ word: '一万円', reading: 'いちまんえん', romaji: 'ichiman-en', meaning: '10,000 yen', pitch: 4 }, { word: '万が一', reading: 'まんがいち', romaji: 'mangaichi', meaning: 'by any chance', pitch: 1 }, { word: '万国', reading: 'ばんこく', romaji: 'bankoku', meaning: 'all nations', pitch: 1 }],
      exampleSentence: { jp: 'カメラは五万円でした。', reading: 'カメラは ごまんえんでした。', romaji: 'Kamera wa goman-en deshita.', en: 'The camera was 50,000 yen.' }
    },
    {
      id: 'kj-n5-14', char: '円', level: 'N5', meanings: ['yen', 'circle', 'round'], onyomi: ['エン'], kunyomi: ['まる.い'], strokes: 4, radical: '冂', radicalName: 'Down box (まきがまえ)',
      components: [{ symbol: '冂', name: 'Arch gate', meaning: 'round coin boundary', role: 'radical' }, { symbol: '亠', name: 'Inner cross', meaning: 'window panes', role: 'semantic' }],
      mnemonic: 'A clean round coin framed neatly like a vault window.', strokeTip: 'Left vertical, top+right wall with slight hook, center short vertical, middle horizontal crossbar.',
      compounds: [{ word: '五百円', reading: 'ごひゃくえん', romaji: 'gohyaku-en', meaning: '500 yen', pitch: 4 }, { word: '円い', reading: 'まるい', romaji: 'marui', meaning: 'round', pitch: 0 }, { word: '円高', reading: 'えんだか', romaji: 'endaka', meaning: 'strong yen', pitch: 0 }],
      exampleSentence: { jp: '全部で八百円です。', reading: 'ぜんぶで はっぴゃくえんです。', romaji: 'Zenbu de happyaku-en desu.', en: 'It is 800 yen in total.' }
    },
    {
      id: 'kj-n5-15', char: '日', level: 'N5', meanings: ['sun', 'day', 'Japan'], onyomi: ['ニチ', 'ジツ'], kunyomi: ['ひ', '-び', '-か'], strokes: 4, radical: '日', radicalName: 'Sun (ひ)',
      components: [{ symbol: '囗', name: 'Square sun', meaning: 'solar disc', role: 'semantic' }, { symbol: '一', name: 'Horizon bar', meaning: 'shining beam', role: 'semantic' }],
      mnemonic: 'Originally a round sun with a dot in the center — squared off by brush strokes into a window.', strokeTip: 'Left wall, top+right wall, inner crossbar, seal bottom last.',
      strokePaths: ['M 24 18 L 24 84', 'M 24 18 L 76 18 L 76 84', 'M 26 50 L 74 50', 'M 24 82 L 76 82'],
      compounds: [{ word: '日本', reading: 'にほん', romaji: 'Nihon', meaning: 'Japan', pitch: 2 }, { word: '毎日', reading: 'まいにち', romaji: 'mainichi', meaning: 'every day', pitch: 1 }, { word: '今日', reading: 'きょう', romaji: 'kyō', meaning: 'today', pitch: 1 }],
      exampleSentence: { jp: '毎日日本語を勉強します。', reading: 'まいにち にほんごを べんきょうします。', romaji: 'Mainichi nihongo o benkyō shimasu.', en: 'I study Japanese every day.' }
    },
    {
      id: 'kj-n5-16', char: '月', level: 'N5', meanings: ['moon', 'month'], onyomi: ['ゲツ', 'ガツ'], kunyomi: ['つき'], strokes: 4, radical: '月', radicalName: 'Moon (つき)',
      components: [{ symbol: '月', name: 'Crescent moon', meaning: 'lunar disc & craters', role: 'radical' }],
      mnemonic: 'A tall crescent moon standing over the horizon with two cloud bands crossing it.', strokeTip: 'Curved left sweep, top+right descending hook, two inner horizontals from top to bottom.',
      strokePaths: ['M 34 18 L 34 52 Q 34 74 18 88', 'M 34 18 L 72 18 L 72 84 L 60 76', 'M 35 42 L 70 42', 'M 35 64 L 70 64'],
      compounds: [{ word: '月曜日', reading: 'げつようび', romaji: 'getsuyōbi', meaning: 'Monday', pitch: 3 }, { word: '来月', reading: 'らいげつ', romaji: 'raigetsu', meaning: 'next month', pitch: 1 }, { word: '一月', reading: 'いちがつ', romaji: 'ichigatsu', meaning: 'January', pitch: 4 }],
      exampleSentence: { jp: '来月、京都へ行きます。', reading: 'らいげつ、きょうとへ いきます。', romaji: 'Raigetsu, Kyōto e ikimasu.', en: 'Next month I will go to Kyoto.' }
    },
    {
      id: 'kj-n5-17', char: '火', level: 'N5', meanings: ['fire', 'Tuesday'], onyomi: ['カ'], kunyomi: ['ひ', '-び'], strokes: 4, radical: '火', radicalName: 'Fire (ひ)',
      components: [{ symbol: '人', name: 'Wood logs', meaning: 'crossed fuel', role: 'semantic' }, { symbol: '丷', name: 'Sparks', meaning: 'dancing flames', role: 'semantic' }],
      mnemonic: 'A person (人) waving wildly because two bright sparks popped off either side!', strokeTip: 'Left spark dot, right angled spark tick, then center-left sweep and right sweep.',
      compounds: [{ word: '火曜日', reading: 'かようび', romaji: 'kayōbi', meaning: 'Tuesday', pitch: 2 }, { word: '花火', reading: 'はなび', romaji: 'hanabi', meaning: 'fireworks', pitch: 1 }, { word: '火山', reading: 'かざん', romaji: 'kazan', meaning: 'volcano', pitch: 1 }],
      exampleSentence: { jp: '夏に花火を見ました。', reading: 'なつに はなびを みました。', romaji: 'Natsu ni hanabi o mimashita.', en: 'I saw fireworks in summer.' }
    },
    {
      id: 'kj-n5-18', char: '水', level: 'N5', meanings: ['water', 'Wednesday'], onyomi: ['スイ'], kunyomi: ['みず'], strokes: 4, radical: '水', radicalName: 'Water (みず)',
      components: [{ symbol: '水', name: 'Flowing stream', meaning: 'center current + splashes', role: 'radical' }],
      mnemonic: 'A central river stream splashing droplets out evenly to left and right.', strokeTip: 'Center vertical spine with hook FIRST (center before wings!), then left wing, then right top+bottom strokes.',
      compounds: [{ word: '水曜日', reading: 'すいようび', romaji: 'suiyōbi', meaning: 'Wednesday', pitch: 3 }, { word: 'お水', reading: 'おみず', romaji: 'omizu', meaning: 'water (polite)', pitch: 0 }, { word: '水泳', reading: 'すいえい', romaji: 'suiei', meaning: 'swimming', pitch: 0 }],
      exampleSentence: { jp: '冷たい水を飲みます。', reading: 'つめたい みずを のみます。', romaji: 'Tsumetai mizu o nomimasu.', en: 'I drink cold water.' }
    },
    {
      id: 'kj-n5-19', char: '木', level: 'N5', meanings: ['tree', 'wood', 'Thursday'], onyomi: ['ボク', 'モク'], kunyomi: ['き', 'こ-'], strokes: 4, radical: '木', radicalName: 'Tree (き)',
      components: [{ symbol: '木', name: 'Trunk & branches', meaning: 'arboreal shape', role: 'radical' }],
      mnemonic: 'A wide canopy branch, a sturdy vertical trunk, and two roots spreading down.', strokeTip: 'Horizontal branch, vertical trunk, left root sweep, right root sweep.',
      strokePaths: ['M 18 36 L 82 36', 'M 50 12 L 50 88', 'M 49 38 Q 34 62 16 78', 'M 51 38 Q 66 62 84 78'],
      compounds: [{ word: '木曜日', reading: 'もくようび', romaji: 'mokuyōbi', meaning: 'Thursday', pitch: 3 }, { word: '大木', reading: 'たいぼく', romaji: 'taiboku', meaning: 'giant tree', pitch: 0 }, { word: '木陰', reading: 'こかげ', romaji: 'kokage', meaning: 'shade of a tree', pitch: 0 }],
      exampleSentence: { jp: '公園に大きな木があります。', reading: 'こうえんに おおきな きが あります。', romaji: 'Kōen ni ōkina ki ga arimasu.', en: 'There is a big tree in the park.' }
    },
    {
      id: 'kj-n5-20', char: '金', level: 'N5', meanings: ['gold', 'money', 'Friday'], onyomi: ['キン', 'コン'], kunyomi: ['かね', 'かな-'], strokes: 8, radical: '金', radicalName: 'Metal (かね)',
      components: [{ symbol: '人', name: 'Roof', meaning: 'mountain shelter', role: 'semantic' }, { symbol: '王', name: 'King', meaning: 'precious ore + 2 nuggets', role: 'semantic' }],
      mnemonic: 'Hidden under a mountain roof (人), two shining gold nuggets flank a king’s pillar!', strokeTip: 'Roof strokes first, two inner bars, vertical spine, two side flecks, bottom base line last.',
      compounds: [{ word: 'お金', reading: 'おかね', romaji: 'okane', meaning: 'money', pitch: 0 }, { word: '金曜日', reading: 'きんようび', romaji: 'kinyōbi', meaning: 'Friday', pitch: 3 }, { word: '金色', reading: 'きんいろ', romaji: 'kin-iro', meaning: 'golden color', pitch: 0 }],
      exampleSentence: { jp: '金曜日の夜は暇です。', reading: 'きんようびの よるは ひまです。', romaji: 'Kinyōbi no yoru wa hima desu.', en: 'I am free on Friday evening.' }
    },
    {
      id: 'kj-n5-21', char: '土', level: 'N5', meanings: ['earth', 'soil', 'Saturday'], onyomi: ['ド', 'ト'], kunyomi: ['つち'], strokes: 3, radical: '土', radicalName: 'Earth (つち)',
      components: [{ symbol: '十', name: 'Sprout', meaning: 'plant rising', role: 'semantic' }, { symbol: '一', name: 'Ground', meaning: 'soil floor', role: 'semantic' }],
      mnemonic: 'A small sprout (十) pushing upward from the wide ground (一).', strokeTip: 'Short upper horizontal, vertical center line, long firm ground stroke at the bottom.',
      compounds: [{ word: '土曜日', reading: 'どようび', romaji: 'doyōbi', meaning: 'Saturday', pitch: 2 }, { word: '土地', reading: 'とち', romaji: 'tochi', meaning: 'land / plot', pitch: 0 }, { word: 'お土産', reading: 'おみやげ', romaji: 'omiyage', meaning: 'souvenir', pitch: 0 }],
      exampleSentence: { jp: '土曜日に買い物します。', reading: 'どようびに かいものします。', romaji: 'Doyōbi ni kaimono shimasu.', en: 'I go shopping on Saturday.' }
    },
    {
      id: 'kj-n5-22', char: '山', level: 'N5', meanings: ['mountain'], onyomi: ['サン', 'ザン'], kunyomi: ['やま'], strokes: 3, radical: '山', radicalName: 'Mountain (やま)',
      components: [{ symbol: '山', name: 'Three peaks', meaning: 'mountain range', role: 'radical' }],
      mnemonic: 'Three mountain peaks rising from a valley floor — the tallest peak anchors the center.', strokeTip: 'Center vertical peak FIRST, then left slope+base, then right peak wall closing it.',
      strokePaths: ['M 50 14 L 50 82', 'M 20 40 L 20 82 L 80 80', 'M 80 38 L 80 86'],
      compounds: [{ word: '富士山', reading: 'ふじさん', romaji: 'Fujisan', meaning: 'Mount Fuji', pitch: 1 }, { word: '山登り', reading: 'やまのぼり', romaji: 'yamanobori', meaning: 'mountain climbing', pitch: 3 }, { word: '火山', reading: 'かざん', romaji: 'kazan', meaning: 'volcano', pitch: 1 }],
      exampleSentence: { jp: '高い山が見えます。', reading: 'たかい やまが みえます。', romaji: 'Takai yama ga miemasu.', en: 'I can see a tall mountain.' }
    },
    {
      id: 'kj-n5-23', char: '川', level: 'N5', meanings: ['river', 'stream'], onyomi: ['セン'], kunyomi: ['かわ'], strokes: 3, radical: '川', radicalName: 'River (かわ)',
      components: [{ symbol: '川', name: 'Three ripples', meaning: 'flowing currents', role: 'radical' }],
      mnemonic: 'Three currents flowing smoothly side by side down a valley.', strokeTip: 'Strictly left to right: curved left stream, short middle stream, longest right stream.',
      strokePaths: ['M 26 20 L 26 54 Q 26 72 16 86', 'M 50 22 L 50 68', 'M 76 16 L 76 86'],
      compounds: [{ word: '小川', reading: 'おがわ', romaji: 'ogawa', meaning: 'brook / stream', pitch: 0 }, { word: '河川', reading: 'かせん', romaji: 'kasen', meaning: 'rivers (formal)', pitch: 1 }, { word: '川岸', reading: 'かわぎし', romaji: 'kawagishi', meaning: 'riverbank', pitch: 0 }],
      exampleSentence: { jp: 'この川の水はきれいです。', reading: 'この かわの みずは きれいです。', romaji: 'Kono kawa no mizu wa kirei desu.', en: 'The water of this river is clean.' }
    },
    {
      id: 'kj-n5-24', char: '人', level: 'N5', meanings: ['person', 'human'], onyomi: ['ジン', 'ニン'], kunyomi: ['ひと'], strokes: 2, radical: '人', radicalName: 'Person (ひと)',
      components: [{ symbol: '人', name: 'Walking stride', meaning: 'person seen in profile', role: 'radical' }],
      mnemonic: 'Two legs taking a steady step forward — humanity supporting itself.', strokeTip: 'Sweep downward-left FIRST, then support from mid-stroke sweeping downward-right.',
      strokePaths: ['M 50 14 Q 44 54 16 86', 'M 46 44 Q 60 66 84 86'],
      compounds: [{ word: '日本人', reading: 'にほんじん', romaji: 'Nihonjin', meaning: 'Japanese person', pitch: 4 }, { word: '三人', reading: 'さんにん', romaji: 'sannin', meaning: 'three people', pitch: 1 }, { word: '大人', reading: 'おとな', romaji: 'otona', meaning: 'adult', pitch: 0 }],
      exampleSentence: { jp: '優しい人に会いました。', reading: 'やさしい ひとに あいました。', romaji: 'Yasashii hito ni aimashita.', en: 'I met a kind person.' }
    },
    {
      id: 'kj-n5-25', char: '口', level: 'N5', meanings: ['mouth', 'entrance'], onyomi: ['コウ', 'ク'], kunyomi: ['くち'], strokes: 3, radical: '口', radicalName: 'Mouth (くち)',
      components: [{ symbol: '口', name: 'Open mouth', meaning: 'opening', role: 'radical' }],
      mnemonic: 'A clean wide-open square mouth (or doorway).', strokeTip: 'Left wall, top+right wall, close bottom last!',
      strokePaths: ['M 22 24 L 22 78', 'M 22 24 L 78 24 L 78 78', 'M 22 76 L 78 76'],
      compounds: [{ word: '入口', reading: 'いりぐち', romaji: 'iriguchi', meaning: 'entrance', pitch: 0 }, { word: '出口', reading: 'でぐち', romaji: 'deguchi', meaning: 'exit', pitch: 1 }, { word: '人口', reading: 'じんこう', romaji: 'jinkō', meaning: 'population', pitch: 0 }],
      exampleSentence: { jp: '駅の東口で待ちます。', reading: 'えきの ひがしぐちで まちます。', romaji: 'Eki no higashiguchi de machimasu.', en: 'I will wait at the east exit of the station.' }
    },
    {
      id: 'kj-n5-26', char: '大', level: 'N5', meanings: ['big', 'large'], onyomi: ['ダイ', 'タイ'], kunyomi: ['おお-', 'おお.きい'], strokes: 3, radical: '大', radicalName: 'Big (だい)',
      components: [{ symbol: '一', name: 'Arms wide', meaning: 'outstretched span', role: 'semantic' }, { symbol: '人', name: 'Person', meaning: 'standing tall', role: 'semantic' }],
      mnemonic: 'A person (人) stretching both arms wide to show "THIS big!"', strokeTip: 'Horizontal bar first, then left sweeping leg from top center, then right leg.',
      compounds: [{ word: '大きい', reading: 'おおきい', romaji: 'ōkii', meaning: 'big', pitch: 3 }, { word: '大学', reading: 'だいがく', romaji: 'daigaku', meaning: 'university', pitch: 0 }, { word: '大切', reading: 'たいせつ', romaji: 'taisetsu', meaning: 'important', pitch: 0 }],
      exampleSentence: { jp: '東京は大きな町です。', reading: 'とうきょうは おおきな まちです。', romaji: 'Tōkyō wa ōkina machi desu.', en: 'Tokyo is a big city.' }
    },
    {
      id: 'kj-n5-27', char: '小', level: 'N5', meanings: ['small', 'little'], onyomi: ['ショウ'], kunyomi: ['ちい.さい', 'こ-'], strokes: 3, radical: '小', radicalName: 'Small (しょう)',
      components: [{ symbol: '亅', name: 'Center spine', meaning: 'middle line', role: 'radical' }, { symbol: '八', name: 'Two crumbs', meaning: 'tiny drops', role: 'semantic' }],
      mnemonic: 'A vertical line dividing things smaller and smaller on each side.', strokeTip: 'Center hooked vertical FIRST, then left drop, then right drop.',
      compounds: [{ word: '小さい', reading: 'ちいさい', romaji: 'chiisai', meaning: 'small', pitch: 3 }, { word: '小学校', reading: 'しょうがっこう', romaji: 'shōgakkō', meaning: 'elementary school', pitch: 3 }, { word: '小説', reading: 'しょうせつ', romaji: 'shōsetsu', meaning: 'novel', pitch: 0 }],
      exampleSentence: { jp: '小さい猫が寝ています。', reading: 'ちいさい ねこが ねています。', romaji: 'Chiisai neko ga nete imasu.', en: 'A small cat is sleeping.' }
    },
    {
      id: 'kj-n5-28', char: '中', level: 'N5', meanings: ['middle', 'inside', 'China'], onyomi: ['チュウ'], kunyomi: ['なか'], strokes: 4, radical: '丨', radicalName: 'Line (ぼう)',
      components: [{ symbol: '口', name: 'Box', meaning: 'target', role: 'semantic' }, { symbol: '丨', name: 'Arrow', meaning: 'dead center', role: 'radical' }],
      mnemonic: 'An arrow piercing straight through the dead center of a rectangular target!', strokeTip: 'Draw the box 口 completely (3 strokes), then pierce straight down the middle.',
      compounds: [{ word: '中', reading: 'なか', romaji: 'naka', meaning: 'inside', pitch: 1 }, { word: '一日中', reading: 'いちにちじゅう', romaji: 'ichinichijū', meaning: 'all day long', pitch: 5 }, { word: '中国', reading: 'ちゅうごく', romaji: 'Chūgoku', meaning: 'China', pitch: 1 }],
      exampleSentence: { jp: 'かばんの中に本があります。', reading: 'かばんの なかに ほんが あります。', romaji: 'Kaban no naka ni hon ga arimasu.', en: 'There is a book inside the bag.' }
    },
    {
      id: 'kj-n5-29', char: '上', level: 'N5', meanings: ['up', 'above', 'top'], onyomi: ['ジョウ'], kunyomi: ['うえ', 'あ.がる', 'のぼ.る'], strokes: 3, radical: '一', radicalName: 'One (いち)',
      components: [{ symbol: '一', name: 'Base horizon', meaning: 'floor', role: 'radical' }, { symbol: '卜', name: 'Flag post', meaning: 'pointing up', role: 'semantic' }],
      mnemonic: 'A marker rising straight ABOVE the baseline horizon.', strokeTip: 'Center vertical first, tiny right branch, wide bottom floor last.',
      compounds: [{ word: '上手', reading: 'じょうず', romaji: 'jōzu', meaning: 'skillful', pitch: 3 }, { word: '机の上', reading: 'つくえのうえ', romaji: 'tsukue no ue', meaning: 'on the desk', pitch: 0 }, { word: '上がる', reading: 'あがる', romaji: 'agaru', meaning: 'to go up', pitch: 0 }],
      exampleSentence: { jp: '田中さんは歌が上手です。', reading: 'たなかさんは うたが じょうずです。', romaji: 'Tanaka-san wa uta ga jōzu desu.', en: 'Tanaka-san is good at singing.' }
    },
    {
      id: 'kj-n5-30', char: '下', level: 'N5', meanings: ['down', 'below', 'under'], onyomi: ['カ', 'ゲ'], kunyomi: ['した', 'さ.がる', 'くだ.さい'], strokes: 3, radical: '一', radicalName: 'One (いち)',
      components: [{ symbol: '一', name: 'Ceiling', meaning: 'horizon', role: 'radical' }, { symbol: '卜', name: 'Point down', meaning: 'dropping below', role: 'semantic' }],
      mnemonic: 'A marker hanging directly BELOW the ceiling line.', strokeTip: 'Wide top ceiling line first, center drop down, tiny right tick.',
      compounds: [{ word: '下手', reading: 'へた', romaji: 'heta', meaning: 'unskillful', pitch: 2 }, { word: '地下鉄', reading: 'ちかてつ', romaji: 'chikatetsu', meaning: 'subway', pitch: 0 }, { word: '下さい', reading: 'ください', romaji: 'kudasai', meaning: 'please give', pitch: 3 }],
      exampleSentence: { jp: '地下鉄で会社へ行きます。', reading: 'ちかてつで かいしゃへ いきます。', romaji: 'Chikatetsu de kaisha e ikimasu.', en: 'I go to the office by subway.' }
    },
    {
      id: 'kj-n5-31', char: '学', level: 'N5', meanings: ['study', 'learning', 'school'], onyomi: ['ガク'], kunyomi: ['まな.ぶ'], strokes: 8, radical: '子', radicalName: 'Child (こ)',
      components: [{ symbol: '⺍', name: 'Hands / sparks', meaning: 'knowledge', role: 'semantic' }, { symbol: '冖', name: 'Roof', meaning: 'schoolhouse', role: 'semantic' }, { symbol: '子', name: 'Child', meaning: 'learner', role: 'radical' }],
      mnemonic: 'A curious child (子) sitting safely under a school roof (冖) absorbing sparks of knowledge (⺍).', strokeTip: 'Three top sparks left-to-right, roof crown, then 子 (curved hook, leg, crossbar).',
      compounds: [{ word: '学生', reading: 'がくせい', romaji: 'gakusei', meaning: 'student', pitch: 0 }, { word: '学校', reading: 'がっこう', romaji: 'gakkō', meaning: 'school', pitch: 0 }, { word: '学ぶ', reading: 'まなぶ', romaji: 'manabu', meaning: 'to learn', pitch: 0 }],
      exampleSentence: { jp: '私は大学の学生です。', reading: 'わたしは だいがくの がくせいです。', romaji: 'Watashi wa daigaku no gakusei desu.', en: 'I am a university student.' }
    },
    {
      id: 'kj-n5-32', char: '生', level: 'N5', meanings: ['life', 'birth', 'raw'], onyomi: ['セイ', 'ショウ'], kunyomi: ['い.きる', 'う.まれる', 'なま'], strokes: 5, radical: '生', radicalName: 'Life (うまれる)',
      components: [{ symbol: '生', name: 'Sprouting earth', meaning: 'new plant growing out of ground', role: 'radical' }],
      mnemonic: 'A fresh green plant sprouting upward out of the earth — the universal symbol of life!', strokeTip: 'Top-left tick, upper bar, center spine, middle bar, wide ground bar last.',
      compounds: [{ word: '先生', reading: 'せんせい', romaji: 'sensei', meaning: 'teacher', pitch: 3 }, { word: '生活', reading: 'せいかつ', romaji: 'seikatsu', meaning: 'daily life', pitch: 0 }, { word: '誕生日', reading: 'たんじょうび', romaji: 'tanjōbi', meaning: 'birthday', pitch: 3 }],
      exampleSentence: { jp: '先生は親切な方です。', reading: 'せんせいは しんせつな かたです。', romaji: 'Sensei wa shinsetsu na kata desu.', en: 'The teacher is a kind person.' }
    },
    {
      id: 'kj-n5-33', char: '本', level: 'N5', meanings: ['book', 'origin', 'counter for long things'], onyomi: ['ホン'], kunyomi: ['もと'], strokes: 5, radical: '木', radicalName: 'Tree (き)',
      components: [{ symbol: '木', name: 'Tree', meaning: 'paper / root source', role: 'radical' }, { symbol: '一', name: 'Root mark', meaning: 'marking the origin base', role: 'semantic' }],
      mnemonic: 'Draw a tree (木) and place a notch right at its roots — the origin/basis (and books are made of wood!).', strokeTip: 'Draw 木 completely (4 strokes), then add the lower horizontal root-mark last.',
      compounds: [{ word: '日本', reading: 'にほん', romaji: 'Nihon', meaning: 'Japan', pitch: 2 }, { word: '本当', reading: 'ほんとう', romaji: 'hontō', meaning: 'truth / really', pitch: 0 }, { word: '本屋', reading: 'ほんや', romaji: 'honya', meaning: 'bookstore', pitch: 1 }],
      exampleSentence: { jp: '図書館で本を借ります。', reading: 'としょかんで ほんを かります。', romaji: 'Toshokan de hon o karimasu.', en: 'I borrow books at the library.' }
    },
    {
      id: 'kj-n5-34', char: '見', level: 'N5', meanings: ['see', 'look', 'show'], onyomi: ['ケン'], kunyomi: ['み.る', 'み.せる'], strokes: 7, radical: '見', radicalName: 'See (みる)',
      components: [{ symbol: '目', name: 'Eye', meaning: 'vision', role: 'radical' }, { symbol: '儿', name: 'Walking legs', meaning: 'person looking around', role: 'semantic' }],
      mnemonic: 'A giant wide eye (目) perched on two walking legs (儿) strolling around to look at things.', strokeTip: 'Draw 目 first (5 strokes), then left leg sweep and right hooked leg.',
      compounds: [{ word: '見る', reading: 'みる', romaji: 'miru', meaning: 'to see / watch', pitch: 1 }, { word: '見学', reading: 'けんがく', romaji: 'kengaku', meaning: 'study tour / observation', pitch: 0 }, { word: '見せる', reading: 'みせる', romaji: 'miseru', meaning: 'to show', pitch: 2 }],
      exampleSentence: { jp: '写真を私に見せてください。', reading: 'しゃしんを わたしに みせてください。', romaji: 'Shashin o watashi ni misete kudasai.', en: 'Please show me the photo.' }
    },
    {
      id: 'kj-n5-35', char: '行', level: 'N5', meanings: ['go', 'line', 'conduct'], onyomi: ['コウ', 'ギョウ'], kunyomi: ['い.く', 'おこな.う'], strokes: 6, radical: '行', radicalName: 'Go (ぎょうがまえ)',
      components: [{ symbol: '彳', name: 'Left step', meaning: 'crossroad', role: 'radical' }, { symbol: '亍', name: 'Right step', meaning: 'avenue', role: 'semantic' }],
      mnemonic: 'A bird’s-eye view of a busy city intersection where people GO in every direction.', strokeTip: 'Left side top-to-bottom (3 strokes), then right side top-to-bottom (3 strokes).',
      compounds: [{ word: '行く', reading: 'いく', romaji: 'iku', meaning: 'to go', pitch: 0 }, { word: '銀行', reading: 'ぎんこう', romaji: 'ginkō', meaning: 'bank', pitch: 0 }, { word: '旅行', reading: 'りょこう', romaji: 'ryokō', meaning: 'travel / trip', pitch: 0 }],
      exampleSentence: { jp: '夏休みに沖縄へ旅行します。', reading: 'なつやすみに おきなわへ りょこうします。', romaji: 'Natsuyasumi ni Okinawa e ryokō shimasu.', en: 'I will travel to Okinawa during summer vacation.' }
    },
    {
      id: 'kj-n5-36', char: '食', level: 'N5', meanings: ['eat', 'food', 'meal'], onyomi: ['ショク'], kunyomi: ['た.べる', 'く.う'], strokes: 9, radical: '食', radicalName: 'Eat (しょく)',
      components: [{ symbol: '人', name: 'Lid / roof', meaning: 'covering a bowl', role: 'semantic' }, { symbol: '良', name: 'Good rice', meaning: 'nourishing meal', role: 'semantic' }],
      mnemonic: 'A steaming pot of good rice under a triangular lid ready to eat!', strokeTip: 'Top roof sweeps, short center dot, inner box, long left-down vertical hook, two right closing ticks.',
      compounds: [{ word: '食べる', reading: 'たべる', romaji: 'taberu', meaning: 'to eat', pitch: 2 }, { word: '食事', reading: 'しょくじ', romaji: 'shokuji', meaning: 'meal', pitch: 0 }, { word: '食堂', reading: 'しょくどう', romaji: 'shokudō', meaning: 'cafeteria / diner', pitch: 0 }],
      exampleSentence: { jp: '食堂で昼ご飯を食べました。', reading: 'しょくどうで ひるごはんを たべました。', romaji: 'Shokudō de hirugohan o tabemashita.', en: 'I ate lunch at the cafeteria.' }
    },
    {
      id: 'kj-n5-37', char: '飲', level: 'N5', meanings: ['drink'], onyomi: ['イン'], kunyomi: ['の.む'], strokes: 12, radical: '食', radicalName: 'Food radical (しょくへん)',
      components: [{ symbol: '飠', name: 'Food/nourishment', meaning: 'consuming', role: 'radical' }, { symbol: '欠', name: 'Yawning mouth', meaning: 'gaping open to sip', role: 'semantic' }],
      mnemonic: 'A person opening their mouth wide (欠) to consume liquid nourishment (飠).', strokeTip: 'Build the entire left food radical cleanly before drawing 欠 on the right.',
      compounds: [{ word: '飲む', reading: 'のむ', romaji: 'nomu', meaning: 'to drink', pitch: 1 }, { word: '飲み物', reading: 'のみもの', romaji: 'nomimono', meaning: 'beverage', pitch: 2 }, { word: '飲食店', reading: 'いんしょくてん', romaji: 'inshokuten', meaning: 'restaurant / eatery', pitch: 3 }],
      exampleSentence: { jp: '温かいお茶を飲みましょう。', reading: 'あたたかい おちゃを のみましょう。', romaji: 'Atatakai ocha o nomimashō.', en: 'Let’s drink warm tea.' }
    },
    {
      id: 'kj-n5-38', char: '時', level: 'N5', meanings: ['time', 'hour', 'o’clock'], onyomi: ['ジ'], kunyomi: ['とき'], strokes: 10, radical: '日', radicalName: 'Sun (ひへん)',
      components: [{ symbol: '日', name: 'Sun', meaning: 'solar position', role: 'radical' }, { symbol: '寺', name: 'Temple', meaning: 'temple bell / phonetic ジ', role: 'phonetic' }],
      mnemonic: 'The sun (日) rising past the temple (寺) tower where monks strike the bell to announce the time.', strokeTip: 'Compact slim 日 on the left, then 寺 (土 above 寸) on the right.',
      compounds: [{ word: '時間', reading: 'じかん', romaji: 'jikan', meaning: 'time / duration', pitch: 0 }, { word: '時計', reading: 'とけい', romaji: 'tokei', meaning: 'clock / watch', pitch: 0 }, { word: '時々', reading: 'ときどき', romaji: 'tokidoki', meaning: 'sometimes', pitch: 0 }],
      exampleSentence: { jp: '時々公園を散歩します。', reading: 'ときどき こうえんを さんぽします。', romaji: 'Tokidoki kōen o sanpo shimasu.', en: 'I sometimes stroll through the park.' }
    },
    {
      id: 'kj-n5-39', char: '駅', level: 'N5', meanings: ['station'], onyomi: ['エキ'], kunyomi: [], strokes: 14, radical: '馬', radicalName: 'Horse (うまへん)',
      components: [{ symbol: '馬', name: 'Horse', meaning: 'relay horses', role: 'radical' }, { symbol: '尺', name: 'Measure', meaning: 'distance marker / phonetic', role: 'phonetic' }],
      mnemonic: 'Ancient postal stations kept fresh relay horses (馬) at every measured (尺) distance — today, train stations!', strokeTip: 'Draw the condensed horse radical on the left cleanly; keep 尺 balanced and graceful on the right.',
      compounds: [{ word: '駅員', reading: 'えきいん', romaji: 'ekiin', meaning: 'station staff', pitch: 2 }, { word: '駅前', reading: 'えきまえ', romaji: 'ekimae', meaning: 'in front of the station', pitch: 3 }, { word: '東京駅', reading: 'とうきょうえき', romaji: 'Tōkyō-eki', meaning: 'Tokyo Station', pitch: 5 }],
      exampleSentence: { jp: '駅の近くにカフェがあります。', reading: 'えきの ちかくに カフェが あります。', romaji: 'Eki no chikaku ni kafe ga arimasu.', en: 'There is a café near the station.' }
    },
    {
      id: 'kj-n5-40', char: '語', level: 'N5', meanings: ['language', 'word', 'speak'], onyomi: ['ゴ'], kunyomi: ['かた.る'], strokes: 14, radical: '言', radicalName: 'Speech (ごんべん)',
      components: [{ symbol: '言', name: 'Say / words', meaning: 'language', role: 'radical' }, { symbol: '吾', name: 'I / myself', meaning: 'five mouths / phonetic ゴ', role: 'phonetic' }],
      mnemonic: 'When my (吾) words (言) are spoken clearly, it becomes a language (語).', strokeTip: 'Keep the 言 radical slim (7 strokes), then write 五 stacked neatly above 口.',
      compounds: [{ word: '日本語', reading: 'にほんご', romaji: 'nihongo', meaning: 'Japanese language', pitch: 0 }, { word: '英語', reading: 'えいご', romaji: 'eigo', meaning: 'English language', pitch: 0 }, { word: '単語', reading: 'たんご', romaji: 'tango', meaning: 'vocabulary word', pitch: 0 }],
      exampleSentence: { jp: '新しい単語を覚えました。', reading: 'あたらしい たんごを おぼえました。', romaji: 'Atarashii tango o oboemashita.', en: 'I memorized new vocabulary words.' }
    },
  ],
  vocab: [
    { id: 'vb-n5-1', word: 'おはよう', reading: 'おはよう', romaji: 'ohayō', meaning: 'good morning (casual)', level: 'N5', pos: 'expression', category: 'Greetings', pitch: 0, register: 'casual', example: { jp: 'おはよう、元気？', reading: 'おはよう、げんき？', romaji: 'Ohayō, genki?', en: 'Morning! How are you?' } },
    { id: 'vb-n5-2', word: 'おはようございます', reading: 'おはようございます', romaji: 'ohayō gozaimasu', meaning: 'good morning (polite)', level: 'N5', pos: 'expression', category: 'Greetings', pitch: 7, register: 'polite', example: { jp: '先生、おはようございます。', reading: 'せんせい、おはようございます。', romaji: 'Sensei, ohayō gozaimasu.', en: 'Good morning, teacher.' } },
    { id: 'vb-n5-3', word: 'ありがとう', reading: 'ありがとう', romaji: 'arigatō', meaning: 'thank you', level: 'N5', pos: 'expression', category: 'Greetings', pitch: 2, register: 'casual', example: { jp: '手伝ってくれてありがとう。', reading: 'てつだってくれて ありがとう。', romaji: 'Tetsudatte kurete arigatō.', en: 'Thanks for helping me.' } },
    { id: 'vb-n5-4', word: 'すみません', reading: 'すみません', romaji: 'sumimasen', meaning: 'excuse me / I am sorry', level: 'N5', pos: 'expression', category: 'Greetings', pitch: 4, register: 'polite', example: { jp: 'すみません、駅はどこですか。', reading: 'すみません、えきは どこですか。', romaji: 'Sumimasen, eki wa doko desu ka.', en: 'Excuse me, where is the station?' } },
    { id: 'vb-n5-5', word: '私', reading: 'わたし', romaji: 'watashi', meaning: 'I, me', level: 'N5', pos: 'noun', category: 'People', pitch: 0, register: 'neutral', example: { jp: '私は学生です。', reading: 'わたしは がくせいです。', romaji: 'Watashi wa gakusei desu.', en: 'I am a student.' } },
    { id: 'vb-n5-6', word: '友達', reading: 'ともだち', romaji: 'tomodachi', meaning: 'friend', level: 'N5', pos: 'noun', category: 'People', pitch: 0, register: 'neutral', example: { jp: '友達とカフェに行きます。', reading: 'ともだちと カフェに いきます。', romaji: 'Tomodachi to kafe ni ikimasu.', en: 'I am going to a café with my friend.' } },
    { id: 'vb-n5-7', word: '先生', reading: 'せんせい', romaji: 'sensei', meaning: 'teacher, doctor', level: 'N5', pos: 'noun', category: 'People', pitch: 3, register: 'polite', example: { jp: '山田先生は優しいです。', reading: 'やまだせんせいは やさしいです。', romaji: 'Yamada-sensei wa yasashii desu.', en: 'Professor Yamada is kind.' } },
    { id: 'vb-n5-8', word: '学生', reading: 'がくせい', romaji: 'gakusei', meaning: 'student', level: 'N5', pos: 'noun', category: 'People', pitch: 0, register: 'neutral', example: { jp: '兄は大学生です。', reading: 'あには だいがくせいです。', romaji: 'Ani wa daigakusei desu.', en: 'My older brother is a college student.' } },
    { id: 'vb-n5-9', word: '家族', reading: 'かぞく', romaji: 'kazoku', meaning: 'family', level: 'N5', pos: 'noun', category: 'People', pitch: 1, register: 'neutral', example: { jp: '家族は四人です。', reading: 'かぞくは よにんです。', romaji: 'Kazoku wa yonin desu.', en: 'There are four people in my family.' } },
    { id: 'vb-n5-10', word: '食べる', reading: 'たべる', romaji: 'taberu', meaning: 'to eat', level: 'N5', pos: 'verb-ichidan', category: 'Daily Verbs', pitch: 2, register: 'neutral', example: { jp: '朝ご飯を食べます。', reading: 'あさごはんを たべます。', romaji: 'Asagohan o tabemasu.', en: 'I eat breakfast.' } },
    { id: 'vb-n5-11', word: '飲む', reading: 'のむ', romaji: 'nomu', meaning: 'to drink', level: 'N5', pos: 'verb-godan', category: 'Daily Verbs', pitch: 1, register: 'neutral', example: { jp: '毎朝コーヒーを飲みます。', reading: 'まいあさ コーヒーを のみます。', romaji: 'Maiasa kōhī o nomimasu.', en: 'I drink coffee every morning.' } },
    { id: 'vb-n5-12', word: '行く', reading: 'いく', romaji: 'iku', meaning: 'to go', level: 'N5', pos: 'verb-godan', category: 'Daily Verbs', pitch: 0, register: 'neutral', note: 'Irregular て-form: 行って (itte)', example: { jp: '明日、学校へ行きます。', reading: 'あした、がっこうへ いきます。', romaji: 'Ashita, gakkō e ikimasu.', en: 'I will go to school tomorrow.' } },
    { id: 'vb-n5-13', word: '来る', reading: 'くる', romaji: 'kuru', meaning: 'to come', level: 'N5', pos: 'verb-irregular', category: 'Daily Verbs', pitch: 1, register: 'neutral', example: { jp: '友達が家に来ます。', reading: 'ともだちが いえに きます。', romaji: 'Tomodachi ga ie ni kimasu.', en: 'My friend is coming to my house.' } },
    { id: 'vb-n5-14', word: '見る', reading: 'みる', romaji: 'miru', meaning: 'to see, to watch', level: 'N5', pos: 'verb-ichidan', category: 'Daily Verbs', pitch: 1, register: 'neutral', example: { jp: '夜、テレビを見ます。', reading: 'よる、テレビを みます。', romaji: 'Yoru, terebi o mimasu.', en: 'I watch TV at night.' } },
    { id: 'vb-n5-15', word: '聞く', reading: 'きく', romaji: 'kiku', meaning: 'to listen, to ask', level: 'N5', pos: 'verb-godan', category: 'Daily Verbs', pitch: 0, register: 'neutral', example: { jp: '音楽を聞きます。', reading: 'おんがくを ききます。', romaji: 'Ongaku o kikimasu.', en: 'I listen to music.' } },
    { id: 'vb-n5-16', word: '読む', reading: 'よむ', romaji: 'yomu', meaning: 'to read', level: 'N5', pos: 'verb-godan', category: 'Daily Verbs', pitch: 1, register: 'neutral', example: { jp: '図書館で本を読みます。', reading: 'としょかんで ほんを よみます。', romaji: 'Toshokan de hon o yomimasu.', en: 'I read a book at the library.' } },
    { id: 'vb-n5-17', word: '書く', reading: 'かく', romaji: 'kaku', meaning: 'to write', level: 'N5', pos: 'verb-godan', category: 'Daily Verbs', pitch: 1, register: 'neutral', example: { jp: 'ノートに漢字を書きます。', reading: 'ノートに かんじを かきます。', romaji: 'Nōto ni kanji o kakimasu.', en: 'I write kanji in my notebook.' } },
    { id: 'vb-n5-18', word: '話す', reading: 'はなす', romaji: 'hanasu', meaning: 'to speak, to talk', level: 'N5', pos: 'verb-godan', category: 'Daily Verbs', pitch: 2, register: 'neutral', example: { jp: '日本語で話しましょう。', reading: 'にほんごで はなしましょう。', romaji: 'Nihongo de hanashimashō.', en: 'Let’s speak in Japanese.' } },
    { id: 'vb-n5-19', word: '買う', reading: 'かう', romaji: 'kau', meaning: 'to buy', level: 'N5', pos: 'verb-godan', category: 'Daily Verbs', pitch: 0, register: 'neutral', example: { jp: 'パンを買いました。', reading: 'パンを かいました。', romaji: 'Pan o kaimashita.', en: 'I bought bread.' } },
    { id: 'vb-n5-20', word: '寝る', reading: 'ねる', romaji: 'neru', meaning: 'to sleep', level: 'N5', pos: 'verb-ichidan', category: 'Daily Verbs', pitch: 0, register: 'neutral', example: { jp: '十一時に寝ます。', reading: 'じゅういちじに ねます。', romaji: 'Jūichi-ji ni nemasu.', en: 'I sleep at eleven.' } },
    { id: 'vb-n5-21', word: '起きる', reading: 'おきる', romaji: 'okiru', meaning: 'to wake up', level: 'N5', pos: 'verb-ichidan', category: 'Daily Verbs', pitch: 2, register: 'neutral', example: { jp: '七時に起きました。', reading: 'しちじに おきました。', romaji: 'Shichi-ji ni okimashita.', en: 'I woke up at seven.' } },
    { id: 'vb-n5-22', word: '勉強する', reading: 'べんきょうする', romaji: 'benkyō suru', meaning: 'to study', level: 'N5', pos: 'verb-irregular', category: 'Daily Verbs', pitch: 0, register: 'neutral', example: { jp: '毎日日本語を勉強しています。', reading: 'まいにち にほんごを べんきょうしています。', romaji: 'Mainichi nihongo o benkyō shite imasu.', en: 'I study Japanese every day.' } },
    { id: 'vb-n5-23', word: '橋', reading: 'はし', romaji: 'hashi', meaning: 'bridge (compare pitch!)', level: 'N5', pos: 'noun', category: 'Pitch Pairs', pitch: 2, register: 'neutral', note: 'はし [2] Odaka = bridge · はし [1] Atamadaka = chopsticks · はし [0] Heiban = edge!', example: { jp: '赤い橋を渡ります。', reading: 'あかい はしを わたります。', romaji: 'Akai hashi o watarimasu.', en: 'I cross the red bridge.' } },
    { id: 'vb-n5-24', word: '箸', reading: 'はし', romaji: 'hashi', meaning: 'chopsticks (pitch 1)', level: 'N5', pos: 'noun', category: 'Pitch Pairs', pitch: 1, register: 'neutral', note: 'Drop right after は (HA-shi). Compare 橋 [2] (ha-SHI↓).', example: { jp: '箸で食べます。', reading: 'はしで たべます。', romaji: 'Hashi de tabemasu.', en: 'I eat with chopsticks.' } },
    { id: 'vb-n5-25', word: '雨', reading: 'あめ', romaji: 'ame', meaning: 'rain (pitch 1)', level: 'N5', pos: 'noun', category: 'Pitch Pairs', pitch: 1, register: 'neutral', note: 'A-me [1] = rain. Compare あめ [0] (a-ME) = candy!', example: { jp: '雨が降っています。', reading: 'あめが ふっています。', romaji: 'Ame ga futte imasu.', en: 'It is raining.' } },
    { id: 'vb-n5-26', word: '飴', reading: 'あめ', romaji: 'ame', meaning: 'candy (pitch 0)', level: 'N5', pos: 'noun', category: 'Pitch Pairs', pitch: 0, register: 'neutral', note: 'Flat-high Heiban pitch differentiates candy from rain.', example: { jp: '甘い飴を食べます。', reading: 'あまい あめを たべます。', romaji: 'Amai ame o tabemasu.', en: 'I eat sweet candy.' } },
    { id: 'vb-n5-27', word: '今日', reading: 'きょう', romaji: 'kyō', meaning: 'today', level: 'N5', pos: 'noun', category: 'Time', pitch: 1, register: 'neutral', example: { jp: '今日はいい天気ですね。', reading: 'きょうは いい てんきですね。', romaji: 'Kyō wa ii tenki desu ne.', en: 'The weather is nice today, isn’t it?' } },
    { id: 'vb-n5-28', word: '明日', reading: 'あした', romaji: 'ashita', meaning: 'tomorrow', level: 'N5', pos: 'noun', category: 'Time', pitch: 3, register: 'neutral', example: { jp: '明日、会いましょう。', reading: 'あした、あいましょう。', romaji: 'Ashita, aimashō.', en: 'Let’s meet tomorrow.' } },
    { id: 'vb-n5-29', word: '昨日', reading: 'きのう', romaji: 'kinō', meaning: 'yesterday', level: 'N5', pos: 'noun', category: 'Time', pitch: 2, register: 'neutral', example: { jp: '昨日は忙しかったです。', reading: 'きのうは いそがしかったです。', romaji: 'Kinō wa isogashikatta desu.', en: 'Yesterday was busy.' } },
    { id: 'vb-n5-30', word: '時間', reading: 'じかん', romaji: 'jikan', meaning: 'time, hour', level: 'N5', pos: 'noun', category: 'Time', pitch: 0, register: 'neutral', example: { jp: '時間がありません。', reading: 'じかんが ありません。', romaji: 'Jikan ga arimasen.', en: 'I do not have time.' } },
    { id: 'vb-n5-31', word: '電車', reading: 'でんしゃ', romaji: 'densha', meaning: 'train', level: 'N5', pos: 'noun', category: 'Places & Travel', pitch: 0, register: 'neutral', example: { jp: '電車で会社に行きます。', reading: 'でんしゃで かいしゃに いきます。', romaji: 'Densha de kaisha ni ikimasu.', en: 'I go to the office by train.' } },
    { id: 'vb-n5-32', word: '駅', reading: 'えき', romaji: 'eki', meaning: 'station', level: 'N5', pos: 'noun', category: 'Places & Travel', pitch: 1, register: 'neutral', example: { jp: '次の駅で降ります。', reading: 'つぎの えきで おります。', romaji: 'Tsugi no eki de orimasu.', en: 'I get off at the next station.' } },
    { id: 'vb-n5-33', word: '図書館', reading: 'としょかん', romaji: 'toshokan', meaning: 'library', level: 'N5', pos: 'noun', category: 'Places & Travel', pitch: 2, register: 'neutral', example: { jp: '図書館は静かです。', reading: 'としょかんは しずかです。', romaji: 'Toshokan wa shizuka desu.', en: 'The library is quiet.' } },
    { id: 'vb-n5-34', word: '病院', reading: 'びょういん', romaji: 'byōin', meaning: 'hospital', level: 'N5', pos: 'noun', category: 'Places & Travel', pitch: 0, register: 'neutral', example: { jp: '病院へ薬をもらいに行きます。', reading: 'びょういんへ くすりを もらいに いきます。', romaji: 'Byōin e kusuri o morai ni ikimasu.', en: 'I am going to the hospital to get medicine.' } },
    { id: 'vb-n5-35', word: '大きい', reading: 'おおきい', romaji: 'ōkii', meaning: 'big, large', level: 'N5', pos: 'i-adj', category: 'Adjectives', pitch: 3, register: 'neutral', example: { jp: '大きい犬が走っています。', reading: 'おおきい いぬが はしっています。', romaji: 'Ōkii inu ga hashitte imasu.', en: 'A big dog is running.' } },
    { id: 'vb-n5-36', word: '小さい', reading: 'ちいさい', romaji: 'chiisai', meaning: 'small, little', level: 'N5', pos: 'i-adj', category: 'Adjectives', pitch: 3, register: 'neutral', example: { jp: 'この部屋は少し小さいです。', reading: 'この へやは すこし ちいさいです。', romaji: 'Kono heya wa sukoshi chiisai desu.', en: 'This room is a little small.' } },
    { id: 'vb-n5-37', word: '新しい', reading: 'あたらしい', romaji: 'atarashii', meaning: 'new', level: 'N5', pos: 'i-adj', category: 'Adjectives', pitch: 4, register: 'neutral', example: { jp: '新しい靴を買いました。', reading: 'あたらしい くつを かいました。', romaji: 'Atarashii kutsu o kaimashita.', en: 'I bought new shoes.' } },
    { id: 'vb-n5-38', word: '古い', reading: 'ふるい', romaji: 'furui', meaning: 'old (things)', level: 'N5', pos: 'i-adj', category: 'Adjectives', pitch: 2, register: 'neutral', example: { jp: '古いお寺を訪れました。', reading: 'ふるい おてらを おとずれました。', romaji: 'Furui otera o otozuremashita.', en: 'I visited an old temple.' } },
    { id: 'vb-n5-39', word: '高い', reading: 'たかい', romaji: 'takai', meaning: 'high, tall, expensive', level: 'N5', pos: 'i-adj', category: 'Adjectives', pitch: 2, register: 'neutral', example: { jp: 'この時計は高いです。', reading: 'この とけいは たかいです。', romaji: 'Kono tokei wa takai desu.', en: 'This watch is expensive.' } },
    { id: 'vb-n5-40', word: '安い', reading: 'やすい', romaji: 'yasui', meaning: 'cheap, inexpensive', level: 'N5', pos: 'i-adj', category: 'Adjectives', pitch: 2, register: 'neutral', example: { jp: 'この店は安くて美味しいです。', reading: 'この みせは やすくて おいしいです。', romaji: 'Kono mise wa yasukute oishii desu.', en: 'This shop is cheap and delicious.' } },
    { id: 'vb-n5-41', word: '美味しい', reading: 'おいしい', romaji: 'oishii', meaning: 'delicious', level: 'N5', pos: 'i-adj', category: 'Adjectives', pitch: 3, register: 'neutral', example: { jp: 'ラーメンがとても美味しいです。', reading: 'ラーメンが とても おいしいです。', romaji: 'Rāmen ga totemo oishii desu.', en: 'The ramen is very delicious.' } },
    { id: 'vb-n5-42', word: '難しい', reading: 'むずかしい', romaji: 'muzukashii', meaning: 'difficult', level: 'N5', pos: 'i-adj', category: 'Adjectives', pitch: 4, register: 'neutral', example: { jp: '漢字は少し難しいです。', reading: 'かんじは すこし むずかしいです。', romaji: 'Kanji wa sukoshi muzukashii desu.', en: 'Kanji is a bit difficult.' } },
    { id: 'vb-n5-43', word: '静か', reading: 'しずか', romaji: 'shizuka', meaning: 'quiet (な-adj)', level: 'N5', pos: 'na-adj', category: 'Adjectives', pitch: 1, register: 'neutral', example: { jp: '静かな町に住みたいです。', reading: 'しずかな まちに すみたいです。', romaji: 'Shizuka na machi ni sumitai desu.', en: 'I want to live in a quiet town.' } },
    { id: 'vb-n5-44', word: '元気', reading: 'げんき', romaji: 'genki', meaning: 'healthy, energetic (な-adj)', level: 'N5', pos: 'na-adj', category: 'Adjectives', pitch: 1, register: 'neutral', example: { jp: '祖母はとても元気です。', reading: 'そぼは とても げんきです。', romaji: 'Sobo wa totemo genki desu.', en: 'My grandmother is very energetic.' } },
    { id: 'vb-n5-45', word: '好き', reading: 'すき', romaji: 'suki', meaning: 'liked, fond of (な-adj)', level: 'N5', pos: 'na-adj', category: 'Adjectives', pitch: 2, register: 'neutral', example: { jp: '猫が好きです。', reading: 'ねこが すきです。', romaji: 'Neko ga suki desu.', en: 'I like cats.' } },
    { id: 'vb-n5-46', word: '上手', reading: 'じょうず', romaji: 'jōzu', meaning: 'skillful, good at', level: 'N5', pos: 'na-adj', category: 'Adjectives', pitch: 3, register: 'neutral', example: { jp: '料理が上手ですね。', reading: 'りょうりが じょうずですね。', romaji: 'Ryōri ga jōzu desu ne.', en: 'You are good at cooking!' } },
    { id: 'vb-n5-47', word: 'きれい', reading: 'きれい', romaji: 'kirei', meaning: 'pretty, clean (な-adj!)', level: 'N5', pos: 'na-adj', category: 'Adjectives', pitch: 1, register: 'neutral', note: 'Ends in い, but conjugates as a な-adjective (きれいな花)!', example: { jp: 'きれいな桜ですね。', reading: 'きれいな さくらですね。', romaji: 'Kirei na sakura desu ne.', en: 'What pretty cherry blossoms!' } },
    { id: 'vb-n5-48', word: 'とても', reading: 'とても', romaji: 'totemo', meaning: 'very', level: 'N5', pos: 'adverb', category: 'Adverbs', pitch: 0, register: 'neutral', example: { jp: '今日はとても寒いです。', reading: 'きょうは とても さむいです。', romaji: 'Kyō wa totemo samui desu.', en: 'It is very cold today.' } },
    { id: 'vb-n5-49', word: '時々', reading: 'ときどき', romaji: 'tokidoki', meaning: 'sometimes', level: 'N5', pos: 'adverb', category: 'Adverbs', pitch: 0, register: 'neutral', example: { jp: '時々映画を見ます。', reading: 'ときどき えいがを みます。', romaji: 'Tokidoki eiga o mimasu.', en: 'I sometimes watch movies.' } },
    { id: 'vb-n5-50', word: '朝ご飯', reading: 'あさごはん', romaji: 'asagohan', meaning: 'breakfast', level: 'N5', pos: 'noun', category: 'Food', pitch: 3, register: 'neutral', example: { jp: '毎日朝ご飯を食べます。', reading: 'まいにち あさごはんを たべます。', romaji: 'Mainichi asagohan o tabemasu.', en: 'I eat breakfast every day.' } },
    { id: 'vb-n5-51', word: 'お茶', reading: 'おちゃ', romaji: 'ocha', meaning: 'green tea', level: 'N5', pos: 'noun', category: 'Food', pitch: 0, register: 'polite', example: { jp: 'お茶を一杯ください。', reading: 'おちゃを いっぱい ください。', romaji: 'Ocha o ippai kudasai.', en: 'Please give me one cup of tea.' } },
    { id: 'vb-n5-52', word: '天気', reading: 'てんき', romaji: 'tenki', meaning: 'weather', level: 'N5', pos: 'noun', category: 'Nature', pitch: 1, register: 'neutral', example: { jp: '明日の天気はどうですか。', reading: 'あしたの てんきは どうですか。', romaji: 'Ashita no tenki wa dō desu ka.', en: 'How is the weather tomorrow?' } },
    { id: 'vb-n5-53', word: '音楽', reading: 'おんがく', romaji: 'ongaku', meaning: 'music', level: 'N5', pos: 'noun', category: 'Hobbies', pitch: 1, register: 'neutral', example: { jp: '日本の音楽が好きです。', reading: 'にほんの おんがくが すきです。', romaji: 'Nihon no ongaku ga suki desu.', en: 'I like Japanese music.' } },
    { id: 'vb-n5-54', word: '写真', reading: 'しゃしん', romaji: 'shashin', meaning: 'photograph', level: 'N5', pos: 'noun', category: 'Hobbies', pitch: 0, register: 'neutral', example: { jp: 'ここで写真を撮ってもいいですか。', reading: 'ここで しゃしんを とっても いいですか。', romaji: 'Koko de shashin o tottemo ii desu ka.', en: 'May I take a photo here?' } },
    { id: 'vb-n5-55', word: '買い物', reading: 'かいもの', romaji: 'kaimono', meaning: 'shopping', level: 'N5', pos: 'noun', category: 'Daily Life', pitch: 0, register: 'neutral', example: { jp: '週末に買い物に行きます。', reading: 'しゅうまつに かいものに いきます。', romaji: 'Shūmatsu ni kaimono ni ikimasu.', en: 'I go shopping on the weekend.' } },
  ],
  grammar: [
    {
      id: 'gr-n5-1', pattern: 'A は B です', reading: 'A は B です', romaji: 'A wa B desu', title: 'Equating & Polite Copula', level: 'N5', tag: 'Foundation', register: 'polite',
      formation: ['Noun A', 'は', 'Noun B / Adj', 'です'],
      summary: 'Sets Topic A and states what it is (B) politely. Replace です with ではありません / じゃありません to negate.',
      visualMetaphor: 'A spotlight (は) illuminates A, then an equals sign (=です) politely connects it to label B.',
      nuance: 'Remember Japanese omits the topic when obvious from context, so just 学生です means "I am a student".',
      commonMistake: { wrong: '私 は 学生 だです。', right: '私は学生です。', why: 'Never stack casual だ with polite です!' },
      examples: [
        {
          jp: '私は日本の学生です。', reading: 'わたしは にほんの がくせいです。', romaji: 'Watashi wa Nihon no gakusei desu.', en: 'I am a student in Japan.', literal: '[I] topic [Japan’s student] am.',
          tokens: [
            { text: '私', reading: 'わたし', gloss: 'I', role: 'topic' },
            { text: 'は', gloss: 'TOPIC', role: 'grammar' },
            { text: '日本の', reading: 'にほんの', gloss: 'of Japan', role: 'modifier' },
            { text: '学生', reading: 'がくせい', gloss: 'student', role: 'subject' },
            { text: 'です', gloss: 'am (polite)', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-2', pattern: '〜か', reading: '〜か', romaji: '~ka', title: 'Question Marker', level: 'N5', tag: 'Questions', register: 'polite',
      formation: ['Polite Sentence', 'か'],
      summary: 'Add か to the end of a polite sentence to turn it into a question — Japanese needs no word-order swap!',
      visualMetaphor: 'A vocal question mark snapped neatly onto the right end of any statement.',
      nuance: 'In formal writing, end with 。 even when using か. In casual speech, drop か and raise intonation.',
      examples: [
        {
          jp: 'これはあなたの本ですか。', reading: 'これは あなたの ほんですか。', romaji: 'Kore wa anata no hon desu ka.', en: 'Is this your book?',
          tokens: [
            { text: 'これ', gloss: 'this', role: 'topic' },
            { text: 'は', gloss: 'TOPIC', role: 'grammar' },
            { text: 'あなたの', gloss: 'your', role: 'modifier' },
            { text: '本', reading: 'ほん', gloss: 'book', role: 'subject' },
            { text: 'ですか', gloss: 'is it?', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-3', pattern: '〜ます / 〜ません / 〜ました', reading: '〜ます', romaji: '~masu', title: 'Polite Verb Tenses', level: 'N5', tag: 'Verbs', register: 'polite',
      formation: ['Verb Stem (ます-stem)', 'ます / ません / ました / ませんでした'],
      summary: 'The core polite verb engine covering non-past affirmative, negative, past affirmative, and past negative.',
      visualMetaphor: 'Four labeled switches on one polite handle: ON, OFF, PAST-ON, PAST-OFF.',
      nuance: 'Non-past (ます) expresses BOTH habitual actions ("I eat every day") and future actions ("I will eat").',
      examples: [
        {
          jp: '昨日、映画を見ませんでした。', reading: 'きのう、えいがを みませんでした。', romaji: 'Kinō, eiga o mimasen deshita.', en: 'I did not watch a movie yesterday.',
          tokens: [
            { text: '昨日、', reading: 'きのう', gloss: 'yesterday', role: 'time' },
            { text: '映画', reading: 'えいが', gloss: 'movie', role: 'object' },
            { text: 'を', gloss: 'OBJ', role: 'grammar' },
            { text: '見ませんでした', reading: 'みませんでした', gloss: 'did not watch', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-4', pattern: '〜が あります / います', reading: '〜があります / います', romaji: '~ga arimasu / imasu', title: 'Existence (Inanimate vs Animate)', level: 'N5', tag: 'Existence', register: 'polite',
      formation: ['Place', 'に', 'Thing / Person', 'が', 'あります / います'],
      summary: 'States that something exists at a place. Use あります for non-living things (and plants), います for people and animals.',
      visualMetaphor: 'Two drawers: あります holds static objects & plants; います holds breathing movers.',
      nuance: 'Remember static existence uses に for location (not で!).',
      commonMistake: { wrong: '庭に猫があります。', right: '庭に猫がいます。', why: 'Cats are living animals that move on their own, so use います!' },
      examples: [
        {
          jp: '机の上にペンがあります。', reading: 'つくえの うえに ペンが あります。', romaji: 'Tsukue no ue ni pen ga arimasu.', en: 'There is a pen on top of the desk.',
          tokens: [
            { text: '机の上', reading: 'つくえのうえ', gloss: 'top of desk', role: 'location' },
            { text: 'に', gloss: 'AT (static)', role: 'grammar' },
            { text: 'ペン', gloss: 'pen', role: 'subject' },
            { text: 'が', gloss: 'SUBJ', role: 'grammar' },
            { text: 'あります', gloss: 'exists', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-5', pattern: '〜ましょう / 〜ませんか', reading: '〜ましょう', romaji: '~mashō / ~masen ka', title: 'Invitations & Suggestions', level: 'N5', tag: 'Interaction', register: 'polite',
      formation: ['Verb Stem', 'ましょう (let’s)', '| ませんか (won’t you?)'],
      summary: '〜ましょう enthusiastically proposes doing something together. 〜ませんか politely invites while leaving room to decline.',
      visualMetaphor: '〜ましょう waves someone forward; 〜ませんか gently opens the door and asks.',
      contrast: { withPattern: '〜ませんか vs 〜ましょう', difference: 'Use 〜ませんか when you aren’t sure the listener is free; use 〜ましょう once both agree ("Let’s go!").' },
      examples: [
        {
          jp: '一緒にお茶を飲みませんか。', reading: 'いっしょに おちゃを のみませんか。', romaji: 'Issho ni ocha o nomimasen ka.', en: 'Won’t you drink tea together?',
          tokens: [
            { text: '一緒に', reading: 'いっしょに', gloss: 'together', role: 'modifier' },
            { text: 'お茶', reading: 'おちゃ', gloss: 'tea', role: 'object' },
            { text: 'を', gloss: 'OBJ', role: 'grammar' },
            { text: '飲みませんか', reading: 'のみませんか', gloss: 'won’t you drink?', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-6', pattern: '〜てください', reading: '〜てください', romaji: '~te kudasai', title: 'Polite Requests', level: 'N5', tag: 'Te-form', register: 'polite',
      formation: ['Verb て-form', 'ください'],
      summary: 'Turns any verb into a polite request: "Please do ~." Add ないでください for "Please do not ~."',
      visualMetaphor: 'The て-form hands the action smoothly into the polite basket ください ("please give").',
      examples: [
        {
          jp: 'ゆっくり話してください。', reading: 'ゆっくり はなしてください。', romaji: 'Yukkuri hanashite kudasai.', en: 'Please speak slowly.',
          tokens: [
            { text: 'ゆっくり', gloss: 'slowly', role: 'modifier' },
            { text: '話して', reading: 'はなして', gloss: 'speak (te)', role: 'verb' },
            { text: 'ください', gloss: 'please', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-7', pattern: '〜ています', reading: '〜ています', romaji: '~te imasu', title: 'Ongoing Action & Resultant State', level: 'N5', tag: 'Te-form', register: 'polite',
      formation: ['Verb て-form', 'います'],
      summary: 'Describes an action happening right now ("is doing") OR a persistent state after a change (結婚しています = is married, 住んでいます = lives).',
      visualMetaphor: 'A movie reel currently rolling (〜ている), or a lamp turned on and staying lit.',
      nuance: 'For state-change verbs like 知る (come to know), 知っています means "I know" — NOT "I am knowing".',
      examples: [
        {
          jp: '今、音楽を聞いています。', reading: 'いま、おんがくを きいています。', romaji: 'Ima, ongaku o kiite imasu.', en: 'I am listening to music right now.',
          tokens: [
            { text: '今、', reading: 'いま', gloss: 'now', role: 'time' },
            { text: '音楽', reading: 'おんがく', gloss: 'music', role: 'object' },
            { text: 'を', gloss: 'OBJ', role: 'grammar' },
            { text: '聞いています', reading: 'きいています', gloss: 'am listening', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-8', pattern: '〜てもいいです', reading: '〜てもいいです', romaji: '~temo ii desu', title: 'Asking & Giving Permission', level: 'N5', tag: 'Te-form', register: 'polite',
      formation: ['Verb て-form', 'も', 'いいです (か)'],
      summary: 'Expresses "It is okay even if you do ~ / May I ~?"',
      visualMetaphor: 'A green traffic light approving the action you just named.',
      examples: [
        {
          jp: 'ここで写真を撮ってもいいですか。', reading: 'ここで しゃしんを とっても いいですか。', romaji: 'Koko de shashin o tottemo ii desu ka.', en: 'May I take a photo here?',
          tokens: [
            { text: 'ここ', gloss: 'here', role: 'location' },
            { text: 'で', gloss: 'AT (action)', role: 'grammar' },
            { text: '写真を', reading: 'しゃしんを', gloss: 'photo OBJ', role: 'object' },
            { text: '撮ってもいいですか', reading: 'とってもいいですか', gloss: 'is it okay to take?', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-9', pattern: '〜てはいけません', reading: '〜てはいけません', romaji: '~te wa ikemasen', title: 'Prohibition (Must Not)', level: 'N5', tag: 'Te-form', register: 'polite',
      formation: ['Verb て-form', 'は', 'いけません'],
      summary: 'Clearly forbids an action: "You must not ~ / Do not ~." Commonly used in rules and signs.',
      visualMetaphor: 'A red stop barrier shutting off that specific action.',
      examples: [
        {
          jp: '図書館で走ってはいけません。', reading: 'としょかんで はしっては いけません。', romaji: 'Toshokan de hashitte wa ikemasen.', en: 'You must not run in the library.',
          tokens: [
            { text: '図書館で', reading: 'としょかんで', gloss: 'in the library', role: 'location' },
            { text: '走って', reading: 'はしって', gloss: 'run (te)', role: 'verb' },
            { text: 'はいけません', gloss: 'must not', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-10', pattern: '〜たいです', reading: '〜たいです', romaji: '~tai desu', title: 'Expressing Desire (Want to Do)', level: 'N5', tag: 'Desire', register: 'polite',
      formation: ['Verb Stem (ます-stem)', 'たい (です)'],
      summary: 'Expresses the speaker’s personal wish to do an action. Conjugates exactly like an い-adjective (たくない / たかった).',
      visualMetaphor: 'Attaching a wish-bubble directly onto any verb stem.',
      nuance: 'Use を or が for the object (日本に行きたい / 寿司が食べたい). For someone ELSE’s desire, use たがっている.',
      examples: [
        {
          jp: 'いつか日本へ行きたいです。', reading: 'いつか にほんへ いきたいです。', romaji: 'Itsuka Nihon e ikitai desu.', en: 'I want to go to Japan someday.',
          tokens: [
            { text: 'いつか', gloss: 'someday', role: 'time' },
            { text: '日本へ', reading: 'にほんへ', gloss: 'to Japan', role: 'target' },
            { text: '行きたいです', reading: 'いきたいです', gloss: 'want to go', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-11', pattern: '〜前に / 〜あとで', reading: '〜まえに / 〜あとで', romaji: '~mae ni / ~ato de', title: 'Before & After Sequencing', level: 'N5', tag: 'Time', register: 'neutral',
      formation: ['Verb dict. / Noun の', '前に', '| Verb た-form / Noun の', 'あとで'],
      summary: 'Orders events cleanly in time. Notice: 前に ALWAYS takes the dictionary (non-past) verb even for past sentences!',
      visualMetaphor: 'A timeline pin placed either LEFT (前に) or RIGHT (あとで) of the anchor event.',
      commonMistake: { wrong: '寝た前に本を読みました。', right: '寝る前に本を読みました。', why: 'Always use the DICTIONARY form before 前に, regardless of tense!' },
      examples: [
        {
          jp: '寝る前に本を読みます。', reading: 'ねる まえに ほんを よみます。', romaji: 'Neru mae ni hon o yomimasu.', en: 'I read a book before going to sleep.',
          tokens: [
            { text: '寝る', reading: 'ねる', gloss: 'sleep (dict.)', role: 'verb' },
            { text: '前に', reading: 'まえに', gloss: 'before', role: 'grammar' },
            { text: '本を', reading: 'ほんを', gloss: 'book OBJ', role: 'object' },
            { text: '読みます', reading: 'よみます', gloss: 'read', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-12', pattern: '〜から (Reason)', reading: '〜から', romaji: '~kara', title: 'Stating Reasons (Because)', level: 'N5', tag: 'Reasoning', register: 'neutral',
      formation: ['Clause (Reason)', 'から、', 'Clause (Result)'],
      summary: 'Links a clear cause or personal justification to a result. Always place the reason clause BEFORE the result!',
      visualMetaphor: 'Cause domino (から) tipping directly into the Result domino.',
      examples: [
        {
          jp: '今日は暑いから、水を飲みます。', reading: 'きょうは あついから、みずを のみます。', romaji: 'Kyō wa atsui kara, mizu o nomimasu.', en: 'Because today is hot, I will drink water.',
          tokens: [
            { text: '今日は', reading: 'きょうは', gloss: 'today', role: 'topic' },
            { text: '暑い', reading: 'あつい', gloss: 'hot', role: 'modifier' },
            { text: 'から、', gloss: 'because', role: 'connector' },
            { text: '水を', reading: 'みずを', gloss: 'water OBJ', role: 'object' },
            { text: '飲みます', reading: 'のみます', gloss: 'drink', role: 'verb' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-13', pattern: '〜より 〜のほうが', reading: '〜より 〜のほうが', romaji: '~yori ~no hō ga', title: 'Comparing Two Things', level: 'N5', tag: 'Comparison', register: 'neutral',
      formation: ['B (Standard)', 'より', 'A (Winner)', 'のほうが', 'Adjective'],
      summary: 'Compares A and B: "A is more [Adjective] than B." Remember より literally sticks to the thing you are comparing AGAINST.',
      visualMetaphor: 'A balance scale tipping heavier toward のほうが while lifting off より.',
      examples: [
        {
          jp: 'バスより電車のほうが速いです。', reading: 'バスより でんしゃの ほうが はやいです。', romaji: 'Basu yori densha no hō ga hayai desu.', en: 'Trains are faster than buses.',
          tokens: [
            { text: 'バスより', gloss: 'than bus', role: 'modifier' },
            { text: '電車のほうが', reading: 'でんしゃのほうが', gloss: 'train side', role: 'subject' },
            { text: '速いです', reading: 'はやいです', gloss: 'is faster', role: 'grammar' },
          ]
        }
      ]
    },
    {
      id: 'gr-n5-14', pattern: '〜に 行きます (Purpose)', reading: '〜に いきます', romaji: '~ni ikimasu', title: 'Going Somewhere to Do X', level: 'N5', tag: 'Motion', register: 'polite',
      formation: ['Verb Stem / Action Noun', 'に', '行く / 来る / 帰る'],
      summary: 'Pairs a destination action (stem or noun like 買い物) with に + motion verb to express purpose of travel.',
      visualMetaphor: 'The purpose pin (に) anchors where the movement arrow (行く) aims.',
      examples: [
        {
          jp: '東京へ映画を見に行きます。', reading: 'とうきょうへ えいがを みに いきます。', romaji: 'Tōkyō e eiga o mi ni ikimasu.', en: 'I am going to Tokyo to watch a movie.',
          tokens: [
            { text: '東京へ', reading: 'とうきょうへ', gloss: 'to Tokyo', role: 'target' },
            { text: '映画を', reading: 'えいがを', gloss: 'movie OBJ', role: 'object' },
            { text: '見に', reading: 'みに', gloss: 'to watch', role: 'grammar' },
            { text: '行きます', reading: 'いきます', gloss: 'go', role: 'verb' },
          ]
        }
      ]
    },
  ],
  readings: [
    {
      id: 'rd-n5-1', level: 'N5', title: '私の一日', titleReading: 'わたしの いちにち', titleEn: 'My Daily Routine', estimatedMinutes: 2, topic: 'Daily Life',
      sentences: [
        { jp: '私は毎日七時に起きます。', reading: 'わたしは まいにち しちじに おきます。', romaji: 'Watashi wa mainichi shichi-ji ni okimasu.', en: 'I wake up at seven every day.', highlightGrammar: ['に'] },
        { jp: '朝ご飯にパンと卵を食べて、コーヒーを飲みます。', reading: 'あさごはんに パンと たまごを たべて、コーヒーを のみます。', romaji: 'Asagohan ni pan to tamago o tabete, kōhī o nomimasu.', en: 'For breakfast I eat bread and eggs, and drink coffee.', highlightGrammar: ['食べて'] },
        { jp: '八時に電車で学校へ行きます。', reading: 'はちじに でんしゃで がっこうへ いきます。', romaji: 'Hachi-ji ni densha de gakkō e ikimasu.', en: 'At eight I go to school by train.', highlightGrammar: ['で', 'へ'] },
        { jp: '午後は図書館で日本語を勉強します。', reading: 'ごごは としょかんで にほんごを べんきょうします。', romaji: 'Gogo wa toshokan de nihongo o benkyō shimasu.', en: 'In the afternoon I study Japanese at the library.', highlightGrammar: ['で'] },
        { jp: '夜十一時に寝ます。', reading: 'よる じゅういちじに ねます。', romaji: 'Yoru jūichi-ji ni nemasu.', en: 'I go to sleep at eleven at night.' },
      ],
      glossary: [
        { word: '毎日', reading: 'まいにち', romaji: 'mainichi', meaning: 'every day', pos: 'noun/adv' },
        { word: '起きます', reading: 'おきます', romaji: 'okimasu', meaning: 'wake up', pos: 'verb' },
        { word: '朝ご飯', reading: 'あさごはん', romaji: 'asagohan', meaning: 'breakfast', pos: 'noun' },
        { word: '電車', reading: 'でんしゃ', romaji: 'densha', meaning: 'train', pos: 'noun' },
        { word: '図書館', reading: 'としょかん', romaji: 'toshokan', meaning: 'library', pos: 'noun' },
      ],
      questions: [
        { prompt: '何時に学校へ行きますか。', options: ['七時', '八時', '九時', '十一時'], answerIndex: 1, explanation: 'The text states 八時に電車で学校へ行きます (goes to school at 8).' },
        { prompt: '午後はどこで勉強しますか。', options: ['家', 'カフェ', '図書館', '公園'], answerIndex: 2, explanation: '午後は図書館で日本語を勉強します (studies at the library in the afternoon).' },
      ],
    },
    {
      id: 'rd-n5-2', level: 'N5', title: '駅前のカフェ', titleReading: 'えきまえの カフェ', titleEn: 'The Café by the Station', estimatedMinutes: 2, topic: 'Food & Places',
      sentences: [
        { jp: '駅の近くに新しいカフェがあります。', reading: 'えきの ちかくに あたらしい カフェが あります。', romaji: 'Eki no chikaku ni atarashii kafe ga arimasu.', en: 'There is a new café near the station.', highlightGrammar: ['があります'] },
        { jp: '小さくてとても静かな店です。', reading: 'ちいさくて とても しずかな みせです。', romaji: 'Chiisakute totemo shizuka na mise desu.', en: 'It is a small and very quiet shop.' },
        { jp: '昨日、友達とそこでケーキを食べました。', reading: 'きのう、ともだちと そこで ケーキを たべました。', romaji: 'Kinō, tomodachi to soko de kēki o tabemashita.', en: 'Yesterday, I ate cake there with my friend.' },
        { jp: '安くて美味しかったですから、また行きたいです。', reading: 'やすくて おいしかったですから、また いきたいです。', romaji: 'Yasukute oishikatta desu kara, mata ikitai desu.', en: 'Because it was cheap and delicious, I want to go again.', highlightGrammar: ['から', '行きたいです'] },
      ],
      glossary: [
        { word: '近く', reading: 'ちかく', romaji: 'chikaku', meaning: 'nearby / vicinity', pos: 'noun' },
        { word: '静か', reading: 'しずか', romaji: 'shizuka', meaning: 'quiet', pos: 'na-adj' },
        { word: '安い', reading: 'やすい', romaji: 'yasui', meaning: 'cheap', pos: 'i-adj' },
        { word: 'また', reading: 'また', romaji: 'mata', meaning: 'again', pos: 'adverb' },
      ],
      questions: [
        { prompt: 'カフェはどんな店ですか。', options: ['大きくてにぎやか', '小さくて静か', '古くて高い', '駅の中にある'], answerIndex: 1, explanation: 'Sentence 2 describes it as 小さくてとても静かな店.' },
        { prompt: 'どうしてまた行きたいですか。', options: ['友達の店だから', '安くて美味しかったから', '駅にないから', '大きいから'], answerIndex: 1, explanation: 'Sentence 4 explicitly states 安くて美味しかったですから.' },
      ],
    },
    {
      id: 'rd-n5-3', level: 'N5', title: '週末の予定', titleReading: 'しゅうまつの よてい', titleEn: 'Weekend Plans', estimatedMinutes: 2, topic: 'Travel & Hobbies',
      sentences: [
        { jp: '今週の土曜日は休みです。', reading: 'こんしゅうの どようびは やすみです。', romaji: 'Konshū no doyōbi wa yasumi desu.', en: 'This Saturday is a day off.' },
        { jp: '朝、友達と公園を散歩して、写真を撮りたいです。', reading: 'あさ、ともだちと こうえんを さんぽして、しゃしんを とりたいです。', romaji: 'Asa, tomodachi to kōen o sanpo shite, shashin o toritai desu.', en: 'In the morning I want to stroll in the park with my friend and take photos.' },
        { jp: '午後は本屋で日本語の本を買います。', reading: 'ごごは ほんやで にほんごの ほんを かいます。', romaji: 'Gogo wa honya de nihongo no hon o kaimasu.', en: 'In the afternoon I will buy a Japanese book at the bookstore.' },
        { jp: '日曜日には雨が降るそうですから、家で映画を見ます。', reading: 'にちようびには あめが ふるそうですから、いえで えいがを みます。', romaji: 'Nichiyōbi ni wa ame ga furu sō desu kara, ie de eiga o mimasu.', en: 'Since it seems it will rain on Sunday, I will watch a movie at home.' },
      ],
      glossary: [
        { word: '週末', reading: 'しゅうまつ', romaji: 'shūmatsu', meaning: 'weekend', pos: 'noun' },
        { word: '休み', reading: 'やすみ', romaji: 'yasumi', meaning: 'day off / holiday', pos: 'noun' },
        { word: '散歩', reading: 'さんぽ', romaji: 'sanpo', meaning: 'walk / stroll', pos: 'noun' },
        { word: '本屋', reading: 'ほんや', romaji: 'honya', meaning: 'bookstore', pos: 'noun' },
      ],
      questions: [
        { prompt: '土曜日の午後に何をしますか。', options: ['映画を見ます', '日本語の本を買います', '写真を撮ります', '寝ます'], answerIndex: 1, explanation: 'Sentence 3 says 午後は本屋で日本語の本を買います.' },
        { prompt: '日曜日はなぜ家で映画を見ますか。', options: ['忙しいから', '雨が降るから', '店が休みだから', '友達が来るから'], answerIndex: 1, explanation: 'Sentence 4 says 雨が降るそうですから (because it is supposed to rain).' },
      ],
    },
  ],
  examQuestions: [
    { id: 'ex-n5-1', level: 'N5', section: 'kanji', prompt: '「毎日」の読み方はどれですか。', options: ['まいげつ', 'まいにち', 'まいつき', 'まいしゅう'], answerIndex: 1, explanation: '毎 (every) + 日 (day) = まいにち.' },
    { id: 'ex-n5-2', level: 'N5', section: 'kanji', prompt: '「五百円」はいくらですか。', options: ['50 yen', '500 yen', '5,000 yen', '50,000 yen'], answerIndex: 1, explanation: '五 (5) + 百 (100) + 円 (yen) = 500 yen.' },
    { id: 'ex-n5-3', level: 'N5', section: 'kanji', prompt: '「銀行」の意味はどれですか。', options: ['hospital', 'school', 'bank', 'station'], answerIndex: 2, explanation: '銀行 (ぎんこう) means bank.' },
    { id: 'ex-n5-4', level: 'N5', section: 'vocab', prompt: '「静か」の反対の意味に近いものはどれですか。', options: ['にぎやか', '安い', '古い', '美味しい'], answerIndex: 0, explanation: '静か (quiet) contrasts with にぎやか (lively/bustling).' },
    { id: 'ex-n5-5', level: 'N5', section: 'vocab', prompt: '「朝、パンを（　）ます。」に一番いい言葉は？', options: ['飲み', '読み', '食べ', '書き'], answerIndex: 2, explanation: 'You eat (食べます) bread (パン).' },
    { id: 'ex-n5-6', level: 'N5', section: 'vocab', prompt: '「箸（はし）」はどんな道具ですか。', options: ['bridge', 'chopsticks', 'candy', 'umbrella'], answerIndex: 1, explanation: '箸 (HA-shi, pitch 1) means chopsticks.' },
    { id: 'ex-n5-7', level: 'N5', section: 'grammar', prompt: '「図書館（　）日本語を勉強します。」', options: ['に', 'へ', 'で', 'を'], answerIndex: 2, explanation: 'Use で to mark the location where an active action (勉強する) happens.' },
    { id: 'ex-n5-8', level: 'N5', section: 'grammar', prompt: '「庭に小さい猫（　）います。」', options: ['を', 'で', 'が', 'に'], answerIndex: 2, explanation: 'Existence (いる/ある) marks the existing entity with が.' },
    { id: 'ex-n5-9', level: 'N5', section: 'grammar', prompt: '「（　）前に手を洗います。」', options: ['食べた', '食べる', '食べて', '食べません'], answerIndex: 1, explanation: 'Always use the dictionary form before 前に.' },
    { id: 'ex-n5-10', level: 'N5', section: 'grammar', prompt: '「バスより電車の（　）速いです。」', options: ['ほうが', 'から', 'まで', 'に'], answerIndex: 0, explanation: 'BよりAのほうが means "A is more ... than B".' },
    { id: 'ex-n5-11', level: 'N5', section: 'reading', passage: '私は昨日、駅前のカフェへ行きました。小さいですが、静かで安かったです。ケーキを二つ食べました。', prompt: '筆者はカフェで何を食べましたか。', options: ['パンを一つ', 'ケーキを二つ', 'ラーメン', 'りんごを二つ'], answerIndex: 1, explanation: 'The passage says ケーキを二つ食べました (ate two pieces of cake).' },
    { id: 'ex-n5-12', level: 'N5', section: 'reading', passage: '明日は土曜日です。私は八時に起きて、友達と公園へ行きます。昼ご飯は公園で食べます。', prompt: '昼ご飯はどこで食べますか。', options: ['学校', '家', 'カフェ', '公園'], answerIndex: 3, explanation: '昼ご飯は公園で食べます (will eat lunch at the park).' },
    { id: 'ex-n5-13', level: 'N5', section: 'listening', audioText: 'すみません、この時計はいくらですか。三千円です。じゃあ、これをください。', prompt: 'Listen to the conversation: How much is the watch?', options: ['300 yen', '1,000 yen', '3,000 yen', '30,000 yen'], answerIndex: 2, explanation: 'The clerk answered 三千円です (3,000 yen).' },
    { id: 'ex-n5-14', level: 'N5', section: 'listening', audioText: '明日、一緒に映画を見ませんか。いいですね。何時に会いますか。二時に駅で会いましょう。', prompt: 'Listen: What time will they meet?', options: ['1 o’clock', '2 o’clock', '3 o’clock', '4 o’clock'], answerIndex: 1, explanation: 'They agreed: 二時に駅で会いましょう (meet at the station at 2).' },
  ],
};

export default n5;
