import type { EraMapTranslationOverlay } from './timeMachineTranslations';

export const MAPS_PART_2A_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', EraMapTranslationOverlay>
> = {
  'kyrgyz-historical-states': {
    RU: {
      mapPeriodHeading:
        'XV–XVIII века (Моголистан, племенные объединения Правого, Левого крыла и Ичкилик)',
      mapScaleHint: 'Масштабная карта: Тянь-Шань — Семиречье — Фергана — Кашгар',
      mapScopeNote:
        'В XV–XVIII вв. на Тянь-Шане сформировалась народно-родовая государственность кыргызов (Правое крыло, Левое крыло, Ичкилик). На карте раздельно показаны северно-центральное объединение Тагай-бия, южный регион Ичкилик / Кубат-бия и соседние ханства.',
      borderAccuracyDisclaimer:
        'Границы племенных объединений менялись в зависимости от сезонных кочевок и политических союзов. В первой половине XVIII в. из-за джунгарских походов пределы расселения расширились.',
      zones: {
        'zone-kyrgyz-right-left': {
          name: 'Северо- и Внутреннетянь-шаньское объединение кыргызов (Правое и Левое крыло)',
          shortMapLabel: 'Правое — Левое крыло (Тянь-Шань)',
          label: 'Владения Тагай-бия / Атаке-бия',
          controllingPolity:
            'Союз кыргызских племён Правого и Левого крыла (от Мухаммед-Кыргыза / Тагай-бия до Атаке-бия)',
          description:
            'Кыргызское объединение, охватывавшее долины Иссык-Куля, Нарына, Чу, Таласа и Джумгала со времён ставки Мухаммед-Кыргыза (Тагай-бия) в Барскооне (нач. XVI в.) до эпохи Маматкула, Кубата и Атаке-бия.',
          modernLocation:
            'Северо-Центральный Кыргызстан, окраина Юго-Восточного Казахстана',
          modernCountries: ['Кыргызстан', 'Казахстан'],
          modernProvinces: [
            'Иссык-Кульская область (Барскоон — Сан-Таш)',
            'Нарынская область (Кочкор — Ат-Башы — Джумгал)',
            'Чуйская область (Кемин — Суусамыр)',
            'Таласская область',
            'Предгорья Жамбыла — Алматы (Казахстан)',
          ],
          historicalImportance:
            'Основное пространство, обеспечившее консолидацию кыргызского народа («лесных/горных львов Моголистана»), борьбу против джунгарского нашествия и дипломатию Атаке-бия 1785 г.',
          sources: [
            'Мирза Мухаммед Хайдар — «Тарих-и Рашиди»',
            '«Маджму ат-Таварих» (Сайф ад-Дин Ахсикенди)',
            'Т. Омурбеков, У. Караев, К. Молдокасымов — История Кыргызстана',
          ],
        },
        'zone-kyrgyz-ichkilik': {
          name: 'Южный Кыргызстан, Алай, Памир и Восточная Фергана (Ичкилик и Адигине)',
          shortMapLabel: 'Ичкилик — Алай — Фергана',
          label: 'Южные кыргызские объединения',
          controllingPolity:
            'Южнокыргызский племенной союз во главе с Кубат-бием и Ажы-бием',
          description:
            'Кыргызские владения XVIII в. под руководством Кубат-бия и Ажы-бия, охватывавшие Ош, Узген, Кетмень-Тюбе, Алай, Каратегин, Баткен, Чон-Алай и предгорья Кашгара.',
          modernLocation:
            'Южный Кыргызстан, восточная окраина Узбекистана, Восточный Таджикистан (Каратегин — Памир), Западный Китай (Кызыл-Суу)',
          modernCountries: ['Кыргызстан', 'Узбекистан', 'Таджикистан', 'Китай'],
          modernProvinces: [
            'Ошская область (Ош, Алай, Чон-Алай)',
            'Джалал-Абадская область (Аксы, Кетмень-Тюбе, Узген)',
            'Баткенская область',
            'Андижанско-Ферганские предгорья (Узбекистан)',
            'Джерге-Тал — Мургаб (Таджикистан)',
            'Кызылсу-Киргизский автономный округ (Китай)',
          ],
          historicalImportance:
            'Регион политического равновесия в Фергане, прославивший Кубат-бия как «царя кыргызов» и контролировавший торговлю между Кокандом и Кашгаром.',
          sources: [
            'В. М. Плоских — кыргызско-среднеазиатские связи XVIII в.',
            'Цинские архивы («Сиюй чжи» — Кубат-бий, Ажы-бий)',
          ],
        },
        'zone-neighbor-kazakh-yarkend': {
          name: 'Соседние государства: Казахское ханство (север), Яркендское ханство / Джунгария (восток)',
          shortMapLabel: 'Казахское ханство — Яркенд',
          label: 'Соседнее государство / регион',
          controllingPolity:
            'Казахское ханство (Старший жуз) · Яркендское ханство · Джунгарское ханство (XVII–XVIII вв.)',
          description:
            'В XVI–XVII вв. кыргызы были союзниками Казахского ханства на севере (времена Есим-хана, Хакназара), а на востоке вступали в столкновения с Кашгарско-Яркендским, затем Джунгарским ханством.',
          modernLocation:
            'Южный Казахстан, Юго-Западный Китай (Синьцзян), Центральный Узбекистан',
          modernCountries: ['Казахстан', 'Китай', 'Узбекистан'],
          modernProvinces: [
            'Старший жуз / Жамбыл — Алматы',
            'Синьцзян — Или / Кашгар',
            'Бухара — Самарканд',
          ],
          historicalImportance:
            'Совместная кыргызско-казахская борьба в период джунгарских войн (1680–1757) помогла отстоять свободу народов Центральной Азии.',
          sources: [
            'В. А. Моисеев — Джунгария и кыргызско-казахские отношения',
            'М. Абдураимов',
          ],
        },
      },
      markers: {
        'm-barskoon-state': {
          name: 'Барскоон (ставка Мухаммед-Кыргыза)',
          modernEquivalent: 'Джети-Огузский район, Иссык-Кульская область (Кыргызстан)',
          periodNote: 'Начало XVI в. (~1514–1524)',
          description:
            'Центральная ставка, где Тагай-бий (Мухаммед-Кыргыз) объединил северные кыргызские племена.',
        },
        'm-chui-atake': {
          name: 'Чуй — Чон-Кемин (ставка Атаке-бия)',
          modernEquivalent: 'Чон-Кемин, Чуйская область (Кыргызстан)',
          periodNote: 'Вторая половина XVIII в.',
          description:
            'Центр возвращения Чуйской долины после джунгар; в 1785 г. отсюда было отправлено первое посольство в Россию.',
        },
        'm-osh-kubat': {
          name: 'Ош — Алай (владения Кубат-бия / Ажы-бия)',
          modernEquivalent: 'Ошская область (Кыргызстан)',
          periodNote: 'XVIII в.',
          description:
            'Очаг политической консолидации южных кыргызов и дипломатический центр на направлении Кашгар — Фергана.',
        },
        'm-santash': {
          name: 'Перевал Сан-Таш',
          modernEquivalent: 'Тюпский район, восток Иссык-Куля (Кыргызстан)',
          periodNote: 'XIV–XVIII вв.',
          description:
            'Древний перевал, соединяющий Каркыру с Иссык-Кулем, памятник исторических военных переходов.',
        },
        'm-andijan-fergana-border': {
          name: 'Рубеж Андижан — Аксы (Кара-Дарья)',
          modernEquivalent:
            'Граница Джалал-Абада / Андижана (Кыргызстан — Узбекистан)',
          periodNote: 'XVI–XVIII вв.',
          description:
            'Политический и торговый проход между Кетмень-Тюбе — Аксы и городами Ферганской долины.',
        },
      },
      routes: {
        'r-khs-atake-1785': {
          name: 'Дипломатический путь посольства Атаке-бия в Россию (1785 г.)',
          periodNote: '1785–1788 гг.',
          description:
            'Исторический маршрут первого кыргызского посольства во главе с Абдырахманом Кучаковым и Шергазы из Чуйской долины через Семипалатинск и Омск в Санкт-Петербург ко двору Екатерины II.',
          relatedPolity: 'Сарыбагышское / Севернокыргызское объединение (Атаке-бий)',
          sourceNote: 'Архивы Омска и Санкт-Петербурга, Д. Сапаралиев',
        },
        'r-khs-internal-unity': {
          name: 'Линия связей кыргызских объединений Тянь-Шань — Фергана — Алай',
          periodNote: 'XVI–XVIII вв.',
          description:
            'Пути взаимопомощи, обмена пастбищами и политических контактов кыргызских племён Барскоона, Нарына, Кетмень-Тюбе и Ош–Алая в период джунгарских войн и после них.',
          relatedPolity: 'Объединения Правого, Левого крыла и Ичкилик',
          sourceNote: 'Т. Омурбеков, У. Караев, «Маджму ат-Таварих»',
        },
      },
      thenAndNow: {
        'tn-khs-1': {
          historicalName: 'Кыргызская ставка в Моголистане (Барскоон — Тянь-Шань)',
          modernName: 'Вся горная территория Кыргызстана (7 областей)',
          changeSummary:
            'Земли, занятые в XVI–XVIII вв. союзами Правого крыла, Левого крыла и Ичкилик, легли в территориальную основу современной Кыргызской Республики.',
        },
        'tn-khs-2': {
          historicalName: 'Ичкилик — Алай — Каратегин — Кызыл-Суу',
          modernName:
            'Южный Кыргызстан + Джерге-Тал/Мургаб (Таджикистан) + Кызыл-Суу (Китай)',
          changeSummary:
            'Районы Каратегина, Памира и Кызыл-Суу, где исторически расселялись кыргызские общины, ныне находятся в соседних государствах.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Все 7 областей (Чуй, Талас, Иссык-Куль, Нарын, Ош, Джалал-Абад, Баткен)',
          ],
          relationshipType: 'Этнополитическое ядро народно-племенных объединений',
          explanation:
            'В XV–XVIII вв. объединения Правого, Левого крыла и Ичкилик окончательно закрепились на территории современного Кыргызстана.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: [
            'Алматы (Кеген — Каркыра)',
            'Жамбыл (предгорья Мерке — Тараз)',
          ],
          relationshipType:
            'Северный пастбищный рубеж и союзная полоса с Казахским ханством',
          explanation:
            'В Чу-Илийских горах и Каркыре кыргызские и казахские племена соседствовали и совместно отражали джунгарское нашествие.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: ['Джерге-Тал (Лахш)', 'Восточный Памир (Мургаб — Сары-Кол)'],
          relationshipType: 'Исторические поселения кыргызов Ичкилик',
          explanation:
            'Каратегин и Восточный Памир известны как места расселения кыргызских племён с XVI–XVIII веков.',
        },
        Кытай: {
          countryName: 'Китай',
          modernRegions: ['Кызыл-Суу (Артуш, Ак-Чий, Улугчат, Ак-Тоо)', 'Текес'],
          relationshipType: 'Кыргызы Восточного Тянь-Шаня — Кашгара',
          explanation:
            'Источники (Махмуд Чорос и др.) отмечают активную политическую роль кыргызов в горах к северо-западу от Кашгара (нынешний Кызыл-Суу).',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: [
            'Окраина Ферганской долины (предгорья Андижана, Ферганы, Намангана)',
          ],
          relationshipType: 'Зимние пастбища и торговый рубеж южных кыргызов',
          explanation:
            'В XVII–XVIII вв. кыргызские бии активно участвовали в политической жизни городов Ферганской долины.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Чуй — Талас — Или)',
          explanation:
            'После вытеснения джунгар при Атаке-бие кыргызы полностью вернули долины Чу–Талас–Кемин и граничили с Казахским ханством.',
        },
        Түштүк: {
          title: 'Южное направление (Алай — Каратегин — Памир)',
          explanation:
            'К югу от Алая в высокогорьях Джерге-Тала и Мургаба (Памир) современного Таджикистана расселились кыргызы группы Ичкилик.',
        },
        Чыгыш: {
          title: 'Восточное направление (Каркыра — Какшаал — горы Кашгара)',
          explanation:
            'К востоку от Иссык-Куля кыргызские жайлоо тянулись до Текеса и Кызыл-Суу в современном Китае, соседствуя с Яркендским ханством.',
        },
        Батыш: {
          title: 'Западное направление (Ферганская долина — Андижан — Ташкент)',
          explanation:
            'В эпоху Кубат-бия и Ажы-бия кыргызы поддерживали тесные политические связи с торговыми городами Ферганской долины.',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        '15th–18th centuries (Moghulistan, Right–Left Wing, and Ichkilik Confederations)',
      mapScaleHint: 'Tian Shan – Zhetysu – Fergana – Kashgar regional map',
      mapScopeNote:
        'Between the 15th and 18th centuries, Kyrgyz tribal-confederal statehood (Right Wing, Left Wing, Ichkilik) crystallized in the Tian Shan. The map distinguishes Tagai Biy’s north-central confederation, the southern Ichkilik/Kubat Biy realm, and neighboring khanates.',
      borderAccuracyDisclaimer:
        'Confederation boundaries shifted with seasonal pastures and political alliances. During the first half of the 18th century, migration ranges widened amid Dzungar campaigns.',
      zones: {
        'zone-kyrgyz-right-left': {
          name: 'Northern & Inner Tian Shan Kyrgyz Confederation (Right and Left Wings)',
          shortMapLabel: 'Right – Left Wing (Tian Shan)',
          label: 'Domain of Tagai Biy / Atake Biy',
          controllingPolity:
            'Kyrgyz Right and Left Wing tribal union (from Muhammad Kyrgyz / Tagai Biy to Atake Biy)',
          description:
            'Kyrgyz confederation spanning Issyk-Kul, Naryn, Chuy, Talas, and Jumgal from the early 16th-century seat of Muhammad Kyrgyz (Tagai Biy) in Barskoon through the era of Mamatkul, Kubat, and Atake Biy.',
          modernLocation:
            'North-Central Kyrgyzstan, borderlands of Southeastern Kazakhstan',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan'],
          modernProvinces: [
            'Issyk-Kul Region (Barskoon – San-Tash)',
            'Naryn Region (Kochkor – At-Bashy – Jumgal)',
            'Chuy Region (Kemin – Suusamyr)',
            'Talas Region',
            'Jambyl – Almaty foothills (Kazakhstan)',
          ],
          historicalImportance:
            'Core arena that fostered Kyrgyz consolidation ("wild lions of Moghulistan"), resistance against Dzungar invasions, and Atake Biy’s 1785 diplomacy.',
          sources: [
            'Mirza Muhammad Haidar — "Tarikh-i Rashidi"',
            '"Majmu al-Tawarikh" (Saif ad-Din Akhsikendi)',
            'T. Omurbekov, O. Karaev, K. Moldokasymov — History of Kyrgyzstan',
          ],
        },
        'zone-kyrgyz-ichkilik': {
          name: 'Southern Kyrgyzstan, Alay, Pamir & Eastern Fergana (Ichkilik and Adigine)',
          shortMapLabel: 'Ichkilik – Alay – Fergana',
          label: 'Southern Kyrgyz confederations',
          controllingPolity:
            'Southern Kyrgyz tribal union led by Kubat Biy and Ajy Biy',
          description:
            '18th-century Kyrgyz domains led by Kubat Biy and Ajy Biy encompassing Osh, Uzgen, Ketmen-Tobe, Alay, Karategin, Batken, Chon-Alay, and the Kashgar foothills.',
          modernLocation:
            'Southern Kyrgyzstan, Eastern Uzbekistan margin, Eastern Tajikistan (Karategin–Pamir), Western China (Kizilsu)',
          modernCountries: ['Kyrgyzstan', 'Uzbekistan', 'Tajikistan', 'China'],
          modernProvinces: [
            'Osh Region (Osh, Alay, Chon-Alay)',
            'Jalal-Abad Region (Aksy, Ketmen-Tobe, Uzgen)',
            'Batken Region',
            'Andijan – Fergana foothills (Uzbekistan)',
            'Jirgatal – Murghab (Tajikistan)',
            'Kizilsu Kyrgyz Autonomous Prefecture (China)',
          ],
          historicalImportance:
            'Key factor in Fergana’s balance of power that won Kubat Biy recognition as "King of the Kyrgyz" and regulated Kokand–Kashgar trade.',
          sources: [
            'V. M. Ploskikh — 18th-century Kyrgyz–Central Asian relations',
            'Qing archives ("Xiyu Zhi" — Kubat Biy, Ajy Biy)',
          ],
        },
        'zone-neighbor-kazakh-yarkend': {
          name: 'Neighboring States: Kazakh Khanate (North), Yarkand Khanate / Dzungaria (East)',
          shortMapLabel: 'Kazakh Khanate – Yarkand Frontier',
          label: 'Neighboring state / region',
          controllingPolity:
            'Kazakh Khanate (Senior Juz) · Yarkand Khanate · Dzungar Khanate (17th–18th c.)',
          description:
            'In the 16th–17th centuries the Kyrgyz allied closely with the Kazakh Khanate to the north (Esim Khan, Haqnazar eras), while clashing to the east with the Kashgar-Yarkand and later Dzungar Khanates.',
          modernLocation:
            'Southern Kazakhstan, Western China (Xinjiang), Central Uzbekistan',
          modernCountries: ['Kazakhstan', 'China', 'Uzbekistan'],
          modernProvinces: [
            'Senior Juz / Jambyl – Almaty',
            'Xinjiang – Ili / Kashgar',
            'Bukhara – Samarkand',
          ],
          historicalImportance:
            'Joint Kyrgyz–Kazakh resistance during the Dzungar wars (1680–1757) preserved the independence of Central Asian peoples.',
          sources: [
            'V. A. Moiseev — Dzungaria and Kyrgyz–Kazakh relations',
            'M. Abduraimov',
          ],
        },
      },
      markers: {
        'm-barskoon-state': {
          name: 'Barskoon (Seat of Muhammad Kyrgyz)',
          modernEquivalent: 'Jeti-Oguz District, Issyk-Kul Region (Kyrgyzstan)',
          periodNote: 'Early 16th century (~1514–1524)',
          description:
            'Central seat from which Tagai Biy (Muhammad Kyrgyz) united the northern Kyrgyz tribes.',
        },
        'm-chui-atake': {
          name: 'Chuy – Chon-Kemin (Seat of Atake Biy)',
          modernEquivalent: 'Chon-Kemin, Chuy Region (Kyrgyzstan)',
          periodNote: 'Second half of the 18th century',
          description:
            'Center of Kyrgyz reclamation of the Chuy Valley after Dzungar retreat; sent the first diplomatic mission to Russia in 1785.',
        },
        'm-osh-kubat': {
          name: 'Osh – Alay (Domain of Kubat Biy / Ajy Biy)',
          modernEquivalent: 'Osh Region (Kyrgyzstan)',
          periodNote: '18th century',
          description:
            'Political consolidation center of the southern Kyrgyz and diplomatic hub between Kashgar and Fergana.',
        },
        'm-santash': {
          name: 'San-Tash Pass',
          modernEquivalent: 'Tup District, eastern Issyk-Kul (Kyrgyzstan)',
          periodNote: '14th–18th centuries',
          description:
            'Historic mountain pass linking Karkyra and Lake Issyk-Kul, associated with military campaigns.',
        },
        'm-andijan-fergana-border': {
          name: 'Andijan – Aksy Border (Kara-Darya)',
          modernEquivalent: 'Jalal-Abad / Andijan border (Kyrgyzstan – Uzbekistan)',
          periodNote: '16th–18th centuries',
          description:
            'Political and commercial corridor between Ketmen-Tobe–Aksy and the cities of the Fergana Valley.',
        },
      },
      routes: {
        'r-khs-atake-1785': {
          name: '1785 Diplomatic Mission of Atake Biy to Russia',
          periodNote: '1785–1788',
          description:
            'Historic diplomatic journey of the first Kyrgyz embassy led by Abdyrakhman Kuchakov and Shergazy from the Chuy Valley via Semipalatinsk and Omsk to Empress Catherine II’s court in St. Petersburg.',
          relatedPolity: 'Sarybagysh / Northern Kyrgyz Confederation (Atake Biy)',
          sourceNote: 'Omsk and St. Petersburg archives, D. Saparaliev',
        },
        'r-khs-internal-unity': {
          name: 'Tian Shan – Fergana – Alay Inter-Tribal Solidarity Corridor',
          periodNote: '16th–18th centuries',
          description:
            'Routes of mutual support, seasonal pasture exchange, and political coordination among Kyrgyz tribes of Barskoon, Naryn, Ketmen-Tobe, and Osh–Alay during and after the Dzungar invasions.',
          relatedPolity: 'Right Wing, Left Wing, and Ichkilik confederations',
          sourceNote: 'T. Omurbekov, O. Karaev, "Majmu al-Tawarikh"',
        },
      },
      thenAndNow: {
        'tn-khs-1': {
          historicalName: 'Kyrgyz Seat in Moghulistan (Barskoon – Tian Shan)',
          modernName: 'Entire mountainous territory of Kyrgyzstan (7 regions)',
          changeSummary:
            'Lands held by the Right Wing, Left Wing, and Ichkilik unions in the 16th–18th centuries formed the territorial core of the modern Kyrgyz Republic.',
        },
        'tn-khs-2': {
          historicalName: 'Ichkilik – Alay – Karategin – Kizilsu',
          modernName:
            'Southern Kyrgyzstan + Jirgatal/Murghab (Tajikistan) + Kizilsu (China)',
          changeSummary:
            'Historically settled Kyrgyz communities in Karategin, the Pamirs, and Kizilsu now lie in neighboring states.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'All 7 regions (Chuy, Talas, Issyk-Kul, Naryn, Osh, Jalal-Abad, Batken)',
          ],
          relationshipType: 'Ethnopolitical core of Kyrgyz tribal confederations',
          explanation:
            'Between the 15th and 18th centuries, the Right Wing, Left Wing, and Ichkilik confederations became firmly established across modern Kyrgyzstan.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: [
            'Almaty (Kegen – Karkyra)',
            'Jambyl (Merke – Taraz foothills)',
          ],
          relationshipType:
            'Northern pasture frontier and allied belt with the Kazakh Khanate',
          explanation:
            'In the Chuy-Ili mountains and Karkyra, Kyrgyz and Kazakh tribes lived side by side and jointly resisted Dzungar expansion.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: ['Jirgatal (Lakhsh)', 'Eastern Pamir (Murghab – Sary-Kol)'],
          relationshipType: 'Historic settlements of Ichkilik Kyrgyz',
          explanation:
            'Karategin and the Eastern Pamirs have been documented homes of Kyrgyz tribes since the 16th–18th centuries.',
        },
        Кытай: {
          countryName: 'China',
          modernRegions: ['Kizilsu (Artux, Akqi, Wuqia, Akto)', 'Tekes'],
          relationshipType: 'Eastern Tian Shan – Kashgar Kyrgyz tribes',
          explanation:
            'Sources such as Mahmud Choros note the active political role of Kyrgyz tribes in the mountains northwest of Kashgar (modern Kizilsu).',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: [
            'Fergana Valley rim (Andijan, Fergana, Namangan foothills)',
          ],
          relationshipType: 'Winter pasture and trade frontier of southern Kyrgyz',
          explanation:
            'In the 17th–18th centuries, Kyrgyz biys played an active role in the political affairs of Fergana cities.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Chuy – Talas – Ili)',
          explanation:
            'After driving back the Dzungars, under Atake Biy the Kyrgyz reclaimed Chuy–Talas–Kemin and bordered the Kazakh Khanate.',
        },
        Түштүк: {
          title: 'Southern Direction (Alay – Karategin – Pamirs)',
          explanation:
            'South of Alay in the highlands of Jirgatal and Murghab (Pamirs) in modern Tajikistan settled the Ichkilik Kyrgyz.',
        },
        Чыгыш: {
          title: 'Eastern Direction (Karkyra – Kakshaal – Kashgar Mountains)',
          explanation:
            'East of Issyk-Kul, Kyrgyz summer pastures extended to Tekes and Kizilsu in modern China, bordering the Yarkand Khanate.',
        },
        Батыш: {
          title: 'Western Direction (Fergana Valley – Andijan – Tashkent Corridor)',
          explanation:
            'During the era of Kubat Biy and Ajy Biy, Kyrgyz leaders maintained close political ties with Fergana’s commercial cities.',
        },
      },
    },
  },
  'kokand-period': {
    RU: {
      mapPeriodHeading:
        'Конец XVIII в. – 1876 г. (Кокандское ханство и объединение Ормон-хана)',
      mapScaleHint: 'Региональная политическая карта: Фергана — Тянь-Шань',
      mapScopeNote:
        'В начале XIX в. Кокандское ханство построило крепости в Южном, а затем и Северном Кыргызстане (Пишпек, Токмок, Куртка, Каракол). В это же время северные кыргызы объединились в ханство вокруг Ормон-хана (1842–1854), а на Алае Курманжан Датка сохраняла политическую автономию.',
      borderAccuracyDisclaimer:
        'В Северном Кыргызстане власть Коканда в основном ограничивалась гарнизонами крепостей, тогда как внутренние долины управлялись кыргызскими манапами и биями.',
      zones: {
        'zone-kokand-core': {
          name: 'Ядро Кокандского ханства (Фергана — Южный Кыргызстан — Ташкент)',
          shortMapLabel: 'Кокандское ханство (ядро)',
          label: 'Постоянный центр ханства',
          controllingPolity:
            'Кокандское ханство (при активном участии Алымбек-датки, Нузуп-бия, Полот-хана)',
          description:
            'Государственное ядро, включавшее Коканд, Маргилан, Андижан, Ош, Узген, Баткен, Аксы, Ташкент и Чон-Алай. Кыргызские предводители (Нузуп-минбаши, Алымкул-аталык, Алымбек-датка) занимали высшие посты при дворе.',
          modernLocation:
            'Узбекистан (Фергана — Ташкент), Южный Кыргызстан, Северный Таджикистан, Южный Казахстан',
          modernCountries: ['Узбекистан', 'Кыргызстан', 'Таджикистан', 'Казахстан'],
          modernProvinces: [
            'Фергана — Андижан — Наманган — Ташкент (Узбекистан)',
            'Ош — Джалал-Абад — Баткен (Кыргызстан)',
            'Согд — Худжанд — Каратегин (Таджикистан)',
            'Туркестан — крепость Чимкент (Казахстан)',
          ],
          historicalImportance:
            'Очаг народного восстания 1873–1876 гг. под руководством кыргыза Исхака Асан уулу (Полот-хана).',
          sources: [
            'В. М. Плоских — «Киргизы и Кокандское ханство»',
            'Т. Кененсариев — «Политическое развитие Кыргызстана в 50–70-х гг. XIX в.»',
          ],
        },
        'zone-north-kyrgyz-ormon': {
          name: 'Северный Кыргызстан: объединение Ормон-хана (1842–1854) и линия кокандских крепостей',
          shortMapLabel: 'Ханство Ормона / Кокандские крепости',
          label: 'Спорная / изменчивая граница',
          controllingPolity:
            'Союз северных кыргызских племён (Ормон-хан) · Кокандские крепости (Пишпек, Куртка)',
          description:
            'Территория Чу, Иссык-Куля, Нарына и Таласа, где на курултае в Кызыл-Токое 1842 г. Ормон Ниязбек уулу был провозглашён ханом кыргызов. В 1832 г. Тайлак-батыр разгромил в Нарыне 7-тысячное кокандское войско.',
          modernLocation:
            'Северо-Центральный Кыргызстан (Чуй, Иссык-Куль, Нарын, Талас)',
          modernCountries: ['Кыргызстан', 'Казахстан'],
          modernProvinces: [
            'Чуй',
            'Иссык-Куль',
            'Нарын',
            'Талас',
            'Пограничная полоса Жамбыл — Алматы',
          ],
          historicalImportance:
            'Попытка восстановления кыргызской государственности в XIX в. (свод норм «Ормон окуу») и оборона от похода Кенесары в 1847 г.',
          sources: [
            'Д. Сапаралиев, К. Усенбаев, Ч. Валиханов («Поездка на Иссык-Куль»)',
          ],
        },
        'zone-neighbor-bukhara-russia-qing': {
          name: 'Соседние державы: Российская империя (север), Бухарский эмират (запад), империя Цин (восток)',
          shortMapLabel: 'Рубежи России / Цин',
          label: 'Соседнее государство / регион',
          controllingPolity:
            'Российская империя (север) · Бухарский эмират (запад) · Империя Цин (восток)',
          description:
            'На западе Коканд соперничал с Бухарским эмиратом на направлении Самарканд–Джизак; с севера приближалась Российская империя (основавшая укрепление Верный в 1854 г.); на востоке империя Цин удерживала Кашгар.',
          modernLocation:
            'Восточный Казахстан — Семиречье, Центральный Узбекистан, Западный Китай (Кашгар)',
          modernCountries: ['Казахстан', 'Узбекистан', 'Китай'],
          modernProvinces: [
            'Алматы (укрепление Верный)',
            'Самарканд — Бухара',
            'Кашгар (Синьцзян)',
          ],
          historicalImportance:
            'Геополитическое давление трёх крупных держав привело к упразднению Кокандского ханства в 1876 году.',
          sources: [
            'Б. Бабаджанов — «Кокандское ханство: власть, политика, религия»',
          ],
        },
      },
      markers: {
        'm-osh-alymbek': {
          name: 'Ош (ставка Алымбек-датки)',
          modernEquivalent: 'Город Ош, Кыргызстан',
          periodNote: '1831–1862',
          description:
            'Южная ставка, где правитель Андижанского вилайета Алымбек-датка построил Ак-Мечеть и медресе.',
        },
        'm-kurtka-tailak': {
          name: 'Крепость Куртка — мавзолей Тайлак-батыра',
          modernEquivalent: 'Ак-Талинский район, Нарынская область (Кыргызстан)',
          periodNote: '1832–1863',
          description:
            'Кокандская крепость на Нарыне и край Тайлак-батыра, победившего в 1832 г. 7-тысячное кокандское войско.',
        },
        'm-pishpek-fort': {
          name: 'Крепость Пишпек (1825–1862)',
          modernEquivalent: 'Центр города Бишкек, Кыргызстан',
          periodNote: '1825–1862',
          description:
            'Кокандская крепость в Чуйской долине; взята в 1862 г. восставшими кыргызами во главе с Байтик-батыром.',
        },
        'm-kyzyl-tokoy-ormon': {
          name: 'Кызыл-Токой (курултай 1842 г.)',
          modernEquivalent: 'Направление Балыкчы/Кочкор, Кыргызстан',
          periodNote: '1842 г.',
          description:
            'Историческое место, где главы кыргызских племён подняли Ормон-хана на белой кошме.',
        },
        'm-kokand-capital': {
          name: 'Город Коканд (Ханский дворец)',
          modernEquivalent: 'Город Коканд, Ферганская область (Узбекистан)',
          periodNote: '1709–1876',
          description:
            'Столица Кокандского ханства; здесь несли государственную службу Алымбек-датка, Нузуп-бий и Алымкул-аталык.',
        },
      },
      routes: {
        'r-kokand-forts-corridor': {
          name: 'Сеть кокандских крепостей и караванов (Коканд — Ош — Куртка — Пишпек)',
          periodNote: '1825–1862 гг.',
          description:
            'Военно-налоговый и торговый караванный тракт от кокандской ставки через Ош, Тогуз-Торо и Куртку (Нарын) к крепости Пишпек.',
          relatedPolity: 'Кокандское ханство / кыргызские вилайеты',
          sourceNote: 'В. М. Плоских — «Киргизы и Кокандское ханство»',
        },
        'r-kokand-ormon-alai-link': {
          name: 'Линия связей северо- и южнокыргызских объединений',
          periodNote: 'Середина XIX в.',
          description:
            'Перевальные связи между владениями Ормон-хана и Тайлак-батыра (Иссык-Куль–Нарын) и землями Алымбек-датки и Курманжан Датки (Ош–Алай).',
          relatedPolity: 'Севернокыргызское ханство и Алайское даткаство',
          sourceNote: 'Т. Кененсариев, Ч. Валиханов',
        },
      },
      thenAndNow: {
        'tn-kok-1': {
          historicalName: 'Фергано-Сырдарьинское ядро Кокандского ханства',
          modernName:
            'Узбекистан (Фергана, Ташкент), Южный Кыргызстан, Северный Таджикистан, Южный Казахстан',
          changeSummary:
            'Кокандское ханство некогда объединяло территории нынешних четырёх республик Центральной Азии.',
        },
        'tn-kok-2': {
          historicalName: 'Крепости Пишпек и Токмок',
          modernName: 'Города Бишкек и Токмок (Чуйская область)',
          changeSummary:
            'Крепости XIX в. выросли в современную столицу Кыргызстана Бишкек и город Токмок.',
        },
        'tn-kok-3': {
          historicalName: 'Севернокыргызское объединение Ормон-хана',
          modernName: 'Чуйская, Иссык-Кульская, Нарынская и Таласская области',
          changeSummary:
            'Земли северных кыргызских племён сегодня образуют северные области Кыргызской Республики.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Ош, Джалал-Абад, Баткен (внутренние области Коканда)',
            'Чуй, Иссык-Куль, Нарын, Талас (крепости и ханство Ормона)',
          ],
          relationshipType:
            'Восточно-северные вилайеты ханства и автономное кыргызское объединение',
          explanation:
            'Южный Кыргызстан находился в политическом сердце Кокандского ханства, а на севере разворачивалось соперничество власти Ормон-хана и кокандских гарнизонов.',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: [
            'Фергана (Коканд, Маргилан)',
            'Андижан',
            'Наманган',
            'Ташкент',
          ],
          relationshipType:
            'Столица ханства и главная экономическая база',
          explanation:
            'Столичный город Коканд и крупнейшие земледельческие оазисы расположены в современном Узбекистане.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: ['Согдийская область (Худжанд, Ура-Тюбе)', 'Каратегин'],
          relationshipType: 'Западноферганский рубеж',
          explanation:
            'Спорная граница между Кокандом и Бухарой проходила через Худжанд и Ура-Тюбе.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: [
            'Туркестан — Чимкент — Аулие-Ата (Тараз) — Ак-Мечеть',
          ],
          relationshipType: 'Линия северных крепостей ханства (до 1864 г.)',
          explanation:
            'До 1850–1860-х гг. кокандские крепости простирались вдоль Сырдарьи до Туркестана и Чимкента.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Пишпек — Чимкент — граница с Россией)',
          explanation:
            'После основания Российской империей укрепления Верный (Алматы) в 1854 г. в Чуйской и Таласской долинах началось пограничное противостояние с российскими войсками.',
        },
        Түштүк: {
          title: 'Южное направление (Алай — Памир)',
          explanation:
            'Алымбек-датка и Курманжан Датка управляли Алаем и предгорьями Памира, сохраняя автономию вплоть до Алайской экспедиции 1876 г.',
        },
        Чыгыш: {
          title: 'Восточное направление (Нарын — Тянь-Шань — Кашгар)',
          explanation:
            'От крепости Куртка через перевал Торугарт поддерживались торговые и политические связи с Кашгаром (государство Якуб-бека / империя Цин).',
        },
        Батыш: {
          title: 'Западное направление (Коканд — Худжанд — граница с Бухарой)',
          explanation:
            'На западе Кокандское ханство вело непрерывную борьбу с Бухарским эмиратом за Худжанд, Ура-Тюбе и Ташкент.',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        'Late 18th century – 1876 (Kokand Khanate and Ormon Khan’s Confederation)',
      mapScaleHint: 'Fergana – Tian Shan regional political map',
      mapScopeNote:
        'In the early 19th century the Khanate of Kokand built fortresses in southern and later northern Kyrgyzstan (Pishpek, Tokmok, Kurtka, Karakol). Concurrently, northern Kyrgyz formed a khanate under Ormon Khan (1842–1854), while Kurmanjan Datka preserved political autonomy in Alay.',
      borderAccuracyDisclaimer:
        'In northern Kyrgyzstan, Kokand authority was largely confined to fortress garrisons while interior valleys remained governed by Kyrgyz manaps and biys.',
      zones: {
        'zone-kokand-core': {
          name: 'Core of the Kokand Khanate (Fergana – Southern Kyrgyzstan – Tashkent)',
          shortMapLabel: 'Kokand Khanate (Core)',
          label: 'Permanent core of the Khanate',
          controllingPolity:
            'Kokand Khanate (with prominent Kyrgyz statesmen Alymbek Datka, Nuzup Biy, Polot Khan)',
          description:
            'State heartland comprising Kokand, Margilan, Andijan, Osh, Uzgen, Batken, Aksy, Tashkent, and Chon-Alay. Kyrgyz datkas and leaders (Nuzup Mingbashy, Alymkul Atalyk, Alymbek Datka) held senior state offices.',
          modernLocation:
            'Uzbekistan (Fergana–Tashkent), Southern Kyrgyzstan, Northern Tajikistan, Southern Kazakhstan',
          modernCountries: ['Uzbekistan', 'Kyrgyzstan', 'Tajikistan', 'Kazakhstan'],
          modernProvinces: [
            'Fergana – Andijan – Namangan – Tashkent (Uzbekistan)',
            'Osh – Jalal-Abad – Batken (Kyrgyzstan)',
            'Sughd – Khujand – Karategin (Tajikistan)',
            'Turkistan – Shymkent fortress (Kazakhstan)',
          ],
          historicalImportance:
            'Heartland of the 1873–1876 popular uprising led by Kyrgyz leader Iskhak Asan uulu (Polot Khan).',
          sources: [
            'V. M. Ploskikh — "The Kyrgyz and the Kokand Khanate"',
            'T. Kenensariev — "Political Development of Kyrgyzstan in the 1850s–1870s"',
          ],
        },
        'zone-north-kyrgyz-ormon': {
          name: 'Northern Kyrgyzstan: Ormon Khan’s Confederation (1842–1854) & Kokand Fortress Line',
          shortMapLabel: 'Ormon Khanate / Kokand Forts',
          label: 'Contested / shifting border',
          controllingPolity:
            'Northern Kyrgyz tribal union (Ormon Khan) · Kokand forts (Pishpek, Kurtka)',
          description:
            'Chuy, Issyk-Kul, Naryn, and Talas regions where Ormon Niyazbek uulu was proclaimed "Khan of the Kyrgyz" at the 1842 Kyzyl-Tokoy kurultai. In 1832 Tailak Baatyr routed a 7,000-strong Kokand force in Naryn.',
          modernLocation:
            'North-Central Kyrgyzstan (Chuy, Issyk-Kul, Naryn, Talas)',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan'],
          modernProvinces: [
            'Chuy',
            'Issyk-Kul',
            'Naryn',
            'Talas',
            'Jambyl – Almaty borderland strip',
          ],
          historicalImportance:
            '19th-century effort to restore Kyrgyz statehood ("Ormon Okuu" legal code) and defend the homeland against Kenesary’s 1847 campaign.',
          sources: [
            'D. Saparaliev, K. Usenbaev, Ch. Valikhanov ("Journey to Issyk-Kul")',
          ],
        },
        'zone-neighbor-bukhara-russia-qing': {
          name: 'Neighboring Empires: Russian Empire (North), Emirate of Bukhara (West), Qing Empire (East)',
          shortMapLabel: 'Russian / Qing Frontiers',
          label: 'Neighboring state / region',
          controllingPolity:
            'Russian Empire (North) · Emirate of Bukhara (West) · Qing Empire (East)',
          description:
            'To the west Kokand rivaled the Emirate of Bukhara around Samarkand–Jizzakh; to the north Russia advanced (founding Fort Verny/Almaty in 1854); to the east the Qing held Kashgar.',
          modernLocation:
            'Eastern Kazakhstan – Zhetysu, Central Uzbekistan, Western China (Kashgar)',
          modernCountries: ['Kazakhstan', 'Uzbekistan', 'China'],
          modernProvinces: [
            'Almaty (Fort Verny)',
            'Samarkand – Bukhara',
            'Kashgar (Xinjiang)',
          ],
          historicalImportance:
            'Geopolitical pressure from three major powers culminated in the abolition of the Kokand Khanate in 1876.',
          sources: [
            'B. Babadjanov — "The Kokand Khanate: Power, Politics, Religion"',
          ],
        },
      },
      markers: {
        'm-osh-alymbek': {
          name: 'Osh (Seat of Alymbek Datka)',
          modernEquivalent: 'Osh City, Kyrgyzstan',
          periodNote: '1831–1862',
          description:
            'Southern seat where Andijan vilayet governor Alymbek Datka built the Ak-Mechet mosque and madrasa.',
        },
        'm-kurtka-tailak': {
          name: 'Kurtka Fort – Tailak Baatyr Mausoleum',
          modernEquivalent: 'Ak-Talaa District, Naryn Region (Kyrgyzstan)',
          periodNote: '1832–1863',
          description:
            'Kokand fort on the Naryn River and homeland of Tailak Baatyr, who defeated a 7,000-man Kokand army in 1832.',
        },
        'm-pishpek-fort': {
          name: 'Pishpek Fortress (1825–1862)',
          modernEquivalent: 'Central Bishkek, Kyrgyzstan',
          periodNote: '1825–1862',
          description:
            'Kokand fortress in the Chuy Valley, captured in 1862 by insurgents led by Baitik Baatyr.',
        },
        'm-kyzyl-tokoy-ormon': {
          name: 'Kyzyl-Tokoy (1842 Kurultai)',
          modernEquivalent: 'Balykchy/Kochkor corridor, Kyrgyzstan',
          periodNote: '1842',
          description:
            'Historic site where Kyrgyz tribal chiefs raised Ormon Khan on white felt.',
        },
        'm-kokand-capital': {
          name: 'Kokand City (Khan’s Palace)',
          modernEquivalent: 'Kokand City, Fergana Region (Uzbekistan)',
          periodNote: '1709–1876',
          description:
            'Capital of the Kokand Khanate where Alymbek Datka, Nuzup Biy, and Alymkul Atalyk served in high state office.',
        },
      },
      routes: {
        'r-kokand-forts-corridor': {
          name: 'Kokand Fortress & Caravan Network (Kokand – Osh – Kurtka – Pishpek)',
          periodNote: '1825–1862',
          description:
            'Military-fiscal and commercial caravan highway linking the Kokand court through Osh, Toguz-Toro, and Kurtka (Naryn) to Pishpek fortress.',
          relatedPolity: 'Kokand Khanate / Kyrgyz vilayets',
          sourceNote: 'V. M. Ploskikh — "The Kyrgyz and the Kokand Khanate"',
        },
        'r-kokand-ormon-alai-link': {
          name: 'North–South Communication Line of Kyrgyz Confederations',
          periodNote: 'Mid-19th century',
          description:
            'Mountain-pass connections linking Ormon Khan and Tailak Baatyr in Issyk-Kul–Naryn with Alymbek Datka and Kurmanjan Datka in Osh–Alay.',
          relatedPolity: 'Northern Kyrgyz Khanate and Alay Datka domain',
          sourceNote: 'T. Kenensariev, Ch. Valikhanov',
        },
      },
      thenAndNow: {
        'tn-kok-1': {
          historicalName: 'Fergana – Syr Darya Core of the Kokand Khanate',
          modernName:
            'Uzbekistan (Fergana, Tashkent), Southern Kyrgyzstan, Northern Tajikistan, Southern Kazakhstan',
          changeSummary:
            'The Kokand Khanate once united territories belonging today to four Central Asian republics.',
        },
        'tn-kok-2': {
          historicalName: 'Pishpek and Tokmok Fortresses',
          modernName: 'Bishkek and Tokmok Cities (Chuy Region)',
          changeSummary:
            '19th-century forts grew into Kyrgyzstan’s modern capital Bishkek and the city of Tokmok.',
        },
        'tn-kok-3': {
          historicalName: 'Ormon Khan’s Northern Kyrgyz Confederation',
          modernName: 'Chuy, Issyk-Kul, Naryn, and Talas Regions',
          changeSummary:
            'Historic lands of the northern Kyrgyz tribes now form the northern regions of the Kyrgyz Republic.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'Osh, Jalal-Abad, Batken (Kokand heartland)',
            'Chuy, Issyk-Kul, Naryn, Talas (forts and Ormon Khanate)',
          ],
          relationshipType:
            'Eastern-northern vilayets and autonomous Kyrgyz confederation',
          explanation:
            'Southern Kyrgyzstan sat near Kokand’s political core, while in the north Ormon Khan’s independent rule contended with Kokand garrisons.',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: [
            'Fergana (Kokand, Margilan)',
            'Andijan',
            'Namangan',
            'Tashkent',
          ],
          relationshipType: 'Capital city and primary economic base of the Khanate',
          explanation:
            'The capital Kokand and major irrigated oases lie in modern Uzbekistan.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: ['Sughd Region (Khujand, Ura-Tyube)', 'Karategin'],
          relationshipType: 'Western Fergana frontier',
          explanation:
            'The contested Kokand–Bukhara frontier ran through Khujand and Ura-Tyube.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: [
            'Turkistan – Shymkent – Aulie-Ata (Taraz) – Ak-Mechet',
          ],
          relationshipType: 'Northern fortress line of the Khanate (until 1864)',
          explanation:
            'Until the 1850s–1860s, Kokand outposts stretched along the Syr Darya to Turkistan and Shymkent.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Pishpek – Shymkent – Russian Frontier)',
          explanation:
            'After Russia founded Fort Verny (Almaty) in 1854, border clashes with Russian forces unfolded across the Chuy and Talas valleys.',
        },
        Түштүк: {
          title: 'Southern Direction (Alay – Pamirs)',
          explanation:
            'Alymbek Datka and Kurmanjan Datka governed Alay and the Pamir foothills, maintaining autonomy until the 1876 Alay expedition.',
        },
        Чыгыш: {
          title: 'Eastern Direction (Naryn – Tian Shan – Kashgar)',
          explanation:
            'From Kurtka Fort over Torugart Pass ran commercial and diplomatic routes to Kashgar (Yaqub Beg’s state / Qing Empire).',
        },
        Батыш: {
          title: 'Western Direction (Kokand – Khujand – Bukhara Frontier)',
          explanation:
            'To the west, Kokand fought the Emirate of Bukhara continuously over Khujand, Ura-Tyube, and Tashkent.',
        },
      },
    },
  },
};
