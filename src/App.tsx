import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BottomBallpit from './components/BottomBallpit';
import Preloader from './components/Preloader';
import { LenisProvider } from './context/LenisProvider';
import { getCurrentRoute, type PageRoute } from './utils/navigation';

const loadAboutMe = () => import('./components/AboutMe');
const loadProjectsPage = () => import('./components/ProjectsPage');
const loadPlaygroundPage = () => import('./components/PlaygroundPage');
const loadProjects = () => import('./components/Projects');
const loadTechStack = () => import('./components/TechStack');
const loadTestimonials = () => import('./components/Testimonials');
const loadFooter = () => import('./components/Footer');
const AIAssistant = lazy(() => import('./components/AIAssistant'));

const AboutMe = lazy(loadAboutMe);
const ProjectsPage = lazy(loadProjectsPage);
const PlaygroundPage = lazy(loadPlaygroundPage);
const Projects = lazy(loadProjects);
const TechStack = lazy(loadTechStack);
const Testimonials = lazy(loadTestimonials);
const Footer = lazy(loadFooter);

const ROUTE_META: Record<
  PageRoute,
  { title: string; description: string; canonical: string }
> = {
  home: {
    title: 'Priyanshu Rawat | Senior Full-Stack & AI Engineer',
    description:
      'Senior full-stack and AI engineer moving into product management. Building scalable products, microservices and AI workflows. Open to freelance builds and full-time roles.',
    canonical: 'https://priyanshurawat.co.in/',
  },
  about: {
    title: 'About | Priyanshu Rawat - Senior Software Engineer',
    description:
      'Learn about Priyanshu Rawat - Senior Software Engineer moving into product management, helping founders pressure-test ideas and ship scalable systems.',
    canonical: 'https://priyanshurawat.co.in/about',
  },
  projects: {
    title: 'Projects | Priyanshu Rawat - Senior Full-Stack & AI Engineer',
    description:
      'Selected full-stack and AI projects by Priyanshu Rawat, including SyncScripts, EchoMap, 4Her Health, and AI workflow systems.',
    canonical: 'https://priyanshurawat.co.in/projects',
  },
  playground: {
    title: 'Playground | Priyanshu Rawat - Interactive WebGL & UI Lab',
    description:
      'Interactive WebGL2 physics, tactile split-flap typography, and kinetic UI experiments by Priyanshu Rawat.',
    canonical: 'https://priyanshurawat.co.in/playground',
  },
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showPreloader, setShowPreloader] = useState(true);
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(getCurrentRoute);
  const sheetFeatherRef = useRef<HTMLDivElement>(null);

  const handlePreloaderReady = useCallback(() => {
    setLoading(false);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[currentRoute] ?? ROUTE_META.home;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical);
  }, [currentRoute]);

  useEffect(() => {
    const syncRoute = () => {
      setCurrentRoute(getCurrentRoute());
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('app-route-change', syncRoute);

    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('app-route-change', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (currentRoute !== 'home') return;
    let raf = 0;

    const updateFeather = () => {
      raf = 0;
      const topEl = sheetFeatherRef.current;
      if (topEl) {
        topEl.style.opacity = String(Math.min(1, Math.max(0, window.scrollY / 64)));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateFeather);
    };

    updateFeather();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [currentRoute]);

  return (
    <LenisProvider>
      <div className="min-h-screen relative transition-colors duration-300 bg-[var(--sc-canvas)] selection:bg-[#a52c27] selection:text-[#f8f9fa] text-[var(--sc-ink)]">
        {/* Preloader */}
        {showPreloader && (
          <Preloader onReady={handlePreloaderReady} onComplete={handlePreloaderComplete} />
        )}

        <Navigation />

        <main className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          {currentRoute === 'about' || currentRoute === 'projects' || currentRoute === 'playground' ? (
            <div className="relative">
              <div className="relative z-10 bg-[var(--sc-canvas)] border-b border-[var(--line)] transition-colors duration-300">
                <Suspense fallback={null}>
                  {currentRoute === 'about' ? (
                    <AboutMe />
                  ) : currentRoute === 'projects' ? (
                    <ProjectsPage />
                  ) : (
                    <PlaygroundPage />
                  )}
                  <Footer />
                </Suspense>
              </div>
              <BottomBallpit
                key={`${currentRoute}-bottom-ballpit`}
                revealAnchorId="bottom-ballpit-trigger"
              />
              <div
                id="bottom-ballpit-trigger"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[72dvh] min-h-[420px] w-px"
              />
            </div>
          ) : (
            <>
              <Hero />
              <div className="relative">
                <div className="relative z-10 bg-[var(--sc-canvas)] border-b border-[var(--line)] transition-colors duration-300">
                  <div
                    ref={sheetFeatherRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -top-24 h-24 bg-gradient-to-t from-[var(--sc-canvas)] via-[var(--sc-canvas)]/70 to-transparent opacity-0 will-change-[opacity]"
                  />
                  <Suspense fallback={null}>
                    <TechStack />
                  </Suspense>
                  <Suspense fallback={null}>
                    <Projects />
                  </Suspense>
                  <Suspense fallback={null}>
                    <Testimonials />
                  </Suspense>
                  <Suspense fallback={null}>
                    <Footer />
                  </Suspense>
                </div>
                <BottomBallpit key="home-bottom-ballpit" revealAnchorId="bottom-ballpit-trigger" />
                <div
                  id="bottom-ballpit-trigger"
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[72dvh] min-h-[420px] w-px"
                />
              </div>
            </>
          )}
        </main>

        {!loading && (
          <Suspense
            fallback={
              <div
                className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-24 h-10 rounded-xl bg-[var(--sc-surface)] border border-[var(--line)] pointer-events-none motion-safe:animate-pulse"
                aria-hidden
              />
            }
          >
            <AIAssistant />
          </Suspense>
        )}
      </div>
    </LenisProvider>
  );
}
