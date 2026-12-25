import { useEffect, useMemo, useState } from 'react';
import { Check, HelpCircle, Layers, RefreshCw, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { KANA_CONFUSIONS, KANA_DATA, STROKE_RULES } from '../../data';
import { WRITING_SYSTEM_GUIDE } from '../../data/interactive';
import type { KanaItem } from '../../types/curriculum';
import { getItemStage } from '../../utils/progress';
import { speakJapanese } from '../../utils/audio';
import { AudioButton } from '../common/AudioButton';
import { DrawingPad } from '../common/DrawingPad';

type ScriptTab = 'hiragana' | 'katakana' | 'confusions' | 'match' | 'quiz';

export function KanaStudioView() {
  const { profile, routeParam, enqueueCard, toggleMastered, recordStudyMinutes } = useApp();
  const [scriptTab, setScriptTab] = useState<ScriptTab>(
    routeParam === 'katakana' ? 'katakana' : 'hiragana'
  );
  const [group, setGroup] = useState<'basic' | 'dakuten' | 'yoon'>('basic');
  const [selected, setSelected] = useState<KanaItem>(() => KANA_DATA.find((k) => k.script === 'hiragana' && k.romaji === 'a') || KANA_DATA[0]);

  // Quick Recognition Quiz state
  const [quizScript, setQuizScript] = useState<'hiragana' | 'katakana' | 'both'>('hiragana');
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizStats, setQuizStats] = useState({ correct: 0, total: 0 });
  const [showPrimer, setShowPrimer] = useState(false);

  // Hiragana ↔ Katakana Match Game state
  const [matchRound, setMatchRound] = useState(0);
  const [pickedHira, setPickedHira] = useState<string | null>(null);
  const [pickedKata, setPickedKata] = useState<string | null>(null);
  const [matchedRomaji, setMatchedRomaji] = useState<string[]>([]);
  const [matchMistakes, setMatchMistakes] = useState(0);

  const matchPairs = useMemo(() => {
    const basicH = KANA_DATA.filter((k) => k.script === 'hiragana' && k.group === 'basic');
    const basicK = KANA_DATA.filter((k) => k.script === 'katakana' && k.group === 'basic');
    const start = (matchRound * 6) % Math.max(1, basicH.length - 6);
    const sliceH = basicH.slice(start, start + 6);
    const sliceK = sliceH
      .map((h) => basicK.find((k) => k.romaji === h.romaji)!)
      .filter(Boolean)
      .sort((a, b) => ((a.romaji.charCodeAt(0) + matchRound * 3) % 11) - ((b.romaji.charCodeAt(0) + matchRound * 3) % 11));
    return { hiragana: sliceH, katakana: sliceK };
  }, [matchRound]);

  const checkMatch = (hRomaji: string | null, kRomaji: string | null) => {
    if (!hRomaji || !kRomaji) return;
    if (hRomaji === kRomaji) {
      setMatchedRomaji((prev) => {
        const next = [...prev, hRomaji];
        if (next.length === 6) recordStudyMinutes(0.5, 18);
        return next;
      });
      speakJapanese(matchPairs.hiragana.find((h) => h.romaji === hRomaji)?.char || '');
    } else {
      setMatchMistakes((m) => m + 1);
    }
    window.setTimeout(() => {
      setPickedHira(null);
      setPickedKata(null);
    }, 240);
  };

  const filteredKana = useMemo(() => {
    const target = scriptTab === 'katakana' ? 'katakana' : 'hiragana';
    return KANA_DATA.filter((k) => k.script === target && k.group === group);
  }, [scriptTab, group]);

  const quizRound = useMemo(() => {
    const pool = KANA_DATA.filter(
      (k) => k.group === 'basic' && (quizScript === 'both' || k.script === quizScript)
    );
    // Deterministic-friendly pseudo-random using quizSeed
    const pick = (offset: number) => pool[(quizSeed * 13 + offset * 7 + Math.floor(Math.sin(quizSeed + offset) * 100 + 100)) % pool.length];
    const target = pick(1);
    const distractors: KanaItem[] = [];
    let attempt = 2;
    while (distractors.length < 3 && attempt < 40) {
      const c = pick(attempt++);
      if (c.romaji !== target.romaji && !distractors.some((d) => d.romaji === c.romaji)) {
        distractors.push(c);
      }
    }
    const opts = [target, ...distractors].sort((a, b) => a.romaji.localeCompare(b.romaji));
    return { target, options: opts };
  }, [quizSeed, quizScript]);

  const handleSelectTile = (k: KanaItem) => {
    setSelected(k);
    speakJapanese(k.char, { rate: 0.85 });
  };

  const handleSwitchScript = (tab: ScriptTab) => {
    setScriptTab(tab);
    if (tab === 'hiragana' || tab === 'katakana') {
      const first = KANA_DATA.find((k) => k.script === tab && k.group === group);
      if (first) setSelected(first);
    }
  };

  // Keyboard shortcuts (1-4 & Enter) for fast Quick Drill practice
  useEffect(() => {
    if (scriptTab !== 'quiz') return;
    const onKey = (e: KeyboardEvent) => {
      if (quizAnswer === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opt = quizRound.options[idx];
        if (!opt) return;
        const isCorrect = opt.romaji === quizRound.target.romaji;
        setQuizAnswer(idx);
        setQuizStats((st) => ({ correct: st.correct + (isCorrect ? 1 : 0), total: st.total + 1 }));
        if (isCorrect) recordStudyMinutes(0.2, 5);
        speakJapanese(quizRound.target.char);
      } else if (quizAnswer !== null && (e.key === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        setQuizAnswer(null);
        setQuizSeed((n) => n + 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [scriptTab, quizAnswer, quizRound, recordStudyMinutes]);

  const selectedStage = getItemStage(profile, 'kana', selected.id);

  return (
    <div className="space-y-6 animate-page">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-torii uppercase tracking-wider">Stage 0 · Visual Script Studio</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">Kana Lab (仮名)</h1>
          <p className="text-sm text-ink-muted mt-1">
            Tap any character to hear it, play the script match game, or trace directly on the grid pad.
            <button
              type="button"
              onClick={() => setShowPrimer((p) => !p)}
              className="ml-2 text-xs font-semibold text-torii hover:underline cursor-pointer"
            >
              {showPrimer ? 'Hide 3-Script Guide' : 'How do the 3 scripts work?'}
            </button>
          </p>
        </div>

        {/* Script Tabs */}
        <div className="flex flex-nowrap overflow-x-auto max-w-full gap-1 bg-surface-2 p-1 rounded-xl border border-line self-start shrink-0">
          {([
            ['hiragana', 'Hiragana あ'],
            ['katakana', 'Katakana ア'],
            ['confusions', 'Look-Alikes'],
            ['match', 'Match Game'],
            ['quiz', 'Quick Drill'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSwitchScript(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                scriptTab === id ? 'bg-surface text-torii shadow-sm' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Script Beginner Visual Primer */}
      {showPrimer && (
        <div className="grid md:grid-cols-3 gap-3 animate-page">
          {WRITING_SYSTEM_GUIDE.map((g) => (
            <div key={g.script} className="card-washi p-4 space-y-2 border-t-4" style={{ borderTopColor: g.color }}>
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-ink">{g.script}</h2>
                <span className="text-xs jp-serif font-bold" style={{ color: g.color }}>{g.jp}</span>
              </div>
              <p className="text-lg jp-text font-semibold text-ink bg-surface-2 rounded-xl px-3 py-2 text-center">{g.sample}</p>
              <p className="text-xs text-ink-muted"><strong className="text-ink">Used for:</strong> {g.role}</p>
              <p className="text-[11px] text-ink-soft">{g.when}</p>
            </div>
          ))}
        </div>
      )}

      {(scriptTab === 'hiragana' || scriptTab === 'katakana') && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Kana Chart Matrix */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                {([
                  ['basic', 'Basic (46)'],
                  ['dakuten', 'Dakuten / P (25)'],
                  ['yoon', 'Yōon Blends (33)'],
                ] as const).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setGroup(id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                      group === id ? 'border-torii bg-torii/10 text-torii' : 'border-line bg-surface text-ink-muted hover:bg-surface-2'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-ink-soft inline-flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5" /> Tap tile to listen
              </span>
            </div>

            <div className="card-washi p-4">
              <div className="grid grid-cols-5 sm:grid-cols-5 gap-2">
                {filteredKana.map((item) => {
                  const isSel = selected.id === item.id;
                  const stage = getItemStage(profile, 'kana', item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectTile(item)}
                      className={`relative rounded-xl p-2.5 sm:p-3 border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        isSel
                          ? 'border-torii bg-torii/10 shadow-sm scale-[1.03]'
                          : stage === 'mastered'
                            ? 'border-matcha/40 bg-matcha/5 hover:border-matcha'
                            : 'border-line bg-surface hover:bg-surface-2 hover:border-ink-soft/40'
                      }`}
                    >
                      {stage === 'mastered' && (
                        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-matcha" aria-label="Mastered" />
                      )}
                      <span className="text-xl sm:text-2xl jp-serif font-bold text-ink leading-tight">{item.char}</span>
                      <span className="text-[11px] font-mono text-ink-soft mt-0.5">{item.romaji}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Golden Stroke Order Rules Reference */}
            <div className="card-subtle p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">7 Golden Stroke-Order Principles</p>
              <div className="grid sm:grid-cols-2 gap-2">
                {STROKE_RULES.map((rule) => (
                  <div key={rule.id} className="flex items-center gap-2.5 p-2 rounded-lg bg-surface border border-line/70">
                    <span className="w-8 h-8 rounded-lg bg-torii/10 text-torii flex items-center justify-center jp-serif font-bold shrink-0">
                      {rule.example}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-ink truncate">{rule.id}. {rule.title}</p>
                      <p className="text-[11px] text-ink-soft truncate">{rule.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Inspector & Tracing Pad */}
          <aside className="lg:col-span-5 lg:sticky lg:top-20 card-washi p-5 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-16 h-16 rounded-2xl bg-torii/10 text-torii flex items-center justify-center jp-serif font-bold text-4xl">
                  {selected.char}
                </span>
                <div>
                  <p className="text-2xl font-mono font-bold text-ink">{selected.romaji}</p>
                  <p className="text-xs text-ink-soft capitalize">{selected.script} · {selected.strokes} stroke{selected.strokes === 1 ? '' : 's'}</p>
                </div>
              </div>
              <div className="flex gap-1.5">
                <AudioButton text={selected.char} compact />
                <AudioButton text={selected.char} rate={0.65} label="Slow" />
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="p-3 rounded-xl bg-surface-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-torii mb-0.5 inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Visual Mnemonic
                </p>
                <p className="text-ink leading-relaxed">{selected.mnemonic}</p>
              </div>
              <div className="p-3 rounded-xl bg-surface-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-aizome mb-0.5">Mouth & Pronunciation Tip</p>
                <p className="text-ink-muted leading-relaxed">{selected.mouthTip}</p>
              </div>
              <div className="p-3 rounded-xl border border-line flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Example Word</p>
                  <p className="text-base font-bold text-ink jp-text">
                    {selected.exampleWord.jp}{' '}
                    <span className="text-xs font-normal text-torii">({selected.exampleWord.reading})</span>
                  </p>
                  <p className="text-xs text-ink-muted">{selected.exampleWord.romaji} — {selected.exampleWord.meaning}</p>
                </div>
                <AudioButton text={selected.exampleWord.jp} compact />
              </div>
            </div>

            <div className="pt-1 border-t border-line">
              <p className="text-xs font-semibold text-ink-soft text-center mb-3">Trace {selected.char} with your mouse, finger, or stylus</p>
              <DrawingPad char={selected.char} size={220} />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  enqueueCard({
                    itemId: selected.id,
                    category: 'kana',
                    level: 'KANA',
                    front: selected.char,
                    reading: selected.romaji,
                    back: `${selected.romaji.toUpperCase()} — ${selected.exampleWord.jp} (${selected.exampleWord.meaning})`,
                    subText: selected.mnemonic,
                  })
                }
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-line bg-surface hover:bg-surface-2 text-xs font-semibold text-ink cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" /> Add to SRS
              </button>
              <button
                type="button"
                onClick={() =>
                  toggleMastered('kana', selected.id, {
                    level: 'KANA',
                    front: selected.char,
                    reading: selected.romaji,
                    back: `${selected.romaji.toUpperCase()} (${selected.exampleWord.meaning})`,
                  })
                }
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                  selectedStage === 'mastered'
                    ? 'bg-matcha text-white'
                    : 'bg-torii hover:bg-torii-hover text-white'
                }`}
              >
                <Check className="w-3.5 h-3.5" /> {selectedStage === 'mastered' ? 'Mastered' : 'Mark Learned'}
              </button>
            </div>
          </aside>
        </div>
      )}

      {scriptTab === 'confusions' && (
        <div className="grid md:grid-cols-2 gap-4">
          {KANA_CONFUSIONS.map((pair) => (
            <div key={pair.id} className="card-washi p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-surface-2 text-ink-muted">
                  {pair.script} look-alike
                </span>
                <HelpCircle className="w-4 h-4 text-ink-soft" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[0, 1].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => speakJapanese(pair.chars[idx])}
                    className="p-4 rounded-2xl bg-surface-2 hover:bg-torii/10 border border-line hover:border-torii/40 text-center transition-colors cursor-pointer"
                  >
                    <p className="text-5xl jp-serif font-bold text-ink">{pair.chars[idx]}</p>
                    <p className="text-sm font-mono font-bold text-torii mt-1">{pair.readings[idx]}</p>
                    <p className="text-[11px] text-ink-soft mt-1">{pair.examples[idx]}</p>
                  </button>
                ))}
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{pair.visualTip}</p>
            </div>
          ))}
        </div>
      )}

      {scriptTab === 'match' && (
        <div className="max-w-2xl mx-auto card-washi p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-ink">Hiragana ↔ Katakana Speed Match</h2>
              <p className="text-xs text-ink-muted">Tap matching sound pairs to lock both scripts into memory together.</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-matcha font-bold">{matchedRomaji.length}/6</span>
              <span className="text-ink-soft">Misses: {matchMistakes}</span>
            </div>
          </div>

          {matchedRomaji.length === 6 ? (
            <div className="py-8 text-center space-y-3 animate-page">
              <span className="w-14 h-14 rounded-2xl bg-matcha/15 text-matcha inline-flex items-center justify-center">
                <Trophy className="w-7 h-7" />
              </span>
              <h3 className="text-xl font-bold text-ink">Round Cleared! (+18 XP)</h3>
              <p className="text-sm text-ink-muted">
                {matchMistakes === 0 ? 'Flawless memory — zero misses!' : `Finished with ${matchMistakes} miss${matchMistakes === 1 ? '' : 'es'}.`}
              </p>
              <button
                type="button"
                onClick={() => { setMatchRound((r) => r + 1); setMatchedRomaji([]); setMatchMistakes(0); setPickedHira(null); setPickedKata(null); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-torii hover:bg-torii-hover text-white text-sm font-semibold cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> Next 6 Pairs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-torii text-center">Hiragana (Native)</p>
                {matchPairs.hiragana.map((h) => {
                  const done = matchedRomaji.includes(h.romaji);
                  const active = pickedHira === h.romaji;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      disabled={done}
                      onClick={() => {
                        setPickedHira(h.romaji);
                        speakJapanese(h.char, { rate: 0.85 });
                        if (pickedKata) checkMatch(h.romaji, pickedKata);
                      }}
                      className={`w-full py-3 rounded-xl border text-3xl jp-serif font-bold transition-all cursor-pointer ${
                        done
                          ? 'border-matcha/30 bg-matcha/10 text-matcha opacity-50'
                          : active
                            ? 'border-torii bg-torii/15 text-torii scale-[1.03]'
                            : 'border-line bg-surface hover:bg-surface-2 text-ink'
                      }`}
                    >
                      {h.char}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-aizome text-center">Katakana (Loanwords)</p>
                {matchPairs.katakana.map((k) => {
                  const done = matchedRomaji.includes(k.romaji);
                  const active = pickedKata === k.romaji;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      disabled={done}
                      onClick={() => {
                        setPickedKata(k.romaji);
                        speakJapanese(k.char, { rate: 0.85 });
                        if (pickedHira) checkMatch(pickedHira, k.romaji);
                      }}
                      className={`w-full py-3 rounded-xl border text-3xl jp-serif font-bold transition-all cursor-pointer ${
                        done
                          ? 'border-matcha/30 bg-matcha/10 text-matcha opacity-50'
                          : active
                            ? 'border-aizome bg-aizome/15 text-aizome scale-[1.03]'
                            : 'border-line bg-surface hover:bg-surface-2 text-ink'
                      }`}
                    >
                      {k.char}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {scriptTab === 'quiz' && (
        <div className="max-w-lg mx-auto card-washi p-6 sm:p-8 space-y-6 text-center">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1 bg-surface-2 p-1 rounded-lg">
              {(['hiragana', 'katakana', 'both'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => { setQuizScript(s); setQuizAnswer(null); setQuizSeed((n) => n + 1); }}
                  className={`px-2.5 py-1 rounded text-xs font-semibold capitalize cursor-pointer ${
                    quizScript === s ? 'bg-surface text-torii shadow-sm' : 'text-ink-soft'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <span className="text-xs font-mono text-ink-muted">
              Score: <strong className="text-matcha">{quizStats.correct}</strong>/{quizStats.total}
            </span>
          </div>

          <div className="py-4 space-y-2">
            <p className="text-xs uppercase tracking-wider text-ink-soft">Which sound is this character?</p>
            <p className="text-8xl jp-serif font-bold text-ink">{quizRound.target.char}</p>
            <div className="flex justify-center pt-1">
              <AudioButton text={quizRound.target.char} label="Hear hint" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {quizRound.options.map((opt, idx) => {
              const isCorrect = opt.romaji === quizRound.target.romaji;
              const picked = quizAnswer === idx;
              let cls = 'border-line bg-surface hover:bg-surface-2 text-ink';
              if (quizAnswer !== null) {
                if (isCorrect) cls = 'border-matcha bg-matcha/15 text-matcha font-bold';
                else if (picked) cls = 'border-torii bg-torii/15 text-torii';
                else cls = 'border-line bg-surface-2/50 text-ink-soft opacity-60';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={quizAnswer !== null}
                  onClick={() => {
                    setQuizAnswer(idx);
                    setQuizStats((st) => ({ correct: st.correct + (isCorrect ? 1 : 0), total: st.total + 1 }));
                    if (isCorrect) recordStudyMinutes(0.2, 5);
                    speakJapanese(quizRound.target.char);
                  }}
                  className={`py-4 rounded-xl border text-lg font-mono font-semibold transition-colors cursor-pointer ${cls}`}
                >
                  {opt.romaji}
                </button>
              );
            })}
          </div>

          {quizAnswer !== null && (
            <div className="space-y-3 pt-1">
              <p className="text-xs text-ink-muted">{quizRound.target.mnemonic}</p>
              <button
                type="button"
                onClick={() => { setQuizAnswer(null); setQuizSeed((n) => n + 1); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-torii hover:bg-torii-hover text-white text-sm font-semibold cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> Next Character
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
