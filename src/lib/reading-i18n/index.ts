import type { LanguageId } from '../i18n';
import type { ReadingTaskTranslation } from './types';
import { READING_EN } from './en';
import { READING_RU } from './ru';
import { READING_KK } from './kk';
import { READING_KAA } from './kaa';
import { READING_TR } from './tr';
import { READING_AZ } from './az';
import { READING_TG } from './tg';

export type { ReadingTaskTranslation };

const READING_PACKS_BY_LANG: Partial<Record<LanguageId, Record<string, ReadingTaskTranslation>>> = {
  en: READING_EN,
  ru: READING_RU,
  kk: READING_KK,
  kaa: READING_KAA,
  tr: READING_TR,
  az: READING_AZ,
  tg: READING_TG,
};

export function getStaticReadingTranslation(
  lessonId: string,
  lang: LanguageId,
): ReadingTaskTranslation | undefined {
  if (lang === 'uz') return undefined;
  return READING_PACKS_BY_LANG[lang]?.[lessonId];
}
