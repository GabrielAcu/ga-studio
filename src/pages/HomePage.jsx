import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Layers, ShieldCheck, Clock, MessageCircle } from 'lucide-react';
import { projects } from '../data/projects';
import { plans, plansConfig } from '../data/plans';
import { siteConfig } from '../config/site';
import HeroSection from '../sections/HeroSection';
import RubrosMarquee from '../components/RubrosMarquee';
import EduHighlightSection from '../sections/EduHighlightSection';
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
    <main className="bg-[#050c26]">
      {/* 1. Hero con foto nítida, titular vendedor y celular interactivo en vivo */}
      <HeroSection onTriggerSurprise={onTriggerSurprise} festiveMode={festiveMode} />

      {/* 1B. Cinta animada de rubros */}
      <RubrosMarquee />

      {/* 2. Franja de confianza y garantía (sin riesgo) */}
      <section className="border-b border-[#60a5fa]/12 bg-[#071238] py-8">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#60a5fa]/15 bg-[#0b1a4d]/80 p-4">
            <Clock className="h-6 w-6 shrink-0 text-[#2ee8b7]" />
            <div>
              <p className="text-sm font-bold text-[#ffffff]">Entrega ágil (5 a 10 días)</p>
              <p className="text-xs text-[#93c5fd]">Fechas claras desde el primer día.</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#60a5fa]/15 bg-[#0b1a4d]/80 p-4">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#2ee8b7]" />
            <div>
              <p className="text-sm font-bold text-[#ffffff]">Pago en 2 etapas</p>
              <p className="text-xs text-[#93c5fd]">50% al aprobar diseño · 50% al publicar.</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#60a5fa]/15 bg-[#0b1a4d]/80 p-4">
            <MessageCircle className="h-6 w-6 shrink-0 text-[#2ee8b7]" />
            <div>
              <p className="text-sm font-bold text-[#ffffff]">Trato directo con Gabriel</p>
              <p className="text-xs text-[#93c5fd]">Sin bots ni intermediarios en tu proyecto.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Carrusel vitrina de Proyectos 100% funcionales */}
      <section className="relative overflow-hidden border-t border-[#60a5fa]/15 py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/crimson-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-25 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050c26] via-[#0b1a4d]/88 to-[#050c26]" />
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
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#2ee8b7]/40 bg-[#2ee8b7]/12 px-4 py-2.5 text-sm font-semibold text-[#2ee8b7] backdrop-blur-md transition-colors hover:bg-[#2ee8b7]/20"
            >
              <span>Ver portafolio completo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <ProjectsCarousel projects={featuredProjects} onSelect={setSelectedProject} />
          </Reveal>
        </div>
      </section>

      {/* 4. Carrusel deslizable de los 4 Planes con precios de referencia */}
      <section className="border-t border-[#60a5fa]/12 bg-crimson-mesh py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Planes con precios claros"
              title="4 niveles según lo que necesita tu negocio hoy"
              subtitle={plansConfig.guarantee}
            />
            <Link
              to="/planes"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#facc15] to-[#2ee8b7] px-5 py-2.5 text-sm font-extrabold text-[#0b1a4d] shadow-[0_4px_0_#ca8a04] hover:brightness-105"
            >
              <Sparkles className="h-4 w-4" />
              <span>Ver planes y recomendador</span>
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
        <section className="relative overflow-hidden border-t border-[#60a5fa]/15 py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src="/images/hero-bg.jpg"
              alt=""
              className="h-full w-full object-cover object-bottom opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050c26]/95 via-[#0b1a4d]/88 to-[#050c26]/95" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
            <div>
              <h2 className="text-2xl font-extrabold text-[#ffffff] sm:text-3xl">
                ¿Querés una web que llame la atención de verdad?
              </h2>
              <p className="mt-1.5 text-sm text-[#bfdbfe] sm:text-base">
                Hablamos directo por WhatsApp y armamos una propuesta inicial sin compromiso.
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
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#60a5fa]/30 bg-[#0b1a4d]/80 px-5 py-3 text-sm font-semibold text-[#ffffff] backdrop-blur-md hover:border-[#2ee8b7]/60 hover:bg-[#122870]"
              >
                <Layers className="h-4 w-4 text-[#2ee8b7]" />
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
