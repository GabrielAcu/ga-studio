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
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import WhatsAppButton from '../components/WhatsAppButton';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionReveal';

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

      {/* 3. Proyectos 100% funcionales sobre fondo visual */}
      <section className="relative overflow-hidden border-t border-[#ffe0a4]/15 py-18">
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
              subtitle="Hacé clic en cualquier tarjeta para ver el detalle o probar la web interactiva sin salir de acá."
            />
            <Link
              to="/proyectos"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#ffd36d]/40 bg-[#ffd36d]/12 px-4 py-2.5 text-sm font-semibold text-[#ffd36d] backdrop-blur-md transition-colors hover:bg-[#ffd36d]/20"
            >
              <span>Explorar portafolio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} onSelect={setSelectedProject} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Resumen compacto de planes sobre fondo petróleo */}
      <section className="border-t border-[#ffe0a4]/12 bg-crimson-mesh py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Planes a tu medida"
              title="4 niveles claros según lo que necesitás hoy"
              subtitle="Desde tu primera web profesional hasta catálogos por WhatsApp o proyectos interactivos a medida."
            />
            <Link
              to="/planes"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#f5b942] to-[#ffd36d] px-5 py-2.5 text-sm font-extrabold text-[#132635] shadow-[0_4px_0_#b9831e] hover:brightness-105"
            >
              <Sparkles className="h-4 w-4" />
              <span>Probar recomendador de plan</span>
            </Link>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <StaggerItem key={plan.id}>
                <Link
                  to="/planes"
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-all hover:-translate-y-1 ${
                    plan.highlighted
                      ? 'border-[#ffd36d]/70 bg-gradient-to-b from-[#1a3448] to-[#132635] hover:border-[#ffd36d]'
                      : 'border-[#ffe0a4]/18 bg-[#132635]/90 hover:border-[#ffd36d]/50'
                  }`}
                >
                  {plan.image && (
                    <div className="relative h-32 w-full overflow-hidden bg-[#0b1721]">
                      <img
                        src={plan.image}
                        alt={`Plan ${plan.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132635] via-[#132635]/25 to-transparent" />
                      <span className="absolute right-2.5 top-2.5 rounded-full border border-[#ffe0a4]/30 bg-[#0d1b26]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ffd36d] backdrop-blur-md">
                        {plan.badge}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-5 pt-3.5">
                    <div>
                      <h3 className="text-lg font-extrabold text-[#fffaf0]">Plan {plan.name}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#d1dfe9]">
                        {plan.shortNeed}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#ffd36d] transition-transform group-hover:translate-x-1">
                      Ver detalles <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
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
