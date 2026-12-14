import type { EraTranslationOverlay } from './timeMachineTranslations';
import { ERAS_PART1A_TRANSLATIONS } from './erasPart1ATranslations';
import { ERAS_PART1_SAKA_TRANSLATIONS } from './erasPart1SakaTranslations';
import { ERAS_PART1B_TRANSLATIONS } from './erasPart1BTranslations';
import { ERAS_PART1C_TRANSLATIONS } from './erasPart1CTranslations';

export const TIME_MACHINE_ERAS_PART1_TRANSLATIONS: Record<
  string,
  Partial<Record<'RU' | 'EN', EraTranslationOverlay>>
> = {
  ...ERAS_PART1A_TRANSLATIONS,
  ...ERAS_PART1_SAKA_TRANSLATIONS,
  ...ERAS_PART1B_TRANSLATIONS,
  ...ERAS_PART1C_TRANSLATIONS,
};
