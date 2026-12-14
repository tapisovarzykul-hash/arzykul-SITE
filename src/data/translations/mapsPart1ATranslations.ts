import type { EraMapTranslationOverlay } from './timeMachineTranslations';

export const MAPS_PART_1A_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', EraMapTranslationOverlay>
> = {
  'ancient-kyrgyzstan': {
    RU: {
      mapPeriodHeading:
        'Каменный и бронзовый века (прибл. до рубежа II–I тыс. до н. э.)',
      mapScaleHint: 'Региональный археологический масштаб (Тянь-Шань — Фергана)',
      mapScopeNote:
        'В эту эпоху государственные границы ещё не сформировались. Показанные на карте области отражают не политические рубежи, а изученный ареал распространения археологических культур бронзового и раннего железного веков.',
      borderAccuracyDisclaimer:
        'Культурно-археологический ареал распространения не означает единого политического государства. Границы реконструированы приближённо на основе данных раскопок.',
      zones: {
        'zone-andronovo': {
          name: 'Андроновская культурная общность (Северный и Внутренний Тянь-Шань)',
          shortMapLabel: 'Андроновский культурный ареал',
          label: 'Предполагаемое культурное распространение',
          controllingPolity:
            'Единого государства нет; родовые общины скотоводов и металлургов',
          description:
            'Культурно-историческая общность II тыс. до н. э., охватывавшая Чуйскую, Таласскую, Иссык-Кульскую, Нарынскую и Кетмень-Тюбинскую долины с развитым скотоводством и бронзовой металлургией.',
          modernLocation:
            'Северный и Центральный Кыргызстан, окраины Юго-Восточного Казахстана',
          modernCountries: ['Кыргызстан', 'Казахстан'],
          modernProvinces: [
            'Чуйская область',
            'Таласская область',
            'Иссык-Кульская область',
            'Нарынская область',
            'Предгорья Жамбыла — Алматы (Казахстан)',
          ],
          historicalImportance:
            'Базовый археологический пласт, сформировавший бронзолитейное дело, коневодство и горно-пастбищное хозяйство на Тянь-Шане.',
          sources: [
            'Е. Е. Кузьмина — труды по андроновской культуре',
            'Раскопки Института истории, археологии и этнологии НАН КР',
            'Шамшинский и Садовый клады бронзовых изделий',
          ],
        },
        'zone-chust': {
          name: 'Чустская земледельческая культура (Восточная Фергана)',
          shortMapLabel: 'Чустские земледельческие поселения',
          label: 'Зона оседлого хозяйства',
          controllingPolity:
            'Оседлые раннеземледельческие поселения (Ферганская долина)',
          description:
            'Очаг ирригационного земледелия конца II – начала I тыс. до н. э., известный по Ошскому поселению у подножия Сулайман-Тоо, а также памятникам Дальверзин и Чуст.',
          modernLocation: 'Восточная и северо-восточная часть Ферганской долины',
          modernCountries: ['Кыргызстан', 'Узбекистан'],
          modernProvinces: [
            'Ошская область (Сулайман-Тоо, Кара-Дарья)',
            'Джалал-Абадская область (направление Узген — Сузак)',
            'Баткенская область (предгорья долины)',
            'Андижанская — Наманганская — Ферганская области (Узбекистан)',
          ],
          historicalImportance:
            'Древняя оседлая культура, археологически подтвердившая более чем 3000-летнюю историю города Ош.',
          sources: [
            'Ю. А. Заднепровский — «Древнеземледельческая культура Ферганы»',
            'Стратиграфические раскопки Ошского поселения на Сулайман-Тоо',
          ],
        },
        'zone-neighbor-bmac': {
          name: 'Юго-западные соседние земледельческие очаги (Бактрия — Маргиана)',
          shortMapLabel: 'Соседние оседлые очаги',
          label: 'Соседний культурный регион',
          controllingPolity:
            'Соседние древние среднеазиатские оседлые культуры',
          description:
            'Древние оседлые культуры Согда, Северной Бактрии и Низовьев Амударьи, поддерживавшие обмен металлом, камнем и керамикой с поселениями Ферганы.',
          modernLocation: 'Направление Юго-Западного Узбекистана и Западного Таджикистана',
          modernCountries: ['Узбекистан', 'Таджикистан'],
          modernProvinces: [
            'Самаркандско-Сурхандарьинское направление',
            'Согдийско-Хатлонское направление',
          ],
          historicalImportance:
            'Свидетельствует о связях с земледельческими и металлообрабатывающими культурами Ферганской долины.',
          sources: [
            'В. М. Массон, В. И. Сарианиди — эпоха бронзы Средней Азии',
          ],
        },
      },
      markers: {
        'm-sel-ungur': {
          name: 'Пещера Сель-Ункур',
          modernEquivalent: 'Близ пос. Айдаркен, Баткенская область (Кыргызстан)',
          periodNote: 'Эпоха палеолита (ориентировочно)',
          description:
            'Одна из древнейших пещерных стоянок в Центральной Азии. Найдены каменные орудия и следы древнейшего обитания.',
        },
        'm-saimaluu-tash': {
          name: 'Саймалуу-Таш',
          modernEquivalent: 'Тогуз-Тороуский район, Джалал-Абадская область (Кыргызстан)',
          periodNote: 'III–I тыс. до н. э. (начиная с эпохи бронзы)',
          description:
            'Тысячи петроглифов, выбитых на базальтовых камнях на высоте около 3000 м: солярные знаки, волы в упряжке и горные козлы.',
        },
        'm-osh-settlement': {
          name: 'Древнее Ошское поселение (Сулайман-Тоо)',
          modernEquivalent: 'Город Ош, Кыргызстан',
          periodNote: 'II–I тыс. до н. э. (Чустская культура)',
          description:
            'Террасное земледельческое поселение на южном склоне Сулайман-Тоо, где обнаружены бронзовые орудия и лепная керамика.',
        },
        'm-shamshy': {
          name: 'Шамшинский бронзовый клад',
          modernEquivalent: 'Чуйская область, район Чуй/Кочкор (Кыргызстан)',
          periodNote: 'XII–IX вв. до н. э. (ориентировочно)',
          description:
            'Крупный металлургический клад, содержащий бронзовые топоры, серпы, наконечники копий и зеркала.',
        },
        'm-tash-komur-tomb': {
          name: 'Араван — Кара-Дарьинские памятники бронзы',
          modernEquivalent: 'Араван — Восточная Фергана, Ошская область (Кыргызстан)',
          periodNote: 'Бронзовый век',
          description:
            'Могильники эпохи бронзы и древние предгорные земледельческие поселения.',
        },
      },
      routes: {
        'r-anc-bronze-exchange': {
          name: 'Горно-перевальный маршрут обмена Фергана — Тянь-Шань',
          periodNote: 'II–I тыс. до н. э.',
          description:
            'Обменные связи по бронзе, меди и зерну между чустскими земледельцами и андроновскими скотоводами-металлургами через перевалы Чаткало-Ферганского хребта (Когарт, Саймалуу-Таш).',
          relatedPolity: 'Чустская и андроновская культурные общности',
          sourceNote: 'Ю. А. Заднепровский, Е. Е. Кузьмина — археологические параллели',
        },
      },
      thenAndNow: {
        'tn-anc-1': {
          historicalName: 'Ошское поселение чустской культуры',
          modernName: 'Город Ош (подножие Сулайман-Тоо)',
          changeSummary:
            'Террасное земледельческое поселение эпохи бронзы непрерывно развивалось более 3 тысяч лет, составив историческое ядро современного города Ош.',
        },
        'tn-anc-2': {
          historicalName: 'Священный перевал Когарт — Саймалуу-Таш',
          modernName: 'Джалал-Абадская область (Тогуз-Тороуский район)',
          changeSummary:
            'Долина летних обрядов и наскальных рисунков древних племён ныне охраняется как государственный природно-исторический парк.',
        },
        'tn-anc-3': {
          historicalName: 'Андроновский ареал скотоводов и металлургов',
          modernName:
            'Чуйская, Таласская, Нарынская, Иссык-Кульская области и окраины Семиречья',
          changeSummary:
            'Культурная общность без государственных границ охватывала север современного Кыргызстана и долины Юго-Восточного Казахстана.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Баткен',
            'Ош',
            'Джалал-Абад',
            'Чуй',
            'Талас',
            'Иссык-Куль',
            'Нарын',
          ],
          relationshipType: 'Основные зоны археологических находок',
          explanation:
            'Палеолитическая стоянка Сель-Ункур (Баткен), памятник бронзового века Саймалуу-Таш (Джалал-Абад), Ошское поселение (Ош) и андроновские клады (Чуй, Нарын, Иссык-Куль) полностью расположены на территории современного Кыргызстана.',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: ['Андижанская', 'Наманганская', 'Ферганская области'],
          relationshipType: 'Единый очаг ферганской чустской культуры',
          explanation:
            'Поселения чустской культуры наряду с Восточной Ферганой (Кыргызстан) охватывали равнинную часть Ферганской долины современного Узбекистана.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: ['Жамбылская', 'Алматинская области', 'Семиречье'],
          relationshipType: 'Северное продолжение андроновской культуры',
          explanation:
            'Скотоводческие племена бронзового века Северного Кыргызстана через Чу-Талас составляли единое культурное пространство со степями Семиречья Южного Казахстана.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: [
            'Согдийская область (окраина Восточной Ферганы — Сырдарья)',
            'Высокогорье Памира',
          ],
          relationshipType: 'Смежные следы каменного и бронзового веков',
          explanation:
            'Западные ворота Ферганской долины и предгорья Памиро-Алая поддерживали культурные связи с древними поселениями региона.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Чуй, Талас, Семиречье)',
          explanation:
            'В долинах Северного Кыргызстана и степях современного Южного Казахстана (направление Тараз — Алматы) распространилась андроновская культура с бронзовой металлургией.',
        },
        Түштүк: {
          title: 'Южное направление (Фергана, Алай, Ош, Баткен)',
          explanation:
            'В Южном Кыргызстане (Сель-Ункур, Сулайман-Тоо) и в Ферганской низменности современного Узбекистана сложилась чустская культура орошаемого земледелия.',
        },
        Чыгыш: {
          title: 'Восточное направление (Иссык-Куль, Внутренний Тянь-Шань)',
          explanation:
            'Высокогорные Нарынская и Иссык-Кульская котловины осваивались как летние пастбища, места добычи руд и святилища с наскальными рисунками.',
        },
        Батыш: {
          title: 'Западное направление (Таласско-Сырдарьинский коридор)',
          explanation:
            'Через западную часть Ферганской долины шёл обмен с древними земледельческими культурами равнин современных Узбекистана и Таджикистана.',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        'Stone and Bronze Ages (approx. before the 2nd–1st millennium BCE transition)',
      mapScaleHint: 'Regional archaeological scale (Tian Shan — Fergana)',
      mapScopeNote:
        'State borders did not yet exist during this period. The areas shown on the map represent the researched distribution zones of Bronze and Early Iron Age archaeological cultures rather than political boundaries.',
      borderAccuracyDisclaimer:
        'A cultural-archaeological distribution zone does not signify a unified political state. Boundaries are approximated based on excavation findings.',
      zones: {
        'zone-andronovo': {
          name: 'Andronovo Cultural Sphere (Northern & Inner Tian Shan)',
          shortMapLabel: 'Andronovo Cultural Sphere',
          label: 'Approximate cultural distribution',
          controllingPolity:
            'No unified state; pastoralist and metallurgist tribal communities',
          description:
            'A 2nd millennium BCE cultural-historical sphere spanning the Chuy, Talas, Issyk-Kul, Naryn, and Ketmen-Tobe valleys with developed pastoralism and bronze metallurgy.',
          modernLocation:
            'Northern and Central Kyrgyzstan, borderlands of Southeastern Kazakhstan',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan'],
          modernProvinces: [
            'Chuy Region',
            'Talas Region',
            'Issyk-Kul Region',
            'Naryn Region',
            'Jambyl – Almaty foothills (Kazakhstan)',
          ],
          historicalImportance:
            'Core archaeological stratum that shaped bronze casting, horse breeding, and alpine pasture economy in the Tian Shan.',
          sources: [
            'E. E. Kuzmina — works on the Andronovo culture',
            'Excavations by the Institute of History, Archaeology and Ethnology (NAS KR)',
            'Shamshy and Sadovoye bronze hoards',
          ],
        },
        'zone-chust': {
          name: 'Chust Farming Culture (Eastern Fergana)',
          shortMapLabel: 'Chust Farming Settlements',
          label: 'Sedentary economic zone',
          controllingPolity:
            'Early sedentary farming settlements (Fergana Valley)',
          description:
            'An irrigated farming center of the late 2nd – early 1st millennium BCE, known through the Osh settlement at the foot of Sulaiman-Too, Dalverzin, and Chust.',
          modernLocation: 'Eastern and northeastern Fergana Valley',
          modernCountries: ['Kyrgyzstan', 'Uzbekistan'],
          modernProvinces: [
            'Osh Region (Sulaiman-Too, Kara-Darya)',
            'Jalal-Abad Region (Uzgen – Suzak corridor)',
            'Batken Region (valley margins)',
            'Andijan – Namangan – Fergana Regions (Uzbekistan)',
          ],
          historicalImportance:
            'Ancient sedentary culture providing archaeological confirmation of the 3,000+ year history of the city of Osh.',
          sources: [
            'Yu. A. Zadneprovsky — "Ancient Farming Culture of Fergana"',
            'Stratigraphic excavations of the Osh settlement on Sulaiman-Too',
          ],
        },
        'zone-neighbor-bmac': {
          name: 'Southwestern Neighboring Farming Centers (Bactria–Margiana Sphere)',
          shortMapLabel: 'Neighboring Sedentary Centers',
          label: 'Neighboring cultural area',
          controllingPolity:
            'Neighboring ancient Central Asian sedentary cultures',
          description:
            'Ancient sedentary cultures toward Sogd, Northern Bactria, and the lower Amu Darya that exchanged metal, stone, and pottery with Fergana settlements.',
          modernLocation: 'Southwestern Uzbekistan and Western Tajikistan direction',
          modernCountries: ['Uzbekistan', 'Tajikistan'],
          modernProvinces: [
            'Samarkand – Surkhandarya corridor',
            'Sughd – Khatlon corridor',
          ],
          historicalImportance:
            'Demonstrates interregional links with the farming and metalworking cultures of the Fergana Valley.',
          sources: [
            'V. M. Masson, V. I. Sarianidi — Bronze Age of Central Asia',
          ],
        },
      },
      markers: {
        'm-sel-ungur': {
          name: 'Sel-Ungur Cave',
          modernEquivalent: 'Near Aidarken, Batken Region (Kyrgyzstan)',
          periodNote: 'Paleolithic era (approximate)',
          description:
            'One of the oldest cave dwellings in Central Asia, yielding stone tools and traces of early human habitation.',
        },
        'm-saimaluu-tash': {
          name: 'Saimaluu-Tash',
          modernEquivalent: 'Toguz-Toro District, Jalal-Abad Region (Kyrgyzstan)',
          periodNote: '3rd–1st millennia BCE (from the Bronze Age onward)',
          description:
            'Thousands of petroglyphs carved on basalt stones at 3,000 m elevation: solar symbols, yoked oxen, and mountain ibex.',
        },
        'm-osh-settlement': {
          name: 'Ancient Osh Settlement (Sulaiman-Too)',
          modernEquivalent: 'Osh City, Kyrgyzstan',
          periodNote: '2nd–1st millennia BCE (Chust culture)',
          description:
            'Terraced farming settlement on the southern slope of Sulaiman-Too with finds of bronze implements and ceramic vessels.',
        },
        'm-shamshy': {
          name: 'Shamshy Bronze Hoard',
          modernEquivalent: 'Chuy Region, Chuy/Kochkor area (Kyrgyzstan)',
          periodNote: '12th–9th centuries BCE (approximate)',
          description:
            'Major metallurgical hoard containing bronze axes, sickles, spearheads, and mirrors.',
        },
        'm-tash-komur-tomb': {
          name: 'Aravan – Kara-Darya Bronze Monuments',
          modernEquivalent: 'Aravan – Eastern Fergana, Osh Region (Kyrgyzstan)',
          periodNote: 'Bronze Age',
          description:
            'Bronze Age burial grounds and ancient foothill farming settlements.',
        },
      },
      routes: {
        'r-anc-bronze-exchange': {
          name: 'Fergana – Tian Shan Mountain Pass Exchange Route',
          periodNote: '2nd–1st millennia BCE',
          description:
            'Exchange of bronze, copper, and grain between Chust farmers and Andronovo pastoralist-metallurgists across the Chatkal–Fergana mountain passes (Kogart, Saimaluu-Tash).',
          relatedPolity: 'Chust and Andronovo cultural communities',
          sourceNote: 'Yu. A. Zadneprovsky, E. E. Kuzmina — archaeological parallels',
        },
      },
      thenAndNow: {
        'tn-anc-1': {
          historicalName: 'Osh Settlement of the Chust Culture',
          modernName: 'Osh City (foot of Sulaiman-Too)',
          changeSummary:
            'The Bronze Age terraced farming settlement developed continuously for over 3,000 years, forming the historical core of modern Osh.',
        },
        'tn-anc-2': {
          historicalName: 'Kogart – Saimaluu-Tash Sacred Pass',
          modernName: 'Jalal-Abad Region (Toguz-Toro District)',
          changeSummary:
            'Ancient summer ritual and rock-art valley now protected as a national nature-historical park.',
        },
        'tn-anc-3': {
          historicalName: 'Andronovo Pastoralist-Metallurgist Sphere',
          modernName:
            'Chuy, Talas, Naryn, Issyk-Kul regions and Zhetysu margins',
          changeSummary:
            'Stateless cultural sphere spanning northern modern Kyrgyzstan and the valleys of southeastern Kazakhstan.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'Batken',
            'Osh',
            'Jalal-Abad',
            'Chuy',
            'Talas',
            'Issyk-Kul',
            'Naryn',
          ],
          relationshipType: 'Core regions of archaeological discoveries',
          explanation:
            'Paleolithic Sel-Ungur (Batken), Bronze Age Saimaluu-Tash (Jalal-Abad), the Osh settlement (Osh), and Andronovo hoards (Chuy, Naryn, Issyk-Kul) lie entirely within modern Kyrgyzstan.',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: ['Andijan', 'Namangan', 'Fergana regions'],
          relationshipType: 'Shared heartland of the Fergana Chust culture',
          explanation:
            'Alongside Eastern Fergana (Kyrgyzstan), Chust settlements covered the lowland Fergana Valley in modern Uzbekistan.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: ['Jambyl', 'Almaty', 'Zhetysu regions'],
          relationshipType: 'Northern extension of the Andronovo culture',
          explanation:
            'Bronze Age pastoralist tribes of Northern Kyrgyzstan shared a single cultural sphere with the Zhetysu steppes via Chuy and Talas.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: [
            'Sughd Region (Eastern Fergana – Syr Darya edge)',
            'Pamir Highlands',
          ],
          relationshipType: 'Adjacent Stone and Bronze Age traces',
          explanation:
            'The western gateway of the Fergana Valley and Pamir-Alay foothills maintained cultural links with early regional settlements.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Chuy, Talas, Zhetysu)',
          explanation:
            'The Andronovo culture based on bronze metallurgy spread across Northern Kyrgyzstan valleys and southern Kazakhstan steppes (Taraz–Almaty corridor).',
        },
        Түштүк: {
          title: 'Southern Direction (Fergana, Alay, Osh, Batken)',
          explanation:
            'In Southern Kyrgyzstan (Sel-Ungur, Sulaiman-Too) and lowland Fergana in Uzbekistan, the Chust irrigated farming culture developed.',
        },
        Чыгыш: {
          title: 'Eastern Direction (Issyk-Kul, Inner Tian Shan)',
          explanation:
            'High-altitude Naryn and Issyk-Kul basins were used as summer pastures, mining zones, and rock-art sanctuaries.',
        },
        Батыш: {
          title: 'Western Direction (Talas–Syr Darya Corridor)',
          explanation:
            'Through western Fergana, exchange took place with ancient farming cultures in the plains of modern Uzbekistan and Tajikistan.',
        },
      },
    },
  },
  'saka-period': {
    RU: {
      mapPeriodHeading:
        'VIII–II вв. до н. э. (Сакская эпоха — ранние кочевые культуры на территории современного Кыргызстана)',
      mapScaleHint: 'Историко-археологический масштаб Тянь-Шань — Памиро-Алай',
      mapScopeNote:
        'В сакскую эпоху не существовало централизованного национального государства или политических границ. Карта чётко разграничивает районы концентрации археологических курганов, кочевые хозяйственные зоны и предполагаемые культурные ареалы. Саки (восточноиранские ранние кочевники) не являются прямым этническим продолжением кыргызов, но представляют собой древний исторический пласт территории современного Кыргызстана.',
      borderAccuracyDisclaimer:
        'Сплошная линия — долины с хорошо изученными археологическими памятниками; пунктир — предполагаемое кочевое культурное распространение или спорная высокогорная полоса; точечная линия — рубеж соседнего Согда и Ахеменидов. Археологические ареалы не рассматриваются как государственные границы.',
      zones: {
        'zone-saka-tianshan-documented': {
          name: 'Иссык-Кульско — Чуйско — Нарынский сакский археологический регион',
          shortMapLabel: 'Сакские памятники Тянь-Шаня (изученные)',
          label: 'Археологически подтверждённая территория',
          controllingPolity:
            'Союзы сакских племён Центрального Тянь-Шаня (курганы, петроглифы, бронзовые котлы)',
          description:
            'Долины сакской эпохи, надёжно подтверждённые петроглифами Чолпон-Аты, бронзовыми котлами Тюпа и Ак-Суу, курганами Кочкора (Айгыржал) и памятниками Кетмень-Тюбе. Не является политической границей государства.',
          modernLocation:
            'Иссык-Кульская, Чуйская, Нарынская и Кетмень-Тюбинская долины (Кыргызстан)',
          modernCountries: ['Кыргызстан'],
          modernProvinces: [
            'Иссык-Кульская область (Чолпон-Ата, Тюп, Ак-Суу)',
            'Нарынская область (Кочкор, Ат-Башы)',
            'Чуйская область (предгорья Чу)',
            'Джалал-Абадская область (Кетмень-Тюбе)',
          ],
          historicalImportance:
            'Богатейшая на Тянь-Шане концентрация памятников сакской культуры с бронзовыми котлами в зверином стиле, светильниками и царскими курганами.',
          sources: [
            'К. Ташбаева — «Культура ранних кочевников Тянь-Шаня и Алая»',
            'А. Н. Бернштам, А. К. Акишев — сакские курганы Тянь-Шаня',
            'Археологический фонд НАН КР',
          ],
        },
        'zone-saka-tigrahauda-cultural': {
          name: 'Культурно-кочевой ареал сака-тиграхауда (Семиречье — Талас)',
          shortMapLabel: 'Сака-тиграхауда (предполагаемый ареал)',
          label: 'Предполагаемое культурное распространение',
          controllingPolity:
            'Племенной союз сака-тиграхауда («саки в остроконечных шапках»)',
          description:
            'Предполагаемая зона кочевания племён сака-тиграхауда, упомянутых в Бехистунской надписи и у Геродота, в предгорьях Таласа, Северного Чу и Или–Семиречья (памятники типа Иссыкского кургана).',
          modernLocation:
            'Северное Чу — окраины Таласа (Кыргызстан) и предгорья Или — Жамбыла — Алматы (Казахстан)',
          modernCountries: ['Кыргызстан', 'Казахстан'],
          modernProvinces: [
            'Таласская область',
            'Северная полоса Чуйской области',
            'Алматинская — Жетысуская — Жамбылская области (Казахстан)',
          ],
          historicalImportance:
            'Северное крыло объединения ранних кочевников, воевавшего против Дария I в 519–518 гг. до н. э. и создавшего искусство «Золотого человека».',
          sources: [
            'Бехистунская наскальная надпись (Дарий I, 520–518 гг. до н. э.)',
            'А. К. Акишев — «Курган Иссык»',
          ],
        },
        'zone-saka-fergana-alai': {
          name: 'Окраина Ферганы — Алайская сакская полоса поселений и летовьев',
          shortMapLabel: 'Фергано-Алайская полоса',
          label: 'Зона постоянного хозяйства и поселений',
          controllingPolity:
            'Алайские и восточноферганские сакские группы (обмен кочевников и земледельцев)',
          description:
            'Постоянная скотоводческо-поселенческая зона с сакскими могильниками от предгорий Восточной Ферганы до Алайской долины (Алайские курганы, Кара-Булак и др.).',
          modernLocation:
            'Ошская (Алай), Баткенская и южные предгорья Джалал-Абадской областей (Кыргызстан)',
          modernCountries: ['Кыргызстан', 'Узбекистан'],
          modernProvinces: [
            'Ошская область (Алай, предгорья Узгена)',
            'Баткенская область',
            'Андижанско-Ферганская окраина (Узбекистан)',
          ],
          historicalImportance:
            'Переходная зона, соединявшая перевалы Тянь-Шаня и Памира и связывавшая мир ранних кочевников с земледельцами Ферганы.',
          sources: [
            'Ю. А. Заднепровский — сакские памятники Алая и Ферганы',
            'К. Ташбаева',
          ],
        },
        'zone-saka-pamir-contested': {
          name: 'Высокогорная сакская полоса Памира — Горного Бадахшана (рубеж сака-хаумаварга)',
          shortMapLabel: 'Памирская высокогорная полоса (прибл.)',
          label: 'Спорная / приближённая граница',
          controllingPolity:
            'Памирские сакские племена (в ряде источников связываются с сака-хаумаварга)',
          description:
            'Сакские могильники Восточного Памира южнее Чон-Алая (Ак-Беит, Памирский I). Границы условны, а их локализация в ахеменидских надписях остаётся предметом научной дискуссии.',
          modernLocation:
            'Горный Бадахшан / Восточный Памир (Таджикистан) и южный рубеж Чон-Алая',
          modernCountries: ['Таджикистан', 'Кыргызстан', 'Китай'],
          modernProvinces: [
            'Горный Бадахшан — Мургаб (Таджикистан)',
            'Чон-Алай (Кыргызстан)',
            'Западная горная окраина Кашгара (Китай)',
          ],
          historicalImportance:
            'Высокогорный коридор, связывавший Бактрию и оазисы Тарима через памирские перевалы.',
          sources: ['Б. А. Литвинский — «Древние кочевники „Крыши мира“»'],
        },
        'zone-neighbor-achaemenid': {
          name: 'Соседняя держава Ахеменидов (рубеж Согда и Сырдарьи / Яксарта)',
          shortMapLabel: 'Рубеж Ахеменидов (Согд — Сырдарья)',
          label: 'Соседнее государство / регион',
          controllingPolity:
            'Персидская империя Ахеменидов (VI–IV вв. до н. э.), позднее Греко-Бактрия',
          description:
            'Согд и Бактрия к юго-западу от Сырдарьи (Яксарта). В античную эпоху Сырдарья служила естественным рубежом между оседлыми империями и кочевыми саками.',
          modernLocation:
            'Центрально-Южный Узбекистан и Западный Таджикистан',
          modernCountries: ['Узбекистан', 'Таджикистан'],
          modernProvinces: [
            'Самарканд — Бухара (Узбекистан)',
            'Хатлон — запад Согда (Таджикистан)',
          ],
          historicalImportance:
            'На этом рубеже Яксарта разворачивались походы Кира II, Дария I и Александра Македонского против сакских племён.',
          sources: ['Арриан — «Анабасис Александра»', 'Квинт Курций Руф'],
        },
      },
      markers: {
        'm-cholpon-ata-sak': {
          name: 'Петроглифы Чолпон-Аты',
          modernEquivalent: 'Город Чолпон-Ата, Иссык-Кульская область (Кыргызстан)',
          periodNote: 'VIII–II вв. до н. э.',
          description:
            'Музей под открытым небом с изображениями барсов, оленей и горных козлов в сакском зверином стиле.',
        },
        'm-issykkul-cauldrons': {
          name: 'Тюпские и Ак-Суйские сакские бронзовые котлы',
          modernEquivalent: 'Восточное побережье Иссык-Куля, Кыргызстан',
          periodNote: 'VI–III вв. до н. э.',
          description:
            'Жертвенные бронзовые котлы на ножках с ручками в виде барсов, найденные на восточном берегу Иссык-Куля (Челпек, Тюп).',
        },
        'm-kochkor-saka': {
          name: 'Кочкор — сакские курганы Айгыржала',
          modernEquivalent: 'Кочкорская долина, Нарынская область (Кыргызстан)',
          periodNote: 'VII–III вв. до н. э.',
          description:
            'Курганы сакского времени и бронзово-железные находки ранних кочевников у северных ворот Внутреннего Тянь-Шаня.',
        },
        'm-ketmen-tobo-kurgans': {
          name: 'Кетмень-Тюбинские курганы',
          modernEquivalent: 'Токтогульский район, Джалал-Абадская область (Кыргызстан)',
          periodNote: 'VII–III вв. до н. э.',
          description:
            'Курганные группы, где обнаружены бронзовые светильники и кинжалы-акинаки сакских воинов.',
        },
        'm-alai-kurgans': {
          name: 'Алайские сакские курганы',
          modernEquivalent: 'Чон-Алай — Алай, Ошская область (Кыргызстан)',
          periodNote: 'V–III вв. до н. э.',
          description:
            'Погребально-курганные памятники сакской эпохи в высокогорной Алайской долине.',
        },
        'm-esik-saka': {
          name: 'Царский курган Иссык (Семиречье)',
          modernEquivalent: 'Алматинская область, Казахстан (северное сакское крыло)',
          periodNote: 'V–IV вв. до н. э.',
          description:
            'Памятник сака-тиграхауда в Семиречье, где был найден «Золотой человек» в высоком остроконечном головном уборе.',
        },
      },
      routes: {
        'r-saka-pastoral-axis': {
          name: 'Сакская трасса перекочёвок Тянь-Шань — Семиречье',
          periodNote: 'VII–III вв. до н. э.',
          description:
            'Сезонные маршруты кочевания и культурных контактов сакских племён из горных долин Кочкора и Иссык-Куля к предгорьям Или и Семиречья (направление Иссыка).',
          relatedPolity: 'Племенной союз сака-тиграхауда',
          sourceNote:
            'К. Ташбаева, А. К. Акишев — сопоставление курганных комплексов',
        },
        'r-saka-alai-pamir-pass': {
          name: 'Горный коридор Кетмень-Тюбе — Алай — Памир',
          periodNote: 'VI–III вв. до н. э.',
          description:
            'Горные тропы от Кетмень-Тюбе через окраину Восточной Ферганы, соединявшие сакские стоянки Алая и высокогорного Памира.',
          relatedPolity: 'Алайско-памирские сакские племена',
          sourceNote: 'Б. А. Литвинский, Ю. А. Заднепровский',
        },
      },
      thenAndNow: {
        'tn-sak-1': {
          historicalName: 'Тянь-Шаньско — Семиреченский сакский археологический ареал',
          modernName:
            'Северо-Центральный Кыргызстан + окраина Юго-Восточного Казахстана',
          changeSummary:
            'Сакские курганы Кочкора, Иссык-Куля, Чу и Семиречья расположены в горно-долинной полосе современных Кыргызстана и Казахстана.',
        },
        'tn-sak-2': {
          historicalName: 'Алайско-памирские сакские племена',
          modernName: 'Южный Кыргызстан + Горный Бадахшан (Таджикистан)',
          changeSummary:
            'Горные сакские общины Алая и Памира соответствуют высокогорному приграничью двух современных соседних стран.',
        },
        'tn-sak-3': {
          historicalName: 'Рубеж Яксарта (Сырдарьи)',
          modernName: 'Бассейн Ферганы и Сырдарьи (Узбекистан — Таджикистан)',
          changeSummary:
            'Античные греческие источники называли Сырдарью Яксартом и описывали её как юго-западный предел сакских племён.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Иссык-Куль',
            'Чуй',
            'Нарын',
            'Талас',
            'Ош (Алай)',
            'Джалал-Абад (Кетмень-Тюбе)',
          ],
          relationshipType: 'Главный очаг сакского археологического наследия',
          explanation:
            'Горные долины Кыргызстана богаты курганами, бронзовыми котлами и петроглифами сакской эпохи; эта культура представляет древний исторический пласт территории, не являясь прямым этносом кыргызов.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: ['Алматинская область (Иссык)', 'Жетысу', 'Жамбылская область'],
          relationshipType: 'Северные сакские объединения Семиречья',
          explanation:
            'Племена сака-тиграхауда в предгорьях Заилийского Алатау образовывали единую кочевую культурную среду с Северным Кыргызстаном.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: [
            'Горный Бадахшан (Памир)',
            'Согд (Худжанд — излучина Сырдарьи)',
          ],
          relationshipType: 'Памирские саки и рубеж Яксарта',
          explanation:
            'В памирских долинах южнее Алая найдены сакские погребения; район Худжанда соответствовал античному рубежу Ахеменидов и Александра Македонского.',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: ['Ферганская долина', 'рубеж Согда'],
          relationshipType: 'Западные соседние территории',
          explanation:
            'В среднем течении Сырдарьи сакские кочевники граничили с Согдом и соседними земледельческими оазисами.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Чуй — Семиречье — Или)',
          explanation:
            'От Кыргызского Ала-Тоо до предгорий Или (Иссык) в современном Юго-Восточном Казахстане простирались пастбища племён сака-тиграхауда.',
        },
        Түштүк: {
          title: 'Южное направление (Алай — Памир)',
          explanation:
            'В высокогорьях от Алайской долины до Горного Бадахшана современного Таджикистана обитали памиро-алайские саки.',
        },
        Чыгыш: {
          title: 'Восточное направление (Иссык-Куль — хребет Какшаал)',
          explanation:
            'Восточное побережье Иссык-Куля (Тюп, Ак-Суу) и предгорья Какшаала были важной зоной пастбищ и бронзолитейного дела сакской эпохи.',
        },
        Батыш: {
          title: 'Западное направление (Талас — Фергана — рубеж Яксарта)',
          explanation:
            'Вдоль Сырдарьи (Яксарта) проходил северный рубеж оседлого Согда и державы Ахеменидов.',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        '8th–2nd centuries BCE (Saka Era — Early Nomadic Cultures in Modern Kyrgyzstan)',
      mapScaleHint: 'Tian Shan – Pamir-Alay historical-archaeological scale',
      mapScopeNote:
        'During the Saka period there was no centralized nation-state or fixed political border. The map distinguishes areas of concentrated burial mounds (kurgans), nomadic economic zones, and approximate cultural spheres. The Saka (Eastern Iranian-speaking early nomads) are not direct ethnic ancestors of the Kyrgyz people, but an ancient historical stratum on Kyrgyzstan’s territory.',
      borderAccuracyDisclaimer:
        'Solid line — valleys with well-studied archaeological sites; dashed line — approximate nomadic cultural spread or high-mountain zone; dotted line — neighboring Sogd/Achaemenid frontier. Archaeological zones are not state borders.',
      zones: {
        'zone-saka-tianshan-documented': {
          name: 'Issyk-Kul – Chuy – Naryn Saka Archaeological Zone',
          shortMapLabel: 'Tian Shan Saka Sites (Documented)',
          label: 'Archaeologically confirmed zone',
          controllingPolity:
            'Central Tian Shan Saka tribal confederations (kurgans, petroglyphs, bronze cauldrons)',
          description:
            'Valleys firmly documented via Cholpon-Ata petroglyphs, Tup–Ak-Suu bronze cauldrons, Kochkor–Aigyrzhal kurgans, and Ketmen-Tobe monuments. Represents an archaeological distribution rather than a political border.',
          modernLocation:
            'Issyk-Kul, Chuy, Naryn, and Ketmen-Tobe valleys (Kyrgyzstan)',
          modernCountries: ['Kyrgyzstan'],
          modernProvinces: [
            'Issyk-Kul Region (Cholpon-Ata, Tup, Ak-Suu)',
            'Naryn Region (Kochkor, At-Bashy)',
            'Chuy Region (Chuy foothills)',
            'Jalal-Abad Region (Ketmen-Tobe)',
          ],
          historicalImportance:
            'Richest concentration of Saka animal-style bronze cauldrons, incense burners, and royal kurgans in the Tian Shan.',
          sources: [
            'K. Tashbaeva — "Culture of Early Nomads of the Tian Shan and Alay"',
            'A. N. Bernshtam, A. K. Akishev — Tian Shan Saka kurgans',
            'Archaeological Collection of the NAS KR',
          ],
        },
        'zone-saka-tigrahauda-cultural': {
          name: 'Saka-Tigrahauda Cultural-Nomadic Sphere (Zhetysu – Talas Belt)',
          shortMapLabel: 'Saka-Tigrahauda (Approximate Cultural Sphere)',
          label: 'Approximate cultural distribution',
          controllingPolity:
            'Saka-Tigrahauda ("Pointed-hat Saka") tribal confederation',
          description:
            'Approximate seasonal migration area of the Saka-Tigrahauda mentioned in the Behistun inscription and Herodotus, covering Talas, Northern Chuy, and the Ili–Zhetysu foothills (including sites like the Issyk Kurgan).',
          modernLocation:
            'Northern Chuy – Talas borderlands (Kyrgyzstan) and Ili – Jambyl – Almaty foothills (Kazakhstan)',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan'],
          modernProvinces: [
            'Talas Region',
            'Northern strip of Chuy Region',
            'Almaty – Zhetysu – Jambyl (Kazakhstan)',
          ],
          historicalImportance:
            'Northern wing of the early nomadic confederation that fought Darius I in 519–518 BCE and produced the "Golden Man" art.',
          sources: [
            'Behistun Rock Inscription (Darius I, 520–518 BCE)',
            'A. K. Akishev — "The Issyk Kurgan"',
          ],
        },
        'zone-saka-fergana-alai': {
          name: 'Fergana Margin – Alay Saka Settlement and Pasture Belt',
          shortMapLabel: 'Fergana – Alay Settlement Belt',
          label: 'Permanent economic-settlement zone',
          controllingPolity:
            'Alay – Eastern Fergana Saka groups (pasture-to-oasis exchange)',
          description:
            'Permanent pastoral-settlement sphere containing Saka burials (Alay kurgans, Kara-Bulak) stretching from the Eastern Fergana foothills into the Alay Valley.',
          modernLocation:
            'Osh (Alay), Batken, and southern foothills of Jalal-Abad (Kyrgyzstan)',
          modernCountries: ['Kyrgyzstan', 'Uzbekistan'],
          modernProvinces: [
            'Osh Region (Alay, Uzgen foothills)',
            'Batken Region',
            'Andijan – Fergana margins (Uzbekistan)',
          ],
          historicalImportance:
            'Transitional belt linking the Tian Shan and Pamir mountain passes and connecting early nomads with Fergana agriculture.',
          sources: [
            'Yu. A. Zadneprovsky — Alay and Fergana Saka monuments',
            'K. Tashbaeva',
          ],
        },
        'zone-saka-pamir-contested': {
          name: 'Pamir – Gorno-Badakhshan High-Mountain Saka Belt (Saka-Haumavarga Margin)',
          shortMapLabel: 'Pamir High-Mountain Belt (Approx.)',
          label: 'Contested / approximate border',
          controllingPolity:
            'Pamir Saka tribes (linked in some sources to Saka-Haumavarga)',
          description:
            'Saka burial grounds in the Eastern Pamirs south of Chon-Alay (Ak-Beit, Pamirsky I). Borders are imprecise and their exact placement in Achaemenid inscriptions remains debated by scholars.',
          modernLocation:
            'Gorno-Badakhshan / Eastern Pamir (Tajikistan) and southern Chon-Alay edge',
          modernCountries: ['Tajikistan', 'Kyrgyzstan', 'China'],
          modernProvinces: [
            'Gorno-Badakhshan – Murghab (Tajikistan)',
            'Chon-Alay (Kyrgyzstan)',
            'Western Kashgar mountain fringe (China)',
          ],
          historicalImportance:
            'High-altitude corridor linking Bactria and the Tarim oases across the Pamir passes.',
          sources: ['B. A. Litvinsky — "Ancient Nomads of the Roof of the World"'],
        },
        'zone-neighbor-achaemenid': {
          name: 'Neighboring Achaemenid Empire (Sogd – Syr Darya / Jaxartes Frontier)',
          shortMapLabel: 'Achaemenid Frontier (Sogd – Syr Darya)',
          label: 'Neighboring state / region',
          controllingPolity:
            'Persian Achaemenid Empire (6th–4th c. BCE), later Greco-Bactria',
          description:
            'Sogd and Bactria southwest of the Syr Darya (Jaxartes). In classical antiquity, the Syr Darya formed the natural boundary between sedentary empires and nomadic Saka.',
          modernLocation: 'Central-Southern Uzbekistan and Western Tajikistan direction',
          modernCountries: ['Uzbekistan', 'Tajikistan'],
          modernProvinces: [
            'Samarkand – Bukhara (Uzbekistan)',
            'Khatlon – western Sughd (Tajikistan)',
          ],
          historicalImportance:
            'Campaigns of Cyrus II, Darius I, and Alexander the Great against Saka tribes took place along this Jaxartes frontier.',
          sources: ['Arrian — "Anabasis of Alexander"', 'Quintus Curtius Rufus'],
        },
      },
      markers: {
        'm-cholpon-ata-sak': {
          name: 'Cholpon-Ata Petroglyph Field',
          modernEquivalent: 'Cholpon-Ata City, Issyk-Kul Region (Kyrgyzstan)',
          periodNote: '8th–2nd centuries BCE',
          description:
            'Open-air archaeological museum featuring carvings of snow leopards, deer, and ibex in the Saka animal style.',
        },
        'm-issykkul-cauldrons': {
          name: 'Tup / Ak-Suu Saka Bronze Cauldrons',
          modernEquivalent: 'Eastern Issyk-Kul shore, Kyrgyzstan',
          periodNote: '6th–3rd centuries BCE',
          description:
            'Tripod sacrificial bronze cauldrons with snow-leopard handles discovered along the eastern shore of Lake Issyk-Kul (Chelpek, Tup).',
        },
        'm-kochkor-saka': {
          name: 'Kochkor – Aigyrzhal Saka Kurgans',
          modernEquivalent: 'Kochkor Valley, Naryn Region (Kyrgyzstan)',
          periodNote: '7th–3rd centuries BCE',
          description:
            'Saka-period kurgans and early nomadic bronze and iron artifacts at the northern gateway to the Inner Tian Shan.',
        },
        'm-ketmen-tobo-kurgans': {
          name: 'Ketmen-Tobe Kurgans',
          modernEquivalent: 'Toktogul District, Jalal-Abad Region (Kyrgyzstan)',
          periodNote: '7th–3rd centuries BCE',
          description:
            'Burial mound clusters yielding bronze altar-lamps and akinakes daggers of Saka warriors.',
        },
        'm-alai-kurgans': {
          name: 'Alay Saka Kurgans',
          modernEquivalent: 'Chon-Alay – Alay, Osh Region (Kyrgyzstan)',
          periodNote: '5th–3rd centuries BCE',
          description:
            'Saka-era burial mound complexes in the high-altitude Alay Valley.',
        },
        'm-esik-saka': {
          name: 'Issyk Royal Kurgan (Zhetysu)',
          modernEquivalent: 'Almaty Region, Kazakhstan (northern Saka wing)',
          periodNote: '5th–4th centuries BCE',
          description:
            'Saka-Tigrahauda monument in Zhetysu where the "Golden Man" in a tall pointed headdress was excavated.',
        },
      },
      routes: {
        'r-saka-pastoral-axis': {
          name: 'Tian Shan – Zhetysu Saka Seasonal Migration Axis',
          periodNote: '7th–3rd centuries BCE',
          description:
            'Seasonal migration and cultural exchange routes of Saka tribes from the Kochkor and Issyk-Kul mountain valleys toward the Ili–Zhetysu foothills (Issyk direction).',
          relatedPolity: 'Saka-Tigrahauda tribal union',
          sourceNote:
            'K. Tashbaeva, A. K. Akishev — comparative kurgan assemblages',
        },
        'r-saka-alai-pamir-pass': {
          name: 'Ketmen-Tobe – Alay – Pamir Mountain Corridor',
          periodNote: '6th–3rd centuries BCE',
          description:
            'Mountain routes connecting Ketmen-Tobe via the Eastern Fergana foothills to Saka settlements in Alay and the high Pamirs.',
          relatedPolity: 'Alay – Pamir Saka tribes',
          sourceNote: 'B. A. Litvinsky, Yu. A. Zadneprovsky',
        },
      },
      thenAndNow: {
        'tn-sak-1': {
          historicalName: 'Tian Shan – Zhetysu Saka Archaeological Zone',
          modernName:
            'North-Central Kyrgyzstan + Southeastern Kazakhstan margin',
          changeSummary:
            'Saka kurgans in Kochkor, Issyk-Kul, Chuy, and Zhetysu span the mountain-and-valley belt of modern Kyrgyzstan and Kazakhstan.',
        },
        'tn-sak-2': {
          historicalName: 'Alay – Pamir Saka Tribes',
          modernName: 'Southern Kyrgyzstan + Gorno-Badakhshan (Tajikistan)',
          changeSummary:
            'Highland Saka communities of Alay and the Pamirs correspond to the mountainous borderland of the two modern neighbors.',
        },
        'tn-sak-3': {
          historicalName: 'Jaxartes (Syr Darya) Frontier',
          modernName: 'Fergana – Syr Darya Basin (Uzbekistan – Tajikistan)',
          changeSummary:
            'Classical Greek sources called the Syr Darya "Jaxartes" and described it as the southwestern boundary of the Saka tribes.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'Issyk-Kul',
            'Chuy',
            'Naryn',
            'Talas',
            'Osh (Alay)',
            'Jalal-Abad (Ketmen-Tobe)',
          ],
          relationshipType: 'Core center of Saka archaeological heritage',
          explanation:
            'Kyrgyzstan’s mountain valleys are rich in Saka kurgans, bronze cauldrons, and petroglyphs; this culture represents an ancient historical stratum of the territory rather than a direct ethnic ancestor of the Kyrgyz.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: ['Almaty Region (Issyk)', 'Zhetysu', 'Jambyl Region'],
          relationshipType: 'Northern Zhetysu Saka confederations',
          explanation:
            'Saka-Tigrahauda tribes in the Trans-Ili Alatau foothills formed a shared nomadic cultural sphere with Northern Kyrgyzstan.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: [
            'Gorno-Badakhshan (Pamirs)',
            'Sughd (Khujand – Syr Darya bend)',
          ],
          relationshipType: 'Pamir Saka and the Jaxartes frontier',
          explanation:
            'Saka burials have been excavated in the Pamir valleys south of Alay; the Khujand area marked the classical Achaemenid and Macedonian frontier.',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: ['Fergana Valley', 'Sogd borderlands'],
          relationshipType: 'Western neighboring territories',
          explanation:
            'Along the middle Syr Darya, Saka nomads bordered Sogd and adjacent agricultural oases.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Chuy – Zhetysu – Ili)',
          explanation:
            'Pastures of the Saka-Tigrahauda stretched across the Kyrgyz Ala-Too into the Ili foothills (Issyk) in southeastern Kazakhstan.',
        },
        Түштүк: {
          title: 'Southern Direction (Alay – Pamirs)',
          explanation:
            'Pamir-Alay Saka groups inhabited the high mountains from the Alay Valley to Gorno-Badakhshan in modern Tajikistan.',
        },
        Чыгыш: {
          title: 'Eastern Direction (Issyk-Kul – Kakshaal Mountains)',
          explanation:
            'Eastern Issyk-Kul (Tup, Ak-Suu) and the Kakshaal foothills served as key grazing and bronze-casting areas.',
        },
        Батыш: {
          title: 'Western Direction (Talas – Fergana – Jaxartes Frontier)',
          explanation:
            'Along the Syr Darya (Jaxartes) lay the northern frontier of sedentary Sogd and the Achaemenid Empire.',
        },
      },
    },
  },
};
