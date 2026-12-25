import type { KanaConfusionPair, KanaItem } from '../types/curriculum';

type RowSpec = {
  h: string;
  k: string;
  romaji: string;
  row: KanaItem['row'];
  group: KanaItem['group'];
  sh: number;
  sk: number;
  mh: string;
  mk: string;
  tip: string;
  ex: [string, string, string, string];
};

const BASIC_SPECS: RowSpec[] = [
  // A-row
  { h: 'あ', k: 'ア', romaji: 'a', row: 'a', group: 'basic', sh: 3, sk: 2, mh: 'An apple with a looping stem across the top.', mk: 'An axe blade tilted to the right.', tip: 'Open mouth wide, like "a" in "father".', ex: ['朝', 'あさ', 'asa', 'morning'] },
  { h: 'い', k: 'イ', romaji: 'i', row: 'a', group: 'basic', sh: 2, sk: 2, mh: 'Two eels swimming side by side (ee!).', mk: 'An easel or leaning pillar ("e" sound).', tip: 'Short crisp "ee" as in "see".', ex: ['犬', 'いぬ', 'inu', 'dog'] },
  { h: 'う', k: 'ウ', romaji: 'u', row: 'a', group: 'basic', sh: 2, sk: 3, mh: 'A person curving backward saying "ooh!".', mk: 'A boxy umbrella top opening left.', tip: 'Unrounded lips — flatter than English "oo".', ex: ['海', 'うみ', 'umi', 'sea'] },
  { h: 'え', k: 'エ', romaji: 'e', row: 'a', group: 'basic', sh: 2, sk: 3, mh: 'An exotic bird gliding upward in one sweep.', mk: 'An elevator / I-beam girder.', tip: 'Short "e" as in "pet".', ex: ['駅', 'えき', 'eki', 'station'] },
  { h: 'お', k: 'オ', romaji: 'o', row: 'a', group: 'basic', sh: 3, sk: 3, mh: 'A golf ball looping toward the tee with a dot.', mk: 'An opera singer raising an arm.', tip: 'Round "o" without gliding to "w".', ex: ['お茶', 'おちゃ', 'ocha', 'tea'] },
  // K-row
  { h: 'か', k: 'カ', romaji: 'ka', row: 'k', group: 'basic', sh: 3, sk: 2, mh: 'A sharp blade cutting with a flying spark.', mk: 'A crisp angular knife ("ka" cut).', tip: 'Light "k" + open "a".', ex: ['川', 'かわ', 'kawa', 'river'] },
  { h: 'き', k: 'キ', romaji: 'ki', row: 'k', group: 'basic', sh: 4, sk: 3, mh: 'An antique skeleton key.', mk: 'A sharp modern key with two teeth.', tip: 'Like "key", crisp and short.', ex: ['木', 'き', 'ki', 'tree'] },
  { h: 'く', k: 'ク', romaji: 'ku', row: 'k', group: 'basic', sh: 1, sk: 2, mh: 'A cuckoo bird’s open beak.', mk: 'A kite wing angled sharply.', tip: 'Relaxed lips — "koo" without puckering.', ex: ['靴', 'くつ', 'kutsu', 'shoes'] },
  { h: 'け', k: 'ケ', romaji: 'ke', row: 'k', group: 'basic', sh: 3, sk: 3, mh: 'A wooden keg seen from the side.', mk: 'A capital K tilted on its left leg.', tip: 'Like "ke" in "kettle".', ex: ['今朝', 'けさ', 'kesa', 'this morning'] },
  { h: 'こ', k: 'コ', romaji: 'ko', row: 'k', group: 'basic', sh: 2, sk: 2, mh: 'Two koi fish circling each other.', mk: 'A square corner (ko-rner).', tip: 'Short crisp "ko".', ex: ['声', 'こえ', 'koe', 'voice'] },
  // S-row
  { h: 'さ', k: 'サ', romaji: 'sa', row: 's', group: 'basic', sh: 3, sk: 3, mh: 'A happy smiling face (saa!).', mk: 'A saddle gate fence with three bars.', tip: 'Clean "sa" like "salsa".', ex: ['桜', 'さくら', 'sakura', 'cherry blossom'] },
  { h: 'し', k: 'シ', romaji: 'shi', row: 's', group: 'basic', sh: 1, sk: 3, mh: 'A fishing hook — or "she" has long hair.', mk: 'A smiling face looking UP (strokes go upward).', tip: 'Tongue slightly raised behind teeth ("she").', ex: ['白', 'しろ', 'shiro', 'white'] },
  { h: 'す', k: 'ス', romaji: 'su', row: 's', group: 'basic', sh: 2, sk: 2, mh: 'A curling wave loop: "su-rf".', mk: 'A super skier sliding down a slope.', tip: 'Often whispered softly at word end (e.g. です).', ex: ['寿司', 'すし', 'sushi', 'sushi'] },
  { h: 'せ', k: 'セ', romaji: 'se', row: 's', group: 'basic', sh: 3, sk: 2, mh: 'A person saying something from a seat.', mk: 'A sharp bent section sign.', tip: 'Like "se" in "set".', ex: ['先生', 'せんせい', 'sensei', 'teacher'] },
  { h: 'そ', k: 'ソ', romaji: 'so', row: 's', group: 'basic', sh: 1, sk: 2, mh: 'A zigzag sewing stitch (sew!).', mk: 'Two raindrops falling DOWN (compare with ン!).', tip: 'Pure "so" without "ow" glide.', ex: ['空', 'そら', 'sora', 'sky'] },
  // T-row
  { h: 'た', k: 'タ', romaji: 'ta', row: 't', group: 'basic', sh: 4, sk: 3, mh: 'Spells the letters "ta" right inside it!', mk: 'A tall taco shell seen from the side.', tip: 'Crisp "t" + open "a".', ex: ['卵', 'たまご', 'tamago', 'egg'] },
  { h: 'ち', k: 'チ', romaji: 'chi', row: 't', group: 'basic', sh: 2, sk: 3, mh: 'Looks like a cheerful numeral 5 ("chi-me").', mk: 'A cheering cheerleader raising arms.', tip: 'Always "chi" as in "cheese", never "ti".', ex: ['地図', 'ちず', 'chizu', 'map'] },
  { h: 'つ', k: 'ツ', romaji: 'tsu', row: 't', group: 'basic', sh: 1, sk: 3, mh: 'A curling tsunami wave.', mk: 'Three rain needles falling DOWN steeply.', tip: 'Combine "t"+"s" cleanly at once ("tsunami").', ex: ['月', 'つき', 'tsuki', 'moon'] },
  { h: 'て', k: 'テ', romaji: 'te', row: 't', group: 'basic', sh: 1, sk: 3, mh: 'A capital T tilted with a curved tail.', mk: 'A telephone pole with two crossbars.', tip: 'Like "te" in "ten".', ex: ['手紙', 'てがみ', 'tegami', 'letter'] },
  { h: 'と', k: 'ト', romaji: 'to', row: 't', group: 'basic', sh: 2, sk: 2, mh: 'A toe with a tiny thorn stuck in it.', mk: 'A totem pole branch.', tip: 'Crisp "to" like "toast".', ex: ['時計', 'とけい', 'tokei', 'clock / watch'] },
  // N-row
  { h: 'な', k: 'ナ', romaji: 'na', row: 'n', group: 'basic', sh: 4, sk: 2, mh: 'A tied knot with a floating ribbon.', mk: 'A clean ninja blade cross.', tip: 'Soft "na" like "nacho".', ex: ['夏', 'なつ', 'natsu', 'summer'] },
  { h: 'に', k: 'ニ', romaji: 'ni', row: 'n', group: 'basic', sh: 3, sk: 2, mh: 'A knee seen from the side (1 vertical + 2 lines).', mk: 'Two horizontal bars — literally the kanji 二 (two)!', tip: 'Like "knee", short and clean.', ex: ['庭', 'にわ', 'niwa', 'garden'] },
  { h: 'ぬ', k: 'ヌ', romaji: 'nu', row: 'n', group: 'basic', sh: 2, sk: 2, mh: 'Noodles looping in chopsticks (compare loop vs め!).', mk: 'A pair of crossed chopsticks holding noodles.', tip: 'Soft unrounded "noo".', ex: ['布', 'ぬの', 'nuno', 'cloth'] },
  { h: 'ね', k: 'ネ', romaji: 'ne', row: 'n', group: 'basic', sh: 2, sk: 4, mh: 'A curled cat (neko) with a looped tail.', mk: 'A cozy nest on a branch.', tip: 'Like "ne" in "net".', ex: ['猫', 'ねこ', 'neko', 'cat'] },
  { h: 'の', k: 'ノ', romaji: 'no', row: 'n', group: 'basic', sh: 1, sk: 1, mh: 'Looks like a circular "No" sign.', mk: 'One diagonal slash — literally NO slash!', tip: 'Short clean "no".', ex: ['飲み物', 'のみもの', 'nomimono', 'drink'] },
  // H-row
  { h: 'は', k: 'ハ', romaji: 'ha', row: 'h', group: 'basic', sh: 3, sk: 2, mh: 'Looks like an "h" with a looped leg (ha!).', mk: 'A happy roof peak / mustache.', tip: 'Pronounced "wa" ONLY when used as topic particle.', ex: ['花', 'はな', 'hana', 'flower'] },
  { h: 'ひ', k: 'ヒ', romaji: 'hi', row: 'h', group: 'basic', sh: 1, sk: 2, mh: 'A big smiling grin saying "hee-hee!".', mk: 'A man bowing on one heel ("he").', tip: 'Slightly breathy "hi", soft palate friction.', ex: ['光', 'ひかり', 'hikari', 'light'] },
  { h: 'ふ', k: 'フ', romaji: 'fu', row: 'h', group: 'basic', sh: 4, sk: 1, mh: 'Mount Fuji with soft clouds around it.', mk: 'A flying kite hook blowing in wind.', tip: 'Blow gently between BOTH lips (no teeth on lip!).', ex: ['冬', 'ふゆ', 'fuyu', 'winter'] },
  { h: 'へ', k: 'ヘ', romaji: 'he', row: 'h', group: 'basic', sh: 1, sk: 1, mh: 'A steep mountain peak pointing to heaven.', mk: 'Identical sharp peak shape — easiest pair!', tip: 'Pronounced "e" ONLY when used as direction particle.', ex: ['部屋', 'へや', 'heya', 'room'] },
  { h: 'ほ', k: 'ホ', romaji: 'ho', row: 'h', group: 'basic', sh: 4, sk: 4, mh: 'Like は but wearing a holiday hat.', mk: 'A tall holiday pine tree.', tip: 'Short clean "ho".', ex: ['星', 'ほし', 'hoshi', 'star'] },
  // M-row
  { h: 'ま', k: 'マ', romaji: 'ma', row: 'm', group: 'basic', sh: 3, sk: 2, mh: 'A mast with two sails crossing.', mk: 'A sharp manta ray diving right.', tip: 'Clean "ma".', ex: ['窓', 'まど', 'mado', 'window'] },
  { h: 'み', k: 'ミ', romaji: 'mi', row: 'm', group: 'basic', sh: 2, sk: 3, mh: 'Looks like the cursive number 21 (mi-lestone!).', mk: 'Three musical stripes ("mi" note!).', tip: 'Like "me", crisp and brief.', ex: ['水', 'みず', 'mizu', 'water'] },
  { h: 'む', k: 'ム', romaji: 'mu', row: 'm', group: 'basic', sh: 3, sk: 2, mh: 'A cow’s snout going "moo!" with a dot.', mk: 'A moo cow’s triangular ear.', tip: 'Humming "m" + flat "u".', ex: ['虫', 'むし', 'mushi', 'insect'] },
  { h: 'め', k: 'メ', romaji: 'me', row: 'm', group: 'basic', sh: 2, sk: 2, mh: 'An eye shape ("me" = eye in Japanese — no loop!).', mk: 'A bold X mark over an eye scar.', tip: 'Like "me" in "menu".', ex: ['目', 'め', 'me', 'eye'] },
  { h: 'も', k: 'モ', romaji: 'mo', row: 'm', group: 'basic', sh: 3, sk: 3, mh: 'A fish hook catching "more" fish.', mk: 'An extra horizontal bar — "more" strokes.', tip: 'Clean "mo".', ex: ['森', 'もり', 'mori', 'forest'] },
  // Y-row
  { h: 'や', k: 'ヤ', romaji: 'ya', row: 'y', group: 'basic', sh: 3, sk: 2, mh: 'A yak’s curved horns pointing right.', mk: 'Sharp angular version of や.', tip: 'Light "ya" as in "yard".', ex: ['山', 'やま', 'yama', 'mountain'] },
  { h: 'ゆ', k: 'ユ', romaji: 'yu', row: 'y', group: 'basic', sh: 2, sk: 2, mh: 'A unique tropical fish swimming left.', mk: 'A U-shaped periscope sticking up.', tip: 'Smooth "yu" without lip rounding.', ex: ['雪', 'ゆき', 'yuki', 'snow'] },
  { h: 'よ', k: 'ヨ', romaji: 'yo', row: 'y', group: 'basic', sh: 2, sk: 3, mh: 'A spinning yo-yo dangling on a string.', mk: 'A backwards E ("yo" flipped!).', tip: 'Crisp "yo".', ex: ['夜', 'よる', 'yoru', 'night'] },
  // R-row
  { h: 'ら', k: 'ラ', romaji: 'ra', row: 'r', group: 'basic', sh: 2, sk: 2, mh: 'Looks like a rabbit sitting up tall.', mk: 'A rocking chair seen from the side.', tip: 'Tap tongue lightly once on roof of mouth (like Spanish r / American "tt" in water).', ex: ['来週', 'らいしゅう', 'raishū', 'next week'] },
  { h: 'り', k: 'リ', romaji: 'ri', row: 'r', group: 'basic', sh: 2, sk: 2, mh: 'Two tall reeds bending by a river.', mk: 'Two crisp vertical river banks.', tip: 'Single quick alveolar flap + "i".', ex: ['りんご', 'りんご', 'ringo', 'apple'] },
  { h: 'る', k: 'ル', romaji: 'ru', row: 'r', group: 'basic', sh: 1, sk: 2, mh: 'A Ruby loop at the end (compare ろ without loop!).', mk: 'Two tree roots branching apart.', tip: 'Light tap + relaxed "u".', ex: ['留守', 'るす', 'rusu', 'away from home'] },
  { h: 'れ', k: 'レ', romaji: 're', row: 'r', group: 'basic', sh: 2, sk: 1, mh: 'A graceful runner kicking out its leg.', mk: 'A razor sharp checkmark (レ).', tip: 'Light tap + "e".', ex: ['歴史', 'れきし', 'rekishi', 'history'] },
  { h: 'ろ', k: 'ロ', romaji: 'ro', row: 'r', group: 'basic', sh: 1, sk: 3, mh: 'A road looping open like numeral 3 (lost its ruby!).', mk: 'A square robot mouth.', tip: 'Light tap + "o".', ex: ['六', 'ろく', 'roku', 'six'] },
  // W-row & N
  { h: 'わ', k: 'ワ', romaji: 'wa', row: 'w', group: 'basic', sh: 2, sk: 2, mh: 'A graceful white wasp / curving belly.', mk: 'A wide wine glass shape.', tip: 'Gentle soft "w" (less lip rounding than English).', ex: ['私', 'わたし', 'watashi', 'I / me'] },
  { h: 'を', k: 'ヲ', romaji: 'wo', row: 'w', group: 'basic', sh: 3, sk: 3, mh: 'A person leaping over a hurdle ("woah!").', mk: 'A rare katakana version of を.', tip: 'Modern speech pronounces を as "o" (direct object particle).', ex: ['本を', 'ほんを', 'hon o', 'a book (object)'] },
  { h: 'ん', k: 'ン', romaji: 'n', row: 'n-solo', group: 'basic', sh: 1, sk: 2, mh: 'Literally looks like a lowercase cursive "n"!', mk: 'One eye squinting UP rightward (compare ソ!).', tip: 'Always takes 1 full mora beat! Changes slightly before p/b/m (like "m").', ex: ['本', 'ほん', 'hon', 'book'] },
];

const DAKUTEN_SPECS: RowSpec[] = [
  // G
  { h: 'が', k: 'ガ', romaji: 'ga', row: 'g', group: 'dakuten', sh: 5, sk: 4, mh: 'か + dakuten (゛) voices K → G.', mk: 'カ + dakuten (゛).', tip: 'Voiced K; often softened subtly between vowels.', ex: ['学校', 'がっこう', 'gakkō', 'school'] },
  { h: 'ぎ', k: 'ギ', romaji: 'gi', row: 'g', group: 'dakuten', sh: 6, sk: 5, mh: 'き + ゛ → gi.', mk: 'キ + ゛ → gi.', tip: 'Hard "g" as in "give".', ex: ['銀行', 'ぎんこう', 'ginkō', 'bank'] },
  { h: 'ぐ', k: 'グ', romaji: 'gu', row: 'g', group: 'dakuten', sh: 3, sk: 4, mh: 'く + ゛ → gu.', mk: 'ク + ゛ → gu.', tip: 'Short voiced "gu".', ex: ['ぐっすり', 'ぐっすり', 'gussuri', 'sound asleep'] },
  { h: 'げ', k: 'ゲ', romaji: 'ge', row: 'g', group: 'dakuten', sh: 5, sk: 5, mh: 'け + ゛ → ge.', mk: 'ケ + ゛ → ge.', tip: 'Always hard "g" as in "get".', ex: ['元気', 'げんき', 'genki', 'healthy / energetic'] },
  { h: 'ご', k: 'ゴ', romaji: 'go', row: 'g', group: 'dakuten', sh: 4, sk: 4, mh: 'こ + ゛ → go.', mk: 'コ + ゛ → go.', tip: 'Short "go".', ex: ['ご飯', 'ごはん', 'gohan', 'rice / meal'] },
  // Z
  { h: 'ざ', k: 'ザ', romaji: 'za', row: 'z', group: 'dakuten', sh: 5, sk: 5, mh: 'さ + ゛ → za.', mk: 'サ + ゛ → za.', tip: 'Voiced S.', ex: ['雑誌', 'ざっし', 'zasshi', 'magazine'] },
  { h: 'じ', k: 'ジ', romaji: 'ji', row: 'z', group: 'dakuten', sh: 3, sk: 5, mh: 'し + ゛ → ji.', mk: 'シ + ゛ → ji.', tip: 'Common "ji" (far more frequent than ぢ).', ex: ['時間', 'じかん', 'jikan', 'time'] },
  { h: 'ず', k: 'ズ', romaji: 'zu', row: 'z', group: 'dakuten', sh: 4, sk: 4, mh: 'す + ゛ → zu.', mk: 'ス + ゛ → zu.', tip: 'Common "zu".', ex: ['ずっと', 'ずっと', 'zutto', 'always / much'] },
  { h: 'ぜ', k: 'ゼ', romaji: 'ze', row: 'z', group: 'dakuten', sh: 5, sk: 4, mh: 'せ + ゛ → ze.', mk: 'セ + ゛ → ze.', tip: 'Crisp "ze" like "zen".', ex: ['全部', 'ぜんぶ', 'zenbu', 'all'] },
  { h: 'ぞ', k: 'ゾ', romaji: 'zo', row: 'z', group: 'dakuten', sh: 3, sk: 4, mh: 'そ + ゛ → zo.', mk: 'ソ + ゛ → zo.', tip: 'Crisp "zo".', ex: ['象', 'ぞう', 'zō', 'elephant'] },
  // D
  { h: 'だ', k: 'ダ', romaji: 'da', row: 'd', group: 'dakuten', sh: 6, sk: 5, mh: 'た + ゛ → da.', mk: 'タ + ゛ → da.', tip: 'Voiced T.', ex: ['大学', 'だいがく', 'daigaku', 'university'] },
  { h: 'ぢ', k: 'ヂ', romaji: 'ji', row: 'd', group: 'dakuten', sh: 4, sk: 5, mh: 'ち + ゛ → ji (rare, used in compounds).', mk: 'チ + ゛ → ji.', tip: 'Same sound as じ; appears in rendaku like はなぢ.', ex: ['鼻血', 'はなぢ', 'hanaji', 'nosebleed'] },
  { h: 'づ', k: 'ヅ', romaji: 'zu', row: 'd', group: 'dakuten', sh: 3, sk: 5, mh: 'つ + ゛ → zu (used in compounds).', mk: 'ツ + ゛ → zu.', tip: 'Same sound as ず; appears in つづく (continue).', ex: ['続く', 'つづく', 'tsuzuku', 'to continue'] },
  { h: 'で', k: 'デ', romaji: 'de', row: 'd', group: 'dakuten', sh: 3, sk: 5, mh: 'て + ゛ → de.', mk: 'テ + ゛ → de.', tip: 'Crisp "de".', ex: ['電車', 'でんしゃ', 'densha', 'train'] },
  { h: 'ど', k: 'ド', romaji: 'do', row: 'd', group: 'dakuten', sh: 4, sk: 4, mh: 'と + ゛ → do.', mk: 'ト + ゛ → do.', tip: 'Crisp "do".', ex: ['どこ', 'どこ', 'doko', 'where'] },
  // B
  { h: 'ば', k: 'バ', romaji: 'ba', row: 'b', group: 'dakuten', sh: 5, sk: 4, mh: 'は + ゛ → ba.', mk: 'ハ + ゛ → ba.', tip: 'Voiced bilabial "b".', ex: ['バス', 'ばす', 'basu', 'bus'] },
  { h: 'び', k: 'ビ', romaji: 'bi', row: 'b', group: 'dakuten', sh: 3, sk: 4, mh: 'ひ + ゛ → bi.', mk: 'ヒ + ゛ → bi.', tip: 'Crisp "bi".', ex: ['病院', 'びょういん', 'byōin', 'hospital'] },
  { h: 'ぶ', k: 'ブ', romaji: 'bu', row: 'b', group: 'dakuten', sh: 6, sk: 3, mh: 'ふ + ゛ → bu.', mk: 'フ + ゛ → bu.', tip: 'Clean "bu".', ex: ['文化', 'ぶんか', 'bunka', 'culture'] },
  { h: 'べ', k: 'ベ', romaji: 'be', row: 'b', group: 'dakuten', sh: 3, sk: 3, mh: 'へ + ゛ → be.', mk: 'ヘ + ゛ → be.', tip: 'Crisp "be".', ex: ['勉強', 'べんきょう', 'benkyō', 'study'] },
  { h: 'ぼ', k: 'ボ', romaji: 'bo', row: 'b', group: 'dakuten', sh: 6, sk: 6, mh: 'ほ + ゛ → bo.', mk: 'ホ + ゛ → bo.', tip: 'Crisp "bo".', ex: ['帽子', 'ぼうし', 'bōshi', 'hat'] },
  // P (Handakuten)
  { h: 'ぱ', k: 'パ', romaji: 'pa', row: 'p', group: 'dakuten', sh: 4, sk: 3, mh: 'は + handakuten circle (゜) pops like P!', mk: 'ハ + ゜ → pa.', tip: 'Pop the small circle like a bubble: "p".', ex: ['パン', 'ぱん', 'pan', 'bread'] },
  { h: 'ぴ', k: 'ピ', romaji: 'pi', row: 'p', group: 'dakuten', sh: 2, sk: 3, mh: 'ひ + ゜ → pi.', mk: 'ヒ + ゜ → pi.', tip: 'Crisp "pi".', ex: ['ピアノ', 'ぴあの', 'piano', 'piano'] },
  { h: 'ぷ', k: 'プ', romaji: 'pu', row: 'p', group: 'dakuten', sh: 5, sk: 2, mh: 'ふ + ゜ → pu.', mk: 'フ + ゜ → pu.', tip: 'Light puff "pu".', ex: ['天ぷら', 'てんぷら', 'tenpura', 'tempura'] },
  { h: 'ぺ', k: 'ペ', romaji: 'pe', row: 'p', group: 'dakuten', sh: 2, sk: 2, mh: 'へ + ゜ → pe.', mk: 'ヘ + ゜ → pe.', tip: 'Crisp "pe".', ex: ['ペン', 'ぺん', 'pen', 'pen'] },
  { h: 'ぽ', k: 'ポ', romaji: 'po', row: 'p', group: 'dakuten', sh: 5, sk: 5, mh: 'ほ + ゜ → po.', mk: 'ホ + ゜ → po.', tip: 'Crisp "po".', ex: ['散歩', 'さんぽ', 'sanpo', 'stroll'] },
];

const YOON_COMBOS: { h: string; k: string; romaji: string; ex: [string, string, string, string] }[] = [
  { h: 'きゃ', k: 'キャ', romaji: 'kya', ex: ['客', 'きゃく', 'kyaku', 'guest'] },
  { h: 'きゅ', k: 'キュ', romaji: 'kyu', ex: ['九', 'きゅう', 'kyū', 'nine'] },
  { h: 'きょ', k: 'キョ', romaji: 'kyo', ex: ['今日', 'きょう', 'kyō', 'today'] },
  { h: 'しゃ', k: 'シャ', romaji: 'sha', ex: ['写真', 'しゃしん', 'shashin', 'photo'] },
  { h: 'しゅ', k: 'シュ', romaji: 'shu', ex: ['趣味', 'しゅみ', 'shumi', 'hobby'] },
  { h: 'しょ', k: 'ショ', romaji: 'sho', ex: ['小説', 'しょうせつ', 'shōsetsu', 'novel'] },
  { h: 'ちゃ', k: 'チャ', romaji: 'cha', ex: ['お茶', 'おちゃ', 'ocha', 'tea'] },
  { h: 'ちゅ', k: 'チュ', romaji: 'chu', ex: ['中国', 'ちゅうごく', 'Chūgoku', 'China'] },
  { h: 'ちょ', k: 'チョ', romaji: 'cho', ex: ['ちょっと', 'ちょっと', 'chotto', 'a little'] },
  { h: 'にゃ', k: 'ニャ', romaji: 'nya', ex: ['にゃあ', 'にゃあ', 'nyā', 'meow'] },
  { h: 'にゅ', k: 'ニュ', romaji: 'nyu', ex: ['牛乳', 'ぎゅうにゅう', 'gyūnyū', 'milk'] },
  { h: 'にょ', k: 'ニョ', romaji: 'nyo', ex: ['にょきにょき', 'にょきにょき', 'nyokinyoki', 'sprouting up'] },
  { h: 'ひゃ', k: 'ヒャ', romaji: 'hya', ex: ['百', 'ひゃく', 'hyaku', 'hundred'] },
  { h: 'ひゅ', k: 'ヒュ', romaji: 'hyu', ex: ['ひゅう', 'ひゅう', 'hyū', 'whoosh'] },
  { h: 'ひょ', k: 'ヒョ', romaji: 'hyo', ex: ['表現', 'ひょうげん', 'hyōgen', 'expression'] },
  { h: 'みゃ', k: 'ミャ', romaji: 'mya', ex: ['脈', 'みゃく', 'myaku', 'pulse'] },
  { h: 'みゅ', k: 'ミュ', romaji: 'myu', ex: ['ミュージック', 'みゅーじっく', 'myūjikku', 'music'] },
  { h: 'みょ', k: 'ミョ', romaji: 'myo', ex: ['名字', 'みょうじ', 'myōji', 'surname'] },
  { h: 'りゃ', k: 'リャ', romaji: 'rya', ex: ['省略', 'しょうりゃく', 'shōryaku', 'abbreviation'] },
  { h: 'りゅ', k: 'リュ', romaji: 'ryu', ex: ['理由', 'りゆう', 'riyū', 'reason'] },
  { h: 'りょ', k: 'リョ', romaji: 'ryo', ex: ['旅行', 'りょこう', 'ryokō', 'travel'] },
  { h: 'ぎゃ', k: 'ギャ', romaji: 'gya', ex: ['逆', 'ぎゃく', 'gyaku', 'reverse'] },
  { h: 'ぎゅ', k: 'ギュ', romaji: 'gyu', ex: ['牛肉', 'ぎゅうにく', 'gyūniku', 'beef'] },
  { h: 'ぎょ', k: 'ギョ', romaji: 'gyo', ex: ['餃子', 'ぎょうざ', 'gyōza', 'dumpling'] },
  { h: 'じゃ', k: 'ジャ', romaji: 'ja', ex: ['じゃあ', 'じゃあ', 'jā', 'well then'] },
  { h: 'じゅ', k: 'ジュ', romaji: 'ju', ex: ['授業', 'じゅぎょう', 'jugyō', 'class'] },
  { h: 'じょ', k: 'ジョ', romaji: 'jo', ex: ['上手', 'じょうず', 'jōzu', 'skillful'] },
  { h: 'びゃ', k: 'ビャ', romaji: 'bya', ex: ['三百', 'さんびゃく', 'sanbyaku', 'three hundred'] },
  { h: 'びゅ', k: 'ビュ', romaji: 'byu', ex: ['インタビュー', 'いんたびゅー', 'intabyū', 'interview'] },
  { h: 'びょ', k: 'ビョ', romaji: 'byo', ex: ['病院', 'びょういん', 'byōin', 'hospital'] },
  { h: 'ぴゃ', k: 'ピャ', romaji: 'pya', ex: ['六百', 'ろっぴゃく', 'roppyaku', 'six hundred'] },
  { h: 'ぴゅ', k: 'ピュ', romaji: 'pyu', ex: ['コンピュータ', 'こんぴゅーた', 'konpyūta', 'computer'] },
  { h: 'ぴょ', k: 'ピョ', romaji: 'pyo', ex: ['発表', 'はっぴょう', 'happyō', 'presentation'] },
];

function expandSpecs(specs: RowSpec[]): KanaItem[] {
  const out: KanaItem[] = [];
  for (const s of specs) {
    out.push({
      id: `h-${s.romaji}-${s.h}`,
      char: s.h,
      romaji: s.romaji,
      script: 'hiragana',
      row: s.row,
      group: s.group,
      strokes: s.sh,
      mnemonic: s.mh,
      mouthTip: s.tip,
      exampleWord: { jp: s.ex[0], reading: s.ex[1], romaji: s.ex[2], meaning: s.ex[3] },
    });
    out.push({
      id: `k-${s.romaji}-${s.k}`,
      char: s.k,
      romaji: s.romaji,
      script: 'katakana',
      row: s.row,
      group: s.group,
      strokes: s.sk,
      mnemonic: s.mk,
      mouthTip: s.tip,
      exampleWord: { jp: s.ex[0], reading: s.ex[1], romaji: s.ex[2], meaning: s.ex[3] },
    });
  }
  return out;
}

export const KANA_DATA: KanaItem[] = [
  ...expandSpecs(BASIC_SPECS),
  ...expandSpecs(DAKUTEN_SPECS),
  ...YOON_COMBOS.flatMap((y): KanaItem[] => [
    {
      id: `h-yoon-${y.romaji}-${y.h}`,
      char: y.h,
      romaji: y.romaji,
      script: 'hiragana',
      row: 'yoon',
      group: 'yoon',
      strokes: 4,
      mnemonic: `Blend the first sound smoothly into a small ${y.h[1]} to form one single beat (mora).`,
      mouthTip: 'Pronounce as ONE crisp syllable, not two separate beats.',
      exampleWord: { jp: y.ex[0], reading: y.ex[1], romaji: y.ex[2], meaning: y.ex[3] },
    },
    {
      id: `k-yoon-${y.romaji}-${y.k}`,
      char: y.k,
      romaji: y.romaji,
      script: 'katakana',
      row: 'yoon',
      group: 'yoon',
      strokes: 4,
      mnemonic: `Pair the -i column Katakana with small ${y.k[1]} as a single fused sound.`,
      mouthTip: 'Keep it tightly fused into one mora beat.',
      exampleWord: { jp: y.ex[0], reading: y.ex[1], romaji: y.ex[2], meaning: y.ex[3] },
    },
  ]),
];

export const KANA_CONFUSIONS: KanaConfusionPair[] = [
  {
    id: 'cf-shi-tsu',
    script: 'katakana',
    chars: ['シ', 'ツ'],
    readings: ['shi', 'tsu'],
    visualTip: 'シ (shi) strokes are stacked horizontally & sweep UP like a smile. ツ (tsu) dots sit side-by-side & drop DOWN steeply.',
    examples: ['シャツ (shatsu)', 'ツアー (tsuā)'],
  },
  {
    id: 'cf-so-n',
    script: 'katakana',
    chars: ['ソ', 'ン'],
    readings: ['so', 'n'],
    visualTip: 'ソ (so) sweeps DOWN steeply from top. ン (n) sits low and sweeps UP rightward — just like シ!',
    examples: ['ソース (sōsu)', 'パン (pan)'],
  },
  {
    id: 'cf-nu-me',
    script: 'hiragana',
    chars: ['ぬ', 'め'],
    readings: ['nu', 'me'],
    visualTip: 'ぬ (nu) ends with a curled Noodle loop at the bottom-right. め (me = eye) has NO loop!',
    examples: ['いぬ (inu)', 'あめ (ame)'],
  },
  {
    id: 'cf-ru-ro',
    script: 'hiragana',
    chars: ['る', 'ろ'],
    readings: ['ru', 'ro'],
    visualTip: 'る (ru) holds a Ruby loop. ろ (ro) leaves the curve open like the digit 3.',
    examples: ['みる (miru)', 'いろ (iro)'],
  },
  {
    id: 'cf-wa-re-ne',
    script: 'hiragana',
    chars: ['わ', 'ね'],
    readings: ['wa', 'ne'],
    visualTip: 'わ (wa) curves inward smoothly like a wasp belly. ね (ne) finishes with a curled cat-tail loop (and れ kicks outward!).',
    examples: ['かわ (kawa)', 'ねこ (neko)'],
  },
  {
    id: 'cf-ku-ke',
    script: 'katakana',
    chars: ['ク', 'ワ'],
    readings: ['ku', 'wa'],
    visualTip: 'ク (ku) has a short left shoulder tick on top; ワ (wa) has a flat open top bar like a wine glass.',
    examples: ['クラス (kurasu)', 'ワイン (wain)'],
  },
];

export const STROKE_RULES = [
  { id: 1, title: 'Top → Bottom', jp: '上から下へ', example: '三', note: 'Stack horizontal lines from highest to lowest.' },
  { id: 2, title: 'Left → Right', jp: '左から右へ', example: '川', note: 'Write left radicals and vertical strokes before right ones.' },
  { id: 3, title: 'Horizontal before Vertical', jp: '横が先、縦が後', example: '十', note: 'When two strokes cross directly, draw the crossbar first.' },
  { id: 4, title: 'Center before Wings', jp: '真ん中が先', example: '小', note: 'For symmetric shapes, anchor the central spine first.' },
  { id: 5, title: 'Frame before Filling', jp: '外枠が先', example: '日', note: 'Build the outer enclosure walls before drawing inside.' },
  { id: 6, title: 'Close the Bottom Last', jp: '最後に閉じる', example: '口', note: 'Seal the bottom horizontal gate after everything inside is placed.' },
  { id: 7, title: 'Left Diagonal before Right', jp: '左払いから右払い', example: '人', note: 'Sweep downward-left before sweeping downward-right.' },
];
