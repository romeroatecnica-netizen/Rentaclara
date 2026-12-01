import {ExternalLink} from 'lucide-react';
import type {TranslationBundle} from '../i18n';

interface AffiliateBlockProps {
  t: TranslationBundle['affiliate'];
}

export function AffiliateBlock({t}: AffiliateBlockProps) {
  return (
    <section
      aria-labelledby="affiliate-heading"
      className="print:hidden bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
    >
      <div className="max-w-3xl mb-5">
        <h2 id="affiliate-heading" className="text-lg font-semibold text-slate-900">
          {t.title}
        </h2>
        <p className="text-sm text-slate-600 mt-1">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {t.items.map((item) => {
          const href = `https://www.amazon.es/s?k=${encodeURIComponent(item.query)}&tag=bastelar-21`;
          return (
            <a
              key={item.query + item.title}
              href={href}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="group flex flex-col justify-between p-4 rounded-lg border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-[#1E40AF]/40 transition-colors"
            >
              <div>
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] whitespace-nowrap shrink-0">
                <span>{t.cta}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </span>
            </a>
          );
        })}
      </div>

      <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
        {t.disclosure}
      </p>
    </section>
  );
}
