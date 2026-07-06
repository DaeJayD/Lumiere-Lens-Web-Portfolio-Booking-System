import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Footer from './components/Footer';
import Header from './components/Header';
import { projects } from './data/projects';
import AboutPage from './pages/AboutPage';
import BookingPage from './pages/BookingPage';
import HomePage from './pages/HomePage';
import WorkDetailPage from './pages/WorkDetailPage';
import WorksPage from './pages/WorksPage';
import './styles.css';

function readRoute() {
  const [page = 'home', slug = ''] = window.location.hash.replace('#/', '').split('/');
  return { page: page || 'home', slug };
}

function App() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const syncRoute = () => setRoute(readRoute());
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const activeProject = useMemo(
    () => projects.find((project) => project.slug === route.slug) || projects[0],
    [route.slug]
  );

  const goTo = (page, slug = '') => {
    window.location.hash = page === 'home' ? '#/' : '#/' + page + (slug ? '/' + slug : '');
    setRoute({ page, slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Header route={route.page} onNavigate={goTo} />
      {route.page === 'works' && <WorksPage projects={projects} onNavigate={goTo} />}
      {route.page === 'work' && <WorkDetailPage project={activeProject} projects={projects} onNavigate={goTo} />}
      {route.page === 'book' && <BookingPage onNavigate={goTo} />}
      {route.page === 'about' && <AboutPage onNavigate={goTo} />}
      {(route.page === 'home' || !['works', 'work', 'book', 'about'].includes(route.page)) && (
        <HomePage projects={projects} onNavigate={goTo} />
      )}
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
