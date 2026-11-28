import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  GraduationCap,
  Sparkles,
  MapPin,
  ShieldCheck,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../config/site';
import { buildHangingOrnaments } from '../utils/xmasSvg';
import { isChristmasSeason } from '../utils/season';
import WhatsAppButton from '../components/WhatsAppButton';
import TypewriterText from '../components/TypewriterText';
import HeroShowcase from '../components/HeroShowcase';

const heroPhrases = [
  'vender más.',
  'recibir consultas.',
  'destacarse online.',
  'crecer de verdad.',
];

export default function HeroSection({ onTriggerSurprise, festiveMode }) {
  const hangingOrnaments = useMemo(() => buildHangingOrnaments(), []);
  const inXmas = isChristmasSeason();

  return (
    <section className="relative flex min-h-[calc(100svh-65px)] items-center overflow-hidden pb-14 pt-10 sm:pb-18 sm:pt-14">
      {/* Fondo atmosférico basado en proyectos reales con velo direccional Petróleo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/projects/gabriel-construcciones.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-30 blur-[2px] scale-105"
        />
        <div className="hero-veil absolute inset-0" />
        {festiveMode && (
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0d1b26]/30 via-transparent to-amber-400/12" />
        )}
        <span className="hero-sparkle right-[16%] top-[16%] h-2 w-2 sm:right-[28%] sm:top-[22%]" />
        <span
          className="hero-sparkle right-[34%] top-[10%] h-1.5 w-1.5 sm:right-[14%] sm:top-[52%]"
          style={{ animationDelay: '1.1s' }}
        />
      </div>

      {/* Adornos colgantes cuando el modo navideño está activo */}
      {festiveMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-64 overflow-hidden lg:block"
        >
          {hangingOrnaments.map((o) => (
            <div
              key={o.key}
              className="xmas-hang"
              style={{
                left: o.left,
                marginLeft: o.marginLeft,
                '--d': o.duration,
                '--del': o.delay,
                '--amp': o.amp,
              }}
              dangerouslySetInnerHTML={{ __html: o.svg }}
            />
          ))}
        </div>
      )}

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffe0a4]/30 bg-[#0d1b26]/85 px-3.5 py-1.5 text-xs font-medium text-[#fff0cf] backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-[#ffd36d]" />
                {siteConfig.location}
              </span>

              {onTriggerSurprise && (
                <button
                  type="button"
                  onClick={onTriggerSurprise}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd36d]/40 bg-[#ffd36d]/12 px-3.5 py-1.5 text-xs font-semibold text-[#ffd36d] backdrop-blur-md transition-all hover:scale-105 hover:bg-[#ffd36d]/20"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{inXmas ? 'Ver ambientación navideña' : 'Ver demo de campaña'}</span>
                </button>
              )}
            </div>

            <h1 className="mt-5 text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-[#fffaf0] sm:text-5xl lg:text-[3.05rem]">
              <span className="block">Páginas web para negocios que necesitan</span>
              <span className="mt-1 block h-[1.3em] whitespace-nowrap bg-gradient-to-r from-[#ffd36d] via-[#ffe89c] to-[#f5b942] bg-clip-text text-transparent">
                <TypewriterText phrases={heroPhrases} />
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#e1ebf2] sm:text-lg">
              Mirá a la derecha nuestras <strong className="text-[#fffaf0]">webs reales online</strong>{' '}
              o probá cómo quedaría tu negocio en el celular. En{' '}
              <strong className="text-[#ffd36d]">GA Studio</strong> hablás directo con Gabriel.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.hero}
                source="hero_primary"
                size="lg"
              >
                Pedir boceto sin cargo
              </WhatsAppButton>

              <Link
                to="/planes"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ffe0a4]/35 bg-[#132635]/80 px-5 py-3.5 text-sm font-semibold text-[#fffaf0] backdrop-blur-md transition-colors hover:border-[#ffd36d]/70 hover:bg-[#1b364b] sm:text-base"
              >
                <span>Planes desde $150.000</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust, speed & risk-free guarantee right above the fold */}
            <div className="mt-6 grid grid-cols-1 gap-2 rounded-2xl border border-[#ffe0a4]/20 bg-[#0d1b26]/75 p-3.5 text-xs text-[#d9e4ec] backdrop-blur-md sm:grid-cols-3">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ffd36d]" />
                3 webs reales online
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="h-4 w-4 shrink-0 text-[#ffd36d]" />
                Lista en 5 a 10 días
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#ffd36d]" />
                Boceto sin compromiso
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-[#ffe89c]/90 sm:text-sm">
              <GraduationCap className="h-4 w-4 shrink-0 text-[#ffd36d]" />
              <span>¿Sos docente?</span>
              <Link
                to="/educativo"
                className="font-semibold text-[#ffd36d] underline decoration-[#ffd36d]/50 underline-offset-4 hover:text-[#fff0cf]"
              >
                Apartado educativo interactivo →
              </Link>
            </div>
          </motion.div>

          {/* Right column: Vitrina real en Notebook + Celular interactivo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <HeroShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
