import type { WriterTranslationOverlay } from './writersTranslations';

export const WRITERS_TRANSLATIONS_PART1: Record<string, Record<'RU' | 'EN', WriterTranslationOverlay>> = {
  'chyngyz-aitmatov': {
    RU: {
      name: 'Чингиз Айтматов',
      roleTitle: 'Народный писатель Кыргызстана, классик мировой литературы, дипломат',
      birthplace: 'Таласская область, Кара-Бууринский район, село Шекер',
      shortIntro:
        'Великий писатель, открывший кыргызскую литературу миру. Его произведения переведены более чем на 170 языков.',
      biography: {
        overview: [
          'Чингиз Торекулович Айтматов (12 декабря 1928 — 10 июня 2008) — крупнейший писатель XX–XXI веков, творивший на кыргызском и русском языках, Герой Кыргызской Республики, Герой Социалистического Труда, дипломат и общественный деятель.',
          'Органично соединив устную мифологическую традицию кыргызского народа, национальное самосознание и общечеловеческий гуманизм, он создал повести и романы, вошедшие в золотой фонд мировой литературы.',
        ],
        childhood:
          'Детство прошло в селе Шекер Таласской долины. После ареста отца в 1937 году мать Нагима Хамзаевна воспитала детей в Шекере. В годы Великой Отечественной войны подростком Чингиз работал секретарём сельсовета и налоговым агентом, разделив с односельчанами все тяготы тыла.',
        education:
          'Окончил Джамбульский зооветеринарный техникум (1948), Кыргызский сельскохозяйственный институт (1953) и Высшие литературные курсы при Литературном институте им. М. Горького в Москве (1956–1958).',
        familyBackground:
          'Отец — Торекул Айтматов, видный государственный деятель 1920–1930-х гг. (репрессирован в 1937 г., расстрелян в 1938 г.; останки найдены в «Ата-Бейите» в 1991 г.). Мать — Нагима Абдувалиева, образованная женщина и главная опора семьи. Супруги: Керез Шамшибаева и Мария Айтматова; дети — Санжар, Аскар, Эльдар, Ширин.',
        lifeEvents: [
          '12 декабря 1928 г. — родился в селе Шекер Таласской области.',
          '1937–1945 гг. — трагедия репрессии отца Торекула Айтматова и военное детство в Шекере.',
          '1952 г. — публикация первого рассказа «Газетчик Дзюйо».',
          '1958 г. — выход повести «Джамиля» и мировое признание (восторженный отзыв Луи Арагона).',
          '1986 г. — организация международного «Иссык-Кульского форума».',
          '1990–2008 гг. — дипломатическая служба послом в странах Бенилюкса (Бельгия, Люксембург, Нидерланды).',
          '10 июня 2008 г. — скончался в Нюрнберге; похоронен в мемориальном комплексе «Ата-Бейит».',
        ],
        creativeJourney:
          'Начав с рассказов в 1952 году, в 1958-м после «Джамили» обрёл мировую славу. В 1960-е годы вышел цикл «Повести гор и степей», в 1970-е — «Белый пароход», в 1980-е — романы «И дольше века длится день» («Буранный полустанок») и «Плаха». Был уникальным писателем-билингвом, одинаково свободно писавшим на кыргызском и русском языках.',
        contribution:
          'Вывел кыргызскую прозу за национальные рамки, превратив темы мифа, легенды, экологии, исторической памяти (образ «манкурта») и нравственной ответственности в неотъемлемую часть мировой философской литературы.',
      },
      works: {
        'aitmatov-jamilya': {
          title: 'Джамиля',
          publicationYear: '1958',
          genre: 'Лирическая повесть',
          description:
            'Всемирно известная повесть о чистой любви Данияра и Джамили в военном кыргызском аиле, свободе и нравственном выборе. Луи Арагон назвал её «самой прекрасной историей любви на свете».',
        },
        'aitmatov-first-teacher': {
          title: 'Первый учитель',
          publicationYear: '1962',
          genre: 'Повесть',
          description:
            'История самоотверженного учителя Дюйшена, открывшего в 1920-е годы первую школу в далёком кыргызском аиле, и судьбы его ученицы Алтынай.',
        },
        'aitmatov-mothers-field': {
          title: 'Материнское поле',
          publicationYear: '1963',
          genre: 'Повесть',
          description:
            'Трагический диалог матери Толгонай и Земли-кормилицы о мужестве и величии женщины, потерявшей на войне мужа и сыновей.',
        },
        'aitmatov-gulsarat': {
          title: 'Прощай, Гульсары!',
          publicationYear: '1966',
          genre: 'Повесть',
          description:
            'Через судьбу табунщика Танабая Бакасова и иноходца Гульсары отражены общественные противоречия середины XX века и поиски правды и справедливости.',
        },
        'aitmatov-white-ship': {
          title: 'Белый пароход',
          publicationYear: '1970',
          genre: 'Повесть-притча',
          description:
            'Философская притча о столкновении светлой веры семилетнего мальчика на иссык-кульском кордоне в сказку о Рогатой Матери-оленихе и белом пароходе с жестокой реальностью.',
        },
        'aitmatov-day-lasts': {
          title: 'И дольше века длится день',
          publicationYear: '1980',
          genre: 'Философский роман',
          description:
            'Через один день жизни Буранного Едигея в сарыозекской степи роман глубоко исследует утрату исторической памяти (легенда о манкурте) и космическую ответственность человечества.',
        },
        'aitmatov-scaffold': {
          title: 'Плаха',
          publicationYear: '1986',
          genre: 'Роман',
          description:
            'Через судьбы волчицы Акбары и Ташчайнара, а также Авдия Каллистратова и Бостона Уркунчиева показаны разрушение природы и духовный кризис человека.',
        },
      },
      museumsAndMonuments: {
        'aitmatov-house-museum': {
          name: 'Дом-музей Чингиза Айтматова (Бишкек)',
          location: 'Чон-Арык, ул. Семетей, Бишкек',
          region: 'Город Бишкек',
          establishedDate: '2014 год (общественный музей)',
          description:
            'Дом, где писатель жил и работал в последние десятилетия жизни. Сохранены рабочий кабинет, личная библиотека, зарубежные издания и дипломатические реликвии.',
        },
        'aitmatov-ata-beyit': {
          name: 'Историко-мемориальный комплекс «Ата-Бейит»',
          location: 'Аламудунский район, близ села Чон-Таш',
          region: 'Чуйская область',
          establishedDate: '2000 г. (мавзолей писателя — после 2008 г.)',
          description:
            'Священное место упокоения жертв репрессий 1938 года, включая Торекула Айтматова. В 2008 году рядом с отцом был похоронен и Чингиз Айтматов.',
        },
        'aitmatov-sheker-ordo': {
          name: 'Историко-культурный комплекс «Чингиз-Ордо» в селе Шекер',
          location: 'Таласская область, Айтматовский район, с. Шекер',
          region: 'Таласская область',
          establishedDate: '2018 год (обновлённый комплекс)',
          description:
            'Сельской музей и культурный центр на малой родине писателя, хранящий память о его детстве и семье.',
        },
        'aitmatov-ala-too-monument': {
          name: 'Памятник Чингизу Айтматову (площадь Ала-Тоо)',
          location: 'Южная сторона площади Ала-Тоо, проспект Чуй, Бишкек',
          region: 'Город Бишкек',
          establishedDate: '30 августа 2011 г.',
          description:
            'Бронзовый монумент, установленный к 20-летию независимости страны как символ мирового значения творчества писателя.',
        },
      },
      galleryCaptions: {
        'ca-gal-1': 'Чингиз Айтматов (архивная фотография 2006 г.)',
        'ca-gal-2': 'Чингиз Айтматов на литературной встрече в Берлине (2007 г.)',
        'ca-gal-3': 'Дом-музей Чингиза Айтматова в Бишкеке',
        'ca-gal-4': 'Национальный историко-мемориальный комплекс «Ата-Бейит»',
      },
      awards: [
        {
          title: 'Герой Кыргызской Республики (знак особого отличия «Ак-Шумкар»)',
          year: '1997 г.',
          description: 'За выдающийся вклад в духовную культуру нации.',
        },
        {
          title: 'Герой Социалистического Труда',
          year: '1978 г.',
          description: 'За большие заслуги в развитии советской и мировой литературы.',
        },
        {
          title: 'Лауреат Ленинской премии',
          year: '1963 г.',
          description: 'Присуждена за книгу «Повести гор и степей».',
        },
        {
          title: 'Государственные премии СССР (трижды лауреат)',
          year: '1968, 1977, 1983 гг.',
          description: 'За повести «Прощай, Гульсары!», «Белый пароход» и роман «И дольше века длится день».',
        },
        {
          title: 'Народный писатель Киргизской ССР',
          year: '1968 г.',
          description: 'Признание особой роли в развитии национальной литературы.',
        },
      ],
      facts: [
        'По данным ЮНЕСКО, Чингиз Айтматов входит в число самых читаемых и переводимых авторов XX века: его книги вышли более чем на 170 языках общим тиражом свыше 100 миллионов экземпляров.',
        'По его произведениям сняты фильмы, вошедшие в мировую киноклассику: «Первый учитель» (А. Кончаловский), «Белый пароход» (Б. Шамшиев), «Красное яблоко» (Т. Океев), «Материнское поле».',
        '2008 год был объявлен в Кыргызстане Годом Чингиза Айтматова; его имя носят культурный центр на Иссык-Куле, главный проспект в Бишкеке и Государственный русский театр драмы.',
      ],
      sources: [
        {
          title: 'Ч. Айтматов — Полное собрание сочинений в 8 томах (Бишкек, 2008)',
          note: 'Академическое издание и библиографический указатель.',
        },
        {
          title: 'Архив Института языка и литературы им. Ч. Айтматова (НАН КР)',
          note: 'Рукописи, письма и авторские редакции.',
        },
        {
          title: 'Историко-мемориальный комплекс «Ата-Бейит» и музей в с. Шекер',
          note: 'Семейная история и мемориальные документы.',
        },
      ],
      aitmatovSpecial: {
        shekerChildhood: [
          'Село Шекер — духовная колыбель, сформировавшая мировоззрение писателя. В детстве он жадно слушал сказки бабушки Айымкан, народные плачи-кошоки и впитывал быт джайлоо.',
          'В 1937 году перед арестом в Москве отец Торекул Айтматов успел отправить семью в Шекер. Эта трагедия впоследствии легла в основу тем справедливости, исторической памяти и судьбы репрессированного поколения.',
        ],
        worldLiteratureImpact: [
          'После перевода «Джамили» на французский язык Луи Арагоном в 1959 году, назвавшим её «самой прекрасной повестью о любви», перед Айтматовым открылись двери издательств Европы, Азии и Америки.',
          'Притча о манкуртах из романа «И дольше века длится день» вошла в мировую философию и социологию как емкое понятие, обозначающее трагедию беспамятства и утраты корней.',
        ],
        timeline: [
          {
            year: '1928 г.',
            title: 'Рождение в селе Шекер',
            description: 'Родился в аиле Шекер Таласской долины.',
          },
          {
            year: '1937–1945 гг.',
            title: 'Репрессии и военное детство',
            description: 'Арест и гибель отца, работа подростком-секретарём в тылу в селе Шекер.',
          },
          {
            year: '1952–1958 гг.',
            title: 'Литературный дебют и «Джамиля»',
            description: 'Первые рассказы, Высшие литературные курсы в Москве и выход повести «Джамиля».',
          },
          {
            year: '1962–1975 гг.',
            title: 'Золотая пора повестей',
            description: 'Публикация повестей «Первый учитель», «Материнское поле», «Прощай, Гульсары!», «Белый пароход».',
          },
          {
            year: '1980–1986 гг.',
            title: 'Романы и Иссык-Кульский форум',
            description: 'Выход романов «И дольше века длится день» (1980) и «Плаха» (1986), организация форума интеллектуалов.',
          },
          {
            year: '1990–2008 гг.',
            title: 'Дипломатическая миссия и прощание',
            description: 'Служба послом в Европе, погребение в комплексе «Ата-Бейит» в 2008 году.',
          },
        ],
        memorialHighlights: [
          {
            name: 'Мемориальный комплекс «Ата-Бейит»',
            location: 'Чуйская область, с. Чон-Таш',
            description: 'Национальная святыня, где покоятся Торекул Айтматов и Чингиз Айтматов.',
          },
          {
            name: 'Комплекс «Чингиз-Ордо»',
            location: 'Таласская область, с. Шекер',
            description: 'Музей и культурный центр на малой родине писателя.',
          },
          {
            name: 'Дом-музей в Бишкеке',
            location: 'Бишкек, Чон-Арык',
            description: 'Дом с личной библиотекой, рабочим столом и подлинными рукописями.',
          },
        ],
        globalTranslationsNote:
          'Точные даты публикаций и переводы всех произведений Чингиза Айтматова подтверждены Национальной библиотекой КР и библиографическим реестром ЮНЕСКО «Index Translationum».',
      },
    },
    EN: {
      name: 'Chyngyz Aitmatov',
      roleTitle: 'People’s Writer of Kyrgyzstan, World Literature Classic, Diplomat',
      birthplace: 'Talas Region, Kara-Buura District, Sheker Village',
      shortIntro:
        'Towering Kyrgyz author who brought Kyrgyz literature to global prominence; his works have been translated into over 170 languages.',
      biography: {
        overview: [
          'Chyngyz Torokulovich Aitmatov (December 12, 1928 – June 10, 2008) was a monumental bilingual writer in Kyrgyz and Russian, Hero of the Kyrgyz Republic, Hero of Socialist Labor, statesman, and diplomat.',
          'Blending Kyrgyz oral mythology and national consciousness with universal humanism, he created novellas and novels treasured across world literature.',
        ],
        childhood:
          'Raised in Sheker village in the Talas Valley. After his father’s arrest during the 1937 purges, his mother Nagima Khamzaevna brought up the children in Sheker. During World War II, young Chyngyz served as village council secretary and tax collector, witnessing wartime hardships firsthand.',
        education:
          'Graduated from the Jambul Veterinary College (1948), the Kyrgyz Agricultural Institute (1953), and the Higher Literary Courses at the Gorky Literary Institute in Moscow (1956–1958).',
        familyBackground:
          'Father: Torokul Aitmatov, a prominent Kyrgyz statesman of the 1920s–1930s (arrested 1937, executed 1938; remains recovered at Ata-Beyit in 1991). Mother: Nagima Abduvalieva. Wives: Kerez Shamshibaeva and Maria Aitmatova; children: Sanjar, Askar, Eldar, Shirin.',
        lifeEvents: [
          'December 12, 1928 — born in Sheker village, Talas Region.',
          '1937–1945 — father’s political repression and wartime youth in Sheker.',
          '1952 — published his debut short story “Newspaper Boy Dzyuio.”',
          '1958 — publication of “Jamilya,” praised globally by Louis Aragon.',
          '1986 — founded the international Issyk-Kul Forum.',
          '1990–2008 — served as ambassador to the Benelux countries (Belgium, Luxembourg, Netherlands).',
          'June 10, 2008 — passed away in Nuremberg and was interred at the Ata-Beyit Memorial Complex.',
        ],
        creativeJourney:
          'Beginning with short stories in 1952, Aitmatov gained worldwide renown with “Jamilya” (1958), followed by “Tales of the Mountains and Steppes” (1960s), “The White Ship” (1970), “The Day Lasts More Than a Hundred Years” (1980), and “The Scaffold” (1986), writing fluently in both Kyrgyz and Russian.',
        contribution:
          'Elevated Kyrgyz prose from local storytelling into global philosophical literature through themes of myth, ecology, historical memory (“mankurt”), and moral conscience.',
      },
      works: {
        'aitmatov-jamilya': {
          title: 'Jamilya',
          publicationYear: '1958',
          genre: 'Lyrical Novella',
          description:
            'Internationally celebrated novella depicting pure love, personal freedom, and moral courage in a wartime Kyrgyz village — hailed by Louis Aragon as “the most beautiful love story in the world.”',
        },
        'aitmatov-first-teacher': {
          title: 'The First Teacher',
          publicationYear: '1962',
          genre: 'Novella',
          description:
            'Story of selfless educator Duishon opening a school in a remote 1920s mountain village and transforming the life of young Altynai.',
        },
        'aitmatov-mothers-field': {
          title: 'Mother’s Field',
          publicationYear: '1963',
          genre: 'Novella',
          description:
            'Moving dialogue between grieving mother Tolgonai and Mother Earth honoring wartime sacrifice and quiet human resilience.',
        },
        'aitmatov-gulsarat': {
          title: 'Farewell, Gulsary!',
          publicationYear: '1966',
          genre: 'Novella',
          description:
            'Traces the bond between herder Tanabai Bakasov and his pacer Gulsary amidst mid-20th-century social upheavals and moral struggle.',
        },
        'aitmatov-white-ship': {
          title: 'The White Ship',
          publicationYear: '1970',
          genre: 'Philosophical Parable Novella',
          description:
            'A seven-year-old boy’s pure belief in the Horned Mother Deer legend and a distant white ship collides tragically with harsh adult reality by Lake Issyk-Kul.',
        },
        'aitmatov-day-lasts': {
          title: 'The Day Lasts More Than a Hundred Years',
          publicationYear: '1980',
          genre: 'Philosophical Novel',
          description:
            'Set on a single day at Buranny railway station, exploring cosmic responsibility and the tragic loss of historical memory through the “mankurt” legend.',
        },
        'aitmatov-scaffold': {
          title: 'The Scaffold',
          publicationYear: '1986',
          genre: 'Novel',
          description:
            'Weaves the tragedy of wolves Akbara and Tashchainar with human spiritual crisis and ecological devastation across the steppe.',
        },
      },
      museumsAndMonuments: {
        'aitmatov-house-museum': {
          name: 'Chyngyz Aitmatov House-Museum (Bishkek)',
          location: 'Chon-Aryk, Semetei Street, Bishkek',
          region: 'Bishkek City',
          establishedDate: '2014 (public museum)',
          description:
            'Home where the writer lived and worked during his final decades, preserving his study, library, international editions, and diplomatic memorabilia.',
        },
        'aitmatov-ata-beyit': {
          name: 'Ata-Beyit Historical-Memorial Complex',
          location: 'Alamudun District near Chon-Tash Village',
          region: 'Chuy Region',
          establishedDate: '2000 (writer’s mausoleum added after 2008)',
          description:
            'National sanctuary honoring 1938 purge victims including Torokul Aitmatov, where Chyngyz Aitmatov was laid to rest beside his father in 2008.',
        },
        'aitmatov-sheker-ordo': {
          name: 'Chyngyz-Ordo Historical-Cultural Complex in Sheker',
          location: 'Talas Region, Aitmatov District, Sheker Village',
          region: 'Talas Region',
          establishedDate: '2018 (renovated complex)',
          description:
            'Village museum and cultural center preserving memories of Aitmatov’s childhood in Sheker.',
        },
        'aitmatov-ala-too-monument': {
          name: 'Monument to Chyngyz Aitmatov (Ala-Too Square)',
          location: 'South side of Ala-Too Square, Chuy Avenue, Bishkek',
          region: 'Bishkek City',
          establishedDate: 'August 30, 2011',
          description:
            'Bronze statue erected for the 20th anniversary of Kyrgyz independence honoring Aitmatov’s stature in world literature.',
        },
      },
      galleryCaptions: {
        'ca-gal-1': 'Chyngyz Aitmatov (2006 archival photograph)',
        'ca-gal-2': 'Chyngyz Aitmatov at a literary gathering in Berlin (2007)',
        'ca-gal-3': 'Chyngyz Aitmatov House-Museum in Bishkek',
        'ca-gal-4': 'Ata-Beyit National Historical-Memorial Complex',
      },
      awards: [
        {
          title: 'Hero of the Kyrgyz Republic (“Ak-Shumkar” Medal)',
          year: '1997',
          description: 'For extraordinary service to the spiritual heritage of the nation.',
        },
        {
          title: 'Hero of Socialist Labor',
          year: '1978',
          description: 'For outstanding contributions to Soviet and world literature.',
        },
        {
          title: 'Lenin Prize Laureate',
          year: '1963',
          description: 'Awarded for “Tales of the Mountains and Steppes.”',
        },
        {
          title: 'USSR State Prizes (Three-time Laureate)',
          year: '1968, 1977, 1983',
          description: 'For “Farewell, Gulsary!,” “The White Ship,” and “The Day Lasts More Than a Hundred Years.”',
        },
        {
          title: 'People’s Writer of the Kyrgyz SSR',
          year: '1968',
          description: 'Recognition of his preeminent standing in national literature.',
        },
      ],
      facts: [
        'According to UNESCO, Chyngyz Aitmatov ranks among the most widely read and translated 20th-century authors, published in over 170 languages with more than 100 million copies.',
        'Classic film adaptations of “The First Teacher” (Konchalovsky), “The White Ship” (Shamshiev), “The Red Apple” (Okeyev), and “Mother’s Field” define Kyrgyz cinema.',
        '2008 was declared the Year of Chyngyz Aitmatov; a major avenue in Bishkek, cultural center at Issyk-Kul, and the Russian Drama Theater carry his name.',
      ],
      sources: [
        {
          title: 'Ch. Aitmatov — Complete Collected Works in 8 Volumes (Bishkek, 2008)',
          note: 'Academic edition and comprehensive bibliography.',
        },
        {
          title: 'Archives of the Ch. Aitmatov Institute of Language and Literature (NAS KR)',
          note: 'Manuscripts, correspondence, and early drafts.',
        },
        {
          title: 'Ata-Beyit Memorial Complex & Sheker Village Museum',
          note: 'Family records and memorial documentation.',
        },
      ],
      aitmatovSpecial: {
        shekerChildhood: [
          'Sheker village formed the spiritual cradle of Aitmatov’s imagination, where his grandmother Aiymkan’s folktales, oral laments, and jailoo summer traditions shaped his voice.',
          'Before his arrest in Moscow in 1937, father Torokul sent the family back to Sheker. This trauma directly inspired Aitmatov’s lifelong themes of justice, memory, and silenced generations.',
        ],
        worldLiteratureImpact: [
          'When Louis Aragon translated “Jamilya” into French in 1959 and praised it as the world’s finest love story, Aitmatov’s voice resonated immediately across Europe, Asia, and the Americas.',
          'The “mankurt” parable in “The Day Lasts More Than a Hundred Years” entered global philosophy and sociology as a potent symbol of erased memory.',
        ],
        timeline: [
          {
            year: '1928',
            title: 'Birth in Sheker',
            description: 'Born in Sheker village in the Talas Valley.',
          },
          {
            year: '1937–1945',
            title: 'Purges & Wartime Youth',
            description: 'Father’s arrest and wartime labor as teenage council secretary in Sheker.',
          },
          {
            year: '1952–1958',
            title: 'Literary Debut & “Jamilya”',
            description: 'Early short stories, Higher Literary Courses in Moscow, and “Jamilya.”',
          },
          {
            year: '1962–1975',
            title: 'Golden Age of Novellas',
            description: 'Published “The First Teacher,” “Mother’s Field,” “Farewell, Gulsary!,” and “The White Ship.”',
          },
          {
            year: '1980–1986',
            title: 'Novels & Issyk-Kul Forum',
            description: 'Authored “The Day Lasts More Than a Hundred Years” and “The Scaffold”; convened the Issyk-Kul Forum.',
          },
          {
            year: '1990–2008',
            title: 'Ambassadorship & Final Resting Place',
            description: 'Served as envoy in Europe and laid to rest at Ata-Beyit in 2008.',
          },
        ],
        memorialHighlights: [
          {
            name: 'Ata-Beyit Memorial Complex',
            location: 'Chuy Region, Chon-Tash',
            description: 'National sanctuary holding the tombs of Torokul and Chyngyz Aitmatov.',
          },
          {
            name: 'Chyngyz-Ordo Complex',
            location: 'Talas Region, Sheker Village',
            description: 'Museum and cultural center in the writer’s birthplace.',
          },
          {
            name: 'Bishkek House-Museum',
            location: 'Bishkek, Chon-Aryk',
            description: 'Preserves his personal library, desk, and original manuscripts.',
          },
        ],
        globalTranslationsNote:
          'Publication dates and translations of all works by Chyngyz Aitmatov are verified by the National Library of the Kyrgyz Republic and UNESCO’s Index Translationum registry.',
      },
    },
  },

  'tugolbay-sydykbekov': {
    RU: {
      name: 'Тюгёльбай Сыдыкбеков',
      roleTitle: 'Народный писатель Кыргызстана, академик, патриарх кыргызского романа',
      birthplace: 'Иссык-Кульская область, Тюпский район, село Кен-Суу',
      shortIntro:
        'Один из основоположников кыргызской советской прозы и классического романа, первый Герой Кыргызской Республики.',
      biography: {
        overview: [
          'Тюгёльбай Сыдыкбеков (1912–1997) — крупнейший мастер кыргызской прозы XX века, Народный писатель Кыргызстана (1968), академик Национальной академии наук КР (1954), Герой Кыргызской Республики (1997).',
          'В эпических масштабах отобразил исторические переломы XX века, жизнь аила, труд в тылу в годы войны и древнюю историю народа (роман «Кёк асаба»).',
        ],
        childhood:
          'Родился в 1912 году в селе Кен-Суу Тюпского района на Иссык-Куле. Рано осиротев, воспитывался дедом Сыдыкбеком и матерью, с детства впитывая народное красноречие.',
        education:
          'Учился во Фрунзенском сельскохозяйственном техникуме и Среднеазиатском зооветеринарном институте в Ашхабаде.',
        familyBackground:
          'Вышел из простой, но глубоко ценившей народное слово семьи рода бугу из Кен-Суу.',
        lifeEvents: [
          'В 1930-е годы опубликовал первые стихи и очерки в газете «Ленинчил жаш».',
          'В 1937–1938 гг. вышел роман «Кен-Суу» — один из первых крупных романов кыргызской литературы.',
          'В 1949 г. удостоен Государственной премии СССР за роман «Люди наших дней».',
          'Написанный в конце 1960-х гг. исторический роман «Кёк асаба» около 20 лет находился под запретом и вышел в свет только в 1989 году.',
        ],
        creativeJourney:
          'Начав с поэзии, перешёл к эпической прозе. Романы «Кен-Суу», «Темир», «Люди наших дней», «Дети гор», трилогия «Женщины» и «Кёк асаба» раскрыли всю мощь кыргызского художественного слова.',
        contribution:
          'Поднял кыргызский роман на профессиональный уровень и отстоял чистоту и лексическое богатство кыргызского языка.',
      },
      works: {
        'ts-ken-suu': {
          title: 'Кен-Суу',
          publicationYear: '1937–1938',
          genre: 'Роман',
          description:
            'Один из первых крупных кыргызских романов, описывающий социальные перемены в аиле 1920–1930-х годов.',
        },
        'ts-people': {
          title: 'Люди наших дней',
          publicationYear: '1948',
          genre: 'Роман',
          description:
            'Роман о сплочённости тружеников тыла Прииссыккулья и дружбе народов в годы Великой Отечественной войны.',
        },
        'ts-mountain-children': {
          title: 'Дети гор',
          publicationYear: '1953',
          genre: 'Роман',
          description:
            'Произведение о послевоенной горной школе, становлении характеров подростков и воспитании.',
        },
        'ts-kok-asaba': {
          title: 'Кёк асаба (Голубое знамя)',
          publicationYear: '1989',
          genre: 'Исторический роман',
          description:
            'Эпический исторический роман о борьбе древних кыргызских племён орхоно-енисейской эпохи за свободу, единство и государственность.',
        },
      },
      museumsAndMonuments: {
        'ts-ken-suu-museum': {
          name: 'Школьный музей им. Тюгёльбая Сыдыкбекова в с. Кен-Суу',
          location: 'Тюпский район, с. Кен-Суу',
          region: 'Иссык-Кульская область',
          description:
            'Музейный зал в родном селе писателя, посвящённый его творчеству, книгам и личным вещам.',
        },
        'ts-bishkek-monument': {
          name: 'Памятник-бюст Тюгёльбаю Сыдыкбекову (Аллея классиков)',
          location: 'Район ул. Пушкина / бульвара Эркиндик, Бишкек',
          region: 'Город Бишкек',
          description: 'Бюст на Аллее классиков кыргызской литературы в столице.',
        },
      },
      galleryCaptions: {
        'ts-gal-1': 'Архивный портрет Тюгёльбая Сыдыкбекова',
        'ts-gal-2': 'Члены Союза писателей Киргизской ССР З. Бектенов, А. Токомбаев, Т. Байджиев, Т. Сыдыкбеков (Иссык-Ата, 1946 г.)',
        'ts-gal-3': 'Иссык-Кульская долина — родина писателя',
      },
      awards: [
        {
          title: 'Герой Кыргызской Республики (знак «Ак-Шумкар»)',
          year: '1997 г.',
          description: 'Один из самых первых обладателей высшего звания независимого Кыргызстана.',
        },
        {
          title: 'Государственная премия СССР (Сталинская премия)',
          year: '1949 г.',
          description: 'За роман «Люди наших дней».',
        },
        {
          title: 'Народный писатель Кыргызстана и академик НАН КР',
          year: '1954 / 1968 гг.',
          description: 'За выдающийся вклад в литературу и науку.',
        },
      ],
      facts: [
        'Тюгёльбай Сыдыкбеков одним из первых получил высшее звание «Герой Кыргызской Республики» (1997 г.).',
        'Его роман «Кёк асаба» почти двадцать лет задерживался советской цензурой, но писатель не отступил от исторической правды.',
        'За исключительное знание лексического богатства родного языка его называли «живым словарём».',
      ],
      sources: [
        {
          title: 'Т. Сыдыкбеков — Собрание исторических романов и статей',
          note: 'Бишкекские издания и исследования Института языка и литературы НАН КР.',
        },
        {
          title: 'Архивные данные мемориала Ала-Арчинского кладбища',
          note: 'Официальные биографические даты.',
        },
      ],
    },
    EN: {
      name: 'Tugolbay Sydykbekov',
      roleTitle: 'People’s Writer of Kyrgyzstan, Academician, Patriarch of the Kyrgyz Novel',
      birthplace: 'Issyk-Kul Region, Tup District, Ken-Suu Village',
      shortIntro:
        'Founding master of modern Kyrgyz prose and the classical novel; one of the first recipients of Hero of the Kyrgyz Republic.',
      biography: {
        overview: [
          'Tugolbay Sydykbekov (1912–1997) was a giant of 20th-century Kyrgyz prose, People’s Writer of Kyrgyzstan (1968), Academician of the National Academy of Sciences (1954), and Hero of the Kyrgyz Republic (1997).',
          'He depicted Kyrgyzstan’s 20th-century transformations, rural resilience during World War II, and ancient Kyrgyz history (“Kok Asaba”) on an epic canvas.',
        ],
        childhood:
          'Born in 1912 in Ken-Suu village near Issyk-Kul. Orphaned young, he was raised by his grandfather Sydykbek and mother amidst rich oral storytelling.',
        education:
          'Studied at the Frunze Agricultural College and the Central Asian Veterinary Institute in Ashgabat.',
        familyBackground:
          'Raised in a modest Bugu clan family in Ken-Suu renowned for eloquence.',
        lifeEvents: [
          '1930s — published early poetry and essays in “Leninchil Jash.”',
          '1937–1938 — published “Ken-Suu,” among the earliest full-length Kyrgyz novels.',
          '1949 — won the USSR State Prize for “People of Our Days.”',
          'Completed his historical novel “Kok Asaba” in the late 1960s, though censorship blocked publication until 1989.',
        ],
        creativeJourney:
          'Transitioned from poetry to panoramic epic novels including “Ken-Suu,” “Temir,” “People of Our Days,” “Children of the Mountains,” the “Women” trilogy, and “Kok Asaba.”',
        contribution:
          'Established the professional novel tradition in Kyrgyz literature and championed the purity and richness of the Kyrgyz language.',
      },
      works: {
        'ts-ken-suu': {
          title: 'Ken-Suu',
          publicationYear: '1937–1938',
          genre: 'Novel',
          description:
            'Pioneering full-length Kyrgyz novel portraying social upheaval in rural villages of the 1920s–1930s.',
        },
        'ts-people': {
          title: 'People of Our Days',
          publicationYear: '1948',
          genre: 'Novel',
          description:
            'Portrays wartime solidarity and home-front perseverance in the Issyk-Kul valley during World War II.',
        },
        'ts-mountain-children': {
          title: 'Children of the Mountains',
          publicationYear: '1953',
          genre: 'Novel',
          description:
            'Follows postwar schooling, youth character formation, and rural community life.',
        },
        'ts-kok-asaba': {
          title: 'Kok Asaba (The Blue Banner)',
          publicationYear: '1989',
          genre: 'Historical Novel',
          description:
            'Epic historical novel chronicling ancient Kyrgyz struggles for freedom, unity, and statehood during the Orkhon-Yenisei era.',
        },
      },
      museumsAndMonuments: {
        'ts-ken-suu-museum': {
          name: 'Tugolbay Sydykbekov School-Museum in Ken-Suu',
          location: 'Tup District, Ken-Suu Village',
          region: 'Issyk-Kul Region',
          description:
            'Museum exhibition in the writer’s native village displaying books, manuscripts, and personal items.',
        },
        'ts-bishkek-monument': {
          name: 'Monument Bust to Tugolbay Sydykbekov (Writers’ Alley)',
          location: 'Pushkin St. / Erkindik Blvd area, Bishkek',
          region: 'Bishkek City',
          description: 'Memorial bust along the capital’s Alley of Kyrgyz Literary Classics.',
        },
      },
      galleryCaptions: {
        'ts-gal-1': 'Archival portrait of Tugolbay Sydykbekov',
        'ts-gal-2': 'Members of the Kyrgyz Writers’ Union: Z. Bektenov, A. Tokombaev, T. Baijiev, T. Sydykbekov (Issyk-Ata, 1946)',
        'ts-gal-3': 'Issyk-Kul Valley — birthplace of the novelist',
      },
      awards: [
        {
          title: 'Hero of the Kyrgyz Republic (“Ak-Shumkar” Medal)',
          year: '1997',
          description: 'Among the very first laureates of independent Kyrgyzstan’s highest honor.',
        },
        {
          title: 'USSR State Prize (Stalin Prize)',
          year: '1949',
          description: 'For the novel “People of Our Days.”',
        },
        {
          title: 'People’s Writer of Kyrgyzstan & NAS Academician',
          year: '1954 / 1968',
          description: 'Honoring lifelong service to literature and scholarship.',
        },
      ],
      facts: [
        'Tugolbay Sydykbekov was among the very first citizens awarded Hero of the Kyrgyz Republic in 1997.',
        'His historical novel “Kok Asaba” was shelved by censorship for nearly twenty years, yet he refused to alter its historical integrity.',
        'Admired as a “living dictionary” for his unmatched command of Kyrgyz vocabulary.',
      ],
      sources: [
        {
          title: 'T. Sydykbekov — Collected Historical Novels & Essays',
          note: 'Bishkek editions and NAS KR Institute of Language and Literature studies.',
        },
        {
          title: 'Ala-Archa Memorial Cemetery Biographical Archive',
          note: 'Official biographical records.',
        },
      ],
    },
  },

  'tologon-kasymbekov': {
    RU: {
      name: 'Тёлёгён Касымбеков',
      roleTitle: 'Народный писатель Кыргызстана, исторический романист, Герой КР',
      birthplace: 'Джалал-Абадская область, Аксыйский район, село Ак-Жол',
      shortIntro:
        'Автор знаменитых исторических романов «Сломанный меч» и «Келкел», воссоздавших историю кыргызов эпохи Кокандского ханства XIX века.',
      biography: {
        overview: [
          'Тёлёгён Касымбеков (1931–2011) — крупнейший представитель кыргызской исторической романистики, Народный писатель Кыргызстана (1986), Герой Кыргызской Республики (2007).',
          'Его дилогия «Сломанный меч» открыла широкому кругу читателей живые образы исторических личностей XIX века — Курманжан датки, Алымбека датки, Исхака Полот-хана и Тайлак батыра.',
        ],
        childhood:
          'Родился 15 января 1931 года в селе Ак-Жол Аксыйского района. Детство пришлось на военные годы и прошло среди хранителей народной родословной санжыра.',
        education:
          'После средней школы работал учителем, затем окончил Кыргызский государственный университет (ныне КНУ).',
        familyBackground:
          'Вышел из сельской трудящейся семьи Аксыйской долины, бережно хранившей историческую память.',
        lifeEvents: [
          '1952 г. — публикация первого рассказа «Маленький табунщик».',
          '1966 г. — выход первой книги исторического романа «Сломанный меч» (вторая книга вышла в 1971 г.).',
          '1986 г. — издание романа «Келкел».',
          '1990–1994 гг. — депутат Жогорку Кенеша Кыргызской Республики.',
          '2007 г. — присвоение высшего звания «Герой Кыргызской Республики».',
        ],
        creativeJourney:
          'Глубоко изучив архивные документы, кокандские хроники и народные предания, создал непревзойдённый исторический цикл в кыргызской прозе.',
        contribution:
          'Пробудил историческое самосознание народа и поднял тему судьбоносных событий XIX века на вершину художественной литературы.',
      },
      works: {
        'tk-adam': {
          title: 'Хочу быть человеком',
          publicationYear: '1965',
          genre: 'Повесть',
          description:
            'Социально-психологическая повесть о духовных исканиях молодого поколения, труде и совести.',
        },
        'tk-syngan-kylych': {
          title: 'Сломанный меч',
          publicationYear: '1966–1971',
          genre: 'Исторический роман',
          description:
            'Классический роман о политической жизни кыргызов в эпоху Кокандского ханства и борьбе Алымбека датки, Курманжан датки, Исхака (Полот-хана) и Бекназар батыра.',
        },
        'tk-kelkel': {
          title: 'Келкел (Прилив)',
          publicationYear: '1986',
          genre: 'Исторический роман',
          description:
            'Логическое продолжение «Сломанного меча», охватывающее эпоху Токтогула Сатылганова, Курманжан датки и народных восстаний рубежа XIX–XX веков.',
        },
        'tk-baskyn': {
          title: 'Нашествие (Баскын)',
          publicationYear: '2000',
          genre: 'Исторический роман',
          description:
            'Историческое произведение о движении сопротивления колониальному завоеванию в Южном Кыргызстане.',
        },
      },
      museumsAndMonuments: {
        'tk-aksy-museum': {
          name: 'Мемориальный музей Тёлёгёна Касымбекова (Аксы)',
          location: 'Аксыйский район, Кербен / Ак-Жол',
          region: 'Джалал-Абадская область',
          description:
            'Экспозиция, посвящённая жизни писателя, истории создания «Сломанного меча» и редким изданиям.',
        },
      },
      galleryCaptions: {
        'tk-gal-1': 'Портрет Тёлёгёна Касымбекова (2011 г.)',
        'tk-gal-2': 'Личный автограф писателя Тёлёгёна Касымбекова',
      },
      awards: [
        {
          title: 'Герой Кыргызской Республики (знак «Ак-Шумкар»)',
          year: '2007 г.',
          description: 'За выдающийся вклад в развитие национальной исторической прозы.',
        },
        {
          title: 'Народный писатель Киргизской ССР',
          year: '1986 г.',
          description: 'За заслуги перед национальной литературой.',
        },
        {
          title: 'Государственная премия им. Токтогула',
          year: '2004 г.',
          description: 'За цикл исторических романов о Кыргызстане.',
        },
      ],
      facts: [
        'Несмотря на идеологические преграды советского времени, «Сломанный меч» был переведён на десятки языков и стал одной из самых любимых книг кыргызских читателей.',
        'Перед написанием романа автор изучал рукописи XIX века в архивах Ташкента, Самарканда, Оша и Санкт-Петербурга.',
        'Его имя присвоено школам в Джалал-Абадской области и улице в Бишкеке.',
      ],
      sources: [
        {
          title: 'Т. Касымбеков — Сломанный меч; Келкел (академические издания)',
          note: 'Художественные тексты и исторические комментарии.',
        },
        {
          title: 'Центральный государственный архив КР',
          note: 'Биографические и наградные документы писателя.',
        },
      ],
    },
    EN: {
      name: 'Tologon Kasymbekov',
      roleTitle: 'People’s Writer of Kyrgyzstan, Historical Novelist, Hero of KR',
      birthplace: 'Jalal-Abad Region, Aksy District, Ak-Jol Village',
      shortIntro:
        'Author of the landmark historical novels “The Broken Sword” and “Kelkel,” dramatizing 19th-century Kyrgyz history during the Kokand Khanate.',
      biography: {
        overview: [
          'Tologon Kasymbekov (1931–2011) stands as Kyrgyzstan’s foremost historical novelist, People’s Writer (1986), and Hero of the Kyrgyz Republic (2007).',
          'His monumental novel “The Broken Sword” brought 19th-century historical figures—Kurmanjan Datka, Alymbek Datka, Iskhak Polot Khan, and Tailak Baatyr—vividly to life.',
        ],
        childhood:
          'Born January 15, 1931, in Ak-Jol village, Aksy District, growing up during World War II immersed in elder oral genealogies (sanjyra).',
        education:
          'Worked as a schoolteacher before graduating from Kyrgyz State University (now KNU).',
        familyBackground:
          'Born into a rural working family in the Aksy valley steeped in historical oral memory.',
        lifeEvents: [
          '1952 — published his debut story “The Little Herder.”',
          '1966–1971 — published Books I and II of “The Broken Sword.”',
          '1986 — published the sequel novel “Kelkel.”',
          '1990–1994 — served as a member of the Kyrgyz Parliament (Jogorku Kenesh).',
          '2007 — awarded the highest honor, Hero of the Kyrgyz Republic.',
        ],
        creativeJourney:
          'Researched archival manuscripts, Kokand court chronicles, and oral genealogies to craft Kyrgyzstan’s grandest historical fiction cycle.',
        contribution:
          'Awakened modern Kyrgyz historical consciousness and elevated 19th-century national history into classic literature.',
      },
      works: {
        'tk-adam': {
          title: 'I Want to Be Human',
          publicationYear: '1965',
          genre: 'Novella',
          description:
            'Social-psychological novella exploring youth conscience, labor, and moral integrity.',
        },
        'tk-syngan-kylych': {
          title: 'The Broken Sword',
          publicationYear: '1966–1971',
          genre: 'Historical Novel',
          description:
            'Masterpiece dramatizing 19th-century Kyrgyz politics in the Kokand Khanate and the struggles of Alymbek Datka, Kurmanjan Datka, Polot Khan, and Beknazar Baatyr.',
        },
        'tk-kelkel': {
          title: 'Kelkel (The Rising Tide)',
          publicationYear: '1986',
          genre: 'Historical Novel',
          description:
            'Sequel to “The Broken Sword,” spanning the turn of the 20th century with Toktogul Satylganov, Kurmanjan Datka, and popular uprisings.',
        },
        'tk-baskyn': {
          title: 'Baskyn (Invasion)',
          publicationYear: '2000',
          genre: 'Historical Novel',
          description:
            'Chronicles anti-colonial resistance movements in southern Kyrgyzstan.',
        },
      },
      museumsAndMonuments: {
        'tk-aksy-museum': {
          name: 'Tologon Kasymbekov Memorial Museum (Aksy)',
          location: 'Aksy District, Kerben / Ak-Jol',
          region: 'Jalal-Abad Region',
          description:
            'Exhibition dedicated to the novelist’s life, research behind “The Broken Sword,” and archival editions.',
        },
      },
      galleryCaptions: {
        'tk-gal-1': 'Portrait of Tologon Kasymbekov (2011)',
        'tk-gal-2': 'Handwritten autograph of novelist Tologon Kasymbekov',
      },
      awards: [
        {
          title: 'Hero of the Kyrgyz Republic (“Ak-Shumkar” Medal)',
          year: '2007',
          description: 'For outstanding contributions to national historical prose.',
        },
        {
          title: 'People’s Writer of the Kyrgyz SSR',
          year: '1986',
          description: 'Honoring achievements in Kyrgyz literature.',
        },
        {
          title: 'Toktogul State Prize',
          year: '2004',
          description: 'For his historical novel cycle.',
        },
      ],
      facts: [
        'Despite Soviet-era censorship hurdles, “The Broken Sword” was translated into dozens of languages and became one of Kyrgyzstan’s most beloved novels.',
        'He studied 19th-century manuscripts in Tashkent, Samarkand, Osh, and St. Petersburg before writing the book.',
        'Schools in Jalal-Abad Region and a street in Bishkek are named in his honor.',
      ],
      sources: [
        {
          title: 'T. Kasymbekov — The Broken Sword; Kelkel (Academic Editions)',
          note: 'Literary texts and historical annotations.',
        },
        {
          title: 'Central State Archive of the Kyrgyz Republic',
          note: 'Biographical records and state award decrees.',
        },
      ],
    },
  },

  'kasymaly-bayalinov': {
    RU: {
      name: 'Касымалы Баялинов',
      roleTitle: 'Зачинатель кыргызской профессиональной прозы, переводчик',
      birthplace: 'Иссык-Кульская область, Иссык-Кульский район, Кётмалды (близ Балыкчи)',
      shortIntro:
        'Автор первой реалистической повести кыргызской письменной литературы «Ажар» (1928), Народный писатель Кыргызстана.',
      biography: {
        overview: [
          'Касымалы Баялинов (1902–1979) — один из основоположников кыргызской письменной прозы, Народный писатель Кыргызстана (1968), редактор и первый переводчик произведений мировой классики.',
          'Повесть «Ажар» (1928) стала первым классическим прозаическим произведением, художественно запечатлевшим трагедию Уркуна 1916 года и судьбу кыргызской девушки.',
        ],
        childhood:
          'Родился в 1902 году в местности Кётмалды на Иссык-Куле. Во время трагических событий 1916 года потерял родителей и пережил бегство в Китай.',
        education:
          'Учился в Казахско-киргизском институте просвещения в Алма-Ате (1921–1925) и Институте журналистики в Москве (1929–1933).',
        familyBackground:
          'Потеряв семью во время восстания 1916 года, воспитывался в сиротском доме и интернатах.',
        lifeEvents: [
          '1926 г. — редактор кыргызской секции Центрального издательства в Москве.',
          '1928 г. — выход повести «Ажар».',
          '1944–1955 гг. — председатель Союза писателей Кыргызстана.',
        ],
        creativeJourney:
          'Одним из первых перевёл на кыргызский язык произведения А. С. Пушкина, М. Ю. Лермонтова и А. М. Горького. Повести и романы «Счастье», «У озера», «Братья» заложили основы национальной прозы.',
        contribution:
          'Утвердил жанр реалистической повести в кыргызской литературе и ввёл новые формы прозаического повествования.',
      },
      works: {
        'kb-ajar': {
          title: 'Ажар',
          publicationYear: '1928',
          genre: 'Повесть',
          description:
            'Первая кыргызская повесть, отразившая трагедию Уркуна 1916 года через драматическую судьбу девушки Ажар.',
        },
        'kb-bakhyt': {
          title: 'Счастье (Бакыт)',
          publicationYear: '1947',
          genre: 'Повесть',
          description:
            'Повесть о народной солидарности и самоотверженном труде в тылу в годы войны.',
        },
        'kb-kol-boyunda': {
          title: 'На берегу озера (Кёл боюнда)',
          publicationYear: '1951',
          genre: 'Повесть',
          description:
            'Произведение о послевоенной жизни и человеческих отношениях в Прииссыккулье.',
        },
      },
      museumsAndMonuments: {
        'kb-library-bishkek': {
          name: 'Республиканская библиотека для детей и юношества им. К. Баялинова',
          location: 'ул. А. Огонбаева, 242, Бишкек',
          region: 'Город Бишкек',
          description: 'Крупнейшая детско-юношеская библиотека Кыргызстана носит имя писателя.',
        },
      },
      galleryCaptions: {
        'kb-gal-1': 'Архивная фотография Касымалы Баялинова',
        'kb-gal-2': 'Обложка оригинального издания повести «Ажар» (1928 г.)',
      },
      awards: [
        {
          title: 'Народный писатель Киргизской ССР',
          year: '1968 г.',
          description: 'За огромный вклад в становление национальной прозы.',
        },
        {
          title: 'Орден Трудового Красного Знамени',
          year: 'Середина XX в.',
          description: 'За литературную и общественную деятельность.',
        },
      ],
      facts: [
        'Повесть «Ажар» — первая печатная повесть в истории кыргызской прозы, прочно вошедшая в школьную программу.',
        'С 1925 года работал в Центральном издательстве в Москве, налаживая выпуск первых кыргызских книг.',
      ],
      sources: [
        {
          title: 'К. Баялинов — Избранные произведения (издания Фрунзе / Бишкека)',
          note: 'Предисловия литературоведов и архивные даты.',
        },
      ],
    },
    EN: {
      name: 'Kasymaly Bayalinov',
      roleTitle: 'Pioneer of Modern Kyrgyz Prose, Translator',
      birthplace: 'Issyk-Kul Region, Issyk-Kul District, Kotmaldy (near Balykchy)',
      shortIntro:
        'Author of “Ajar” (1928), the very first realistic novella in written Kyrgyz literature; People’s Writer of Kyrgyzstan.',
      biography: {
        overview: [
          'Kasymaly Bayalinov (1902–1979) was a founding architect of written Kyrgyz prose, People’s Writer (1968), editor, and early translator of world classics.',
          'His 1928 novella “Ajar” stands as the pioneering prose work portraying the 1916 Urkun tragedy through a young Kyrgyz woman’s ordeal.',
        ],
        childhood:
          'Born in 1902 in Kotmaldy near Issyk-Kul. Orphaned during the tragic 1916 Urkun uprising, he endured the flight into China.',
        education:
          'Studied at the Kazakh-Kyrgyz Institute of Enlightenment in Almaty (1921–1925) and the Institute of Journalism in Moscow (1929–1933).',
        familyBackground:
          'Raised in orphanages and boarding schools after losing his family in 1916.',
        lifeEvents: [
          '1926 — served as editor of the Kyrgyz section at the Central Publishing House in Moscow.',
          '1928 — published his landmark novella “Ajar.”',
          '1944–1955 — chaired the Union of Writers of Kyrgyzstan.',
        ],
        creativeJourney:
          'Translated Pushkin, Lermontov, and Gorky into Kyrgyz alongside original works including “Happiness,” “By the Lake,” and “Brothers.”',
        contribution:
          'Established realistic narrative prose and modern storytelling structures in Kyrgyz literature.',
      },
      works: {
        'kb-ajar': {
          title: 'Ajar',
          publicationYear: '1928',
          genre: 'Novella',
          description:
            'Kyrgyzstan’s pioneering realist novella depicting the 1916 Urkun tragedy through the poignant fate of Ajar.',
        },
        'kb-bakhyt': {
          title: 'Happiness (Bakhyt)',
          publicationYear: '1947',
          genre: 'Novella',
          description:
            'Follows wartime solidarity and home-front perseverance.',
        },
        'kb-kol-boyunda': {
          title: 'By the Lake',
          publicationYear: '1951',
          genre: 'Novella',
          description:
            'Portrays postwar renewal and human relationships along Lake Issyk-Kul.',
        },
      },
      museumsAndMonuments: {
        'kb-library-bishkek': {
          name: 'K. Bayalinov Republican Children and Youth Library',
          location: '242 A. Ogonbaev Street, Bishkek',
          region: 'Bishkek City',
          description: 'Kyrgyzstan’s largest youth library named in honor of the author.',
        },
      },
      galleryCaptions: {
        'kb-gal-1': 'Archival photograph of Kasymaly Bayalinov',
        'kb-gal-2': 'Original 1928 edition cover of the novella “Ajar”',
      },
      awards: [
        {
          title: 'People’s Writer of the Kyrgyz SSR',
          year: '1968',
          description: 'Honoring foundational contributions to national prose.',
        },
        {
          title: 'Order of the Red Banner of Labor',
          year: 'Mid-20th c.',
          description: 'For literary and public service.',
        },
      ],
      facts: [
        '“Ajar” was the first published novella in modern Kyrgyz prose and remains a cornerstone of school curricula.',
        'Working in Moscow from 1925, he helped organize the earliest printed Kyrgyz-language book editions.',
      ],
      sources: [
        {
          title: 'K. Bayalinov — Selected Works (Frunze / Bishkek Editions)',
          note: 'Scholarly introductions and archival chronologies.',
        },
      ],
    },
  },

  'kasym-tynystanov': {
    RU: {
      name: 'Касым Тыныстанов',
      roleTitle: 'Первый кыргызский учёный-лингвист, профессор, поэт, драматург, просветитель',
      birthplace: 'Иссык-Кульская область, Иссык-Кульский район, село Чырпыкты',
      shortIntro:
        'Основоположник кыргызского языкознания, пионер письменной литературы и драматургии, великий просветитель.',
      biography: {
        overview: [
          'Касым Тыныстанов (1901–1938) — великий кыргызский просветитель начала XX века, первый профессор, поэт, драматург, переводчик и государственный деятель.',
          'Внёс решающий вклад в создание кыргызского алфавита (реформа арабской графики, переход на латиницу), написание первой научной грамматики и школьных учебников.',
        ],
        childhood:
          'Родился 10 сентября 1901 года в селе Чырпыкты на берегу Иссык-Куля. Обучился грамоте у аульного муллы, затем учился в русско-туземной школе в Караколе.',
        education:
          'Окончил Казахско-киргизский институт просвещения в Ташкенте (1924).',
        familyBackground:
          'Происходил из простой, стремившейся к знаниям семьи Тыныстана; вместе с супругой Турдубюбю воспитывал детей.',
        lifeEvents: [
          '1924 г. — участвовал в выпуске первой кыргызской газеты «Эркин-Тоо» и написал первый учебник «Окуу китеби».',
          '1925 г. — в Москве издан первый поэтический сборник «Сборник стихов Касыма».',
          '1927–1930 гг. — Народный комиссар просвещения Киргизской АССР.',
          '1936 г. — первым среди кыргызов удостоен звания профессора.',
          '1938 г. — расстрелян в годы сталинских репрессий (полностью реабилитирован в 1957 и 1988 гг.).',
        ],
        creativeJourney:
          'Сборник 1925 года заложил фундамент кыргызской письменной поэзии, а цикл пьес «Академические вечера» стал истоком профессиональной национальной драматургии.',
        contribution:
          'Создал основы национальной письменности, орфографии, терминологии, лингвистики и литературы Нового времени.',
      },
      works: {
        'kt-poems': {
          title: 'Сборник стихов Касыма',
          publicationYear: '1925',
          genre: 'Поэзия',
          description:
            'Одна из первых книг кыргызской письменной поэзии, изданная в Москве; воспевает Ала-Тоо, юность, просвещение и судьбу народа.',
        },
        'kt-okuu-kitebi': {
          title: 'Книга для чтения (Окуу китеби)',
          publicationYear: '1924',
          genre: 'Учебник / Просвещение',
          description:
            'Один из первых букварей для кыргызских детей на реформированном арабском алфавите.',
        },
        'kt-morphology': {
          title: 'Морфология кыргызского языка',
          publicationYear: '1934',
          genre: 'Языкознание',
          description:
            'Фундаментальный научный труд, систематизировавший части речи и грамматический строй кыргызского языка.',
        },
        'kt-academy-evenings': {
          title: 'Академические вечера',
          publicationYear: '1920–1930-е гг.',
          genre: 'Драматургия',
          description:
            'Сборник первых драматических этюдов и пьес, поставленных на сцене национального театра.',
        },
      },
      museumsAndMonuments: {
        'kt-karakol-university': {
          name: 'Иссык-Кульский государственный университет им. К. Тыныстанова и музей',
          location: 'ул. Тыныстанова, 103, Каракол',
          region: 'Иссык-Кульская область',
          description:
            'Университет носит имя просветителя; в нём действует экспозиция, посвящённая его жизни и научному наследию.',
        },
        'kt-ata-beyit-memorial': {
          name: 'Мемориальный комплекс «Ата-Бейит»',
          location: 'Село Чон-Таш, Аламудунский район',
          region: 'Чуйская область',
          description:
            'Мемориал на месте захоронения 137 представителей кыргызской интеллигенции 1938 года, включая Касыма Тыныстанова.',
        },
      },
      galleryCaptions: {
        'kt-gal-1': 'Архивная фотография Касыма Тыныстанова (1926 г.)',
        'kt-gal-2': 'Заседание Комитета нового алфавита Киргизской АССР (1926 г.)',
        'kt-gal-3': 'Касым Тыныстанов с семьёй (архивное фото 1925 г.)',
        'kt-gal-4': 'Историко-мемориальный комплекс «Ата-Бейит»',
      },
      awards: [
        {
          title: 'Первый профессор из числа кыргызов',
          year: '1936 г.',
          description: 'Присвоено за выдающиеся труды в области языкознания.',
        },
        {
          title: 'Портрет на национальной банкноте (10 сомов)',
          year: 'Эпоха независимости',
          description: 'Изображён на банкноте достоинством 10 сомов.',
        },
      ],
      facts: [
        'Портрет Касыма Тыныстанова помещён на кыргызской купюре номиналом 10 сомов.',
        'В 1924 году был среди создателей первого номера газеты «Эркин-Тоо» в Ташкенте.',
        'Одним из первых выступил инициатором академического изучения и издания эпоса «Манас».',
      ],
      sources: [
        {
          title: 'К. Тыныстанов — Избранные труды и стихотворения (Бишкек, 2001)',
          note: 'Академическое издание.',
        },
        {
          title: 'Мемориальный комплекс «Ата-Бейит» и архивные материалы ГКНБ КР',
          note: 'Документы о репрессиях 1938 г. и полной реабилитации.',
        },
      ],
    },
    EN: {
      name: 'Kasym Tynystanov',
      roleTitle: 'First Kyrgyz Linguist-Professor, Poet, Playwright, Educator',
      birthplace: 'Issyk-Kul Region, Issyk-Kul District, Chyrpykty Village',
      shortIntro:
        'Founder of Kyrgyz linguistics, pioneer of modern written poetry and drama, and leading educator.',
      biography: {
        overview: [
          'Kasym Tynystanov (1901–1938) was a towering early-20th-century Kyrgyz educator, Kyrgyzstan’s first professor, poet, playwright, translator, and statesman.',
          'He played the decisive role in designing modern Kyrgyz alphabets (reformed Arabic script, then Latinization), writing the first scientific grammar, and authoring early textbooks.',
        ],
        childhood:
          'Born September 10, 1901, in Chyrpykty village on Lake Issyk-Kul; learned basic literacy locally before attending school in Karakol.',
        education:
          'Graduated from the Kazakh-Kyrgyz Institute of Enlightenment in Tashkent (1924).',
        familyBackground:
          'Came from the modest yet learning-devoted family of Tynystan; raised children with his wife Turdububu.',
        lifeEvents: [
          '1924 — helped launch the first Kyrgyz newspaper “Erkin-Too” and wrote the primer “Okuu Kitebi.”',
          '1925 — published his debut book of poems in Moscow.',
          '1927–1930 — served as People’s Commissar of Education of the Kyrgyz ASSR.',
          '1936 — awarded the title Professor, the first ethnic Kyrgyz scholar to achieve the rank.',
          '1938 — executed during Stalinist purges (posthumously exonerated in 1957 and 1988).',
        ],
        creativeJourney:
          'His 1925 verse collection launched modern written Kyrgyz poetry, while his dramatic cycle “Academic Evenings” initiated Kyrgyz stage drama.',
        contribution:
          'Built the foundations of modern Kyrgyz orthography, terminology, linguistics, and professional literature.',
      },
      works: {
        'kt-poems': {
          title: 'Collected Poems of Kasym',
          publicationYear: '1925',
          genre: 'Poetry',
          description:
            'Published in Moscow, one of the earliest printed books of modern Kyrgyz verse celebrating Ala-Too, youth, learning, and national destiny.',
        },
        'kt-okuu-kitebi': {
          title: 'Reader / Primer (Okuu Kitebi)',
          publicationYear: '1924',
          genre: 'Textbook / Education',
          description:
            'One of the earliest school primers for Kyrgyz children using the reformed Arabic script.',
        },
        'kt-morphology': {
          title: 'Morphology of the Kyrgyz Language',
          publicationYear: '1934',
          genre: 'Linguistics',
          description:
            'Foundational scientific treatise systematizing Kyrgyz parts of speech and grammatical structure.',
        },
        'kt-academy-evenings': {
          title: 'Academic Evenings',
          publicationYear: '1920s–1930s',
          genre: 'Drama',
          description:
            'Collection of pioneering plays staged at the early Kyrgyz national theater.',
        },
      },
      museumsAndMonuments: {
        'kt-karakol-university': {
          name: 'K. Tynystanov Issyk-Kul State University & Museum',
          location: '103 Tynystanov Street, Karakol',
          region: 'Issyk-Kul Region',
          description:
            'Named in honor of the scholar, featuring an exhibition dedicated to his life and linguistic legacy.',
        },
        'kt-ata-beyit-memorial': {
          name: 'Ata-Beyit Memorial Complex',
          location: 'Chon-Tash Village, Alamudun District',
          region: 'Chuy Region',
          description:
            'Sanctuary holding the remains of 137 executed Kyrgyz intellectuals from 1938, including Kasym Tynystanov.',
        },
      },
      galleryCaptions: {
        'kt-gal-1': 'Archival photograph of Kasym Tynystanov (1926)',
        'kt-gal-2': 'Meeting of the New Alphabet Committee of the Kyrgyz ASSR (1926)',
        'kt-gal-3': 'Kasym Tynystanov with his family (1925 archival photo)',
        'kt-gal-4': 'Ata-Beyit Historical and Memorial Complex',
      },
      awards: [
        {
          title: 'First Ethnic Kyrgyz Professor',
          year: '1936',
          description: 'Conferred in recognition of his linguistic scholarship.',
        },
        {
          title: 'Featured on the National Banknote (10 Som)',
          year: 'Independence Era',
          description: 'His portrait appears on Kyrgyzstan’s 10-som banknote.',
        },
      ],
      facts: [
        'Kasym Tynystanov’s portrait appears on Kyrgyzstan’s 10-som banknote.',
        'He helped prepare the inaugural 1924 issue of “Erkin-Too” in Tashkent.',
        'He was among the earliest advocates for scholarly study and publication of the Epic of Manas.',
      ],
      sources: [
        {
          title: 'K. Tynystanov — Selected Scholarly Works and Poems (Bishkek, 2001)',
          note: 'Academic edition.',
        },
        {
          title: 'Ata-Beyit Memorial Complex & Archival Records',
          note: '1938 purge files and full rehabilitation documentation.',
        },
      ],
    },
  },

  'toktogul-satylganov': {
    RU: {
      name: 'Токтогул Сатылганов',
      roleTitle: 'Великий акын-импровизатор, комузист, композитор, мыслитель',
      birthplace: 'Джалал-Абадская область, Токтогульский район, село Сасык-Жийде',
      shortIntro:
        'Корифей кыргызской устной поэзии, бежавший из сибирской ссылки певец свободы, виртуозный комузист и мудрец.',
      biography: {
        overview: [
          'Токтогул Сатылганов (1864–1933) — великий кыргызский поэт-демократ, вершина искусства акынской импровизации, мастер игры на комузе и мелодист.',
          'В его песнях отразились чаяния простого народа, протест против несправедливости, тоска сибирской ссылки и глубокая философия жизни и смерти.',
        ],
        childhood:
          'Родился в 1864 году в селе Сасык-Жийде в долине Кетмень-Тёбё в семье бедного дехканина. С ранней юности играл на комузе и слагал песни.',
        education:
          'Систематической школы не окончил; прошёл народную школу акынов, перенимая мастерство у Чонду, Эсенамана и Сартбая.',
        familyBackground:
          'Родители Сатылган и Бурма были простыми тружениками; его сын Топчубай умер во время ссылки поэта.',
        lifeEvents: [
          '1898 г. — по ложному доносу после Андижанского восстания сослан в Сибирь.',
          '1910-е гг. — совершил побег из сибирской каторги и благополучно вернулся в родное Кетмень-Тёбё.',
          'Наставлял учеников — Эшмамбета, Коргола и Алымкула Усенбаева.',
          '1928 г. — композитор А. В. Затаевич записал его комузные кюи на ноты.',
        ],
        creativeJourney:
          'От нежной любовной лирики («Алымкан», «Кыз Кербез») прошёл через трагические песни ссылки («Кош, апаке!», «Плач узника») к философским раздумьям («Жизнь», «Наставление», «Санат»).',
        contribution:
          'Поднял кыргызскую устную поэзию и традиционную музыку на единую вершину, основав современную школу акынов.',
      },
      works: {
        'tsat-alymkan': {
          title: 'Алымкан',
          publicationYear: 'Конец XIX в. (устная традиция)',
          genre: 'Лирическая песня',
          description:
            'Классическая народная лирика, передающая тонкие чувства юной любви.',
        },
        'tsat-kosh-apake': {
          title: 'Прощай, мама! (Кош, апаке!)',
          publicationYear: 'Начало XX в. (годы ссылки)',
          genre: 'Элегия-прощание',
          description:
            'Глубоко трагическая песня-прощание с матерью Бурмой при отправке в сибирскую ссылку.',
        },
        'tsat-nasyat': {
          title: 'Наставления и философские песни (Насыят и Санат)',
          publicationYear: 'Собраны в 1928–1938 гг.',
          genre: 'Дидактическая поэзия',
          description:
            'Цикл философских песен, призывающих народ к единству, справедливости и честному труду.',
        },
        'tsat-kedeikan': {
          title: 'Кедейкан',
          publicationYear: 'Начало XX в. (устная поэма)',
          genre: 'Социальный дастан',
          description:
            'Эпическая поэма о судьбе простого юноши, выступившего против произвола.',
        },
      },
      museumsAndMonuments: {
        'tsat-ketmen-tobo-museum': {
          name: 'Дом-музей Токтогула Сатылганова (г. Токтогул)',
          location: 'Джалал-Абадская область, город Токтогул',
          region: 'Джалал-Абадская область',
          description:
            'Музей с подлинным комузом поэта, документами периода ссылки и этнографическими экспонатами Кетмень-Тёбё.',
        },
        'tsat-bishkek-monument': {
          name: 'Памятник Токтогулу Сатылганову (сквер у Театра оперы и балета)',
          location: 'ул. Абдрахманова, Театральный сквер, Бишкек',
          region: 'Город Бишкек',
          establishedDate: '1974 г.',
          description: 'Бронзовый памятник задумчивому акыну с комузом в центре столицы.',
        },
      },
      galleryCaptions: {
        'tsat-gal-1': 'Архивный портрет Токтогула Сатылганова',
        'tsat-gal-2': 'Кыргызская национальная филармония им. Т. Сатылганова (Бишкек)',
      },
      awards: [
        {
          title: 'Государственная премия КР им. Токтогула Сатылганова',
          year: 'Учреждена в 1965 г.',
          description: 'Высшая национальная награда в области литературы и искусства названа именем акына.',
        },
        {
          title: 'Портрет на банкноте 100 сомов',
          year: 'Эпоха независимости',
          description: 'Изображение поэта помещено на кыргызской купюре 100 сомов.',
        },
      ],
      facts: [
        'Портрет Токтогула изображён на национальной банкноте достоинством 100 сомов.',
        'Его комузные кюи «Мин кыял», «Чон кербез», «Тогуз кайрык» входят в золотой фонд кыргызской музыки.',
        'В его честь названы Национальная филармония, город, район и Токтогульская ГЭС.',
      ],
      sources: [
        {
          title: 'Токтогул Сатылганов — Собрание сочинений в 2 томах',
          note: 'Академическое издание.',
        },
        {
          title: 'А. В. Затаевич — 250 киргизских инструментальных пьес и напевов (1934)',
          note: 'Нотный архив, записанный в 1928 году.',
        },
      ],
    },
    EN: {
      name: 'Toktogul Satylganov',
      roleTitle: 'Great Akyn Improviser, Komuz Virtuoso, Composer, Thinker',
      birthplace: 'Jalal-Abad Region, Toktogul District, Sasyk-Jiide Village',
      shortIntro:
        'Giant of Kyrgyz oral poetry, bard of liberty who escaped Siberian exile, and master komuz composer.',
      biography: {
        overview: [
          'Toktogul Satylganov (1864–1933) stands at the summit of Kyrgyz democratic akyn poetry, improvisational performance, and traditional komuz music.',
          'His verses voice the sorrows of ordinary people, defiance against tyranny, longing during Siberian exile, and meditations on life.',
        ],
        childhood:
          'Born in 1864 in Sasyk-Jiide village, Ketmen-Tobo Valley, to poor farmers; began playing the komuz and composing early.',
        education:
          'Trained directly in the oral akyn tradition alongside masters Chondu, Esenaman, and Sartbai.',
        familyBackground:
          'Parents Satylgan and Burma were modest villagers; his son Topchubai passed away during Toktogul’s exile.',
        lifeEvents: [
          '1898 — falsely implicated in the Andijan uprising and exiled to Siberia.',
          '1910s — escaped forced labor in Siberia and returned safely to Ketmen-Tobo.',
          'Trained a celebrated generation of disciples including Eshmambet, Korgol, and Alymkul Usenbaev.',
          '1928 — composer A. V. Zatayevich transcribed his komuz pieces into sheet music.',
        ],
        creativeJourney:
          'Evolved from tender love lyrics (“Alymkan,” “Kyz Kerbez”) and harrowing exile laments (“Farewell, Mother!”) to philosophical reflections (“Omur,” “Nasyyat,” “Sanat”).',
        contribution:
          'United oral verse and komuz composition at a classic height, founding the modern Kyrgyz akyn school.',
      },
      works: {
        'tsat-alymkan': {
          title: 'Alymkan',
          publicationYear: 'Late 19th c. (oral tradition)',
          genre: 'Lyric Song',
          description: 'Enduring lyrical classic expressing tender youthful love.',
        },
        'tsat-kosh-apake': {
          title: 'Farewell, Mother! (Kosh, Apake!)',
          publicationYear: 'Early 20th c. (exile years)',
          genre: 'Exile Lament',
          description:
            'Deeply moving farewell song addressed to his mother Burma before leaving for Siberia.',
        },
        'tsat-nasyat': {
          title: 'Counsels & Wisdom Songs (Nasyyat & Sanat)',
          publicationYear: 'Compiled 1928–1938',
          genre: 'Didactic Poetry',
          description:
            'Philosophical cycle urging unity, justice, and integrity.',
        },
        'tsat-kedeikan': {
          title: 'Kedeikan',
          publicationYear: 'Early 20th c. (oral poem)',
          genre: 'Social Dastan',
          description:
            'Narrative epic portraying a young man standing up to social oppression.',
        },
      },
      museumsAndMonuments: {
        'tsat-ketmen-tobo-museum': {
          name: 'Toktogul Satylganov House-Museum (Toktogul Town)',
          location: 'Jalal-Abad Region, Toktogul Town',
          region: 'Jalal-Abad Region',
          description:
            'Displays Toktogul’s original komuz, exile documents, and regional ethnographic artifacts.',
        },
        'tsat-bishkek-monument': {
          name: 'Monument to Toktogul Satylganov (Opera Theater Park)',
          location: 'Abdrakhmanov Street, Theater Park, Bishkek',
          region: 'Bishkek City',
          establishedDate: '1974',
          description: 'Bronze statue of the reflective poet holding his komuz in central Bishkek.',
        },
      },
      galleryCaptions: {
        'tsat-gal-1': 'Archival portrait photograph of Toktogul Satylganov',
        'tsat-gal-2': 'T. Satylganov Kyrgyz National Philharmonic Hall and Square (Bishkek)',
      },
      awards: [
        {
          title: 'Toktogul Satylganov State Prize of the Kyrgyz Republic',
          year: 'Established 1965',
          description: 'Kyrgyzstan’s highest national award for literature and the arts.',
        },
        {
          title: 'Featured on the 100-Som Banknote',
          year: 'Independence Era',
          description: 'His portrait appears on Kyrgyzstan’s 100-som note.',
        },
      ],
      facts: [
        'Toktogul’s portrait appears on Kyrgyzstan’s 100-som currency note.',
        'His komuz compositions “Min Kyal,” “Chon Kerbez,” and “Toguz Kairyk” anchor Kyrgyzstan’s musical canon.',
        'The National Philharmonic, a city, a district, and the Toktogul Hydroelectric Dam are named after him.',
      ],
      sources: [
        {
          title: 'Toktogul Satylganov — Two-Volume Collected Works',
          note: 'Academic edition.',
        },
        {
          title: 'A. V. Zatayevich — 250 Kirghiz Instrumental Pieces and Melodies (1934)',
          note: '1928 musical notation archive.',
        },
      ],
    },
  },

  'alykul-osmonov': {
    RU: {
      name: 'Алыкул Осмонов',
      roleTitle: 'Классик кыргызской лирической поэзии, переводчик',
      birthplace: 'Чуйская область, Панфиловский район, село Каптал-Арык',
      shortIntro:
        'Поэт, открывший кыргызской поэзии глубины философской лирики, и блестящий переводчик поэмы Ш. Руставели «Витязь в тигровой шкуре».',
      biography: {
        overview: [
          'Алыкул Осмонов (1915–1950) — одна из высочайших вершин кыргызской профессиональной поэзии, поднявший национальную лирику на новый художественный уровень.',
          'Хотя он прожил всего 35 лет, оставил бессмертные книги («Любовь», «Моя земля — край песен», «Новые стихи») и выдающиеся переводы мировой классики.',
        ],
        childhood:
          'Родился 21 марта 1915 года в селе Каптал-Арык; в три года остался сиротой и воспитывался в детских домах Пишпека и Токмока.',
        education: 'Окончил Фрунзенский педагогический техникум (1929–1933).',
        familyBackground:
          'Выросший в детдоме поэт в 1941 году женился на Зейнеп Сооронбаевой; их единственная дочь Жыпар умерла во младенчестве.',
        lifeEvents: [
          '1935 г. — выход первого сборника стихов «Утренние песни».',
          '1940 г. — публикация перевода поэмы Шота Руставели «Витязь в тигровой шкуре».',
          '1945–1950 гг. — во время лечения на Иссык-Куле (Кой-Сары, Чолпон-Ата) создал свой знаменитый иссык-кульский цикл.',
          '12 декабря 1950 г. — скончался от туберкулёза во Фрунзе.',
        ],
        creativeJourney:
          'Начав с фольклорных и публицистических стихов, с 1940-х годов создал проникновенную психологическую лирику о жизни, любви, Родине, Иссык-Куле и бессмертии искусства.',
        contribution:
          'Вывел кыргызскую поэзию на качественно новый этап, став духовной школой для всех последующих поколений поэтов.',
      },
      works: {
        'ao-tandagy': {
          title: 'Утренние песни (Тандагы ырлар)',
          publicationYear: '1935',
          genre: 'Сборник стихов',
          description: 'Самая первая поэтическая книга поэта, вышедшая в двадцать лет.',
        },
        'ao-shota': {
          title: 'Витязь в тигровой шкуре (Перевод)',
          publicationYear: '1940',
          genre: 'Эпическая поэма (перевод Ш. Руставели)',
          description:
            'Непревзойдённый перевод шедевра грузинской литературы, прозвучавший на кыргызском языке как родное произведение.',
        },
        'ao-mahabat': {
          title: 'Любовь (Махабат)',
          publicationYear: '1945',
          genre: 'Сборник стихов',
          description:
            'Зрелый лирический сборник о любви, патриотизме, природе и внутреннем мире человека.',
        },
        'ao-menin-jerim': {
          title: 'Моя земля — край песен',
          publicationYear: '1947',
          genre: 'Сборник стихов',
          description:
            'Классический сборник со знаменитыми стихотворениями об Иссык-Куле, Родине и философии жизни.',
        },
      },
      museumsAndMonuments: {
        'ao-bishkek-house-museum': {
          name: 'Дом-музей Алыкула Осмонова (Бишкек)',
          location: 'ул. Алыкула Осмонова, 159 (близ бул. Молодой Гвардии), Бишкек',
          region: 'Город Бишкек',
          description:
            'Скромный дом, где поэт жил в 1946–1950 гг.; сохранились личные вещи, письменный стол и первые издания.',
        },
        'ao-national-library-monument': {
          name: 'Памятник Алыкулу Осмонову (перед Национальной библиотекой)',
          location: 'ул. Ю. Абдрахманова, 208, Бишкек',
          region: 'Город Бишкек',
          description: 'Памятник перед зданием Национальной библиотеки КР им. А. Осмонова.',
        },
      },
      galleryCaptions: {
        'ao-gal-1': 'Архивный портрет Алыкула Осмонова',
        'ao-gal-2': 'Дом-музей Алыкула Осмонова в Бишкеке',
      },
      awards: [
        {
          title: 'Премия Ленинского комсомола Киргизии (посмертно)',
          year: '1967 г.',
          description: 'Первый лауреат премии.',
        },
        {
          title: 'Портрет на банкноте 200 сомов',
          year: 'Эпоха независимости',
          description: 'На купюре 200 сомов помещены портрет поэта и его строки об Иссык-Куле.',
        },
      ],
      facts: [
        'На кыргызской купюре 200 сомов изображён портрет Алыкула Осмонова и строки о волнах Иссык-Куля.',
        'Его перевод «Витязя в тигровой шкуре» переиздавался шесть раз и стал одной из самых читаемых книг.',
        'Национальная библиотека Кыргызской Республики носит имя Алыкула Осмонова.',
      ],
      sources: [
        {
          title: 'А. Осмонов — Собрание сочинений в 3 томах (Бишкек)',
          note: 'Академическое текстологическое издание.',
        },
        {
          title: 'К. Кырбашев, Р. Кыдырбаева — Поэзия Алыкула Осмонова',
          note: 'Литературоведческие монографии.',
        },
      ],
    },
    EN: {
      name: 'Alykul Osmonov',
      roleTitle: 'Classic of Modern Kyrgyz Lyric Poetry, Translator',
      birthplace: 'Chuy Region, Panfilov District, Kaptal-Aryk Village',
      shortIntro:
        'Master poet who brought philosophical intimacy to modern Kyrgyz verse and produced a beloved translation of Shota Rustaveli’s epic.',
      biography: {
        overview: [
          'Alykul Osmonov (1915–1950) stands at the summit of modern Kyrgyz lyrical poetry.',
          'Though he lived only 35 years, he left timeless books (“Love,” “My Land — Land of Song,” “New Poems”) alongside masterly translations of world literature.',
        ],
        childhood:
          'Born March 21, 1915, in Kaptal-Aryk; orphaned at age three and raised in orphanages in Pishpek and Tokmok.',
        education: 'Graduated from the Frunze Pedagogical Technical School (1929–1933).',
        familyBackground:
          'Married Zeinep Sooronbaeva in 1941; their only daughter Jypar tragically died in infancy.',
        lifeEvents: [
          '1935 — published his debut collection “Morning Songs.”',
          '1940 — published his landmark Kyrgyz translation of Shota Rustaveli’s “The Knight in the Panther’s Skin.”',
          '1945–1950 — composed his celebrated Issyk-Kul lyric cycles while seeking medical rest in Koi-Sary and Cholpon-Ata.',
          'December 12, 1950 — succumbed to tuberculosis in Frunze.',
        ],
        creativeJourney:
          'Moved from early folkloric verse to deeply psychological lyrics exploring love, homeland, Lake Issyk-Kul, and artistic immortality.',
        contribution:
          'Elevated modern Kyrgyz poetry to a new aesthetic level, shaping every subsequent generation of Kyrgyz poets.',
      },
      works: {
        'ao-tandagy': {
          title: 'Morning Songs (Tandagy Yrlar)',
          publicationYear: '1935',
          genre: 'Poetry Collection',
          description: 'Debut volume published when the poet was twenty.',
        },
        'ao-shota': {
          title: 'The Knight in the Panther’s Skin (Translation)',
          publicationYear: '1940',
          genre: 'Epic Poem (translated from Sh. Rustaveli)',
          description:
            'Renowned Kyrgyz rendering of the Georgian classic celebrated for natural poetic music.',
        },
        'ao-mahabat': {
          title: 'Love (Mahabat)',
          publicationYear: '1945',
          genre: 'Poetry Collection',
          description:
            'Mature lyrical volume exploring devotion, nature, homeland, and inner emotion.',
        },
        'ao-menin-jerim': {
          title: 'My Land — A Land of Song',
          publicationYear: '1947',
          genre: 'Poetry Collection',
          description:
            'Iconic collection featuring classic poems on Lake Issyk-Kul, homeland, and the brevity of life.',
        },
      },
      museumsAndMonuments: {
        'ao-bishkek-house-museum': {
          name: 'Alykul Osmonov House-Museum (Bishkek)',
          location: '159 Alykul Osmonov Street (near Young Guard Blvd), Bishkek',
          region: 'Bishkek City',
          description:
            'Modest home where the poet lived from 1946 to 1950, preserving his desk, possessions, and early editions.',
        },
        'ao-national-library-monument': {
          name: 'Monument to Alykul Osmonov (National Library)',
          location: '208 Yu. Abdrakhmanov Street, Bishkek',
          region: 'Bishkek City',
          description: 'Statue standing before the National Library of the Kyrgyz Republic named in his honor.',
        },
      },
      galleryCaptions: {
        'ao-gal-1': 'Archival portrait of Alykul Osmonov',
        'ao-gal-2': 'Alykul Osmonov House-Museum in Bishkek',
      },
      awards: [
        {
          title: 'Kyrgyz Lenin Komsomol Prize (Posthumous)',
          year: '1967',
          description: 'Awarded as the inaugural laureate.',
        },
        {
          title: 'Featured on the 200-Som Banknote',
          year: 'Independence Era',
          description: 'Kyrgyzstan’s 200-som note carries his portrait and verses on Lake Issyk-Kul.',
        },
      ],
      facts: [
        'Kyrgyzstan’s 200-som banknote features Alykul Osmonov’s portrait alongside his famous lines on Lake Issyk-Kul.',
        'His translation of Rustaveli’s epic was reprinted six times as a household favorite.',
        'The National Library of the Kyrgyz Republic bears Alykul Osmonov’s name.',
      ],
      sources: [
        {
          title: 'A. Osmonov — Three-Volume Collected Works (Bishkek)',
          note: 'Academic textological edition.',
        },
        {
          title: 'K. Kyrbashev & R. Kydyrbaeva — The Poetry of Alykul Osmonov',
          note: 'Critical literary monographs.',
        },
      ],
    },
  },
};
