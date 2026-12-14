import type { EraMapTranslationOverlay } from './timeMachineTranslations';
import { MAPS_PART_2A_TRANSLATIONS } from './mapsPart2ATranslations';
import { MAPS_PART_2B_TRANSLATIONS } from './mapsPart2BTranslations';
import { MAPS_PART_2C_TRANSLATIONS } from './mapsPart2CTranslations';

export const TIME_MACHINE_MAPS_PART2_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', EraMapTranslationOverlay>
> = {
  ...MAPS_PART_2A_TRANSLATIONS,
  ...MAPS_PART_2B_TRANSLATIONS,
  ...MAPS_PART_2C_TRANSLATIONS,
};
