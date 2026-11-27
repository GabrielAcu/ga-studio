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
      <div className="relative overflow-hidden border-b border-rose-500/15 py-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/crimson-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090d]/75 to-[#09090d]" />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-rose-500/35 bg-rose-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-rose-200">
            Trato directo
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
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
