import { useEffect, useState } from 'react';
import { AlertTriangle, Check, CheckCircle2, Download, Plus, RotateCcw, Trash2, Upload, User, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { JLPTLevel } from '../../types/curriculum';
import { exportProfileJSON, importProfileJSON } from '../../utils/storage';
import { JLPT_ORDER } from '../../utils/progress';
import {
  getVoiceDiagnostics,
  setPreferredVoiceURI,
  speakJapanese,
  subscribeVoicesChanged,
  type VoiceDiagnostics,
} from '../../utils/audio';

const AVATAR_CHARS = ['道', '桜', '空', '星', '海', '山', '風', '学'];

export function SettingsView() {
  const {
    store,
    profile,
    updatePrefs,
    updateGoals,
    createAndSwitchProfile,
    switchProfile,
    deleteProfile,
    importProfile,
    resetActiveProfile,
    enqueueCard,
    pushToast,
  } = useApp();

  const [newName, setNewName] = useState('');
  const [newChar, setNewChar] = useState('桜');
  const [newLevel, setNewLevel] = useState<JLPTLevel>('N5');
  const [confirmReset, setConfirmReset] = useState(false);
  const [voiceDiag, setVoiceDiag] = useState<VoiceDiagnostics>(() => getVoiceDiagnostics());
  const [testingVoice, setTestingVoice] = useState(false);

  useEffect(() => {
    const sync = () => setVoiceDiag(getVoiceDiagnostics());
    sync();
    const unsub = subscribeVoicesChanged(sync);
    const t = window.setTimeout(sync, 400);
    return () => { unsub(); window.clearTimeout(t); };
  }, []);

  const handleExport = () => {
    const json = exportProfileJSON(profile);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kotopath-${profile.name.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Exported JSON backup successfully!', 'success');
  };

  const handleImportProfile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importProfileJSON(text);
    if (res.ok) importProfile(res.profile);
    else pushToast(res.error, 'accent');
    e.target.value = '';
  };

  const handleImportCustomDeck = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as { front?: string; reading?: string; back?: string; level?: JLPTLevel }[];
      if (!Array.isArray(parsed)) throw new Error('Expected JSON array');
      let added = 0;
      for (const row of parsed.slice(0, 500)) {
        if (row.front && row.back) {
          enqueueCard(
            {
              itemId: `imp-${Date.now()}-${added}`,
              category: 'vocab',
              level: JLPT_ORDER.includes(row.level as JLPTLevel) ? (row.level as JLPTLevel) : profile.currentLevel,
              front: String(row.front),
              reading: row.reading ? String(row.reading) : undefined,
              back: String(row.back),
              isCustom: true,
            },
            true
          );
          added += 1;
        }
      }
      pushToast(`Imported ${added} custom flashcards!`, 'success');
    } catch {
      pushToast('Invalid deck JSON. Use array of { front, reading?, back, level? }.', 'accent');
    }
    e.target.value = '';
  };

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    createAndSwitchProfile(newName.trim(), newChar, newLevel);
    setNewName('');
  };

  return (
    <div className="space-y-6 animate-page max-w-4xl">
      <div>
        <p className="text-xs font-mono font-semibold text-torii uppercase tracking-wider">Personalization & Data</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">Profiles & Settings (設定)</h1>
        <p className="text-sm text-ink-muted mt-1">
          Tailor scaffolding for any skill level, share this device with family profiles, import custom decks, or back up your progress.
        </p>
      </div>

      {/* Multi-Profile Manager */}
      <section className="card-washi p-6 space-y-5">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-torii" />
          <h2 className="text-lg font-bold text-ink">Learner Profiles</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {store.profiles.map((p) => {
            const active = p.id === profile.id;
            return (
              <div
                key={p.id}
                className={`p-4 rounded-2xl border flex items-center gap-3 ${
                  active ? 'border-torii bg-torii/5' : 'border-line bg-surface-2/50'
                }`}
              >
                <span className="w-11 h-11 rounded-full bg-surface border border-line flex items-center justify-center jp-serif font-bold text-xl text-torii shrink-0">
                  {p.avatarChar}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-sm text-ink truncate">{p.name}</p>
                  <p className="text-[11px] font-mono text-ink-soft">{p.currentLevel} · {p.xp} XP</p>
                </div>
                {active ? (
                  <span className="p-1.5 rounded-full bg-torii text-white"><Check className="w-3.5 h-3.5" /></span>
                ) : (
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => switchProfile(p.id)}
                      className="px-2.5 py-1 rounded-lg bg-surface border border-line text-[11px] font-semibold cursor-pointer"
                    >
                      Use
                    </button>
                    {store.profiles.length > 1 && (
                      <button
                        type="button"
                        onClick={() => deleteProfile(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="p-1.5 rounded-lg text-ink-soft hover:text-torii cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <form onSubmit={handleCreateProfile} className="pt-3 border-t border-line flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[160px]">
            <label htmlFor="prof-name" className="block text-[11px] font-semibold text-ink-soft mb-1">Add New Profile</label>
            <input
              id="prof-name"
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Name (e.g. Kenji)"
              className="w-full px-3 py-2 rounded-xl border border-line bg-surface-2 text-sm text-ink focus:outline-none focus:border-torii"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-ink-soft mb-1">Stamp</label>
            <div className="flex gap-1">
              {AVATAR_CHARS.slice(0, 5).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setNewChar(ch)}
                  className={`w-9 h-9 rounded-lg border jp-serif font-bold text-sm cursor-pointer ${
                    newChar === ch ? 'border-torii bg-torii/10 text-torii' : 'border-line bg-surface text-ink-muted'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="prof-lvl" className="block text-[11px] font-semibold text-ink-soft mb-1">Start</label>
            <select
              id="prof-lvl"
              value={newLevel}
              onChange={(e) => setNewLevel(e.target.value as JLPTLevel)}
              className="px-3 py-2 rounded-xl border border-line bg-surface-2 text-sm font-mono text-ink"
            >
              {JLPT_ORDER.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-torii hover:bg-torii-hover text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Create
          </button>
        </form>
      </section>

      {/* Learning Scaffolding & Accessibility */}
      <section className="card-washi p-6 space-y-4">
        <h2 className="text-lg font-bold text-ink">Learning Scaffolds & Accessibility</h2>
        <p className="text-xs text-ink-muted">Beginners keep Furigana & Romaji ON; advanced N2/N1 learners turn them OFF for pure immersion.</p>

        <div className="grid sm:grid-cols-2 gap-3">
          {([
            ['showFurigana', 'Show Furigana Readings', 'Display kana pronunciation below kanji'],
            ['showRomaji', 'Show Romaji Hints', 'Latin spelling guide for beginners'],
            ['showEnglish', 'Show English Translations', 'Toggle off to force direct Japanese comprehension'],
            ['showPitchAccent', 'Show Pitch Accent Graphs', 'Draw Tokyo High/Low contour SVGs on words'],
            ['autoPlayAudio', 'Auto-Play Flashcard Audio', 'Speak Japanese automatically when a review card loads'],
          ] as const).map(([key, title, desc]) => {
            const on = profile.prefs[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => updatePrefs({ [key]: !on })}
                className="p-3.5 rounded-xl border border-line bg-surface-2/50 hover:bg-surface-2 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div>
                  <p className="text-sm font-bold text-ink">{title}</p>
                  <p className="text-xs text-ink-soft">{desc}</p>
                </div>
                <span className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${on ? 'bg-torii' : 'bg-line'}`}>
                  <span className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-5' : ''}`} />
                </span>
              </button>
            );
          })}

          <div className="p-3.5 rounded-xl border border-line bg-surface-2/50 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-ink">Japanese Text Size</p>
              <p className="text-xs text-ink-soft">Scale kana & kanji readability</p>
            </div>
            <div className="flex gap-1">
              {[0.9, 1, 1.15, 1.3].map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => updatePrefs({ jpScale: sc })}
                  className={`px-2 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    profile.prefs.jpScale === sc ? 'border-torii bg-torii text-white' : 'border-line bg-surface text-ink-muted'
                  }`}
                >
                  {Math.round(sc * 100)}%
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Audio & Japanese Voice Diagnostics */}
      <section className="card-washi p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-aizome" />
            <h2 className="text-lg font-bold text-ink">Audio & Japanese Voice</h2>
          </div>
          {voiceDiag.hasJapanese ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-matcha/10 text-matcha">
              <CheckCircle2 className="w-3.5 h-3.5" /> Ready: {voiceDiag.activeVoice?.name}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-kincha/15 text-kincha">
              <AlertTriangle className="w-3.5 h-3.5" /> No Japanese voice detected
            </span>
          )}
        </div>

        <p className="text-xs text-ink-muted">
          Detected <strong>{voiceDiag.totalVoices}</strong> browser/OS voice{voiceDiag.totalVoices === 1 ? '' : 's'} ({voiceDiag.jaVoices.length} Japanese <code className="font-mono">ja-JP</code>).
        </p>

        {voiceDiag.hasJapanese ? (
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[220px]">
              <label htmlFor="ja-voice-select" className="block text-[11px] font-semibold text-ink-soft mb-1">
                Preferred Japanese Voice
              </label>
              <select
                id="ja-voice-select"
                value={voiceDiag.activeVoice?.uri ?? ''}
                onChange={(e) => {
                  setPreferredVoiceURI(e.target.value || null);
                  setVoiceDiag(getVoiceDiagnostics());
                }}
                className="w-full px-3 py-2 rounded-xl border border-line bg-surface-2 text-sm text-ink"
              >
                {voiceDiag.jaVoices.map((v) => (
                  <option key={v.uri} value={v.uri}>
                    {v.name} ({v.lang}){v.localService ? ' · Offline' : ' · Cloud'}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() =>
                speakJapanese('おはようございます。今日も日本語を頑張りましょう！', {
                  rate: 0.92,
                  onStart: () => setTestingVoice(true),
                  onEnd: () => setTestingVoice(false),
                  onError: (msg) => { setTestingVoice(false); pushToast(msg, 'accent'); },
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-aizome text-white text-xs font-semibold cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> {testingVoice ? 'Playing…' : 'Test Audio'}
            </button>
            <button
              type="button"
              onClick={() =>
                speakJapanese('おはようございます', {
                  rate: 0.65,
                  onStart: () => setTestingVoice(true),
                  onEnd: () => setTestingVoice(false),
                })
              }
              className="px-3.5 py-2 rounded-xl border border-line bg-surface-2 text-xs font-semibold text-ink cursor-pointer"
            >
              Test Slow (0.65×)
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-kincha/10 border border-kincha/30 space-y-2.5 text-xs text-ink-muted leading-relaxed">
            <p className="font-bold text-ink">Why voice isn’t speaking Japanese right now:</p>
            <p>
              Your computer/browser currently has <strong>no Japanese (<code className="font-mono">ja-JP</code>) text-to-speech voice installed</strong>. KotoPath avoids reading kanji with an English voice so you don’t learn incorrect pronunciation.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-surface border border-line space-y-1">
                <p className="font-bold text-ink">Option 1 · Fastest (Zero install)</p>
                <p>Open KotoPath in <strong>Microsoft Edge</strong> or <strong>Google Chrome</strong> while online. Both include free built-in natural Japanese voices (<em>Microsoft Nanami Online</em> / <em>Google 日本語</em>).</p>
              </div>
              <div className="p-3 rounded-xl bg-surface border border-line space-y-1">
                <p className="font-bold text-ink">Option 2 · Offline on Windows 10/11</p>
                <p>Go to <strong>Settings → Time &amp; language → Language &amp; region → Add a language → Japanese (日本語)</strong> and check <strong>Text-to-speech</strong>, then restart your browser.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setVoiceDiag(getVoiceDiagnostics())}
              className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-surface hover:bg-surface-2 font-semibold text-ink cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Re-check Installed Voices
            </button>
          </div>
        )}
      </section>

      {/* Goals */}
      <section className="card-washi p-6 space-y-4">
        <h2 className="text-lg font-bold text-ink">Study Goals & Exam Countdown</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="g-rev" className="block text-xs font-semibold text-ink-soft mb-1">Daily SRS Reviews</label>
            <input
              id="g-rev"
              type="number"
              min={5}
              max={300}
              value={profile.goals.dailyReviews}
              onChange={(e) => updateGoals({ dailyReviews: Math.max(5, Number(e.target.value) || 25) })}
              className="w-full px-3 py-2 rounded-xl border border-line bg-surface-2 font-mono text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="g-min" className="block text-xs font-semibold text-ink-soft mb-1">Daily Focus Minutes</label>
            <input
              id="g-min"
              type="number"
              min={5}
              max={240}
              value={profile.goals.dailyMinutes}
              onChange={(e) => updateGoals({ dailyMinutes: Math.max(5, Number(e.target.value) || 20) })}
              className="w-full px-3 py-2 rounded-xl border border-line bg-surface-2 font-mono text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="g-lvl" className="block text-xs font-semibold text-ink-soft mb-1">Target JLPT Level</label>
            <select
              id="g-lvl"
              value={profile.goals.targetLevel}
              onChange={(e) => updateGoals({ targetLevel: e.target.value as JLPTLevel })}
              className="w-full px-3 py-2 rounded-xl border border-line bg-surface-2 font-mono text-sm text-ink"
            >
              {JLPT_ORDER.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="g-date" className="block text-xs font-semibold text-ink-soft mb-1">Target Exam Date</label>
            <input
              id="g-date"
              type="date"
              value={profile.goals.targetExamDate}
              onChange={(e) => updateGoals({ targetExamDate: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-line bg-surface-2 font-mono text-xs text-ink"
            />
          </div>
        </div>
      </section>

      {/* Backup, Custom Deck Import & Reset */}
      <section className="card-washi p-6 space-y-4">
        <h2 className="text-lg font-bold text-ink">Backup & Custom Decks</h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-2 hover:bg-line/70 border border-line text-sm font-semibold text-ink cursor-pointer"
          >
            <Download className="w-4 h-4 text-matcha" /> Export Progress Backup (JSON)
          </button>

          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-2 hover:bg-line/70 border border-line text-sm font-semibold text-ink cursor-pointer">
            <Upload className="w-4 h-4 text-aizome" /> Restore Backup JSON
            <input type="file" accept="application/json" onChange={handleImportProfile} className="hidden" />
          </label>

          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-2 hover:bg-line/70 border border-line text-sm font-semibold text-ink cursor-pointer">
            <Upload className="w-4 h-4 text-torii" /> Import Custom Card Deck
            <input type="file" accept="application/json" onChange={handleImportCustomDeck} className="hidden" />
          </label>
        </div>
        <p className="text-xs text-ink-soft">
          Custom deck format: <code className="font-mono bg-surface-2 px-1.5 py-0.5 rounded">{'[{"front":"桜","reading":"さくら","back":"cherry blossom","level":"N4"}]'}</code>
        </p>

        <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-ink-muted">Need a fresh start on profile <strong>{profile.name}</strong>?</p>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-torii/40 text-torii text-xs font-semibold hover:bg-torii/10 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 text-xs text-ink-soft cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => { resetActiveProfile(); setConfirmReset(false); }}
                className="px-3.5 py-2 rounded-xl bg-torii text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Reset
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
