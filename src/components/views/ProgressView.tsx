import { useMemo } from 'react';
import { AlertCircle, ArrowRight, Award, CalendarDays, Clock, Flame, Target, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { KANA_DATA, LEVEL_BLUEPRINTS, MILESTONES } from '../../data';
import {
  JLPT_ORDER,
  buildHeatmapDays,
  computeLearnerRank,
  countStages,
  weightedPercent,
} from '../../utils/progress';
import { getForecast, getLeechCards } from '../../utils/srs';
import {
  ActivityHeatmap,
  ForecastBarChart,
  MasteryStackedBar,
  ReadinessRing,
  SkillRadar,
} from '../common/Charts';

export function ProgressView() {
  const { profile, levels, streakInfo, totals, navigate } = useApp();
  const rank = computeLearnerRank(profile.xp);

  const heatmapDays = useMemo(() => buildHeatmapDays(profile, 112), [profile]);
  const forecast = useMemo(() => getForecast(profile.cards, 14), [profile.cards]);
  const leeches = useMemo(() => getLeechCards(profile.cards), [profile.cards]);

  const analytics = useMemo(() => {
    const basicKana = countStages(profile, 'kana', KANA_DATA.filter((k) => k.group === 'basic').map((k) => k.id));
    let kjAll = { unseen: 0, learning: 0, reviewing: 0, mastered: 0, total: 0 };
    let vbAll = { unseen: 0, learning: 0, reviewing: 0, mastered: 0, total: 0 };
    let grAll = { unseen: 0, learning: 0, reviewing: 0, mastered: 0, total: 0 };
    let readingsTotal = 0;

    const perLevel = JLPT_ORDER.map((lvl) => {
      const pack = levels[lvl];
      const bp = LEVEL_BLUEPRINTS[lvl];
      if (!pack) {
        return { level: lvl, bp, pct: 0, combined: { unseen: bp.coreModules.kanji + bp.coreModules.vocab + bp.coreModules.grammar, learning: 0, reviewing: 0, mastered: 0, total: bp.coreModules.kanji + bp.coreModules.vocab + bp.coreModules.grammar } };
      }
      readingsTotal += pack.readings.length;
      const kj = countStages(profile, 'kanji', pack.kanji.map((x) => x.id));
      const vb = countStages(profile, 'vocab', pack.vocab.map((x) => x.id));
      const gr = countStages(profile, 'grammar', pack.grammar.map((x) => x.id));

      kjAll = { unseen: kjAll.unseen + kj.unseen, learning: kjAll.learning + kj.learning, reviewing: kjAll.reviewing + kj.reviewing, mastered: kjAll.mastered + kj.mastered, total: kjAll.total + kj.total };
      vbAll = { unseen: vbAll.unseen + vb.unseen, learning: vbAll.learning + vb.learning, reviewing: vbAll.reviewing + vb.reviewing, mastered: vbAll.mastered + vb.mastered, total: vbAll.total + vb.total };
      grAll = { unseen: grAll.unseen + gr.unseen, learning: grAll.learning + gr.learning, reviewing: grAll.reviewing + gr.reviewing, mastered: grAll.mastered + gr.mastered, total: grAll.total + gr.total };

      const combined = {
        unseen: kj.unseen + vb.unseen + gr.unseen,
        learning: kj.learning + vb.learning + gr.learning,
        reviewing: kj.reviewing + vb.reviewing + gr.reviewing,
        mastered: kj.mastered + vb.mastered + gr.mastered,
        total: kj.total + vb.total + gr.total,
      };
      return { level: lvl, bp, pct: weightedPercent(combined), combined };
    });

    const readingPct = readingsTotal > 0 ? Math.round((Object.keys(profile.completedReadings).length / readingsTotal) * 100) : 0;
    const examAvg = profile.examHistory.length > 0
      ? Math.round(profile.examHistory.reduce((s, e) => s + e.score, 0) / profile.examHistory.length)
      : 0;

    return {
      basicKana,
      kjAll,
      vbAll,
      grAll,
      perLevel,
      readingPct,
      examAvg,
      overallPct: weightedPercent({
        unseen: kjAll.unseen + vbAll.unseen + grAll.unseen,
        learning: kjAll.learning + vbAll.learning + grAll.learning,
        reviewing: kjAll.reviewing + vbAll.reviewing + grAll.reviewing,
        mastered: kjAll.mastered + vbAll.mastered + grAll.mastered,
        total: kjAll.total + vbAll.total + grAll.total,
      }),
    };
  }, [levels, profile]);

  const radarAxes = [
    { label: 'Kana', value: weightedPercent(analytics.basicKana) },
    { label: 'Kanji', value: weightedPercent(analytics.kjAll) },
    { label: 'Vocab', value: weightedPercent(analytics.vbAll) },
    { label: 'Grammar', value: weightedPercent(analytics.grAll) },
    { label: 'Reading', value: analytics.readingPct },
  ];

  const unlockedCount = Object.keys(profile.unlockedMilestones).length;

  return (
    <div className="space-y-6 animate-page">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-torii uppercase tracking-wider">Deep Analytics & Retention</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">Progress Tracker (学習記録)</h1>
          <p className="text-sm text-ink-muted mt-1">
            Monitor readiness from N5 to N1, spot struggling cards early, forecast upcoming reviews, and collect Hanko mastery stamps.
          </p>
        </div>
        <div className="card-subtle px-4 py-2.5 flex items-center gap-3 text-xs font-mono whitespace-nowrap shrink-0 self-start md:self-auto">
          <span className="text-torii font-bold jp-serif text-base">{rank.jp}</span>
          <span>Lv.{rank.level} {rank.title} · <strong className="text-ink">{profile.xp} XP</strong></span>
        </div>
      </div>

      {/* Top KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="card-washi p-4">
          <div className="flex items-center justify-between text-ink-soft text-xs font-semibold uppercase tracking-wider">
            <span>Total Reviews</span>
            <TrendingUp className="w-4 h-4 text-torii" />
          </div>
          <p className="text-2xl font-mono font-bold text-ink mt-2">{totals.totalReviews}</p>
          <p className="text-xs text-ink-soft mt-1">{totals.accuracy}% retention accuracy</p>
        </div>
        <div className="card-washi p-4">
          <div className="flex items-center justify-between text-ink-soft text-xs font-semibold uppercase tracking-wider">
            <span>Study Time</span>
            <Clock className="w-4 h-4 text-matcha" />
          </div>
          <p className="text-2xl font-mono font-bold text-ink mt-2">{totals.totalMinutes} <span className="text-sm font-sans text-ink-soft">min</span></p>
          <p className="text-xs text-ink-soft mt-1">{totals.activeDays} active day{totals.activeDays === 1 ? '' : 's'}</p>
        </div>
        <div className="card-washi p-4">
          <div className="flex items-center justify-between text-ink-soft text-xs font-semibold uppercase tracking-wider">
            <span>Current Streak</span>
            <Flame className="w-4 h-4 text-torii" />
          </div>
          <p className="text-2xl font-mono font-bold text-ink mt-2">{streakInfo.current} <span className="text-sm font-sans text-ink-soft">days</span></p>
          <p className="text-xs text-ink-soft mt-1">Longest: {profile.longestStreak} days</p>
        </div>
        <div className="card-washi p-4">
          <div className="flex items-center justify-between text-ink-soft text-xs font-semibold uppercase tracking-wider">
            <span>Items Mastered</span>
            <Target className="w-4 h-4 text-aizome" />
          </div>
          <p className="text-2xl font-mono font-bold text-ink mt-2">{totals.totalMastered}</p>
          <p className="text-xs text-ink-soft mt-1">{unlockedCount}/{MILESTONES.length} Hanko stamps</p>
        </div>
      </div>

      {/* JLPT Readiness Rings Row */}
      <section className="card-washi p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-ink">JLPT Tier Readiness</h2>
          <span className="text-xs font-mono text-ink-soft">Overall Core: <strong className="text-ink">{analytics.overallPct}%</strong></span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {analytics.perLevel.map((lv) => (
            <button
              key={lv.level}
              type="button"
              onClick={() => navigate('kanji', lv.level)}
              className="p-4 rounded-2xl bg-surface-2/60 hover:bg-surface-2 border border-line/60 flex flex-col items-center gap-2 transition-colors cursor-pointer"
            >
              <ReadinessRing percent={lv.pct} size={86} stroke={7} color={lv.bp.color} label={`${lv.pct}%`} sublabel={lv.level} />
              <div className="text-center">
                <p className="text-xs font-bold text-ink">{lv.bp.title}</p>
                <p className="text-[11px] font-mono text-ink-soft">{lv.combined.mastered}/{lv.combined.total} mastered</p>
              </div>
              <div className="w-full"><MasteryStackedBar counts={lv.combined} height={5} /></div>
            </button>
          ))}
        </div>
      </section>

      {/* Activity Heatmap */}
      <section className="card-washi p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink inline-flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-torii" /> 16-Week Study Consistency
          </h2>
          <span className="text-xs text-ink-soft">{totals.activeDays} days studied</span>
        </div>
        <ActivityHeatmap days={heatmapDays} />
      </section>

      {/* Skill Radar + 14-day SRS Forecast */}
      <div className="grid lg:grid-cols-2 gap-5">
        <section className="card-washi p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-ink">Skill Balance Radar</h2>
            <p className="text-xs text-ink-muted">Keep all five pillars growing together for exam readiness.</p>
          </div>
          <SkillRadar axes={radarAxes} />
          <div className="grid grid-cols-5 gap-1.5 text-center text-[11px] font-mono text-ink-soft pt-2 border-t border-line">
            <div><strong className="text-ink block">{totals.kanaMastered}</strong>Kana</div>
            <div><strong className="text-ink block">{totals.kanjiMastered}</strong>Kanji</div>
            <div><strong className="text-ink block">{totals.vocabMastered}</strong>Vocab</div>
            <div><strong className="text-ink block">{totals.grammarMastered}</strong>Gram.</div>
            <div><strong className="text-ink block">{Object.keys(profile.completedReadings).length}</strong>Read</div>
          </div>
        </section>

        <section className="card-washi p-5 sm:p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-ink">14-Day SRS Review Forecast</h2>
            <p className="text-xs text-ink-muted">Plan your daily load with upcoming SM-2 due cards.</p>
          </div>
          <ForecastBarChart data={forecast} />
          <div className="flex items-center justify-between text-xs pt-3 border-t border-line text-ink-muted">
            <span>Total tracked SRS cards: <strong className="font-mono text-ink">{Object.keys(profile.cards).length}</strong></span>
            <button
              type="button"
              onClick={() => navigate('review')}
              className="font-semibold text-torii hover:underline cursor-pointer"
            >
              Review now →
            </button>
          </div>
        </section>
      </div>

      {/* Weak Spots Diagnostics & Exam History */}
      <div className="grid lg:grid-cols-2 gap-5">
        <section className="card-washi p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-ink inline-flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-kincha" /> Weak Spots & Leeches
            </h2>
            {leeches.length > 0 && (
              <button
                type="button"
                onClick={() => navigate('review', 'weak')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-torii hover:underline cursor-pointer"
              >
                Drill weak cards <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {leeches.length === 0 ? (
            <p className="text-sm text-ink-muted py-4">
              No struggling cards flagged yet! Cards graded “Again” repeatedly will appear here for targeted practice.
            </p>
          ) : (
            <div className="space-y-2">
              {leeches.slice(0, 6).map((c) => (
                <div key={c.id} className="p-3 rounded-xl bg-surface-2 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-bold text-ink jp-text truncate">{c.front}</p>
                    <p className="text-xs text-ink-muted truncate">{c.back}</p>
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-torii/15 text-torii shrink-0">
                    {c.lapses} lapse{c.lapses === 1 ? '' : 's'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card-washi p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-ink inline-flex items-center gap-2">
              <Award className="w-5 h-5 text-matcha" /> Mock Exam History
            </h2>
            {profile.examHistory.length > 0 && (
              <span className="text-xs font-mono text-ink-soft">Avg: <strong className="text-ink">{analytics.examAvg}%</strong></span>
            )}
          </div>
          {profile.examHistory.length === 0 ? (
            <div className="py-4 space-y-3">
              <p className="text-sm text-ink-muted">No mock exams completed yet. Test your N5–N1 readiness to unlock detailed diagnostics.</p>
              <button
                type="button"
                onClick={() => navigate('exam')}
                className="px-4 py-2 rounded-xl bg-torii text-white text-xs font-semibold cursor-pointer"
              >
                Take a Mock Exam
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {profile.examHistory.slice(0, 6).map((e) => (
                <div key={e.id} className="p-3 rounded-xl bg-surface-2 flex items-center justify-between text-xs font-mono">
                  <span className="px-2 py-0.5 rounded font-bold text-white" style={{ backgroundColor: LEVEL_BLUEPRINTS[e.level].color }}>
                    {e.level}
                  </span>
                  <span className="text-ink-muted">{e.date.slice(0, 10)}</span>
                  <span className="text-ink">{e.correct}/{e.total}</span>
                  <span className={`font-bold ${e.score >= 70 ? 'text-matcha' : 'text-torii'}`}>{e.score}%</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Hanko Milestone Stamps */}
      <section className="card-washi p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-ink">Hanko Milestone Stamps (達成印)</h2>
            <p className="text-xs text-ink-muted">Earn traditional red seal stamps as your mastery grows.</p>
          </div>
          <span className="text-xs font-mono font-bold text-torii">{unlockedCount} / {MILESTONES.length}</span>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {MILESTONES.map((m) => {
            const unlockedAt = profile.unlockedMilestones[m.id];
            return (
              <div
                key={m.id}
                className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all ${
                  unlockedAt ? 'border-torii/35 bg-torii/5' : 'border-line bg-surface-2/40 opacity-60'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                    unlockedAt ? 'hanko-seal bg-surface' : 'border-2 border-dashed border-line text-ink-soft jp-serif'
                  }`}
                >
                  {m.stamp}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-ink truncate">{m.title}</p>
                  <p className="text-[11px] text-ink-soft leading-snug">{m.description}</p>
                  {unlockedAt && <p className="text-[10px] font-mono text-matcha mt-0.5">{unlockedAt.slice(0, 10)}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
