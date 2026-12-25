import { CheckCircle2, Info, Sparkles, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 lg:bottom-5 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const Icon = t.tone === 'success' ? CheckCircle2 : t.tone === 'accent' ? Sparkles : Info;
        const toneCls =
          t.tone === 'success'
            ? 'border-matcha/40 text-matcha'
            : t.tone === 'accent'
              ? 'border-torii/40 text-torii'
              : 'border-line text-ink-muted';
        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-surface border shadow-lg text-sm font-medium text-ink animate-page ${toneCls}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="flex-1 text-ink">{t.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              className="p-0.5 text-ink-soft hover:text-ink cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
