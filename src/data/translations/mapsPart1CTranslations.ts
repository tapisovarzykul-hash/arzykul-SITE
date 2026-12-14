import type { EraMapTranslationOverlay } from './timeMachineTranslations';

export const MAPS_PART_1C_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', EraMapTranslationOverlay>
> = {
  'karakhanid-era': {
    RU: {
      mapPeriodHeading:
        'X–XII века (Караханидский каганат: Восточный и Западный каганаты)',
      mapScaleHint: 'Масштабная карта: Центральная Азия — Восточный Туркестан',
      mapScopeNote:
        'Держава Караханидов, принявшая ислам в качестве государственной религии в середине X в., после 1040-х годов разделилась на Восточный (Баласагун — Кашгар) и Западный (Узген — Самарканд) каганаты.',
      borderAccuracyDisclaimer:
        'Ферганская граница между Восточным и Западным Караханидами смещалась в зависимости от политической обстановки. В 1130-х гг. регион перешёл под сюзеренитет кара-китаев (Западного Ляо).',
      zones: {
        'zone-eastern-karakhanid': {
          name: 'Восточный Караханидский каганат (Баласагун — Кашгар)',
          shortMapLabel: 'Восточный Караханидский каганат',
          label: 'Ставка Арслан-хана (Баласагун)',
          controllingPolity:
            'Восточный Караханидский каганат (Баласагун — Кашгар)',
          description:
            'Восточная ветвь державы Караханидов, включавшая столицу Баласагун (известную башней Бурана), Иссык-Куль (Барсхан), Нарын (Ат-Башы, Кочкор), Талас и оазисы Кашгара и Хотана.',
          modernLocation:
            'Северо-Центральный Кыргызстан, Южный Казахстан, Западный Китай (Кашгар — Аксу)',
          modernCountries: ['Кыргызстан', 'Казахстан', 'Китай'],
          modernProvinces: [
            'Чуйская область (Баласагун / Бурана)',
            'Иссык-Кульская область (Барсхан)',
            'Нарынская область (Ат-Башы)',
            'Таласская область',
            'Жамбыл — Алматы (Казахстан)',
            'Синьцзян: Кашгар — Аксу (Китай)',
          ],
          historicalImportance:
            'Центр тюрко-исламского ренессанса, где были созданы «Кутадгу билиг» Юсуфа Баласагуни и «Диван лугат ат-тюрк» Махмуда Кашгари.',
          sources: [
            'Юсуф Баласагуни — «Кутадгу билиг» (1069–1070)',
            'Махмуд Кашгари — «Диван лугат ат-тюрк» (1072–1074)',
            'В. Д. Горячева — раскопки Баласагуна и Бураны',
          ],
        },
        'zone-western-karakhanid': {
          name: 'Западный Караханидский каганат (Узген — Самарканд — Бухара)',
          shortMapLabel: 'Западный каганат (Узген — Мавераннахр)',
          label: 'Ставка Тамгач-хана (Узген / Самарканд)',
          controllingPolity:
            'Западный Караханидский каганат (сначала Узген, затем Самарканд)',
          description:
            'Западное государство Караханидов, охватывавшее Узген в Ферганской долине (первоначальная столица, мавзолеи Караханидов), Ош, Согд, Самарканд и Бухару.',
          modernLocation: 'Южный Кыргызстан, Узбекистан, Северный Таджикистан',
          modernCountries: ['Кыргызстан', 'Узбекистан', 'Таджикистан'],
          modernProvinces: [
            'Ошская область (Узген, Ош)',
            'Джалал-Абадская область',
            'Баткенская область',
            'Фергана — Самарканд — Бухара (Узбекистан)',
            'Согдийская область (Таджикистан)',
          ],
          historicalImportance:
            'В XI–XII вв. город Узген дважды становился столицей Западных Караханидов, где были возведены шедевры архитектуры Центральной Азии.',
          sources: [
            'Б. Д. Кочнев — нумизматика Караханидов',
            'Е. А. Давидович — история Узгена',
          ],
        },
        'zone-neighbor-seljuk-ghaznavid': {
          name: 'Соседние державы Великих Сельджуков и Газневидов (южнее Амударьи)',
          shortMapLabel: 'Рубеж Сельджуков / Газневидов',
          label: 'Соседнее государство / регион',
          controllingPolity:
            'Газневиды (нач. XI в.) → Султанат Великих Сельджуков (XI–XII вв.)',
          description:
            'Земли Хорасана и Афганистана южнее Амударьи; с конца XI в. сельджукские султаны (Мелик-шах, Санджар) оказывали политическое влияние на Западных Караханидов.',
          modernLocation: 'Туркменистан, Северный Афганистан, Хорасан',
          modernCountries: ['Туркменистан', 'Афганистан'],
          modernProvinces: [
            'Направление Мерв / Амуль',
            'Северный Афганистан (Балх)',
          ],
          historicalImportance:
            'В Катванской битве 1141 г. сельджукско-караханидская коалиция потерпела поражение от кара-китаев, что открыло новую политическую эпоху в регионе.',
          sources: [
            'Ибн аль-Асир',
            'В. В. Бартольд — «Туркестан в эпоху монгольского нашествия»',
          ],
        },
      },
      markers: {
        'm-balasagun': {
          name: 'Баласагун (Бурана)',
          modernEquivalent: 'Близ города Токмок, Чуйская область (Кыргызстан)',
          periodNote: 'X–XII вв.',
          description:
            'Столица Караханидского каганата; здесь сохранилась башня Бурана XI в. и родина Юсуфа Баласагуни.',
        },
        'm-uzgen': {
          name: 'Узген (Юзкент)',
          modernEquivalent: 'Город Узген, Ошская область (Кыргызстан)',
          periodNote: 'XI–XII вв.',
          description:
            'Столица ханов Западного Караханидского каганата; сохранился средневековый комплекс из трёх мавзолеев и минарета.',
        },
        'm-osh-karakhanid': {
          name: 'Ош (Ханабад — караханидский город)',
          modernEquivalent: 'Город Ош (Кыргызстан)',
          periodNote: 'X–XII вв.',
          description:
            'Крупный город Восточной Ферганы, упомянутый аль-Истахри и Якутом аль-Хамави, с памятником Асафа ибн Бурхия.',
        },
        'm-manas-gunbez': {
          name: 'Кен-Кол / Таласский город',
          modernEquivalent: 'Таласская область (Кыргызстан)',
          periodNote: 'Архитектурная традиция XI–XII вв.',
          description:
            'Таласские центры караханидского зодчества с резной терракотой и орнаментальной кирпичной кладкой.',
        },
        'm-kashgar-karakhanid': {
          name: 'Кашгар (Ордо-Кент)',
          modernEquivalent: 'Город Кашгар, Синьцзян (Китай)',
          periodNote: 'X–XII вв.',
          description:
            'Вторая главная столица Караханидов со времён Сатук Бугра-хана и родина Махмуда Кашгари.',
        },
        'm-safid-bulon': {
          name: 'Сафид-Булон (Шах-Фазиль)',
          modernEquivalent: 'Ала-Букинский район, Джалал-Абадская область (Кыргызстан)',
          periodNote: 'XI в.',
          description:
            'Мавзолей Шах-Фазиль эпохи Караханидов, украшенный уникальной резьбой по ганчу.',
        },
      },
      routes: {
        'r-karakhanid-artery': {
          name: 'Центральный караванный путь Караханидов (Узген — Баласагун — Кашгар)',
          periodNote: 'X–XII вв.',
          description:
            'Политическая, научная и торговая магистраль, связывавшая столицу Западных Караханидов Узген со столицами Восточных Караханидов Баласагуном (Бураной) и Кашгаром.',
          relatedPolity: 'Восточный и Западный Караханидские каганаты',
          sourceNote: 'Махмуд Кашгари — «Диван лугат ат-тюрк», В. Д. Горячева',
        },
      },
      thenAndNow: {
        'tn-kar-1': {
          historicalName: 'Баласагун (Куз-Ордо)',
          modernName: 'Археологический комплекс Бурана (Чуйская обл., Токмок)',
          changeSummary:
            'На месте древней столицы ныне расположен государственный историко-архитектурный музей-заповедник Кыргызстана.',
        },
        'tn-kar-2': {
          historicalName: 'Юзкент / Узген (столица Западных Караханидов)',
          modernName: 'Город Узген (Ошская область)',
          changeSummary:
            'Древняя столица по сей день сохраняет имя Узген и знаменита мавзолеями XI–XII веков.',
        },
        'tn-kar-3': {
          historicalName: 'Восточные и Западные Караханиды',
          modernName:
            'Кыргызстан + Узбекистан + Южный Казахстан + Кашгар (Китай)',
          changeSummary:
            'Тюрко-исламское культурно-политическое пространство, соединявшее через Тянь-Шань Баласагун, Кашгар, Узген и Самарканд.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Чуй (Баласагун)',
            'Ош (Узген, Ош)',
            'Джалал-Абад (Шах-Фазиль)',
            'Иссык-Куль (Барсхан)',
            'Талас',
            'Нарын',
          ],
          relationshipType: 'Узловой центр обоих Караханидских каганатов',
          explanation:
            'В эпоху Караханидов Северный Кыргызстан был центром Восточного каганата (Баласагун), а Южный Кыргызстан — Западного каганата (Узген).',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: ['Самарканд', 'Бухара', 'Ташкент', 'Ферганская долина'],
          relationshipType: 'Мавераннахрская часть Западного Караханидского каганата',
          explanation:
            'После Узгена главной столицей Западных Караханидов стал Самарканд в тесной связи с Ферганской долиной.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: [
            'Жамбыл (Тараз)',
            'Алматы (Семиречье)',
            'Туркестан (рубеж Сырдарьи)',
          ],
          relationshipType: 'Северо-западные земли Восточного каганата',
          explanation:
            'Тараз (мавзолеи Айша-Биби, Карахана) развивался в единой государственной сети с Баласагуном.',
        },
        Кытай: {
          countryName: 'Китай',
          modernRegions: ['Кашгар', 'Аксу', 'Яркенд — Хотан (Синьцзян)'],
          relationshipType: 'Вторая опора Восточного Караханидского каганата',
          explanation:
            'Кашгар наряду с Баласагуном являлся равноправным столичным городом Восточных Караханидов.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: ['Согдийская область (Худжанд, Пенджикент)', 'направление Гиссара'],
          relationshipType: 'Южные долины Западного Караханидского каганата',
          explanation:
            'Города Северного Таджикистана входили в мавераннахрские владения Караханидов.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Чуй — Семиречье — Прибалхашье)',
          explanation:
            'К северу от Баласагуна простиралось Семиречье (Казахстан), граничившее позднее с Кипчакской степью.',
        },
        Түштүк: {
          title: 'Южное направление (Узген — Фергана — Алай — Кашгар)',
          explanation:
            'Через Узген поддерживалась связь Восточного и Западного каганатов, а алайские перевалы вели к оазисам Кашгара и Хотана.',
        },
        Чыгыш: {
          title: 'Восточное направление (Иссык-Куль — Бедел — Кашгар)',
          explanation:
            'От Иссык-Куля через перевалы Бедел и Торугарт Восточные Караханиды правили вплоть до Кашгара и Аксу в современном Китае.',
        },
        Батыш: {
          title: 'Западное направление (Мавераннахр: Самарканд — Бухара)',
          explanation:
            'Равнины современных Узбекистана и Таджикистана составляли ядро Западного каганата, граничившего по Амударье с Сельджуками.',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        '10th–12th centuries (Karakhanid Khaganate: Eastern and Western Khaganates)',
      mapScaleHint: 'Central Asia – Eastern Turkestan macro map',
      mapScopeNote:
        'After adopting Islam as state religion in the mid-10th century, the Karakhanid Empire divided in the 1040s into the Eastern Khaganate (Balasagun–Kashgar) and Western Khaganate (Uzgen–Samarkand).',
      borderAccuracyDisclaimer:
        'The Fergana frontier between the Eastern and Western Karakhanids shifted with political events. In the 1130s the region came under Qara Khitai (Western Liao) suzerainty.',
      zones: {
        'zone-eastern-karakhanid': {
          name: 'Eastern Karakhanid Khaganate (Balasagun – Kashgar)',
          shortMapLabel: 'Eastern Karakhanid Khaganate',
          label: 'Arslan Khan Capital (Balasagun)',
          controllingPolity:
            'Eastern Karakhanid Khaganate (Balasagun – Kashgar)',
          description:
            'Eastern branch of the Karakhanid state embracing the capital Balasagun (famous for Burana Tower), Issyk-Kul (Barskhan), Naryn (At-Bashy, Kochkor), Talas, and the Kashgar–Khotan oases.',
          modernLocation:
            'North-Central Kyrgyzstan, Southern Kazakhstan, Western China (Kashgar – Aksu)',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan', 'China'],
          modernProvinces: [
            'Chuy Region (Balasagun / Burana)',
            'Issyk-Kul Region (Barskhan)',
            'Naryn Region (At-Bashy)',
            'Talas Region',
            'Jambyl – Almaty (Kazakhstan)',
            'Xinjiang: Kashgar – Aksu (China)',
          ],
          historicalImportance:
            'Seat of the Turkic-Islamic renaissance that produced Yusuf Balasaguni’s "Kutadgu Bilig" and Mahmud al-Kashgari’s "Diwan Lughat al-Turk".',
          sources: [
            'Yusuf Balasaguni — "Kutadgu Bilig" (1069–1070)',
            'Mahmud al-Kashgari — "Diwan Lughat al-Turk" (1072–1074)',
            'V. D. Goryacheva — excavations of Balasagun and Burana',
          ],
        },
        'zone-western-karakhanid': {
          name: 'Western Karakhanid Khaganate (Uzgen – Samarkand – Bukhara)',
          shortMapLabel: 'Western Karakhanids (Uzgen – Transoxiana)',
          label: 'Tamghach Khan Capital (Uzgen / Samarkand)',
          controllingPolity:
            'Western Karakhanid Khaganate (first Uzgen, later Samarkand)',
          description:
            'Western Karakhanid realm encompassing Uzgen in the Fergana Valley (early capital with Karakhanid mausoleums), Osh, Sogd, Samarkand, and Bukhara.',
          modernLocation: 'Southern Kyrgyzstan, Uzbekistan, Northern Tajikistan',
          modernCountries: ['Kyrgyzstan', 'Uzbekistan', 'Tajikistan'],
          modernProvinces: [
            'Osh Region (Uzgen, Osh)',
            'Jalal-Abad Region',
            'Batken Region',
            'Fergana – Samarkand – Bukhara (Uzbekistan)',
            'Sughd Region (Tajikistan)',
          ],
          historicalImportance:
            'In the 11th–12th centuries, Uzgen twice served as capital of the Western Karakhanids, witnessing architectural masterpieces of Central Asia.',
          sources: [
            'B. D. Kochnev — Karakhanid numismatics',
            'E. A. Davidovich — history of Uzgen',
          ],
        },
        'zone-neighbor-seljuk-ghaznavid': {
          name: 'Neighboring Great Seljuk & Ghaznavid Empires (South of Amu Darya)',
          shortMapLabel: 'Seljuk / Ghaznavid Frontier',
          label: 'Neighboring state / region',
          controllingPolity:
            'Ghaznavids (early 11th c.) → Great Seljuk Sultanate (11th–12th c.)',
          description:
            'Khorasan and Afghanistan south of the Amu Darya; from the late 11th century Seljuk sultans (Malik-Shah, Sanjar) exercised political influence over the Western Karakhanids.',
          modernLocation: 'Turkmenistan, Northern Afghanistan, Khorasan',
          modernCountries: ['Turkmenistan', 'Afghanistan'],
          modernProvinces: [
            'Merv / Amul corridor',
            'Northern Afghanistan (Balkh)',
          ],
          historicalImportance:
            'At the 1141 Battle of Qatwan, the Seljuk–Karakhanid coalition was defeated by the Qara Khitai, ushering in a new regional order.',
          sources: [
            'Ibn al-Athir',
            'V. V. Barthold — "Turkestan Down to the Mongol Invasion"',
          ],
        },
      },
      markers: {
        'm-balasagun': {
          name: 'Balasagun (Burana)',
          modernEquivalent: 'Near Tokmok, Chuy Region (Kyrgyzstan)',
          periodNote: '10th–12th centuries',
          description:
            'Capital of the Karakhanid Khaganate; home to the 11th-century Burana minaret and birthplace of Yusuf Balasaguni.',
        },
        'm-uzgen': {
          name: 'Uzgen (Yuzkent)',
          modernEquivalent: 'Uzgen City, Osh Region (Kyrgyzstan)',
          periodNote: '11th–12th centuries',
          description:
            'Capital of the Western Karakhanid rulers, preserving a medieval ensemble of three mausoleums and a minaret.',
        },
        'm-osh-karakhanid': {
          name: 'Osh (Khanabad – Karakhanid City)',
          modernEquivalent: 'Osh City (Kyrgyzstan)',
          periodNote: '10th–12th centuries',
          description:
            'Major Eastern Fergana city noted by al-Istakhri and Yaqut al-Hamawi, featuring the Asaf ibn Burhiya monument.',
        },
        'm-manas-gunbez': {
          name: 'Ken-Kol / Talas Town',
          modernEquivalent: 'Talas Region (Kyrgyzstan)',
          periodNote: '11th–12th c. architectural tradition',
          description:
            'Talas centers of Karakhanid baked-brick and carved terracotta architecture.',
        },
        'm-kashgar-karakhanid': {
          name: 'Kashgar (Ordo-Kent)',
          modernEquivalent: 'Kashgar City, Xinjiang (China)',
          periodNote: '10th–12th centuries',
          description:
            'Second major Karakhanid capital since Satuq Bughra Khan and homeland of Mahmud al-Kashgari.',
        },
        'm-safid-bulon': {
          name: 'Safid-Bulon (Shah-Fazil)',
          modernEquivalent: 'Ala-Buka District, Jalal-Abad Region (Kyrgyzstan)',
          periodNote: '11th century',
          description:
            'Shah-Fazil Mausoleum of the Karakhanid era, renowned for intricate carved stucco (ganch) decoration.',
        },
      },
      routes: {
        'r-karakhanid-artery': {
          name: 'Central Karakhanid Caravan Highway (Uzgen – Balasagun – Kashgar)',
          periodNote: '10th–12th centuries',
          description:
            'Political, scholarly, and commercial artery linking Western Karakhanid Uzgen with Eastern Karakhanid capitals Balasagun (Burana) and Kashgar.',
          relatedPolity: 'Eastern and Western Karakhanid Khaganates',
          sourceNote: 'Mahmud al-Kashgari ("Diwan Lughat al-Turk"), V. D. Goryacheva',
        },
      },
      thenAndNow: {
        'tn-kar-1': {
          historicalName: 'Balasagun (Kuz-Ordo)',
          modernName: 'Burana Archaeological Complex (Chuy Region, Tokmok)',
          changeSummary:
            'The site of the ancient capital is now a state historical-architectural museum reserve of Kyrgyzstan.',
        },
        'tn-kar-2': {
          historicalName: 'Yuzkent / Uzgen (Western Karakhanid Capital)',
          modernName: 'Uzgen City (Osh Region)',
          changeSummary:
            'The ancient capital retains its name Uzgen today and is famed for its 11th–12th century mausoleums.',
        },
        'tn-kar-3': {
          historicalName: 'Eastern and Western Karakhanids',
          modernName:
            'Kyrgyzstan + Uzbekistan + Southern Kazakhstan + Kashgar (China)',
          changeSummary:
            'Turkic-Islamic cultural and political space uniting Balasagun, Kashgar, Uzgen, and Samarkand across the Tian Shan.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'Chuy (Balasagun)',
            'Osh (Uzgen, Osh)',
            'Jalal-Abad (Shah-Fazil)',
            'Issyk-Kul (Barskhan)',
            'Talas',
            'Naryn',
          ],
          relationshipType: 'Twin hub of both Karakhanid Khaganates',
          explanation:
            'During the Karakhanid era, Northern Kyrgyzstan anchored the Eastern Khaganate (Balasagun) while Southern Kyrgyzstan anchored the Western Khaganate (Uzgen).',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: ['Samarkand', 'Bukhara', 'Tashkent', 'Fergana Valley'],
          relationshipType: 'Transoxiana core of the Western Karakhanid Khaganate',
          explanation:
            'Following Uzgen, Samarkand became the primary capital of the Western Karakhanids in close union with Fergana.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: [
            'Jambyl (Taraz)',
            'Almaty (Zhetysu)',
            'Turkistan (Syr Darya edge)',
          ],
          relationshipType: 'Northwestern territories of the Eastern Khaganate',
          explanation:
            'Taraz (Aisha-Bibi and Karakhan mausoleums) flourished within the same state network as Balasagun.',
        },
        Кытай: {
          countryName: 'China',
          modernRegions: ['Kashgar', 'Aksu', 'Yarkand – Khotan (Xinjiang)'],
          relationshipType: 'Second pillar of the Eastern Karakhanid Khaganate',
          explanation:
            'Alongside Balasagun, Kashgar served as a co-equal capital city of the Eastern Karakhanid Khaganate.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: ['Sughd Region (Khujand, Panjakent)', 'Hisor corridor'],
          relationshipType: 'Southern valleys of the Western Karakhanid realm',
          explanation:
            'Towns of northern Tajikistan formed part of the Transoxianan Karakhanid domain.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Chuy – Zhetysu – Balkhash Rim)',
          explanation:
            'North of Balasagun lay Zhetysu (Kazakhstan), later bordering the Kipchak Steppe.',
        },
        Түштүк: {
          title: 'Southern Direction (Uzgen – Fergana – Alay – Kashgar)',
          explanation:
            'Uzgen linked the Eastern and Western Khaganates, while Alay passes led to the Kashgar–Khotan oases.',
        },
        Чыгыш: {
          title: 'Eastern Direction (Issyk-Kul – Bedel – Kashgar)',
          explanation:
            'From Issyk-Kul over Bedel and Torugart passes, the Eastern Karakhanids ruled into Kashgar and Aksu in modern China.',
        },
        Батыш: {
          title: 'Western Direction (Transoxiana: Samarkand – Bukhara)',
          explanation:
            'The plains of modern Uzbekistan and Tajikistan formed the Western Karakhanid core, bordering the Seljuks along the Amu Darya.',
        },
      },
    },
  },
  'mongol-period': {
    RU: {
      mapPeriodHeading:
        'XIII–XIV века (Монгольское завоевание, Чагатайский улус и государство Хайду)',
      mapScaleHint: 'Масштабная карта: Центральная Азия — монгольские улусы',
      mapScopeNote:
        'Вошедшие в 1218–1220 гг. в состав Монгольской империи Тянь-Шань, Семиречье и Фергана были отданы в Чагатайский улус. После Таласского курултая 1269 г. Чуйская и Таласская долины стали центром государства Хайду.',
      borderAccuracyDisclaimer:
        'Рубежи улусов Чагатая/Хайду с Юань, Золотой Ордой и Ильханатом в конце XIII – начале XIV в. были подвижными из-за династических войн между кочевыми ставками.',
      zones: {
        'zone-chagatai-core': {
          name: 'Западно-центральная ставка Чагатайского улуса / государства Хайду (Чуй — Талас — Фергана)',
          shortMapLabel: 'Чагатайский улус / ставка Хайду',
          label: 'Политический центр монгольского улуса',
          controllingPolity: 'Чагатайский улус · Государство Хайду (1269–1301)',
          description:
            'Главная политико-экономическая опора хана Хайду после Таласского курултая 1269 г., охватывавшая Чу, Талас, Фергану и Мавераннахр; во второй половине XIV в. в Мавераннахре сложилась империя Тимура.',
          modernLocation:
            'Центрально-Западный Кыргызстан, Южный Казахстан, Узбекистан, Таджикистан',
          modernCountries: ['Кыргызстан', 'Казахстан', 'Узбекистан', 'Таджикистан'],
          modernProvinces: [
            'Чуй, Талас, Нарын, Ош, Джалал-Абад, Баткен (Кыргызстан)',
            'Жамбыл — Туркестан (Казахстан)',
            'Фергана — Самарканд — Бухара (Узбекистан)',
            'Согд — Памир (Таджикистан)',
          ],
          historicalImportance:
            'На Таласском курултае 1269 г. были приняты решения о сохранении кочевого уклада и восстановлении оседлых городов через налоговую реформу.',
          sources: [
            'Рашид ад-Дин — «Джами ат-таварих»',
            'Джувейни — «Тарих-и джахангуша»',
            'В. В. Бартольд, М. Биран — «Хайду и государство Чагатаидов»',
          ],
        },
        'zone-mogolistan-shift': {
          name: 'Восточный Чагатай / становление Моголистана (Алмалык — Иссык-Куль — Кашгар, XIV в.)',
          shortMapLabel: 'Восточный Чагатай — ядро Моголистана',
          label: 'Спорная / изменчивая граница',
          controllingPolity:
            'Восточное крыло Чагатайского улуса (переход к Тоглук-Тимуру / Моголистану)',
          description:
            'В середине XIV в. Чагатайский улус раскололся надвое, и Восточный Тянь-Шань, Или (Алмалык) и Кашгар превратились в ядро государства Моголистан.',
          modernLocation:
            'Восточный Кыргызстан, Юго-Восточный Казахстан, Западный Китай (Тарим — Или)',
          modernCountries: ['Кыргызстан', 'Казахстан', 'Китай'],
          modernProvinces: [
            'Иссык-Куль — восточный рубеж Нарына',
            'Жетысу — Алматы (Казахстан)',
            'Кашгар — Аксу — Или (Китай)',
          ],
          historicalImportance:
            'Этот раздел расчистил путь последующей политической консолидации тянь-шаньских кыргызов (переход к эпохе Моголистана и кыргызских ханств).',
          sources: [
            'Мирза Мухаммед Хайдар — «Тарих-и Рашиди»',
            'К. И. Петров — Тянь-Шань в XIII–XV вв.',
          ],
        },
        'zone-neighbor-golden-yuan-ilkhan': {
          name: 'Соседние улусы: Золотая Орда (Джучи) на севере, Юань на востоке, Ильханат на юге',
          shortMapLabel: 'Соседние улусы (Джучи / Юань)',
          label: 'Соседнее государство / регион',
          controllingPolity:
            'Золотая Орда на северо-западе; империя Юань на востоке',
          description:
            'Чагатайский улус граничил на северо-западе с улусом Джучи (Золотой Ордой), на северо-востоке через Енисей–Алтай с империей Юань и на юго-западе с государством Хулагуидов (Ильханатом).',
          modernLocation:
            'Центральный Казахстан (Золотая Орда) и приграничье Западной Монголии/Синьцзяна (Юань)',
          modernCountries: ['Казахстан', 'Монголия', 'Афганистан'],
          modernProvinces: [
            'Центральный и Северный Казахстан',
            'Окраина Северного Афганистана',
          ],
          historicalImportance:
            'Когда хан Хайду боролся за баланс сил против Юань и Ильханата, Таласско-Чуйская долина служила его стратегическим тылом.',
          sources: ['Рашид ад-Дин', 'Путевые записки Марко Поло'],
        },
      },
      markers: {
        'm-talas-kurultai': {
          name: 'Таласский курултай (1269 г.)',
          modernEquivalent: 'Таласская долина (приграничье Кыргызстана и Жамбыла)',
          periodNote: '1269 г.',
          description:
            'Исторический курултай представителей улусов Чагатая, Угэдэя и Джучи, заложивший основу государства хана Хайду.',
        },
        'm-manas-gumbez': {
          name: 'Каныкей-Аба / «Гумбез Манаса»',
          modernEquivalent: 'Таш-Арык, Таласская область (Кыргызстан)',
          periodNote: 'XIV в. (около 1334 г.)',
          description:
            'Шедевр кирпичного зодчества эпохи Золотой Орды — Чагатайского улуса; исторический мавзолей XIV в. с куфи-сульс надписью на имя Кянизек-хатун.',
        },
        'm-tash-rabat-era': {
          name: 'Караван-сарай Таш-Рабат',
          modernEquivalent: 'Ат-Башинский район, Нарынская область (Кыргызстан)',
          periodNote: 'XIV–XV вв.',
          description:
            'Высокогорный каменный караван-сарай на участке Шёлкового пути, ведшем из Кашгара в Нарын.',
        },
        'm-almalyk': {
          name: 'Городище Алмалык',
          modernEquivalent: 'Район Хоргоса/Кульджи, долина Или (Китай)',
          periodNote: 'XIII–XIV вв.',
          description:
            'Главный город Чагатайского улуса на востоке, поддерживавший прямую связь с Иссык-Кулем.',
        },
        'm-chui-nestorian': {
          name: 'Чуйско-пишпекские несторианские памятники',
          modernEquivalent: 'Район Токмок — Бишкек, Чуйская область (Кыргызстан)',
          periodNote: 'XIII–XIV вв.',
          description:
            'Надгробные камни с тюрко-сирийскими эпитафиями — свидетельство городской жизни чагатайской эпохи и эпидемии чумы 1338–1339 гг.',
        },
      },
      routes: {
        'r-mongol-jebe-1218': {
          name: 'Поход Джэбэ-нойона в Семиречье — Кашгар (1218 г.)',
          periodNote: '1218 г.',
          description:
            'Военный поход полководца Чингисхана Джэбэ-нойона против найманского правителя Кучлука через Алмалык, Баласагун и перевалы Тянь-Шаня к Кашгару и Бадахшану.',
          relatedPolity: 'Монгольская империя (исток Чагатайского улуса)',
          sourceNote: 'Джувейни, Рашид ад-Дин — «Джами ат-таварих»',
        },
        'r-chagatai-tashrabat-trade': {
          name: 'Караванный коридор Чагатай — Хайду (Талас — Нарын — Таш-Рабат)',
          periodNote: 'XIII–XIV вв.',
          description:
            'Караванный путь из Нарына в Кашгар через Таш-Рабат, связанный с политикой поощрения городской торговли государства Хайду после Таласского курултая 1269 г.',
          relatedPolity: 'Государство Хайду / Чагатайский улус',
          sourceNote: 'Рашид ад-Дин, Марко Поло, археология Таш-Рабата',
        },
      },
      thenAndNow: {
        'tn-mon-1': {
          historicalName: 'Район Таласского (Тараз — Кен-Кол) курултая',
          modernName: 'Таласская область (Кыргызстан) — Жамбыл (Казахстан)',
          changeSummary:
            'Долина, где в 1269 г. решилась судьба государства Хайду, ныне разделена между Кыргызстаном и Казахстаном.',
        },
        'tn-mon-2': {
          historicalName: 'Чуйско-Нарынский караванный путь Чагатайского улуса',
          modernName: 'Трасса Чуй — Нарын — Таш-Рабат — Торугарт',
          changeSummary:
            'Средневековый путь через Таш-Рабат, связывавший Кашгар и Мавераннахр, и сегодня остаётся международным коридором.',
        },
        'tn-mon-3': {
          historicalName: 'Треугольник Алмалык — Иссык-Куль — Кашгар',
          modernName: 'Кыргызстан — Алматы (Казахстан) — Синьцзян (Китай)',
          changeSummary:
            'Восточное крыло Чагатайского улуса располагалось в пограничной полосе трёх современных стран.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Чуй',
            'Талас (Таласский курултай, Гумбез Манаса)',
            'Иссык-Куль',
            'Нарын (Таш-Рабат)',
            'Ош',
            'Джалал-Абад',
          ],
          relationshipType: 'Политико-пастбищный центр государства Хайду',
          explanation:
            'В монгольскую эпоху Чу и Талас служили главной областью ставок, а в середине XIV в. стали основой Моголистана.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: ['Жетысу', 'Алматы', 'Жамбыл (Тараз)', 'Туркестан'],
          relationshipType: 'Северо-западные земли Чагатайского улуса',
          explanation:
            'Семиречье вместе с севером Кыргызстана входило в единый улус Хайду/Чагатая и граничило на севере с Золотой Ордой.',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: ['Ферганская долина', 'Самарканд', 'Бухара', 'Ташкент'],
          relationshipType: 'Западная оседлая часть Чагатайского улуса',
          explanation:
            'Города Мавераннахра оставались в составе Чагатайского улуса вплоть до превращения в центр державы Амира Тимура в 1370-х гг.',
        },
        Кытай: {
          countryName: 'Китай',
          modernRegions: ['Или (Алмалык)', 'Кашгар', 'Аксу (Синьцзян)'],
          relationshipType: 'Восточная ставка Чагатайского улуса',
          explanation:
            'Город Алмалык в долине Или являлся одной из главных ставок чагатайских ханов.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: ['Согд', 'Гиссар', 'Бадахшан'],
          relationshipType: 'Юг мавераннахрских владений Чагатая',
          explanation:
            'Запад Ферганы и предгорья Памира располагались на южном рубеже Чагатайского улуса.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Балхаш — граница Золотой Орды)',
          explanation:
            'К северу от Семиречья в степях современного Центрального Казахстана начинались земли улуса Джучи (Золотой Орды).',
        },
        Түштүк: {
          title: 'Южное направление (Фергана — Бадахшан — Амударья)',
          explanation:
            'От Южного Кыргызстана через Фергану и Памиро-Бадахшан до Амударьи Чагатайский улус граничил с Ильханатом.',
        },
        Чыгыш: {
          title: 'Восточное направление (Алмалык — Тарим — граница Юань)',
          explanation:
            'За Или (Алмалыком) и Кашгаром через Восточный Туркестан проходила граница с империей Юань Хубилай-хана.',
        },
        Батыш: {
          title: 'Западное направление (Мавераннахр — Сырдарья — окраина Хорезма)',
          explanation:
            'Через Самарканд и Бухару Чагатайский улус простирался до западных районов современного Узбекистана.',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        '13th–14th centuries (Mongol Conquest, Chagatai Ulus, and the State of Kaidu)',
      mapScaleHint: 'Central Asia – Mongol Uluses macro map',
      mapScopeNote:
        'Incorporated into the Mongol Empire in 1218–1220, the Tian Shan, Zhetysu, and Fergana were assigned to the Chagatai Ulus. After the 1269 Talas Kurultai, the Chuy and Talas valleys became the core of Kaidu’s state.',
      borderAccuracyDisclaimer:
        'Frontiers between Chagatai/Kaidu territories and the Yuan, Golden Horde, and Ilkhanate in the late 13th – early 14th centuries shifted frequently amid dynastic wars.',
      zones: {
        'zone-chagatai-core': {
          name: 'West-Central Seat of Chagatai Ulus / Kaidu State (Chuy – Talas – Fergana)',
          shortMapLabel: 'Chagatai Ulus / Kaidu Seat',
          label: 'Political core of the Mongol Ulus',
          controllingPolity: 'Chagatai Ulus · State of Kaidu (1269–1301)',
          description:
            'Primary political and economic base of Kaidu Khan following the 1269 Talas Kurultai, covering Chuy, Talas, Fergana, and Transoxiana; in the late 14th century Transoxiana became the center of Timur’s empire.',
          modernLocation:
            'Central-Western Kyrgyzstan, Southern Kazakhstan, Uzbekistan, Tajikistan',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan', 'Uzbekistan', 'Tajikistan'],
          modernProvinces: [
            'Chuy, Talas, Naryn, Osh, Jalal-Abad, Batken (Kyrgyzstan)',
            'Jambyl – Turkistan (Kazakhstan)',
            'Fergana – Samarkand – Bukhara (Uzbekistan)',
            'Sughd – Pamirs (Tajikistan)',
          ],
          historicalImportance:
            'At the 1269 Talas Kurultai, decrees were adopted to preserve nomadic pastoral life while reviving urban trade through tax reform.',
          sources: [
            'Rashid al-Din — "Jami al-Tawarikh"',
            'Juvayni — "Tarikh-i Jahangushay"',
            'V. V. Barthold, M. Biran — "Qaidu and the Rise of the Independent Mongol State"',
          ],
        },
        'zone-mogolistan-shift': {
          name: 'Eastern Chagatai / Emergence of Moghulistan (Almalyq – Issyk-Kul – Kashgar, 14th c.)',
          shortMapLabel: 'Eastern Chagatai – Moghulistan Core',
          label: 'Contested / shifting border',
          controllingPolity:
            'Eastern wing of the Chagatai Ulus (transition to Tughlugh Timur / Moghulistan)',
          description:
            'In the mid-14th century, the Chagatai Ulus split in two, turning the Eastern Tian Shan, Ili (Almalyq), and Kashgar into the core of Moghulistan.',
          modernLocation:
            'Eastern Kyrgyzstan, Southeastern Kazakhstan, Western China (Tarim – Ili)',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan', 'China'],
          modernProvinces: [
            'Issyk-Kul – eastern Naryn edge',
            'Zhetysu – Almaty (Kazakhstan)',
            'Kashgar – Aksu – Ili (China)',
          ],
          historicalImportance:
            'This division paved the way for the subsequent political consolidation of the Tian Shan Kyrgyz during the Moghulistan era.',
          sources: [
            'Mirza Muhammad Haidar Dughlat — "Tarikh-i Rashidi"',
            'K. I. Petrov — Tian Shan in the 13th–15th centuries',
          ],
        },
        'zone-neighbor-golden-yuan-ilkhan': {
          name: 'Neighboring Uluses: Golden Horde (Jochi) North, Yuan East, Ilkhanate South',
          shortMapLabel: 'Neighboring Uluses (Jochi / Yuan)',
          label: 'Neighboring state / region',
          controllingPolity:
            'Golden Horde to the northwest; Yuan Empire to the east',
          description:
            'The Chagatai Ulus bordered the Ulus of Jochi (Golden Horde) to the northwest, the Yuan Empire across Yenisei–Altai to the northeast, and the Ilkhanate to the southwest.',
          modernLocation:
            'Central Kazakhstan (Golden Horde) and Western Mongolia/Xinjiang borderlands (Yuan)',
          modernCountries: ['Kazakhstan', 'Mongolia', 'Afghanistan'],
          modernProvinces: [
            'Central and Northern Kazakhstan',
            'Northern Afghanistan borderlands',
          ],
          historicalImportance:
            'As Kaidu balanced power against the Yuan and Ilkhanate, the Talas–Chuy valley served as his strategic rear base.',
          sources: ['Rashid al-Din', 'Travels of Marco Polo'],
        },
      },
      markers: {
        'm-talas-kurultai': {
          name: 'Talas Kurultai (1269)',
          modernEquivalent: 'Talas Valley (Kyrgyzstan – Jambyl border)',
          periodNote: '1269',
          description:
            'Historic kurultai of princes from the Chagatai, Ogedei, and Jochi uluses that established Kaidu Khan’s state.',
        },
        'm-manas-gumbez': {
          name: 'Kanykei-Aba / "Gumbez of Manas"',
          modernEquivalent: 'Tash-Aryk, Talas Region (Kyrgyzstan)',
          periodNote: '14th century (~1334)',
          description:
            'Brick architectural masterpiece of the Golden Horde–Chagatai era; 14th-century mausoleum bearing Kufic-Thuluth inscriptions for Kanizek-Khatun.',
        },
        'm-tash-rabat-era': {
          name: 'Tash-Rabat Caravanserai',
          modernEquivalent: 'At-Bashy District, Naryn Region (Kyrgyzstan)',
          periodNote: '14th–15th centuries',
          description:
            'High-mountain stone caravanserai on the Silk Road crossing from Kashgar into Naryn.',
        },
        'm-almalyk': {
          name: 'Almalyq Archaeological Site',
          modernEquivalent: 'Khorgos/Ghulja area, Ili Valley (China)',
          periodNote: '13th–14th centuries',
          description:
            'Principal eastern city of the Chagatai Ulus, maintaining direct links with Issyk-Kul.',
        },
        'm-chui-nestorian': {
          name: 'Chuy–Pishpek Nestorian Gravestones',
          modernEquivalent: 'Tokmok – Bishkek area, Chuy Region (Kyrgyzstan)',
          periodNote: '13th–14th centuries',
          description:
            'Turkic-Syriac inscribed gravestones documenting Chagatai-era urban life and the 1338–1339 plague outbreak.',
        },
      },
      routes: {
        'r-mongol-jebe-1218': {
          name: '1218 Campaign of Jebe Noyan through Zhetysu – Kashgar',
          periodNote: '1218',
          description:
            'Campaign by Genghis Khan’s general Jebe Noyan against Naiman ruler Kuchlug through Almalyq, Balasagun, and Tian Shan passes to Kashgar and Badakhshan.',
          relatedPolity: 'Mongol Empire (origin of the Chagatai Ulus)',
          sourceNote: 'Juvayni, Rashid al-Din ("Jami al-Tawarikh")',
        },
        'r-chagatai-tashrabat-trade': {
          name: 'Chagatai – Kaidu Caravan Corridor (Talas – Naryn – Tash-Rabat)',
          periodNote: '13th–14th centuries',
          description:
            'Caravan highway running from Naryn via Tash-Rabat to Kashgar, tied to Kaidu’s post-1269 urban trade policy.',
          relatedPolity: 'Kaidu State / Chagatai Ulus',
          sourceNote: 'Rashid al-Din, Marco Polo, Tash-Rabat archaeology',
        },
      },
      thenAndNow: {
        'tn-mon-1': {
          historicalName: 'Talas (Taraz – Ken-Kol) Kurultai Area',
          modernName: 'Talas Region (Kyrgyzstan) – Jambyl (Kazakhstan)',
          changeSummary:
            'The valley where Kaidu’s state was shaped in 1269 is today divided between Kyrgyzstan and Kazakhstan.',
        },
        'tn-mon-2': {
          historicalName: 'Chuy – Naryn Caravan Road of the Chagatai Ulus',
          modernName: 'Chuy – Naryn – Tash-Rabat – Torugart Corridor',
          changeSummary:
            'The medieval highway linking Kashgar and Transoxiana via Tash-Rabat remains an international corridor today.',
        },
        'tn-mon-3': {
          historicalName: 'Almalyq – Issyk-Kul – Kashgar Triangle',
          modernName: 'Kyrgyzstan – Almaty (Kazakhstan) – Xinjiang (China)',
          changeSummary:
            'The eastern wing of the Chagatai Ulus spanned the borderlands of three modern states.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'Chuy',
            'Talas (Talas Kurultai, Gumbez of Manas)',
            'Issyk-Kul',
            'Naryn (Tash-Rabat)',
            'Osh',
            'Jalal-Abad',
          ],
          relationshipType: 'Political and pastoral center of Kaidu’s state',
          explanation:
            'During the Mongol era, Chuy and Talas hosted major khan courts and in the mid-14th century became the core of Moghulistan.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: ['Zhetysu', 'Almaty', 'Jambyl (Taraz)', 'Turkistan'],
          relationshipType: 'Northwestern territories of the Chagatai Ulus',
          explanation:
            'Zhetysu formed part of the unified Kaidu/Chagatai Ulus alongside northern Kyrgyzstan and bordered the Golden Horde to the north.',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: ['Fergana Valley', 'Samarkand', 'Bukhara', 'Tashkent'],
          relationshipType: 'Western sedentary core of the Chagatai Ulus',
          explanation:
            'Cities of Transoxiana remained in the Chagatai Ulus until becoming the heartland of Amir Timur’s empire in the 1370s.',
        },
        Кытай: {
          countryName: 'China',
          modernRegions: ['Ili (Almalyq)', 'Kashgar', 'Aksu (Xinjiang)'],
          relationshipType: 'Eastern seat of the Chagatai Ulus',
          explanation:
            'Almalyq in the Ili Valley served as one of the principal capitals of the Chagatai khans.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: ['Sughd', 'Hisor', 'Badakhshan'],
          relationshipType: 'Southern Chagatai domains in Transoxiana',
          explanation:
            'Western Fergana and the Pamir foothills lay along the southern edge of the Chagatai Ulus.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Balkhash – Golden Horde Border)',
          explanation:
            'North of Zhetysu in the steppes of central Kazakhstan began the territories of the Ulus of Jochi (Golden Horde).',
        },
        Түштүк: {
          title: 'Southern Direction (Fergana – Badakhshan – Amu Darya)',
          explanation:
            'From Southern Kyrgyzstan across Fergana and Pamir-Badakhshan to the Amu Darya, the Chagatai Ulus bordered the Ilkhanate.',
        },
        Чыгыш: {
          title: 'Eastern Direction (Almalyq – Tarim – Yuan Border)',
          explanation:
            'Beyond Ili (Almalyq) and Kashgar across Eastern Turkestan ran the frontier with Kublai Khan’s Yuan Empire.',
        },
        Батыш: {
          title: 'Western Direction (Transoxiana – Syr Darya – Khwarazm Edge)',
          explanation:
            'Through Samarkand and Bukhara, the Chagatai Ulus stretched into western Uzbekistan.',
        },
      },
    },
  },
};
