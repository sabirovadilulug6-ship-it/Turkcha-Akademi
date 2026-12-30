import type { LanguageId } from '../i18n';
import type { WritingTaskTranslation } from './types';
import { WRITING_AZ } from './az';
import { WRITING_EN } from './en';
import { WRITING_KAA } from './kaa';
import { WRITING_KK } from './kk';
import { WRITING_RU } from './ru';
import { WRITING_TG } from './tg';
import { WRITING_TR } from './tr';

const WRITING_I18N_BY_LANG: Record<Exclude<LanguageId, 'uz'>, Record<string, WritingTaskTranslation>> = {
  en: WRITING_EN,
  ru: WRITING_RU,
  kk: WRITING_KK,
  kaa: WRITING_KAA,
  tr: WRITING_TR,
  az: WRITING_AZ,
  tg: WRITING_TG,
};

export function getStaticWritingTranslation(
  lessonId: string,
  lang: LanguageId,
): WritingTaskTranslation | undefined {
  if (lang === 'uz') return undefined;
  return WRITING_I18N_BY_LANG[lang]?.[lessonId];
}

export type { WritingTaskTranslation };
