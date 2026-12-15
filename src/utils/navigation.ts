export type PageRoute = 'home' | 'about' | 'projects' | 'playground';

export function getCurrentRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();

  if (path === '/about' || hash === '#about' || hash === '#/about') {
    return 'about';
  }
  if (path === '/projects' || hash === '#projects-page' || hash === '#/projects') {
    return 'projects';
  }
  if (path === '/playground' || hash === '#playground' || hash === '#/playground') {
    return 'playground';
  }
  return 'home';
}

export function navigateTo(route: PageRoute, sectionId?: string) {
  if (typeof window === 'undefined') return;

  if (route === 'about') {
    window.history.pushState({}, '', '/about');
  } else if (route === 'projects') {
    window.history.pushState({}, '', '/projects');
  } else if (route === 'playground') {
    window.history.pushState({}, '', '/playground');
  } else {
    window.history.pushState({}, '', sectionId ? `/#${sectionId}` : '/');
  }

  window.dispatchEvent(new Event('app-route-change'));

  if (route === 'about' || route === 'projects' || route === 'playground') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (sectionId) {
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 120);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
