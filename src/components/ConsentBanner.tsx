import {Cookie, ShieldCheck, SlidersHorizontal, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {LegalPagesCopy} from '../i18n/legal';
import type {LangCode, PageId} from '../types';

export interface ConsentState {
  decided: boolean;
  adsPersonalized: boolean;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = 'rentaclara_consent_v1';

declare global {
  interface Window {
    adsbygoogle?: unknown[] & {requestNonPersonalizedAds?: number};
  }
}

export function loadConsentState(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (typeof parsed.decided !== 'boolean') return null;
    return {
      decided: parsed.decided,
      adsPersonalized: Boolean(parsed.adsPersonalized),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function applyAdSenseConsent(adsPersonalized: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    const q = (window.adsbygoogle = window.adsbygoogle || []);
    q.requestNonPersonalizedAds = adsPersonalized ? 0 : 1;
  } catch {
    // Ignore AdSense queue initialization errors
  }
}

interface ConsentBannerProps {
  copy: LegalPagesCopy;
  lang: LangCode;
  isOpenForce: boolean;
  onCloseForce: () => void;
  onNavigatePage: (page: PageId) => void;
}

export function ConsentBanner({
  copy,
  lang,
  isOpenForce,
  onCloseForce,
  onNavigatePage,
}: ConsentBannerProps) {
  const [saved, setSaved] = useState<ConsentState | null>(() => loadConsentState());
  const [showConfig, setShowConfig] = useState(false);
  const [adsToggle, setAdsToggle] = useState<boolean>(() => saved?.adsPersonalized ?? false);

  useEffect(() => {
    if (saved?.decided) {
      applyAdSenseConsent(saved.adsPersonalized);
    } else {
      // Default to non-personalized until user grants consent under GDPR
      applyAdSenseConsent(false);
    }
  }, [saved]);

  const visible = isOpenForce || !saved?.decided;
  if (!visible) return null;

  const commitChoice = (adsPersonalized: boolean) => {
    const next: ConsentState = {
      decided: true,
      adsPersonalized,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    setSaved(next);
    setAdsToggle(adsPersonalized);
    setShowConfig(false);
    applyAdSenseConsent(adsPersonalized);
    onCloseForce();
  };

  const buildPageHref = (page: PageId) => {
    const params = new URLSearchParams();
    if (lang !== 'es') params.set('lang', lang);
    if (page !== 'home') params.set('page', page);
    const qs = params.toString();
    return qs ? `./?${qs}` : './';
  };

  return (
    <div
      role="dialog"
      aria-label={copy.consent.title}
      className="print:hidden fixed bottom-0 inset-x-0 z-50 border-t border-slate-300 bg-white/95 backdrop-blur-sm shadow-lg"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-3.5 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-start gap-2.5 max-w-3xl">
            <Cookie className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xs sm:text-sm font-bold text-slate-900">
                  {copy.consent.title}
                </h2>
                {isOpenForce && (
                  <button
                    type="button"
                    onClick={onCloseForce}
                    aria-label="Cerrar"
                    className="p-0.5 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {copy.consent.summary}{' '}
                <a
                  href={buildPageHref('cookies')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('cookies');
                  }}
                  className="text-[#1E40AF] underline underline-offset-2 font-medium"
                >
                  {copy.nav.cookies}
                </a>{' '}
                ·{' '}
                <a
                  href={buildPageHref('privacy')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('privacy');
                  }}
                  className="text-[#1E40AF] underline underline-offset-2 font-medium"
                >
                  {copy.nav.privacy}
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowConfig((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.consent.configure}</span>
            </button>
            <button
              type="button"
              onClick={() => commitChoice(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              {copy.consent.rejectNonEssential}
            </button>
            <button
              type="button"
              onClick={() => commitChoice(true)}
              className="px-3.5 py-1.5 rounded-lg bg-[#1E40AF] hover:bg-blue-900 text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              {copy.consent.acceptAll}
            </button>
          </div>
        </div>

        {showConfig && (
          <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold text-slate-900 inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                  <span>{copy.consent.necessaryTitle}</span>
                </div>
                <p className="text-slate-600 mt-1">{copy.consent.necessaryDesc}</p>
              </div>
              <span className="text-[11px] font-semibold text-[#059669] whitespace-nowrap">
                {copy.consent.alwaysActive}
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold text-slate-900">{copy.consent.adsTitle}</div>
                <p className="text-slate-600 mt-1">{copy.consent.adsDesc}</p>
                <p className="text-[11px] text-slate-500 mt-1">{copy.consent.tcfNote}</p>
              </div>
              <label className="inline-flex items-center gap-1.5 shrink-0 cursor-pointer">
                <input
                  type="checkbox"
                  checked={adsToggle}
                  onChange={(e) => setAdsToggle(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                />
              </label>
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => commitChoice(adsToggle)}
                className="px-4 py-1.5 rounded-lg bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {copy.consent.savePreferences}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
