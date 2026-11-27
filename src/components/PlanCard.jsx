import { Check, Info } from 'lucide-react';
import { siteConfig } from '../config/site';
import { plansConfig } from '../data/plans';
import WhatsAppButton from './WhatsAppButton';

export default function PlanCard({ plan }) {
  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
        plan.highlighted
          ? 'border-[#ffd36d]/75 bg-gradient-to-b from-[#1a3448] via-[#132635] to-[#0f202d] shadow-2xl shadow-black/40'
          : 'border-[#ffe0a4]/18 bg-[#132635]/90 hover:border-[#ffd36d]/50'
      }`}
    >
      {plan.image && (
        <div className="relative h-40 w-full overflow-hidden bg-[#0b1721]">
          <img
            src={plan.image}
            alt={`Plan ${plan.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132635] via-[#132635]/30 to-transparent" />
          <span
            className={`absolute right-3 top-3 rounded-full border px-3 py-0.5 text-xs font-bold backdrop-blur-md ${
              plan.highlighted
                ? 'border-[#fff0cf]/70 bg-[#f5b942] text-[#132635]'
                : 'border-[#ffe0a4]/35 bg-[#0d1b26]/85 text-[#ffd36d]'
            }`}
          >
            {plan.badge}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 pt-4">
        <h3 className="text-xl font-extrabold text-[#fffaf0]">Plan {plan.name}</h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#d1dfe9]">{plan.subtitle}</p>

        <div className="mt-5 rounded-xl border border-[#ffe0a4]/15 bg-[#0b1721]/90 px-4 py-3">
          {plansConfig.showPrices ? (
            <>
              <p className="text-2xl font-extrabold text-[#ffd36d]">{plan.priceLabel}</p>
              <p className="text-xs text-[#b9ccd9]">{plan.priceNote}</p>
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-[#fffaf0]">Presupuesto a medida del plan</p>
              <p className="text-xs text-[#b9ccd9]">{plan.priceNote} por WhatsApp</p>
            </>
          )}
        </div>

        <ul className="mt-5 flex-1 space-y-2.5 text-sm text-[#e1ebf2]">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ffd36d]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {plan.note && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-[#ffd36d]/25 bg-[#ffd36d]/10 p-3 text-xs leading-relaxed text-[#fff0cf]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#ffd36d]" />
            <span>{plan.note}</span>
          </p>
        )}

        <div className="mt-5 border-t border-[#ffe0a4]/15 pt-4">
          <p className="mb-4 text-xs font-medium text-[#b9ccd9]">
            <span className="font-semibold text-[#fffaf0]">Objetivo:</span> {plan.objective}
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
