import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors,
  ShoppingBag,
  GraduationCap,
  Wrench,
  MessageCircle,
  Sparkles,
  Check,
  ExternalLink,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';
import WhatsAppButton from './WhatsAppButton';

const demos = [
  {
    id: 'barberia',
    label: 'Barbería / Servicios',
    icon: Scissors,
    theme: 'from-amber-500/30 via-orange-500/15 to-[#111118]',
    accent: 'text-amber-300',
    pill: 'bg-amber-400/20 text-amber-200 border-amber-400/30',
    brand: 'Barbería Sur',
    headline: 'Cortes y estilo con turno en 1 clic',
    items: [
      { name: 'Corte clásico + perfilado', price: '$12.000' },
      { name: 'Barba completa con toalla', price: '$8.500' },
      { name: 'Combo Corte + Barba', price: '$18.000' },
    ],
    ctaLabel: 'Reservar por WhatsApp',
    waMessage: '¡Hola Gabriel! Probé la demo interactiva de servicios/barbería y quiero algo así para mi negocio.',
  },
  {
    id: 'tienda',
    label: 'Tienda / Catálogo',
    icon: ShoppingBag,
    theme: 'from-violet-500/30 via-fuchsia-500/15 to-[#111118]',
    accent: 'text-violet-300',
    pill: 'bg-violet-400/20 text-violet-200 border-violet-400/30',
    brand: 'Tienda Urbana',
    headline: 'Elegí tus productos y pedí directo',
    items: [
      { name: 'Buzo Oversize Algodón', price: '$42.000' },
      { name: 'Remera Estampada', price: '$21.000' },
      { name: 'Gorra Vintage', price: '$15.500' },
    ],
    ctaLabel: 'Enviar pedido por WhatsApp',
    waMessage: '¡Hola Gabriel! Probé la demo de catálogo en tu web y quiero una tienda con pedidos por WhatsApp.',
  },
  {
    id: 'oficio',
    label: 'Oficios / Construcciones',
    icon: Wrench,
    theme: 'from-sky-500/30 via-blue-500/15 to-[#111118]',
    accent: 'text-sky-300',
    pill: 'bg-sky-400/20 text-sky-200 border-sky-400/30',
    brand: 'Servicios Integrales',
    headline: 'Presupuestos claros y trabajos reales',
    items: [
      { name: 'Instalaciones eléctricas', price: 'Consultar' },
      { name: 'Refacciones y pintura', price: 'Consultar' },
      { name: 'Urgencias 24 hs', price: 'Directo' },
    ],
    ctaLabel: 'Pedir presupuesto',
    waMessage: '¡Hola Gabriel! Probé la demo para oficios/servicios y quiero una web para mostrar mis trabajos.',
  },
  {
    id: 'docente',
    label: 'Docente / Aula',
    icon: GraduationCap,
    theme: 'from-emerald-500/30 via-cyan-500/15 to-[#111118]',
    accent: 'text-emerald-300',
    pill: 'bg-emerald-400/20 text-emerald-200 border-emerald-400/30',
    brand: 'Aula Interactiva',
    headline: 'Aprender explorando y jugando',
    items: [
      { name: 'Mapa interactivo por clics', price: 'Nivel 1' },
      { name: 'Trivia con puntaje en vivo', price: '10 preg.' },
      { name: 'Línea de tiempo animada', price: 'Historia' },
    ],
    ctaLabel: 'Crear proyecto educativo',
    waMessage: '¡Hola Gabriel! Probé la demo educativa en tu web y tengo una idea para trabajar con mis alumnos.',
  },
];

export default function LiveDemoPhone() {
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
    <section className="border-t border-[#ffe0a4]/15 bg-crimson-mesh py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left selector */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd36d]/35 bg-[#ffd36d]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffd36d]">
              <Sparkles className="h-3.5 w-3.5" />
              Probá en vivo
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Mirá cómo se vería tu negocio en el celular de tus clientes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Elegí un rubro, marcá opciones dentro del teléfono y tocá el botón verde para ver cómo
              llega el pedido armado directo a tu WhatsApp.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {demos.map((demo) => {
                const Icon = demo.icon;
                const isSelected = active.id === demo.id;
                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => handleSelectDemo(demo)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition-all active:scale-95 sm:text-sm ${
                      isSelected
                        ? 'border-violet-500 bg-violet-500/15 text-white shadow-md shadow-violet-950/40'
                        : 'border-white/10 bg-[#13131a] text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${isSelected ? 'text-violet-300' : 'text-slate-400'}`} />
                    <span>{demo.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <WhatsAppButton
                message={active.waMessage}
                source="live_demo_phone"
                detail={active.id}
                size="lg"
              >
                Quiero algo así para mí
              </WhatsAppButton>
            </div>
          </div>

          {/* Right interactive phone mockup */}
          <div className="flex justify-center lg:col-span-6">
            <div className="relative w-full max-w-[340px] rounded-[2.4rem] border-[6px] border-white/15 bg-[#0a0a0f] p-3 shadow-2xl shadow-violet-950/40">
              <div className="mx-auto mb-3 h-5 w-28 rounded-full bg-white/10" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-[1.7rem] border border-white/10 bg-gradient-to-b ${active.theme} p-4`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${active.pill}`}>
                      {active.brand}
                    </span>
                    <span className="text-[11px] text-slate-300">
                      Elegidos: <strong className="text-white">{selectedItems.length}</strong>
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-extrabold leading-snug text-white">
                    {active.headline}
                  </h3>

                  <div className="mt-4 space-y-2">
                    {active.items.map((item) => {
                      const checked = selectedItems.includes(item.name);
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => toggleItem(item.name)}
                          className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all active:scale-95 ${
                            checked
                              ? 'border-emerald-400/60 bg-emerald-500/15'
                              : 'border-white/10 bg-[#0b0b12]/80 hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? 'border-emerald-400 bg-emerald-400 text-slate-950'
                                  : 'border-white/25'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-white">{item.name}</p>
                              <p className="text-[10px] text-slate-400">
                                {checked ? 'Agregado al pedido' : 'Tocá para agregar'}
                              </p>
                            </div>
                          </div>
                          <span className={`text-xs font-bold ${active.accent}`}>{item.price}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Botón verde 100% funcional que muestra el mensaje simulado */}
                  <button
                    type="button"
                    onClick={() => setPreviewSent((s) => !s)}
                    className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2.5 text-center text-xs font-bold text-slate-950 transition-all hover:bg-emerald-400 active:scale-95"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>
                      {active.ctaLabel} ({selectedItems.length || 1})
                    </span>
                  </button>

                  {/* Simulación en vivo del mensaje que recibiría el dueño */}
                  <AnimatePresence>
                    {previewSent && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="mt-3 rounded-xl border border-emerald-400/35 bg-[#071f17] p-3 text-left"
                      >
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                          Así llega el mensaje a tu WhatsApp:
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-emerald-50">
                          “{simulatedOrderText}”
                        </p>
                        <a
                          href={buildWhatsAppUrl(active.waMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackWhatsAppClick('live_demo_phone_inside', active.id)}
                          className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                        >
                          <span>Probar consulta real con Gabriel</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
