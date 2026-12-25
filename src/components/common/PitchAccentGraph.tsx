import { useMemo } from 'react';
import { computePitchPattern, splitMorae } from '../../utils/kanaUtils';

interface PitchAccentGraphProps {
  reading: string;
  pitch: number;
  compact?: boolean;
}

/**
 * Crisp inline SVG Tokyo pitch accent contour graph.
 * Draws Low (bottom) and High (top) dots connected across every mora plus a hollow trailing particle dot.
 */
export function PitchAccentGraph({ reading, pitch, compact = false }: PitchAccentGraphProps) {
  const data = useMemo(() => {
    const morae = splitMorae(reading);
    const pattern = computePitchPattern(morae.length, pitch);
    return { morae, ...pattern };
  }, [reading, pitch]);

  if (data.morae.length === 0) return null;

  const dense = data.morae.length >= 6;
  const step = compact ? (dense ? 17 : 22) : (dense ? 20 : 26);
  const padX = dense ? 10 : 14;
  const w = Math.max(76, (data.morae.length + 1) * step + padX * 2 - (dense ? 10 : 12));
  const highY = compact ? 10 : 12;
  const lowY = compact ? 24 : 30;
  const h = compact ? 42 : 52;

  const pts = data.levels.map((lv, i) => ({
    x: padX + i * step,
    y: lv === 1 ? highY : lowY,
    label: data.morae[i],
    lv,
  }));
  const particlePt = {
    x: padX + data.morae.length * step,
    y: data.particleLevel === 1 ? highY : lowY,
  };

  const allPts = [...pts, particlePt];
  const polyline = allPts.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="inline-flex flex-col items-start gap-0.5">
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        className="overflow-visible select-none"
        role="img"
        aria-label={`Pitch accent ${data.typeName} [${pitch}] for ${reading}`}
      >
        <polyline
          points={polyline}
          fill="none"
          stroke="#C84B31"
          strokeWidth={compact ? 1.8 : 2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {pts.map((p, i) => {
          const isDropPoint = pitch > 0 && i + 1 === pitch;
          return (
            <g key={`${p.label}-${i}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r={compact ? 3 : 3.8}
                fill={isDropPoint ? '#FFFFFF' : '#C84B31'}
                stroke="#C84B31"
                strokeWidth={isDropPoint ? 2.2 : 0}
              />
              <text
                x={p.x}
                y={h - (compact ? 2 : 3)}
                textAnchor="middle"
                className="fill-ink-muted jp-text"
                fontSize={compact ? 10 : 11.5}
              >
                {p.label}
              </text>
            </g>
          );
        })}
        {/* Trailing particle reference dot */}
        <circle
          cx={particlePt.x}
          cy={particlePt.y}
          r={compact ? 2.6 : 3.2}
          fill="var(--bg-surface)"
          stroke="#857F74"
          strokeWidth={1.6}
          strokeDasharray="2 1"
        />
        <text x={particlePt.x} y={h - (compact ? 2 : 3)} textAnchor="middle" className="fill-ink-soft" fontSize={9.5}>
          が
        </text>
      </svg>
      {!compact && (
        <span className="text-[11px] font-mono text-ink-soft">
          [{pitch}] {data.typeName} · {data.jpName}
        </span>
      )}
    </div>
  );
}
