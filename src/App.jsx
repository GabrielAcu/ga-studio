import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import ScrollProgress from './components/ScrollProgress';
import XmasDecorations from './components/XmasDecorations';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import PlansPage from './pages/PlansPage';
import EducationalPage from './pages/EducationalPage';
import ContactPage from './pages/ContactPage';
import { siteConfig } from './config/site';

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
      </div>
      <Footer />
      <WhatsAppFloat
        message={
          isEduPage
            ? siteConfig.whatsappMessages.educational
            : siteConfig.whatsappMessages.float
        }
      />
      <XmasDecorations
        festiveMode={festiveMode}
        setFestiveMode={setFestiveMode}
        triggerSignal={triggerSignal}
      />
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
