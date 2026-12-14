import { HistoricalMapConfig } from '../timeMachineTypes';
import { ANCIENT_KYRGYZSTAN_MAP } from './ancientKyrgyzstanMap';
import { SAKA_PERIOD_MAP } from './sakaPeriodMap';
import { WUSUN_PERIOD_MAP } from './wusunPeriodMap';
import { TURKIC_KHAGANATES_MAP } from './turkicKhaganatesMap';
import { KARAKHANID_ERA_MAP } from './karakhanidEraMap';
import { MONGOL_PERIOD_MAP } from './mongolPeriodMap';
import { KYRGYZ_STATES_MAP } from './kyrgyzStatesMap';
import { KOKAND_PERIOD_MAP } from './kokandPeriodMap';
import { RUSSIAN_EMPIRE_MAP } from './russianEmpireMap';
import { SOVIET_PERIOD_MAP } from './sovietPeriodMap';
import { INDEPENDENT_KYRGYZSTAN_MAP } from './independentKyrgyzstanMap';

const ERA_MAP_REGISTRY: Record<string, () => HistoricalMapConfig> = {
  'ancient-kyrgyzstan': () => ANCIENT_KYRGYZSTAN_MAP,
  'saka-period': () => SAKA_PERIOD_MAP,
  'wusun-period': () => WUSUN_PERIOD_MAP,
  'turkic-khaganates': () => TURKIC_KHAGANATES_MAP,
  'karakhanid-era': () => KARAKHANID_ERA_MAP,
  'mongol-period': () => MONGOL_PERIOD_MAP,
  'kyrgyz-historical-states': () => KYRGYZ_STATES_MAP,
  'kokand-period': () => KOKAND_PERIOD_MAP,
  'russian-empire-period': () => RUSSIAN_EMPIRE_MAP,
  'soviet-period': () => SOVIET_PERIOD_MAP,
  'independent-kyrgyzstan': () => INDEPENDENT_KYRGYZSTAN_MAP,
};

export function getIndependentEraMap(eraId: string): HistoricalMapConfig {
  const loader = ERA_MAP_REGISTRY[eraId];
  if (!loader) {
    throw new Error(`Independent historical map dataset not found for era: ${eraId}`);
  }
  const source = loader();
  // Return a cloned era-isolated copy so no consumer can mutate shared state across periods
  return {
    ...source,
    center: [...source.center] as [number, number],
    modernCenter: source.modernCenter
      ? ([...source.modernCenter] as [number, number])
      : undefined,
    zones: source.zones.map((z) => ({
      ...z,
      coordinates: z.coordinates.map((c) => [...c] as [number, number]),
      labelPosition: z.labelPosition
        ? ([...z.labelPosition] as [number, number])
        : undefined,
    })),
    markers: source.markers.map((m) => ({ ...m })),
    routes: source.routes?.map((r) => ({
      ...r,
      waypoints: r.waypoints.map((w) => [...w] as [number, number]),
    })),
    thenAndNow: source.thenAndNow.map((t) => ({ ...t })),
    modernCountries: source.modernCountries?.map((c) => ({
      ...c,
      modernRegions: [...c.modernRegions],
    })),
    cardinalDirections: source.cardinalDirections?.map((d) => ({ ...d })),
  };
}

export function getRegisteredMapEraIds(): string[] {
  return Object.keys(ERA_MAP_REGISTRY);
}
