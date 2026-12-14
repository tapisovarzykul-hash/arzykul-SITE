import type {
  HistoricalFigureProfile,
  ManasEpicSpecialSection,
} from '../figuresData';
import type { Language } from '../homepageData';
import { FIGURES_TRANSLATIONS_PART1 } from './figuresTranslationsPart1';
import { FIGURES_TRANSLATIONS_PART2 } from './figuresTranslationsPart2';

export interface FigureTranslationOverlay {
  name: string;
  period: string;
  shortIntro: string;
  traditionNote: string;
  biography: {
    overview: string[];
    birthInfo: string;
    familyBackground: string;
    childhoodEducation: string;
    lifeEvents: string[];
    historicalActivities: string;
    achievementsSummary: string;
    contributionToHistory: string;
    deathInfo: string;
  };
  timeline: {
    date: string;
    title: string;
    description: string;
  }[];
  achievements: string[];
  relatedPeople: {
    name: string;
    relationship: string;
    note: string;
  }[];
  monuments?: Record<
    string,
    {
      name: string;
      location: string;
      region: string;
      constructionDate?: string;
      historicalBackground: string;
      culturalSignificance: string;
    }
  >;
  museums?: Record<
    string,
    {
      name: string;
      addressOrRegion: string;
      description: string;
    }
  >;
  galleryCaptions?: Record<string, string>;
  facts: string[];
  sources: {
    title: string;
    note: string;
  }[];
  manasSpecial?: ManasEpicSpecialSection;
}

const ALL_FIGURES_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', FigureTranslationOverlay>
> = {
  ...FIGURES_TRANSLATIONS_PART1,
  ...FIGURES_TRANSLATIONS_PART2,
};

export function getLocalizedFigure(
  figure: HistoricalFigureProfile,
  language: Language
): HistoricalFigureProfile {
  if (language === 'KG') return figure;

  const tr = ALL_FIGURES_TRANSLATIONS[figure.id]?.[language];
  if (!tr) {
    return figure;
  }

  return {
    ...figure,
    name: tr.name,
    // Keep canonical category and periodGroup so filtering and conditionals work across all languages
    period: tr.period,
    shortIntro: tr.shortIntro,
    traditionNote: tr.traditionNote,
    biography: tr.biography,
    timeline: figure.timeline.map((item, idx) => ({
      ...item,
      date: tr.timeline[idx]?.date ?? item.date,
      title: tr.timeline[idx]?.title ?? item.title,
      description: tr.timeline[idx]?.description ?? item.description,
    })),
    achievements: tr.achievements,
    relatedPeople: figure.relatedPeople.map((p, idx) => ({
      ...p,
      name: tr.relatedPeople[idx]?.name ?? p.name,
      relationship: tr.relatedPeople[idx]?.relationship ?? p.relationship,
      note: tr.relatedPeople[idx]?.note ?? p.note,
    })),
    monuments: figure.monuments.map((m) => {
      const mTr = tr.monuments?.[m.id];
      if (!mTr) return m;
      return {
        ...m,
        name: mTr.name,
        location: mTr.location,
        region: mTr.region,
        constructionDate: mTr.constructionDate ?? m.constructionDate,
        historicalBackground: mTr.historicalBackground,
        culturalSignificance: mTr.culturalSignificance,
      };
    }),
    museums: figure.museums.map((mu) => {
      const muTr = tr.museums?.[mu.id];
      if (!muTr) return mu;
      return {
        ...mu,
        name: muTr.name,
        addressOrRegion: muTr.addressOrRegion,
        description: muTr.description,
      };
    }),
    gallery: figure.gallery.map((g) => ({
      ...g,
      caption: tr.galleryCaptions?.[g.id] ?? g.caption,
    })),
    facts: tr.facts,
    sources: figure.sources.map((s, idx) => ({
      ...s,
      title: tr.sources[idx]?.title ?? s.title,
      note: tr.sources[idx]?.note ?? s.note,
    })),
    manasSpecial: tr.manasSpecial ?? figure.manasSpecial,
  };
}
