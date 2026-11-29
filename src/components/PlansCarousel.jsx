import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PlansCarousel({ plans }) {
  const scrollRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollToCard = (idx) => {
    const clamped = (idx + plans.length) % plans.length;
    setActiveIdx(clamped);
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[clamped];
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - 16,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || !el.children.length) return;
    const cardWidth = el.children[0].offsetWidth + 20;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIdx(Math.max(0, Math.min(plans.length - 1, idx)));
  };

  return (
    <div className="relative">
      {/* Quick pills to jump directly to any plan */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {plans.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                activeIdx === idx
                  ? 'bg-[#2ee8b7] text-[#0b1a4d] shadow-md shadow-amber-500/20'
                  : 'border border-[#60a5fa]/20 bg-[#0b1a4d]/80 text-[#dbeafe] hover:border-[#2ee8b7]/50'
              }`}
            >
              Plan {p.name}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollToCard(activeIdx - 1)}
            aria-label="Plan anterior"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#60a5fa]/25 bg-[#0b1a4d] text-[#ffffff] hover:border-[#2ee8b7] hover:bg-[#122870]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToCard(activeIdx + 1)}
            aria-label="Plan siguiente"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#60a5fa]/25 bg-[#0b1a4d] text-[#ffffff] hover:border-[#2ee8b7] hover:bg-[#122870]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Swipeable horizontal snap track */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {plans.map((plan) => (
          <Link
            key={plan.id}
            to="/planes"
            className={`group flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 sm:w-[46%] lg:w-[31%] ${
              plan.highlighted
                ? 'border-[#2ee8b7]/75 bg-gradient-to-b from-[#102466] to-[#0b1a4d] shadow-xl shadow-black/35'
                : 'border-[#60a5fa]/20 bg-[#0b1a4d]/90 hover:border-[#2ee8b7]/55'
            }`}
          >
            {plan.image && (
              <div className="relative h-40 w-full overflow-hidden bg-[#04091e]">
                <img
                  src={plan.image}
                  alt={`Plan ${plan.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1a4d] via-[#0b1a4d]/25 to-transparent" />
                <span
                  className={`absolute right-3 top-3 rounded-full border px-3 py-0.5 text-[11px] font-bold backdrop-blur-md ${
                    plan.highlighted
                      ? 'border-[#dbeafe]/70 bg-[#facc15] text-[#0b1a4d]'
                      : 'border-[#60a5fa]/30 bg-[#050c26]/85 text-[#2ee8b7]'
                  }`}
                >
                  {plan.badge}
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-5 pt-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#ffffff]">Plan {plan.name}</h3>
                <p className="mt-1 text-base font-extrabold text-[#2ee8b7]">{plan.priceLabel}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#bfdbfe]">{plan.shortNeed}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#2ee8b7] transition-transform group-hover:translate-x-1">
                Ver qué incluye <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile swipe hint dots */}
      <div className="mt-2 flex items-center justify-center gap-2 sm:hidden">
        {plans.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => scrollToCard(idx)}
            aria-label={`Ir a Plan ${p.name}`}
            className={`h-2 rounded-full transition-all ${
              activeIdx === idx ? 'w-7 bg-[#2ee8b7]' : 'w-2 bg-[#60a5fa]/25'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
