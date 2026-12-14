import type { EraMapTranslationOverlay } from './timeMachineTranslations';

export const MAPS_PART_2B_TRANSLATIONS: Record<
  string,
  Record<'RU' | 'EN', EraMapTranslationOverlay>
> = {
  'russian-empire-period': {
    RU: {
      mapPeriodHeading:
        '1855–1917 гг. (Российская империя: Семиреченская, Ферганская, Сырдарьинская области)',
      mapScaleHint: 'Карта имперского административного деления',
      mapScopeNote:
        'При Российской империи территория Кыргызстана не составляла единой административной единицы, а была разделена между тремя областями: Семиреченской (Пишпекский, Пржевальский уезды), Сырдарьинской (Аулие-Атинский уезд — Талас) и Ферганской (Ошский, Андижанский, Наманганский, Скобелевский уезды).',
      borderAccuracyDisclaimer:
        'Уездные границы конца XIX в. основаны на имперских административных картах. Русско-британско-афганское разграничение на Памире закреплено соглашением 1895 года.',
      zones: {
        'zone-semirechye': {
          name: 'Семиреченская область (Пишпекский и Пржевальский уезды)',
          shortMapLabel: 'Семиреченская область',
          label: 'Пишпек — Каракол — Верный',
          controllingPolity:
            'Российская империя — Семиреченская область (Туркестанское / Степное генерал-губернаторство)',
          description:
            'Область, объединявшая Северный и Центральный Кыргызстан (Чуй, Иссык-Куль, Нарын) с центром в Верном (Алматы). Главный очаг национально-освободительного восстания 1916 года (Уркюн).',
          modernLocation:
            'Северо-Восточный Кыргызстан (Чуй, Иссык-Куль, Нарын) и Юго-Восточный Казахстан (Алматы — Жетысу)',
          modernCountries: ['Кыргызстан', 'Казахстан'],
          modernProvinces: [
            'Чуйская область (Пишпекский уезд)',
            'Иссык-Куль — Нарын (Пржевальский уезд)',
            'Алматинская — Жетысуская области (Казахстан)',
          ],
          historicalImportance:
            'Центр народного восстания 1916 г. против колониальной политики и земельного переселения.',
          sources: [
            'Всеобщая перепись населения Российской империи 1897 г.',
            'А. И. Хасанов, К. Усенбаев — восстание 1916 года',
          ],
        },
        'zone-fergana-oblast': {
          name: 'Ферганская область (Ошский, Андижанский, Наманганский, Скобелевский уезды + Памирский пост)',
          shortMapLabel: 'Ферганская область',
          label: 'Туркестанское генерал-губернаторство',
          controllingPolity:
            'Российская империя — Ферганская область (Туркестанское генерал-губернаторство)',
          description:
            'Область, образованная после упразднения Кокандского ханства в 1876 г.; включала нынешние Ошскую, Джалал-Абадскую, Баткенскую области, Ферганскую часть Узбекистана и Восточный Памир. Арена Андижанского восстания 1898 г.',
          modernLocation:
            'Южный Кыргызстан, Восточный Узбекистан, Восточный Таджикистан (Памир — Согд)',
          modernCountries: ['Кыргызстан', 'Узбекистан', 'Таджикистан'],
          modernProvinces: [
            'Ош, Джалал-Абад, Баткен (Кыргызстан)',
            'Фергана — Андижан — Наманган (Узбекистан)',
            'Мургаб / Восточный Памир — Исфара (Таджикистан)',
          ],
          historicalImportance:
            'Заключение мирного договора Курманжан Даткой на Алае (1876 г.) и памирское разграничение 1895 г.',
          sources: [
            'Н. Л. Корженевский',
            'В. И. Масальский — «Туркестанский край» (1913)',
          ],
        },
        'zone-syrdarya-talas': {
          name: 'Сырдарьинская область — Аулие-Атинский уезд (Таласская долина)',
          shortMapLabel: 'Сырдарьинская (Аулие-Ата / Талас)',
          label: 'Западная уездная часть',
          controllingPolity:
            'Российская империя — Сырдарьинская область (центр в Ташкенте)',
          description:
            'Нынешняя Таласская область в царский период входила в состав Аулие-Атинского (Таразского) уезда Сырдарьинской области.',
          modernLocation:
            'Таласская область (Кыргызстан) и Жамбылская область (Казахстан)',
          modernCountries: ['Кыргызстан', 'Казахстан'],
          modernProvinces: ['Таласская область', 'Жамбылская область'],
          historicalImportance:
            'Наглядный административный факт разделения кыргызского населения между тремя разными областями.',
          sources: ['«Туркестанские ведомости»'],
        },
        'zone-neighbor-qing-bukhara-afghan': {
          name: 'Соседи: империя Цин / Китайская Республика (Синьцзян) на востоке, рубеж Афганистана на юге',
          shortMapLabel: 'Рубеж Синьцзян / Китай',
          label: 'Соседнее государство / регион',
          controllingPolity:
            'Цин/Китай (Синьцзян) · Бухарский эмират (протекторат России) · Афганистан',
          description:
            'По Петербургскому договору 1881 г. и Кашгарскому протоколу 1884 г. российско-китайская граница прошла по перевалам Тянь-Шаня; во время Уркюна 1916 г. тысячи кыргызов ушли через перевал Бедел в Аксу и Кашгар.',
          modernLocation:
            'Западный Китай (Синьцзян), Центральный Узбекистан / Южный Таджикистан (Бухара)',
          modernCountries: ['Китай', 'Узбекистан', 'Афганистан'],
          modernProvinces: [
            'Синьцзян: Аксу, Кашгар, Текес',
            'Бухара — Каратегин',
          ],
          historicalImportance:
            'Памирское разграничение 1895 г. определило границы России, Британской Индии и Афганистана вдоль Ваханского коридора.',
          sources: [
            'Петербургский договор 1881 г.',
            'Англо-русская Памирская комиссия 1895 г.',
          ],
        },
      },
      markers: {
        'm-pishpek-uezd': {
          name: 'Уездный город Пишпек',
          modernEquivalent: 'Город Бишкек (Кыргызстан)',
          periodNote: '1878–1917',
          description:
            'Уездный центр Семиреченской области, административный и просветительский центр Чуйской долины.',
        },
        'm-karakol-przhevalsk': {
          name: 'Каракол (Пржевальский уезд)',
          modernEquivalent: 'Город Каракол, Иссык-Кульская область (Кыргызстан)',
          periodNote: '1869–1917',
          description:
            'Уездный город, основанный в 1869 г.; база экспедиций Н. М. Пржевальского и центр народного просвещения.',
        },
        'm-alai-gulcho': {
          name: 'Алай — Гульча (ставка Курманжан Датки)',
          modernEquivalent: 'Гульча / Алай, Ошская область (Кыргызстан)',
          periodNote: '1876–1907',
          description:
            'Центр, откуда Курманжан Датка управляла алайскими кыргызами и вступила в мирные переговоры с М. Скобелевым.',
        },
        'm-bedel-1916': {
          name: 'Перевалы Бедел — Узенги-Кууш (Уркюн 1916 г.)',
          modernEquivalent:
            'Граница Джети-Огуз — Аксу (Кыргызстан — Китай)',
          periodNote: 'Август–октябрь 1916 г.',
          description:
            'Трагический высокогорный перевал, через который участники национально-освободительного восстания 1916 г. спасались от карательных отрядов, уходя в Китай.',
        },
        'm-osh-uezd': {
          name: 'Уездный город Ош',
          modernEquivalent: 'Город Ош (Кыргызстан)',
          periodNote: '1876–1917',
          description:
            'Уездный центр Ферганской области и стратегический пункт на пути к Памиру.',
        },
      },
      routes: {
        'r-rus-urkun-1916': {
          name: 'Трагический путь исхода Уркюн 1916 г. (Чуй — Иссык-Куль — перевал Бедел)',
          periodNote: 'Август–октябрь 1916 г.',
          description:
            'Трагический путь отступления кыргызов Чу, Кемина, Кочкора и Иссык-Куля от царских карательных отрядов через перевалы Бедел и Узенги-Кууш в Аксу и Уч-Турфан (Китай).',
          relatedPolity: 'Национально-освободительное восстание 1916 года',
          sourceNote: 'Архивные фонды ЦГА КР 1916 г., К. Усенбаев',
        },
        'r-rus-postal-tract': {
          name: 'Имперский почтово-административный тракт (Верный — Пишпек — Ташкент)',
          periodNote: 'Конец XIX в. – 1917 г.',
          description:
            'Официальный почтовый, торговый и военный тракт, связывавший Семиречье с Туркестанским генерал-губернаторством.',
          relatedPolity: 'Российская империя (Туркестанский край)',
          sourceNote: '«Туркестанские ведомости»',
        },
      },
      thenAndNow: {
        'tn-rus-1': {
          historicalName:
            'Кыргызские земли, разделённые между Семиреченской, Сырдарьинской и Ферганской областями',
          modernName: 'Единая Кыргызская Республика',
          changeSummary:
            'Разобщённые при царизме между тремя разными областями кыргызские территории воссоединились в единой автономии лишь в 1924 г.',
        },
        'tn-rus-2': {
          historicalName: 'Пржевальский уезд',
          modernName: 'Иссык-Кульская и Нарынская области (город Каракол)',
          changeSummary:
            'Город Каракол вернул своё историческое название и остаётся областным центром.',
        },
        'tn-rus-3': {
          historicalName: 'Направление Уркюна 1916 г. Бедел — Торугарт',
          modernName:
            'Государственная граница Кыргызстан — Китай (Аксу, Синьцзян)',
          changeSummary:
            'Перевалы, через которые прошёл скорбный исход 1916 г., сегодня являются высокогорной границей двух суверенных государств.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: [
            'Чуй, Иссык-Куль, Нарын (Семиречье)',
            'Ош, Джалал-Абад, Баткен (Фергана)',
            'Талас (Сырдарья)',
          ],
          relationshipType: 'Основная территория, разделённая между тремя областями империи',
          explanation:
            'До 1917 г. территория современного Кыргызстана была разобщена между тремя областями Туркестанского и Степного генерал-губернаторств.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: ['Алматы (центр Верный)', 'Жамбыл (Аулие-Ата)'],
          relationshipType:
            'Административные центры Семиреченской и Сырдарьинской областей',
          explanation:
            'Северный Кыргызстан административно подчинялся центрам в Верном (Алматы) и Аулие-Ате.',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: [
            'Ташкент (центр генерал-губернаторства)',
            'Фергана — Андижан — Наманган',
          ],
          relationshipType: 'Центр управления Туркестанским краем',
          explanation:
            'Южный Кыргызстан в административном отношении подчинялся Скобелеву (Фергане) и Ташкенту.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: ['Горный Бадахшан (Мургаб — Памирский пост)', 'Согд (Худжанд)'],
          relationshipType: 'Памирский рубеж Ферганской области',
          explanation:
            'После памирского разграничения 1895 г. Восточный Памир был включён в военное управление Ферганской области.',
        },
        Кытай: {
          countryName: 'Китай',
          modernRegions: ['Синьцзян (Аксу, Уч-Турфан, Кашгар, Текес)'],
          relationshipType: 'Район убежища в годы Уркюна 1916 г.',
          explanation:
            'После жестокого подавления восстания 1916 г. тысячи кыргызских семей перешли через тянь-шаньские перевалы в район Аксу и Кашгара в Китае.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Верный / Алматы — Семиречье)',
          explanation:
            'Чуй и Иссык-Куль подчинялись областному центру в городе Верный (Алматы).',
        },
        Түштүк: {
          title: 'Южное направление (Алай — Памир — Ваханский рубеж)',
          explanation:
            'После пограничного соглашения 1895 г. горная полоса от Оша до Памирского поста (Мургаб) стала южной границей Российской империи.',
        },
        Чыгыш: {
          title: 'Восточное направление (Бедел — Кашгар — граница с Китаем)',
          explanation:
            'Договорами 1881–1884 гг. была проведена точная граница с Синьцзяном в составе империи Цин.',
        },
        Батыш: {
          title: 'Западное направление (Ташкент — Фергана — Сырдарья)',
          explanation:
            'Талас входил в Сырдарьинскую, а Ош и Джалал-Абад — в Ферганскую область, управляясь из генерал-губернаторства в Ташкенте.',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        '1855–1917 (Russian Empire: Semirechye, Fergana, and Syr Darya Oblasts)',
      mapScaleHint: 'Imperial administrative division map',
      mapScopeNote:
        'Under the Russian Empire, Kyrgyz lands were not governed as a single unit, but split across three oblasts: Semirechye (Pishpek, Przhevalsk uyezds), Syr Darya (Aulie-Ata uyezd — Talas), and Fergana (Osh, Andijan, Namangan, Skobelev uyezds).',
      borderAccuracyDisclaimer:
        'Late 19th-century uyezd boundaries are drawn from imperial administrative maps. The Russo-British-Afghan frontier in the Pamirs was fixed by the 1895 treaty.',
      zones: {
        'zone-semirechye': {
          name: 'Semirechye Oblast (Pishpek and Przhevalsk Uyezds)',
          shortMapLabel: 'Semirechye Oblast',
          label: 'Pishpek – Karakol – Verny',
          controllingPolity:
            'Russian Empire – Semirechye Oblast (Turkestan / Steppe Governor-Generalship)',
          description:
            'Oblast uniting Northern and Central Kyrgyzstan (Chuy, Issyk-Kul, Naryn) under Verny (Almaty). Principal epicenter of the 1916 National Liberation Uprising (Urkun).',
          modernLocation:
            'Northeastern Kyrgyzstan (Chuy, Issyk-Kul, Naryn) and Southeastern Kazakhstan (Almaty – Zhetysu)',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan'],
          modernProvinces: [
            'Chuy Region (Pishpek uyezd)',
            'Issyk-Kul – Naryn (Przhevalsk uyezd)',
            'Almaty – Zhetysu Regions (Kazakhstan)',
          ],
          historicalImportance:
            'Center of the 1916 uprising against colonial rule and land confiscation.',
          sources: [
            '1897 Russian Empire Census',
            'A. I. Khasanov, K. Usenbaev — 1916 Uprising',
          ],
        },
        'zone-fergana-oblast': {
          name: 'Fergana Oblast (Osh, Andijan, Namangan, Skobelev Uyezds + Pamir Post)',
          shortMapLabel: 'Fergana Oblast',
          label: 'Turkestan Governor-Generalship',
          controllingPolity:
            'Russian Empire – Fergana Oblast (Turkestan Governor-Generalship)',
          description:
            'Established after the 1876 abolition of the Kokand Khanate, encompassing modern Osh, Jalal-Abad, Batken, Uzbekistan’s Fergana, and the Eastern Pamirs. Arena of the 1898 Andijan uprising.',
          modernLocation:
            'Southern Kyrgyzstan, Eastern Uzbekistan, Eastern Tajikistan (Pamir – Sughd)',
          modernCountries: ['Kyrgyzstan', 'Uzbekistan', 'Tajikistan'],
          modernProvinces: [
            'Osh, Jalal-Abad, Batken (Kyrgyzstan)',
            'Fergana – Andijan – Namangan (Uzbekistan)',
            'Murghab / Eastern Pamir – Isfara (Tajikistan)',
          ],
          historicalImportance:
            'Site of Kurmanjan Datka’s 1876 peace accord in Alay and the 1895 Pamir boundary settlement.',
          sources: [
            'N. L. Korzhenevsky',
            'V. I. Masalsky — "Turkestan Krai" (1913)',
          ],
        },
        'zone-syrdarya-talas': {
          name: 'Syr Darya Oblast – Aulie-Ata Uyezd (Talas Valley)',
          shortMapLabel: 'Syr Darya (Aulie-Ata / Talas)',
          label: 'Western uyezd division',
          controllingPolity:
            'Russian Empire – Syr Darya Oblast (Tashkent center)',
          description:
            'Today’s Talas Region belonged during imperial rule to the Aulie-Ata (Taraz) uyezd of Syr Darya Oblast.',
          modernLocation:
            'Talas Region (Kyrgyzstan) and Jambyl Region (Kazakhstan)',
          modernCountries: ['Kyrgyzstan', 'Kazakhstan'],
          modernProvinces: ['Talas Region', 'Jambyl Region'],
          historicalImportance:
            'Illustrates how the Kyrgyz population was administratively divided across three separate imperial oblasts.',
          sources: ['"Turkestanskie Vedomosti"'],
        },
        'zone-neighbor-qing-bukhara-afghan': {
          name: 'Neighbors: Qing / Republic of China (Xinjiang) East, Afghanistan Frontier South',
          shortMapLabel: 'Xinjiang / China Frontier',
          label: 'Neighboring state / region',
          controllingPolity:
            'Qing/China (Xinjiang) · Emirate of Bukhara (Russian protectorate) · Afghanistan',
          description:
            'Under the 1881 Treaty of St. Petersburg and 1884 Kashgar Protocol, the Russo-Chinese border followed the Tian Shan crest; during the 1916 Urkun, thousands of Kyrgyz fled across Bedel Pass into Aksu and Kashgar.',
          modernLocation:
            'Western China (Xinjiang), Central Uzbekistan / Southern Tajikistan (Bukhara)',
          modernCountries: ['China', 'Uzbekistan', 'Afghanistan'],
          modernProvinces: [
            'Xinjiang: Aksu, Kashgar, Tekes',
            'Bukhara – Karategin',
          ],
          historicalImportance:
            'The 1895 Pamir Boundary Commission fixed the borders of Russia, British India, and Afghanistan along the Wakhan Corridor.',
          sources: [
            '1881 Treaty of St. Petersburg',
            '1895 Anglo-Russian Pamir Commission',
          ],
        },
      },
      markers: {
        'm-pishpek-uezd': {
          name: 'Pishpek Uyezd Town',
          modernEquivalent: 'Bishkek City (Kyrgyzstan)',
          periodNote: '1878–1917',
          description:
            'District seat in Semirechye Oblast and administrative/educational center of the Chuy Valley.',
        },
        'm-karakol-przhevalsk': {
          name: 'Karakol (Przhevalsk Uyezd)',
          modernEquivalent: 'Karakol City, Issyk-Kul Region (Kyrgyzstan)',
          periodNote: '1869–1917',
          description:
            'District town founded in 1869; base of N. M. Przhevalsky’s expeditions and center of schooling.',
        },
        'm-alai-gulcho': {
          name: 'Alay – Gulcho (Seat of Kurmanjan Datka)',
          modernEquivalent: 'Gulcho / Alay, Osh Region (Kyrgyzstan)',
          periodNote: '1876–1907',
          description:
            'Center from which Kurmanjan Datka led the Alay Kyrgyz and negotiated a peace agreement with M. Skobelev.',
        },
        'm-bedel-1916': {
          name: 'Bedel – Uzengu-Kuush Pass Corridor (1916 Urkun)',
          modernEquivalent: 'Jeti-Oguz – Aksu Border (Kyrgyzstan – China)',
          periodNote: 'August–October 1916',
          description:
            'Tragic high-altitude pass across which participants of the 1916 uprising fled punitive expeditions into China.',
        },
        'm-osh-uezd': {
          name: 'Osh Uyezd Town',
          modernEquivalent: 'Osh City (Kyrgyzstan)',
          periodNote: '1876–1917',
          description:
            'Uyezd seat inside Fergana Oblast and strategic gateway toward the Pamirs.',
        },
      },
      routes: {
        'r-rus-urkun-1916': {
          name: '1916 Urkun Exodus Route (Chuy – Issyk-Kul – Bedel Pass)',
          periodNote: 'August–October 1916',
          description:
            'Tragic exodus route of Kyrgyz families from Chuy, Kemin, Kochkor, and Issyk-Kul retreating from imperial punitive detachments over Bedel and Uzengu-Kuush passes into Aksu and Uch-Turfan (China).',
          relatedPolity: '1916 National Liberation Uprising',
          sourceNote: 'Central State Archive of the KR (1916 funds), K. Usenbaev',
        },
        'r-rus-postal-tract': {
          name: 'Imperial Postal-Administrative Tract (Verny – Pishpek – Tashkent)',
          periodNote: 'Late 19th century – 1917',
          description:
            'Official postal, commercial, and military highway connecting Semirechye with the Turkestan Governor-Generalship.',
          relatedPolity: 'Russian Empire (Turkestan Krai)',
          sourceNote: '"Turkestanskie Vedomosti"',
        },
      },
      thenAndNow: {
        'tn-rus-1': {
          historicalName:
            'Kyrgyz Lands Divided Across Semirechye, Syr Darya & Fergana Oblasts',
          modernName: 'Unified Kyrgyz Republic',
          changeSummary:
            'Kyrgyz territories fragmented across three imperial oblasts were reunited into a single autonomous entity only in 1924.',
        },
        'tn-rus-2': {
          historicalName: 'Przhevalsk Uyezd',
          modernName: 'Issyk-Kul and Naryn Regions (Karakol City)',
          changeSummary:
            'Karakol reclaimed its historical name and serves as a regional center.',
        },
        'tn-rus-3': {
          historicalName: 'Bedel – Torugart 1916 Urkun Route',
          modernName: 'Kyrgyzstan – China State Border (Aksu, Xinjiang)',
          changeSummary:
            'Mountain passes traversed during the tragic 1916 flight now mark the high-altitude border of two sovereign states.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: [
            'Chuy, Issyk-Kul, Naryn (Semirechye)',
            'Osh, Jalal-Abad, Batken (Fergana)',
            'Talas (Syr Darya)',
          ],
          relationshipType: 'Core territory divided across three imperial oblasts',
          explanation:
            'Until 1917, modern Kyrgyzstan’s territory was partitioned across three oblasts under the Turkestan and Steppe Governor-Generalships.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: ['Almaty (Verny capital)', 'Jambyl (Aulie-Ata)'],
          relationshipType:
            'Administrative centers of Semirechye and Syr Darya Oblasts',
          explanation:
            'Northern Kyrgyzstan was administratively subordinated to Verny (Almaty) and Aulie-Ata.',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: [
            'Tashkent (seat of Governor-Generalship)',
            'Fergana – Andijan – Namangan',
          ],
          relationshipType: 'Administrative hub of Turkestan Krai',
          explanation:
            'Southern Kyrgyzstan was governed administratively via Skobelev (Fergana) and Tashkent.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: ['Gorno-Badakhshan (Murghab – Pamir Post)', 'Sughd (Khujand)'],
          relationshipType: 'Pamir frontier of Fergana Oblast',
          explanation:
            'Following the 1895 Pamir delimitation, the Eastern Pamirs were placed under Fergana Oblast military administration.',
        },
        Кытай: {
          countryName: 'China',
          modernRegions: ['Xinjiang (Aksu, Uch-Turfan, Kashgar, Tekes)'],
          relationshipType: 'Refuge area during the 1916 Urkun',
          explanation:
            'When the 1916 uprising was brutally suppressed, thousands of Kyrgyz families crossed Tian Shan passes into the Aksu–Kashgar area of China.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Verny / Almaty – Semirechye)',
          explanation:
            'Chuy and Issyk-Kul reported to the oblast capital at Verny (Almaty).',
        },
        Түштүк: {
          title: 'Southern Direction (Alay – Pamirs – Wakhan Frontier)',
          explanation:
            'After the 1895 boundary treaty, the mountain belt from Osh to the Pamir Post (Murghab) became the Russian Empire’s southern frontier.',
        },
        Чыгыш: {
          title: 'Eastern Direction (Bedel – Kashgar – Chinese Border)',
          explanation:
            'The 1881–1884 treaties delimited the formal border with Qing Xinjiang.',
        },
        Батыш: {
          title: 'Western Direction (Tashkent – Fergana – Syr Darya)',
          explanation:
            'Talas lay in Syr Darya Oblast and Osh–Jalal-Abad in Fergana Oblast, both administered from Tashkent.',
        },
      },
    },
  },
  'soviet-period': {
    RU: {
      mapPeriodHeading:
        '1917–1991 гг. (Кара-Киргизская АО [1924] → Киргизская АССР [1926] → Киргизская ССР [1936])',
      mapScaleHint: 'Карта республиканских границ в составе СССР',
      mapScopeNote:
        'В результате национально-территориального размежевания 1924 г. разрозненные ранее между тремя областями кыргызские земли объединились в Кара-Киргизскую автономную область, а в 1936 г. получили статус союзной Киргизской ССР.',
      borderAccuracyDisclaimer:
        'При размежевании 1924–1936 гг. анклавы, пастбищные угодья и линии границ утверждались административным порядком из Москвы, что впоследствии породило ряд пограничных вопросов.',
      zones: {
        'zone-kyrgyz-ssr': {
          name: 'Киргизская ССР (1924 Кара-Киргизская АО → 1926 КАССР → 1936–1991 Киргизская ССР)',
          shortMapLabel: 'Киргизская ССР (столица Фрунзе)',
          label: 'Граница союзной республики',
          controllingPolity: 'Киргизская ССР в составе СССР (1936–1991)',
          description:
            'Образованная 14 октября 1924 г. Кара-Киргизская АО восстановила единую государственность кыргызского народа в Новое время. Эпоха развития промышленности, ГЭС, Академии наук и национальной литературы.',
          modernLocation: 'Практически полностью совпадает с территорией современной Кыргызской Республики',
          modernCountries: ['Кыргызстан'],
          modernProvinces: [
            'Фрунзенская / Чуйская зона',
            'Иссык-Кульская область',
            'Тянь-Шаньская / Нарынская область',
            'Таласская область',
            'Ошская область (в советское время включала также Баткен и Джалал-Абад)',
          ],
          historicalImportance:
            'Период формирования современных границ Кыргызстана, столицы Фрунзе (Бишкек), вузов, Нарынского каскада ГЭС и государственных институтов.',
          sources: [
            'Документы национально-территориального размежевания Средней Азии 1924 г.',
            'Центральный государственный архив КР',
          ],
        },
        'zone-neighbor-kaz-uz-tj-ssr': {
          name: 'Соседние союзные республики: Казахская ССР (север), Узбекская ССР (запад), Таджикская ССР (юго-запад)',
          shortMapLabel: 'Казахская / Узбекская / Таджикская ССР',
          label: 'Соседние союзные республики',
          controllingPolity: 'Союзные республики СССР в Центральной Азии',
          description:
            'В результате размежевания 1924–1936 гг. Восточный Памир (Мургаб) и Каратегин (Джерге-Тал) вошли в Таджикскую ССР, Ферганская низменность — в Узбекскую ССР, а район Алматы–Тараза — в Казахскую ССР, оформив внутрисоюзные границы.',
          modernLocation: 'Казахстан, Узбекистан, Таджикистан',
          modernCountries: ['Казахстан', 'Узбекистан', 'Таджикистан'],
          modernProvinces: [
            'Жамбыл — Алматы (Казахстан)',
            'Андижан — Наманган — Фергана (Узбекистан)',
            'Согд — Джерге-Тал — Мургаб (Таджикистан)',
          ],
          historicalImportance:
            'В этот период сформировались межреспубликанские хозяйственные, водно-энергетические (Токтогульское водохранилище) и транспортные связи.',
          sources: [
            'В. М. Плоских, З. К. Курманов — исследования национально-территориального размежевания',
          ],
        },
        'zone-neighbor-kizilsu-prc': {
          name: 'КНР: СУАР — Кызылсу-Киргизский автономный округ (образован в 1954 г.)',
          shortMapLabel: 'Китай (Кызылсу-Киргизский АО)',
          label: 'Соседнее государство / регион',
          controllingPolity:
            'Китайская Народная Республика (Синьцзян-Уйгурский автономный район)',
          description:
            '14 июля 1954 г. в Синьцзяне (КНР) был образован Кызылсу-Киргизский автономный округ этнических кыргызов (центр — Артуш), граничивший с Киргизской ССР по советско-китайской границе.',
          modernLocation: 'Западный Китай (Кызылсу-Киргизский АО, Синьцзян)',
          modernCountries: ['Китай'],
          modernProvinces: ['Кызылсу-Киргизский автономный округ (Синьцзян)'],
          historicalImportance:
            'Братский соседний край, где сохранился и развивался вариант эпоса «Манас» в исполнении Жусупа Мамая.',
          sources: ['Наследие Жусупа Мамая', 'История советско-китайской границы'],
        },
      },
      markers: {
        'm-frunze-capital': {
          name: 'Город Фрунзе (столица, 1926–1991)',
          modernEquivalent: 'Город Бишкек (Кыргызстан)',
          periodNote: '1926–1991',
          description:
            'Столица Киргизской АССР и Киргизской ССР — центр науки, театров, университетов и промышленности.',
        },
        'm-ata-beyit-sov': {
          name: 'Чон-Таш — мемориал «Ата-Бейит»',
          modernEquivalent: 'Аламудунский район, Чуйская область (Кыргызстан)',
          periodNote: 'Жертвы репрессий 1937–1938 гг.',
          description:
            'Исторический мемориал памяти репрессированных основателей кыргызской государственности — Ю. Абдрахманова, К. Тыныстанова, Т. Айтматова и др.',
        },
        'm-toktogul-ges': {
          name: 'Токтогульская ГЭС (Нарынский каскад)',
          modernEquivalent: 'Кара-Куль, Джалал-Абадская область (Кыргызстан)',
          periodNote: '1962–1978',
          description:
            'Крупнейшая гидроэлектростанция в водно-энергетической системе Центральной Азии.',
        },
        'm-osh-soviet': {
          name: 'Город Ош (южный промышленный центр)',
          modernEquivalent: 'Город Ош (Кыргызстан)',
          periodNote: '1924–1991',
          description:
            'Центр шёлкового комбината, начало Большого Памирского тракта (Ош — Хорог) и столица Южного Кыргызстана.',
        },
        'm-rybachye': {
          name: 'Портовые города Рыбачье / Пржевальск',
          modernEquivalent: 'Балыкчы / Каракол, Иссык-Кульская область (Кыргызстан)',
          periodNote: '1920–1991',
          description:
            'Иссык-Кульский транспортный узел и восточное звено железнодорожно-водного сообщения СССР.',
        },
      },
      routes: {
        'r-sov-pamir-highway': {
          name: 'Индустриально-транспортная магистраль Фрунзе — Нарын — Ош — Хорог',
          periodNote: '1930–1980-е гг.',
          description:
            'Высокогорная автомобильная дорога советской эпохи, соединившая Север и Юг Кыргызстана, Нарынский каскад ГЭС и Памир через Чон-Алай.',
          relatedPolity: 'Киргизская ССР',
          sourceNote:
            'Национальная энциклопедия КР, архив дорожного строительства 1931–1965 гг.',
        },
      },
      thenAndNow: {
        'tn-sov-1': {
          historicalName: 'Киргизская ССР (столица Фрунзе)',
          modernName: 'Кыргызская Республика (столица Бишкек)',
          changeSummary:
            'Республиканские границы, сложившиеся в 1924–1936 гг., в 1991 г. стали основой суверенного Кыргызстана.',
        },
        'tn-sov-2': {
          historicalName: 'Памир (Мургаб) и Каратегин (Джерге-Тал)',
          modernName: 'Горный Бадахшан и Лахшский район Таджикистана',
          changeSummary:
            'Высокогорные районы с кыргызским населением, вошедшие при размежевании 1924 г. в состав соседней Таджикской республики.',
        },
        'tn-sov-3': {
          historicalName: 'Кызылсу-Киргизский автономный округ (осн. 1954 г.)',
          modernName: 'Синьцзян-Уйгурский автономный район (Китай)',
          changeSummary:
            'Юго-восточный сосед Киргизской ССР — автономный округ, где сохраняются кыргызский язык и культура.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Кыргызстан',
          modernRegions: ['Все 7 областей, города Бишкек и Ош'],
          relationshipType: 'Прямой правопреемник Киргизской ССР',
          explanation:
            'Территория, объединённая в 1924 г. в Кара-Киргизскую АО и преобразованная в 1936 г. в Киргизскую ССР, в 1991 г. стала независимым государством.',
        },
        Казакстан: {
          countryName: 'Казахстан',
          modernRegions: ['Алматы (Кеген/Нарынкол)', 'Жамбыл (Мерке/Кордай)'],
          relationshipType: 'Северная союзная республика-сосед (Казахская ССР)',
          explanation:
            'На севере Чуйской и Таласской долин граничила с Казахской ССР; при размежевании 1924 г. Кара-Киргизская АО вошла в РСФСР отдельно от Казакской АССР.',
        },
        Өзбекстан: {
          countryName: 'Узбекистан',
          modernRegions: ['Андижан — Наманган — Фергана (Ферганская долина)'],
          relationshipType: 'Западная союзная республика-сосед (Узбекская ССР)',
          explanation:
            'В ходе размежевания 1924–1927 гг. предгорья Ферганской долины были разграничены между Узбекской ССР и Киргизской АССР.',
        },
        Тажикстан: {
          countryName: 'Таджикистан',
          modernRegions: ['Согд — Джерге-Тал — Мургаб'],
          relationshipType: 'Юго-западный сосед (Таджикская ССР)',
          explanation:
            'Джерге-Тал и Восточный Памир после размежевания 1924 г. остались в составе Таджикской республики.',
        },
        Кытай: {
          countryName: 'Китай',
          modernRegions: ['Кызылсу-Киргизский автономный округ (Синьцзян)'],
          relationshipType: 'Восточная государственная граница (СССР — КНР)',
          explanation:
            'Восточная граница Киргизской ССР являлась внешней государственной границей СССР с Китаем.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Северное направление (Казахская ССР — рубежи Чу, Таласа, Кемина)',
          explanation:
            'Пограничные комиссии 1924–1925 гг. закрепили горные части Пишпекского и Аулие-Атинского уездов за кыргызской автономией, отделив северную границу от Казахской ССР.',
        },
        Түштүк: {
          title: 'Южное направление (Таджикская ССР — Памир — Китай)',
          explanation:
            'Чон-Алайский и Алайский хребты граничили с Таджикской ССР (Каратегин, Памир); в 1930-е гг. был проложен Большой Памирский тракт Ош — Хорог.',
        },
        Чыгыш: {
          title: 'Восточное направление (Китайская Народная Республика — Кызылсу)',
          explanation:
            'По хребтам Тянь-Шаня и Какшаала проходила государственная граница СССР с Китаем.',
        },
        Батыш: {
          title: 'Западное направление (Узбекская ССР — Ферганская долина)',
          explanation:
            'Западные рубежи Ошской, Джалал-Абадской и Баткенской долин граничили с Узбекской ССР, где сложились анклавные участки (Сох, Ворух, Шахимардан).',
        },
      },
    },
    EN: {
      mapPeriodHeading:
        '1917–1991 (Kara-Kyrgyz AO [1924] → Kyrgyz ASSR [1926] → Kyrgyz SSR [1936])',
      mapScaleHint: 'Union-republic borders map inside the USSR',
      mapScopeNote:
        'Through the 1924 national-territorial delimitation, Kyrgyz lands previously split among three oblasts were united into the Kara-Kyrgyz Autonomous Oblast and elevated in 1936 to the Union-level Kyrgyz SSR.',
      borderAccuracyDisclaimer:
        'During the 1924–1936 delimitation, enclaves, seasonal pastures, and borderlines were approved administratively from Moscow, leaving several border stretches disputed in later decades.',
      zones: {
        'zone-kyrgyz-ssr': {
          name: 'Kyrgyz SSR (1924 Kara-Kyrgyz AO → 1926 KASSR → 1936–1991 Kyrgyz SSR)',
          shortMapLabel: 'Kyrgyz SSR (Frunze Capital)',
          label: 'Union republic boundary',
          controllingPolity: 'Kyrgyz SSR within the USSR (1936–1991)',
          description:
            'Created on 14 October 1924, the Kara-Kyrgyz AO restored unified Kyrgyz statehood in the modern era. Marked by industrialization, hydroelectric plants, the Academy of Sciences, and national literature.',
          modernLocation: 'Corresponds closely to the territory of the modern Kyrgyz Republic',
          modernCountries: ['Kyrgyzstan'],
          modernProvinces: [
            'Frunze / Chuy area',
            'Issyk-Kul Region',
            'Tian Shan / Naryn Region',
            'Talas Region',
            'Osh Region (included Batken and Jalal-Abad during the Soviet era)',
          ],
          historicalImportance:
            'Era when modern Kyrgyzstan’s borders, capital Frunze (Bishkek), universities, the Naryn hydro cascade, and state institutions were established.',
          sources: [
            '1924 Central Asian national-territorial delimitation records',
            'Central State Archive of the Kyrgyz Republic',
          ],
        },
        'zone-neighbor-kaz-uz-tj-ssr': {
          name: 'Neighboring Union Republics: Kazakh SSR (North), Uzbek SSR (West), Tajik SSR (Southwest)',
          shortMapLabel: 'Kazakh / Uzbek / Tajik SSR',
          label: 'Neighboring union republics',
          controllingPolity: 'Soviet Central Asian Union Republics',
          description:
            'Under the 1924–1936 delimitation, Eastern Pamir (Murghab) and Karategin (Jirgatal) entered the Tajik SSR, lowland Fergana entered the Uzbek SSR, and Almaty–Taraz entered the Kazakh SSR.',
          modernLocation: 'Kazakhstan, Uzbekistan, Tajikistan',
          modernCountries: ['Kazakhstan', 'Uzbekistan', 'Tajikistan'],
          modernProvinces: [
            'Jambyl – Almaty (Kazakhstan)',
            'Andijan – Namangan – Fergana (Uzbekistan)',
            'Sughd – Jirgatal – Murghab (Tajikistan)',
          ],
          historicalImportance:
            'Inter-republic economic, water-energy (Toktogul Reservoir), and transport networks were constructed in this era.',
          sources: [
            'V. M. Ploskikh, Z. K. Kurmanov — studies on national-territorial delimitation',
          ],
        },
        'zone-neighbor-kizilsu-prc': {
          name: 'PRC: Xinjiang – Kizilsu Kyrgyz Autonomous Prefecture (established 1954)',
          shortMapLabel: 'China (Kizilsu Kyrgyz AP)',
          label: 'Neighboring state / region',
          controllingPolity:
            'People’s Republic of China (Xinjiang Uyghur Autonomous Region)',
          description:
            'On 14 July 1954, the Kizilsu Kyrgyz Autonomous Prefecture (capital Artux) was formed in Xinjiang for ethnic Kyrgyz, bordering the Kyrgyz SSR along the Sino-Soviet frontier.',
          modernLocation: 'Western China (Kizilsu Kyrgyz AP, Xinjiang)',
          modernCountries: ['China'],
          modernProvinces: ['Kizilsu Kyrgyz Autonomous Prefecture (Xinjiang)'],
          historicalImportance:
            'Kindred neighboring region where Jusup Mamay’s tradition of the "Manas" epic flourished.',
          sources: ['Heritage of Jusup Mamay', 'History of the Sino-Soviet border'],
        },
      },
      markers: {
        'm-frunze-capital': {
          name: 'Frunze City (Capital, 1926–1991)',
          modernEquivalent: 'Bishkek City (Kyrgyzstan)',
          periodNote: '1926–1991',
          description:
            'Capital of the Kyrgyz ASSR and Kyrgyz SSR — center of science, theater, universities, and industry.',
        },
        'm-ata-beyit-sov': {
          name: 'Chon-Tash – "Ata-Beyit" Memorial',
          modernEquivalent: 'Alamudun District, Chuy Region (Kyrgyzstan)',
          periodNote: '1937–1938 purge victims',
          description:
            'Historic memorial honoring repressed founders of modern Kyrgyz statehood — Ju. Abdrakhmanov, K. Tynystanov, T. Aitmatov, and others.',
        },
        'm-toktogul-ges': {
          name: 'Toktogul Hydroelectric Plant (Naryn Cascade)',
          modernEquivalent: 'Kara-Kul, Jalal-Abad Region (Kyrgyzstan)',
          periodNote: '1962–1978',
          description:
            'Largest hydroelectric power station in Central Asia’s water-energy grid.',
        },
        'm-osh-soviet': {
          name: 'Osh City (Southern Industrial Center)',
          modernEquivalent: 'Osh City (Kyrgyzstan)',
          periodNote: '1924–1991',
          description:
            'Silk textile center, starting point of the Great Pamir Highway (Osh–Khorog), and capital of southern Kyrgyzstan.',
        },
        'm-rybachye': {
          name: 'Rybachye / Przhevalsk Port Towns',
          modernEquivalent: 'Balykchy / Karakol, Issyk-Kul Region (Kyrgyzstan)',
          periodNote: '1920–1991',
          description:
            'Issyk-Kul transport hub and eastern rail-and-lake terminus in the USSR.',
        },
      },
      routes: {
        'r-sov-pamir-highway': {
          name: 'Frunze – Naryn – Osh – Khorog Industrial-Transport Artery',
          periodNote: '1930s–1980s',
          description:
            'Soviet-era mountain highway linking northern and southern Kyrgyzstan, the Naryn hydro cascade, and the Pamirs across Chon-Alay.',
          relatedPolity: 'Kyrgyz SSR',
          sourceNote:
            'National Encyclopedia of KR, 1931–1965 road construction archive',
        },
      },
      thenAndNow: {
        'tn-sov-1': {
          historicalName: 'Kyrgyz SSR (Capital Frunze)',
          modernName: 'Kyrgyz Republic (Capital Bishkek)',
          changeSummary:
            'Republican borders laid out in 1924–1936 became the foundation of independent Kyrgyzstan in 1991.',
        },
        'tn-sov-2': {
          historicalName: 'Pamir (Murghab) and Karategin (Jirgatal)',
          modernName: 'Gorno-Badakhshan and Lakhsh District in Tajikistan',
          changeSummary:
            'Kyrgyz-populated highland areas placed inside the neighboring Tajik republic during the 1924 delimitation.',
        },
        'tn-sov-3': {
          historicalName: 'Kizilsu Kyrgyz Autonomous Prefecture (est. 1954)',
          modernName: 'Xinjiang Uyghur Autonomous Region (China)',
          changeSummary:
            'Southeastern neighbor of the Kyrgyz SSR where Kyrgyz language and culture remain preserved.',
        },
      },
      modernCountries: {
        Кыргызстан: {
          countryName: 'Kyrgyzstan',
          modernRegions: ['All 7 regions plus Bishkek and Osh cities'],
          relationshipType: 'Direct successor of the Kyrgyz SSR',
          explanation:
            'United in 1924 as the Kara-Kyrgyz AO and elevated in 1936 to the Kyrgyz SSR, it became an independent state in 1991.',
        },
        Казакстан: {
          countryName: 'Kazakhstan',
          modernRegions: ['Almaty (Kegen/Narynkol)', 'Jambyl (Merke/Korday)'],
          relationshipType: 'Northern Union-republic neighbor (Kazakh SSR)',
          explanation:
            'Bordered the Kazakh SSR along the northern Chuy and Talas valleys; in 1924 the Kara-Kyrgyz AO was organized within the RSFSR separately from the Kazak ASSR.',
        },
        Өзбекстан: {
          countryName: 'Uzbekistan',
          modernRegions: ['Andijan – Namangan – Fergana (Fergana Valley)'],
          relationshipType: 'Western Union-republic neighbor (Uzbek SSR)',
          explanation:
            'During the 1924–1927 delimitation, Fergana Valley foothills were partitioned between the Uzbek SSR and Kyrgyz ASSR.',
        },
        Тажикстан: {
          countryName: 'Tajikistan',
          modernRegions: ['Sughd – Jirgatal – Murghab'],
          relationshipType: 'Southwestern neighbor (Tajik SSR)',
          explanation:
            'Jirgatal and the Eastern Pamirs remained within the Tajik republic after 1924.',
        },
        Кытай: {
          countryName: 'China',
          modernRegions: ['Kizilsu Kyrgyz Autonomous Prefecture (Xinjiang)'],
          relationshipType: 'Eastern international border (USSR – PRC)',
          explanation:
            'The eastern border of the Kyrgyz SSR formed part of the USSR’s international boundary with China.',
        },
      },
      cardinalDirections: {
        Түндүк: {
          title: 'Northern Direction (Kazakh SSR – Chuy, Talas, Kemin Borders)',
          explanation:
            'Boundary commissions in 1924–1925 assigned the mountainous parts of Pishpek and Aulie-Ata uyezds to the Kyrgyz autonomy, separating its northern border from the Kazakh SSR.',
        },
        Түштүк: {
          title: 'Southern Direction (Tajik SSR – Pamirs – China)',
          explanation:
            'The Chon-Alay and Alay ranges bordered the Tajik SSR (Karategin, Pamirs); in the 1930s the Osh–Khorog Great Pamir Highway was built.',
        },
        Чыгыш: {
          title: 'Eastern Direction (People’s Republic of China – Kizilsu)',
          explanation:
            'Along the Tian Shan and Kakshaal ranges ran the international border between the USSR and China.',
        },
        Батыш: {
          title: 'Western Direction (Uzbek SSR – Fergana Valley)',
          explanation:
            'Western edges of the Osh, Jalal-Abad, and Batken valleys bordered the Uzbek SSR, creating enclaves such as Sokh, Vorukh, and Shahimardan.',
        },
      },
    },
  },
};
