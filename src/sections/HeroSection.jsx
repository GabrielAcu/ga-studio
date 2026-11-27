import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Sparkles, MapPin, ShieldCheck, Clock } from 'lucide-react';
import { siteConfig } from '../config/site';
import { buildHangingOrnaments } from '../utils/xmasSvg';
import { isChristmasSeason } from '../utils/season';
import WhatsAppButton from '../components/WhatsAppButton';
import TypewriterText from '../components/TypewriterText';
import HeroPhoneWidget from '../components/HeroPhoneWidget';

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
    <section className="relative flex min-h-[calc(100svh-65px)] items-end overflow-hidden pb-14 pt-24 sm:items-center sm:pb-18 sm:pt-14">
      {/* Foto completa al 100% + velo direccional estilo Operación Historia */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-[68%_center] brightness-110 contrast-105 sm:object-center"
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
            className="lg:col-span-7"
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

            <h1 className="mt-5 text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-[#fffaf0] sm:text-5xl lg:text-[3.2rem]">
              <span className="block">Páginas web para negocios que necesitan</span>
              <span className="mt-1 block h-[1.3em] whitespace-nowrap bg-gradient-to-r from-[#ffd36d] via-[#ffe89c] to-[#f5b942] bg-clip-text text-transparent">
                <TypewriterText phrases={heroPhrases} />
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#e1ebf2] sm:text-lg">
              No solo estar online: en <strong className="text-[#fffaf0]">GA Studio</strong> creamos{' '}
              <strong className="font-semibold text-[#ffd36d]">
                sitios interactivos y catálogos con pedidos por WhatsApp
              </strong>{' '}
              con trato directo con Gabriel.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.hero}
                source="hero_primary"
                size="lg"
              >
                Quiero mi página web
              </WhatsAppButton>

              <Link
                to="/planes"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ffe0a4]/35 bg-[#132635]/80 px-6 py-3.5 text-base font-semibold text-[#fffaf0] backdrop-blur-md transition-colors hover:border-[#ffd36d]/70 hover:bg-[#1b364b]"
              >
                <span>Ver planes desde $150.000</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust & Risk-Free Guarantee pills */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#d1dfe9] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#ffd36d]" />
                Online en 5 a 10 días
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#ffd36d]" />
                Propuesta inicial sin cargo
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-1.5 text-xs text-[#ffe89c]/90 sm:text-sm">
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

          {/* Right column: Celular interactivo EN VIVO en los primeros 5 segundos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <HeroPhoneWidget />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
