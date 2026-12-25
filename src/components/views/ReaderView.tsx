import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Layers, Pause, Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEVEL_BLUEPRINTS } from '../../data';
import type { JLPTLevel } from '../../types/curriculum';
import { JLPT_ORDER } from '../../utils/progress';
import { speakJapanese, stopSpeaking } from '../../utils/audio';
import { AudioButton } from '../common/AudioButton';

export function ReaderView() {
  const { profile, routeParam, levels, ensureLevelLoaded, enqueueCard, completeReading } = useApp();
  const initialLevel = (() => {
    const part = routeParam?.split(':')[0];
    return JLPT_ORDER.includes(part as JLPTLevel) ? (part as JLPTLevel) : profile.currentLevel;
  })();

  const [level, setLevel] = useState<JLPTLevel>(initialLevel);
  const [selectedId, setSelectedId] = useState<string | null>(routeParam?.split(':')[1] || null);
  const [activeSentence, setActiveSentence] = useState<number | null>(null);
  const [playingAll, setPlayingAll] = useState(false);
  const [activeReadMode, setActiveReadMode] = useState(false);
  const [revealedSentences, setRevealedSentences] = useState<Record<number, boolean>>({});
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checkedQuiz, setCheckedQuiz] = useState(false);

  useEffect(() => {
    void ensureLevelLoaded(level);
  }, [level, ensureLevelLoaded]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const pack = levels[level];
  const passages = pack?.readings ?? [];
  const active = passages.find((p) => p.id === selectedId) || passages[0];

  const handleSelectPassage = (id: string) => {
    stopSpeaking();
    setPlayingAll(false);
    setSelectedId(id);
    setActiveSentence(null);
    setRevealedSentences({});
    setAnswers({});
    setCheckedQuiz(false);
  };

  const handleReadAlong = () => {
    if (!active) return;
    if (playingAll) {
      stopSpeaking();
      setPlayingAll(false);
      setActiveSentence(null);
      return;
    }
    setPlayingAll(true);
    let idx = 0;
    const playNext = () => {
      if (idx >= active.sentences.length) {
        setPlayingAll(false);
        setActiveSentence(null);
        return;
      }
      setActiveSentence(idx);
      const text = active.sentences[idx].jp;
      idx += 1;
      speakJapanese(text, {
        rate: 0.85,
        onEnd: () => {
          window.setTimeout(playNext, 300);
        },
        onError: () => {
          setPlayingAll(false);
          setActiveSentence(null);
        },
      });
    };
    playNext();
  };

  const handleCheckQuiz = () => {
    if (!active) return;
    const correct = active.questions.filter((q, i) => answers[i] === q.answerIndex).length;
    const pct = Math.round((correct / Math.max(1, active.questions.length)) * 100);
    setCheckedQuiz(true);
    completeReading(active.id, pct);
  };

  return (
    <div className="space-y-6 animate-page">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-ume uppercase tracking-wider">Graded Immersion Stories</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">Immersion Reader (読解)</h1>
          <p className="text-sm text-ink-muted mt-1">
            Listen sentence-by-sentence with highlighted read-along, inspect key vocabulary, and test comprehension.
          </p>
        </div>

        <div className="flex flex-nowrap overflow-x-auto max-w-full gap-1 bg-surface-2 p-1 rounded-xl border border-line self-start shrink-0">
          {JLPT_ORDER.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => { setLevel(l); handleSelectPassage(''); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                level === l ? 'bg-surface shadow-sm' : 'text-ink-muted hover:text-ink'
              }`}
              style={level === l ? { color: LEVEL_BLUEPRINTS[l].color } : undefined}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Passage Selector Tabs */}
      <div className="grid sm:grid-cols-3 gap-3">
        {passages.map((p) => {
          const done = Boolean(profile.completedReadings[p.id]);
          const isCur = active?.id === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPassage(p.id)}
              className={`card-washi p-4 text-left transition-all cursor-pointer ${
                isCur ? 'border-torii ring-1 ring-torii/30' : 'hover:bg-surface-2/60'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-ink-soft mb-1">
                <span>{p.topic} · ~{p.estimatedMinutes}m</span>
                {done && <CheckCircle2 className="w-4 h-4 text-matcha" />}
              </div>
              <p className="text-base font-bold text-ink jp-serif">{p.title}</p>
              <p className="text-xs text-ink-muted mt-0.5">{p.titleEn}</p>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Reading Passage Column */}
          <div className="lg:col-span-8 card-washi p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
              <div>
                <span
                  className="text-[10px] font-mono font-bold px-2 py-0.5 rounded text-white"
                  style={{ backgroundColor: LEVEL_BLUEPRINTS[active.level].color }}
                >
                  JLPT {active.level}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-ink jp-serif mt-2">{active.title}</h2>
                {profile.prefs.showFurigana && (
                  <p className="text-xs text-torii jp-text mt-0.5">{active.titleReading}</p>
                )}
                {profile.prefs.showEnglish && (
                  <p className="text-sm text-ink-muted mt-0.5">{active.titleEn}</p>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => { setActiveReadMode((m) => !m); setRevealedSentences({}); }}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                    activeReadMode ? 'border-aizome bg-aizome/10 text-aizome' : 'border-line bg-surface hover:bg-surface-2 text-ink-muted'
                  }`}
                >
                  {activeReadMode ? 'Hints Hidden (Tap to Reveal)' : 'Active Read Mode'}
                </button>
                <button
                  type="button"
                  onClick={handleReadAlong}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                    playingAll ? 'bg-ink text-washi' : 'bg-torii hover:bg-torii-hover text-white'
                  }`}
                >
                  {playingAll ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  {playingAll ? 'Stop Read-Along' : 'Read Along'}
                </button>
              </div>
            </div>

            {/* Sentences */}
            <div className="space-y-4">
              {active.sentences.map((s, idx) => {
                const focused = activeSentence === idx;
                const hintsVisible = !activeReadMode || Boolean(revealedSentences[idx]);
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setActiveSentence(idx);
                      if (activeReadMode) {
                        setRevealedSentences((prev) => ({ ...prev, [idx]: !prev[idx] }));
                      }
                      speakJapanese(s.jp, { rate: 0.85 });
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      focused
                        ? 'border-torii bg-torii/8 shadow-sm'
                        : 'border-transparent hover:border-line hover:bg-surface-2/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 flex-1">
                        <p className="text-lg sm:text-xl leading-loose jp-text text-ink font-medium">{s.jp}</p>
                        {hintsVisible ? (
                          <>
                            {profile.prefs.showFurigana && (
                              <p className="text-xs text-torii jp-text">{s.reading}</p>
                            )}
                            {profile.prefs.showRomaji && (
                              <p className="text-xs italic text-ink-soft">{s.romaji}</p>
                            )}
                            {profile.prefs.showEnglish && (
                              <p className="text-sm text-ink-muted pt-1">{s.en}</p>
                            )}
                          </>
                        ) : (
                          <p className="text-xs text-aizome/80 italic pt-0.5">Tap sentence to hear & reveal reading/translation</p>
                        )}
                      </div>
                      <AudioButton text={s.jp} compact />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Comprehension Questions */}
            <div className="pt-5 border-t border-line space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-ink-soft inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-torii" /> Comprehension Check
              </h3>

              {active.questions.map((q, qi) => (
                <div key={qi} className="p-4 rounded-2xl bg-surface-2/70 space-y-3">
                  <p className="font-bold text-sm text-ink jp-text">{qi + 1}. {q.prompt}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => {
                      const picked = answers[qi] === oi;
                      const isRight = oi === q.answerIndex;
                      let cls = 'border-line bg-surface hover:bg-surface-2 text-ink';
                      if (checkedQuiz) {
                        if (isRight) cls = 'border-matcha bg-matcha/15 text-matcha font-bold';
                        else if (picked) cls = 'border-torii bg-torii/15 text-torii';
                      } else if (picked) {
                        cls = 'border-aizome bg-aizome/10 text-aizome font-semibold';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={checkedQuiz}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                          className={`p-3 rounded-xl border text-left text-sm jp-text cursor-pointer transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {checkedQuiz && (
                    <p className="text-xs text-ink-muted pt-1">{q.explanation}</p>
                  )}
                </div>
              ))}

              {!checkedQuiz ? (
                <button
                  type="button"
                  disabled={Object.keys(answers).length < active.questions.length}
                  onClick={handleCheckQuiz}
                  className="px-5 py-2.5 rounded-xl bg-matcha hover:bg-matcha/90 disabled:opacity-45 text-white text-sm font-semibold cursor-pointer"
                >
                  Check Answers & Log Reading (+25 XP)
                </button>
              ) : (
                <p className="text-sm font-semibold text-matcha inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Reading logged to your progress tracker!
                </p>
              )}
            </div>
          </div>

          {/* Vocabulary Glossary Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 card-washi p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-soft">Key Vocabulary in Passage</h3>
            <div className="space-y-2.5">
              {active.glossary.map((g) => (
                <div key={g.word} className="p-3 rounded-xl bg-surface-2 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-ink jp-text">{g.word}</p>
                    <p className="text-xs text-torii jp-text">{g.reading} · <span className="text-ink-soft italic">{g.romaji}</span></p>
                    <p className="text-xs text-ink-muted mt-0.5">{g.meaning} <span className="opacity-65">({g.pos})</span></p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <AudioButton text={g.word} compact />
                    <button
                      type="button"
                      title="Add to SRS deck"
                      onClick={() =>
                        enqueueCard({
                          itemId: `gloss-${active.id}-${g.word}`,
                          category: 'vocab',
                          level: active.level,
                          front: g.word,
                          reading: g.reading,
                          back: g.meaning,
                        })
                      }
                      className="h-8 w-8 rounded-lg border border-line bg-surface hover:bg-torii/10 text-ink-muted hover:text-torii flex items-center justify-center cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
