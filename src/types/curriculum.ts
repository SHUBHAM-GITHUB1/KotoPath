export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export type ItemCategory = 'kana' | 'kanji' | 'vocab' | 'grammar';

export type MasteryStage = 'unseen' | 'learning' | 'reviewing' | 'mastered';

export type RouteView =
  | 'dashboard'
  | 'roadmap'
  | 'kana'
  | 'kanji'
  | 'vocab'
  | 'grammar'
  | 'reader'
  | 'review'
  | 'exam'
  | 'progress'
  | 'settings';

export interface KanaItem {
  id: string;
  char: string;
  romaji: string;
  script: 'hiragana' | 'katakana';
  row: 'a' | 'k' | 's' | 't' | 'n' | 'h' | 'm' | 'y' | 'r' | 'w' | 'n-solo' | 'g' | 'z' | 'd' | 'b' | 'p' | 'yoon';
  group: 'basic' | 'dakuten' | 'yoon';
  strokes: number;
  mnemonic: string;
  mouthTip: string;
  exampleWord: {
    jp: string;
    reading: string;
    romaji: string;
    meaning: string;
  };
  /** Optional normalized SVG path strings in 0..100 viewBox for guided stroke preview */
  strokePaths?: string[];
}

export interface KanaConfusionPair {
  id: string;
  script: 'hiragana' | 'katakana';
  chars: [string, string];
  readings: [string, string];
  visualTip: string;
  examples: [string, string];
}

export interface KanjiComponent {
  symbol: string;
  name: string;
  meaning: string;
  role: 'radical' | 'semantic' | 'phonetic';
}

export interface KanjiCompound {
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  /** Pitch drop position (0 = heiban, 1..n = drop after mora n) */
  pitch?: number;
}

export interface KanjiItem {
  id: string;
  char: string;
  level: JLPTLevel;
  meanings: string[];
  onyomi: string[];
  kunyomi: string[];
  strokes: number;
  radical: string;
  radicalName: string;
  components: KanjiComponent[];
  mnemonic: string;
  strokeTip: string;
  compounds: KanjiCompound[];
  exampleSentence: {
    jp: string;
    reading: string;
    romaji: string;
    en: string;
  };
  /** Optional accurate normalized SVG paths (0..100 viewBox) */
  strokePaths?: string[];
}

export type PartOfSpeech =
  | 'noun'
  | 'verb-ichidan'
  | 'verb-godan'
  | 'verb-irregular'
  | 'i-adj'
  | 'na-adj'
  | 'adverb'
  | 'expression'
  | 'particle'
  | 'conjunction';

export interface VocabItem {
  id: string;
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  level: JLPTLevel;
  pos: PartOfSpeech;
  category: string;
  /** Pitch accent downstep mora index (0 = Heiban flat-high, 1 = Atamadaka, 2..n-1 = Nakadaka, n = Odaka) */
  pitch: number;
  register: 'neutral' | 'polite' | 'casual' | 'formal' | 'written' | 'humble' | 'honorific';
  note?: string;
  example: {
    jp: string;
    reading: string;
    romaji: string;
    en: string;
  };
}

export type TokenRole =
  | 'topic'
  | 'subject'
  | 'object'
  | 'target'
  | 'location'
  | 'time'
  | 'grammar'
  | 'verb'
  | 'modifier'
  | 'connector';

export interface AnatomyToken {
  text: string;
  reading?: string;
  gloss: string;
  role: TokenRole;
}

export interface GrammarExample {
  jp: string;
  reading: string;
  romaji: string;
  en: string;
  literal?: string;
  tokens: AnatomyToken[];
}

export interface GrammarItem {
  id: string;
  pattern: string;
  reading: string;
  romaji: string;
  title: string;
  level: JLPTLevel;
  tag: string;
  register: 'neutral' | 'polite' | 'casual' | 'formal' | 'written';
  formation: string[];
  summary: string;
  visualMetaphor: string;
  nuance?: string;
  commonMistake?: {
    wrong: string;
    right: string;
    why: string;
  };
  contrast?: {
    withPattern: string;
    difference: string;
  };
  examples: GrammarExample[];
}

export interface ReaderGlossWord {
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  pos: string;
  grammarNote?: string;
}

export interface ReaderSentence {
  jp: string;
  reading: string;
  romaji: string;
  en: string;
  highlightGrammar?: string[];
}

export interface ReaderQuestion {
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ReadingPassage {
  id: string;
  level: JLPTLevel;
  title: string;
  titleReading: string;
  titleEn: string;
  estimatedMinutes: number;
  topic: string;
  sentences: ReaderSentence[];
  glossary: ReaderGlossWord[];
  questions: ReaderQuestion[];
}

export type ExamSection = 'kanji' | 'vocab' | 'grammar' | 'reading' | 'listening';

export interface ExamQuestion {
  id: string;
  level: JLPTLevel;
  section: ExamSection;
  prompt: string;
  promptReading?: string;
  audioText?: string;
  passage?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  relatedId?: string;
}

export interface LevelPack {
  level: JLPTLevel;
  kanji: KanjiItem[];
  vocab: VocabItem[];
  grammar: GrammarItem[];
  readings: ReadingPassage[];
  examQuestions: ExamQuestion[];
}

export interface LevelBlueprint {
  level: JLPTLevel;
  title: string;
  subtitle: string;
  color: string;
  accentBg: string;
  officialKanji: number;
  officialVocab: number;
  officialStudyHours: string;
  examMinutes: { language: number; reading: number; listening: number };
  passScore: number;
  maxScore: number;
  cefr: string;
  canDo: string[];
  coreModules: {
    kanji: number;
    vocab: number;
    grammar: number;
    readings: number;
    examQuestions: number;
  };
}

export interface ParticleVisual {
  id: string;
  particle: string;
  romaji: string;
  coreRole: string;
  metaphor: string;
  diagramType: 'spotlight' | 'pinpoint' | 'object-arrow' | 'target-land' | 'direction' | 'action-bubble' | 'origin-end' | 'container-of' | 'link-plus';
  level: JLPTLevel;
  explanation: string;
  contrastTip: string;
  examples: {
    jp: string;
    reading: string;
    romaji: string;
    en: string;
    highlight: string;
  }[];
  quizPrompt: string;
  quizOptions: string[];
  quizAnswer: number;
  quizExplain: string;
}

/* ==================== SRS & PROGRESS STATE ==================== */

export interface SRSCard {
  id: string; // e.g., "kanji:kanji-n5-1", "vocab:vocab-n5-1", "grammar:...", "kana:..."
  itemId: string;
  category: ItemCategory;
  level: JLPTLevel | 'KANA';
  front: string;
  reading?: string;
  back: string;
  subText?: string;
  ease: number;       // SM-2 ease factor, default 2.5, min 1.3
  interval: number;   // in days
  reps: number;       // consecutive successful reviews
  lapses: number;     // number of times forgotten (Again)
  due: number;        // epoch ms
  lastReviewed: number | null;
  lastQuality: 1 | 2 | 3 | 4 | null;
  isCustom?: boolean;
}

export interface DailyActivity {
  date: string;       // YYYY-MM-DD
  reviews: number;
  correct: number;
  newItems: number;
  minutes: number;
  xp: number;
}

export interface ExamAttempt {
  id: string;
  level: JLPTLevel;
  date: string;       // ISO string
  score: number;      // 0..100
  correct: number;
  total: number;
  durationSec: number;
  bySection: Record<ExamSection, { correct: number; total: number }>;
  weakQuestionIds: string[];
}

export interface ScaffoldPrefs {
  showFurigana: boolean;
  showRomaji: boolean;
  showEnglish: boolean;
  showPitchAccent: boolean;
  jpScale: number;    // 0.9 | 1 | 1.15 | 1.3
  theme: 'light' | 'dark';
  autoPlayAudio: boolean;
}

export interface ProfileGoals {
  dailyReviews: number;
  dailyMinutes: number;
  targetLevel: JLPTLevel;
  targetExamDate: string; // YYYY-MM-DD
  newCardsPerDay: number;
}

export interface UserProfile {
  id: string;
  name: string;
  avatarChar: string;
  createdAt: string;
  onboardingCompleted: boolean;
  currentLevel: JLPTLevel;
  xp: number;
  streak: number;
  longestStreak: number;
  lastStudyDate: string | null;
  cards: Record<string, SRSCard>;
  completedReadings: Record<string, { score: number; completedAt: string }>;
  masteredManually: Record<string, boolean>; // quick bookmark / seen marker
  examHistory: ExamAttempt[];
  activityByDate: Record<string, DailyActivity>;
  goals: ProfileGoals;
  prefs: ScaffoldPrefs;
  customDecks: SRSCard[];
  unlockedMilestones: Record<string, string>; // id -> ISO date
}

export interface AppStore {
  version: number;
  activeProfileId: string;
  profiles: UserProfile[];
}

export interface MilestoneDef {
  id: string;
  stamp: string;
  title: string;
  description: string;
  color: string;
  check: (p: UserProfile, totalReviews: number, totalMastered: number, kanaMastered: number, kanjiMastered: number, grammarMastered: number) => boolean;
}
