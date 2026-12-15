import { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Home from './pages/Home';
import CaseStudies from './pages/CaseStudies';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Works from './pages/Works';
import CampaignVSVC from './pages/CampaignVSVC';
import Header from './components/Header';
import Footer from './components/Footer';
import { useLanguage } from './context/LanguageContext';

// Start every new page at the top (unless we are jumping to an anchor such as #contact)
// and give each page its own browser-tab title.
const RouteEffects = () => {
  const { pathname, hash } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    const base = 'Ertan Özaydin — UX Designer';
    let page = '';
    if (pathname.startsWith('/case-studies/')) {
      const id = pathname.split('/')[2];
      page = t.caseStudies.items[id]?.title || t.caseStudies.title;
    } else if (pathname === '/case-studies') page = t.caseStudies.title;
    else if (pathname === '/works') page = t.works.title;
    document.title = page ? `${page} · ${base}` : base;
  }, [pathname, t]);

  return null;
};

const NotFound = () => {
  const { t } = useLanguage();
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-6xl font-bold text-accent">404</p>
      <Link to="/" className="underline text-primary">{t.header.home}</Link>
    </main>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-background text-primary font-sans selection:bg-accent selection:text-white">
      <button
        type="button"
        onClick={() => document.getElementById('main')?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-primary focus:text-background focus:rounded-full">
        Skip to content
      </button>
      <RouteEffects />
      <Header />
      <div id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
          <Route path="/works" element={<Works />} />
          <Route path="/vsvc" element={<CampaignVSVC />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
