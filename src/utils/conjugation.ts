export type ConjugationType = 'ichidan' | 'godan' | 'suru' | 'kuru' | 'i-adj' | 'na-adj';

export interface ConjugationForm {
  id: string;
  label: string;
  jpLabel: string;
  value: string;
  stemHighlight: string;
  suffixHighlight: string;
  level: 'N5' | 'N4' | 'N3';
  usage: string;
}

export interface ConjugationPreset {
  word: string;
  reading: string;
  meaning: string;
  type: ConjugationType;
  label: string;
}

export const CONJUGATION_PRESETS: ConjugationPreset[] = [
  { word: '食べる', reading: 'たべる', meaning: 'to eat', type: 'ichidan', label: 'Ichidan (る-verb)' },
  { word: '見る', reading: 'みる', meaning: 'to see / watch', type: 'ichidan', label: 'Ichidan (る-verb)' },
  { word: '書く', reading: 'かく', meaning: 'to write', type: 'godan', label: 'Godan (-く)' },
  { word: '行く', reading: 'いく', meaning: 'to go (exception て-form)', type: 'godan', label: 'Godan (-く exc.)' },
  { word: '泳ぐ', reading: 'およぐ', meaning: 'to swim', type: 'godan', label: 'Godan (-ぐ)' },
  { word: '話す', reading: 'はなす', meaning: 'to speak', type: 'godan', label: 'Godan (-す)' },
  { word: '待つ', reading: 'まつ', meaning: 'to wait', type: 'godan', label: 'Godan (-つ)' },
  { word: '死ぬ', reading: 'しぬ', meaning: 'to die', type: 'godan', label: 'Godan (-ぬ)' },
  { word: '遊ぶ', reading: 'あそぶ', meaning: 'to play', type: 'godan', label: 'Godan (-ぶ)' },
  { word: '飲む', reading: 'のむ', meaning: 'to drink', type: 'godan', label: 'Godan (-む)' },
  { word: '買う', reading: 'かう', meaning: 'to buy', type: 'godan', label: 'Godan (-う)' },
  { word: '帰る', reading: 'かえる', meaning: 'to return home', type: 'godan', label: 'Godan (-る)' },
  { word: 'する', reading: 'する', meaning: 'to do', type: 'suru', label: 'Irregular (する)' },
  { word: '来る', reading: 'くる', meaning: 'to come', type: 'kuru', label: 'Irregular (来る)' },
  { word: '高い', reading: 'たかい', meaning: 'high / expensive', type: 'i-adj', label: 'い-adjective' },
  { word: 'いい', reading: 'いい', meaning: 'good (irregular)', type: 'i-adj', label: 'い-adj (exc.)' },
  { word: '静か', reading: 'しずか', meaning: 'quiet', type: 'na-adj', label: 'な-adjective' },
];

const GODAN_ROWS: Record<string, { a: string; i: string; u: string; e: string; o: string; te: string; ta: string }> = {
  う: { a: 'わ', i: 'い', u: 'う', e: 'え', o: 'お', te: 'って', ta: 'った' },
  く: { a: 'か', i: 'き', u: 'く', e: 'け', o: 'こ', te: 'いて', ta: 'いた' },
  ぐ: { a: 'が', i: 'ぎ', u: 'ぐ', e: 'げ', o: 'ご', te: 'いで', ta: 'いだ' },
  す: { a: 'さ', i: 'し', u: 'す', e: 'せ', o: 'そ', te: 'して', ta: 'した' },
  つ: { a: 'た', i: 'ち', u: 'つ', e: 'て', o: 'と', te: 'って', ta: 'った' },
  ぬ: { a: 'な', i: 'に', u: 'ぬ', e: 'ね', o: 'の', te: 'んで', ta: 'んだ' },
  ぶ: { a: 'ば', i: 'び', u: 'ぶ', e: 'べ', o: 'ぼ', te: 'んで', ta: 'んだ' },
  む: { a: 'ま', i: 'み', u: 'む', e: 'め', o: 'も', te: 'んで', ta: 'んだ' },
  る: { a: 'ら', i: 'り', u: 'る', e: 'れ', o: 'ろ', te: 'って', ta: 'った' },
};

function makeForm(
  id: string,
  label: string,
  jpLabel: string,
  stem: string,
  suffix: string,
  level: 'N5' | 'N4' | 'N3',
  usage: string
): ConjugationForm {
  return { id, label, jpLabel, value: stem + suffix, stemHighlight: stem, suffixHighlight: suffix, level, usage };
}

export function conjugateWord(word: string, type: ConjugationType): ConjugationForm[] {
  if (type === 'suru') {
    const prefix = word.endsWith('する') ? word.slice(0, -2) : word;
    return [
      makeForm('dict', 'Dictionary', '辞書形', prefix, 'する', 'N5', 'Plain present/future'),
      makeForm('masu', 'Polite (ます)', 'ます形', prefix, 'します', 'N5', 'Everyday polite speech'),
      makeForm('neg', 'Negative (ない)', 'ない形', prefix, 'しない', 'N5', 'Plain negative'),
      makeForm('past', 'Past (た)', 'た形', prefix, 'した', 'N5', 'Plain past tense'),
      makeForm('te', 'Te-form (て)', 'て形', prefix, 'して', 'N5', 'Connect actions, requests'),
      makeForm('potential', 'Potential (can)', '可能形', prefix, 'できる', 'N4', 'Ability to do'),
      makeForm('volitional', 'Volitional (let’s)', '意向形', prefix, 'しよう', 'N4', 'Suggestions / intention'),
      makeForm('imperative', 'Imperative', '命令形', prefix, 'しろ', 'N3', 'Strong command'),
      makeForm('cond-ba', 'Conditional (ば)', 'ば形', prefix, 'すれば', 'N4', 'If / provided that'),
      makeForm('passive', 'Passive', '受身形', prefix, 'される', 'N4', 'Be done (to)'),
      makeForm('causative', 'Causative', '使役形', prefix, 'させる', 'N4', 'Make/let someone do'),
    ];
  }

  if (type === 'kuru') {
    const prefix = word.endsWith('来る') || word.endsWith('くる') ? word.slice(0, -2) : '';
    const isKanji = word.endsWith('来る');
    const ki = isKanji ? '来' : 'き';
    const ko = isKanji ? '来' : 'こ';
    const ku = isKanji ? '来' : 'く';
    return [
      makeForm('dict', 'Dictionary', '辞書形', prefix, `${ku}る`, 'N5', 'Plain present (kuru)'),
      makeForm('masu', 'Polite (ます)', 'ます形', prefix, `${ki}ます`, 'N5', 'Polite (kimasu)'),
      makeForm('neg', 'Negative (ない)', 'ない形', prefix, `${ko}ない`, 'N5', 'Plain negative (konai)'),
      makeForm('past', 'Past (た)', 'た形', prefix, `${ki}た`, 'N5', 'Plain past (kita)'),
      makeForm('te', 'Te-form (て)', 'て形', prefix, `${ki}て`, 'N5', 'Connective (kite)'),
      makeForm('potential', 'Potential (can)', '可能形', prefix, `${ko}られる`, 'N4', 'Can come (korareru)'),
      makeForm('volitional', 'Volitional (let’s)', '意向形', prefix, `${ko}よう`, 'N4', 'Let’s come (koyō)'),
      makeForm('imperative', 'Imperative', '命令形', prefix, `${ko}い`, 'N3', 'Command (koi)'),
      makeForm('cond-ba', 'Conditional (ば)', 'ば形', prefix, `${ku}れば`, 'N4', 'If come (kureba)'),
      makeForm('passive', 'Passive', '受身形', prefix, `${ko}られる`, 'N4', 'Be come upon (korareru)'),
      makeForm('causative', 'Causative', '使役形', prefix, `${ko}させる`, 'N4', 'Make/let come (kosaseru)'),
    ];
  }

  if (type === 'ichidan') {
    const stem = word.endsWith('る') ? word.slice(0, -1) : word;
    return [
      makeForm('dict', 'Dictionary', '辞書形', stem, 'る', 'N5', 'Plain present/future'),
      makeForm('masu', 'Polite (ます)', 'ます形', stem, 'ます', 'N5', 'Everyday polite speech'),
      makeForm('neg', 'Negative (ない)', 'ない形', stem, 'ない', 'N5', 'Plain negative'),
      makeForm('past', 'Past (た)', 'た形', stem, 'た', 'N5', 'Plain past tense'),
      makeForm('te', 'Te-form (て)', 'て形', stem, 'て', 'N5', 'Connect actions, requests'),
      makeForm('potential', 'Potential (can)', '可能形', stem, 'られる', 'N4', 'Ability to do'),
      makeForm('volitional', 'Volitional (let’s)', '意向形', stem, 'よう', 'N4', 'Suggestions / intention'),
      makeForm('imperative', 'Imperative', '命令形', stem, 'ろ', 'N3', 'Strong command'),
      makeForm('cond-ba', 'Conditional (ば)', 'ば形', stem, 'れば', 'N4', 'If / provided that'),
      makeForm('passive', 'Passive', '受身形', stem, 'られる', 'N4', 'Action received'),
      makeForm('causative', 'Causative', '使役形', stem, 'させる', 'N4', 'Make/let someone do'),
    ];
  }

  if (type === 'godan') {
    const last = word.slice(-1);
    const stem = word.slice(0, -1);
    const row = GODAN_ROWS[last];
    if (!row) return [];
    const isIku = word === '行く' || word === 'いく';
    const te = isIku ? 'って' : row.te;
    const ta = isIku ? 'った' : row.ta;
    return [
      makeForm('dict', 'Dictionary', '辞書形', stem, row.u, 'N5', 'Plain present/future'),
      makeForm('masu', 'Polite (ます)', 'ます形', stem, `${row.i}ます`, 'N5', 'Everyday polite speech'),
      makeForm('neg', 'Negative (ない)', 'ない形', stem, `${row.a}ない`, 'N5', 'Plain negative'),
      makeForm('past', 'Past (た)', 'た形', stem, ta, 'N5', isIku ? 'Exception: 行く → 行った' : 'Plain past tense'),
      makeForm('te', 'Te-form (て)', 'て形', stem, te, 'N5', isIku ? 'Exception: 行く → 行って' : 'Connect actions, requests'),
      makeForm('potential', 'Potential (can)', '可能形', stem, `${row.e}る`, 'N4', 'Shift -u to -e + る'),
      makeForm('volitional', 'Volitional (let’s)', '意向形', stem, `${row.o}う`, 'N4', 'Shift -u to -o + う'),
      makeForm('imperative', 'Imperative', '命令形', stem, row.e, 'N3', 'Strong command (-e row)'),
      makeForm('cond-ba', 'Conditional (ば)', 'ば形', stem, `${row.e}ば`, 'N4', 'If / provided that'),
      makeForm('passive', 'Passive', '受身形', stem, `${row.a}れる`, 'N4', 'Shift -u to -a + れる'),
      makeForm('causative', 'Causative', '使役形', stem, `${row.a}せる`, 'N4', 'Shift -u to -a + せる'),
    ];
  }

  if (type === 'i-adj') {
    const isIi = word === 'いい' || word === '良い';
    const stem = isIi ? 'よ' : word.endsWith('い') ? word.slice(0, -1) : word;
    return [
      makeForm('dict', 'Plain Present', '現在形', isIi ? 'い' : stem, 'い', 'N5', 'Modifies nouns directly'),
      makeForm('polite', 'Polite Present', '丁寧形', isIi ? 'い' : stem, 'いです', 'N5', 'Polite description'),
      makeForm('neg', 'Negative', '否定形', stem, 'くない', 'N5', isIi ? 'Irregular: よくない' : 'Plain negative'),
      makeForm('past', 'Past', '過去形', stem, 'かった', 'N5', isIi ? 'Irregular: よかった' : 'Plain past'),
      makeForm('past-neg', 'Past Negative', '過去否定', stem, 'くなかった', 'N5', 'Was not ...'),
      makeForm('te', 'Te-form (and)', 'て形', stem, 'くて', 'N5', 'Chain adjectives'),
      makeForm('adverb', 'Adverb', '副詞形', stem, 'く', 'N5', 'Modifies verbs'),
      makeForm('cond-ba', 'Conditional (ば)', 'ば形', stem, 'ければ', 'N4', 'If it is ...'),
      makeForm('noun', 'Degree (-ness)', '名詞化', stem, 'さ', 'N4', 'Turns adjective into noun'),
    ];
  }

  // na-adj
  const stem = word.endsWith('な') ? word.slice(0, -1) : word;
  return [
    makeForm('dict', 'Noun Modifier', '連体形', stem, 'な', 'N5', 'Before a noun: 静かな町'),
    makeForm('plain', 'Plain Present', '普通形', stem, 'だ', 'N5', 'End of casual sentence'),
    makeForm('polite', 'Polite Present', '丁寧形', stem, 'です', 'N5', 'End of polite sentence'),
    makeForm('neg', 'Negative', '否定形', stem, 'じゃない', 'N5', 'Casual negative'),
    makeForm('past', 'Past', '過去形', stem, 'だった', 'N5', 'Casual past'),
    makeForm('past-neg', 'Past Negative', '過去否定', stem, 'じゃなかった', 'N5', 'Casual past negative'),
    makeForm('te', 'Te-form (and)', 'て形', stem, 'で', 'N5', 'Chain descriptions'),
    makeForm('adverb', 'Adverb', '副詞形', stem, 'に', 'N5', 'Modifies verbs'),
    makeForm('cond-ba', 'Conditional (ば)', 'ば形', stem, 'であれば', 'N3', 'Formal conditional'),
    makeForm('noun', 'Degree (-ness)', '名詞化', stem, 'さ', 'N4', 'Turns adjective into noun'),
  ];
}
