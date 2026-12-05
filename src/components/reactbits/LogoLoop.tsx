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
                  ? 'border-[#141414] bg-[#141414] text-[#f8f7f4]'
                  : item.highlight
                  ? 'border-[#141414]/35 bg-[#e3e2dd] text-[#141414] hover:border-[#141414]'
                  : 'border-[#deddd8] bg-[#eeede9] text-[#5b5a57] hover:border-[#141414]/40 hover:bg-[#e3e2dd] hover:text-[#141414]'
              }`}
            >
              {item.icon && <span className="shrink-0">{item.icon}</span>}
              <span className="font-semibold">{item.name}</span>
              {item.category && (
                <span className={`text-[10px] font-normal ${isActive ? 'text-[#f8f7f4]/75' : 'text-[#5b5a57]'}`}>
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

