import type { Language } from '../homepageData';
import type { HistoricalPlaceDetail } from '../placesData';

export interface PlaceTranslationOverlay {
  name: string;
  location: string;
  period: string;
  dimensionsOrElevation: string;
  unescoInfo?: string;
  shortDescription: string;
  background: string[];
  significance: string[];
  facts: string[];
  galleryCaptions: Record<string, string>;
  coordinates: {
    nearestCity: string;
    distanceNote: string;
  };
  tour360: {
    title: string;
    statusNote: string;
    scenes?: Record<string, { title: string; description: string }>;
  };
}

export const PLACES_TRANSLATIONS: Record<string, Record<'RU' | 'EN', PlaceTranslationOverlay>> = {
  burana: {
    RU: {
      name: 'Башня Бурана',
      location: 'Чуйская область, Чуйский район (12 км к юго-западу от г. Токмок)',
      period: 'X–XI века (эпоха Караханидов)',
      dimensionsOrElevation: 'Нынешняя высота ~24,6 м (первоначальная высота ~45 м)',
      unescoInfo: 'Включена в Список Всемирного наследия ЮНЕСКО (2014 г.)',
      shortDescription:
        'Уникальный минарет из обожжённого кирпича эпохи Караханидов, расположенный на месте древнего города Баласагун.',
      background: [
        'Башня Бурана — один из древнейших памятников мусульманского зодчества в Центральной Азии. Она была возведена в X–XI веках в центре древнего Баласагуна (Куз-Ордо) — одной из столиц расцветавшего Караханидского каганата.',
        'В исторических хрониках Баласагун описывается как крупный центр торговли, науки и культуры на Великом Шёлковом пути. Именно в этом городе родился великий мыслитель Юсуф Баласагуни, создавший поэму «Кутадгу билиг» («Благодатное знание»).',
        'В результате сильного землетрясения в XV веке верхняя часть минарета обрушилась, сохранилась нынешняя высота 24,6 метра. В 1970-е годы памятник был бережно отреставрирован архитекторами и археологами.',
      ],
      significance: [
        'Башня Бурана свидетельствует о высоком уровне средневековой городской культуры, искусства кирпичной кладки и строительной инженерии на земле Кыргызстана.',
        'На территории комплекса действует музей под открытым небом, где собраны древнетюркские каменные изваяния (балбалы), петроглифы и каменные жернова. В 2014 году объект был включён в Список Всемирного наследия ЮНЕСКО в составе коридора «Шёлковый путь: сеть маршрутов Чанъань — Тянь-Шань».',
      ],
      facts: [
        'Первоначально высота минарета составляла около 45 метров, и он служил заметным ориентиром для торговых караванов издалека.',
        'Внутри башни сохранилась узкая винтовая лестница, ведущая на верхнюю смотровую площадку.',
        'Наружные стены украшены рельефными поясами геометрического орнамента из фигурного обожжённого кирпича.',
        'Вокруг городища обнаружены сотни тюркских каменных балбалов VI–X веков и руины древней крепости.',
      ],
      galleryCaptions: {
        'burana-1': 'Башня Бурана на фоне панорамы Кыргызского Ала-Тоо',
        'burana-2': 'Древнетюркские каменные балбалы на территории комплекса',
        'burana-3': 'Кирпичный орнамент башни Бурана и традиционная юрта',
        'burana-4': 'Здание историко-археологического музея Бурана',
      },
      coordinates: {
        nearestCity: 'Город Токмок (12 км)',
        distanceNote: 'Около 80 км к востоку от Бишкека',
      },
      tour360: {
        title: 'Башня Бурана — 360° виртуальная панорама',
        statusNote:
          '360° панорама скоро будет добавлена. Интерактивный тур заработает сразу после загрузки подлинной эквидистантной 360° панорамы башни Бурана.',
        scenes: {
          entrance: {
            title: 'Ворота Баласагуна',
            description: 'Вход на территорию древнего городища Баласагун и крепостные валы.',
          },
          exterior: {
            title: 'Окрестности и балбалы',
            description: 'Территория вокруг башни и собрание древнетюркских каменных изваяний.',
          },
          tower: {
            title: 'Верхний ярус минарета',
            description: 'Кирпичная кладка эпохи Караханидов и декоративные орнаментальные пояса.',
          },
          archaeology: {
            title: 'Музей и зона раскопок',
            description: 'Музей под открытым небом и место экспозиции археологических находок.',
          },
        },
      },
    },
    EN: {
      name: 'Burana Tower',
      location: 'Chuy Region, Chuy District (12 km southwest of Tokmok)',
      period: '10th–11th Centuries (Karakhanid Era)',
      dimensionsOrElevation: 'Current height ~24.6 m (original height ~45 m)',
      unescoInfo: 'Inscribed on the UNESCO World Heritage List (2014)',
      shortDescription:
        'A landmark baked-brick minaret from the Karakhanid era standing on the site of the ancient Silk Road city of Balasagun.',
      background: [
        'Burana Tower is one of the oldest surviving Islamic architectural monuments in Central Asia. It was built in the 10th–11th centuries in the heart of Balasagun (Kuz-Ordo), a major capital of the Karakhanid Khaganate.',
        'Historical chronicles describe Balasagun as a thriving center of Silk Road commerce, scholarship, and culture. It was the birthplace of the great thinker Yusuf Balasaguni, author of the Kutadgu Bilig.',
        'A severe earthquake in the 15th century toppled the upper section of the tower, leaving its current height of 24.6 meters. In the 1970s, architects and archaeologists carefully restored the structure.',
      ],
      significance: [
        'Burana Tower demonstrates the remarkable achievements of medieval urban culture, decorative brickwork, and monumental engineering in Kyrgyzstan.',
        'The surrounding archaeological park features an open-air museum of ancient Turkic stone balbals, petroglyphs, and millstones. In 2014, it became a UNESCO World Heritage Site as part of the Silk Roads: Chang’an–Tianshan Corridor.',
      ],
      facts: [
        'Originally standing roughly 45 meters tall, the minaret also served as a visible beacon guiding Silk Road caravans from afar.',
        'A narrow spiral staircase survives inside the tower, leading up to the top viewing platform.',
        'Its exterior facade is wrapped in intricate horizontal bands of geometric baked-brick patterns.',
        'Hundreds of 6th–10th century Turkic stone balbals and ancient citadel ruins have been uncovered around the site.',
      ],
      galleryCaptions: {
        'burana-1': 'Burana Tower framed by the Kyrgyz Ala-Too mountains',
        'burana-2': 'Ancient Turkic stone balbals in the open-air sanctuary',
        'burana-3': 'Geometric brickwork of Burana Tower beside a traditional yurt',
        'burana-4': 'Burana Historical and Archaeological Museum building',
      },
      coordinates: {
        nearestCity: 'Tokmok City (12 km)',
        distanceNote: 'Approximately 80 km east of Bishkek',
      },
      tour360: {
        title: 'Burana Tower — 360° Virtual Panorama',
        statusNote:
          '360° panorama coming soon. The full interactive tour will activate once an authentic equirectangular 360° photograph of Burana Tower is loaded.',
        scenes: {
          entrance: {
            title: 'Gates of Balasagun',
            description: 'Entrance to the ancient Balasagun citadel and archaeological mounds.',
          },
          exterior: {
            title: 'Grounds & Balbal Field',
            description: 'Surrounding parklands and the collection of ancient Turkic stone statues.',
          },
          tower: {
            title: 'Upper Minaret Shaft',
            description: 'Karakhanid-period baked brickwork and geometric decorative bands.',
          },
          archaeology: {
            title: 'Museum & Excavation Area',
            description: 'Open-air archaeological museum and display of excavated artifacts.',
          },
        },
      },
    },
  },
  'tash-rabat': {
    RU: {
      name: 'Таш-Рабат',
      location: 'Нарынская область, Ат-Башинский район (ущелье Кара-Коюн)',
      period: 'XV век (в ряде исследований фундамент датируется X–XII вв.)',
      dimensionsOrElevation: 'Высота ~3200 м над уровнем моря · каменное здание с 31 помещением',
      shortDescription:
        'Средневековый каменный караван-сарай в сердце Тянь-Шаня — важнейший горный узел Великого Шёлкового пути.',
      background: [
        'Таш-Рабат — наиболее хорошо сохранившийся средневековый каменный караван-сарай Центральной Азии, возведённый на высоте более 3200 метров в ущелье Кара-Коюн Ат-Башинского района Нарынской области.',
        'Согласно историческим данным, в XV веке в эпоху Могулистана он служил укреплённым пристанищем для торговых караванов, послов и путников на высокогорном участке Великого Шёлкового пути между Кашгаром, Ферганской и Чуйской долинами, защищая их от снежных бурь и набегов.',
        'Часть археологов выдвигала гипотезу о том, что первоначальные постройки X–XII веков могли быть монастырём или сторожевым укреплением, однако современный архитектурный облик признан классическим горным караван-сараем.',
      ],
      significance: [
        'Таш-Рабат представляет собой непревзойдённый образец высокогорного каменного зодчества Средней Азии. Мощные стены сложены из плоского горного сланца на глиняном растворе.',
        'Памятник взят под государственную историческую охрану как живое свидетельство международных торговых и культурных связей, проходивших через земли Кыргызстана.',
      ],
      facts: [
        'Внутри комплекса расположены большой центральный купольный зал, 31 смежное помещение, длинные коридоры и кладовые-спальни.',
        'Толщина каменных стен достигает 1,5 метров, надёжно защищая путников от суровых горных морозов.',
        'С северо-западной стороны находится укреплённый арочный портал (пештак) с двумя угловыми башнеобразными опорами.',
        'Естественный свет проникал через отверстия в сводах и центральном куполе, а вода поступала из горного родника выше по склону.',
      ],
      galleryCaptions: {
        'tash-rabat-1': 'Каменный караван-сарай Таш-Рабат в горной долине Ат-Башы',
        'tash-rabat-2': 'Арочный входной пештак и массивные каменные стены комплекса',
        'tash-rabat-3': 'Высокогорный природный ландшафт ущелья Кара-Коюн',
      },
      coordinates: {
        nearestCity: 'Село Ат-Башы (~60 км)',
        distanceNote: 'Около 110 км к юго-западу от города Нарын',
      },
      tour360: {
        title: 'Таш-Рабат — 360° виртуальная панорама',
        statusNote:
          '360° панорама скоро будет добавлена. Виртуальный тур станет доступен после загрузки подлинных 360° панорам внутренних залов и горной долины Таш-Рабата.',
      },
    },
    EN: {
      name: 'Tash Rabat',
      location: 'Naryn Region, At-Bashy District (Kara-Koyun Gorge)',
      period: '15th Century (earlier 10th–12th century foundations noted by some scholars)',
      dimensionsOrElevation: 'Elevation ~3,200 m above sea level · 31-room stone structure',
      shortDescription:
        'A medieval stone caravanserai high in the Tian Shan mountains serving as a vital shelter on the Great Silk Road.',
      background: [
        'Tash Rabat is the best-preserved medieval stone caravanserai in Central Asia, built at an altitude exceeding 3,200 meters in the Kara-Koyun Gorge of Naryn Region.',
        'Historical records indicate it was built or rebuilt in the 15th century during the Moghulistan era to shelter merchants, envoys, and travelers crossing the harsh mountain passes of the Silk Road linking Kashgar with the Fergana and Chuy valleys.',
        'Some archaeologists have explored whether its earliest foundations in the 10th–12th centuries served as a religious sanctuary or watchtower, though its standing form is recognized as a classic highland caravanserai.',
      ],
      significance: [
        'Tash Rabat is an extraordinary achievement of high-altitude stone masonry, built from flat mountain slate bound with clay mortar to withstand extreme alpine weather.',
        'Protected as a national heritage monument, it stands as tangible proof of international trade and cross-cultural exchange across the Kyrgyz highlands.',
      ],
      facts: [
        'Inside lies a grand central domed hall surrounded by 31 interconnected chambers, corridors, and vaulted storage rooms.',
        'The outer stone walls reach up to 1.5 meters in thickness, insulating travelers from freezing mountain winds.',
        'Its northwestern facade features a fortified arched portal (pishtak) flanked by two rounded corner buttresses.',
        'Daylight enters through small apertures in the domes, while water was channeled from an upper mountain spring.',
      ],
      galleryCaptions: {
        'tash-rabat-1': 'Tash Rabat stone caravanserai in the At-Bashy mountain valley',
        'tash-rabat-2': 'Arched entrance portal and massive stone walls of the caravanserai',
        'tash-rabat-3': 'High-altitude alpine scenery of the Kara-Koyun Gorge',
      },
      coordinates: {
        nearestCity: 'At-Bashy Village (~60 km)',
        distanceNote: 'Approximately 110 km southwest of Naryn city',
      },
      tour360: {
        title: 'Tash Rabat — 360° Virtual Panorama',
        statusNote:
          '360° panorama coming soon. The interactive virtual tour will open once verified equirectangular 360° imagery of Tash Rabat is uploaded.',
      },
    },
  },
  uzgen: {
    RU: {
      name: 'Узгенский исторический комплекс',
      location: 'Ошская область, город Узген',
      period: 'XI–XII века (эпоха Караханидов)',
      dimensionsOrElevation: 'Высота минарета ~27,5 м · 1 минарет и 3 мавзолея',
      shortDescription:
        'Архитектурный ансамбль эпохи Караханидов, включающий древний минарет и три мавзолея с резным терракотовым декором.',
      background: [
        'Узгенский историко-архитектурный комплекс был построен в XI–XII веках в Узгене — одном из важнейших политических и экономических центров государства Караханидов, связывавшем его западную и восточную части.',
        'Ансамбль представляет собой единую композицию из минарета XI века и трёх примыкающих друг к другу мавзолеев: Среднего (XI в.), Северного (1152 г.) и Южного (1186 г.).',
        'Фасад каждого мавзолея отражает эволюцию зодчества того времени и выделяется утончённой резной терракотой, а также эпиграфическими надписями почерками куфи и насх.',
      ],
      significance: [
        'Узгенский комплекс занимает особое место в истории мировой архитектуры как наиболее целостный сохранившийся ансамбль монументального зодчества Караханидов в Центральной Азии.',
        'Искуснейшие терракотовые орнаменты порталов демонстрируют вершину ремесленного и строительного искусства Ферганской долины.',
      ],
      facts: [
        'Первоначальная высота Узгенского минарета достигала ~44 метров; после землетрясений сохранилась часть высотой 27,5 метра.',
        'Три мавзолея комплекса выстроены в единую линию, образуя целостный фасадный ансамбль.',
        'Исторические надписи на порталах точно фиксируют даты возведения Северного мавзолея — 1152 год и Южного — 1186 год.',
        'В эпоху Караханидов Узген был крупной столицей с собственным монетным двором.',
      ],
      galleryCaptions: {
        'uzgen-1': 'Узгенский минарет XI века из обожжённого кирпича',
        'uzgen-2': 'Фасад Караханидских мавзолеев с резным терракотовым орнаментом',
        'uzgen-3': 'Резной кирпич и эпиграфические надписи на стенах мавзолеев',
        'uzgen-4': 'Внутреннее архитектурное пространство Узгенских мавзолеев',
      },
      coordinates: {
        nearestCity: 'Город Узген (центр)',
        distanceNote: 'Около 54 км к северо-востоку от города Ош',
      },
      tour360: {
        title: 'Узгенский комплекс — 360° виртуальная панорама',
        statusNote:
          '360° панорама скоро будет добавлена. После загрузки подлинной 360° панорамы минарета и мавзолеев Узгена здесь откроется виртуальный обзор.',
      },
    },
    EN: {
      name: 'Uzgen Historical Complex',
      location: 'Osh Region, Uzgen City',
      period: '11th–12th Centuries (Karakhanid Era)',
      dimensionsOrElevation: 'Minaret height ~27.5 m · 1 minaret and 3 mausoleums',
      shortDescription:
        'A renowned Karakhanid architectural ensemble uniting an 11th-century minaret with three richly carved terracotta mausoleums.',
      background: [
        'The Uzgen Historical and Architectural Complex was erected in the 11th–12th centuries in Uzgen, a vital political and commercial capital connecting the western and eastern realms of the Karakhanid state.',
        'The ensemble brings together an 11th-century baked-brick minaret and three adjoining mausoleums built in succession: the Middle Mausoleum (11th c.), the Northern Mausoleum (1152), and the Southern Mausoleum (1186).',
        'Each mausoleum facade showcases the refinement of medieval brickwork, sculpted terracotta plaques, and calligraphic Kufic and Naskh inscriptions.',
      ],
      significance: [
        'The Uzgen complex holds a distinguished place in architectural history as one of the finest surviving ensembles of Karakhanid monumental architecture in Central Asia.',
        'The carved terracotta reliefs on its portals represent the pinnacle of medieval craftsmanship and decorative art in the Fergana Valley.',
      ],
      facts: [
        'The Uzgen minaret originally stood ~44 meters tall; following historic earthquakes, 27.5 meters of its structure remain.',
        'All three mausoleums are aligned side by side in a single unbroken architectural facade.',
        'Portal inscriptions precisely date the Northern Mausoleum to 1152 and the Southern Mausoleum to 1186.',
        'During the Karakhanid era, Uzgen served as an imperial capital operating its own coin mint.',
      ],
      galleryCaptions: {
        'uzgen-1': '11th-century baked-brick Uzgen Minaret',
        'uzgen-2': 'Carved terracotta facade of the Karakhanid mausoleums',
        'uzgen-3': 'Detailed brickwork and calligraphic inscriptions on mausoleum walls',
        'uzgen-4': 'Interior vaulting and architectural details of the Uzgen mausoleums',
      },
      coordinates: {
        nearestCity: 'Uzgen City (Center)',
        distanceNote: 'Approximately 54 km northeast of Osh city',
      },
      tour360: {
        title: 'Uzgen Historical Complex — 360° Virtual Panorama',
        statusNote:
          '360° panorama coming soon. Virtual navigation will launch once authentic 360° equirectangular photography of Uzgen is added.',
      },
    },
  },
  'sulayman-too': {
    RU: {
      name: 'Сулайман-Тоо',
      location: 'Ошская область, центральная часть города Ош',
      period: 'С древнейших времён по XVI–XIX века',
      dimensionsOrElevation: 'Высота более 1110 м над уровнем моря · состоит из 5 вершин',
      unescoInfo: 'Включена в Список Всемирного наследия ЮНЕСКО (2009 г.)',
      shortDescription:
        'Священная пятиглавая гора в самом центре Оша — первый объект Кыргызстана, включённый в Список Всемирного наследия ЮНЕСКО.',
      background: [
        'Сулайман-Тоо — священная известняковая пятиглавая гора в сердце города Ош, являвшаяся древним центром поклонения и культуры ещё с эпохи бронзы.',
        'Расположенная у восточных ворот Ферганской долины, гора служила природным ориентиром и маяком для караванов, шедших по Великому Шёлковому пути.',
        'В XVI веке Захир ад-Дин Мухаммад Бабур возвёл на вершине горы небольшую келью-молельню («Дом Бабура»), упомянутую в его исторических записках «Бабур-наме».',
      ],
      significance: [
        'В 2009 году Сулайман-Тоо стала первым объектом Кыргызской Республики, включённым в Список Всемирного наследия ЮНЕСКО.',
        'Более ста мест с наскальными петроглифами, древние пещеры и историко-этнографический музей внутри горы хранят непрерывную историю протяжённостью в несколько тысячелетий.',
      ],
      facts: [
        'У горы пять основных вершин: Буура-Тоо, Шор-Тоо, Катта-Таш, Рушан-Тоо и Ээр-Таш.',
        'На скальных выходах высечены сотни петроглифов эпохи бронзы и раннего железа (горные козлы, всадники, солярные знаки).',
        'Внутри естественной карстовой пещеры в теле горы размещён уникальный историко-археологический музей.',
        'Близ вершины восстановлена мечеть Тахти-Сулайман («Дом Бабура»), восходящая к XVI веку.',
      ],
      galleryCaptions: {
        'sulayman-1': 'Пять вершин священной горы Сулайман-Тоо над городом Ош',
        'sulayman-2': 'Скалы на вершине Сулайман-Тоо и смотровая площадка',
        'sulayman-3': 'Исторический пещерный комплекс на склоне Сулайман-Тоо',
        'sulayman-4': 'Национальный историко-археологический музейный комплекс «Сулайман-Тоо»',
      },
      coordinates: {
        nearestCity: 'Город Ош (центр)',
        distanceNote: 'Расположена в самом центре города Ош',
      },
      tour360: {
        title: 'Сулайман-Тоо — 360° виртуальная панорама',
        statusNote:
          '360° панорама скоро будет добавлена. После загрузки подлинной 360° панорамы с вершины Сулайман-Тоо станет доступен интерактивный тур.',
      },
    },
    EN: {
      name: 'Sulaiman-Too Sacred Mountain',
      location: 'Osh Region, Central Osh City',
      period: 'Bronze Age through 16th–19th Centuries',
      dimensionsOrElevation: 'Elevation over 1,110 m above sea level · 5 distinct peaks',
      unescoInfo: 'Inscribed on the UNESCO World Heritage List (2009)',
      shortDescription:
        'The five-peaked sacred limestone mountain rising above Osh — Kyrgyzstan’s first UNESCO World Heritage Site.',
      background: [
        'Sulaiman-Too is a dramatic five-peaked limestone massif in the heart of Osh that has served as a revered sanctuary and cultural landmark since the Bronze Age.',
        'Standing at the eastern gateway of the Fergana Valley, the mountain formed a natural beacon visible for miles to caravans traveling along the Silk Road.',
        'In the 16th century, Zahir al-Din Muhammad Babur constructed a small stone prayer chamber (“House of Babur”) near the summit, recorded in his famous memoir Baburnama.',
      ],
      significance: [
        'In 2009, Sulaiman-Too became the very first site in the Kyrgyz Republic to be inscribed on the UNESCO World Heritage List.',
        'Over a hundred rock-art panels with petroglyphs, ancient shrines, and a museum carved inside a natural cave preserve thousands of years of continuous human history.',
      ],
      facts: [
        'The massif has five principal peaks: Buura-Too, Shor-Too, Katta-Tash, Rushan-Too, and Eer-Tash.',
        'Hundreds of Bronze and Early Iron Age petroglyphs—depicting ibex, horsemen, and solar emblems—are carved into its stone surfaces.',
        'A remarkable two-level historical and archaeological museum is housed inside a natural karst cave within the mountain.',
        'Near the summit stands the restored Takht-i-Sulaiman mosque (“House of Babur”), tracing its origins to the 16th century.',
      ],
      galleryCaptions: {
        'sulayman-1': 'Five peaks of sacred Sulaiman-Too rising over Osh city',
        'sulayman-2': 'Summit cliffs and panoramic overlook of Sulaiman-Too',
        'sulayman-3': 'Historic cave shrine inside Sulaiman-Too Mountain',
        'sulayman-4': 'Sulaiman-Too National Historical and Archaeological Museum Complex',
      },
      coordinates: {
        nearestCity: 'Osh City (Center)',
        distanceNote: 'Located directly in the center of Osh city',
      },
      tour360: {
        title: 'Sulaiman-Too — 360° Virtual Panorama',
        statusNote:
          '360° panorama coming soon. The interactive summit panorama will launch once an authentic 360° equirectangular photograph is added.',
      },
    },
  },
  'shah-fazil': {
    RU: {
      name: 'Мавзолей Шах-Фазил',
      location: 'Джалал-Абадская область, Ала-Букинский район, село Сафед-Булан',
      period: 'XI век (эпоха Караханидов)',
      dimensionsOrElevation: 'Высота мавзолея ~15,5 м · квадратное основание',
      shortDescription:
        'Караханидский мавзолей XI века в мемориальном комплексе «Сафед-Булан», прославленный уникальной резьбой по ганчу.',
      background: [
        'Мавзолей Шах-Фазил — главный архитектурный памятник историко-мемориального комплекса «Сафед-Булан» в Ала-Букинском районе Джалал-Абадской области.',
        'Возведённый в XI веке в эпоху Караханидов, он выделяется своеобразной архитектурой: на массивном квадратном основании возвышается высокий конусообразный купол-шатёр.',
        'Внутренние стены мавзолея сплошь покрыты тончайшей резьбой по белому ганчу (гипсу) со сложными геометрическими, растительными узорами и куфическими надписями.',
      ],
      significance: [
        'Мавзолей Шах-Фазил — один из редчайших сохранившихся образцов караханидского монументального зодчества и декоративного искусства в Ферганской долине.',
        'Памятник имеет неоценимое значение для изучения распространения исламской культуры и синтеза местных строительных традиций в Средней Азии.',
      ],
      facts: [
        'Резной ганчевый декор интерьера сохранился на протяжении 800–900 лет до наших дней.',
        'Вместе с комплексом «Сафед-Булан» памятник имеет статус историко-культурного заповедника национального значения.',
        'Куфические надписи в интерьере содержат исторические сведения о правителях эпохи Караханидов.',
        'Конический шатёр из обожжённого кирпича искусно рассчитан на устойчивость к горным ветрам и осадкам.',
      ],
      galleryCaptions: {
        'shah-fazil-1': 'Мавзолей Шах-Фазил в долине Сафед-Булан (архивное фото)',
        'shah-fazil-2': 'Фасад Караханидского мавзолея Шах-Фазил XI века (архивное фото)',
        'shah-fazil-3': 'Долина комплекса Сафед-Булан у предгорий Чаткальского хребта',
      },
      coordinates: {
        nearestCity: 'Село Ала-Бука (~28 км)',
        distanceNote: 'К северо-западу от города Джалал-Абад',
      },
      tour360: {
        title: 'Мавзолей Шах-Фазил — 360° виртуальная панорама',
        statusNote:
          '360° панорама скоро будет добавлена. После загрузки подлинных 360° панорам резного ганчевого интерьера и долины откроется виртуальный тур.',
      },
    },
    EN: {
      name: 'Shah-Fazil Mausoleum',
      location: 'Jalal-Abad Region, Ala-Buka District, Safed-Bulan Village',
      period: '11th Century (Karakhanid Era)',
      dimensionsOrElevation: 'Height ~15.5 m · square base structure',
      shortDescription:
        'An 11th-century Karakhanid mausoleum inside the Safed-Bulan memorial complex renowned for its carved ganch stucco interior.',
      background: [
        'The Shah-Fazil Mausoleum is the centerpiece of the Safed-Bulan historical and memorial complex in the Ala-Buka District of Jalal-Abad Region.',
        'Built in the 11th century during the Karakhanid period, the monument is distinguished by a tall conical brick roof rising atop a massive square masonry base.',
        'Inside, the chamber walls are covered from floor to dome in exquisite white ganch (gypsum plaster) reliefs featuring geometric motifs, floral patterns, and Kufic calligraphy.',
      ],
      significance: [
        'Shah-Fazil is one of the rarest surviving monuments of Karakhanid decorative interior art and architecture in the Fergana region.',
        'It holds immense scholarly value for understanding the spread of Islamic architecture and regional building traditions in Central Asia.',
      ],
      facts: [
        'Its finely carved ganch interior reliefs have survived for 800 to 900 years into the modern era.',
        'Together with surrounding shrines, the Safed-Bulan complex holds status as a national historical and cultural reserve.',
        'Kufic inscriptions along the interior frieze preserve historical references to Karakhanid-era rulers.',
        'Its conical baked-brick roof was engineered to withstand mountain winds and heavy precipitation.',
      ],
      galleryCaptions: {
        'shah-fazil-1': 'Shah-Fazil Mausoleum in the Safed-Bulan valley (archival photo)',
        'shah-fazil-2': '11th-century facade of the Karakhanid Shah-Fazil Mausoleum (archival photo)',
        'shah-fazil-3': 'Valley of the Safed-Bulan complex at the foothills of the Chatkal Range',
      },
      coordinates: {
        nearestCity: 'Ala-Buka Village (~28 km)',
        distanceNote: 'Located northwest of Jalal-Abad city',
      },
      tour360: {
        title: 'Shah-Fazil Mausoleum — 360° Virtual Panorama',
        statusNote:
          '360° panorama coming soon. The interactive tour will open once authentic 360° panoramic photography of Shah-Fazil is uploaded.',
      },
    },
  },
  'manas-ordo': {
    RU: {
      name: 'Манас Ордо',
      location: 'Таласская область, Таласский район, с. Таш-Арык (~15 км к востоку от г. Талас)',
      period: 'Гумбез относится к XIV веку (около 1334 г.)',
      dimensionsOrElevation: 'Территория комплекса ~225 га · высота гумбеза ~11 м',
      shortDescription:
        'Национальный историко-культурный комплекс, посвящённый великому эпосу «Манас», и знаменитый Гумбез Манаса XIV века.',
      background: [
        'Кыргызский национальный комплекс «Манас Ордо» расположен в Таласской долине у устья ущелья Кен-Кол. Его сердцем является архитектурный шедевр XIV века — Гумбез Манаса.',
        'Хотя куфические и насх надписи на портале мавзолея указывают на его постройку около 1334 года в честь знатной представительницы Чагатайского улуса Канизек-хатун, в народной памяти он издревле почитается как мавзолей эпического богатыря Манаса.',
        'Сегодня на территории «Манас Ордо» расположены музей эпоса «Манас», площадка древних каменных балбалов, холм Кароол-Чоку и этнографический городок.',
      ],
      significance: [
        '«Манас Ордо» является одним из главных символов духовного единства, эпического наследия и исторической памяти кыргызского народа.',
        'Гумбез Манаса — редчайший сохранившийся в Центральной Азии образец портально-шатрового мавзолея XIV века с гранёным куполом.',
      ],
      facts: [
        'Портал (пештак) гумбеза выложен из почти 30 разновидностей терракотовых плит с геометрическими и растительными узорами.',
        'Конический шатёр кровли состоит из 16 граней и сложен из прочного обожжённого кирпича.',
        'С соседнего обзорного холма Кароол-Чоку открывается широкая панорама Таласской долины.',
        'В 1995 году к 1000-летию эпоса «Манас» комплекс был расширен, а экспозиция музея обновлена.',
      ],
      galleryCaptions: {
        'manas-1': 'Гумбез Манаса XIV века в комплексе «Манас Ордо»',
        'manas-2': 'Панорама национального историко-культурного комплекса «Манас Ордо» в Таласе',
        'manas-3': 'Историко-архивная фотография Гумбеза Манаса',
      },
      coordinates: {
        nearestCity: 'Город Талас (~15 км)',
        distanceNote: 'Расположен в восточной части Таласской долины',
      },
      tour360: {
        title: 'Манас Ордо — 360° виртуальная панорама',
        statusNote:
          '360° панорама скоро будет добавлена. После загрузки подлинных 360° панорам Гумбеза Манаса и Таласской долины здесь откроется виртуальный тур.',
      },
    },
    EN: {
      name: 'Manas Ordo',
      location: 'Talas Region, Talas District, Tash-Aryk Village (~15 km east of Talas)',
      period: 'Kumbez dates to the 14th Century (c. 1334)',
      dimensionsOrElevation: 'Complex area ~225 ha · Kumbez height ~11 m',
      shortDescription:
        'National historical and cultural complex dedicated to the Epic of Manas, centered around the 14th-century Kumbez of Manas.',
      background: [
        'The Manas Ordo National Complex lies in the Talas Valley near the mouth of Ken-Kol Gorge. Its architectural centerpiece is the 14th-century Kumbez of Manas.',
        'While Kufic and Naskh inscriptions on the mausoleum portal record its construction around 1334 for Kanizek-Khatun of the Chagatai Ulus, enduring oral tradition reveres it as the resting sanctuary of the epic hero Manas.',
        'Today the 225-hectare complex houses the Epic of Manas Museum, an open-air stone balbal garden, Karool-Choku lookout hill, and a traditional ethno-village.',
      ],
      significance: [
        'Manas Ordo stands as a premier symbol of Kyrgyz spiritual unity, epic oral heritage, and historical memory.',
        'The Kumbez itself is a rare surviving masterpiece of 14th-century Central Asian faceted-cone portal mausoleum architecture.',
      ],
      facts: [
        'The front portal (pishtak) incorporates nearly 30 distinct patterns of carved terracotta plaques with geometric and floral motifs.',
        'Its conical baked-brick roof is structured into 16 symmetrical facets.',
        'Nearby Karool-Choku hill offers a sweeping panoramic view across the eastern Talas Valley.',
        'In 1995, during the 1,000th-anniversary celebration of the Epic of Manas, the complex and museum were expanded.',
      ],
      galleryCaptions: {
        'manas-1': '14th-century Kumbez of Manas at the Manas Ordo complex',
        'manas-2': 'Panorama of the Manas Ordo historical-cultural complex in Talas Valley',
        'manas-3': 'Historical archival photograph of the Kumbez of Manas',
      },
      coordinates: {
        nearestCity: 'Talas City (~15 km)',
        distanceNote: 'Located in the eastern part of the Talas Valley',
      },
      tour360: {
        title: 'Manas Ordo — 360° Virtual Panorama',
        statusNote:
          '360° panorama coming soon. The virtual tour will open once verified equirectangular 360° photography of Manas Ordo is uploaded.',
      },
    },
  },
  'saimaluu-tash': {
    RU: {
      name: 'Саймалуу-Таш',
      location: 'Джалал-Абадская область, Тогуз-Тороуский район (Ферганский хребет, близ перевала Когарт)',
      period: 'III–I тыс. до н.э. (от эпохи бронзы и раннего железа до Средневековья)',
      dimensionsOrElevation: 'Высота ~3000–3200 м над уровнем моря · более 90 000 петроглифов',
      unescoInfo: 'Включён в Предварительный список Всемирного наследия ЮНЕСКО (2001 г.)',
      shortDescription:
        'Высокогорная галерея наскального искусства на Ферганском хребте, насчитывающая более 90 тысяч петроглифов бронзовой, сакской и тюркской эпох.',
      background: [
        'Саймалуу-Таш — крупнейшее и самое высокогорное скопление наскальных рисунков (петроглифов) в Центральной Азии. Оно расположено в Тогуз-Тороуском районе Джалал-Абадской области южнее села Казарман, в живописных урочищах Ферганского хребта на высоте 3000–3200 метров.',
        'Древнейший слой изображений, выбитых каменными и металлическими орудиями на тёмных базальтовых валунах, относится к III–II тысячелетиям до н.э. (эпоха бронзы). Позднее рисунки дополнялись в сако-скифский период («звериный стиль»: олени, снежные барсы, горные козлы) и в Средневековье.',
        'Особое место занимают солнцеголовые божества, сцены пахоты парной упряжкой быков, двухколёсные колесницы, охота и ритуальные танцы. Верховья перевала Когарт тысячелетиями служили священным святилищем для племён Тянь-Шаня и Ферганы.',
      ],
      significance: [
        'Саймалуу-Таш является бесценным историческим источником для изучения мировоззрения, космологии, хозяйства и искусства древних кочевых и земледельческих обществ Евразии.',
        'С 2001 года объект включён в Предварительный список ЮНЕСКО от Кыргызской Республики и обладает статусом государственного природно-исторического заповедника.',
      ],
      facts: [
        'Число камней с петроглифами превышает 10 тысяч, а общее количество изображений достигает 90 000–100 000.',
        'Попасть в урочище по горной тропе можно лишь в июле–августе после таяния снега; остальную часть года долина укрыта глубоким снежным покровом.',
        'В 1902 году памятник был впервые открыт для науки военным топографом Н. Г. Хлудовым, а затем подробно исследован А. Н. Бернштамом, Г. А. Помаскиной и А. Н. Марьяшевым.',
        'Изображения «солнцеголовых» персонажей и пахоты отражают древние аграрно-астрономические верования эпохи бронзы.',
      ],
      galleryCaptions: {
        'saimaluu-tash-1': 'Древние петроглифы, выбитые на базальтовых валунах Саймалуу-Таша',
        'saimaluu-tash-2': 'Высокогорный ледниковый ландшафт Тянь-Шаня вокруг заповедников петроглифов',
      },
      coordinates: {
        nearestCity: 'Село Казарман (~30 км)',
        distanceNote: 'Ферганский хребет, северный склон перевала Когарт',
      },
      tour360: {
        title: 'Саймалуу-Таш — 360° виртуальная панорама',
        statusNote:
          '360° панорама скоро будет добавлена. После загрузки подлинной 360° панорамы урочища Саймалуу-Таш и камней с петроглифами откроется виртуальный тур.',
      },
    },
    EN: {
      name: 'Saimaluu-Tash',
      location: 'Jalal-Abad Region, Toguz-Toro District (Fergana Range near Kogart Pass)',
      period: '3rd–1st Millennia BCE (Bronze & Early Iron Ages to Middle Ages)',
      dimensionsOrElevation: 'Elevation ~3,000–3,200 m above sea level · over 90,000 petroglyphs',
      unescoInfo: 'Inscribed on the UNESCO World Heritage Tentative List (2001)',
      shortDescription:
        'An alpine sanctuary of over 90,000 Bronze, Saka, and Turkic rock carvings high in the Fergana Mountain Range.',
      background: [
        'Saimaluu-Tash (“Embroidered Stones”) is the largest and highest-altitude rock-art sanctuary in Central Asia, situated at 3,000–3,200 meters above sea level in the Fergana Range south of Kazarman.',
        'The earliest engravings—pecked into dark basalt boulders with stone and bronze tools—date back to the 3rd–2nd millennia BCE (Bronze Age), followed by Saka “animal-style” depictions of stags, snow leopards, and ibex, as well as medieval carvings.',
        'Remarkable scenes portray sun-headed deities, ox-drawn plows, two-wheeled chariots, hunting, and ritual dances, reflecting millennia of sacred worship along the Kogart mountain pass linking Tian Shan and Fergana tribes.',
      ],
      significance: [
        'Saimaluu-Tash is an irreplaceable archive for understanding the cosmology, pastoral and agrarian life, and artistic traditions of ancient Eurasian peoples.',
        'Placed on Kyrgyzstan’s UNESCO Tentative List since 2001, the sanctuary is protected as a state natural and historical reserve.',
      ],
      facts: [
        'More than 10,000 boulders carry carvings, totaling between 90,000 and 100,000 individual petroglyphs.',
        'The high mountain valley is accessible by trail only during snowmelt in July and August; snow covers the site for most of the year.',
        'First documented for scholarship in 1902 by topographer N. G. Khludov and later studied extensively by A. N. Bernshtam, G. A. Pomaskina, and A. N. Maryashev.',
        'Sun-headed figures and double-ox plowing scenes illustrate Bronze Age agrarian and astronomical beliefs.',
      ],
      galleryCaptions: {
        'saimaluu-tash-1': 'Ancient petroglyphs pecked into dark basalt boulders at Saimaluu-Tash',
        'saimaluu-tash-2': 'High alpine glacial scenery of the Tian Shan around rock-art sanctuaries',
      },
      coordinates: {
        nearestCity: 'Kazarman Village (~30 km)',
        distanceNote: 'Northern slope of Kogart Pass, Fergana Range',
      },
      tour360: {
        title: 'Saimaluu-Tash — 360° Virtual Panorama',
        statusNote:
          '360° panorama coming soon. Virtual tour access will open once authentic 360° equirectangular imagery of Saimaluu-Tash is uploaded.',
      },
    },
  },
};

export function getLocalizedPlace(place: HistoricalPlaceDetail, language: Language): HistoricalPlaceDetail {
  if (language === 'KG') return place;
  const tr = PLACES_TRANSLATIONS[place.slug]?.[language];
  if (!tr) {
    return place;
  }

  return {
    ...place,
    name: tr.name,
    // Keep canonical region key so filters and Leaflet GeoJSON lookup work identically in KG/RU/EN
    location: tr.location,
    period: tr.period,
    dimensionsOrElevation: tr.dimensionsOrElevation,
    unescoInfo: tr.unescoInfo ?? place.unescoInfo,
    shortDescription: tr.shortDescription,
    background: tr.background,
    significance: tr.significance,
    facts: tr.facts,
    gallery: place.gallery.map((g) => ({
      ...g,
      caption: tr.galleryCaptions[g.id] ?? g.caption,
    })),
    coordinates: {
      ...place.coordinates,
      nearestCity: tr.coordinates.nearestCity,
      distanceNote: tr.coordinates.distanceNote,
    },
    tour360: {
      ...place.tour360,
      title: tr.tour360.title,
      statusNote: tr.tour360.statusNote,
      scenes: place.tour360.scenes?.map((sc) => ({
        ...sc,
        title: tr.tour360.scenes?.[sc.id]?.title ?? sc.title,
        description: tr.tour360.scenes?.[sc.id]?.description ?? sc.description,
      })),
    },
  };
}
