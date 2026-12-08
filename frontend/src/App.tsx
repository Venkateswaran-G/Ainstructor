import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { KidsHome } from './pages/young-learners/KidsHome';
import { BookWorkshopPage } from './pages/professional/BookWorkshopPage';
import { ProfessionalHome } from './pages/professional/ProfessionalHome';
import { WelcomeScreen } from './pages/WelcomeScreen';
import { ProfessionalSection } from './pages/professional/ProfessionalSection';
import { YoungLearnersSection } from './pages/young-learners/YoungLearnersSection';
import { getRouteTitle, parseRoute, routeToPath } from './routes';
import type { AppRoute, ExperienceMode, ProfessionalPage, YoungLearnersPage } from './types';

const STORAGE_KEY = 'ainstructor_experience';

function saveExperience(mode: ExperienceMode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Ignore storage access errors in restricted environments
  }
}

function resolveInitialRoute(): AppRoute {
  const parsed = parseRoute(window.location.pathname);

  if (parsed.view === 'professional' || parsed.view === 'kids') {
    saveExperience(parsed.view);
    return parsed;
  }

  // Backward-compatible hash support
  if (window.location.hash === '#kids') {
    saveExperience('kids');
    window.history.replaceState(null, '', '/young-learners');
    return { view: 'kids', page: 'home' };
  }
  if (window.location.hash === '#professional') {
    saveExperience('professional');
    window.history.replaceState(null, '', '/professional');
    return { view: 'professional', page: 'home' };
  }

  return { view: 'welcome' };
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(resolveInitialRoute);

  useEffect(() => {
    document.title = getRouteTitle(route);
  }, [route]);

  useEffect(() => {
    function handlePopState() {
      setRoute(parseRoute(window.location.pathname));
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function navigateTo(nextRoute: AppRoute) {
    if (nextRoute.view === 'professional' || nextRoute.view === 'kids') {
      saveExperience(nextRoute.view);
    }
    setRoute(nextRoute);
    const nextPath = routeToPath(nextRoute);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectExperience(mode: ExperienceMode) {
    navigateTo(mode === 'kids' ? { view: 'kids', page: 'home' } : { view: 'professional', page: 'home' });
  }

  if (route.view === 'welcome') {
    return <WelcomeScreen onSelectExperience={handleSelectExperience} />;
  }

  return (
    <>
      <Header
        mode={route.view}
        activePage={route.page}
        onNavigatePage={(page) => {
          if (route.view === 'professional') {
            navigateTo({ view: 'professional', page: page as ProfessionalPage });
          } else {
            navigateTo({ view: 'kids', page: page as YoungLearnersPage });
          }
        }}
        onSelectMode={handleSelectExperience}
        onShowWelcome={() => navigateTo({ view: 'welcome' })}
      />

      {route.view === 'professional' ? (
        route.page === 'home' ? (
          <ProfessionalHome
            onNavigate={(page) => navigateTo({ view: 'professional', page })}
          />
        ) : route.page === 'book-workshop' ? (
          <BookWorkshopPage
            onNavigate={(page) => navigateTo({ view: 'professional', page })}
          />
        ) : (
          <ProfessionalSection
            page={route.page}
            onNavigate={(page) => navigateTo({ view: 'professional', page })}
          />
        )
      ) : route.page === 'home' ? (
        <KidsHome onNavigate={(page) => navigateTo({ view: 'kids', page })} />
      ) : (
        <YoungLearnersSection
          page={route.page}
          onNavigate={(page) => navigateTo({ view: 'kids', page })}
        />
      )}

      <Footer mode={route.view} onSelectMode={handleSelectExperience} />
    </>
  );
}

export default App;
