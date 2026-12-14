import type { EraTranslationOverlay } from './timeMachineTranslations';
import { ERAS_PART2A_TRANSLATIONS } from './erasPart2ATranslations';
import { ERAS_PART2B_TRANSLATIONS } from './erasPart2BTranslations';
import { ERAS_PART2C_TRANSLATIONS } from './erasPart2CTranslations';

export const TIME_MACHINE_ERAS_PART2_TRANSLATIONS: Record<
  string,
  Partial<Record<'RU' | 'EN', EraTranslationOverlay>>
> = {
  ...ERAS_PART2A_TRANSLATIONS,
  ...ERAS_PART2B_TRANSLATIONS,
  ...ERAS_PART2C_TRANSLATIONS,
};
