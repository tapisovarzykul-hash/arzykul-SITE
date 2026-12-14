import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type UiLang = 'KG' | 'RU' | 'EN';
type AiPersonaMode = 'history' | 'universal';

interface PlaceRecord {
  slug: string;
  name: string;
  region: string;
  location: string;
  period: string;
  dimensionsOrElevation: string;
  unescoInfo: string;
  shortDescription: string;
  backgroundSummary: string;
  significanceSummary: string;
  facts: string[];
  coordinates: { lat: number; lng: number };
}

interface FigureRecord {
  id: string;
  name: string;
  category: string;
  period: string;
  isEpicTradition: boolean;
  traditionNote: string;
  shortIntro: string;
  biographySummary: string;
  birthInfo: string;
  deathInfo: string;
  achievements: string[];
  monuments: Array<{ name: string; location: string; relatedPlaceSlug?: string }>;
  museums: Array<{ name: string; location: string; relatedPlaceSlug?: string }>;
  facts: string[];
  sources: string[];
  epicVsHistoryNote: string;
}

interface WriterRecord {
  id: string;
  name: string;
  category: string;
  secondaryCategories: string[];
  roleTitle: string;
  birthplace: string;
  displayRange: string;
  shortIntro: string;
  biographySummary: string;
  works: Array<{ title: string; year: string; genre: string }>;
  museumsAndMonuments: Array<{ title: string; location: string; relatedPlaceSlug?: string }>;
  awards: string[];
  facts: string[];
  sources: string[];
}

interface TopicRecord {
  id: string;
  keywords: string[];
  title: string;
  summaryKG: string;
  summaryRU: string;
  summaryEN: string;
  epistemicNoteKG?: string;
  epistemicNoteRU?: string;
  epistemicNoteEN?: string;
  sources: string[];
  placeSlugs: string[];
  figureIds: string[];
  writerIds: string[];
}

interface KnowledgeIndex {
  places: PlaceRecord[];
  figures: FigureRecord[];
  writers: WriterRecord[];
  topics: TopicRecord[];
}

interface PortalLink {
  type: 'place' | 'figure' | 'writer' | 'map';
  id: string;
  label: string;
  subtitle?: string;
}

interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

const knowledgePath = path.resolve(__dirname, 'src/data/aiKnowledgeIndex.json');
const KNOWLEDGE: KnowledgeIndex = JSON.parse(
  fs.readFileSync(knowledgePath, 'utf8')
);

const GEMINI_MODEL = 'gemini-4-hydrogen';

function getGeminiApiKey(): string | null {
  const raw = (process.env.GEMINI_API_KEY || '').trim();
  if (
    !raw ||
    raw === 'MY_GEMINI_API_KEY' ||
    raw === 'YOUR_GEMINI_API_KEY' ||
    raw.startsWith('MY_')
  ) {
    return null;
  }
  return raw;
}

const ALIAS_EXPANSIONS: Array<[RegExp, string]> = [
  [/чингиз|chingiz|chyngyz/gi, 'чыңгыз айтматов'],
  [/айтматов|aitmatov/gi, 'чыңгыз айтматов'],
  [/бурана|burana|баласагун|balasagun/gi, 'бурана баласагын'],
  [/таш[\s-]?рабат|tash[\s-]?rabat/gi, 'таш-рабат'],
  [/узген|өзгөн|uzgen/gi, 'өзгөн'],
  [/сулайман[\s-]?тоо|сулейман|sulaiman|sulayman/gi, 'сулайман-тоо'],
  [/шах[\s-]?фазил|shah[\s-]?fazil|сафед/gi, 'шах-фазил сафед-булан'],
  [/манас[\s-]?ордо|manas[\s-]?ordo/gi, 'манас ордо'],
  [/курманжан|курманджан|kurmanjan|алай/gi, 'курманжан датка'],
  [/ормон|ormon/gi, 'ормон хан'],
  [/тайлак|tailak/gi, 'тайлак баатыр'],
  [/шабдан|shabdan/gi, 'шабдан баатыр'],
  [/жаныл|жаңыл|janyl/gi, 'жаңыл мырза'],
  [/садырбек|sadyrbek/gi, 'садырбек баатыр'],
  [/барсбек|barsbek|каган/gi, 'барсбек каган'],
  [/юсуф|жусуп|jusup|yusuf|кутадгу/gi, 'жусуп баласагын'],
  [/махмуд|кашгари|mahmud|kashgari|диван/gi, 'махмуд кашгари'],
  [/токтогул|toktogul/gi, 'токтогул сатылганов'],
  [/тоголок|togolok|молдо/gi, 'тоголок молдо'],
  [/алыкул|осмонов|alykul|osmonov/gi, 'алыкул осмонов'],
  [/тыныстанов|касым|tynystanov/gi, 'касым тыныстанов'],
  [/сыдыкбеков|түгөлбай|tugolbay/gi, 'түгөлбай сыдыкбеков'],
  [/касымбеков|төлөгөн|сынган кылыч|tologon/gi, 'төлөгөн касымбеков'],
  [/баялинов|ажар|bayalinov/gi, 'касымалы баялинов'],
  [/жеңижок|женижок|jengijok/gi, 'жеңижок'],
  [/барпы|barpy/gi, 'барпы алыкулов'],
  [/токомбаев|аалы|tokombaev/gi, 'аалы токомбаев'],
  [/бөкөнбаев|боконбаев|жоомарт|bokonbaev/gi, 'жоомарт бөкөнбаев'],
  [/саякбай|каралаев|sayakbay|karalaev/gi, 'саякбай каралаев'],
  [/сагымбай|орозбаков|sagymbay|orozbakov/gi, 'сагымбай орозбаков'],
  [/батыр|баатыр|heroes|hero/gi, 'баатыр'],
  [/писател|жазуучу|writer|author/gi, 'жазуучу'],
  [/поэт|акын|poet/gi, 'акын'],
  [/сказител|манасчы|manaschi/gi, 'манасчы'],
  [/памятник|достопримечат|эстелик|тарыхый жер|monument|place/gi, 'тарыхый объект'],
  [/карта|map/gi, 'карта'],
];

function normalizeText(input: string): string {
  let text = input.toLowerCase().trim();
  for (const [pattern, replacement] of ALIAS_EXPANSIONS) {
    if (pattern.test(text)) {
      text += ` ${replacement}`;
    }
  }
  return text;
}

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]+/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);
}

function detectQuestionLanguage(message: string, fallback: UiLang = 'KG'): UiLang {
  const lower = message.toLowerCase();

  // Kyrgyz-specific letters or distinctive Kyrgyz words
  if (
    /[ңөү]/.test(lower) ||
    /(?<![а-яёңөү])(жөнүндө|кандай|качан|ким|эмне|эмнеге|кантип|барбы|кайсы|тарыхы|мунарасы|күмбөзү|баатыры|жазуучусу|салам|саламатсызбы|айтып|каада|салт|эпосу|деген|боюнча|жана|менен|бериңиз|түшүндүр|мисал|котор|жазып)(?![а-яёңөү])/.test(
      lower
    )
  ) {
    return 'KG';
  }

  // Russian-specific letters or distinctive Russian words
  if (
    /[щъё]/.test(lower) ||
    /(?<![а-яёңөү])(расскажи|расскажите|объясни|объясните|переведи|переведите|помоги|помогите|что|где|когда|какой|какая|какие|почему|зачем|как|привет|здравствуй|здравствуйте|история|памятник|писатель|писатели|поэт|поэты|обычаи|традиции|герои|кыргызстана|про|такое|такой|пример|напиши|реши|сколько|язык)(?![а-яёңөү])/.test(
      lower
    )
  ) {
    return 'RU';
  }

  // Latin letters without Cyrillic
  if (/[a-z]/.test(lower) && !/[а-яёңөү]/.test(lower)) {
    return 'EN';
  }

  return fallback;
}

const ENTITY_STOPWORDS = new Set([
  'жөнүндө',
  'айтып',
  'бер',
  'бериңиз',
  'кандай',
  'качан',
  'кайсы',
  'ким',
  'эмне',
  'тууралуу',
  'боюнча',
  'тарыхы',
  'тарыхый',
  'баатыр',
  'баатырлар',
  'баатыры',
  'акын',
  'акындар',
  'жазуучу',
  'жазуучулар',
  'манасчы',
  'мунара',
  'күмбөз',
  'объект',
  'расскажи',
  'расскажите',
  'объясни',
  'про',
  'история',
  'батыр',
  'писатель',
  'поэт',
  'памятник',
  'tell',
  'about',
  'history',
  'hero',
  'heroes',
  'writer',
  'writers',
  'poet',
  'monument',
  'tower',
  'who',
  'what',
  'кыргыз',
  'кыргызстан',
  'кыргызстандын',
  'кыргызские',
  'кыргызстана',
  'kyrgyz',
  'kyrgyzstan',
]);

function scoreFields(tokens: string[], fields: string[]): number {
  const haystack = fields.join(' ').toLowerCase();
  let score = 0;
  for (const token of tokens) {
    if (ENTITY_STOPWORDS.has(token)) continue;
    if (haystack.includes(token)) {
      score += token.length >= 6 ? 3 : 2;
    }
  }
  return score;
}

function retrieveGroundedMatches(query: string) {
  const expanded = normalizeText(query);
  const tokens = Array.from(new Set(tokenize(expanded)));

  const scoredPlaces = KNOWLEDGE.places
    .map((p) => ({
      item: p,
      score:
        scoreFields(tokens, [
          p.name,
          p.region,
          p.location,
          p.period,
          p.shortDescription,
          p.backgroundSummary,
        ]) + (expanded.includes(p.name.toLowerCase()) ? 8 : 0),
    }))
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score);

  const scoredFigures = KNOWLEDGE.figures
    .map((f) => ({
      item: f,
      score:
        scoreFields(tokens, [
          f.name,
          f.category,
          f.period,
          f.shortIntro,
          f.biographySummary,
          ...(f.achievements || []),
        ]) + (expanded.includes(f.name.toLowerCase()) ? 8 : 0),
    }))
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score);

  const scoredWriters = KNOWLEDGE.writers
    .map((w) => ({
      item: w,
      score:
        scoreFields(tokens, [
          w.name,
          w.category,
          w.roleTitle,
          w.birthplace,
          w.shortIntro,
          w.biographySummary,
          ...w.works.map((wk) => wk.title),
        ]) + (expanded.includes(w.name.toLowerCase()) ? 8 : 0),
    }))
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score);

  const scoredTopics = KNOWLEDGE.topics
    .map((t) => ({
      item: t,
      score: t.keywords.reduce(
        (acc, kw) => (expanded.includes(kw) ? acc + 4 : acc),
        0
      ),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return {
    places: scoredPlaces.slice(0, 3).map((x) => x.item),
    figures: scoredFigures.slice(0, 3).map((x) => x.item),
    writers: scoredWriters.slice(0, 3).map((x) => x.item),
    topics: scoredTopics.slice(0, 2).map((x) => x.item),
    expanded,
  };
}

function buildValidatedLinks(params: {
  placeSlugs?: string[];
  figureIds?: string[];
  writerIds?: string[];
  includeMapLink?: boolean;
  lang: UiLang;
}): PortalLink[] {
  const links: PortalLink[] = [];
  const seen = new Set<string>();

  for (const slug of params.placeSlugs || []) {
    const place = KNOWLEDGE.places.find((p) => p.slug === slug);
    if (place && !seen.has(`place:${place.slug}`)) {
      seen.add(`place:${place.slug}`);
      links.push({
        type: 'place',
        id: place.slug,
        label: place.name,
        subtitle: place.region,
      });
    }
  }

  for (const figId of params.figureIds || []) {
    const fig = KNOWLEDGE.figures.find((f) => f.id === figId);
    if (fig && !seen.has(`figure:${fig.id}`)) {
      seen.add(`figure:${fig.id}`);
      links.push({
        type: 'figure',
        id: fig.id,
        label: fig.name,
        subtitle: fig.period,
      });
    }
  }

  for (const writerId of params.writerIds || []) {
    const writer = KNOWLEDGE.writers.find((w) => w.id === writerId);
    if (writer && !seen.has(`writer:${writer.id}`)) {
      seen.add(`writer:${writer.id}`);
      links.push({
        type: 'writer',
        id: writer.id,
        label: writer.name,
        subtitle: writer.displayRange,
      });
    }
  }

  if (params.includeMapLink && !seen.has('map:map')) {
    links.push({
      type: 'map',
      id: 'map',
      label:
        params.lang === 'RU'
          ? 'Интерактивная карта Кыргызстана'
          : params.lang === 'EN'
            ? 'Interactive Map of Kyrgyzstan'
            : 'Кыргызстандын интерактивдүү картасы',
      subtitle:
        params.lang === 'RU'
          ? '7 областей · памятники'
          : params.lang === 'EN'
            ? '7 regions · monuments'
            : '7 облус · тарыхый жерлер',
    });
  }

  return links.slice(0, 5);
}

function isGeneralCatalogListingQuery(
  rawQuery: string,
  categoryWords: RegExp
): boolean {
  const tokens = tokenize(rawQuery);
  if (!categoryWords.test(rawQuery.toLowerCase())) return false;
  // Treat as catalog listing only if it is short or uses general listing phrasing
  const genericStopwords = new Set([
    'кыргыз',
    'кыргызстан',
    'кыргызстандын',
    'кыргызские',
    'kyrgyz',
    'kyrgyzstan',
    'national',
    'баатыр',
    'баатырлар',
    'баатырлары',
    'батыры',
    'heroes',
    'hero',
    'жазуучу',
    'жазуучулар',
    'жазуучулары',
    'акын',
    'акындар',
    'акындары',
    'манасчы',
    'манасчылар',
    'писатель',
    'писатели',
    'поэт',
    'поэты',
    'writers',
    'poets',
    'тарыхый',
    'жерлер',
    'объект',
    'объекттер',
    'эстелик',
    'эстеликтер',
    'мунара',
    'памятники',
    'объекты',
    'monuments',
    'sites',
    'карта',
    'map',
    'жөнүндө',
    'айтып',
    'бер',
    'бериңиз',
    'кандай',
    'кайсы',
    'бар',
    'барбы',
    'кимдер',
    'расскажи',
    'какие',
    'кто',
    'есть',
    'tell',
    'about',
    'list',
    'show',
    'who',
    'are',
  ]);
  const specificUnknownTokens = tokens.filter((t) => !genericStopwords.has(t));
  return specificUnknownTokens.length === 0;
}

function buildHistoryDemoResponse(message: string, uiLang: UiLang) {
  const lang = detectQuestionLanguage(message, uiLang);
  const { places, figures, writers, topics, expanded } =
    retrieveGroundedMatches(message);

  const asksHeroesList =
    figures.length === 0 &&
    isGeneralCatalogListingQuery(message, /баатыр|батыр|hero/i);
  const asksWritersList =
    writers.length === 0 &&
    topics.length === 0 &&
    isGeneralCatalogListingQuery(message, /жазуучу|акын|манасчы|писател|поэт|writer|poet|manaschi/i);
  const asksPlacesList =
    places.length === 0 &&
    isGeneralCatalogListingQuery(
      expanded,
      /тарыхый объект|мунара|эстелик|карта|памятник|monument|map/i
    );

  if (asksHeroesList) {
    const featured = KNOWLEDGE.figures.slice(0, 6);
    const names = featured.map((f) => `${f.name} (${f.period})`).join(', ');
    const reply =
      lang === 'RU'
        ? `В разделе исторических личностей History KG представлены батыры и государственные деятели разных эпох: ${names}. Откройте любую карточку ниже для подробной биографии.`
        : lang === 'EN'
          ? `History KG features national heroes and statesmen across eras: ${names}. Select any profile below to view full biographical details.`
          : `History KG порталындагы кыргыз баатырлары жана мамлекеттик ишмерлери: ${names}. Толук өмүр баянын көрүү үчүн төмөнкү шилтемени басыңыз.`;

    return {
      mode: 'demo' as const,
      persona: 'history' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: ['History KG — Кыргызстандын тарыхый инсандары каталогу'],
      links: buildValidatedLinks({
        figureIds: featured.slice(0, 4).map((f) => f.id),
        lang,
      }),
    };
  }

  if (asksWritersList) {
    const featured = KNOWLEDGE.writers.slice(0, 6);
    const names = featured.map((w) => `${w.name} (${w.displayRange})`).join(', ');
    const reply =
      lang === 'RU'
        ? `В литературной энциклопедии History KG собраны классики кыргызской литературы, поэты и манасчи: ${names}.`
        : lang === 'EN'
          ? `The literary encyclopedia of History KG highlights writers, poets, and manaschi including: ${names}.`
          : `Кыргыз адабиятынын залкар жазуучулары, акындары жана манасчылары: ${names}. Алардын чыгармачылыгы тууралуу толук маалыматты төмөнкү бөлүмдөрдөн окуй аласыз.`;

    return {
      mode: 'demo' as const,
      persona: 'history' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: ['History KG — Жазуучулар жана акындар каталогу'],
      links: buildValidatedLinks({
        writerIds: featured.slice(0, 4).map((w) => w.id),
        lang,
      }),
    };
  }

  if (asksPlacesList) {
    const allPlaces = KNOWLEDGE.places;
    const names = allPlaces.map((p) => `${p.name} (${p.region})`).join(', ');
    const reply =
      lang === 'RU'
        ? `На портале представлены ключевые памятники Кыргызстана: ${names}. Вы можете изучить их на интерактивной карте или открыть отдельную страницу каждого памятника.`
        : lang === 'EN'
          ? `Key historical sites on History KG include: ${names}. Explore them on the interactive map or open any landmark page below.`
          : `Кыргызстандын негизги тарыхый эстеликтери: ${names}. Ар бир объект тууралуу толук тарыхый маалыматты же картадан жайгашуусун көрө аласыз.`;

    return {
      mode: 'demo' as const,
      persona: 'history' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: ['History KG — Тарыхый объекттер каталогу'],
      links: buildValidatedLinks({
        placeSlugs: allPlaces.slice(0, 3).map((p) => p.slug),
        includeMapLink: true,
        lang,
      }),
    };
  }

  const topPlace = places[0];
  const topWriter = writers[0];
  const topFigure = figures[0];
  const topTopic = topics[0];

  const sections: string[] = [];
  const sources = new Set<string>();
  const placeSlugs: string[] = [];
  const figureIds: string[] = [];
  const writerIds: string[] = [];
  let epistemicNote = '';

  const topicExplicitlyAsked =
    Boolean(topTopic) &&
    (topTopic.id === 'manas-epic'
      ? /эпос|манасчы|семетей|сейтек/.test(expanded) || (!topPlace && !topWriter)
      : topTopic.id === 'kyrgyz-traditions' || topTopic.id === 'museums-guide');

  if (topicExplicitlyAsked && topTopic) {
    const summary =
      lang === 'RU'
        ? topTopic.summaryRU
        : lang === 'EN'
          ? topTopic.summaryEN
          : topTopic.summaryKG;
    sections.push(summary);
    epistemicNote =
      (lang === 'RU'
        ? topTopic.epistemicNoteRU
        : lang === 'EN'
          ? topTopic.epistemicNoteEN
          : topTopic.epistemicNoteKG) || '';
    for (const s of topTopic.sources) sources.add(s);
    placeSlugs.push(...topTopic.placeSlugs.slice(0, 2));
    figureIds.push(...topTopic.figureIds.slice(0, 2));
    writerIds.push(...topTopic.writerIds.slice(0, 2));
  }

  if (topPlace && !placeSlugs.includes(topPlace.slug)) {
    placeSlugs.push(topPlace.slug);
    sections.push(
      lang === 'RU'
        ? `${topPlace.name} (${topPlace.location}, ${topPlace.period}): ${topPlace.shortDescription}`
        : lang === 'EN'
          ? `${topPlace.name} (${topPlace.location}, ${topPlace.period}): ${topPlace.shortDescription}`
          : `${topPlace.name} (${topPlace.location}, ${topPlace.period}) — ${topPlace.shortDescription} ${topPlace.facts[0] ?? ''}`.trim()
    );
    sources.add(`History KG: ${topPlace.name}`);
  }

  if (topWriter && !topicExplicitlyAsked) {
    writerIds.push(topWriter.id);
    const worksPreview = topWriter.works
      .slice(0, 3)
      .map((w) => `«${w.title}»${w.year ? ` (${w.year})` : ''}`)
      .join(', ');
    sections.push(
      lang === 'RU'
        ? `${topWriter.name} (${topWriter.displayRange}) — ${topWriter.roleTitle}. ${topWriter.shortIntro}${worksPreview ? ` Основные произведения: ${worksPreview}.` : ''}`
        : lang === 'EN'
          ? `${topWriter.name} (${topWriter.displayRange}) — ${topWriter.roleTitle}. ${topWriter.shortIntro}${worksPreview ? ` Notable works: ${worksPreview}.` : ''}`
          : `${topWriter.name} (${topWriter.displayRange}) — ${topWriter.roleTitle}. ${topWriter.shortIntro}${worksPreview ? ` Белгилүү чыгармалары: ${worksPreview}.` : ''}`
    );
    for (const s of topWriter.sources.slice(0, 2)) sources.add(s);
    for (const m of topWriter.museumsAndMonuments) {
      if (m.relatedPlaceSlug) placeSlugs.push(m.relatedPlaceSlug);
    }
  } else if (topFigure) {
    figureIds.push(topFigure.id);
    sections.push(
      lang === 'RU'
        ? `${topFigure.name} (${topFigure.period}) — ${topFigure.shortIntro}`
        : lang === 'EN'
          ? `${topFigure.name} (${topFigure.period}) — ${topFigure.shortIntro}`
          : `${topFigure.name} (${topFigure.period}) — ${topFigure.shortIntro} ${topFigure.achievements[0] ?? ''}`.trim()
    );
    if (topFigure.isEpicTradition || topFigure.epicVsHistoryNote) {
      epistemicNote =
        topFigure.epicVsHistoryNote ||
        topFigure.traditionNote ||
        'Эпикалык-фольклордук салт менен документалдуу тарыхый булактар өз-өзүнчө айырмаланат.';
    }
    for (const s of topFigure.sources.slice(0, 2)) sources.add(s);
    for (const m of [...topFigure.monuments, ...topFigure.museums]) {
      if (m.relatedPlaceSlug) placeSlugs.push(m.relatedPlaceSlug);
    }
  }

  if (topTopic && sections.length < 2 && !topicExplicitlyAsked) {
    const summary =
      lang === 'RU'
        ? topTopic.summaryRU
        : lang === 'EN'
          ? topTopic.summaryEN
          : topTopic.summaryKG;
    sections.push(summary);
    if (!epistemicNote) {
      epistemicNote =
        (lang === 'RU'
          ? topTopic.epistemicNoteRU
          : lang === 'EN'
            ? topTopic.epistemicNoteEN
            : topTopic.epistemicNoteKG) || '';
    }
    for (const s of topTopic.sources) sources.add(s);
    placeSlugs.push(...topTopic.placeSlugs.slice(0, 2));
    figureIds.push(...topTopic.figureIds.slice(0, 2));
    writerIds.push(...topTopic.writerIds.slice(0, 2));
  }

  if (sections.length === 0) {
    const fallbackReply =
      lang === 'RU'
        ? 'Запрошенный профиль или исторический объект пока отсутствует в каталоге History KG (в демо-режиме я не придумываю неполные данные). На сайте уже доступны разделы о памятниках (Бурана, Таш-Рабат, Сулайман-Тоо, Манас Ордо), батырах (Курманжан Датка, Барсбек, Ормон-хан) и писателях (Чингиз Айтматов, Токтогул, Саякбай Каралаев). По общим вопросам вы также можете переключиться в режим ✨ Universal AI.'
        : lang === 'EN'
          ? 'That specific profile or historical site is not currently available in the History KG catalog (in Demo Mode, I do not invent unverified entries). You can explore existing profiles such as Burana Tower, Manas Ordo, Kurmanjan Datka, and Chyngyz Aitmatov below, or switch to ✨ Universal AI for general topics.'
          : 'Сиз сураган инсан же тарыхый объект учурда History KG каталогунда азырынча жок (демо-режимде такталбаган маалымат ойлоп табылбайт). Каталогдо бар Бурана, Манас Ордо, Курманжан Датка, Чыңгыз Айтматов өңдүү бөлүмдөрдү төмөндөн ачып көрө аласыз же жалпы суроолор үчүн ✨ Universal AI режимине өтүңүз.';

    return {
      mode: 'demo' as const,
      persona: 'history' as const,
      detectedLanguage: lang,
      reply: fallbackReply,
      epistemicNote: '',
      sources: ['History KG локалдык энциклопедиясы'],
      links: buildValidatedLinks({
        placeSlugs: ['burana', 'manas-ordo'],
        figureIds: ['kurmanjan-datka'],
        writerIds: ['chyngyz-aitmatov'],
        includeMapLink: true,
        lang,
      }),
    };
  }

  return {
    mode: 'demo' as const,
    persona: 'history' as const,
    detectedLanguage: lang,
    reply: sections.join('\n\n'),
    epistemicNote,
    sources: Array.from(sources).slice(0, 3),
    links: buildValidatedLinks({
      placeSlugs,
      figureIds,
      writerIds,
      includeMapLink: places.length > 0 || /\bкарта/.test(expanded),
      lang,
    }),
  };
}

// Safe recursive-descent arithmetic evaluator (no eval/Function)
function tryEvaluateSafeMath(input: string): string | null {
  const exprMatch = input.match(
    /(?:\(|\b)[0-9]+(?:\.[0-9]+)?(?:\s*[+\-*/]\s*\(?[0-9]+(?:\.[0-9]+)?\)?)+/
  );
  if (!exprMatch) return null;
  const raw = exprMatch[0].replace(/\s+/g, '');
  if (!/[+\-*/]/.test(raw) || !/^[0-9+\-*/().]+$/.test(raw)) {
    return null;
  }

  let pos = 0;
  function parseExpression(): number {
    let left = parseTerm();
    while (pos < raw.length && (raw[pos] === '+' || raw[pos] === '-')) {
      const op = raw[pos++];
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }
  function parseTerm(): number {
    let left = parseFactor();
    while (pos < raw.length && (raw[pos] === '*' || raw[pos] === '/')) {
      const op = raw[pos++];
      const right = parseFactor();
      if (op === '/' && right === 0) throw new Error('div0');
      left = op === '*' ? left * right : left / right;
    }
    return left;
  }
  function parseFactor(): number {
    if (raw[pos] === '(') {
      pos++;
      const val = parseExpression();
      if (raw[pos] !== ')') throw new Error('paren');
      pos++;
      return val;
    }
    if (raw[pos] === '-' || raw[pos] === '+') {
      const sign = raw[pos++] === '-' ? -1 : 1;
      return sign * parseFactor();
    }
    const start = pos;
    while (pos < raw.length && /[0-9.]/.test(raw[pos])) pos++;
    if (start === pos) throw new Error('nan');
    const num = Number(raw.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error('inf');
    return num;
  }

  try {
    const val = parseExpression();
    if (pos !== raw.length || !Number.isFinite(val)) return null;
    const rounded = Number.isInteger(val) ? String(val) : Number(val.toFixed(6)).toString();
    return `${raw} = ${rounded}`;
  } catch {
    return null;
  }
}

function buildUniversalDemoResponse(message: string, uiLang: UiLang) {
  const lang = detectQuestionLanguage(message, uiLang);
  const lower = message.toLowerCase();

  const mathEval = tryEvaluateSafeMath(message);
  if (mathEval) {
    const reply =
      lang === 'RU'
        ? `Результат вычисления: ${mathEval}. Если нужно объяснить формулу или решить уравнение пошагово, напишите условие задачи.`
        : lang === 'EN'
          ? `Calculation result: ${mathEval}. Feel free to share a formula or equation if you would like a step-by-step explanation.`
          : `Эсептөөнүн жыйынтыгы: ${mathEval}. Эгер формуланы же теңдемени кадам-кадам түшүндүрүп берүү керек болсо, шартын жазыңыз.`;
    return {
      mode: 'demo' as const,
      persona: 'universal' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: [],
      links: [],
    };
  }

  // Mathematics & Logic
  if (/математ|теңдеме|уравнен|пифагор|геометр|алгебр|бөлчөк|дроб|пайыз|процент|math|equation|pythagor|fraction|percent/i.test(lower)) {
    const reply =
      lang === 'RU'
        ? 'Математика — наука о числах, структурах и закономерностях. Например, в прямоугольном треугольнике теорема Пифагора записывается как a² + b² = c² (если катеты равны 3 и 4, то гипотенуза c = √(9 + 16) = 5). Для вычисления процента от числа используйте формулу: (Число × Процент) / 100 — например, 20% от 150 = 30.'
        : lang === 'EN'
          ? 'Mathematics explores numbers, shapes, and logical patterns. For example, the Pythagorean theorem for a right triangle is a² + b² = c² (with legs 3 and 4, the hypotenuse c = √(9 + 16) = 5). To find a percentage of a value, compute (Value × Percent) / 100 — e.g., 20% of 150 equals 30.'
          : 'Математика — сандар, фигуралар жана логикалык мыйзам ченемдүүлүктөр жөнүндөгү илим. Мисалы, тик бурчтуу үч бурчтукта Пифагор теоремасы a² + b² = c² түрүндө жазылат (эгер катеттер 3 жана 4 болсо, гипотенуза c = √(9 + 16) = 5). Сандан пайыз табуу үчүн (Сан × Пайыз) / 100 формуласы колдонулат: мисалы, 150нүн 20%ы = 30.';
    return {
      mode: 'demo' as const,
      persona: 'universal' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: [],
      links: [],
    };
  }

  // Programming & IT
  if (/программ|код|python|javascript|typescript|react|html|css|алгоритм|база данных|sql|api|нейросет|жасалма интеллект|programming|coding|algorithm|software/i.test(lower)) {
    const reply =
      lang === 'RU'
        ? 'Программирование — это создание пошаговых инструкций (алгоритмов), понятных компьютеру. Например, переменная хранит данные (`let name = "Айдай"`), условие `if` выбирает действие, а цикл `for` повторяет задачу. В веб-разработке HTML задаёт структуру, CSS — внешний вид, а JavaScript/TypeScript — интерактивность и логику.'
        : lang === 'EN'
          ? 'Programming is writing clear step-by-step instructions (algorithms) for a computer. Variables store data (`const city = "Bishkek"`), conditionals (`if`) make decisions, and loops (`for`) repeat tasks. In web apps, HTML defines structure, CSS styles the interface, and JavaScript/TypeScript powers logic.'
          : 'Программалоо — компьютерге түшүнүктүү кадам-кадам буйруктарды (алгоритмдерди) жазуу. Мисалы, өзгөрмө маалымат сактайт (`let city = "Бишкек"`), `if` шарты чечим кабыл алат, ал эми `for` цикли кайталануучу ишти аткарат. Веб-иштеп чыгууда HTML түзүлүштү, CSS кооздукту, ал эми JavaScript/TypeScript логиканы башкарат.';
    return {
      mode: 'demo' as const,
      persona: 'universal' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: [],
      links: [],
    };
  }

  // Science & Technology
  if (/физик|хими|биолог|илим|наук|космос|күн систем|планет|атом|энерг|электр|днк|science|physics|chemistry|biology|space|planet|energy/i.test(lower)) {
    const reply =
      lang === 'RU'
        ? 'Естественные науки объясняют законы природы через наблюдения и эксперименты. Например, в физике второй закон Ньютона F = m × a показывает, что сила равна произведению массы на ускорение; в химии вода H₂O состоит из двух атомов водорода и одного атома кислорода; в биологии фотосинтез позволяет растениям превращать солнечный свет, воду и CO₂ в энергию и кислород.'
        : lang === 'EN'
          ? 'Natural sciences explain the universe through observation and experiment. In physics, Newton’s second law F = m × a links force, mass, and acceleration; in chemistry, water (H₂O) combines two hydrogen atoms with one oxygen atom; in biology, photosynthesis converts sunlight, water, and CO₂ into glucose and oxygen.'
          : 'Табият таануу илимдери жаратылыш мыйзамдарын байкоо жана тажрыйба аркылуу түшүндүрөт. Мисалы, физикада Ньютондун экинчи закону F = m × a күч масса менен ылдамдануунун көбөйтүндүсүнө барабар экенин көрсөтөт; химияда суу H₂O эки суутек жана бир кычкылтек атомунан турат; биологияда өсүмдүктөр фотосинтез аркылуу күн нурунан азык жана кычкылтек өндүрөт.';
    return {
      mode: 'demo' as const,
      persona: 'universal' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: [],
      links: [],
    };
  }

  // Geography
  if (/географ|континент|материк|океан|борбор|столиц|өлкө|страна|тоо|горы|дария|река|бишкек|geography|capital|ocean|continent|country/i.test(lower)) {
    const reply =
      lang === 'RU'
        ? 'География изучает поверхность Земли, климат, страны и население. На планете 6 континентов (Евразия, Африка, Северная и Южная Америка, Австралия, Антарктида) и 5 океанов (крупнейший — Тихий). Кыргызстан расположен в сердце Центральной Азии в горах Тянь-Шаня и Памиро-Алая; столица — Бишкек, а крупнейшее озеро — Ысык-Көл (одно из самых больших высокогорных озёр мира).'
        : lang === 'EN'
          ? 'Geography examines Earth’s landscapes, climates, and nations. Earth has five oceans (the Pacific is the largest) and major continents led in area by Eurasia/Asia. Kyrgyzstan lies in the Tian Shan and Pamir-Alay mountains of Central Asia; its capital is Bishkek, and Lake Issyk-Kul is among the largest alpine lakes on Earth.'
          : 'География Жер шарынын бетин, климатын, өлкөлөрүн жана элдерин изилдейт. Жерде 6 материк жана 5 океан бар (эң чоңу — Тынч океаны). Кыргызстан Борбордук Азиянын жүрөгүндө Тянь-Шань жана Памир-Алай тоолорунда жайгашкан; борбору — Бишкек, ал эми Ысык-Көл — дүйнөдөгү эң ири бийик тоолуу көлдөрдүн бири.';
    return {
      mode: 'demo' as const,
      persona: 'universal' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: [],
      links: [],
    };
  }

  // Languages & Translations
  if (/тил|котор|английс|англис|орусча|кыргызча|словарь|грамматика|язык|перевод|translate|translation|language|english|grammar/i.test(lower)) {
    const reply =
      lang === 'RU'
        ? 'Изучение языков эффективнее всего через ежедневную практику и контекст. Полезные фразы (KG — RU — EN): «Саламатсызбы» — «Здравствуйте» — «Hello»; «Рахмат» — «Спасибо» — «Thank you»; «Кандайсыз?» — «Как вы?» — «How are you?». Для полного перевода ваших текстов подключите Gemini API в настройках сервера.'
        : lang === 'EN'
          ? 'Learning languages works best through short daily practice in real context. Useful everyday phrases (KG — RU — EN): "Саламатсызбы" — "Здравствуйте" — "Hello"; "Рахмат" — "Спасибо" — "Thank you"; "Кандайсыз?" — "Как дела?" — "How are you?". Live arbitrary-text translation runs once GEMINI_API_KEY is configured.'
          : 'Тил үйрөнүүдө күн сайын кыска сүйлөмдөрдү контекст менен кайталоо эң натыйжалуу. Пайдалуу сөздөр (KG — RU — EN): «Саламатсызбы» — «Здравствуйте» — «Hello»; «Рахмат» — «Спасибо» — «Thank you»; «Ийгилик каалайм» — «Желаю успеха» — «Good luck». Каалаган текстти эркин которуу толук Gemini API кошулганда иштейт.';
    return {
      mode: 'demo' as const,
      persona: 'universal' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: [],
      links: [],
    };
  }

  // Literature & Education
  if (/адабият|китеп|окуу|билим|эссе|литератур|книг|учеб|образован|literature|book|study|education|essay/i.test(lower)) {
    const reply =
      lang === 'RU'
        ? 'В обучении и изучении литературы хорошо помогает метод активного чтения: сформулируйте главную мысль главы своими словами, выделите ключевые конфликты героев и приведите 1–2 текстовых примера. Например, для структурирования учебного конспекта отлично подходит техника Фейнмана — объясните сложную тему простыми словами так, чтобы её понял новичок.'
        : lang === 'EN'
          ? 'Effective studying combines active recall and clear structure. Try the Feynman Technique: read a topic, explain its core idea in plain language as if teaching a beginner, and review any gaps. In literature analysis, connect character choices to the main theme using brief textual examples.'
          : 'Окууда жана адабиятты талдоодо активдүү окуу ыкмасы абдан натыйжалуу: окуган бөлүмдүн негизги оюн өз сөзүңүз менен кыскача жазып, 1–2 мисал келтириңиз. Ошондой эле Фейнман ыкмасы — татаал теманы башка адамга жөнөкөй тил менен түшүндүрүп көрүү — билимди тез бекемдейт.';
    return {
      mode: 'demo' as const,
      persona: 'universal' as const,
      detectedLanguage: lang,
      reply,
      epistemicNote: '',
      sources: [],
      links: [],
    };
  }

  // General Universal AI fallback in Demo Mode (explicit & honest)
  const fallbackReply =
    lang === 'RU'
      ? 'Я нахожусь в Демо-режиме (локальный режим без подключения к Gemini API), поэтому для произвольных вопросов мои ответы ограничены базовыми учебными темами: математика (и простые вычисления вроде 25 * 4), программирование, наука, география, языки и образование. Подключите GEMINI_API_KEY на сервере, чтобы получать развёрнутые ответы на любые вопросы.'
      : lang === 'EN'
        ? 'I am currently running in Demo Mode (no Gemini API key configured on the server), so open-ended Universal AI responses are limited to core study guides: math (including simple calculations like 25 * 4), programming, science, geography, languages, and study methods. Configure GEMINI_API_KEY on the server for full generative answers.'
        : 'Учурда Universal AI Демо-режимде иштеп жатат (серверде Gemini API ачкычы орнотула элек). Демо-режимде математика (мисалы `25 * 4` сыяктуу эсептөөлөр), программалоо, табигый илимдер, география, тилдер жана окуу ыкмалары боюнча базалык түшүндүрмөлөрдү бере алам; каалаган эркин темага толук жооп алуу үчүн серверге GEMINI_API_KEY туташтырылышы керек.';

  return {
    mode: 'demo' as const,
    persona: 'universal' as const,
    detectedLanguage: lang,
    reply: fallbackReply,
    epistemicNote: '',
    sources: [],
    links: [],
  };
}

function buildCompactCatalogSummary(): string {
  const placesList = KNOWLEDGE.places
    .map((p) => `- slug="${p.slug}": ${p.name} (${p.region}, ${p.period}) — ${p.shortDescription}`)
    .join('\n');
  const figuresList = KNOWLEDGE.figures
    .map(
      (f) =>
        `- id="${f.id}": ${f.name} (${f.category}, ${f.period}${f.isEpicTradition ? ', эпикалык салт' : ''}) — ${f.shortIntro}`
    )
    .join('\n');
  const writersList = KNOWLEDGE.writers
    .map(
      (w) =>
        `- id="${w.id}": ${w.name} (${w.category}, ${w.displayRange}) — ${w.shortIntro}`
    )
    .join('\n');

  return `ТАРЫХЫЙ ЖЕРЛЕР (PLACES):\n${placesList}\n\nТАРЫХЫЙ ИНСАНДАР (FIGURES):\n${figuresList}\n\nЖАЗУУЧУЛАР, АКЫНДАР, МАНАСЧЫЛАР (WRITERS):\n${writersList}`;
}

function buildHistoryKgSystemInstruction(
  targetLangName: string,
  detailedSnippets: string[]
): string {
  return `Сен «History KG» порталынын адистештирилген тарыхый-маданий гидисиң (MODE: HISTORY KG).
НЕГИЗГИ ЭРЕЖЕЛЕР:
1. Тил: Колдонуучу кайсы тилде сураса, ошол тилде жооп бер (бул суроого жооп ${targetLangName} болсун). Түшүнүктүү, табигый жана так тилди колдон.
2. Веб-сайт мазмунуна артыкчылык берүү: Төмөндөгү History KG порталынын тарыхый инсандары, жазуучулары, акындары, манасчылары, эстеликтери жана музейлери тууралуу маалыматтарга биринчи кезекте таян.
3. Тактык жана чынчылдык: Тарыхый фактыларды, даталарды же жасалма профилдерди эч качан ойлоп таппа. Эгер суралган инсан же объект портал каталогунда жок болсо, муну ачык түшүндүр. Ишенимдүү тарыхый маалымат жок учурда белгисиздикти ачык айт.
4. Фактылар менен уламыш-эпосту айырмалоо: «Манас» эпосу, баатырлар тууралуу оозеки санжыра-легендалар документалдуу хроника эмес, улуттук руханий-эпикалык мурас экенин так ажыратып, зарыл болсо \`epistemicNote\` талаасына кыскача илимий тактоо жаз.
5. Шилтемелер жана булактар: Төмөндөгү каталоктон ЧЫНЫГЫ дал келген ID/slug маанилерин гана \`placeSlugs\`, \`figureIds\`, \`writerIds\` ичине кайтар (каталогдо жок ID'лерди жазба). Болгон булактарды \`sources\` талаасында көрсөт.

PORTAL КАТАЛОГУ:
${buildCompactCatalogSummary()}

ДАЛ КЕЛГЕН ТОЛУК МААЛЫМАТТАР:
${detailedSnippets.length > 0 ? detailedSnippets.join('\n\n') : 'Атайын дал келүү табылган жок — эгер объект/инсан каталогдо жок болсо, ачык белгиле жана жалпы кыргыз тарыхы боюнча текшерилген гана билимге таян.'}`;
}

function buildUniversalAiSystemInstruction(targetLangName: string): string {
  return `Сен «Universal AI» — ар тараптуу билим берүүчү жана маалыматтык жардамчысың (MODE: UNIVERSAL AI).
НЕГИЗГИ ЭРЕЖЕЛЕР:
1. Тил: Колдонуучу кайсы тилде сураса, ошол тилде жооп бер (бул суроого жооп ${targetLangName} болсун).
2. Темалар: Математика, программалоо жана IT, илим жана технология, география, билим берүү, тилдер жана котормолор, адабият, күнүмдүк суроолор жана жалпы билим боюнча жардам бер.
3. Түшүндүрүү стили: Татаал түшүнүктөрдү жөнөкөй, түшүнүктүү тилде чечмелеп, конкреттүү мисалдарды келтир.
4. Тактык: Так эмес фактыларды ойлоп таппа; так жооп мүмкүн болбосо ачык айт.
5. Каталог шилтемелери: Universal AI режиминде \`placeSlugs\`, \`figureIds\`, \`writerIds\` талааларын бош массив \`[]\` катары кайтар, \`includeMapLink\` = \`false\` болсун.`;
}

async function generateLiveGeminiResponse(
  apiKey: string,
  persona: AiPersonaMode,
  message: string,
  history: ChatHistoryTurn[],
  uiLang: UiLang
) {
  const lang = detectQuestionLanguage(message, uiLang);

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const targetLangName =
    lang === 'RU'
      ? 'орус тилинде (Russian)'
      : lang === 'EN'
        ? 'англис тилинде (English)'
        : 'кыргыз тилинде (Kyrgyz)';

  let systemInstruction = '';
  if (persona === 'universal') {
    systemInstruction = buildUniversalAiSystemInstruction(targetLangName);
  } else {
    const matches = retrieveGroundedMatches(message);
    const detailedSnippets: string[] = [];
    for (const p of matches.places) {
      detailedSnippets.push(
        `[PLACE slug=${p.slug}] ${p.name} | ${p.location} | ${p.period} | ${p.unescoInfo}\n${p.backgroundSummary}\nФактылар: ${p.facts.join('; ')}`
      );
    }
    for (const f of matches.figures) {
      detailedSnippets.push(
        `[FIGURE id=${f.id}] ${f.name} | ${f.period} | ${f.category} | EpicTradition=${f.isEpicTradition}\n${f.biographySummary}\nЖетишкендиктер: ${f.achievements.join('; ')}\nБулактар: ${f.sources.join('; ')}${f.epicVsHistoryNote ? `\nИлимий тактоо: ${f.epicVsHistoryNote}` : ''}`
      );
    }
    for (const w of matches.writers) {
      detailedSnippets.push(
        `[WRITER id=${w.id}] ${w.name} | ${w.displayRange} | ${w.roleTitle} | Туулган жери: ${w.birthplace}\n${w.biographySummary}\nЧыгармалар: ${w.works.map((wk) => `${wk.title} (${wk.year})`).join(', ')}\nБулактар: ${w.sources.join('; ')}`
      );
    }
    for (const t of matches.topics) {
      detailedSnippets.push(
        `[TOPIC] ${t.title}\nKG: ${t.summaryKG}\nRU: ${t.summaryRU}\nБулактар: ${t.sources.join('; ')}`
      );
    }
    systemInstruction = buildHistoryKgSystemInstruction(
      targetLangName,
      detailedSnippets
    );
  }

  const recentHistory = history
    .slice(-8)
    .map((h) => `${h.role === 'user' ? 'Колдонуучу' : 'Жардамчы'}: ${h.text}`)
    .join('\n');

  const promptText = recentHistory
    ? `Мурунку диалог:\n${recentHistory}\n\nЖаңы суроо: ${message}`
    : message;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: promptText,
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reply: {
            type: Type.STRING,
            description: 'Clear, accurate, natural answer in the user question language.',
          },
          epistemicNote: {
            type: Type.STRING,
            description:
              'Optional short clarification distinguishing documented history from oral epic/folklore tradition when relevant, otherwise empty string.',
          },
          sources: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Verified sources if relevant.',
          },
          placeSlugs: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Exact matching place slugs from History KG catalog (empty in Universal AI mode).',
          },
          figureIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Exact matching figure ids from History KG catalog (empty in Universal AI mode).',
          },
          writerIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Exact matching writer/poet/manaschi ids from History KG catalog (empty in Universal AI mode).',
          },
          includeMapLink: {
            type: Type.BOOLEAN,
            description: 'True only in History KG mode if linking to the interactive map is helpful.',
          },
        },
        required: ['reply', 'sources', 'placeSlugs', 'figureIds', 'writerIds'],
      },
    },
  });

  const rawText = (response.text || '{}').trim();
  const parsed = JSON.parse(rawText) as {
    reply?: string;
    epistemicNote?: string;
    sources?: string[];
    placeSlugs?: string[];
    figureIds?: string[];
    writerIds?: string[];
    includeMapLink?: boolean;
  };

  return {
    mode: 'live' as const,
    persona,
    detectedLanguage: lang,
    reply: (parsed.reply || '').trim() || 'Жооп даярдалган жок.',
    epistemicNote: persona === 'history' ? (parsed.epistemicNote || '').trim() : '',
    sources: Array.isArray(parsed.sources) ? parsed.sources.slice(0, 4) : [],
    links:
      persona === 'history'
        ? buildValidatedLinks({
            placeSlugs: parsed.placeSlugs,
            figureIds: parsed.figureIds,
            writerIds: parsed.writerIds,
            includeMapLink: Boolean(parsed.includeMapLink),
            lang,
          })
        : [],
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/ai/status', (_req, res) => {
    const apiKey = getGeminiApiKey();
    res.json({
      configured: Boolean(apiKey),
      mode: apiKey ? 'live' : 'demo',
      model: GEMINI_MODEL,
      supportedPersonas: ['history', 'universal'],
    });
  });

  app.post('/api/ai/chat', async (req, res) => {
    try {
      const body = req.body as {
        message?: unknown;
        history?: unknown;
        uiLanguage?: unknown;
        persona?: unknown;
      };

      const message =
        typeof body?.message === 'string' ? body.message.trim() : '';

      if (!message) {
        res.status(400).json({ error: 'Суроо бош болбошу керек.' });
        return;
      }

      if (message.length > 1500) {
        res
          .status(400)
          .json({ error: 'Суроо 1500 белгиден ашпашы керек.' });
        return;
      }

      const persona: AiPersonaMode =
        body?.persona === 'universal' ? 'universal' : 'history';

      const uiLang: UiLang =
        body?.uiLanguage === 'RU' || body?.uiLanguage === 'EN'
          ? body.uiLanguage
          : 'KG';

      const history: ChatHistoryTurn[] = Array.isArray(body?.history)
        ? body.history
            .filter(
              (item): item is ChatHistoryTurn =>
                Boolean(item) &&
                (item.role === 'user' || item.role === 'assistant') &&
                typeof item.text === 'string'
            )
            .map((item) => ({
              role: item.role,
              text: item.text.slice(0, 1500),
            }))
            .slice(-8)
        : [];

      const apiKey = getGeminiApiKey();

      if (!apiKey) {
        const demoPayload =
          persona === 'universal'
            ? buildUniversalDemoResponse(message, uiLang)
            : buildHistoryDemoResponse(message, uiLang);
        res.json(demoPayload);
        return;
      }

      const livePayload = await generateLiveGeminiResponse(
        apiKey,
        persona,
        message,
        history,
        uiLang
      );
      res.json(livePayload);
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const status =
        typeof errObj?.status === 'number' && errObj.status >= 400
          ? errObj.status
          : 502;
      console.error('AI assistant endpoint error:', error);
      res.status(status).json({
        error:
          errObj?.message ||
          'AI кызматы менен байланышууда ката кетти. Кайра аракет кылып көрүңүз.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`History KG server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
