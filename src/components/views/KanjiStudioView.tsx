import { useEffect, useMemo, useState } from 'react';
import { Check, Layers, Plus, RefreshCw, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEVEL_BLUEPRINTS } from '../../data';
import { KANJI_FUSION_CHALLENGES } from '../../data/interactive';
import type { JLPTLevel, KanjiItem } from '../../types/curriculum';
import { JLPT_ORDER, getItemStage } from '../../utils/progress';
import { AudioButton } from '../common/AudioButton';
import { DrawingPad } from '../common/DrawingPad';
import { JapaneseText } from '../common/JapaneseText';
import { PitchAccentGraph } from '../common/PitchAccentGraph';

export function KanjiStudioView() {
  const { profile, routeParam, levels, ensureLevelLoaded, enqueueCard, toggleMastered } = useApp();

  const initialLevel = (() => {
    const part = routeParam?.split(':')[0];
    return JLPT_ORDER.includes(part as JLPTLevel) ? (part as JLPTLevel) : profile.currentLevel;
  })();

  const [level, setLevel] = useState<JLPTLevel>(initialLevel);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(routeParam?.split(':')[1] || null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'explore' | 'fusion'>('explore');
  const [fusionIdx, setFusionIdx] = useState(0);
  const [fusionPick, setFusionPick] = useState<number | null>(null);
  const [fusionScore, setFusionScore] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    let active = true;
    setLoading(true);
    void ensureLevelLoaded(level).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [level, ensureLevelLoaded]);

  const pack = levels[level];
  const filteredKanji = useMemo(() => {
    const list = pack?.kanji ?? [];
    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (k) =>
        k.char.includes(q) ||
        k.meanings.some((m) => m.toLowerCase().includes(q)) ||
        k.radical.includes(q) ||
        k.radicalName.toLowerCase().includes(q) ||
        k.onyomi.some((o) => o.toLowerCase().includes(q)) ||
        k.kunyomi.some((o) => o.toLowerCase().includes(q))
    );
  }, [pack, search]);

  const selected: KanjiItem | undefined =
    filteredKanji.find((k) => k.id === selectedId) || filteredKanji[0];

  const bp = LEVEL_BLUEPRINTS[level];
  const selectedStage = selected ? getItemStage(profile, 'kanji', selected.id) : 'unseen';

  const roleColors = {
    radical: 'bg-torii/10 text-torii border-torii/30',
    semantic: 'bg-matcha/10 text-matcha border-matcha/30',
    phonetic: 'bg-aizome/10 text-aizome border-aizome/30',
  };

  return (
    <div className="space-y-6 animate-page">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-torii uppercase tracking-wider">Visual Radical & Stroke Studio</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">Kanji Studio (漢字)</h1>
          <p className="text-sm text-ink-muted mt-1">
            Deconstruct every kanji into its semantic radical and components, visualize pitch-accented compounds, and trace strokes live.
          </p>
        </div>

        <div className="flex flex-nowrap overflow-x-auto max-w-full gap-1 bg-surface-2 p-1 rounded-xl border border-line self-start shrink-0">
          {JLPT_ORDER.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => { setLevel(l); setSelectedId(null); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                level === l ? 'bg-surface shadow-sm text-ink' : 'text-ink-muted hover:text-ink'
              }`}
              style={level === l ? { color: LEVEL_BLUEPRINTS[l].color } : undefined}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Filter, Mode Toggle & Honest Benchmark */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-surface-2 p-1 rounded-xl border border-line text-xs">
            <button
              type="button"
              onClick={() => setMode('explore')}
              className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${mode === 'explore' ? 'bg-surface text-torii shadow-sm' : 'text-ink-soft'}`}
            >
              Explore & Trace
            </button>
            <button
              type="button"
              onClick={() => setMode('fusion')}
              className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${mode === 'fusion' ? 'bg-surface text-torii shadow-sm' : 'text-ink-soft'}`}
            >
              Component Quiz
            </button>
          </div>
          {mode === 'explore' && (
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Filter ${level} kanji by meaning, radical, or reading...`}
              className="w-full sm:w-72 px-3.5 py-2 rounded-xl border border-line bg-surface text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:border-torii"
            />
          )}
        </div>
        <span className="text-xs text-ink-soft">
          Showing {filteredKanji.length} high-yield core {level} kanji (official JLPT benchmark: ~{bp.officialKanji})
        </span>
      </div>

      {mode === 'fusion' ? (
        (() => {
          const ch = KANJI_FUSION_CHALLENGES[fusionIdx % KANJI_FUSION_CHALLENGES.length];
          return (
            <div className="max-w-xl mx-auto card-washi p-6 sm:p-8 space-y-6 text-center animate-page">
              <div className="flex items-center justify-between text-xs font-mono text-ink-soft">
                <span>COMPONENT FUSION TRAINER</span>
                <span>Score: <strong className="text-matcha">{fusionScore.correct}</strong>/{fusionScore.total}</span>
              </div>
              <p className="text-sm text-ink-muted">Combine these visual building blocks — which kanji do they form?</p>
              <div className="flex items-center justify-center gap-3 sm:gap-5 py-2">
                <div className="p-4 rounded-2xl border-2 border-torii/30 bg-torii/8 min-w-[96px]">
                  <p className="text-5xl jp-serif font-bold text-torii">{ch.parts[0]}</p>
                  <p className="text-xs font-semibold text-ink-muted mt-1">{ch.partLabels[0]}</p>
                </div>
                <Plus className="w-6 h-6 text-ink-soft shrink-0" />
                <div className="p-4 rounded-2xl border-2 border-aizome/30 bg-aizome/8 min-w-[96px]">
                  <p className="text-5xl jp-serif font-bold text-aizome">{ch.parts[1]}</p>
                  <p className="text-xs font-semibold text-ink-muted mt-1">{ch.partLabels[1]}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {ch.options.map((opt, idx) => {
                  const isCorrect = idx === ch.answerIndex;
                  const picked = fusionPick === idx;
                  let cls = 'border-line bg-surface hover:bg-surface-2 text-ink';
                  if (fusionPick !== null) {
                    if (isCorrect) cls = 'border-matcha bg-matcha/15 text-matcha font-bold';
                    else if (picked) cls = 'border-torii bg-torii/15 text-torii';
                    else cls = 'border-line opacity-55';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={fusionPick !== null}
                      onClick={() => {
                        setFusionPick(idx);
                        setFusionScore((s) => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }));
                      }}
                      className={`p-3.5 rounded-xl border text-base font-bold jp-text cursor-pointer transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {fusionPick !== null && (
                <div className="space-y-3 pt-1 animate-page">
                  <div className="p-3.5 rounded-xl bg-surface-2 text-sm text-ink-muted">
                    <strong className="text-ink jp-serif text-xl mr-2">{ch.result}</strong>
                    <span className="text-xs font-mono text-torii">({ch.reading})</span> — {ch.story}
                  </div>
                  <button
                    type="button"
                    onClick={() => { setFusionPick(null); setFusionIdx((i) => i + 1); }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-torii hover:bg-torii-hover text-white text-sm font-semibold cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" /> Next Fusion Puzzle
                  </button>
                </div>
              )}
            </div>
          );
        })()
      ) : loading && !pack ? (
        <div className="card-washi p-12 text-center text-sm text-ink-soft">Loading JLPT {level} Kanji pack...</div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Kanji Tile Grid */}
          <div className="lg:col-span-6 grid grid-cols-4 sm:grid-cols-5 gap-2.5">
            {filteredKanji.map((k) => {
              const isActive = selected?.id === k.id;
              const stage = getItemStage(profile, 'kanji', k.id);
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setSelectedId(k.id)}
                  className={`relative rounded-2xl p-3 border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                    isActive
                      ? 'border-torii bg-torii/10 shadow-sm scale-[1.03]'
                      : stage === 'mastered'
                        ? 'border-matcha/40 bg-matcha/5 hover:border-matcha'
                        : 'border-line bg-surface hover:bg-surface-2'
                  }`}
                >
                  {stage === 'mastered' && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-matcha" aria-label="Mastered" />
                  )}
                  <span className="text-3xl sm:text-4xl jp-serif font-bold text-ink leading-none">{k.char}</span>
                  <span className="text-[11px] text-ink-muted truncate w-full">{k.meanings[0]}</span>
                  <span className="text-[10px] font-mono text-ink-soft">{k.strokes}st</span>
                </button>
              );
            })}
          </div>

          {/* Rich Inspector Panel */}
          {selected && (
            <aside className="lg:col-span-6 lg:sticky lg:top-20 card-washi p-5 sm:p-6 space-y-5">
              {/* Top Header */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span
                    className="w-20 h-20 rounded-2xl flex items-center justify-center jp-serif font-bold text-5xl text-white shadow-sm shrink-0"
                    style={{ backgroundColor: bp.color }}
                  >
                    {selected.char}
                  </span>
                  <div>
                    <span className="text-[11px] font-mono font-semibold text-ink-soft">
                      JLPT {selected.level} · {selected.strokes} strokes · Radical: {selected.radical} ({selected.radicalName})
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-ink capitalize mt-0.5">
                      {selected.meanings.join(', ')}
                    </h2>
                    <div className="flex flex-wrap gap-3 mt-1.5 text-xs">
                      <span className="text-torii font-medium jp-text" title="Chinese-origin reading used inside multi-kanji compounds (e.g. 日本, 毎日)">
                        <strong>On (音・compounds):</strong> {selected.onyomi.join('・') || '—'}
                      </span>
                      <span className="text-aizome font-medium jp-text" title="Native Japanese reading used when standalone or with okurigana (e.g. 食べる)">
                        <strong>Kun (訓・standalone):</strong> {selected.kunyomi.join('・') || '—'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <AudioButton text={selected.compounds[0]?.word || selected.char} compact />
                  <AudioButton text={selected.exampleSentence.jp} label="Sentence" />
                </div>
              </div>

              {/* Visual Decomposition Tree */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Visual Component Breakdown</p>
                <div className="flex flex-wrap items-center gap-2">
                  {selected.components.map((c, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      {idx > 0 && <Plus className="w-3.5 h-3.5 text-ink-soft" />}
                      <div className={`px-3 py-2 rounded-xl border flex items-center gap-2.5 ${roleColors[c.role]}`}>
                        <span className="text-2xl jp-serif font-bold">{c.symbol}</span>
                        <div>
                          <p className="text-xs font-bold leading-tight">{c.name}</p>
                          <p className="text-[10px] opacity-80">{c.meaning} · {c.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <span className="text-sm font-bold text-ink-soft px-1">=</span>
                  <span className="text-3xl jp-serif font-bold text-ink">{selected.char}</span>
                </div>
              </div>

              {/* Mnemonic & Stroke Tip */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-surface-2 space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-torii inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Memory Story
                  </p>
                  <p className="text-xs sm:text-sm text-ink leading-relaxed">{selected.mnemonic}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-2 space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-aizome">Stroke Order Guide</p>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{selected.strokeTip}</p>
                </div>
              </div>

              {/* Interactive Tracing Pad + Compounds */}
              <div className="grid md:grid-cols-2 gap-5 items-center pt-2 border-t border-line">
                <DrawingPad char={selected.char} strokePaths={selected.strokePaths} size={200} />

                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Key Compounds & Pitch</p>
                  {selected.compounds.map((cmp) => (
                    <div key={cmp.word} className="p-2.5 rounded-xl border border-line bg-surface flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-ink jp-text">{cmp.word}</span>
                          <span className="text-xs text-ink-soft">{cmp.meaning}</span>
                        </div>
                        {cmp.pitch !== undefined && profile.prefs.showPitchAccent && (
                          <div className="mt-1">
                            <PitchAccentGraph reading={cmp.reading} pitch={cmp.pitch} compact />
                          </div>
                        )}
                      </div>
                      <AudioButton text={cmp.word} compact />
                    </div>
                  ))}
                </div>
              </div>

              {/* Example Sentence */}
              <div className="p-3.5 rounded-xl bg-surface-2 flex items-start justify-between gap-3">
                <JapaneseText
                  jp={selected.exampleSentence.jp}
                  reading={selected.exampleSentence.reading}
                  romaji={selected.exampleSentence.romaji}
                  en={selected.exampleSentence.en}
                />
                <AudioButton text={selected.exampleSentence.jp} compact />
              </div>

              {/* SRS & Mastery Actions */}
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    enqueueCard({
                      itemId: selected.id,
                      category: 'kanji',
                      level: selected.level,
                      front: selected.char,
                      reading: `On: ${selected.onyomi.join('・') || '—'} · Kun: ${selected.kunyomi.join('・') || '—'}`,
                      back: selected.meanings.join(', '),
                      subText: selected.mnemonic,
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-line bg-surface hover:bg-surface-2 text-xs font-semibold text-ink cursor-pointer"
                >
                  <Layers className="w-4 h-4" /> Queue in SRS
                </button>
                <button
                  type="button"
                  onClick={() =>
                    toggleMastered('kanji', selected.id, {
                      level: selected.level,
                      front: selected.char,
                      reading: selected.onyomi[0] || selected.kunyomi[0],
                      back: selected.meanings.join(', '),
                    })
                  }
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                    selectedStage === 'mastered' ? 'bg-matcha text-white' : 'bg-torii hover:bg-torii-hover text-white'
                  }`}
                >
                  <Check className="w-4 h-4" /> {selectedStage === 'mastered' ? 'Mastered' : 'Mark Mastered'}
                </button>
              </div>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}
