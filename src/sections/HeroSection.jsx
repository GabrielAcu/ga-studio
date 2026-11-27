import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Sparkles, MapPin } from 'lucide-react';
import { siteConfig } from '../config/site';
import { buildHangingOrnaments } from '../utils/xmasSvg';
import { isChristmasSeason } from '../utils/season';
import WhatsAppButton from '../components/WhatsAppButton';
import TypewriterText from '../components/TypewriterText';

// Titular comercial directo (sin saltos verticales ni recortes en móvil)
const heroPhrases = [
  'vender más.',
  'recibir consultas.',
  'destacarse online.',
  'crecer de verdad.',
];

const quickNeeds = [
  {
    id: 'negocio',
    label: 'Página para mi negocio',
    message:
      '¡Hola Gabriel! Quiero hacer una página web profesional para mi negocio/emprendimiento. ¿Me contás cómo trabajás?',
  },
  {
    id: 'catalogo',
    label: 'Catálogo para vender por WhatsApp',
    message:
      '¡Hola Gabriel! Necesito un catálogo online para mostrar mis productos y recibir pedidos por WhatsApp.',
  },
  {
    id: 'app',
    label: 'Aplicación o sistema a medida',
    message:
      '¡Hola Gabriel! Tengo una idea para una aplicación o sistema web a medida y me gustaría charlarla.',
  },
  {
    id: 'educativo',
    label: 'Proyecto educativo interactivo',
    message: siteConfig.whatsappMessages.educational,
  },
];

export default function HeroSection({ onTriggerSurprise, festiveMode }) {
  const [selectedNeed, setSelectedNeed] = useState(quickNeeds[0]);
  const hangingOrnaments = useMemo(() => buildHangingOrnaments(), []);
  const inXmas = isChristmasSeason();

  return (
    <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-18">
      {/* Foto completa de fondo cinematográfica con overlay oscuro para contraste perfecto */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-45 scale-105"
        />
        <div
          className={`absolute inset-0 transition-colors duration-700 ${
            festiveMode
              ? 'bg-gradient-to-r from-[#0a0a0f]/95 via-[#140d18]/85 to-[#0a0a0f]/80'
              : 'bg-gradient-to-r from-[#0a0a0f]/95 via-[#0a0a0f]/82 to-[#0a0a0f]/70'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-[#0a0a0f]/50" />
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
          {/* Left column — limpia, directa y vendedora */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0e0e16]/85 py-1.5 pl-1.5 pr-4 backdrop-blur-md">
                <img
                  src={siteConfig.avatarUrl}
                  alt={`Foto de ${siteConfig.brandName}`}
                  className="h-8 w-8 rounded-full border border-violet-400/50 object-cover"
                />
                <div className="text-left leading-tight">
                  <p className="text-xs font-bold text-white">{siteConfig.brandName}</p>
                  <p className="inline-flex items-center gap-1 text-[11px] text-slate-300">
                    <MapPin className="h-3 w-3 text-emerald-400" />
                    {siteConfig.location}
                  </p>
                </div>
              </div>

              {onTriggerSurprise && (
                <button
                  type="button"
                  onClick={onTriggerSurprise}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-2 text-xs font-semibold text-amber-200 backdrop-blur-md transition-all hover:scale-105 hover:bg-amber-400/20"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  <span>{inXmas ? 'Ver ambientación navideña' : 'Ver demo de campaña especial'}</span>
                </button>
              )}
            </div>

            {/* Titular vendedor directo + altura fija sin recortes en móvil */}
            <h1 className="mt-6 text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              <span className="block">Páginas web para negocios que necesitan</span>
              <span className="mt-1 block h-[1.3em] whitespace-nowrap bg-gradient-to-r from-red-500 via-rose-400 to-amber-300 bg-clip-text text-transparent">
                <TypewriterText phrases={heroPhrases} />
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              No solo estar online: diseñamos{' '}
              <strong className="font-semibold text-white">
                sitios interactivos, catálogos con pedidos por WhatsApp y proyectos a medida
              </strong>{' '}
              pensados para llamar la atención y convertir visitas en clientes reales.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.hero}
                source="hero_primary"
                size="lg"
              >
                Quiero mi página web
              </WhatsAppButton>

              <Link
                to="/proyectos"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15"
              >
                <span>Ver proyectos en vivo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-xs text-amber-200/90 sm:text-sm">
              <GraduationCap className="h-4 w-4 shrink-0 text-amber-400" />
              <span>
                ¿Sos docente?{' '}
                <Link
                  to="/educativo"
                  className="font-semibold text-amber-300 underline decoration-amber-400/50 underline-offset-4 hover:text-amber-200"
                >
                  Conocé el apartado educativo interactivo →
                </Link>
              </span>
            </div>
          </motion.div>

          {/* Right column: Interactive quick selector */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="glass-card rounded-2xl p-6 shadow-2xl shadow-black/60">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                Empezá en 10 segundos
              </p>
              <h2 className="mt-1 text-xl font-bold text-white">
                ¿Qué necesitás crear hoy?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Elegí una opción y abrimos WhatsApp con tu consulta ya lista.
              </p>

              <div className="mt-4 space-y-2.5">
                {quickNeeds.map((item) => {
                  const active = selectedNeed.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedNeed(item)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all active:scale-[0.99] ${
                        active
                          ? 'border-rose-500/80 bg-rose-600/20 text-white shadow-sm'
                          : 'border-white/10 bg-[#0b0b12]/70 text-slate-200 hover:border-rose-500/35 hover:bg-white/10'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          active ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]' : 'bg-white/20'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <WhatsAppButton
                  message={selectedNeed.message}
                  source="hero_quick_selector"
                  detail={selectedNeed.id}
                  variant="primary"
                  className="w-full"
                >
                  Consultar por WhatsApp
                </WhatsAppButton>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
