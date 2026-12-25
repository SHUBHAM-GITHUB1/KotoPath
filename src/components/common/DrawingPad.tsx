import { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Eye, EyeOff, Grid3X3, Play, Undo2 } from 'lucide-react';

interface DrawingPadProps {
  char: string;
  strokePaths?: string[];
  size?: number;
}

interface Point {
  x: number;
  y: number;
}

/**
 * Interactive brush-like tracing pad with traditional 田字格 crosshair grid,
 * ghost template character overlay, undo/clear, and animated stroke-order preview when vector paths are provided.
 */
export function DrawingPad({ char, strokePaths, size = 240 }: DrawingPadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const drawingRef = useRef(false);
  const currentStrokeRef = useRef<Point[]>([]);
  const [showGuide, setShowGuide] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [animKey, setAnimKey] = useState(0);
  const [animating, setAnimating] = useState(false);

  const renderCanvas = useCallback((allStrokes: Point[][], liveStroke?: Point[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const isDark = document.documentElement.classList.contains('dark');
    ctx.strokeStyle = isDark ? '#F1EDE5' : '#1C1B18';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(6, rect.width * 0.036);

    const drawPath = (pts: Point[]) => {
      if (pts.length === 0) return;
      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].x, pts[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fillStyle = ctx.strokeStyle as string;
        ctx.fill();
        return;
      }
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const midX = (pts[i].x + pts[i + 1].x) / 2;
        const midY = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    };

    for (const s of allStrokes) drawPath(s);
    if (liveStroke && liveStroke.length) drawPath(liveStroke);
  }, []);

  useEffect(() => {
    renderCanvas(strokes);
  }, [strokes, renderCanvas]);

  // Clear strokes when character changes
  useEffect(() => {
    setStrokes([]);
    setAnimating(false);
  }, [char]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    currentStrokeRef.current = [pt];
    renderCanvas(strokes, currentStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    currentStrokeRef.current.push(getPoint(e));
    renderCanvas(strokes, currentStrokeRef.current);
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const finished = currentStrokeRef.current;
    currentStrokeRef.current = [];
    if (finished.length > 0) {
      setStrokes((prev) => [...prev, finished]);
    }
  };

  const handleReplay = () => {
    setAnimating(true);
    setAnimKey((k) => k + 1);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative rounded-2xl border-2 border-line bg-surface overflow-hidden touch-none select-none shadow-sm"
        style={{ width: size, height: size }}
      >
        {/* 田字格 Grid */}
        {showGrid && (
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
            aria-hidden="true"
          >
            <line x1="50" y1="0" x2="50" y2="100" stroke="#C84B31" strokeWidth="0.6" strokeDasharray="2.5 2.5" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="#C84B31" strokeWidth="0.6" strokeDasharray="2.5 2.5" />
            <line x1="0" y1="0" x2="100" y2="100" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="2 3" />
            <line x1="100" y1="0" x2="0" y2="100" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="2 3" />
          </svg>
        )}

        {/* Ghost Character Template */}
        {showGuide && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span
              className="jp-serif text-ink/[0.14] dark:text-ink/[0.16] leading-none"
              style={{ fontSize: size * 0.72 }}
            >
              {char}
            </span>
          </div>
        )}

        {/* Animated Stroke Guide Overlay when strokePaths exist */}
        {animating && strokePaths && strokePaths.length > 0 && (
          <svg
            key={animKey}
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-label="Animated stroke order demonstration"
          >
            {strokePaths.map((d, i) => {
              const m = d.match(/M\s*([0-9.]+)\s+([0-9.]+)/);
              const sx = m ? Number(m[1]) : 50;
              const sy = m ? Number(m[2]) : 50;
              return (
                <g key={i}>
                  <path
                    d={d}
                    pathLength={1}
                    fill="none"
                    stroke="#C84B31"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-animate"
                    style={{ animationDelay: `${i * 0.65}s` }}
                  />
                  <circle cx={sx} cy={sy} r="5.5" fill="#2E4F82" opacity="0.92" />
                  <text
                    x={sx}
                    y={sy + 2.4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="6.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {i + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="absolute inset-0 w-full h-full cursor-crosshair"
          aria-label={`Practice tracing canvas for ${char}`}
        />

        <span className="absolute bottom-2 right-2.5 text-[10px] font-mono text-ink-soft pointer-events-none">
          {strokes.length} stroke{strokes.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => setStrokes((prev) => prev.slice(0, -1))}
          disabled={strokes.length === 0}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-line bg-surface hover:bg-surface-2 disabled:opacity-40 cursor-pointer"
        >
          <Undo2 className="w-3.5 h-3.5" /> Undo
        </button>
        <button
          type="button"
          onClick={() => { setStrokes([]); setAnimating(false); }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-line bg-surface hover:bg-surface-2 cursor-pointer"
        >
          <Eraser className="w-3.5 h-3.5" /> Clear
        </button>
        <button
          type="button"
          onClick={() => setShowGuide((g) => !g)}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
            showGuide ? 'border-torii/50 bg-torii/10 text-torii' : 'border-line bg-surface text-ink-muted'
          }`}
        >
          {showGuide ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />} Guide
        </button>
        <button
          type="button"
          onClick={() => setShowGrid((g) => !g)}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
            showGrid ? 'border-line bg-surface-2 text-ink' : 'border-line bg-surface text-ink-muted'
          }`}
          title="Toggle grid"
        >
          <Grid3X3 className="w-3.5 h-3.5" />
        </button>
        {strokePaths && strokePaths.length > 0 && (
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-torii text-white hover:bg-torii-hover cursor-pointer"
          >
            <Play className="w-3 h-3 fill-current" /> Animate
          </button>
        )}
      </div>
    </div>
  );
}
