import { useEffect, useState, useCallback, useRef, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Theme as AstryxTheme } from '@astryxdesign/core/theme';
import { themes, defaultThemeSlug } from '../astryx-themes';
import { ThemeContext, type Theme } from './theme';
import { buildFluidClipKeyframes } from '../utils/waterFluidTransition';

const STORAGE_KEY = 'portfolio-theme';
const TRANSITION_DURATION_MS = 1550;

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => ViewTransitionLike;
};

function applyThemeToDom(next: Theme) {
  const root = document.documentElement;
  root.classList.toggle('dark', next === 'dark');
  root.dataset.theme = next;
  root.style.colorScheme = next;
}

function getSystemTheme(): Theme {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // ignore storage errors
  }
  return null;
}

function getInitialTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  // Follow browser/OS color scheme changes automatically unless the user manually chose a theme
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      if (getStoredTheme() === null) {
        setThemeState(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(
    (triggerEl?: HTMLElement | null, origin?: { x: number; y: number }) => {
      if (isTransitioningRef.current) return;

      const next: Theme = theme === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      const doc = document as DocumentWithViewTransition;
      const supportsViewTransition = typeof doc.startViewTransition === 'function';

      if (prefersReducedMotion) {
        const root = document.documentElement;
        root.classList.add('theme-transitioning');
        flushSync(() => {
          setThemeState(next);
        });
        applyThemeToDom(next);
        void window.getComputedStyle(root).color;
        requestAnimationFrame(() => {
          root.classList.remove('theme-transitioning');
        });
        return;
      }

      const vw = Math.max(window.innerWidth, document.documentElement.clientWidth);
      const vh = Math.max(window.innerHeight, document.documentElement.clientHeight);
      let x = vw / 2;
      let y = 32;

      if (origin && (origin.x > 0 || origin.y > 0)) {
        x = origin.x;
        y = origin.y;
      } else if (triggerEl) {
        const rect = triggerEl.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }

      if (!supportsViewTransition) {
        setThemeState(next);
        applyThemeToDom(next);
        return;
      }

      const clipKeyframes = buildFluidClipKeyframes(x, y, vw, vh);
      const root = document.documentElement;
      isTransitioningRef.current = true;
      root.classList.add('theme-transitioning');

      try {
        const transition = doc.startViewTransition!(() => {
          flushSync(() => {
            setThemeState(next);
          });
          applyThemeToDom(next);
        });

        transition.ready
          .then(() => {
            root.animate(
              {
                clipPath: clipKeyframes,
              },
              {
                duration: TRANSITION_DURATION_MS,
                easing: 'linear',
                fill: 'both',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {
            // View transition aborted; theme state is already updated
          });

        transition.finished.finally(() => {
          root.classList.remove('theme-transitioning');
          isTransitioningRef.current = false;
        });
      } catch {
        root.classList.remove('theme-transitioning');
        isTransitioningRef.current = false;
        setThemeState(next);
        applyThemeToDom(next);
      }
    },
    [theme]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      <AstryxTheme theme={themes[defaultThemeSlug]} mode={theme}>
        {children}
      </AstryxTheme>
    </ThemeContext.Provider>
  );
}
