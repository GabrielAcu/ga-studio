import { useEffect } from 'react';
import AboutSection from '../sections/AboutSection';
import FaqSection from '../sections/FaqSection';
import FinalCtaSection from '../sections/FinalCtaSection';

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Sobre mí, Preguntas Frecuentes y Contacto | GA Studio';
  }, []);

  return (
    <main className="bg-crimson-mesh">
      {/* Atmospheric top visual strip */}
      <div className="relative overflow-hidden border-b border-[#60a5fa]/15 py-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050c26]/75 to-[#050c26]" />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-[#2ee8b7]/35 bg-[#2ee8b7]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2ee8b7]">
            Trato directo
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-[#ffffff] sm:text-4xl">
            Conocé quién está detrás y sacate todas las dudas
          </h1>
        </div>
      </div>

      <AboutSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
