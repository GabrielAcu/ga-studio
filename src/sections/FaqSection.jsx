import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/faqs';
import SectionHeading from '../components/SectionHeading';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="preguntas" className="scroll-mt-20 border-t border-[#ffe0a4]/12 bg-[#0d1b26] py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Respuestas claras antes de empezar"
          subtitle="Las dudas que más consultan emprendedores, comercios y docentes antes de arrancar su proyecto."
        />

        <div className="mt-10 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#ffe0a4]/18 bg-[#132635]/90"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] sm:px-6"
                >
                  <span className="text-sm font-semibold text-[#fffaf0] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#ffd36d]' : 'text-[#b9ccd9]'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#ffe0a4]/12 px-5 py-4 text-sm leading-relaxed text-[#d9e4ec] sm:px-6">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
