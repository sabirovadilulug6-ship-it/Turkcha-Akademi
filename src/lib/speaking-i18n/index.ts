import type { LanguageId } from '../i18n';
import type { SpeakingTaskTranslation } from './types';
import { SPEAKING_AZ } from './az';
import { SPEAKING_EN } from './en';
import { SPEAKING_KAA } from './kaa';
import { SPEAKING_KK } from './kk';
import { SPEAKING_RU } from './ru';
import { SPEAKING_TG } from './tg';
import { SPEAKING_TR } from './tr';

const SPEAKING_I18N_BY_LANG: Record<Exclude<LanguageId, 'uz'>, Record<string, SpeakingTaskTranslation>> = {
  en: SPEAKING_EN,
  ru: SPEAKING_RU,
  kk: SPEAKING_KK,
  kaa: SPEAKING_KAA,
  tr: SPEAKING_TR,
  az: SPEAKING_AZ,
  tg: SPEAKING_TG,
};

export function getStaticSpeakingTranslation(
  lessonId: string,
  lang: LanguageId,
): SpeakingTaskTranslation | undefined {
  if (lang === 'uz') return undefined;
  return SPEAKING_I18N_BY_LANG[lang]?.[lessonId];
}

export type { SpeakingTaskTranslation };
