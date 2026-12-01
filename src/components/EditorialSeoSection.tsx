import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import type {TranslationBundle} from '../i18n';

interface EditorialSeoSectionProps {
  t: TranslationBundle['editorial'];
  faqs: TranslationBundle['seo']['faqs'];
}

export function EditorialSeoSection({t, faqs}: EditorialSeoSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section
      id="guia-irpf"
      aria-labelledby="editorial-heading"
      className="print:hidden space-y-8"
    >
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="max-w-3xl mb-6">
          <h2 id="editorial-heading" className="text-2xl font-bold text-slate-900 balance-headline">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.sections.map((sec) => (
            <article
              key={sec.heading}
              className="pt-4 border-t border-slate-200/80 space-y-2"
            >
              <h3 className="text-base font-semibold text-slate-900">{sec.heading}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive FAQ */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">{t.faqTitle}</h2>
        <div className="divide-y divide-slate-200">
          {faqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="py-3.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-start py-1 text-sm sm:text-base font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Transparent Disclaimer */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 sm:p-6">
        <h2 className="text-sm font-semibold text-amber-900">{t.disclaimerTitle}</h2>
        <p className="text-xs sm:text-sm text-amber-950/85 mt-1.5 leading-relaxed">
          {t.disclaimerBody}
        </p>
      </div>
    </section>
  );
}
