import { Check, Info } from 'lucide-react';
import { siteConfig } from '../config/site';
import { plansConfig } from '../data/plans';
import WhatsAppButton from './WhatsAppButton';

const badgeColors = {
  emerald: 'border-rose-400/40 bg-[#0b090e]/85 text-rose-200',
  violet: 'border-red-400/60 bg-red-600/90 text-white',
  blue: 'border-amber-400/40 bg-[#0b090e]/85 text-amber-200',
  amber: 'border-orange-400/40 bg-[#0b090e]/85 text-orange-200',
};

export default function PlanCard({ plan }) {
  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
        plan.highlighted
          ? 'border-rose-500/70 bg-gradient-to-b from-rose-950/45 via-[#171017] to-[#121015] shadow-2xl shadow-red-950/50'
          : 'border-white/10 bg-[#141016]/90 hover:border-rose-500/40'
      }`}
    >
      {/* Foto visual propia de cada plan */}
      {plan.image && (
        <div className="relative h-40 w-full overflow-hidden bg-[#0b090e]">
          <img
            src={plan.image}
            alt={`Plan ${plan.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141016] via-[#141016]/30 to-transparent" />
          <span
            className={`absolute right-3 top-3 rounded-full border px-3 py-0.5 text-xs font-semibold backdrop-blur-md ${badgeColors[plan.accent]}`}
          >
            {plan.badge}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 pt-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-extrabold text-white">Plan {plan.name}</h3>
          {!plan.image && (
            <span
              className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${badgeColors[plan.accent]}`}
            >
              {plan.badge}
            </span>
          )}
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{plan.subtitle}</p>

        <div className="mt-5 rounded-xl border border-white/8 bg-[#0b090e] px-4 py-3">
          {plansConfig.showPrices ? (
            <>
              <p className="text-2xl font-extrabold text-white">{plan.priceLabel}</p>
              <p className="text-xs text-slate-400">{plan.priceNote}</p>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-white">Presupuesto a medida del plan</p>
              <p className="text-xs text-slate-400">{plan.priceNote} por WhatsApp</p>
            </>
          )}
        </div>

        <ul className="mt-5 flex-1 space-y-2.5 text-sm text-slate-300">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {plan.note && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-100/90">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>{plan.note}</span>
          </p>
        )}

        <div className="mt-5 border-t border-white/8 pt-4">
          <p className="mb-4 text-xs font-medium text-slate-400">
            <span className="font-semibold text-slate-200">Objetivo:</span> {plan.objective}
          </p>

          <WhatsAppButton
            message={siteConfig.whatsappMessages.plan(plan.name)}
            source="plan_card"
            detail={plan.name}
            variant={plan.highlighted ? 'primary' : 'outline'}
            className="w-full"
          >
            {plan.id === 'a-medida' ? 'Contanos tu proyecto' : `Consultar Plan ${plan.name}`}
          </WhatsAppButton>
        </div>
      </div>
    </div>
  );
}
