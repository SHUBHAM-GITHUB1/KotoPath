import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Eye, Layers, Plus, RotateCw, Trash2, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getLeechCards, isCardDue, previewIntervals, type ReviewGrade } from '../../utils/srs';
import type { ItemCategory, JLPTLevel } from '../../types/curriculum';
import { speakJapanese } from '../../utils/audio';
import { AudioButton } from '../common/AudioButton';

type DeckFilter = 'due' | 'all' | 'weak' | 'custom';
type StudyDirection = 'jp-to-en' | 'en-to-jp' | 'audio';

export function ReviewView() {
  const { profile, routeParam, reviewCard, enqueueCard, removeCustomCard, pushToast, navigate } = useApp();
  const [filter, setFilter] = useState<DeckFilter>(routeParam === 'weak' ? 'weak' : 'due');
  const [direction, setDirection] = useState<StudyDirection>('jp-to-en');
  const [flipped, setFlipped] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);

  // Custom Card Form
  const [cFront, setCFront] = useState('');
  const [cRead, setCRead] = useState('');
  const [cBack, setCBack] = useState('');
  const [cLevel, setCLevel] = useState<JLPTLevel>('N5');

  const queue = useMemo(() => {
    const all = Object.values(profile.cards);
    if (filter === 'due') return all.filter((c) => isCardDue(c)).sort((a, b) => a.due - b.due);
    if (filter === 'weak') return getLeechCards(profile.cards);
    if (filter === 'custom') return all.filter((c) => c.isCustom);
    return all.sort((a, b) => a.due - b.due);
  }, [profile.cards, filter]);

  const currentCard = queue[0];
  const previews = useMemo(() => (currentCard ? previewIntervals(currentCard) : null), [currentCard]);

  const handleGrade = (grade: ReviewGrade) => {
    if (!currentCard) return;
    const { label, xpEarned } = reviewCard(currentCard.id, grade);
    setFlipped(false);
    setSessionCount((n) => n + 1);
    pushToast(`Scheduled in ${label} (+${xpEarned} XP)`, grade >= 3 ? 'success' : 'accent');
  };

  // Keyboard shortcuts: Space to reveal, 1-4 to grade, A to hear audio
  useEffect(() => {
    if (!currentCard || showAddForm) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key.toLowerCase() === 'a') {
        speakJapanese(currentCard.front);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        handleGrade(Number(e.key) as ReviewGrade);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Auto-play audio when card appears in Audio mode
  useEffect(() => {
    if (currentCard && (direction === 'audio' || profile.prefs.autoPlayAudio)) {
      speakJapanese(currentCard.front, { rate: 0.9 });
    }
  }, [currentCard?.id, direction, profile.prefs.autoPlayAudio]);

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cFront.trim() || !cBack.trim()) return;
    enqueueCard({
      itemId: `custom-${Date.now()}`,
      category: 'vocab' as ItemCategory,
      level: cLevel,
      front: cFront.trim(),
      reading: cRead.trim() || undefined,
      back: cBack.trim(),
      isCustom: true,
    });
    setCFront('');
    setCRead('');
    setCBack('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 animate-page max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-torii uppercase tracking-wider">SM-2 Spaced Repetition Engine</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">SRS Review (復習)</h1>
          <p className="text-sm text-ink-muted mt-1">
            Keyboard ready: <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-surface-2 border border-line">Space</kbd> flip ·{' '}
            <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-surface-2 border border-line">1–4</kbd> grade ·{' '}
            <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-surface-2 border border-line">A</kbd> audio
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm((s) => !s)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-line bg-surface hover:bg-surface-2 text-xs font-semibold text-ink cursor-pointer self-start"
        >
          <Plus className="w-4 h-4 text-torii" /> Add Custom Card
        </button>
      </div>

      {/* Add Custom Flashcard Form */}
      {showAddForm && (
        <form onSubmit={handleCreateCustom} className="card-washi p-5 space-y-3 animate-page">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Create Custom SRS Card</p>
          <div className="grid sm:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={cFront}
              onChange={(e) => setCFront(e.target.value)}
              placeholder="Front (Japanese word / kanji)"
              className="px-3 py-2 rounded-xl border border-line bg-surface-2 text-sm jp-text text-ink focus:outline-none focus:border-torii"
            />
            <input
              type="text"
              value={cRead}
              onChange={(e) => setCRead(e.target.value)}
              placeholder="Reading / hint (optional)"
              className="px-3 py-2 rounded-xl border border-line bg-surface-2 text-sm jp-text text-ink focus:outline-none focus:border-torii"
            />
            <select
              value={cLevel}
              onChange={(e) => setCLevel(e.target.value as JLPTLevel)}
              aria-label="Card JLPT level"
              className="px-3 py-2 rounded-xl border border-line bg-surface-2 text-sm font-mono text-ink"
            >
              {(['N5', 'N4', 'N3', 'N2', 'N1'] as JLPTLevel[]).map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <input
            type="text"
            required
            value={cBack}
            onChange={(e) => setCBack(e.target.value)}
            placeholder="Meaning / answer on back of card"
            className="w-full px-3 py-2 rounded-xl border border-line bg-surface-2 text-sm text-ink focus:outline-none focus:border-torii"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowAddForm(false)} className="px-3 py-1.5 text-xs text-ink-soft cursor-pointer">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-torii text-white text-xs font-semibold cursor-pointer">Save Card</button>
          </div>
        </form>
      )}

      {/* Filter & Study Mode Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 bg-surface-2 p-1 rounded-xl border border-line">
          {([
            ['due', 'Due Now'],
            ['weak', 'Weak / Leeches'],
            ['all', 'All Cards'],
            ['custom', 'Custom'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => { setFilter(id); setFlipped(false); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                filter === id ? 'bg-surface text-torii shadow-sm' : 'text-ink-muted'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex gap-1 bg-surface-2 p-1 rounded-xl border border-line text-xs">
          {([
            ['jp-to-en', 'JP → EN'],
            ['en-to-jp', 'EN → JP'],
            ['audio', 'Audio'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => { setDirection(id); setFlipped(false); }}
              className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                direction === id ? 'bg-surface text-aizome shadow-sm' : 'text-ink-soft'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Review Stage */}
      {!currentCard ? (
        <div className="card-washi p-10 text-center space-y-4">
          <span className="w-14 h-14 rounded-2xl bg-matcha/15 text-matcha inline-flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </span>
          <h2 className="text-xl font-bold text-ink">
            {filter === 'due' ? 'You’re all caught up!' : 'No cards in this filter yet'}
          </h2>
          <p className="text-sm text-ink-muted max-w-md mx-auto">
            {sessionCount > 0 ? `Great focus — you completed ${sessionCount} review${sessionCount === 1 ? '' : 's'} this session. ` : ''}
            Queue new characters, kanji, vocabulary, or grammar from any studio to keep growing your memory deck.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => navigate('kana')}
              className="px-4 py-2 rounded-xl bg-torii text-white text-xs font-semibold cursor-pointer"
            >
              Explore Kana Lab
            </button>
            <button
              type="button"
              onClick={() => navigate('kanji')}
              className="px-4 py-2 rounded-xl border border-line bg-surface hover:bg-surface-2 text-ink text-xs font-semibold cursor-pointer"
            >
              Browse Kanji
            </button>
            <button
              type="button"
              onClick={() => navigate('vocab')}
              className="px-4 py-2 rounded-xl border border-line bg-surface hover:bg-surface-2 text-ink text-xs font-semibold cursor-pointer"
            >
              Browse Vocabulary
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-ink-soft">
            <span>{queue.length} remaining in queue</span>
            <span>Session reviewed: <strong className="text-ink">{sessionCount}</strong></span>
          </div>

          {/* 3D-feel Flashcard */}
          <div
            onClick={() => setFlipped((f) => !f)}
            className="card-washi min-h-[300px] sm:min-h-[340px] p-6 sm:p-10 flex flex-col justify-between cursor-pointer hover:border-torii/50 transition-all select-none"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded-md bg-torii/10 text-torii">
                  {currentCard.level}
                </span>
                <span className="text-[11px] font-mono uppercase text-ink-soft">{currentCard.category}</span>
                {currentCard.lapses >= 2 && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-kincha/15 text-kincha">
                    <Zap className="w-3 h-3" /> Leech ({currentCard.lapses})
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <AudioButton text={currentCard.front} compact />
                {currentCard.isCustom && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); removeCustomCard(currentCard.id); }}
                    title="Delete custom card"
                    className="h-8 w-8 rounded-lg border border-line hover:text-torii flex items-center justify-center text-ink-soft cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="py-8 text-center space-y-3">
              {direction === 'audio' && !flipped ? (
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-torii/10 flex items-center justify-center text-torii">
                    <AudioButton text={currentCard.front} compact className="scale-125 border-0 bg-transparent" />
                  </div>
                  <p className="text-sm text-ink-muted">Listen carefully — tap card or press Space to reveal</p>
                </div>
              ) : direction === 'en-to-jp' && !flipped ? (
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider text-ink-soft">Recall in Japanese</p>
                  <p className="text-2xl sm:text-3xl font-bold text-ink">{currentCard.back}</p>
                </div>
              ) : (
                <>
                  <p className="text-5xl sm:text-6xl jp-serif font-bold text-ink">{currentCard.front}</p>
                  {(flipped || profile.prefs.showFurigana) && currentCard.reading && (
                    <p className="text-sm font-medium text-torii jp-text">{currentCard.reading}</p>
                  )}
                </>
              )}

              {flipped && (
                <div className="pt-4 mt-4 border-t border-line space-y-2 animate-page">
                  <p className="text-lg sm:text-xl font-bold text-ink">{currentCard.back}</p>
                  {currentCard.subText && (
                    <p className="text-sm text-ink-muted jp-text max-w-lg mx-auto leading-relaxed">{currentCard.subText}</p>
                  )}
                  <p className="text-[11px] font-mono text-ink-soft pt-1">
                    Ease {currentCard.ease.toFixed(2)} · Reps {currentCard.reps} · Lapses {currentCard.lapses}
                  </p>
                </div>
              )}
            </div>

            <div className="text-center text-xs text-ink-soft inline-flex items-center justify-center gap-1.5">
              {flipped ? <RotateCw className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{flipped ? 'Rate how well you remembered below' : 'Tap card or press Space to reveal answer'}</span>
            </div>
          </div>

          {/* Grading Buttons */}
          {flipped && previews && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 animate-page">
              {([
                [1, 'Again', 'bg-torii/10 border-torii/40 text-torii hover:bg-torii hover:text-white'],
                [2, 'Hard', 'bg-kincha/10 border-kincha/40 text-kincha hover:bg-kincha hover:text-white'],
                [3, 'Good', 'bg-matcha/10 border-matcha/40 text-matcha hover:bg-matcha hover:text-white'],
                [4, 'Easy', 'bg-aizome/10 border-aizome/40 text-aizome hover:bg-aizome hover:text-white'],
              ] as const).map(([grade, label, cls]) => (
                <button
                  key={grade}
                  type="button"
                  onClick={() => handleGrade(grade)}
                  className={`py-3 px-2 rounded-2xl border transition-colors cursor-pointer flex flex-col items-center gap-0.5 ${cls}`}
                >
                  <span className="font-bold text-sm">{grade}. {label}</span>
                  <span className="text-[11px] font-mono opacity-85">{previews[grade]}</span>
                </button>
              ))}
            </div>
          )}

          {filter === 'custom' && queue.length > 0 && (
            <div className="text-center text-xs text-ink-soft inline-flex items-center gap-1 w-full justify-center">
              <Layers className="w-3.5 h-3.5" /> Showing {queue.length} custom flashcard(s).
            </div>
          )}
        </div>
      )}
    </div>
  );
}
