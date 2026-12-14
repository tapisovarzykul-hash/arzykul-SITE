import type { EraTranslationOverlay } from './timeMachineTranslations';

export const ERAS_PART1A_TRANSLATIONS: Record<
  string,
  Partial<Record<'RU' | 'EN', EraTranslationOverlay>>
> = {
  'ancient-kyrgyzstan': {
    RU: {
      title: 'Древний Кыргызстан',
      shortTitle: 'Древняя эпоха',
      exhibitionSubtitle:
        'Древнейшие общины Тянь-Шаня и Ферганы от каменного века до эпохи бронзы',
      periodLabel: 'Каменный и бронзовый века (ориентировочная археологическая периодизация)',
      startYearLabel: 'Палеолит (~300–100 тыс. лет назад, ориентировочно)',
      endYearLabel: 'VIII в. до н.э.',
      chronologyNote:
        'Точные календарные даты каменного и бронзового веков не сохранились; хронология приводится ориентировочно на основе стратиграфических и радиоуглеродных археологических исследований.',
      ethnicContinuityNote:
        'Археологические культуры палеолита, неолита и бронзового века (андроновская, чустская) не отождествляются напрямую в языковом или этническом отношении с позднейшими тюрко-кыргызскими народами; они составляют древнейшее человеческое хозяйственное и ремесленное наследие Тянь-Шаня и Ферганы.',
      summary:
        'Древнейшая эпоха от палеолитических стоянок в предгорьях Тянь-Шаня и Ферганы до андроновской и чустской культур бронзового века и тысяч петроглифов Саймалуу-Таша.',
      overview: [
        'Древнейшая деятельность человека на территории современного Кыргызстана относится к эпохе палеолита. Каменные орудия, найденные в пещере Сель-Унгур в Баткенской области, в долине Он-Арча в Нарыне, на побережье Иссык-Куля и в районах Тосора и Кожо-Бакырган-Сая, свидетельствуют о раннем освоении предгорий Тянь-Шаня и Алая древними общинами.',
        'Во II–I тысячелетиях до н.э. (в бронзовом веке) на территории Кыргызстана параллельно развивались два крупных хозяйственных направления: в северных и внутренних горных долинах — андроновская культура, опиравшаяся на скотоводство и металлургию, а в предгорьях Ферганской котловины (Ошское поселение, Сулайман-Тоо) — чустская культура, основанная на орошаемом земледелии.',
      ],
      politicalSituation:
        'В эту эпоху централизованные государства ещё не сложились. Общество было организовано на родо-общинной основе, а горные пастбищные стоянки и земледельческие поселения в долинах поддерживали жизнь через взаимный обмен и родственные связи.',
      politiesAndTribes: [
        'Охотничье-собирательские общины эпохи палеолита и неолита',
        'Племена андроновской культурно-исторической общности (Чуй, Талас, Нарын, Иссык-Куль)',
        'Оседлые земледельческие общины чустской культуры (Фергана — Ошское поселение)',
      ],
      culturalTraditionsNote:
        'Наскальные петроглифы (Саймалуу-Таш), солярная символика, бронзовые зеркала и погребальные обряды кремации и катакомбного захоронения свидетельствуют о богатстве духовных представлений.',
      territories: [
        'Восток Ферганской долины (Сель-Унгур, Сулайман-Тоо, Ошское поселение)',
        'Высокогорная долина Ферганского хребта (Саймалуу-Таш)',
        'Центральный Тянь-Шаня (Он-Арча, Кетмен-Тёбё)',
        'Чуйская, Таласская и Иссык-Кульская долины (Шамшы, Сокулук)',
      ],
      territoryDescription:
        'Если стоянки раннего каменного века располагались в предгорных пещерах и на речных террасах, то в бронзовом веке Чуйская, Таласская, Ферганская и Иссык-Кульская долины были полностью освоены.',
      keyHighlights: [
        'Комплекс палеолитических каменных орудий в пещере Сель-Унгур',
        'Саймалуу-Таш — галерея из более чем 90 тысяч наскальных рисунков эпохи бронзы',
        '3000-летнее Ошское земледельческое поселение чустской культуры на Сулайман-Тоо',
      ],
      events: {
        'ancient-sel-ungur': {
          dateLabel: 'Эпоха палеолита (ориентировочно)',
          title: 'Древнейшая стоянка человека в пещере Сель-Унгур',
          summary:
            'Каменные орудия, обнаруженные в пещере Сель-Унгур в Баткене, раскрывают жизнь древнейших общин человека в регионе Тянь-Шаня и Алая.',
          details: [
            'Во время раскопок были выявлены слои золы очагов, каменные рубящие орудия и кости древней фауны.',
            'По отдельным антропологическим находкам в науке продолжается уточнение датировки; комплекс относится к эпохе палеолита.',
          ],
          significance:
            'Показывает, что предгорья Кыргызстана были важным регионом, освоенным человечеством уже в глубокой древности.',
          consequences:
            'Начиная с палеолита в Ферганской и Алайской долинах складывались устойчивые стоянки, заложившие основу для оседлости последующих эпох неолита и бронзы.',
          imageCaption: 'Древние пещерные памятники Ферганской долины',
          location: 'Баткенская область · район Айдаркена',
          relatedFigures: ['Древние общины каменного века (личные имена не сохранились)'],
          sourceNote: 'Отчёты палеолитических экспедиций У. Исламова и др.',
        },
        'ancient-saimaluu-tash': {
          dateLabel: 'III–I тысячелетия до н.э. (ориентировочно)',
          title: 'Создание петроглифов Саймалуу-Таша',
          summary:
            'В горах Тогуз-Торо на высоте 3000 м на базальтовых камнях было выбито более 90 тысяч изображений, сохранивших древнее мировоззрение.',
          details: [
            'Солнцеголовые и геометрические персонажи, повозки, парные быки и танцующие люди отражают аграрно-кочевую мифологию бронзового века.',
            'Последующие слои рисунков дополнялись также в сакскую и средневековую эпохи.',
          ],
          significance:
            'Крупнейший высокогорный заповедник наскального искусства в Центральной Азии.',
          consequences:
            'Традиция нанесения сакральной символики на скалы Тянь-Шаня получила продолжение в наскальном искусстве сакского и тюркского периодов.',
          imageCaption: 'Наскальные рисунки Саймалуу-Таша',
          location: 'Джалал-Абадская область · район Казармана',
          relatedFigures: ['Мастера-художники бронзового века'],
          sourceNote: 'А. Н. Бернштам, Г. А. Помаскина, Предварительный список ЮНЕСКО',
        },
        'ancient-chust-osh': {
          dateLabel: 'Конец II тыс. – VIII в. до н.э.',
          title: 'Чустская культура и расцвет древнего Ошского поселения',
          summary:
            'На склоне Сулайман-Тоо сложилось крупное поселение, опиравшееся на террасное земледелие, обжиг керамики и использование бронзовых орудий.',
          details: [
            'На поселении выращивали ячмень, пшеницу и просо, проводя орошение через предгорные арыки.',
            'С андроновскими племенами поддерживался постоянный обмен металлом и продукцией скотоводства.',
          ],
          significance:
            'Считается самым ранним истоком городской культуры на юге Кыргызстана.',
          consequences:
            'Непрерывные земледельческие традиции у подножия Оша впоследствии создали условия для роста ферганских городов в эпоху Давани и Великого Шёлкового пути.',
          imageCaption: 'Территория древнего Ошского поселения на Сулайман-Тоо',
          location: 'Город Ош · Сулайман-Тоо',
          relatedFigures: ['Земледельческие общины чустской культуры'],
          sourceNote: 'Исследования Ю. А. Заднепровского, В. М. Плоских',
        },
      },
      figures: {
        'ancient-unnamed-elders': {
          name: 'Древние мастера и старейшины Тянь-Шаня',
          lifespanOrEra: 'III–I тысячелетия до н.э. (точные имена не сохранились)',
          leadershipPeriod: 'Дописьменный период — имена отдельных правителей неизвестны',
          role: 'Старейшины родовых общин, литейщики бронзы и камнерезы-художники',
          summary:
            'Поскольку письменные источники тогда ещё не существовали, имена конкретных личностей этой эпохи в истории не сохранились; мы узнаём о них по археологическому наследию.',
          biographyNote: [
            'Историческая наука не допускает выдумывания имён отдельных правителей для дописьменных обществ.',
            'Однако сложная технология бронзового литья Шамшинского клада и тысячи рисунков Саймалуу-Таша подтверждают существование организованной духовной и ремесленной школы.',
          ],
          achievement:
            'Развивали наскальное искусство, орошаемое террасное земледелие и бронзовую металлургию.',
          significance:
            'Создали технологическую базу для последующих сакской и тюркской культур на территории Кыргызстана.',
          relatedEvents: ['Создание петроглифов Саймалуу-Таша', 'Становление Ошского поселения'],
          sourceNote: 'Заключения Института археологии НАН КР по дописьменному периоду',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Традиционная одежда',
          summary:
            'Археологические материалы показывают, что в бронзовом веке использовались шерстяные ткани, меховая и кожаная одежда, а также бронзовые иглы и булавки.',
          details: [
            'Простые туникообразные рубахи из шерстяной пряжи, войлочные или шерстяные головные уборы и кожаная обувь были приспособлены к горному климату.',
            'Бронзовые браслеты, бусы и украшения для волос обозначали общественный статус.',
          ],
          evidenceNote:
            'Поскольку остатки тканей сохраняются редко, крой реконструируется по расположению украшений в погребениях.',
          imageCaption: 'Древние силуэты людей на наскальных рисунках',
        },
        housing: {
          title: 'Жилище и архитектура',
          summary:
            'В горных долинах строились деревянно-каменные дома типа полуземлянок, а на Ошском поселении — террасные жилища на склоне горы.',
          details: [
            'В андроновских поселениях возводились прямоугольные или округлые полуземлянки со стенами, укреплёнными камнем.',
            'В чустских поселениях строили дома с глинобитными стенами и камышовыми кровлями, а также рыли зерновые ямы (ороо).',
          ],
          evidenceNote: 'Археологические раскопки в Кетмен-Тёбё, Кочкоре и на Ошском поселении.',
          imageCaption: 'Древняя террасная жилая зона у подножия Сулайман-Тоо',
        },
        food: {
          title: 'Питание и быт',
          summary:
            'Скотоводческие общины делали упор на мясо и молочные продукты, а ферганские земледельцы готовили каши и пекли хлеб из ячменя, пшеницы и проса.',
          details: [
            'Обилие каменных зернотёрок указывает на важную роль зерновых культур в повседневном рационе.',
            'Костные остатки подтверждают употребление мяса овец, коз, крупного рогатого скота и лошадей.',
          ],
          evidenceNote: 'Зернотёрки, керамические котлы и остеологические находки с поселений.',
          imageCaption: 'Бытовые культурные слои, выявленные в древних жилищах',
        },
        traditions: {
          title: 'Обычаи и обряды',
          summary:
            'При погребении широко практиковались укладка умершего на бок в скорченном положении или кремация, а также обряды поклонения на высокогорных перевалах.',
          details: [
            'Летние восхождения на Саймалуу-Таш и выбивание рисунков на камне имели ритуальное значение моления о приплоде скота и плодородии.',
            'Помещение керамических сосудов в могилы отражает представления о загробной жизни.',
          ],
          evidenceNote: 'Могильники бронзового века и петроглифы Саймалуу-Таша.',
          imageCaption: 'Петроглифы ритуального характера (Саймалуу-Таш)',
        },
        cultureReligion: {
          title: 'Культура и верования',
          summary:
            'Преобладало поклонение силам природы (Солнце, Горы, Вода) и тотемным животным (архар, горный козёл, бык).',
          details: [
            'Солнцеголовые (солярные) изображения свидетельствуют о восприятии Неба и Солнца как источника плодородия.',
            'Геометрические знаки на орнаментированной керамике наносились в охранно-обережном значении.',
          ],
          evidenceNote: 'Петроглифы и коллекции орнаментированной керамики.',
          imageCaption: 'Изображения солнцеголовых персонажей — след древних верований',
        },
        economyCrafts: {
          title: 'Хозяйство, торговля и ремёсла',
          summary:
            'Основу экономики составляли пашенное земледелие, отгонное горное скотоводство, выплавка бронзы и обработка камня.',
          details: [
            'На рудниках Чаткала и Ала-Тоо добывались медь и олово, а в районах Шамшы и Тюпа отливались бронзовые орудия.',
            'Между земледельцами Ферганы и горными скотоводами шёл обмен зерна на скот и металл.',
          ],
          evidenceNote: 'Шамшинский клад и раскопки чустских поселений.',
          imageCaption: 'Пастбища Тянь-Шаня, где развивалось древнее отгонное скотоводство',
        },
        tools: {
          title: 'Орудия труда и предметы быта',
          summary:
            'В палеолите применялись кремнёвые и сланцевые чопперы, а в бронзовом веке — бронзовые серпы, топоры, иглы и орнаментированная керамическая посуда.',
          details: [
            'Каменные зернотёрки, мотыги и костяные проколки ускоряли земледельческие и ремесленные работы.',
            'Прочные лепные керамические сосуды использовались для хранения продуктов.',
          ],
          evidenceNote: 'Экспонаты бронзового века в исторических музеях Кыргызстана.',
          imageCaption: 'Образцы древнего искусства обработки камня',
        },
        military: {
          title: 'Оборона и вооружение (общая характеристика)',
          summary:
            'Хотя в бронзовом веке не существовало постоянного профессионального войска, племена использовали бронзовые кинжалы, копья и луки для защиты пастбищ и поселений.',
          details: [
            'В некоторых крупных чустских общинах, таких как Ошское поселение, возводились земляные и каменные ограждения.',
            'Бронзовые наконечники копий и обоюдоострые кинжалы обнаруживаются в погребениях мужчин-воинов.',
          ],
          evidenceNote: 'Основано на находках бронзового оружия из Шамшинского и Сокулукского кладов.',
          imageCaption: 'Силуэты лучников — охотников и воинов на наскальных рисунках',
        },
      },
      locations: {
        'loc-saimaluu': {
          name: 'Саймалуу-Таш',
          modernName: 'Джалал-Абадская область, Тогуз-Тороуский район',
          region: 'Джалал-Абадская область',
          description:
            'Высокогорный заповедник вблизи перевала Кёгарт, насчитывающий более 90 тысяч наскальных рисунков.',
        },
        'loc-sulayman-ancient': {
          name: 'Древнее Ошское поселение (Сулайман-Тоо)',
          modernName: 'Город Ош',
          region: 'Ошская область',
          description:
            'Террасное земледельческое поселение чустской культуры II–I тысячелетий до н.э.',
        },
      },
      gallery: {
        'anc-g1': {
          title: 'Петроглифы Саймалуу-Таша',
          caption: 'Рисунки бронзового века на скалах Саймалуу-Таша',
          explanation:
            'Памятник на высоте 3000 м с выбитыми солярными символами, упряжками быков и горными козлами эпохи бронзы.',
          yearOrPeriod: 'III–I тыс. до н.э.',
        },
        'anc-g2': {
          title: 'Древние пещерные стоянки',
          caption: 'Природный пещерный объект в Ошском регионе',
          explanation:
            'Пример пещер, служивших людям укрытием начиная с каменного века, а позже использовавшихся как места поклонения.',
          yearOrPeriod: 'Каменный — бронзовый века',
        },
        'anc-g3': {
          title: 'Чустское поселение на склоне Сулайман-Тоо',
          caption: 'Место 3000-летней земледельческой культуры',
          explanation:
            'Террасы, выявленные на склонах Сулайман-Тоо, свидетельствуют о древнем орошаемом земледелии.',
          yearOrPeriod: 'XII–VIII вв. до н.э.',
        },
      },
      facts: [
        'Поскольку снег в урочище Саймалуу-Таш тает и путь открывается обычно лишь в июле–августе, древние племена поднимались туда для проведения летних ритуалов.',
        'Чустское поселение у подножия города Ош считается одним из самых ранних земледельческих центров протогородского типа в Центральной Азии.',
        'Бронзовые изделия из Шамшинского клада доказывают, что мастера Тянь-Шаня владели точными пропорциями медно-оловянного сплава.',
      ],
      sources: [
        {
          title: 'Институт истории, археологии и этнологии НАН КР — «Древняя история Кыргызстана»',
          note: 'Стратиграфия и археологическая периодизация каменного и бронзового веков.',
        },
        {
          title: 'Ю. А. Заднепровский — «Древнеземледельческая культура Ферганы»',
          note: 'Чустская культура и материальная культура древнего Ошского поселения.',
        },
        {
          title: 'У. Исламов — «Пещера Сель-Унгур (палеолит Ферганы)»',
          note: 'Исследования каменных орудий пещеры Сель-Унгур.',
        },
      ],
    },
    EN: {
      title: 'Ancient Kyrgyzstan',
      shortTitle: 'Ancient Era',
      exhibitionSubtitle:
        'Early communities of the Tian Shan and Fergana from the Stone Age to the Bronze Age',
      periodLabel: 'Stone and Bronze Ages (approximate archaeological periodization)',
      startYearLabel: 'Paleolithic (~300–100 kya, approx.)',
      endYearLabel: '8th century BCE',
      chronologyNote:
        'Exact calendar dates from the Stone and Bronze Ages have not survived; chronology is given approximately based on stratigraphic and radiocarbon archaeological studies.',
      ethnicContinuityNote:
        'Archaeological cultures of the Paleolithic, Neolithic, and Bronze Age (Andronovo, Chust) are not directly equated linguistically or ethnically with later Turkic-Kyrgyz peoples; they represent the earliest human economic and artisanal heritage of the Tian Shan and Fergana.',
      summary:
        'The earliest epoch from Paleolithic camps in the Tian Shan and Fergana foothills to the Andronovo and Chust Bronze Age cultures and the thousands of petroglyphs of Saimaluu-Tash.',
      overview: [
        'The earliest human activity on the territory of modern Kyrgyzstan dates back to the Paleolithic. Stone tools discovered in the Sel-Ungur cave in Batken Region, the On-Archa valley in Naryn, the shores of Issyk-Kul, and the Tosor and Kozho-Bakyrgan-Sai areas prove that ancient communities settled the foothills of the Tian Shan and Alai at an early date.',
        'In the 2nd–1st millennia BCE (Bronze Age), two major economic traditions developed side by side in Kyrgyzstan: the Andronovo culture in the northern and inner mountain valleys, based on pastoralism and metallurgy, and the Chust culture in the foothills of the Fergana basin (Osh settlement, Sulaiman-Too), based on irrigated agriculture.',
      ],
      politicalSituation:
        'Centralized states had not yet formed in this period. Society was organized along clan and community lines, while mountain pasture camps and lowland farming settlements sustained life through mutual exchange and kinship ties.',
      politiesAndTribes: [
        'Paleolithic and Neolithic hunter-gatherer communities',
        'Tribes of the Andronovo cultural-historical sphere (Chuy, Talas, Naryn, Issyk-Kul)',
        'Sedentary farming communities of the Chust culture (Fergana — Osh settlement)',
      ],
      culturalTraditionsNote:
        'Rock petroglyphs (Saimaluu-Tash), solar symbolism, bronze mirrors, and cremation as well as catacomb burial rites attest to rich spiritual beliefs.',
      territories: [
        'Eastern Fergana Valley (Sel-Ungur, Sulaiman-Too, Osh settlement)',
        'High-mountain valley of the Fergana Range (Saimaluu-Tash)',
        'Central Tian Shan (On-Archa, Ketmen-Töbö)',
        'Chuy, Talas, and Issyk-Kul valleys (Shamshy, Sokuluk)',
      ],
      territoryDescription:
        'Whereas early Stone Age sites were located in foothill caves and river terraces, by the Bronze Age the Chuy, Talas, Fergana, and Issyk-Kul valleys were thoroughly settled.',
      keyHighlights: [
        'Complex of Paleolithic stone tools in the Sel-Ungur cave',
        'Saimaluu-Tash — a gallery of over 90,000 Bronze Age rock engravings',
        'The 3,000-year-old Osh farming settlement of the Chust culture on Sulaiman-Too',
      ],
      events: {
        'ancient-sel-ungur': {
          dateLabel: 'Paleolithic Era (approx.)',
          title: 'Early human habitation in the Sel-Ungur Cave',
          summary:
            'Stone tools discovered in the Sel-Ungur cave in Batken reveal the life of the earliest human communities in the Tian Shan and Alai region.',
          details: [
            'Excavations uncovered hearth ash layers, stone chopping tools, and bones of ancient fauna.',
            'Scholarly refinement of dating for certain anthropological finds is ongoing; the assemblage belongs to the Paleolithic period.',
          ],
          significance:
            'Demonstrates that the foothills of Kyrgyzstan were an important region inhabited by humanity in deep antiquity.',
          consequences:
            'From the Paleolithic onward, lasting settlements emerged in the Fergana and Alai valleys, laying the groundwork for sedentary life in the later Neolithic and Bronze Ages.',
          imageCaption: 'Ancient cave monuments of the Fergana Valley',
          location: 'Batken Region · Aidarken area',
          relatedFigures: ['Ancient Stone Age communities (personal names unrecorded)'],
          sourceNote: 'Reports of Paleolithic expeditions led by U. Islamov et al.',
        },
        'ancient-saimaluu-tash': {
          dateLabel: '3rd–1st millennia BCE (approx.)',
          title: 'Carving of the Saimaluu-Tash petroglyphs',
          summary:
            'In the Toguz-Toro mountains at 3,000 m elevation, over 90,000 images were engraved onto basalt boulders, preserving an ancient worldview.',
          details: [
            'Sun-headed and geometric figures, chariots, yoked oxen, and dancing humans reflect agrarian-pastoral mythology of the Bronze Age.',
            'Later layers were added during the Saka and medieval periods as well.',
          ],
          significance:
            'The largest high-altitude rock art sanctuary in Central Asia.',
          consequences:
            'The Tian Shan tradition of inscribing sacred symbols onto rock continued through the rock art of the Saka and Turkic eras.',
          imageCaption: 'Rock carvings of Saimaluu-Tash',
          location: 'Jalal-Abad Region · Kazarman area',
          relatedFigures: ['Bronze Age master artists'],
          sourceNote: 'A. N. Bernshtam, G. A. Pomaskina, UNESCO Tentative List',
        },
        'ancient-chust-osh': {
          dateLabel: 'Late 2nd millennium – 8th century BCE',
          title: 'The Chust culture and flourishing of the ancient Osh settlement',
          summary:
            'On the slopes of Sulaiman-Too, a major settlement emerged relying on terraced agriculture, fired pottery, and bronze tools.',
          details: [
            'Barley, wheat, and millet were cultivated at the settlement using foothill irrigation canals.',
            'Regular exchange of metal and livestock products took place with Andronovo tribes.',
          ],
          significance:
            'Considered the earliest origin of urban culture in southern Kyrgyzstan.',
          consequences:
            'Continuous farming traditions at the foot of Osh later created the conditions for the growth of Fergana cities in the Dayuan and Silk Road eras.',
          imageCaption: 'Site of the ancient Osh settlement on Sulaiman-Too',
          location: 'Osh City · Sulaiman-Too',
          relatedFigures: ['Chust culture farming communities'],
          sourceNote: 'Studies by Yu. A. Zadneprovsky and V. M. Ploskikh',
        },
      },
      figures: {
        'ancient-unnamed-elders': {
          name: 'Ancient Tian Shan Masters and Elders',
          lifespanOrEra: '3rd–1st millennia BCE (exact names unrecorded)',
          leadershipPeriod: 'Pre-literate period — names of individual rulers unknown',
          role: 'Clan community elders, bronze casters, and rock artists',
          summary:
            'Because written sources did not yet exist, the names of specific individuals of this era are not preserved in history; we know them through their archaeological heritage.',
          biographyNote: [
            'Historical scholarship does not permit inventing personal names of rulers for pre-literate societies.',
            'However, the sophisticated bronze-casting technology of the Shamshy hoard and the thousands of Saimaluu-Tash engravings confirm an organized spiritual and artisanal tradition.',
          ],
          achievement:
            'Developed rock art, irrigated terrace farming, and bronze metallurgy.',
          significance:
            'Created the technological foundation for subsequent Saka and Turkic cultures on the territory of Kyrgyzstan.',
          relatedEvents: ['Carving of the Saimaluu-Tash petroglyphs', 'Formation of the Osh settlement'],
          sourceNote: 'Conclusions of the Institute of Archaeology, NAS KR on the pre-literate era',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Traditional Clothing',
          summary:
            'Archaeological evidence shows that woolen textiles, leather garments, and bronze needles and pins were used during the Bronze Age.',
          details: [
            'Simple tunic-like shirts woven from wool yarn, wool headgear, and stitched leather footwear were adapted to the mountain climate.',
            'Bronze bracelets, beads, and hair ornaments signified social standing.',
          ],
          evidenceNote:
            'Because textile remains rarely survive, garment forms are reconstructed from the placement of ornaments in burials.',
          imageCaption: 'Ancient human silhouettes in rock engravings',
        },
        housing: {
          title: 'Dwellings and Architecture',
          summary:
            'In mountain valleys, timber-and-stone semi-subterranean dwellings were built, while at the Osh settlement terraced houses stood along the mountainside.',
          details: [
            'Andronovo settlements featured rectangular or circular semi-dugouts with stone-reinforced walls.',
            'Chust settlements had rammed-earth walls, reed roofs, and excavated grain storage pits.',
          ],
          evidenceNote: 'Archaeological excavations at Ketmen-Töbö, Kochkor, and the Osh settlement.',
          imageCaption: 'Ancient terraced residential zone at the foot of Sulaiman-Too',
        },
        food: {
          title: 'Food and Daily Fare',
          summary:
            'Pastoral communities relied primarily on meat and dairy products, whereas Fergana farmers cooked porridges and baked bread from barley, wheat, and millet.',
          details: [
            'The abundance of stone querns shows that grain crops played a central role in daily nutrition.',
            'Bone remains confirm the consumption of sheep, goat, cattle, and horse meat.',
          ],
          evidenceNote: 'Stone querns, ceramic cauldrons, and faunal remains from settlements.',
          imageCaption: 'Domestic occupation layers uncovered in ancient dwellings',
        },
        traditions: {
          title: 'Customs and Rituals',
          summary:
            'Burials commonly placed the deceased on one side in a flexed position or used cremation, while worship rituals took place on high mountain passes.',
          details: [
            'Ascending to Saimaluu-Tash in summer to carve stone images held ritual significance for herd fertility and harvest abundance.',
            'Placing ceramic vessels in graves reflects beliefs in an afterlife.',
          ],
          evidenceNote: 'Bronze Age burial grounds and Saimaluu-Tash petroglyphs.',
          imageCaption: 'Ritual petroglyphs (Saimaluu-Tash)',
        },
        cultureReligion: {
          title: 'Culture and Beliefs',
          summary:
            'Veneration of natural forces (Sun, Mountains, Water) and totemic animals (argali sheep, ibex, bull) predominated.',
          details: [
            'Sun-headed (solar) depictions show that Sky and Sun were revered as life-giving forces of fertility.',
            'Geometric motifs on ornamented pottery carried protective apotropaic meaning.',
          ],
          evidenceNote: 'Petroglyphs and ornamented pottery collections.',
          imageCaption: 'Sun-headed figures — trace of ancient spiritual beliefs',
        },
        economyCrafts: {
          title: 'Economy, Trade, and Crafts',
          summary:
            'Arable farming, summer pasture pastoralism, bronze smelting, and stone working formed the backbone of the economy.',
          details: [
            'Copper and tin were mined in the Chatkal and Ala-Too deposits, while bronze implements were cast in the Shamshy and Tüp areas.',
            'Grain, livestock, and metal were exchanged between Fergana farmers and mountain herders.',
          ],
          evidenceNote: 'Shamshy hoard and excavations of Chust settlements.',
          imageCaption: 'Tian Shan pastures where ancient transhumant pastoralism flourished',
        },
        tools: {
          title: 'Tools and Everyday Objects',
          summary:
            'Flint and slate choppers were used in the Paleolithic, followed in the Bronze Age by bronze sickles, axes, needles, and ornamented ceramic vessels.',
          details: [
            'Stone querns, hoe blades, and bone awls accelerated agricultural and domestic labor.',
            'Durable hand-built pottery vessels were used to store foodstuffs.',
          ],
          evidenceNote: 'Bronze Age exhibits in Kyrgyzstan historical museums.',
          imageCaption: 'Examples of ancient stone-working craftsmanship',
        },
        military: {
          title: 'Defense and Weaponry (General Overview)',
          summary:
            'Although no standing armies existed in the Bronze Age, tribes used bronze daggers, spears, and bows to defend pastures and settlements.',
          details: [
            'Some large Chust communities such as the Osh settlement built earthen-and-stone defensive enclosures.',
            'Bronze spearheads and double-edged daggers have been found in male warrior graves.',
          ],
          evidenceNote: 'Based on bronze weapons discovered in the Shamshy and Sokuluk hoards.',
          imageCaption: 'Archer hunter-warrior silhouettes in rock art',
        },
      },
      locations: {
        'loc-saimaluu': {
          name: 'Saimaluu-Tash',
          modernName: 'Jalal-Abad Region, Toguz-Toro District',
          region: 'Jalal-Abad Region',
          description:
            'High-altitude sanctuary near Kögart Pass containing more than 90,000 rock carvings.',
        },
        'loc-sulayman-ancient': {
          name: 'Ancient Osh Settlement (Sulaiman-Too)',
          modernName: 'Osh City',
          region: 'Osh Region',
          description:
            'Terraced farming settlement of the Chust culture dating to the 2nd–1st millennia BCE.',
        },
      },
      gallery: {
        'anc-g1': {
          title: 'Saimaluu-Tash Petroglyphs',
          caption: 'Bronze Age engravings on the rocks of Saimaluu-Tash',
          explanation:
            'A site at 3,000 m elevation carved with Bronze Age solar symbols, yoked oxen, and mountain ibexes.',
          yearOrPeriod: '3rd–1st millennia BCE',
        },
        'anc-g2': {
          title: 'Ancient Cave Habitations',
          caption: 'Natural cave site in the Osh area',
          explanation:
            'Example of caves that sheltered humans from the Stone Age onward and later served as sacred sites.',
          yearOrPeriod: 'Stone – Bronze Ages',
        },
        'anc-g3': {
          title: 'Chust Settlement on the Slope of Sulaiman-Too',
          caption: 'Site of a 3,000-year-old agricultural culture',
          explanation:
            'Terraces uncovered on the slopes of Sulaiman-Too testify to ancient irrigated farming.',
          yearOrPeriod: '12th–8th centuries BCE',
        },
      },
      facts: [
        'Because snow in the Saimaluu-Tash valley usually melts only in July–August, ancient tribes ascended there specifically for summer rituals.',
        'The Chust settlement at the foot of Osh is one of the earliest proto-urban farming centers in Central Asia.',
        'Bronze artifacts from the Shamshy hoard prove that Tian Shan metalworkers mastered exact copper-tin alloy proportions.',
      ],
      sources: [
        {
          title: 'Institute of History, Archaeology and Ethnology, NAS KR — "Ancient History of Kyrgyzstan"',
          note: 'Stratigraphy and archaeological periodization of the Stone and Bronze Ages.',
        },
        {
          title: 'Yu. A. Zadneprovsky — "Ancient Farming Culture of Fergana"',
          note: 'The Chust culture and material culture of the ancient Osh settlement.',
        },
        {
          title: 'U. Islamov — "Sel-Ungur Cave (Paleolithic of Fergana)"',
          note: 'Studies of the stone tools from Sel-Ungur cave.',
        },
      ],
    },
  },
};
