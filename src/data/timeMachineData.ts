export * from './timeMachineTypes';
import { HistoricalEra } from './timeMachineTypes';
import { ERAS_PART_1 } from './timeMachineErasPart1';
import { ERAS_PART_2 } from './timeMachineErasPart2';
import { getIndependentEraMap } from './maps';

export const HISTORICAL_ERAS: HistoricalEra[] = [
  ...ERAS_PART_1,
  ...ERAS_PART_2,
].map((era) => ({
  ...era,
  historicalMap: getIndependentEraMap(era.id),
}));

export { getIndependentEraMap };

// Database-ready repository helpers (prepared for seamless Firestore/API integration)
export function getAllHistoricalEras(): HistoricalEra[] {
  return HISTORICAL_ERAS;
}

export function getHistoricalEraById(id: string): HistoricalEra | undefined {
  return HISTORICAL_ERAS.find((era) => era.id === id);
}

export function getAdjacentHistoricalEras(id: string): {
  currentIndex: number;
  previousEra?: HistoricalEra;
  nextEra?: HistoricalEra;
} {
  const index = HISTORICAL_ERAS.findIndex((era) => era.id === id);
  if (index === -1) {
    return { currentIndex: -1 };
  }
  return {
    currentIndex: index,
    previousEra: index > 0 ? HISTORICAL_ERAS[index - 1] : undefined,
    nextEra:
      index < HISTORICAL_ERAS.length - 1
        ? HISTORICAL_ERAS[index + 1]
        : undefined,
  };
}
