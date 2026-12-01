import type {LangCode} from './types';

export const CANONICAL_ORIGIN = 'https://rentaclara.bastelar.com';

export const SUPPORTED_LANGS: readonly LangCode[] = [
  'es',
  'en',
  'ar',
  'ary',
  'ro',
  'zh',
  'fr',
] as const;

export const RTL_LANGS: readonly LangCode[] = ['ar', 'ary'] as const;

export function isRtlLang(lang: LangCode): boolean {
  return RTL_LANGS.includes(lang);
}

export function getCanonicalUrl(lang: LangCode): string {
  return lang === 'es' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

const LANG_STORAGE_KEY = 'rentaclara_lang_v1';

export function detectInitialLang(): LangCode {
  if (typeof window === 'undefined') {
    return 'es';
  }
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang')?.toLowerCase() as LangCode | undefined;
  if (urlLang && SUPPORTED_LANGS.includes(urlLang)) {
    return urlLang;
  }

  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as LangCode | null;
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }

  const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const raw of navLangs) {
    if (!raw) continue;
    const lower = raw.toLowerCase();
    if (lower.startsWith('ary') || lower === 'ar-ma') return 'ary';
    const base = lower.split('-')[0] as LangCode;
    if (SUPPORTED_LANGS.includes(base)) {
      return base;
    }
  }

  return 'es';
}

export function persistLangPreference(lang: LangCode): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export interface SeoMetadataPayload {
  title: string;
  description: string;
  appName: string;
  howToName: string;
  howToSteps: {name: string; text: string}[];
  faqs: {question: string; answer: string}[];
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeoMetadata(lang: LangCode, payload: SeoMetadataPayload): void {
  if (typeof document === 'undefined') return;

  const canonicalUrl = getCanonicalUrl(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = isRtlLang(lang) ? 'rtl' : 'ltr';
  document.title = payload.title;

  upsertMetaTag('name', 'description', payload.description);
  upsertMetaTag('property', 'og:title', payload.title);
  upsertMetaTag('property', 'og:description', payload.description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('name', 'twitter:title', payload.title);
  upsertMetaTag('name', 'twitter:description', payload.description);

  upsertLinkTag('canonical', canonicalUrl);
  for (const code of SUPPORTED_LANGS) {
    upsertLinkTag('alternate', getCanonicalUrl(code), code);
  }
  upsertLinkTag('alternate', `${CANONICAL_ORIGIN}/`, 'x-default');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${CANONICAL_ORIGIN}/#webapp`,
        name: payload.appName,
        url: canonicalUrl,
        inLanguage: lang,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        description: payload.description,
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${CANONICAL_ORIGIN}/#howto`,
        name: payload.howToName,
        inLanguage: lang,
        step: payload.howToSteps.map((step, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: step.name,
          text: step.text,
          url: `${canonicalUrl}#step-${idx + 1}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${CANONICAL_ORIGIN}/#faq`,
        inLanguage: lang,
        mainEntity: payload.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  let scriptEl = document.getElementById('rentaclara-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'rentaclara-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}
