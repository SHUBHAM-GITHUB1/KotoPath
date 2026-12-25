import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CONJUGATION_PRESETS, conjugateWord } from '../../utils/conjugation';
import { normalizeJP, romajiToHiragana } from '../../utils/kanaUtils';
import { AudioButton } from '../common/AudioButton';

export function ConjugationLab() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [mode, setMode] = useState<'explore' | 'drill'>('explore');
  const [drillSeed, setDrillSeed] = useState(0);
  const [guess, setGuess] = useState('');
  const [checked, setChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const preset = CONJUGATION_PRESETS[presetIdx];
  const forms = useMemo(() => conjugateWord(preset.word, preset.type), [preset]);

  const drillChallenge = useMemo(() => {
    const p = CONJUGATION_PRESETS[(drillSeed * 7 + 2) % CONJUGATION_PRESETS.length];
    const all = conjugateWord(p.word, p.type);
    const readingForms = conjugateWord(p.reading, p.type);
    const targetIdx = (drillSeed * 3 + 1) % Math.min(all.length, 6);
    const target = all[targetIdx];
    const readingTarget = readingForms[targetIdx]?.value ?? target.value;
    return { preset: p, target, readingTarget };
  }, [drillSeed]);

  const convertedGuess = useMemo(() => romajiToHiragana(guess), [guess]);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guess.trim()) return;
    const normGuess = normalizeJP(convertedGuess);
    const ok =
      normGuess === normalizeJP(drillChallenge.target.value) ||
      normGuess === normalizeJP(drillChallenge.readingTarget);
    setChecked(ok ? 'correct' : 'wrong');
  };

  return (
    <div className="space-y-5 animate-page">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5 bg-surface-2 p-1 rounded-xl border border-line">
          <button
            type="button"
            onClick={() => setMode('explore')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${mode === 'explore' ? 'bg-surface text-torii shadow-sm' : 'text-ink-muted'}`}
          >
            Live Transformer
          </button>
          <button
            type="button"
            onClick={() => { setMode('drill'); setChecked('idle'); setGuess(''); }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${mode === 'drill' ? 'bg-surface text-torii shadow-sm' : 'text-ink-muted'}`}
          >
            Typing Drill
          </button>
        </div>
        <p className="text-xs text-ink-soft">
          Red highlights show the transforming suffix attached to the stable stem.
        </p>
      </div>

      {mode === 'explore' ? (
        <div className="space-y-5">
          {/* Preset selector chips */}
          <div className="flex flex-wrap gap-2">
            {CONJUGATION_PRESETS.map((p, idx) => (
              <button
                key={p.word}
                type="button"
                onClick={() => setPresetIdx(idx)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                  idx === presetIdx
                    ? 'border-torii bg-torii text-white'
                    : 'border-line bg-surface hover:bg-surface-2 text-ink'
                }`}
              >
                <span className="jp-text text-sm">{p.word}</span>
                <span className="ml-1.5 opacity-80">{p.meaning}</span>
              </button>
            ))}
          </div>

          {/* Active Word Banner */}
          <div className="card-washi p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono font-semibold text-aizome uppercase">{preset.label}</span>
              <h2 className="text-3xl sm:text-4xl jp-serif font-bold text-ink mt-0.5">
                {preset.word} <span className="text-base font-normal text-torii jp-text">({preset.reading})</span>
              </h2>
              <p className="text-sm text-ink-muted mt-0.5">{preset.meaning}</p>
            </div>
            <AudioButton text={preset.word} label="Hear base form" />
          </div>

          {/* Conjugation Matrix Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {forms.map((f) => (
              <div key={f.id} className="card-washi p-4 flex flex-col justify-between gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-surface-2 text-ink-muted">
                      {f.level} · {f.jpLabel}
                    </span>
                    <p className="text-xs font-bold text-ink mt-1">{f.label}</p>
                  </div>
                  <AudioButton text={f.value} compact />
                </div>
                <p className="text-2xl jp-serif font-bold text-ink py-1">
                  <span>{f.stemHighlight}</span>
                  <span className="text-torii underline decoration-torii/30 decoration-2 underline-offset-4">
                    {f.suffixHighlight}
                  </span>
                </p>
                <p className="text-xs text-ink-soft">{f.usage}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <form onSubmit={handleCheck} className="max-w-lg mx-auto card-washi p-6 sm:p-8 space-y-5 text-center">
          <span className="text-xs font-mono font-bold uppercase text-aizome">Conjugation Typing Challenge</span>
          <div>
            <p className="text-sm text-ink-muted">Convert to <strong className="text-torii">{drillChallenge.target.label}</strong> ({drillChallenge.target.jpLabel}):</p>
            <p className="text-5xl jp-serif font-bold text-ink mt-3">{drillChallenge.preset.word}</p>
            <p className="text-xs text-ink-soft mt-1">{drillChallenge.preset.reading} — {drillChallenge.preset.meaning}</p>
          </div>
          <div className="space-y-1.5">
            <input
              type="text"
              value={guess}
              onChange={(e) => { setGuess(e.target.value); if (checked !== 'idle') setChecked('idle'); }}
              placeholder="Type romaji (e.g. tabete) OR Japanese (食べて)"
              className="w-full px-4 py-3 rounded-xl border border-line bg-surface-2 text-center text-lg jp-text text-ink focus:outline-none focus:border-torii"
            />
            {guess.trim() && /[a-zA-Z]/.test(guess) && (
              <p className="text-xs text-ink-soft">
                Auto-converts to hiragana: <strong className="jp-text text-torii text-sm">{convertedGuess}</strong>
              </p>
            )}
          </div>
          <div className="flex gap-2 justify-center">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-torii hover:bg-torii-hover text-white text-sm font-semibold cursor-pointer"
            >
              Check Answer
            </button>
            <button
              type="button"
              onClick={() => { setDrillSeed((s) => s + 1); setGuess(''); setChecked('idle'); }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-line bg-surface hover:bg-surface-2 text-sm font-semibold text-ink cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" /> Next
            </button>
          </div>
          {checked !== 'idle' && (
            <div className={`p-3.5 rounded-xl text-sm ${checked === 'correct' ? 'bg-matcha/10 text-matcha' : 'bg-torii/10 text-torii'}`}>
              {checked === 'correct' ? (
                <span>Correct! <strong className="jp-text">{drillChallenge.target.value}</strong> ({drillChallenge.readingTarget})</span>
              ) : (
                <span>Expected: <strong className="jp-text">{drillChallenge.target.value}</strong> ({drillChallenge.readingTarget}) — {drillChallenge.target.usage}</span>
              )}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
