import type {
  AitmatovSpecialProfileSection,
  LiteraryFigureProfile,
} from '../writersData';
import type { Language } from '../homepageData';
import { WRITERS_TRANSLATIONS_PART1 } from './writersTranslationsPart1';
import { WRITERS_TRANSLATIONS_PART2 } from './writersTranslationsPart2';

export interface WriterTranslationOverlay {
  name: string;
  roleTitle: string;
  birthplace: string;
  shortIntro: string;
  biography: {
    overview: string[];
    childhood: string;
    education: string;
    familyBackground: string;
    lifeEvents: string[];
    creativeJourney: string;
    contribution: string;
  };
  works: Record<
    string,
    {
      title: string;
      publicationYear: string;
      genre: string;
      description: string;
    }
  >;
  museumsAndMonuments: Record<
    string,
    {
      name: string;
      location: string;
      region: string;
      establishedDate?: string;
      description: string;
    }
  >;
  galleryCaptions: Record<string, string>;
  awards: {
    title: string;
    year?: string;
    description: string;
  }[];
  facts: string[];
  sources: {
    title: string;
    note: string;
  }[];
  sourceReliabilityNote?: string;
  aitmatovSpecial?: AitmatovSpecialProfileSection;
}

const ALL_WRITERS_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', WriterTranslationOverlay>
> = {
  ...WRITERS_TRANSLATIONS_PART1,
  ...WRITERS_TRANSLATIONS_PART2,
};

export function getLocalizedWriter(
  writer: LiteraryFigureProfile,
  language: Language
): LiteraryFigureProfile {
  if (language === 'KG') return writer;

  const tr = ALL_WRITERS_TRANSLATIONS[writer.id]?.[language];
  if (!tr) return writer;

  return {
    ...writer,
    name: tr.name,
    roleTitle: tr.roleTitle,
    birthplace: tr.birthplace,
    shortIntro: tr.shortIntro,
    biography: tr.biography,
    works: writer.works.map((w) => {
      const wTr = tr.works[w.id];
      if (!wTr) return w;
      return {
        ...w,
        title: wTr.title,
        publicationYear: wTr.publicationYear,
        genre: wTr.genre,
        description: wTr.description,
      };
    }),
    museumsAndMonuments: writer.museumsAndMonuments.map((m) => {
      const mTr = tr.museumsAndMonuments[m.id];
      if (!mTr) return m;
      return {
        ...m,
        name: mTr.name,
        location: mTr.location,
        region: mTr.region,
        establishedDate: mTr.establishedDate ?? m.establishedDate,
        description: mTr.description,
      };
    }),
    gallery: writer.gallery.map((g) => ({
      ...g,
      caption: tr.galleryCaptions[g.id] ?? g.caption,
    })),
    awards: writer.awards.map((a, idx) => ({
      ...a,
      title: tr.awards[idx]?.title ?? a.title,
      year: tr.awards[idx]?.year ?? a.year,
      description: tr.awards[idx]?.description ?? a.description,
    })),
    facts: tr.facts,
    sources: writer.sources.map((s, idx) => ({
      ...s,
      title: tr.sources[idx]?.title ?? s.title,
      note: tr.sources[idx]?.note ?? s.note,
    })),
    sourceReliabilityNote: tr.sourceReliabilityNote ?? writer.sourceReliabilityNote,
    aitmatovSpecial: tr.aitmatovSpecial ?? writer.aitmatovSpecial,
  };
}
