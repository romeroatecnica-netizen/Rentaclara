export type LangCode = 'es' | 'en' | 'ar' | 'ary' | 'ro' | 'zh' | 'fr';

export type PageId = 'home' | 'privacy' | 'cookies' | 'legal' | 'contact' | 'about';

export type FilingMode = 'individual' | 'joint';

export type PropertyUseType =
  | 'alquiler_vivienda'
  | 'alquiler_turistico'
  | 'vivienda_habitual'
  | 'segundo_inmueble';

export type PresetKey = 'asalariado' | 'alquiler_inversion' | 'autonomo_mixto' | 'limpio';

export interface PropertyItem {
  id: string;
  label: string;
  useType: PropertyUseType;
  ownershipPct: number;
  rentalIncome: number;
  expenseIbi: number;
  expenseCommunity: number;
  expenseInsurance: number;
  expenseRepairs: number;
  expenseMortgageInterest: number;
  expenseUtilities: number;
  amortization: number;
  cadastralValue: number;
  cadastralRevised: boolean;
  daysPeriod: number;
  housingReductionPct: 0 | 50 | 60;
}

export interface SimulationInput {
  // Block 1: Profile & Filing
  filingMode: FilingMode;
  personalMinimumBase: number;
  ageOver65: boolean;
  ageOver75: boolean;

  // Block 2: Work & Self-Employed
  salaryGross: number;
  salarySocialSecurity: number;
  salaryOtherExpenses: number;
  salaryWithholding: number;
  selfEmployedIncome: number;
  selfEmployedExpenses: number;
  selfEmployedReta: number;
  selfEmployedApplyFivePct: boolean;
  selfEmployedWithholding: number;
  selfEmployedMod130: number;

  // Block 3: Properties (managed via propertyList)
  propertyList: PropertyItem[];

  // Block 4: Savings & Investments
  depositInterest: number;
  dividendsGross: number;
  custodyFees: number;
  savingsWithholding: number;
  capitalGainsMode: 'detailed' | 'direct';
  transmissionValue: number;
  acquisitionValue: number;
  directCapitalGain: number;
  priorYearLossesToOffset: number;

  // Block 5: Pensions, Family & Deductions
  pensionPlanContribution: number;
  companyPensionContribution: number;
  descendantsCount: number;
  descendantsUnder3: number;
  ascendantsCount: number;
  donationsAmount: number;
  housingDeductionAmount: number;
  regionalDeductions: number;
  otherPrepayments: number;
}

export interface PropertyBreakdown {
  id: string;
  label: string;
  useType: PropertyUseType;
  grossOrImputed: number;
  totalExpenses: number;
  netBeforeReduction: number;
  reductionApplied: number;
  netTaxableYield: number;
}

export type OutcomeStatus = 'refund' | 'pay' | 'balanced';

export interface SimulationResult {
  workNetYield: number;
  workLowIncomeReduction: number;
  workTaxableYield: number;
  selfEmployedNetYield: number;
  propertyBreakdowns: PropertyBreakdown[];
  totalPropertyNetYield: number;
  generalTaxableBase: number;
  pensionReductionApplied: number;
  jointReductionApplied: number;
  generalLiquidableBase: number;

  capitalMobiliarioNet: number;
  capitalGainsRaw: number;
  capitalGainsAfterPriorOffset: number;
  savingsTaxableBase: number;

  personalAndFamilyMinimum: number;
  generalGrossQuota: number;
  minimumQuotaCredit: number;
  generalNetQuotaBeforeDeductions: number;
  savingsQuota: number;
  totalGrossQuota: number;
  totalQuotaDeductions: number;
  estimatedNetQuota: number;
  totalWithholdings: number;

  // Positive = a pagar, Negative = a devolver
  estimatedDifference: number;
  outcomeStatus: OutcomeStatus;
  effectiveRatePct: number;
}

export type ChecklistCategoryId =
  | 'profile'
  | 'work'
  | 'property'
  | 'investments'
  | 'deductions'
  | 'draft';

export interface ChecklistItemDef {
  id: string;
  category: ChecklistCategoryId;
}

export type ChecklistState = Record<string, boolean>;

export interface PersistedAppState {
  version: 1;
  lang: LangCode;
  activeStep: number;
  simulation: SimulationInput;
  checklist: ChecklistState;
  notes: string;
}
