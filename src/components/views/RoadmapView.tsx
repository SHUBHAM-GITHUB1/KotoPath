import { useMemo } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, GraduationCap, Languages, PenTool, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEVEL_BLUEPRINTS } from '../../data';
import { JLPT_ORDER, computePaceRecommendation, countStages, weightedPercent } from '../../utils/progress';
import { MasteryStackedBar, ReadinessRing } from '../common/Charts';

export function RoadmapView() {
  const { profile, levels, navigate, updateGoals } = useApp();

  const roadmapData = useMemo(() => {
    return JLPT_ORDER.map((lvl) => {
      const bp = LEVEL_BLUEPRINTS[lvl];
      const pack = levels[lvl];
      if (!pack) {
        const total = bp.coreModules.kanji + bp.coreModules.vocab + bp.coreModules.grammar;
        return {
          level: lvl, bp,
          kanji: { unseen: bp.coreModules.kanji, learning: 0, reviewing: 0, mastered: 0, total: bp.coreModules.kanji },
          vocab: { unseen: bp.coreModules.vocab, learning: 0, reviewing: 0, mastered: 0, total: bp.coreModules.vocab },
          grammar: { unseen: bp.coreModules.grammar, learning: 0, reviewing: 0, mastered: 0, total: bp.coreModules.grammar },
          combinedPct: 0,
          readingsDone: 0,
          readingsTotal: bp.coreModules.readings,
          bestExam: null as number | null,
          total,
        };
      }
      const kanji = countStages(profile, 'kanji', pack.kanji.map((k) => k.id));
      const vocab = countStages(profile, 'vocab', pack.vocab.map((v) => v.id));
      const grammar = countStages(profile, 'grammar', pack.grammar.map((g) => g.id));
      const readingsDone = pack.readings.filter((r) => profile.completedReadings[r.id]).length;
      const exams = profile.examHistory.filter((e) => e.level === lvl);
      const bestExam = exams.length ? Math.max(...exams.map((e) => e.score)) : null;

      const combinedPct = weightedPercent({
        unseen: kanji.unseen + vocab.unseen + grammar.unseen,
        learning: kanji.learning + vocab.learning + grammar.learning,
        reviewing: kanji.reviewing + vocab.reviewing + grammar.reviewing,
        mastered: kanji.mastered + vocab.mastered + grammar.mastered,
        total: kanji.total + vocab.total + grammar.total,
      });

      return {
        level: lvl, bp, kanji, vocab, grammar, combinedPct,
        readingsDone, readingsTotal: pack.readings.length, bestExam,
        total: kanji.total + vocab.total + grammar.total,
      };
    });
  }, [levels, profile]);

  const targetIdx = JLPT_ORDER.indexOf(profile.goals.targetLevel);
  const remaining = roadmapData
    .slice(0, targetIdx + 1)
    .reduce((sum, r) => sum + r.kanji.unseen + r.vocab.unseen + r.grammar.unseen + r.kanji.learning + r.vocab.learning + r.grammar.learning, 0);
  const pace = computePaceRecommendation(profile, remaining);

  return (
    <div className="space-y-6 animate-page">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-torii uppercase tracking-wider">JLPT Blueprint · N5 → N1</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">
            Your Mastery Roadmap
          </h1>
          <p className="text-sm text-ink-muted mt-1 max-w-2xl">
            Every JLPT tier paired with official exam timing, kanji/vocabulary benchmarks, CEFR equivalents, and live progress across KotoPath’s handcrafted core curriculum.
          </p>
        </div>

        {/* Inline Target Pace Planner */}
        <div className="card-subtle p-4 flex flex-wrap items-center gap-3">
          <div>
            <label htmlFor="target-lvl" className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft">Target Level</label>
            <select
              id="target-lvl"
              value={profile.goals.targetLevel}
              onChange={(e) => updateGoals({ targetLevel: e.target.value as typeof profile.goals.targetLevel })}
              className="mt-1 px-2.5 py-1.5 rounded-lg bg-surface border border-line text-sm font-mono font-bold text-ink"
            >
              {JLPT_ORDER.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="target-dt" className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft">Target Date</label>
            <input
              id="target-dt"
              type="date"
              value={profile.goals.targetExamDate}
              onChange={(e) => updateGoals({ targetExamDate: e.target.value })}
              className="mt-1 px-2.5 py-1.5 rounded-lg bg-surface border border-line text-xs font-mono text-ink"
            />
          </div>
          <div className="pl-2 border-l border-line">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft">Suggested Pace</p>
            <p className="text-lg font-mono font-bold text-torii mt-0.5">{pace.itemsPerDay} items/day</p>
          </div>
        </div>
      </div>

      {/* Zero Step Callout */}
      <div className="card-washi p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 border-l-torii">
        <div>
          <span className="text-[11px] font-mono font-semibold text-torii">STAGE 0 · PREREQUISITE</span>
          <h2 className="text-lg font-bold text-ink mt-0.5">Hiragana & Katakana Fluency</h2>
          <p className="text-sm text-ink-muted mt-0.5">
            Complete beginners start here: learn all 92 core kana, dakuten, and yōon combinations visually with audio and tracing.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('kana')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-torii hover:bg-torii-hover text-white text-sm font-semibold shrink-0 cursor-pointer"
        >
          Open Kana Lab <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Level Cards */}
      <div className="space-y-5">
        {roadmapData.map((item) => {
          const totalMinutes = item.bp.examMinutes.language + item.bp.examMinutes.reading + item.bp.examMinutes.listening;
          return (
            <article key={item.level} className="card-washi p-5 sm:p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <ReadinessRing
                    percent={item.combinedPct}
                    size={76}
                    stroke={7}
                    color={item.bp.color}
                    label={`${item.combinedPct}%`}
                    sublabel={item.level}
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-md font-mono font-bold text-xs text-white"
                        style={{ backgroundColor: item.bp.color }}
                      >
                        JLPT {item.level}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-surface-2 text-[11px] font-mono text-ink-muted">
                        CEFR {item.bp.cefr}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-ink-soft">
                        <Clock className="w-3 h-3" /> {item.bp.officialStudyHours} typical
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-ink mt-1.5">{item.bp.title}</h2>
                    <p className="text-sm text-ink-muted">{item.bp.subtitle}</p>
                  </div>
                </div>

                {/* Official JLPT Exam Benchmark pill */}
                <div className="card-subtle px-4 py-3 text-xs space-y-1 shrink-0 md:min-w-[230px]">
                  <p className="font-semibold text-ink">Official JLPT Exam Spec</p>
                  <p className="text-ink-muted">Pass: <span className="font-mono font-semibold text-ink">{item.bp.passScore}/{item.bp.maxScore}</span> · {totalMinutes} min total</p>
                  <p className="text-ink-soft">Benchmark: ~{item.bp.officialKanji} kanji · ~{item.bp.officialVocab.toLocaleString()} words</p>
                  {item.bestExam !== null && (
                    <p className="text-matcha font-mono font-semibold">Your best mock: {item.bestExam}%</p>
                  )}
                </div>
              </div>

              {/* Can-do goals */}
              <div className="grid sm:grid-cols-3 gap-2">
                {item.bp.canDo.map((goal) => (
                  <div key={goal} className="flex items-start gap-2 text-xs text-ink-muted bg-surface-2/60 rounded-xl p-2.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-matcha shrink-0 mt-0.5" />
                    <span>{goal}</span>
                  </div>
                ))}
              </div>

              {/* Module Progress Bars */}
              <div className="grid sm:grid-cols-3 gap-4 pt-1">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-ink inline-flex items-center gap-1"><PenTool className="w-3 h-3" /> Kanji Core</span>
                    <span className="font-mono text-ink-soft">{item.kanji.mastered}/{item.kanji.total}</span>
                  </div>
                  <MasteryStackedBar counts={item.kanji} />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-ink inline-flex items-center gap-1"><Languages className="w-3 h-3" /> Vocab Core</span>
                    <span className="font-mono text-ink-soft">{item.vocab.mastered}/{item.vocab.total}</span>
                  </div>
                  <MasteryStackedBar counts={item.vocab} />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-ink inline-flex items-center gap-1"><Sparkles className="w-3 h-3" /> Grammar Core</span>
                    <span className="font-mono text-ink-soft">{item.grammar.mastered}/{item.grammar.total}</span>
                  </div>
                  <MasteryStackedBar counts={item.grammar} />
                </div>
              </div>

              {/* Quick Study Actions */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-line/70">
                <button
                  type="button"
                  onClick={() => navigate('kanji', item.level)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-line bg-surface hover:bg-surface-2 cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5" /> Study Kanji
                </button>
                <button
                  type="button"
                  onClick={() => navigate('vocab', item.level)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-line bg-surface hover:bg-surface-2 cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5" /> Vocabulary
                </button>
                <button
                  type="button"
                  onClick={() => navigate('grammar', item.level)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-line bg-surface hover:bg-surface-2 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Grammar
                </button>
                <button
                  type="button"
                  onClick={() => navigate('reader', item.level)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-line bg-surface hover:bg-surface-2 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Readings ({item.readingsDone}/{item.readingsTotal})
                </button>
                <button
                  type="button"
                  onClick={() => navigate('exam', item.level)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: item.bp.color }}
                >
                  <GraduationCap className="w-3.5 h-3.5" /> Take {item.level} Mock
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <p className="text-xs text-ink-soft text-center pb-2">
        Note: Each tier ships a curated high-yield core deck plus full custom flashcard & JSON deck importing in Settings so you can scale up to the full official JLPT wordlists as you advance.
      </p>
    </div>
  );
}
