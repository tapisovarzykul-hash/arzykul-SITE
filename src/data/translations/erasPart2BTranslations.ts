import type { EraTranslationOverlay } from './timeMachineTranslations';

export const ERAS_PART2B_TRANSLATIONS: Record<
  string,
  Partial<Record<'RU' | 'EN', EraTranslationOverlay>>
> = {
  'russian-empire-period': {
    RU: {
      title: 'Период Российской империи',
      shortTitle: 'Российская империя',
      exhibitionSubtitle:
        'Уезды Туркестанского генерал-губернаторства, Курманжан Датка, первые печатные книги и Уркюн 1916 г.',
      periodLabel: '1855/1876–1917 годы',
      startYearLabel: '1855/1876 г.',
      endYearLabel: '1917 г.',
      chronologyNote:
        'Вхождение Северного Кыргызстана в 1855–1868 гг., присоединение юга в 1876 г., выход первых печатных книг в 1911–1914 гг. и события Уркюна 1916 г. точно датированы в архивах.',
      ethnicContinuityNote:
        'Хотя Российская империя административно разделила кыргызские земли между Семиреченской, Ферганской и Сырдарьинской областями, внутри уездно-волостной системы языковое, культурное и национальное самосознание кыргызского народа перешло на новый этап письменного просвещения.',
      summary:
        'Период в составе Туркестанского генерал-губернаторства: миротворческая дипломатия Курманжан Датки и Шабдана Баатыра, эпоха просвещения Токтогула, Тоголока Молдо и Молдо Кылыча, а также Национально-освободительное восстание 1916 года (Уркюн).',
      overview: [
        'Если в 1855 году племя бугу (во главе с Боромбаем), а в 1862–1868 гг. племена Чуя, Таласа и Нарына перешли в подданство Российской империи, то в 1876 году после Алайского похода был присоединён Южный Кыргызстан. В 1876 году Курманжан Датка на равных провела переговоры с генералом М. Д. Скобелевым, не допустив бессмысленного истребления своего народа и сохранив мир на Алае.',
        'В эту эпоху в Кыргызстане открывались русско-туземные и новометодные школы-медресе, а в 1911–1914 годах Молдо Кылыч, Осмонаалы Сыдыков и Ишенаалы Арабаев выпустили первые печатные книги на кыргызском языке. Однако политика изъятия лучших земель кыргызов для переселенцев и царский указ о мобилизации от 25 июня 1916 года привели к великому трагическому восстанию 1916 года (Уркюн).',
      ],
      politicalSituation:
        'Территория Кыргызстана в составе Туркестанского генерал-губернаторства Российской империи (Семиреченская, Ферганская и Сырдарьинская области) была разделена на уезды и волости. Местное управление осуществлялось через выборных волостных управителей и суд биев.',
      politiesAndTribes: [
        'Семиреченская область (Пишпекский, Пржевальский уезды)',
        'Ферганская область (Ошский, Андижанский, Маргеланский, Наманганский уезды)',
        'Сырдарьинская область (Аулие-Атинский / Таласский уезд)',
        'Очаги народного восстания 1916 года (Канат Ыбыке уулу, Мёкюш Шабдан уулу и др.)',
      ],
      culturalTraditionsNote:
        'Первые кыргызские фотографии (1906–1908), первые печатные книги на кыргызском языке (1911–1914), искусство акынов-письменников и акынов-импровизаторов (Токтогул, Тоголок Молдо, Дженижок, Барпы).',
      territories: [
        'Пишпекский, Пржевальский (Каракол) уезды — Семиреченская область',
        'Ошский, Андижанский (Джалал-Абад/Кетмен-Тёбё), Наманганский уезды — Ферганская область',
        'Таласская долина (Аулие-Атинский уезд — Сырдарьинская область)',
      ],
      territoryDescription:
        'Несмотря на административное разделение между тремя разными областями, культурно-хозяйственное единство кыргызского населения сохранялось.',
      keyHighlights: [
        'Мирные переговоры Курманжан Датки на Алае в 1876 г. и её архивные фото 1906 г.',
        'Первые кыргызские печатные книги 1911–1914 гг. («Кысса-и зилзала», «Тарых-и кыргыз Шабдания»)',
        'Национально-освободительное восстание 1916 года (Уркюн)',
      ],
      events: {
        'rus-alai-1876': {
          dateLabel: '1876 год (лето–осень)',
          title: 'Миротворческая дипломатия Курманжан Датки',
          summary:
            'После упразднения Кокандского ханства, чтобы остановить кровопролитие на Алае, Курманжан Датка провела справедливые мирные переговоры с российским военным командованием.',
          details: [
            'Генерал М. Д. Скобелев оказал «Царице Алая» глубокое уважение и гарантировал сохранение внутреннего самоуправления алайских кыргызов.',
            'В 1906 году К. Г. Маннергейм сделал на Алае её подлинные фотопортреты.',
          ],
          significance:
            'Образец государственной мудрости, спасшей народ без кровопролития.',
          consequences:
            'Алайские кыргызы избежали истребления, а в регионе сохранились внутренний уклад жизни и торговые связи.',
          imageCaption: 'Курманжан Датка верхом на коне, 1906 г. (архив К. Г. Маннергейма)',
          location: 'Ошская область · Алайская долина',
          relatedFigures: ['Курманжан Датка'],
          sourceNote: 'Архив К. Г. Маннергейма (Национальный музей Финляндии)',
        },
        'rus-books-1911': {
          dateLabel: '1911–1914 годы',
          title: 'Выход в свет первых печатных кыргызских книг',
          summary:
            'Были изданы поэма Молдо Кылыча «Кысса-и зилзала» (1911), «Букварь» (Алифба) Ишенаалы Арабаева (1911) и исторические книги Осмонаалы Сыдыкова (1913–1914).',
          details: [
            'Шабдан Баатыр открыл в Чон-Кемине новометодную школу «Медресе Шабдания».',
            'В тот же период Токтогул Сатылганов, Тоголок Молдо, Дженижок и Барпы подняли народную поэзию на новую высоту.',
          ],
          significance:
            'Начало кыргызского книгопечатания, историографии и национального просветительского движения.',
          consequences:
            'В новометодных школах сформировалось первое поколение национальной интеллигенции, заложившее интеллектуальную основу для газеты «Эркин-Тоо» 1924 г. и государственной автономии.',
          imageCaption: 'Обложка книги «Кысса-и зилзала» 1911 года',
          location: 'Уфа · Казань · Чон-Кемин',
          relatedFigures: ['Молдо Кылыч', 'Шабдан Баатыр', 'Токтогул Сатылганов'],
          sourceNote: 'Фонд редких книг Национальной библиотеки КР',
        },
        'rus-urkun-1916': {
          dateLabel: '1916 год (июль–ноябрь)',
          title: 'Национально-освободительное восстание 1916 года (Уркюн)',
          summary:
            'Народное восстание, вспыхнувшее против царского указа от 25 июня о мобилизации и земельной политики, было жестоко подавлено, и тысячи кыргызов были вынуждены бежать через горы в Китай.',
          details: [
            'В Чуйской, Кеминской, Кочкорской и Иссык-Кульской долинах народ возглавили такие предводители, как Канат Ыбыке уулу и Мёкюш Шабдан уулу.',
            'Спасаясь от карательных отрядов, люди несли тяжелейшие потери от холода и голода на перевалах Бедель и Узёнгю-Кууш.',
          ],
          significance:
            'Самая трагическая страница борьбы за свободу в истории кыргызского народа; погибшим воздвигнут мемориал в «Ата-Бейите».',
          consequences:
            'Северный Кыргызстан пережил тяжёлую демографическую утрату, и уцелевшая часть беженцев смогла вернуться на Родину лишь после 1917 года.',
          imageCaption: 'Памятник в мемориальном комплексе «Ата-Бейит»',
          location: 'Чуй · Иссык-Куль · Нарын · перевалы Тянь-Шаня',
          relatedFigures: ['Канат Ыбыке уулу (Канат-хан)', 'Мёкюш Шабдан уулу'],
          sourceNote: 'Архивные фонды ЦГА КР о 1916 г. (К. Усенбаев и др.)',
        },
      },
      figures: {
        'rus-kurmanjan': {
          name: 'Курманжан Датка Маматбай кызы',
          lifespanOrEra: '1811–1907',
          leadershipPeriod: '1862–1907 гг. (Датка алайских кыргызов)',
          role: 'Царица Алая, государственный деятель, дипломат',
          summary:
            'Великий государственный деятель, мудро правившая алайскими кыргызами 45 лет и сохранившая целостность своего народа через бескровные мирные переговоры.',
          biographyNote: [
            'Первая женщина-правительница, удостоенная высокого звания «Датка» от Кокандского двора и Бухарского эмирата.',
            'В 1906 году в возрасте 95 лет была сфотографирована известным путешественником К. Г. Маннергеймом.',
          ],
          achievement:
            'Сохранила мир в Алайской долине и высоко показала достоинство кыргызского народа на международном уровне.',
          significance:
            'В независимом Кыргызстане почитается как «Царица Алая», символ национального единства и мира.',
          relatedEvents: ['Алайские мирные переговоры 1876 года'],
          sourceNote: 'Архив К. Г. Маннергейма (1906), ЦГА КР',
        },
        'rus-shabdan': {
          name: 'Шабдан Баатыр Джантай уулу',
          lifespanOrEra: '1839–1912',
          leadershipPeriod: 'Вторая половина XIX в. — 1912 г.',
          role: 'Общественно-политический деятель, покровитель просвещения',
          summary:
            'Видный деятель, внёсший большой вклад в сохранение мира в Чуе и Кемине, переговоры с российской администрацией и открытие новометодной школы («Медресе Шабдания»).',
          biographyNote: [
            'В 1876 году на переговорах на Алае встретился с Курманжан Даткой и содействовал заключению мира.',
            'При его меценатстве в Чон-Кемине открылось медресе, а Осмонаалы Сыдыков написал историю кыргызов.',
          ],
          achievement:
            'Развивал просветительское дело и миротворческую дипломатию в Чуйской долине.',
          significance:
            'Народный предводитель и покровитель национального образования начала XX века.',
          relatedEvents: ['Открытие первых школ', 'Содействие алайским мирным переговорам'],
          sourceNote: 'Оригинальный фотопортрет 1908 г., «Тарых-и кыргыз Шабдания» (1914)',
        },
        'rus-toktogul': {
          name: 'Токтогул Сатылганов',
          lifespanOrEra: '1864–1933',
          leadershipPeriod: 'Конец XIX в. — начало XX в. (народный акын)',
          role: 'Великий акын-импровизатор, комузист, мыслитель',
          summary:
            'Великий акын, бежавший с царской каторги и воспевавший стремление народа к свободе, социальную справедливость и философскую глубину.',
          biographyNote: [
            'В 1898 году по ложному обвинению был сослан в Сибирь, а около 1910 года бежал и вернулся в Кетмен-Тёбё.',
            'Его произведения «Алымкан», «Прощай, матушка», «Насыят», «Тогуз кайрык» — золотой фонд кыргызской музыки.',
          ],
          achievement:
            'Поднял искусство акынов-импровизаторов и игры на комузе на высокий классический уровень.',
          significance:
            'Сегодня его имя носят Кыргызская национальная филармония и Государственная премия.',
          relatedEvents: ['Ссылка 1898 года и эпоха акынов'],
          sourceNote: 'Кинофотофоноархив КР',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Традиционная одежда',
          summary:
            'Сохранились национальный калпак, элечек и чапан, а в костюме состоятельных людей и волостных сочетались европейские ткани, золотые и серебряные медали и меховые шубы-ичики.',
          details: [
            'На подлинных фотографиях 1906–1908 гг. чётко видны белый элечек Курманжан Датки и бархатный чапан Шабдана Баатыра.',
            'В сёлах преобладали домотканые шерстяные чепкены-таар и войлочные калпаки.',
          ],
          evidenceNote: 'Подлинные архивные фотографии 1906–1908 гг.',
          imageCaption: 'Национальная одежда на подлинном архивном снимке 1906 года',
        },
        housing: {
          title: 'Юрты и первые сельские и городские дома',
          summary:
            'Большинство населения ставило юрты на джайлоо и зимовках, а в Пишпеке, Караколе и Оше росло число одноэтажных домов из жжёного кирпича и дерева, базаров и медресе.',
          details: [
            'Алайские фотографии 1906 г., снятые у юрты, запечатлели подлинную конструкцию жилища.',
            'Отдельные волостные начали строить на зимовках дома русского образца с окнами.',
          ],
          evidenceNote: 'Фотоархив Маннергейма 1906 г. и планы застройки Пишпека.',
          imageCaption: 'Юрта в Алайской долине, 1906 г.',
        },
        food: {
          title: 'Питание и культура самовара',
          summary:
            'К традиционному мясному и кумысному достархану начали добавляться чай, самовар, сахар, картофель и городские печи для выпечки хлеба.',
          details: [
            'В Караколе и Пишпеке распространились яблоневые сады, пчеловодство и новые овощные культуры.',
            'Кумыс, бозо, курут и бешбармак оставались главным национальным угощением.',
          ],
          evidenceNote: 'Записи С. М. Дудина и П. П. Семёнова-Тян-Шанского.',
          imageCaption: 'Долины земледелия и садоводства',
        },
        traditions: {
          title: 'Обычаи и большие поминальные тризны (аш)',
          summary:
            'В честь выдающихся личностей устраивались многотысячные поминальные тризны (например, аш Шабдана Баатыра в 1912 г.), конные скачки, кёк бёрю и состязания акынов.',
          details: [
            'На таких больших собраниях наряду с народными играми выступали манасчы и акыны вроде Сагымбая и Тоголока Молдо.',
            'Благословение («бата берюю») и совет старейшин играли важную роль в общественном укладе.',
          ],
          evidenceNote: 'Свидетельства современников о поминках Шабдана Баатыра 1912 года.',
          imageCaption: 'Архивный портрет Шабдана Баатыра, 1908 г.',
        },
        cultureReligion: {
          title: 'Культура, печатные издания и школы',
          summary:
            'Новометодные («усули джадид») школы на арабской графике, медресе и русско-туземные училища воспитали грамотное молодое поколение.',
          details: [
            'В 1911–1914 годах вышли из печати первые книги по истории и поэзии кыргызов.',
            'Русские художники и исследователи впервые записали и опубликовали кыргызскую музыку и эпос «Манас» (В. В. Радлов и др.).',
          ],
          evidenceNote: '«Кысса-и зилзала» (1911), издание В. В. Радлова 1885 г.',
          imageCaption: 'Печатная книга Молдо Кылыча 1911 года',
        },
        economyCrafts: {
          title: 'Хозяйство, торговля и ремёсла',
          summary:
            'Скотоводство переходило к полуоседлости, росли сенокошение (серп и коса), земледелие, торговля по почтовым трактам и экспорт шерсти и шкур.',
          details: [
            'В Пишпеке, Токмоке, Караколе и Оше открылись кожевенные, маслобойные и мельничные предприятия.',
            'Однако изъятие лучших поливных земель под переселенческие участки («Переселенческое управление») вызвало острое недовольство местного населения.',
          ],
          evidenceNote: 'Статистические обзоры Туркестанского края (1890–1915 гг.).',
          imageCaption: 'Долины, где усиливались оседлость и земледелие',
        },
        tools: {
          title: 'Орудия труда и техника',
          summary:
            'Начали входить железные бороны, косы, фабричные швейные машины, самовары и первые технологии книгопечатания и фотографии.',
          details: [
            'Между городами проложили почтово-телеграфные линии, ускорившие связь между Пишпеком и Ташкентом.',
            'В сёлах наряду с традиционными орудиями для изготовления комуза и шырдаков использовались промышленные товары.',
          ],
          evidenceNote: 'Коллекции краеведческих музеев Туркестана.',
          imageCaption: 'Архивная фотография Токтогула Сатылганова с комузом',
        },
        military: {
          title: 'Военное положение и народные отряды 1916 г.',
          summary:
            'Кыргызы не призывались в царскую регулярную армию; однако в ходе восстания 1916 г. против указа о тыловых работах народные отряды вооружались пиками, айбалта и старыми ружьями.',
          details: [
            'Из-за неравенства вооружения восстание было жестоко подавлено царскими войсками.',
            'При этом в кыргызском обществе были и деятели, стремившиеся вести мирные переговоры.',
          ],
          evidenceNote: 'Архивные дела о восстании 1916 года.',
          imageCaption: 'Памятник жертвам Уркюна 1916 года',
        },
      },
      locations: {
        'loc-alai-1906': {
          name: 'Алай (Гульча, Мады) — край Курманжан Датки',
          modernName: 'Алайский район, Ошская область',
          region: 'Ошская область',
          description:
            'Долина, где проходили мирные переговоры 1876 года и были сделаны архивные фото 1906 года.',
        },
        'loc-ata-beyit-1916': {
          name: 'Ата-Бейит (мемориал Уркюна 1916 года)',
          modernName: 'Аламудунский район, Чуйская область',
          region: 'Чуйская область',
          description:
            'Мемориал, воздвигнутый в память о погибших в освободительном восстании 1916 года.',
        },
      },
      gallery: {
        'imp-g1': {
          title: 'Курманжан Датка верхом на коне (1906)',
          caption: 'Курманжан Датка верхом, 1906 г. (архив К. Г. Маннергейма)',
          explanation:
            'Документальная фотография мирового значения, снятая в 95-летнем возрасте «Царицы Алая».',
          yearOrPeriod: '1906 г.',
        },
        'imp-g2': {
          title: 'Шабдан Баатыр (1908)',
          caption: 'Архивный портрет Шабдана Баатыра 1908 года',
          explanation:
            'Прижизненная фотография уважаемого предводителя Чуй-Кеминского края.',
          yearOrPeriod: '1908 г.',
        },
        'imp-g3': {
          title: 'Перед юртой (1906)',
          caption: 'Курманжан Датка с потомками у юрты, 1906 г.',
          explanation:
            'Фотография, точно запечатлевшая быт и одежду алайских кыргызов начала XX века.',
          yearOrPeriod: '1906 г.',
        },
        'imp-g4': {
          title: '«Кысса-и зилзала» (1911)',
          caption: 'Обложка печатной книги Молдо Кылыча 1911 года',
          explanation:
            'Первая литературная книга, напечатанная на кыргызском языке в арабской графике.',
          yearOrPeriod: '1911 г.',
        },
      },
      facts: [
        'Фотографии Курманжан Датки, сделанные Карлом Густавом Маннергеймом в 1906 году, по сей день хранятся в Национальном музее Финляндии.',
        'О Чон-Кеминском землетрясении 1911 года магнитудой 8,2 Молдо Кылыч написал поэму «Кысса-и зилзала» и в том же году издал её в Казани.',
      ],
      sources: [
        {
          title: 'К. Г. Маннергейм — «Дневник путешествия через Азию» (1906–1908)',
          note: 'Поездка на Алай, встреча с Курманжан Даткой и фотографии.',
        },
        {
          title: '«Восстание 1916 года в Кыргызстане» (сборник архивных документов)',
          note: 'Хроника национально-освободительного восстания 1916 года.',
        },
        {
          title: 'Осмонаалы Сыдыков — «Тарых-и кыргыз Шабдания» (Уфа, 1914)',
          note: 'Один из первых национальных исторических трудов, изданных на кыргызском языке.',
        },
      ],
    },
    EN: {
      title: 'Russian Empire Period',
      shortTitle: 'Russian Empire',
      exhibitionSubtitle:
        'Uyezds of the Turkestan Governor-Generalship, Kurmanjan Datka, first printed books, and the 1916 Ürkün',
      periodLabel: '1855/1876–1917',
      startYearLabel: '1855/1876',
      endYearLabel: '1917',
      chronologyNote:
        'Northern Kyrgyzstan’s accession in 1855–1868, the south in 1876, the earliest printed books in 1911–1914, and the 1916 Ürkün are precisely dated in archival records.',
      ethnicContinuityNote:
        'Even though the Russian Empire administratively divided Kyrgyz lands among Semirechye, Fergana, and Syr Darya oblasts, within the uyezd–volost system Kyrgyz linguistic, cultural, and national consciousness advanced into a new stage of written enlightenment.',
      summary:
        'Period within the Turkestan Governor-Generalship: peace diplomacy of Kurmanjan Datka and Shabdan Baatyr, the enlightenment era of Toktogul, Togolok Moldo, and Moldo Kylych, and the 1916 National Liberation Uprising (Ürkün).',
      overview: [
        'In 1855 the Bugu tribe (led by Borombai) and in 1862–1868 the Chuy, Talas, and Naryn tribes entered Russian imperial subjecthood, followed in 1876 by southern Kyrgyzstan after the Alai campaign. In 1876 Kurmanjan Datka negotiated on equal footing with General M. D. Skobelev, preventing senseless bloodshed and preserving peace in Alai.',
        'During this period Russian-native schools and new-method madrasas opened in Kyrgyzstan, and in 1911–1914 Moldo Kylych, Osmonaaly Sydykov, and Ishenaaly Arabaev published the first printed books in Kyrgyz. However, policies confiscating prime Kyrgyz lands for settlers and the Tsar’s mobilization decree of June 25, 1916 sparked the great tragic 1916 Ürkün uprising.',
      ],
      politicalSituation:
        'Kyrgyzstan within the Turkestan Governor-Generalship (Semirechye, Fergana, and Syr Darya oblasts) was organized into uyezds and volosts. Local administration functioned through elected volost chiefs and biy courts.',
      politiesAndTribes: [
        'Semirechye Oblast (Pishpek and Przhevalsk uyezds)',
        'Fergana Oblast (Osh, Andijan, Margilan, and Namangan uyezds)',
        'Syr Darya Oblast (Aulie-Ata / Talas uyezd)',
        'Centers of the 1916 popular uprising (Kanat Ybyke uulu, Möküsh Shabdan uulu, etc.)',
      ],
      culturalTraditionsNote:
        'Earliest Kyrgyz photographs (1906–1908), first printed books in Kyrgyz (1911–1914), and artistry of literate and improvisational akyns (Toktogul, Togolok Moldo, Jenijok, Barpy).',
      territories: [
        'Pishpek and Przhevalsk (Karakol) uyezds — Semirechye Oblast',
        'Osh, Andijan (Jalal-Abad/Ketmen-Töbö), Namangan uyezds — Fergana Oblast',
        'Talas Valley (Aulie-Ata uyezd — Syr Darya Oblast)',
      ],
      territoryDescription:
        'Though administratively partitioned into three separate oblasts, cultural and economic unity across the Kyrgyz population endured.',
      keyHighlights: [
        '1876 peace diplomacy of Kurmanjan Datka in Alai and her 1906 archival photographs',
        '1911–1914 first Kyrgyz printed books ("Kyssa-i Zilzala," "Tarykh-i Kyrgyz Shabdania")',
        '1916 National Liberation Uprising (Ürkün)',
      ],
      events: {
        'rus-alai-1876': {
          dateLabel: '1876 (Summer–Autumn)',
          title: 'Peace diplomacy of Kurmanjan Datka',
          summary:
            'After the fall of the Kokand Khanate, to halt bloodshed in Alai, Kurmanjan Datka conducted honorable peace talks with the Russian military command.',
          details: [
            'General M. D. Skobelev received the "Queen of Alai" with deep respect and guaranteed internal self-rule for the Alai Kyrgyz.',
            'In 1906, C. G. Mannerheim captured her authentic photographic portraits in Alai.',
          ],
          significance:
            'An exemplar of statecraft wisdom that saved her people without bloodshed.',
          consequences:
            'The Alai Kyrgyz were spared devastation, preserving internal community life and commercial ties.',
          imageCaption: 'Kurmanjan Datka on horseback, 1906 (C. G. Mannerheim Archive)',
          location: 'Osh Region · Alai Valley',
          relatedFigures: ['Kurmanjan Datka'],
          sourceNote: 'C. G. Mannerheim Archive (National Museum of Finland)',
        },
        'rus-books-1911': {
          dateLabel: '1911–1914',
          title: 'Publication of the first Kyrgyz printed books',
          summary:
            'Moldo Kylych’s "Kyssa-i Zilzala" (1911), Ishenaaly Arabaev’s "Alifba" primer (1911), and Osmonaaly Sydykov’s history books (1913–1914) appeared in print.',
          details: [
            'Shabdan Baatyr opened the new-method "Madrasa Shabdania" school in Chong-Kemin.',
            'In the same years, Toktogul Satylganov, Togolok Moldo, Jenijok, and Barpy elevated folk poetry to new heights.',
          ],
          significance:
            'Dawn of Kyrgyz book printing, historiography, and the national enlightenment movement.',
          consequences:
            'New-method schools educated the first generation of national intelligentsia, laying the intellectual groundwork for the 1924 newspaper "Erkin-Too" and state autonomy.',
          imageCaption: 'Cover of the 1911 book "Kyssa-i Zilzala"',
          location: 'Ufa · Kazan · Chong-Kemin',
          relatedFigures: ['Moldo Kylych', 'Shabdan Baatyr', 'Toktogul Satylganov'],
          sourceNote: 'Rare Books Collection, National Library of the KR',
        },
        'rus-urkun-1916': {
          dateLabel: '1916 (July–November)',
          title: '1916 National Liberation Uprising (Ürkün)',
          summary:
            'Triggered by the Tsar’s June 25 labor-mobilization decree and land seizures, the popular uprising was brutally suppressed, forcing thousands of Kyrgyz to flee across mountains into China.',
          details: [
            'Across Chuy, Kemin, Kochkor, and Issyk-Kul, leaders such as Kanat Ybyke uulu and Möküsh Shabdan uulu rallied the people.',
            'Fleeing punitive detachments, refugees suffered grave losses from frost and famine across the Bedel and Üzöngü-Kuush passes.',
          ],
          significance:
            'The most tragic chapter of the freedom struggle in Kyrgyz history; a memorial stands at Ata-Beyit.',
          consequences:
            'Northern Kyrgyzstan suffered severe demographic losses, and survivors began returning home only after 1917.',
          imageCaption: 'Monument at the Ata-Beyit Memorial Complex',
          location: 'Chuy · Issyk-Kul · Naryn · Tian Shan passes',
          relatedFigures: ['Kanat Ybyke uulu (Kanat Khan)', 'Möküsh Shabdan uulu'],
          sourceNote: 'Central State Archive of the KR 1916 collections (K. Usenbaev et al.)',
        },
      },
      figures: {
        'rus-kurmanjan': {
          name: 'Kurmanjan Datka Mamatbai kyzy',
          lifespanOrEra: '1811–1907',
          leadershipPeriod: '1862–1907 (Datka of the Alai Kyrgyz)',
          role: 'Queen of Alai, stateswoman, diplomat',
          summary:
            'Great stateswoman who governed the Alai Kyrgyz with wisdom for 45 years and safeguarded her people’s unity through bloodless peace diplomacy.',
          biographyNote: [
            'First woman ruler granted the high title "Datka" by both the Kokand court and the Emirate of Bukhara.',
            'Photographed at age 95 in 1906 by renowned explorer C. G. Mannerheim.',
          ],
          achievement:
            'Preserved peace in the Alai Valley and earned international esteem for the Kyrgyz people.',
          significance:
            'Revered in independent Kyrgyzstan as the "Queen of Alai," emblem of national unity and peace.',
          relatedEvents: ['1876 Alai peace negotiations'],
          sourceNote: 'C. G. Mannerheim Archive (1906), Central State Archive of the KR',
        },
        'rus-shabdan': {
          name: 'Shabdan Baatyr Jantai uulu',
          lifespanOrEra: '1839–1912',
          leadershipPeriod: 'Second half of 19th c. – 1912',
          role: 'Public and political leader, patron of enlightenment',
          summary:
            'Prominent figure who contributed greatly to peace in Chuy and Kemin, negotiations with the Russian administration, and founding the "Madrasa Shabdania" school.',
          biographyNote: [
            'Met Kurmanjan Datka during the 1876 Alai talks and helped facilitate peace.',
            'Through his patronage a madrasa opened in Chong-Kemin, and Osmonaaly Sydykov authored his history of the Kyrgyz.',
          ],
          achievement:
            'Promoted modern schooling and peace diplomacy in the Chuy Valley.',
          significance:
            'Early 20th-century folk leader and patron of national education.',
          relatedEvents: ['Opening of early schools', 'Assisting Alai peace talks'],
          sourceNote: '1908 original photo portrait, "Tarykh-i Kyrgyz Shabdania" (1914)',
        },
        'rus-toktogul': {
          name: 'Toktogul Satylganov',
          lifespanOrEra: '1864–1933',
          leadershipPeriod: 'Late 19th c. – early 20th c. (people’s akyn)',
          role: 'Great improvisational akyn, komuz virtuoso, thinker',
          summary:
            'Great improvisational poet who escaped tsarist exile and sang of popular longing for liberty, social justice, and philosophical wisdom.',
          biographyNote: [
            'Wrongfully exiled to Siberia in 1898, he escaped around 1910 and returned home to Ketmen-Töbö.',
            'Works such as "Alymkan," "Kosh Apake," "Nasyyat," and "Toguz Kairyk" form the golden treasury of Kyrgyz music.',
          ],
          achievement:
            'Elevated akyn improvisation and komuz performance to classical mastery.',
          significance:
            'Today the Kyrgyz National Philharmonic and State Prize bear his name.',
          relatedEvents: ['1898 exile and era of the akyns'],
          sourceNote: 'State Film, Photo & Audio Archive of the KR',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Traditional Clothing',
          summary:
            'National kalpak, elechek, and chapan remained standard, while wealthy notables and volost heads combined European fabrics, gold-and-silver medals, and fur ichik coats.',
          details: [
            'Authentic 1906–1908 photographs clearly show Kurmanjan Datka’s white elechek and Shabdan Baatyr’s velvet chapan.',
            'Handwoven taar wool coats and felt kalpaks prevailed in rural areas.',
          ],
          evidenceNote: 'Authentic 1906–1908 archival photographs.',
          imageCaption: 'National attire captured in an authentic 1906 archival photograph',
        },
        housing: {
          title: 'Yurts and Early Village and Town Houses',
          summary:
            'Most people pitched yurts at summer and winter pastures, while single-story baked-brick and timber houses, bazaars, and madrasas multiplied in Pishpek, Karakol, and Osh.',
          details: [
            'The 1906 Alai photographs taken before a yurt documented authentic dwelling construction.',
            'Some volost chiefs began building Russian-style windowed timber/adobe homes at winter quarters.',
          ],
          evidenceNote: '1906 Mannerheim photo archive and Pishpek town plans.',
          imageCaption: 'Yurt in the Alai Valley, 1906',
        },
        food: {
          title: 'Food and Samovar Culture',
          summary:
            'Tea, samovars, sugar, potatoes, and urban bread-baking ovens began joining traditional meat and kumis spreads.',
          details: [
            'Apple orchards, beekeeping, and new vegetables spread in Karakol and Pishpek.',
            'Kumis, bozo, kurut, and beshbarmak remained core national foods.',
          ],
          evidenceNote: 'Accounts of S. M. Dudin and P. P. Semenov-Tyan-Shansky.',
          imageCaption: 'Valleys of agriculture and horticulture',
        },
        traditions: {
          title: 'Customs and Grand Memorial Feasts',
          summary:
            'Lavish memorial feasts (ash) drawing thousands for prominent leaders (such as Shabdan Baatyr’s 1912 ash), horse races, kök börü, and aitysh contests were held.',
          details: [
            'Alongside equestrian games, renowned manaschys and akyns such as Sagymbai and Togolok Moldo performed.',
            'Blessing rituals ("bata berüü") and councils of elders guided social order.',
          ],
          evidenceNote: 'Contemporary accounts of Shabdan Baatyr’s 1912 memorial feast.',
          imageCaption: 'Archival portrait of Shabdan Baatyr, 1908',
        },
        cultureReligion: {
          title: 'Culture, Printed Publications, and Schools',
          summary:
            'New-method ("usuli jadid") Arabic-script schools, madrasas, and Russian-native schools educated a literate young generation.',
          details: [
            'Between 1911 and 1914 the first printed books of Kyrgyz history and poetry appeared.',
            'Russian artists and scholars first transcribed and published Kyrgyz music and the Epic of Manas (V. V. Radlov et al.).',
          ],
          evidenceNote: '"Kyssa-i Zilzala" (1911), V. V. Radlov’s 1885 edition.',
          imageCaption: 'Moldo Kylych’s 1911 printed book',
        },
        economyCrafts: {
          title: 'Economy, Trade, and Crafts',
          summary:
            'Pastoralism shifted toward semi-sedentary haymaking (scythes), arable farming, postal-road commerce, and wool-and-hide exports.',
          details: [
            'Tanneries, oil presses, and flour mills opened in Pishpek, Tokmok, Karakol, and Osh.',
            'However, confiscating prime irrigated land for settlers ("Resettlement Administration") provoked sharp resentment.',
          ],
          evidenceNote: 'Turkestan Statistical Yearbooks (1890–1915).',
          imageCaption: 'Valleys undergoing settlement and agricultural growth',
        },
        tools: {
          title: 'Tools and Technology',
          summary:
            'Iron-toothed harrows, scythes, factory sewing machines, samovars, and early printing and photography technologies arrived.',
          details: [
            'Postal-telegraph lines connected cities, speeding communication between Pishpek and Tashkent.',
            'Manufactured goods appeared alongside traditional tools for crafting komuz and shyrdak.',
          ],
          evidenceNote: 'Turkestan regional museum collections.',
          imageCaption: 'Archival photograph of Toktogul Satylganov with a komuz',
        },
        military: {
          title: 'Military Status and the 1916 People’s Detachments',
          summary:
            'Kyrgyz were exempt from regular tsarist conscription, yet during the 1916 uprising against rear-labor drafting, people’s detachments armed themselves with lances, aibalta axes, and old muskets.',
          details: [
            'Due to stark disparity in weaponry, the uprising was severely suppressed by tsarist troops.',
            'At the same time, certain figures within Kyrgyz society strove to pursue peaceful negotiations.',
          ],
          evidenceNote: 'Archival case files on the 1916 uprising.',
          imageCaption: 'Memorial dedicated to victims of the 1916 Ürkün',
        },
      },
      locations: {
        'loc-alai-1906': {
          name: 'Alai (Gülchö, Mady) – Land of Kurmanjan Datka',
          modernName: 'Alai District, Osh Region',
          region: 'Osh Region',
          description:
            'Valley where the 1876 peace talks and 1906 archival photographs took place.',
        },
        'loc-ata-beyit-1916': {
          name: 'Ata-Beyit (1916 Ürkün Memorial)',
          modernName: 'Alamüdün District, Chuy Region',
          region: 'Chuy Region',
          description:
            'Memorial raised in memory of those who perished in the 1916 liberation uprising.',
        },
      },
      gallery: {
        'imp-g1': {
          title: 'Kurmanjan Datka on Horseback (1906)',
          caption: 'Kurmanjan Datka on horseback, 1906 (C. G. Mannerheim Archive)',
          explanation:
            'Documentary photograph of global significance taken when the Queen of Alai was 95 years old.',
          yearOrPeriod: '1906',
        },
        'imp-g2': {
          title: 'Shabdan Baatyr (1908)',
          caption: '1908 archival portrait of Shabdan Baatyr',
          explanation:
            'Lifetime photograph of the respected leader of the Chuy–Kemin region.',
          yearOrPeriod: '1908',
        },
        'imp-g3': {
          title: 'Before the Yurt (1906)',
          caption: 'Kurmanjan Datka with descendants beside her yurt, 1906',
          explanation:
            'Photograph faithfully capturing daily life and attire of the Alai Kyrgyz in the early 20th century.',
          yearOrPeriod: '1906',
        },
        'imp-g4': {
          title: '"Kyssa-i Zilzala" (1911)',
          caption: 'Cover of Moldo Kylych’s 1911 printed book',
          explanation:
            'First literary work printed in the Kyrgyz language using Arabic script.',
          yearOrPeriod: '1911',
        },
      },
      facts: [
        'Photographs of Kurmanjan Datka taken by Carl Gustaf Mannerheim in 1906 are preserved to this day in the National Museum of Finland.',
        'Moldo Kylych wrote the poem "Kyssa-i Zilzala" about the 1911 magnitude-8.2 Chong-Kemin earthquake and published it in Kazan that same year.',
      ],
      sources: [
        {
          title: 'C. G. Mannerheim — "Across Asia from West to East" Diary (1906–1908)',
          note: 'Journey to Alai, meeting with Kurmanjan Datka, and photographs.',
        },
        {
          title: '"The 1916 Uprising in Kyrgyzstan" (Archival Document Collection)',
          note: 'Chronicle of the 1916 National Liberation Uprising.',
        },
        {
          title: 'Osmonaaly Sydykov — "Tarykh-i Kyrgyz Shabdania" (Ufa, 1914)',
          note: 'One of the first national historical works printed in Kyrgyz.',
        },
      ],
    },
  },
  'soviet-period': {
    RU: {
      title: 'Советская эпоха',
      shortTitle: 'Советская эпоха',
      exhibitionSubtitle:
        'От автономии 1924 г. к Киргизской ССР 1936 г., от трагедии «Ата-Бейита» к Великой Победе и «Киргизскому чуду»',
      periodLabel: '1917–1991 годы',
      startYearLabel: '1917 г.',
      endYearLabel: '1991 г.',
      chronologyNote:
        'События 14 октября 1924 г., Киргизской АССР 1926 г., Киргизской ССР 1936 г., репрессий 1937–1938 гг., войны 1941–1945 гг. и культурного подъёма подтверждены точными государственными документами.',
      ethnicContinuityNote:
        'При национально-государственном размежевании 1924 года северные и южные территории современного Кыргызстана были объединены в единую автономию, преобразованную в 1936 г. в союзную республику. Литературный кыргызский язык, национальная печать, наука и образование и промышленная инфраструктура сложились именно в этот период.',
      summary:
        'Образование национальной автономии (1924) и Киргизской ССР (1936), просветительский подвиг национальной интеллигенции, трагедия политических репрессий 1937–1938 гг. («Ата-Бейит»), вклад в Великую Победу и золотой век культуры — «Киргизское чудо».',
      overview: [
        'После сложного послереволюционного периода 1917 года 14 октября 1924 года была образована Кара-Киргизская автономная область, определившая современные административно-территориальные границы кыргызского народа. 7 ноября в Ташкенте вышла первая кыргызская газета «Эркин-Тоо», в 1926 году была образована Киргизская АССР, а 5 декабря 1936 года — Киргизская ССР.',
        'Первое поколение интеллигенции во главе с Абдыкеримом Сыдыковым, Жусупом Абдрахмановым, Ишенаалы Арабаевым и Касымом Тыныстановым ликвидировало неграмотность и основало науку, театр и университеты — к сожалению, 137 её представителей были расстреляны в 1937–1938 гг. в Чон-Таше («Ата-Бейит»). В 1941–1945 гг. более 360 тысяч кыргызстанцев отправились на фронт, 73 воина стали Героями Советского Союза. В 1950–1980-х гг. Чингиз Айтматов, Саякбай Каралаев, Толомуш Океев и Бюбюсара Бейшеналиева прославили кыргызскую культуру на весь мир.',
      ],
      politicalSituation:
        'Киргизская ССР являлась союзной республикой в составе СССР с однопартийной системой управления (КПСС / Компартия Киргизии); одновременно были созданы республиканские министерства, Академия наук (1954), промышленная и аграрная инфраструктура.',
      politiesAndTribes: [
        'Кара-Киргизская автономная область (1924–1925) -> Киргизская АО (1925–1926)',
        'Киргизская АССР (1926–1936) -> Киргизская Советская Социалистическая Республика (1936–1991)',
        'Фрунзе (столица в 1926–1991 гг. — бывший Пишпек, нынешний Бишкек)',
      ],
      culturalTraditionsNote:
        'Запись трилогии «Манас» на бумагу (Сагымбай Орозбаков, Саякбай Каралаев), кыргызская профессиональная литература, театр оперы и балета, киношкола «Киргизского чуда» и энциклопедическое книгоиздание.',
      territories: [
        'Территориальные границы Киргизской ССР, утверждённые в 1924–1936 гг.',
        'Фрунзе (Бишкек) — политический, научный и промышленный центр',
        'Ошская, Джалал-Абадская, Нарынская, Таласская, Иссык-Кульская области (промышленность, ГЭС, сельское хозяйство)',
      ],
      territoryDescription:
        'В результате национально-государственного размежевания 1924 года были в основном определены внешние границы современного Кыргызстана и объединены в единую республику.',
      keyHighlights: [
        '14 октября 1924 г. — Кара-Киргизская АО и газета «Эркин-Тоо» 7 ноября',
        '1937–1938 гг. — политические репрессии и трагедия «Ата-Бейита»',
        'Вклад в Великую Победу 1941–1945 гг. и «Киргизское чудо» во главе с Ч. Айтматовым',
      ],
      events: {
        'sov-autonomy-1924': {
          dateLabel: '14 октября 1924 г. · 1926 · 1936',
          title: 'Образование Кара-Киргизской АО (1924) и Киргизской ССР (1936)',
          summary:
            'В ходе национально-территориального размежевания кыргызский народ обрёл современную государственную автономию, а в 1936 году получил статус союзной республики.',
          details: [
            '7 ноября 1924 г. вышла газета «Эркин-Тоо», положившая начало истории кыргызской национальной печати.',
            'Абдыкерим Сыдыков, Жусуп Абдрахманов, Ишенаалы Арабаев и Касым Тыныстанов заложили основы государственности и образования.',
          ],
          significance:
            'Формирование территориальной целостности, столицы и системы науки и образования современного Кыргызстана.',
          consequences:
            'Кыргызские земли, ранее входившие в три разные области, объединились в единое государственное образование, была ликвидирована массовая неграмотность и сформировалась современная столица.',
          imageCaption: 'Касым Тыныстанов с членами комитета нового алфавита, 1926 г.',
          location: 'Пишпек / Фрунзе · Ташкент',
          relatedFigures: ['Жусуп Абдрахманов', 'Касым Тыныстанов', 'Абдыкерим Сыдыков'],
          sourceNote: 'Государственные акты ЦГА КР 1924–1936 гг.',
        },
        'sov-repressions-1937': {
          dateLabel: '1937–1938 годы (5–8 ноября 1938 г.)',
          title: 'Политические репрессии и трагедия «Ата-Бейита»',
          summary:
            'В годы сталинских репрессий 137 выдающихся деятелей, строивших кыргызскую государственность, были расстреляны в Чон-Таше, а в 1991 году их останки перезахоронили в мемориале «Ата-Бейит».',
          details: [
            'Среди погибших были Жусуп Абдрахманов, Касым Тыныстанов, Тёрёкул Айтматов, Иманалы Айдарбеков и Баялы Исакеев.',
            'В 1990–1991 гг. при раскопках в Чон-Таше останки были обнаружены, и историческая справедливость восторжествовала.',
          ],
          significance:
            'Несмотря на уничтожение национальной интеллигенции, её государственное наследие сохранилось.',
          consequences:
            'Хотя целое поколение создателей государственности было потеряно, после перезахоронения в «Ата-Бейите» в 1991 г. их имена были возвращены в историю суверенного Кыргызстана.',
          imageCaption: 'Национальный историко-мемориальный комплекс «Ата-Бейит»',
          location: 'Чуйская область · село Чон-Таш',
          relatedFigures: ['Жусуп Абдрахманов', 'Касым Тыныстанов', 'Тёрёкул Айтматов'],
          sourceNote: 'Архив мемориального музея «Ата-Бейит»',
        },
        'sov-wwii-and-culture': {
          dateLabel: '1941–1945 · 1960–1980-е гг.',
          title: 'Вклад в Великую Победу, «Киргизское чудо» и эпоха Чингиза Айтматова',
          summary:
            'В 1941–1945 гг. свыше 360 тысяч кыргызстанцев сражались на фронте, а в послевоенные годы кыргызская литература, театр, искусство манасчы и кинематограф обрели мировое признание.',
          details: [
            'Герои Дуйшенкул Шопоков, Чолпонбай Тулебердиев и Исмаилбек Таранчиев совершили бессмертные подвиги.',
            'В 1960–1980-х гг. произведения Чингиза Айтматова и фильмы Т. Океева и Б. Шамшиева создали феномен «Киргизского чуда».',
          ],
          significance:
            'Превращение Кыргызстана в образованное, культурно развитое современное общество.',
          consequences:
            'Академия наук, университеты, каскад ГЭС и мировая литературно-кинематографическая школа создали социально-культурный фундамент, готовый к независимости 1991 года.',
          imageCaption: 'Кыргызские писатели и поэты, 1946 г.',
          location: 'Фрунзе (Бишкек) · Киргизская ССР',
          relatedFigures: ['Чингиз Айтматов', 'Саякбай Каралаев', 'Алыкул Осмонов'],
          sourceNote: 'Кинофотофоноархив КР, НАН КР',
        },
      },
      figures: {
        'sov-tynystanov': {
          name: 'Касым Тыныстанов',
          lifespanOrEra: '1901–1938',
          leadershipPeriod: '1927–1930 гг. (нарком просвещения, профессор)',
          role: 'Первый кыргызский профессор, лингвист, поэт, государственный деятель',
          summary:
            'Выдающийся учёный и просветитель, реформировавший арабский алфавит, участвовавший в создании латинского алфавита и написавший первые кыргызские учебники.',
          biographyNote: [
            'В 1924 г. был одним из организаторов газеты «Эркин-Тоо», в 1926 г. выступил с докладом на Тюркологическом съезде в Баку.',
            'В 1938 г. был репрессирован и расстрелян; полностью реабилитирован в 1957–1988 гг.',
          ],
          achievement:
            'Заложил основы современного кыргызского литературного языка, грамматики и письменной поэзии.',
          significance:
            'Сегодня его имя носят Иссык-Кульский государственный университет и банкнота достоинством 10 сомов.',
          relatedEvents: ['Образование Кара-Киргизской АО (1924)', 'Репрессии 1937–1938 гг.'],
          sourceNote: 'Архив Бакинского тюркологического съезда 1926 г.',
        },
        'sov-karalaev': {
          name: 'Саякбай Каралаев',
          lifespanOrEra: '1894–1971',
          leadershipPeriod: '1930–1971 гг. (Народный артист КР, великий манасчы)',
          role: 'Великий манасчы — «Гомер XX века»',
          summary:
            'Гениальный манасчы, записавший свыше 500 тысяч строк трилогии «Манас», «Семетей», «Сейтек» и сохранивший национальный устный эпос.',
          biographyNote: [
            'С 1930-х годов работал в филармонии и объехал всю страну, сказывая «Манас».',
            'Аудио- и кинозаписи с его голосом составляют ядро национальной духовной сокровищницы.',
          ],
          achievement:
            'Передал будущим поколениям самый объёмный вариант мировой устной эпической традиции.',
          significance:
            'Высочайшая вершина кыргызского искусства манасчы в XX веке.',
          relatedEvents: ['Запись эпоса «Манас» в 1930–1960-х гг.'],
          sourceNote: 'Архивное фото 1954 г., Фонд рукописей НАН КР',
        },
        'sov-osmonov': {
          name: 'Алыкул Осмонов',
          lifespanOrEra: '1915–1950',
          leadershipPeriod: '1935–1950 гг. (классик кыргызской поэзии)',
          role: 'Великий поэт-лирик, драматург, переводчик',
          summary:
            'Поэт, поднявший кыргызскую поэзию до философской глубины и создавший бессмертные стихи «Ысык-Кёль», «Ата журт», «Махабат».',
          biographyNote: [
            'Обучался во Фрунзенском педтехникуме и за короткую 35-летнюю жизнь вывел национальную лирику на новый уровень.',
            'На уровне шедевра перевёл поэму Шота Руставели «Витязь в тигровой шкуре».',
          ],
          achievement:
            'Вывел современную личностную лирику в кыргызской поэзии на классическую высоту.',
          significance:
            'Великий поэт, чей портрет изображён на национальной банкноте в 200 сомов.',
          relatedEvents: ['Подъём кыргызской литературы XX века'],
          sourceNote: 'Дом-музей Алыкула Осмонова (Бишкек)',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Традиционная и современная одежда',
          summary:
            'Если в городах, школах и университетах распространились европейские костюмы и платья, то в сёлах и на праздниках сохранялись ак калпак, элечек и чапан.',
          details: [
            'На снимках 1926 г. видно, как интеллигенция носила френчи, костюмы и галстуки, а на фото 1946–1968 гг. у писателей и поэтов сохранились калпак и чапан.',
            'На сцене театров и филармонии прославлялись сценические костюмы с национальным орнаментом.',
          ],
          evidenceNote: 'Подлинные архивные фотографии 1926, 1946 и 1968 годов.',
          imageCaption: 'Культура одежды кыргызских писателей 1946 года',
        },
        housing: {
          title: 'Градостроительство, многоэтажные дома и колхозы',
          summary:
            'Во Фрунзе, Оше и Джалал-Абаде возводились неоклассические и модернистские здания (Филармония, Театр оперы и балета, Академия наук), а в сёлах — типовые жилые дома.',
          details: [
            'Сёла были электрифицированы, построены школы, библиотеки, больницы и дома культуры.',
            'При этом горные чабаны при выезде на джайлоо продолжали пользоваться юртой.',
          ],
          evidenceNote: 'Градостроительный архив Фрунзе и Филармония им. Токтогула.',
          imageCaption: 'Национальная филармония имени Т. Сатылганова в Бишкеке',
        },
        food: {
          title: 'Питание и общественные столовые',
          summary:
            'Сохранились национальные блюда из мяса, кумыс и боорсоки, к которым широко добавились борщ, манты, лагман, чай с консервами и заводская выпечка.',
          details: [
            'В городах появились чайханы, студенческие столовые и хлебозаводы.',
            'В каждом доме праздничный достархан для гостей дополнялся национальными угощениями.',
          ],
          evidenceNote: 'Этнографические записи второй половины XX века.',
          imageCaption: 'Культурные общественные центры Кыргызстана',
        },
        traditions: {
          title: 'Обычаи и общественная жизнь',
          summary:
            'Всеобщее образование, чтение книг, посещение театров и кино вошли в число новых традиций при сохранении народных обрядов тушоо кесюю, той и аш.',
          details: [
            'В кинотеатрах смотрели фильмы «Белый пароход», «Первый учитель», «Уркуя», что укрепляло гордость за национальную культуру.',
            'На слётах животноводов проводились национальные конные игры.',
          ],
          evidenceNote: 'Кинофотофоноархив КР.',
          imageCaption: 'Саякбай Каралаев и Чингиз Айтматов, 1968 г.',
        },
        cultureReligion: {
          title: 'Культура, наука и просвещение',
          summary:
            'Киргизская ССР достигла всеобщей грамотности; расцвели Национальный университет (1951), Академия наук (1954), союзы писателей, художников и композиторов.',
          details: [
            'Несмотря на ограничения религиозных институтов советской атеистической политикой, народные духовные ценности («Манас», санжыра, семейные традиции) сохранялись.',
            'В 1960–1980-х гг. творили такие классики, как Ч. Айтматов, Т. Сыдыкбеков, Т. Касымбеков, А. Малдыбаев, Г. Айтиев, С. Чокморов.',
          ],
          evidenceNote: 'Архивы НАН КР и Национальной библиотеки.',
          imageCaption: 'Классики кыргызской литературы 1946 года',
        },
        economyCrafts: {
          title: 'Экономика: индустрия, ГЭС и сельское хозяйство',
          summary:
            'Развивались Токтогульская и Курпсайская ГЭС, машиностроение, лёгкая промышленность, угольно-сурьмяная добыча и горное овцеводство с миллионами голов скота.',
          details: [
            'На горных реках был построен каскад крупных гидроэлектростанций, полностью электрифицировавший республику.',
            'Тонкорунная шерсть, мясо, табак, хлопок и сахарная свёкла Кыргызстана входили в общесоюзную экономику.',
          ],
          evidenceNote: 'Статистические архивы ЦГА КР.',
          imageCaption: 'Дом культуры имени Токтогула — советская общественная архитектура',
        },
        tools: {
          title: 'Техника, транспорт и научное оборудование',
          summary:
            'Тракторы, комбайны, автотранспорт, радио и телевидение (1958), типографии, кинокамеры и лабораторные приборы преобразили повседневную жизнь.',
          details: [
            'Высокогорная автодорога Бишкек–Ош (с тоннелем через Тёо-Ашуу, 1960-е гг.) соединила север и юг страны.',
            'В типографиях миллионными тиражами издавались книги на кыргызском языке.',
          ],
          evidenceNote: 'Республиканский архив техники и дорожного строительства.',
          imageCaption: 'Становление письменной и печатной культуры, 1926 г.',
        },
        military: {
          title: 'Военное участие (фронтовой подвиг 1941–1945 гг.)',
          summary:
            'В рядах Советской армии в 385-й дивизии и 316-й Панфиловской дивизии кыргызстанцы сражались от Москвы до Берлина.',
          details: [
            'В историю вошёл подвиг 28 героев-панфиловцев под Москвой (в их числе Дуйшенкул Шопоков, Николай Ананьев, Иван Москаленко).',
            'Кыргызстан служил надёжным тылом, отправляя на фронт боеприпасы, обмундирование и продовольствие.',
          ],
          evidenceNote: 'Архивы Министерства обороны КР и Национального исторического музея.',
          imageCaption: 'Мемориал «Ата-Бейит», посвящённый жертвам XX века',
        },
      },
      locations: {
        'loc-ata-beyit-sov': {
          name: 'Мемориальный комплекс Ата-Бейит',
          modernName: 'Чон-Таш, Аламудунский район, Чуйская область',
          region: 'Чуйская область',
          description:
            'Священное место, где покоятся жертвы политических репрессий 1937–1938 гг. и Ч. Айтматов.',
        },
        'loc-philharmonic': {
          name: 'Культурные центры Бишкека (Фрунзе)',
          modernName: 'Город Бишкек',
          region: 'Город Бишкек',
          description:
            'Национальная филармония им. Т. Сатылганова, НАН и музеи.',
        },
      },
      gallery: {
        'sov-g1': {
          title: 'Комитет нового алфавита (1926)',
          caption: 'Касым Тыныстанов и первая интеллигенция, 1926 г.',
          explanation:
            'Историческая фотография периода реформирования кыргызской письменности и создания учебников.',
          yearOrPeriod: '1926 г.',
        },
        'sov-g2': {
          title: 'Кыргызские писатели (1946)',
          caption: 'А. Токомбаев, Т. Сыдыкбеков, А. Осмонов и др., 1946 г.',
          explanation:
            'Снимок золотого поколения послевоенной кыргызской литературы в Бишкеке.',
          yearOrPeriod: '1946 г.',
        },
        'sov-g3': {
          title: 'Саякбай Каралаев и Чингиз Айтматов (1968)',
          caption: 'С. Каралаев и Ч. Айтматов, 1968 г.',
          explanation:
            'Совместная историческая фотография великого манасчы и великого писателя.',
          yearOrPeriod: '1968 г.',
        },
        'sov-g4': {
          title: 'Мемориал Ата-Бейит',
          caption: 'Мемориальный комплекс «Ата-Бейит» в Чон-Таше',
          explanation:
            'Национальный памятник, где перезахоронены останки жертв репрессий 1937–1938 гг.',
          yearOrPeriod: '1938 / 1991 г.',
        },
      },
      facts: [
        'В первом номере газеты «Эркин-Тоо», вышедшем 7 ноября 1924 года, были опубликованы материалы Касыма Тыныстанова и Сыдыка Карачева.',
        'Дом-музей Алыкула Осмонова в Бишкеке и сегодня хранит личную библиотеку и рукописи поэта.',
      ],
      sources: [
        {
          title: '«История Кыргызстана. XX век (1917–1991)» — издание НАН КР',
          note: 'Автономия, индустриализация, репрессии, война и история культуры.',
        },
        {
          title: 'Центральный государственный архив кинофотофонодокументов КР',
          note: 'Подлинные архивные фотографии и кинохроники XX века.',
        },
      ],
    },
    EN: {
      title: 'Soviet Period',
      shortTitle: 'Soviet Era',
      exhibitionSubtitle:
        'From the 1924 autonomy to the 1936 Kirghiz SSR, from the Ata-Beyit tragedy to Victory and the "Kyrgyz Miracle"',
      periodLabel: '1917–1991',
      startYearLabel: '1917',
      endYearLabel: '1991',
      chronologyNote:
        'Events of October 14, 1924, the 1926 Kirghiz ASSR, 1936 Kirghiz SSR, 1937–1938 purges, 1941–1945 war, and cultural renaissance are attested by official state documents.',
      ethnicContinuityNote:
        'During the 1924 national-territorial delimitation, northern and southern parts of modern Kyrgyzstan were united into a single autonomous entity that became a union republic in 1936. Literary Kyrgyz, national print media, scholarship, and industrial infrastructure took shape during this era.',
      summary:
        'Establishment of national autonomy (1924) and the Kirghiz SSR (1936), the enlightenment achievement of early intelligentsia, the 1937–1938 Great Purge tragedy (Ata-Beyit), World War II contribution, and the cultural golden age known as the "Kyrgyz Miracle."',
      overview: [
        'Following the turbulent aftermath of 1917, the Kara-Kyrgyz Autonomous Oblast was created on October 14, 1924, defining the modern administrative borders of the Kyrgyz people. On November 7 the first Kyrgyz newspaper "Erkin-Too" appeared in Tashkent; in 1926 the Kirghiz ASSR was formed, and on December 5, 1936 the Kirghiz SSR.',
        'Pioneer intellectuals led by Abdykerim Sydykov, Jusup Abdrakhmanov, Ishenaaly Arabaev, and Kasym Tynystanov eradicated illiteracy and founded universities, science, and theater — tragically, 137 of them were executed at Chong-Tash in 1937–1938 (Ata-Beyit). In 1941–1945 over 360,000 people from Kyrgyzstan served at the front, with 73 named Heroes of the Soviet Union. From the 1950s to 1980s, Chingiz Aitmatov, Sayakbai Karalaev, Tolomush Okeev, and Bubusara Beishenalieva brought Kyrgyz culture global acclaim.',
      ],
      politicalSituation:
        'The Kirghiz SSR functioned as a union republic inside the USSR under a single-party system (CPSU / Communist Party of Kirghizia), while simultaneously developing republic ministries, an Academy of Sciences (1954), and industrial and agricultural infrastructure.',
      politiesAndTribes: [
        'Kara-Kyrgyz Autonomous Oblast (1924–1925) -> Kirghiz AO (1925–1926)',
        'Kirghiz ASSR (1926–1936) -> Kirghiz Soviet Socialist Republic (1936–1991)',
        'Frunze (capital 1926–1991 — formerly Pishpek, today Bishkek)',
      ],
      culturalTraditionsNote:
        'Transcription of the "Manas" trilogy (Sagymbai Orozbakov, Sayakbai Karalaev), professional Kyrgyz literature, opera and ballet theater, the "Kyrgyz Miracle" cinema school, and encyclopedic publishing.',
      territories: [
        'Territorial boundaries of the Kirghiz SSR established in 1924–1936',
        'Frunze (Bishkek) — political, scientific, and industrial capital',
        'Osh, Jalal-Abad, Naryn, Talas, Issyk-Kul regions (industry, hydropower, agriculture)',
      ],
      territoryDescription:
        'Through the 1924 national-state delimitation, modern Kyrgyzstan’s external borders were largely fixed and consolidated into a single republic.',
      keyHighlights: [
        'October 14, 1924 — Kara-Kyrgyz AO and November 7 issue of "Erkin-Too"',
        '1937–1938 — Political purges and the Ata-Beyit tragedy',
        '1941–1945 World War II contribution and the "Kyrgyz Miracle" led by Ch. Aitmatov',
      ],
      events: {
        'sov-autonomy-1924': {
          dateLabel: 'October 14, 1924 · 1926 · 1936',
          title: 'Formation of the Kara-Kyrgyz AO (1924) and Kirghiz SSR (1936)',
          summary:
            'Through national-territorial delimitation, the Kyrgyz gained modern state autonomy, attaining union-republic status in 1936.',
          details: [
            'On November 7, 1924, "Erkin-Too" launched the history of Kyrgyz national print journalism.',
            'Abdykerim Sydykov, Jusup Abdrakhmanov, Ishenaaly Arabaev, and Kasym Tynystanov built state institutions and public education.',
          ],
          significance:
            'Establishment of modern Kyrgyzstan’s territorial unity, capital city, and educational-scientific system.',
          consequences:
            'Kyrgyz lands previously split across three provinces united into one state entity, mass illiteracy was overcome, and a modern capital emerged.',
          imageCaption: 'Kasym Tynystanov with members of the New Alphabet Committee, 1926',
          location: 'Pishpek / Frunze · Tashkent',
          relatedFigures: ['Jusup Abdrakhmanov', 'Kasym Tynystanov', 'Abdykerim Sydykov'],
          sourceNote: 'Central State Archive of the KR, 1924–1936 state acts',
        },
        'sov-repressions-1937': {
          dateLabel: '1937–1938 (November 5–8, 1938)',
          title: 'Political Purges and the "Ata-Beyit" Tragedy',
          summary:
            'During Stalinist repressions, 137 distinguished builders of Kyrgyz statehood were executed at Chong-Tash and reburied in 1991 at the Ata-Beyit Memorial.',
          details: [
            'Victims included Jusup Abdrakhmanov, Kasym Tynystanov, Torokul Aitmatov, Imanaly Aidarbekov, and Bayaly Isakeev.',
            'Excavations in Chong-Tash in 1990–1991 uncovered their remains, restoring historical justice.',
          ],
          significance:
            'Despite the destruction of the founding intelligentsia, their state-building legacy endured.',
          consequences:
            'Though an entire generation of founders was lost, following reburial at Ata-Beyit in 1991 their names returned to honor in sovereign Kyrgyzstan.',
          imageCaption: 'Ata-Beyit National Historical Memorial Complex',
          location: 'Chuy Region · Chong-Tash village',
          relatedFigures: ['Jusup Abdrakhmanov', 'Kasym Tynystanov', 'Torokul Aitmatov'],
          sourceNote: 'Ata-Beyit Memorial Museum Archive',
        },
        'sov-wwii-and-culture': {
          dateLabel: '1941–1945 · 1960s–1980s',
          title: 'WWII Victory contribution, the "Kyrgyz Miracle," and Chingiz Aitmatov’s era',
          summary:
            'Over 360,000 citizens of Kyrgyzstan served in WWII (1941–1945), while postwar Kyrgyz literature, theater, manaschy art, and cinema won worldwide fame.',
          details: [
            'Heroes such as Duishenkul Shopokov, Cholponbai Tuleberdiev, and Ismailbek Taranchiev displayed unforgettable valor.',
            'In the 1960s–1980s, Chingiz Aitmatov’s novels and films by T. Okeev and B. Shamshiev forged the "Kyrgyz Miracle."',
          ],
          significance:
            'Transformation of Kyrgyzstan into a highly literate, culturally vibrant modern society.',
          consequences:
            'The Academy of Sciences, universities, hydropower cascades, and world-class literary and cinema traditions built the social-cultural foundation ready for 1991 independence.',
          imageCaption: 'Kyrgyz writers and poets, 1946',
          location: 'Frunze (Bishkek) · Kirghiz SSR',
          relatedFigures: ['Chingiz Aitmatov', 'Sayakbai Karalaev', 'Alykul Osmonov'],
          sourceNote: 'State Film, Photo & Audio Archive of the KR, NAS KR',
        },
      },
      figures: {
        'sov-tynystanov': {
          name: 'Kasym Tynystanov',
          lifespanOrEra: '1901–1938',
          leadershipPeriod: '1927–1930 (People’s Commissar of Education, Professor)',
          role: 'First Kyrgyz professor, linguist, poet, statesman',
          summary:
            'Outstanding scholar and educator who reformed the Arabic script, helped design the Latin alphabet, and authored the earliest Kyrgyz textbooks.',
          biographyNote: [
            'Co-founded the newspaper "Erkin-Too" in 1924 and presented a scholarly report at the 1926 Baku Turkological Congress.',
            'Executed during the 1938 purges and fully rehabilitated in 1957–1988.',
          ],
          achievement:
            'Laid the foundations of modern literary Kyrgyz, grammar, and written poetry.',
          significance:
            'Today Issyk-Kul State University and the 10-som banknote bear his name.',
          relatedEvents: ['Formation of the Kara-Kyrgyz AO (1924)', '1937–1938 political purges'],
          sourceNote: '1926 Baku Turkological Congress archive',
        },
        'sov-karalaev': {
          name: 'Sayakbai Karalaev',
          lifespanOrEra: '1894–1971',
          leadershipPeriod: '1930–1971 (People’s Artist of the KR, Great Manaschy)',
          role: 'Great Manaschy — "Homer of the 20th Century"',
          summary:
            'Brilliant epic reciter who recorded over 500,000 lines of the "Manas," "Semetei," and "Seitek" trilogy, preserving the national oral epic.',
          biographyNote: [
            'From the 1930s worked with the Philharmonic and toured the entire country reciting "Manas."',
            'Audio and film recordings of his voice form the core of the national spiritual treasury.',
          ],
          achievement:
            'Transmitted the largest recorded version of a living world oral epic to future generations.',
          significance:
            'Highest summit of Kyrgyz manaschy artistry in the 20th century.',
          relatedEvents: ['1930s–1960s recording of the Epic of Manas'],
          sourceNote: '1954 archival photo, NAS KR Manuscripts Fund',
        },
        'sov-osmonov': {
          name: 'Alykul Osmonov',
          lifespanOrEra: '1915–1950',
          leadershipPeriod: '1935–1950 (classical Kyrgyz poet)',
          role: 'Great lyric poet, playwright, translator',
          summary:
            'Poet who brought Kyrgyz poetry to deep philosophical maturity through timeless verses such as "Issyk-Kul," "Homeland," and "Love."',
          biographyNote: [
            'Trained at the Frunze Pedagogical College and in just 35 years raised national lyric poetry to classic heights.',
            'Produced a masterwork translation of Shota Rustaveli’s "The Knight in the Panther’s Skin."',
          ],
          achievement:
            'Elevated modern personal lyric poetry in Kyrgyz literature to classical stature.',
          significance:
            'Great poet depicted on Kyrgyzstan’s 200-som national banknote.',
          relatedEvents: ['20th-century rise of Kyrgyz literature'],
          sourceNote: 'Alykul Osmonov House-Museum (Bishkek)',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Traditional and Modern Attire',
          summary:
            'European suits and dresses became widespread in cities, schools, and universities, while the ak kalpak, elechek, and chapan remained cherished in rural areas and at celebrations.',
          details: [
            '1926 photos show intelligentsia wearing tunics, suits, and ties, whereas 1946–1968 photos of writers clearly preserve the kalpak and chapan.',
            'Stage costumes with traditional ornaments flourished in theaters and the Philharmonic.',
          ],
          evidenceNote: 'Authentic archival photographs from 1926, 1946, and 1968.',
          imageCaption: 'Attire culture of Kyrgyz writers in 1946',
        },
        housing: {
          title: 'Urban Architecture, Apartments, and Kolkhozes',
          summary:
            'Neoclassical and modernist landmarks (Philharmonic, Opera & Ballet Theater, Academy of Sciences) rose in Frunze, Osh, and Jalal-Abad alongside standardized village housing.',
          details: [
            'Villages were electrified and equipped with schools, libraries, hospitals, and houses of culture.',
            'Meanwhile, mountain herders continued using yurts when moving to summer pastures.',
          ],
          evidenceNote: 'Frunze urban planning archives and Toktogul Philharmonic.',
          imageCaption: 'T. Satylganov National Philharmonic in Bishkek',
        },
        food: {
          title: 'Food and Public Dining',
          summary:
            'National meat, kumis, and boorsok persisted alongside borscht, manti, lagman, packaged teas, and factory-baked bread.',
          details: [
            'Chaikhanas (teahouses), student canteens, and industrial bakeries appeared in towns.',
            'Family hospitality tables continued featuring classic national dishes.',
          ],
          evidenceNote: 'Ethnographic records of the second half of the 20th century.',
          imageCaption: 'Public cultural centers of Kyrgyzstan',
        },
        traditions: {
          title: 'Customs and Civic Life',
          summary:
            'Universal education, reading books, and attending theater and cinema became new traditions while life-cycle rites like tushoo kesüü, weddings, and memorial feasts endured.',
          details: [
            'Cinema classics like "The White Ship," "The First Teacher," and "Urkuya" fostered pride in national culture.',
            'Traditional equestrian games featured at agricultural assemblies.',
          ],
          evidenceNote: 'State Film, Photo & Audio Archive of the KR.',
          imageCaption: 'Sayakbai Karalaev and Chingiz Aitmatov, 1968',
        },
        cultureReligion: {
          title: 'Culture, Science, and Education',
          summary:
            'The Kirghiz SSR achieved near-universal literacy; the National University (1951), Academy of Sciences (1954), and unions of writers, artists, and composers thrived.',
          details: [
            'Although Soviet atheistic policies restricted religious institutions, folk spiritual values ("Manas," sanjyra, family customs) survived.',
            'From the 1960s–1980s, masters including Ch. Aitmatov, T. Sydykbekov, T. Kasymbekov, A. Maldybaev, G. Aitiev, and S. Chokmorov rose to fame.',
          ],
          evidenceNote: 'NAS KR and National Library archives.',
          imageCaption: 'Classics of Kyrgyz literature in 1946',
        },
        economyCrafts: {
          title: 'Economy: Industry, Hydropower, and Agriculture',
          summary:
            'Toktogul and Kurpsai hydropower stations, machine engineering, light industry, coal and antimony mining, and large-scale mountain sheep husbandry expanded.',
          details: [
            'Cascades of large hydroelectric plants built on mountain rivers achieved full electrification.',
            'Kyrgyzstan’s fine wool, meat, tobacco, cotton, and sugar beet supplied the wider Soviet economy.',
          ],
          evidenceNote: 'Central State Archive statistical records of the KR.',
          imageCaption: 'Toktogul House of Culture — Soviet civic architecture',
        },
        tools: {
          title: 'Machinery, Transport, and Scientific Equipment',
          summary:
            'Tractors, combine harvesters, motor transport, radio and television (1958), printing presses, film cameras, and lab instruments transformed daily life.',
          details: [
            'The high-mountain Bishkek–Osh highway (including the Töö-Ashuu tunnel, 1960s) linked northern and southern Kyrgyzstan.',
            'Printing houses issued Kyrgyz-language books in millions of copies.',
          ],
          evidenceNote: 'Republican archive of engineering and road construction.',
          imageCaption: 'Founding of written and print culture, 1926',
        },
        military: {
          title: 'Military Service (1941–1945 Frontline Valor)',
          summary:
            'Serving in Soviet units including the 385th Division and 316th Panfilov Division, troops from Kyrgyzstan fought from Moscow to Berlin.',
          details: [
            'The stand of the 28 Panfilov Guardsmen outside Moscow (including Duishenkul Shopokov, Nikolai Ananyev, and Ivan Moskalenko) entered history.',
            'Kyrgyzstan served as a vital home front supplying ammunition, uniforms, and food.',
          ],
          evidenceNote: 'Archives of the KR Ministry of Defense and National Historical Museum.',
          imageCaption: 'Ata-Beyit Memorial honoring 20th-century victims',
        },
      },
      locations: {
        'loc-ata-beyit-sov': {
          name: 'Ata-Beyit Memorial Complex',
          modernName: 'Chong-Tash, Alamüdün District, Chuy Region',
          region: 'Chuy Region',
          description:
            'Sacred resting place of victims of the 1937–1938 political purges and Chingiz Aitmatov.',
        },
        'loc-philharmonic': {
          name: 'Bishkek (Frunze) Cultural Centers',
          modernName: 'Bishkek City',
          region: 'Bishkek City',
          description:
            'T. Satylganov National Philharmonic, Academy of Sciences, and museums.',
        },
      },
      gallery: {
        'sov-g1': {
          title: 'New Alphabet Committee (1926)',
          caption: 'Kasym Tynystanov and pioneer intelligentsia, 1926',
          explanation:
            'Historical photograph from the period of Kyrgyz script reform and textbook creation.',
          yearOrPeriod: '1926',
        },
        'sov-g2': {
          title: 'Kyrgyz Writers (1946)',
          caption: 'A. Tokombaev, T. Sydykbekov, A. Osmonov et al., 1946',
          explanation:
            'Group portrait of the golden postwar generation of Kyrgyz literature in Bishkek.',
          yearOrPeriod: '1946',
        },
        'sov-g3': {
          title: 'Sayakbai Karalaev and Chingiz Aitmatov (1968)',
          caption: 'S. Karalaev and Ch. Aitmatov, 1968',
          explanation:
            'Historic joint photograph of the great manaschy and the renowned author.',
          yearOrPeriod: '1968',
        },
        'sov-g4': {
          title: 'Ata-Beyit Memorial',
          caption: 'Ata-Beyit Memorial Complex at Chong-Tash',
          explanation:
            'National monument where victims of the 1937–1938 purges were reinterred.',
          yearOrPeriod: '1938 / 1991',
        },
      },
      facts: [
        'The inaugural issue of "Erkin-Too" published on November 7, 1924 carried articles by Kasym Tynystanov and Sydyk Karachev.',
        'The Alykul Osmonov House-Museum in Bishkek still preserves the poet’s personal library and manuscripts.',
      ],
      sources: [
        {
          title: '"History of Kyrgyzstan: 20th Century (1917–1991)" — NAS KR Edition',
          note: 'Autonomy, industrialization, purges, WWII, and cultural history.',
        },
        {
          title: 'Central State Archive of Film, Photo & Sound Documents of the KR',
          note: 'Original 20th-century archival photographs and newsreels.',
        },
      ],
    },
  },
};
