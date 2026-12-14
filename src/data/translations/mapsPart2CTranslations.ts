import type { EraMapTranslationOverlay } from './timeMachineTranslations';

export const MAPS_PART_2C_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', EraMapTranslationOverlay>
> = {
  'independent-kyrgyzstan': {
    RU: {
      mapPeriodHeading:
        'С 1991 года по настоящее время (Суверенная Кыргызская Республика)',
      mapScaleHint: 'Точные международные государственные границы (Центральная Азия)',
      mapScopeNote:
        'Кыргызская Республика, принявшая Декларацию о независимости 31 августа 1991 г., — суверенное государство в составе 7 областей и городов Бишкек и Ош, граничащее с 4 странами Центральной Азии.',
      borderAccuracyDisclaimer:
        'Государственные границы уточняются на основании международных договоров (Китай — 1996/1999, Казахстан — 2001, Узбекистан — 2022–2023, переговоры с Таджикистаном).',
      zones: {
        'zone-independent-kg-core': {
          name: 'Кыргызская Республика (7 областей, города Бишкек и Ош)',
          shortMapLabel: 'Кыргызская Республика',
          label: 'Международно признанная суверенная территория',
          controllingPolity:
            'Суверенная Кыргызская Республика (с 31 августа 1991 г.)',
          description:
            'Площадь ~199 951 км². Граничит с Казахстаном на севере, Узбекистаном на западе, Таджикистаном на юго-западе и Китаем на востоке; с 1992 г. член ООН.',
          modernLocation:
            'Восточное горное сердце Центральной Азии (Тянь-Шань — Памиро-Алай)',
          modernCountries: ['Кыргызстан'],
          modernProvinces: [
            'Город Бишкек',
            'Город Ош',
            'Чуйская область',
            'Иссык-Кульская область',
            'Нарынская область',
            'Таласская область',
            'Джалал-Абадская область',
            'Ошская область',
            'Баткенская область',
          ],
          historicalImportance:
            'Суверенное государство, вышедшее на мировую арену через Независимость 1991 г., национальную валюту сом и Конституцию 1993 г., празднование «Манас-1000» в 1995 г. и Всемирные игры кочевников с 2014 г.',
          sources: [
            'Декларация о государственной независимости Кыргызской Республики (31.08.1991)',
            'Конституция Кыргызской Республики и Резолюция ООН (1992)',
          ],
        },
        'zone-indep-neighbor-kaz': {
          name: 'Республика Казахстан (северный сосед, граница ~1242 км)',
          shortMapLabel: 'Казахстан (северная граница)',
          label: 'Соседнее государство / регион',
          controllingPolity: 'Республика Казахстан',
          description:
            'Граничит на севере с Чуйской, Таласской и Иссык-Кульской областями; договор о делимитации границы подписан в 2001 г.',
          modernLocation: 'Южный Казахстан (Жамбылская, Алматинская области)',
          modernCountries: ['Казахстан'],
          modernProvinces: ['Жамбылская область', 'Алматинская область'],
          historicalImportance:
            'Соединяет братские государства через транспортно-торговые коридоры Чу — Каркыра.',
          sources: ['Договор о государственной границе между КР и РК (2001 г.)'],
        },
        'zone-indep-neighbor-uzb': {
          name: 'Республика Узбекистан (западный сосед, граница ~1378 км)',
          shortMapLabel: 'Узбекистан (западная граница)',
          label: 'Соседнее государство / регион',
          controllingPolity: 'Республика Узбекистан',
          description:
            'Граничит с Чаткалом, Аксы, Джалал-Абадской, Ошской и Баткенской областями; в 2022–2023 гг. достигнуто историческое соглашение о делимитации пограничных участков.',
          modernLocation:
            'Ферганская долина (Андижанская, Наманганская, Ферганская области)',
          modernCountries: ['Узбекистан'],
          modernProvinces: [
            'Андижан',
            'Наманган',
            'Фергана',
            'Ташкентская область',
          ],
          historicalImportance:
            'Теснейшее добрососедство по вопросам торговли, водных ресурсов (Кемпир-Абад) и транзитных дорог в Ферганской долине.',
          sources: [
            'Ратификационные документы по границе между КР и РУз (2022–2023 гг.)',
          ],
        },
        'zone-indep-neighbor-tjk': {
          name: 'Республика Таджикистан (юго-западный сосед, граница ~984 км)',
          shortMapLabel: 'Таджикистан (юго-западная граница)',
          label: 'Соседнее государство / регион',
          controllingPolity: 'Республика Таджикистан',
          description:
            'Граничит с Баткенской и Ошской (Чон-Алай) областями по Туркестанскому, Алайскому и Заалайскому хребтам.',
          modernLocation:
            'Северный и Восточный Таджикистан (Согд, Лахш, Горный Бадахшан)',
          modernCountries: ['Таджикистан'],
          modernProvinces: [
            'Согдийская область',
            'Район Лахш',
            'Горный Бадахшан',
          ],
          historicalImportance:
            'Перевалы Памиро-Алая и переговоры по участку Баткен — Исфара важны для региональной стабильности.',
          sources: ['Материалы двусторонних пограничных комиссий'],
        },
        'zone-indep-neighbor-chn': {
          name: 'Китайская Народная Республика (восточный сосед, граница ~1063 км)',
          shortMapLabel: 'Китай — СУАР (восточная граница)',
          label: 'Соседнее государство / регион',
          controllingPolity:
            'Китайская Народная Республика (Синьцзян-Уйгурский автономный район)',
          description:
            'Восточная граница, закреплённая договорами 1996 и 1999 гг. и обеспечивающая стратегические торговые связи через пункты пропуска Торугарт и Иркештам.',
          modernLocation: 'Западный Китай (Кызылсу-Киргизский АО, Аксу, Кашгар)',
          modernCountries: ['Китай'],
          modernProvinces: ['Синьцзян: Кызылсу, Аксу'],
          historicalImportance:
            'Современный торгово-логистический коридор Китай — Кыргызстан — Узбекистан по трассе древнего Шёлкового пути.',
          sources: ['Кыргызско-китайские пограничные соглашения 1996 и 1999 гг.'],
        },
      },
      markers: {
        'm-bishkek-indep': {
          name: 'Бишкек (площадь Ала-Тоо)',
          modernEquivalent: 'Город Бишкек — столица Кыргызстана',
          periodNote: '1991 – настоящее время',
          description:
            'Столица суверенной Кыргызской Республики; в 1991 г. городу возвращено историческое имя Бишкек.',
        },
        'm-osh-sulayman-unesco': {
          name: 'Ош — Сулайман-Тоо (ЮНЕСКО, 2009)',
          modernEquivalent: 'Город Ош, Кыргызстан',
          periodNote: 'Юбилей 2000 г. · ЮНЕСКО 2009 г.',
          description:
            'Первый национальный культурный памятник Кыргызстана, включённый в Список Всемирного наследия ЮНЕСКО.',
        },
        'm-talas-manas-1000': {
          name: 'Талас — Манас Ордо («Манас-1000»)',
          modernEquivalent: 'Таласская область, Кыргызстан',
          periodNote: '1995 г.',
          description:
            'Национальный исторический комплекс, где в 1995 г. под эгидой ООН отмечалось 1000-летие эпоса «Манас».',
        },
        'm-cholpon-ata-wng': {
          name: 'Чолпон-Ата (Всемирные игры кочевников)',
          modernEquivalent: 'Иссык-Кульская область, Кыргызстан',
          periodNote: '2014, 2016, 2018 гг.',
          description:
            'Место, представившее миру международный культурно-спортивный бренд цивилизации кочевников.',
        },
        'm-batken-oblast': {
          name: 'Баткенская область (образована в 1999 г.)',
          modernEquivalent: 'Город Баткен, Кыргызстан',
          periodNote: 'С 1999 г.',
          description:
            'Седьмая область, созданная в годы независимости для развития юго-западного региона и пограничной безопасности.',
        },
      },
      routes: {
        'r-indep-bishkek-osh-batken': {
          name: 'Национальная стратегическая магистраль Бишкек — Ош — Баткен',
          periodNote: '1991 – настоящее время',
          description:
            'Главная национальная автодорога, соединяющая северные и южные области страны и обеспечивающая внутреннюю экономическую интеграцию.',
          relatedPolity: 'Кыргызская Республика',
          sourceNote: 'Официальная карта транспортной инфраструктуры КР',
        },
        'r-indep-torugart-silkroad': {
          name: 'Современный международный торговый коридор (Бишкек — Нарын — Торугарт — Кашгар)',
          periodNote: '1991 – настоящее время',
          description:
            'Современный международный торговый, транзитный и логистический маршрут по направлению древнего Шёлкового пути.',
          relatedPolity: 'Кыргызская Республика — международные пограничные переходы',
          sourceNote: 'Пограничные и транспортные соглашения 1996–1999 гг.',
        },
      },
      thenAndNow: {
        'tn-ind-1': {
          historicalName: 'Союзная Киргизская ССР',
          modernName: 'Кыргызская Республика (7 областей + 2 города республиканского значения)',
          changeSummary:
            'После обретения независимости в 1991 г. была образована Баткенская область (1999 г.), а столице возвращено историческое название Бишкек.',
        },
        'tn-ind-2': {
          historicalName: 'Древние караванные перевалы Торугарт — Иркештам',
          modernName:
            'Современные международные пункты пропуска (Кыргызстан — Китай)',
          changeSummary:
            'Перевалы древнего Шёлкового пути сегодня служат современными международными торговыми магистралями.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Чуй',
            'Иссык-Куль',
            'Нарын',
            'Талас',
            'Джалал-Абад',
            'Ош',
            'Баткен',
            'г. Бишкек',
            'г. Ош',
          ],
          relationshipType: 'Полностью суверенное государство (с 1991 г.)',
          explanation:
            'Территория современной Кыргызской Республики, закреплённая Конституцией и международным правом.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: ['Алматы', 'Жамбыл (северный сосед)'],
          relationshipType: 'Стратегический партнёр на севере (граница ~1242 км)',
          explanation:
            'Государственная граница закреплена договором 2001 г.; тесные экономические связи через Чуйскую и Таласскую долины.',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: ['Андижан', 'Наманган', 'Фергана', 'Ташкент'],
          relationshipType: 'Западный ферганский сосед (граница ~1378 км)',
          explanation:
            'Братское соседнее государство, с которым пограничные вопросы урегулированы договорами о делимитации 2022–2023 гг.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: ['Согд', 'Лахш (Джерге-Тал)', 'Горный Бадахшан'],
          relationshipType: 'Юго-западный сосед (граница ~984 км)',
          explanation:
            'Соседняя республика, граничащая с Баткенской областью и Чон-Алаем.',
        },
        Кытай: {
          countryName: 'Китай',
          modernRegions: [
            'Синьцзян (Кызылсу-Киргизский АО, Аксу, Кашгар)',
          ],
          relationshipType: 'Восточный стратегический сосед (граница ~1063 км)',
          explanation:
            'Действуют пограничные соглашения 1996–1999 гг. и пункты пропуска Торугарт и Иркештам.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Казахстан — Чуй, Талас, Каркыра)',
          explanation:
            'Граничит с Республикой Казахстан по линии, утверждённой договором 2001 года.',
        },
        Түштүк: {
          title: 'Южное направление (Таджикистан — Памиро-Алай)',
          explanation:
            'Граничит с Республикой Таджикистан по Алайскому, Чон-Алайскому и Туркестанскому хребтам.',
        },
        Чыгыш: {
          title: 'Восточное направление (Китай — Торугарт, Иркештам)',
          explanation:
            'От массива Хан-Тенгри до Иркештама граничит с Синьцзян-Уйгурским автономным районом КНР.',
        },
        Батыш: {
          title: 'Западное направление (Узбекистан — Ферганская долина)',
          explanation:
            'Граничит с Республикой Узбекистан по предгорьям Ферганской долины.',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        '1991 to Present (Sovereign Kyrgyz Republic)',
      mapScaleHint: 'Recognized international state borders (Central Asia)',
      mapScopeNote:
        'Having adopted its Declaration of Independence on 31 August 1991, the Kyrgyz Republic is a sovereign state of 7 regions plus Bishkek and Osh cities, bordering four Central Asian nations.',
      borderAccuracyDisclaimer:
        'State boundaries have been finalized through international treaties (China 1996/1999, Kazakhstan 2001, Uzbekistan 2022–2023, and ongoing talks with Tajikistan).',
      zones: {
        'zone-independent-kg-core': {
          name: 'Kyrgyz Republic (7 Regions, Bishkek & Osh Cities)',
          shortMapLabel: 'Kyrgyz Republic',
          label: 'Internationally recognized sovereign territory',
          controllingPolity:
            'Sovereign Kyrgyz Republic (since 31 August 1991)',
          description:
            'Area ~199,951 km². Borders Kazakhstan to the north, Uzbekistan to the west, Tajikistan to the southwest, and China to the east; UN member since 1992.',
          modernLocation:
            'Eastern mountainous heart of Central Asia (Tian Shan – Pamir-Alay)',
          modernCountries: ['Kyrgyzstan'],
          modernProvinces: [
            'Bishkek City',
            'Osh City',
            'Chuy Region',
            'Issyk-Kul Region',
            'Naryn Region',
            'Talas Region',
            'Jalal-Abad Region',
            'Osh Region',
            'Batken Region',
          ],
          historicalImportance:
            'Sovereign state stepping onto the world stage through 1991 Independence, the national som currency and 1993 Constitution, "Manas-1000" (1995), and the World Nomad Games (2014).',
          sources: [
            'Declaration of State Independence of the Kyrgyz Republic (31.08.1991)',
            'Constitution of the Kyrgyz Republic & UN Resolution (1992)',
          ],
        },
        'zone-indep-neighbor-kaz': {
          name: 'Republic of Kazakhstan (Northern Neighbor, ~1,242 km border)',
          shortMapLabel: 'Kazakhstan (Northern Border)',
          label: 'Neighboring state / region',
          controllingPolity: 'Republic of Kazakhstan',
          description:
            'Borders Chuy, Talas, and Issyk-Kul regions to the north; border delimitation treaty signed in 2001.',
          modernLocation: 'Southern Kazakhstan (Jambyl, Almaty regions)',
          modernCountries: ['Kazakhstan'],
          modernProvinces: ['Jambyl Region', 'Almaty Region'],
          historicalImportance:
            'Links both nations across the Chuy and Karkyra transport and trade corridors.',
          sources: ['2001 Kyrgyzstan–Kazakhstan State Border Treaty'],
        },
        'zone-indep-neighbor-uzb': {
          name: 'Republic of Uzbekistan (Western Neighbor, ~1,378 km border)',
          shortMapLabel: 'Uzbekistan (Western Border)',
          label: 'Neighboring state / region',
          controllingPolity: 'Republic of Uzbekistan',
          description:
            'Borders Chatkal, Aksy, Jalal-Abad, Osh, and Batken regions; historic border delimitation agreement reached in 2022–2023.',
          modernLocation:
            'Fergana Valley (Andijan, Namangan, Fergana regions)',
          modernCountries: ['Uzbekistan'],
          modernProvinces: [
            'Andijan',
            'Namangan',
            'Fergana',
            'Tashkent Region',
          ],
          historicalImportance:
            'Closest neighborhood ties around Fergana Valley trade, shared water resources (Kempir-Abad), and transit corridors.',
          sources: [
            '2022–2023 Kyrgyzstan–Uzbekistan border ratification agreements',
          ],
        },
        'zone-indep-neighbor-tjk': {
          name: 'Republic of Tajikistan (Southwestern Neighbor, ~984 km border)',
          shortMapLabel: 'Tajikistan (Southwestern Border)',
          label: 'Neighboring state / region',
          controllingPolity: 'Republic of Tajikistan',
          description:
            'Borders Batken and Osh (Chon-Alay) regions along the Turkestan, Alay, and Trans-Alay ranges.',
          modernLocation:
            'Northern and Eastern Tajikistan (Sughd, Lakhsh, Gorno-Badakhshan)',
          modernCountries: ['Tajikistan'],
          modernProvinces: [
            'Sughd Region',
            'Lakhsh District',
            'Gorno-Badakhshan',
          ],
          historicalImportance:
            'Pamir-Alay passes and Batken–Isfara delimitation talks are central to regional stability.',
          sources: ['Joint bilateral border commission materials'],
        },
        'zone-indep-neighbor-chn': {
          name: 'People’s Republic of China (Eastern Neighbor, ~1,063 km border)',
          shortMapLabel: 'China – Xinjiang (Eastern Border)',
          label: 'Neighboring state / region',
          controllingPolity:
            'People’s Republic of China (Xinjiang Uyghur Autonomous Region)',
          description:
            'Eastern border confirmed by the 1996 and 1999 treaties, supporting strategic commerce via the Torugart and Irkeshtam border crossings.',
          modernLocation: 'Western China (Kizilsu Kyrgyz AP, Aksu, Kashgar)',
          modernCountries: ['China'],
          modernProvinces: ['Xinjiang: Kizilsu, Aksu'],
          historicalImportance:
            'Modern China–Kyrgyzstan–Uzbekistan trade corridor along the historic Silk Road.',
          sources: ['1996 and 1999 Kyrgyzstan–China border treaties'],
        },
      },
      markers: {
        'm-bishkek-indep': {
          name: 'Bishkek (Ala-Too Square)',
          modernEquivalent: 'Bishkek City — Capital of Kyrgyzstan',
          periodNote: '1991–present',
          description:
            'Capital of the sovereign Kyrgyz Republic; historical name Bishkek restored in 1991.',
        },
        'm-osh-sulayman-unesco': {
          name: 'Osh – Sulaiman-Too (UNESCO, 2009)',
          modernEquivalent: 'Osh City, Kyrgyzstan',
          periodNote: '2000 jubilee · 2009 UNESCO',
          description:
            'First cultural monument of Kyrgyzstan inscribed on the UNESCO World Heritage List.',
        },
        'm-talas-manas-1000': {
          name: 'Talas – Manas Ordo ("Manas-1000")',
          modernEquivalent: 'Talas Region, Kyrgyzstan',
          periodNote: '1995',
          description:
            'National historical complex where the 1,000th anniversary of the Epic of Manas was celebrated under UN auspices in 1995.',
        },
        'm-cholpon-ata-wng': {
          name: 'Cholpon-Ata (World Nomad Games)',
          modernEquivalent: 'Issyk-Kul Region, Kyrgyzstan',
          periodNote: '2014, 2016, 2018',
          description:
            'Host venue introducing the international cultural and sporting brand of nomadic civilization to the world.',
        },
        'm-batken-oblast': {
          name: 'Batken Region (established 1999)',
          modernEquivalent: 'Batken City, Kyrgyzstan',
          periodNote: 'Since 1999',
          description:
            'Seventh region created during independence to support southwestern development and border security.',
        },
      },
      routes: {
        'r-indep-bishkek-osh-batken': {
          name: 'Bishkek – Osh – Batken National Strategic Highway',
          periodNote: '1991–present',
          description:
            'Primary national highway linking northern and southern regions and ensuring domestic economic integration.',
          relatedPolity: 'Kyrgyz Republic',
          sourceNote: 'Official transport infrastructure map of the Kyrgyz Republic',
        },
        'r-indep-torugart-silkroad': {
          name: 'Modern International Trade Corridor (Bishkek – Naryn – Torugart – Kashgar)',
          periodNote: '1991–present',
          description:
            'Contemporary international trade, transit, and logistics corridor along the ancient Silk Road.',
          relatedPolity: 'Kyrgyz Republic – International border crossings',
          sourceNote: '1996–1999 border and transport agreements',
        },
      },
      thenAndNow: {
        'tn-ind-1': {
          historicalName: 'Union-level Kyrgyz SSR',
          modernName: 'Kyrgyz Republic (7 regions + 2 cities of republican status)',
          changeSummary:
            'After 1991 independence, Batken Region was formed (1999) and the capital reclaimed its historical name Bishkek.',
        },
        'tn-ind-2': {
          historicalName: 'Torugart – Irkeshtam Ancient Caravan Passes',
          modernName:
            'Modern International Border Crossings (Kyrgyzstan – China)',
          changeSummary:
            'Ancient Silk Road mountain passes now operate as modern international trade corridors.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'Chuy',
            'Issyk-Kul',
            'Naryn',
            'Talas',
            'Jalal-Abad',
            'Osh',
            'Batken',
            'Bishkek City',
            'Osh City',
          ],
          relationshipType: 'Fully sovereign state (since 1991)',
          explanation:
            'Territory of the Kyrgyz Republic defined by the Constitution and international law.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: ['Almaty', 'Jambyl (northern border neighbor)'],
          relationshipType: 'Strategic northern partner (~1,242 km border)',
          explanation:
            'State border codified by the 2001 treaty; close economic ties via the Chuy and Talas valleys.',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: ['Andijan', 'Namangan', 'Fergana', 'Tashkent'],
          relationshipType: 'Western Fergana neighbor (~1,378 km border)',
          explanation:
            'Neighboring state with border sections resolved through the 2022–2023 delimitation treaties.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: ['Sughd', 'Lakhsh (Jirgatal)', 'Gorno-Badakhshan'],
          relationshipType: 'Southwestern neighbor (~984 km border)',
          explanation:
            'Neighboring republic bordering Batken Region and Chon-Alay.',
        },
        Кытай: {
          countryName: 'China',
          modernRegions: [
            'Xinjiang (Kizilsu Kyrgyz AP, Aksu, Kashgar)',
          ],
          relationshipType: 'Eastern strategic neighbor (~1,063 km border)',
          explanation:
            'Codified by the 1996–1999 border treaties with active crossings at Torugart and Irkeshtam.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Kazakhstan – Chuy, Talas, Karkyra)',
          explanation:
            'Borders the Republic of Kazakhstan along the line ratified by the 2001 treaty.',
        },
        Түштүк: {
          title: 'Southern Direction (Tajikistan – Pamir-Alay)',
          explanation:
            'Borders the Republic of Tajikistan across the Alay, Chon-Alay, and Turkestan ranges.',
        },
        Чыгыш: {
          title: 'Eastern Direction (China – Torugart, Irkeshtam)',
          explanation:
            'From Khan Tengri to Irkeshtam, borders the Xinjiang Uyghur Autonomous Region of China.',
        },
        Батыш: {
          title: 'Western Direction (Uzbekistan – Fergana Valley)',
          explanation:
            'Borders the Republic of Uzbekistan along the Fergana Valley foothills.',
        },
      },
    },
  },
};
