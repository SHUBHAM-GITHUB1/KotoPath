import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, CheckCircle2, Sparkles, Trophy, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SENTENCE_CHALLENGES } from '../../data/interactive';
import type { KanjiItem, VocabItem } from '../../types/curriculum';
import { speakJapanese } from '../../utils/audio';
import { AudioButton } from '../common/AudioButton';
import { PitchAccentGraph } from '../common/PitchAccentGraph';

type LessonStep =
  | { kind: 'learn-kanji'; item: KanjiItem }
  | { kind: 'learn-vocab'; item: VocabItem }
  | { kind: 'quiz-vocab'; item: VocabItem; options: string[]; answerIdx: number }
  | { kind: 'build-sentence'; challenge: (typeof SENTENCE_CHALLENGES)[number] };

export function SmartLessonModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { profile, levels, ensureLevelLoaded, enqueueCard, recordStudyMinutes, navigate } = useApp();
  const [stepIdx, setStepIdx] = useState(0);
  const [quizPick, setQuizPick] = useState<number | null>(null);
  const [placed, setPlaced] = useState<string[]>([]);
  const [sentChecked, setSentChecked] = useState<'idle' | 'ok' | 'bad'>('idle');
  const [correctCount, setCorrectCount] = useState(0);
  const [totalChecks, setTotalChecks] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (open) {
      void ensureLevelLoaded(profile.currentLevel);
      setStepIdx(0);
      setQuizPick(null);
      setPlaced([]);
      setSentChecked('idle');
      setCorrectCount(0);
      setTotalChecks(0);
      setFinished(false);
    }
  }, [open, profile.currentLevel, ensureLevelLoaded]);

  const steps = useMemo<LessonStep[]>(() => {
    const pack = levels[profile.currentLevel];
    if (!pack) return [];

    // Prefer unseen items first so every lesson teaches something genuinely new!
    const unseenKanji = pack.kanji.filter((k) => !profile.masteredManually[`kanji:${k.id}`]);
    const kanji = unseenKanji[0] || pack.kanji[0];

    const unseenVocab = pack.vocab.filter((v) => !profile.masteredManually[`vocab:${v.id}`]);
    const v1 = unseenVocab[0] || pack.vocab[0];
    const v2 = unseenVocab[1] || pack.vocab[1];

    const distractors = pack.vocab
      .filter((v) => v.id !== v1.id)
      .slice(0, 3)
      .map((v) => v.meaning);
    const quizOpts = [v1.meaning, ...distractors].sort((a, b) => a.localeCompare(b));

    const ch =
      SENTENCE_CHALLENGES.find((c) => c.level === profile.currentLevel) || SENTENCE_CHALLENGES[0];

    return [
      { kind: 'learn-kanji', item: kanji },
      { kind: 'learn-vocab', item: v1 },
      { kind: 'quiz-vocab', item: v1, options: quizOpts, answerIdx: quizOpts.indexOf(v1.meaning) },
      { kind: 'learn-vocab', item: v2 },
      { kind: 'build-sentence', challenge: ch },
    ];
  }, [levels, profile.currentLevel, open]);

  if (!open || steps.length === 0) return null;

  const cur = steps[stepIdx];
  const progressPct = finished ? 100 : Math.round(((stepIdx + 1) / steps.length) * 100);

  const advance = () => {
    setQuizPick(null);
    setPlaced([]);
    setSentChecked('idle');
    if (stepIdx + 1 < steps.length) {
      setStepIdx((i) => i + 1);
    } else {
      // Queue learned items into SRS automatically!
      steps.forEach((st) => {
        if (st.kind === 'learn-kanji') {
          enqueueCard(
            {
              itemId: st.item.id,
              category: 'kanji',
              level: st.item.level,
              front: st.item.char,
              reading: `On: ${st.item.onyomi.join('・') || '—'} · Kun: ${st.item.kunyomi.join('・') || '—'}`,
              back: st.item.meanings.join(', '),
              subText: st.item.mnemonic,
            },
            true
          );
        } else if (st.kind === 'learn-vocab') {
          enqueueCard(
            {
              itemId: st.item.id,
              category: 'vocab',
              level: st.item.level,
              front: st.item.word,
              reading: `${st.item.reading} · ${st.item.romaji}`,
              back: st.item.meaning,
              subText: st.item.example.jp,
            },
            true
          );
        }
      });
      recordStudyMinutes(4, 35);
      setFinished(true);
    }
  };

  const canProceed =
    cur.kind === 'learn-kanji' ||
    cur.kind === 'learn-vocab' ||
    (cur.kind === 'quiz-vocab' && quizPick !== null) ||
    (cur.kind === 'build-sentence' && sentChecked === 'ok');

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="5-Minute Guided Smart Lesson"
        className="w-full max-w-xl bg-surface border border-line rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-page"
      >
        {/* Top bar */}
        <div className="px-6 py-4 border-b border-line flex items-center justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-ink-soft mb-1.5">
              <span className="text-torii uppercase">5-Min Smart Lesson · {profile.currentLevel}</span>
              <span>{finished ? 'Complete' : `${stepIdx + 1} / ${steps.length}`}</span>
            </div>
            <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
              <div className="h-full bg-torii transition-all duration-300" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lesson"
            className="p-2 rounded-xl hover:bg-surface-2 text-ink-soft cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {finished ? (
            <div className="text-center space-y-5 py-4 animate-page">
              <span className="w-16 h-16 rounded-2xl bg-matcha/15 text-matcha inline-flex items-center justify-center">
                <Trophy className="w-8 h-8" />
              </span>
              <div className="space-y-1">
                <h2 className="text-2xl font-extrabold text-ink">Lesson Complete! お疲れ様です</h2>
                <p className="text-sm text-ink-muted">
                  +35 XP & +4 min logged · {correctCount}/{Math.max(1, totalChecks)} checks nailed on first try.
                  All new items were automatically added to your SRS deck!
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => { onClose(); navigate('review'); }}
                  className="px-5 py-2.5 rounded-xl bg-torii text-white text-sm font-semibold cursor-pointer"
                >
                  Review SRS Queue
                </button>
                <button
                  type="button"
                  onClick={() => { onClose(); navigate('grammar', 'builder'); }}
                  className="px-4 py-2.5 rounded-xl border border-line bg-surface hover:bg-surface-2 text-sm font-semibold text-ink cursor-pointer"
                >
                  More Sentence Puzzles
                </button>
              </div>
            </div>
          ) : cur.kind === 'learn-kanji' ? (
            <div className="space-y-5 text-center animate-page">
              <span className="text-[11px] font-mono font-bold uppercase text-matcha">Step 1 · Visual Kanji</span>
              <p className="text-7xl jp-serif font-bold text-ink">{cur.item.char}</p>
              <div>
                <h3 className="text-2xl font-bold text-ink capitalize">{cur.item.meanings.join(', ')}</h3>
                <p className="text-xs text-torii mt-1 jp-text">
                  On (compounds): {cur.item.onyomi.join('・') || '—'} · Kun (standalone): {cur.item.kunyomi.join('・') || '—'}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-surface-2 text-left text-sm space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-torii inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Remember it visually
                </p>
                <p className="text-ink leading-relaxed">{cur.item.mnemonic}</p>
              </div>
              <div className="flex items-center justify-center gap-2">
                <AudioButton text={cur.item.compounds[0]?.word || cur.item.char} label={`Hear ${cur.item.compounds[0]?.word || cur.item.char}`} />
              </div>
            </div>
          ) : cur.kind === 'learn-vocab' ? (
            <div className="space-y-5 text-center animate-page">
              <span className="text-[11px] font-mono font-bold uppercase text-aizome">Learn New Word</span>
              <div>
                <p className="text-5xl jp-serif font-bold text-ink">{cur.item.word}</p>
                <p className="text-sm text-torii jp-text mt-1">{cur.item.reading} · <span className="text-ink-soft italic">{cur.item.romaji}</span></p>
                <p className="text-xl font-bold text-ink mt-2">{cur.item.meaning}</p>
              </div>
              <div className="flex justify-center">
                <div className="p-3 rounded-xl bg-surface-2 inline-block">
                  <PitchAccentGraph reading={cur.item.reading} pitch={cur.item.pitch} />
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-line bg-surface-2/50 text-left flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-sm text-ink jp-text">{cur.item.example.jp}</p>
                  <p className="text-xs text-ink-muted mt-0.5">{cur.item.example.en}</p>
                </div>
                <AudioButton text={cur.item.example.jp} compact />
              </div>
              <div className="flex justify-center gap-2">
                <AudioButton text={cur.item.word} />
                <AudioButton text={cur.item.word} rate={0.65} label="0.65×" />
              </div>
            </div>
          ) : cur.kind === 'quiz-vocab' ? (
            <div className="space-y-5 text-center animate-page">
              <span className="text-[11px] font-mono font-bold uppercase text-kincha">Quick Recall Check</span>
              <div>
                <p className="text-sm text-ink-muted">What does this word mean?</p>
                <p className="text-5xl jp-serif font-bold text-ink mt-2">{cur.item.word}</p>
                <div className="flex justify-center pt-2">
                  <AudioButton text={cur.item.word} compact />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {cur.options.map((opt, idx) => {
                  const ok = idx === cur.answerIdx;
                  const picked = quizPick === idx;
                  let cls = 'border-line bg-surface hover:bg-surface-2 text-ink';
                  if (quizPick !== null) {
                    if (ok) cls = 'border-matcha bg-matcha/15 text-matcha font-bold';
                    else if (picked) cls = 'border-torii bg-torii/15 text-torii';
                    else cls = 'border-line opacity-55';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={quizPick !== null}
                      onClick={() => {
                        setQuizPick(idx);
                        setTotalChecks((t) => t + 1);
                        if (ok) setCorrectCount((c) => c + 1);
                        speakJapanese(cur.item.word);
                      }}
                      className={`p-3.5 rounded-xl border text-sm font-medium cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-4 animate-page">
              <span className="text-[11px] font-mono font-bold uppercase text-matcha block text-center">Final Boss · Build the Sentence</span>
              <p className="text-lg font-bold text-ink text-center">“{cur.challenge.promptEn}”</p>
              <div className={`min-h-[64px] p-3 rounded-2xl border-2 border-dashed flex flex-wrap items-center gap-2 ${
                sentChecked === 'ok' ? 'border-matcha bg-matcha/8' : sentChecked === 'bad' ? 'border-torii bg-torii/8' : 'border-line'
              }`}>
                {placed.length === 0 ? (
                  <span className="text-xs text-ink-soft mx-auto">Tap blocks below in Japanese order</span>
                ) : (
                  placed.map((id) => {
                    const b = cur.challenge.blocks.find((x) => x.id === id) || cur.challenge.distractors?.find((x) => x.id === id);
                    if (!b) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          if (sentChecked === 'ok') return;
                          setPlaced((p) => p.filter((x) => x !== id));
                          setSentChecked('idle');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-torii/10 border border-torii/40 text-torii font-bold text-sm jp-text cursor-pointer"
                      >
                        {b.text}
                      </button>
                    );
                  })
                )}
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {[...cur.challenge.blocks, ...(cur.challenge.distractors ?? [])]
                  .sort((a, b) => a.text.localeCompare(b.text))
                  .filter((b) => !placed.includes(b.id))
                  .map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => { setPlaced((p) => [...p, b.id]); setSentChecked('idle'); }}
                      className="px-3.5 py-2 rounded-xl border border-line bg-surface hover:border-torii text-sm font-bold jp-text text-ink cursor-pointer"
                    >
                      {b.text}
                      <span className="block text-[10px] font-normal text-ink-soft">{b.gloss}</span>
                    </button>
                  ))}
              </div>
              {sentChecked === 'ok' && (
                <p className="text-xs text-matcha font-semibold text-center inline-flex items-center justify-center gap-1 w-full">
                  <CheckCircle2 className="w-4 h-4" /> {cur.challenge.grammarNote}
                </p>
              )}
              {sentChecked === 'bad' && (
                <p className="text-xs text-torii text-center">{cur.challenge.hint}</p>
              )}
              {sentChecked !== 'ok' && placed.length > 0 && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      const target = cur.challenge.blocks.map((b) => b.id);
                      const ok = placed.length === target.length && placed.every((id, i) => id === target[i]);
                      setSentChecked(ok ? 'ok' : 'bad');
                      setTotalChecks((t) => t + 1);
                      if (ok) {
                        setCorrectCount((c) => c + 1);
                        speakJapanese(cur.challenge.targetJp);
                      }
                    }}
                    className="px-5 py-2 rounded-xl bg-aizome text-white text-xs font-bold cursor-pointer"
                  >
                    Check Sentence
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {!finished && (
          <div className="px-6 py-4 border-t border-line flex items-center justify-between">
            <span className="text-xs text-ink-soft">
              {cur.kind.startsWith('learn') ? 'Read & listen, then continue' : canProceed ? 'Ready!' : 'Complete the check above'}
            </span>
            <button
              type="button"
              disabled={!canProceed}
              onClick={advance}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-torii hover:bg-torii-hover disabled:opacity-40 text-white text-sm font-semibold cursor-pointer"
            >
              {stepIdx + 1 === steps.length ? 'Finish Lesson' : 'Continue'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
