import { motion } from 'framer-motion';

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
    <div className="relative overflow-hidden border-y border-blue-400/20 bg-[#04091e] py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#04091e] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#04091e] to-transparent" />

      <motion.div
        className="flex w-max items-center gap-6"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((rubro, idx) => (
          <div key={`${rubro}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-100/90 sm:text-sm">
              {rubro}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#2ee8b7] shadow-[0_0_8px_#2ee8b7]"
              aria-hidden="true"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
