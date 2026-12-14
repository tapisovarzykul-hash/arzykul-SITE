/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {
  Suspense,
  lazy,
  useEffect,
  useState,
  useCallback,
  useRef,
} from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoryCards from './components/CategoryCards';
import PopularPlaces from './components/PopularPlaces';
import VirtualTourCard from './components/VirtualTourCard';
import AiAssistantWidget from './components/AiAssistantWidget';
import FloatingAiAssistant from './components/ai/FloatingAiAssistant';
import Footer from './components/Footer';
import PreviewModal, { ModalState } from './components/PreviewModal';
import Gallery360Modal from './components/Gallery360Modal';
import HistoryChallengeModal from './components/HistoryChallengeModal';

const HistoricalPlacesCatalogPage = lazy(
  () => import('./pages/HistoricalPlacesCatalogPage')
);
const HistoricalPlaceDetailPage = lazy(
  () => import('./pages/HistoricalPlaceDetailPage')
);
const HistoricalFiguresCatalogPage = lazy(
  () => import('./pages/HistoricalFiguresCatalogPage')
);
const HistoricalFigureDetailPage = lazy(
  () => import('./pages/HistoricalFigureDetailPage')
);
const WritersCatalogPage = lazy(() => import('./pages/WritersCatalogPage'));
const WriterDetailPage = lazy(() => import('./pages/WriterDetailPage'));
const AdminPanelPage = lazy(() => import('./pages/AdminPanelPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const InteractiveMapPage = lazy(() => import('./pages/InteractiveMapPage'));
const TimeMachinePage = lazy(() => import('./pages/TimeMachinePage'));
import {
  FeatureCardId,
  Language,
  NavSectionId,
  PopularPlaceItem,
  SearchableItem,
  UI_COPY,
} from './data/homepageData';
import { getPlaceBySlug } from './data/placesData';
import { FigureCategory, getFigureById } from './data/figuresData';
import { getWriterById } from './data/writersData';
import { getLocalizedPlace } from './data/translations/placesTranslations';
import { getLocalizedFigure } from './data/translations/figuresTranslations';
import { getLocalizedWriter } from './data/translations/writersTranslations';
import { translateHomepageEraTag } from './data/translations/taxonomyTranslations';
import { useFirebase } from './context/FirebaseContext';
import { useLanguage } from './context/LanguageContext';
import {
  AI_ASSISTANT_COPY,
  createInitialWelcomeMessage,
  fetchAiStatus,
  sendAiChatMessage,
  type AiChatMessage,
  type AiPersonaMode,
  type AiRuntimeMode,
  type PortalLink,
} from './services/aiAssistantService';

type AppRoute =
  | { view: 'home' }
  | { view: 'places' }
  | { view: 'place-detail'; slug: string }
  | { view: 'figures'; initialCategory?: FigureCategory | 'Бардыгы' }
  | { view: 'figure-detail'; figureId: string }
  | { view: 'writers' }
  | { view: 'writer-detail'; writerId: string }
  | { view: 'map' }
  | { view: 'time-machine'; eraId?: string }
  | { view: 'login' }
  | { view: 'register' }
  | { view: 'profile' }
  | { view: 'admin' };

function getNavForRoute(route: AppRoute): NavSectionId {
  if (route.view === 'home') return 'home';
  if (route.view === 'map') return 'map';
  if (route.view === 'time-machine') return 'timemachine';
  if (route.view === 'writers' || route.view === 'writer-detail') {
    return 'writers';
  }
  if (route.view === 'figures') {
    return route.initialCategory === 'Жазуучулар жана ойчулдар'
      ? 'writers'
      : 'heroes';
  }
  if (route.view === 'figure-detail') {
    const fig = getFigureById(route.figureId);
    return fig?.category === 'Жазуучулар жана ойчулдар'
      ? 'writers'
      : 'heroes';
  }
  return 'monuments';
}

function parseHashRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash || hash === '/') {
    return { view: 'home' };
  }
  if (hash === 'admin') {
    return { view: 'admin' };
  }
  if (hash === 'login') {
    return { view: 'login' };
  }
  if (hash === 'register') {
    return { view: 'register' };
  }
  if (hash === 'profile') {
    return { view: 'profile' };
  }
  if (hash === 'map') {
    return { view: 'map' };
  }
  if (hash === 'time-machine') {
    return { view: 'time-machine' };
  }
  if (hash.startsWith('time-machine/')) {
    const eraId = hash.slice('time-machine/'.length).trim();
    return eraId ? { view: 'time-machine', eraId } : { view: 'time-machine' };
  }
  if (hash === 'places') {
    return { view: 'places' };
  }
  if (hash.startsWith('places/')) {
    const slug = hash.slice('places/'.length).trim();
    if (slug) {
      return { view: 'place-detail', slug };
    }
    return { view: 'places' };
  }
  if (hash === 'figures') {
    return { view: 'figures', initialCategory: 'Бардыгы' };
  }
  if (hash === 'figures/writers') {
    return {
      view: 'figures',
      initialCategory: 'Жазуучулар жана ойчулдар',
    };
  }
  if (hash.startsWith('figures/')) {
    const figureId = hash.slice('figures/'.length).trim();
    if (figureId) {
      return { view: 'figure-detail', figureId };
    }
    return { view: 'figures', initialCategory: 'Бардыгы' };
  }
  if (hash === 'writers') {
    return { view: 'writers' };
  }
  if (hash.startsWith('writers/')) {
    const writerId = hash.slice('writers/'.length).trim();
    if (writerId) {
      return { view: 'writer-detail', writerId };
    }
    return { view: 'writers' };
  }
  return { view: 'home' };
}

export default function App() {
  const { places, user } = useFirebase();
  const { language, setLanguage, t } = useLanguage();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [activeNav, setActiveNav] = useState<NavSectionId>(() =>
    getNavForRoute(parseHashRoute())
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [galleryModalState, setGalleryModalState] = useState<{
    open: boolean;
    tab: 'gallery' | '360';
  }>({ open: false, tab: 'gallery' });
  const [challengeOpen, setChallengeOpen] = useState(false);

  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [aiMode, setAiMode] = useState<AiRuntimeMode>('checking');
  const [aiPersona, setAiPersona] = useState<AiPersonaMode>('history');
  const [isAiSending, setIsAiSending] = useState(false);
  const aiInFlightRef = useRef(false);
  const [aiMessages, setAiMessages] = useState<AiChatMessage[]>(() => [
    createInitialWelcomeMessage('KG', 'history'),
  ]);

  const copy = UI_COPY[language];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const scrollToTop = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed);
      setActiveNav(getNavForRoute(parsed));
      scrollToTop();
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToTop]);

  useEffect(() => {
    let active = true;
    fetchAiStatus().then((status) => {
      if (active) {
        setAiMode(status.mode);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setAiMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [createInitialWelcomeMessage(language, aiPersona)];
      }
      return prev;
    });
  }, [language, aiPersona]);

  const navigateTo = useCallback(
    (nextRoute: AppRoute) => {
      let targetHash = '#/';
      if (nextRoute.view === 'places') {
        targetHash = '#/places';
      } else if (nextRoute.view === 'place-detail') {
        targetHash = `#/places/${nextRoute.slug}`;
      } else if (nextRoute.view === 'figures') {
        targetHash =
          nextRoute.initialCategory === 'Жазуучулар жана ойчулдар'
            ? '#/figures/writers'
            : '#/figures';
      } else if (nextRoute.view === 'figure-detail') {
        targetHash = `#/figures/${nextRoute.figureId}`;
      } else if (nextRoute.view === 'writers') {
        targetHash = '#/writers';
      } else if (nextRoute.view === 'writer-detail') {
        targetHash = `#/writers/${nextRoute.writerId}`;
      } else if (nextRoute.view === 'map') {
        targetHash = '#/map';
      } else if (nextRoute.view === 'time-machine') {
        targetHash = nextRoute.eraId
          ? `#/time-machine/${nextRoute.eraId}`
          : '#/time-machine';
      } else if (nextRoute.view === 'login') {
        targetHash = '#/login';
      } else if (nextRoute.view === 'register') {
        targetHash = '#/register';
      } else if (nextRoute.view === 'profile') {
        targetHash = '#/profile';
      } else if (nextRoute.view === 'admin') {
        targetHash = '#/admin';
      }

      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      } else {
        setRoute(nextRoute);
        setActiveNav(getNavForRoute(nextRoute));
        scrollToTop();
      }
    },
    [scrollToTop]
  );

  const handleChangeAiPersona = useCallback(
    (nextPersona: AiPersonaMode) => {
      if (nextPersona === aiPersona) return;
      setAiPersona(nextPersona);
      setAiMessages((prev) => {
        if (prev.length === 1 && prev[0].id === 'welcome') {
          return [createInitialWelcomeMessage(language, nextPersona)];
        }
        const last = prev[prev.length - 1];
        if (
          last &&
          last.sender === 'assistant' &&
          last.id.startsWith('mode-switch-') &&
          last.persona === nextPersona
        ) {
          return prev;
        }
        return [
          ...prev,
          {
            id: `mode-switch-${Date.now()}`,
            sender: 'assistant',
            persona: nextPersona,
            text: AI_ASSISTANT_COPY[language].modes[nextPersona].welcome,
          },
        ];
      });
    },
    [aiPersona, language]
  );

  const handleSendAiMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isAiSending || aiInFlightRef.current) return;

      aiInFlightRef.current = true;
      const activePersona = aiPersona;
      const userMsg: AiChatMessage = {
        id: `user-${Date.now()}`,
        sender: 'user',
        persona: activePersona,
        text,
      };

      const nextHistory = [...aiMessages, userMsg];
      setAiMessages(nextHistory);
      setIsAiSending(true);

      try {
        const result = await sendAiChatMessage({
          message: text,
          history: aiMessages,
          uiLanguage: language,
          persona: activePersona,
        });
        setAiMode(result.mode);
        setAiMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now() + 1}`,
            sender: 'assistant',
            persona: result.persona ?? activePersona,
            text: result.reply,
            epistemicNote: result.epistemicNote,
            sources: result.sources,
            links: result.links,
            mode: result.mode,
          },
        ]);
      } catch (err: unknown) {
        const errMessage =
          err instanceof Error
            ? err.message
            : language === 'RU'
              ? 'Ошибка связи с ИИ-помощником.'
              : language === 'EN'
                ? 'Failed to connect to the AI assistant.'
                : 'AI жардамчысы менен байланышууда ката кетти.';
        setAiMessages((prev) => [
          ...prev,
          {
            id: `ai-err-${Date.now() + 1}`,
            sender: 'assistant',
            persona: activePersona,
            text: errMessage,
            isError: true,
          },
        ]);
      } finally {
        aiInFlightRef.current = false;
        setIsAiSending(false);
      }
    },
    [aiMessages, aiPersona, isAiSending, language]
  );

  const handleClearAiChat = useCallback(() => {
    setAiMessages([createInitialWelcomeMessage(language, aiPersona)]);
  }, [language, aiPersona]);

  const handleNavigateAiLink = useCallback(
    (link: PortalLink) => {
      if (link.type === 'place') {
        navigateTo({ view: 'place-detail', slug: link.id });
      } else if (link.type === 'figure') {
        navigateTo({ view: 'figure-detail', figureId: link.id });
      } else if (link.type === 'writer') {
        navigateTo({ view: 'writer-detail', writerId: link.id });
      } else if (link.type === 'map') {
        navigateTo({ view: 'map' });
      }
      if (window.innerWidth < 640) {
        setIsAiDrawerOpen(false);
      }
    },
    [navigateTo]
  );

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectNavOrCategory = (id: FeatureCardId) => {
    if (id === 'home') {
      navigateTo({ view: 'home' });
      return;
    }

    if (id === 'monuments') {
      navigateTo({ view: 'places' });
      return;
    }

    if (id === 'heroes') {
      navigateTo({ view: 'figures', initialCategory: 'Бардыгы' });
      return;
    }

    if (id === 'writers') {
      navigateTo({ view: 'writers' });
      return;
    }

    if (id === 'map') {
      navigateTo({ view: 'map' });
      return;
    }

    if (id === 'timemachine') {
      navigateTo({ view: 'time-machine' });
      return;
    }

    if (id === 'gallery360') {
      setGalleryModalState({ open: true, tab: 'gallery' });
      return;
    }

    if (id === 'challenge') {
      setChallengeOpen(true);
    }
  };

  const handleSelectSearchResult = (item: SearchableItem) => {
    if (item.placeSlug) {
      navigateTo({ view: 'place-detail', slug: item.placeSlug });
      return;
    }

    if (item.writerId) {
      navigateTo({ view: 'writer-detail', writerId: item.writerId });
      return;
    }

    if (item.figureId) {
      navigateTo({ view: 'figure-detail', figureId: item.figureId });
      return;
    }

    setModal({
      type: 'info',
      title: item.title[language],
      subtitle: item.locationOrRole[language],
      badge: translateHomepageEraTag(item.era, language),
      description: item.summary[language],
      image: item.image,
    });
  };

  const handleSelectPlaceFromHome = (place: PopularPlaceItem) => {
    const matched =
      places.find((p) => p.slug === place.id) ?? getPlaceBySlug(place.id);
    if (matched) {
      navigateTo({ view: 'place-detail', slug: matched.slug });
      return;
    }

    setModal({
      type: 'info',
      title: place.title[language],
      subtitle: place.location[language],
      badge: translateHomepageEraTag(place.era, language),
      description: place.description[language],
      image: place.image,
    });
  };

  const handleFooterLink = (linkKey: 'about' | 'contact' | 'privacy') => {
    const titles = {
      about: copy.footerLinks.about,
      contact: copy.footerLinks.contact,
      privacy: copy.footerLinks.privacy,
    };
    const descriptions: Record<Language, Record<'about' | 'contact' | 'privacy', string>> = {
      KG: {
        about:
          '«History KG — Кыргызстандын тарыхый мурасы» порталы өлкөбүздүн маданий, архитектуралык жана руханий баалуулуктарын санарип форматта таанытуу максатында түзүлгөн.',
        contact:
          'Сунуштар жана кызматташуу үчүн: info@kyrgyzheritage.kg · Бишкек ш., Кыргыз Республикасы.',
        privacy:
          'Колдонуучулардын маалыматтары коопсуз сакталат жана үчүнчү тараптарга берилбейт.',
      },
      RU: {
        about:
          'Портал «History KG — Историческое наследие Кыргызстана» создан для сохранения и популяризации культурных, архитектурных и духовных памятников страны.',
        contact:
          'По вопросам сотрудничества и архивных материалов: info@kyrgyzheritage.kg · г. Бишкек.',
        privacy:
          'Персональные данные пользователей надёжно защищены и не передаются третьим лицам.',
      },
      EN: {
        about:
          'The History KG digital heritage museum is dedicated to preserving and showcasing Kyrgyzstan’s architectural, cultural, and literary legacy.',
        contact:
          'For inquiries and archival partnerships: info@kyrgyzheritage.kg · Bishkek, Kyrgyz Republic.',
        privacy:
          'User privacy is respected; no personal data is shared with external third parties.',
      },
    };

    setModal({
      type: 'info',
      title: titles[linkKey],
      subtitle: copy.brandName,
      description: descriptions[language][linkKey],
    });
  };

  const rawPlaceDetail =
    route.view === 'place-detail'
      ? places.find((p) => p.slug === route.slug) ?? getPlaceBySlug(route.slug)
      : undefined;
  const activePlaceDetail = rawPlaceDetail
    ? getLocalizedPlace(rawPlaceDetail, language)
    : undefined;

  const rawFigureDetail =
    route.view === 'figure-detail'
      ? getFigureById(route.figureId)
      : undefined;
  const activeFigureDetail = rawFigureDetail
    ? getLocalizedFigure(rawFigureDetail, language)
    : undefined;

  const rawWriterDetail =
    route.view === 'writer-detail'
      ? getWriterById(route.writerId)
      : undefined;
  const activeWriterDetail = rawWriterDetail
    ? getLocalizedWriter(rawWriterDetail, language)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col kyrgyz-pattern-bg bg-[#F6F1E7] dark:bg-[#151416] text-[#241B19] dark:text-[#E8DDC8] transition-colors duration-200">
      <Navbar
        activeNav={activeNav}
        onSelectNav={handleSelectNavOrCategory}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        language={language}
        onChangeLanguage={setLanguage}
        onOpenLogin={() => {
          if (user) {
            navigateTo({ view: 'profile' });
          } else {
            navigateTo({ view: 'login' });
          }
        }}
        onOpenAdmin={() => navigateTo({ view: 'admin' })}
        onOpenAiAssistant={() => setIsAiDrawerOpen(true)}
        isAdminRoute={route.view === 'admin'}
      />

      <main className="flex-1 flex flex-col">
        {route.view === 'home' && (
          <>
            {/* Hero Section + 6 Ethno Royal Heritage Feature Cards */}
            <HeroSection
              language={language}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectSearchResult={handleSelectSearchResult}
              onExploreFeatures={() => {
                document
                  .getElementById('features-grid')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onOpenTimeMachine={() => navigateTo({ view: 'time-machine' })}
            >
              <CategoryCards
                language={language}
                onSelectCategory={handleSelectNavOrCategory}
              />
            </HeroSection>

            {/* Lower Section: Popular Places (left) + 360° Tour (middle-right) + AI Assistant (bottom-right) */}
            <section className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-12">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-6 items-end">
                {/* Popular Historical Places */}
                <div className="md:col-span-2 xl:col-span-6">
                  <PopularPlaces
                    language={language}
                    onSelectPlace={handleSelectPlaceFromHome}
                    onViewAll={() => navigateTo({ view: 'places' })}
                  />
                </div>

                {/* 360° Virtual Tour */}
                <div className="md:col-span-1 xl:col-span-3">
                  <VirtualTourCard
                    language={language}
                    onOpenTourPreview={() =>
                      setGalleryModalState({ open: true, tab: '360' })
                    }
                  />
                </div>

                {/* Inline AI Assistant Panel */}
                <div className="md:col-span-1 xl:col-span-3">
                  <AiAssistantWidget
                    language={language}
                    messages={aiMessages}
                    aiMode={aiMode}
                    persona={aiPersona}
                    onChangePersona={handleChangeAiPersona}
                    isSending={isAiSending}
                    onSendMessage={handleSendAiMessage}
                    onClearChat={handleClearAiChat}
                    onNavigateLink={handleNavigateAiLink}
                    onExpandFloating={() => setIsAiDrawerOpen(true)}
                  />
                </div>
              </div>
            </section>
          </>
        )}

        {route.view !== 'home' && (
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
                <div
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full border-2 border-[#C5A15B] border-t-transparent animate-spin"
                />
                <p className="text-sm font-medium text-[#645952] dark:text-[#A99F94]">
                  {t.common.loading}
                </p>
              </div>
            }
          >
            {route.view === 'places' && (
              <HistoricalPlacesCatalogPage
                onGoHome={() => navigateTo({ view: 'home' })}
                onSelectPlace={(slug) =>
                  navigateTo({ view: 'place-detail', slug })
                }
              />
            )}

            {route.view === 'place-detail' && activePlaceDetail && (
              <HistoricalPlaceDetailPage
                place={activePlaceDetail}
                onGoHome={() => navigateTo({ view: 'home' })}
                onGoCatalog={() => navigateTo({ view: 'places' })}
                onSelectPlace={(slug) =>
                  navigateTo({ view: 'place-detail', slug })
                }
              />
            )}

            {route.view === 'place-detail' && !activePlaceDetail && (
              <HistoricalPlacesCatalogPage
                onGoHome={() => navigateTo({ view: 'home' })}
                onSelectPlace={(slug) =>
                  navigateTo({ view: 'place-detail', slug })
                }
              />
            )}

            {route.view === 'figures' && (
              <HistoricalFiguresCatalogPage
                initialCategory={route.initialCategory}
                onGoHome={() => navigateTo({ view: 'home' })}
                onSelectFigure={(figureId) =>
                  navigateTo({ view: 'figure-detail', figureId })
                }
              />
            )}

            {route.view === 'figure-detail' && activeFigureDetail && (
              <HistoricalFigureDetailPage
                figure={activeFigureDetail}
                onGoHome={() => navigateTo({ view: 'home' })}
                onGoCatalog={() =>
                  navigateTo({ view: 'figures', initialCategory: 'Бардыгы' })
                }
                onSelectFigure={(figureId) =>
                  navigateTo({ view: 'figure-detail', figureId })
                }
                onSelectPlace={(slug) =>
                  navigateTo({ view: 'place-detail', slug })
                }
                onOpenFullMap={() => navigateTo({ view: 'map' })}
              />
            )}

            {route.view === 'figure-detail' && !activeFigureDetail && (
              <HistoricalFiguresCatalogPage
                initialCategory="Бардыгы"
                onGoHome={() => navigateTo({ view: 'home' })}
                onSelectFigure={(figureId) =>
                  navigateTo({ view: 'figure-detail', figureId })
                }
              />
            )}

            {route.view === 'writers' && (
              <WritersCatalogPage
                onGoHome={() => navigateTo({ view: 'home' })}
                onSelectWriter={(writerId) =>
                  navigateTo({ view: 'writer-detail', writerId })
                }
              />
            )}

            {route.view === 'writer-detail' && activeWriterDetail && (
              <WriterDetailPage
                writer={activeWriterDetail}
                onGoHome={() => navigateTo({ view: 'home' })}
                onGoCatalog={() => navigateTo({ view: 'writers' })}
                onSelectWriter={(writerId) =>
                  navigateTo({ view: 'writer-detail', writerId })
                }
                onSelectPlace={(slug) =>
                  navigateTo({ view: 'place-detail', slug })
                }
                onOpenFullMap={() => navigateTo({ view: 'map' })}
              />
            )}

            {route.view === 'writer-detail' && !activeWriterDetail && (
              <WritersCatalogPage
                onGoHome={() => navigateTo({ view: 'home' })}
                onSelectWriter={(writerId) =>
                  navigateTo({ view: 'writer-detail', writerId })
                }
              />
            )}

            {route.view === 'map' && (
              <InteractiveMapPage
                onGoHome={() => navigateTo({ view: 'home' })}
                onSelectPlace={(slug) =>
                  navigateTo({ view: 'place-detail', slug })
                }
              />
            )}

            {route.view === 'time-machine' && (
              <TimeMachinePage
                selectedEraId={route.eraId}
                onGoHome={() => navigateTo({ view: 'home' })}
                onSelectEra={(eraId) =>
                  navigateTo({ view: 'time-machine', eraId })
                }
                onBackToTimeline={() => navigateTo({ view: 'time-machine' })}
                onSelectPlace={(slug) =>
                  navigateTo({ view: 'place-detail', slug })
                }
                onSelectFigure={(figureId) =>
                  navigateTo({ view: 'figure-detail', figureId })
                }
                onSelectWriter={(writerId) =>
                  navigateTo({ view: 'writer-detail', writerId })
                }
              />
            )}

            {route.view === 'login' && (
              <LoginPage
                onGoHome={() => navigateTo({ view: 'home' })}
                onGoRegister={() => navigateTo({ view: 'register' })}
                onGoProfile={() => navigateTo({ view: 'profile' })}
              />
            )}

            {route.view === 'register' && (
              <RegisterPage
                onGoHome={() => navigateTo({ view: 'home' })}
                onGoLogin={() => navigateTo({ view: 'login' })}
                onGoProfile={() => navigateTo({ view: 'profile' })}
              />
            )}

            {route.view === 'profile' && (
              <ProfilePage
                onGoHome={() => navigateTo({ view: 'home' })}
                onGoAdmin={() => navigateTo({ view: 'admin' })}
                onGoLogin={() => navigateTo({ view: 'login' })}
              />
            )}

            {route.view === 'admin' && (
              <AdminPanelPage onGoHome={() => navigateTo({ view: 'home' })} />
            )}
          </Suspense>
        )}
      </main>

      <Footer language={language} onSelectFooterLink={handleFooterLink} />

      <PreviewModal
        modal={modal}
        language={language}
        onClose={() => setModal({ type: 'none' })}
        onOpenAdmin={() => navigateTo({ view: 'admin' })}
      />

      <Gallery360Modal
        open={galleryModalState.open}
        initialTab={galleryModalState.tab}
        language={language}
        onClose={() => setGalleryModalState((prev) => ({ ...prev, open: false }))}
        onNavigatePlace={(slug) => navigateTo({ view: 'place-detail', slug })}
      />

      <HistoryChallengeModal
        open={challengeOpen}
        language={language}
        onClose={() => setChallengeOpen(false)}
        onNavigateHash={(hash) => {
          window.location.hash = hash;
        }}
      />

      <FloatingAiAssistant
        language={language}
        isOpen={isAiDrawerOpen}
        onOpen={() => setIsAiDrawerOpen(true)}
        onClose={() => setIsAiDrawerOpen(false)}
        messages={aiMessages}
        aiMode={aiMode}
        persona={aiPersona}
        onChangePersona={handleChangeAiPersona}
        isSending={isAiSending}
        onSendMessage={handleSendAiMessage}
        onClearChat={handleClearAiChat}
        onNavigateLink={handleNavigateAiLink}
      />
    </div>
  );
}
