import { useEffect, useState } from 'react';
import { AlertTriangle, Check, Eye, Layers, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEVEL_BLUEPRINTS } from '../../data';
import type { JLPTLevel, TokenRole } from '../../types/curriculum';
import { JLPT_ORDER, getItemStage } from '../../utils/progress';
import { AudioButton } from '../common/AudioButton';
import { ParticleLab } from './ParticleLab';
import { ConjugationLab } from './ConjugationLab';
import { SentenceBuilderLab } from './SentenceBuilderLab';

type LabTab = 'patterns' | 'builder' | 'particles' | 'conjugation';

const ROLE_STYLES: Record<TokenRole, { bg: string; label: string }> = {
  topic: { bg: 'bg-torii/12 border-torii/35 text-torii', label: 'Topic' },
  subject: { bg: 'bg-aizome/12 border-aizome/35 text-aizome', label: 'Subject' },
  object: { bg: 'bg-matcha/12 border-matcha/35 text-matcha', label: 'Object' },
  target: { bg: 'bg-kincha/12 border-kincha/35 text-kincha', label: 'Target' },
  location: { bg: 'bg-ume/12 border-ume/35 text-ume', label: 'Location' },
  time: { bg: 'bg-surface-2 border-line text-ink-muted', label: 'Time' },
  grammar: { bg: 'bg-torii text-white border-torii', label: 'Grammar Frame' },
  verb: { bg: 'bg-aizome text-white border-aizome', label: 'Action' },
  modifier: { bg: 'bg-matcha/10 border-matcha/25 text-ink', label: 'Modifier' },
  connector: { bg: 'bg-kincha text-white border-kincha', label: 'Connector' },
};

export function GrammarStudioView() {
  const { profile, routeParam, levels, ensureLevelLoaded, enqueueCard, toggleMastered } = useApp();

  const initialTab: LabTab =
    routeParam === 'particles' ? 'particles' : routeParam === 'conjugation' ? 'conjugation' : routeParam === 'builder' ? 'builder' : 'patterns';
  const initialLevel = (() => {
    const part = routeParam?.split(':')[0];
    return JLPT_ORDER.includes(part as JLPTLevel) ? (part as JLPTLevel) : profile.currentLevel;
  })();

  const [labTab, setLabTab] = useState<LabTab>(initialTab);
  const [level, setLevel] = useState<JLPTLevel>(initialLevel);
  const [expandedId, setExpandedId] = useState<string | null>(routeParam?.split(':')[1] || null);

  useEffect(() => {
    if (routeParam === 'particles') setLabTab('particles');
    else if (routeParam === 'conjugation') setLabTab('conjugation');
    else if (routeParam === 'builder') setLabTab('builder');
    else if (routeParam && JLPT_ORDER.includes(routeParam.split(':')[0] as JLPTLevel)) {
      setLabTab('patterns');
      setLevel(routeParam.split(':')[0] as JLPTLevel);
      if (routeParam.includes(':')) setExpandedId(routeParam.split(':')[1]);
    }
  }, [routeParam]);

  useEffect(() => {
    void ensureLevelLoaded(level);
  }, [level, ensureLevelLoaded]);

  const pack = levels[level];
  const patterns = pack?.grammar ?? [];

  return (
    <div className="space-y-6 animate-page">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-kincha uppercase tracking-wider">Visual Sentence Anatomy & Labs</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">Grammar Studio (文法)</h1>
          <p className="text-sm text-ink-muted mt-1">
            See every sentence color-coded by role, explore spatial particle diagrams, and transform verbs live.
          </p>
        </div>

        <div className="flex flex-nowrap overflow-x-auto max-w-full gap-1 bg-surface-2 p-1 rounded-xl border border-line self-start shrink-0">
          {([
            ['patterns', 'Patterns'],
            ['builder', 'Sentence Builder'],
            ['particles', 'Particles'],
            ['conjugation', 'Conjugation'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setLabTab(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                labTab === id ? 'bg-surface text-torii shadow-sm' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {labTab === 'builder' && <SentenceBuilderLab />}
      {labTab === 'particles' && <ParticleLab />}
      {labTab === 'conjugation' && <ConjugationLab />}

      {labTab === 'patterns' && (
        <div className="space-y-5">
          {/* Level Selector + Role Legend */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-nowrap overflow-x-auto max-w-full gap-1 bg-surface-2 p-1 rounded-xl border border-line self-start shrink-0">
              {JLPT_ORDER.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => { setLevel(l); setExpandedId(null); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                    level === l ? 'bg-surface shadow-sm' : 'text-ink-muted hover:text-ink'
                  }`}
                  style={level === l ? { color: LEVEL_BLUEPRINTS[l].color } : undefined}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              {(['topic', 'subject', 'object', 'grammar', 'verb', 'connector'] as TokenRole[]).map((role) => (
                <span key={role} className={`px-2 py-0.5 rounded-md border font-medium ${ROLE_STYLES[role].bg}`}>
                  {ROLE_STYLES[role].label}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {patterns.map((gr, idx) => {
              const stage = getItemStage(profile, 'grammar', gr.id);
              const isOpen = expandedId ? expandedId === gr.id : idx === 0;
              return (
                <article key={gr.id} className="card-washi overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '__none__' : gr.id)}
                    className="w-full p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-surface-2/40 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="text-[10px] font-mono font-bold px-2 py-0.5 rounded text-white"
                          style={{ backgroundColor: LEVEL_BLUEPRINTS[gr.level].color }}
                        >
                          {gr.level}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-surface-2 text-ink-muted">{gr.tag}</span>
                        <span className="text-[11px] text-ink-soft capitalize">{gr.register}</span>
                        {stage === 'mastered' && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-matcha">
                            <Check className="w-3.5 h-3.5" /> Mastered
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-ink jp-serif">{gr.pattern}</h2>
                      <p className="text-sm text-ink-muted">
                        <strong className="text-ink">{gr.title}</strong>
                        {profile.prefs.showRomaji && <span className="text-ink-soft italic"> · {gr.romaji}</span>}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-torii shrink-0">
                      {isOpen ? 'Collapse' : 'Inspect Anatomy →'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 pt-2 border-t border-line/70 space-y-5 animate-page">
                      {/* Formation Blueprint Chips */}
                      <div className="space-y-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">Formation Blueprint</p>
                        <div className="flex flex-wrap items-center gap-2">
                          {gr.formation.map((slot, si) => (
                            <div key={si} className="flex items-center gap-2">
                              {si > 0 && <span className="text-ink-soft font-bold">+</span>}
                              <span className={`px-3 py-1.5 rounded-xl border text-sm font-semibold jp-text ${
                                si === gr.formation.length - 1
                                  ? 'bg-torii/10 border-torii/40 text-torii'
                                  : 'bg-surface-2 border-line text-ink'
                              }`}>
                                {slot}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-3">
                        <div className="p-4 rounded-xl bg-surface-2 space-y-1">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-aizome inline-flex items-center gap-1">
                            <Eye className="w-3 h-3" /> What it means
                          </p>
                          <p className="text-sm text-ink leading-relaxed">{gr.summary}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-torii/5 border border-torii/20 space-y-1">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-torii inline-flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Visual Mental Model
                          </p>
                          <p className="text-sm text-ink leading-relaxed">{gr.visualMetaphor}</p>
                        </div>
                      </div>

                      {gr.nuance && (
                        <div className="p-3.5 rounded-xl bg-matcha/8 border border-matcha/25 text-xs text-ink-muted leading-relaxed">
                          <strong className="text-matcha">Usage Nuance: </strong>{gr.nuance}
                        </div>
                      )}

                      {/* Color-Coded Sentence Anatomy */}
                      {gr.examples.map((ex, ei) => (
                        <div key={ei} className="p-4 rounded-2xl border border-line bg-surface space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft mb-1">
                                Color-Coded Sentence Anatomy
                              </p>
                              <p className="text-lg font-bold text-ink jp-text">{ex.jp}</p>
                              {profile.prefs.showFurigana && <p className="text-xs text-torii jp-text">{ex.reading}</p>}
                              {profile.prefs.showRomaji && <p className="text-xs italic text-ink-soft">{ex.romaji}</p>}
                            </div>
                            <AudioButton text={ex.jp} />
                          </div>

                          <div className="flex flex-wrap gap-2 pt-1">
                            {ex.tokens.map((tok, ti) => (
                              <div
                                key={ti}
                                className={`px-3 py-2 rounded-xl border text-center min-w-[74px] ${ROLE_STYLES[tok.role].bg}`}
                              >
                                <p className="text-sm font-bold jp-text leading-tight">{tok.text}</p>
                                {tok.reading && profile.prefs.showFurigana && (
                                  <p className="text-[10px] opacity-85 jp-text">{tok.reading}</p>
                                )}
                                <p className="text-[10px] font-semibold opacity-90 mt-1 pt-1 border-t border-current/20">
                                  {tok.gloss}
                                </p>
                              </div>
                            ))}
                          </div>

                          {profile.prefs.showEnglish && (
                            <p className="text-sm font-medium text-ink pt-1">
                              “{ex.en}”
                              {ex.literal && <span className="text-xs text-ink-soft ml-2">(Lit. {ex.literal})</span>}
                            </p>
                          )}
                        </div>
                      ))}

                      {/* Common Mistake & Nuance Contrast */}
                      {(gr.commonMistake || gr.contrast) && (
                        <div className="grid md:grid-cols-2 gap-3">
                          {gr.commonMistake && (
                            <div className="p-3.5 rounded-xl bg-torii/5 border border-torii/25 text-xs space-y-1">
                              <p className="font-bold text-torii inline-flex items-center gap-1">
                                <AlertTriangle className="w-3.5 h-3.5" /> Common Mistake
                              </p>
                              <p className="jp-text"><span className="line-through text-ink-soft">{gr.commonMistake.wrong}</span> → <strong className="text-matcha">{gr.commonMistake.right}</strong></p>
                              <p className="text-ink-muted">{gr.commonMistake.why}</p>
                            </div>
                          )}
                          {gr.contrast && (
                            <div className="p-3.5 rounded-xl bg-aizome/5 border border-aizome/25 text-xs space-y-1">
                              <p className="font-bold text-aizome">Nuance Comparison: {gr.contrast.withPattern}</p>
                              <p className="text-ink-muted leading-relaxed">{gr.contrast.difference}</p>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            enqueueCard({
                              itemId: gr.id,
                              category: 'grammar',
                              level: gr.level,
                              front: gr.pattern,
                              reading: gr.title,
                              back: gr.summary,
                              subText: gr.examples[0]?.jp,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-line bg-surface hover:bg-surface-2 text-xs font-semibold text-ink cursor-pointer"
                        >
                          <Layers className="w-3.5 h-3.5" /> Add to SRS
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            toggleMastered('grammar', gr.id, {
                              level: gr.level,
                              front: gr.pattern,
                              reading: gr.title,
                              back: gr.summary,
                            })
                          }
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                            stage === 'mastered' ? 'bg-matcha text-white' : 'bg-torii hover:bg-torii-hover text-white'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" /> {stage === 'mastered' ? 'Mastered' : 'Mark Mastered'}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
