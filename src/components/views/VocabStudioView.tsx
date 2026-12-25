import { useEffect, useMemo, useState } from 'react';
import { Check, Headphones, Layers, LayoutGrid, List, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEVEL_BLUEPRINTS } from '../../data';
import type { JLPTLevel, VocabItem } from '../../types/curriculum';
import { JLPT_ORDER, getItemStage } from '../../utils/progress';
import { speakJapanese } from '../../utils/audio';
import { AudioButton } from '../common/AudioButton';
import { JapaneseText } from '../common/JapaneseText';
import { PitchAccentGraph } from '../common/PitchAccentGraph';

export function VocabStudioView() {
  const { profile, routeParam, levels, ensureLevelLoaded, enqueueCard, toggleMastered, pushToast } = useApp();
  const initialLevel = JLPT_ORDER.includes(routeParam as JLPTLevel) ? (routeParam as JLPTLevel) : profile.currentLevel;
  const [level, setLevel] = useState<JLPTLevel>(initialLevel);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'cards' | 'list' | 'drill'>('cards');
  const [drillListenOnly, setDrillListenOnly] = useState(false);
  const [drillSeed, setDrillSeed] = useState(0);
  const [drillPick, setDrillPick] = useState<number | null>(null);
  const [drillScore, setDrillScore] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    void ensureLevelLoaded(level);
  }, [level, ensureLevelLoaded]);

  const pack = levels[level];
  const allVocab = pack?.vocab ?? [];

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(allVocab.map((v) => v.category)))];
  }, [allVocab]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allVocab.filter((v) => {
      if (category !== 'All' && v.category !== category) return false;
      if (!q) return true;
      return (
        v.word.includes(q) ||
        v.reading.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q)
      );
    });
  }, [allVocab, search, category]);

  const drillItem = useMemo(() => {
    if (allVocab.length < 4) return null;
    const target = allVocab[(drillSeed * 11 + 3) % allVocab.length];
    const distractors: VocabItem[] = [];
    let i = 1;
    while (distractors.length < 3 && i < allVocab.length + 5) {
      const cand = allVocab[(drillSeed * 11 + 3 + i * 5) % allVocab.length];
      i += 1;
      if (cand.id !== target.id && !distractors.some((d) => d.id === cand.id)) {
        distractors.push(cand);
      }
    }
    const options = [target, ...distractors].sort((a, b) => a.meaning.localeCompare(b.meaning));
    return { target, options };
  }, [allVocab, drillSeed]);

  // Keyboard shortcuts (1-4 & Enter) for rapid vocab drill
  useEffect(() => {
    if (viewMode !== 'drill' || !drillItem) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if (drillPick === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opt = drillItem.options[idx];
        if (!opt) return;
        const correct = opt.id === drillItem.target.id;
        setDrillPick(idx);
        setDrillScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
        speakJapanese(drillItem.target.word);
      } else if (drillPick !== null && e.key === 'Enter') {
        setDrillPick(null);
        setDrillSeed((n) => n + 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, drillItem, drillPick]);

  // Auto-speak in listening drill mode
  useEffect(() => {
    if (viewMode === 'drill' && drillListenOnly && drillItem && drillPick === null) {
      speakJapanese(drillItem.target.word, { rate: 0.88 });
    }
  }, [viewMode, drillListenOnly, drillItem?.target.id, drillPick]);

  const queueFiltered = () => {
    const slice = filtered.slice(0, 10);
    slice.forEach((v) => {
      enqueueCard(
        {
          itemId: v.id,
          category: 'vocab',
          level: v.level,
          front: v.word,
          reading: `${v.reading} · ${v.romaji}`,
          back: v.meaning,
          subText: v.example.jp,
        },
        true
      );
    });
    pushToast(`Queued up to ${slice.length} ${level} words into SRS!`, 'success');
  };

  const posBadgeColor: Record<string, string> = {
    noun: 'bg-aizome/10 text-aizome',
    'verb-ichidan': 'bg-torii/10 text-torii',
    'verb-godan': 'bg-torii/10 text-torii',
    'verb-irregular': 'bg-torii/10 text-torii',
    'i-adj': 'bg-matcha/10 text-matcha',
    'na-adj': 'bg-matcha/10 text-matcha',
    adverb: 'bg-kincha/10 text-kincha',
    expression: 'bg-ume/10 text-ume',
  };

  return (
    <div className="space-y-6 animate-page">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-aizome uppercase tracking-wider">Pitch Accent & Context Deck</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">Vocabulary Studio (語彙)</h1>
          <p className="text-sm text-ink-muted mt-1">
            Hear native pronunciation at normal or 0.65× speed and visualize Tokyo pitch-accent contours for every single word.
          </p>
        </div>
        <div className="flex flex-nowrap overflow-x-auto max-w-full gap-1 bg-surface-2 p-1 rounded-xl border border-line self-start shrink-0">
          {JLPT_ORDER.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => { setLevel(l); setCategory('All'); setDrillSeed(0); setDrillPick(null); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                level === l ? 'bg-surface shadow-sm' : 'text-ink-muted hover:text-ink'
              }`}
              style={level === l ? { color: LEVEL_BLUEPRINTS[l].color } : undefined}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search word, reading, or meaning..."
            className="w-full sm:w-72 px-3.5 py-2 rounded-xl border border-line bg-surface text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:border-torii"
          />
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-ink"
          >
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={queueFiltered}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-line bg-surface hover:bg-surface-2 text-xs font-semibold text-ink cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-torii" /> Queue Top 10
          </button>
          <div className="flex bg-surface-2 p-1 rounded-xl border border-line">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              aria-label="Card grid view"
              className={`p-1.5 rounded-lg cursor-pointer ${viewMode === 'cards' ? 'bg-surface text-torii shadow-sm' : 'text-ink-soft'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="Compact list view"
              className={`p-1.5 rounded-lg cursor-pointer ${viewMode === 'list' ? 'bg-surface text-torii shadow-sm' : 'text-ink-soft'}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => { setViewMode('drill'); setDrillPick(null); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${viewMode === 'drill' ? 'bg-surface text-torii shadow-sm' : 'text-ink-soft'}`}
            >
              Drill
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'drill' && drillItem ? (
        <div className="max-w-lg mx-auto card-washi p-6 sm:p-8 space-y-5 text-center">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-soft">
            <div className="flex items-center gap-2">
              <span>JLPT {level} DRILL</span>
              <button
                type="button"
                onClick={() => { setDrillListenOnly((l) => !l); setDrillPick(null); }}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border cursor-pointer ${
                  drillListenOnly ? 'border-aizome bg-aizome/10 text-aizome font-semibold' : 'border-line text-ink-soft'
                }`}
              >
                <Headphones className="w-3 h-3" /> {drillListenOnly ? 'Ear Only' : 'Listen Mode'}
              </button>
            </div>
            <span>Score: <strong className="text-matcha">{drillScore.correct}</strong>/{drillScore.total}</span>
          </div>
          <div className="py-3 space-y-2">
            {drillListenOnly && drillPick === null ? (
              <p className="text-2xl font-bold text-aizome py-2">Listen & pick the meaning…</p>
            ) : (
              <>
                <p className="text-4xl sm:text-5xl jp-serif font-bold text-ink">{drillItem.target.word}</p>
                {profile.prefs.showFurigana && (
                  <p className="text-sm text-torii jp-text">{drillItem.target.reading}</p>
                )}
              </>
            )}
            <div className="flex justify-center gap-2 pt-1">
              <AudioButton text={drillItem.target.word} />
              <AudioButton text={drillItem.target.word} rate={0.65} label="0.65×" />
            </div>
          </div>
          <div className="grid gap-2.5">
            {drillItem.options.map((opt, idx) => {
              const correct = opt.id === drillItem.target.id;
              const picked = drillPick === idx;
              let cls = 'border-line bg-surface hover:bg-surface-2 text-ink';
              if (drillPick !== null) {
                if (correct) cls = 'border-matcha bg-matcha/15 text-matcha font-bold';
                else if (picked) cls = 'border-torii bg-torii/15 text-torii';
                else cls = 'border-line opacity-55';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={drillPick !== null}
                  onClick={() => {
                    setDrillPick(idx);
                    setDrillScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
                  }}
                  className={`p-3.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${cls}`}
                >
                  {opt.meaning}
                </button>
              );
            })}
          </div>
          {drillPick !== null && (
            <div className="space-y-3 pt-1">
              <p className="text-xs text-ink-muted jp-text">{drillItem.target.example.jp} — {drillItem.target.example.en}</p>
              <button
                type="button"
                onClick={() => { setDrillPick(null); setDrillSeed((n) => n + 1); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-torii text-white text-sm font-semibold cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> Next Word
              </button>
            </div>
          )}
        </div>
      ) : viewMode === 'list' ? (
        <div className="card-washi overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[680px]">
            <thead className="bg-surface-2 text-[11px] uppercase tracking-wider text-ink-soft">
              <tr>
                <th className="px-4 py-3">Word</th>
                <th className="px-4 py-3">Reading & Pitch</th>
                <th className="px-4 py-3">Meaning</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((v) => {
                const stage = getItemStage(profile, 'vocab', v.id);
                return (
                  <tr key={v.id} className="hover:bg-surface-2/50 transition-colors">
                    <td className="px-4 py-3 font-bold text-base text-ink jp-text">{v.word}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-torii jp-text">{v.reading}</span>
                      {profile.prefs.showPitchAccent && (
                        <div className="mt-1"><PitchAccentGraph reading={v.reading} pitch={v.pitch} compact /></div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-ink-muted">{v.meaning}</td>
                    <td className="px-4 py-3 text-xs text-ink-soft">{v.category}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <AudioButton text={v.word} compact />
                        <button
                          type="button"
                          onClick={() => toggleMastered('vocab', v.id, { level: v.level, front: v.word, reading: v.reading, back: v.meaning })}
                          className={`p-2 rounded-lg border text-xs cursor-pointer ${
                            stage === 'mastered' ? 'border-matcha bg-matcha text-white' : 'border-line hover:bg-surface-2 text-ink-muted'
                          }`}
                          title="Toggle mastered"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((v) => {
            const stage = getItemStage(profile, 'vocab', v.id);
            return (
              <article key={v.id} className="card-washi p-5 flex flex-col gap-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md ${posBadgeColor[v.pos] || 'bg-surface-2 text-ink-muted'}`}>
                        {v.pos}
                      </span>
                      <span className="text-[10px] font-mono text-ink-soft capitalize">{v.register}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-ink jp-serif">{v.word}</h2>
                    {profile.prefs.showFurigana && (
                      <p className="text-xs font-medium text-torii jp-text">{v.reading}</p>
                    )}
                    {profile.prefs.showRomaji && (
                      <p className="text-xs italic text-ink-soft">{v.romaji}</p>
                    )}
                  </div>
                  <div className="flex gap-1">
                    <AudioButton text={v.word} compact />
                    <AudioButton text={v.word} rate={0.65} label="0.65×" className="px-2 py-1 text-[10px]" />
                  </div>
                </div>

                <p className="text-sm font-semibold text-ink">{v.meaning}</p>

                {profile.prefs.showPitchAccent && (
                  <div className="p-2.5 rounded-xl bg-surface-2/80 overflow-x-auto">
                    <PitchAccentGraph reading={v.reading} pitch={v.pitch} />
                  </div>
                )}

                {v.note && (
                  <p className="text-xs text-kincha bg-kincha/10 border border-kincha/25 rounded-lg px-2.5 py-1.5">
                    {v.note}
                  </p>
                )}

                <div className="p-3 rounded-xl border border-line/80 bg-surface-2/40 flex items-start justify-between gap-2 mt-auto">
                  <JapaneseText
                    jp={v.example.jp}
                    reading={v.example.reading}
                    romaji={v.example.romaji}
                    en={v.example.en}
                    size="sm"
                  />
                  <AudioButton text={v.example.jp} compact />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      enqueueCard({
                        itemId: v.id,
                        category: 'vocab',
                        level: v.level,
                        front: v.word,
                        reading: `${v.reading} · ${v.romaji}`,
                        back: v.meaning,
                        subText: v.example.jp,
                      })
                    }
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl border border-line bg-surface hover:bg-surface-2 text-xs font-semibold text-ink cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" /> SRS
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleMastered('vocab', v.id, { level: v.level, front: v.word, reading: v.reading, back: v.meaning })}
                    className={`flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                      stage === 'mastered' ? 'bg-matcha text-white' : 'bg-surface-2 hover:bg-torii hover:text-white text-ink'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" /> {stage === 'mastered' ? 'Mastered' : 'Mark Learned'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
