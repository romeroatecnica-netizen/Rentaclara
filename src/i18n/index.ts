import type {LangCode} from '../types';
import {en, es, fr, ro} from './localesPart1';
import {ar, ary, zh} from './localesPart2';
import type {TranslationBundle} from './types';

export {CHECKLIST_ITEMS, LANG_OPTIONS} from './types';
export type {TranslationBundle} from './types';

export const TRANSLATIONS: Record<LangCode, TranslationBundle> = {
  es,
  en,
  ar,
  ary,
  ro,
  zh,
  fr,
};

export function getTranslation(lang: LangCode): TranslationBundle {
  return TRANSLATIONS[lang] ?? es;
}
