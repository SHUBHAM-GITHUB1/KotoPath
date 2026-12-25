import { useEffect, useState } from 'react';
import { Award, Clock, GraduationCap, Headphones, Layers, Play, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEVEL_BLUEPRINTS } from '../../data';
import type { ExamAttempt, ExamQuestion, ExamSection, JLPTLevel } from '../../types/curriculum';
import { JLPT_ORDER } from '../../utils/progress';
import { AudioButton } from '../common/AudioButton';
import { ReadinessRing } from '../common/Charts';

type ExamPhase = 'setup' | 'running' | 'result';

export function ExamView() {
  const { profile, routeParam, levels, ensureLevelLoaded, recordExamAttempt, enqueueCard, pushToast } = useApp();
  const initialLevel = JLPT_ORDER.includes(routeParam as JLPTLevel) ? (routeParam as JLPTLevel) : profile.currentLevel;
  const [level, setLevel] = useState<JLPTLevel>(initialLevel);
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [latestAttempt, setLatestAttempt] = useState<ExamAttempt | null>(null);

  useEffect(() => {
    void ensureLevelLoaded(level);
  }, [level, ensureLevelLoaded]);

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const pack = levels[level];
  const bp = LEVEL_BLUEPRINTS[level];

  const startExam = () => {
    if (!pack) return;
    setQuestions(pack.examQuestions);
    setQIdx(0);
    setAnswers({});
    setElapsedSec(0);
    setLatestAttempt(null);
    setPhase('running');
  };

  const finishExam = () => {
    const sections: ExamSection[] = ['kanji', 'vocab', 'grammar', 'reading', 'listening'];
    const bySection = Object.fromEntries(
      sections.map((s) => [s, { correct: 0, total: 0 }])
    ) as Record<ExamSection, { correct: number; total: number }>;

    let correct = 0;
    const weakQuestionIds: string[] = [];

    for (const q of questions) {
      bySection[q.section].total += 1;
      if (answers[q.id] === q.answerIndex) {
        correct += 1;
        bySection[q.section].correct += 1;
      } else {
        weakQuestionIds.push(q.id);
      }
    }

    const score = Math.round((correct / Math.max(1, questions.length)) * 100);
    const attempt: ExamAttempt = {
      id: `exam_${Date.now()}`,
      level,
      date: new Date().toISOString(),
      score,
      correct,
      total: questions.length,
      durationSec: elapsedSec,
      bySection,
      weakQuestionIds,
    };
    setLatestAttempt(attempt);
    recordExamAttempt(attempt);
    setPhase('result');
  };

  const addMissedToSRS = () => {
    if (!latestAttempt) return;
    let added = 0;
    questions
      .filter((q) => latestAttempt.weakQuestionIds.includes(q.id))
      .forEach((q) => {
        enqueueCard(
          {
            itemId: `exam-${q.id}`,
            category: q.section === 'kanji' ? 'kanji' : q.section === 'grammar' ? 'grammar' : 'vocab',
            level: q.level,
            front: q.audioText ? `Audio: ${q.prompt}` : q.prompt,
            back: q.options[q.answerIndex],
            subText: q.explanation,
          },
          true
        );
        added += 1;
      });
    pushToast(`Added ${added} missed question${added === 1 ? '' : 's'} to your SRS deck!`, 'success');
  };

  const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
  const secs = String(elapsedSec % 60).padStart(2, '0');
  const curQ = questions[qIdx];

  return (
    <div className="space-y-6 animate-page max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-torii uppercase tracking-wider">JLPT Readiness Diagnostic</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">Mock Exams (模擬試験)</h1>
          <p className="text-sm text-ink-muted mt-1">
            Practice kanji, vocabulary, grammar, reading comprehension, and spoken listening in one timed diagnostic.
          </p>
        </div>

        {phase === 'setup' && (
          <div className="flex flex-nowrap overflow-x-auto max-w-full gap-1 bg-surface-2 p-1 rounded-xl border border-line self-start shrink-0">
            {JLPT_ORDER.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLevel(l)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                  level === l ? 'bg-surface shadow-sm' : 'text-ink-muted'
                }`}
                style={level === l ? { color: LEVEL_BLUEPRINTS[l].color } : undefined}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </div>

      {phase === 'setup' && (
        <div className="card-washi p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span
                className="w-16 h-16 rounded-2xl text-white flex items-center justify-center font-mono font-bold text-xl"
                style={{ backgroundColor: bp.color }}
              >
                {level}
              </span>
              <div>
                <h2 className="text-xl font-bold text-ink">JLPT {level} Diagnostic Mock</h2>
                <p className="text-sm text-ink-muted">{pack?.examQuestions.length ?? bp.coreModules.examQuestions} mixed questions · All 5 skills tested</p>
              </div>
            </div>
            <button
              type="button"
              disabled={!pack}
              onClick={startExam}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-bold shadow-sm cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: bp.color }}
            >
              <Play className="w-4 h-4 fill-current" /> Start {level} Exam
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center text-xs">
            {(['kanji', 'vocab', 'grammar', 'reading', 'listening'] as ExamSection[]).map((sec) => (
              <div key={sec} className="p-3 rounded-xl bg-surface-2">
                <p className="font-bold capitalize text-ink">{sec}</p>
                <p className="font-mono text-ink-soft mt-0.5">
                  {pack?.examQuestions.filter((q) => q.section === sec).length ?? 0} Qs
                </p>
              </div>
            ))}
          </div>

          {profile.examHistory.filter((e) => e.level === level).length > 0 && (
            <div className="pt-4 border-t border-line space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Recent {level} Attempts</p>
              {profile.examHistory.filter((e) => e.level === level).slice(0, 3).map((h) => (
                <div key={h.id} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-surface-2/70 font-mono">
                  <span>{h.date.slice(0, 10)}</span>
                  <span>{h.correct}/{h.total} correct</span>
                  <span className={h.score >= 70 ? 'text-matcha font-bold' : 'text-torii font-bold'}>{h.score}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {phase === 'running' && curQ && (
        <div className="card-washi p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="px-2.5 py-1 rounded-lg bg-surface-2 font-bold text-ink uppercase">
              {curQ.section} · Q{qIdx + 1}/{questions.length}
            </span>
            <span className="inline-flex items-center gap-1 text-ink-muted">
              <Clock className="w-3.5 h-3.5" /> {mins}:{secs}
            </span>
          </div>

          <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
            <div
              className="h-full transition-all duration-300"
              style={{ width: `${((qIdx + 1) / questions.length) * 100}%`, backgroundColor: bp.color }}
            />
          </div>

          {curQ.passage && (
            <div className="p-4 rounded-2xl bg-surface-2 border border-line text-base jp-text leading-loose text-ink">
              {curQ.passage}
            </div>
          )}

          {curQ.audioText && (
            <div className="p-4 rounded-2xl bg-aizome/8 border border-aizome/25 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-aizome inline-flex items-center gap-1.5">
                <Headphones className="w-4 h-4" /> Listening Prompt (play as needed)
              </span>
              <div className="flex gap-2">
                <AudioButton text={curQ.audioText} label="Play Audio" />
                <AudioButton text={curQ.audioText} rate={0.68} label="0.68× Slow" />
              </div>
            </div>
          )}

          <h2 className="text-lg sm:text-xl font-bold text-ink jp-text leading-relaxed">{curQ.prompt}</h2>

          <div className="grid gap-2.5">
            {curQ.options.map((opt, oi) => {
              const selected = answers[curQ.id] === oi;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [curQ.id]: oi }))}
                  className={`p-3.5 rounded-xl border text-left text-sm sm:text-base jp-text transition-colors cursor-pointer flex items-center gap-3 ${
                    selected ? 'border-torii bg-torii/10 text-ink font-semibold' : 'border-line bg-surface hover:bg-surface-2 text-ink'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full text-xs font-mono font-bold flex items-center justify-center border shrink-0 ${
                    selected ? 'border-torii bg-torii text-white' : 'border-line text-ink-soft'
                  }`}>
                    {oi + 1}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-line">
            <button
              type="button"
              disabled={qIdx === 0}
              onClick={() => setQIdx((i) => i - 1)}
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-line disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            {qIdx + 1 < questions.length ? (
              <button
                type="button"
                onClick={() => setQIdx((i) => i + 1)}
                className="px-5 py-2.5 rounded-xl bg-torii hover:bg-torii-hover text-white text-xs font-semibold cursor-pointer"
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={finishExam}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-matcha hover:bg-matcha/90 text-white text-xs font-bold cursor-pointer"
              >
                <GraduationCap className="w-4 h-4" /> Submit Exam
              </button>
            )}
          </div>
        </div>
      )}

      {phase === 'result' && latestAttempt && (
        <div className="space-y-5 animate-page">
          <div className="card-washi p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <ReadinessRing
              percent={latestAttempt.score}
              size={128}
              stroke={10}
              color={latestAttempt.score >= 70 ? '#2E6F5E' : '#C84B31'}
              label={`${latestAttempt.score}%`}
              sublabel={latestAttempt.score >= 70 ? 'PASS' : 'REVIEW'}
            />
            <div className="space-y-2 flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-surface-2 text-ink">
                <Award className="w-3.5 h-3.5 text-torii" /> JLPT {latestAttempt.level} Result
              </div>
              <h2 className="text-2xl font-extrabold text-ink">
                {latestAttempt.correct} out of {latestAttempt.total} correct
              </h2>
              <p className="text-sm text-ink-muted">
                Completed in {Math.max(1, Math.round(latestAttempt.durationSec / 60))} minute(s).
                {latestAttempt.score >= 70 ? ' Solid readiness on this tier!' : ' Target the lower-scoring sections below and add missed cards to SRS.'}
              </p>
              <div className="flex flex-wrap gap-2 pt-2 justify-center sm:justify-start">
                {latestAttempt.weakQuestionIds.length > 0 && (
                  <button
                    type="button"
                    onClick={addMissedToSRS}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-torii text-white text-xs font-semibold cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" /> Add {latestAttempt.weakQuestionIds.length} Missed to SRS
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-line bg-surface hover:bg-surface-2 text-xs font-semibold text-ink cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Retake / Switch Level
                </button>
              </div>
            </div>
          </div>

          {/* Section Breakdown */}
          <div className="card-washi p-6 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink-soft">Breakdown by Exam Section</h3>
            <div className="grid sm:grid-cols-5 gap-3">
              {(['kanji', 'vocab', 'grammar', 'reading', 'listening'] as ExamSection[]).map((sec) => {
                const st = latestAttempt.bySection[sec];
                if (!st || st.total === 0) return null;
                const pct = Math.round((st.correct / st.total) * 100);
                return (
                  <div key={sec} className="p-3 rounded-xl bg-surface-2 text-center space-y-1">
                    <p className="text-xs font-bold capitalize text-ink">{sec}</p>
                    <p className={`text-lg font-mono font-bold ${pct >= 70 ? 'text-matcha' : 'text-torii'}`}>{pct}%</p>
                    <p className="text-[11px] font-mono text-ink-soft">{st.correct}/{st.total}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Review All Answers */}
          <div className="card-washi p-6 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink-soft">Detailed Answer Review</h3>
            {questions.map((q, idx) => {
              const ok = answers[q.id] === q.answerIndex;
              return (
                <div key={q.id} className={`p-4 rounded-xl border text-sm space-y-1 ${ok ? 'border-matcha/30 bg-matcha/5' : 'border-torii/30 bg-torii/5'}`}>
                  <p className="font-bold text-ink jp-text">
                    {idx + 1}. {q.prompt}
                  </p>
                  <p className="text-xs text-ink-muted jp-text">
                    Answer: <strong className="text-matcha">{q.options[q.answerIndex]}</strong>
                    {!ok && answers[q.id] !== undefined && <span className="ml-2 text-torii">(You chose: {q.options[answers[q.id]]})</span>}
                  </p>
                  <p className="text-xs text-ink-soft">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
