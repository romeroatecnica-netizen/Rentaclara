import type {ChecklistCategoryId, ChecklistItemDef, LangCode} from '../types';

export const CHECKLIST_ITEMS: ChecklistItemDef[] = [
  {id: 'chk_ref_aeat', category: 'profile'},
  {id: 'chk_census_family', category: 'profile'},
  {id: 'chk_cert_retenciones', category: 'work'},
  {id: 'chk_ss_cuotas', category: 'work'},
  {id: 'chk_autonomo_libros', category: 'work'},
  {id: 'chk_autonomo_mod130', category: 'work'},
  {id: 'chk_contrato_alquiler', category: 'property'},
  {id: 'chk_ibi_comunidad', category: 'property'},
  {id: 'chk_reparaciones_hipoteca', category: 'property'},
  {id: 'chk_catastro_dias', category: 'property'},
  {id: 'chk_extracto_banco', category: 'investments'},
  {id: 'chk_broker_acciones', category: 'investments'},
  {id: 'chk_cripto_fifo', category: 'investments'},
  {id: 'chk_plan_pensiones', category: 'deductions'},
  {id: 'chk_donativos_cert', category: 'deductions'},
  {id: 'chk_deducciones_aut', category: 'deductions'},
  {id: 'chk_comparar_borrador', category: 'draft'},
  {id: 'chk_modalidad_conjunta', category: 'draft'},
];

export interface LangOption {
  code: LangCode;
  label: string;
  nativeLabel: string;
}

export const LANG_OPTIONS: LangOption[] = [
  {code: 'es', label: 'Español', nativeLabel: 'Español'},
  {code: 'en', label: 'English', nativeLabel: 'English'},
  {code: 'ar', label: 'Árabe', nativeLabel: 'العربية'},
  {code: 'ary', label: 'Darija / Marroquí', nativeLabel: 'الدارجة المغربية (Darija / Marroquí)'},
  {code: 'ro', label: 'Rumano', nativeLabel: 'Română'},
  {code: 'zh', label: 'Chino', nativeLabel: '中文'},
  {code: 'fr', label: 'Francés', nativeLabel: 'Français'},
];

export interface TranslationBundle {
  seo: {
    title: string;
    description: string;
    howToName: string;
    howToSteps: {name: string; text: string}[];
    faqs: {question: string; answer: string}[];
  };
  nav: {
    simulator: string;
    properties: string;
    checklist: string;
    summary: string;
    guide: string;
    languageLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    privacyBanner: string;
    presetsLabel: string;
    presetAsalariado: string;
    presetAlquiler: string;
    presetAutonomo: string;
    presetClean: string;
  };
  steps: {
    s1: string;
    s2: string;
    s3: string;
    s4: string;
    s5: string;
    s6: string;
    prev: string;
    next: string;
  };
  step1: {
    title: string;
    subtitle: string;
    filingModeLabel: string;
    individual: string;
    joint: string;
    jointHint: string;
    personalMinLabel: string;
    ageOver65: string;
    ageOver75: string;
    quickScenarioTitle: string;
  };
  step2: {
    title: string;
    subtitle: string;
    workSection: string;
    salaryGross: string;
    salarySocialSecurity: string;
    salaryOtherExpenses: string;
    salaryWithholding: string;
    workAllowanceNote: string;
    selfEmployedSection: string;
    selfEmployedIncome: string;
    selfEmployedExpenses: string;
    selfEmployedReta: string;
    selfEmployedFivePct: string;
    selfEmployedWithholding: string;
    selfEmployedMod130: string;
  };
  step3: {
    title: string;
    subtitle: string;
    addProperty: string;
    emptyState: string;
    propertyLabel: string;
    useType: string;
    useAlquilerVivienda: string;
    useAlquilerTuristico: string;
    useViviendaHabitual: string;
    useSegundoInmueble: string;
    ownershipPct: string;
    rentalIncome: string;
    expenseIbi: string;
    expenseCommunity: string;
    expenseInsurance: string;
    expenseRepairs: string;
    expenseMortgageInterest: string;
    expenseUtilities: string;
    amortization: string;
    cadastralValue: string;
    cadastralRevised: string;
    daysPeriod: string;
    housingReductionPct: string;
    reduction50: string;
    reduction60: string;
    reduction0: string;
    netYieldLabel: string;
    remove: string;
    duplicate: string;
  };
  step4: {
    title: string;
    subtitle: string;
    mobiliarioSection: string;
    depositInterest: string;
    dividendsGross: string;
    custodyFees: string;
    savingsWithholding: string;
    gainsSection: string;
    modeDetailed: string;
    modeDirect: string;
    transmissionValue: string;
    acquisitionValue: string;
    directCapitalGain: string;
    priorYearLossesToOffset: string;
    savingsNote: string;
  };
  step5: {
    title: string;
    subtitle: string;
    pensionsSection: string;
    pensionPlanContribution: string;
    companyPensionContribution: string;
    familySection: string;
    descendantsCount: string;
    descendantsUnder3: string;
    ascendantsCount: string;
    deductionsSection: string;
    donationsAmount: string;
    housingDeductionAmount: string;
    regionalDeductions: string;
    otherPrepayments: string;
  };
  step6: {
    title: string;
    subtitle: string;
    checklistTitle: string;
    filterAll: string;
    filterPending: string;
    filterDone: string;
    checklistReset: string;
    notesLabel: string;
    notesPlaceholder: string;
    notesPrivacy: string;
    summaryTitle: string;
    summarySubtitle: string;
    printPdf: string;
    copySummary: string;
    copied: string;
    exportJson: string;
    importJson: string;
    importError: string;
    importSuccess: string;
    exportCsv: string;
    shareLink: string;
    linkCopied: string;
    shareWhatsapp: string;
  };
  results: {
    panelTitle: string;
    orientativeTag: string;
    refundLabel: string;
    payLabel: string;
    balancedLabel: string;
    workNet: string;
    selfEmployedNet: string;
    propertyNet: string;
    generalBase: string;
    pensionReduction: string;
    jointReduction: string;
    savingsBase: string;
    personalMinimum: string;
    estimatedQuota: string;
    totalDeductions: string;
    totalWithholdings: string;
    effectiveRate: string;
    checklistProgress: string;
    disclaimerShort: string;
  };
  svgDiagram: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Line1: string;
    step1Line2: string;
    step2Title: string;
    step2Line1: string;
    step2Line2: string;
    step3Title: string;
    step3Line1: string;
    step3Line2: string;
  };
  checklistCategories: Record<ChecklistCategoryId, string>;
  checklistItems: Record<string, {title: string; detail: string}>;
  affiliate: {
    title: string;
    subtitle: string;
    disclosure: string;
    cta: string;
    items: {title: string; description: string; query: string}[];
  };
  adLabel: string;
  editorial: {
    title: string;
    subtitle: string;
    sections: {heading: string; body: string}[];
    faqTitle: string;
    disclaimerTitle: string;
    disclaimerBody: string;
  };
  footer: {
    copyright: string;
    privacyNote: string;
  };
}
