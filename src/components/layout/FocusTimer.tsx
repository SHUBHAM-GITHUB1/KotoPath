import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const SESSION_SECONDS = 25 * 60;

export function FocusTimer() {
  const { recordStudyMinutes, pushToast } = useApp();
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          recordStudyMinutes(25, 30);
          pushToast('Focus session complete! +25 min & +30 XP logged.', 'success');
          setElapsedSec(0);
          return SESSION_SECONDS;
        }
        return prev - 1;
      });
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, recordStudyMinutes, pushToast]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const logNow = () => {
    const loggedMins = Math.max(1, Math.round(elapsedSec / 60));
    recordStudyMinutes(loggedMins, loggedMins * 2);
    pushToast(`Logged ${loggedMins} min to today’s progress!`, 'success');
    setRunning(false);
    setElapsedSec(0);
    setSecondsLeft(SESSION_SECONDS);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        title="Focus study timer"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-medium cursor-pointer transition-colors ${
          running
            ? 'border-matcha/50 bg-matcha/10 text-matcha'
            : 'border-line bg-surface hover:bg-surface-2 text-ink-muted'
        }`}
      >
        <Timer className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{running ? `${mins}:${secs}` : 'Focus'}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 card-washi p-4 z-40 shadow-xl space-y-3 animate-page">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Study Timer</span>
            <span className="text-[11px] text-ink-soft">Logs to tracker</span>
          </div>
          <p className="text-3xl font-mono font-bold text-center text-ink tracking-tight py-1">
            {mins}:{secs}
          </p>
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-torii hover:bg-torii-hover text-white text-xs font-semibold cursor-pointer"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {running ? 'Pause' : 'Start'}
            </button>
            <button
              type="button"
              onClick={() => { setRunning(false); setSecondsLeft(SESSION_SECONDS); setElapsedSec(0); }}
              aria-label="Reset timer"
              className="p-2 rounded-xl border border-line bg-surface-2 hover:bg-line/60 text-ink-muted cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
          {elapsedSec >= 30 && (
            <button
              type="button"
              onClick={logNow}
              className="w-full py-1.5 rounded-lg text-xs font-semibold bg-matcha/10 text-matcha hover:bg-matcha/20 cursor-pointer"
            >
              Finish & log {Math.max(1, Math.round(elapsedSec / 60))}m
            </button>
          )}
        </div>
      )}
    </div>
  );
}
