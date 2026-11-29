import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  GraduationCap,
  Sparkles,
  Zap,
  ShieldCheck,
  Users,
  Check,
} from 'lucide-react';
import { siteConfig } from '../config/site';
import { buildHangingOrnaments } from '../utils/xmasSvg';
import { isChristmasSeason } from '../utils/season';
import WhatsAppButton from '../components/WhatsAppButton';
import TypewriterText from '../components/TypewriterText';
import HeroShowcase from '../components/HeroShowcase';

const heroPhrases = [
  'profesional.',
  'que vende.',
  'a tu medida.',
  'para crecer.',
];

const heroChecks = [
  'Diseño moderno y atractivo',
  'Adaptado a móviles y computadoras',
  'Optimizado para atraer clientes',
];

const heroPillars = [
  { icon: Zap, label: 'RÁPIDAS', color: 'text-[#facc15] border-[#facc15]/45' },
  { icon: ShieldCheck, label: 'SEGURAS', color: 'text-[#2ee8b7] border-[#2ee8b7]/45' },
  { icon: Users, label: 'ORIENTADAS', color: 'text-[#facc15] border-[#facc15]/45' },
];

export default function HeroSection({ onTriggerSurprise, festiveMode }) {
  const hangingOrnaments = useMemo(() => buildHangingOrnaments(), []);
  const inXmas = isChristmasSeason();

  return (
    <section className="bg-hero-electric relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden pb-16 pt-12 sm:pb-22 sm:pt-16">
      {/* Ondas luminosas SVG propias (estilo diseño3) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      >
        <defs>
          <linearGradient id="wave-cyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2ee8b7" stopOpacity="0" />
            <stop offset="40%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="wave-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2ee8b7" stopOpacity="0.1" />
            <stop offset="65%" stopColor="#facc15" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -40 580 C 320 680, 620 460, 1020 520 C 1220 550, 1360 440, 1480 320"
          fill="none"
          stroke="url(#wave-cyan)"
          strokeWidth="2.5"
        />
        <path
          d="M 120 690 C 560 660, 860 600, 1260 410 C 1360 360, 1420 290, 1490 210"
          fill="none"
          stroke="url(#wave-gold)"
          strokeWidth="2.5"
        />
        <circle cx="1310" cy="90" r="170" fill="none" stroke="#38bdf8" strokeOpacity="0.18" strokeWidth="2" />
      </svg>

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
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column: Jerarquía limpia y escaneable */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            {onTriggerSurprise && (
              <button
                type="button"
                onClick={onTriggerSurprise}
                className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-[#2ee8b7]/35 bg-[#0b1a4d]/80 px-3.5 py-1.5 text-xs font-semibold text-[#2ee8b7] backdrop-blur-md transition-all hover:scale-105 hover:bg-[#122870]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#facc15]" />
                <span>{inXmas ? 'Ver ambientación navideña' : 'Ver demo de campaña especial'}</span>
              </button>
            )}

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              <span className="block">Diseño web</span>
              <span className="mt-1 block h-[1.22em] whitespace-nowrap text-[#2ee8b7]">
                <TypewriterText phrases={heroPhrases} />
              </span>
            </h1>

            {/* Línea dorada firma (estilo diseño3) */}
            <div className="mt-4 h-1 w-14 rounded-full bg-[#facc15]" aria-hidden="true" />

            <p className="mt-4 max-w-lg text-base leading-relaxed text-blue-100/85 sm:text-lg">
              Webs rápidas, seguras y orientadas a{' '}
              <strong className="font-semibold text-[#2ee8b7]">captar clientes</strong>. Destacá en
              Internet y convertí visitas en consultas por WhatsApp.
            </p>

            {/* 3 checks escaneables (estilo diseño2) */}
            <ul className="mt-5 space-y-2 text-sm text-blue-50/90 sm:text-base">
              {heroChecks.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 shrink-0 text-[#2ee8b7] stroke-[2.6]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* 3 insignias circulares (estilo diseño3: RÁPIDAS · SEGURAS · ORIENTADAS) */}
            <div className="mt-7 flex items-center gap-5 sm:gap-7">
              {heroPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.label} className="flex flex-col items-center gap-2">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full border bg-[#0b1a4d]/80 shadow-lg backdrop-blur-md ${pillar.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.14em] text-blue-100/85">
                      {pillar.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTAs destacados */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.hero}
                source="hero_primary"
                size="lg"
              >
                Quiero mi página web
              </WhatsAppButton>

              <Link
                to="/planes"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-400/35 bg-[#0b1a4d]/70 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#2ee8b7]/60 hover:bg-[#122870] sm:text-base"
              >
                <span>Planes desde $150.000</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-1.5 text-xs text-blue-200/80 sm:text-sm">
              <GraduationCap className="h-4 w-4 shrink-0 text-[#2ee8b7]" />
              <span>¿Sos docente?</span>
              <Link
                to="/educativo"
                className="font-semibold text-[#2ee8b7] underline decoration-[#2ee8b7]/50 underline-offset-4 hover:text-white"
              >
                Apartado educativo interactivo →
              </Link>
            </div>
          </motion.div>

          {/* Right column: Vitrina multi-dispositivo con webs reales + celular interactivo */}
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
