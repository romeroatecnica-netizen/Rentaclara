import {Copy, Plus, Trash2} from 'lucide-react';
import type {TranslationBundle} from '../i18n';
import type {LangCode, PropertyItem, PropertyUseType} from '../types';
import {calculatePropertyBreakdown, createEmptyProperty} from '../utils/irpfCalculator';
import {formatEur} from './LiveResultsPanel';

interface PropertyManagerProps {
  properties: PropertyItem[];
  onChange: (next: PropertyItem[]) => void;
  t: TranslationBundle['step3'];
  lang: LangCode;
}

export function PropertyManager({properties, onChange, t, lang}: PropertyManagerProps) {
  const handleAdd = () => {
    onChange([...properties, createEmptyProperty(properties.length + 1)]);
  };

  const handleDuplicate = (prop: PropertyItem) => {
    const copy: PropertyItem = {
      ...prop,
      id: `prop-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      label: `${prop.label} (2)`,
    };
    onChange([...properties, copy]);
  };

  const handleRemove = (id: string) => {
    onChange(properties.filter((p) => p.id !== id));
  };

  const updateProp = <K extends keyof PropertyItem>(id: string, key: K, value: PropertyItem[K]) => {
    onChange(
      properties.map((p) => (p.id === id ? {...p, [key]: value} : p))
    );
  };

  const parseNum = (raw: string): number => {
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{t.title}</h3>
          <p className="text-sm text-slate-600 mt-0.5">{t.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-blue-900 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{t.addProperty}</span>
        </button>
      </div>

      {properties.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-3">
          <p className="text-sm text-slate-600">{t.emptyState}</p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#1E40AF] text-[#1E40AF] hover:bg-blue-50 text-sm font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{t.addProperty}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {properties.map((prop) => {
            const breakdown = calculatePropertyBreakdown(prop);
            const isRental =
              prop.useType === 'alquiler_vivienda' || prop.useType === 'alquiler_turistico';
            const isImputed = prop.useType === 'segundo_inmueble';

            return (
              <div
                key={prop.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <input
                      type="text"
                      value={prop.label}
                      onChange={(e) => updateProp(prop.id, 'label', e.target.value)}
                      aria-label={t.propertyLabel}
                      placeholder={t.propertyLabel}
                      className="w-full max-w-sm px-3 py-1.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    />
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-end me-2">
                      <span className="block text-[11px] text-slate-500">{t.netYieldLabel}</span>
                      <span
                        className={`text-sm font-bold tabular-nums font-mono ${
                          breakdown.netTaxableYield > 0 ? 'text-slate-900' : 'text-[#059669]'
                        }`}
                      >
                        {formatEur(breakdown.netTaxableYield, lang)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDuplicate(prop)}
                      title={t.duplicate}
                      aria-label={t.duplicate}
                      className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#1E40AF] hover:border-[#1E40AF]/40 transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(prop.id)}
                      title={t.remove}
                      aria-label={t.remove}
                      className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-red-600 hover:border-red-300 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Common fields: Use type & ownership % */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-slate-700">{t.useType}</span>
                    <select
                      value={prop.useType}
                      onChange={(e) =>
                        updateProp(prop.id, 'useType', e.target.value as PropertyUseType)
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    >
                      <option value="alquiler_vivienda">{t.useAlquilerVivienda}</option>
                      <option value="alquiler_turistico">{t.useAlquilerTuristico}</option>
                      <option value="vivienda_habitual">{t.useViviendaHabitual}</option>
                      <option value="segundo_inmueble">{t.useSegundoInmueble}</option>
                    </select>
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-slate-700">{t.ownershipPct}</span>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step={0.5}
                      value={prop.ownershipPct}
                      onChange={(e) =>
                        updateProp(prop.id, 'ownershipPct', Math.min(100, parseNum(e.target.value)))
                      }
                      className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    />
                  </label>
                </div>

                {/* Rental fields */}
                {isRental && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">{t.rentalIncome}</span>
                      <input
                        type="number"
                        min={0}
                        step={50}
                        value={prop.rentalIncome}
                        onChange={(e) =>
                          updateProp(prop.id, 'rentalIncome', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">{t.expenseIbi}</span>
                      <input
                        type="number"
                        min={0}
                        step={10}
                        value={prop.expenseIbi}
                        onChange={(e) =>
                          updateProp(prop.id, 'expenseIbi', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">{t.expenseCommunity}</span>
                      <input
                        type="number"
                        min={0}
                        step={10}
                        value={prop.expenseCommunity}
                        onChange={(e) =>
                          updateProp(prop.id, 'expenseCommunity', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">{t.expenseInsurance}</span>
                      <input
                        type="number"
                        min={0}
                        step={10}
                        value={prop.expenseInsurance}
                        onChange={(e) =>
                          updateProp(prop.id, 'expenseInsurance', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">{t.expenseRepairs}</span>
                      <input
                        type="number"
                        min={0}
                        step={10}
                        value={prop.expenseRepairs}
                        onChange={(e) =>
                          updateProp(prop.id, 'expenseRepairs', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">
                        {t.expenseMortgageInterest}
                      </span>
                      <input
                        type="number"
                        min={0}
                        step={10}
                        value={prop.expenseMortgageInterest}
                        onChange={(e) =>
                          updateProp(prop.id, 'expenseMortgageInterest', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">{t.expenseUtilities}</span>
                      <input
                        type="number"
                        min={0}
                        step={10}
                        value={prop.expenseUtilities}
                        onChange={(e) =>
                          updateProp(prop.id, 'expenseUtilities', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">{t.amortization}</span>
                      <input
                        type="number"
                        min={0}
                        step={50}
                        value={prop.amortization}
                        onChange={(e) =>
                          updateProp(prop.id, 'amortization', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>

                    {prop.useType === 'alquiler_vivienda' && (
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.housingReductionPct}
                        </span>
                        <select
                          value={prop.housingReductionPct}
                          onChange={(e) =>
                            updateProp(
                              prop.id,
                              'housingReductionPct',
                              Number(e.target.value) as 0 | 50 | 60
                            )
                          }
                          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        >
                          <option value={50}>{t.reduction50}</option>
                          <option value={60}>{t.reduction60}</option>
                          <option value={0}>{t.reduction0}</option>
                        </select>
                      </label>
                    )}
                  </div>
                )}

                {/* Cadastral imputation fields */}
                {isImputed && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1 items-end">
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">{t.cadastralValue}</span>
                      <input
                        type="number"
                        min={0}
                        step={500}
                        value={prop.cadastralValue}
                        onChange={(e) =>
                          updateProp(prop.id, 'cadastralValue', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-slate-700">{t.daysPeriod}</span>
                      <input
                        type="number"
                        min={1}
                        max={365}
                        value={prop.daysPeriod}
                        onChange={(e) =>
                          updateProp(
                            prop.id,
                            'daysPeriod',
                            Math.max(1, Math.min(365, parseNum(e.target.value)))
                          )
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>
                    <label className="flex items-center gap-2 py-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={prop.cadastralRevised}
                        onChange={(e) => updateProp(prop.id, 'cadastralRevised', e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                      />
                      <span>{t.cadastralRevised}</span>
                    </label>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
