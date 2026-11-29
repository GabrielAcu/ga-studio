import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors,
  ShoppingBag,
  GraduationCap,
  Wrench,
  MessageCircle,
  Check,
  ExternalLink,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';

const demos = [
  {
    id: 'tienda',
    label: 'Tienda',
    icon: ShoppingBag,
    brand: 'Tienda Urbana',
    headline: 'Elegí productos y pedí directo',
    items: [
      { name: 'Buzo Oversize Algodón', price: '$42.000' },
      { name: 'Remera Estampada', price: '$21.000' },
      { name: 'Gorra Vintage', price: '$15.500' },
    ],
    ctaLabel: 'Enviar pedido por WhatsApp',
    waMessage:
      '¡Hola Gabriel! Probé la demo de catálogo en GA Studio y quiero una tienda con pedidos por WhatsApp.',
  },
  {
    id: 'barberia',
    label: 'Servicios',
    icon: Scissors,
    brand: 'Barbería Sur',
    headline: 'Cortes y turnos en 1 clic',
    items: [
      { name: 'Corte clásico + perfilado', price: '$12.000' },
      { name: 'Barba completa', price: '$8.500' },
      { name: 'Combo Corte + Barba', price: '$18.000' },
    ],
    ctaLabel: 'Reservar por WhatsApp',
    waMessage:
      '¡Hola Gabriel! Probé la demo interactiva de servicios en GA Studio y quiero una web así para mi negocio.',
  },
  {
    id: 'oficio',
    label: 'Oficios',
    icon: Wrench,
    brand: 'Construcciones',
    headline: 'Presupuestos claros y rápidos',
    items: [
      { name: 'Instalaciones eléctricas', price: 'Consultar' },
      { name: 'Refacciones y pintura', price: 'Consultar' },
      { name: 'Visita y presupuesto', price: 'Sin cargo' },
    ],
    ctaLabel: 'Pedir presupuesto',
    waMessage:
      '¡Hola Gabriel! Probé la demo para oficios en GA Studio y quiero una web para mostrar mis trabajos.',
  },
  {
    id: 'docente',
    label: 'Docente',
    icon: GraduationCap,
    brand: 'Aula Interactiva',
    headline: 'Aprender explorando en clase',
    items: [
      { name: 'Mapa interactivo por clics', price: 'Geografía' },
      { name: 'Trivia con puntaje vivo', price: '10 preg.' },
      { name: 'Línea de tiempo animada', price: 'Historia' },
    ],
    ctaLabel: 'Crear proyecto educativo',
    waMessage:
      '¡Hola Gabriel! Probé la demo educativa en GA Studio y tengo una idea para trabajar con mis alumnos.',
  },
];

export default function HeroPhoneWidget() {
  const [active, setActive] = useState(demos[0]);
  const [selectedItems, setSelectedItems] = useState([demos[0].items[0].name]);
  const [previewSent, setPreviewSent] = useState(false);

  const handleSelectDemo = (demo) => {
    setActive(demo);
    setSelectedItems([demo.items[0].name]);
    setPreviewSent(false);
  };

  const toggleItem = (itemName) => {
    setPreviewSent(false);
    setSelectedItems((prev) =>
      prev.includes(itemName) ? prev.filter((i) => i !== itemName) : [...prev, itemName]
    );
  };

  const simulatedOrderText = `Hola ${active.brand}! Quiero consultar por: ${
    selectedItems.length > 0 ? selectedItems.join(', ') : active.items[0].name
  }.`;

  return (
    <div className="mx-auto w-full max-w-[360px]">
      {/* Rubro switcher tabs right above the phone */}
      <div className="mb-3 flex flex-wrap items-center justify-center gap-1.5">
        {demos.map((demo) => {
          const Icon = demo.icon;
          const isSelected = active.id === demo.id;
          return (
            <button
              key={demo.id}
              type="button"
              onClick={() => handleSelectDemo(demo)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all active:scale-95 ${
                isSelected
                  ? 'border-[#facc15] bg-[#facc15] text-[#050c26] shadow-md'
                  : 'border-blue-400/25 bg-[#0b1a4d]/85 text-blue-100 backdrop-blur-md hover:border-[#2ee8b7]/60'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{demo.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Phone Frame */}
      <div className="rounded-[2.2rem] border-[5px] border-blue-400/30 bg-[#04091e]/95 p-3 shadow-2xl shadow-black/60 backdrop-blur-md">
        <div className="mx-auto mb-2.5 flex items-center justify-between px-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#2ee8b7]">
            Probá tu futura web
          </span>
          <div className="h-4 w-20 rounded-full bg-white/10" />
          <span className="text-[10px] text-blue-200/75">En vivo</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="rounded-[1.5rem] border border-blue-400/20 bg-gradient-to-b from-[#0d1f5c] to-[#060f30] p-4"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-[#2ee8b7]/40 bg-[#2ee8b7]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#2ee8b7]">
                {active.brand}
              </span>
              <span className="text-[11px] text-blue-100/80">
                Elegidos: <strong className="text-white">{selectedItems.length}</strong>
              </span>
            </div>

            <h2 className="mt-2.5 text-base font-extrabold leading-snug text-white">
              {active.headline}
            </h2>

            <div className="mt-3 space-y-2">
              {active.items.map((item) => {
                const checked = selectedItems.includes(item.name);
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => toggleItem(item.name)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition-all active:scale-[0.98] ${
                      checked
                        ? 'border-[#2ee8b7]/70 bg-[#2ee8b7]/15'
                        : 'border-blue-400/15 bg-[#04091e]/80 hover:border-blue-400/40'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          checked
                            ? 'border-[#2ee8b7] bg-[#2ee8b7] text-[#050c26]'
                            : 'border-blue-300/35'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <span className="text-xs font-semibold text-white">{item.name}</span>
                    </div>
                    <span className="text-xs font-bold text-[#facc15]">{item.price}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPreviewSent((s) => !s)}
              className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#facc15] px-3 py-2.5 text-xs font-extrabold text-[#050c26] transition-all hover:bg-[#fde047] active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {active.ctaLabel} ({selectedItems.length || 1})
              </span>
            </button>

            <AnimatePresence>
              {previewSent && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="mt-2.5 rounded-xl border border-emerald-400/35 bg-[#071f17] p-2.5 text-left"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    Así llega a tu WhatsApp:
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-emerald-50">
                    “{simulatedOrderText}”
                  </p>
                  <a
                    href={buildWhatsAppUrl(active.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('hero_phone_demo', active.id)}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#ffd36d] underline underline-offset-2"
                  >
                    <span>Quiero una web así</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
