import { motion } from 'framer-motion';

// Alineado 100% con los proyectos reales y demos interactivas presentes en el sitio
const rubros = [
  'Construcciones y Oficios',
  'Catálogos por WhatsApp',
  'Equipamiento Audiovisual',
  'Docentes y Aulas Interactivas',
  'Servicios y Turnos Online',
  'Tiendas y Comercios',
  'Emprendimientos Locales',
];

export default function RubrosMarquee() {
  const items = [...rubros, ...rubros];

  return (
    <div className="relative overflow-hidden border-y border-[#ffe0a4]/20 bg-[#0b1721] py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0b1721] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0b1721] to-transparent" />

      <motion.div
        className="flex w-max items-center gap-6"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((rubro, idx) => (
          <div key={`${rubro}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#f1e7d5] sm:text-sm">
              {rubro}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#ffd36d] shadow-[0_0_8px_#ffd36d]"
              aria-hidden="true"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
