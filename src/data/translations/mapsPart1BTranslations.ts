import type { EraMapTranslationOverlay } from './timeMachineTranslations';

export const MAPS_PART_1B_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', EraMapTranslationOverlay>
> = {
  'wusun-period': {
    RU: {
      mapPeriodHeading:
        'II в. до н. э. – IV/V вв. н. э. (Государство Усунь и Давань)',
      mapScaleHint:
        'Региональная политическая карта: Тянь-Шань — Семиречье — Фергана',
      mapScopeNote:
        'Центральные земли государства Усунь простирались от Иссык-Куля до долины Или. На карте раздельно показаны ставка усуней, ферганское царство Давань (Паркана) и сфера влияния Кангюя на западе без взаимного наложения.',
      borderAccuracyDisclaimer:
        'Поскольку в летописях «Хань шу» и «Ши цзи» рубежи государств описаны приближённо, границы реконструированы условно.',
      zones: {
        'zone-wusun-core': {
          name: 'Государство Усунь (ставка Гуньмо: Иссык-Куль — Нарын — Чуй — Или)',
          shortMapLabel: 'Государство Усунь (ставка Чигучен)',
          label: 'Основная государственная территория',
          controllingPolity: 'Царство Усунь Гуньмо (ставка Чигучен)',
          description:
            'Мощное кочевое государство с середины II в. до н. э. по IV–V вв. н. э., владевшее Иссык-Кулем, Чу, Нарыном, востоком Таласа и долиной Или (около 120 тыс. кибиток и 630 тыс. жителей).',
          modernLocation:
            'Северо-Восточный Кыргызстан, Юго-Восточный Казахстан, запад долины Или (Китай)',
          modernCountries: ['Кыргызстан', 'Казахстан', 'Китай'],
          modernProvinces: [
            'Иссык-Кульская область (ставка Чигучен)',
            'Нарынская область (Кочкор)',
            'Чуйская область',
            'Алматинская — Жетысуская области (Казахстан)',
            'Долина Или (Китай)',
          ],
          historicalImportance:
            'Контролировало тянь-шаньский участок Великого Шёлкового пути и вело равноправную дипломатию с империей Хань и державой Хунну.',
          sources: [
            'Сыма Цянь — «Ши цзи» (гл. 123, Повествование о Давани)',
            'Бань Гу — «Хань шу» (раздел о Западном крае)',
            'Подводная археология Иссык-Куля (Чигучен)',
          ],
        },
        'zone-davan-west': {
          name: 'Давань (Паркана / Древнее Ферганское государство)',
          shortMapLabel: 'Давань — Ферганское государство',
          label: 'Соседнее оседлое государство',
          controllingPolity: 'Царство Давань (города Эрши / Гуйшань)',
          description:
            'Земледельческое государство Ферганской долины, насчитывавшее около 70 укреплённых городов и прославившееся ирригацией и легендарными «небесными конями» (охватывало и южные долины Кыргызстана).',
          modernLocation:
            'Ферганская долина (Южный Кыргызстан, Восточный Узбекистан, Северный Таджикистан)',
          modernCountries: ['Кыргызстан', 'Узбекистан', 'Таджикистан'],
          modernProvinces: [
            'Ошская область (Узген — Ош — Араван)',
            'Джалал-Абадская область',
            'Андижан — Наманган — Фергана (Узбекистан)',
            'Восток Согдийской области (Таджикистан)',
          ],
          historicalImportance:
            'Западные ворота Шёлкового пути; после миссии Чжан Цяня в 104–101 гг. до н. э. вело войну с империей Хань за знаменитых скакунов.',
          sources: [
            '«Ши цзи» — Повествование о Давани',
            'Н. Г. Горбунова — античная археология Ферганы',
          ],
        },
        'zone-kangju-nw': {
          name: 'Конфедерация Кангюй (Западный Талас — Средняя Сырдарья)',
          shortMapLabel: 'Кангюй (северо-западный рубеж)',
          label: 'Спорная / изменчивая граница',
          controllingPolity: 'Племенное объединение Кангюй',
          description:
            'Сильное объединение, контролировавшее низовья Таласа, среднее течение Сырдарьи и Ташкентский оазис и граничившее с государством Усунь в Таласской долине.',
          modernLocation:
            'Северо-Западный Талас (граница Кыргызстана), Южный Казахстан, Ташкентский оазис (Узбекистан)',
          modernCountries: ['Казахстан', 'Узбекистан', 'Кыргызстан'],
          modernProvinces: [
            'Туркестанская — Жамбылская области (Казахстан)',
            'Ташкентская область (Узбекистан)',
            'Западная окраина Таласской области (Кыргызстан)',
          ],
          historicalImportance:
            'Арена столкновений с усунями в 40-е гг. до н. э., когда шаньюй Чжичжи построил крепость на Таласе.',
          sources: [
            '«Хань шу» — раздел о Кангюе',
            'Кенкольская катакомбная культура (Талас)',
          ],
        },
      },
      markers: {
        'm-chigucheng': {
          name: 'Чигучен («Город Красной долины»)',
          modernEquivalent:
            'Северо-восток Иссык-Куля / район Тюпского залива (Кыргызстан)',
          periodNote: 'II в. до н. э. – IV в. н. э.',
          description:
            'Главная ставка усуньского Гуньмо. Подводная археология обнаружила у берегов озера керамику и следы древних построек.',
        },
        'm-karakol-wusun': {
          name: 'Челпек — Каракольские курганы',
          modernEquivalent: 'Ак-Суйский район, Иссык-Кульская область (Кыргызстан)',
          periodNote: 'II в. до н. э. – III в. н. э.',
          description:
            'Катакомбные могильники усуньского времени с золотыми серьгами, железными мечами и керамическими сосудами.',
        },
        'm-kochkor-wusun': {
          name: 'Кочкорские усуньские поселения',
          modernEquivalent: 'Кочкорская долина, Нарынская область (Кыргызстан)',
          periodNote: 'I–IV вв. н. э.',
          description:
            'Следы усуньских общин в центре Тянь-Шаня, сочетавших скотоводство и земледелие.',
        },
        'm-kenkol-talas': {
          name: 'Кенкольский катакомбный могильник',
          modernEquivalent: 'Таласская долина, Кыргызстан',
          periodNote: 'I–IV вв. н. э.',
          description:
            'Своеобразный катакомбный памятник кочевых культур на западном рубеже хунну-усуньской эпохи.',
        },
        'm-ershi-osh': {
          name: 'Городской округ Давани (Ош — Мархамат — Эрши)',
          modernEquivalent: 'Ош / Восточная Фергана (приграничье Кыргызстана и Узбекистана)',
          periodNote: 'II–I вв. до н. э.',
          description:
            'Укреплённые земледельческие города царства Давань в Восточной Фергане (Мархамат / Минг-Тюбе — Ошская долина).',
        },
      },
      routes: {
        'r-wusun-migration': {
          name: 'Переселение усуней на запад (Хэси — Или — Иссык-Куль)',
          periodNote: 'Середина II в. до н. э. (~160–140 гг.)',
          description:
            'Согласно ханьским хроникам («Ши цзи», «Хань шу»), усуни пришли через Восточный Тянь-Шань в Или–Иссык-Куль, вытеснили сакские/юэчжийские группы и основали ставку Чигучен.',
          relatedPolity: 'Государство Усунь (ставка Гуньмо)',
          sourceNote: 'Сыма Цянь — «Ши цзи», Бань Гу — «Хань шу»',
        },
        'r-wusun-zhang-qian-silkroad': {
          name: 'Миссия Чжан Цяня и торговый коридор Чигучен — Давань',
          periodNote: 'II–I вв. до н. э.',
          description:
            'После посольства ханьского дипломата Чжан Цяня (138–119 гг. до н. э.) через Усунь и Давань (Фергану) открылась первая государственная трасса Великого Шёлкового пути.',
          relatedPolity: 'Усунь и Давань (Фергана)',
          sourceNote: '«Ши цзи», гл. 123 (Повествование о Давани)',
        },
      },
      thenAndNow: {
        'tn-wus-1': {
          historicalName: 'Чигучен (ставка Гуньмо)',
          modernName: 'Иссык-Кульская область (побережье Тюпа / Ак-Суу)',
          changeSummary:
            'Из-за исторических колебаний уровня озера часть руин древней ставки оказалась под водой и изучается подводными археологами.',
        },
        'tn-wus-2': {
          historicalName: 'Царство Давань (Паркана)',
          modernName: 'Ош — Джалал-Абад — Баткен и Фергана (Узбекистан)',
          changeSummary:
            'Земли древней Давани охватывали ферганскую часть территорий трёх современных государств (Кыргызстана, Узбекистана и Таджикистана).',
        },
        'tn-wus-3': {
          historicalName: 'Пограничье Кангюя и Усуня',
          modernName: 'Таласская долина — Жамбыл (Тараз)',
          changeSummary:
            'Рубеж двух кочевых объединений соответствует таласскому направлению между современными Кыргызстаном и Казахстаном.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Иссык-Куль',
            'Нарын',
            'Чуй',
            'Талас',
            'Ош',
            'Джалал-Абад',
            'Баткен',
          ],
          relationshipType:
            'Ставка Усуня (северо-восток) и часть Давани (юг)',
          explanation:
            'Северо-Восточный и Центральный Кыргызстан был центром государства Усунь, а южные долины входили в состав или сферу влияния Давани (Ферганы).',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: ['Алматинская область', 'Жетысу', 'окраина Жамбыла — Туркестана'],
          relationshipType: 'Северо-западное и илийское крыло Усуня',
          explanation:
            'Усуньские курганы долины Или образовывали с Иссык-Кулем единое политическое пространство и граничили на западе с Кангюем.',
        },
        Кытай: {
          countryName: 'Китай',
          modernRegions: ['Или-Казахский автономный округ (Синьцзян)'],
          relationshipType: 'Восточная часть государства Усунь',
          explanation:
            'Верховья реки Или на западе современного Китая (долины Текеса и Кюнеса) служили восточными летовьями усуньского царства.',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: ['Андижан', 'Фергана', 'Наманган', 'Ташкент'],
          relationshipType: 'Влияние Давани (Ферганы) и Кангюя',
          explanation:
            'Ферганская котловина была сердцем античной Давани и вела оживлённую торговлю с Усунем через горные перевалы.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: ['Согдийская область (Западная Фергана)'],
          relationshipType: 'Западный предел государства Давань',
          explanation:
            'Направление Худжанд — Исфара служило западными воротами царства Давань.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Балхаш — Или — Чуй)',
          explanation:
            'К северу от Чу-Кемина государство Усунь простиралось до современного Алматы и долины Или.',
        },
        Түштүк: {
          title: 'Южное направление (Ферганский хребет — Давань — Алай)',
          explanation:
            'Южные предгорья Тянь-Шаня граничили с Даванью (современные Ош, Джалал-Абад и Ферганская долина Узбекистана).',
        },
        Чыгыш: {
          title: 'Восточное направление (Или — «Западный край» Хань)',
          explanation:
            'Через перевалы Бедел и Текес владения выходили в долину Или Западного Китая, соседствуя с Хунну и империей Хань.',
        },
        Батыш: {
          title: 'Западное направление (Талас — граница Кангюя)',
          explanation:
            'Через запад Таласской долины проходила граница с конфедерацией Кангюй (Южный Казахстан — Ташкент).',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        '2nd century BCE – 4th/5th centuries CE (Wusun State and Dayuan)',
      mapScaleHint: 'Tian Shan – Zhetysu – Fergana regional political map',
      mapScopeNote:
        'The core territory of the Wusun state stretched from Lake Issyk-Kul to the Ili Valley. The map displays the Wusun capital region, Dayuan (Fergana), and Kangju’s western sphere of influence as distinct zones without overlap.',
      borderAccuracyDisclaimer:
        'Because the Han Shu and Shiji chronicles provide only approximate descriptions of state limits, borders are reconstructed schematically.',
      zones: {
        'zone-wusun-core': {
          name: 'Wusun State (Kunmo Capital: Issyk-Kul – Naryn – Chuy – Ili)',
          shortMapLabel: 'Wusun State (Chigucheng Capital)',
          label: 'Primary state territory',
          controllingPolity: 'Wusun Kunmo Kingdom (Chigucheng capital)',
          description:
            'Powerful nomadic state from the mid-2nd century BCE to the 4th–5th centuries CE, ruling Issyk-Kul, Chuy, Naryn, eastern Talas, and the Ili Valley (~120,000 households, ~630,000 people).',
          modernLocation:
            'Northeastern Kyrgyzstan, Southeastern Kazakhstan, western Ili Valley (China)',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan', 'China'],
          modernProvinces: [
            'Issyk-Kul Region (Chigucheng capital)',
            'Naryn Region (Kochkor)',
            'Chuy Region',
            'Almaty – Zhetysu Regions (Kazakhstan)',
            'Ili Valley (China)',
          ],
          historicalImportance:
            'Controlled the Tian Shan branch of the Silk Road and conducted peer-level diplomacy with both the Han Empire and the Xiongnu.',
          sources: [
            'Sima Qian — "Shiji" (Chapter 123, Account of Dayuan)',
            'Ban Gu — "Han Shu" (Western Regions section)',
            'Underwater archaeology of Lake Issyk-Kul (Chigucheng)',
          ],
        },
        'zone-davan-west': {
          name: 'Dayuan (Parkana / Ancient Fergana State)',
          shortMapLabel: 'Dayuan – Fergana State',
          label: 'Neighboring sedentary state',
          controllingPolity: 'Kingdom of Dayuan (Ershi / Guishan cities)',
          description:
            'Sedentary kingdom of the Fergana Valley with roughly 70 fortified towns, famed for irrigated agriculture and legendary "heavenly horses" (also encompassing southern valleys of Kyrgyzstan).',
          modernLocation:
            'Fergana Valley (Southern Kyrgyzstan, Eastern Uzbekistan, Northern Tajikistan)',
          modernCountries: ['Kyrgyzstan', 'Uzbekistan', 'Tajikistan'],
          modernProvinces: [
            'Osh Region (Uzgen – Osh – Aravan)',
            'Jalal-Abad Region',
            'Andijan – Namangan – Fergana (Uzbekistan)',
            'Eastern Sughd Region (Tajikistan)',
          ],
          historicalImportance:
            'Western gateway of the Silk Road; fought the Han Empire in 104–101 BCE after Zhang Qian’s embassy over its prized horses.',
          sources: [
            '"Shiji" — Account of Dayuan',
            'N. G. Gorbunova — Classical archaeology of Fergana',
          ],
        },
        'zone-kangju-nw': {
          name: 'Kangju Confederation (Western Talas – Middle Syr Darya)',
          shortMapLabel: 'Kangju (Northwestern Frontier)',
          label: 'Contested / shifting border',
          controllingPolity: 'Kangju tribal confederation',
          description:
            'Major confederation holding the lower Talas, middle Syr Darya, and Tashkent oasis, bordering the Wusun state across the Talas Valley.',
          modernLocation:
            'Northwestern Talas (Kyrgyzstan border), Southern Kazakhstan, Tashkent area (Uzbekistan)',
          modernCountries: ['Kazakhstan', 'Uzbekistan', 'Kyrgyzstan'],
          modernProvinces: [
            'Turkistan – Jambyl (Kazakhstan)',
            'Tashkent Region (Uzbekistan)',
            'Western fringe of Talas Region (Kyrgyzstan)',
          ],
          historicalImportance:
            'Site of clashes with the Wusun in the 40s BCE when Xiongnu Chanyu Zhizhi built a fortress along the Talas River.',
          sources: [
            '"Han Shu" — Kangju section',
            'Kenkol catacomb culture (Talas)',
          ],
        },
      },
      markers: {
        'm-chigucheng': {
          name: 'Chigucheng ("City of the Red Valley")',
          modernEquivalent:
            'Northeastern Issyk-Kul / Tup Bay area (Kyrgyzstan)',
          periodNote: '2nd century BCE – 4th century CE',
          description:
            'Principal seat of the Wusun Kunmo. Underwater archaeology has recovered pottery and traces of ancient structures along the lakeshore.',
        },
        'm-karakol-wusun': {
          name: 'Chelpek – Karakol Kurgans',
          modernEquivalent: 'Ak-Suu District, Issyk-Kul Region (Kyrgyzstan)',
          periodNote: '2nd century BCE – 3rd century CE',
          description:
            'Wusun-era catacomb burials yielding gold earrings, iron swords, and ceramic vessels.',
        },
        'm-kochkor-wusun': {
          name: 'Kochkor Wusun Settlements',
          modernEquivalent: 'Kochkor Valley, Naryn Region (Kyrgyzstan)',
          periodNote: '1st–4th centuries CE',
          description:
            'Remains of Wusun communities in the central Tian Shan combining pastoralism and agriculture.',
        },
        'm-kenkol-talas': {
          name: 'Kenkol Catacomb Cemeteries',
          modernEquivalent: 'Talas Valley, Kyrgyzstan',
          periodNote: '1st–4th centuries CE',
          description:
            'Distinctive catacomb burial complex of nomadic cultures along the western Xiongnu–Wusun frontier.',
        },
        'm-ershi-osh': {
          name: 'Dayuan Urban Cluster (Osh – Marhamat – Ershi)',
          modernEquivalent: 'Osh / Eastern Fergana (Kyrgyzstan – Uzbekistan border)',
          periodNote: '2nd–1st centuries BCE',
          description:
            'Fortified agricultural towns of the Dayuan kingdom in Eastern Fergana (Marhamat / Ming-Tobe – Osh Valley).',
        },
      },
      routes: {
        'r-wusun-migration': {
          name: 'Westward Migration of the Wusun (Hexi – Ili – Issyk-Kul)',
          periodNote: 'Mid-2nd century BCE (~160–140 BCE)',
          description:
            'According to Han chronicles (Shiji, Han Shu), the Wusun moved via the Eastern Tian Shan into Ili–Issyk-Kul, displacing Saka/Yuezhi groups and founding Chigucheng.',
          relatedPolity: 'Wusun State (Kunmo seat)',
          sourceNote: 'Sima Qian — "Shiji", Ban Gu — "Han Shu"',
        },
        'r-wusun-zhang-qian-silkroad': {
          name: 'Zhang Qian’s Embassy & Chigucheng – Dayuan Trade Corridor',
          periodNote: '2nd–1st centuries BCE',
          description:
            'Following Han envoy Zhang Qian’s journey (138–119 BCE), the first state-backed route of the Silk Road opened through Wusun and Dayuan (Fergana).',
          relatedPolity: 'Wusun and Dayuan (Fergana)',
          sourceNote: '"Shiji", Chapter 123 (Account of Dayuan)',
        },
      },
      thenAndNow: {
        'tn-wus-1': {
          historicalName: 'Chigucheng (Kunmo Capital)',
          modernName: 'Issyk-Kul Region (Tup / Ak-Suu shore area)',
          changeSummary:
            'Due to historical lake-level changes, parts of the ancient capital’s remains lie submerged and are studied by underwater archaeologists.',
        },
        'tn-wus-2': {
          historicalName: 'Kingdom of Dayuan (Parkana)',
          modernName: 'Osh – Jalal-Abad – Batken and Fergana (Uzbekistan)',
          changeSummary:
            'Ancient Dayuan encompassed the Fergana Valley portions of three modern countries (Kyrgyzstan, Uzbekistan, Tajikistan).',
        },
        'tn-wus-3': {
          historicalName: 'Kangju – Wusun Border Zone',
          modernName: 'Talas Valley – Jambyl (Taraz)',
          changeSummary:
            'The frontier between the two nomadic confederations corresponds to the Talas corridor between modern Kyrgyzstan and Kazakhstan.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'Issyk-Kul',
            'Naryn',
            'Chuy',
            'Talas',
            'Osh',
            'Jalal-Abad',
            'Batken',
          ],
          relationshipType:
            'Wusun heartland (northeast) and part of Dayuan (south)',
          explanation:
            'Northeastern and Central Kyrgyzstan formed the core of the Wusun state, while southern valleys belonged to or lay within the orbit of Dayuan (Fergana).',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: ['Almaty Region', 'Zhetysu', 'Jambyl – Turkistan edge'],
          relationshipType: 'Northwestern and Ili wing of the Wusun state',
          explanation:
            'Wusun kurgans in the Ili Valley formed a single political space with Issyk-Kul and bordered Kangju to the west.',
        },
        Кытай: {
          countryName: 'China',
          modernRegions: ['Ili Kazakh Autonomous Prefecture (Xinjiang)'],
          relationshipType: 'Eastern portion of the Wusun state',
          explanation:
            'The upper Ili River basin in western China (Tekes–Kunes valleys) served as the eastern pastures of the Wusun kingdom.',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: ['Andijan', 'Fergana', 'Namangan', 'Tashkent'],
          relationshipType: 'Dayuan (Fergana) and Kangju influence',
          explanation:
            'The Fergana basin was the heart of classical Dayuan and traded extensively with the Wusun across mountain passes.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: ['Sughd Region (Western Fergana)'],
          relationshipType: 'Western border of the Dayuan state',
          explanation:
            'The Khujand–Isfara corridor served as the western gateway of the Dayuan kingdom.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Balkhash – Ili – Chuy)',
          explanation:
            'North of Chuy-Kemin, the Wusun state extended toward modern Almaty and the Ili Valley.',
        },
        Түштүк: {
          title: 'Southern Direction (Fergana Range – Dayuan – Alay)',
          explanation:
            'The southern foothills of the Tian Shan bordered Dayuan (modern Osh, Jalal-Abad, and Uzbekistan’s Fergana Valley).',
        },
        Чыгыш: {
          title: 'Eastern Direction (Ili – Han "Western Regions")',
          explanation:
            'Across the Bedel and Tekes passes, Wusun territory reached the Ili Valley in western China, bordering the Xiongnu and Han Empire.',
        },
        Батыш: {
          title: 'Western Direction (Talas – Kangju Frontier)',
          explanation:
            'Through the western Talas Valley ran the frontier with the Kangju confederation (Southern Kazakhstan – Tashkent corridor).',
        },
      },
    },
  },
  'turkic-khaganates': {
    RU: {
      mapPeriodHeading:
        'VI–X века (Тюркский, Тюргешский, Карлукский и Великий Кыргызский каганаты)',
      mapScaleHint: 'Масштабная геополитическая карта: Центральная Азия — Енисей',
      mapScopeNote:
        'В VI–X вв. Чу, Талас и Иссык-Куль были центром Западно-Тюркского, Тюргешского и Карлукского каганатов, тогда как енисейские кыргызы в 840 г. создали Великокыргызский каганат, расширивший влияние до Восточного Тянь-Шаня.',
      borderAccuracyDisclaimer:
        'Границы каганатов быстро менялись в зависимости от военно-политических союзов. Влияние Великокыргызского каганата (840 – нач. X в.) широко простиралось по степям Центральной Азии и не имело жёсткой линейной границы.',
      zones: {
        'zone-western-turk': {
          name: 'Центральная ставка Западно-Тюркского / Тюргешского / Карлукского каганатов («Он ок будун»)',
          shortMapLabel: 'Ставка Суяб — Семиречье',
          label: 'Политический центр каганатов',
          controllingPolity:
            'Западно-Тюркский → Тюргешский → Карлукский каганаты (Суяб — Баласагун)',
          description:
            'Столичный регион Чу–Иссык-Куль–Семиречье, включавший Суяб (Ак-Бешим), Невакет, Навекат, Талас и Барсхан. В 629 г. Сюань Цзан описал эту область как сердце каганата.',
          modernLocation:
            'Северо-Центральный Кыргызстан и Юго-Восточный Казахстан (Семиречье)',
          modernCountries: ['Кыргызстан', 'Казахстан'],
          modernProvinces: [
            'Чуйская область (Суяб, Невакет)',
            'Иссык-Кульская область (Барсхан)',
            'Таласская область (Атлах)',
            'Нарынская область',
            'Жамбыл — Алматы (Казахстан)',
          ],
          historicalImportance:
            'Центр регулирования евразийской торговли по Шёлковому пути, развития тюркской рунической письменности, городской культуры и этнической консолидации.',
          sources: [
            'Орхоно-енисейские рунические памятники (Кюль-тегин, Тоньюкук, Суджа)',
            'Сюань Цзан — «Да Тан Сиюй цзи»',
            'В. В. Бартольд — «Очерк истории Семиречья»',
          ],
        },
        'zone-yenisei-kyrgyz': {
          name: 'Енисейский Кыргызский каганат (эпоха Барсбека и Великокыргызский каганат 840 г.)',
          shortMapLabel: 'Енисей — Великий Кыргызский каганат',
          label: 'Ядро Кыргызского каганата (VII–X вв.)',
          controllingPolity:
            'Кыргызский каганат (каган Барсбек → Великокыргызское государство с 840 г.)',
          description:
            'Ядро Кыргызского каганата в Саяно-Алтае и на Верхнем Енисее (VII–VIII вв.), после победы над Уйгурским каганатом в 840 г. расширившееся до Алтая, степей Монголии и Восточного Тянь-Шаня.',
          modernLocation:
            'Южная Сибирь (Хакасия — Тува — Алтай), Западная Монголия и Восточно-Тянь-Шаньский коридор',
          modernCountries: [
            'Россия (Южная Сибирь)',
            'Монголия',
            'Китай (Северный Синьцзян)',
            'Кыргызстан (историческая связь)',
          ],
          modernProvinces: [
            'Хакасия — Тува — Алтай (енисейское ядро)',
            'Монгольский Алтай',
            'Восточно-Тянь-Шаньский проход (направление Бешбалыка)',
          ],
          historicalImportance:
            'Эпоха, названная академиком В. В. Бартольдом «кыргызским великодержавием» — период господства кыргызской государственности в Центральной Азии.',
          sources: [
            'Алтын-Кёльские памятники (каган Барсбек)',
            'Ю. С. Худяков, С. Г. Кляшторный, У. Караев — Кыргызский каганат',
            '«Тан шу» (повествование о Хягясе / кыргызах)',
          ],
        },
        'zone-talas-influence': {
          name: 'Таласско — Ферганская полоса (Таласская битва 751 г. и арабо-танский рубеж)',
          shortMapLabel: 'Рубеж Талас — Фергана (751 г.)',
          label: 'Спорная / изменчивая граница',
          controllingPolity:
            'Карлукское объединение, рубеж Аббасидского халифата / Саманидов и Тан',
          description:
            'Стратегическая долина, где в 751 г. у города Атлах войска Аббасидов и карлуков одержали победу над армией империи Тан, определив исламско-тюркский вектор развития региона.',
          modernLocation:
            'Таласская долина, Восточная Фергана (приграничье Кыргызстана — Узбекистана — Казахстана)',
          modernCountries: ['Кыргызстан', 'Казахстан', 'Узбекистан'],
          modernProvinces: [
            'Таласская область',
            'Ош — Джалал-Абад',
            'Жамбылская область',
            'Ферганская долина',
          ],
          historicalImportance:
            'Таласская битва 751 г. остановила китайскую экспансию в Центральную Азию и открыла путь распространению производства бумаги на запад.',
          sources: [
            'Ибн аль-Асир',
            'Ибн Хордадбех',
            'Т. Чоротегин — Махмуд Кашгари и Талас',
          ],
        },
        'zone-neighbor-tang-arab': {
          name: 'Империя Тан (Аньси — оазисы Тарима) и соседние регионы',
          shortMapLabel: 'Тарим / Аньси (соседи)',
          label: 'Соседнее государство / регион',
          controllingPolity:
            'Империя Тан (VII–VIII вв.) / Уйгуро-таримские оазисы',
          description:
            'Оазисы Тарима (Кашгар, Куча, Аксу) к юго-востоку от Тянь-Шаня служили ареной влияния Тюркского каганата, протектората Тан, Тибета, а позднее Великого Кыргызского каганата.',
          modernLocation: 'Западный Китай (Таримская впадина — Кашгар, Аксу)',
          modernCountries: ['Китай'],
          modernProvinces: ['Синьцзян (Кашгар, Аксу, Куча)'],
          historicalImportance:
            'Основная ветвь Шёлкового пути, спускавшаяся в Тарим через территорию современного Южного Кыргызстана (Торугарт, Иркештам).',
          sources: ['«Цзю Тан шу»', 'С. Г. Кляшторный'],
        },
      },
      markers: {
        'm-suyab': {
          name: 'Суяб (Ак-Бешим)',
          modernEquivalent: 'Близ города Токмок, Чуйская область (Кыргызстан)',
          periodNote: 'VI–IX вв.',
          description:
            'Столица Западно-Тюркского и Тюргешского каганов; крупный узел Шёлкового пути, описанный Сюань Цзаном в 629 г.',
        },
        'm-nevaket': {
          name: 'Невакет (Красная Речка)',
          modernEquivalent: 'Ысык-Атинский район, Чуйская область (Кыргызстан)',
          periodNote: 'VI–X вв.',
          description:
            'Тюрко-согдийский город, буддийский храмовый комплекс и памятник Шёлкового пути в списке ЮНЕСКО.',
        },
        'm-talas-atlakh': {
          name: 'Атлах / Таласские руны (Айыртам-Ой)',
          modernEquivalent: 'Таласская долина (Кыргызстан)',
          periodNote: 'Битва 751 г. · руны VIII–X вв.',
          description:
            'Район исторической Таласской битвы 751 г. и находок древнетюркско-кыргызских рунических надписей на камне.',
        },
        'm-barskhan': {
          name: 'Барсхан (Барскоон)',
          modernEquivalent: 'Барскоон, Иссык-Кульская область (Кыргызстан)',
          periodNote: 'VIII–XI вв.',
          description:
            'Важный торговый город Шёлкового пути на побережье Иссык-Куля со времён карлуков.',
        },
        'm-altyn-kol-barsbek': {
          name: 'Алтын-Кёль / Верхний Енисей (регион кагана Барсбека)',
          modernEquivalent: 'Хакасия, Южная Сибирь (Россия)',
          periodNote: 'VII–X вв.',
          description:
            'Алтын-Кёльский рунический памятник в честь кагана Барсбека и исторический центр енисейских кыргызов.',
        },
      },
      routes: {
        'r-turkic-silk-road': {
          name: 'Тянь-Шаньская ветвь Великого Шёлкового пути (Талас — Суяб — Барсхан — Бедел)',
          periodNote: 'VI–IX вв.',
          description:
            'Главная северная магистраль Шёлкового пути, описанная Сюань Цзаном (629 г.) и арабскими географами: от Тараза/Таласа через Чу (Невакет, Суяб) к Иссык-Кулю (Барсхан) и далее через перевал Бедел в Тарим.',
          relatedPolity: 'Западно-Тюркский, Тюргешский, Карлукский каганаты',
          sourceNote: 'Сюань Цзан («Да Тан Сиюй цзи»), Ибн Хордадбех',
        },
        'r-yenisei-tianshan-corridor': {
          name: 'Политико-дипломатический коридор Енисей — Алтай — Тянь-Шань',
          periodNote: 'VIII–IX вв. (Барсбек — Великокыргызский каганат 840 г.)',
          description:
            'Маршрут дипломатических связей Енисейского Кыргызского каганата с Тюргешским каганатом (нач. VIII в.) и продвижения кыргызских отрядов к Восточному Тянь-Шаню после 840 г.',
          relatedPolity: 'Кыргызский каганат — Тюргешский каганат',
          sourceNote: 'Алтын-Кёльские руны, «Тан шу», Ю. С. Худяков',
        },
      },
      thenAndNow: {
        'tn-trk-1': {
          historicalName: 'Суяб (столица Западно-Тюркского каганата)',
          modernName: 'Городище Ак-Бешим (близ Токмока, Чуй)',
          changeSummary:
            'Древняя имперская столица ныне является археологическим заповедником под охраной ЮНЕСКО.',
        },
        'tn-trk-2': {
          historicalName: 'Енисей — Великий Кыргызский каганат',
          modernName: 'Южная Сибирь (Хакасия — Тува) — Алтай — Тянь-Шань',
          changeSummary:
            'Кыргызская государственность VII–X вв. распространяла влияние от Енисея вплоть до Монголии и тянь-шаньского направления.',
        },
        'tn-trk-3': {
          historicalName: 'Барсхан',
          modernName: 'Село Барскоон, Джети-Огузский район (Иссык-Куль)',
          changeSummary:
            'Древний топоним сохраняется на протяжении более тысячи лет.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Чуй (Суяб, Невакет)',
            'Талас (Атлах)',
            'Иссык-Куль (Барсхан)',
            'Нарын',
            'Ош',
          ],
          relationshipType:
            'Политическая ставка Тюркского, Тюргешского и Карлукского каганатов',
          explanation:
            'Суяб и Чуйская долина служили главным регионом размещения столиц Западно-Тюркского, Тюргешского и Карлукского каганатов.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: [
            'Жамбыл (Тараз)',
            'Алматы',
            'Жетысу',
            'Восточный Казахстан',
          ],
          relationshipType:
            'Северо-западные и иртышские пределы тюркских каганатов',
          explanation:
            'Город Тараз и Семиречье входили в основную торгово-оборонительную сеть столицы Суяб.',
        },
        'Россия (Түштүк Сибирь)': {
          countryName: 'Россия (Южная Сибирь)',
          modernRegions: ['Хакасия', 'Тува', 'Горный Алтай'],
          relationshipType: 'Исконный очаг Енисейского Кыргызского каганата',
          explanation:
            'Основной государственный центр Енисейского Кыргызского каганата под властью кагана Барсбека располагался в Минусинской котловине на Верхнем Енисее.',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: [
            'Ферганская долина',
            'Ташкент (Чач)',
            'Самарканд (Согд)',
          ],
          relationshipType:
            'Вассальные владения западных тюрков и рубеж Саманидов',
          explanation:
            'В VII–VIII вв. Чач и Фергана находились под тюркско-тюргешским влиянием, а в IX–X вв. усилился исламско-тюркский культурный синтез.',
        },
        Кытай: {
          countryName: 'Китай',
          modernRegions: ['Синьцзян (Бешбалык, Аксу, Кашгар, Куча)'],
          relationshipType:
            'Зона соприкосновения каганатов и протектората Тан',
          explanation:
            'Тюрки, карлуки и после 840 г. кыргызы через перевалы Восточного Тянь-Шаня оказывали политическое влияние на города Тарима.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северо-восточное направление (Алтай — Енисейский Кыргызский каганат)',
          explanation:
            'В тюргешскую и карлукскую эпохи из Семиречья на северо-восток — к Алтаю и Енисейскому Кыргызскому каганату Барсбека — пролегали дипломатические и военные пути.',
        },
        Түштүк: {
          title: 'Южное направление (Фергана — Памир — Кашгар)',
          explanation:
            'Через Южный Кыргызстан шли торговые пути в Фергану (Узбекистан) и через Торугарт/Иркештам — в оазисы Тарима (Китай).',
        },
        Чыгыш: {
          title: 'Восточное направление (Бешбалык — степи Уйгурии/Кыргызов)',
          explanation:
            'В 840 г. Великий Кыргызский каганат сменил Уйгурский каганат на Орхоне и распространил влияние до Восточного Тянь-Шаня (Бешбалык, Аньси).',
        },
        Батыш: {
          title: 'Западное направление (Талас — Чач — Мавераннахр)',
          explanation:
            'После Таласской (Атлахской) битвы 751 г. на западе оформился исламско-тюркский торгово-культурный рубеж с Аббасидским халифатом и государством Саманидов.',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        '6th–10th centuries (Turkic, Turgesh, Karluk, and Great Kyrgyz Khaganates)',
      mapScaleHint: 'Central Asia – Yenisei macro-geopolitical map',
      mapScopeNote:
        'Between the 6th and 10th centuries, Chuy, Talas, and Issyk-Kul formed the heartland of the Western Turkic, Turgesh, and Karluk Khaganates, while the Yenisei Kyrgyz built the Great Kyrgyz Khaganate in 840 CE, expanding their reach toward the Tian Shan.',
      borderAccuracyDisclaimer:
        'Khaganate borders shifted rapidly according to military-political alliances. The influence of the Great Kyrgyz Khaganate (840 – early 10th c.) spread broadly across Central Asian steppes without rigid linear boundaries.',
      zones: {
        'zone-western-turk': {
          name: 'Central Seat of the Western Turkic / Turgesh / Karluk Khaganates ("On Ok Budun")',
          shortMapLabel: 'Suyab – Zhetysu Seat',
          label: 'Political capital region of the Khaganates',
          controllingPolity:
            'Western Turkic → Turgesh → Karluk Khaganates (Suyab – Balasagun)',
          description:
            'Heartland of Chuy–Issyk-Kul–Zhetysu encompassing Suyab (Ak-Beshim), Nevaket, Navekat, Talas, and Barskhan. Xuanzang described this area in 629 CE as the core of the khaganate.',
          modernLocation:
            'North-Central Kyrgyzstan and Southeastern Kazakhstan (Zhetysu)',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan'],
          modernProvinces: [
            'Chuy Region (Suyab, Nevaket)',
            'Issyk-Kul Region (Barskhan)',
            'Talas Region (Atlakh)',
            'Naryn Region',
            'Jambyl – Almaty (Kazakhstan)',
          ],
          historicalImportance:
            'Hub regulating Eurasian Silk Road trade and fostering Turkic runic literacy, urban life, and ethnic consolidation.',
          sources: [
            'Orkhon-Yenisei runic inscriptions (Kul Tigin, Tonyukuk, Suji)',
            'Xuanzang — "Great Tang Records on the Western Regions"',
            'V. V. Barthold — "Outline History of Semirechye"',
          ],
        },
        'zone-yenisei-kyrgyz': {
          name: 'Yenisei Kyrgyz Khaganate (Barsbek Era & 840 Great Kyrgyz Khaganate)',
          shortMapLabel: 'Yenisei – Great Kyrgyz Khaganate',
          label: 'Core of the Kyrgyz Khaganate (7th–10th c.)',
          controllingPolity:
            'Kyrgyz Khaganate (Barsbek Khagan → 840 Great Kyrgyz State)',
          description:
            'Core Kyrgyz Khaganate in Sayan-Altai and the Upper Yenisei (7th–8th c.) which, after defeating the Uyghur Khaganate in 840, expanded across Altai, the Mongolian steppes, and toward the Eastern Tian Shan.',
          modernLocation:
            'Southern Siberia (Khakassia – Tuva – Altai), Western Mongolia, and Eastern Tian Shan corridor',
          modernCountries: [
            'Russia (Southern Siberia)',
            'Mongolia',
            'China (Northern Xinjiang)',
            'Kyrgyzstan (historical link)',
          ],
          modernProvinces: [
            'Khakassia – Tuva – Altai (Yenisei heartland)',
            'Mongolian Altai',
            'Eastern Tian Shan corridor (Beshbalik direction)',
          ],
          historicalImportance:
            'The era termed the "Kyrgyz Great Power" by V. V. Barthold — the zenith of Kyrgyz statehood across Inner Asia.',
          sources: [
            'Altyn-Kol inscriptions (Barsbek Khagan)',
            'Yu. S. Khudyakov, S. G. Klyashtorny, O. Karaev — Kyrgyz Khaganate',
            '"Tang Shu" (Account of Xiajiasi / Kyrgyz)',
          ],
        },
        'zone-talas-influence': {
          name: 'Talas – Fergana Zone (751 Battle of Atlakh & Arab–Tang Frontier)',
          shortMapLabel: '751 Talas – Fergana Frontier',
          label: 'Contested / shifting border',
          controllingPolity:
            'Karluk confederation, Abbasid Caliphate / Samanids vs. Tang frontier',
          description:
            'Strategic valley where in 751 CE near Atlakh, Abbasid Arab forces and Karluks defeated the Tang army, shaping the Islamic-Turkic cultural orientation of the region.',
          modernLocation:
            'Talas Valley, Eastern Fergana (Kyrgyzstan – Uzbekistan – Kazakhstan borderlands)',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan', 'Uzbekistan'],
          modernProvinces: [
            'Talas Region',
            'Osh – Jalal-Abad',
            'Jambyl Region',
            'Fergana Valley',
          ],
          historicalImportance:
            'The 751 Battle of Talas halted Tang expansion into Central Asia and opened the westward spread of papermaking.',
          sources: [
            'Ibn al-Athir',
            'Ibn Khordadbeh',
            'T. Chorotegin — Mahmud al-Kashgari and Talas',
          ],
        },
        'zone-neighbor-tang-arab': {
          name: 'Tang Empire (Anxi – Tarim Oases) & Neighboring Regions',
          shortMapLabel: 'Tarim / Anxi (Neighboring)',
          label: 'Neighboring state / region',
          controllingPolity:
            'Tang Empire (7th–8th c.) / Uyghur-Tarim oases',
          description:
            'The Tarim oases (Kashgar, Kucha, Aksu) southeast of the Tian Shan formed an arena of contestation between the Turkic Khaganates, the Tang Protectorate, Tibet, and later the Great Kyrgyz Khaganate.',
          modernLocation: 'Western China (Tarim Basin – Kashgar, Aksu)',
          modernCountries: ['China'],
          modernProvinces: ['Xinjiang (Kashgar, Aksu, Kucha)'],
          historicalImportance:
            'Major branch of the Silk Road descending into the Tarim Basin via southern Kyrgyzstan (Torugart, Irkeshtam passes).',
          sources: ['"Jiu Tang Shu"', 'S. G. Klyashtorny'],
        },
      },
      markers: {
        'm-suyab': {
          name: 'Suyab (Ak-Beshim)',
          modernEquivalent: 'Near Tokmok, Chuy Region (Kyrgyzstan)',
          periodNote: '6th–9th centuries',
          description:
            'Capital of the Western Turkic and Turgesh khagans; Silk Road hub described by Xuanzang in 629 CE.',
        },
        'm-nevaket': {
          name: 'Nevaket (Krasnaya Rechka)',
          modernEquivalent: 'Ysyk-Ata District, Chuy Region (Kyrgyzstan)',
          periodNote: '6th–10th centuries',
          description:
            'Turkic-Sogdian city, Buddhist temple complex, and UNESCO Silk Road heritage site.',
        },
        'm-talas-atlakh': {
          name: 'Atlakh / Talas Runes (Ayirtam-Oy)',
          modernEquivalent: 'Talas Valley (Kyrgyzstan)',
          periodNote: '751 battle · 8th–10th c. runes',
          description:
            'Zone of the historic 751 Battle of Talas and ancient Turkic-Kyrgyz runic stone inscriptions.',
        },
        'm-barskhan': {
          name: 'Barskhan (Barskoon)',
          modernEquivalent: 'Barskoon, Issyk-Kul Region (Kyrgyzstan)',
          periodNote: '8th–11th centuries',
          description:
            'Key Silk Road trading town along Lake Issyk-Kul since the Karluk era.',
        },
        'm-altyn-kol-barsbek': {
          name: 'Altyn-Kol / Upper Yenisei (Barsbek Khagan Region)',
          modernEquivalent: 'Khakassia, Southern Siberia (Russia)',
          periodNote: '7th–10th centuries',
          description:
            'Altyn-Kol runic monument dedicated to Barsbek Khagan and the historical center of the Yenisei Kyrgyz.',
        },
      },
      routes: {
        'r-turkic-silk-road': {
          name: 'Tian Shan Silk Road Trunk (Talas – Suyab – Barskhan – Bedel)',
          periodNote: '6th–9th centuries',
          description:
            'Main northern Silk Road highway described by Xuanzang (629 CE) and Arab geographers, running from Taraz/Talas through Chuy (Nevaket, Suyab) to Issyk-Kul (Barskhan) and over Bedel Pass into the Tarim Basin.',
          relatedPolity: 'Western Turkic, Turgesh, Karluk Khaganates',
          sourceNote: 'Xuanzang ("Great Tang Records"), Ibn Khordadbeh',
        },
        'r-yenisei-tianshan-corridor': {
          name: 'Yenisei – Altai – Tian Shan Political-Diplomatic Corridor',
          periodNote: '8th–9th c. (Barsbek – 840 Great Kyrgyz Khaganate)',
          description:
            'Corridor of diplomatic ties between the Yenisei Kyrgyz and Turgesh Khaganates (early 8th c.) and the movement of Kyrgyz forces toward the Eastern Tian Shan after 840 CE.',
          relatedPolity: 'Kyrgyz Khaganate – Turgesh Khaganate',
          sourceNote: 'Altyn-Kol runic inscription, "Tang Shu", Yu. S. Khudyakov',
        },
      },
      thenAndNow: {
        'tn-trk-1': {
          historicalName: 'Suyab (Capital of the Western Turkic Khaganate)',
          modernName: 'Ak-Beshim Archaeological Site (near Tokmok, Chuy)',
          changeSummary:
            'The ancient imperial capital is now a UNESCO-listed archaeological reserve.',
        },
        'tn-trk-2': {
          historicalName: 'Yenisei – Great Kyrgyz Khaganate',
          modernName: 'Southern Siberia (Khakassia – Tuva) – Altai – Tian Shan',
          changeSummary:
            'Kyrgyz statehood of the 7th–10th centuries projected power from the Yenisei across Mongolia toward the Tian Shan.',
        },
        'tn-trk-3': {
          historicalName: 'Barskhan',
          modernName: 'Barskoon Village, Jeti-Oguz District (Issyk-Kul)',
          changeSummary:
            'Ancient toponym preserved continuously for more than a thousand years.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'Chuy (Suyab, Nevaket)',
            'Talas (Atlakh)',
            'Issyk-Kul (Barskhan)',
            'Naryn',
            'Osh',
          ],
          relationshipType:
            'Political heartland of the Turkic, Turgesh, and Karluk Khaganates',
          explanation:
            'Suyab and the Chuy Valley served as the primary capital region for the Western Turkic, Turgesh, and Karluk Khaganates.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: [
            'Jambyl (Taraz)',
            'Almaty',
            'Zhetysu',
            'Eastern Kazakhstan',
          ],
          relationshipType:
            'Northwestern and Irtysh marches of the Turkic Khaganates',
          explanation:
            'Taraz and Zhetysu belonged to the core commercial and defensive network centered on Suyab.',
        },
        'Россия (Түштүк Сибирь)': {
          countryName: 'Russia (Southern Siberia)',
          modernRegions: ['Khakassia', 'Tuva', 'Altai Republic'],
          relationshipType: 'Ancestral core of the Yenisei Kyrgyz Khaganate',
          explanation:
            'The core state center of the Yenisei Kyrgyz Khaganate under Barsbek Khagan lay in the Upper Yenisei / Minusinsk Basin.',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: [
            'Fergana Valley',
            'Tashkent (Chach)',
            'Samarkand (Sogd)',
          ],
          relationshipType:
            'Western Turkic vassal domains and Samanid frontier',
          explanation:
            'In the 7th–8th centuries Chach and Fergana lay under Western Turkic–Turgesh influence, followed by 9th–10th century Islamic-Turkic synthesis.',
        },
        Кытай: {
          countryName: 'China',
          modernRegions: ['Xinjiang (Beshbalik, Aksu, Kashgar, Kucha)'],
          relationshipType:
            'Contested zone between the Khaganates and Tang Protectorate',
          explanation:
            'Turks, Karluks, and after 840 the Kyrgyz exerted political influence over Tarim cities via Eastern Tian Shan passes.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northeastern Direction (Altai – Yenisei Kyrgyz Khaganate)',
          explanation:
            'During the Turgesh and Karluk eras, diplomatic and military routes ran northeast from Zhetysu to Altai and Barsbek Khagan’s Yenisei Kyrgyz Khaganate.',
        },
        Түштүк: {
          title: 'Southern Direction (Fergana – Pamir – Kashgar)',
          explanation:
            'Trade routes passed through Southern Kyrgyzstan into Fergana (Uzbekistan) and via Torugart/Irkeshtam to the Tarim oases (China).',
        },
        Чыгыш: {
          title: 'Eastern Direction (Beshbalik – Uyghur/Kyrgyz Steppes)',
          explanation:
            'In 840 CE, the Great Kyrgyz Khaganate replaced the Uyghur Khaganate on the Orkhon and extended influence to the Eastern Tian Shan (Beshbalik, Anxi).',
        },
        Батыш: {
          title: 'Western Direction (Talas – Chach – Transoxiana)',
          explanation:
            'After the 751 Battle of Talas (Atlakh), a western Islamic-Turkic commercial and cultural frontier formed with the Abbasid Caliphate and Samanids.',
        },
      },
    },
  },
};
