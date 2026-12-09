import type {TranslationBundle} from '../i18n';
import type {LegalPagesCopy} from '../i18n/legal';

interface EditorialSeoSectionProps {
  t: TranslationBundle['editorial'];
  faqs: TranslationBundle['seo']['faqs'];
  howToSteps: TranslationBundle['seo']['howToSteps'];
  expanded: LegalPagesCopy['expandedEditorial'];
}

export function EditorialSeoSection({
  t,
  faqs,
  howToSteps,
  expanded,
}: EditorialSeoSectionProps) {
  return (
    <section
      id="guia-irpf"
      aria-labelledby="editorial-heading"
      className="print:hidden space-y-8"
    >
      {/* Main Editorial Guide (all visible in initial DOM, ~500+ words with H2/H3) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
        <div className="max-w-3xl">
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

        {/* Step-by-step usage guide */}
        <div className="pt-6 border-t border-slate-200 space-y-4">
          <div className="max-w-3xl">
            <h2 className="text-xl font-bold text-slate-900">{expanded.stepGuideTitle}</h2>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              {expanded.stepGuideIntro}
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {howToSteps.map((step, idx) => (
              <li
                key={step.name}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5"
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  {idx + 1}. {step.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Practical worked examples */}
        <div className="pt-6 border-t border-slate-200 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{expanded.examplesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {expanded.examples.map((ex) => (
              <article
                key={ex.title}
                className="rounded-lg border border-slate-200 bg-white p-4 space-y-2"
              >
                <h3 className="text-sm font-semibold text-[#1E40AF]">{ex.title}</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{ex.scenario}</p>
                <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                  {ex.takeaway}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Visible FAQ in initial DOM (open by default via <details open> for full indexability) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">{t.faqTitle}</h2>
        <div className="divide-y divide-slate-200">
          {faqs.map((item) => (
            <details key={item.question} open className="group py-3.5">
              <summary className="list-none flex items-center justify-between gap-4 py-1 text-sm sm:text-base font-semibold text-slate-900 hover:text-[#1E40AF] cursor-pointer">
                <span>{item.question}</span>
              </summary>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
                {item.answer}
              </p>
            </details>
          ))}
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
