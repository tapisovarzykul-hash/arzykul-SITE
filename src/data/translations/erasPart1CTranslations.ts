import type { EraTranslationOverlay } from './timeMachineTranslations';

export const ERAS_PART1C_TRANSLATIONS: Record<
  string,
  Partial<Record<'RU' | 'EN', EraTranslationOverlay>>
> = {
  'karakhanid-era': {
    RU: {
      title: 'Эпоха Караханидов',
      shortTitle: 'Караханиды',
      exhibitionSubtitle:
        'Тюрко-исламский ренессанс эпохи Баласагуна, Узгена, Юсуфа Баласагуни и Махмуда Кашгари',
      periodLabel: 'X–XII века (около 940–1212 гг.)',
      startYearLabel: 'Около 940 г.',
      endYearLabel: '1212 г.',
      chronologyNote:
        'Хронология Караханидского каганата подтверждается нумизматическими монетами, архитектурой Бураны и Узгена, а также точно датированным письменным наследием 1069–1074 гг.',
      ethnicContinuityNote:
        'Караханидский каганат опирался на союз чигилей, ягма, карлуков и других тюркских племён. Махмуд Кашгари в XI веке прямо называл «кыргызский» язык одним из чистых тюркских языков; вместе с тем караханидское градостроительное и культурное наследие является общим историко-культурным достоянием всех тюркских народов Средней Азии, включая Кыргызстан.',
      summary:
        'Эпоха тюрко-исламского возрождения: столицы Баласагун (Бурана) и Узген, поэма Юсуфа Баласагуни «Кутадгу билиг», энциклопедия Махмуда Кашгари «Диван лугат ат-турк» и шедевры кирпичного зодчества.',
      overview: [
        'В середине X века сложилось первое в Центральной Азии тюркское исламское государство — Караханидский каганат, принявший ислам в качестве государственной религии (Сатук Богра-хан, Муса Байташ Богра-хан). Территория современного Кыргызстана стала политическим и культурным центром каганата: Баласагун (Бурана) в Чуйской долине служил главной столицей Восточных Караханидов, а Узген — Западных Караханидов.',
        'В XI–XII веках расцвели градостроительство, водопроводы, бани, медресе и шедевры из жжёного кирпича — минареты и мавзолеи (Бурана, Узген, Шах-Фазил). Два великих учёных, вышедших с кыргызстанской земли — Юсуф Баласагуни (1069–1070) и Махмуд Кашгари (1072–1074), — заложили основы мировой тюркоязычной литературы и науки.',
      ],
      politicalSituation:
        'Внутренне Караханидский каганат подразделялся на Восточный (столицы Баласагун, Кашгар) и Западный (столицы Узген, Самарканд), в середине XII века попал под вассальное влияние каракитаев (Западное Ляо) и прекратил существование в 1212 году.',
      politiesAndTribes: [
        'Восточный Караханидский каганат (Баласагун, Барсхан, Кашгар)',
        'Западный Караханидский каганат (Узген, Ош, Мавераннахр)',
        'Племенные союзы ягма, чигилей, карлуков и тюрко-кыргызов',
      ],
      culturalTraditionsNote:
        'Тюркоязычная исламская учёность, государственная этика «Кутадгу билиг», каллиграфия куфи и насх, резная терракота и ганчевая архитектурная орнаментика.',
      territories: [
        'Чуйская долина (Баласагун / Куз Ордо, Навекат)',
        'Фергана — Узген, Ош, Сафед-Булан (Джалал-Абад)',
        'Иссык-Куль (Барсхан), Талас (Шелжи), Нарын (Кочкор-Башы)',
      ],
      territoryDescription:
        'Караханидская эпоха — один из самых цветущих средневековых периодов, объединивший север и юг современного Кыргызстана высокой городской и исламской культурой.',
      keyHighlights: [
        'Баласагун (Бурана) и Узген — две столицы Караханидского каганата',
        'Юсуф Баласагуни («Кутадгу билиг», 1069–1070) и Махмуд Кашгари («Диван лугат ат-турк», 1072–1074)',
        'Минарет Бурана, три мавзолея Узгена и мавзолей Шах-Фазил',
      ],
      events: {
        'kara-balasagun-burana': {
          dateLabel: 'X–XI века',
          title: 'Расцвет Баласагуна и строительство башни Бурана',
          summary:
            'Баласагун стал главной столицей Восточного Караханидского каганата, в центре которой возвели высокий минарет Бурана из жжёного кирпича.',
          details: [
            'Город был крупным средневековым мегаполисом с водопроводами, гончарными мастерскими, банями и монетным двором.',
            'Первоначальная высота башни Бурана, согласно археологическим расчётам, составляла около 45 метров.',
          ],
          significance:
            'Самый знаменитый кирпичный минарет исламской эпохи на территории Кыргызстана и объект наследия ЮНЕСКО.',
          consequences:
            'В Чуйской долине развились монументальное кирпичное зодчество, водопроводные сети и монетное дело, а Баласагун превратился в центр науки в Центральной Азии.',
          imageCaption: 'Башня Бурана (Баласагун)',
          location: 'Чуйская область · Баласагун (Токмок)',
          relatedFigures: ['Династия Сатук Богра-хана', 'Табгач Богра-хан'],
          sourceNote: 'Реестр Шёлкового пути ЮНЕСКО, М. Е. Массон',
        },
        'kara-kutadgu-diwan': {
          dateLabel: '1069–1074 годы',
          title: 'Написание «Кутадгу билиг» и «Диван лугат ат-турк»',
          summary:
            'За пять лет два великих учёных Караханидской эпохи создали два величайших классических труда тюркского мира.',
          details: [
            'Юсуф Баласагуни в поэме «Кутадгу билиг» (1069–1070) обосновал философскую систему справедливого правления, верховенства закона и знания.',
            'Махмуд Кашгари в труде «Диван лугат ат-турк» (1072–1074) представил грамматику тюркских языков, этноним «кыргыз» и круглую карту мира.',
          ],
          significance:
            'Золотой век литературного тюркского языка, лексикографии и политической философии.',
          consequences:
            'Тюркский литературный язык поднялся на государственный и научный уровень, а язык, пословицы кыргызов и география Тянь-Шаня XI века навсегда сохранились в мировых рукописях.',
          imageCaption: 'Страница рукописи «Диван лугат ат-турк»',
          location: 'Баласагун · Кашгар · Багдад',
          relatedFigures: ['Юсуф Баласагуни', 'Махмуд Кашгари'],
          sourceNote: 'Венский, каирский, наманганский и стамбульский рукописные архивы',
        },
        'kara-uzgen-shahfazil': {
          dateLabel: 'XI–XII века',
          title: 'Архитектурный комплекс Узгена и мавзолей Шах-Фазил',
          summary:
            'В городе Узген на юге Кыргызстана вместе с минаретом были построены Северный, Средний (1152 г.) и Южный (1186/87 г.) Караханидские мавзолеи.',
          details: [
            'В том же XI веке мавзолей Шах-Фазил в Сафед-Булане был богато украшен внутренним резным ганчем.',
            'После Катванской битвы 1141 года Караханиды попали в зависимость от каракитаев, и в начале XIII в. их власть завершилась.',
          ],
          significance:
            'Вершина средневекового монументального зодчества на юге Кыргызстана.',
          consequences:
            'В регионе Фергана — Ош — Узген сложилась исламская архитектурная школа, давшая художественные образцы для мавзолеев чагатайской эпохи (включая мавзолей в Таласе).',
          imageCaption: 'Фасад Узгенского мавзолея с резной терракотой',
          location: 'Ошская область (Узген) · Джалал-Абадская область (Ала-Бука)',
          relatedFigures: ['Наср ибн Али', 'Джалал ад-Дин ал-Хусейн'],
          sourceNote: 'Архитектурные исследования Б. Н. Засыпкина, В. Д. Горячевой',
        },
      },
      figures: {
        'tm-jusup-balasagyn': {
          name: 'Юсуф Баласагуни',
          lifespanOrEra: 'Около 1015/1018 — конец XI в.',
          leadershipPeriod: 'В 1069–1070 гг. получил титул Хас Хаджиб (Великий советник)',
          role: 'Великий поэт, мыслитель, государственный советник (Хас Хаджиб)',
          summary:
            'Мыслитель, родившийся и выросший в городе Баласагун, создавший в поэме «Кутадгу билиг» на тюркском языке философию государственного права, разума и справедливости.',
          biographyNote: [
            'В совершенстве владел арабскими и персидскими науками, но намеренно писал на тюркском языке, чтобы его понимал народ.',
            'Представил поэму в Кашгаре Табгач Богра-хану и был удостоен высокого придворного чина «Улуг Хас Хаджиб» (главный советник).',
          ],
          achievement:
            'Поэма «Кутадгу билиг» («Благодатное знание») — первый энциклопедически-этический эпос тюркских народов.',
          significance:
            'Сегодня его имя с гордостью носят Кыргызский национальный университет и банкнота достоинством 1000 сомов.',
          relatedEvents: ['Написание поэмы «Кутадгу билиг» (1069–1070)'],
          sourceNote: 'Венская, каирская и наманганская рукописи «Кутадгу билиг»',
        },
        'tm-mahmud-kashgari': {
          name: 'Махмуд Кашгари (Барсхани)',
          lifespanOrEra: 'XI век (около 1029–1101 гг.)',
          leadershipPeriod: 'XI в. (учёный из династического рода Караханидов)',
          role: 'Основоположник тюркологии, лексикограф, картограф',
          summary:
            'Учёный родом из города Барсхан на берегу Иссык-Куля, автор словаря «Диван лугат ат-турк» и первой карты тюркского мира.',
          biographyNote: [
            'Долгие годы путешествовал среди тюркских племён, собирая словарный запас, пословицы и фольклор кыргызского, огузского, кыпчакского и чигильского языков.',
            'На своей круглой карте мира он поместил в центре Иссык-Куль, Барсхан и Баласагун.',
          ],
          achievement:
            'Заложил основы сравнительной тюркологии и составил этнографическую карту XI века.',
          significance:
            'Сохранил точное письменное свидетельство XI века о кыргызском языке и этнониме «кыргыз».',
          relatedEvents: ['Написание энциклопедии «Диван лугат ат-турк» (1072–1074)'],
          sourceNote: 'Стамбульская библиотека Миллет, список рукописи 1266 г.',
        },
        'tm-nasr-ibn-ali': {
          name: 'Наср ибн Али (Арслан Илиг)',
          lifespanOrEra: '2-я половина X в. — 1012/1013 г.',
          leadershipPeriod: '992–1012 гг. (правитель, сделавший Узген столицей)',
          role: 'Караханидский правитель (Илиг-хан)',
          summary:
            'Правитель, превративший город Узген в свою резиденцию и укрепивший столицу Западных Караханидов; с ним связывают Средний Узгенский мавзолей.',
          biographyNote: [
            'В 999 году занял Бухару — столицу государства Саманидов, присоединив Мавераннахр к Караханидам.',
            'Скончался в Узгене в 1012–1013 гг., возвысив историческое значение города.',
          ],
          achievement:
            'Превратил Узген в крупный политический и архитектурный центр Средней Азии.',
          significance:
            'Один из исторических основателей Караханидского архитектурного комплекса на юге Кыргызстана.',
          relatedEvents: ['Основание Узгенского архитектурного комплекса'],
          sourceNote: 'В. В. Бартольд, нумизматика Узгенского монетного двора',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Традиционная одежда',
          summary:
            'В городской тюрко-исламской моде носили длинные шёлковые и хлопковые халаты, чалмы или высокие шапки, а в кочевых районах — войлочные калпаки и тебетеи.',
          details: [
            'В поэме «Кутадгу билиг» описаны культура одежды придворных и этикет ношения пояса.',
            'Были развиты шитые кожаные сапоги (маасы-кепич) и ткани с наборными узорами.',
          ],
          evidenceNote: '«Кутадгу билиг» и керамические находки Узгена и Бураны.',
          imageCaption: 'Письменный источник придворной и народной культуры эпохи «Кутадгу билиг»',
        },
        housing: {
          title: 'Жилище и городская архитектура',
          summary:
            'Минареты, мавзолеи из жжёного кирпича, бани-хаммамы, водопроводные трубы (кубуры) и дома с внутренними дворами показывают высокий уровень средневековой урбанизации.',
          details: [
            'В Баласагуне раскопаны мощёные камнем и кирпичом улицы и система подачи воды по керамическим трубам.',
            'В архитектуре Узгена и Шах-Фазила использовались резная терракота и ганч.',
          ],
          evidenceNote: 'Раскопки в Буране, Узгене и Сафед-Булане.',
          imageCaption: 'Резной терракотовый кирпич Узгенского мавзолея',
        },
        food: {
          title: 'Питание и быт',
          summary:
            'Развивалась культура блюд (плов, каши), подаваемых в глазурованной керамике, тандырного хлеба, мяса, молочных продуктов, дынь, винограда, чая и шербетов.',
          details: [
            'В словаре Махмуда Кашгари зафиксированы десятки тюркских названий блюд (тутмач, каймак, курут, хлебные изделия типа боорсоков).',
            'При раскопках Баласагуна найдено множество остатков грецких орехов, абрикосов и зерна.',
          ],
          evidenceNote: 'Лексика «Диван лугат ат-турк» и керамика Бураны.',
          imageCaption: 'Средневековая керамическая посуда из города Баласагун',
        },
        traditions: {
          title: 'Обычаи и гостеприимство',
          summary:
            'Тюркско-кочевые традиции гостеприимства слились с исламской этикой («кут», «уят», «справедливость»), породив моральные кодексы вроде «Кутадгу билиг».',
          details: [
            'Народные пословицы в труде Махмуда Кашгари особо подчёркивают почитание гостя, уважение к старшим и верность слову.',
            'Обычай возведения богато орнаментированных мавзолеев достиг государственного уровня.',
          ],
          evidenceNote: 'Тексты «Кутадгу билиг» и «Диван лугат ат-турк».',
          imageCaption: 'Внутреннее мемориальное пространство Узгенского мавзолея',
        },
        cultureReligion: {
          title: 'Культура, наука и религия',
          summary:
            'Господствующей религией стал ислам; в медресе наряду с арабским языком преподавались литература на тюркском языке, философия, астрономия и медицина.',
          details: [
            'Арабская графика была приспособлена к фонетике тюркских языков, а в Баласагуне и Кашгаре действовали научные школы.',
            'Геометрические орнаменты «гирих» на караханидских минаретах свидетельствуют о высоком уровне математических расчётов.',
          ],
          evidenceNote: 'Рукописи и эпиграфика Узгена и Шах-Фазила.',
          imageCaption: 'Мавзолей Шах-Фазил — памятник исламской каллиграфии XI века',
        },
        economyCrafts: {
          title: 'Хозяйство, торговля и ремёсла',
          summary:
            'Чеканка серебряных и медных дирхемов, производство глазурованной керамики, стеклянной посуды, шелкоткачество и караванная торговля обеспечивали подъём экономики.',
          details: [
            'Собственные монетные дворы действовали в Баласагуне, Узгене и Таласе.',
            'По Великому Шёлковому пути из Китая ввозился фарфор, из Ирана — стекло, а из Кыргызстана вывозились серебро, лошади и меха.',
          ],
          evidenceNote: 'Труды Б. Д. Кочнева по караханидской нумизматике.',
          imageCaption: 'Баласагун — башня Бурана на Великом Шёлковом пути',
        },
        tools: {
          title: 'Орудия труда и техника',
          summary:
            'Широко использовались ножной гончарный круг, обжиговые печи, водяные мельницы, астрономические приборы и кузнечный инструмент.',
          details: [
            'При возведении высоких минаретов из жжёного кирпича применялись измерительные инструменты и прочный ганчевый раствор.',
            'Письмо на бумаге камышовым каламом утвердилось в канцелярском деле и образовании.',
          ],
          evidenceNote: 'Исследования строительных технологий Бураны и Узгена.',
          imageCaption: 'Искусная кирпичная кладка караханидских зодчих',
        },
        military: {
          title: 'Военная организация (общая характеристика)',
          summary:
            'Опиралась на военно-ленную систему икта и конную гвардию тюркских племён, возглавляемую военачальником «сюбашы».',
          details: [
            'В «Кутадгу билиг» подробно описаны качества полководца: доблесть, дисциплина, честность и стратегический ум.',
            'Крепости и городские стены укреплялись кирпичом и пахсой, а главной ударной силой оставались конные лучники.',
          ],
          evidenceNote: '«Кутадгу билиг» (главы 40–44) и «Диван лугат ат-турк».',
          imageCaption: 'Столица Караханидской эпохи — Баласагун',
        },
      },
      locations: {
        'loc-burana': {
          name: 'Баласагун — комплекс Бурана',
          modernName: 'Близ города Токмок, Чуйская область',
          region: 'Чуйская область',
          description:
            'Столица Восточных Караханидов, башня Бурана и археологический музей.',
        },
        'loc-uzgen': {
          name: 'Узгенский исторический комплекс',
          modernName: 'Город Узген, Ошская область',
          region: 'Ошская область',
          description:
            'Минарет XI–XII вв. и три терракотовых мавзолея Караханидов.',
        },
        'loc-shahfazil': {
          name: 'Мавзолей Шах-Фазил',
          modernName: 'Ала-Букинский район, Джалал-Абадская область',
          region: 'Джалал-Абадская область',
          description:
            'Караханидский мавзолей XI века с уникальной резьбой по ганчу.',
        },
      },
      gallery: {
        'kar-g1': {
          title: 'Башня Бурана',
          caption: 'Башня Бурана — сердце Баласагуна в эпоху Караханидов',
          explanation:
            'Минарет из жжёного кирпича X–XI веков, включённый в список Всемирного наследия ЮНЕСКО.',
          yearOrPeriod: 'X–XI вв.',
        },
        'kar-g2': {
          title: 'Резная терракота Узгенского мавзолея',
          caption: 'Фасад Узгенского мавзолея с резной терракотой',
          explanation:
            'Шедевр караханидского зодчества с резной терракотой и куфическими надписями.',
          yearOrPeriod: 'XI–XII вв.',
        },
        'kar-g3': {
          title: 'Карта мира Махмуда Кашгари',
          caption: 'Карта Махмуда Кашгари — круглая карта XI века',
          explanation:
            'На карте, составленной в 1072–1074 гг., в центре мира помещены Иссык-Куль, Барсхан и Баласагун.',
          yearOrPeriod: '1072–1074 гг.',
        },
        'kar-g4': {
          title: 'Архивное фото мавзолея Шах-Фазил',
          caption: 'Архивный снимок мавзолея Шах-Фазил — Сафед-Булан',
          explanation:
            'Документальная фотография, сделанная экспедициями начала XX века.',
          yearOrPeriod: 'XI в. (архив нач. XX в.)',
        },
      },
      facts: [
        'Махмуд Кашгари в своём словаре 1072–1074 гг. отметил «кыргызский» язык среди чистых тюркских языков и привёл примеры.',
        'Три разновременных мавзолея, стоящих в ряд в Узгенском комплексе, наглядно показывают эволюцию средневекового архитектурного стиля.',
        'Поэма Юсуфа Баласагуни «Кутадгу билиг» сохранилась всего в трёх древних рукописных списках (Венском, Каирском и Наманганском).',
      ],
      sources: [
        {
          title: 'Юсуф Баласагуни — «Кутадгу билиг» (1069–1070)',
          note: 'Классическая поэма, начатая в Баласагуне и завершённая в Кашгаре.',
        },
        {
          title: 'Махмуд Кашгари — «Диван лугат ат-турк» (1072–1074)',
          note: 'Энциклопедия XI века по тюркским языкам, истории и географии.',
        },
        {
          title: 'В. Д. Горячева, Б. Д. Кочнев — «Средневековые города Кыргызстана»',
          note: 'Городища Баласагун, Узген и караханидская нумизматика.',
        },
      ],
    },
    EN: {
      title: 'Karakhanid Era',
      shortTitle: 'Karakhanids',
      exhibitionSubtitle:
        'Turkic-Islamic renaissance of Balasagun, Uzgen, Jusup Balasagyn, and Mahmud Kashgari',
      periodLabel: '10th–12th centuries (c. 940–1212 CE)',
      startYearLabel: 'c. 940 CE',
      endYearLabel: '1212 CE',
      chronologyNote:
        'Karakhanid chronology is verified through numismatic coinage, the architecture of Burana and Uzgen, and firmly dated literary monuments of 1069–1074.',
      ethnicContinuityNote:
        'The Karakhanid Khaganate rested on a union of Chigil, Yaghma, Karluk, and other Turkic tribes. In the 11th century, Mahmud Kashgari explicitly named "Kyrgyz" among the pure Turkic languages; meanwhile, Karakhanid urban and cultural heritage forms part of the shared historical legacy of all Central Asian Turkic peoples, including Kyrgyzstan.',
      summary:
        'Age of the Turkic-Islamic renaissance: capital cities Balasagun (Burana) and Uzgen, Jusup Balasagyn’s "Kutadgu Bilig," Mahmud Kashgari’s "Diwan Lughat al-Turk," and masterpieces of brick architecture.',
      overview: [
        'In the mid-10th century, Central Asia’s first Turkic Islamic state — the Karakhanid Khaganate — emerged and adopted Islam as its state religion (Satuk Bughra Khan, Musa Baytash Bughra Khan). Modern Kyrgyzstan became the political and cultural heart of the khaganate: Balasagun (Burana) in Chuy served as the main capital of the Eastern Karakhanids, and Uzgen as a capital of the Western Karakhanids.',
        'During the 11th–12th centuries, urban planning, piped water systems, bathhouses, madrasas, and monumental baked-brick minarets and mausoleums (Burana, Uzgen, Shah-Fazil) flourished. Two towering scholars from Kyrgyzstan’s soil — Jusup Balasagyn (1069–1070) and Mahmud Kashgari (1072–1074) — laid the foundations of world Turkic literature and scholarship.',
      ],
      politicalSituation:
        'Internally divided into Eastern (Balasagun, Kashgar) and Western (Uzgen, Samarkand) branches, the Karakhanid Khaganate became a vassal of the Qara Khitai (Western Liao) in the mid-12th century and came to an end in 1212.',
      politiesAndTribes: [
        'Eastern Karakhanid Khaganate (Balasagun, Barskhan, Kashgar)',
        'Western Karakhanid Khaganate (Uzgen, Osh, Transoxiana)',
        'Yaghma, Chigil, Karluk, and Turkic-Kyrgyz tribal confederations',
      ],
      culturalTraditionsNote:
        'Turkic-language Islamic scholarship, state ethics of "Kutadgu Bilig," Kufic and Naskh calligraphy, carved terracotta, and carved ganch plasterwork.',
      territories: [
        'Chuy Valley (Balasagun / Kuz Ordo, Navekat)',
        'Fergana — Uzgen, Osh, Safed-Bulan (Jalal-Abad)',
        'Issyk-Kul (Barskhan), Talas (Shelji), Naryn (Kochkor-Bashy)',
      ],
      territoryDescription:
        'The Karakhanid era was one of the most prosperous medieval epochs, uniting northern and southern Kyrgyzstan through refined urban Islamic culture.',
      keyHighlights: [
        'Balasagun (Burana) and Uzgen — the twin capitals of the Karakhanid Khaganate',
        'Jusup Balasagyn ("Kutadgu Bilig," 1069–1070) and Mahmud Kashgari ("Diwan Lughat al-Turk," 1072–1074)',
        'Burana Tower, the three Uzgen mausoleums, and the Shah-Fazil Mausoleum',
      ],
      events: {
        'kara-balasagun-burana': {
          dateLabel: '10th–11th centuries',
          title: 'Prosperity of Balasagun and construction of the Burana Tower',
          summary:
            'Balasagun served as the chief capital of the Eastern Karakhanid Khaganate, crowned at its center by the tall baked-brick Burana Minaret.',
          details: [
            'The city was a major medieval metropolis boasting terracotta water pipes, pottery workshops, bathhouses, and a mint.',
            'Archaeological calculations indicate the Burana Minaret originally stood nearly 45 meters high.',
          ],
          significance:
            'The most famous Islamic-era brick minaret in Kyrgyzstan and a UNESCO World Heritage monument.',
          consequences:
            'Monumental brick architecture, piped water engineering, and coin minting thrived in the Chuy Valley, turning Balasagun into a leading Central Asian seat of learning.',
          imageCaption: 'Burana Tower (Balasagun)',
          location: 'Chuy Region · Balasagun (Tokmok)',
          relatedFigures: ['Satuk Bughra Khan Dynasty', 'Tabghach Bughra Khan'],
          sourceNote: 'UNESCO Silk Road Register, M. E. Masson',
        },
        'kara-kutadgu-diwan': {
          dateLabel: '1069–1074',
          title: 'Writing of "Kutadgu Bilig" and "Diwan Lughat al-Turk"',
          summary:
            'Within five years, two towering scholars of the Karakhanid age composed the two greatest classical works of the Turkic world.',
          details: [
            'In 1069–1070, Jusup Balasagyn articulated a philosophical system of just governance, rule of law, and wisdom in "Kutadgu Bilig."',
            'In 1072–1074, Mahmud Kashgari compiled "Diwan Lughat al-Turk," recording Turkic grammar, the ethnonym Kyrgyz, and a circular world map.',
          ],
          significance:
            'Golden age of Turkic literary language, lexicography, and political philosophy.',
          consequences:
            'Elevated literary Turkic to imperial scholarly status, preserving the 11th-century Kyrgyz language, proverbs, and Tian Shan geography in world manuscripts forever.',
          imageCaption: 'Folio from the "Diwan Lughat al-Turk" manuscript',
          location: 'Balasagun · Kashgar · Baghdad',
          relatedFigures: ['Jusup Balasagyn', 'Mahmud Kashgari'],
          sourceNote: 'Vienna, Cairo, Namangan, and Istanbul manuscript archives',
        },
        'kara-uzgen-shahfazil': {
          dateLabel: '11th–12th centuries',
          title: 'Uzgen Architectural Complex and Shah-Fazil Mausoleum',
          summary:
            'In Uzgen in southern Kyrgyzstan, a minaret and the Northern, Central (1152), and Southern (1186/87) Karakhanid mausoleums were constructed.',
          details: [
            'In the same 11th century, the Shah-Fazil Mausoleum at Safed-Bulan was adorned with intricate interior carved ganch plasterwork.',
            'After the 1141 Battle of Qatwan, the Karakhanids became vassals of the Qara Khitai, ending their rule in the early 13th century.',
          ],
          significance:
            'Pinnacle of medieval monumental architecture in southern Kyrgyzstan.',
          consequences:
            'Established an Islamic architectural school in the Fergana–Osh–Uzgen zone that inspired Chagatai-era mausoleums, including the Talas mausoleum.',
          imageCaption: 'Carved terracotta facade of the Uzgen Mausoleum',
          location: 'Osh Region (Uzgen) · Jalal-Abad Region (Ala-Buka)',
          relatedFigures: ['Nasr ibn Ali', 'Jalal al-Din al-Husayn'],
          sourceNote: 'Architectural studies by B. N. Zasypkin and V. D. Goryacheva',
        },
      },
      figures: {
        'tm-jusup-balasagyn': {
          name: 'Jusup Balasagyn',
          lifespanOrEra: 'c. 1015/1018 – late 11th century',
          leadershipPeriod: 'Awarded the title Khass Hajib (Grand Chamberlain) in 1069–1070',
          role: 'Great poet, philosopher, and state counselor (Khass Hajib)',
          summary:
            'Thinker born and raised in Balasagun who created a Turkic philosophy of state law, wisdom, and justice in his poem "Kutadgu Bilig."',
          biographyNote: [
            'Thoroughly versed in Arabic and Persian sciences, yet deliberately wrote in Turkic so ordinary people could understand.',
            'Presented his poem in Kashgar to Tabghach Bughra Khan, earning the high court rank of "Ulugh Khass Hajib" (Chief Counselor).',
          ],
          achievement:
            '"Kutadgu Bilig" ("Wisdom of Royal Glory") — the first encyclopedic ethical epic of the Turkic peoples.',
          significance:
            'Today Kyrgyzstan’s National University and the 1,000-som banknote proudly bear his name.',
          relatedEvents: ['Composition of "Kutadgu Bilig" (1069–1070)'],
          sourceNote: 'Vienna, Cairo, and Namangan manuscripts of "Kutadgu Bilig"',
        },
        'tm-mahmud-kashgari': {
          name: 'Mahmud Kashgari (Barskhani)',
          lifespanOrEra: '11th century (c. 1029–1101)',
          leadershipPeriod: '11th c. (scholar of Karakhanid dynastic lineage)',
          role: 'Founder of Turkology, lexicographer, and cartographer',
          summary:
            'Scholar hailing from Barskhan on the Issyk-Kul shore, author of the "Diwan Lughat al-Turk" compendium and the first map of the Turkic world.',
          biographyNote: [
            'Traveled for years among Turkic tribes, collecting vocabulary, proverbs, and folklore of Kyrgyz, Oghuz, Kipchak, and Chigil dialects.',
            'Placed Issyk-Kul, Barskhan, and Balasagun near the center of his world map.',
          ],
          achievement:
            'Founded comparative Turkology and drew the 11th-century ethnographic world map.',
          significance:
            'Preserved exact 11th-century written evidence of the Kyrgyz language and ethnonym.',
          relatedEvents: ['Compilation of "Diwan Lughat al-Turk" (1072–1074)'],
          sourceNote: 'Istanbul Millet Library, 1266 manuscript copy',
        },
        'tm-nasr-ibn-ali': {
          name: 'Nasr ibn Ali (Arslan Ilig)',
          lifespanOrEra: 'Second half of 10th c. – 1012/1013',
          leadershipPeriod: '992–1012 (ruler who made Uzgen his capital)',
          role: 'Karakhanid ruler (Ilig-Khan)',
          summary:
            'Ruler who made Uzgen his royal residence and fortified the Western Karakhanid capital, linked with the Central Uzgen Mausoleum.',
          biographyNote: [
            'Captured the Samanid capital Bukhara in 999, uniting Transoxiana with the Karakhanid realm.',
            'Died in Uzgen in 1012–1013, cementing the city’s historical stature.',
          ],
          achievement:
            'Transformed Uzgen into a premier political and architectural center of Central Asia.',
          significance:
            'One of the historical founders of the Karakhanid architectural complex in southern Kyrgyzstan.',
          relatedEvents: ['Founding of the Uzgen Architectural Complex'],
          sourceNote: 'V. V. Bartold, numismatics of the Uzgen mint',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Traditional Clothing',
          summary:
            'Urban Turkic-Islamic fashion featured long silk and cotton robes, turbans, or tall caps, while nomadic districts wore felt kalpaks and tebetei hats.',
          details: [
            '"Kutadgu Bilig" describes court dress etiquette and the symbolism of wearing belts.',
            'Stitched leather soft boots (maasy-kepich) and patterned textiles flourished.',
          ],
          evidenceNote: '"Kutadgu Bilig" and Uzgen–Burana ceramic depictions.',
          imageCaption: 'Literary record of court and popular culture from the era of "Kutadgu Bilig"',
        },
        housing: {
          title: 'Dwellings and Urban Architecture',
          summary:
            'Baked-brick minarets, mausoleums, public hammam bathhouses, terracotta water pipes, and courtyard homes testify to medieval urban sophistication.',
          details: [
            'Stone-and-brick paved streets and ceramic water-supply conduits have been excavated in Balasagun.',
            'Carved terracotta and ganch stucco adorned the monuments of Uzgen and Shah-Fazil.',
          ],
          evidenceNote: 'Excavations at Burana, Uzgen, and Safed-Bulan.',
          imageCaption: 'Carved terracotta bricks of the Uzgen Mausoleum',
        },
        food: {
          title: 'Food and Daily Fare',
          summary:
            'Glazed ceramic platters held pilaf and porridges alongside tandoor flatbreads, meat, dairy, melons, grapes, tea, and sherbet.',
          details: [
            'Mahmud Kashgari’s dictionary records dozens of Turkic food names (tutmach, kaimak, kurut, and fried breads akin to boorsok).',
            'Abundant walnut, apricot, and grain remains were found in Balasagun excavations.',
          ],
          evidenceNote: 'Lexicon of "Diwan Lughat al-Turk" and Burana ceramics.',
          imageCaption: 'Medieval pottery vessels unearthed at Balasagun',
        },
        traditions: {
          title: 'Customs and Hospitality',
          summary:
            'Nomadic Turkic hospitality blended with Islamic ethics (kut, modesty, justice), codified in moral treatises such as "Kutadgu Bilig."',
          details: [
            'Proverbs preserved by Mahmud Kashgari stress honoring guests, respecting elders, and keeping one’s word.',
            'Erecting richly ornamented dynastic mausoleums attained state prominence.',
          ],
          evidenceNote: 'Texts of "Kutadgu Bilig" and "Diwan Lughat al-Turk."',
          imageCaption: 'Interior memorial chamber of the Uzgen Mausoleum',
        },
        cultureReligion: {
          title: 'Culture, Science, and Religion',
          summary:
            'Islam predominated, while madrasas taught Arabic alongside Turkic literature, philosophy, astronomy, and medicine.',
          details: [
            'Arabic script was adapted to Turkic phonetics, supporting scholarly schools in Balasagun and Kashgar.',
            'Geometric girih patterns on Karakhanid minarets reflect advanced mathematical precision.',
          ],
          evidenceNote: 'Manuscripts and Uzgen–Shah-Fazil epigraphy.',
          imageCaption: 'Shah-Fazil Mausoleum — 11th-century monument of Islamic calligraphy',
        },
        economyCrafts: {
          title: 'Economy, Trade, and Crafts',
          summary:
            'Minting silver and copper dirhams, glazed ceramics, glassmaking, silk-and-wool weaving, and caravan commerce drove prosperity.',
          details: [
            'Independent mints operated in Balasagun, Uzgen, and Talas.',
            'Along the Great Silk Road, Chinese porcelain and Iranian glass arrived in exchange for Kyrgyzstan’s silver, horses, and pelts.',
          ],
          evidenceNote: 'B. D. Kochnev’s studies of Karakhanid numismatics.',
          imageCaption: 'Balasagun — Burana Tower along the Great Silk Road',
        },
        tools: {
          title: 'Tools and Technology',
          summary:
            'Foot-powered potter’s wheels, firing kilns, watermills, astronomical instruments, and blacksmithing tools were widespread.',
          details: [
            'Precision measuring instruments and durable ganch mortar enabled tall baked-brick minarets.',
            'Writing on paper with reed qalam pens became standard in administration and schools.',
          ],
          evidenceNote: 'Architectural technology studies of Burana and Uzgen.',
          imageCaption: 'Masterful brickwork of Karakhanid builders',
        },
        military: {
          title: 'Military Organization (General Overview)',
          summary:
            'Relied on the military iqta system and Turkic tribal cavalry guards led by commanders titled "subashy."',
          details: [
            '"Kutadgu Bilig" details the commander’s virtues: courage, discipline, fairness, and strategic foresight.',
            'Fortresses and city walls were built of brick and rammed earth, with horse archers as the core force.',
          ],
          evidenceNote: '"Kutadgu Bilig" (Chapters 40–44) and "Diwan Lughat al-Turk."',
          imageCaption: 'Karakhanid imperial capital — Balasagun',
        },
      },
      locations: {
        'loc-burana': {
          name: 'Balasagun – Burana Complex',
          modernName: 'Near Tokmok City, Chuy Region',
          region: 'Chuy Region',
          description:
            'Eastern Karakhanid capital, Burana Minaret, and archaeological museum.',
        },
        'loc-uzgen': {
          name: 'Uzgen Historical Complex',
          modernName: 'Uzgen City, Osh Region',
          region: 'Osh Region',
          description:
            '11th–12th century minaret and three terracotta Karakhanid mausoleums.',
        },
        'loc-shahfazil': {
          name: 'Shah-Fazil Mausoleum',
          modernName: 'Ala-Buka District, Jalal-Abad Region',
          region: 'Jalal-Abad Region',
          description:
            '11th-century Karakhanid mausoleum famed for carved interior ganch.',
        },
      },
      gallery: {
        'kar-g1': {
          title: 'Burana Tower',
          caption: 'Burana Tower — heart of Balasagun in the Karakhanid era',
          explanation:
            '10th–11th century baked-brick minaret inscribed on the UNESCO World Heritage List.',
          yearOrPeriod: '10th–11th c. CE',
        },
        'kar-g2': {
          title: 'Carved Terracotta of the Uzgen Mausoleum',
          caption: 'Terracotta-carved facade of the Uzgen Mausoleum',
          explanation:
            'Masterpiece of Karakhanid architecture adorned with carved terracotta and Kufic inscriptions.',
          yearOrPeriod: '11th–12th c. CE',
        },
        'kar-g3': {
          title: 'Mahmud Kashgari’s World Map',
          caption: 'Mahmud Kashgari’s map — 11th-century circular world map',
          explanation:
            'Drawn in 1072–1074, placing Issyk-Kul, Barskhan, and Balasagun at the heart of the map.',
          yearOrPeriod: '1072–1074',
        },
        'kar-g4': {
          title: 'Archival Photo of Shah-Fazil Mausoleum',
          caption: 'Archival photograph of Shah-Fazil Mausoleum — Safed-Bulan',
          explanation:
            'Documentary photograph captured by early 20th-century expeditions.',
          yearOrPeriod: '11th c. (early 20th c. archive)',
        },
      },
      facts: [
        'In his 1072–1074 lexicon, Mahmud Kashgari listed "Kyrgyz" among the pure Turkic languages with examples.',
        'Three mausoleums built in successive centuries standing side by side at Uzgen vividly trace medieval architectural evolution.',
        'Jusup Balasagyn’s "Kutadgu Bilig" survives in only three ancient manuscript copies (Vienna, Cairo, and Namangan).',
      ],
      sources: [
        {
          title: 'Jusup Balasagyn — "Kutadgu Bilig" (1069–1070)',
          note: 'Classical poem begun in Balasagun and completed in Kashgar.',
        },
        {
          title: 'Mahmud Kashgari — "Diwan Lughat al-Turk" (1072–1074)',
          note: '11th-century encyclopedia of Turkic languages, history, and geography.',
        },
        {
          title: 'V. D. Goryacheva, B. D. Kochnev — "Medieval Cities of Kyrgyzstan"',
          note: 'Balasagun, Uzgen town sites, and Karakhanid numismatics.',
        },
      ],
    },
  },
  'mongol-period': {
    RU: {
      title: 'Монгольская эпоха',
      shortTitle: 'Монгольская эпоха',
      exhibitionSubtitle:
        'Чагатайский улус, государство Хайду, Моголистан, мавзолей 1334 г. в Таласе и Таш-Рабат XV в.',
      periodLabel: 'XIII–XV века (1218 г. — период Моголистана)',
      startYearLabel: '1218 г.',
      endYearLabel: 'Конец XV в.',
      chronologyNote:
        'События XIII–XV веков основаны на трудах Рашид ад-Дина («Джами ат-таварих»), «Юань ши», Мухаммада Хайдара («Тарих-и Рашиди») и надписи 1334 года на мавзолее Манаса.',
      ethnicContinuityNote:
        'Именно в XIII–XV веках в составе Чагатайского улуса и Моголистана ускорилось смешение алтае-иртышских, енисейских и местных тянь-шаньских тюрко-кыргызских племён, и к концу XV века наступил решающий этап консолидации единого кыргызского народа.',
      summary:
        'Вхождение в Монгольскую империю (1207–1218), Чагатайский улус, государство Хайду и эпоха Моголистана; мавзолей Манаса 1334 года в Таласе, каменный караван-сарай Таш-Рабат XV века в Ат-Башы и этническое сплочение тянь-шаньских кыргызов.',
      overview: [
        'В начале XIII века енисейские кыргызы (1207 г.) вошли мирным путём, а в 1218 году после похода Джебе-нойона Тянь-Шань и Семиречье перешли под власть Монгольской империи. Затем территория современного Кыргызстана вошла в улус второго сына Чингисхана — Чагатая, во второй половине XIII в. стала центральным ядром государства Хайду, а с 1348 года — частью государства Моголистан.',
        'Хотя частые междоусобные войны в эту эпоху разрушили некоторые оседлые города в Чуе и Таласе, были созданы выдающиеся исторические памятники: мавзолей Манаса в Таласе, датируемый 1334 годом, и каменный караван-сарай Таш-Рабат XV века в горах Ат-Башы. Именно в XIII–XV веках кыргызские племена, пришедшие с Енисея, Алтая и Тянь-Шаня, окончательно объединились, вступив в решающую фазу формирования единого кыргызского народа.',
      ],
      politicalSituation:
        'После распада Чагатайского улуса надвое (середина XIV в.) в Восточном Тянь-Шане и Семиречье образовалось ханство Моголистан. Внутри Моголистана кочевые кыргызские племена постепенно набирали политический вес и защищали горные рубежи от походов Тимура (конец XIV в.).',
      politiesAndTribes: [
        'Монгольская империя (с 1218 г.) и Чагатайский улус',
        'Государство Хайду (Таласский курултай 1269 г.)',
        'Моголистан (середина XIV – начало XVI вв.) и кыргызские племена Тянь-Шаня',
      ],
      culturalTraditionsNote:
        'Арабо-персидская эпиграфика (мавзолей Манаса), горное каменное зодчество (Таш-Рабат), ускорение исламизации кыргызов Тянь-Шаня и укрепление генеалогической памяти санжыра.',
      territories: [
        'Чагатайский улус — Талас (курултай 1269 г.), Чуй, Фергана',
        'Моголистан — Тянь-Шань, Нарын (Таш-Рабат), Иссык-Куль, Семиречье',
        'Контактная зона ойратов и кыргызов (Восточный Тянь-Шань)',
      ],
      territoryDescription:
        'В 1269 году в Таласской долине прошёл Таласский курултай, определивший судьбу Чагатайского и Угэдэйского улусов; в XIV–XV вв. большая часть Кыргызстана была известна под названием «Моголистан».',
      keyHighlights: [
        '1269 год — Таласский курултай (образование государства Хайду)',
        '1334 год — возведение мавзолея Манаса (мавзолея Канизак-Хатун) в Таласе',
        'XV век — караван-сарай Таш-Рабат и сплочение кыргызских племён на Тянь-Шане',
      ],
      events: {
        'mongol-chagatai-1218': {
          dateLabel: '1207–1218 гг. · 1269 г.',
          title: 'Начало монгольской эпохи и Таласский курултай',
          summary:
            'В 1218 году Джебе-нойон вошёл на Тянь-Шань, и край вошёл в Монгольскую империю; в 1269 году в Таласе состоялся курултай, основавший государство Хайду.',
          details: [
            'На Таласском курултае 1269 года представители улусов Чагатая, Угэдэя и Джучи договорились не разорять города и селения.',
            'После этого Хайду более 30 лет управлял независимым государством на Тянь-Шане и в Средней Азии.',
          ],
          significance:
            'Таласская долина стала центром принятия общегосударственных политических решений в Средней Азии.',
          consequences:
            'В Чагатайском улусе был введён запрет на грабёж городов, и торговые центры Таласа, Узгена, Оша и Алмалыка временно начали восстанавливаться.',
          imageCaption: 'Панорама Таласской долины',
          location: 'Таласская долина · Енисей · Тянь-Шань',
          relatedFigures: ['Хайду-хан'],
          sourceNote: 'Рашид ад-Дин «Джами ат-таварих», К. И. Петров',
        },
        'mongol-manas-kumbez-1334': {
          dateLabel: '1334 год (734 г. хиджры)',
          title: 'Возведение мавзолея Манаса (Талас)',
          summary:
            'В Таласской долине в честь дочери эмира Абуки Канизак-Хатун (в народной традиции — мавзолей Манаса) был построен высокий портальный мавзолей из резного кирпича.',
          details: [
            'Надпись на фасаде мавзолея сохранилась в арабской графике; постройка относится к 1334 году.',
            'Народная память бережно чтила этот священный памятник с именем великого богатыря Манаса и хранила его из поколения в поколение.',
          ],
          significance:
            'Один из самых прекрасно сохранившихся терракотово-кирпичных мавзолеев чагатайской эпохи в Средней Азии.',
          consequences:
            'На протяжении веков мавзолей служил духовным очагом Таласской долины и укреплял национальную память кыргызского народа, связанную с эпосом «Манас».',
          imageCaption: 'Мавзолей Манаса 1334 года (Талас)',
          location: 'Таласская область · Манас Ордо',
          relatedFigures: ['Канизак-Хатун (по исторической надписи)', 'Манас-баатыр (по эпической традиции)'],
          sourceNote: 'Эпиграфические исследования М. Е. Массона, А. М. Беленицкого',
        },
        'mongol-tash-rabat-xv': {
          dateLabel: 'XV век',
          title: 'Строительство караван-сарая Таш-Рабат',
          summary:
            'Монументальный каменный караван-сарай Таш-Рабат в высокогорном ущелье Кара-Коюн в Нарыне, предположительно построенный в правление могольского хана Мухаммада.',
          details: [
            'Караван-сарай состоит из 31 помещения и центрального купольного зала, искусно сложенных из природных каменных плит.',
            'В книге Мухаммада Хайдара Дулати «Тарих-и Рашиди» упоминается именно этот рабат в Ат-Башы.',
          ],
          significance:
            'Живой памятник монументального каменного зодчества эпохи Моголистана на Тянь-Шане.',
          consequences:
            'Через Внутренний Тянь-Шань оживилась караванная торговля по линии Кашгар — Фергана — Чуй, а кыргызские племенные союзы в те же годы начали обретать политический перевес в горных долинах.',
          imageCaption: 'Караван-сарай Таш-Рабат, XV в.',
          location: 'Нарынская область · Ат-Башинский район',
          relatedFigures: ['Мухаммад-хан (Моголистан)'],
          sourceNote: '«Тарих-и Рашиди» (XVI в.), отдел архитектуры НАН КР',
        },
      },
      figures: {
        'mongol-khaidu': {
          name: 'Хайду-хан',
          lifespanOrEra: 'Около 1235–1301 гг.',
          leadershipPeriod: '1269–1301 гг.',
          role: 'Правитель государства Хайду в Средней Азии (инициатор Таласского курултая)',
          summary:
            'Внук Угэдэй-хана, созвавший в 1269 году курултай в Таласской долине и установивший кочево-городское равновесие на Тянь-Шане и в Чуй-Таласе.',
          biographyNote: [
            'Хайду-хан создал государство, независимое от империи Юань Хубилая, и более 30 лет правил Тянь-Шанем.',
            'На Таласском курултае добился решений о запрете грабежа городского населения и введении упорядоченных налогов.',
          ],
          achievement:
            'Во второй половине XIII века создал условия для сохранения городов Тянь-Шаня и оживления торговли.',
          significance:
            'Таласская и Чуйская долины Кыргызстана являлись центральным регионом его государства.',
          relatedEvents: ['Таласский курултай 1269 года'],
          sourceNote: 'Рашид ад-Дин «Джами ат-таварих», рассказы Марко Поло',
        },
        'mongol-muhammad-khan': {
          name: 'Мухаммад-хан (Моголистан)',
          lifespanOrEra: 'Начало XV века (до ~1416 г.)',
          leadershipPeriod: '1408–1416 гг.',
          role: 'Хан Моголистана — правитель, связываемый со строительством Таш-Рабата',
          summary:
            'Хан Моголистана, упомянутый в книге Мухаммада Хайдара «Тарих-и Рашиди» как строитель каменного рабата (караван-сарая) в Ат-Башы и покровитель исламской культуры.',
          biographyNote: [
            'Он обеспечивал безопасность караванных дорог в Чуе и на Тянь-Шане и поддерживал исламское образование.',
            'В том же XV веке наряду с моголами кыргызские племена начали выступать на Тянь-Шане как самостоятельная политическая сила.',
          ],
          achievement:
            'Остался в исторических источниках благодаря строительству караван-сарая Таш-Рабат.',
          significance:
            'Содействовал оживлению Шёлкового пути через горы Ат-Башы в XV веке.',
          relatedEvents: ['Строительство караван-сарая Таш-Рабат'],
          sourceNote: 'Мухаммад Хайдар Дулати, «Тарих-и Рашиди»',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Традиционная одежда',
          summary:
            'Носили длинные монголо-тюркские чепкены с запахом слева направо (или двуполые), женские головные уборы типа богтака, а также ранние формы кыргызских войлочных колпаков.',
          details: [
            'Зимой от суровых горных морозов защищали меховые шубы (ичик) и овчинные тулупы.',
            'Воины носили кожаные и пластинчатые (ламеллярные) доспехи.',
          ],
          evidenceNote: 'Миниатюры, записки Рубрука/Марко Поло и горная этнография.',
          imageCaption: 'Памятник XIV века — архивный вид мавзолея Манаса',
        },
        housing: {
          title: 'Жилище и каменные караван-сараи',
          summary:
            'Хотя почти всё население Моголистана кочевало в круглых войлочных юртах, на караванных трактах строились прочные каменные комплексы, подобные Таш-Рабату.',
          details: [
            'Внутренний зал Таш-Рабата перекрывался куполом, а более 30 комнат в зимние метели вмещали около сотни путников.',
            'В ряде долин продолжали строиться каменные зимовки.',
          ],
          evidenceNote: 'Архитектурные обмеры комплекса Таш-Рабат.',
          imageCaption: 'Сложенные из камня стены и купол Таш-Рабата',
        },
        food: {
          title: 'Питание и быт',
          summary:
            'У кочевых племён главное место занимали мясо, курут, кумыс и похлёбка из проса, а на караван-сараях шёл обмен чая, сухофруктов и хлеба.',
          details: [
            'В дальних походах основной пищей были сушёное вяленое мясо и толокно (талкан).',
            'На отдалённых джайлоо совершенствовались способы длительного хранения молочных продуктов.',
          ],
          evidenceNote: 'Гильом де Рубрук, Ибн Баттута и «Тарих-и Рашиди».',
          imageCaption: 'Высокогорная долина Кара-Коюн в Ат-Башы',
        },
        traditions: {
          title: 'Обычаи и курултай',
          summary:
            'Укреплялись кочевая политическая традиция поднятия хана на белой кошме при избрании, созыв курултаев, передача родословных санжыра и искусство певцов-акынов.',
          details: [
            'В те эпохи продолжали формироваться героические мотивы историко-эпического ядра эпоса «Манас».',
            'Внутриплеменные споры разрешались судом биев и старейшин.',
          ],
          evidenceNote: 'Средневековые хроники и кыргызская традиция санжыра.',
          imageCaption: 'Мавзолей Манаса в Таласе — центр народной памяти',
        },
        cultureReligion: {
          title: 'Культура и распространение ислама',
          summary:
            'Принятие ислама монгольской элитой в XIV веке (Тармаширин, Туглук-Тимур) ускорило распространение суфийского и суннитского ислама среди народов Тянь-Шаня.',
          details: [
            'Арабские надписи на мавзолее Манаса свидетельствуют о высоком уровне исламской каллиграфии и архитектуры в Таласе XIV века.',
            'Исламские верования сочетались с традиционными кочевыми обрядами почитания Неба и предков.',
          ],
          evidenceNote: 'Фасадная надпись 1334 г. на мавзолее Манаса, «Тарих-и Рашиди».',
          imageCaption: 'Фасад мавзолея Манаса с арабской эпиграфикой',
        },
        economyCrafts: {
          title: 'Хозяйство, торговля и ремёсла',
          summary:
            'Несмотря на то что войны ослабили часть орошаемых городов, продолжали развиваться скотоводство, охота, горная караванная торговля (через Таш-Рабат) и выделка войлока и кожи.',
          details: [
            'В Моголистане график весенне-осенних перекочёвок точно согласовывался с высотной поясностью гор.',
            'Торговля шёлком, чаем и лошадьми между Кашгаром и Ферганой проходила через Таш-Рабат.',
          ],
          evidenceNote: '«Тарих-и Рашиди» и исследования Таш-Рабата.',
          imageCaption: 'Высокогорные караванные пути Тянь-Шаня',
        },
        tools: {
          title: 'Орудия труда и предметы быта',
          summary:
            'Использовались железные котлы, мельницы, приспособления для валяния войлока, конская сбруя и вьючно-караванные повозки.',
          details: [
            'В горных условиях Кыргызстана при перевозке грузов совершенствовались вьючные сёдла для верблюдов и лошадей.',
            'Печи и световые отверстия в Таш-Рабате показывают уровень средневековой инженерии.',
          ],
          evidenceNote: 'Средневековые раскопки в Таш-Рабате и Таласе.',
          imageCaption: 'Внешняя каменная кладка комплекса Таш-Рабат',
        },
        military: {
          title: 'Военная организация (общая характеристика)',
          summary:
            'Действовала высокомобильная конная военная организация, опиравшаяся на систему десятков, сотен, тысяч и туменов (десять тысяч).',
          details: [
            'Быстрота войск основывалась на том, что каждый воин вёл с собой 2–3 сменных коня.',
            'В XV веке кыргызские отряды прославились отвагой как в составе войск Моголистана, так и при защите своей земли.',
          ],
          evidenceNote: '«Джами ат-таварих», «Зафар-наме» и «Тарих-и Рашиди».',
          imageCaption: 'Комплекс Манас Ордо — колыбель богатырской традиции',
        },
      },
      locations: {
        'loc-tash-rabat': {
          name: 'Таш-Рабат',
          modernName: 'Ат-Башинский район, Нарынская область',
          region: 'Нарынская область',
          description:
            'Каменный караван-сарай XV века, построенный в эпоху Моголистана.',
        },
        'loc-manas-ordo': {
          name: 'Манас Ордо (мавзолей Манаса)',
          modernName: 'Таласский район, Таласская область',
          region: 'Таласская область',
          description:
            'Кирпичный мавзолей 1334 года и национальный комплекс, посвящённый эпосу «Манас».',
        },
      },
      gallery: {
        'mng-g1': {
          title: 'Караван-сарай Таш-Рабат',
          caption: 'Таш-Рабат — каменный дворец XV века в горах Ат-Башы',
          explanation:
            'Построен на высоте 3200 м над уровнем моря и обслуживал караваны Великого Шёлкового пути.',
          yearOrPeriod: 'XV в.',
        },
        'mng-g2': {
          title: 'Мавзолей Манаса (1334 г.)',
          caption: 'Мавзолей Манаса 1334 года в Таласе',
          explanation:
            'Памятник чагатайской эпохи с сохранившейся фасадной резьбой и исторической надписью на арабской графике.',
          yearOrPeriod: '1334 г.',
        },
        'mng-g3': {
          title: 'Фотография мавзолея Манаса начала XX века',
          caption: 'Архивный снимок мавзолея Манаса',
          explanation:
            'Показывает историческое состояние мавзолея до реставрации в начале XX века.',
          yearOrPeriod: 'Начало XX в.',
        },
      },
      facts: [
        'Внутри Таш-Рабата насчитывается 31 помещение; некоторые исследователи предполагают, что его фундамент восходит к несторианскому или буддийскому монастырю X–XI вв., однако нынешний облик относится к эпохе Моголистана XV века.',
        'Стены мавзолея Манаса 1334 года выложены резными жжёными терракотовыми плитами с растительными, геометрическими и эпиграфическими орнаментами.',
      ],
      sources: [
        {
          title: 'Мухаммад Хайдар Дулати — «Тарих-и Рашиди» (XVI в.)',
          note: 'Наиболее достоверный источник о Моголистане, Таш-Рабате и тянь-шаньских кыргызах.',
        },
        {
          title: 'Рашид ад-Дин — «Джами ат-таварих»',
          note: 'Монгольская империя, Чагатайский улус и Таласский курултай 1269 года.',
        },
        {
          title: 'К. И. Петров — «Очерк истории киргизов и Киргизии XIII–XVII вв.»',
          note: 'Процесс этнической консолидации енисейских и тянь-шаньских кыргызов.',
        },
      ],
    },
    EN: {
      title: 'Mongol Era',
      shortTitle: 'Mongol Era',
      exhibitionSubtitle:
        'Chagatai Ulus, Qaidu’s State, Moghulistan, the 1334 Talas mausoleum, and 15th-century Tash-Rabat',
      periodLabel: '13th–15th centuries (1218 – Moghulistan period)',
      startYearLabel: '1218 CE',
      endYearLabel: 'Late 15th c.',
      chronologyNote:
        'Events of the 13th–15th centuries are grounded in Rashid al-Din ("Jami al-Tawarikh"), "Yuan Shi," Muhammad Haidar ("Tarikh-i Rashidi"), and the 1334 inscription on the Manas Mausoleum.',
      ethnicContinuityNote:
        'It was during the 13th–15th centuries within the Chagatai Ulus and Moghulistan that the mingling of Altai-Irtysh, Yenisei, and local Tian Shan Turkic-Kyrgyz tribes accelerated, culminating by the late 15th century in the decisive consolidation of a unified Kyrgyz people.',
      summary:
        'Incorporation into the Mongol Empire (1207–1218), Chagatai Ulus, Qaidu’s State, and the Moghulistan era; the 1334 Manas Mausoleum in Talas, the 15th-century Tash-Rabat stone caravanserai in At-Bashy, and ethnic consolidation of the Tian Shan Kyrgyz.',
      overview: [
        'In the early 13th century the Yenisei Kyrgyz submitted peacefully (1207), and in 1218 following Jebe Noyon’s campaign the Tian Shan and Jetysuu passed under Mongol Empire rule. Modern Kyrgyzstan then became part of the ulus of Chinggis Khan’s second son Chagatai, served in the later 13th century as the heartland of Qaidu’s state, and from 1348 formed part of Moghulistan.',
        'Although frequent internecine wars damaged some sedentary towns in Chuy and Talas, landmark historical monuments were built: the 1334 Manas Mausoleum in Talas and the 15th-century Tash-Rabat stone caravanserai in the At-Bashy mountains. During these 13th–15th centuries, Kyrgyz tribes from the Yenisei, Altai, and Tian Shan merged completely, entering the decisive phase of forming a single Kyrgyz nation.',
      ],
      politicalSituation:
        'After the Chagatai Ulus split in two (mid-14th century), the Moghulistan Khanate arose in the Eastern Tian Shan and Jetysuu. Within Moghulistan, nomadic Kyrgyz tribes steadily gained political weight and defended the mountain passes against Timur’s campaigns (late 14th century).',
      politiesAndTribes: [
        'Mongol Empire (from 1218) and Chagatai Ulus',
        'Qaidu’s State (1269 Talas Kurultai)',
        'Moghulistan (mid-14th – early 16th c.) and Tian Shan Kyrgyz tribes',
      ],
      culturalTraditionsNote:
        'Arabic-Persian epigraphy (Manas Mausoleum), highland stone architecture (Tash-Rabat), accelerated Islamization of Tian Shan Kyrgyz, and strengthening of sanjyra genealogical memory.',
      territories: [
        'Chagatai Ulus — Talas (1269 kurultai), Chuy, Fergana',
        'Moghulistan — Tian Shan, Naryn (Tash-Rabat), Issyk-Kul, Jetysuu',
        'Oirat–Kyrgyz contact zones (Eastern Tian Shan)',
      ],
      territoryDescription:
        'In 1269 the Talas Kurultai decided the fate of all Chagatai and Ögedei appanages in the Talas Valley; in the 14th–15th centuries most of Kyrgyzstan was known as "Moghulistan."',
      keyHighlights: [
        '1269 — Talas Kurultai (founding of Qaidu’s State)',
        '1334 — Construction of the Manas Mausoleum (Kanizak-Khatun Mausoleum) in Talas',
        '15th century — Tash-Rabat caravanserai and unification of Kyrgyz tribes in the Tian Shan',
      ],
      events: {
        'mongol-chagatai-1218': {
          dateLabel: '1207–1218 · 1269',
          title: 'Beginning of the Mongol Era and the Talas Kurultai',
          summary:
            'In 1218 Jebe Noyon entered the Tian Shan, bringing the region into the Mongol Empire; in 1269 a kurultai held in Talas founded Qaidu’s state.',
          details: [
            'At the 1269 Talas Kurultai, envoys of the Chagatai, Ögedei, and Jochi uluses agreed not to pillage settled towns and villages.',
            'Thereafter, Qaidu ruled an independent state across the Tian Shan and Central Asia for more than 30 years.',
          ],
          significance:
            'Made the Talas Valley a central venue for high-level political decisions in Central Asia.',
          consequences:
            'Prohibiting urban pillage within the Chagatai Ulus allowed commercial hubs like Talas, Uzgen, Osh, and Almalyk to temporarily revive.',
          imageCaption: 'Panorama of the Talas Valley',
          location: 'Talas Valley · Yenisei · Tian Shan',
          relatedFigures: ['Qaidu Khan'],
          sourceNote: 'Rashid al-Din "Jami al-Tawarikh," K. I. Petrov',
        },
        'mongol-manas-kumbez-1334': {
          dateLabel: '1334 (734 AH)',
          title: 'Erection of the Manas Mausoleum (Talas)',
          summary:
            'In the Talas Valley, a tall-portaled carved-brick mausoleum was built in honor of Amir Abuka’s daughter Kanizak-Khatun (in popular tradition, the Mausoleum of Manas).',
          details: [
            'Its Arabic-script facade inscription survives intact, dating the edifice to 1334.',
            'Folk memory revered this sacred mausoleum under the name of the great epic hero Manas across generations.',
          ],
          significance:
            'One of the best-preserved terracotta-and-brick mausoleums of the Chagatai era in Central Asia.',
          consequences:
            'Became a centuries-old spiritual focal point in the Talas Valley, reinforcing the Kyrgyz people’s national memory tied to the Epic of Manas.',
          imageCaption: 'The 1334 Manas Mausoleum (Talas)',
          location: 'Talas Region · Manas Ordo',
          relatedFigures: ['Kanizak-Khatun (per historical inscription)', 'Hero Manas (per epic tradition)'],
          sourceNote: 'Epigraphic studies by M. E. Masson and A. M. Belenitsky',
        },
        'mongol-tash-rabat-xv': {
          dateLabel: '15th century',
          title: 'Construction of the Tash-Rabat Caravanserai',
          summary:
            'Monumental stone caravanserai Tash-Rabat in the high Kara-Koyun gorge of Naryn, thought to have been built under Moghulistan’s Muhammad Khan.',
          details: [
            'The complex comprises 31 chambers around a central domed hall skillfully built from natural stone slabs.',
            'Muhammad Haidar Dughlat’s "Tarikh-i Rashidi" specifically mentions this rabat in At-Bashy.',
          ],
          significance:
            'Living monument of grand highland stone architecture from Moghulistan in the Tian Shan.',
          consequences:
            'Caravan commerce along the Kashgar–Fergana–Chuy corridor through the Inner Tian Shan revived, while Kyrgyz tribal unions began gaining political ascendancy in the mountain valleys.',
          imageCaption: 'Tash-Rabat caravanserai, 15th century',
          location: 'Naryn Region · At-Bashy District',
          relatedFigures: ['Muhammad Khan (Moghulistan)'],
          sourceNote: '"Tarikh-i Rashidi" (16th c.), NAS KR Architecture Department',
        },
      },
      figures: {
        'mongol-khaidu': {
          name: 'Qaidu Khan',
          lifespanOrEra: 'c. 1235–1301',
          leadershipPeriod: '1269–1301',
          role: 'Ruler of Qaidu’s State in Central Asia (initiator of the Talas Kurultai)',
          summary:
            'Grandson of Ögedei Khan who convened the 1269 kurultai in the Talas Valley and established a balance between nomads and towns across Tian Shan and Chuy–Talas.',
          biographyNote: [
            'Built a realm independent of Kublai’s Yuan Empire, ruling the Tian Shan for over three decades.',
            'At the Talas Kurultai secured resolutions protecting urban populations from raids and introducing regular taxation.',
          ],
          achievement:
            'Created conditions in the second half of the 13th century for Tian Shan cities to endure and trade to revive.',
          significance:
            'Kyrgyzstan’s Talas and Chuy valleys formed the core heartland of his state.',
          relatedEvents: ['1269 Talas Kurultai'],
          sourceNote: 'Rashid al-Din "Jami al-Tawarikh," Marco Polo’s travels',
        },
        'mongol-muhammad-khan': {
          name: 'Muhammad Khan (Moghulistan)',
          lifespanOrEra: 'Early 15th century (until c. 1416)',
          leadershipPeriod: '1408–1416',
          role: 'Khan of Moghulistan — ruler associated with building Tash-Rabat',
          summary:
            'Moghulistan Khan credited in Muhammad Haidar’s "Tarikh-i Rashidi" with constructing the stone rabat (caravanserai) in At-Bashy and strengthening Islamic culture.',
          biographyNote: [
            'Secured caravan roads across Chuy and the Tian Shan and patronized Islamic learning.',
            'During this 15th century, Kyrgyz tribes emerged alongside the Moghuls as an independent political force in the Tian Shan.',
          ],
          achievement:
            'Remembered in historical chronicles for commissioning the Tash-Rabat caravanserai.',
          significance:
            'Contributed to the 15th-century revival of the Silk Road through the At-Bashy mountains.',
          relatedEvents: ['Construction of the Tash-Rabat Caravanserai'],
          sourceNote: 'Muhammad Haidar Dughlat, "Tarikh-i Rashidi"',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Traditional Clothing',
          summary:
            'Long Mongol-Turkic caftans wrapping left-to-right (or double-breasted), tall female boghtaq-style headdresses, and early forms of Kyrgyz felt kalpaks were worn.',
          details: [
            'In winter, fur-lined ichik coats and sheepskin tons shielded against severe highland cold.',
            'Warriors wore leather and lamellar metal-plate armor.',
          ],
          evidenceNote: 'Miniatures, Rubruck/Marco Polo accounts, and highland ethnography.',
          imageCaption: '14th-century monument — archival view of the Manas Mausoleum',
        },
        housing: {
          title: 'Dwellings and Stone Caravanserais',
          summary:
            'While nearly the entire population of Moghulistan moved with round felt yurts, sturdy stone complexes like Tash-Rabat stood along caravan passes.',
          details: [
            'Tash-Rabat’s domed central hall and over 30 rooms could shelter nearly a hundred travelers during winter blizzards.',
            'Stone winter dwellings continued in use in several valleys.',
          ],
          evidenceNote: 'Architectural surveys of the Tash-Rabat complex.',
          imageCaption: 'Dry-fitted stone walls and dome of Tash-Rabat',
        },
        food: {
          title: 'Food and Daily Fare',
          summary:
            'Meat, kurut, kumis, and millet porridge dominated nomadic diets, while tea, dried fruit, and bread changed hands at caravanserais.',
          details: [
            'On long campaigns, dried cured meat and roasted flour (talkan) served as staple rations.',
            'High-pasture communities refined techniques for long-term dairy preservation.',
          ],
          evidenceNote: 'William of Rubruck, Ibn Battuta, and "Tarikh-i Rashidi."',
          imageCaption: 'Kara-Koyun high pasture valley in At-Bashy',
        },
        traditions: {
          title: 'Customs and the Kurultai',
          summary:
            'Raising a newly elected khan upon a white felt rug, convening kurultais, reciting sanjyra genealogies, and akyn oral poetry grew stronger.',
          details: [
            'Heroic motifs forming the historical-epic core of the Epic of Manas continued crystallizing during these centuries.',
            'Intra-tribal disputes were settled before councils of biys and elders.',
          ],
          evidenceNote: 'Medieval chronicles and Kyrgyz sanjyra traditions.',
          imageCaption: 'Manas Mausoleum in Talas — hearth of folk memory',
        },
        cultureReligion: {
          title: 'Culture and Spread of Islam',
          summary:
            'The conversion of the Mongol elite in the 14th century (Tarmashirin, Tughlugh Timur) accelerated Sufi and Sunni Islam among Tian Shan peoples.',
          details: [
            'Arabic inscriptions on the Manas Mausoleum display refined 14th-century Islamic calligraphy and architecture in Talas.',
            'Islamic practices blended with traditional nomadic reverence for Tengri and ancestors.',
          ],
          evidenceNote: '1334 facade inscription on the Manas Mausoleum, "Tarikh-i Rashidi."',
          imageCaption: 'Facade of the Manas Mausoleum bearing Arabic epigraphy',
        },
        economyCrafts: {
          title: 'Economy, Trade, and Crafts',
          summary:
            'Although wars weakened some irrigated towns, stockbreeding, hunting, mountain caravan trade (via Tash-Rabat), and felt-and-leather crafts continued.',
          details: [
            'In Moghulistan, spring-autumn seasonal migrations followed precise altitudinal mountain schedules.',
            'Silk, tea, and horse trade between Kashgar and Fergana passed through Tash-Rabat.',
          ],
          evidenceNote: '"Tarikh-i Rashidi" and Tash-Rabat research.',
          imageCaption: 'High-mountain caravan trails of the Tian Shan',
        },
        tools: {
          title: 'Tools and Everyday Objects',
          summary:
            'Iron cauldrons, millstones, felt-making implements, horse tack, and pack-caravan carts were in daily use.',
          details: [
            'Specialized pack saddles for camels and horses evolved for Kyrgyzstan’s rugged terrain.',
            'Hearths and light shafts inside Tash-Rabat demonstrate medieval engineering.',
          ],
          evidenceNote: 'Medieval excavations at Tash-Rabat and Talas.',
          imageCaption: 'Exterior stonework of the Tash-Rabat complex',
        },
        military: {
          title: 'Military Organization (General Overview)',
          summary:
            'Operated a highly mobile cavalry decimal system organized into units of ten, hundred, thousand, and ten thousand (tümen).',
          details: [
            'Army speed relied on each soldier bringing two or three spare remounts.',
            'By the 15th century, Kyrgyz contingents gained renown for valor both in Moghulistan armies and defending their own lands.',
          ],
          evidenceNote: '"Jami al-Tawarikh," "Zafarnama," and "Tarikh-i Rashidi."',
          imageCaption: 'Manas Ordo complex — homeland of heroic tradition',
        },
      },
      locations: {
        'loc-tash-rabat': {
          name: 'Tash-Rabat',
          modernName: 'At-Bashy District, Naryn Region',
          region: 'Naryn Region',
          description:
            '15th-century stone caravanserai erected during the Moghulistan era.',
        },
        'loc-manas-ordo': {
          name: 'Manas Ordo (Manas Mausoleum)',
          modernName: 'Talas District, Talas Region',
          region: 'Talas Region',
          description:
            '1334 brick mausoleum and national complex dedicated to the Epic of Manas.',
        },
      },
      gallery: {
        'mng-g1': {
          title: 'Tash-Rabat Caravanserai',
          caption: 'Tash-Rabat — 15th-century stone khansarai in the At-Bashy mountains',
          explanation:
            'Built at 3,200 m above sea level to shelter caravans traversing the Great Silk Road.',
          yearOrPeriod: '15th c.',
        },
        'mng-g2': {
          title: 'Manas Mausoleum (1334)',
          caption: '1334 Manas Mausoleum in Talas',
          explanation:
            'Chagatai-era monument preserving carved facade ornament and Arabic-script historical epigraphy.',
          yearOrPeriod: '1334 CE',
        },
        'mng-g3': {
          title: 'Early 20th-Century Photo of Manas Mausoleum',
          caption: 'Archival photograph of the Manas Mausoleum',
          explanation:
            'Documents the mausoleum’s pre-restoration condition in the early 20th century.',
          yearOrPeriod: 'Early 20th c.',
        },
      },
      facts: [
        'Tash-Rabat contains 31 chambers; some scholars hypothesize its foundations may trace to a 10th–11th century Nestorian or Buddhist monastery, though the standing structure dates to 15th-century Moghulistan.',
        'The walls of the 1334 Manas Mausoleum are faced with carved fired terracotta tiles bearing floral, geometric, and epigraphic motifs.',
      ],
      sources: [
        {
          title: 'Muhammad Haidar Dughlat — "Tarikh-i Rashidi" (16th c.)',
          note: 'Most reliable primary source on Moghulistan, Tash-Rabat, and the Tian Shan Kyrgyz.',
        },
        {
          title: 'Rashid al-Din — "Jami al-Tawarikh"',
          note: 'The Mongol Empire, Chagatai Ulus, and the 1269 Talas Kurultai.',
        },
        {
          title: 'K. I. Petrov — "Outline History of the Kyrgyz and Kirgizia, 13th–17th c."',
          note: 'Ethnic consolidation of the Yenisei and Tian Shan Kyrgyz.',
        },
      ],
    },
  },
};
