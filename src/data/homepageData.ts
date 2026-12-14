export type Language = 'KG' | 'RU' | 'EN';

export type NavSectionId =
  | 'home'
  | 'monuments'
  | 'heroes'
  | 'writers'
  | 'map'
  | 'timemachine';

export type FeatureCardId = NavSectionId | 'gallery360' | 'challenge';

export interface SearchableItem {
  id: string;
  placeSlug?: string;
  figureId?: string;
  writerId?: string;
  category: NavSectionId;
  title: Record<Language, string>;
  locationOrRole: Record<Language, string>;
  summary: Record<Language, string>;
  era: string;
  image: string;
}

export interface CategoryCardItem {
  id: FeatureCardId;
  eyebrow: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  cta: Record<Language, string>;
  image: string;
  imageClassName?: string;
}

export interface PopularPlaceItem {
  id: string;
  title: Record<Language, string>;
  location: Record<Language, string>;
  era: string;
  description: Record<Language, string>;
  image: string;
  imageClassName?: string;
}

export const IMAGES = {
  royalHero: '/photos/heritage/kyrgyz_royal_hero.jpg',
  virtualMuseum: '/photos/heritage/virtual_museum_artifacts.jpg',
  historyChallenge: '/photos/heritage/history_challenge_emblem.jpg',
  heroBurana: '/photos/places/burana_tower_angle.jpg',
  warriorHorse: '/photos/figures/kurmanjan_datka_horse_1906.jpg',
  booksQuill: '/photos/manuscripts/diwan_lughat_al_turk.jpg',
  geoMap: '/photos/places/tian_shan_karakol.jpg',
  tashTor: '/photos/places/saimaluu_tash_petroglyph.jpg',
  alaArcha: '/photos/places/ala_archa_river.jpg',
  tashRabat: '/photos/places/tash_rabat_mountains.jpg',
  uzgen: '/photos/places/uzgen_minaret.jpg',
  sulaymanToo: '/photos/places/sulayman_too_mountain.jpg',
  shahFazil: '/photos/places/shah_fazil_mausoleum_archival_1.jpg',
  manasOrdo: '/photos/places/manas_ordo_kumbez.jpg',
} as const;

export const UI_COPY: Record<
  Language,
  {
    brandName: string;
    brandTagline: string;
    nav: Record<NavSectionId, string>;
    login: string;
    heroBadge: string;
    heroTitleLine1: string;
    heroTitleLine2: string;
    heroSubtitle: string;
    heroExploreCta: string;
    heroTimeMachineCta: string;
    featuresEyebrow: string;
    featuresTitle: string;
    searchPlaceholder: string;
    searchNoResults: string;
    searchResultsLabel: string;
    popularTitle: string;
    viewAll: string;
    tourTitle: string;
    tourCaption: string;
    tourStageTitle: string;
    tourStageBody: string;
    aiTitle: string;
    aiStatus: string;
    aiWelcome: string;
    aiInputPlaceholder: string;
    aiQuickTopics: string[];
    footerTagline: string;
    footerLinks: {
      about: string;
      contact: string;
      privacy: string;
    };
    copyright: string;
    stageNoticePrefix: string;
    close: string;
    loginModalTitle: string;
    loginModalSubtitle: string;
    loginEmailLabel: string;
    loginPasswordLabel: string;
    loginSubmit: string;
  }
> = {
  KG: {
    brandName: 'History KG',
    brandTagline: 'Кыргызстан · Тарыхый мурас',
    nav: {
      home: 'Башкы бет',
      timemachine: 'Убакыт машинасы',
      map: 'Карталар',
      heroes: 'Баатырлар',
      monuments: 'Эстеликтер',
      writers: 'Жазуучулар',
    },
    login: 'Кирүү',
    heroBadge: 'Улуттук санариптик музей · 11 тарыхый доор',
    heroTitleLine1: 'Кыргызстандын',
    heroTitleLine2: 'тарыхый мурасы',
    heroSubtitle:
      'Ала-Тоонун түбөлүк тарыхы, улуу баатырлар, байыркы шаарлар жана кыргыз маданиятынын алтын казынасы бир санариптик музейде.',
    heroExploreCta: 'Музейди изилдөө',
    heroTimeMachineCta: 'Убакыт машинасы',
    featuresEyebrow: 'Негизги бөлүмдөр',
    featuresTitle: 'Тарыхый изилдөө багыттары',
    searchPlaceholder: 'Издеп көрүңүз... (мисалы: Бурана мунарасы)',
    searchNoResults: 'Сурооңуз боюнча жыйынтык табылган жок.',
    searchResultsLabel: 'Табылган натыйжалар',
    popularTitle: 'Популярдуу объекттер',
    viewAll: 'Баарын көрүү',
    tourTitle: '360° КӨРҮҮ',
    tourCaption: 'Тарыхый жайлардын 360° виртуалдык туру',
    tourStageTitle: '360° Виртуалдык саякат',
    tourStageBody: 'Кыргызстандын тарыхый эстеликтери боюнча интерактивдүү 360° панорамалык саякат.',
    aiTitle: 'ИИ жардамчы',
    aiStatus: 'Онлайн',
    aiWelcome:
      'Салам! Мен Кыргызстан тарыхы боюнча суроолоруңузга жооп берем. Кайсы объект же тема боюнча билгиңиз келет?',
    aiInputPlaceholder: 'Сурооңузду жазыңыз...',
    aiQuickTopics: ['Бурана мунарасы', 'Баатырлар', 'Тарыхый окуялар', 'Башка суроо'],
    footerTagline: 'Тарыхты билүү — келечекти куруу',
    footerLinks: {
      about: 'Жөнүндө',
      contact: 'Байланыш',
      privacy: 'Купуялык саясаты',
    },
    copyright: '© 2026 History KG. Бардык укуктар корголгон.',
    stageNoticePrefix: 'Бул бөлүм кийинки баскычта толук иштелип чыгат',
    close: 'Жабуу',
    loginModalTitle: 'Порталга кирүү',
    loginModalSubtitle: 'Жеке коллекцияларга жана тарыхый архивге жетки алыңыз.',
    loginEmailLabel: 'Электрондук почта',
    loginPasswordLabel: 'Сырсөз',
    loginSubmit: 'Кирүү',
  },
  RU: {
    brandName: 'History KG',
    brandTagline: 'Кыргызстан · Наследие веков',
    nav: {
      home: 'Главная',
      timemachine: 'Машина времени',
      map: 'Карты',
      heroes: 'Батыры',
      monuments: 'Памятники',
      writers: 'Писатели',
    },
    login: 'Войти',
    heroBadge: 'Цифровой музей наследия · 11 исторических эпох',
    heroTitleLine1: 'Историческое наследие',
    heroTitleLine2: 'Кыргызстана',
    heroSubtitle:
      'Величественная история Ала-Тоо, великие батыры, древние городища Шёлкового пути и культурная сокровищница кыргызского народа.',
    heroExploreCta: 'Исследовать музей',
    heroTimeMachineCta: 'Машина времени',
    featuresEyebrow: 'Основные разделы',
    featuresTitle: 'Направления исторического портала',
    searchPlaceholder: 'Попробуйте найти... (например: Башня Бурана)',
    searchNoResults: 'По вашему запросу ничего не найдено.',
    searchResultsLabel: 'Результаты поиска',
    popularTitle: 'Популярные объекты',
    viewAll: 'Смотреть все',
    tourTitle: '360° Обзор',
    tourCaption: 'Виртуальные 360° туры по памятникам',
    tourStageTitle: '360° Виртуальный тур',
    tourStageBody: 'Интерактивный 360° обзор ключевых исторических памятников Кыргызстана.',
    aiTitle: 'ИИ помощник',
    aiStatus: 'Онлайн',
    aiWelcome:
      'Привет! Я отвечу на ваши вопросы по истории Кыргызстана. О каком памятнике или событии вы хотите узнать?',
    aiInputPlaceholder: 'Напишите ваш вопрос...',
    aiQuickTopics: ['Башня Бурана', 'Батыры', 'Исторические события', 'Другой вопрос'],
    footerTagline: 'Знать историю — строить будущее',
    footerLinks: {
      about: 'О проекте',
      contact: 'Контакты',
      privacy: 'Политика конфиденциальности',
    },
    copyright: '© 2026 History KG. Все права защищены.',
    stageNoticePrefix: 'Этот раздел будет подробно разработан на следующем этапе',
    close: 'Закрыть',
    loginModalTitle: 'Вход на портал',
    loginModalSubtitle: 'Получите доступ к архиву и сохранённым объектам наследия.',
    loginEmailLabel: 'Электронная почта',
    loginPasswordLabel: 'Пароль',
    loginSubmit: 'Войти',
  },
  EN: {
    brandName: 'History KG',
    brandTagline: 'Kyrgyzstan · Royal Heritage',
    nav: {
      home: 'Home',
      timemachine: 'Time Machine',
      map: 'Maps',
      heroes: 'Heroes',
      monuments: 'Monuments',
      writers: 'Writers',
    },
    login: 'Sign In',
    heroBadge: 'Digital Heritage Museum · 11 Historical Eras',
    heroTitleLine1: 'Historical Heritage',
    heroTitleLine2: 'of Kyrgyzstan',
    heroSubtitle:
      'Journey through the timeless story of the Tian Shan, great Kyrgyz heroes, Silk Road cities, and cultural treasures inside one museum.',
    heroExploreCta: 'Explore Collection',
    heroTimeMachineCta: 'Time Machine',
    featuresEyebrow: 'Curated Sections',
    featuresTitle: 'Explore Kyrgyz History',
    searchPlaceholder: 'Search heritage... (e.g., Burana Tower)',
    searchNoResults: 'No matching historical records found.',
    searchResultsLabel: 'Search results',
    popularTitle: 'Popular Historical Sites',
    viewAll: 'View all',
    tourTitle: '360° View',
    tourCaption: 'Explore monuments in 360° virtual tours',
    tourStageTitle: '360° Virtual Tour',
    tourStageBody: 'Experience interactive 360° virtual tours across Kyrgyzstan’s historic monuments.',
    aiTitle: 'AI Assistant',
    aiStatus: 'Online',
    aiWelcome:
      'Hello! I can answer your questions about the history of Kyrgyzstan. Which landmark or topic would you like to explore?',
    aiInputPlaceholder: 'Type your question...',
    aiQuickTopics: ['Burana Tower', 'National Heroes', 'Historical Events', 'Other question'],
    footerTagline: 'Knowing history — building the future',
    footerLinks: {
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy Policy',
    },
    copyright: '© 2026 History KG. All rights reserved.',
    stageNoticePrefix: 'This dedicated section will be built in the next stage',
    close: 'Close',
    loginModalTitle: 'Portal Sign In',
    loginModalSubtitle: 'Access curated collections and historical archives.',
    loginEmailLabel: 'Email address',
    loginPasswordLabel: 'Password',
    loginSubmit: 'Sign In',
  },
};

export const CATEGORY_CARDS: CategoryCardItem[] = [
  {
    id: 'timemachine',
    eyebrow: {
      KG: '11 ДООР · ХРОНОЛОГИЯ',
      RU: '11 ЭПОХ · ХРОНОЛОГИЯ',
      EN: '11 ERAS · TIMELINE',
    },
    title: {
      KG: 'Убакыт машинасы',
      RU: 'Машина времени',
      EN: 'Time Machine',
    },
    description: {
      KG: 'Байыркы сактардан эгемендикке чейинки тарыхый доорлор, карталар жана окуялар',
      RU: 'Путешествие сквозь 11 исторических эпох: от саков и тюрков до наших дней',
      EN: 'Journey across 11 interactive historical periods, borders, and chronicles',
    },
    cta: {
      KG: 'Доорлорго өтүү',
      RU: 'Открыть эпохи',
      EN: 'Enter Timeline',
    },
    image: IMAGES.manasOrdo,
    imageClassName: 'object-center',
  },
  {
    id: 'map',
    eyebrow: {
      KG: 'ГЕОГРАФИЯ · КАРТАЛАР',
      RU: 'ГЕОГРАФИЯ · КАРТЫ',
      EN: 'CARTOGRAPHY · ATLAS',
    },
    title: {
      KG: 'Тарыхый карталар',
      RU: 'Исторические карты',
      EN: 'Historical Maps',
    },
    description: {
      KG: 'Кыргызстандын 7 облусундагы эстеликтерди интерактивдүү картадан изилдеңиз',
      RU: 'Интерактивная карта древних городищ, памятников и исторических центров',
      EN: 'Explore monuments, ancient cities, and heritage zones on an interactive map',
    },
    cta: {
      KG: 'Картаны ачуу',
      RU: 'Открыть карту',
      EN: 'Open Map',
    },
    image: IMAGES.geoMap,
    imageClassName: 'object-center',
  },
  {
    id: 'heroes',
    eyebrow: {
      KG: 'ТАРЫХЫЙ ИНСАНДАР',
      RU: 'ЛИЧНОСТИ И БАТЫРЫ',
      EN: 'HEROES & LEADERS',
    },
    title: {
      KG: 'Баатырлар жана инсандар',
      RU: 'Батыры и исторические личности',
      EN: 'Heroes & Historical Figures',
    },
    description: {
      KG: 'Манас, Барсбек каган, Курманжан Датка жана мамлекет негиздөөчүлөрдүн өмүр баяны',
      RU: 'Биографии легендарных батыров, ханов, дипломатов и хранителей государственности',
      EN: 'Biographies of legendary heroes, khagans, statespeople, and cultural icons',
    },
    cta: {
      KG: 'Өмүр баяндар',
      RU: 'Смотреть портреты',
      EN: 'View Profiles',
    },
    image: IMAGES.warriorHorse,
    imageClassName: 'object-[50%_20%]',
  },
  {
    id: 'monuments',
    eyebrow: {
      KG: 'ЭКСПОНАТТАР · ЭСТЕЛИКТЕР',
      RU: 'ЭКСПОНАТЫ · ПАМЯТНИКИ',
      EN: 'ARTIFACTS & SITES',
    },
    title: {
      KG: 'Виртуалдык музей',
      RU: 'Виртуальный музей',
      EN: 'Virtual Museum',
    },
    description: {
      KG: 'Тарыхый эстеликтер, байыркы мунаралар, кол жазмалар жана маданий экспонаттар',
      RU: 'Исторические памятники, древние минареты, петроглифы и музейная коллекция',
      EN: 'Explore archaeological landmarks, sacred sites, and curated heritage collections',
    },
    cta: {
      KG: 'Музейге кирүү',
      RU: 'Войти в музей',
      EN: 'Enter Museum',
    },
    image: IMAGES.virtualMuseum,
    imageClassName: 'object-center',
  },
  {
    id: 'gallery360',
    eyebrow: {
      KG: 'ПАНОРАМА · АРХИВ',
      RU: 'ПАНОРАМА · АРХИВ',
      EN: 'PANORAMAS · ARCHIVE',
    },
    title: {
      KG: 'Галерея жана 360° турлар',
      RU: 'Галерея и 360° туры',
      EN: 'Gallery & 360° Tours',
    },
    description: {
      KG: 'Бурана, Таш-Рабат, Сулайман-Тоо сүрөттөрү жана толук 360° панорамалык саякат',
      RU: 'Фотогалерея Бураны, Таш-Рабата, Сулайман-Тоо и интерактивные 360° панорамы',
      EN: 'Curated heritage photography gallery and interactive 360° virtual tours',
    },
    cta: {
      KG: 'Галереяны көрүү',
      RU: 'Открыть галерею',
      EN: 'Launch Gallery',
    },
    image: IMAGES.heroBurana,
    imageClassName: 'object-center',
  },
  {
    id: 'challenge',
    eyebrow: {
      KG: 'ТАРЫХЫЙ ВИКТОРИНА',
      RU: 'ИСТОРИЧЕСКАЯ ВИКТОРИНА',
      EN: 'KNOWLEDGE QUIZ',
    },
    title: {
      KG: 'Тарыхый сыноо',
      RU: 'Исторический вызов',
      EN: 'History Challenge',
    },
    description: {
      KG: 'Кыргызстандын тарыхый даталары, инсандары жана эстеликтери боюнча билимиңизди сынаңыз',
      RU: 'Проверьте свои знания о великих датах, эпохах и памятниках Кыргызстана',
      EN: 'Test your knowledge of Kyrgyz eras, heroes, writers, and iconic monuments',
    },
    cta: {
      KG: 'Сыноону баштоо',
      RU: 'Начать тест',
      EN: 'Start Challenge',
    },
    image: IMAGES.historyChallenge,
    imageClassName: 'object-center',
  },
];

export const POPULAR_PLACES: PopularPlaceItem[] = [
  {
    id: 'burana',
    title: {
      KG: 'Бурана мунарасы',
      RU: 'Башня Бурана',
      EN: 'Burana Tower',
    },
    location: {
      KG: 'Чүй облусу',
      RU: 'Чуйская область',
      EN: 'Chuy Region',
    },
    era: 'X–XI кылым · Караханид доору',
    description: {
      KG: 'Токмок шаарына жакын жайгашкан байыркы Баласагын шаарынын мунарасы. Улуу Жибек Жолунун маанилүү маданий борбору болгон.',
      RU: 'Древний минарет городища Баласагун близ Токмока, один из ключевых памятников эпохи Караханидов на Великом Шёлковом пути.',
      EN: 'An 11th-century minaret marking the ancient Silk Road capital of Balasagun near Tokmok in the Chuy Valley.',
    },
    image: IMAGES.heroBurana,
    imageClassName: 'object-center',
  },
  {
    id: 'tash-tor',
    title: {
      KG: 'Таш-Төр коргону',
      RU: 'Крепость Таш-Тёр',
      EN: 'Tash-Tor Sanctuary',
    },
    location: {
      KG: 'Талас облусу',
      RU: 'Таласская область',
      EN: 'Talas Region',
    },
    era: 'Б.з.ч. II–I миң жылдык',
    description: {
      KG: 'Талас өрөөнүндөгү байыркы аска таш бетине чегилген сүрөттөр жана тарыхый коргон жайы.',
      RU: 'Древние наскальные петроглифы и историческое укрепление в высокогорьях Таласской долины.',
      EN: 'Ancient Bronze Age petroglyph boulders and historic stone sanctuary nestled in the Talas mountain valley.',
    },
    image: IMAGES.tashTor,
    imageClassName: 'object-center',
  },
  {
    id: 'ala-archa',
    title: {
      KG: 'Ала-Арча өрөөнү',
      RU: 'Ущелье Ала-Арча',
      EN: 'Ala-Archa Gorge',
    },
    location: {
      KG: 'Чүй облусу',
      RU: 'Чуйская область',
      EN: 'Chuy Region',
    },
    era: 'Табигый-тарыхый корук',
    description: {
      KG: 'Кыргыз Ала-Тоосунун кооз капчыгайы, арча токойлору, мөңгүлөрү жана байыркы көчмөн конуштары менен белгилүү.',
      RU: 'Живописное высокогорное ущелье Кыргызского хребта, известное арчовыми лесами и древними тропами кочевников.',
      EN: 'A dramatic alpine gorge in the Kyrgyz Ala-Too range famed for spruce forests, glacial peaks, and historic nomadic trails.',
    },
    image: IMAGES.alaArcha,
    imageClassName: 'object-center',
  },
];

export const SEARCHABLE_RECORDS: SearchableItem[] = [
  ...POPULAR_PLACES.map((p) => ({
    id: p.id,
    placeSlug: p.id === 'burana' ? 'burana' : undefined,
    category: 'monuments' as NavSectionId,
    title: p.title,
    locationOrRole: p.location,
    summary: p.description,
    era: p.era,
    image: p.image,
  })),
  {
    id: 'tash-rabat',
    placeSlug: 'tash-rabat',
    category: 'monuments',
    title: {
      KG: 'Таш-Рабат',
      RU: 'Таш-Рабат',
      EN: 'Tash Rabat',
    },
    locationOrRole: {
      KG: 'Нарын облусу',
      RU: 'Нарынская область',
      EN: 'Naryn Region',
    },
    summary: {
      KG: 'Тянь-Шань тоолорунун жүрөгүндө жайгашкан орто кылымдагы таш кербен сарай.',
      RU: 'Средневековый каменный караван-сарай в высокогорье Тянь-Шаня.',
      EN: '15th-century stone Silk Road caravanserai in the Naryn mountains.',
    },
    era: 'XV кылым',
    image: IMAGES.tashRabat,
  },
  {
    id: 'uzgen',
    placeSlug: 'uzgen',
    category: 'monuments',
    title: {
      KG: 'Өзгөн тарыхый комплекси',
      RU: 'Узгенский исторический комплекс',
      EN: 'Uzgen Historical Complex',
    },
    locationOrRole: {
      KG: 'Ош облусу',
      RU: 'Ошская область',
      EN: 'Osh Region',
    },
    summary: {
      KG: 'Караханиддер доорундагы мунара жана терракота оймо-чиймелүү үч күмбөз.',
      RU: 'Минарет и три мавзолея эпохи Караханидов с резной терракотой.',
      EN: '11th–12th century Karakhanid minaret and three terracotta mausoleums.',
    },
    era: 'XI–XII кылымдар',
    image: IMAGES.uzgen,
  },
  {
    id: 'sulayman-too',
    placeSlug: 'sulayman-too',
    category: 'monuments',
    title: {
      KG: 'Сулайман-Тоо',
      RU: 'Сулайман-Тоо',
      EN: 'Sulayman-Too',
    },
    locationOrRole: {
      KG: 'Ош облусу · Ош шаары',
      RU: 'Ошская область · г. Ош',
      EN: 'Osh Region · Osh City',
    },
    summary: {
      KG: 'ЮНЕСКОнун Бүткүл дүйнөлүк мурастар тизмесине кирген ыйык тоо.',
      RU: 'Священная гора в Оше, объект Всемирного наследия ЮНЕСКО.',
      EN: 'Sacred five-peaked limestone mountain and UNESCO World Heritage Site.',
    },
    era: 'ЮНЕСКО (2009-ж.)',
    image: IMAGES.sulaymanToo,
  },
  {
    id: 'shah-fazil',
    placeSlug: 'shah-fazil',
    category: 'monuments',
    title: {
      KG: 'Шах-Фазил күмбөзү',
      RU: 'Мавзолей Шах-Фазил',
      EN: 'Shah-Fazil Mausoleum',
    },
    locationOrRole: {
      KG: 'Жалал-Абад облусу',
      RU: 'Джалал-Абадская область',
      EN: 'Jalal-Abad Region',
    },
    summary: {
      KG: 'Сафед-Булан комплексиндеги XI кылымга таандык Караханид күмбөзү.',
      RU: 'Памятник эпохи Караханидов XI века в комплексе Сафед-Булан.',
      EN: '11th-century Karakhanid mausoleum noted for carved ganch interiors.',
    },
    era: 'XI кылым',
    image: IMAGES.shahFazil,
  },
  {
    id: 'manas-ordo',
    placeSlug: 'manas-ordo',
    category: 'monuments',
    title: {
      KG: 'Манас Ордо',
      RU: 'Манас Ордо',
      EN: 'Manas Ordo',
    },
    locationOrRole: {
      KG: 'Талас облусу',
      RU: 'Таласская область',
      EN: 'Talas Region',
    },
    summary: {
      KG: 'Улуу «Манас» эпосуна арналган улуттук комплекс жана XIV кылымдагы Манастын күмбөзү.',
      RU: 'Национальный комплекс и мавзолей Манаса XIV века в Таласе.',
      EN: 'National cultural complex and 14th-century Kumbez of Manas in Talas.',
    },
    era: 'XIV кылым (1334-ж.)',
    image: IMAGES.manasOrdo,
  },
  {
    id: 'saimaluu-tash',
    placeSlug: 'saimaluu-tash',
    category: 'monuments',
    title: {
      KG: 'Саймалуу-Таш',
      RU: 'Саймалуу-Таш',
      EN: 'Saimaluu-Tash Petroglyphs',
    },
    locationOrRole: {
      KG: 'Жалал-Абад облусу · Тогуз-Торо',
      RU: 'Джалал-Абадская область · Тогуз-Торо',
      EN: 'Jalal-Abad Region · Toguz-Toro',
    },
    summary: {
      KG: 'Фергана тоосунун 3000 м бийиктигиндеги 90 миңден ашуун байыркы аска сүрөттөр галереясы.',
      RU: 'Высокогорная галерея из более чем 90 000 древних петроглифов эпохи бронзы и саков.',
      EN: 'High-altitude Bronze and Iron Age sanctuary with over 90,000 basalt rock carvings.',
    },
    era: 'Б.з.ч. III–I миң ж.',
    image: IMAGES.tashTor,
  },
  {
    id: 'kurmanjan-datka',
    figureId: 'kurmanjan-datka',
    category: 'heroes',
    title: {
      KG: 'Курманжан Датка',
      RU: 'Курманжан Датка',
      EN: 'Kurmanjan Datka',
    },
    locationOrRole: {
      KG: 'Алай ханышасы · Тарыхый инсан',
      RU: 'Алайская царица · Историческая личность',
      EN: 'Queen of Alay · Stateswoman',
    },
    summary: {
      KG: 'XIX кылымдагы кыргыз элинин көрүнүктүү мамлекеттик ишмери, дипломат жана тынчтыктын символу.',
      RU: 'Выдающийся государственный деятель и дипломат XIX века, символ мудрости и единства кыргызского народа.',
      EN: 'Distinguished 19th-century Kyrgyz stateswoman and diplomat revered as the Queen of Alay.',
    },
    era: '1811–1907',
    image: IMAGES.warriorHorse,
  },
  {
    id: 'chyngyz-aitmatov',
    writerId: 'chyngyz-aitmatov',
    category: 'writers',
    title: {
      KG: 'Чыңгыз Айтматов',
      RU: 'Чингиз Айтматов',
      EN: 'Chyngyz Aitmatov',
    },
    locationOrRole: {
      KG: 'Улуу жазуучу · Талас облусу',
      RU: 'Великий писатель · Таласская область',
      EN: 'World-renowned Author · Talas',
    },
    summary: {
      KG: '«Жамийла», «Ак кеме», «Кылым карытар бир күн» чыгармалары аркылуу кыргыз адабиятын дүйнөгө тааныткан улуу жазуучу.',
      RU: 'Классик мировой литературы, прославивший кыргызскую культуру произведениями «Джамиля» и «Белый пароход».',
      EN: 'Celebrated Kyrgyz author whose novels brought Central Asian heritage to global literature.',
    },
    era: '1928–2008',
    image: '/photos/writers/chyngyz_aitmatov_2007.jpg',
  },
];

export function getAiReply(topic: string, lang: Language): string {
  const normalized = topic.toLowerCase();

  if (normalized.includes('бурана') || normalized.includes('burana')) {
    if (lang === 'RU') {
      return 'Башня Бурана — памятник X–XI веков эпохи Караханидов, расположенный в Чуйской долине. Она являлась главным минаретом древнего города Баласагун на Великом Шёлковом пути.';
    }
    if (lang === 'EN') {
      return 'Burana Tower dates back to the 10th–11th century Karakhanid era in the Chuy Valley. It once stood at the heart of the ancient Silk Road city of Balasagun.';
    }
    return 'Бурана мунарасы — X–XI кылымдардагы Караханид дооруна таандык тарыхый эстелик. Ал Чүй өрөөнүндөгү байыркы Баласагын шаарынын борбордук мунарасы болгон.';
  }

  if (normalized.includes('баатыр') || normalized.includes('батыр') || normalized.includes('hero')) {
    if (lang === 'RU') {
      return 'Среди великих батыров и исторических личностей Кыргызстана — Манас, Барсбек каган, Ормон хан, Тайлак батыр и Курманжан Датка, оставившие глубокий след в истории государственности.';
    }
    if (lang === 'EN') {
      return 'Kyrgyz history honors legendary figures such as Manas, Barsbek Kagan, Ormon Khan, Tailak Baatyr, and Kurmanjan Datka for defending unity and sovereignty.';
    }
    return 'Кыргыз тарыхында Манас баатыр, Барсбек каган, Тайлак баатыр, Шабдан баатыр жана Курманжан Датка сыяктуу улуу инсандар элдин биримдигин жана жерин коргошкон.';
  }

  if (normalized.includes('окуя') || normalized.includes('событ') || normalized.includes('event')) {
    if (lang === 'RU') {
      return 'Ключевые вехи истории: эпоха Кыргызского великодержавия (IX–X вв.), расцвет культуры Караханидов, Великий Шёлковый путь и обретение независимости в 1991 году.';
    }
    if (lang === 'EN') {
      return 'Major historical milestones include the Kyrgyz Khaganate era (9th–10th centuries), the Karakhanid cultural renaissance along the Silk Road, and modern independence in 1991.';
    }
    return 'Маанилүү тарыхый окуяларга IX–X кылымдардагы Улуу Кыргыз дөөлөтү, Караханиддер доору, Улуу Жибек Жолунун өнүгүшү жана 1991-жылдагы Эгемендик кирет.';
  }

  if (lang === 'RU') {
    return 'Вы можете спросить о башне Бурана, ущелье Ала-Арча, Таш-Рабате, кыргызских писателях (Чингиз Айтматов) или великих батырах!';
  }
  if (lang === 'EN') {
    return 'Feel free to ask about Burana Tower, Ala-Archa Gorge, Talas petroglyphs, literary legends like Chyngyz Aitmatov, or Kyrgyz national heroes!';
  }
  return 'Сиз Бурана мунарасы, Таш-Төр коргону, Ала-Арча өрөөнү, улуу жазуучулар же кыргыз баатырлары жөнүндө сурай аласыз!';
}
