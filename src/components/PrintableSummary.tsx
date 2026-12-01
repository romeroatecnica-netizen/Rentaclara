import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Link2,
  MessageCircle,
  Printer,
  Upload,
} from 'lucide-react';
import {useRef, useState} from 'react';
import {CHECKLIST_ITEMS, type TranslationBundle} from '../i18n';
import type {ChecklistState, LangCode, SimulationInput, SimulationResult} from '../types';
import {buildCsvReport, sanitizeChecklist, sanitizeSimulationInput} from '../utils/shareHash';
import {formatEur} from './LiveResultsPanel';

interface PrintableSummaryProps {
  lang: LangCode;
  t: TranslationBundle;
  simulation: SimulationInput;
  result: SimulationResult;
  checklist: ChecklistState;
  notes: string;
  shareUrl: string;
  onImportState: (data: {
    simulation: SimulationInput;
    checklist?: ChecklistState;
    notes?: string;
  }) => void;
}

export function PrintableSummary({
  lang,
  t,
  simulation,
  result,
  checklist,
  notes,
  shareUrl,
  onImportState,
}: PrintableSummaryProps) {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [importNotice, setImportNotice] = useState<{type: 'ok' | 'err'; msg: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const checklistDone = CHECKLIST_ITEMS.filter((item) => Boolean(checklist[item.id])).length;
  const checklistTotal = CHECKLIST_ITEMS.length;

  const outcomeLine =
    result.outcomeStatus === 'refund'
      ? `${t.results.refundLabel}: -${formatEur(Math.abs(result.estimatedDifference), lang)}`
      : result.outcomeStatus === 'pay'
        ? `${t.results.payLabel}: +${formatEur(Math.abs(result.estimatedDifference), lang)}`
        : `${t.results.balancedLabel}: ${formatEur(0, lang)}`;

  const buildPlainTextSummary = (): string => {
    const lines = [
      `${t.step6.summaryTitle} (${t.step6.summarySubtitle})`,
      `====================================`,
      outcomeLine,
      `${t.results.workNet}: ${formatEur(result.workTaxableYield, lang)}`,
      `${t.results.selfEmployedNet}: ${formatEur(result.selfEmployedNetYield, lang)}`,
      `${t.results.propertyNet}: ${formatEur(result.totalPropertyNetYield, lang)}`,
      `${t.results.generalBase}: ${formatEur(result.generalLiquidableBase, lang)}`,
      `${t.results.savingsBase}: ${formatEur(result.savingsTaxableBase, lang)}`,
      `${t.results.personalMinimum}: ${formatEur(result.personalAndFamilyMinimum, lang)}`,
      `${t.results.totalDeductions}: ${formatEur(result.totalQuotaDeductions, lang)}`,
      `${t.results.estimatedQuota}: ${formatEur(result.estimatedNetQuota, lang)}`,
      `${t.results.totalWithholdings}: ${formatEur(result.totalWithholdings, lang)}`,
      `${t.results.checklistProgress}: ${checklistDone}/${checklistTotal}`,
    ];
    if (notes.trim()) {
      lines.push('', `${t.step6.notesLabel}:`, notes.trim());
    }
    lines.push('', t.results.disclaimerShort);
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextSummary());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleExportJson = () => {
    const payload = {
      app: 'RentaClara',
      version: 1,
      exportedAt: new Date().toISOString(),
      lang,
      simulation,
      checklist,
      notes,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rentaclara-simulacion-irpf.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const csv = buildCsvReport(simulation, result, {
      section: 'Seccion',
      concept: 'Concepto',
      amountEur: 'Importe (EUR)',
      generalBase: t.results.generalBase,
      savingsBase: t.results.savingsBase,
      workNet: t.results.workNet,
      selfEmployedNet: t.results.selfEmployedNet,
      propertyNet: t.results.propertyNet,
      pensionReduction: t.results.pensionReduction,
      jointReduction: t.results.jointReduction,
      personalMinimum: t.results.personalMinimum,
      estimatedQuota: t.results.estimatedQuota,
      totalDeductions: t.results.totalDeductions,
      totalWithholdings: t.results.totalWithholdings,
      estimatedResult: outcomeLine,
    });
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rentaclara-resumen-irpf.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Record<string, unknown>;
      if (!parsed || typeof parsed !== 'object' || !parsed.simulation) {
        throw new Error('Invalid');
      }
      const nextSim = sanitizeSimulationInput(parsed.simulation);
      const nextChecklist = parsed.checklist ? sanitizeChecklist(parsed.checklist) : undefined;
      const nextNotes = typeof parsed.notes === 'string' ? parsed.notes.slice(0, 1200) : undefined;
      onImportState({simulation: nextSim, checklist: nextChecklist, notes: nextNotes});
      setImportNotice({type: 'ok', msg: t.step6.importSuccess});
    } catch {
      setImportNotice({type: 'err', msg: t.step6.importError});
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${outcomeLine}\n${t.results.generalBase}: ${formatEur(result.generalLiquidableBase, lang)} | ${t.results.savingsBase}: ${formatEur(result.savingsTaxableBase, lang)}\n${shareUrl}`
  )}`;

  return (
    <div id="resumen-documento" className="space-y-4">
      {/* Action Toolbar (hidden on print) */}
      <div className="print:hidden flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-blue-900 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>{t.step6.printPdf}</span>
        </button>

        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
        >
          {copiedSummary ? (
            <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />
          ) : (
            <Copy className="w-4 h-4 text-slate-500" aria-hidden="true" />
          )}
          <span>{copiedSummary ? t.step6.copied : t.step6.copySummary}</span>
        </button>

        <button
          type="button"
          onClick={handleExportJson}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
        >
          <Download className="w-4 h-4 text-slate-500" aria-hidden="true" />
          <span>{t.step6.exportJson}</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
        >
          <Upload className="w-4 h-4 text-slate-500" aria-hidden="true" />
          <span>{t.step6.importJson}</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImportFile}
          className="hidden"
        />

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-slate-500" aria-hidden="true" />
          <span>{t.step6.exportCsv}</span>
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          {copiedLink ? (
            <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />
          ) : (
            <Link2 className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
          )}
          <span>{copiedLink ? t.step6.linkCopied : t.step6.shareLink}</span>
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#059669] hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>{t.step6.shareWhatsapp}</span>
        </a>
      </div>

      {importNotice && (
        <div
          role="status"
          className={`print:hidden text-xs px-3 py-2 rounded-lg border ${
            importNotice.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          {importNotice.msg}
        </div>
      )}

      {/* Printable Document */}
      <article
        id="printable-summary"
        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{t.step6.summaryTitle}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.step6.summarySubtitle}</p>
          </div>
          <div className="text-end">
            <div className="text-xs font-medium text-slate-500">{t.step1.filingModeLabel}</div>
            <div className="text-sm font-semibold text-slate-900">
              {simulation.filingMode === 'joint' ? t.step1.joint : t.step1.individual}
            </div>
          </div>
        </div>

        {/* Highlight Result */}
        <div className="print-avoid-break rounded-lg border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-slate-600">{t.results.panelTitle}</div>
            <div className="text-base font-bold text-slate-900 mt-0.5">{outcomeLine}</div>
          </div>
          <div className="text-end">
            <div className="text-xs text-slate-500">{t.results.effectiveRate}</div>
            <div className="text-base font-bold font-mono tabular-nums text-slate-900">
              {result.effectiveRatePct.toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Summary Table */}
        <div className="print-avoid-break overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-2 text-slate-600">{t.results.workNet}</td>
                <td className="py-2 text-end font-mono tabular-nums text-slate-900">
                  {formatEur(result.workTaxableYield, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2 text-slate-600">{t.results.selfEmployedNet}</td>
                <td className="py-2 text-end font-mono tabular-nums text-slate-900">
                  {formatEur(result.selfEmployedNetYield, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2 text-slate-600">{t.results.propertyNet}</td>
                <td className="py-2 text-end font-mono tabular-nums text-slate-900">
                  {formatEur(result.totalPropertyNetYield, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2 font-semibold text-slate-900">{t.results.generalBase}</td>
                <td className="py-2 text-end font-mono font-semibold tabular-nums text-slate-900">
                  {formatEur(result.generalLiquidableBase, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2 font-semibold text-slate-900">{t.results.savingsBase}</td>
                <td className="py-2 text-end font-mono font-semibold tabular-nums text-slate-900">
                  {formatEur(result.savingsTaxableBase, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2 text-slate-600">{t.results.personalMinimum}</td>
                <td className="py-2 text-end font-mono tabular-nums text-slate-900">
                  {formatEur(result.personalAndFamilyMinimum, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2 text-slate-600">{t.results.totalDeductions}</td>
                <td className="py-2 text-end font-mono tabular-nums text-slate-900">
                  −{formatEur(result.totalQuotaDeductions, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2 font-semibold text-slate-900">{t.results.estimatedQuota}</td>
                <td className="py-2 text-end font-mono font-semibold tabular-nums text-slate-900">
                  {formatEur(result.estimatedNetQuota, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2 font-semibold text-slate-900">{t.results.totalWithholdings}</td>
                <td className="py-2 text-end font-mono font-semibold tabular-nums text-slate-900">
                  {formatEur(result.totalWithholdings, lang)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Property list summary */}
        {result.propertyBreakdowns.length > 0 && (
          <div className="print-avoid-break space-y-2">
            <h4 className="text-xs font-semibold text-slate-700">{t.steps.s3}</h4>
            <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg px-3">
              {result.propertyBreakdowns.map((pb) => (
                <li key={pb.id} className="py-2 flex items-center justify-between text-xs gap-3">
                  <span className="text-slate-700 font-medium">{pb.label}</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {formatEur(pb.netTaxableYield, lang)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Checklist summary */}
        <div className="print-avoid-break space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span>{t.step6.checklistTitle}</span>
            <span className="font-mono tabular-nums">
              {checklistDone} / {checklistTotal}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            {CHECKLIST_ITEMS.map((item) => {
              const checked = Boolean(checklist[item.id]);
              return (
                <div key={item.id} className="flex items-start gap-2 text-slate-700">
                  <span className="font-mono">{checked ? '[✓]' : '[ ]'}</span>
                  <span className={checked ? 'text-slate-900' : 'text-slate-500'}>
                    {t.checklistItems[item.id]?.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {notes.trim() && (
          <div className="print-avoid-break rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
            <div className="text-xs font-semibold text-slate-700">{t.step6.notesLabel}</div>
            <p className="text-xs text-slate-700 whitespace-pre-wrap">{notes}</p>
          </div>
        )}

        <p className="pt-3 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed">
          {t.editorial.disclaimerBody}
        </p>
      </article>
    </div>
  );
}
