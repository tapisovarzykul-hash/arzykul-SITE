import type { Language } from '../homepageData';
import type { HistoricalEra, HistoricalMapConfig } from '../timeMachineTypes';

export interface EraTranslationOverlay {
  title: string;
  shortTitle: string;
  exhibitionSubtitle?: string;
  periodLabel: string;
  startYearLabel?: string;
  endYearLabel?: string;
  chronologyNote: string;
  ethnicContinuityNote?: string;
  leadershipEvidenceNote?: string;
  chronologyMilestones?: Record<
    string,
    {
      dateLabel: string;
      title: string;
      summary: string;
      sourceBasis: string;
    }
  >;
  factualDistinctions?: {
    confirmedFacts: string[];
    scholarlyInterpretations: string[];
    archivalBoundaries: string[];
  };
  summary: string;
  overview: string[];
  politicalSituation: string;
  politiesAndTribes: string[];
  culturalTraditionsNote: string;
  territories: string[];
  territoryDescription: string;
  keyHighlights: string[];
  events: Record<
    string,
    {
      dateLabel: string;
      title: string;
      summary: string;
      details: string[];
      significance: string;
      consequences?: string;
      imageCaption?: string;
      location?: string;
      relatedFigures?: string[];
      sourceNote: string;
    }
  >;
  figures: Record<
    string,
    {
      name: string;
      lifespanOrEra: string;
      birthDeathLabel?: string;
      leadershipPeriod?: string;
      role: string;
      mapLocationLabel?: string;
      summary: string;
      biographyNote: string[];
      achievement: string;
      significance: string;
      relatedEvents?: string[];
      sourceNote: string;
    }
  >;
  dailyLife: Record<
    string,
    {
      title: string;
      summary: string;
      details: string[];
      evidenceNote: string;
      imageCaption: string;
    }
  >;
  locations: Record<
    string,
    {
      name: string;
      modernName?: string;
      region: string;
      description: string;
      periodSignificance?: string;
      archaeologicalFindings?: string[];
      sourceNote?: string;
    }
  >;
  gallery: Record<
    string,
    {
      title: string;
      caption: string;
      explanation: string;
      yearOrPeriod?: string;
    }
  >;
  facts: string[];
  sources: {
    title: string;
    note: string;
  }[];
}

export interface EraMapTranslationOverlay {
  mapPeriodHeading?: string;
  mapScaleHint?: string;
  mapScopeNote: string;
  borderAccuracyDisclaimer?: string;
  zones: Record<
    string,
    {
      name: string;
      shortMapLabel?: string;
      label: string;
      controllingPolity?: string;
      description: string;
      modernLocation?: string;
      modernCountries?: string[];
      modernProvinces?: string[];
      historicalImportance?: string;
      sources?: string[];
    }
  >;
  markers: Record<
    string,
    {
      name: string;
      modernEquivalent?: string;
      periodNote: string;
      description: string;
    }
  >;
  routes?: Record<
    string,
    {
      name: string;
      periodNote: string;
      description: string;
      relatedPolity?: string;
      sourceNote?: string;
    }
  >;
  thenAndNow: Record<
    string,
    {
      historicalName: string;
      modernName: string;
      changeSummary: string;
    }
  >;
  modernCountries?: Record<
    string,
    {
      countryName: string;
      modernRegions: string[];
      relationshipType: string;
      explanation: string;
    }
  >;
  cardinalDirections?: Record<
    string,
    {
      title: string;
      explanation: string;
    }
  >;
}

import { TIME_MACHINE_ERAS_PART1_TRANSLATIONS } from './timeMachineErasPart1Translations';
import { TIME_MACHINE_ERAS_PART2_TRANSLATIONS } from './timeMachineErasPart2Translations';
import { TIME_MACHINE_MAPS_PART1_TRANSLATIONS } from './timeMachineMapsPart1Translations';
import { TIME_MACHINE_MAPS_PART2_TRANSLATIONS } from './timeMachineMapsPart2Translations';

const ALL_ERA_TRANSLATIONS: Record<
  string,
  Partial<Record<'RU' | 'EN', EraTranslationOverlay>>
> = {
  ...TIME_MACHINE_ERAS_PART1_TRANSLATIONS,
  ...TIME_MACHINE_ERAS_PART2_TRANSLATIONS,
};

const ALL_MAP_TRANSLATIONS: Record<
  string,
  Partial<Record<'RU' | 'EN', EraMapTranslationOverlay>>
> = {
  ...TIME_MACHINE_MAPS_PART1_TRANSLATIONS,
  ...TIME_MACHINE_MAPS_PART2_TRANSLATIONS,
};

export function getLocalizedEraMap(
  eraMap: HistoricalMapConfig,
  eraId: string,
  language: Language
): HistoricalMapConfig {
  if (language === 'KG') return eraMap;
  const overlay = ALL_MAP_TRANSLATIONS[eraId]?.[language];
  if (!overlay) return eraMap;

  return {
    ...eraMap,
    mapPeriodHeading: overlay.mapPeriodHeading ?? eraMap.mapPeriodHeading,
    mapScaleHint: overlay.mapScaleHint ?? eraMap.mapScaleHint,
    mapScopeNote: overlay.mapScopeNote ?? eraMap.mapScopeNote,
    borderAccuracyDisclaimer:
      overlay.borderAccuracyDisclaimer ?? eraMap.borderAccuracyDisclaimer,
    zones: eraMap.zones.map((z) => {
      const zt = overlay.zones[z.id];
      if (!zt) return z;
      return {
        ...z,
        name: zt.name,
        shortMapLabel: zt.shortMapLabel ?? z.shortMapLabel,
        label: zt.label,
        controllingPolity: zt.controllingPolity ?? z.controllingPolity,
        description: zt.description,
        modernLocation: zt.modernLocation ?? z.modernLocation,
        modernCountries: zt.modernCountries ?? z.modernCountries,
        modernProvinces: zt.modernProvinces ?? z.modernProvinces,
        historicalImportance: zt.historicalImportance ?? z.historicalImportance,
        sources: zt.sources ?? z.sources,
      };
    }),
    markers: eraMap.markers.map((m) => {
      const mt = overlay.markers[m.id];
      if (!mt) return m;
      return {
        ...m,
        name: mt.name,
        modernEquivalent: mt.modernEquivalent ?? m.modernEquivalent,
        periodNote: mt.periodNote,
        description: mt.description,
      };
    }),
    routes: eraMap.routes?.map((r) => {
      const rt = overlay.routes?.[r.id];
      if (!rt) return r;
      return {
        ...r,
        name: rt.name,
        periodNote: rt.periodNote,
        description: rt.description,
        relatedPolity: rt.relatedPolity ?? r.relatedPolity,
        sourceNote: rt.sourceNote ?? r.sourceNote,
      };
    }),
    thenAndNow: eraMap.thenAndNow.map((tn) => {
      const tnt = overlay.thenAndNow[tn.id];
      if (!tnt) return tn;
      return {
        ...tn,
        historicalName: tnt.historicalName,
        modernName: tnt.modernName,
        changeSummary: tnt.changeSummary,
      };
    }),
    modernCountries: eraMap.modernCountries?.map((mc) => {
      const mct = overlay.modernCountries?.[mc.countryName];
      if (!mct) return mc;
      return {
        ...mc,
        countryName: mct.countryName,
        modernRegions: mct.modernRegions,
        relationshipType: mct.relationshipType,
        explanation: mct.explanation,
      };
    }),
    cardinalDirections: eraMap.cardinalDirections?.map((cd) => {
      const cdt = overlay.cardinalDirections?.[cd.direction];
      if (!cdt) return cd;
      return {
        ...cd,
        title: cdt.title,
        explanation: cdt.explanation,
      };
    }),
  };
}

export function getLocalizedEra(
  era: HistoricalEra,
  language: Language
): HistoricalEra {
  if (language === 'KG') return era;
  const overlay = ALL_ERA_TRANSLATIONS[era.id]?.[language];
  const localizedMap = getLocalizedEraMap(era.historicalMap, era.id, language);
  if (!overlay) {
    return {
      ...era,
      historicalMap: localizedMap,
    };
  }

  return {
    ...era,
    title: overlay.title,
    shortTitle: overlay.shortTitle,
    exhibitionSubtitle: overlay.exhibitionSubtitle ?? era.exhibitionSubtitle,
    periodLabel: overlay.periodLabel,
    startYearLabel: overlay.startYearLabel ?? era.startYearLabel,
    endYearLabel: overlay.endYearLabel ?? era.endYearLabel,
    chronologyNote: overlay.chronologyNote,
    ethnicContinuityNote:
      overlay.ethnicContinuityNote ?? era.ethnicContinuityNote,
    leadershipEvidenceNote:
      overlay.leadershipEvidenceNote ?? era.leadershipEvidenceNote,
    chronologyMilestones: era.chronologyMilestones?.map((ms) => {
      const mst = overlay.chronologyMilestones?.[ms.id];
      if (!mst) return ms;
      return {
        ...ms,
        dateLabel: mst.dateLabel,
        title: mst.title,
        summary: mst.summary,
        sourceBasis: mst.sourceBasis,
      };
    }),
    factualDistinctions: overlay.factualDistinctions ?? era.factualDistinctions,
    summary: overlay.summary,
    overview: overlay.overview,
    politicalSituation: overlay.politicalSituation,
    politiesAndTribes: overlay.politiesAndTribes,
    culturalTraditionsNote: overlay.culturalTraditionsNote,
    territories: overlay.territories,
    territoryDescription: overlay.territoryDescription,
    keyHighlights: overlay.keyHighlights,
    historicalMap: localizedMap,
    events: era.events.map((ev) => {
      const evt = overlay.events[ev.id];
      if (!evt) return ev;
      return {
        ...ev,
        dateLabel: evt.dateLabel,
        title: evt.title,
        summary: evt.summary,
        details: evt.details,
        significance: evt.significance,
        consequences: evt.consequences ?? ev.consequences,
        imageCaption: evt.imageCaption ?? ev.imageCaption,
        location: evt.location ?? ev.location,
        relatedFigures: evt.relatedFigures ?? ev.relatedFigures,
        sourceNote: evt.sourceNote,
      };
    }),
    figures: era.figures.map((fig) => {
      const figt = overlay.figures[fig.id];
      if (!figt) return fig;
      return {
        ...fig,
        name: figt.name,
        lifespanOrEra: figt.lifespanOrEra,
        birthDeathLabel: figt.birthDeathLabel ?? fig.birthDeathLabel,
        leadershipPeriod: figt.leadershipPeriod ?? fig.leadershipPeriod,
        role: figt.role,
        mapLocationLabel: figt.mapLocationLabel ?? fig.mapLocationLabel,
        summary: figt.summary,
        biographyNote: figt.biographyNote,
        achievement: figt.achievement,
        significance: figt.significance,
        relatedEvents: figt.relatedEvents ?? fig.relatedEvents,
        sourceNote: figt.sourceNote,
      };
    }),
    dailyLife: era.dailyLife.map((dl) => {
      const dlt = overlay.dailyLife[dl.id];
      if (!dlt) return dl;
      return {
        ...dl,
        title: dlt.title,
        summary: dlt.summary,
        details: dlt.details,
        evidenceNote: dlt.evidenceNote,
        imageCaption: dlt.imageCaption,
      };
    }),
    locations: era.locations.map((loc) => {
      const loct = overlay.locations[loc.id];
      if (!loct) return loc;
      return {
        ...loc,
        name: loct.name,
        modernName: loct.modernName ?? loc.modernName,
        region: loct.region,
        description: loct.description,
        periodSignificance: loct.periodSignificance ?? loc.periodSignificance,
        archaeologicalFindings:
          loct.archaeologicalFindings ?? loc.archaeologicalFindings,
        sourceNote: loct.sourceNote ?? loc.sourceNote,
      };
    }),
    gallery: era.gallery.map((g) => {
      const gt = overlay.gallery[g.id];
      if (!gt) return g;
      return {
        ...g,
        title: gt.title,
        caption: gt.caption,
        explanation: gt.explanation,
        yearOrPeriod: gt.yearOrPeriod ?? g.yearOrPeriod,
      };
    }),
    facts: overlay.facts,
    sources: era.sources.map((src, idx) => {
      const st = overlay.sources[idx];
      if (!st) return src;
      return {
        ...src,
        title: st.title,
        note: st.note,
      };
    }),
  };
}
