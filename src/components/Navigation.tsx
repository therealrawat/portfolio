import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// import { CheckCircle2, Loader2 } from 'lucide-react';
import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import logoDark from '../assets/pr-dark.svg';
import logoLight from '../assets/pr-light.svg';
import { navigateTo, getCurrentRoute, type PageRoute } from '../utils/navigation';
import { useTheme } from '../context/theme';
import ProximityText from './ProximityText';

const LinkedinFilledIcon = ({ className = 'w-3.5 h-3.5' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
    />
  </svg>
);

interface NavItem {
  label: string;
  id: string;
}

const navItems: NavItem[] = [
  { label: 'About Me', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Testimonials', id: 'testimonials' },
];

export default function Navigation() {
  const headerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  // const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'completed'>('idle');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(getCurrentRoute);
  const [isBrandHovered, setIsBrandHovered] = useState(false);
  const [isPeriodicRawat, setIsPeriodicRawat] = useState(false);
  const [hasToggledTheme, setHasToggledTheme] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const { theme, toggleTheme } = useTheme();
  const logo = theme === 'dark' ? logoDark : logoLight;
  const showRawat = !prefersReducedMotion && (isBrandHovered || isPeriodicRawat);
  const brandWord = showRawat ? 'Rawat' : 'Priyanshu';

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Periodically animate navbar brand from "Priyanshu." to "Rawat." while browsing
  useEffect(() => {
    if (prefersReducedMotion) return;
    let revertTimer: number | null = null;
    const cycleTimer = window.setInterval(() => {
      if (document.hidden) return;
      setIsPeriodicRawat(true);
      if (revertTimer !== null) window.clearTimeout(revertTimer);
      revertTimer = window.setTimeout(() => {
        setIsPeriodicRawat(false);
      }, 5000);
    }, 15000);

    return () => {
      window.clearInterval(cycleTimer);
      if (revertTimer !== null) window.clearTimeout(revertTimer);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    let raf = 0;

    const updateScrollUi = () => {
      raf = 0;
      const scrolledPast = window.scrollY > 40;
      setIsScrolled((prev) => (prev === scrolledPast ? prev : scrolledPast));

      if (progressBarRef.current) {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const ratio = height > 0 ? Math.min(1, Math.max(0, winScroll / height)) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };

    const handleScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScrollUi);
    };

    const syncRoute = () => {
      setCurrentRoute(getCurrentRoute());
    };

    updateScrollUi();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('app-route-change', syncRoute);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('app-route-change', syncRoute);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);

    if (id === 'about') {
      if (currentRoute === 'about') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigateTo('about');
      }
      return;
    }

    if (id === 'projects') {
      if (currentRoute === 'projects') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigateTo('projects');
      }
      return;
    }

    if (id === 'testimonials') {
      if (currentRoute !== 'home') {
        navigateTo('home', 'testimonials');
      } else {
        const element = document.getElementById('testimonials');
        element?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
  };

  const handleLogoClick = () => {
    if (currentRoute !== 'home') {
      navigateTo('home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleConnectClick = () => {
    setMobileMenuOpen(false);
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateTo('home', 'contact');
    }
  };

  /* const handleDownload = () => {
    setDownloadState('loading');
    setTimeout(() => {
      const link = document.createElement('a');
      link.href = 'https://drive.google.com/uc?export=download&id=1kUrtfQCpxHjxxPDoP4tRE257u_-abUWf';
      link.download = 'Priyanshu_Rawat_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadState('completed');
      setTimeout(() => setDownloadState('idle'), 3000);
    }, 1000);
  }; */

  return (
    <>
      {/* Scroll Progress Bar at very top (compositor-only scaleX, zero React re-renders on scroll) */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--sc-ink)] origin-left z-[70] pointer-events-none will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Floating Header Container (inverted polarity: dark in light mode, light in dark mode) */}
        <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none pt-3 md:pt-4 px-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <motion.div
            layout
            transition={{
              type: 'spring',
              stiffness: 280,
              damping: 28,
            }}
            className={`pointer-events-auto flex items-center justify-between bg-[#141414]/95 dark:bg-[#f7f4f0]/95 backdrop-blur-xl border border-[#232329] dark:border-[#deddd8] rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.22)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isScrolled || currentRoute === 'about'
              ? 'w-full max-w-4xl py-2 px-3 sm:px-4'
              : 'w-full max-w-5xl py-2.5 px-4 sm:px-5'
              }`}
          >
            {/* Left: Brand + Slash + Nav Links */}
            <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
              {/* Brand Logo */}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLogoClick();
                }}
                onMouseEnter={() => {
                  if (!prefersReducedMotion) setIsBrandHovered(true);
                }}
                onMouseLeave={() => setIsBrandHovered(false)}
                onMouseUp={(e) => e.currentTarget.blur()}
                className="flex items-center gap-2 group shrink-0 cursor-pointer rounded-lg"
                aria-label="Priyanshu Rawat, home"
              >
                <div className="relative flex items-center justify-center">
                  <img
                    src={logo}
                    alt=""
                    aria-hidden="true"
                    className="h-4 sm:h-[1.15rem] w-auto opacity-95 transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="absolute -inset-1 rounded-full bg-white/10 dark:bg-[#141414]/10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span
                  aria-hidden="true"
                  className="relative inline-flex items-center overflow-hidden h-[1.2em] min-w-[78px] sm:min-w-[88px] text-sm sm:text-base font-black tracking-tight text-[#f8f7f4] dark:text-[#141414] leading-none whitespace-nowrap"
                >
                  {prefersReducedMotion ? (
                    <span className="inline-flex items-center">
                      <ProximityText label="Priyanshu" variant="heading" containerRef={headerRef} />
                      <span className="text-[#9e9d99] dark:text-[#5b5a57]">.</span>
                    </span>
                  ) : (
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={brandWord}
                        initial={{ y: showRawat ? '100%' : '-100%', opacity: 0, filter: 'blur(3px)' }}
                        animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                        exit={{ y: showRawat ? '-100%' : '100%', opacity: 0, filter: 'blur(3px)' }}
                        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex items-center"
                      >
                        <ProximityText label={brandWord} variant="heading" containerRef={headerRef} />
                        <span className="text-[#9e9d99] dark:text-[#5b5a57]">.</span>
                      </motion.span>
                    </AnimatePresence>
                  )}
                </span>
              </a>

              {/* Subtle Divider Slash */}
              <span className="text-[#2e2e36] dark:text-[#deddd8] text-sm font-light select-none hidden sm:inline">/</span>

              {/* Desktop Navigation Links */}
              <nav className="hidden md:flex items-center gap-1 sm:gap-1.5" aria-label="Main Navigation">
                {navItems.map((item) => {
                  const isActive =
                    (currentRoute === 'about' && item.id === 'about') ||
                    (currentRoute === 'projects' && item.id === 'projects');
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      onMouseUp={(e) => e.currentTarget.blur()}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer focus:outline-none ${isActive
                        ? 'bg-[#f8f7f4] text-[#141414] border border-[#f8f7f4] dark:bg-[#141414] dark:text-[#f8f7f4] dark:border-[#141414]'
                        : 'text-[#a8a7a3] hover:text-[#f8f7f4] hover:bg-white/[0.08] dark:text-[#5b5a57] dark:hover:text-[#141414] dark:hover:bg-[#e3e2dd]/80'
                        }`}
                    >
                      <ProximityText label={item.label} variant="label" containerRef={headerRef} />
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              {/* Theme Toggle Button */}
              <button
                type="button"
                onClick={(e) => {
                  setHasToggledTheme(true);
                  toggleTheme(e.currentTarget);
                }}
                onMouseUp={(e) => e.currentTarget.blur()}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="order-2 md:order-none inline-flex items-center justify-center w-9 h-9 rounded-xl border border-white/15 bg-white/[0.06] hover:border-white/35 hover:bg-white/[0.12] text-[#f8f7f4] dark:border-[#deddd8] dark:bg-[#eeede9] dark:hover:border-[#141414]/40 dark:hover:bg-[#e3e2dd] dark:text-[#141414] focus:outline-none transition-all shadow-sm shrink-0 cursor-pointer"
              >
                <motion.span
                  key={theme}
                  initial={
                    hasToggledTheme && !prefersReducedMotion
                      ? { rotate: -90, scale: 0.6, opacity: 0.25 }
                      : false
                  }
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="inline-flex items-center justify-center"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </motion.span>
              </button>

              {/* LinkedIn Profile Button */}
              <a
                href="https://linkedin.com/in/rawat-priyanshu"
                target="_blank"
                rel="noopener noreferrer"
                onMouseUp={(e) => e.currentTarget.blur()}
                aria-label="LinkedIn Profile"
                className="order-3 md:order-none hidden sm:inline-flex items-center justify-center gap-2 h-9 px-3.5 sm:px-4 rounded-xl border border-white/15 bg-white/[0.06] hover:border-white/35 hover:bg-white/[0.12] text-xs font-medium text-[#f8f7f4] dark:border-[#deddd8] dark:bg-[#eeede9] dark:hover:border-[#141414]/40 dark:hover:bg-[#e3e2dd] dark:text-[#141414] focus:outline-none transition-all shadow-sm shrink-0"
              >
                <LinkedinFilledIcon className="w-3.5 h-3.5 text-[#a8a7a3] dark:text-[#5b5a57]" />
                <ProximityText label="LinkedIn" variant="label" containerRef={headerRef} />
              </a>

              {/* Mobile Quick Link: About Me (regular internal nav styling, never primary CTA) */}
              <button
                onClick={() => handleNavClick('about')}
                onMouseUp={(e) => e.currentTarget.blur()}
                className={`order-1 md:order-none md:hidden inline-flex items-center justify-center h-9 px-3 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${currentRoute === 'about'
                    ? 'bg-[#f8f7f4]/15 text-[#f8f7f4] dark:bg-[#141414]/10 dark:text-[#141414]'
                    : 'text-[#d4d3cf] hover:text-[#f8f7f4] hover:bg-white/[0.08] dark:text-[#4e4d4a] dark:hover:text-[#141414] dark:hover:bg-[#e3e2dd]/80'
                  }`}
              >
                <ProximityText label="About Me" variant="label" containerRef={headerRef} />
              </button>

              {/* Primary Monochrome CTA (Desktop) */}
              <button
                onClick={handleConnectClick}
                onMouseUp={(e) => e.currentTarget.blur()}
                className="hidden md:inline-flex group items-center justify-center gap-2 h-9 px-4 rounded-xl text-xs font-semibold whitespace-nowrap text-[#141414] bg-[#f8f7f4] hover:bg-[#e3e2dd] dark:text-[#f8f7f4] dark:bg-[#141414] dark:hover:bg-[#141414]/90 shadow-[0_6px_18px_rgba(0,0,0,0.28)] dark:shadow-[0_6px_18px_rgba(20,20,20,0.16)] focus:outline-none transition-all duration-300 active:scale-95 cursor-pointer shrink-0"
              >
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <ProximityText label="Let's Connect" variant="label" containerRef={headerRef} />
              </button>

              {/* Resume CTA (commented out for now)
            <button
              onClick={handleDownload}
              onMouseUp={(e) => e.currentTarget.blur()}
              disabled={downloadState === 'loading'}
              className="inline-flex items-center justify-center gap-2 h-9 px-3.5 sm:px-4 rounded-xl text-xs font-semibold text-[#141414] bg-[#f8f7f4] hover:bg-[#e3e2dd] dark:text-[#f8f7f4] dark:bg-[#141414] dark:hover:bg-[#141414]/90 shadow-[0_6px_18px_rgba(0,0,0,0.28)] dark:shadow-[0_6px_18px_rgba(20,20,20,0.16)] focus:outline-none transition-all duration-300 active:scale-95 cursor-pointer shrink-0"
            >
              {downloadState === 'loading' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : downloadState === 'completed' ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#141414] dark:text-[#f8f7f4]" />
              ) : (
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              )}
              <span>{downloadState === 'loading' ? 'Opening...' : 'Resume'}</span>
            </button>
            */}

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                onMouseUp={(e) => e.currentTarget.blur()}
                className="order-4 md:order-none md:hidden w-9 h-9 rounded-xl border border-white/15 bg-white/[0.06] text-[#a8a7a3] hover:text-[#f8f7f4] dark:border-[#deddd8] dark:bg-[#eeede9] dark:text-[#5b5a57] dark:hover:text-[#141414] focus:outline-none flex items-center justify-center"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>

          {/* Mobile Dropdown Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto w-[94%] max-w-sm mt-2 p-3 bg-[#141414]/95 dark:bg-[#f7f4f0]/95 backdrop-blur-2xl border border-[#232329] dark:border-[#deddd8] rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.35)] flex flex-col gap-1 md:hidden"
              >
                {navItems
                  .filter((item) => item.id !== 'about')
                  .map((item) => {
                    const isActive = currentRoute === 'projects' && item.id === 'projects';
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${isActive
                          ? 'bg-[#f8f7f4] text-[#141414] border border-[#f8f7f4] dark:bg-[#141414] dark:text-[#f8f7f4] dark:border-[#141414]'
                          : 'text-[#a8a7a3] hover:text-[#f8f7f4] hover:bg-white/[0.08] dark:text-[#5b5a57] dark:hover:text-[#141414] dark:hover:bg-[#e3e2dd]'
                          }`}
                      >
                        <ProximityText label={item.label} variant="label" containerRef={headerRef} />
                      </button>
                    );
                  })}

                <div className="pt-2 mt-1 border-t border-white/10 dark:border-[#deddd8] flex items-center justify-between gap-2 px-1.5">
                  <a
                    href="https://linkedin.com/in/rawat-priyanshu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-[#a8a7a3] hover:text-[#f8f7f4] dark:text-[#5b5a57] dark:hover:text-[#141414] py-1.5 px-2"
                  >
                    <LinkedinFilledIcon className="w-3.5 h-3.5" />
                    <ProximityText label="LinkedIn" variant="label" containerRef={headerRef} />
                  </a>

                  <button
                    onClick={handleConnectClick}
                    className="inline-flex items-center justify-center gap-1.5 h-8 px-3.5 rounded-xl text-[11px] font-semibold text-[#141414] bg-[#f8f7f4] hover:bg-[#e3e2dd] dark:text-[#f8f7f4] dark:bg-[#141414] dark:hover:bg-[#141414]/90 cursor-pointer transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <ProximityText label="Let's Connect" variant="label" containerRef={headerRef} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </>
      );
}
