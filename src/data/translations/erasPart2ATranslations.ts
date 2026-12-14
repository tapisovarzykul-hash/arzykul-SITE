import type { EraTranslationOverlay } from './timeMachineTranslations';

export const ERAS_PART2A_TRANSLATIONS: Record<
  string,
  Partial<Record<'RU' | 'EN', EraTranslationOverlay>>
> = {
  'kyrgyz-historical-states': {
    RU: {
      title: 'Кыргызские народные государственные образования',
      shortTitle: 'Кыргызский улус (XV–XVIII)',
      exhibitionSubtitle:
        'Союз Онг, Сол и Ичкилик, ставка Мухаммеда Кыргыза, защита от джунгарских набегов и посольство 1785 г.',
      periodLabel: 'XV–XVIII века',
      startYearLabel: 'Конец XV в. (~1508)',
      endYearLabel: 'Конец XVIII в.',
      chronologyNote:
        'Основано на «Маджму ат-Таварих», «Тарих-и Рашиди», архивных записях Цин («Цин шилу»), российских посольских документах (1785 г.) и кыргызской санжыре.',
      ethnicContinuityNote:
        'В эту эпоху окончательно сложились современное этнополитическое единство кыргызского народа в системе крыльев Онг, Сол и Ичкилик, обычное право (адат), санжыра и исконные родовые земли в пространстве Тянь-Шаня и Памиро-Алая.',
      summary:
        'Становление дуально-племенного союза Онг, Сол и Ичкилик на Тянь-Шане, государственное объединение во главе с Мухаммедом Кыргызом (Тагай-бием) и освободительная борьба против джунгарского нашествия.',
      overview: [
        'В конце XV — начале XVI века на Тянь-Шане завершилось формирование кыргызского народа и укрепилась политическая структура с делением на Правое крыло (Онг канат), Левое крыло (Сол канат) и Ичкилик. В начале XVI века «эмир кыргызов» Мухаммед Кыргыз (в санжыре — Тагай-бий) основал ставку на берегу Иссык-Куля (в районе Барскоона) и объединил кыргызские племена.',
        'В XVII–XVIII веках кыргызский народ вёл непрерывную борьбу за свободу против нашествия Калмакско-Джунгарского (Ойратского) ханства. Временами часть кыргызов вынужденно отступала в Фергану, Алай и Гиссар, но после 1758 года вновь освободила исконные земли Чуя, Таласа, Нарына и Иссык-Куля. На историческую арену вышли народные батыры и бии Манап-бий, Джаныл Мырза, Бердике-батыр, Садырбек-батыр и Атаке-бий, а в 1785 году в Санкт-Петербург было направлено первое кыргызское посольство.',
      ],
      politicalSituation:
        'Кыргызское общество жило в системе народного управления, опиравшейся на совет биев, межплеменные договоры и обычное право («адат»). Перед внешней угрозой (Джунгарское ханство, империя Цин) племенные бии объединялись под единым началом, заключали союзы или вели пограничные переговоры с соседними казахскими ханами (Есимом, Тауекелем, Абылаем).',
      politiesAndTribes: [
        'Объединение Мухаммеда Кыргыза (Тагай-бия) (начало XVI в., Иссык-Кульская ставка)',
        'Кыргызская конфедерация Правого (Онг), Левого (Сол) крыльев и Ичкилик',
        'Региональные улусы XVIII в. во главе с Атаке-бием, Кубат-бием, Ажы-бием',
      ],
      culturalTraditionsNote:
        'Превращение эпоса «Манас» в общенародную идеологию единства, традиция санжыра, искусство акынов, классическое оформление культуры юрты и народных состязаний (кёк бёрю, эр эниш, скачки).',
      territories: [
        'Тянь-Шань и Иссык-Куль (ставка Барскоон)',
        'Долины Чуя, Таласа, Кетмен-Тёбё и Нарына',
        'Фергана, Алай, Памиро-Алай и временные кочевья в Каратегине–Гиссаре',
      ],
      territoryDescription:
        'Вследствие джунгарского нашествия ареал расселения кыргызов расширился от Ферганы–Гиссара до Чуя–Иссык-Куля, а во второй половине XVIII века исконная родина была полностью возвращена.',
      keyHighlights: [
        'Мухаммед Кыргыз (Тагай-бий) — глава кыргызского улуса начала XVI века',
        'Освободительная борьба в Ала-Тоо против джунгарских захватчиков в XVII–XVIII веках',
        'Связи с империей Цин (1757–1758 гг.) и первое кыргызское посольство в Россию в 1785 г.',
      ],
      events: {
        'states-muhammad-kyrgyz': {
          dateLabel: 'Начало XVI века (~1508–1533 гг.)',
          title: 'Улусное единство во главе с Мухаммедом Кыргызом (Тагай-бием)',
          summary:
            'Когда власть Моголистана ослабла, Мухаммед Кыргыз объединил кыргызские племена на Тянь-Шане и основал ставку на побережье Иссык-Куля.',
          details: [
            'В 1517 году могольское войско Саид-хана после столкновения на Иссык-Куле увезло его в Кашгар; в 1522 году ради спокойствия среди кыргызских племён его вновь освободили, оставив в статусе «эмира кыргызов».',
            'Он сблизился с казахским ханом Тахиром, стремясь укрепить общий союз кочевников.',
          ],
          significance:
            'Решающий шаг в восстановлении самостоятельного политического улуса кыргызского народа на Тянь-Шане.',
          consequences:
            'Укрепилось политическое единство Правого и Левого крыльев кыргызов, что создало опору для отпора внешним вторжениям XVI–XVII веков.',
          imageCaption: 'Южное побережье Иссык-Куля — район ставки Мухаммеда Кыргыза',
          location: 'Иссык-Кульская область · Барскоон',
          relatedFigures: ['Мухаммед Кыргыз (Тагай-бий)'],
          sourceNote: 'Мухаммад Хайдар Дулати «Тарих-и Рашиди», О. Караев',
        },
        'states-dzungar-liberation': {
          dateLabel: 'XVII–XVIII вв. (1640–1758 гг.)',
          title: 'Борьба против джунгарского нашествия и освобождение Отечества',
          summary:
            'Предводители Манап-бий, Джаныл Мырза, Бердике-батыр, Садырбек-батыр и Кубат-бий вели борьбу против джунгарских набегов и к середине XVIII века вернули отчие земли.',
          details: [
            'После падения Джунгарского ханства (1755–1758 гг.) кыргызские племена, отступавшие в Алай и Фергану, вновь расселились в Чуе, Таласе, Нарыне и на Иссык-Куле.',
            'В 1757–1758 гг. посольства во главе с Черикчи-бием и Нышаа-батыром отправились к империи Цин, отстаивая правовой и территориальный статус Ала-Тоо.',
          ],
          significance:
            'Судьбоносная двухвековая эпоха героизма, в которой кыргызский народ отстоял свою родную землю.',
          consequences:
            'Долины Чуя, Таласа, Нарына и Иссык-Куля были полностью возвращены кыргызским племенам, и наладились погранично-посольские отношения с империей Цин.',
          imageCaption: 'Кыргызский Ала-Тоо — земля, защищённая народными батырами',
          location: 'Чуй, Талас, Нарын, Иссык-Куль, Алай',
          relatedFigures: ['Джаныл Мырза', 'Кубат-бий', 'Бердике-батыр', 'Садырбек-батыр'],
          sourceNote: '«Цин шилу», В. А. Моисеев, В. М. Плоских',
        },
        'states-embassy-1785': {
          dateLabel: '1785–1788 годы',
          title: 'Первое посольство Атаке-бия в Санкт-Петербург',
          summary:
            'Сарыбагышский бий Атаке Тынай бий уулу в 1785 году направил Абдырахмана Кучакова и Шергазы послами в столицу Российской империи.',
          details: [
            'В марте 1786 года императрица Екатерина II приняла кыргызских послов и вручила грамоту о безопасности торговых караванов и дружественных отношениях.',
            'Это стало самым первым официальным актом кыргызско-российских государственно-дипломатических связей.',
          ],
          significance:
            'Подтверждает выступление кыргызских биев в качестве самостоятельных субъектов международной дипломатии.',
          consequences:
            'Была согласована безопасность сибирских и среднеазиатских торговых караванов через Чуй и создан правовой прецедент для международных контактов XIX века.',
          imageCaption: 'Памятник народному героическому духу на земле Ала-Тоо',
          location: 'Чуйская долина · Санкт-Петербург',
          relatedFigures: ['Атаке-бий Тынай бий уулу', 'Абдырахман Кучаков'],
          sourceNote: 'Сборник архивных документов «Кыргызстан и Россия» (1785 г.)',
        },
      },
      figures: {
        'states-muhammad-kyrgyz': {
          name: 'Мухаммед Кыргыз (Тагай-бий)',
          lifespanOrEra: 'Конец XV в. — 1-я половина XVI в.',
          leadershipPeriod: 'Около 1508–1533 гг.',
          role: 'Эмир кыргызов, глава Тянь-Шаньского объединения',
          summary:
            'Исторический государственный деятель, названный в труде Мухаммада Хайдара «Тарих-и Рашиди» «эмиром кыргызов», объединивший кыргызские племена на Иссык-Куле.',
          biographyNote: [
            'С ослаблением влияния моголистанских ханов сплотил кыргызские племена Тянь-Шаня и стремился к политической самостоятельности.',
            'В кыргызской санжыре остался символом народного единства под именем Тагай-бия.',
          ],
          achievement:
            'Основал политический центр кыргызского улуса на Иссык-Куле.',
          significance:
            'Первый документально зафиксированный предводитель тянь-шаньских кыргызов в XVI веке.',
          relatedEvents: ['Объединение Мухаммеда Кыргыза'],
          sourceNote: '«Тарих-и Рашиди», С. М. Абрамзон, Б. Солтоноев',
        },
        'states-janyl-myrza': {
          name: 'Джаныл Мырза',
          lifespanOrEra: 'XVII век (точные годы неизвестны)',
          leadershipPeriod: 'XVII век (калмакско-джунгарский период)',
          role: 'Дева-богатырь племени нойгут, защитница народа',
          summary:
            'Историко-эпическая женщина-батыр, защищавшая свободу народа во время ойрат-калмыцких набегов XVII века, чей подвиг вошёл в народный дастан.',
          biographyNote: [
            'В исторической санжыре Джаныл Мырза сохранилась как батыр, оберегавшая народ своим искусством стрельбы из лука и военной мудростью.',
            'Даты её исторического прототипа в фольклорно-исторических источниках приводятся ориентировочно.',
          ],
          achievement:
            'Прославила равноправную героическую традицию женщины в защите Отечества.',
          significance:
            'Одна из самых прославленных женщин-героинь в духовной культуре кыргызского народа.',
          relatedEvents: ['Борьба против джунгарского нашествия'],
          sourceNote: 'Дастан «Джаныл Мырза», Т. Касымбеков, Б. Солтоноев',
        },
        'states-atake-biy': {
          name: 'Атаке-бий Тынай бий уулу',
          lifespanOrEra: 'XVIII век (около 1738–1800 гг.)',
          leadershipPeriod: 'Вторая половина XVIII в.',
          role: 'Верховный бий северных кыргызских племён, дипломат',
          summary:
            'Видный политический деятель, сплотивший народ к миру в Чуйской долине и направивший в 1785 году первое кыргызское посольство в Российскую империю.',
          biographyNote: [
            'В молодости участвовал в войнах против джунгарских набегов, а позже защитил стойбища Чуйской долины.',
            'Через Абдырахмана Кучакова направил письмо императрице Екатерине II, договорившись о безопасности межгосударственной торговли.',
          ],
          achievement:
            'Открыл новую страницу международных дипломатических связей Кыргызстана.',
          significance:
            'Один из самых влиятельных биев в политике северных кыргызов XVIII века.',
          relatedEvents: ['Посольство Атаке-бия 1785 года'],
          sourceNote: 'Архивы Омска и Санкт-Петербурга (1785–1788 гг.)',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Традиционная одежда',
          summary:
            'Национальная одежда кыргызов обрела классический облик: белый войлочный ак калпак, тебетей, чепкен, кемсел, а у женщин — элечек, шёкюлё и вышитая белдемчи.',
          details: [
            'Узоры на полях и окантовка ак калпака обозначали родовые и возрастные особенности.',
            'Зимой носили шубы из лисьего и волчьего меха (ичик) и кожаные сапоги.',
          ],
          evidenceNote: 'Этнографические труды К. И. Антипиной и С. М. Абрамзона.',
          imageCaption: 'Пространство историко-этнографического наследия',
        },
        housing: {
          title: 'Юрта — вершина кочевого зодчества',
          summary:
            'Кыргызская юрта, состоявшая из тюндука, ууков и кереге и украшенная шырдаками и ала-кийизами, была жилищем, идеально приспособленным к горным условиям.',
          details: [
            'Решётки кереге и жерди уук гнулись мастерами по дереву («юйчю») из ивы, и юрта ставилась или разбиралась за один час.',
            'Внутреннее убранство украшали войлочные чехлы, аяк-кап, туш кийиз и циновки чий.',
          ],
          evidenceNote: 'Записи путешественников XVIII–XIX вв. и этнография.',
          imageCaption: 'Высокогорная долина джайлоо Тянь-Шаня с юртами',
        },
        food: {
          title: 'Питание и быт',
          summary:
            'Бешбармак, чучук, казы-карта, курут, сюзмё, топлёное масло, кумыс, бозо и жарма составляли основу повседневного и праздничного достархана.',
          details: [
            'Для длительного хранения мяса широко применялись вяление и консервирование в курдючно-желудочном жире (карын май).',
            'На тоях и поминках строго соблюдался порядок подачи почётных мясных частей (устукан) гостям.',
          ],
          evidenceNote: 'Этнографические записи и бытовые описания в эпосе «Манас».',
          imageCaption: 'Пастбища, где развивалось горное скотоводство',
        },
        traditions: {
          title: 'Обычаи и обычное право (адат)',
          summary:
            'В поддержании племенного единства важную роль играли суд биев, курултай, поминальные тризны (аш), а также семейные обряды бешикке салуу, тушоо кесюю и кыз узатуу.',
          details: [
            'Провозглашение вестей («жар» чакыруу) и знание родословной санжыра до семи поколений укрепляли социальную ответственность.',
            'Национальные конные игры (кёк бёрю, эр эниш, кыз куумай) служили подготовкой для молодых мужчин.',
          ],
          evidenceNote: 'Исследования С. М. Абрамзона и работы по кыргызскому обычному праву.',
          imageCaption: 'Таласская долина, где прославлялись народные традиции',
        },
        cultureReligion: {
          title: 'Культура, эпос и религия',
          summary:
            'Ислам глубоко переплёлся с народной кочевой духовностью, а сказительство эпоса «Манас» (манасчылык), кюи на комузе и искусство акынов-импровизаторов достигли расцвета.',
          details: [
            'Героические эпосы, звучавшие в юртах и на больших тризнах, поднимали дух народа к победам и подвигам.',
            'Орнаменты («кочкор мюйюз», «куш канат») на коврах шырдак превратились в национальный художественный код.',
          ],
          evidenceNote: 'Фольклорные записи, сделанные Ч. Валихановым в XIX в.',
          imageCaption: 'Манас Ордо — святое место эпической традиции',
        },
        economyCrafts: {
          title: 'Хозяйство, торговля и ремёсла',
          summary:
            'Совершенствовались отгонное скотоводство (овцы, лошади, яки, верблюды), предгорное поливное земледелие ячменя и пшеницы, а также женское ремесло изготовления шырдаков и войлока.',
          details: [
            'Серебряное ювелирное искусство (пояса кемер, чачпак, браслеты) и резьба деревянных сёдел достигли высочайшего мастерства.',
            'С караванами из Ташкента, Кашгара, Бухары и России вёлcя обмен скота и шкур на ткани и чай.',
          ],
          evidenceNote: 'Посольские отчёты XVIII в. и этнографические коллекции.',
          imageCaption: 'Скотоводство и экономика летних пастбищ джайлоо',
        },
        tools: {
          title: 'Орудия труда и предметы быта',
          summary:
            'Использовались комуз, кыл кыяк, деревянный плуг (буурсун), ручные зернотёрки, кожаные бурдюки сабаа, станки для чия и серебряно-медная конская сбруя.',
          details: [
            'Вышитые настенные ковры туш кийиз и шырдаки, созданные мастерицами, украшали каждую юрту.',
            'Сохранились соколиная и беркутиная охота (салбуурун) и охота с борзыми тайганами со всем снаряжением.',
          ],
          evidenceNote: 'Фонды этнографических музеев Кыргызстана.',
          imageCaption: 'Долины, где сохранились соколиная охота и быт джайлоо',
        },
        military: {
          title: 'Военная организация (общая характеристика)',
          summary:
            'Народные ополчения собирались под стягами племенных биев и батыров, вооружаясь саблями, копьями, боевыми топорами (айбалта), луками и первыми фитильными ружьями.',
          details: [
            'Батыры носили железные кольчуги и шлемы, а в воинской культуре важное место занимали поединки один на один («жекме-жек»).',
            'Тактика засад в горных ущельях и стремительных конных атак успешно применялась против джунгарских войск.',
          ],
          evidenceNote: '«Цин шилу», «Маджму ат-Таварих» и Б. Солтоноев.',
          imageCaption: 'Природная среда стратегии обороны горных ущелий',
        },
      },
      locations: {
        'loc-barskoon-state': {
          name: 'Барскоон (ставка Мухаммеда Кыргыза)',
          modernName: 'Джети-Огузский район, Иссык-Кульская область',
          region: 'Иссык-Кульская область',
          description:
            'Исторический регион, где в XVI веке находилась ставка Мухаммеда Кыргыза.',
        },
        'loc-chui-ata-konush': {
          name: 'Чуй и Чон-Кемин (ставка Атаке-бия)',
          modernName: 'Кеминский район, Чуйская область',
          region: 'Чуйская область',
          description:
            'Политический центр северных кыргызов во второй половине XVIII века.',
        },
      },
      gallery: {
        'sta-g1': {
          title: 'Долина Барскоон',
          caption: 'Барскоон — район ставки кыргызского единства XVI века',
          explanation:
            'Основное кочевье Мухаммеда Кыргыза, описанное в книге «Тарих-и Рашиди».',
          yearOrPeriod: 'Начало XVI в.',
        },
        'sta-g2': {
          title: 'Кыргызский Ала-Тоо',
          caption: 'Ала-Тоо — горная твердыня, защищавшая отчую землю в XVII–XVIII вв.',
          explanation:
            'Долины Ала-Тоо, которые обороняли отряды под предводительством Атаке-бия и Бердике-батыра.',
          yearOrPeriod: 'XVII–XVIII вв.',
        },
      },
      facts: [
        'Во время посольства Атаке-бия в Санкт-Петербург в 1785 году в российских архивах впервые был официально переведён и сохранён текст «письма кыргызского бия Атаке».',
        'В XVIII веке предводителя алайско-ферганских кыргызов Кубат-бия Кокандское и Бухарское ханства признавали равноправным союзником.',
      ],
      sources: [
        {
          title: 'Б. Солтоноев — «Кызыл кыргыз тарыхы»',
          note: 'Национальный исторический труд о кыргызских племенах, биях и батырах XV–XIX веков.',
        },
        {
          title: 'С. М. Абрамзон — «Киргизы и их этногенетические и историко-культурные связи»',
          note: 'Общественное устройство Онг, Сол, Ичкилик и традиционная культура.',
        },
        {
          title: '«Кыргызстан и Россия. XVIII–XIX вв.» (сборник документов)',
          note: 'Архивные материалы о посольстве Атаке-бия 1785–1788 гг.',
        },
      ],
    },
    EN: {
      title: 'Kyrgyz Folk State Formations',
      shortTitle: 'Kyrgyz Ulus (15th–18th c.)',
      exhibitionSubtitle:
        'Ong, Sol, and Ichkilik confederation, Muhammad Kyrgyz’s court, defense against Dzungar invasions, and the 1785 embassy',
      periodLabel: '15th–18th centuries',
      startYearLabel: 'Late 15th c. (~1508)',
      endYearLabel: 'Late 18th c.',
      chronologyNote:
        'Grounded in "Majmu al-Tawarikh," "Tarikh-i Rashidi," Qing ("Qing Shilu") archival records, Russian diplomatic documents (1785), and Kyrgyz sanjyra genealogy.',
      ethnicContinuityNote:
        'During this era, the modern ethno-political unity of the Kyrgyz people organized into the Ong, Sol, and Ichkilik branches, customary law (adat), sanjyra genealogy, and ancestral homeland across the Tian Shan and Pamir-Alai crystallized completely.',
      summary:
        'Formation of the Ong, Sol, and Ichkilik dual-tribal union in the Tian Shan, the state confederation led by Muhammad Kyrgyz (Tagai Biy), and the liberation struggle against Dzungar invasions.',
      overview: [
        'By the late 15th and early 16th centuries, the ethnogenesis of the Kyrgyz people in the Tian Shan culminated in a political structure divided into the Right Wing (Ong Kanat), Left Wing (Sol Kanat), and Ichkilik. In the early 16th century, the "Amir of the Kyrgyz" Muhammad Kyrgyz (Tagai Biy in sanjyra) established his court along the Issyk-Kul shore (near Barskoon) and united the Kyrgyz tribes.',
        'Throughout the 17th–18th centuries, the Kyrgyz waged an unyielding struggle for liberty against invasions by the Kalmyk-Dzungar (Oirat) Khanate. At times portions of the Kyrgyz had to retreat to Fergana, Alai, and Hisar, before liberating their ancestral homelands of Chuy, Talas, Naryn, and Issyk-Kul after 1758. Folk heroes and leaders including Manap Biy, Janyl Myrza, Berdike Baatyr, Sadyrbek Baatyr, and Atake Biy rose to prominence, and in 1785 the first Kyrgyz diplomatic embassy was dispatched to Saint Petersburg.',
      ],
      politicalSituation:
        'Kyrgyz society functioned through a council of biys, inter-tribal treaties, and customary law (adat). In the face of external danger (Dzungar Khanate, Qing Empire), tribal biys united under joint command and conducted alliances or border talks with neighboring Kazakh khans (Esim, Tauekel, Abylai).',
      politiesAndTribes: [
        'Confederation of Muhammad Kyrgyz (Tagai Biy) (early 16th c., Issyk-Kul court)',
        'Ong Kanat, Sol Kanat, and Ichkilik Kyrgyz Confederation',
        '18th-century regional uluses led by Atake Biy, Kubat Biy, and Ajy Biy',
      ],
      culturalTraditionsNote:
        'Elevation of the Epic of Manas as a unifying national ideology, sanjyra genealogy, akyn oral poetry, classical perfection of yurt culture, and traditional games (kök börü, er enish, horse racing).',
      territories: [
        'Tian Shan and Issyk-Kul (Barskoon court)',
        'Chuy, Talas, Ketmen-Töbö, and Naryn valleys',
        'Fergana, Alai, Pamir-Alai, and temporary Karategin–Hisar settlements',
      ],
      territoryDescription:
        'Because of the Dzungar wars, Kyrgyz settlement expanded from Fergana–Hisar to Chuy–Issyk-Kul, and in the second half of the 18th century the ancestral heartland was fully reclaimed.',
      keyHighlights: [
        'Muhammad Kyrgyz (Tagai Biy) — leader of the early 16th-century Kyrgyz ulus',
        '17th–18th century Ala-Too liberation struggle against Dzungar invaders',
        '1757–1758 contacts with the Qing Empire and the 1785 first Kyrgyz embassy to Russia',
      ],
      events: {
        'states-muhammad-kyrgyz': {
          dateLabel: 'Early 16th century (c. 1508–1533)',
          title: 'Ulus unity led by Muhammad Kyrgyz (Tagai Biy)',
          summary:
            'As Moghulistan authority waned, Muhammad Kyrgyz united Kyrgyz tribes in the Tian Shan and established a royal court on the shore of Issyk-Kul.',
          details: [
            'In 1517 Said Khan’s Moghul troops clashed with him at Issyk-Kul and took him to Kashgar; in 1522 he was released to keep peace among the Kyrgyz tribes and recognized as "Amir of the Kyrgyz."',
            'He allied closely with Kazakh Khan Tahir to strengthen a joint nomadic coalition.',
          ],
          significance:
            'Decisive step in restoring an independent Kyrgyz political ulus in the Tian Shan.',
          consequences:
            'Strengthened political unity between the Right and Left Kyrgyz wings, laying the basis to resist 16th–17th century foreign invasions.',
          imageCaption: 'Southern shore of Issyk-Kul — court domain of Muhammad Kyrgyz',
          location: 'Issyk-Kul Region · Barskoon',
          relatedFigures: ['Muhammad Kyrgyz (Tagai Biy)'],
          sourceNote: 'Muhammad Haidar Dughlat "Tarikh-i Rashidi," O. Karaev',
        },
        'states-dzungar-liberation': {
          dateLabel: '17th–18th centuries (1640–1758)',
          title: 'Struggle against Dzungar invasion and liberation of the homeland',
          summary:
            'Leaders such as Manap Biy, Janyl Myrza, Berdike Baatyr, Sadyrbek Baatyr, and Kubat Biy fought Dzungar raids and reclaimed their ancestral homeland by the mid-18th century.',
          details: [
            'Following the collapse of the Dzungar Khanate (1755–1758), Kyrgyz tribes who had withdrawn to Alai and Fergana resettled Chuy, Talas, Naryn, and Issyk-Kul.',
            'In 1757–1758, envoys led by Cherikchi Biy and Nyshaa Baatyr traveled to the Qing court to safeguard the legal and territorial status of Ala-Too.',
          ],
          significance:
            'A fateful two-century heroic epoch in which the Kyrgyz preserved their ancestral homeland.',
          consequences:
            'Chuy, Talas, Naryn, and Issyk-Kul returned wholly to Kyrgyz tribes, and frontier diplomatic relations with the Qing Empire were established.',
          imageCaption: 'Kyrgyz Ala-Too — highland defended by national heroes',
          location: 'Chuy, Talas, Naryn, Issyk-Kul, Alai',
          relatedFigures: ['Janyl Myrza', 'Kubat Biy', 'Berdike Baatyr', 'Sadyrbek Baatyr'],
          sourceNote: '"Qing Shilu," V. A. Moiseev, V. M. Ploskikh',
        },
        'states-embassy-1785': {
          dateLabel: '1785–1788',
          title: 'Atake Biy’s first embassy to Saint Petersburg',
          summary:
            'In 1785 Sarybagysh chief Atake Tynai Biy uulu dispatched Abdyrakhman Kuchakov and Shergazy as envoys to the capital of the Russian Empire.',
          details: [
            'In March 1786 Empress Catherine II received the Kyrgyz envoys and issued a charter addressing trade caravan safety and friendly relations.',
            'This marked the earliest official diplomatic act in Kyrgyz–Russian state relations.',
          ],
          significance:
            'Demonstrates Kyrgyz biys acting as recognized subjects of international diplomacy.',
          consequences:
            'Security for Siberian and Central Asian trade caravans through Chuy was agreed upon, setting a legal precedent for 19th-century diplomacy.',
          imageCaption: 'Monument to national heroic spirit in the land of Ala-Too',
          location: 'Chuy Valley · Saint Petersburg',
          relatedFigures: ['Atake Biy Tynai Biy uulu', 'Abdyrakhman Kuchakov'],
          sourceNote: '"Kyrgyzstan and Russia" archival documents collection (1785)',
        },
      },
      figures: {
        'states-muhammad-kyrgyz': {
          name: 'Muhammad Kyrgyz (Tagai Biy)',
          lifespanOrEra: 'Late 15th c. – first half of 16th c.',
          leadershipPeriod: 'c. 1508–1533',
          role: 'Amir of the Kyrgyz, head of the Tian Shan confederation',
          summary:
            'Historical statesman styled "Amir of the Kyrgyz" in Muhammad Haidar’s "Tarikh-i Rashidi" who united Kyrgyz tribes along Issyk-Kul.',
          biographyNote: [
            'As Moghulistan rulers weakened, he rallied Tian Shan Kyrgyz tribes and pursued political autonomy.',
            'Preserved in Kyrgyz sanjyra genealogy as Tagai Biy, symbol of national unity.',
          ],
          achievement:
            'Established the political center of the Kyrgyz ulus at Issyk-Kul.',
          significance:
            'First documented leader of the Tian Shan Kyrgyz in the 16th century.',
          relatedEvents: ['Confederation of Muhammad Kyrgyz'],
          sourceNote: '"Tarikh-i Rashidi," S. M. Abramzon, B. Soltonoev',
        },
        'states-janyl-myrza': {
          name: 'Janyl Myrza',
          lifespanOrEra: '17th century (exact dates unknown)',
          leadershipPeriod: '17th century (Kalmyk-Dzungar era)',
          role: 'Warrior maiden of the Noigut tribe, defender of the people',
          summary:
            'Historical-epic heroine who defended her people’s freedom during 17th-century Oirat-Kalmyk raids and became immortalized in a folk epic.',
          biographyNote: [
            'In historical genealogy Janyl Myrza is remembered as a heroine who protected her community through marksmanship and tactical wisdom.',
            'Dates for her historical prototype appear approximately in folklore and historical sources.',
          ],
          achievement:
            'Exemplified the equal heroic tradition of women in defending the homeland.',
          significance:
            'One of the most celebrated heroines in Kyrgyz spiritual culture.',
          relatedEvents: ['Struggle against the Dzungar invasion'],
          sourceNote: '"Janyl Myrza" epic, T. Kasymbekov, B. Soltonoev',
        },
        'states-atake-biy': {
          name: 'Atake Biy Tynai Biy uulu',
          lifespanOrEra: '18th century (c. 1738–1800)',
          leadershipPeriod: 'Second half of 18th c.',
          role: 'Supreme biy of the northern Kyrgyz tribes, diplomat',
          summary:
            'Distinguished statesman who united his people in peace across the Chuy Valley and sent the first Kyrgyz diplomatic embassy to Russia in 1785.',
          biographyNote: [
            'Fought against Dzungar raids in his youth and later safeguarded settlements in the Chuy Valley.',
            'Dispatched a letter via Abdyrakhman Kuchakov to Empress Catherine II, negotiating interstate trade safety.',
          ],
          achievement:
            'Opened a new chapter in Kyrgyzstan’s international diplomatic relations.',
          significance:
            'One of the most influential northern Kyrgyz biys of the 18th century.',
          relatedEvents: ['Atake Biy’s 1785 diplomatic embassy'],
          sourceNote: 'Omsk and Saint Petersburg archives (1785–1788)',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Traditional Clothing',
          summary:
            'Kyrgyz national attire reached its classic form: white felt ak kalpak, tebetei, chepken, kemsel, and for women the elechek turban, shökülö, and embroidered beldemchi wrap-skirt.',
          details: [
            'Ornamental patterns and trim on the ak kalpak signaled tribal and age distinctions.',
            'Winter dress featured fox- and wolf-fur ichik coats and leather boots.',
          ],
          evidenceNote: 'Ethnographic studies by K. I. Antipina and S. M. Abramzon.',
          imageCaption: 'Landscape of historical-ethnographic heritage',
        },
        housing: {
          title: 'The Yurt — Pinnacle of Nomadic Architecture',
          summary:
            'Comprising the tündük crown, uuk roof poles, and kerege lattice, and adorned with shyrdak and ala-kiyiz felts, the Kyrgyz yurt was ideally suited to mountain life.',
          details: [
            'Woodworkers ("üychü") steamed willow to bend kerege and uuk frames, allowing assembly or dismantling within an hour.',
            'Felt storage bags (ayak-kap), embroidered tush kiyiz hangings, and patterned chiy reed screens enriched the interior.',
          ],
          evidenceNote: '18th–19th century travelers’ accounts and ethnography.',
          imageCaption: 'Tian Shan summer pasture valley dotted with yurts',
        },
        food: {
          title: 'Food and Daily Fare',
          summary:
            'Beshbarmak, chuchuk, kazy-karta, kurut, süzmö, clarified butter, kumis, bozo, and jarma anchored both everyday meals and festive feasts.',
          details: [
            'Air-curing and preserving meat in clarified fat (karyn mai) enabled long-term storage.',
            'Strict customs governed presenting honorary cuts (ustukan) to guests at banquets.',
          ],
          evidenceNote: 'Ethnographic records and domestic scenes in the Epic of Manas.',
          imageCaption: 'Mountain pastures supporting pastoral abundance',
        },
        traditions: {
          title: 'Customs and Adat Customary Law',
          summary:
            'Biy courts, kurultais, memorial feasts (ash), cradle ceremonies (beshikke saluu), first-steps rituals (tushoo kesüü), and bridal farewells reinforced tribal cohesion.',
          details: [
            'Public heralding ("jar") and memorizing seven generations of sanjyra ancestry strengthened social accountability.',
            'Traditional equestrian games (kök börü, er enish, kyz kuumai) trained riders and warriors.',
          ],
          evidenceNote: 'S. M. Abramzon and research on Kyrgyz customary law.',
          imageCaption: 'Talas Valley where national traditions flourished',
        },
        cultureReligion: {
          title: 'Culture, Epic, and Religion',
          summary:
            'Islam intertwined deeply with nomadic spirituality, while reciting the Epic of Manas (manaschylyk), komuz melodies, and improvisational akyn poetry blossomed.',
          details: [
            'Heroic epics performed inside yurts and at grand memorial gatherings uplifted popular morale.',
            'Motifs such as "ram’s horn" and "bird’s wing" on shyrdak felt carpets became a national artistic code.',
          ],
          evidenceNote: 'Folklore transcripts recorded by Ch. Valikhanov in the 19th century.',
          imageCaption: 'Manas Ordo — sacred hearth of the epic tradition',
        },
        economyCrafts: {
          title: 'Economy, Trade, and Crafts',
          summary:
            'Transhumant herding (sheep, horses, yaks, camels), foothill irrigated barley and wheat farming, and women’s shyrdak and felt craftsmanship thrived.',
          details: [
            'Silver jewelry (kemer belts, chachpak hair pendants, bracelets) and carved wooden saddles achieved high artistry.',
            'Livestock and hides were traded for textiles and tea with caravans from Tashkent, Kashgar, Bukhara, and Russia.',
          ],
          evidenceNote: '18th-century diplomatic reports and ethnographic collections.',
          imageCaption: 'Livestock herding and high-pasture economy',
        },
        tools: {
          title: 'Tools and Everyday Objects',
          summary:
            'Komuz lutes, kyl kyyak fiddles, wooden plows (buursun), hand querns, leather sabaa churns, chiy looms, and silver-inlaid horse tack were in everyday use.',
          details: [
            'Embroidered tush kiyiz hangings and shyrdak rugs crafted by brides adorned every home.',
            'Golden-eagle falconry (bürküt saluu) and hunting with taigan sighthounds survived intact with specialized gear.',
          ],
          evidenceNote: 'Ethnographic museum holdings of Kyrgyzstan.',
          imageCaption: 'Valleys preserving eagle hunting and summer pasture traditions',
        },
        military: {
          title: 'Military Organization (General Overview)',
          summary:
            'People’s militias rallied under tribal biys and heroes’ banners, armed with sabers, lances, battle-axes (aibalta), bows, and early matchlock muskets.',
          details: [
            'Champions wore iron chainmail and helmets, and single combat ("jekme-jek") held high honor in martial culture.',
            'Gorge ambushes and swift flanking cavalry charges proved effective against Dzungar armies.',
          ],
          evidenceNote: '"Qing Shilu," "Majmu al-Tawarikh," and B. Soltonoev.',
          imageCaption: 'Natural setting for mountain-gorge defense strategy',
        },
      },
      locations: {
        'loc-barskoon-state': {
          name: 'Barskoon (Court of Muhammad Kyrgyz)',
          modernName: 'Jeti-Ögüz District, Issyk-Kul Region',
          region: 'Issyk-Kul Region',
          description:
            'Historical area where Muhammad Kyrgyz’s 16th-century court stood.',
        },
        'loc-chui-ata-konush': {
          name: 'Chuy and Chong-Kemin (Atake Biy’s Court)',
          modernName: 'Kemin District, Chuy Region',
          region: 'Chuy Region',
          description:
            'Political center of the northern Kyrgyz in the second half of the 18th century.',
        },
      },
      gallery: {
        'sta-g1': {
          title: 'Barskoon Valley',
          caption: 'Barskoon — court territory of 16th-century Kyrgyz unity',
          explanation:
            'Primary encampment of Muhammad Kyrgyz described in "Tarikh-i Rashidi."',
          yearOrPeriod: 'Early 16th c.',
        },
        'sta-g2': {
          title: 'Kyrgyz Ala-Too Mountains',
          caption: 'Ala-Too — mountain bastion defending the homeland in the 17th–18th c.',
          explanation:
            'Ala-Too valleys defended by contingents under Atake Biy and Berdike Baatyr.',
          yearOrPeriod: '17th–18th c.',
        },
      },
      facts: [
        'During Atake Biy’s 1785 embassy to Saint Petersburg, Russian archives officially translated and preserved the text of "the letter of Kyrgyz Biy Atake" for the first time.',
        'In the 18th century, Alai-Fergana Kyrgyz leader Kubat Biy was recognized as an equal ally by both the Kokand and Bukhara khanates.',
      ],
      sources: [
        {
          title: 'B. Soltonoev — "Kyzyl Kyrgyz History"',
          note: 'National historical work on Kyrgyz tribes, biys, and heroes of the 15th–19th centuries.',
        },
        {
          title: 'S. M. Abramzon — "The Kyrgyz and Their Ethnogenetic and Historical-Cultural Ties"',
          note: 'Ong, Sol, and Ichkilik social organization and traditional culture.',
        },
        {
          title: '"Kyrgyzstan and Russia, 18th–19th Centuries" (Documentary Collection)',
          note: 'Archival materials concerning Atake Biy’s 1785–1788 embassy.',
        },
      ],
    },
  },
  'kokand-period': {
    RU: {
      title: 'Период Кокандского ханства',
      shortTitle: 'Кокандский период',
      exhibitionSubtitle:
        'Строительство кокандских крепостей, Тайлак-батыр, курултай Ормон-хана 1842 г., Алымбек Датка и движение Полот-хана',
      periodLabel: 'Конец XVIII в. — 1876 год',
      startYearLabel: 'Конец XVIII в.',
      endYearLabel: '1876 г.',
      chronologyNote:
        'Летописи Кокандского ханства («Тарих-и Шахрухи», «Мунтахаб ат-таварих») и русско-азиатские архивные документы дают точные датировки.',
      ethnicContinuityNote:
        'Хотя Кокандское ханство в Фергане и Горном Кыргызстане являлось многонациональным государством, кыргызские датки (Алымбек, Курманжан) и северные манапы и ханы (Ормон-хан, Байтик-батыр) сохраняли народное единство и традиционное управление.',
      summary:
        'Политическая эпоха пребывания Кыргызстана в сфере Кокандского ханства: освободительная борьба Тайлак-батыра, провозглашение Ормон-хана в 1842 г., государственная деятельность Алымбека Датки и Курманжан Датки, восстание 1873–1876 гг.',
      overview: [
        'В конце XVIII века — до 1831 года Кокандское ханство заняло Ош и Узген в Ферганской долине, а затем Чуйскую, Таласскую, Нарынскую и Иссык-Кульскую области, построив крепости Пишпек, Токмок, Куртка, Ат-Башы и Каракол. Однако кыргызский народ не утратил внутренней самостоятельности, а такие деятели, как Алымбек Датка, Алымкул Аталык и Нузуп-минбашы, напрямую влияли на политику кокандского двора.',
        'В то же время против тяжести налогов в 1830-х годах в Ак-Талаа Тайлак-батыр разгромил кокандские войска; в 1842 году в Кызыл-Токое Ормон-хан был поднят ханом северных кыргызов, а в 1847 году защитил народ от нашествия хана Кенесары. В 1862 году чуйские кыргызы во главе с Байтик-батыром взяли крепость Пишпек, а восстание 1873–1876 годов под руководством Исхака Асан уулу (Полот-хана) привело к падению Кокандского ханства.',
      ],
      politicalSituation:
        'Кокандское ханство (столица — Коканд) стремилось собирать налоги через крепости и беков, однако фактическую местную власть удерживали кыргызские правители: на Алае — Алымбек Датка и Курманжан Датка, в Нарыне — Тайлак-батыр, на севере — Ормон-хан и Байтик-батыр.',
      politiesAndTribes: [
        'Кокандское ханство (бекства Пишпек, Токмок, Куртка, Ош, Андижан)',
        'Северное Кыргызское ханство (Ормон-хан, 1842 г.)',
        'Алай-Ошское кыргызское даткаство (Алымбек Датка, Курманжан Датка)',
        'Народное движение 1873–1876 гг. во главе с Полот-ханом (Исхаком Асан уулу)',
      ],
      culturalTraditionsNote:
        'Развитие народных дастанов («Тайлак-батыр», «Курманбек»), состязаний акынов-айтыш, свода обычного права «Ормон окуу», строительство каменно-кирпичных мавзолеев (гумбез Тайлака) и медресе.',
      territories: [
        'Ош, Узген, Алай (регион Алымбека Датки и Курманжан Датки)',
        'Нарын, Ак-Талаа (крепость Куртка, Тайлак-батыр)',
        'Чуй, Иссык-Куль, Талас (крепости Пишпек и Токмок, Ормон-хан, Байтик-батыр)',
      ],
      territoryDescription:
        'Хотя военные крепости Кокандского ханства находились в Чуе, Нарыне и Фергане, горные долины оставались под контролем кыргызских биев и даток.',
      keyHighlights: [
        'Победа Тайлак-батыра при Бычане над кокандскими войсками в 1832 г.',
        '1842 год — избрание ханом Ормона Ниязбек уулу и законы «Ормон окуу»',
        'Алымбек Датка, Курманжан Датка и восстание Полот-хана 1873–1876 гг.',
      ],
      events: {
        'kokand-tailak-1832': {
          dateLabel: '1832–1838 годы',
          title: 'Борьба Тайлак-батыра против крепости Куртка',
          summary:
            'В Ак-Талаа в Нарыне Тайлак Рыскул уулу вместе со старшим братом Атантаем разгромил 7-тысячное кокандское войско на джайлоо Бычан.',
          details: [
            'Одновременно Тайлак-батыр отразил нападение пограничных войск империи Цин.',
            'Не сумев одолеть его в открытом бою, кокандский двор в 1838 году организовал его отравление через лазутчика.',
          ],
          significance:
            'Самая знаменитая национально-освободительная борьба нарынских кыргызов в XIX веке.',
          consequences:
            'В Нарынской долине укрепился дух народного освобождения, и Кокандский двор был вынужден считаться с биями Внутреннего Тянь-Шаня.',
          imageCaption: 'Мавзолей Тайлак-батыра в Ак-Талаа',
          location: 'Нарынская область · Ак-Талинский район',
          relatedFigures: ['Тайлак-батыр', 'Атантай-батыр'],
          sourceNote: '«Тарих-и Шахрухи», С. Закиров, архив НАН КР',
        },
        'kokand-ormon-1842': {
          dateLabel: '1842–1847 годы',
          title: 'Избрание Ормон-хана и защита Отечества',
          summary:
            'В 1842 году в Кызыл-Токое Ормон Ниязбек уулу был провозглашён «Кыргызским ханом», ввёл свод законов «Ормон окуу», а в 1847 году защитил народ от нашествия Кенесары.',
          details: [
            'В избрании хана участвовали предводители племён сарыбагыш, бугу, солто, саяк, черик, саруу и других.',
            'В битвах 1847 года при Май-Тёбё и Кеклик-Сенгире были сохранены земли северных кыргызов.',
          ],
          significance:
            'Крупнейшая попытка централизации кыргызской государственности в XIX веке.',
          consequences:
            'Законы «Ормон окуу» упорядочили внутреннюю жизнь, а победа 1847 года сохранила целостность северных кыргызских территорий.',
          imageCaption: 'Памятник Ормон-хану',
          location: 'Иссык-Куль · Нарын · Чуй',
          relatedFigures: ['Ормон-хан', 'Джантай-батыр', 'Джангарач-бий'],
          sourceNote: 'Д. Сапаралиев, К. Усенбаев, архивные документы',
        },
        'kokand-alymbek-polot': {
          dateLabel: '1850–1876 годы',
          title: 'Алымбек Датка, Царица Алая и восстание 1873–1876 гг.',
          summary:
            'Алымбек Датка достиг при кокандском дворе поста главного визиря (аталыка); затем Алаем правила Курманжан Датка, а восстание Полот-хана 1873–1876 гг. привело к падению ханства.',
          details: [
            'После гибели Алымбека Датки в политическом заговоре в 1862 году власть среди алайских кыргызов взяла в свои руки Курманжан Датка.',
            'В 1873–1876 годах Исхак Асан уулу (Полот-хан) возглавил народное восстание, и в феврале 1876 года Кокандское ханство было упразднено.',
          ],
          significance:
            'Вершина борьбы за политическую самостоятельность и дипломатии Южного Кыргызстана.',
          consequences:
            'В 1876 году Кокандское ханство прекратило существование, а на Алае Курманжан Датка пошла на бескровный мирный договор с Российской империей.',
          imageCaption: 'Музейный комплекс Алымбека Датки в городе Ош',
          location: 'Ош · Алай · Коканд',
          relatedFigures: ['Алымбек Датка', 'Курманжан Датка', 'Исхак Асан уулу (Полот-хан)'],
          sourceNote: 'Т. Кененсариев, Т. Касымбеков / исторические архивы',
        },
      },
      figures: {
        'kokand-ormon': {
          name: 'Ормон-хан Ниязбек уулу',
          lifespanOrEra: '1792–1854',
          leadershipPeriod: '1842–1854 гг. (хан северных кыргызов)',
          role: 'Кыргызский хан, государственный законодатель',
          summary:
            'Глава государства, поднятый ханом на белой кошме на курултае 1842 года, создатель свода законов «Ормон окуу» и организатор отпора внешнему вторжению в 1847 году.',
          biographyNote: [
            'Создал самостоятельное политическое управление кыргызов даже в зоне расположения кокандских крепостей.',
            'Стремился установить мир и порядок между племенами и обеспечить безопасность дорог.',
          ],
          achievement:
            'Организовал Северное Кыргызское ханство в XIX веке и ввёл устойчивую правовую систему.',
          significance:
            'Сплотил разрозненные племена и сохранил идею кыргызской государственности.',
          relatedEvents: ['Курултай избрания хана 1842 года', 'Оборона 1847 года'],
          sourceNote: 'Б. Солтоноев, Д. Сапаралиев, Омский архив',
        },
        'kokand-alymbek': {
          name: 'Алымбек Датка Асан бий уулу',
          lifespanOrEra: '1800–1862',
          leadershipPeriod: '1831–1862 гг. (бек Андижана и Оша, визирь)',
          role: 'Государственный деятель, главный визирь Кокандского ханства, Датка',
          summary:
            'Выдающийся политик из племени адигине, получивший титул «Датка» в 1831 году, обустроивший центр Оша и сплотивший алайско-ферганских кыргызов.',
          biographyNote: [
            'В 1858–1862 годах был одной из самых влиятельных государственных фигур Кокандского ханства и направлял придворную политику при Малля-хане.',
            'Построил в Оше медресе «Ак-Медресе» и мосты, отстаивая права кыргызов при ханском дворе.',
          ],
          achievement:
            'Поднял политический вес кыргызов в южном регионе на высокий уровень.',
          significance:
            'Супруг Курманжан Датки и основатель алайской государственной традиции.',
          relatedEvents: ['Правление Алымбека Датки в Оше и Андижане'],
          sourceNote: '«Тарих-и Шахрухи», Т. Кененсариев',
        },
        'kokand-tailak': {
          name: 'Тайлак-батыр Рыскул уулу',
          lifespanOrEra: '1796–1838',
          leadershipPeriod: '1820–1838 гг. (освободительная борьба в Нарыне и Ак-Талаа)',
          role: 'Национальный герой, военачальник',
          summary:
            'Батыр, мужественно боровшийся в Ак-Талаа и Нарынском крае против нашествий Кокандского ханства и цинских войск.',
          biographyNote: [
            'В 1832 году при Бычане разгромил 7-тысячное кокандское войско под началом Арапа.',
            'В народе в его честь был сложен дастан «Тайлак-батыр».',
          ],
          achievement:
            'Отстоял дух суверенитета кыргызского народа во Внутреннем Тянь-Шане.',
          significance:
            'Выдающийся лидер народно-освободительного движения XIX века.',
          relatedEvents: ['Бычанское сражение 1832 г.'],
          sourceNote: 'ЦГА РУз, исследования С. Закирова',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Традиционная одежда',
          summary:
            'В национальной одежде выделялись парчовые и бархатные чепкены и серебряные пояса даток и биев, а у народа — белый ак калпак, элечек и чапаны.',
          details: [
            'Получившим титул «Датка» при дворе жаловали особый халат («чапан»), расшитый золотой нитью.',
            'Высокий белый элечек алайских женщин подчёркивал общественный и семейный статус.',
          ],
          evidenceNote: 'Музейные экспонаты Кыргызстана середины XIX века.',
          imageCaption: 'Традиционный элечек и чепкен Курманжан Датки',
        },
        housing: {
          title: 'Юрты, крепости и медресе',
          summary:
            'Народ жил преимущественно в юртах, но в городах-крепостях Пишпек, Куртка и Ош строились здания из пахсы и кирпича, медресе и такие памятники, как мавзолей Тайлак-батыра.',
          details: [
            'Медресе, базары и караван-сараи, возведённые Алымбеком Даткой в Оше, оживили городскую жизнь.',
            'Крепости Куртка, Пишпек и Токмок представляли собой военные гарнизоны, обнесённые глинобитными стенами.',
          ],
          evidenceNote: 'Мавзолей Тайлака (XIX в.) и городские архивы Оша и Пишпека.',
          imageCaption: 'Историческое строение XIX века — мавзолей Тайлак-батыра',
        },
        food: {
          title: 'Питание и быт',
          summary:
            'Наряду с продуктами скотоводства (мясо, кумыс, молоко, топлёное масло) на юге широко распространились плов, самса, тандырный хлеб, фрукты, а также кирпичный чай.',
          details: [
            'Из Ферганской долины в северные горные долины караванами доставляли курагу, изюм и рис.',
            'На тоях и поминках сохранялись традиции варки мяса в больших котлах и угощения кумысом.',
          ],
          evidenceNote: 'Путевой дневник Ч. Валиханова (1856) о поездке на Иссык-Куль и в Кульджу.',
          imageCaption: 'Город Ош — торговый узел Ферганы и горного хозяйства',
        },
        traditions: {
          title: 'Обычаи и «Ормон окуу»',
          summary:
            'Нормы обычного права, такие как «Ормон окуу», устанавливали строгий порядок против краж и нарушений границ, а народные собрания — курултаи — принимали важнейшие решения.',
          details: [
            'В 1842 году при избрании хана полностью сохранился обряд принесения в жертву 9 белых кобылиц и поднятия хана на белой кошме.',
            'Начала складываться философская поэзия великих акынов-мыслителей направления «замана» (Арстанбек, Калыгул, Токтогул).',
          ],
          evidenceNote: 'Ч. Валиханов, Б. Солтоноев и списки «Ормон окуу».',
          imageCaption: 'Ормон-хан — создатель свода обычного права «Ормон окуу»',
        },
        cultureReligion: {
          title: 'Культура, медресе и литература',
          summary:
            'При кокандском дворе и в медресе Оша и Андижана распространялась грамотность на чагатайско-тюркском и персидском языках; выдвинулись поэты-мыслители Калыгул и Арстанбек.',
          details: [
            'Поэты-книжники Тоголок Молдо и Молдо Нияз получили образование в системе медресе этой эпохи.',
            'Акыны направления «замана» давали философскую оценку общественным переменам.',
          ],
          evidenceNote: '«Санат дигарасттар» Молдо Нияза и наследие Калыгула и Арстанбека.',
          imageCaption: 'Исторический комплекс Алымбека Датки в городе Ош',
        },
        economyCrafts: {
          title: 'Хозяйство, налоги и торговля',
          summary:
            'Кокандскому двору уплачивались зякет (налог со скота) и харадж (земельный налог); в Чуе, Нарыне и на Алае основой оставались скотоводство и земледелие.',
          details: [
            'Чрезмерные поборы послужили толчком к восстаниям Тайлак-батыра (1832) и Полот-хана (1873–1876).',
            'Кожа, войлок, меха, кони и горный мёд с целебными травами продавались на базарах Оша и Пишпека.',
          ],
          evidenceNote: 'Налоговые реестры Кокандского ханства (А. Л. Троицкая и др.).',
          imageCaption: 'Исторические торговые города Ферганской долины',
        },
        tools: {
          title: 'Орудия труда и быта',
          summary:
            'В повседневной жизни широко использовались деревянный плуг буурсун, железный серп, веретено (ийик), дубильные скребки для кожи и кузнечные мехи.',
          details: [
            'Путешественники высоко ценили инкрустированные серебром сёдла кыргызских мастеров («кыргыз ээр»).',
            'Женщины совершенствовали технику узорного ткачества таар и терме.',
          ],
          evidenceNote: 'Этнографические коллекции XIX века.',
          imageCaption: 'Долины с развитым земледелием и садоводством',
        },
        military: {
          title: 'Военная организация (общая характеристика)',
          summary:
            'Наряду с копьями, боевыми топорами айбалта и саблями стали использоваться фитильные и кремнёвые («чакмак») ружья, а в кокандских крепостях — первые пушки.',
          details: [
            'Ормон-хан уделял особое внимание военной подготовке и расставил дозорные посты на горных перевалах.',
            'Тайлак-батыр и Байтик-батыр умело применяли тактику штурма крепостей и фланговых конных атак.',
          ],
          evidenceNote: 'Российские и кокандские военные отчёты (XIX в.).',
          imageCaption: 'Памятник героическому сопротивлению — мавзолей Тайлака',
        },
      },
      locations: {
        'loc-osh-alymbek': {
          name: 'Город Ош и Алайская долина',
          modernName: 'Ошская область',
          region: 'Ошская область',
          description:
            'Главная политическая ставка Алымбека Датки и Курманжан Датки.',
        },
        'loc-aktalaa-tailak': {
          name: 'Ак-Талаа — мавзолей Тайлак-батыра',
          modernName: 'Ак-Талинский район, Нарынская область',
          region: 'Нарынская область',
          description:
            'Исторический мавзолей XIX века вблизи кокандской крепости Куртка.',
        },
      },
      gallery: {
        'kok-g1': {
          title: 'Комплекс Алымбека Датки (Ош)',
          caption: 'Исторический комплекс Алымбека Датки в городе Ош',
          explanation:
            'Музей, посвящённый наследию Алымбека Датки, правившего регионом Ош–Андижан в XIX веке.',
          yearOrPeriod: '1-я половина XIX в.',
        },
        'kok-g2': {
          title: 'Мавзолей Тайлак-батыра',
          caption: 'Мавзолей Тайлак-батыра XIX века (Ак-Талаа)',
          explanation:
            'Мемориальная кирпичная архитектура, воздвигнутая на берегу реки Нарын.',
          yearOrPeriod: 'XIX в.',
        },
        'kok-g3': {
          title: 'Памятник Ормон-хану',
          caption: 'Монумент Ормон-хану Ниязбек уулу',
          explanation:
            'Памятник Ормон-хану, основавшему в 1842 году Северное Кыргызское ханство.',
          yearOrPeriod: 'Современный монумент',
        },
      },
      facts: [
        'События эпохи Кокандского ханства писатель Тологон Касымбеков, опираясь на архивные источники, отразил в историческом романе «Сломанный меч».',
        'В 1862 году Байтик-батыр поднял восстание против коменданта Пишпекской крепости Рахматуллы и сыграл решающую роль в освобождении крепости.',
      ],
      sources: [
        {
          title: 'Т. Кененсариев — «Кыргызстан в период Кокандского ханства»',
          note: 'Фундаментальное исследование движений Алымбека Датки, Ормон-хана и Полот-хана.',
        },
        {
          title: 'В. М. Плоских — «Киргизы и Кокандское ханство»',
          note: 'Социально-политическая и налоговая система ханства.',
        },
        {
          title: '«Тарих-и Шахрухи» (Нияз Мухаммед Хоканди)',
          note: 'Официальная летопись кокандского двора XIX века.',
        },
      ],
    },
    EN: {
      title: 'Kokand Khanate Period',
      shortTitle: 'Kokand Period',
      exhibitionSubtitle:
        'Kokand fortresses, Tailak Baatyr, the 1842 Ormon Khan kurultai, Alymbek Datka, and the Polot Khan uprising',
      periodLabel: 'Late 18th c. – 1876',
      startYearLabel: 'Late 18th c.',
      endYearLabel: '1876 CE',
      chronologyNote:
        'Kokand chronicles ("Tarikh-i Shahrukhi," "Muntakhab al-Tawarikh") and Russian–Central Asian archival documents establish exact dates.',
      ethnicContinuityNote:
        'Although the Kokand Khanate in Fergana and Mountainous Kyrgyzstan was a multiethnic state, Kyrgyz datkas (Alymbek, Kurmanjan) and northern manaps and khans (Ormon Khan, Baitik Baatyr) preserved popular unity and traditional self-governance.',
      summary:
        'Political era within the sphere of the Kokand Khanate: Tailak Baatyr’s liberation struggle, the 1842 enthronement of Ormon Khan, the statesmanship of Alymbek Datka and Kurmanjan Datka, and the 1873–1876 uprising.',
      overview: [
        'Between the late 18th century and 1831, the Kokand Khanate occupied Osh and Uzgen in Fergana and then Chuy, Talas, Naryn, and Issyk-Kul, constructing forts at Pishpek, Tokmok, Kurtka, At-Bashy, and Karakol. Yet the Kyrgyz did not surrender internal autonomy, while leaders such as Alymbek Datka, Alymkul Atalyk, and Nüzüp Minbashy directly shaped Kokand court politics.',
        'At the same time, resisting heavy taxation in the 1830s, Tailak Baatyr crushed Kokand troops in Ak-Talaa; in 1842 at Kyzyl-Tokoi, Ormon Khan was elevated as Khan of the northern Kyrgyz and in 1847 defended the people against Khan Kenesary’s invasion. In 1862 Chuy Kyrgyz led by Baitik Baatyr seized Pishpek fortress, and the 1873–1876 uprising headed by Iskhak Asan uulu (Polot Khan) brought down the Kokand Khanate.',
      ],
      politicalSituation:
        'While the Kokand Khanate (capital at Kokand) sought to collect taxes through forts and beks, real local authority remained with Kyrgyz leaders: Alymbek Datka and Kurmanjan Datka in Alai, Tailak Baatyr in Naryn, and Ormon Khan and Baitik Baatyr in the north.',
      politiesAndTribes: [
        'Kokand Khanate (Pishpek, Tokmok, Kurtka, Osh, Andijan governorships)',
        'Northern Kyrgyz Khanate (Ormon Khan, 1842)',
        'Alai – Osh Kyrgyz Datka domain (Alymbek Datka, Kurmanjan Datka)',
        '1873–1876 popular movement led by Polot Khan (Iskhak Asan uulu)',
      ],
      culturalTraditionsNote:
        'Flourishing of folk epics ("Tailak Baatyr," "Kurmanbek"), akyn poetic duels (aitysh), the "Ormon Okuu" customary legal code, stone-brick mausoleums (Tailak Mausoleum), and madrasas.',
      territories: [
        'Osh, Uzgen, Alai (domain of Alymbek Datka and Kurmanjan Datka)',
        'Naryn, Ak-Talaa (Kurtka fortress, Tailak Baatyr)',
        'Chuy, Issyk-Kul, Talas (Pishpek and Tokmok forts, Ormon Khan, Baitik Baatyr)',
      ],
      territoryDescription:
        'Although Kokand military forts stood in Chuy, Naryn, and Fergana, the highland valleys remained under the control of Kyrgyz biys and datkas.',
      keyHighlights: [
        'Tailak Baatyr’s 1832 victory at Bychan over Kokand forces',
        '1842 — Enthronement of Ormon Niyazbek uulu and the "Ormon Okuu" legal code',
        'Alymbek Datka, Kurmanjan Datka, and the 1873–1876 Polot Khan uprising',
      ],
      events: {
        'kokand-tailak-1832': {
          dateLabel: '1832–1838',
          title: 'Tailak Baatyr’s struggle against the Kurtka fortress',
          summary:
            'In Ak-Talaa (Naryn), Tailak Ryskul uulu together with his elder brother Atantai defeated a 7,000-strong Kokand force on the Bychan summer pasture.',
          details: [
            'At the same time, Tailak Baatyr repelled an incursion by Qing frontier troops.',
            'Unable to defeat him in open battle, the Kokand court arranged his poisoning via a spy in 1838.',
          ],
          significance:
            'The most renowned national liberation struggle of the Naryn Kyrgyz in the 19th century.',
          consequences:
            'Strengthened the spirit of liberation in the Naryn Valley and forced the Kokand court to reckon with Inner Tian Shan biys.',
          imageCaption: 'Mausoleum of Tailak Baatyr in Ak-Talaa',
          location: 'Naryn Region · Ak-Talaa District',
          relatedFigures: ['Tailak Baatyr', 'Atantai Baatyr'],
          sourceNote: '"Tarikh-i Shahrukhi," S. Zakirov, NAS KR archives',
        },
        'kokand-ormon-1842': {
          dateLabel: '1842–1847',
          title: 'Enthronement of Ormon Khan and defense of the homeland',
          summary:
            'In 1842 at Kyzyl-Tokoi, Ormon Niyazbek uulu was proclaimed "Khan of the Kyrgyz," introduced the "Ormon Okuu" laws, and in 1847 defended the land against Kenesary’s invasion.',
          details: [
            'Leaders of the Sarybagysh, Bugu, Solto, Sayak, Cherik, Saruu, and other tribes participated in the khan election.',
            'In the 1847 battles of Mai-Töbö and Keklik-Sengir, northern Kyrgyz territory was safeguarded.',
          ],
          significance:
            'Greatest attempt to centralize Kyrgyz statehood in the 19th century.',
          consequences:
            'The "Ormon Okuu" code stabilized internal order, and the 1847 victory preserved northern Kyrgyz territorial integrity.',
          imageCaption: 'Monument to Ormon Khan',
          location: 'Issyk-Kul · Naryn · Chuy',
          relatedFigures: ['Ormon Khan', 'Jantai Baatyr', 'Jangarach Biy'],
          sourceNote: 'D. Saparaliev, K. Usenbaev, archival documents',
        },
        'kokand-alymbek-polot': {
          dateLabel: '1850–1876',
          title: 'Alymbek Datka, Queen of Alai, and the 1873–1876 uprising',
          summary:
            'Alymbek Datka rose to grand vizier (atalyk) at the Kokand court; afterward Kurmanjan Datka governed Alai, and the 1873–1876 Polot Khan uprising brought down the khanate.',
          details: [
            'After Alymbek Datka’s assassination in a political plot in 1862, Kurmanjan Datka assumed leadership over the Alai Kyrgyz.',
            'In 1873–1876 Iskhak Asan uulu (Polot Khan) led a popular uprising, and in February 1876 the Kokand Khanate was abolished.',
          ],
          significance:
            'Pinnacle of southern Kyrgyzstan’s struggle for political autonomy and statesmanship.',
          consequences:
            'With the Kokand Khanate’s abolition in 1876, Kurmanjan Datka concluded a bloodless peace settlement in Alai with the Russian Empire.',
          imageCaption: 'Alymbek Datka Museum Complex in Osh City',
          location: 'Osh · Alai · Kokand',
          relatedFigures: ['Alymbek Datka', 'Kurmanjan Datka', 'Iskhak Asan uulu (Polot Khan)'],
          sourceNote: 'T. Kenensariev, T. Kasymbekov / historical archives',
        },
      },
      figures: {
        'kokand-ormon': {
          name: 'Ormon Khan Niyazbek uulu',
          lifespanOrEra: '1792–1854',
          leadershipPeriod: '1842–1854 (Khan of the northern Kyrgyz)',
          role: 'Kyrgyz Khan, state lawgiver',
          summary:
            'Head of state raised upon a white felt at the 1842 kurultai, author of the "Ormon Okuu" legal code, and defender against external invasion in 1847.',
          biographyNote: [
            'Maintained independent Kyrgyz political governance even around Kokand forts.',
            'Worked to establish peace and order among tribes and secure trade roads.',
          ],
          achievement:
            'Organized the Northern Kyrgyz Khanate in the 19th century and instituted a stable legal system.',
          significance:
            'United divided tribes and kept the ideal of Kyrgyz statehood alive.',
          relatedEvents: ['1842 enthronement kurultai', '1847 homeland defense'],
          sourceNote: 'B. Soltonoev, D. Saparaliev, Omsk archive',
        },
        'kokand-alymbek': {
          name: 'Alymbek Datka Asan Biy uulu',
          lifespanOrEra: '1800–1862',
          leadershipPeriod: '1831–1862 (Bek of Andijan/Osh, Grand Vizier)',
          role: 'Statesman, Chief Vizier of the Kokand Court, Datka',
          summary:
            'Prominent Adigine statesman awarded the title "Datka" in 1831 who developed downtown Osh and united the Alai-Fergana Kyrgyz.',
          biographyNote: [
            'From 1858 to 1862 stood among the most powerful figures in the Kokand Khanate, directing court affairs under Malla Khan.',
            'Built the "Ak-Madrasa" and bridges in Osh while defending Kyrgyz rights at court.',
          ],
          achievement:
            'Elevated Kyrgyz political influence in southern Kyrgyzstan to the highest level.',
          significance:
            'Husband of Kurmanjan Datka and founder of the Alai statecraft tradition.',
          relatedEvents: ['Alymbek Datka’s administration of Osh and Andijan'],
          sourceNote: '"Tarikh-i Shahrukhi," T. Kenensariev',
        },
        'kokand-tailak': {
          name: 'Tailak Baatyr Ryskul uulu',
          lifespanOrEra: '1796–1838',
          leadershipPeriod: '1820–1838 (Naryn–Ak-Talaa liberation struggle)',
          role: 'National hero, military commander',
          summary:
            'Hero who fought valiantly in Ak-Talaa and Naryn against incursions by the Kokand Khanate and Qing troops.',
          biographyNote: [
            'In 1832 at Bychan routed a 7,000-man Kokand army commanded by Arap.',
            'The folk epic "Tailak Baatyr" was composed in his honor.',
          ],
          achievement:
            'Defended the sovereignty and fighting spirit of the Kyrgyz people in the Inner Tian Shan.',
          significance:
            'Foremost leader of the 19th-century popular liberation movement.',
          relatedEvents: ['1832 Battle of Bychan'],
          sourceNote: 'Central State Archive of Uzbekistan, studies by S. Zakirov',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Traditional Clothing',
          summary:
            'Silk-brocade and velvet robes and silver belts of datkas and biys stood out alongside popular white ak kalpaks, elechek turbans, and chapans.',
          details: [
            'Recipients of the "Datka" title received ceremonial robes ("chapan") embroidered with gold thread from court.',
            'Tall white elechek headdresses of Alai women signaled social and family standing.',
          ],
          evidenceNote: 'Mid-19th century museum artifacts of Kyrgyzstan.',
          imageCaption: 'Kurmanjan Datka’s traditional elechek and chapan',
        },
        housing: {
          title: 'Yurts, Fortresses, and Madrasas',
          summary:
            'People largely lived in yurts, while towns and forts such as Pishpek, Kurtka, and Osh saw rammed-earth and brick buildings, madrasas, and monuments like Tailak Baatyr’s Mausoleum.',
          details: [
            'Madrasas, bazaars, and caravanserais commissioned by Alymbek Datka in Osh revitalized urban life.',
            'Kurtka, Pishpek, and Tokmok were military garrisons enclosed by earthen walls.',
          ],
          evidenceNote: 'Tailak Mausoleum (19th c.) and Osh–Pishpek urban archives.',
          imageCaption: '19th-century historical monument — Mausoleum of Tailak Baatyr',
        },
        food: {
          title: 'Food and Daily Fare',
          summary:
            'Alongside pastoral staples (meat, kumis, milk, ghee), plov, samsa, tandoor bread, orchard fruit, and brick tea spread widely in the south.',
          details: [
            'Dried apricots, raisins, and rice were carried by caravan from Fergana into northern mountain valleys.',
            'Boiling meat in giant cauldrons and serving kumis remained central at feasts.',
          ],
          evidenceNote: 'Ch. Valikhanov’s (1856) Issyk-Kul and Kulja travel diary.',
          imageCaption: 'Osh City — commercial hub linking Fergana and highland pastures',
        },
        traditions: {
          title: 'Customs and "Ormon Okuu"',
          summary:
            'Customary legal codes such as "Ormon Okuu" enforced strict penalties against theft and border violations, while kurultais resolved major communal decisions.',
          details: [
            'In 1842, the ancient rite of sacrificing nine white mares and raising the khan on white felt was observed in full.',
            'Philosophical "zamana" poetry of major akyns (Kalygul, Arstanbek, Toktogul) began emerging.',
          ],
          evidenceNote: 'Ch. Valikhanov, B. Soltonoev, and "Ormon Okuu" texts.',
          imageCaption: 'Ormon Khan — author of the "Ormon Okuu" customary law code',
        },
        cultureReligion: {
          title: 'Culture, Madrasas, and Literature',
          summary:
            'At the Kokand court and in Osh and Andijan madrasas, Chagatai-Turkic and Persian literacy expanded, producing thinker-poets like Kalygul and Arstanbek.',
          details: [
            'Literate poets such as Togolok Moldo and Moldo Niyaz received training in madrasas of this period.',
            '"Zamana" poets offered philosophical reflections on rapid social transformation.',
          ],
          evidenceNote: 'Moldo Niyaz’s "Sanat Digarasttar" and Kalygul–Arstanbek legacies.',
          imageCaption: 'Alymbek Datka historical complex in Osh City',
        },
        economyCrafts: {
          title: 'Economy, Taxes, and Trade',
          summary:
            'Zakat (livestock tax) and kharaj (land tax) were paid to Kokand, while stockbreeding and agriculture remained mainstays across Chuy, Naryn, and Alai.',
          details: [
            'Excessive taxation triggered the uprisings of Tailak Baatyr (1832) and Polot Khan (1873–1876).',
            'Leather, felt, pelts, horses, and mountain honey and medicinal herbs were traded in Osh and Pishpek bazaars.',
          ],
          evidenceNote: 'Kokand Khanate tax registers (A. L. Troitskaya et al.).',
          imageCaption: 'Historical trading cities of the Fergana Valley',
        },
        tools: {
          title: 'Tools and Everyday Objects',
          summary:
            'Wooden plows (buursun), iron sickles, drop spindles, leather-tanning scrapers, and blacksmith bellows saw daily use.',
          details: [
            'Travelers praised the silver-inlaid wooden saddles ("Kyrgyz saddle") crafted by Kyrgyz artisans.',
            'Women refined patterned taar and terme loom-weaving techniques.',
          ],
          evidenceNote: '19th-century ethnographic collections.',
          imageCaption: 'Valleys thriving in agriculture and horticulture',
        },
        military: {
          title: 'Military Organization (General Overview)',
          summary:
            'Alongside lances, aibalta axes, and sabers, matchlock and flintlock ("chakmak") muskets came into use, along with early artillery inside Kokand forts.',
          details: [
            'Ormon Khan emphasized military drills and posted watch garrisons along mountain passes.',
            'Tailak Baatyr and Baitik Baatyr excelled at fortress assaults and flanking cavalry strikes.',
          ],
          evidenceNote: 'Russian and Kokand military dispatches (19th c.).',
          imageCaption: 'Monument to heroic resistance — Tailak Mausoleum',
        },
      },
      locations: {
        'loc-osh-alymbek': {
          name: 'Osh City and Alai Valley',
          modernName: 'Osh Region',
          region: 'Osh Region',
          description:
            'Chief political seat of Alymbek Datka and Kurmanjan Datka.',
        },
        'loc-aktalaa-tailak': {
          name: 'Ak-Talaa – Mausoleum of Tailak Baatyr',
          modernName: 'Ak-Talaa District, Naryn Region',
          region: 'Naryn Region',
          description:
            '19th-century historical mausoleum standing near the Kokand fortress of Kurtka.',
        },
      },
      gallery: {
        'kok-g1': {
          title: 'Alymbek Datka Complex (Osh)',
          caption: 'Alymbek Datka historical complex in Osh City',
          explanation:
            'Museum dedicated to the legacy of Alymbek Datka, who governed the Osh–Andijan region in the 19th century.',
          yearOrPeriod: 'First half of 19th c.',
        },
        'kok-g2': {
          title: 'Mausoleum of Tailak Baatyr',
          caption: '19th-century Mausoleum of Tailak Baatyr (Ak-Talaa)',
          explanation:
            'Memorial brick architecture raised along the banks of the Naryn River.',
          yearOrPeriod: '19th c.',
        },
        'kok-g3': {
          title: 'Monument to Ormon Khan',
          caption: 'Monument to Ormon Khan Niyazbek uulu',
          explanation:
            'Statue honoring Ormon Khan, who founded the Northern Kyrgyz Khanate in 1842.',
          yearOrPeriod: 'Modern monument',
        },
      },
      facts: [
        'Drawing on archival sources, writer Tölogön Kasymbekov vividly portrayed the Kokand era in his historical novel "Broken Sword" (Syngan Kylych).',
        'In 1862, Baitik Baatyr rose against Pishpek fortress commander Rakhmatulla and played a decisive role in liberating the fort.',
      ],
      sources: [
        {
          title: 'T. Kenensariev — "Kyrgyzstan During the Kokand Khanate Period"',
          note: 'Foundational monograph on Alymbek Datka, Ormon Khan, and the Polot Khan movement.',
        },
        {
          title: 'V. M. Ploskikh — "The Kyrgyz and the Kokand Khanate"',
          note: 'Socio-political and fiscal structure of the khanate.',
        },
        {
          title: '"Tarikh-i Shahrukhi" (Niyaz Muhammad Khokandi)',
          note: 'Official 19th-century chronicle of the Kokand court.',
        },
      ],
    },
  },
};
