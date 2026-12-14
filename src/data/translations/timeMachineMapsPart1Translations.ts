import type { EraMapTranslationOverlay } from './timeMachineTranslations';
import { MAPS_PART_1A_TRANSLATIONS } from './mapsPart1ATranslations';
import { MAPS_PART_1B_TRANSLATIONS } from './mapsPart1BTranslations';
import { MAPS_PART_1C_TRANSLATIONS } from './mapsPart1CTranslations';

export const TIME_MACHINE_MAPS_PART1_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', EraMapTranslationOverlay>
> = {
  ...MAPS_PART_1A_TRANSLATIONS,
  ...MAPS_PART_1B_TRANSLATIONS,
  ...MAPS_PART_1C_TRANSLATIONS,
};
