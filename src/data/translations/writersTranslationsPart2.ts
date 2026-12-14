import type { WriterTranslationOverlay } from './writersTranslations';

export const WRITERS_TRANSLATIONS_PART2: Record<string, Record<'RU' | 'EN', WriterTranslationOverlay>> = {
  'togolok-moldo': {
    RU: {
      name: 'Тоголок Молдо (Байымбет Абдрахманов)',
      roleTitle: 'Письменный акын, баснописец, манасчи, народный просветитель',
      birthplace: 'Нарынская область, Ак-Талинский район, село Куртка',
      shortIntro:
        'Выдающийся поэт-просветитель, соединивший устную традицию с письменной культурой, мастер басен и сатиры, манасчи, записавший эпос «Манас».',
      biography: {
        overview: [
          'Тоголок Молдо — настоящее имя Байымбет Абдрахманов (1860–1942) — классик кыргызских акынов-письменников, баснописец, сатирик, сказитель-манасчи и просветитель.',
          'Прозвище «Тоголок Молдо» («Круглолицый мулла / грамотей») народ дал ему за доброту, грамотность и обучение крестьянских детей.',
        ],
        childhood:
          'Родился в 1860 году в селе Куртка в Ак-Тале. Его отец Абдрахман был певцом и комузистом, благодаря чему мальчик с детства полюбил слово и музыку.',
        education:
          'Обучился арабскому письму в аульной школе и познакомился с классической восточной поэзией.',
        familyBackground:
          'Принадлежал к нарынскому роду саяк; среди его близких было немало народных певцов и мастеров.',
        lifeEvents: [
          'В конце XIX века встретился с Токтогулом Сатылгановым в Кетмень-Тёбё и поддерживал с ним творческую дружбу.',
          'Обучал детей грамоте в Куртке и Чуйской долине, борясь с неграмотностью.',
          'В 1936–1941 гг. передал в фонд Академии наук свыше 90 тысяч стихотворных строк трилогии «Манас», «Семетей», «Сейтек».',
        ],
        creativeJourney:
          'Развил жанр басни в кыргызской литературе («Волк и лиса», «Как перепел обманул лису», «Кемчонтой»), создал первые письменные сатирико-философские поэмы.',
        contribution:
          'Построил мост от устного акынства к письменной литературе и сберег обширнейший свод эпоса «Манас».',
      },
      works: {
        'tm-kemchontoy': {
          title: 'Кемчонтой',
          publicationYear: 'Нач. XX в. (рукопись; изд. в 1930-е гг.)',
          genre: 'Сатирическая поэма',
          description:
            'Знаменитая народная поэма, остроумно высмеивающая неразумных правителей, расточительство и невежество.',
        },
        'tm-tamsilder': {
          title: 'Басни («Волк и лиса», «Ворона и лиса»)',
          publicationYear: '1920–1930-е гг.',
          genre: 'Басня / Поэзия',
          description:
            'Басни, обличающие алчность, коварство и прославляющие честность через аллегорические образы животных.',
        },
        'tm-manas-mss': {
          title: 'Рукописный фонд «Манас» и «Семетей»',
          publicationYear: 'Записи 1936–1941 гг.',
          genre: 'Эпос',
          description:
            'Эпический свод объёмом свыше 90 тысяч строк, записанный лично Тоголоком Молдо и его секретарями для фонда НАН КР.',
        },
      },
      museumsAndMonuments: {
        'tm-bishkek-monument': {
          name: 'Памятник Тоголоку Молдо (Бишкек)',
          location: 'Сквер на пересечении пр. Чуй и ул. Тоголока Молдо, Бишкек',
          region: 'Город Бишкек',
          establishedDate: '1963 г.',
          description:
            'Гранитный памятник работы скульптора О. М. Мануйловой — один из старейших литературных монументов столицы.',
        },
        'tm-aktalaa-museum': {
          name: 'Мемориальный музей Тоголока Молдо (Ак-Талаа)',
          location: 'Ак-Талинский район, с. Тоголок Молдо',
          region: 'Нарынская область',
          description:
            'Музей на родине акына, посвящённый его рукописям, книгам и басням.',
        },
      },
      galleryCaptions: {
        'tm-gal-1': 'Архивная фотография Тоголока Молдо (1941 г.)',
        'tm-gal-2': 'Ыбырайым Абдрахманов, Тоголок Молдо и Саякбай Каралаев (архив 1930-х гг.)',
        'tm-gal-3': 'Обложка книги «Детские сказки» (Фрунзе, 1939 г.)',
      },
      awards: [
        {
          title: 'Портрет на банкноте 20 сомов',
          year: 'Эпоха независимости',
          description: 'На купюре 20 сомов изображены портрет Тоголока Молдо и Гумбез Манаса.',
        },
        {
          title: 'Орден «Знак Почёта»',
          year: '1939 г.',
          description: 'За заслуги в развитии национальной культуры и сохранении фольклора.',
        },
      ],
      facts: [
        'Портрет Тоголока Молдо украшает кыргызскую банкноту номиналом 20 сомов.',
        'В отличие от большинства сказителей, он владел грамотой и собственноручно записывал и свои стихи, и эпос «Манас».',
        'В его честь названы центральная улица в Бишкеке и село в Ак-Талинском районе.',
      ],
      sources: [
        {
          title: 'Тоголок Молдо — Собрание произведений (издание НАН КР, Бишкек)',
          note: 'Академическое издание.',
        },
        {
          title: 'Рукописный фонд НАН КР (инвентари 1936–1941 гг.)',
          note: 'Подлинные рукописи Тоголока Молдо.',
        },
      ],
    },
    EN: {
      name: 'Togolok Moldo (Baiymbet Abdrakhmanov)',
      roleTitle: 'Literate Poet, Fabulist, Manaschi, Folk Educator',
      birthplace: 'Naryn Region, Ak-Talaa District, Kurtka Village',
      shortIntro:
        'Great poet-educator bridging oral tradition and written literature; master fabulist and manaschi who transcribed the Epic of Manas.',
      biography: {
        overview: [
          'Togolok Moldo — born Baiymbet Abdrakhmanov (1860–1942) — was a classic literate poet, fabulist, satirist, manaschi, and educator.',
          'People affectionately nicknamed him “Togolok Moldo” for his rounded features, literacy, and dedication to teaching village children.',
        ],
        childhood:
          'Born in 1860 in Kurtka village, Ak-Talaa. His father Abdrakhman was a poet and komuz player who nurtured his early love of verse.',
        education:
          'Learned Arabic script at a village school and studied classical Eastern poetry.',
        familyBackground:
          'Descended from the Naryn Sayak tribe within an extended family of oral bards and artisans.',
        lifeEvents: [
          'Late 19th century — met Toktogul Satylganov in Ketmen-Tobo, forging a lifelong creative bond.',
          'Taught literacy to children across Kurtka and the Chuy Valley.',
          '1936–1941 — submitted over 90,000 lines of “Manas,” “Semetei,” and “Seitek” to the Academy of Sciences.',
        ],
        creativeJourney:
          'Developed the Kyrgyz literary fable (“Wolf and Fox,” “How the Quail Tricked the Fox,” “Kemchontoi”) and wrote satirical and philosophical poems.',
        contribution:
          'Created the crucial link from oral improvisation to written literature while preserving a vast edition of “Manas.”',
      },
      works: {
        'tm-kemchontoy': {
          title: 'Kemchontoi',
          publicationYear: 'Early 20th c. (published 1930s)',
          genre: 'Satirical Poem',
          description:
            'Classic narrative poem satirizing foolish rulers, extravagance, and ignorance.',
        },
        'tm-tamsilder': {
          title: 'Fables (“Wolf and Fox,” “Crow and Fox”)',
          publicationYear: '1920s–1930s',
          genre: 'Fable / Poetry',
          description:
            'Allegorical fables exposing greed and deceit while praising honesty through animal characters.',
        },
        'tm-manas-mss': {
          title: 'Manuscript Corpus of “Manas” & “Semetei”',
          publicationYear: 'Recorded 1936–1941',
          genre: 'Epic',
          description:
            'Over 90,000 lines recorded by Togolok Moldo and scribes for the National Academy of Sciences archive.',
        },
      },
      museumsAndMonuments: {
        'tm-bishkek-monument': {
          name: 'Monument to Togolok Moldo (Bishkek)',
          location: 'Square at Chuy Ave & Togolok Moldo St., Bishkek',
          region: 'Bishkek City',
          establishedDate: '1963',
          description: 'Granite sculpture by O. Manuilova, one of Bishkek’s oldest literary monuments.',
        },
        'tm-aktalaa-museum': {
          name: 'Togolok Moldo Memorial Museum (Ak-Talaa)',
          location: 'Ak-Talaa District, Togolok Moldo Village',
          region: 'Naryn Region',
          description:
            'Museum in the poet’s birthplace dedicated to his manuscripts, books, and fables.',
        },
      },
      galleryCaptions: {
        'tm-gal-1': 'Archival photograph of Togolok Moldo (1941)',
        'tm-gal-2': 'Ybyrayym Abdrakhmanov, Togolok Moldo, and Sayakbai Karalaev (1930s archive)',
        'tm-gal-3': 'Cover of “Children’s Tales” (Frunze, 1939)',
      },
      awards: [
        {
          title: 'Featured on the 20-Som Banknote',
          year: 'Independence Era',
          description: 'The 20-som note depicts Togolok Moldo alongside the Kumbez of Manas.',
        },
        {
          title: 'Order of the Badge of Honor',
          year: '1939',
          description: 'For preserving Kyrgyz folklore and literature.',
        },
      ],
      facts: [
        'Togolok Moldo’s portrait appears on Kyrgyzstan’s 20-som banknote.',
        'Unlike most traditional bards, he wrote both his own poetry and huge portions of the “Manas” epic by hand.',
        'A major street in Bishkek and a village in Ak-Talaa bear his name.',
      ],
      sources: [
        {
          title: 'Togolok Moldo — Collected Works (NAS KR Edition, Bishkek)',
          note: 'Academic edition.',
        },
        {
          title: 'NAS KR Manuscript Archive (1936–1941 Inventories)',
          note: 'Original handwritten notebooks of Togolok Moldo.',
        },
      ],
    },
  },

  jengijok: {
    RU: {
      name: 'Женижок (Ётё Кёкё уулу)',
      roleTitle: 'Великий акын-импровизатор, мыслитель, автор поэмы «Текущая вода»',
      birthplace: 'Таласская долина, Манасский район, село Сары-Кёбён',
      shortIntro:
        'Вершина искусства акынов-импровизаторов, великий поэт-философ, способный слагать стихи дни и ночи напролёт, автор поэм «Текущая вода» и «Мир» («Дюнюйё»).',
      biography: {
        overview: [
          'Женижок — настоящее имя Ётё Кёкё уулу (1860–1918) — титан кыргызской устной поэзии, глубокий мыслитель и великий учитель многих акынов.',
          'Народное предание гласит, что прозвище «Женижок» («Безрукавный») он получил после победы в айтыше над богатыми манапами, насмехавшимися над его старой безрукавкой без рукавов.',
        ],
        childhood:
          'Родился в 1860 году в селе Сары-Кёбён в Таласе. Рано осиротел и вырос у родственников в селе Кара-Суу Аксыйского края.',
        education:
          'В юности научился грамоте у аульного муллы, а всю последующую жизнь посвятил искусству акынской импровизации.',
        familyBackground:
          'Супруга Кёксулуу была верной опорой поэта; оставшись без детей, он сложил пронзительную песню-плач «Тоска по ребёнку» («Балага зар»).',
        lifeEvents: [
          'Переезд из Таласа в Аксы, откуда слава акына разнеслась по всей Ферганской долине.',
          'Айтыши с современниками — Эсенаманом, Нурмолдо и Барпы.',
          'Народные воспоминания о том, как поэт семь дней подряд вдохновенно сказывал философскую поэму «Текущая вода» («Аккан суу»).',
        ],
        creativeJourney:
          'В своих произведениях раскрывал философию природы и мироздания («Аккан суу»), цену человеческой жизни («Дюнюйё», «Семья») через глубокие поэтические образы.',
        contribution:
          'Создал великую философскую школу кыргызского акынства, перед которой преклонялись Токтогул, Барпы и Эшмамбет.',
      },
      works: {
        'jj-akkan-suu': {
          title: 'Текущая вода (Аккан суу)',
          publicationYear: 'Конец XIX в. (устная поэма)',
          genre: 'Философская поэма-толгоо',
          description:
            'Великое поэтическое размышление о животворной силе воды — источника всякой жизни, и гармонии человека с природой.',
        },
        'jj-dunuyo': {
          title: 'Мир (Дюнюйё)',
          publicationYear: 'Конец XIX — нач. XX в.',
          genre: 'Философская поэзия',
          description:
            'Глубокое раздумье о быстротечности жизни, преходящести богатства и вечности человеческого достоинства.',
        },
        'jj-balaga-zar': {
          title: 'Тоска по ребёнку (Балага зар)',
          publicationYear: 'Нач. XX в. (устная лирика)',
          genre: 'Элегия-арман',
          description: 'Пронзительная лирическая песня о мечте о детях и родительской нежности.',
        },
      },
      museumsAndMonuments: {
        'jj-aksy-park-museum': {
          name: 'Музей и культурный центр им. Женижока (Аксы, Кара-Суу)',
          location: 'Джалал-Абадская область, Аксыйский район, с. Кара-Суу',
          region: 'Джалал-Абадская область',
          description: 'Мемориальное место и памятник в долине Кара-Суу, где жил и творил поэт.',
        },
      },
      galleryCaptions: {
        'jj-gal-1': 'Прижизненная архивная фотография акына Женижока не сохранилась',
        'jj-gal-2': 'Горные реки Ала-Тоо — главный образ поэмы «Аккан суу»',
      },
      awards: [
        {
          title: 'Народное признание «Отцом кыргызских акынов»',
          year: 'XIX–XX вв.',
          description: 'В 1982 году стихи Женижока впервые вышли отдельной книгой и вернулись к широкому читателю.',
        },
      ],
      facts: [
        'В советское время стихи Женижока долгое время не печатались и вышли отдельной книгой лишь в 1982 году благодаря усилиям поэтов и учёных.',
        'Историческая встреча и совместное выступление Токтогула после возвращения из Сибири и Женижока в Аксы навсегда остались в памяти народа.',
      ],
      sources: [
        {
          title: 'Женижок — Стихи (издание 1982 г. и последующие дополненные сборники)',
          note: 'Тексты, записанные А. Токомбаевым, Э. Турсуновым и фольклористами.',
        },
        {
          title: 'Устные народные воспоминания (Талас и Аксы)',
          note: 'Предание о происхождении имени акына опирается на устную традицию.',
        },
      ],
    },
    EN: {
      name: 'Jengijok (Oto Koko uulu)',
      roleTitle: 'Master Akyn Improviser, Philosopher, Author of “Flowing Water”',
      birthplace: 'Talas Valley, Manas District, Sary-Kobon Village',
      shortIntro:
        'Pinnacle of Kyrgyz oral improvisation, philosopher-poet able to sing continuously for days, famed for “Akkan Suu” (“Flowing Water”) and “Dunuyo.”',
      biography: {
        overview: [
          'Jengijok — born Oto Koko uulu (1860–1918) — is revered as a titan of oral philosophy and a supreme mentor of Kyrgyz improvisational bards.',
          'Oral tradition holds he earned the name “Jengijok” (“Sleeveless”) after winning an aitysh duel against wealthy nobles who mocked his worn sleeveless vest.',
        ],
        childhood:
          'Born in 1860 in Sary-Kobon village, Talas. Orphaned early, he grew up with relatives in Kara-Suu village in Aksy.',
        education:
          'Learned literacy from a village teacher as a youth before devoting his life to oral poetic improvisation.',
        familyBackground:
          'His devoted wife Koksuluu stood faithfully beside him; having no children inspired his deeply moving lament “Balaga Zar.”',
        lifeEvents: [
          'Moved from Talas to Aksy, spreading his poetic renown throughout the Fergana Valley.',
          'Engaged in celebrated aitysh debates with Esenaman, Nurmoldo, and Barpy.',
          'Folk accounts recall him chanting the philosophical epic “Akkan Suu” (“Flowing Water”) for seven consecutive days.',
        ],
        creativeJourney:
          'Explored natural cosmology (“Akkan Suu”) and human ethics (“Dunuyo,” “Family”) through radiant oral metaphor.',
        contribution:
          'Established a profound philosophical akyn school revered by Toktogul, Barpy, and Eshmambet.',
      },
      works: {
        'jj-akkan-suu': {
          title: 'Flowing Water (Akkan Suu)',
          publicationYear: 'Late 19th c. (oral epic)',
          genre: 'Philosophical Tolgoo Poem',
          description:
            'Grand cosmic meditation celebrating water as the source of life and harmony between humanity and nature.',
        },
        'jj-dunuyo': {
          title: 'The World (Dunuyo)',
          publicationYear: 'Late 19th – Early 20th c.',
          genre: 'Philosophical Poem',
          description:
            'Reflections on mortality, fleeting wealth, and enduring moral dignity.',
        },
        'jj-balaga-zar': {
          title: 'Longing for a Child (Balaga Zar)',
          publicationYear: 'Early 20th c. (oral lyric)',
          genre: 'Lament Poem',
          description: 'Heartfelt lyric expressing longing for parenthood and tenderness.',
        },
      },
      museumsAndMonuments: {
        'jj-aksy-park-museum': {
          name: 'Jengijok Museum & Cultural Center (Aksy, Kara-Suu)',
          location: 'Jalal-Abad Region, Aksy District, Kara-Suu Village',
          region: 'Jalal-Abad Region',
          description: 'Memorial museum and monument in the Kara-Suu valley where the poet lived.',
        },
      },
      galleryCaptions: {
        'jj-gal-1': 'No archival photograph of Jengijok from the photographic era survives',
        'jj-gal-2': 'Ala-Too mountain rivers — inspiration behind “Flowing Water”',
      },
      awards: [
        {
          title: 'Revered as “Father of Kyrgyz Akyns”',
          year: '19th–20th Centuries',
          description: 'His verses were finally gathered and published as a standalone book in 1982.',
        },
      ],
      facts: [
        'Suppressed for decades during the Soviet period, Jengijok’s poetry first appeared in book form in 1982 through scholars’ and poets’ efforts.',
        'Folk memory treasures the historic reunion and joint recital of Toktogul (upon returning from Siberia) and Jengijok in Aksy.',
      ],
      sources: [
        {
          title: 'Jengijok — Collected Poems (1982 & subsequent expanded editions)',
          note: 'Texts transcribed by A. Tokombaev, E. Tursunov, and folklorists.',
        },
        {
          title: 'Oral Recollections (Talas & Aksy Valleys)',
          note: 'Stories on the origin of his poetic name stem from oral tradition.',
        },
      ],
    },
  },

  'barpy-alykulov': {
    RU: {
      name: 'Барпы Алыкулов',
      roleTitle: 'Выдающийся акын-импровизатор, мастер любовной и пейзажной лирики',
      birthplace: 'Джалал-Абадская область, Сузакский район, село Ачы',
      shortIntro:
        'Автор бессмертных любовных песен «Мёльмолюм», «Гёзёль кыз» и философских циклов о силах природы.',
      biography: {
        overview: [
          'Барпы Алыкулов (1884–1949) — один из гигантов кыргызской устной поэзии, крупнейший представитель южной школы акынов-импровизаторов.',
          'Выступая без комуза, благодаря силе голоса, чеканному ритму и богатству метафор, Барпы поднял выразительные возможности кыргызского языка на удивительную высоту.',
        ],
        childhood:
          'Родился в 1884 году в селе Ачы Сузакского района в бедной семье. С детства батрачил и испытал тяжёлую нужду; несмотря на потерю зрения из-за болезни, не оставил поэтического призвания.',
        education:
          'Не имел формального образования, однако свободно владел кыргызским, узбекским и таджикским языками и блестяще знал традиции восточной поэзии.',
        familyBackground:
          'Вырос в трудовой семье Алыкула в Сузаке среди народных певцов.',
        lifeEvents: [
          'В 1920-е гг. участвовал в культурной и общественной жизни Южного Кыргызстана.',
          'В 1943 г. был приглашён во Фрунзе, где учёные начали стенографировать его произведения.',
          'В 1949 г. вышел первый сборник «Избранные стихи», в том же году акын ушёл из жизни.',
        ],
        creativeJourney:
          'Создал не только жемчужины любовной лирики («Мёльмолюм», «Буракжан», «Гёзёль кыз»), но и масштабный философский цикл («Солнце», «Луна», «Ветер», «Текущая вода»).',
        contribution:
          'Соединил в кыргызской лирике утончённость восточной поэзии с афористичной глубиной народной философии.',
      },
      works: {
        'ba-molmolum': {
          title: 'Мёльмолюм',
          publicationYear: 'Начало XX в. (записана в 1940-е гг.)',
          genre: 'Любовная лирика',
          description:
            'Жемчужина кыргызской любовной лирики, воспевающая красоту возлюбленной ярчайшими образами родного языка.',
        },
        'ba-gozol-kyz': {
          title: 'Гёзёль кыз (Прекрасная девушка)',
          publicationYear: 'Начало XX в.',
          genre: 'Лирическая песня',
          description: 'Знаменитое стихотворение, прославляющее душевную чистоту и красоту.',
        },
        'ba-tandalmalylar': {
          title: 'Избранные стихи (Цикл о природе и наставлениях)',
          publicationYear: '1949',
          genre: 'Философская поэзия',
          description:
            'Первая прижизненная книга поэта, включившая циклы «Солнце», «Луна», «Ветер», «Земледелие» и «Санат».',
        },
      },
      museumsAndMonuments: {
        'ba-jalal-abad-theater': {
          name: 'Джалал-Абадский областной драматический театр и памятник Барпы',
          location: 'Город Джалал-Абад',
          region: 'Джалал-Абадская область',
          description: 'Областной культурный центр и памятник, посвящённый акыну.',
        },
      },
      galleryCaptions: {
        'ba-gal-1': 'Архивная фотография Барпы Алыкулова пока недоступна',
        'ba-gal-2': 'Кыргызский драматический театр им. Барпы Алыкулова в Джалал-Абаде',
      },
      awards: [
        {
          title: 'Медаль «За трудовую доблесть» и Почётные грамоты',
          year: '1940-е гг.',
          description: 'За заслуги в развитии национальной литературы.',
        },
      ],
      facts: [
        'В отличие от большинства акынов, Барпы пел без комуза, опираясь исключительно на внутреннюю музыку стиха.',
        'Его песня «Мёльмолюм» стала одной из самых исполняемых в кыргызской классической и современной музыке.',
      ],
      sources: [
        {
          title: 'Барпы Алыкулов — Сочинения (издание НАН КР)',
          note: 'По текстам, записанным во Фрунзе в 1943–1949 гг.',
        },
      ],
    },
    EN: {
      name: 'Barpy Alykulov',
      roleTitle: 'Master Akyn Improviser, Lyricist of Love and Nature',
      birthplace: 'Jalal-Abad Region, Suzak District, Achy Village',
      shortIntro:
        'Creator of beloved lyrical classics “Molmolum” and “Gozol Kyz” alongside philosophical cycles celebrating the natural elements.',
      biography: {
        overview: [
          'Barpy Alykulov (1884–1949) ranks among the greatest bards of Kyrgyz oral poetry and the foremost voice of southern Kyrgyzstan’s akyn school.',
          'Performing without a komuz, relying purely on vocal mastery and intricate rhythm, Barpy elevated the expressive range of the Kyrgyz language.',
        ],
        childhood:
          'Born in 1884 in Achy village, Suzak District, to an impoverished family. Worked as a young laborer and lost his sight due to illness, yet never abandoned poetry.',
        education:
          'Had no formal schooling, yet was fluent in Kyrgyz, Uzbek, and Tajik and steeped in oral Eastern poetic traditions.',
        familyBackground:
          'Raised in Alykul’s humble rural household amidst southern folk singers.',
        lifeEvents: [
          '1920s — active in cultural life across southern Kyrgyzstan.',
          '1943 — invited to Frunze where scholars transcribed his vast repertoire.',
          '1949 — published his first volume “Selected Poems” shortly before passing away.',
        ],
        creativeJourney:
          'Composed timeless love lyrics (“Molmolum,” “Burakjan,” “Gozol Kyz”) as well as philosophical cycles (“Sun,” “Moon,” “Wind,” “Flowing Water”).',
        contribution:
          'Blended Eastern lyrical refinement with aphoristic nomadic wisdom in Kyrgyz oral poetry.',
      },
      works: {
        'ba-molmolum': {
          title: 'Molmolum',
          publicationYear: 'Early 20th c. (transcribed 1940s)',
          genre: 'Love Lyric',
          description:
            'Jewel of Kyrgyz romantic poetry celebrating feminine grace with vivid imagery.',
        },
        'ba-gozol-kyz': {
          title: 'Lovely Maiden (Gozol Kyz)',
          publicationYear: 'Early 20th c.',
          genre: 'Lyric Song',
          description: 'Famous poem praising purity of character and beauty.',
        },
        'ba-tandalmalylar': {
          title: 'Selected Poems (Nature & Counsel Cycles)',
          publicationYear: '1949',
          genre: 'Philosophical Poetry',
          description:
            'First book published in his lifetime featuring “Sun,” “Moon,” “Wind,” “Farming,” and “Sanat.”',
        },
      },
      museumsAndMonuments: {
        'ba-jalal-abad-theater': {
          name: 'Barpy Jalal-Abad Regional Drama Theater & Monument',
          location: 'Jalal-Abad City',
          region: 'Jalal-Abad Region',
          description: 'Regional cultural landmark and statue honoring the poet.',
        },
      },
      galleryCaptions: {
        'ba-gal-1': 'Archival photograph of Barpy Alykulov currently unavailable',
        'ba-gal-2': 'Barpy Alykulov Kyrgyz Drama Theater in Jalal-Abad',
      },
      awards: [
        {
          title: 'Medal “For Labor Valor” & State Certificates of Honor',
          year: '1940s',
          description: 'Honoring his contributions to literature.',
        },
      ],
      facts: [
        'Barpy Alykulov sang without a komuz accompaniment, letting the internal rhythm of his verse carry the melody.',
        'His song “Molmolum” remains one of the most widely performed classics in Kyrgyz vocal repertoire.',
      ],
      sources: [
        {
          title: 'Barpy Alykulov — Collected Works (NAS KR Edition)',
          note: 'Based on 1943–1949 Frunze stenographic transcriptions.',
        },
      ],
    },
  },

  'aaly-tokombaev': {
    RU: {
      name: 'Аалы Токомбаев (Балка)',
      roleTitle: 'Народный поэт Кыргызстана, академик, основоположник профессиональной литературы',
      birthplace: 'Чуйская область, Кеминский район, село Кайынды (Чон-Кемин)',
      shortIntro:
        'Поэт и академик, чьё стихотворение в первом номере газеты «Эркин-Тоо» 1924 года открыло эпоху кыргызской профессиональной письменной поэзии.',
      biography: {
        overview: [
          'Аалы Токомбаев (литературный псевдоним Балка, 1904–1988) — один из основоположников кыргызской профессиональной литературы, Народный поэт Кыргызстана (1945), академик НАН КР (1954), Герой Социалистического Труда (1974).',
          'Более шестидесяти лет плодотворно работал в поэзии, прозе, драматургии и литературоведении.',
        ],
        childhood:
          'Родился в 1904 году в селе Кайынды в Чон-Кемине. Во время трагедии Уркуна 1916 года потерял всю семью и вырос в кыргызско-казахском детском доме.',
        education: 'Окончил Среднеазиатский государственный университет в Ташкенте (1927).',
        familyBackground:
          'Потеряв родителей и братьев в 1916 году, впоследствии создал семью во Фрунзе в среде творческой интеллигенции.',
        lifeEvents: [
          '7 ноября 1924 г. — публикация стихотворения «Пришёл Октябрь» в 1-м номере газеты «Эркин-Тоо».',
          '1935 г. — выход романа в стихах «Кровавые годы» (позднее переработан в «Перед зарёй», 1962).',
          '1934–1949 гг. — неоднократно возглавлял Союз писателей Кыргызстана.',
        ],
        creativeJourney:
          'Прошёл путь от первого сборника «О Ленине» (1927) до эпического романа в стихах о событиях 1916 года «Перед зарёй», повести «Раненое сердце» и драмы «Семя бессмертия».',
        contribution:
          'Сформировал классическую систему стихосложения кыргызской письменной поэзии и стоял у истоков профессиональной печати и Союза писателей.',
      },
      works: {
        'at-lenin': {
          title: 'О Ленине (Ленин тууралуу)',
          publicationYear: '1927',
          genre: 'Сборник стихов',
          description: 'Первый поэтический сборник поэта, вышедший в Ташкенте.',
        },
        'at-tan-aldynda': {
          title: 'Кровавые годы / Перед зарёй',
          publicationYear: '1935 (новая редакция 1962)',
          genre: 'Роман в стихах',
          description:
            'Масштабный поэтический роман о народном восстании 1916 года, испытаниях Уркуна и стремлении к свободе.',
        },
        'at-jaralangan': {
          title: 'Раненое сердце',
          publicationYear: '1940',
          genre: 'Повесть',
          description:
            'Классическая повесть, раскрывающая темы справедливости и сострадания через образ старика Бектургана.',
        },
      },
      museumsAndMonuments: {
        'at-bishkek-house-museum': {
          name: 'Мемориальный дом-музей Аалы Токомбаева (Бишкек)',
          location: 'проспект Чуй, 109, Бишкек',
          region: 'Город Бишкек',
          description:
            'Музей в квартире поэта, где хранятся личный архив, рукописи и библиотека свыше 2000 книг.',
        },
      },
      galleryCaptions: {
        'at-gal-1': 'Архивный фотопортрет Народного поэта Аалы Токомбаева (1963 г.)',
        'at-gal-2': 'З. Бектенов, А. Токомбаев, Т. Байджиев и Т. Сыдыкбеков (Иссык-Ата, 1946 г.)',
      },
      awards: [
        {
          title: 'Герой Социалистического Труда',
          year: '1974 г.',
          description: 'За заслуги в становлении кыргызской литературы.',
        },
        {
          title: 'Народный поэт Киргизской ССР',
          year: '1945 г.',
          description: 'Один из первых народных поэтов республики.',
        },
        {
          title: 'Государственная премия им. Токтогула',
          year: '1967 г.',
          description: 'За роман в стихах «Перед зарёй».',
        },
      ],
      facts: [
        'Публикация стихотворения Аалы Токомбаева в первом номере «Эркин-Тоо» 7 ноября 1924 года считается днём рождения кыргызской профессиональной литературы.',
        'Псевдоним «Балка» («Молот») он получил за острые фельетоны 1920-х годов.',
      ],
      sources: [
        {
          title: 'А. Токомбаев — Собрание сочинений в 4 томах',
          note: 'Академическое издание.',
        },
        {
          title: 'Архив Дома-музея Аалы Токомбаева (Бишкек)',
          note: 'Личный фонд и рукописи.',
        },
      ],
    },
    EN: {
      name: 'Aaly Tokombaev (Balka)',
      roleTitle: 'People’s Poet of Kyrgyzstan, Academician, Pioneer of Written Literature',
      birthplace: 'Chuy Region, Kemin District, Kaiyndy Village (Chon-Kemin)',
      shortIntro:
        'Poet and academician whose poem in the inaugural 1924 issue of “Erkin-Too” launched modern professional Kyrgyz poetry.',
      biography: {
        overview: [
          'Aaly Tokombaev — pen name Balka (1904–1988) — was a co-founder of modern Kyrgyz literature, People’s Poet (1945), Academician (1954), and Hero of Socialist Labor (1974).',
          'For over sixty years he produced major works across poetry, fiction, drama, and literary criticism.',
        ],
        childhood:
          'Born in 1904 in Kaiyndy village, Chon-Kemin. Lost his entire family during the 1916 Urkun tragedy and grew up in a Kyrgyz-Kazakh orphanage.',
        education: 'Graduated from the Central Asian State University in Tashkent (1927).',
        familyBackground:
          'Survived the 1916 upheaval alone and later built a household in Frunze among pioneering Kyrgyz intellectuals.',
        lifeEvents: [
          'November 7, 1924 — published his poem in the inaugural issue of “Erkin-Too.”',
          '1935 — published the verse novel “Bloody Years” (revised as “Before Dawn” in 1962).',
          '1934–1949 — repeatedly chaired the Writers’ Union of Kyrgyzstan.',
        ],
        creativeJourney:
          'Spanned from his 1927 debut collection to the sweeping verse novel “Before Dawn” (on 1916), the novella “Wounded Heart,” and plays.',
        contribution:
          'Shaped modern Kyrgyz poetic meter and helped establish Kyrgyz publishing and the Writers’ Union.',
      },
      works: {
        'at-lenin': {
          title: 'About Lenin',
          publicationYear: '1927',
          genre: 'Poetry Collection',
          description: 'The poet’s earliest book of verse published in Tashkent.',
        },
        'at-tan-aldynda': {
          title: 'Bloody Years / Before Dawn',
          publicationYear: '1935 (revised 1962)',
          genre: 'Verse Novel',
          description:
            'Epic verse novel recounting the 1916 uprising, the suffering of Urkun, and the yearning for freedom.',
        },
        'at-jaralangan': {
          title: 'Wounded Heart',
          publicationYear: '1940',
          genre: 'Novella',
          description:
            'Classic novella portraying compassion and justice through the character of elder Bekturgan.',
        },
      },
      museumsAndMonuments: {
        'at-bishkek-house-museum': {
          name: 'Aaly Tokombaev Memorial House-Museum (Bishkek)',
          location: '109 Chuy Avenue, Bishkek',
          region: 'Bishkek City',
          description:
            'Museum in the poet’s apartment preserving manuscripts, personal archives, and a 2,000-book library.',
        },
      },
      galleryCaptions: {
        'at-gal-1': 'Archival portrait of People’s Poet Aaly Tokombaev (1963)',
        'at-gal-2': 'Z. Bektenov, A. Tokombaev, T. Baijiev, and T. Sydykbekov (Issyk-Ata, 1946)',
      },
      awards: [
        {
          title: 'Hero of Socialist Labor',
          year: '1974',
          description: 'For foundational contributions to Kyrgyz literature.',
        },
        {
          title: 'People’s Poet of the Kyrgyz SSR',
          year: '1945',
          description: 'Among the first honored as People’s Poet.',
        },
        {
          title: 'Toktogul State Prize',
          year: '1967',
          description: 'For the verse novel “Before Dawn.”',
        },
      ],
      facts: [
        'Publication of Tokombaev’s poem in the very first issue of “Erkin-Too” (November 7, 1924) marks the symbolic birthday of professional Kyrgyz literature.',
        'His pen name “Balka” (“Hammer”) stemmed from his sharp satirical feuilletons of the 1920s.',
      ],
      sources: [
        {
          title: 'A. Tokombaev — Four-Volume Collected Works',
          note: 'Academic edition.',
        },
        {
          title: 'Aaly Tokombaev House-Museum Archive (Bishkek)',
          note: 'Personal archives and manuscripts.',
        },
      ],
    },
  },

  'joomart-bokonbaev': {
    RU: {
      name: 'Жоомарт Бёкёнбаев',
      roleTitle: 'Поэт, драматург, соавтор либретто оперы «Айчурёк»',
      birthplace: 'Джалал-Абадская область, Токтогульский район, село Мазар-Сай',
      shortIntro:
        'Талантливый поэт и драматург, обогативший кыргызскую сцену музыкальной драмой «Алтын кыз» и либретто первой национальной оперы «Айчурёк».',
      biography: {
        overview: [
          'Жоомарт Бёкёнбаев (1910–1944) — яркий представитель кыргызской письменной поэзии и драматургии, поэт, либреттист и журналист.',
          'За свою короткую жизнь он создал произведения, вошедшие в золотой фонд национального театра: музыкальную драму «Алтын кыз» и либретто оперы «Айчурёк».',
        ],
        childhood:
          'Родился в 1910 году в селе Мазар-Сай в Кетмень-Тёбё; рано осиротел и воспитывался в детском доме в районе Узгена и Кёк-Арта.',
        education:
          'Учился во Фрунзенском педтехникуме (1931) и Институте журналистики в Москве (1935).',
        familyBackground: 'Супруга Тенти Адышева — известная кыргызская поэтесса (Народный поэт КР).',
        lifeEvents: [
          '1933 г. — выход первого сборника стихов «Плод труда» («Эмгек тёлю»).',
          '1937 г. — постановка музыкальной драмы «Золотая девушка» («Алтын кыз»).',
          '1939 г. — триумф оперы «Айчурёк» на Первой декаде кыргызского искусства в Москве.',
          '1944 г. — трагически погиб в автокатастрофе на Иссык-Куле во время подготовки киносценария «Манас».',
        ],
        creativeJourney:
          'Обогатил литературу лирическими и гражданскими стихами («Смерть и честь»), оперными либретто и переводами произведений М. Ю. Лермонтова.',
        contribution:
          'Поэт-новатор, тесно соединивший кыргызскую поэзию с музыкальной драматургией и оперным искусством.',
      },
      works: {
        'jb-emgek-tolu': {
          title: 'Плод труда (Эмгек тёлю)',
          publicationYear: '1933',
          genre: 'Сборник стихов',
          description: 'Первая книга стихов поэта, проникнутая пафосом юности и новой эпохи.',
        },
        'jb-altyn-kyz': {
          title: 'Золотая девушка (Алтын кыз)',
          publicationYear: '1937',
          genre: 'Музыкальная драма',
          description: 'Знаменитая музыкальная драма, долгие годы шедшая на сценах Кыргызстана.',
        },
        'jb-aichurok': {
          title: 'Айчурёк (либретто оперы)',
          publicationYear: '1939',
          genre: 'Драма / Либретто',
          description:
            'Либретто первой национальной кыргызской оперы по мотивам эпоса «Семетей», написанное совместно с К. Маликовым и Ж. Турусбековым.',
        },
      },
      museumsAndMonuments: {
        'jb-bokonbaev-village-monument': {
          name: 'Памятник Жоомарту Бёкёнбаеву и село Бёкёнбаево',
          location: 'Тонский район, с. Бёкёнбаево',
          region: 'Иссык-Кульская область',
          description: 'Районный центр в крае трагической гибели поэта был назван в его честь.',
        },
      },
      galleryCaptions: {
        'jb-gal-1': 'Архивная фотография Жоомарта Бёкёнбаева',
        'jb-gal-2': 'Иссык-Кульская долина',
      },
      awards: [
        {
          title: 'Орден «Знак Почёта»',
          year: '1939 г.',
          description: 'За успехи на Первой декаде кыргызского искусства в Москве.',
        },
      ],
      facts: [
        'В честь поэта названы административный центр Тонского района — село Бёкёнбаево — и одна из центральных улиц Бишкека.',
        'Он был близким другом Алыкула Осмонова, вместе с которым развивал кыргызскую лирику.',
      ],
      sources: [
        {
          title: 'Ж. Бёкёнбаев — Избранные произведения',
          note: 'Литературоведческие статьи и биографические материалы.',
        },
      ],
    },
    EN: {
      name: 'Joomart Bokonbaev',
      roleTitle: 'Poet, Playwright, Co-Librettist of the Opera “Aichurok”',
      birthplace: 'Jalal-Abad Region, Toktogul District, Mazar-Sai Village',
      shortIntro:
        'Gifted poet and dramatist who pioneered Kyrgyz musical drama (“Altyn Kyz”) and co-authored the libretto for the first Kyrgyz national opera “Aichurok.”',
      biography: {
        overview: [
          'Joomart Bokonbaev (1910–1944) was a leading poet, playwright, librettist, and journalist.',
          'Despite a tragically short life, he created enduring stage classics including the musical drama “Altyn Kyz” and the opera libretto “Aichurok.”',
        ],
        childhood:
          'Born in 1910 in Mazar-Sai village, Ketmen-Tobo; orphaned young and raised in an orphanage near Uzgen and Kok-Art.',
        education:
          'Studied at the Frunze Pedagogical Technical School (1931) and the Moscow Institute of Journalism (1935).',
        familyBackground:
          'His wife Tenti Adysheva became a distinguished Kyrgyz poet (People’s Poet of KR).',
        lifeEvents: [
          '1933 — published debut poetry collection “Fruit of Labor.”',
          '1937 — staged the musical drama “Altyn Kyz.”',
          '1939 — “Aichurok” opera triumphed at the First Decade of Kyrgyz Art in Moscow.',
          '1944 — died tragically in a road accident near Issyk-Kul while working on a “Manas” film screenplay.',
        ],
        creativeJourney:
          'Enriched Kyrgyz literature with patriotic lyrics (“Death and Honor”), stage libretti, and translations of Lermontov.',
        contribution:
          'Innovator who united Kyrgyz written poetry with musical theater and opera.',
      },
      works: {
        'jb-emgek-tolu': {
          title: 'Fruit of Labor (Emgek Tolu)',
          publicationYear: '1933',
          genre: 'Poetry Collection',
          description: 'Debut collection capturing youthful energy and alpine life.',
        },
        'jb-altyn-kyz': {
          title: 'The Golden Maiden (Altyn Kyz)',
          publicationYear: '1937',
          genre: 'Musical Drama',
          description: 'Enduring musical stage drama performed for decades.',
        },
        'jb-aichurok': {
          title: 'Aichurok (Opera Libretto)',
          publicationYear: '1939',
          genre: 'Drama / Libretto',
          description:
            'Libretto for the first Kyrgyz national opera based on “Semetei,” co-written with K. Malikov and J. Turusbekov.',
        },
      },
      museumsAndMonuments: {
        'jb-bokonbaev-village-monument': {
          name: 'Monument to Joomart Bokonbaev & Bokonbaevo Village',
          location: 'Ton District, Bokonbaevo Village',
          region: 'Issyk-Kul Region',
          description: 'The district center near where he died was renamed Bokonbaevo in his honor.',
        },
      },
      galleryCaptions: {
        'jb-gal-1': 'Archival photograph of Joomart Bokonbaev',
        'jb-gal-2': 'Shoreline of Lake Issyk-Kul',
      },
      awards: [
        {
          title: 'Order of the Badge of Honor',
          year: '1939',
          description: 'For achievements at the Moscow Decade of Kyrgyz Art.',
        },
      ],
      facts: [
        'Bokonbaevo (administrative center of Ton District) and a major central street in Bishkek carry his name.',
        'He was close friends with Alykul Osmonov during the formative decades of modern Kyrgyz lyricism.',
      ],
      sources: [
        {
          title: 'J. Bokonbaev — Selected Works',
          note: 'Literary scholarship and historical dates.',
        },
      ],
    },
  },

  'sayakbay-karalaev': {
    RU: {
      name: 'Саякбай Каралаев',
      roleTitle: '«Гомер XX века», великий манасчи, Народный артист Киргизской ССР',
      birthplace: 'Иссык-Кульская область, Тонский район, село Ак-Олён',
      shortIntro:
        'Великий манасчи, напевший 500 553 строки трилогии «Манас», неповторимый талант, названный «Гомером XX века».',
      biography: {
        overview: [
          'Саякбай Каралаев (1894–1971) — крупнейший представитель кыргызской устной эпической традиции, Народный артист Киргизской ССР (1939).',
          'Записанная с его слов трилогия «Манас», «Семетей» и «Сейтек» насчитывает более полумиллиона стихотворных строк и является одной из самых грандиозных живых эпических записей в мировой истории.',
        ],
        childhood:
          'Родился в 1894 году в селе Ак-Олён на южном берегу Иссык-Куля и вырос на руках бабушки Дакиш. Дар манасчи раскрылся под наставничеством сказителя Чоюке Омур уулу.',
        education:
          'Специального образования не имел; отличался феноменальной памятью, импровизационным даром и потрясающей актёрской экспрессией.',
        familyBackground:
          'Происходил из рода арык племени бугу; потомки бережно хранят наследие сказителя.',
        lifeEvents: [
          '1918–1922 гг. — служил в Красной Армии на Туркестанском фронте.',
          'С 1935 г. — солист-манасчи Кыргызской филармонии, начало полной записи трилогии.',
          '1939 г. — получил всесоюзное признание на Первой декаде кыргызского искусства в Москве.',
          '1971 г. — скончался в Бишкеке, похоронен на Ала-Арчинском кладбище.',
        ],
        creativeJourney:
          'Помимо «Манаса», исполнял малый эпос «Эр Тёштюк», народные сказки и собственные стихи. Его голос и исполнение запечатлены на киноплёнке и пластинках.',
        contribution:
          'Сохранил полную трилогию великого эпоса «Манас» и продемонстрировал вершину живого устного эпического исполнительства в XX веке.',
      },
      works: {
        'sk-manas': {
          title: '«Манас» (в исполнении Саякбая Каралаева)',
          publicationYear: 'Записи 1935–1947 гг.',
          genre: 'Великий эпос',
          description:
            'Классический вариант от рождения Манаса до Великого похода, отличающийся ярчайшим драматизмом и лиричностью.',
        },
        'sk-semetei': {
          title: '«Семетей» (Эпическая часть)',
          publicationYear: 'Записи 1937–1947 гг.',
          genre: 'Эпос (Часть II трилогии)',
          description:
            'Возвращение Семетея из Бухары в Талас, подвиг Каныкей и история Айчурёк.',
        },
        'sk-seitek': {
          title: '«Сейтек» (Эпическая часть)',
          publicationYear: 'Записи 1940-х гг.',
          genre: 'Эпос (Часть III трилогии)',
          description: 'Заключительная часть о восстановлении народного единства внуком Манаса.',
        },
        'sk-toshtuk': {
          title: 'Эр Тёштюк',
          publicationYear: 'Запись 1938 г.',
          genre: 'Малый эпос',
          description:
            'Наиболее полный вариант древнего мифологического эпоса кыргызского фольклора, записанный от Каралаева.',
        },
      },
      museumsAndMonuments: {
        'sk-manas-ordo': {
          name: 'Комплекс «Манас Ордо» (Музей манасчи)',
          location: 'Таласский район, с. Таш-Арык',
          region: 'Таласская область',
          description:
            'В музее эпоса «Манас» представлены ключевые экспозиции, посвящённые жизни и аудиозаписям Саякбая Каралаева и Сагымбая Орозбакова.',
        },
        'sk-bishkek-monument': {
          name: 'Памятник Саякбаю Каралаеву (площадь Филармонии)',
          location: 'проспект Чуй, 253, у Национальной филармонии, Бишкек',
          region: 'Город Бишкек',
          description: 'Бюст сказителя в архитектурном ансамбле «Манас» у Национальной филармонии.',
        },
      },
      galleryCaptions: {
        'sk-gal-1': 'Великий манасчи Саякбай Каралаев и Чингиз Айтматов (1968 г.)',
        'sk-gal-2': 'Портрет великого манасчи Саякбая Каралаева (архив 1954 г.)',
        'sk-gal-3': 'Ыбырайым Абдрахманов, Тоголок Молдо и Саякбай Каралаев (архив 1930-х гг.)',
      },
      awards: [
        {
          title: 'Народный артист Киргизской ССР',
          year: '1939 г.',
          description: 'За выдающееся эпическое исполнительское искусство.',
        },
        {
          title: 'Портрет на банкноте 500 сомов',
          year: 'Эпоха независимости',
          description: 'Изображение Саякбая Каралаева помещено на банкноте 500 сомов.',
        },
      ],
      facts: [
        'Портрет Саякбая Каралаева изображён на национальной банкноте номиналом 500 сомов.',
        'Напетая им трилогия «Манас» составляет 500 553 строки — в десятки раз больше «Илиады» и «Одиссеи» Гомера.',
        'Чингиз Айтматов назвал его «Гомером XX века», оценив как вершину кыргызского духа.',
      ],
      sources: [
        {
          title: 'Манас. По варианту Саякбая Каралаева (Бишкек, 1984–1991, 2010)',
          note: 'Академические издания.',
        },
        {
          title: 'Архив и фонотека отдела манасоведения НАН КР',
          note: 'Магнитные аудиозаписи и стенограммы 1935–1968 гг.',
        },
      ],
    },
    EN: {
      name: 'Sayakbai Karalaev',
      roleTitle: '“Homer of the 20th Century,” Great Manaschi, People’s Artist of Kyrgyzstan',
      birthplace: 'Issyk-Kul Region, Ton District, Ak-Olon Village',
      shortIntro:
        'Master manaschi whose oral recitation of the Manas trilogy reached 500,553 lines — hailed internationally as the “Homer of the 20th Century.”',
      biography: {
        overview: [
          'Sayakbai Karalaev (1894–1971) was the foremost oral performer of Kyrgyz epic tradition in the 20th century and People’s Artist of the Kyrgyz SSR (1939).',
          'His recorded recitation of “Manas,” “Semetei,” and “Seitek” exceeds half a million lines of verse, standing among the longest live oral epics ever documented.',
        ],
        childhood:
          'Born in 1894 in Ak-Olon village on Lake Issyk-Kul’s southern shore and raised by his grandmother Dakish; nurtured his calling under master bard Choyuke Omur uulu.',
        education:
          'Unschooled in formal academies, he possessed phenomenal memory, improvisational brilliance, and magnetic dramatic expression.',
        familyBackground:
          'Descended from the Aryk lineage of the Bugu tribe; his descendants preserve his cultural legacy.',
        lifeEvents: [
          '1918–1922 — served in the Red Army on the Turkestan Front.',
          'From 1935 — soloist manaschi at the Kyrgyz Philharmonic, initiating full transcription of the trilogy.',
          '1939 — won widespread acclaim during the First Decade of Kyrgyz Art in Moscow.',
          '1971 — passed away in Bishkek and buried at Ala-Archa Cemetery.',
        ],
        creativeJourney:
          'Alongside the Manas trilogy, performed the ancient minor epic “Er Toshtuk,” folktales, and original poems captured on audio discs and newsreels.',
        contribution:
          'Preserved the full three-generation “Manas” trilogy and exemplified oral epic performance at its 20th-century zenith.',
      },
      works: {
        'sk-manas': {
          title: '“Manas” (Recited by Sayakbai Karalaev)',
          publicationYear: 'Recorded 1935–1947',
          genre: 'Grand Epic',
          description:
            'Classic version spanning from Manas’s birth through the Great Campaign, famed for intense drama and lyric power.',
        },
        'sk-semetei': {
          title: '“Semetei” (Epic Part II)',
          publicationYear: 'Recorded 1937–1947',
          genre: 'Epic Trilogy Part II',
          description:
            'Recounts Semetei’s return from Bukhara to Talas, Kanykei’s devotion, and Aichurok’s story.',
        },
        'sk-seitek': {
          title: '“Seitek” (Epic Part III)',
          publicationYear: 'Recorded 1940s',
          genre: 'Epic Trilogy Part III',
          description: 'Closing chapter chronicling restored peace under Manas’s grandson.',
        },
        'sk-toshtuk': {
          title: 'Er Toshtuk',
          publicationYear: 'Recorded 1938',
          genre: 'Minor Epic',
          description:
            'Most complete recorded version of Kyrgyzstan’s ancient mythological heroic epic.',
        },
      },
      museumsAndMonuments: {
        'sk-manas-ordo': {
          name: 'Manas Ordo Complex (Manaschi Museum)',
          location: 'Talas District, Tash-Aryk Village',
          region: 'Talas Region',
          description:
            'Features flagship exhibits on the lives and recordings of Sayakbai Karalaev and Sagymbai Orozbakov.',
        },
        'sk-bishkek-monument': {
          name: 'Monument to Sayakbai Karalaev (Philharmonic Square)',
          location: '253 Chuy Avenue beside the National Philharmonic, Bishkek',
          region: 'Bishkek City',
          description: 'Sculpted bust within the Manas architectural ensemble by the Philharmonic Hall.',
        },
      },
      galleryCaptions: {
        'sk-gal-1': 'Master manaschi Sayakbai Karalaev with Chyngyz Aitmatov (1968)',
        'sk-gal-2': 'Portrait of master manaschi Sayakbai Karalaev (1954 archive)',
        'sk-gal-3': 'Ybyrayym Abdrakhmanov, Togolok Moldo, and Sayakbai Karalaev (1930s archive)',
      },
      awards: [
        {
          title: 'People’s Artist of the Kyrgyz SSR',
          year: '1939',
          description: 'Honoring unparalleled epic performance artistry.',
        },
        {
          title: 'Featured on the 500-Som Banknote',
          year: 'Independence Era',
          description: 'Sayakbai Karalaev’s portrait appears on Kyrgyzstan’s 500-som note.',
        },
      ],
      facts: [
        'Sayakbai Karalaev’s portrait appears on Kyrgyzstan’s 500-som banknote.',
        'His 500,553-line recitation of the Manas trilogy far surpasses the combined length of Homer’s Iliad and Odyssey.',
        'Chyngyz Aitmatov famously called him the “Homer of the 20th Century.”',
      ],
      sources: [
        {
          title: 'Manas: Sayakbai Karalaev Edition (Bishkek, 1984–1991, 2010)',
          note: 'Academic editions.',
        },
        {
          title: 'Archive & Phonotheque of the Manas Studies Department, NAS KR',
          note: '1935–1968 magnetic audio recordings and transcripts.',
        },
      ],
    },
  },

  'sagymbay-orozbakov': {
    RU: {
      name: 'Сагымбай Орозбаков',
      roleTitle: 'Великий классик-манасчи, создатель наиболее поэтичного свода «Манаса»',
      birthplace: 'Иссык-Кульская область, Иссык-Кульский район, село Кабырга',
      shortIntro:
        'Великий классик-манасчи, впервые в 1922–1926 годах давший записать на бумагу свыше 180 тысяч стихотворных строк эпоса «Манас».',
      biography: {
        overview: [
          'Сагымбай Орозбаков (1867–1930) — великий классик кыргызской школы манасчи, автор непревзойдённого по художественному совершенству и языковому богатству варианта эпоса «Манас».',
          'В 1922–1926 годах фольклорист Ыбрайым Абдырахманов записал с его слов 180 378 строк части «Манас» — это стало историческим переломом в деле сохранения великого эпоса.',
        ],
        childhood:
          'Родился в 1867 году в селе Кабырга на северном берегу Иссык-Куля в семье искусного музыканта-сурнайчи Орозбака.',
        education:
          'Освоил арабскую грамоту, а в Нарынской долине перенял классические традиции великих манасчи Келдибека, Балыка, Тыныбека и Найманбая.',
        familyBackground:
          'Его отец Орозбак служил мастером-сурнайчи при дворе Ормон хана; семья высоко ценила искусство слова и музыки.',
        lifeEvents: [
          'В 1916 г. во время Уркуна оказался в Китае, а затем вернулся в Нарын (Кочкор).',
          'В 1922–1926 гг. в Кочкоре, Ат-Башы и Нарыне диктовал «Манас» Ыбрайыму Абдырахманову.',
          'В 1930 г. скончался после болезни в селе Кара-Коо Кочкорского района.',
        ],
        creativeJourney:
          'Богатство поэтического языка, историко-этнографическая точность и художественное мастерство его варианта получили высочайшую оценку академика В. М. Жирмунского и М. О. Ауэзова.',
        contribution:
          'Заложил основу системной фиксации полного художественного текста «Манаса» и его признания в мировой науке.',
      },
      works: {
        'so-manas-180k': {
          title: 'Эпос «Манас» (вариант Сагымбая Орозбакова)',
          publicationYear: 'Записи 1922–1926 гг. (Акад. изд. 1978–1982)',
          genre: 'Великий эпос',
          description:
            'Более 180 тысяч стихотворных строк, записанных Ыбрайымом Абдырахмановым арабской графикой. Содержит богатейшую сокровищницу обычаев, военной тактики и кыргызского языка.',
        },
        'so-chon-kazat': {
          title: 'Поминки по Кёкётёю и Великий поход (классические главы)',
          publicationYear: 'Записи 1922–1926 гг.',
          genre: 'Эпическая поэзия',
          description:
            'Центральные главы эпоса, наиболее подробно передающие этнографические детали в устах Сагымбая Орозбакова.',
        },
      },
      museumsAndMonuments: {
        'so-manas-ordo': {
          name: 'Историко-культурный комплекс «Манас Ордо» (Зал манасоведения)',
          location: 'Таласский район, с. Таш-Арык',
          region: 'Таласская область',
          description:
            'В залах музея представлены копии рукописных страниц 1922–1926 гг. и биографические материалы Сагымбая Орозбакова.',
        },
        'so-kochkor-memorial': {
          name: 'Мавзолей Сагымбая Орозбакова (Кочкор)',
          location: 'Кочкорский район, местность Кара-Коо / Ара-Кёль',
          region: 'Нарынская область',
          description:
            'Памятное место в Кочкорской долине, где великий манасчи провёл последние годы и был похоронен.',
        },
      },
      galleryCaptions: {
        'so-gal-1': 'Архивная фотография Сагымбая Орозбакова',
        'so-gal-2': 'Гумбез Манаса в Таласской долине («Манас Ордо»)',
      },
      awards: [
        {
          title: 'Академическое 9-томное издание',
          year: '1995–2014 гг.',
          description: 'Вышло полное научное издание эпоса «Манас» по варианту Сагымбая Орозбакова.',
        },
      ],
      facts: [
        'Собиратель Ыбрайым Абдырахманов четыре года сопровождал Сагымбая Орозбакова, записав свыше 180 тысяч строк.',
        'Его вариант считается вершиной поэтического мастерства и этнографической полноты эпоса «Манас».',
      ],
      sources: [
        {
          title: 'Манас: по варианту С. Орозбакова (в 4 т., 1978–1982; в 9 т.)',
          note: 'Академическая текстология НАН КР.',
        },
        {
          title: 'Рукописный фонд Ы. Абдырахманова 1922–1926 гг. (НАН КР)',
          note: 'Подлинные тетради, записанные арабской графикой.',
        },
      ],
    },
    EN: {
      name: 'Sagymbai Orozbakov',
      roleTitle: 'Classical Master Manaschi, Author of the Most Poetic Manas Edition',
      birthplace: 'Issyk-Kul Region, Issyk-Kul District, Kabyrga Village',
      shortIntro:
        'Great classical manaschi whose 180,000+ line recitation was first transcribed onto paper between 1922 and 1926.',
      biography: {
        overview: [
          'Sagymbai Orozbakov (1867–1930) was a supreme classicist of the Kyrgyz manaschi school whose rendition of “Manas” is unmatched for poetic artistry and lexical richness.',
          'Between 1922 and 1926, folklorist Ybyrayym Abdyrakhmanov recorded 180,378 lines from his recitation—a historic milestone in preserving the epic.',
        ],
        childhood:
          'Born in 1867 in Kabyrga village on Lake Issyk-Kul’s northern shore into the family of skilled surnai musician Orozbak.',
        education:
          'Learned Arabic literacy and absorbed classical epic styles in Naryn from masters Keldibek, Balyk, Tynybek, and Naimanbai.',
        familyBackground:
          'His father Orozbak played surnai at Ormon Khan’s court; the family cherished music and oral storytelling.',
        lifeEvents: [
          '1916 — displaced to China during Urkun before returning to Kochkor, Naryn.',
          '1922–1926 — dictated the epic across Kochkor, At-Bashy, and Naryn to Ybyrayym Abdyrakhmanov.',
          '1930 — passed away following illness in Kara-Koo village, Kochkor District.',
        ],
        creativeJourney:
          'Celebrated by academicians V. M. Zhirmunsky and M. O. Auezov for linguistic richness, ethnographic precision, and majestic descriptive depth.',
        contribution:
          'Enabled the first systematic full-text documentation of “Manas,” introducing it to global scholarship.',
      },
      works: {
        'so-manas-180k': {
          title: 'Epic of “Manas” (Sagymbai Orozbakov Edition)',
          publicationYear: 'Recorded 1922–1926 (Academic ed. 1978–1982)',
          genre: 'Grand Epic',
          description:
            'Over 180,000 lines written in Arabic script by Ybyrayym Abdyrakhmanov, preserving vast ethnographic and linguistic treasures.',
        },
        'so-chon-kazat': {
          title: 'Memorial Feast of Kokotoi & Great Campaign (Classic Cantos)',
          publicationYear: 'Recorded 1922–1926',
          genre: 'Epic Poetry',
          description:
            'Central cantos renowned for extraordinary ethnographic detail in Orozbakov’s telling.',
        },
      },
      museumsAndMonuments: {
        'so-manas-ordo': {
          name: 'Manas Ordo Complex (Manas Studies Hall)',
          location: 'Talas District, Tash-Aryk Village',
          region: 'Talas Region',
          description:
            'Displays reproductions of the 1922–1926 manuscript pages and biographical exhibits.',
        },
        'so-kochkor-memorial': {
          name: 'Mausoleum of Sagymbai Orozbakov (Kochkor)',
          location: 'Kochkor District, Kara-Koo / Ara-Kol area',
          region: 'Naryn Region',
          description: 'Memorial sanctuary in the Kochkor valley where the bard spent his final years.',
        },
      },
      galleryCaptions: {
        'so-gal-1': 'Archival photograph of Sagymbai Orozbakov',
        'so-gal-2': 'Kumbez of Manas in the Talas Valley (“Manas Ordo”)',
      },
      awards: [
        {
          title: 'Complete 9-Volume Academic Edition',
          year: '1995–2014',
          description: 'Full scholarly publication of Sagymbai Orozbakov’s recitation of “Manas.”',
        },
      ],
      facts: [
        'Folklorist Ybyrayym Abdyrakhmanov traveled alongside Sagymbai Orozbakov for four years to transcribe over 180,000 lines.',
        'His version is prized as the poetic and ethnographic gold standard of the Manas epic.',
      ],
      sources: [
        {
          title: 'Manas: S. Orozbakov Edition (4 vols., 1978–1982; 9 vols.)',
          note: 'NAS KR academic edition.',
        },
        {
          title: 'Y. Abdyrakhmanov 1922–1926 Manuscript Archive (NAS KR)',
          note: 'Original Arabic-script field notebooks.',
        },
      ],
    },
  },
};
