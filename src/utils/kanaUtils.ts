/**
 * Lightweight mora splitter for rendering accurate pitch accent contours
 * without pulling in large external NLP dependencies.
 */
const SMALL_KANA = new Set(['ゃ', 'ゅ', 'ょ', 'ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ャ', 'ュ', 'ョ', 'ァ', 'ィ', 'ゥ', 'ェ', 'ォ']);

export function splitMorae(reading: string): string[] {
  const clean = reading.replace(/[〜～・\s()（）]/g, '');
  const morae: string[] = [];
  for (const ch of clean) {
    if (SMALL_KANA.has(ch) && morae.length > 0) {
      morae[morae.length - 1] += ch;
    } else {
      morae.push(ch);
    }
  }
  return morae;
}

/**
 * Computes H (1) or L (0) pitch value for each mora given Tokyo standard downstep index.
 * pitch === 0 → Heiban (L H H H ... + high particle)
 * pitch === 1 → Atamadaka (H L L L ...)
 * pitch === n (2..moraLen-1) → Nakadaka (L H..H L..)
 * pitch === moraLen → Odaka (L H..H + low particle)
 */
export function computePitchPattern(moraCount: number, pitch: number): {
  levels: (0 | 1)[];
  particleLevel: 0 | 1;
  typeName: 'Heiban' | 'Atamadaka' | 'Nakadaka' | 'Odaka';
  jpName: string;
} {
  if (moraCount === 0) {
    return { levels: [], particleLevel: 0, typeName: 'Heiban', jpName: '平板型' };
  }
  if (pitch === 0) {
    const levels = Array.from({ length: moraCount }, (_, i) => (i === 0 ? 0 : 1)) as (0 | 1)[];
    return { levels, particleLevel: 1, typeName: 'Heiban', jpName: '平板型' };
  }
  if (pitch === 1) {
    const levels = Array.from({ length: moraCount }, (_, i) => (i === 0 ? 1 : 0)) as (0 | 1)[];
    return { levels, particleLevel: 0, typeName: 'Atamadaka', jpName: '頭高型' };
  }
  const levels = Array.from({ length: moraCount }, (_, i) => {
    const moraIndex = i + 1; // 1-based
    if (moraIndex === 1) return 0;
    return moraIndex <= pitch ? 1 : 0;
  }) as (0 | 1)[];
  const isOdaka = pitch >= moraCount;
  return {
    levels,
    particleLevel: 0,
    typeName: isOdaka ? 'Odaka' : 'Nakadaka',
    jpName: isOdaka ? '尾高型' : '中高型',
  };
}

export function hiraganaToKatakana(str: string): string {
  return str.replace(/[\u3041-\u3096]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) + 0x60));
}

export function katakanaToHiragana(str: string): string {
  return str.replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

const ROMAJI_MAP: Record<string, string> = {
  // 3-char blends
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  sha: 'しゃ', shu: 'しゅ', sho: 'しょ', sya: 'しゃ', syu: 'しゅ', syo: 'しょ',
  cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
  rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ',
  bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
  pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  tsu: 'つ', chi: 'ち', shi: 'し',
  // 2-char
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ',
  ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  wa: 'わ', wo: 'を',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  za: 'ざ', zi: 'じ', ji: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ',
  nn: 'ん',
  // vowels
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
};

const CONSONANTS = new Set('bcdfghjklmpqrstvwxyz'.split(''));

/**
 * Lightweight English-keyboard-friendly romaji -> hiragana converter.
 * Leaves existing Japanese characters untouched so both IME and Latin typing work effortlessly.
 */
export function romajiToHiragana(input: string): string {
  const s = input.toLowerCase();
  let out = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    // Preserve Japanese / non-latin chars
    if (ch < 'a' || ch > 'z') {
      out += input[i];
      i += 1;
      continue;
    }
    // Handle double consonant -> small っ (except n)
    if (i + 1 < s.length && ch === s[i + 1] && CONSONANTS.has(ch) && ch !== 'n') {
      out += 'っ';
      i += 1;
      continue;
    }
    // Try 3, then 2, then 1 char match
    const three = s.slice(i, i + 3);
    if (three.length === 3 && ROMAJI_MAP[three]) {
      out += ROMAJI_MAP[three];
      i += 3;
      continue;
    }
    const two = s.slice(i, i + 2);
    if (two.length === 2 && ROMAJI_MAP[two]) {
      out += ROMAJI_MAP[two];
      i += 2;
      continue;
    }
    if (ch === 'n') {
      const next = s[i + 1];
      if (!next || (!'aeiouy'.includes(next) && next !== 'n')) {
        out += 'ん';
        i += 1;
        continue;
      }
    }
    if (ROMAJI_MAP[ch]) {
      out += ROMAJI_MAP[ch];
      i += 1;
      continue;
    }
    out += input[i];
    i += 1;
  }
  return out;
}

export function normalizeJP(input: string): string {
  return katakanaToHiragana(input.trim().replace(/\s+/g, ''));
}

export function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function daysBetweenISO(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00');
  const db = new Date(b + 'T00:00:00');
  return Math.round((db.getTime() - da.getTime()) / 86_400_000);
}
