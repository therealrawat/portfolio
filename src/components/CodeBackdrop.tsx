import { useEffect, useMemo, useRef } from 'react';

interface CodeBackdropProps {
  /** Raw source code text rendered as the interactive background texture. */
  code: string;
  className?: string;
}

const COLUMN_COUNT = 4;
const LINES_PER_COLUMN = 72;
const MAX_LINE_LENGTH = 62;
const MONOSPACE_FONT =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';

/** Wrap overly long source lines while preserving leading indentation. */
function wrapSourceLines(raw: string): string[] {
  const rawLines = raw.replace(/\r\n/g, '\n').split('\n');
  const result: string[] = [];

  for (const line of rawLines) {
    if (line.length <= MAX_LINE_LENGTH) {
      result.push(line);
      continue;
    }

    const indentMatch = line.match(/^(\s*)/);
    const baseIndent = indentMatch ? indentMatch[1] : '';
    const continuationIndent = `${baseIndent}  `;
    let remaining = line.trimStart();
    let isFirst = true;

    while (remaining.length > 0) {
      const prefix = isFirst ? baseIndent : continuationIndent;
      const budget = Math.max(24, MAX_LINE_LENGTH - prefix.length);

      if (remaining.length <= budget) {
        result.push(`${prefix}${remaining}`);
        break;
      }

      let splitAt = remaining.lastIndexOf(' ', budget);
      if (splitAt < Math.floor(budget * 0.4)) {
        splitAt = budget;
      }

      result.push(`${prefix}${remaining.slice(0, splitAt).trimEnd()}`);
      remaining = remaining.slice(splitAt).trimStart();
      isFirst = false;
    }
  }

  return result;
}

/** Build staggered, repeating code columns so the viewport stays evenly filled. */
function buildColumns(lines: string[]): string[] {
  if (lines.length === 0) return Array.from({ length: COLUMN_COUNT }, () => '');

  return Array.from({ length: COLUMN_COUNT }, (_, colIdx) => {
    const startOffset = Math.floor((lines.length * colIdx) / COLUMN_COUNT);
    const colLines: string[] = [];

    for (let i = 0; i < LINES_PER_COLUMN; i++) {
      colLines.push(lines[(startOffset + i) % lines.length]);
    }

    return colLines.join('\n');
  });
}

function CodeColumns({ columns }: { columns: string[] }) {
  return (
    <div
      className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 sm:gap-x-10 px-5 sm:px-10 py-6 h-full w-full overflow-hidden text-[10px] sm:text-[11px] leading-[1.6] tracking-[0.01em]"
      style={{ fontFamily: MONOSPACE_FONT }}
    >
      {columns.map((text, idx) => (
        <pre
          key={idx}
          className={`m-0 whitespace-pre overflow-hidden select-none ${
            idx === 2 ? 'hidden md:block' : idx === 3 ? 'hidden xl:block' : ''
          }`}
        >
          {text}
        </pre>
      ))}
    </div>
  );
}

export default function CodeBackdrop({ code, className = '' }: CodeBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const columns = useMemo(() => buildColumns(wrapSourceLines(code)), [code]);

  useEffect(() => {
    const container = containerRef.current;
    const reveal = revealRef.current;
    const glow = glowRef.current;
    if (!container || !reveal || !glow) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let active = false;
    let rafId = 0;

    const applyPosition = (x: number, y: number) => {
      container.style.setProperty('--code-mx', `${x.toFixed(1)}px`);
      container.style.setProperty('--code-my', `${y.toFixed(1)}px`);
    };

    const setHoverVisibility = (visible: boolean) => {
      const value = visible ? '1' : '0';
      if (reveal.style.opacity !== value) reveal.style.opacity = value;
      if (glow.style.opacity !== value) glow.style.opacity = value;
    };

    const tick = () => {
      rafId = 0;
      const ease = reducedMotion ? 1 : 0.2;
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * ease;
      currentY += dy * ease;
      applyPosition(currentX, currentY);

      if (active && (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!inside) {
        if (active) {
          active = false;
          setHoverVisibility(false);
        }
        return;
      }

      const nextX = e.clientX - rect.left;
      const nextY = e.clientY - rect.top;

      if (!active) {
        active = true;
        currentX = nextX;
        currentY = nextY;
        applyPosition(currentX, currentY);
        setHoverVisibility(true);
      }

      targetX = nextX;
      targetY = nextY;

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const hide = () => {
      active = false;
      setHoverVisibility(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', hide);
    document.addEventListener('mouseleave', hide);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', hide);
      document.removeEventListener('mouseleave', hide);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`.trim()}
    >
      {/* Subtle ghosted base layer across the entire hero */}
      <div
        className="absolute inset-0"
        style={{
          color: 'rgba(var(--sc-ink-rgb), 0.055)',
          filter: 'blur(0.55px)',
        }}
      >
        <CodeColumns columns={columns} />
      </div>

      {/* Soft ambient cursor glow */}
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle 220px at var(--code-mx, -999px) var(--code-my, -999px), rgba(var(--sc-ink-rgb), 0.035) 0%, transparent 72%)',
        }}
      />

      {/* Crisp spotlight-revealed code layer under the cursor */}
      <div
        ref={revealRef}
        className="absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: 0,
          color: 'rgba(var(--sc-ink-rgb), 0.42)',
          maskImage:
            'radial-gradient(circle 185px at var(--code-mx, -999px) var(--code-my, -999px), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 42%, rgba(0, 0, 0, 0) 100%)',
          WebkitMaskImage:
            'radial-gradient(circle 185px at var(--code-mx, -999px) var(--code-my, -999px), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 42%, rgba(0, 0, 0, 0) 100%)',
        }}
      >
        <CodeColumns columns={columns} />
      </div>

      {/* Soft top and bottom edge dissolve into page canvas */}
      <div
        className="absolute inset-x-0 top-0 h-20"
        style={{
          background: 'linear-gradient(to bottom, var(--sc-canvas), transparent)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(to top, var(--sc-canvas), transparent)',
        }}
      />
    </div>
  );
}
