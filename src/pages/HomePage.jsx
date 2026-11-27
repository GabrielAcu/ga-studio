import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Layers } from 'lucide-react';
import { projects } from '../data/projects';
import { plans } from '../data/plans';
import { siteConfig } from '../config/site';
import HeroSection from '../sections/HeroSection';
import RubrosMarquee from '../components/RubrosMarquee';
import EduHighlightSection from '../sections/EduHighlightSection';
import LiveDemoPhone from '../components/LiveDemoPhone';
import SectionHeading from '../components/SectionHeading';
import ProjectsCarousel from '../components/ProjectsCarousel';
import PlansCarousel from '../components/PlansCarousel';
import ProjectModal from '../components/ProjectModal';
import WhatsAppButton from '../components/WhatsAppButton';
import { Reveal } from '../components/MotionReveal';

export default function HomePage({ onTriggerSurprise, festiveMode }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const featuredProjects = projects.filter((p) => p.featuredHome);

  useEffect(() => {
    document.title = 'GA Studio | Páginas Web para Negocios que Necesitan Vender';
  }, []);

  return (
    <main className="bg-[#0d1b26]">
      {/* 1. Hero con foto completa de fondo, titular vendedor y selector interactivo */}
      <HeroSection onTriggerSurprise={onTriggerSurprise} festiveMode={festiveMode} />

      {/* 1B. Cinta animada de rubros */}
      <RubrosMarquee />

      {/* 2. Demo interactiva en vivo con fondo petróleo */}
      <Reveal>
        <LiveDemoPhone />
      </Reveal>

      {/* 3. Carrusel vitrina de Proyectos 100% funcionales */}
      <section className="relative overflow-hidden border-t border-[#ffe0a4]/15 py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/crimson-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-25 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d1b26] via-[#132635]/88 to-[#0d1b26]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Proyectos en vivo"
              title="Trabajos reales que podés probar ahora mismo"
              subtitle="Deslizá o usá las flechas para recorrerlos. Tocá la imagen para probar la web interactiva sin salir de acá."
            />
            <Link
              to="/proyectos"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#ffd36d]/40 bg-[#ffd36d]/12 px-4 py-2.5 text-sm font-semibold text-[#ffd36d] backdrop-blur-md transition-colors hover:bg-[#ffd36d]/20"
            >
              <span>Ver todos en /proyectos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <ProjectsCarousel projects={featuredProjects} onSelect={setSelectedProject} />
          </Reveal>
        </div>
      </section>

      {/* 4. Carrusel deslizable de los 4 Planes con fotos */}
      <section className="border-t border-[#ffe0a4]/12 bg-crimson-mesh py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Planes a tu medida"
              title="4 niveles claros según lo que necesitás hoy"
              subtitle="Deslizá para ver cada opción o entrá a Planes para usar el recomendador interactivo."
            />
            <Link
              to="/planes"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#f5b942] to-[#ffd36d] px-5 py-2.5 text-sm font-extrabold text-[#132635] shadow-[0_4px_0_#b9831e] hover:brightness-105"
            >
              <Sparkles className="h-4 w-4" />
              <span>Probar recomendador de plan</span>
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <PlansCarousel plans={plans} />
          </Reveal>
        </div>
      </section>

      {/* 5. Apartado educativo destacado */}
      <Reveal>
        <EduHighlightSection />
      </Reveal>

      {/* 6. Cierre breve con fondo fotográfico */}
      <Reveal>
        <section className="relative overflow-hidden border-t border-[#ffe0a4]/15 py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src="/images/hero-bg.jpg"
              alt=""
              className="h-full w-full object-cover object-bottom opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b26]/95 via-[#132635]/88 to-[#0d1b26]/95" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
            <div>
              <h2 className="text-2xl font-extrabold text-[#fffaf0] sm:text-3xl">
                ¿Querés una web que llame la atención de verdad?
              </h2>
              <p className="mt-1.5 text-sm text-[#d1dfe9] sm:text-base">
                Hablamos directo por WhatsApp y pensamos juntos cómo sorprender a tus clientes.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.ctaFinal}
                source="home_bottom_cta"
              >
                Hablar por WhatsApp
              </WhatsAppButton>
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ffe0a4]/30 bg-[#132635]/80 px-5 py-3 text-sm font-semibold text-[#fffaf0] backdrop-blur-md hover:border-[#ffd36d]/60 hover:bg-[#1b364b]"
              >
                <Layers className="h-4 w-4 text-[#ffd36d]" />
                <span>Sobre mí y FAQs</span>
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
