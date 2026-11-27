import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles } from 'lucide-react';
import { buildChristmasTreeSVG, buildGiftBoxSVG } from '../utils/xmasSvg';
import WhatsAppButton from './WhatsAppButton';

const planGifts = [
  {
    id: 'regalo-presencia',
    label: 'Regalo 1',
    hint: 'Presencia & Impulso',
    tag: 'REGALO #1 · PLAN PRESENCIA / IMPULSO',
    badge: 'Beneficio Especial Fiestas',
    title: 'Diseño profesional + Ambientación estacional bonificada',
    desc: 'Contratando tu página web (Plan Presencia o Impulso), incluimos sin cargo la vista previa personalizada para compartir en WhatsApp e Instagram + puesta online asistida.',
    perks: [
      'Asesoramiento y propuesta inicial 100% sin cargo',
      'Botones de WhatsApp con mensajes prearmados incluidos',
      'Optimización mobile-first y velocidad de carga',
    ],
    cta: 'Reclamar Regalo #1 por WhatsApp',
    waMsg:
      '¡Hola Gabriel! Abrí el Regalo #1 del arbolito en tu web (Plan Presencia/Impulso) y quiero consultar para hacer mi página.',
    boxColor: ['#ff5969', '#cf122a', '#740615'],
    ribbonColor: ['#fff3b8', '#e0a932', '#885b08'],
  },
  {
    id: 'regalo-venta',
    label: 'Regalo 2',
    hint: 'Catálogo + WhatsApp',
    tag: 'REGALO #2 · PLAN VENTA',
    badge: 'Especial Emprendimientos',
    title: 'Tu catálogo online con carga inicial de productos incluida',
    desc: 'Arrancá a vender por WhatsApp más rápido: armamos tu catálogo filtrable con carrito directo a WhatsApp y te ayudamos a cargar tus primeros productos para que salgas online sin trabas.',
    perks: [
      'Carga inicial de productos y categorías asistida',
      'Armador de pedido automático directo a tu WhatsApp',
      'Diseño pensado para vender desde el celular',
    ],
    cta: 'Reclamar Regalo #2 por WhatsApp',
    waMsg:
      '¡Hola Gabriel! Abrí el Regalo #2 del arbolito en tu web (Plan Venta / Catálogo WhatsApp) y quiero consultar para mi tienda.',
    boxColor: ['#ffe89c', '#d69b27', '#744c05'],
    ribbonColor: ['#ff5969', '#c8102e', '#6d0514'],
  },
  {
    id: 'regalo-medida',
    label: 'Regalo 3',
    hint: 'A Medida & Educativo',
    tag: 'REGALO #3 · A MEDIDA / EDUCATIVO',
    badge: 'Ideas y Proyectos Especiales',
    title: 'Sesión de diseño de idea + efecto interactivo especial',
    desc: 'Para aplicaciones web, sistemas de gestión o proyectos educativos interactivos: bajamos tu idea a un plan claro sin cargo y sumamos una micro-interacción a medida para destacar tu proyecto.',
    perks: [
      'Análisis de tu idea y presupuesto claro sin compromiso',
      'Prototipo de estructura antes de programar',
      'Atención directa de principio a fin conmigo',
    ],
    cta: 'Reclamar Regalo #3 por WhatsApp',
    waMsg:
      '¡Hola Gabriel! Abrí el Regalo #3 del arbolito en tu web (Plan A Medida / Educativo) y quiero contarte mi idea.',
    boxColor: ['#62dba0', '#13824c', '#053b1f'],
    ribbonColor: ['#fff3b8', '#e0a932', '#885b08'],
  },
];

export default function XmasPlansTree() {
  const [openedIds, setOpenedIds] = useState([]);
  const [activeGift, setActiveGift] = useState(null);

  const treeSvg = useMemo(() => buildChristmasTreeSVG(), []);
  const giftSvgs = useMemo(
    () => planGifts.map((g, i) => buildGiftBoxSVG(g.boxColor, g.ribbonColor, i)),
    []
  );

  const handleOpenGift = (gift) => {
    setActiveGift(gift);
    setOpenedIds((prev) => (prev.includes(gift.id) ? prev : [...prev, gift.id]));
  };

  return (
    <section
      id="navidad-planes"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-[#161020] via-[#0f1722] to-[#0b1b16] p-6 shadow-2xl shadow-black/50 sm:p-10"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Especial Fiestas en Planes
          </span>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Abrí un regalo del arbolito y descubrí una{' '}
            <span className="text-amber-300">sorpresa para tu plan</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Tocá cualquiera de los 3 regalos al pie del árbol para destrabar un beneficio pensado
            según el tipo de proyecto que querés lanzar y reclamarlo directo por WhatsApp.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { step: 'Paso 1', text: 'Tocá uno de los 3 regalos debajo del arbolito.' },
              { step: 'Paso 2', text: 'Descubrí la sorpresa para tu plan.' },
              { step: 'Paso 3', text: 'Reclamalo directo por WhatsApp.' },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-xs text-slate-200"
              >
                <strong className="mb-1 block text-[11px] uppercase tracking-wider text-amber-300">
                  {item.step}
                </strong>
                {item.text}
              </div>
            ))}
          </div>
        </div>

        {/* Right Stage: Illustrated SVG Tree + 3 Interactive Gift Boxes */}
        <div className="flex flex-col items-center lg:col-span-6">
          <div
            className="w-full max-w-[330px] drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
            dangerouslySetInnerHTML={{ __html: treeSvg }}
          />

          <div className="relative z-10 -mt-12 grid w-full max-w-[440px] grid-cols-3 gap-3">
            {planGifts.map((gift, idx) => {
              const isOpened = openedIds.includes(gift.id);
              return (
                <button
                  key={gift.id}
                  type="button"
                  onClick={() => handleOpenGift(gift)}
                  className={`group relative flex flex-col items-center rounded-2xl border px-2 pb-3 pt-4 text-center backdrop-blur-md transition-all duration-200 hover:-translate-y-2 hover:border-amber-300 hover:shadow-[0_14px_28px_rgba(0,0,0,0.5),0_0_20px_rgba(255,217,125,0.28)] ${
                    isOpened
                      ? 'is-opened border-emerald-400/50 bg-[#0f2420]/85'
                      : 'border-amber-300/40 bg-[#101c26]/80'
                  }`}
                >
                  <span
                    className={`absolute -top-2.5 whitespace-nowrap rounded-full border border-amber-300 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white shadow ${
                      isOpened
                        ? 'bg-gradient-to-r from-emerald-600 to-emerald-800'
                        : 'bg-gradient-to-r from-rose-600 to-red-800'
                    }`}
                  >
                    {isOpened ? 'Abierto ✓' : 'Abrir'}
                  </span>

                  <div dangerouslySetInnerHTML={{ __html: giftSvgs[idx] }} />

                  <span className="mt-1 text-xs font-extrabold text-amber-300 sm:text-sm">
                    {gift.label}
                  </span>
                  <span className="mt-0.5 text-[11px] leading-tight text-slate-300">
                    {gift.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Gift Unlock Modal */}
      <AnimatePresence>
        {activeGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGift(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-amber-300/45 bg-gradient-to-b from-[#1a1324] to-[#0e141c] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveGift(null)}
                aria-label="Cerrar regalo"
                className="absolute right-4 top-4 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="inline-block rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                {activeGift.tag}
              </span>

              <h3 className="mt-3 text-2xl font-extrabold text-white">{activeGift.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{activeGift.desc}</p>

              <ul className="mt-5 space-y-2.5 rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-slate-200">
                {activeGift.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <WhatsAppButton
                  message={activeGift.waMsg}
                  source="xmas_plan_gift_modal"
                  detail={activeGift.id}
                  variant="edu"
                  size="lg"
                  className="w-full"
                >
                  {activeGift.cta}
                </WhatsAppButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
