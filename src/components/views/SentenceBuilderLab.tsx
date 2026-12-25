import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RefreshCw, RotateCcw, Sparkles } from 'lucide-react';
import { SENTENCE_CHALLENGES, SOV_EXAMPLES, type SentenceBlock } from '../../data/interactive';
import type { JLPTLevel, TokenRole } from '../../types/curriculum';
import { useApp } from '../../context/AppContext';
import { speakJapanese } from '../../utils/audio';
import { AudioButton } from '../common/AudioButton';

const ROLE_CHIP: Record<TokenRole, string> = {
  topic: 'bg-torii/12 border-torii/40 text-torii',
  subject: 'bg-aizome/12 border-aizome/40 text-aizome',
  object: 'bg-matcha/12 border-matcha/40 text-matcha',
  target: 'bg-kincha/12 border-kincha/40 text-kincha',
  location: 'bg-ume/12 border-ume/40 text-ume',
  time: 'bg-surface-2 border-line text-ink-muted',
  grammar: 'bg-torii text-white border-torii',
  verb: 'bg-aizome text-white border-aizome',
  modifier: 'bg-matcha/10 border-matcha/30 text-ink',
  connector: 'bg-kincha text-white border-kincha',
};

export function SentenceBuilderLab() {
  const { profile, recordStudyMinutes, pushToast } = useApp();
  const [sovIdx, setSovIdx] = useState(0);
  const [showSov, setShowSov] = useState(false);

  const [levelFilter, setLevelFilter] = useState<'ALL' | JLPTLevel>('ALL');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const pool = useMemo(() => {
    return levelFilter === 'ALL'
      ? SENTENCE_CHALLENGES
      : SENTENCE_CHALLENGES.filter((c) => c.level === levelFilter);
  }, [levelFilter]);

  const challenge = pool[challengeIdx % pool.length] || SENTENCE_CHALLENGES[0];

  const shuffledBank = useMemo<SentenceBlock[]>(() => {
    const combined = [...challenge.blocks, ...(challenge.distractors ?? [])];
    // Stable pseudo-shuffle so clicking doesn't jump randomly
    return [...combined].sort((a, b) => {
      const ha = (a.text.charCodeAt(0) * 17 + challenge.id.charCodeAt(3) * 13) % 97;
      const hb = (b.text.charCodeAt(0) * 17 + challenge.id.charCodeAt(3) * 13) % 97;
      return ha - hb;
    });
  }, [challenge]);

  const placedBlocks = placedIds
    .map((id) => shuffledBank.find((b) => b.id === id))
    .filter(Boolean) as SentenceBlock[];

  const availableBlocks = shuffledBank.filter((b) => !placedIds.includes(b.id));

  const handleCheck = () => {
    const correctIds = challenge.blocks.map((b) => b.id);
    const isExact =
      placedIds.length === correctIds.length &&
      placedIds.every((id, i) => id === correctIds[i]);
    if (isExact) {
      setStatus('correct');
      speakJapanese(challenge.targetJp, { rate: 0.9 });
      if (!completedIds.includes(challenge.id)) {
        setCompletedIds((prev) => [...prev, challenge.id]);
        recordStudyMinutes(0.5, 15);
        pushToast('Natural Japanese order! +15 XP', 'success');
      }
    } else {
      setStatus('wrong');
    }
  };

  const resetCurrent = () => {
    setPlacedIds([]);
    setStatus('idle');
  };

  const nextChallenge = () => {
    setChallengeIdx((i) => i + 1);
    setPlacedIds([]);
    setStatus('idle');
    setShowHint(false);
  };

  const sov = SOV_EXAMPLES[sovIdx % SOV_EXAMPLES.length];

  return (
    <div className="space-y-6 animate-page">
      {/* Animated SVO -> SOV Visual Bridge */}
      <div className="card-washi p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono font-bold text-aizome uppercase tracking-wider">Core Concept · Word Order</span>
            <h2 className="text-lg font-bold text-ink">Why Japanese puts the Verb LAST (SVO → SOV)</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSov((s) => !s)}
              className="px-3.5 py-1.5 rounded-xl bg-aizome text-white text-xs font-semibold cursor-pointer"
            >
              {showSov ? 'Show English (SVO)' : 'Flip to Japanese (SOV)'}
            </button>
            <button
              type="button"
              onClick={() => setSovIdx((i) => i + 1)}
              className="p-1.5 rounded-lg border border-line bg-surface-2 hover:bg-surface text-ink-muted cursor-pointer"
              title="Next example"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 items-center text-center">
          {/* Slot 1: Subject / Topic */}
          <div className="p-3 sm:p-4 rounded-2xl border-2 border-torii/35 bg-torii/8 transition-all duration-300">
            <p className="text-[10px] font-mono font-bold uppercase text-torii">1. Topic</p>
            <p className="text-lg sm:text-2xl font-bold jp-text text-ink mt-1">
              {showSov ? `${sov.jp.subj}${sov.jp.particles[0]}` : sov.en.subj}
            </p>
          </div>

          {/* Slot 2: Verb (SVO) OR Object (SOV) */}
          <div
            className={`p-3 sm:p-4 rounded-2xl border-2 transition-all duration-300 ${
              showSov
                ? 'border-matcha/40 bg-matcha/10'
                : 'border-aizome/40 bg-aizome/10'
            }`}
          >
            <p className={`text-[10px] font-mono font-bold uppercase ${showSov ? 'text-matcha' : 'text-aizome'}`}>
              {showSov ? '2. Object' : '2. Verb'}
            </p>
            <p className="text-lg sm:text-2xl font-bold jp-text text-ink mt-1">
              {showSov ? `${sov.jp.obj}${sov.jp.particles[1]}` : sov.en.verb}
            </p>
          </div>

          {/* Slot 3: Object (SVO) OR Verb (SOV) */}
          <div
            className={`p-3 sm:p-4 rounded-2xl border-2 transition-all duration-300 ${
              showSov
                ? 'border-aizome bg-aizome text-white shadow-md'
                : 'border-matcha/40 bg-matcha/10'
            }`}
          >
            <p className={`text-[10px] font-mono font-bold uppercase ${showSov ? 'text-white/80' : 'text-matcha'}`}>
              {showSov ? '3. Verb (END!)' : '3. Object'}
            </p>
            <p className={`text-lg sm:text-2xl font-bold jp-text mt-1 ${showSov ? 'text-white' : 'text-ink'}`}>
              {showSov ? sov.jp.verb : sov.en.obj}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="inline-flex flex-wrap items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-torii shrink-0" />
            <span>
              Particles <span className="whitespace-nowrap">(<strong className="jp-text text-torii">は</strong>, <strong className="jp-text text-matcha">を</strong>)</span> act as sticky role labels so Japanese stays crystal clear!
            </span>
          </span>
          {showSov && <AudioButton text={`${sov.jp.subj}${sov.jp.particles[0]}${sov.jp.obj}${sov.jp.particles[1]}${sov.jp.verb}`} compact />}
        </div>
      </div>

      {/* Interactive Block-Assembly Challenge */}
      <div className="card-washi p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono font-bold text-torii uppercase tracking-wider">
              Hands-On Builder · {completedIds.length}/{SENTENCE_CHALLENGES.length} cleared
            </span>
            <h2 className="text-xl font-bold text-ink mt-0.5">Assemble the Japanese Sentence</h2>
          </div>
          <div className="flex flex-wrap gap-1 bg-surface-2 p-1 rounded-xl border border-line text-xs">
            {(['ALL', 'N5', 'N4', 'N3', 'N2', 'N1'] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => { setLevelFilter(lv); setChallengeIdx(0); setPlacedIds([]); setStatus('idle'); setShowHint(false); }}
                className={`px-2.5 py-1 rounded-lg font-mono font-bold cursor-pointer ${
                  levelFilter === lv ? 'bg-surface text-torii shadow-sm' : 'text-ink-soft'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-surface-2 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-torii/10 text-torii">{challenge.level}</span>
            <p className="text-lg sm:text-xl font-bold text-ink mt-1.5">“{challenge.promptEn}”</p>
            {showHint && <p className="text-xs text-aizome mt-1">{challenge.hint}</p>}
          </div>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="px-3 py-1.5 rounded-lg border border-line bg-surface text-xs font-semibold text-ink-muted hover:text-ink cursor-pointer"
          >
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
        </div>

        {/* Drop Zone */}
        <div className={`min-h-[76px] p-3.5 rounded-2xl border-2 border-dashed flex flex-wrap items-center gap-2 transition-colors ${
          status === 'correct'
            ? 'border-matcha bg-matcha/8'
            : status === 'wrong'
              ? 'border-torii bg-torii/8'
              : 'border-line bg-surface'
        }`}>
          {placedBlocks.length === 0 ? (
            <span className="text-xs text-ink-soft mx-auto">Tap color-coded blocks below in natural Japanese order…</span>
          ) : (
            placedBlocks.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  if (status === 'correct') return;
                  setPlacedIds((prev) => prev.filter((x) => x !== b.id));
                  setStatus('idle');
                }}
                className={`px-3.5 py-2 rounded-xl border text-center cursor-pointer transition-transform hover:scale-95 ${ROLE_CHIP[b.role]}`}
              >
                <p className="text-base font-bold jp-text leading-tight">{b.text}</p>
                {profile.prefs.showFurigana && <p className="text-[10px] opacity-85 jp-text">{b.reading}</p>}
              </button>
            ))
          )}
        </div>

        {/* Word Bank */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          {availableBlocks.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setPlacedIds((prev) => [...prev, b.id]);
                setStatus('idle');
              }}
              className="px-4 py-2.5 rounded-xl border border-line bg-surface hover:border-torii hover:-translate-y-0.5 text-center shadow-xs transition-all cursor-pointer"
            >
              <p className="text-base font-bold jp-text text-ink leading-tight">{b.text}</p>
              {profile.prefs.showFurigana && <p className="text-[10px] text-torii jp-text">{b.reading}</p>}
              <p className="text-[10px] text-ink-soft mt-0.5">{b.gloss}</p>
            </button>
          ))}
        </div>

        {/* Feedback Banner */}
        {status === 'correct' && (
          <div className="p-4 rounded-2xl bg-matcha/10 border border-matcha/30 flex flex-wrap items-center justify-between gap-3 animate-page">
            <div className="space-y-0.5">
              <p className="font-bold text-sm text-matcha inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Spot on! {challenge.targetJp}
              </p>
              <p className="text-xs text-ink-muted">{challenge.grammarNote}</p>
            </div>
            <AudioButton text={challenge.targetJp} label="Hear full" />
          </div>
        )}
        {status === 'wrong' && (
          <div className="p-3.5 rounded-2xl bg-torii/10 border border-torii/30 text-xs text-torii animate-page">
            Almost! Watch out for distractors and check particle labels — try tapping blocks to reorder, or reveal the hint.
          </div>
        )}

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-line">
          <button
            type="button"
            onClick={resetCurrent}
            disabled={placedIds.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-line text-xs font-semibold text-ink-muted disabled:opacity-40 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Blocks
          </button>
          <div className="flex gap-2">
            {status !== 'correct' ? (
              <button
                type="button"
                disabled={placedIds.length === 0}
                onClick={handleCheck}
                className="px-5 py-2.5 rounded-xl bg-torii hover:bg-torii-hover disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
              >
                Check Order
              </button>
            ) : (
              <button
                type="button"
                onClick={nextChallenge}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-matcha hover:bg-matcha/90 text-white text-xs font-bold cursor-pointer"
              >
                Next Sentence <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
