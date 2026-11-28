import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import ScrollProgress from './components/ScrollProgress';
import HomePage from './pages/HomePage';
import { siteConfig } from './config/site';

// Code-splitting por ruta y carga diferida de animaciones navideñas
const XmasDecorations = lazy(() => import('./components/XmasDecorations'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const PlansPage = lazy(() => import('./pages/PlansPage'));
const EducationalPage = lazy(() => import('./pages/EducationalPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#0d1b26]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#ffd36d]/30 border-t-[#ffd36d]" />
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const isEduPage = location.pathname === '/educativo';
  const [festiveMode, setFestiveMode] = useState(false);
  const [triggerSignal, setTriggerSignal] = useState(0);

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.hash]);

  const handleTriggerSurprise = () => {
    setTriggerSignal((n) => n + 1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0d1b26] text-[#fffaf0]">
      <ScrollProgress />
      <Navbar />
      <div className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onTriggerSurprise={handleTriggerSurprise}
                  festiveMode={festiveMode}
                />
              }
            />
            <Route path="/proyectos" element={<ProjectsPage />} />
            <Route path="/planes" element={<PlansPage />} />
            <Route path="/educativo" element={<EducationalPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
      <WhatsAppFloat
        message={
          isEduPage
            ? siteConfig.whatsappMessages.educational
            : siteConfig.whatsappMessages.float
        }
      />
      <Suspense fallback={null}>
        <XmasDecorations
          festiveMode={festiveMode}
          setFestiveMode={setFestiveMode}
          triggerSignal={triggerSignal}
        />
      </Suspense>
      <Analytics />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
