import { useApp } from '../../context/AppContext';

interface JapaneseTextProps {
  jp: string;
  reading?: string;
  romaji?: string;
  en?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  forceFurigana?: boolean;
}

export function JapaneseText({
  jp,
  reading,
  romaji,
  en,
  size = 'md',
  className = '',
  forceFurigana = false,
}: JapaneseTextProps) {
  const { profile } = useApp();
  const showFuri = (forceFurigana || profile.prefs.showFurigana) && reading && reading !== jp;
  const showRom = profile.prefs.showRomaji && romaji;
  const showEn = profile.prefs.showEnglish && en;

  const sizeClass =
    size === 'xl'
      ? 'text-2xl sm:text-3xl font-bold leading-snug'
      : size === 'lg'
        ? 'text-lg sm:text-xl font-semibold leading-relaxed'
        : size === 'sm'
          ? 'text-sm leading-relaxed'
          : 'text-base leading-relaxed';

  return (
    <div className={`space-y-0.5 ${className}`}>
      <p className={`jp-text text-ink ${sizeClass}`}>{jp}</p>
      {showFuri && (
        <p className="text-xs font-medium text-torii/90 dark:text-[#e67e66] jp-text">{reading}</p>
      )}
      {showRom && (
        <p className="text-xs text-ink-soft italic tracking-wide">{romaji}</p>
      )}
      {showEn && (
        <p className="text-sm text-ink-muted pt-0.5">{en}</p>
      )}
    </div>
  );
}
