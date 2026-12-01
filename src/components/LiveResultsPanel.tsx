import {ArrowDownCircle, ArrowUpCircle, CheckCircle2, MinusCircle} from 'lucide-react';
import type {TranslationBundle} from '../i18n';
import type {LangCode, SimulationResult} from '../types';

interface LiveResultsPanelProps {
  result: SimulationResult;
  checklistDone: number;
  checklistTotal: number;
  lang: LangCode;
  t: TranslationBundle['results'];
  onGoToSummary: () => void;
  summaryCtaLabel: string;
}

export function formatEur(value: number, lang: LangCode): string {
  const localeMap: Record<LangCode, string> = {
    es: 'es-ES',
    en: 'en-IE',
    ar: 'es-ES',
    ary: 'es-ES',
    ro: 'ro-RO',
    zh: 'zh-CN',
    fr: 'fr-FR',
  };
  return new Intl.NumberFormat(localeMap[lang] ?? 'es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function LiveResultsPanel({
  result,
  checklistDone,
  checklistTotal,
  lang,
  t,
  onGoToSummary,
  summaryCtaLabel,
}: LiveResultsPanelProps) {
  const absDiff = Math.abs(result.estimatedDifference);
  const checklistPct = checklistTotal > 0 ? Math.round((checklistDone / checklistTotal) * 100) : 0;

  const outcomeConfig =
    result.outcomeStatus === 'refund'
      ? {
          container: 'bg-emerald-50 border-emerald-200 text-emerald-900',
          amountText: 'text-[#059669]',
          label: t.refundLabel,
          Icon: ArrowDownCircle,
          sign: '-',
        }
      : result.outcomeStatus === 'pay'
        ? {
            container: 'bg-amber-50 border-amber-200 text-amber-950',
            amountText: 'text-[#D97706]',
            label: t.payLabel,
            Icon: ArrowUpCircle,
            sign: '+',
          }
        : {
            container: 'bg-slate-50 border-slate-200 text-slate-900',
            amountText: 'text-[#1E40AF]',
            label: t.balancedLabel,
            Icon: MinusCircle,
            sign: '',
          };

  const OutcomeIcon = outcomeConfig.Icon;

  const rows: {label: string; value: string; bold?: boolean}[] = [
    {label: t.workNet, value: formatEur(result.workTaxableYield, lang)},
    {label: t.selfEmployedNet, value: formatEur(result.selfEmployedNetYield, lang)},
    {label: t.propertyNet, value: formatEur(result.totalPropertyNetYield, lang)},
    {label: t.pensionReduction, value: `−${formatEur(result.pensionReductionApplied, lang)}`},
    ...(result.jointReductionApplied > 0
      ? [{label: t.jointReduction, value: `−${formatEur(result.jointReductionApplied, lang)}`}]
      : []),
    {label: t.generalBase, value: formatEur(result.generalLiquidableBase, lang), bold: true},
    {label: t.savingsBase, value: formatEur(result.savingsTaxableBase, lang), bold: true},
    {label: t.personalMinimum, value: formatEur(result.personalAndFamilyMinimum, lang)},
    {label: t.totalDeductions, value: `−${formatEur(result.totalQuotaDeductions, lang)}`},
    {label: t.estimatedQuota, value: formatEur(result.estimatedNetQuota, lang), bold: true},
    {label: t.totalWithholdings, value: formatEur(result.totalWithholdings, lang), bold: true},
  ];

  return (
    <aside className="print:hidden bg-white border border-slate-200 rounded-xl p-5 sm:p-6 lg:sticky lg:top-6 space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900">{t.panelTitle}</h2>
        <p className="text-xs text-slate-500 mt-0.5">{t.orientativeTag}</p>
      </div>

      {/* Primary Outcome Box */}
      <div className={`rounded-lg border p-4 ${outcomeConfig.container}`}>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <OutcomeIcon className={`w-4 h-4 shrink-0 ${outcomeConfig.amountText}`} aria-hidden="true" />
          <span>{outcomeConfig.label}</span>
        </div>
        <div
          className={`mt-1.5 text-3xl font-bold tracking-tight tabular-nums font-mono ${outcomeConfig.amountText}`}
        >
          {outcomeConfig.sign}
          {formatEur(absDiff, lang)}
        </div>
        <div className="mt-2 text-xs text-slate-600 tabular-nums">
          {t.effectiveRate}: <span className="font-semibold text-slate-900">{result.effectiveRatePct.toFixed(1)}%</span>
        </div>
      </div>

      {/* Tabular Breakdown */}
      <dl className="divide-y divide-slate-100 text-xs sm:text-sm">
        {rows.map((row) => (
          <div key={row.label} className="py-2 flex items-center justify-between gap-3">
            <dt className={row.bold ? 'font-semibold text-slate-800' : 'text-slate-600'}>
              {row.label}
            </dt>
            <dd
              className={`tabular-nums font-mono whitespace-nowrap ${
                row.bold ? 'font-semibold text-slate-900' : 'text-slate-700'
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Checklist progress */}
      <div className="pt-2 border-t border-slate-200 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
            <span>{t.checklistProgress}</span>
          </span>
          <span className="tabular-nums font-mono font-semibold text-slate-900">
            {checklistDone} / {checklistTotal} ({checklistPct}%)
          </span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#059669] transition-all duration-200"
            style={{width: `${checklistPct}%`}}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onGoToSummary}
        className="w-full py-2.5 px-4 rounded-lg bg-[#1E40AF] hover:bg-blue-900 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
      >
        {summaryCtaLabel}
      </button>

      <p className="text-[11px] text-slate-500 leading-relaxed">{t.disclaimerShort}</p>
    </aside>
  );
}
