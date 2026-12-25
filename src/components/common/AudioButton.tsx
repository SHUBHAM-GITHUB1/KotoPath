import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getVoiceDiagnostics, speakJapanese, subscribeVoicesChanged } from '../../utils/audio';
import { useApp } from '../../context/AppContext';

interface AudioButtonProps {
  text: string;
  rate?: number;
  label?: string;
  compact?: boolean;
  className?: string;
}

let missingVoiceToastShown = false;

export function AudioButton({ text, rate = 0.92, label, compact = false, className = '' }: AudioButtonProps) {
  const [speaking, setSpeaking] = useState(false);
  const [missingJa, setMissingJa] = useState(() => {
    const d = getVoiceDiagnostics();
    return d.supported && d.voicesLoaded && !d.hasJapanese;
  });
  const { pushToast, navigate } = useApp();

  useEffect(() => {
    const sync = () => {
      const d = getVoiceDiagnostics();
      setMissingJa(d.supported && d.voicesLoaded && !d.hasJapanese);
    };
    sync();
    return subscribeVoicesChanged(sync);
  }, []);

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakJapanese(text, {
      rate,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: (msg, code) => {
        setSpeaking(false);
        if (code === 'no-ja-voice') {
          setMissingJa(true);
          if (!missingVoiceToastShown) {
            missingVoiceToastShown = true;
            pushToast('No Japanese voice installed on this PC/browser. Opening Settings → Audio & Voice…', 'accent');
            navigate('settings');
          } else {
            pushToast(msg, 'accent');
          }
        } else {
          pushToast(msg, 'info');
        }
      },
    });
  };

  return (
    <button
      type="button"
      onClick={handlePlay}
      title={
        missingJa
          ? 'No Japanese voice installed — click to view setup guide in Settings'
          : rate < 0.8
            ? 'Listen slowly (0.65×)'
            : 'Listen to pronunciation'
      }
      aria-label={`Play pronunciation for ${text}${rate < 0.8 ? ' slowly' : ''}`}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border bg-surface-2 hover:bg-surface transition-colors cursor-pointer ${
        compact ? 'h-8 w-8' : 'px-2.5 py-1.5 text-xs font-medium'
      } ${
        speaking
          ? 'border-torii text-torii'
          : missingJa
            ? 'border-kincha/50 text-kincha hover:text-torii'
            : 'border-line text-ink-muted hover:text-torii'
      } ${className}`}
    >
      {speaking ? (
        <span className="audio-wave inline-flex items-end gap-[2px] h-3" aria-hidden="true">
          <span /><span /><span />
        </span>
      ) : missingJa ? (
        <VolumeX className="w-3.5 h-3.5 shrink-0" />
      ) : (
        <Volume2 className="w-3.5 h-3.5 shrink-0" />
      )}
      {!compact && <span>{label ?? (rate < 0.8 ? '0.65×' : 'Listen')}</span>}
    </button>
  );
}
