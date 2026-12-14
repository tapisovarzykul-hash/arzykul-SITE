import type { Language } from '../data/homepageData';
import knowledgeIndex from '../data/aiKnowledgeIndex.json';

export type AiRuntimeMode = 'checking' | 'live' | 'demo';
export type AiPersonaMode = 'history' | 'universal';

export interface PortalLink {
  type: 'place' | 'figure' | 'writer' | 'map';
  id: string;
  label: string;
  subtitle?: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  persona?: AiPersonaMode;
  epistemicNote?: string;
  sources?: string[];
  links?: PortalLink[];
  isError?: boolean;
  mode?: 'live' | 'demo';
}

export interface AiStatusResponse {
  configured: boolean;
  mode: 'live' | 'demo';
  model: string;
  supportedPersonas?: AiPersonaMode[];
}

export interface AiChatResponse {
  mode: 'live' | 'demo';
  persona: AiPersonaMode;
  detectedLanguage?: Language;
  reply: string;
  epistemicNote?: string;
  sources?: string[];
  links?: PortalLink[];
}

export const AI_ASSISTANT_COPY: Record<
  Language,
  {
    modes: Record<
      AiPersonaMode,
      {
        buttonLabel: string;
        badgeText: string;
        title: string;
        shortTitle: string;
        floatingLabel: string;
        welcome: string;
        inputPlaceholder: string;
        thinkingText: string;
        quickTopics: string[];
      }
    >;
    liveBadge: string;
    demoBadge: string;
    checkingBadge: string;
    demoNoticeHistory: string;
    demoNoticeUniversal: string;
    activeModePrefix: string;
    sendLabel: string;
    clearLabel: string;
    closeLabel: string;
    expandLabel: string;
    sourcesLabel: string;
    linksLabel: string;
    networkErrorText: string;
  }
> = {
  KG: {
    modes: {
      history: {
        buttonLabel: '🏛️ History KG',
        badgeText: 'Тарыхый гид режими',
        title: 'History KG — Тарыхый жардамчы',
        shortTitle: 'History KG AI',
        floatingLabel: 'History KG AI',
        welcome:
          'Саламатсызбы! Мен History KG тарыхый жардамчысымын. Кыргызстан тарыхы жана маданияты жөнүндө суроолоруңузга жооп берүүгө даярмын.',
        inputPlaceholder: 'Тарых, Манас, баатырлар же эстеликтер боюнча сураңыз...',
        thinkingText: 'Тарыхый булактар изилденүүдө...',
        quickTopics: [
          'Манас эпосу',
          'Бурана мунарасы',
          'Курманжан Датка',
          'Чыңгыз Айтматов',
          'Каада-салт жана маданият',
          'Тарыхый музейлер',
        ],
      },
      universal: {
        buttonLabel: '✨ Universal AI',
        badgeText: 'Универсалдуу билим режими',
        title: 'Universal AI — Жалпы билим жардамчысы',
        shortTitle: 'Universal AI',
        floatingLabel: 'Universal AI',
        welcome:
          'Саламатсызбы! Мен универсалдуу AI жардамчымын. Ар кандай темада суроолоруңузду берсеңиз болот!',
        inputPlaceholder: 'Математика, IT, илим, география же тилдер боюнча сураңыз...',
        thinkingText: 'Жооп даярдалууда...',
        quickTopics: [
          'Пифагор теоремасы',
          'Программалоо деген эмне?',
          'Кыргызстандын географиясы',
          'Англисче пайдалуу сөздөр',
          'Окуунун натыйжалуу ыкмалары',
          '25 * 4 + 18',
        ],
      },
    },
    liveBadge: 'AI Онлайн',
    demoBadge: 'Демо-режим (API ачкычы жок)',
    checkingBadge: 'Текшерилүүдө...',
    demoNoticeHistory:
      'Демо-режим: жооптор History KG энциклопедиялык базасынан алынууда (Gemini API кошула элек).',
    demoNoticeUniversal:
      'Демо-режим: базалык билим берүүчү жооптор локалдуу модулдан берилүүдө (Gemini API кошула элек).',
    activeModePrefix: 'Активдүү режим',
    sendLabel: 'Жөнөтүү',
    clearLabel: 'Тазалоо',
    closeLabel: 'Жабуу',
    expandLabel: 'Кеңейтүү',
    sourcesLabel: 'Булактар',
    linksLabel: 'Байланыштуу профилдер',
    networkErrorText:
      'Тармак байланышы үзүлдү же сервер жооп берген жок. Кайра аракет кылып көрүңүз.',
  },
  RU: {
    modes: {
      history: {
        buttonLabel: '🏛️ History KG',
        badgeText: 'Исторический гид',
        title: 'History KG — Исторический помощник',
        shortTitle: 'History KG AI',
        floatingLabel: 'History KG AI',
        welcome:
          'Здравствуйте! Я исторический помощник History KG. Готов ответить на ваши вопросы об истории, героях, писателях и культуре Кыргызстана.',
        inputPlaceholder: 'Спросите об истории, Манасе, батырах или памятниках...',
        thinkingText: 'Поиск по историческим источникам...',
        quickTopics: [
          'Эпос Манас',
          'Башня Бурана',
          'Курманжан Датка',
          'Чингиз Айтматов',
          'Обычаи и традиции',
          'Музеи Кыргызстана',
        ],
      },
      universal: {
        buttonLabel: '✨ Universal AI',
        badgeText: 'Универсальный помощник',
        title: 'Universal AI — Образовательный ассистент',
        shortTitle: 'Universal AI',
        floatingLabel: 'Universal AI',
        welcome:
          'Здравствуйте! Я универсальный AI-помощник. Вы можете задать вопросы по математике, программированию, науке, географии и другим темам!',
        inputPlaceholder: 'Спросите о математике, IT, науке или языках...',
        thinkingText: 'Подготовка ответа...',
        quickTopics: [
          'Теорема Пифагора',
          'Что такое программирование?',
          'География мира и Кыргызстана',
          'Полезные фразы (KG/RU/EN)',
          'Как эффективно учиться?',
          '25 * 4 + 18',
        ],
      },
    },
    liveBadge: 'AI Онлайн',
    demoBadge: 'Демо-режим (нет API ключа)',
    checkingBadge: 'Проверка...',
    demoNoticeHistory:
      'Демо-режим: ответы формируются строго по локальной базе History KG (Gemini API не подключён).',
    demoNoticeUniversal:
      'Демо-режим: базовые учебные ответы формируются локально (Gemini API не подключён).',
    activeModePrefix: 'Активный режим',
    sendLabel: 'Отправить',
    clearLabel: 'Очистить',
    closeLabel: 'Закрыть',
    expandLabel: 'Развернуть',
    sourcesLabel: 'Источники',
    linksLabel: 'Перейти к профилям',
    networkErrorText:
      'Ошибка сети или сервер не отвечает. Пожалуйста, повторите попытку.',
  },
  EN: {
    modes: {
      history: {
        buttonLabel: '🏛️ History KG',
        badgeText: 'Heritage Guide Mode',
        title: 'History KG — Historical Assistant',
        shortTitle: 'History KG AI',
        floatingLabel: 'History KG AI',
        welcome:
          'Hello! I am the History KG historical assistant. I am ready to answer your questions about the history, heroes, writers, and heritage of Kyrgyzstan.',
        inputPlaceholder: 'Ask about Kyrgyz history, Manas, heroes, or monuments...',
        thinkingText: 'Searching historical records...',
        quickTopics: [
          'Epic of Manas',
          'Burana Tower',
          'Kurmanjan Datka',
          'Chyngyz Aitmatov',
          'Kyrgyz Traditions',
          'Historical Museums',
        ],
      },
      universal: {
        buttonLabel: '✨ Universal AI',
        badgeText: 'General Study Mode',
        title: 'Universal AI — Study & Knowledge Assistant',
        shortTitle: 'Universal AI',
        floatingLabel: 'Universal AI',
        welcome:
          'Hello! I am your Universal AI assistant. Feel free to ask questions on mathematics, programming, science, geography, languages, and everyday topics!',
        inputPlaceholder: 'Ask about math, coding, science, geography, or languages...',
        thinkingText: 'Preparing answer...',
        quickTopics: [
          'Pythagorean theorem',
          'What is programming?',
          'Geography overview',
          'Language study tips',
          'Feynman study method',
          '25 * 4 + 18',
        ],
      },
    },
    liveBadge: 'AI Online',
    demoBadge: 'Demo Mode (No API Key)',
    checkingBadge: 'Checking...',
    demoNoticeHistory:
      'Demo Mode: answers come strictly from the local History KG encyclopedia (Gemini API is not configured).',
    demoNoticeUniversal:
      'Demo Mode: basic study guides run locally without a live Gemini API key.',
    activeModePrefix: 'Active mode',
    sendLabel: 'Send',
    clearLabel: 'Clear',
    closeLabel: 'Close',
    expandLabel: 'Expand',
    sourcesLabel: 'Sources',
    linksLabel: 'Related profiles',
    networkErrorText:
      'Network error or the server is unreachable. Please try again.',
  },
};

export function createInitialWelcomeMessage(
  language: Language,
  persona: AiPersonaMode = 'history'
): AiChatMessage {
  return {
    id: 'welcome',
    sender: 'assistant',
    persona,
    text: AI_ASSISTANT_COPY[language].modes[persona].welcome,
  };
}

export async function fetchAiStatus(): Promise<AiStatusResponse> {
  try {
    const res = await fetch('/api/ai/status');
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return { configured: false, mode: 'demo', model: 'gemini-4-hydrogen' };
    }
    return (await res.json()) as AiStatusResponse;
  } catch {
    return { configured: false, mode: 'demo', model: 'gemini-4-hydrogen' };
  }
}

function clientStaticDemoFallback(
  message: string,
  uiLang: Language,
  persona: AiPersonaMode
): AiChatResponse {
  if (persona === 'universal') {
    const reply =
      uiLang === 'RU'
        ? 'Демо-режим Universal AI работает локально (сервер недоступен или Gemini API не настроен). Подключите сервер и GEMINI_API_KEY для полноценных ответов.'
        : uiLang === 'EN'
          ? 'Universal AI is running in offline Demo Mode because the backend endpoint is unavailable. Start the backend server or configure GEMINI_API_KEY for full answers.'
          : 'Universal AI учурда оффлайн Демо-режимде иштеп жатат. Толук жооптор үчүн серверди иштетип, GEMINI_API_KEY туташтырыңыз.';
    return {
      mode: 'demo',
      persona: 'universal',
      reply,
      sources: [],
      links: [],
    };
  }

  const lower = message.toLowerCase();
  const matchedPlace = knowledgeIndex.places.find(
    (p) =>
      lower.includes(p.name.toLowerCase()) ||
      lower.includes(p.slug.toLowerCase())
  );
  if (matchedPlace) {
    return {
      mode: 'demo',
      persona: 'history',
      reply: `${matchedPlace.name} (${matchedPlace.location}, ${matchedPlace.period}) — ${matchedPlace.shortDescription}`,
      sources: [`History KG: ${matchedPlace.name}`],
      links: [
        {
          type: 'place',
          id: matchedPlace.slug,
          label: matchedPlace.name,
          subtitle: matchedPlace.region,
        },
      ],
    };
  }

  const matchedWriter = knowledgeIndex.writers.find((w) =>
    lower.includes(w.name.toLowerCase().split(' ')[0])
  );
  if (matchedWriter) {
    return {
      mode: 'demo',
      persona: 'history',
      reply: `${matchedWriter.name} (${matchedWriter.displayRange}) — ${matchedWriter.roleTitle}. ${matchedWriter.shortIntro}`,
      sources: matchedWriter.sources.slice(0, 2),
      links: [
        {
          type: 'writer',
          id: matchedWriter.id,
          label: matchedWriter.name,
          subtitle: matchedWriter.displayRange,
        },
      ],
    };
  }

  const matchedFigure = knowledgeIndex.figures.find((f) =>
    lower.includes(f.name.toLowerCase().split(' ')[0])
  );
  if (matchedFigure) {
    return {
      mode: 'demo',
      persona: 'history',
      reply: `${matchedFigure.name} (${matchedFigure.period}) — ${matchedFigure.shortIntro}`,
      epistemicNote: matchedFigure.epicVsHistoryNote || undefined,
      sources: matchedFigure.sources.slice(0, 2),
      links: [
        {
          type: 'figure',
          id: matchedFigure.id,
          label: matchedFigure.name,
          subtitle: matchedFigure.period,
        },
      ],
    };
  }

  const fallbackReply =
    uiLang === 'RU'
      ? 'Запрошенный профиль не найден в локальной базе History KG. Вы можете открыть доступные разделы ниже.'
      : uiLang === 'EN'
        ? 'That specific profile is not currently available in the local History KG catalog. Browse available profiles below.'
        : 'Суралган профиль учурда History KG каталогунда табылган жок. Бар бөлүмдөрдү төмөндөн көрө аласыз.';

  return {
    mode: 'demo',
    persona: 'history',
    reply: fallbackReply,
    sources: ['History KG локалдык энциклопедиясы'],
    links: [
      {
        type: 'place',
        id: 'burana',
        label: 'Бурана мунарасы',
        subtitle: 'Чүй облусу',
      },
      {
        type: 'figure',
        id: 'manas-baatyr',
        label: 'Манас баатыр',
        subtitle: 'Эпикалык салт',
      },
      {
        type: 'writer',
        id: 'chyngyz-aitmatov',
        label: 'Чыңгыз Айтматов',
        subtitle: '1928–2008',
      },
    ],
  };
}

export async function sendAiChatMessage(params: {
  message: string;
  history: AiChatMessage[];
  uiLanguage: Language;
  persona: AiPersonaMode;
}): Promise<AiChatResponse> {
  const payload = {
    message: params.message,
    uiLanguage: params.uiLanguage,
    persona: params.persona,
    history: params.history
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .slice(-8)
      .map((m) => ({
        role: m.sender,
        text: m.text,
      })),
  };

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 30000);

  let res: Response;
  try {
    res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (err: unknown) {
    window.clearTimeout(timeoutId);
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error(AI_ASSISTANT_COPY[params.uiLanguage].networkErrorText);
    }
    return clientStaticDemoFallback(
      params.message,
      params.uiLanguage,
      params.persona
    );
  }
  window.clearTimeout(timeoutId);

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return clientStaticDemoFallback(
      params.message,
      params.uiLanguage,
      params.persona
    );
  }

  const data = (await res.json()) as Partial<AiChatResponse> & { error?: string };

  if (!res.ok) {
    throw new Error(
      data.error ||
        AI_ASSISTANT_COPY[params.uiLanguage].networkErrorText
    );
  }

  return {
    mode: data.mode === 'live' ? 'live' : 'demo',
    persona: data.persona === 'universal' ? 'universal' : 'history',
    detectedLanguage: data.detectedLanguage,
    reply: data.reply || '',
    epistemicNote: data.epistemicNote || undefined,
    sources: Array.isArray(data.sources) ? data.sources : [],
    links: Array.isArray(data.links) ? data.links : [],
  };
}
