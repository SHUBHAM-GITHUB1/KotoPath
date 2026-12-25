import { useState } from 'react';
import { PARTICLES_VISUAL } from '../../data';
import type { ParticleVisual } from '../../types/curriculum';
import { AudioButton } from '../common/AudioButton';
import { JapaneseText } from '../common/JapaneseText';

function ParticleDiagram({ type, symbol }: { type: ParticleVisual['diagramType']; symbol: string }) {
  const stroke = '#C84B31';
  const muted = 'var(--text-soft)';
  const accent2 = '#2E4F82';
  const accent3 = '#2E6F5E';

  return (
    <svg viewBox="0 0 320 120" className="w-full max-w-md h-auto mx-auto" role="img" aria-label={`Spatial diagram for particle ${symbol}`}>
      {type === 'spotlight' && (
        <>
          <polygon points="100,12 36,102 164,102" fill="rgba(200,75,49,0.12)" stroke={stroke} strokeDasharray="4 3" strokeWidth="1.5" />
          <circle cx="100" cy="14" r="7" fill={stroke} />
          <rect x="64" y="64" width="72" height="32" rx="8" fill="var(--bg-surface)" stroke={stroke} strokeWidth="2" />
          <text x="100" y="85" textAnchor="middle" className="fill-ink font-bold text-xs">TOPIC は</text>
          <path d="M 155 80 L 210 80" stroke={accent2} strokeWidth="2" strokeDasharray="3 3" />
          <rect x="210" y="64" width="84" height="32" rx="8" fill="rgba(46,79,130,0.1)" stroke={accent2} strokeWidth="1.8" />
          <text x="252" y="84" textAnchor="middle" className="fill-ink text-[11px] font-semibold">Comment / Info</text>
        </>
      )}
      {type === 'pinpoint' && (
        <>
          <circle cx="80" cy="60" r="26" fill="var(--bg-subtle)" stroke={muted} strokeWidth="1" opacity="0.5" />
          <circle cx="160" cy="60" r="30" fill="rgba(200,75,49,0.14)" stroke={stroke} strokeWidth="2.5" />
          <circle cx="240" cy="60" r="26" fill="var(--bg-subtle)" stroke={muted} strokeWidth="1" opacity="0.5" />
          <path d="M 160 12 L 160 28" stroke={stroke} strokeWidth="2.5" />
          <text x="160" y="65" textAnchor="middle" className="fill-torii font-bold text-base">が!</text>
          <text x="160" y="108" textAnchor="middle" className="fill-ink-muted text-[11px]">Pinpoints exact subject</text>
        </>
      )}
      {type === 'object-arrow' && (
        <>
          <rect x="24" y="42" width="70" height="36" rx="10" fill="rgba(46,79,130,0.1)" stroke={accent2} strokeWidth="2" />
          <text x="59" y="65" textAnchor="middle" className="fill-ink text-xs font-bold">Actor</text>
          <rect x="130" y="38" width="68" height="44" rx="10" fill="rgba(46,111,94,0.12)" stroke={accent3} strokeWidth="2" />
          <text x="164" y="65" textAnchor="middle" className="fill-ink text-xs font-bold">Object を</text>
          <line x1="94" y1="60" x2="255" y2="60" stroke={stroke} strokeWidth="2.5" />
          <polygon points="255,54 270,60 255,66" fill={stroke} />
          <text x="278" y="64" className="fill-ink text-xs font-bold">Verb</text>
        </>
      )}
      {type === 'target-land' && (
        <>
          <circle cx="220" cy="60" r="32" fill="rgba(200,75,49,0.1)" stroke={stroke} strokeWidth="1.5" />
          <circle cx="220" cy="60" r="14" fill="rgba(200,75,49,0.2)" stroke={stroke} strokeWidth="2" />
          <circle cx="220" cy="60" r="5" fill={stroke} />
          <path d="M 40 30 Q 130 16 213 56" fill="none" stroke={accent2} strokeWidth="2.5" />
          <polygon points="208,49 218,59 204,60" fill={accent2} />
          <text x="56" y="54" className="fill-ink-muted text-[11px]">Arrival / Time</text>
          <text x="220" y="109" textAnchor="middle" className="fill-torii font-bold text-xs">Fixed Point に</text>
        </>
      )}
      {type === 'direction' && (
        <>
          <circle cx="60" cy="65" r="12" fill={accent2} />
          <text x="60" y="96" textAnchor="middle" className="fill-ink-muted text-[11px]">Start</text>
          <line x1="74" y1="65" x2="245" y2="42" stroke={stroke} strokeWidth="3" strokeDasharray="7 5" />
          <polygon points="240,36 258,40 243,50" fill={stroke} />
          <text x="275" y="45" className="fill-torii font-bold text-sm">へ</text>
          <text x="165" y="92" textAnchor="middle" className="fill-ink-muted text-[11px]">Heading toward horizon</text>
        </>
      )}
      {type === 'action-bubble' && (
        <>
          <ellipse cx="160" cy="60" rx="108" ry="42" fill="rgba(46,111,94,0.1)" stroke={accent3} strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="160" y="54" textAnchor="middle" className="fill-ink font-bold text-sm">ACTION happens inside</text>
          <text x="160" y="74" textAnchor="middle" className="fill-matcha font-mono text-xs">Place / Tool で</text>
        </>
      )}
      {type === 'origin-end' && (
        <>
          <line x1="65" y1="60" x2="255" y2="60" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          <circle cx="65" cy="60" r="12" fill={accent2} />
          <circle cx="255" cy="60" r="12" fill={stroke} />
          <text x="65" y="34" textAnchor="middle" className="fill-aizome font-bold text-xs">から (From)</text>
          <text x="255" y="34" textAnchor="middle" className="fill-torii font-bold text-xs">まで (Until)</text>
          <text x="160" y="90" textAnchor="middle" className="fill-ink-muted text-[11px]">Time or Distance Span</text>
        </>
      )}
      {type === 'container-of' && (
        <>
          <rect x="44" y="16" width="232" height="88" rx="16" fill="rgba(46,79,130,0.08)" stroke={accent2} strokeWidth="2" />
          <text x="60" y="38" className="fill-aizome font-bold text-xs">Outer Context (A の)</text>
          <rect x="118" y="48" width="136" height="44" rx="11" fill="var(--bg-surface)" stroke={stroke} strokeWidth="2.2" />
          <text x="186" y="75" textAnchor="middle" className="fill-ink font-bold text-xs">Core Noun (B)</text>
        </>
      )}
      {type === 'link-plus' && (
        <>
          <circle cx="88" cy="58" r="26" fill="rgba(200,75,49,0.12)" stroke={stroke} strokeWidth="2" />
          <text x="88" y="63" textAnchor="middle" className="fill-ink font-bold text-xs">Item A</text>
          <text x="160" y="63" textAnchor="middle" className="fill-torii font-extrabold text-sm">と / や</text>
          <circle cx="232" cy="58" r="26" fill="rgba(46,79,130,0.12)" stroke={accent2} strokeWidth="2" />
          <text x="232" y="63" textAnchor="middle" className="fill-ink font-bold text-xs">Item B</text>
          <text x="160" y="106" textAnchor="middle" className="fill-ink-muted text-[11px]">と = complete pair · や = sampling · も = also</text>
        </>
      )}
    </svg>
  );
}

export function ParticleLab() {
  const [selectedId, setSelectedId] = useState(PARTICLES_VISUAL[0].id);
  const [quizPick, setQuizPick] = useState<number | null>(null);
  const active = PARTICLES_VISUAL.find((p) => p.id === selectedId) || PARTICLES_VISUAL[0];

  return (
    <div className="space-y-5 animate-page">
      <div className="flex flex-wrap gap-2">
        {PARTICLES_VISUAL.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => { setSelectedId(p.id); setQuizPick(null); }}
            className={`px-4 py-2 rounded-xl border text-sm font-bold jp-text cursor-pointer transition-all ${
              p.id === active.id
                ? 'border-torii bg-torii text-white shadow-sm'
                : 'border-line bg-surface hover:bg-surface-2 text-ink'
            }`}
          >
            {p.particle} <span className="text-[11px] font-mono opacity-80 ml-1">{p.romaji}</span>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 card-washi p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-mono font-semibold text-torii uppercase tracking-wider">{active.coreRole}</span>
              <h2 className="text-3xl jp-serif font-bold text-ink mt-1">
                {active.particle} <span className="text-base font-mono font-normal text-ink-soft">({active.romaji})</span>
              </h2>
              <p className="text-sm font-medium text-ink-muted mt-1">{active.metaphor}</p>
            </div>
            <AudioButton text={active.examples[0].jp} />
          </div>

          <div className="p-4 rounded-2xl bg-surface-2 border border-line/80">
            <ParticleDiagram type={active.diagramType} symbol={active.particle} />
          </div>

          <p className="text-sm text-ink leading-relaxed">{active.explanation}</p>

          <div className="p-3.5 rounded-xl bg-aizome/8 border border-aizome/25 text-xs text-ink-muted leading-relaxed">
            <strong className="text-aizome">Contrast Tip: </strong>{active.contrastTip}
          </div>

          <div className="space-y-2.5">
            {active.examples.map((ex, i) => (
              <div key={i} className="p-3.5 rounded-xl border border-line bg-surface flex items-start justify-between gap-3">
                <JapaneseText jp={ex.jp} reading={ex.reading} romaji={ex.romaji} en={ex.en} />
                <AudioButton text={ex.jp} compact />
              </div>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5 card-washi p-6 space-y-4 self-start">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-matcha">Quick Concept Check</span>
          <p className="text-base font-bold text-ink jp-text leading-relaxed">{active.quizPrompt}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {active.quizOptions.map((opt, idx) => {
              const isCorrect = idx === active.quizAnswer;
              const picked = quizPick === idx;
              let cls = 'border-line bg-surface hover:bg-surface-2 text-ink';
              if (quizPick !== null) {
                if (isCorrect) cls = 'border-matcha bg-matcha/15 text-matcha font-bold';
                else if (picked) cls = 'border-torii bg-torii/15 text-torii';
                else cls = 'border-line opacity-55';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={quizPick !== null}
                  onClick={() => setQuizPick(idx)}
                  className={`py-3 rounded-xl border text-lg font-bold jp-text cursor-pointer transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {quizPick !== null && (
            <div className="p-3.5 rounded-xl bg-surface-2 text-xs text-ink-muted leading-relaxed">
              <strong className={quizPick === active.quizAnswer ? 'text-matcha' : 'text-torii'}>
                {quizPick === active.quizAnswer ? 'Correct! ' : 'Try remembering: '}
              </strong>
              {active.quizExplain}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
