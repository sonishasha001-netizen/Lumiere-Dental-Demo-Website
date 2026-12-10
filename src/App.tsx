import {useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {PageRoute} from './data/clinicData';
import {AboutPage, DoctorPage, GalleryPage, TreatmentsPage} from './pages/ClinicPages';
import {AppointmentPage, ContactPage} from './pages/FormsPages';
import {HomePage} from './pages/HomePage';

function routeFromPathname(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about') return 'about';
  if (clean === '/treatments') return 'treatments';
  if (clean === '/doctor') return 'doctor';
  if (clean === '/gallery') return 'gallery';
  if (clean === '/contact') return 'contact';
  if (clean === '/appointment') return 'appointment';
  return 'home';
}

function pathnameFromRoute(route: PageRoute): string {
  return route === 'home' ? '/' : `/${route}`;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => routeFromPathname(window.location.pathname));
  const [preselectedTreatment, setPreselectedTreatment] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('treatment') || '';
  });
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('lumiere_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage access issues
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('lumiere_theme', theme);
    } catch {
      // ignore storage access issues
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(routeFromPathname(window.location.pathname));
      const params = new URLSearchParams(window.location.search);
      setPreselectedTreatment(params.get('treatment') || '');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (page: PageRoute, detail?: string) => {
    let targetPath = pathnameFromRoute(page);
    if (page === 'appointment' && detail) {
      setPreselectedTreatment(detail);
      targetPath = `${targetPath}?treatment=${encodeURIComponent(detail)}`;
    } else if (page === 'appointment') {
      setPreselectedTreatment('');
    } else if (page === 'treatments' && detail) {
      targetPath = `${targetPath}#${detail}`;
    }

    if (window.location.pathname + window.location.search !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPage(page);

    if (page === 'treatments' && detail) {
      setTimeout(() => {
        const el = document.getElementById(detail);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'center'});
        } else {
          window.scrollTo({top: 0, behavior: 'smooth'});
        }
      }, 60);
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main id="main-content">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'treatments' && <TreatmentsPage onNavigate={navigate} />}
        {currentPage === 'doctor' && <DoctorPage onNavigate={navigate} />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'appointment' && <AppointmentPage preselectedTreatment={preselectedTreatment} />}
      </main>

      <Footer onNavigate={navigate} />
    </>
  );
}
