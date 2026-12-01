import {SUPPORTED_LANGS} from '../seo';
import type {
  ChecklistState,
  LangCode,
  PersistedAppState,
  PropertyItem,
  SimulationInput,
  SimulationResult,
} from '../types';
import {getPresetSimulation} from './irpfCalculator';

const APP_STORAGE_KEY = 'rentaclara_state_v1';
const PROPERTY_STORAGE_KEY = 'propertyList';

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToUtf8(b64url: string): string {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
  const binary = atob(b64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function sanitizeNumber(val: unknown, fallback = 0): number {
  const num = typeof val === 'number' ? val : Number(val);
  return Number.isFinite(num) ? num : fallback;
}

function sanitizeProperty(raw: unknown, idx: number): PropertyItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const p = raw as Record<string, unknown>;
  const validTypes = [
    'alquiler_vivienda',
    'alquiler_turistico',
    'vivienda_habitual',
    'segundo_inmueble',
  ];
  const useType = validTypes.includes(String(p.useType))
    ? (p.useType as PropertyItem['useType'])
    : 'alquiler_vivienda';
  const red = Number(p.housingReductionPct);
  const housingReductionPct: 0 | 50 | 60 = red === 60 ? 60 : red === 0 ? 0 : 50;

  return {
    id: typeof p.id === 'string' && p.id.trim() ? p.id.slice(0, 48) : `prop-imp-${idx}`,
    label:
      typeof p.label === 'string' && p.label.trim()
        ? p.label.slice(0, 80)
        : `Inmueble ${idx + 1}`,
    useType,
    ownershipPct: Math.max(0, Math.min(100, sanitizeNumber(p.ownershipPct, 100))),
    rentalIncome: Math.max(0, sanitizeNumber(p.rentalIncome, 0)),
    expenseIbi: Math.max(0, sanitizeNumber(p.expenseIbi, 0)),
    expenseCommunity: Math.max(0, sanitizeNumber(p.expenseCommunity, 0)),
    expenseInsurance: Math.max(0, sanitizeNumber(p.expenseInsurance, 0)),
    expenseRepairs: Math.max(0, sanitizeNumber(p.expenseRepairs, 0)),
    expenseMortgageInterest: Math.max(0, sanitizeNumber(p.expenseMortgageInterest, 0)),
    expenseUtilities: Math.max(0, sanitizeNumber(p.expenseUtilities, 0)),
    amortization: Math.max(0, sanitizeNumber(p.amortization, 0)),
    cadastralValue: Math.max(0, sanitizeNumber(p.cadastralValue, 0)),
    cadastralRevised: Boolean(p.cadastralRevised ?? true),
    daysPeriod: Math.max(1, Math.min(365, sanitizeNumber(p.daysPeriod, 365))),
    housingReductionPct,
  };
}

export function sanitizeSimulationInput(raw: unknown): SimulationInput {
  const base = getPresetSimulation('limpio');
  if (!raw || typeof raw !== 'object') return base;
  const s = raw as Record<string, unknown>;

  const rawProps = Array.isArray(s.propertyList) ? s.propertyList : [];
  const propertyList = rawProps
    .map((p, idx) => sanitizeProperty(p, idx))
    .filter((p): p is PropertyItem => p !== null);

  return {
    filingMode: s.filingMode === 'joint' ? 'joint' : 'individual',
    personalMinimumBase: Math.max(0, sanitizeNumber(s.personalMinimumBase, 5550)),
    ageOver65: Boolean(s.ageOver65),
    ageOver75: Boolean(s.ageOver75),
    salaryGross: Math.max(0, sanitizeNumber(s.salaryGross, 0)),
    salarySocialSecurity: Math.max(0, sanitizeNumber(s.salarySocialSecurity, 0)),
    salaryOtherExpenses: Math.max(0, sanitizeNumber(s.salaryOtherExpenses, 0)),
    salaryWithholding: Math.max(0, sanitizeNumber(s.salaryWithholding, 0)),
    selfEmployedIncome: Math.max(0, sanitizeNumber(s.selfEmployedIncome, 0)),
    selfEmployedExpenses: Math.max(0, sanitizeNumber(s.selfEmployedExpenses, 0)),
    selfEmployedReta: Math.max(0, sanitizeNumber(s.selfEmployedReta, 0)),
    selfEmployedApplyFivePct: s.selfEmployedApplyFivePct !== false,
    selfEmployedWithholding: Math.max(0, sanitizeNumber(s.selfEmployedWithholding, 0)),
    selfEmployedMod130: Math.max(0, sanitizeNumber(s.selfEmployedMod130, 0)),
    propertyList,
    depositInterest: Math.max(0, sanitizeNumber(s.depositInterest, 0)),
    dividendsGross: Math.max(0, sanitizeNumber(s.dividendsGross, 0)),
    custodyFees: Math.max(0, sanitizeNumber(s.custodyFees, 0)),
    savingsWithholding: Math.max(0, sanitizeNumber(s.savingsWithholding, 0)),
    capitalGainsMode: s.capitalGainsMode === 'detailed' ? 'detailed' : 'direct',
    transmissionValue: Math.max(0, sanitizeNumber(s.transmissionValue, 0)),
    acquisitionValue: Math.max(0, sanitizeNumber(s.acquisitionValue, 0)),
    directCapitalGain: sanitizeNumber(s.directCapitalGain, 0),
    priorYearLossesToOffset: Math.max(0, sanitizeNumber(s.priorYearLossesToOffset, 0)),
    pensionPlanContribution: Math.max(0, sanitizeNumber(s.pensionPlanContribution, 0)),
    companyPensionContribution: Math.max(0, sanitizeNumber(s.companyPensionContribution, 0)),
    descendantsCount: Math.max(0, Math.min(6, Math.floor(sanitizeNumber(s.descendantsCount, 0)))),
    descendantsUnder3: Math.max(0, Math.min(6, Math.floor(sanitizeNumber(s.descendantsUnder3, 0)))),
    ascendantsCount: Math.max(0, Math.min(4, Math.floor(sanitizeNumber(s.ascendantsCount, 0)))),
    donationsAmount: Math.max(0, sanitizeNumber(s.donationsAmount, 0)),
    housingDeductionAmount: Math.max(0, sanitizeNumber(s.housingDeductionAmount, 0)),
    regionalDeductions: Math.max(0, sanitizeNumber(s.regionalDeductions, 0)),
    otherPrepayments: Math.max(0, sanitizeNumber(s.otherPrepayments, 0)),
  };
}

export function sanitizeChecklist(raw: unknown): ChecklistState {
  if (!raw || typeof raw !== 'object') return {};
  const result: ChecklistState = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === 'boolean') {
      result[k.slice(0, 48)] = v;
    }
  }
  return result;
}

export function encodeStateToHash(state: {
  lang: LangCode;
  simulation: SimulationInput;
  checklist: ChecklistState;
  notes: string;
}): string {
  const payload = {
    v: 1,
    l: state.lang,
    s: state.simulation,
    c: state.checklist,
    n: state.notes.slice(0, 1200),
  };
  return `#r=${utf8ToBase64Url(JSON.stringify(payload))}`;
}

export function decodeStateFromHash(hash: string): {
  lang?: LangCode;
  simulation?: SimulationInput;
  checklist?: ChecklistState;
  notes?: string;
} | null {
  if (!hash || !hash.startsWith('#r=')) return null;
  try {
    const raw = hash.slice(3);
    if (!raw) return null;
    const parsed = JSON.parse(base64UrlToUtf8(raw)) as Record<string, unknown>;
    const lang = SUPPORTED_LANGS.includes(parsed.l as LangCode)
      ? (parsed.l as LangCode)
      : undefined;
    return {
      lang,
      simulation: parsed.s ? sanitizeSimulationInput(parsed.s) : undefined,
      checklist: parsed.c ? sanitizeChecklist(parsed.c) : undefined,
      notes: typeof parsed.n === 'string' ? parsed.n.slice(0, 1200) : undefined,
    };
  } catch {
    return null;
  }
}

export function loadPersistedState(): Partial<PersistedAppState> | null {
  try {
    const raw = window.localStorage.getItem(APP_STORAGE_KEY);
    const rawPropList = window.localStorage.getItem(PROPERTY_STORAGE_KEY);
    if (!raw && !rawPropList) return null;

    const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    const simulation = sanitizeSimulationInput(parsed.simulation);

    if (rawPropList) {
      try {
        const parsedProps = JSON.parse(rawPropList);
        if (Array.isArray(parsedProps)) {
          simulation.propertyList = parsedProps
            .map((p, i) => sanitizeProperty(p, i))
            .filter((p): p is PropertyItem => p !== null);
        }
      } catch {
        // Keep simulation.propertyList if propertyList key is malformed
      }
    }

    return {
      version: 1,
      lang: SUPPORTED_LANGS.includes(parsed.lang as LangCode)
        ? (parsed.lang as LangCode)
        : undefined,
      activeStep:
        typeof parsed.activeStep === 'number' && parsed.activeStep >= 1 && parsed.activeStep <= 6
          ? parsed.activeStep
          : 1,
      simulation,
      checklist: sanitizeChecklist(parsed.checklist),
      notes: typeof parsed.notes === 'string' ? parsed.notes.slice(0, 1200) : '',
    };
  } catch {
    return null;
  }
}

export function savePersistedState(state: PersistedAppState): void {
  try {
    window.localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(state));
    window.localStorage.setItem(PROPERTY_STORAGE_KEY, JSON.stringify(state.simulation.propertyList));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildCsvReport(
  simulation: SimulationInput,
  result: SimulationResult,
  labels: {
    section: string;
    concept: string;
    amountEur: string;
    generalBase: string;
    savingsBase: string;
    workNet: string;
    selfEmployedNet: string;
    propertyNet: string;
    pensionReduction: string;
    jointReduction: string;
    personalMinimum: string;
    estimatedQuota: string;
    totalDeductions: string;
    totalWithholdings: string;
    estimatedResult: string;
  }
): string {
  const rows: [string, string, string][] = [
    [labels.section, labels.concept, labels.amountEur],
    ['IRPF', labels.workNet, result.workTaxableYield.toFixed(2)],
    ['IRPF', labels.selfEmployedNet, result.selfEmployedNetYield.toFixed(2)],
    ['IRPF', labels.propertyNet, result.totalPropertyNetYield.toFixed(2)],
    ['IRPF', labels.generalBase, result.generalLiquidableBase.toFixed(2)],
    ['IRPF', labels.savingsBase, result.savingsTaxableBase.toFixed(2)],
    ['IRPF', labels.pensionReduction, result.pensionReductionApplied.toFixed(2)],
    ['IRPF', labels.jointReduction, result.jointReductionApplied.toFixed(2)],
    ['IRPF', labels.personalMinimum, result.personalAndFamilyMinimum.toFixed(2)],
    ['IRPF', labels.totalDeductions, result.totalQuotaDeductions.toFixed(2)],
    ['IRPF', labels.estimatedQuota, result.estimatedNetQuota.toFixed(2)],
    ['IRPF', labels.totalWithholdings, result.totalWithholdings.toFixed(2)],
    ['IRPF', labels.estimatedResult, result.estimatedDifference.toFixed(2)],
  ];

  for (const p of result.propertyBreakdowns) {
    rows.push(['Inmueble', p.label.replace(/"/g, '""'), p.netTaxableYield.toFixed(2)]);
  }

  const csvBody = rows
    .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
    .join('\r\n');

  // UTF-8 BOM for direct Excel opening in Spain
  return `\uFEFF${csvBody}`;
}
