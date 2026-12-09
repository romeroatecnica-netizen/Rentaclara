import {ArrowLeft, ArrowRight, Globe} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {AffiliateBlock} from './components/AffiliateBlock';
import {ConsentBanner} from './components/ConsentBanner';
import {DocumentChecklist} from './components/DocumentChecklist';
import {EditorialSeoSection} from './components/EditorialSeoSection';
import {LegalPageView} from './components/LegalPageView';
import {LiveResultsPanel} from './components/LiveResultsPanel';
import {PrintableSummary} from './components/PrintableSummary';
import {PropertyManager} from './components/PropertyManager';
import {RentaClaraSvg} from './components/RentaClaraSvg';
import {CHECKLIST_ITEMS, getTranslation, LANG_OPTIONS} from './i18n';
import {getLegalCopy} from './i18n/legal';
import {
  applySeoMetadata,
  CANONICAL_ORIGIN,
  detectInitialLang,
  detectInitialPage,
  isRtlLang,
  persistLangPreference,
} from './seo';
import type {ChecklistState, LangCode, PageId, PresetKey, SimulationInput} from './types';
import {getPresetSimulation, simulateIrpf} from './utils/irpfCalculator';
import {
  decodeStateFromHash,
  encodeStateToHash,
  loadPersistedState,
  savePersistedState,
} from './utils/shareHash';

interface InitialBootstrap {
  lang: LangCode;
  activeStep: number;
  simulation: SimulationInput;
  checklist: ChecklistState;
  notes: string;
}

function getInitialBootstrap(): InitialBootstrap {
  const detectedLang = detectInitialLang();
  const hashData =
    typeof window !== 'undefined' ? decodeStateFromHash(window.location.hash) : null;
  const saved = typeof window !== 'undefined' ? loadPersistedState() : null;

  const urlLangParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('lang')
      : null;

  const lang = urlLangParam
    ? detectedLang
    : hashData?.lang ?? saved?.lang ?? detectedLang;

  const simulation =
    hashData?.simulation ?? saved?.simulation ?? getPresetSimulation('asalariado');
  const checklist = hashData?.checklist ?? saved?.checklist ?? {};
  const notes = hashData?.notes ?? saved?.notes ?? '';
  const activeStep = saved?.activeStep ?? 1;

  return {lang, activeStep, simulation, checklist, notes};
}

export default function App() {
  const initial = useMemo(() => getInitialBootstrap(), []);

  const [lang, setLang] = useState<LangCode>(initial.lang);
  const [activePage, setActivePage] = useState<PageId>(() => detectInitialPage());
  const [activeStep, setActiveStep] = useState<number>(initial.activeStep);
  const [simulation, setSimulation] = useState<SimulationInput>(initial.simulation);
  const [checklist, setChecklist] = useState<ChecklistState>(initial.checklist);
  const [notes, setNotes] = useState<string>(initial.notes);
  const [cookieModalOpen, setCookieModalOpen] = useState<boolean>(false);

  const t = getTranslation(lang);
  const legalCopy = getLegalCopy(lang);
  const rtl = isRtlLang(lang);

  useEffect(() => {
    const onPopState = () => {
      setActivePage(detectInitialPage());
      setLang(detectInitialLang());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const buildRelativeUrl = (nextLang: LangCode, nextPage: PageId): string => {
    const params = new URLSearchParams();
    if (nextLang !== 'es') params.set('lang', nextLang);
    if (nextPage !== 'home') params.set('page', nextPage);
    const qs = params.toString();
    return qs ? `/?${qs}` : '/';
  };

  const navigateToPage = (nextPage: PageId) => {
    setActivePage(nextPage);
    const targetUrl = buildRelativeUrl(lang, nextPage);
    window.history.pushState({}, '', targetUrl);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleLangChange = (nextLang: LangCode) => {
    setLang(nextLang);
    const targetUrl = buildRelativeUrl(nextLang, activePage);
    window.history.replaceState({}, '', `${targetUrl}${window.location.hash || ''}`);
  };

  // Sync SEO canonical, hreflang, meta tags, RTL dir, and JSON-LD
  useEffect(() => {
    persistLangPreference(lang);
    const pageTitleMap: Record<PageId, string> = {
      home: t.seo.title,
      about: `${legalCopy.about.title} — RentaClara`,
      legal: `${legalCopy.legal.title} — RentaClara`,
      privacy: `${legalCopy.privacy.title} — RentaClara`,
      cookies: `${legalCopy.cookies.title} — RentaClara`,
      contact: `${legalCopy.contact.title} — RentaClara`,
    };
    const pageDescMap: Record<PageId, string> = {
      home: t.seo.description,
      about: legalCopy.about.subtitle,
      legal: legalCopy.legal.subtitle,
      privacy: legalCopy.privacy.subtitle,
      cookies: legalCopy.cookies.subtitle,
      contact: legalCopy.contact.subtitle,
    };

    applySeoMetadata(lang, {
      title: pageTitleMap[activePage],
      description: pageDescMap[activePage],
      appName: 'RentaClara',
      howToName: t.seo.howToName,
      howToSteps: t.seo.howToSteps,
      faqs: t.seo.faqs,
      page: activePage,
    });
  }, [lang, activePage, t, legalCopy]);

  // Persist to localStorage (including propertyList)
  useEffect(() => {
    savePersistedState({
      version: 1,
      lang,
      activeStep,
      simulation,
      checklist,
      notes,
    });
  }, [lang, activeStep, simulation, checklist, notes]);

  const result = useMemo(() => simulateIrpf(simulation), [simulation]);

  const checklistDone = useMemo(
    () => CHECKLIST_ITEMS.filter((item) => Boolean(checklist[item.id])).length,
    [checklist]
  );

  const shareUrl = useMemo(() => {
    const hash = encodeStateToHash({lang, simulation, checklist, notes});
    const langQuery = lang === 'es' ? '' : `?lang=${lang}`;
    return `${CANONICAL_ORIGIN}/${langQuery}${hash}`;
  }, [lang, simulation, checklist, notes]);

  const updateField = <K extends keyof SimulationInput>(
    key: K,
    value: SimulationInput[K]
  ) => {
    setSimulation((prev) => ({...prev, [key]: value}));
  };

  const parseNum = (raw: string, allowNegative = false): number => {
    const n = Number(raw);
    if (!Number.isFinite(n)) return 0;
    return allowNegative ? n : Math.max(0, n);
  };

  const applyPreset = (preset: PresetKey) => {
    setSimulation(getPresetSimulation(preset));
  };

  const handleToggleChecklist = (id: string) => {
    setChecklist((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handleResetChecklist = () => {
    setChecklist({});
  };

  const jumpToStep = (step: number, anchorId?: string) => {
    setActiveStep(step);
    if (anchorId) {
      setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({behavior: 'smooth', block: 'start'});
      }, 40);
    }
  };

  const stepTabs = [
    {id: 1, label: t.steps.s1},
    {id: 2, label: t.steps.s2},
    {id: 3, label: t.steps.s3},
    {id: 4, label: t.steps.s4},
    {id: 5, label: t.steps.s5},
    {id: 6, label: t.steps.s6},
  ];

  const PrevIcon = rtl ? ArrowRight : ArrowLeft;
  const NextIcon = rtl ? ArrowLeft : ArrowRight;

  const jumpToHomeAnchor = (step: number, anchorId?: string) => {
    if (activePage !== 'home') {
      setActivePage('home');
      window.history.pushState({}, '', buildRelativeUrl(lang, 'home'));
    }
    setActiveStep(step);
    if (anchorId) {
      setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({behavior: 'smooth', block: 'start'});
      }, 40);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Top Bar Contract: Brand wordmark — Nav links — Language selector */}
      <header className="print:hidden bg-white border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href={buildRelativeUrl(lang, 'home')}
            onClick={(e) => {
              e.preventDefault();
              navigateToPage('home');
            }}
            className="text-xl font-bold tracking-tight text-[#1E40AF] whitespace-nowrap shrink-0"
          >
            RentaClara
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href={buildRelativeUrl(lang, 'home')}
              onClick={(e) => {
                e.preventDefault();
                jumpToHomeAnchor(1, 'simulador');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.simulator}
            </a>
            <a
              href={buildRelativeUrl(lang, 'home')}
              onClick={(e) => {
                e.preventDefault();
                jumpToHomeAnchor(3, 'simulador');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.properties}
            </a>
            <a
              href={buildRelativeUrl(lang, 'home')}
              onClick={(e) => {
                e.preventDefault();
                jumpToHomeAnchor(6, 'checklist-documental');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.checklist}
            </a>
            <a
              href={buildRelativeUrl(lang, 'home')}
              onClick={(e) => {
                e.preventDefault();
                jumpToHomeAnchor(6, 'resumen-documento');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.summary}
            </a>
            <a
              href={buildRelativeUrl(lang, 'about')}
              onClick={(e) => {
                e.preventDefault();
                navigateToPage('about');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {legalCopy.nav.about}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Globe className="w-4 h-4 text-slate-500 hidden sm:block" aria-hidden="true" />
            <label htmlFor="lang-selector" className="sr-only">
              {t.nav.languageLabel}
            </label>
            <select
              id="lang-selector"
              value={lang}
              onChange={(e) => handleLangChange(e.target.value as LangCode)}
              className="max-w-[200px] sm:max-w-none px-3 py-1.5 text-xs sm:text-sm font-medium bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] cursor-pointer"
            >
              {LANG_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeLabel}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {activePage !== 'home' ? (
          <LegalPageView
            page={activePage}
            copy={legalCopy}
            isRtl={rtl}
            onBackHome={() => navigateToPage('home')}
            onOpenCookieSettings={() => setCookieModalOpen(true)}
          />
        ) : (
          <>
            {/* Hero & Quick Presets */}
        <section id="simulador" className="print:hidden space-y-4">
          <div className="max-w-4xl space-y-2">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 balance-headline">
              {t.hero.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
              {t.hero.subtitle}
            </p>
            <p className="text-xs font-medium text-[#059669]">{t.hero.privacyBanner}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-500 me-1">
              {t.hero.presetsLabel}
            </span>
            <button
              type="button"
              onClick={() => applyPreset('asalariado')}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:border-[#1E40AF]/50 hover:text-[#1E40AF] transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.hero.presetAsalariado}
            </button>
            <button
              type="button"
              onClick={() => applyPreset('alquiler_inversion')}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:border-[#1E40AF]/50 hover:text-[#1E40AF] transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.hero.presetAlquiler}
            </button>
            <button
              type="button"
              onClick={() => applyPreset('autonomo_mixto')}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:border-[#1E40AF]/50 hover:text-[#1E40AF] transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.hero.presetAutonomo}
            </button>
            <button
              type="button"
              onClick={() => applyPreset('limpio')}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.hero.presetClean}
            </button>
          </div>
        </section>

        {/* Main 2-Column Simulator + Live Output */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Guided Steps */}
          <div className="lg:col-span-8 space-y-4">
            {/* Step Tabs */}
            <div
              role="tablist"
              aria-label={t.nav.simulator}
              className="print:hidden flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {stepTabs.map((tab) => {
                const active = activeStep === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStep(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Step Panel */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-6 print:border-0 print:p-0">
              {activeStep === 1 && (
                <div id="step-1" className="space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{t.step1.title}</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{t.step1.subtitle}</p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      {t.step1.filingModeLabel}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(['individual', 'joint'] as const).map((mode) => {
                        const selected = simulation.filingMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => updateField('filingMode', mode)}
                            className={`p-3.5 text-start rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#1E40AF] bg-blue-50/70 text-[#1E40AF]'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            {mode === 'individual' ? t.step1.individual : t.step1.joint}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-slate-500">{t.step1.jointHint}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-slate-700">
                        {t.step1.personalMinLabel}
                      </span>
                      <input
                        type="number"
                        min={0}
                        step={50}
                        value={simulation.personalMinimumBase}
                        onChange={(e) =>
                          updateField('personalMinimumBase', parseNum(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </label>

                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={simulation.ageOver65}
                          onChange={(e) => updateField('ageOver65', e.target.checked)}
                          className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                        />
                        <span>{t.step1.ageOver65}</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={simulation.ageOver75}
                          onChange={(e) => updateField('ageOver75', e.target.checked)}
                          className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                        />
                        <span>{t.step1.ageOver75}</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 2 && (
                <div id="step-2" className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{t.step2.title}</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{t.step2.subtitle}</p>
                  </div>

                  {/* Work */}
                  <div className="space-y-3 pt-2 border-t border-slate-200">
                    <h3 className="text-sm font-bold text-slate-800">{t.step2.workSection}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step2.salaryGross}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={100}
                          value={simulation.salaryGross}
                          onChange={(e) => updateField('salaryGross', parseNum(e.target.value))}
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step2.salarySocialSecurity}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.salarySocialSecurity}
                          onChange={(e) =>
                            updateField('salarySocialSecurity', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step2.salaryOtherExpenses}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={20}
                          value={simulation.salaryOtherExpenses}
                          onChange={(e) =>
                            updateField('salaryOtherExpenses', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step2.salaryWithholding}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.salaryWithholding}
                          onChange={(e) =>
                            updateField('salaryWithholding', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                    </div>
                    <p className="text-xs text-slate-500">{t.step2.workAllowanceNote}</p>
                  </div>

                  {/* Self-Employed */}
                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <h3 className="text-sm font-bold text-slate-800">
                      {t.step2.selfEmployedSection}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step2.selfEmployedIncome}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={100}
                          value={simulation.selfEmployedIncome}
                          onChange={(e) =>
                            updateField('selfEmployedIncome', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step2.selfEmployedExpenses}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.selfEmployedExpenses}
                          onChange={(e) =>
                            updateField('selfEmployedExpenses', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step2.selfEmployedReta}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.selfEmployedReta}
                          onChange={(e) =>
                            updateField('selfEmployedReta', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step2.selfEmployedWithholding}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.selfEmployedWithholding}
                          onChange={(e) =>
                            updateField('selfEmployedWithholding', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step2.selfEmployedMod130}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.selfEmployedMod130}
                          onChange={(e) =>
                            updateField('selfEmployedMod130', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="flex items-center gap-2 pt-5 text-xs text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={simulation.selfEmployedApplyFivePct}
                          onChange={(e) =>
                            updateField('selfEmployedApplyFivePct', e.target.checked)
                          }
                          className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                        />
                        <span>{t.step2.selfEmployedFivePct}</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div id="step-3">
                  <PropertyManager
                    properties={simulation.propertyList}
                    onChange={(next) => updateField('propertyList', next)}
                    t={t.step3}
                    lang={lang}
                  />
                </div>
              )}

              {activeStep === 4 && (
                <div id="step-4" className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{t.step4.title}</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{t.step4.subtitle}</p>
                  </div>

                  {/* Movable capital */}
                  <div className="space-y-3 pt-2 border-t border-slate-200">
                    <h3 className="text-sm font-bold text-slate-800">{t.step4.mobiliarioSection}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step4.depositInterest}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={20}
                          value={simulation.depositInterest}
                          onChange={(e) =>
                            updateField('depositInterest', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step4.dividendsGross}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={20}
                          value={simulation.dividendsGross}
                          onChange={(e) =>
                            updateField('dividendsGross', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step4.custodyFees}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={5}
                          value={simulation.custodyFees}
                          onChange={(e) => updateField('custodyFees', parseNum(e.target.value))}
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step4.savingsWithholding}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={10}
                          value={simulation.savingsWithholding}
                          onChange={(e) =>
                            updateField('savingsWithholding', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Capital gains */}
                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-800">{t.step4.gainsSection}</h3>
                      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                        <button
                          type="button"
                          onClick={() => updateField('capitalGainsMode', 'detailed')}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                            simulation.capitalGainsMode === 'detailed'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {t.step4.modeDetailed}
                        </button>
                        <button
                          type="button"
                          onClick={() => updateField('capitalGainsMode', 'direct')}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                            simulation.capitalGainsMode === 'direct'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {t.step4.modeDirect}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {simulation.capitalGainsMode === 'detailed' ? (
                        <>
                          <label className="block space-y-1">
                            <span className="text-xs font-medium text-slate-700">
                              {t.step4.transmissionValue}
                            </span>
                            <input
                              type="number"
                              min={0}
                              step={100}
                              value={simulation.transmissionValue}
                              onChange={(e) =>
                                updateField('transmissionValue', parseNum(e.target.value))
                              }
                              className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                            />
                          </label>
                          <label className="block space-y-1">
                            <span className="text-xs font-medium text-slate-700">
                              {t.step4.acquisitionValue}
                            </span>
                            <input
                              type="number"
                              min={0}
                              step={100}
                              value={simulation.acquisitionValue}
                              onChange={(e) =>
                                updateField('acquisitionValue', parseNum(e.target.value))
                              }
                              className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                            />
                          </label>
                        </>
                      ) : (
                        <label className="block space-y-1">
                          <span className="text-xs font-medium text-slate-700">
                            {t.step4.directCapitalGain}
                          </span>
                          <input
                            type="number"
                            step={50}
                            value={simulation.directCapitalGain}
                            onChange={(e) =>
                              updateField('directCapitalGain', parseNum(e.target.value, true))
                            }
                            className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                          />
                        </label>
                      )}

                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step4.priorYearLossesToOffset}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.priorYearLossesToOffset}
                          onChange={(e) =>
                            updateField('priorYearLossesToOffset', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                    </div>
                    <p className="text-xs text-slate-500">{t.step4.savingsNote}</p>
                  </div>
                </div>
              )}

              {activeStep === 5 && (
                <div id="step-5" className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{t.step5.title}</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{t.step5.subtitle}</p>
                  </div>

                  {/* Pensions */}
                  <div className="space-y-3 pt-2 border-t border-slate-200">
                    <h3 className="text-sm font-bold text-slate-800">{t.step5.pensionsSection}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step5.pensionPlanContribution}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.pensionPlanContribution}
                          onChange={(e) =>
                            updateField('pensionPlanContribution', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step5.companyPensionContribution}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.companyPensionContribution}
                          onChange={(e) =>
                            updateField('companyPensionContribution', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Family */}
                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <h3 className="text-sm font-bold text-slate-800">{t.step5.familySection}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step5.descendantsCount}
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={6}
                          value={simulation.descendantsCount}
                          onChange={(e) =>
                            updateField(
                              'descendantsCount',
                              Math.min(6, Math.floor(parseNum(e.target.value)))
                            )
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step5.descendantsUnder3}
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={simulation.descendantsCount}
                          value={simulation.descendantsUnder3}
                          onChange={(e) =>
                            updateField(
                              'descendantsUnder3',
                              Math.min(
                                simulation.descendantsCount,
                                Math.floor(parseNum(e.target.value))
                              )
                            )
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step5.ascendantsCount}
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={4}
                          value={simulation.ascendantsCount}
                          onChange={(e) =>
                            updateField(
                              'ascendantsCount',
                              Math.min(4, Math.floor(parseNum(e.target.value)))
                            )
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Deductions */}
                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <h3 className="text-sm font-bold text-slate-800">{t.step5.deductionsSection}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step5.donationsAmount}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={25}
                          value={simulation.donationsAmount}
                          onChange={(e) =>
                            updateField('donationsAmount', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step5.housingDeductionAmount}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.housingDeductionAmount}
                          onChange={(e) =>
                            updateField('housingDeductionAmount', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step5.regionalDeductions}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.regionalDeductions}
                          onChange={(e) =>
                            updateField('regionalDeductions', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-slate-700">
                          {t.step5.otherPrepayments}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={simulation.otherPrepayments}
                          onChange={(e) =>
                            updateField('otherPrepayments', parseNum(e.target.value))
                          }
                          className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 6 && (
                <div id="step-6" className="space-y-8">
                  <div className="print:hidden">
                    <h2 className="text-lg font-bold text-slate-900">{t.step6.title}</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{t.step6.subtitle}</p>
                  </div>

                  <DocumentChecklist
                    checklist={checklist}
                    onToggle={handleToggleChecklist}
                    onResetAll={handleResetChecklist}
                    notes={notes}
                    onNotesChange={setNotes}
                    t={t}
                  />

                  <div className="pt-4 border-t border-slate-200 print:border-0 print:pt-0">
                    <PrintableSummary
                      lang={lang}
                      t={t}
                      simulation={simulation}
                      result={result}
                      checklist={checklist}
                      notes={notes}
                      shareUrl={shareUrl}
                      onImportState={(imported) => {
                        setSimulation(imported.simulation);
                        if (imported.checklist) setChecklist(imported.checklist);
                        if (typeof imported.notes === 'string') setNotes(imported.notes);
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Step Prev/Next Bar */}
              <div className="print:hidden pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeStep === 1}
                  onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <PrevIcon className="w-4 h-4" aria-hidden="true" />
                  <span>{t.steps.prev}</span>
                </button>

                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {activeStep} / 6
                </span>

                <button
                  type="button"
                  disabled={activeStep === 6}
                  onClick={() => setActiveStep((s) => Math.min(6, s + 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-blue-900 text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span>{t.steps.next}</span>
                  <NextIcon className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Live Output Sidebar */}
          <div className="lg:col-span-4">
            <LiveResultsPanel
              result={result}
              checklistDone={checklistDone}
              checklistTotal={CHECKLIST_ITEMS.length}
              lang={lang}
              t={t.results}
              onGoToSummary={() => jumpToStep(6, 'resumen-documento')}
              summaryCtaLabel={t.steps.s6}
            />
          </div>
        </section>

        {/* Static SVG Workflow Diagram */}
        <RentaClaraSvg t={t.svgDiagram} isRtl={rtl} />

        {/* Editorial SEO Guide, Step-by-step, Examples & Visible FAQ */}
        <EditorialSeoSection
          t={t.editorial}
          faqs={t.seo.faqs}
          howToSteps={t.seo.howToSteps}
          expanded={legalCopy.expandedEditorial}
        />

        {/* Contextual Affiliate Block (discreet, integrated below editorial content) */}
        <AffiliateBlock t={t.affiliate} />
          </>
        )}
      </main>

      <footer className="print:hidden border-t border-slate-200 bg-white pb-16 sm:pb-0">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-6 space-y-4">
          <nav
            aria-label="Enlaces legales y de confianza"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-700"
          >
            <a
              href={buildRelativeUrl(lang, 'about')}
              onClick={(e) => {
                e.preventDefault();
                navigateToPage('about');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legalCopy.nav.about}
            </a>
            <a
              href={buildRelativeUrl(lang, 'legal')}
              onClick={(e) => {
                e.preventDefault();
                navigateToPage('legal');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legalCopy.nav.legal}
            </a>
            <a
              href={buildRelativeUrl(lang, 'privacy')}
              onClick={(e) => {
                e.preventDefault();
                navigateToPage('privacy');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legalCopy.nav.privacy}
            </a>
            <a
              href={buildRelativeUrl(lang, 'cookies')}
              onClick={(e) => {
                e.preventDefault();
                navigateToPage('cookies');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legalCopy.nav.cookies}
            </a>
            <a
              href={buildRelativeUrl(lang, 'contact')}
              onClick={(e) => {
                e.preventDefault();
                navigateToPage('contact');
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {legalCopy.nav.contact}
            </a>
            <button
              type="button"
              onClick={() => setCookieModalOpen(true)}
              className="text-slate-600 hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              {legalCopy.nav.cookieSettings}
            </button>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
            <span>{t.footer.copyright} · Bastelar Digital (contacto@bastelar.com)</span>
            <span>{t.footer.privacyNote}</span>
          </div>
        </div>
      </footer>

      <ConsentBanner
        copy={legalCopy}
        lang={lang}
        isOpenForce={cookieModalOpen}
        onCloseForce={() => setCookieModalOpen(false)}
        onNavigatePage={navigateToPage}
      />
    </div>
  );
}
