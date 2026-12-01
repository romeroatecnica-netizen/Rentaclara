import {CheckSquare, RotateCcw, Square} from 'lucide-react';
import {useState} from 'react';
import {CHECKLIST_ITEMS, type TranslationBundle} from '../i18n';
import type {ChecklistCategoryId, ChecklistState} from '../types';

interface DocumentChecklistProps {
  checklist: ChecklistState;
  onToggle: (id: string) => void;
  onResetAll: () => void;
  notes: string;
  onNotesChange: (next: string) => void;
  t: TranslationBundle;
}

const CATEGORIES: ChecklistCategoryId[] = [
  'profile',
  'work',
  'property',
  'investments',
  'deductions',
  'draft',
];

export function DocumentChecklist({
  checklist,
  onToggle,
  onResetAll,
  notes,
  onNotesChange,
  t,
}: DocumentChecklistProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all');

  const doneCount = CHECKLIST_ITEMS.filter((item) => Boolean(checklist[item.id])).length;
  const totalCount = CHECKLIST_ITEMS.length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div id="checklist-documental" className="print:hidden space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900">{t.step6.checklistTitle}</h4>
          <p className="text-xs text-slate-600 tabular-nums mt-0.5">
            {doneCount} / {totalCount} · {pct}%
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['all', 'pending', 'done'] as const).map((mode) => {
              const label =
                mode === 'all'
                  ? t.step6.filterAll
                  : mode === 'pending'
                    ? t.step6.filterPending
                    : t.step6.filterDone;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilter(mode)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    filter === mode
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg bg-white transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.step6.checklistReset}</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {CATEGORIES.map((cat) => {
          const items = CHECKLIST_ITEMS.filter((item) => {
            if (item.category !== cat) return false;
            const checked = Boolean(checklist[item.id]);
            if (filter === 'pending') return !checked;
            if (filter === 'done') return checked;
            return true;
          });
          if (items.length === 0) return null;

          return (
            <div key={cat} className="space-y-2">
              <h5 className="text-xs font-semibold text-slate-500 border-b border-slate-200 pb-1">
                {t.checklistCategories[cat]}
              </h5>
              <ul className="divide-y divide-slate-100">
                {items.map((item) => {
                  const checked = Boolean(checklist[item.id]);
                  const copy = t.checklistItems[item.id];
                  return (
                    <li key={item.id} className="py-2">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggle(item.id)}
                        className="w-full flex items-start gap-3 text-start group cursor-pointer"
                      >
                        {checked ? (
                          <CheckSquare
                            className="w-5 h-5 text-[#059669] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="w-5 h-5 text-slate-400 group-hover:text-[#1E40AF] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span className="flex-1 min-w-0">
                          <span
                            className={`block text-sm font-medium ${
                              checked ? 'text-slate-500 line-through' : 'text-slate-900'
                            }`}
                          >
                            {copy?.title}
                          </span>
                          <span className="block text-xs text-slate-500 mt-0.5">
                            {copy?.detail}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Non-sensitive notes */}
      <div className="pt-2 space-y-1.5">
        <label htmlFor="rentaclara-notes" className="block text-xs font-semibold text-slate-700">
          {t.step6.notesLabel}
        </label>
        <textarea
          id="rentaclara-notes"
          rows={3}
          maxLength={1200}
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder={t.step6.notesPlaceholder}
          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
        />
        <p className="text-[11px] text-amber-800">{t.step6.notesPrivacy}</p>
      </div>
    </div>
  );
}
