import { type ReactNode } from 'react';
import './LogoLoop.css';

export interface LogoItem {
  name: string;
  category?: string;
  icon?: ReactNode;
  highlight?: boolean;
}

interface LogoLoopProps {
  items: LogoItem[];
  speed?: number; // duration in seconds
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  fadeOut?: boolean;
  className?: string;
  onItemClick?: (item: LogoItem) => void;
  activeItem?: string | null;
}

export default function LogoLoop({
  items,
  speed = 35,
  direction = 'left',
  pauseOnHover = true,
  fadeOut = true,
  className = '',
  onItemClick,
  activeItem,
}: LogoLoopProps) {
  // Duplicate list so the loop repeats seamlessly
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div
      className={`logo-loop-container relative overflow-hidden w-full ${
        fadeOut ? 'logo-loop-fade' : ''
      } ${className}`}
    >
      <div
        className={`logo-loop-track flex items-center gap-3 w-max py-2 ${
          direction === 'right' ? 'animate-logo-loop-right' : 'animate-logo-loop-left'
        } ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {duplicatedItems.map((item, index) => {
          const isActive = activeItem === item.name;
          return (
            <button
              key={`${item.name}-${index}`}
              type="button"
              onClick={() => onItemClick?.(item)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-mono transition-all duration-300 select-none whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-[var(--sc-accent)] bg-[var(--sc-accent)] text-[var(--sc-accent-ink)]'
                  : item.highlight
                  ? 'border-[var(--sc-ink)]/35 bg-[var(--surface-strong)] text-[var(--sc-ink)] hover:border-[var(--sc-ink)]'
                  : 'border-[var(--line)] bg-[var(--sc-surface)] text-[var(--sc-ink-soft)] hover:border-[var(--sc-ink)]/40 hover:bg-[var(--surface-strong)] hover:text-[var(--sc-ink)]'
              }`}
            >
              {item.icon && <span className="shrink-0">{item.icon}</span>}
              <span className="font-semibold">{item.name}</span>
              {item.category && (
                <span className={`text-[10px] font-normal ${isActive ? 'text-[var(--sc-accent-ink)]/75' : 'text-[var(--sc-ink-soft)]'}`}>
                  • {item.category}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

