import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  GraduationCap,
  Languages,
  Layers,
  PenTool,
  Play,
  Sparkles,
  Target,
  Type,
} from 'lucide-react';
import { SmartLessonModal } from '../layout/SmartLessonModal';
import { useApp } from '../../context/AppContext';
import { KANA_DATA, LEVEL_BLUEPRINTS } from '../../data';
import { getTodayActivity } from '../../utils/storage';
import {
  JLPT_ORDER,
  computeLearnerRank,
  computePaceRecommendation,
  countStages,
  weightedPercent,
} from '../../utils/progress';
import { MasteryStackedBar, ReadinessRing } from '../common/Charts';

export function DashboardView() {
  const { profile, levels, dueCount, streakInfo, totals, navigate } = useApp();
  const [lessonOpen, setLessonOpen] = useState(false);
  const today = getTodayActivity(profile);
  const rank = computeLearnerRank(profile.xp);
  const activeBp = LEVEL_BLUEPRINTS[profile.currentLevel];

  const kanaCounts = useMemo(() => {
    const basicIds = KANA_DATA.filter((k) => k.group === 'basic').map((k) => k.id);
    return countStages(profile, 'kana', basicIds);
  }, [profile]);

  const levelSummaries = useMemo(() => {
    return JLPT_ORDER.map((lvl) => {
      const pack = levels[lvl];
      const bp = LEVEL_BLUEPRINTS[lvl];
      if (!pack) {
        return { level: lvl, bp, pct: 0, counts: { unseen: bp.coreModules.kanji + bp.coreModules.vocab + bp.coreModules.grammar, learning: 0, reviewing: 0, mastered: 0, total: bp.coreModules.kanji + bp.coreModules.vocab + bp.coreModules.grammar } };
      }
      const kj = countStages(profile, 'kanji', pack.kanji.map((x) => x.id));
      const vb = countStages(profile, 'vocab', pack.vocab.map((x) => x.id));
      const gr = countStages(profile, 'grammar', pack.grammar.map((x) => x.id));
      const combined = {
        unseen: kj.unseen + vb.unseen + gr.unseen,
        learning: kj.learning + vb.learning + gr.learning,
        reviewing: kj.reviewing + vb.reviewing + gr.reviewing,
        mastered: kj.mastered + vb.mastered + gr.mastered,
        total: kj.total + vb.total + gr.total,
      };
      return { level: lvl, bp, pct: weightedPercent(combined), counts: combined };
    });
  }, [levels, profile]);

  const dailyGoalPct = Math.min(100, Math.round((today.reviews / Math.max(1, profile.goals.dailyReviews)) * 100));
  const dailyMinPct = Math.min(100, Math.round((today.minutes / Math.max(1, profile.goals.dailyMinutes)) * 100));

  const remainingToTarget = useMemo(() => {
    const targetIdx = JLPT_ORDER.indexOf(profile.goals.targetLevel);
    return levelSummaries
      .slice(0, targetIdx + 1)
      .reduce((acc, s) => acc + s.counts.unseen + s.counts.learning, 0);
  }, [levelSummaries, profile.goals.targetLevel]);

  const pace = computePaceRecommendation(profile, remainingToTarget);

  const hour = new Date().getHours();
  const jpGreeting = hour < 11 ? 'おはようございます' : hour < 18 ? 'こんにちは' : 'こんばんは';

  const quickStudios = [
    { id: 'kana' as const, label: 'Kana Lab', jp: '仮名', desc: 'Hiragana, Katakana & tracing', icon: Type, color: '#C84B31', stat: `${weightedPercent(kanaCounts)}% basic` },
    { id: 'kanji' as const, label: 'Kanji Studio', jp: '漢字', desc: 'Radicals, mnemonics & drawing', icon: PenTool, color: '#2E6F5E', stat: `${totals.kanjiMastered} mastered` },
    { id: 'vocab' as const, label: 'Vocabulary', jp: '語彙', desc: 'Pitch accent graphs & audio', icon: Languages, color: '#2E4F82', stat: `${totals.vocabMastered} mastered` },
    { id: 'grammar' as const, label: 'Grammar & Labs', jp: '文法', desc: 'Anatomy, particles & verbs', icon: Sparkles, color: '#B87D14', stat: `${totals.grammarMastered} mastered` },
    { id: 'reader' as const, label: 'Immersion Reader', jp: '読解', desc: 'Graded stories N5 → N1', icon: BookOpen, color: '#6E3D6B', stat: `${Object.keys(profile.completedReadings).length}/15 read` },
    { id: 'exam' as const, label: 'Mock Exams', jp: '模擬', desc: 'Timed JLPT tests & audio', icon: GraduationCap, color: '#C84B31', stat: `${profile.examHistory.length} taken` },
  ];

  return (
    <div className="space-y-6 animate-page">
      {/* Hero Study Cockpit */}
      <section className="card-washi p-6 sm:p-7 relative overflow-hidden">
        <div
          className="absolute -right-8 -top-10 text-[130px] sm:text-[170px] jp-serif font-bold text-ink/[0.035] pointer-events-none select-none leading-none"
          aria-hidden="true"
        >
          道
        </div>

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-torii/10 text-torii jp-text">
                {jpGreeting}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-surface-2 text-ink-muted">
                Rank Lv.{rank.level} · {rank.jp} {rank.title}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              Ready for today’s Japanese, {profile.name}?
            </h1>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Focusing on <strong className="text-ink">JLPT {profile.currentLevel} ({activeBp.title})</strong>.{' '}
              {dueCount > 0 ? (
                <>You have <strong className="text-torii">{dueCount} SRS card{dueCount === 1 ? '' : 's'}</strong> due for review right now.</>
              ) : (
                <>All scheduled reviews are cleared — explore a new visual studio below!</>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setLessonOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-torii hover:bg-torii-hover text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                Start 5-Min Smart Lesson
              </button>
              <button
                type="button"
                onClick={() => navigate('review')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-torii/40 bg-torii/10 hover:bg-torii/15 text-torii text-sm font-semibold transition-colors cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                {dueCount > 0 ? `Review ${dueCount} Due` : 'Open SRS Deck'}
              </button>
              <button
                type="button"
                onClick={() => navigate('grammar', 'builder')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-surface hover:bg-surface-2 text-ink text-sm font-semibold transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 text-aizome" />
                Sentence Builder
              </button>
            </div>
          </div>

          {/* Daily Goal Rings */}
          <div className="flex items-center justify-around sm:justify-start gap-6 pt-2 lg:pt-0 border-t lg:border-t-0 lg:border-l border-line lg:pl-7">
            <div className="flex flex-col items-center gap-1.5">
              <ReadinessRing
                percent={dailyGoalPct}
                size={96}
                stroke={8}
                color="#C84B31"
                label={`${today.reviews}/${profile.goals.dailyReviews}`}
                sublabel="reviews"
              />
              <span className="text-xs font-medium text-ink-soft">Daily Cards</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <ReadinessRing
                percent={dailyMinPct}
                size={96}
                stroke={8}
                color="#2E6F5E"
                label={`${Math.round(today.minutes)}/${profile.goals.dailyMinutes}`}
                sublabel="minutes"
              />
              <span className="text-xs font-medium text-ink-soft">Focus Time</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="card-washi p-4">
          <div className="flex items-center justify-between text-ink-soft">
            <span className="text-xs font-semibold uppercase tracking-wider">Streak</span>
            <Flame className="w-4 h-4 text-torii" />
          </div>
          <p className="text-2xl font-mono font-bold text-ink mt-2">{streakInfo.current} <span className="text-sm font-sans font-medium text-ink-soft">days</span></p>
          <p className="text-xs text-ink-soft mt-1">Best: {profile.longestStreak} days</p>
        </div>

        <div className="card-washi p-4">
          <div className="flex items-center justify-between text-ink-soft">
            <span className="text-xs font-semibold uppercase tracking-wider">Mastered</span>
            <Target className="w-4 h-4 text-matcha" />
          </div>
          <p className="text-2xl font-mono font-bold text-ink mt-2">{totals.totalMastered} <span className="text-sm font-sans font-medium text-ink-soft">items</span></p>
          <p className="text-xs text-ink-soft mt-1">{totals.accuracy}% review accuracy</p>
        </div>

        <div className="card-washi p-4">
          <div className="flex items-center justify-between text-ink-soft">
            <span className="text-xs font-semibold uppercase tracking-wider">Goal Pace</span>
            <Compass className="w-4 h-4 text-aizome" />
          </div>
          <p className="text-2xl font-mono font-bold text-ink mt-2">
            {pace.itemsPerDay} <span className="text-sm font-sans font-medium text-ink-soft">/day</span>
          </p>
          <p className="text-xs text-ink-soft mt-1">
            Target {profile.goals.targetLevel} · {pace.daysLeft > 0 ? `${pace.daysLeft}d left` : 'Update date'}
          </p>
        </div>

        <div className="card-washi p-4">
          <div className="flex items-center justify-between text-ink-soft">
            <span className="text-xs font-semibold uppercase tracking-wider">Experience</span>
            <Sparkles className="w-4 h-4 text-kincha" />
          </div>
          <p className="text-2xl font-mono font-bold text-ink mt-2">{profile.xp} <span className="text-sm font-sans font-medium text-ink-soft">XP</span></p>
          <div className="mt-2 h-1.5 rounded-full bg-surface-2 overflow-hidden">
            <div className="h-full bg-kincha transition-all duration-500" style={{ width: `${rank.pct}%` }} />
          </div>
        </div>
      </section>

      {/* Visual Learning Studios Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink">Visual Learning Studios</h2>
          <button
            type="button"
            onClick={() => navigate('progress')}
            className="text-xs font-semibold text-torii hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Full analytics <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickStudios.map((studio) => {
            const Icon = studio.icon;
            return (
              <button
                key={studio.id}
                type="button"
                onClick={() => navigate(studio.id)}
                className="card-washi p-5 text-left hover:border-torii/50 hover:-translate-y-0.5 transition-all cursor-pointer group flex flex-col gap-3"
              >
                <div className="flex items-start justify-between">
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: studio.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-serif jp-serif text-ink-soft">{studio.jp}</span>
                </div>
                <div>
                  <h3 className="font-bold text-ink group-hover:text-torii transition-colors">{studio.label}</h3>
                  <p className="text-xs text-ink-muted mt-1">{studio.desc}</p>
                </div>
                <div className="mt-auto pt-2 flex items-center justify-between border-t border-line/70 text-xs">
                  <span className="font-mono text-ink-soft">{studio.stat}</span>
                  <span className="font-semibold text-ink-muted group-hover:text-torii inline-flex items-center gap-1">
                    Open <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* JLPT N5 -> N1 Level Snapshot */}
      <section className="card-washi p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-ink">JLPT N5 → N1 Mastery Track</h2>
            <p className="text-xs text-ink-muted mt-0.5">Weighted mastery across kanji, vocabulary, and grammar core modules.</p>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-ink-soft">
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-matcha" /> Mastered</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-aizome" /> Reviewing</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-kincha" /> Learning</span>
          </div>
        </div>

        <div className="space-y-3.5">
          {levelSummaries.map((s) => (
            <button
              key={s.level}
              type="button"
              onClick={() => navigate('kanji', s.level)}
              className="w-full text-left flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-2.5 -mx-2.5 rounded-xl hover:bg-surface-2 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 sm:w-44 shrink-0">
                <span
                  className="w-10 h-8 rounded-lg font-mono font-bold text-xs flex items-center justify-center text-white"
                  style={{ backgroundColor: s.bp.color }}
                >
                  {s.level}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink leading-tight">{s.bp.title}</p>
                  <p className="text-[11px] text-ink-soft">CEFR {s.bp.cefr}</p>
                </div>
              </div>
              <div className="flex-1">
                <MasteryStackedBar counts={s.counts} height={9} />
              </div>
              <div className="sm:w-24 text-left sm:text-right font-mono text-xs text-ink-muted shrink-0">
                <strong className="text-ink">{s.pct}%</strong> · {s.counts.mastered}/{s.counts.total}
              </div>
            </button>
          ))}
        </div>
      </section>

      <SmartLessonModal open={lessonOpen} onClose={() => setLessonOpen(false)} />
    </div>
  );
}
