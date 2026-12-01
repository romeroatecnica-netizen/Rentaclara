import type {
  PresetKey,
  PropertyBreakdown,
  PropertyItem,
  SimulationInput,
  SimulationResult,
} from '../types';

function clampNonNegative(val: number): number {
  if (!Number.isFinite(val) || val < 0) return 0;
  return val;
}

function round2(val: number): number {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}

// Orientative combined State + average Regional general IRPF scale
const GENERAL_BRACKETS: {limit: number; rate: number}[] = [
  {limit: 12450, rate: 0.19},
  {limit: 20200, rate: 0.24},
  {limit: 35200, rate: 0.3},
  {limit: 60000, rate: 0.37},
  {limit: 300000, rate: 0.45},
  {limit: Infinity, rate: 0.47},
];

// Orientative Spanish Savings IRPF scale
const SAVINGS_BRACKETS: {limit: number; rate: number}[] = [
  {limit: 6000, rate: 0.19},
  {limit: 50000, rate: 0.21},
  {limit: 200000, rate: 0.23},
  {limit: 300000, rate: 0.27},
  {limit: Infinity, rate: 0.28},
];

function computeProgressiveTax(base: number, brackets: {limit: number; rate: number}[]): number {
  if (base <= 0) return 0;
  let remaining = base;
  let prevLimit = 0;
  let tax = 0;
  for (const bracket of brackets) {
    const span = bracket.limit - prevLimit;
    const taxableSlice = Math.min(remaining, span);
    if (taxableSlice > 0) {
      tax += taxableSlice * bracket.rate;
      remaining -= taxableSlice;
    }
    prevLimit = bracket.limit;
    if (remaining <= 0) break;
  }
  return round2(tax);
}

function computeDescendantMinimum(count: number, under3: number): number {
  const safeCount = Math.max(0, Math.min(6, Math.floor(count)));
  const safeUnder3 = Math.max(0, Math.min(safeCount, Math.floor(under3)));
  const perChild = [2400, 2700, 4000, 4500, 4500, 4500];
  let total = 0;
  for (let i = 0; i < safeCount; i++) {
    total += perChild[i] ?? 4500;
  }
  total += safeUnder3 * 2800;
  return total;
}

export function createEmptyProperty(index = 1): PropertyItem {
  return {
    id: `prop-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    label: `Inmueble ${index}`,
    useType: 'alquiler_vivienda',
    ownershipPct: 100,
    rentalIncome: 0,
    expenseIbi: 0,
    expenseCommunity: 0,
    expenseInsurance: 0,
    expenseRepairs: 0,
    expenseMortgageInterest: 0,
    expenseUtilities: 0,
    amortization: 0,
    cadastralValue: 0,
    cadastralRevised: true,
    daysPeriod: 365,
    housingReductionPct: 50,
  };
}

export function getPresetSimulation(key: PresetKey): SimulationInput {
  if (key === 'asalariado') {
    return {
      filingMode: 'individual',
      personalMinimumBase: 5550,
      ageOver65: false,
      ageOver75: false,
      salaryGross: 32000,
      salarySocialSecurity: 1980,
      salaryOtherExpenses: 0,
      salaryWithholding: 4950,
      selfEmployedIncome: 0,
      selfEmployedExpenses: 0,
      selfEmployedReta: 0,
      selfEmployedApplyFivePct: true,
      selfEmployedWithholding: 0,
      selfEmployedMod130: 0,
      propertyList: [
        {
          ...createEmptyProperty(1),
          id: 'prop-asalariado-1',
          label: 'Vivienda habitual (sin alquiler)',
          useType: 'vivienda_habitual',
          ownershipPct: 100,
        },
      ],
      depositInterest: 450,
      dividendsGross: 0,
      custodyFees: 0,
      savingsWithholding: 85.5,
      capitalGainsMode: 'direct',
      transmissionValue: 0,
      acquisitionValue: 0,
      directCapitalGain: 0,
      priorYearLossesToOffset: 0,
      pensionPlanContribution: 0,
      companyPensionContribution: 0,
      descendantsCount: 0,
      descendantsUnder3: 0,
      ascendantsCount: 0,
      donationsAmount: 150,
      housingDeductionAmount: 0,
      regionalDeductions: 0,
      otherPrepayments: 0,
    };
  }

  if (key === 'alquiler_inversion') {
    return {
      filingMode: 'individual',
      personalMinimumBase: 5550,
      ageOver65: false,
      ageOver75: false,
      salaryGross: 28000,
      salarySocialSecurity: 1730,
      salaryOtherExpenses: 120,
      salaryWithholding: 4100,
      selfEmployedIncome: 0,
      selfEmployedExpenses: 0,
      selfEmployedReta: 0,
      selfEmployedApplyFivePct: true,
      selfEmployedWithholding: 0,
      selfEmployedMod130: 0,
      propertyList: [
        {
          id: 'prop-alquiler-1',
          label: 'Piso en alquiler vivienda habitual',
          useType: 'alquiler_vivienda',
          ownershipPct: 100,
          rentalIncome: 10800,
          expenseIbi: 480,
          expenseCommunity: 720,
          expenseInsurance: 310,
          expenseRepairs: 450,
          expenseMortgageInterest: 950,
          expenseUtilities: 0,
          amortization: 1800,
          cadastralValue: 85000,
          cadastralRevised: true,
          daysPeriod: 365,
          housingReductionPct: 50,
        },
      ],
      depositInterest: 380,
      dividendsGross: 600,
      custodyFees: 24,
      savingsWithholding: 186.2,
      capitalGainsMode: 'detailed',
      transmissionValue: 11800,
      acquisitionValue: 10000,
      directCapitalGain: 1800,
      priorYearLossesToOffset: 0,
      pensionPlanContribution: 1200,
      companyPensionContribution: 0,
      descendantsCount: 1,
      descendantsUnder3: 0,
      ascendantsCount: 0,
      donationsAmount: 200,
      housingDeductionAmount: 0,
      regionalDeductions: 0,
      otherPrepayments: 0,
    };
  }

  if (key === 'autonomo_mixto') {
    return {
      filingMode: 'individual',
      personalMinimumBase: 5550,
      ageOver65: false,
      ageOver75: false,
      salaryGross: 0,
      salarySocialSecurity: 0,
      salaryOtherExpenses: 0,
      salaryWithholding: 0,
      selfEmployedIncome: 42000,
      selfEmployedExpenses: 8400,
      selfEmployedReta: 4100,
      selfEmployedApplyFivePct: true,
      selfEmployedWithholding: 4500,
      selfEmployedMod130: 2100,
      propertyList: [
        {
          id: 'prop-autonomo-1',
          label: 'Segundo inmueble no arrendado',
          useType: 'segundo_inmueble',
          ownershipPct: 50,
          rentalIncome: 0,
          expenseIbi: 0,
          expenseCommunity: 0,
          expenseInsurance: 0,
          expenseRepairs: 0,
          expenseMortgageInterest: 0,
          expenseUtilities: 0,
          amortization: 0,
          cadastralValue: 74000,
          cadastralRevised: true,
          daysPeriod: 365,
          housingReductionPct: 50,
        },
      ],
      depositInterest: 240,
      dividendsGross: 320,
      custodyFees: 0,
      savingsWithholding: 106.4,
      capitalGainsMode: 'direct',
      transmissionValue: 0,
      acquisitionValue: 0,
      directCapitalGain: 950,
      priorYearLossesToOffset: 0,
      pensionPlanContribution: 1500,
      companyPensionContribution: 0,
      descendantsCount: 0,
      descendantsUnder3: 0,
      ascendantsCount: 0,
      donationsAmount: 100,
      housingDeductionAmount: 0,
      regionalDeductions: 0,
      otherPrepayments: 0,
    };
  }

  // 'limpio'
  return {
    filingMode: 'individual',
    personalMinimumBase: 5550,
    ageOver65: false,
    ageOver75: false,
    salaryGross: 0,
    salarySocialSecurity: 0,
    salaryOtherExpenses: 0,
    salaryWithholding: 0,
    selfEmployedIncome: 0,
    selfEmployedExpenses: 0,
    selfEmployedReta: 0,
    selfEmployedApplyFivePct: true,
    selfEmployedWithholding: 0,
    selfEmployedMod130: 0,
    propertyList: [],
    depositInterest: 0,
    dividendsGross: 0,
    custodyFees: 0,
    savingsWithholding: 0,
    capitalGainsMode: 'direct',
    transmissionValue: 0,
    acquisitionValue: 0,
    directCapitalGain: 0,
    priorYearLossesToOffset: 0,
    pensionPlanContribution: 0,
    companyPensionContribution: 0,
    descendantsCount: 0,
    descendantsUnder3: 0,
    ascendantsCount: 0,
    donationsAmount: 0,
    housingDeductionAmount: 0,
    regionalDeductions: 0,
    otherPrepayments: 0,
  };
}

export function calculatePropertyBreakdown(prop: PropertyItem): PropertyBreakdown {
  const share = Math.max(0, Math.min(100, prop.ownershipPct || 0)) / 100;
  const daysRatio = Math.max(0, Math.min(365, prop.daysPeriod || 365)) / 365;

  if (prop.useType === 'vivienda_habitual') {
    return {
      id: prop.id,
      label: prop.label,
      useType: prop.useType,
      grossOrImputed: 0,
      totalExpenses: 0,
      netBeforeReduction: 0,
      reductionApplied: 0,
      netTaxableYield: 0,
    };
  }

  if (prop.useType === 'segundo_inmueble') {
    const rate = prop.cadastralRevised ? 0.011 : 0.02;
    const imputed = round2(clampNonNegative(prop.cadastralValue) * rate * share * daysRatio);
    return {
      id: prop.id,
      label: prop.label,
      useType: prop.useType,
      grossOrImputed: imputed,
      totalExpenses: 0,
      netBeforeReduction: imputed,
      reductionApplied: 0,
      netTaxableYield: imputed,
    };
  }

  // Rental property (alquiler_vivienda or alquiler_turistico)
  const gross = round2(clampNonNegative(prop.rentalIncome) * share);
  const directInterestAndRepairs = round2(
    (clampNonNegative(prop.expenseMortgageInterest) + clampNonNegative(prop.expenseRepairs)) *
      share
  );
  // Spanish IRPF rule: mortgage interest + repairs cannot exceed gross rental income in the year
  const cappedInterestAndRepairs = Math.min(gross, directInterestAndRepairs);

  const otherExpenses = round2(
    (clampNonNegative(prop.expenseIbi) +
      clampNonNegative(prop.expenseCommunity) +
      clampNonNegative(prop.expenseInsurance) +
      clampNonNegative(prop.expenseUtilities) +
      clampNonNegative(prop.amortization)) *
      share
  );

  const totalExpenses = round2(cappedInterestAndRepairs + otherExpenses);
  const netBeforeReduction = round2(gross - totalExpenses);

  let reductionApplied = 0;
  if (prop.useType === 'alquiler_vivienda' && netBeforeReduction > 0) {
    const pct = prop.housingReductionPct / 100;
    reductionApplied = round2(netBeforeReduction * pct);
  }

  const netTaxableYield = round2(netBeforeReduction - reductionApplied);
  return {
    id: prop.id,
    label: prop.label,
    useType: prop.useType,
    grossOrImputed: gross,
    totalExpenses,
    netBeforeReduction,
    reductionApplied,
    netTaxableYield,
  };
}

export function simulateIrpf(input: SimulationInput): SimulationResult {
  // 1. Work income
  const salaryGross = clampNonNegative(input.salaryGross);
  const salarySS = clampNonNegative(input.salarySocialSecurity);
  const salaryOther = clampNonNegative(input.salaryOtherExpenses);
  const generalWorkAllowance = salaryGross > 0 ? Math.min(2000, Math.max(0, salaryGross - salarySS)) : 0;
  const workNetYield =
    salaryGross > 0
      ? round2(Math.max(0, salaryGross - salarySS - salaryOther - generalWorkAllowance))
      : 0;

  // 2. Self-employed income
  const seIncome = clampNonNegative(input.selfEmployedIncome);
  const seExpenses = clampNonNegative(input.selfEmployedExpenses);
  const seReta = clampNonNegative(input.selfEmployedReta);
  const seRawProfit = seIncome - seExpenses - seReta;
  const seFivePctAllowance =
    input.selfEmployedApplyFivePct && seRawProfit > 0
      ? round2(Math.min(2000, seRawProfit * 0.05))
      : 0;
  const selfEmployedNetYield = round2(seRawProfit - seFivePctAllowance);

  // 3. Properties
  const propertyBreakdowns = input.propertyList.map(calculatePropertyBreakdown);
  const totalPropertyNetYield = round2(
    propertyBreakdowns.reduce((acc, item) => acc + item.netTaxableYield, 0)
  );

  // 4. Savings & Investments
  const depositInterest = clampNonNegative(input.depositInterest);
  const dividendsGross = clampNonNegative(input.dividendsGross);
  const custodyFees = clampNonNegative(input.custodyFees);
  const capitalMobiliarioNet = round2(depositInterest + dividendsGross - custodyFees);

  const capitalGainsRaw =
    input.capitalGainsMode === 'detailed'
      ? round2(clampNonNegative(input.transmissionValue) - clampNonNegative(input.acquisitionValue))
      : round2(input.directCapitalGain);

  const priorLosses = clampNonNegative(input.priorYearLossesToOffset);
  const capitalGainsAfterPriorOffset =
    capitalGainsRaw > 0
      ? round2(Math.max(0, capitalGainsRaw - priorLosses))
      : capitalGainsRaw;

  // Orientative savings base with up to 25% cross-offsetting when one component is negative
  let savingsTaxableBase = 0;
  if (capitalMobiliarioNet >= 0 && capitalGainsAfterPriorOffset >= 0) {
    savingsTaxableBase = round2(capitalMobiliarioNet + capitalGainsAfterPriorOffset);
  } else if (capitalMobiliarioNet >= 0 && capitalGainsAfterPriorOffset < 0) {
    const offset = Math.min(Math.abs(capitalGainsAfterPriorOffset), capitalMobiliarioNet * 0.25);
    savingsTaxableBase = round2(Math.max(0, capitalMobiliarioNet - offset));
  } else if (capitalMobiliarioNet < 0 && capitalGainsAfterPriorOffset > 0) {
    const offset = Math.min(Math.abs(capitalMobiliarioNet), capitalGainsAfterPriorOffset * 0.25);
    savingsTaxableBase = round2(Math.max(0, capitalGainsAfterPriorOffset - offset));
  }

  // Low-income work reduction (orientative Art. 20 LIRPF when non-work income <= 6500)
  const nonWorkNetIncome =
    Math.max(0, selfEmployedNetYield) +
    Math.max(0, totalPropertyNetYield) +
    Math.max(0, savingsTaxableBase);
  let workLowIncomeReduction = 0;
  if (salaryGross > 0 && nonWorkNetIncome <= 6500) {
    const netBeforeArt20 = Math.max(0, salaryGross - salarySS - salaryOther);
    if (netBeforeArt20 <= 14852) {
      workLowIncomeReduction = Math.min(workNetYield, 7302);
    } else if (netBeforeArt20 < 19747.5) {
      workLowIncomeReduction = Math.min(
        workNetYield,
        round2(Math.max(0, 7302 - 1.4917 * (netBeforeArt20 - 14852)))
      );
    }
  }
  const workTaxableYield = round2(Math.max(0, workNetYield - workLowIncomeReduction));

  // General taxable base
  const generalTaxableBase = round2(
    Math.max(0, workTaxableYield + selfEmployedNetYield + totalPropertyNetYield)
  );

  // Reductions on general base: pension plan + joint filing
  const earnedIncomeForPensionCap = Math.max(0, workTaxableYield + Math.max(0, selfEmployedNetYield));
  const individualPensionCap = Math.min(1500, round2(earnedIncomeForPensionCap * 0.3));
  const companyPensionCap = Math.min(8500, round2(earnedIncomeForPensionCap * 0.3));

  const pensionIndividualApplied = Math.min(
    clampNonNegative(input.pensionPlanContribution),
    individualPensionCap
  );
  const pensionCompanyApplied = Math.min(
    clampNonNegative(input.companyPensionContribution),
    companyPensionCap
  );
  const pensionReductionApplied = round2(
    Math.min(generalTaxableBase, pensionIndividualApplied + pensionCompanyApplied)
  );

  const afterPension = Math.max(0, generalTaxableBase - pensionReductionApplied);
  const jointReductionApplied =
    input.filingMode === 'joint' ? round2(Math.min(afterPension, 3400)) : 0;

  const generalLiquidableBase = round2(Math.max(0, afterPension - jointReductionApplied));

  // Personal & Family minimum
  const baseMin = clampNonNegative(input.personalMinimumBase || 5550);
  const ageMin = (input.ageOver65 ? 1150 : 0) + (input.ageOver75 ? 1400 : 0);
  const descMin = computeDescendantMinimum(input.descendantsCount, input.descendantsUnder3);
  const ascMin = Math.max(0, Math.min(4, Math.floor(input.ascendantsCount))) * 1150;
  const personalAndFamilyMinimum = round2(baseMin + ageMin + descMin + ascMin);

  // General & Savings Quotas
  const generalGrossQuota = computeProgressiveTax(generalLiquidableBase, GENERAL_BRACKETS);
  const effectiveMinApplied = Math.min(generalLiquidableBase, personalAndFamilyMinimum);
  const minimumQuotaCredit = computeProgressiveTax(effectiveMinApplied, GENERAL_BRACKETS);
  const generalNetQuotaBeforeDeductions = round2(
    Math.max(0, generalGrossQuota - minimumQuotaCredit)
  );

  const savingsQuota = computeProgressiveTax(savingsTaxableBase, SAVINGS_BRACKETS);
  const totalGrossQuota = round2(generalNetQuotaBeforeDeductions + savingsQuota);

  // Quota deductions (Donations + Housing + Regional)
  const donations = clampNonNegative(input.donationsAmount);
  const donationDeduction =
    donations <= 250
      ? round2(donations * 0.8)
      : round2(250 * 0.8 + (donations - 250) * 0.4);
  const housingDeduction = clampNonNegative(input.housingDeductionAmount);
  const regionalDeduction = clampNonNegative(input.regionalDeductions);

  const totalQuotaDeductions = round2(
    Math.min(totalGrossQuota, donationDeduction + housingDeduction + regionalDeduction)
  );

  const estimatedNetQuota = round2(Math.max(0, totalGrossQuota - totalQuotaDeductions));

  // Withholdings & Prepayments
  const totalWithholdings = round2(
    clampNonNegative(input.salaryWithholding) +
      clampNonNegative(input.selfEmployedWithholding) +
      clampNonNegative(input.selfEmployedMod130) +
      clampNonNegative(input.savingsWithholding) +
      clampNonNegative(input.otherPrepayments)
  );

  const estimatedDifference = round2(estimatedNetQuota - totalWithholdings);
  const outcomeStatus =
    estimatedDifference < -1 ? 'refund' : estimatedDifference > 1 ? 'pay' : 'balanced';

  const totalPositiveBase = generalTaxableBase + savingsTaxableBase;
  const effectiveRatePct =
    totalPositiveBase > 0 ? round2((estimatedNetQuota / totalPositiveBase) * 100) : 0;

  return {
    workNetYield,
    workLowIncomeReduction,
    workTaxableYield,
    selfEmployedNetYield,
    propertyBreakdowns,
    totalPropertyNetYield,
    generalTaxableBase,
    pensionReductionApplied,
    jointReductionApplied,
    generalLiquidableBase,
    capitalMobiliarioNet,
    capitalGainsRaw,
    capitalGainsAfterPriorOffset,
    savingsTaxableBase,
    personalAndFamilyMinimum,
    generalGrossQuota,
    minimumQuotaCredit,
    generalNetQuotaBeforeDeductions,
    savingsQuota,
    totalGrossQuota,
    totalQuotaDeductions,
    estimatedNetQuota,
    totalWithholdings,
    estimatedDifference,
    outcomeStatus,
    effectiveRatePct,
  };
}
