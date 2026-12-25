import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Languages, PenTool, Search, Sparkles, Type, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { KANA_DATA } from '../../data';
import type { RouteView } from '../../types/curriculum';

interface SearchResult {
  id: string;
  kind: 'kana' | 'kanji' | 'vocab' | 'grammar' | 'reading';
  title: string;
  subtitle: string;
  badge: string;
  route: RouteView;
  param: string;
}

export function GlobalSearch() {
  const { searchOpen, setSearchOpen, levels, ensureAllLevelsLoaded, navigate } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (searchOpen) {
      void ensureAllLevelsLoaded();
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [searchOpen, ensureAllLevelsLoaded]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const out: SearchResult[] = [];

    if (!q) {
      return [
        { id: 'q-kana', kind: 'kana', title: 'Hiragana & Katakana Chart', subtitle: 'Start from absolute zero with audio, match game & tracing', badge: 'KANA', route: 'kana', param: '' },
        { id: 'q-build', kind: 'grammar', title: 'Interactive Sentence Builder', subtitle: 'Assemble Japanese SOV word order from color-coded blocks', badge: 'LAB', route: 'grammar', param: 'builder' },
        { id: 'q-part', kind: 'grammar', title: 'Visual Particle Diagrams', subtitle: 'Master は / が / を / に / へ / で spatially', badge: 'LAB', route: 'grammar', param: 'particles' },
        { id: 'q-conj', kind: 'grammar', title: 'Interactive Conjugation Lab', subtitle: 'Transform verbs & practice typing with romaji auto-convert', badge: 'LAB', route: 'grammar', param: 'conjugation' },
        { id: 'q-exam', kind: 'reading', title: 'JLPT N5–N1 Mock Exams', subtitle: 'Timed quizzes with listening & diagnostics', badge: 'EXAM', route: 'exam', param: '' },
      ];
    }

    for (const k of KANA_DATA) {
      if (out.length >= 30) break;
      if (k.char.includes(q) || k.romaji.toLowerCase() === q || k.exampleWord.meaning.toLowerCase().includes(q)) {
        out.push({
          id: k.id, kind: 'kana', title: `${k.char}  (${k.romaji})`,
          subtitle: `${k.script} · ${k.exampleWord.jp} — ${k.exampleWord.meaning}`,
          badge: 'KANA', route: 'kana', param: k.script,
        });
      }
    }

    for (const pack of Object.values(levels)) {
      if (!pack) continue;
      for (const kj of pack.kanji) {
        if (out.length >= 40) break;
        const hit =
          kj.char.includes(q) ||
          kj.meanings.some((m) => m.toLowerCase().includes(q)) ||
          kj.onyomi.some((o) => o.toLowerCase().includes(q)) ||
          kj.kunyomi.some((k) => k.toLowerCase().includes(q));
        if (hit) {
          out.push({
            id: kj.id, kind: 'kanji', title: `${kj.char} — ${kj.meanings.join(', ')}`,
            subtitle: `On: ${kj.onyomi.join('・') || '—'} · Kun: ${kj.kunyomi.join('・') || '—'}`,
            badge: kj.level, route: 'kanji', param: `${kj.level}:${kj.id}`,
          });
        }
      }
      for (const vb of pack.vocab) {
        if (out.length >= 40) break;
        if (vb.word.includes(q) || vb.reading.includes(q) || vb.romaji.toLowerCase().includes(q) || vb.meaning.toLowerCase().includes(q)) {
          out.push({
            id: vb.id, kind: 'vocab', title: `${vb.word} (${vb.reading})`,
            subtitle: `${vb.meaning} · ${vb.romaji}`,
            badge: vb.level, route: 'vocab', param: vb.level,
          });
        }
      }
      for (const gr of pack.grammar) {
        if (out.length >= 40) break;
        if (gr.pattern.toLowerCase().includes(q) || gr.title.toLowerCase().includes(q) || gr.romaji.toLowerCase().includes(q) || gr.summary.toLowerCase().includes(q)) {
          out.push({
            id: gr.id, kind: 'grammar', title: gr.pattern,
            subtitle: `${gr.title} — ${gr.romaji}`,
            badge: gr.level, route: 'grammar', param: `${gr.level}:${gr.id}`,
          });
        }
      }
      for (const rd of pack.readings) {
        if (rd.title.includes(q) || rd.titleEn.toLowerCase().includes(q) || rd.topic.toLowerCase().includes(q)) {
          out.push({
            id: rd.id, kind: 'reading', title: rd.title,
            subtitle: `${rd.titleEn} · ${rd.topic}`,
            badge: rd.level, route: 'reader', param: `${rd.level}:${rd.id}`,
          });
        }
      }
    }

    return out.slice(0, 20);
  }, [query, levels]);

  if (!searchOpen) return null;

  const iconFor = (kind: SearchResult['kind']) => {
    switch (kind) {
      case 'kana': return Type;
      case 'kanji': return PenTool;
      case 'vocab': return Languages;
      case 'grammar': return Sparkles;
      case 'reading': return BookOpen;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
      <div className="absolute inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setSearchOpen(false)} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Global curriculum search"
        className="relative w-full max-w-xl bg-surface border border-line rounded-2xl shadow-2xl overflow-hidden animate-page"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line">
          <Search className="w-5 h-5 text-ink-soft shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any kanji, meaning, romaji, grammar, or passage..."
            className="flex-1 bg-transparent text-ink text-sm sm:text-base placeholder:text-ink-soft focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="p-1 rounded-lg hover:bg-surface-2 text-ink-soft cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-ink-soft">
              No matches found for “{query}”. Try English meaning, romaji, or Japanese characters.
            </div>
          ) : (
            results.map((r) => {
              const Icon = iconFor(r.kind);
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    navigate(r.route, r.param || null);
                    setSearchOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-2 transition-colors text-left cursor-pointer group"
                >
                  <span className="w-8 h-8 rounded-lg bg-surface-2 border border-line flex items-center justify-center text-ink-muted group-hover:text-torii shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-ink jp-text truncate">{r.title}</p>
                    <p className="text-xs text-ink-soft truncate">{r.subtitle}</p>
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-surface-2 text-ink-muted">
                    {r.badge}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-ink-soft opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
