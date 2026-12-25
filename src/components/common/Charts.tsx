import { useState } from 'react';
import type { StageCounts } from '../../utils/progress';

/* ==================== RADIAL PROGRESS RING ==================== */
export function ReadinessRing({
  percent,
  size = 112,
  stroke = 9,
  color = '#C84B31',
  label,
  sublabel,
}: {
  percent: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
  sublabel?: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (clamped / 100) * circ;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--bg-subtle)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 600ms cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
        <span className="font-mono font-bold text-ink" style={{ fontSize: size * 0.21 }}>
          {label ?? `${clamped}%`}
        </span>
        {sublabel && <span className="text-[10px] font-medium text-ink-soft mt-0.5">{sublabel}</span>}
      </div>
    </div>
  );
}

/* ==================== MASTERY STACKED BAR ==================== */
export function MasteryStackedBar({ counts, height = 8 }: { counts: StageCounts; height?: number }) {
  const total = Math.max(1, counts.total);
  const pMaster = (counts.mastered / total) * 100;
  const pReview = (counts.reviewing / total) * 100;
  const pLearn = (counts.learning / total) * 100;

  return (
    <div
      className="w-full flex overflow-hidden rounded-full bg-surface-2"
      style={{ height }}
      title={`Mastered ${counts.mastered} · Reviewing ${counts.reviewing} · Learning ${counts.learning} · Unseen ${counts.unseen}`}
    >
      {pMaster > 0 && <div className="bg-matcha transition-all duration-500" style={{ width: `${pMaster}%` }} />}
      {pReview > 0 && <div className="bg-aizome transition-all duration-500" style={{ width: `${pReview}%` }} />}
      {pLearn > 0 && <div className="bg-kincha transition-all duration-500" style={{ width: `${pLearn}%` }} />}
    </div>
  );
}

/* ==================== ACTIVITY HEATMAP (16 WEEKS) ==================== */
export function ActivityHeatmap({
  days,
}: {
  days: { date: string; reviews: number; minutes: number; xp: number; intensity: 0 | 1 | 2 | 3 | 4 }[];
}) {
  const [hovered, setHovered] = useState<(typeof days)[number] | null>(null);
  const colors = [
    'bg-surface-2',
    'bg-torii/25',
    'bg-torii/50',
    'bg-torii/75',
    'bg-torii',
  ];

  // Arrange into columns of 7 days (16 columns for 112 days)
  const weeks: (typeof days)[] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto pb-1">
        <div className="inline-flex gap-1.5 min-w-max">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1.5">
              {week.map((day) => (
                <button
                  key={day.date}
                  type="button"
                  onMouseEnter={() => setHovered(day)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(day)}
                  aria-label={`${day.date}: ${day.reviews} reviews, ${day.minutes} min, ${day.xp} XP`}
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[4px] transition-transform hover:scale-125 focus:scale-125 cursor-pointer ${colors[day.intensity]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-soft">
        <div className="min-h-[18px]">
          {hovered ? (
            <span className="font-mono text-ink-muted">
              {hovered.date} · <strong className="text-ink">{hovered.reviews}</strong> reviews · <strong className="text-ink">{Math.round(hovered.minutes)}m</strong> · <strong className="text-torii">{hovered.xp} XP</strong>
            </span>
          ) : (
            <span>Hover or tap a square to inspect daily study activity</span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {colors.map((c, idx) => (
            <span key={idx} className={`w-3 h-3 rounded-[3px] ${c}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

/* ==================== SRS FORECAST BAR CHART ==================== */
export function ForecastBarChart({
  data,
}: {
  data: { date: string; label: string; count: number }[];
}) {
  const max = Math.max(5, ...data.map((d) => d.count));

  return (
    <div className="w-full">
      <div className="flex items-end gap-1.5 sm:gap-2 h-36 pt-4">
        {data.map((d, i) => {
          const pct = Math.max(d.count > 0 ? 8 : 3, Math.round((d.count / max) * 100));
          return (
            <div key={d.date} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5 group">
              <span className="text-[10px] font-mono text-ink-soft opacity-0 group-hover:opacity-100 transition-opacity">
                {d.count}
              </span>
              <div
                className={`w-full rounded-t-md transition-all duration-300 ${
                  i === 0 && d.count > 0 ? 'bg-torii' : d.count > 0 ? 'bg-aizome/80 group-hover:bg-aizome' : 'bg-surface-2'
                }`}
                style={{ height: `${pct}%` }}
                title={`${d.date}: ${d.count} due`}
              />
              <span className="text-[10px] font-medium text-ink-soft truncate max-w-full">
                {i % 2 === 0 || i === 0 || i === data.length - 1 ? d.label : ''}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 5-AXIS SKILL RADAR CHART ==================== */
export function SkillRadar({
  axes,
}: {
  axes: { label: string; value: number; color?: string }[];
}) {
  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const r = 78;
  const n = axes.length;

  const pointAt = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / n - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * r * ratio,
      y: cy + Math.sin(angle) * r * ratio,
    };
  };

  const rings = [0.25, 0.5, 0.75, 1];
  const polyPoints = axes
    .map((a, i) => {
      const p = pointAt(i, Math.max(0.06, Math.min(1, a.value / 100)));
      return `${p.x},${p.y}`;
    })
    .join(' ');

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[260px] mx-auto overflow-visible" role="img" aria-label="Skill balance radar chart">
      {rings.map((ratio) => (
        <polygon
          key={ratio}
          points={axes.map((_, i) => { const p = pointAt(i, ratio); return `${p.x},${p.y}`; }).join(' ')}
          fill="none"
          stroke="var(--border-color)"
          strokeWidth={ratio === 1 ? 1.2 : 0.8}
        />
      ))}
      {axes.map((_, i) => {
        const p = pointAt(i, 1);
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="var(--border-color)" strokeWidth={0.8} />;
      })}
      <polygon
        points={polyPoints}
        fill="rgba(200, 75, 49, 0.18)"
        stroke="#C84B31"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {axes.map((a, i) => {
        const dot = pointAt(i, Math.max(0.06, Math.min(1, a.value / 100)));
        const lbl = pointAt(i, 1.24);
        return (
          <g key={a.label}>
            <circle cx={dot.x} cy={dot.y} r={3.8} fill="#C84B31" />
            <text
              x={lbl.x}
              y={lbl.y - 4}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-ink text-[11px] font-semibold"
            >
              {a.label}
            </text>
            <text
              x={lbl.x}
              y={lbl.y + 10}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-ink-soft font-mono text-[10px]"
            >
              {a.value}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}
