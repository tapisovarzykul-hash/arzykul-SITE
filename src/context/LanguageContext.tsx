import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { Language, UI_COPY } from '../data/homepageData';
import { getHtmlLang } from '../data/translations/taxonomyTranslations';

export type { Language };

export interface GlobalTranslations {
  common: {
    home: string;
    back: string;
    close: string;
    cancel: string;
    save: string;
    delete: string;
    edit: string;
    search: string;
    loading: string;
    all: string;
    viewAll: string;
    learnMore: string;
    tour360: string;
    openMap: string;
    noResults: string;
    clearFilters: string;
    source: string;
    date: string;
    region: string;
    period: string;
    status: string;
    actions: string;
    details: string;
  };
  nav: {
    home: string;
    timemachine: string;
    map: string;
    heroes: string;
    monuments: string;
    writers: string;
    admin: string;
    login: string;
    ai: string;
  };
  places: {
    catalogEyebrow: string;
    catalogTitle: string;
    catalogSubtitle: string;
    searchPlaceholder: string;
    view360Btn: string;
    moreInfoBtn: string;
    unescoTag: string;
    regionAddress: string;
    periodEra: string;
    mainCharacteristics: string;
    coordinates: string;
    backgroundTitle: string;
    periodSignificanceTitle: string;
    culturalSignificanceTitle: string;
    factsTitle: string;
    galleryTitle: string;
    mapLocationTitle: string;
    virtualTourTitle: string;
    otherPlacesTitle: string;
    allPlacesBtn: string;
    upcomingTourNote: string;
  };
  figures: {
    catalogEyebrow: string;
    catalogTitle: string;
    catalogSubtitle: string;
    searchPlaceholder: string;
    filterPeriod: string;
    sortOrder: string;
    sortDefault: string;
    sortAZ: string;
    sortZA: string;
    shownCount: string;
    figuresWord: string;
    allCategories: string;
    epicTraditionBadge: string;
    biographyTab: string;
    timelineTab: string;
    relativesTab: string;
    monumentsTab: string;
    museumsTab: string;
    sourcesTab: string;
    factsTab: string;
    relatedFiguresTab: string;
    viewOnMapBtn: string;
    openProfileBtn: string;
    noMonumentsNote: string;
  };
  writers: {
    catalogEyebrow: string;
    catalogTitle: string;
    catalogSubtitle: string;
    searchPlaceholder: string;
    eraFilter: string;
    sortOrder: string;
    sortDefault: string;
    sortAZ: string;
    sortZA: string;
    shownCount: string;
    writersWord: string;
    worksTitle: string;
    quotesTitle: string;
    biographyTitle: string;
    awardsTitle: string;
    sourcesTitle: string;
  };
  map: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterRegion: string;
    legendTitle: string;
    monumentsFound: string;
    viewDetails: string;
    selectPrompt: string;
  };
  timemachine: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectEraPrompt: string;
    allErasTitle: string;
    overviewTab: string;
    mapTab: string;
    rulersTab: string;
    dailyLifeTab: string;
    eventsTab: string;
    galleryTab: string;
    sourcesTab: string;
    prevEra: string;
    nextEra: string;
    backToTimeline: string;
    enterEra: string;
    timelineHeading: string;
  };
  tour360: {
    view360Title: string;
    streetViewTitle: string;
    headingLabel: string;
    zoomLabel: string;
    zoomIn: string;
    zoomOut: string;
    resetView: string;
    fullscreen: string;
    exitFullscreen: string;
    autoRotate: string;
    pauseRotate: string;
    openInGoogleMaps: string;
    viewpoints: string;
    upcomingMessage: string;
  };
  challenge: {
    title: string;
    subtitle: string;
    question: string;
    score: string;
    next: string;
    finish: string;
    restart: string;
    close: string;
    resultTitle: string;
    highScore: string;
    midScore: string;
    lowScore: string;
  };
  admin: {
    title: string;
    subtitle: string;
    placesTab: string;
    figuresTab: string;
    writersTab: string;
    categoriesTab: string;
    imagesTab: string;
    toursTab: string;
    usersTab: string;
    addNew: string;
    refreshData: string;
    logout: string;
  };
}

export const GLOBAL_TRANSLATIONS: Record<Language, GlobalTranslations> = {
  KG: {
    common: {
      home: 'Башкы бет',
      back: 'Артка кайтуу',
      close: 'Жабуу',
      cancel: 'Жокко чыгаруу',
      save: 'Сактоо',
      delete: 'Өчүрүү',
      edit: 'Оңдоо',
      search: 'Издөө',
      loading: 'Жүктөлүүдө...',
      all: 'Бардыгы',
      viewAll: 'Баарын көрүү',
      learnMore: 'Толук маалымат',
      tour360: '360° Көрсөтүү',
      openMap: 'Картадан көрүү',
      noResults: 'Эч нерсе табылган жок',
      clearFilters: 'Чыпкаларды тазалоо',
      source: 'Булак',
      date: 'Мезгили',
      region: 'Аймагы',
      period: 'Доору',
      status: 'Абалы',
      actions: 'Аракеттер',
      details: 'Чоо-жайы',
    },
    nav: {
      home: 'Башкы бет',
      timemachine: 'Убакыт машинасы',
      map: 'Карталар',
      heroes: 'Баатырлар',
      monuments: 'Эстеликтер',
      writers: 'Жазуучулар',
      admin: 'Админ',
      login: 'Кирүү',
      ai: 'ИИ жардамчы',
    },
    places: {
      catalogEyebrow: 'Кыргызстандын тарыхый мурасы',
      catalogTitle: 'Тарыхый жайлар каталогу',
      catalogSubtitle:
        'Кыргызстандын ар кайсы аймактарында сакталып калган байыркы мунаралар, кербен сарайлар, ыйык тоолор жана мемориалдык комплекстер менен таанышыңыз.',
      searchPlaceholder: 'Аталышы же облусу боюнча издөө...',
      view360Btn: '360° КӨРҮҮ',
      moreInfoBtn: 'Толук маалымат',
      unescoTag: 'ЮНЕСКО тизмесинде',
      regionAddress: 'Облус жана дареги',
      periodEra: 'Курулган мезгили / доору',
      mainCharacteristics: 'Негизги мүнөздөмөсү',
      coordinates: 'Координаталары',
      backgroundTitle: 'Тарыхый маалымат',
      periodSignificanceTitle: 'Курулган мезгили жана тарыхый доору',
      culturalSignificanceTitle: 'Маданий жана тарыхый мааниси',
      factsTitle: 'Кызыктуу тарыхый фактылар',
      galleryTitle: 'Сүрөт галереясы',
      mapLocationTitle: 'Жайгашкан жеринин картасы',
      virtualTourTitle: '360° Виртуалдык саякат',
      otherPlacesTitle: 'Башка тарыхый жайлар',
      allPlacesBtn: 'Бардык жайлар',
      upcomingTourNote: '360° панорама жакында кошулат.',
    },
    figures: {
      catalogEyebrow: 'Тарыхый энциклопедия',
      catalogTitle: 'Кыргызстандын тарыхый инсандары',
      catalogSubtitle:
        'Кыргыз элинин мамлекеттүүлүгүн, эркиндигин, илимин, адабиятын жана маданий мурасын калыптандырган улуу инсандардын өмүр баяны, эмгектери жана эстеликтери тууралуу интерактивдүү энциклопедия.',
      searchPlaceholder: 'Инсандын аты-жөнү боюнча издөө...',
      filterPeriod: 'Тарыхый доор:',
      sortOrder: 'Иреттөө:',
      sortDefault: 'Энциклопедиялык тартип',
      sortAZ: 'А–Я (алфавит боюнча)',
      sortZA: 'Я–А (тескери алфавит)',
      shownCount: 'Көрсөтүлдү',
      figuresWord: 'инсан',
      allCategories: 'Бардыгы',
      epicTraditionBadge: 'Эпикалык салт',
      biographyTab: 'Өмүр баяны',
      timelineTab: 'Хронология',
      relativesTab: 'Чөйрөсү жана үзөңгүлөштөрү',
      monumentsTab: 'Эстеликтери',
      museumsTab: 'Музейлер жана жайлар',
      sourcesTab: 'Булактар',
      factsTab: 'Кызыктуу фактылар',
      relatedFiguresTab: 'Байланыштуу инсандар',
      viewOnMapBtn: 'Картадан көрүү',
      openProfileBtn: 'Профилин ачуу',
      noMonumentsNote: 'Бул инсан үчүн өзүнчө расмий мемориалдык комплекс каттала элек.',
    },
    writers: {
      catalogEyebrow: 'Адабий мурас',
      catalogTitle: 'Кыргыз адабиятынын жана ойчулдарынын казынасы',
      catalogSubtitle:
        'Кыргыз элинин оозеки поэзиясынан баштап дүйнөлүк деңгээлге көтөрүлгөн классикалык жазуучуларынын өмүр жолу, чыгармачылыгы жана эстеликтери.',
      searchPlaceholder: 'Жазуучунун же акындын ысмы боюнча издөө...',
      eraFilter: 'Адабий доор:',
      sortOrder: 'Иреттөө:',
      sortDefault: 'Хронологиялык тартип',
      sortAZ: 'А–Я (алфавит боюнча)',
      sortZA: 'Я–А (тескери алфавит)',
      shownCount: 'Көрсөтүлдү',
      writersWord: 'жазуучу жана акын',
      worksTitle: 'Негизги чыгармалары',
      quotesTitle: 'Канаттуу сөздөрү жана ойлору',
      biographyTitle: 'Өмүр таржымалы',
      awardsTitle: 'Сыйлыктары жана наамдары',
      sourcesTitle: 'Адабий булактар',
    },
    map: {
      eyebrow: 'Географиялык мурас картасы',
      title: 'Кыргызстандын тарыхый жайларынын интерактивдүү картасы',
      subtitle:
        'Кыргыз Республикасынын чыныгы чек аралары, 7 облусу, Бишкек жана Ош шаарлары менен тарыхый эстеликтердин так жайгашуусун карта аркылуу изилдеңиз.',
      filterRegion: 'Облус боюнча чыпкалоо:',
      legendTitle: 'Облустар жана эстеликтер',
      monumentsFound: 'эстелик катталган',
      viewDetails: 'Толук көрүү',
      selectPrompt: 'Картадагы белгини басып, эстелик тууралуу кыскача маалымат алыңыз.',
    },
    timemachine: {
      eyebrow: 'Убакыт машинасы',
      title: 'Кыргызстандын 11 тарыхый доору',
      subtitle:
        'Байыркы сактардан эгемендикке чейинки доорлорду, чек араларды, жетекчилерди жана маанилүү окуяларды изилдеңиз.',
      selectEraPrompt: 'Тарыхый доорду тандаңыз',
      allErasTitle: 'Бардык тарыхый доорлор',
      overviewTab: '01. Баяндама',
      mapTab: '02. Карта жана жайлар',
      rulersTab: '03. Башкаруучулар',
      dailyLifeTab: '04. Элдин жашоосу',
      eventsTab: '05. Негизги окуялар',
      galleryTab: '06. Галерея',
      sourcesTab: '07. Булактар',
      prevEra: 'Мурунку доор',
      nextEra: 'Кийинки доор',
      backToTimeline: 'Хронологияга кайтуу',
      enterEra: 'Доорду изилдөө',
      timelineHeading: 'Тарыхый убакыт сызыгы',
    },
    tour360: {
      view360Title: '360° Панорама',
      streetViewTitle: 'Google Street View',
      headingLabel: 'Багыт',
      zoomLabel: 'Масштаб',
      zoomIn: 'Чоңойтуу',
      zoomOut: 'Кичирейтүү',
      resetView: 'Баштапкы абал',
      fullscreen: 'Толук экран',
      exitFullscreen: 'Кадимки абал',
      autoRotate: 'Айландыруу',
      pauseRotate: 'Токтотуу',
      openInGoogleMaps: 'Google Maps-та ачуу',
      viewpoints: 'Көрүнүш чекиттери (Street View)',
      upcomingMessage: '360° панорама жакында кошулат',
    },
    challenge: {
      title: 'Тарыхый сыноо',
      subtitle: 'Кыргызстандын тарыхый доорлору жана мурасы боюнча билимиңизди текшериңиз',
      question: 'Суроо',
      score: 'Упай',
      next: 'Кийинки суроо',
      finish: 'Жыйынтыкты көрүү',
      restart: 'Кайра баштоо',
      close: 'Жабуу',
      resultTitle: 'Тарыхый сыноонун жыйынтыгы',
      highScore: 'Мыкты жыйынтык! Сиз Кыргызстандын тарыхын терең билесиз.',
      midScore: 'Жакшы натыйжа! Убакыт машинасы бөлүмүнөн дагы көп маалымат алыңыз.',
      lowScore: 'Башталышы жакшы! Музей бөлүмдөрүн изилдеп, билимиңизди кеңейтиңиз.',
    },
    admin: {
      title: 'Админ панел',
      subtitle: 'Тарыхый жайларды, баатырларды, жазуучуларды жана 360° турларды башкаруу.',
      placesTab: 'Тарыхый жайлар',
      figuresTab: 'Баатырлар',
      writersTab: 'Жазуучулар',
      categoriesTab: 'Категориялар',
      imagesTab: 'Сүрөттөр',
      toursTab: '360° Турлар',
      usersTab: 'Колдонуучулар',
      addNew: 'Жаңы кошуу',
      refreshData: 'Маалыматты жаңыртуу',
      logout: 'Чыгуу',
    },
  },

  RU: {
    common: {
      home: 'Главная',
      back: 'Назад',
      close: 'Закрыть',
      cancel: 'Отмена',
      save: 'Сохранить',
      delete: 'Удалить',
      edit: 'Редактировать',
      search: 'Поиск',
      loading: 'Загрузка...',
      all: 'Все',
      viewAll: 'Смотреть все',
      learnMore: 'Подробнее',
      tour360: '360° Обзор',
      openMap: 'Показать на карте',
      noResults: 'Ничего не найдено',
      clearFilters: 'Сбросить фильтры',
      source: 'Источник',
      date: 'Дата',
      region: 'Регион',
      period: 'Эпоха',
      status: 'Статус',
      actions: 'Действия',
      details: 'Детали',
    },
    nav: {
      home: 'Главная',
      timemachine: 'Машина времени',
      map: 'Карты',
      heroes: 'Батыры',
      monuments: 'Памятники',
      writers: 'Писатели',
      admin: 'Админ',
      login: 'Войти',
      ai: 'ИИ помощник',
    },
    places: {
      catalogEyebrow: 'Историческое наследие Кыргызстана',
      catalogTitle: 'Каталог исторических мест',
      catalogSubtitle:
        'Ознакомьтесь с древними минаретами, караван-сараями, священными горами и мемориальными комплексами Кыргызстана.',
      searchPlaceholder: 'Поиск по названию или региону...',
      view360Btn: '360° ОБЗОР',
      moreInfoBtn: 'Подробнее',
      unescoTag: 'В списке ЮНЕСКО',
      regionAddress: 'Область и адрес',
      periodEra: 'Период постройки / эпоха',
      mainCharacteristics: 'Основные характеристики',
      coordinates: 'Координаты',
      backgroundTitle: 'Историческая справка',
      periodSignificanceTitle: 'Время постройки и историческая эпоха',
      culturalSignificanceTitle: 'Культурное и историческое значение',
      factsTitle: 'Интересные исторические факты',
      galleryTitle: 'Фотогалерея',
      mapLocationTitle: 'Карта расположения',
      virtualTourTitle: '360° Виртуальный тур',
      otherPlacesTitle: 'Другие исторические места',
      allPlacesBtn: 'Все объекты',
      upcomingTourNote: '360° панорама скоро будет добавлена.',
    },
    figures: {
      catalogEyebrow: 'Историческая энциклопедия',
      catalogTitle: 'Исторические личности Кыргызстана',
      catalogSubtitle:
        'Интерактивная энциклопедия выдающихся личностей, заложивших основы государственности, науки, литературы и культурного наследия Кыргызстана.',
      searchPlaceholder: 'Поиск по имени или фамилии...',
      filterPeriod: 'Историческая эпоха:',
      sortOrder: 'Сортировка:',
      sortDefault: 'Энциклопедический порядок',
      sortAZ: 'А–Я (по алфавиту)',
      sortZA: 'Я–А (обратный порядок)',
      shownCount: 'Показано',
      figuresWord: 'личностей',
      allCategories: 'Все',
      epicTraditionBadge: 'Эпическая традиция',
      biographyTab: 'Биография',
      timelineTab: 'Хронология',
      relativesTab: 'Окружение и соратники',
      monumentsTab: 'Памятники',
      museumsTab: 'Музеи и комплексы',
      sourcesTab: 'Источники',
      factsTab: 'Интересные факты',
      relatedFiguresTab: 'Связанные личности',
      viewOnMapBtn: 'Показать на карте',
      openProfileBtn: 'Открыть профиль',
      noMonumentsNote: 'Официальный отдельный мемориальный комплекс для этой личности пока не зарегистрирован.',
    },
    writers: {
      catalogEyebrow: 'Литературное наследие',
      catalogTitle: 'Сокровищница кыргызской литературы и мысли',
      catalogSubtitle:
        'Жизненный путь, бессмертные произведения и наследие классиков кыргызской литературы — от устной поэзии до мирового признания.',
      searchPlaceholder: 'Поиск писателя или поэта...',
      eraFilter: 'Литературная эпоха:',
      sortOrder: 'Сортировка:',
      sortDefault: 'Хронологический порядок',
      sortAZ: 'А–Я (по алфавиту)',
      sortZA: 'Я–А (обратный порядок)',
      shownCount: 'Показано',
      writersWord: 'писателей и поэтов',
      worksTitle: 'Ключевые произведения',
      quotesTitle: 'Цитаты и афоризмы',
      biographyTitle: 'Биография',
      awardsTitle: 'Награды и признание',
      sourcesTitle: 'Литературные источники',
    },
    map: {
      eyebrow: 'Атлас культурного наследия',
      title: 'Интерактивная карта исторических мест Кыргызстана',
      subtitle:
        'Исследуйте точное расположение памятников, 7 областей Кыргызстана, древние городища и священные места на детальной карте.',
      filterRegion: 'Фильтр по области:',
      legendTitle: 'Области и объекты',
      monumentsFound: 'памятников найдено',
      viewDetails: 'Подробнее',
      selectPrompt: 'Нажмите на маркер на карте, чтобы увидеть информацию об объекте.',
    },
    timemachine: {
      eyebrow: 'Машина времени',
      title: '11 исторических эпох Кыргызстана',
      subtitle:
        'Путешествие сквозь тысячелетия: от сакских племен до обретения независимости Кыргызстана.',
      selectEraPrompt: 'Выберите историческую эпоху',
      allErasTitle: 'Все исторические эпохи',
      overviewTab: '01. Обзор',
      mapTab: '02. Карта и локации',
      rulersTab: '03. Правители',
      dailyLifeTab: '04. Быт и культура',
      eventsTab: '05. Ключевые события',
      galleryTab: '06. Галерея',
      sourcesTab: '07. Источники',
      prevEra: 'Предыдущая эпоха',
      nextEra: 'Следующая эпоха',
      backToTimeline: 'Вернуться к шкале',
      enterEra: 'Исследовать эпоху',
      timelineHeading: 'Историческая хроника',
    },
    tour360: {
      view360Title: '360° Панорама',
      streetViewTitle: 'Google Street View',
      headingLabel: 'Азимут',
      zoomLabel: 'Масштаб',
      zoomIn: 'Приблизить',
      zoomOut: 'Отдалить',
      resetView: 'Сбросить камеру',
      fullscreen: 'На весь экран',
      exitFullscreen: 'Обычный режим',
      autoRotate: 'Вращение',
      pauseRotate: 'Пауза',
      openInGoogleMaps: 'Открыть в Google Maps',
      viewpoints: 'Точки обзора (Street View)',
      upcomingMessage: '360° панорама скоро будет добавлена',
    },
    challenge: {
      title: 'Исторический вызов',
      subtitle: 'Проверьте свои знания о великих эпохах, батырах и памятниках Кыргызстана',
      question: 'Вопрос',
      score: 'Счёт',
      next: 'Следующий вопрос',
      finish: 'Показать результат',
      restart: 'Начать заново',
      close: 'Закрыть',
      resultTitle: 'Результаты теста',
      highScore: 'Превосходный результат! Вы отлично знаете историю Кыргызстана.',
      midScore: 'Хороший результат! Раздел «Машина времени» поможет узнать ещё больше.',
      lowScore: 'Хорошее начало! Исследуйте разделы музея, чтобы расширить свои знания.',
    },
    admin: {
      title: 'Панель администратора',
      subtitle: 'Управление памятниками, батырами, писателями и виртуальными 360° турами.',
      placesTab: 'Памятники',
      figuresTab: 'Батыры',
      writersTab: 'Писатели',
      categoriesTab: 'Категории',
      imagesTab: 'Изображения',
      toursTab: '360° Туры',
      usersTab: 'Пользователи',
      addNew: 'Добавить',
      refreshData: 'Обновить данные',
      logout: 'Выйти',
    },
  },

  EN: {
    common: {
      home: 'Home',
      back: 'Go Back',
      close: 'Close',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      search: 'Search',
      loading: 'Loading...',
      all: 'All',
      viewAll: 'View All',
      learnMore: 'Learn More',
      tour360: '360° View',
      openMap: 'Show on Map',
      noResults: 'No records found',
      clearFilters: 'Clear Filters',
      source: 'Source',
      date: 'Date',
      region: 'Region',
      period: 'Period',
      status: 'Status',
      actions: 'Actions',
      details: 'Details',
    },
    nav: {
      home: 'Home',
      timemachine: 'Time Machine',
      map: 'Maps',
      heroes: 'Heroes',
      monuments: 'Monuments',
      writers: 'Writers',
      admin: 'Admin',
      login: 'Sign In',
      ai: 'AI Assistant',
    },
    places: {
      catalogEyebrow: 'Historical Heritage of Kyrgyzstan',
      catalogTitle: 'Historical Sites Catalog',
      catalogSubtitle:
        'Explore ancient minarets, caravanserais, sacred mountains, and memorial complexes across Kyrgyzstan.',
      searchPlaceholder: 'Search by name or region...',
      view360Btn: '360° VIEW',
      moreInfoBtn: 'Learn More',
      unescoTag: 'UNESCO World Heritage',
      regionAddress: 'Region and Address',
      periodEra: 'Construction Period / Era',
      mainCharacteristics: 'Key Characteristics',
      coordinates: 'Coordinates',
      backgroundTitle: 'Historical Background',
      periodSignificanceTitle: 'Construction Period and Era',
      culturalSignificanceTitle: 'Cultural and Historical Significance',
      factsTitle: 'Fascinating Historical Facts',
      galleryTitle: 'Photo Gallery',
      mapLocationTitle: 'Location Map',
      virtualTourTitle: '360° Virtual Tour',
      otherPlacesTitle: 'Other Historical Sites',
      allPlacesBtn: 'All Sites',
      upcomingTourNote: '360° panorama coming soon.',
    },
    figures: {
      catalogEyebrow: 'Historical Encyclopedia',
      catalogTitle: 'Historical Figures of Kyrgyzstan',
      catalogSubtitle:
        'An interactive encyclopedia honoring the legendary leaders, khagans, thinkers, and statespeople who shaped Kyrgyz heritage and freedom.',
      searchPlaceholder: 'Search by full name...',
      filterPeriod: 'Historical Era:',
      sortOrder: 'Sort Order:',
      sortDefault: 'Encyclopedic Order',
      sortAZ: 'A–Z (Alphabetical)',
      sortZA: 'Z–A (Reverse)',
      shownCount: 'Displaying',
      figuresWord: 'figures',
      allCategories: 'All',
      epicTraditionBadge: 'Epic Tradition',
      biographyTab: 'Biography',
      timelineTab: 'Timeline',
      relativesTab: 'Circle & Comrades',
      monumentsTab: 'Monuments',
      museumsTab: 'Museums & Sites',
      sourcesTab: 'Sources',
      factsTab: 'Interesting Facts',
      relatedFiguresTab: 'Related Figures',
      viewOnMapBtn: 'View on Map',
      openProfileBtn: 'Open Profile',
      noMonumentsNote: 'No separate standalone memorial complex has been recorded yet for this figure.',
    },
    writers: {
      catalogEyebrow: 'Literary Heritage',
      catalogTitle: 'Treasury of Kyrgyz Literature and Thought',
      catalogSubtitle:
        'Biographies, immortal masterpieces, and enduring legacy of classical Kyrgyz authors and poets from oral traditions to global acclaim.',
      searchPlaceholder: 'Search author or poet...',
      eraFilter: 'Literary Era:',
      sortOrder: 'Sort Order:',
      sortDefault: 'Chronological Order',
      sortAZ: 'A–Z (Alphabetical)',
      sortZA: 'Z–A (Reverse)',
      shownCount: 'Displaying',
      writersWord: 'authors & poets',
      worksTitle: 'Major Literary Works',
      quotesTitle: 'Notable Quotes & Philosophy',
      biographyTitle: 'Biography',
      awardsTitle: 'Awards & Honors',
      sourcesTitle: 'Literary Sources',
    },
    map: {
      eyebrow: 'Geographical Heritage Atlas',
      title: 'Interactive Map of Kyrgyzstan Historical Sites',
      subtitle:
        'Explore authentic borders, seven oblasts, Bishkek and Osh with precise locations of historical landmarks.',
      filterRegion: 'Filter by Region:',
      legendTitle: 'Regions and Sites',
      monumentsFound: 'monuments listed',
      viewDetails: 'View Details',
      selectPrompt: 'Select any marker on the map to view monument details.',
    },
    timemachine: {
      eyebrow: 'Time Machine',
      title: '11 Historical Eras of Kyrgyzstan',
      subtitle:
        'Explore millennia of Central Asian history from ancient Saka tribes to modern independence.',
      selectEraPrompt: 'Select a Historical Era',
      allErasTitle: 'All Historical Eras',
      overviewTab: '01. Overview',
      mapTab: '02. Map & Sites',
      rulersTab: '03. Rulers & Leaders',
      dailyLifeTab: '04. Daily Life & Culture',
      eventsTab: '05. Key Events',
      galleryTab: '06. Gallery',
      sourcesTab: '07. Sources',
      prevEra: 'Previous Era',
      nextEra: 'Next Era',
      backToTimeline: 'Back to Timeline',
      enterEra: 'Explore Era',
      timelineHeading: 'Historical Chronology',
    },
    tour360: {
      view360Title: '360° Panorama',
      streetViewTitle: 'Google Street View',
      headingLabel: 'Heading',
      zoomLabel: 'Zoom',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      resetView: 'Reset View',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit Fullscreen',
      autoRotate: 'Auto Rotate',
      pauseRotate: 'Pause',
      openInGoogleMaps: 'Open in Google Maps',
      viewpoints: 'Viewpoints (Street View)',
      upcomingMessage: '360° panorama coming soon',
    },
    challenge: {
      title: 'History Challenge',
      subtitle: 'Test your knowledge of Kyrgyzstan’s historical eras, heroes, and monuments',
      question: 'Question',
      score: 'Score',
      next: 'Next Question',
      finish: 'View Results',
      restart: 'Restart Quiz',
      close: 'Close',
      resultTitle: 'Quiz Results',
      highScore: 'Excellent score! You possess a deep knowledge of Kyrgyz history.',
      midScore: 'Good score! Explore the Time Machine section to discover even more.',
      lowScore: 'Great start! Delve into the museum collections to expand your knowledge.',
    },
    admin: {
      title: 'Admin Control Center',
      subtitle: 'Manage historical sites, heroes, writers, and virtual 360° tours.',
      placesTab: 'Historical Sites',
      figuresTab: 'Heroes & Leaders',
      writersTab: 'Authors & Poets',
      categoriesTab: 'Categories',
      imagesTab: 'Images & Media',
      toursTab: '360° Tours',
      usersTab: 'User Accounts',
      addNew: 'Add New Record',
      refreshData: 'Refresh Cache',
      logout: 'Sign Out',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: GlobalTranslations;
  homepageCopy: typeof UI_COPY['KG'];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('history_kg_lang');
      if (saved === 'KG' || saved === 'RU' || saved === 'EN') {
        return saved;
      }
    }
    return 'KG';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('history_kg_lang', lang);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('history_kg_lang', language);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = getHtmlLang(language);
    }
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: GLOBAL_TRANSLATIONS[language] || GLOBAL_TRANSLATIONS.KG,
      homepageCopy: UI_COPY[language] || UI_COPY.KG,
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    // Fallback safe defaults if used outside provider
    return {
      language: 'KG',
      setLanguage: () => {},
      t: GLOBAL_TRANSLATIONS.KG,
      homepageCopy: UI_COPY.KG,
    };
  }
  return context;
}
