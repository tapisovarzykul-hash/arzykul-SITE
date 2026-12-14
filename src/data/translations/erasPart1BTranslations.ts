import type { EraTranslationOverlay } from './timeMachineTranslations';

export const ERAS_PART1B_TRANSLATIONS: Record<
  string,
  Partial<Record<'RU' | 'EN', EraTranslationOverlay>>
> = {
  'wusun-period': {
    RU: {
      title: 'Эпоха Усунь',
      shortTitle: 'Эпоха Усунь',
      exhibitionSubtitle:
        'Ставка Чигучен на берегу Иссык-Куля и первые международные связи Великого Шёлкового пути',
      periodLabel: 'II век до н.э. — V век н.э. (ориентировочно)',
      startYearLabel: '~160 г. до н.э.',
      endYearLabel: 'V в. н.э.',
      chronologyNote:
        'Даты государства Усунь определяются по древнекитайским династийным летописям («Ши цзи», «Хань шу») и курганам Иссык-Куля и Чуя.',
      ethnicContinuityNote:
        'Усуни включили в свой состав часть местных сакских племён и создали на Тянь-Шане полиэтничный племенной союз. Хотя в науке продолжаются дискуссии о первоначальной языковой принадлежности усуней (иранский или раннетюркский пласт), их хозяйственное и дуальное (деление на левое и правое крыло) общественное устройство на Тянь-Шане оставило культурно-политическое наследие последующим кочевым объединениям.',
      summary:
        'Эпоха государства Усунь, построившего на берегу Иссык-Куля ставку Чигучен («Город Красной долины»): дипломатия с империей Хань, открытие тянь-шаньской ветви Великого Шёлкового пути.',
      overview: [
        'Около 160–140 гг. до н.э. усуни переселились из Восточного Туркестана в Семиречье и на Тянь-Шань, объединив местные сакские племена и создав сильное государство Усунь. По сведениям китайского посланника Чжан Цяня, государство Усунь насчитывало более 630 тысяч жителей и 188 тысяч воинов.',
        'Центральной ставкой государства был город Чигучен («Город Красной долины») на побережье Иссык-Куля. В эпоху Усунь Тянь-Шань включился в международную торговую магистраль Великого Шёлкового пути, а в долинах Иссык-Куля и Чуя наряду с кочевым скотоводством развивалось оседлое земледелие.',
      ],
      politicalSituation:
        'Государство Усунь управлялось правителем с титулом «Гуньмо», советом старейшин и региональными военачальниками. Оно поддерживало самостоятельное геополитическое равновесие между державой хунну на севере и империей Хань на востоке.',
      politiesAndTribes: [
        'Государство Усунь (многоплеменной союз под властью Гуньмо)',
        'Сакско-усуньские объединения Иссык-Куля и Семиречья',
        'Соседние государства Давань в Фергане и Кангюй на севере',
      ],
      culturalTraditionsNote:
        'Культ «Небесных аргамаков» (коней), золотые перстни и серьги (памятники типа знаменитой Каргалинской диадемы), музыкальные и охотничьи традиции характеризуют усуньскую культуру.',
      territories: [
        'Иссык-Кульская котловина (ставка Чигучен — направление Тюп / Барскоон)',
        'Чуйская, Кеминская и Таласская долины',
        'Долины Кочкора, Жумгала, Нарына и Или (Семиречье)',
      ],
      territoryDescription:
        'Сердце государства Усунь находилось на берегу Иссык-Куля, а его территория простиралась от реки Или до Чуя, Таласа и центрального Тянь-Шаня.',
      keyHighlights: [
        'Чигучен («Красная долина») — столица государства Усунь на берегу Иссык-Куля',
        'Дипломатическая миссия Чжан Цяня (~119 г. до н.э.) и открытие Шёлкового пути',
        'Династические браки с ханьскими принцессами Сицзюнь и Цзею',
      ],
      events: {
        'wusun-chigucheng': {
          dateLabel: 'Середина II века до н.э.',
          title: 'Основание государства Усунь на Тянь-Шане',
          summary:
            'Усуни во главе с Эльжао-ми (Куньми) основали ставку Чигучен на побережье Иссык-Куля, создав государство, просуществовавшее более пяти веков.',
          details: [
            'Усуни унаследовали культуру местных сакских племён и образовали с ними единый этнополитический союз.',
            'Ставка Чигучен превратилась в центр обмена продукцией скотоводства и ремесленных изделий.',
          ],
          significance:
            'Превратила Иссык-Кульский регион в крупный дипломатический центр Центральной Азии.',
          consequences:
            'На Иссык-Куле и в Семиречье сложился долговременный политический центр, сочетавший оседлую ставку-город с кочевым скотоводством.',
          imageCaption: 'Иссык-Кульская котловина, где располагалась ставка Чигучен',
          location: 'Иссык-Кульская область · побережье Тюпа и Каракола',
          relatedFigures: ['Эльжао-ми (Куньми / Гуньмо)'],
          sourceNote: '«Хань шу» (глава о Западном крае) и подводная археология озера',
        },
        'wusun-zhang-qian': {
          dateLabel: '~119–105 гг. до н.э.',
          title: 'Посольство Чжан Цяня и дипломатический союз',
          summary:
            'Ханьский посол Чжан Цянь прибыл в Чигучен, и между двумя государствами были заключены договоры о мире, торговле и династическом браке.',
          details: [
            'Гуньмо направил империи Хань тысячу породистых скакунов, а в 105 г. до н.э. ханьская принцесса Сицзюнь (позже Цзею) прибыла в ставку усуней.',
            'Государство Усунь стало ключевым партнёром, обеспечивавшим безопасность на Великом Шёлковом пути.',
          ],
          significance:
            'Территория Кыргызстана официально вошла на международную дипломатическую карту Великого Шёлкового пути.',
          consequences:
            'Караванные дороги через Чуй, Талас и Иссык-Куль начали действовать регулярно, заложив основу торговой сети последующих Тюркских каганатов.',
          imageCaption: 'Древний горный перевал Шёлкового пути (Барскоон)',
          location: 'Иссык-Куль · Тянь-Шань',
          relatedFigures: ['Эльжао-ми (Куньми)', 'Унгуйми (Фэйван)'],
          sourceNote: 'Сыма Цянь, «Ши цзи» (глава 123)',
        },
      },
      figures: {
        'wusun-gunmo': {
          name: 'Эльжао-ми (Куньми / Гуньмо)',
          lifespanOrEra: 'II век до н.э. (ориентировочно)',
          leadershipPeriod: '~160–100 гг. до н.э.',
          role: 'Основатель государства Усунь («Гуньмо»)',
          summary:
            'Правитель, приведший усуньские племена на Тянь-Шань, освободившийся от зависимости от хунну и построивший независимое государство в Чигучене.',
          biographyNote: [
            'В китайских письменных источниках известен под титулом «Куньми» или «Гуньмо»; он довёл вооружённое войско своей державы более чем до 180 тысяч воинов.',
            'Установил равноправные посольские отношения с империей Хань и проводил самостоятельную политику против хунну.',
          ],
          achievement:
            'Заложил фундамент долговечного царства Усунь со столицей на Иссык-Куле.',
          significance:
            'Первый исторический правитель на Тянь-Шане, развивавший международные дипломатические отношения.',
          relatedEvents: ['Основание государства Усунь', 'Посольство Чжан Цяня'],
          sourceNote: 'Летописи «Ши цзи» и «Хань шу»',
        },
        'wusun-unguimi': {
          name: 'Унгуйми (Фэйван)',
          lifespanOrEra: '1-я половина I века до н.э.',
          leadershipPeriod: '~93–60 гг. до н.э.',
          role: 'Гуньмо государства Усунь',
          summary:
            'Правитель, укрепивший при поддержке ханьской принцессы Цзею военную мощь государства и отразивший набеги хунну.',
          biographyNote: [
            'В 71 г. до н.э. Унгуйми возглавил 50-тысячное усуньское конное войско и одержал крупную победу над хунну.',
            'При нём государство Усунь достигло наивысшего политического авторитета в Центральной Азии.',
          ],
          achievement:
            'Сохранил территориальную целостность государства Усунь и безопасность Шёлкового пути.',
          significance:
            'Выдающийся государственный деятель, обеспечивший политическую стабильность Тянь-Шаня в I веке до н.э.',
          relatedEvents: ['Победа над походом хунну в 71 г. до н.э.'],
          sourceNote: '«Хань шу», глава 96',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Традиционная одежда',
          summary:
            'Помимо шерстяной и меховой одежды усуни использовали шёлковые ткани, поступавшие по Шёлковому пути, а также золотые серьги и браслеты.',
          details: [
            'В курганах Кочкора и Каракола найдены нашивавшиеся на одежду золотые пуговицы, серьги и бусы.',
            'Сообразно горному климату носили плотные шерстяные чепкены, кожаные пояса и высокие сапоги.',
          ],
          evidenceNote: 'Находки из курганов Каракола и Жел-Арыка.',
          imageCaption: 'Территория Усунь — Иссык-Кульская долина',
        },
        housing: {
          title: 'Жилище и ставка Чигучен',
          summary:
            'Хотя большинство населения жило в войлочных юртах, в таких ставках, как описанный принцессой Сицзюнь Чигучен, строились и дома со стенами из битой глины.',
          details: [
            'В стихотворении ханьской принцессы Сицзюнь упоминаются «круглый войлочный шатёр и прочный дом со стенами» — это отражает сочетание кочевой орды и оседлого строительства.',
            'В отдалённых стойбищах возводились зимовки на каменном фундаменте.',
          ],
          evidenceNote: 'Стихи принцессы Сицзюнь, сохранившиеся в «Хань шу».',
          imageCaption: 'Прибрежная полоса ставки Чигучен',
        },
        food: {
          title: 'Питание и быт',
          summary:
            'Как отмечается в песне Сицзюнь, основной пищей усуней были мясо и молоко (кумыс, айран), а в некоторых долинах возделывались и зерновые культуры.',
          details: [
            'Широко распространились помол зерна на зернотёрках и использование железных котлов.',
            'Керамические сосуды — круглодонные кувшины и чаши — применялись для молочных продуктов.',
          ],
          evidenceNote: 'Летопись «Хань шу» и керамические находки Кочкора и Чуя.',
          imageCaption: 'Высокогорные пастбища Иссык-Куля',
        },
        traditions: {
          title: 'Обычаи и семья',
          summary:
            'Сыма Цянь писал, что у усуней существовали почитание старших, твёрдое соблюдение данного в торговле слова и обычай левирата (аменгерство).',
          details: [
            'При женитьбе существовал обычай давать в качестве калыма десятки или сотни лошадей.',
            'Гостеприимство и послушание слову племенных старейшин поддерживали общественный порядок.',
          ],
          evidenceNote: 'Этнографические сведения «Хань шу».',
          imageCaption: 'Традиционное пространство народа Усунь',
        },
        cultureReligion: {
          title: 'Культура и верования',
          summary:
            'Продолжались поклонение Небу-Тенгри и духам предков, а также выбивание на скалах сцен с животными и охотой.',
          details: [
            'Помещение в могилу вместе с умершим деревянной миски и железного ножа указывает на почитание духов предков.',
            'Из музыкальных инструментов использовались щипковые струнные инструменты (в китайских источниках упоминается усуньский инструмент наподобие пипы).',
          ],
          evidenceNote: 'Китайские письменные источники и курганные находки.',
          imageCaption: 'Петроглифы усуньского периода на побережье Иссык-Куля',
        },
        economyCrafts: {
          title: 'Хозяйство, торговля и ремёсла',
          summary:
            'Главной отраслью хозяйства было разведение тысяч лошадей; развивались кузнечное дело, лепное гончарство и меновая торговля.',
          details: [
            'В «Хань шу» прямо записано, что у богатых усуней имелось по 4–5 тысяч лошадей.',
            'По Шёлковому пути в земли усуней поступали ханьский шёлк и зеркала, а также стеклянные сосуды с Запада.',
          ],
          evidenceNote: '«Ши цзи», «Хань шу» и археологические находки.',
          imageCaption: 'Пастбища Тянь-Шаня, где выращивали породистых скакунов',
        },
        tools: {
          title: 'Орудия труда и предметы быта',
          summary:
            'В повседневной жизни широко использовались железные ножи, наконечники стрел, пряслица, деревянные чаши и бронзовые обручи.',
          details: [
            'По сравнению с бронзовым веком железные орудия труда стали почти полностью преобладать.',
            'В конской сбруе прочно закрепились железные удила.',
          ],
          evidenceNote: 'Усуньские курганы Каракола, Чуя и Нарына.',
          imageCaption: 'Пространство археологических находок бытового инвентаря',
        },
        military: {
          title: 'Военная организация (общая характеристика)',
          summary:
            'Действовала мобильная конная военная организация, способная собрать до 188 тысяч воинов и делившаяся на крылья старших и младших «дулу».',
          details: [
            'Китайские летописи отмечают у усуней разделение войска на левое и правое крылья (дуальная система, близкая к позднейшему тюрко-кыргызскому устройству).',
            'Основное вооружение: длинный железный меч, сложный лук, копьё и элементы железного доспеха.',
          ],
          evidenceNote: 'Военный раздел «Хань шу».',
          imageCaption: 'Горная среда конных военных манёвров',
        },
      },
      locations: {
        'loc-chigu': {
          name: 'Чигучен (Красная долина)',
          modernName: 'Юго-восточный берег Иссык-Куля (Тюп / Каракол)',
          region: 'Иссык-Кульская область',
          description:
            'Главная ставка усуньского гуньмо; подводные археологические исследования изучают именно этот район.',
        },
        'loc-karakol-valleys': {
          name: 'Усуньские курганы Челпека и Кочкора',
          modernName: 'Иссык-Кульская · Нарынская области',
          region: 'Иссык-Куль · Нарын',
          description:
            'Могильники, отражающие быт, вооружение и ювелирное искусство усуньской эпохи.',
        },
      },
      gallery: {
        'wus-g1': {
          title: 'Иссык-Кульская котловина — пространство Чигучена',
          caption: 'Иссык-Куль — сердце царства Усунь',
          explanation:
            'Во II веке до н.э. усуньский гуньмо построил свою ставку на берегу озера.',
          yearOrPeriod: 'II в. до н.э. – IV в. н.э.',
        },
        'wus-g2': {
          title: 'Горный проход Барскоон',
          caption: 'Горное русло Шёлкового пути через Тянь-Шань',
          explanation:
            'После посольства Чжан Цяня активизировались горные караванные дороги, соединявшие Кашгар и Семиречье.',
          yearOrPeriod: 'II в. до н.э. – V в. н.э.',
        },
      },
      facts: [
        'Древнекитайские тексты сообщают, что музыкальный инструмент из усуньской ставки (четырёхструнная пипа) впоследствии распространился в Восточной Азии.',
        'Лошади усуней прославились в империи Хань под именем «Небесных аргамаков».',
      ],
      sources: [
        {
          title: 'Сыма Цянь («Ши цзи») и Бань Гу («Хань шу»)',
          note: 'Самые ранние письменные сведения о государстве Усунь, ставке Чигучен и численности населения.',
        },
        {
          title: 'В. М. Плоских, В. П. Мокрынин — «История Кыргызстана»',
          note: 'Подводная археология Иссык-Куля и усуньские курганы.',
        },
      ],
    },
    EN: {
      title: 'Wusun Era',
      shortTitle: 'Wusun Era',
      exhibitionSubtitle:
        'Chigucheng capital on Issyk-Kul and the earliest international ties of the Great Silk Road',
      periodLabel: '2nd century BCE – 5th century CE (approximate)',
      startYearLabel: 'c. 160 BCE',
      endYearLabel: '5th c. CE',
      chronologyNote:
        'Dates of the Wusun state are established from ancient Chinese dynastic chronicles ("Shiji," "Hanshu") and Issyk-Kul–Chuy kurgans.',
      ethnicContinuityNote:
        'The Wusun absorbed part of the local Saka tribes and formed a multi-tribal confederation in the Tian Shan. While scholarship continues to debate the original linguistic affiliation of the Wusun (Iranian or early Turkic strata), their pastoral economy and dual (left-and-right wing) social organization left a cultural-political legacy for later nomadic confederations.',
      summary:
        'Era of the Wusun state, which built the Chigucheng ("Red Valley City") capital on the shore of Issyk-Kul: diplomacy with the Han Empire and the opening of the Tian Shan branch of the Great Silk Road.',
      overview: [
        'Around 160–140 BCE, the Wusun migrated from Eastern Turkestan into Jetysuu and the Tian Shan, uniting local Saka tribes to build the powerful Wusun kingdom. According to Han envoy Zhang Qian, the Wusun state numbered over 630,000 people and 188,000 warriors.',
        'The state’s central capital was Chigucheng ("City of the Red Valley") on the shore of Issyk-Kul. During the Wusun period, the Tian Shan joined the international Great Silk Road trade corridor, and settled agriculture grew alongside nomadic pastoralism in the Issyk-Kul and Chuy valleys.',
      ],
      politicalSituation:
        'The Wusun kingdom was governed by a ruler bearing the title "Gunmo," a council of elders, and regional military commanders. It maintained an independent geopolitical balance between the Xiongnu confederacy to the north and the Han Empire to the east.',
      politiesAndTribes: [
        'Wusun State (multi-tribal confederation under Gunmo rule)',
        'Issyk-Kul and Jetysuu Saka-Wusun unions',
        'Neighboring states of Dayuan in Fergana and Kangju to the north',
      ],
      culturalTraditionsNote:
        'Veneration of "Heavenly Steeds," gold rings and earrings (monuments related to the famed Kargaly diadem), and musical and hunting traditions characterize Wusun culture.',
      territories: [
        'Issyk-Kul Basin (Chigucheng capital — Tüp / Barskoon area)',
        'Chuy, Kemin, and Talas Valleys',
        'Kochkor, Jumgal, Naryn, and Ili valleys (Jetysuu)',
      ],
      territoryDescription:
        'The heartland of the Wusun state lay on the shores of Issyk-Kul, with territory extending from the Ili River to Chuy, Talas, and the Central Tian Shan.',
      keyHighlights: [
        'Chigucheng ("Red Valley") — Wusun capital city on the Issyk-Kul shore',
        'Zhang Qian’s diplomatic mission (c. 119 BCE) and opening of the Silk Road',
        'Dynastic marriages with Han princesses Xijun and Jieyou',
      ],
      events: {
        'wusun-chigucheng': {
          dateLabel: 'Mid-2nd century BCE',
          title: 'Founding of the Wusun State in the Tian Shan',
          summary:
            'Led by Eljao-mi (Kunmi), the Wusun built the Chigucheng capital on the Issyk-Kul shore, establishing a state that endured for over five centuries.',
          details: [
            'The Wusun continued traditions of local Saka tribes and formed a unified ethno-political alliance with them.',
            'Chigucheng grew into a hub exchanging pastoralist goods and artisanal crafts.',
          ],
          significance:
            'Transformed the Issyk-Kul region into a major diplomatic center of Central Asia.',
          consequences:
            'A durable political center combining a settled royal capital with nomadic pastoralism emerged around Issyk-Kul and Jetysuu.',
          imageCaption: 'Issyk-Kul basin where the Chigucheng capital stood',
          location: 'Issyk-Kul Region · Tüp/Karakol shore',
          relatedFigures: ['Eljao-mi (Kunmi / Gunmo)'],
          sourceNote: '"Hanshu" (Western Regions chapter) and underwater archaeology of the lake',
        },
        'wusun-zhang-qian': {
          dateLabel: 'c. 119–105 BCE',
          title: 'Embassy of Zhang Qian and diplomatic alliance',
          summary:
            'Han envoy Zhang Qian arrived at Chigucheng, concluding treaties of peace, trade, and dynastic marriage between the two states.',
          details: [
            'The Gunmo sent a thousand fine horses to the Han Empire, and in 105 BCE Princess Xijun (later Jieyou) arrived at the Wusun court.',
            'The Wusun state became a primary partner safeguarding security along the Great Silk Road.',
          ],
          significance:
            'Brought the territory of Kyrgyzstan officially onto the international diplomatic map of the Great Silk Road.',
          consequences:
            'Caravan routes across Chuy, Talas, and Issyk-Kul operated steadily, laying the foundation for the later Turkic Khaganates’ trade network.',
          imageCaption: 'Ancient mountain pass corridor of the Silk Road (Barskoon)',
          location: 'Issyk-Kul · Tian Shan',
          relatedFigures: ['Eljao-mi (Kunmi)', 'Wengguimi (Feiwang)'],
          sourceNote: 'Sima Qian, "Shiji" (Chapter 123)',
        },
      },
      figures: {
        'wusun-gunmo': {
          name: 'Eljao-mi (Kunmi / Gunmo)',
          lifespanOrEra: '2nd century BCE (approx.)',
          leadershipPeriod: 'c. 160–100 BCE',
          role: 'Founder of the Wusun state ("Gunmo")',
          summary:
            'Ruler who led the Wusun tribes to the Tian Shan, broke free from Xiongnu vassalage, and built an independent kingdom centered at Chigucheng.',
          biographyNote: [
            'Known in Chinese chronicles by the title "Kunmi" or "Gunmo," he expanded his court’s military forces to over 180,000 warriors.',
            'Established equal diplomatic relations with the Han Empire and pursued an independent policy against the Xiongnu.',
          ],
          achievement:
            'Laid the foundation of the long-lived Wusun kingdom centered on Issyk-Kul.',
          significance:
            'First recorded historical ruler in the Tian Shan to foster international diplomatic relations.',
          relatedEvents: ['Founding of the Wusun State', 'Embassy of Zhang Qian'],
          sourceNote: '"Shiji" and "Hanshu" chronicles',
        },
        'wusun-unguimi': {
          name: 'Wengguimi (Feiwang)',
          lifespanOrEra: 'First half of 1st century BCE',
          leadershipPeriod: 'c. 93–60 BCE',
          role: 'Gunmo of the Wusun state',
          summary:
            'Ruler who, backed by Han Princess Jieyou, strengthened the state’s military power and repelled Xiongnu invasions.',
          biographyNote: [
            'In 71 BCE, Wengguimi led a 50,000-strong Wusun cavalry force to a major victory against the Xiongnu.',
            'Under his reign, the Wusun state reached its highest political prestige in Central Asia.',
          ],
          achievement:
            'Protected the territorial integrity of the Wusun state and security along the Silk Road.',
          significance:
            'Prominent statesman who secured political stability in the Tian Shan during the 1st century BCE.',
          relatedEvents: ['Victory over the 71 BCE Xiongnu campaign'],
          sourceNote: '"Hanshu," Chapter 96',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Traditional Clothing',
          summary:
            'Alongside wool and leather garments, the Wusun used silk textiles brought via the Silk Road as well as gold earrings and bracelets.',
          details: [
            'Gold buttons sewn onto garments, earrings, and beads have been excavated from Kochkor and Karakol kurgans.',
            'Suited to the mountain climate, thick wool caftans, leather belts, and tall boots were worn.',
          ],
          evidenceNote: 'Finds from the Karakol and Zhel-Aryk kurgans.',
          imageCaption: 'Wusun heartland — Issyk-Kul valley',
        },
        housing: {
          title: 'Dwellings and the Chigucheng Court',
          summary:
            'While most people lived in felt yurts, capitals like Chigucheng described by Princess Xijun also featured rammed-earth walled residences.',
          details: [
            'Han Princess Xijun’s poem mentions a "round felt dwelling with sturdy walls" — reflecting the blend of nomadic court and sedentary building.',
            'Outlying settlements built stone-foundation winter camps.',
          ],
          evidenceNote: 'Verses of Princess Xijun preserved in the "Hanshu."',
          imageCaption: 'Lakeshore zone of the Chigucheng capital',
        },
        food: {
          title: 'Food and Daily Fare',
          summary:
            'As noted in Xijun’s song, the Wusun staple diet consisted of meat and dairy (kumis, airan), alongside grain crops grown in certain valleys.',
          details: [
            'Grinding grain with stone querns and cooking in iron cauldrons were widespread.',
            'Round-bottomed ceramic jugs and bowls held dairy products.',
          ],
          evidenceNote: '"Hanshu" account and ceramic finds from Kochkor and Chuy.',
          imageCaption: 'Issyk-Kul high mountain pastures',
        },
        traditions: {
          title: 'Customs and Family Life',
          summary:
            'Sima Qian recorded that the Wusun upheld respect for elders, strict fidelity to trade pledges, and levirate marriage (amengerlik).',
          details: [
            'Marriage customs involved bride-wealth (kalym) paid in dozens or hundreds of horses.',
            'Hospitality and deference to clan elders maintained social order.',
          ],
          evidenceNote: 'Ethnographic data in the "Hanshu."',
          imageCaption: 'Traditional homeland of the Wusun people',
        },
        cultureReligion: {
          title: 'Culture and Beliefs',
          summary:
            'Veneration of Blue Sky (Tengri) and ancestral spirits continued alongside animal and hunting motifs carved on rock faces.',
          details: [
            'Burying wooden bowls and iron knives beside the deceased indicates ancestor veneration.',
            'Plucked string instruments were played (Chinese sources mention a four-stringed pipa associated with the Wusun).',
          ],
          evidenceNote: 'Chinese records and kurgan grave goods.',
          imageCaption: 'Wusun-era petroglyphs along the Issyk-Kul shore',
        },
        economyCrafts: {
          title: 'Economy, Trade, and Crafts',
          summary:
            'Raising thousands of horses anchored the economy, alongside ironworking, hand-built pottery, and barter trade.',
          details: [
            'The "Hanshu" explicitly notes that wealthy Wusun owned 4,000–5,000 horses apiece.',
            'Along the Silk Road, Han silk and mirrors as well as Western glassware entered Wusun lands.',
          ],
          evidenceNote: '"Shiji," "Hanshu," and archaeological discoveries.',
          imageCaption: 'Tian Shan pastures where prized steeds were bred',
        },
        tools: {
          title: 'Tools and Everyday Objects',
          summary:
            'Iron knives, arrowheads, spindle whorls, wooden bowls, and bronze hoops were commonly used in daily life.',
          details: [
            'Compared with the Bronze Age, iron tools had become overwhelmingly predominant.',
            'Iron horse bits took a permanent place in equestrian tack.',
          ],
          evidenceNote: 'Karakol, Chuy, and Naryn Wusun kurgans.',
          imageCaption: 'Landscape of archaeological domestic finds',
        },
        military: {
          title: 'Military Organization (General Overview)',
          summary:
            'A mobile cavalry organization able to muster up to 188,000 warriors operated in "greater" and "lesser" Dulu wings.',
          details: [
            'Chinese chronicles note the Wusun division into left and right military wings (a dual system paralleling later Turkic-Kyrgyz structure).',
            'Core arms included long iron swords, composite bows, spears, and iron armor elements.',
          ],
          evidenceNote: 'Military chapters of the "Hanshu."',
          imageCaption: 'Mountain passes suited for cavalry maneuvers',
        },
      },
      locations: {
        'loc-chigu': {
          name: 'Chigucheng (Red Valley)',
          modernName: 'Southeastern shore of Issyk-Kul (Tüp / Karakol)',
          region: 'Issyk-Kul Region',
          description:
            'Primary capital of the Wusun Gunmo; underwater archaeological surveys investigate this shore zone.',
        },
        'loc-karakol-valleys': {
          name: 'Chelpek and Kochkor Wusun Kurgans',
          modernName: 'Issyk-Kul · Naryn regions',
          region: 'Issyk-Kul · Naryn',
          description:
            'Burial complexes illustrating daily life, weaponry, and goldsmithing of the Wusun period.',
        },
      },
      gallery: {
        'wus-g1': {
          title: 'Issyk-Kul Basin — Heartland of Chigucheng',
          caption: 'Issyk-Kul — heart of the Wusun kingdom',
          explanation:
            'In the 2nd century BCE the Wusun Gunmo built his royal capital on the lakeshore.',
          yearOrPeriod: '2nd c. BCE – 4th c. CE',
        },
        'wus-g2': {
          title: 'Barskoon Mountain Pass',
          caption: 'Silk Road corridor across the Tian Shan',
          explanation:
            'Following Zhang Qian’s embassy, mountain caravan trails connecting Kashgar and Jetysuu grew active.',
          yearOrPeriod: '2nd c. BCE – 5th c. CE',
        },
      },
      facts: [
        'Ancient Chinese texts report that a musical instrument from the Wusun court (a four-stringed pipa) later spread across East Asia.',
        'Wusun horses won fame in the Han Empire under the title "Heavenly Steeds."',
      ],
      sources: [
        {
          title: 'Sima Qian ("Shiji") and Ban Gu ("Hanshu")',
          note: 'Earliest written accounts of the Wusun state, the Chigucheng capital, and population figures.',
        },
        {
          title: 'V. M. Ploskikh, V. P. Mokrynin — "History of Kyrgyzstan"',
          note: 'Underwater archaeology of Issyk-Kul and Wusun kurgans.',
        },
      ],
    },
  },
  'turkic-khaganates': {
    RU: {
      title: 'Тюркские каганаты',
      shortTitle: 'Тюркские каганаты',
      exhibitionSubtitle:
        'От ставки Суяб до Барсбек-кагана, Таласской битвы и эпохи Кыргызского великодержавия',
      periodLabel: 'VI–X века н.э.',
      startYearLabel: '552 г.',
      endYearLabel: 'X в. (~940 г.)',
      chronologyNote:
        'События VI–X веков точно датированы по Орхоно-Енисейским руническим надписям, записям Сюаньцзана, хроникам династии Тан и городищам Чуйской долины.',
      ethnicContinuityNote:
        'В VI–X веках укрепился политико-культурный состав тюркоязычного населения на территории современного Кыргызстана. Кыргызская государственность на Енисее в VII–VIII вв. под руководством Барсбек-кагана расширилась после 840 года в период «Кыргызского великодержавия» до Тянь-Шаня и Таласа, оставив памятники тюрко-кыргызской рунической письменности.',
      summary:
        'Славная тюркская государственность от ставки Суяб в Чуйской долине до Западно-Тюркского, Тюргешского и Карлукского каганатов, Кыргызского каганата во главе с Барсбеком и Кыргызского великодержавия IX–X веков.',
      overview: [
        'После основания Великого Тюркского каганата в 552 году и его раздела в 603 году главной столицей Западно-Тюркского каганата стал Суяб в современной Чуйской долине (городище Ак-Бешим близ Токмока). Впоследствии Тюргешский (704–766) и Карлукский (766–940) каганаты также владели долинами Чуя, Таласа и Иссык-Куля, развивая торговые города Великого Шёлкового пути (Суяб, Невакет, Тараз, Барсхан).',
        'Стержнем этой эпохи стал подъём кыргызской государственности. На рубеже VII–VIII веков правитель Енисейского Кыргызского каганата Барсбек-каган боролся за независимость против Восточно-Тюркского каганата (710–711 гг.). В 840 году кыргызы разгромили Уйгурский каганат, достигли великой державной мощи, которую академик В. В. Бартольд назвал «Кыргызским великодержавием» (IX–X вв.), и оставили в Таласе и на Тянь-Шане памятники кыргызского рунического письма.',
      ],
      politicalSituation:
        'При Тюркских каганатах территория Кыргызстана являлась центральной военно-административной зоной, где бок о бок жили племена «Он ок будун» (западные тюрки), тюргеши, карлуки и согдийские торговые колонии. В IX веке Тянь-Шань вошёл в сферу влияния Кыргызского великодержавия.',
      politiesAndTribes: [
        'Западно-Тюркский каганат («Он ок будун», 603–704) — столица Суяб',
        'Тюргешский (704–766) и Карлукский (766–940) каганаты',
        'Енисейский Кыргызский каганат (эпоха Барсбека) и Кыргызское великодержавие (840–X в.)',
      ],
      culturalTraditionsNote:
        'Орхоно-енисейско-таласский рунический алфавит, каменные изваяния балбалы, согдийско-буддийские храмы (Ак-Бешим) и проникновение ранней исламской культуры после Таласской битвы 751 года.',
      territories: [
        'Чуйская долина (Суяб / Ак-Бешим, Невакет / Красная Речка)',
        'Таласская долина (Атлах, рунические надписи Айыртам-Ой)',
        'Иссык-Куль (Барсхан) и Центральный Тянь-Шань',
        'В эпоху Кыргызского великодержавия: историческое пространство от Енисея до Тянь-Шаня',
      ],
      territoryDescription:
        'Политическое сердце Западно-Тюркского и Тюргешского каганатов располагалось в Чуйской долине, а после 840 года кыргызы расширили своё господство в Центральной Азии от Енисея до Тянь-Шаня.',
      keyHighlights: [
        'Суяб (Ак-Бешим) — столичная ставка Западно-Тюркского каганата',
        'Барсбек-каган — кыргызский каган, прославленный на Алтын-Кёльской рунической стеле',
        'Таласская битва 751 г. и установление Кыргызского великодержавия в 840 г.',
      ],
      events: {
        'turk-suyab-629': {
          dateLabel: 'VI–VII века (629–630 гг.)',
          title: 'Суяб — столица Западно-Тюркского каганата',
          summary:
            'При Тон-Ябгу-кагане столица Западно-Тюркского каганата Суяб переживала расцвет в Чуйской долине, став центром международной торговли и религиозной терпимости.',
          details: [
            'Китайский монах Сюаньцзан описал множество купцов в Суябе, зелёный шёлковый халат кагана и его конную охрану.',
            'В городе наряду с тенгрианством сосуществовали буддийская, несторианско-христианская и зороастрийская общины.',
          ],
          significance:
            'Превратила Чуйскую долину в крупнейший урбанизированный узел Центральной Азии.',
          consequences:
            'Города Суяб, Невакет и Барсхан укрепили согдийско-тюркскую торговую сеть Великого Шёлкового пути и стали готовой основой для последующего Караханидского градостроительства.',
          imageCaption: 'Древнетюркские каменные балбалы в Чуйской долине',
          location: 'Чуйская область · Суяб (Ак-Бешим)',
          relatedFigures: ['Тон-Ябгу-каган', 'Сюаньцзан (путешественник)'],
          sourceNote: 'Сюаньцзан, «Да Тан Сиюй цзи»',
        },
        'turk-barsbek-711': {
          dateLabel: 'Рубеж VII–VIII вв. (710–711 гг.)',
          title: 'Подвиг Барсбек-кагана и битва в лесу Сунга',
          summary:
            'Кыргызский каган Барсбек для защиты суверенитета кыргызов заключил союз с Тюргешским каганатом и империей Тан, выступив против Восточно-Тюркского каганата.',
          details: [
            'Зимой 710–711 гг. тюркский полководец Тоньюкук перешёл Саянские горы и нанёс внезапный удар в лесу Сунга.',
            'Барсбек пал смертью храбрых, и память о нём была увековечена в Алтын-Кёльской рунической надписи.',
          ],
          significance:
            'Наиболее ярко подтверждённый руническими памятниками героический этап кыргызской государственности.',
          consequences:
            'Начатая Барсбеком традиция политической самостоятельности сохранилась и спустя столетие, в IX веке, дала духовную и политическую опору возвышению кыргызов в Центральной Азии.',
          imageCaption: 'Памятник Барсбек-кагану в городе Ош',
          location: 'Ош (памятник) · Енисейский Кыргызский каганат',
          relatedFigures: ['Барсбек-каган'],
          sourceNote: 'Надписи Алтын-Кёль I–II (Е-28, Е-29) и памятник Кюль-Тегину',
        },
        'turk-talas-751': {
          dateLabel: '751 год (июль)',
          title: 'Таласская (Атлахская) битва',
          summary:
            'В Таласской долине близ города Атлах войска Арабского халифата при поддержке карлуков остановили экспансию империи Тан.',
          details: [
            'После этого исторического перелома империя Тан отступила из Центральной Азии, открыв путь к самостоятельному политическому развитию тюркских народов Тянь-Шаня.',
            'После битвы технология производства бумаги распространилась через Среднюю Азию в исламский мир и Европу.',
          ],
          significance:
            'Таласская долина стала поворотной точкой в истории мировых культур.',
          consequences:
            'В Чуе и Таласе утвердилась власть карлуков, а исламская культура и производство бумаги начали мирно проникать в регион.',
          imageCaption: 'Исторический ландшафт Таласской долины',
          location: 'Таласская область · Атлах',
          relatedFigures: ['Зияд ибн Салих', 'Карлукские объединения'],
          sourceNote: 'Ибн ал-Асир, летописи «Тан шу»',
        },
        'turk-great-kyrgyz-840': {
          dateLabel: '840 год — IX–X века',
          title: 'Эпоха Кыргызского великодержавия',
          summary:
            'В 840 году кыргызы разгромили Уйгурский каганат и создали могущественную державу, простиравшуюся от Енисея до Тянь-Шаня и Восточного Туркестана.',
          details: [
            'В эту эпоху в Таласской долине были воздвигнуты кыргызско-тюркские памятники с руническими надписями на камне (Айыртам-Ой и др.).',
            'Академик В. В. Бартольд назвал IX–X века «Кыргызским великодержавием».',
          ],
          significance:
            'Золотой век, ускоривший политико-культурное сплочение кыргызов Енисея и Тянь-Шаня.',
          consequences:
            'Часть кыргызских племён расселилась на Тянь-Шане, дав мощный импульс формированию кыргызского народа в последующие Караханидскую и Моголистанскую эпохи.',
          imageCaption: 'Древнетюркские каменные памятники с надписями в заповеднике Бурана',
          location: 'Енисей — Тянь-Шань — Талас',
          relatedFigures: ['Кыргызский ажо-каган против Яглакар-хана (имя передано в китайских источниках как Ажо)'],
          sourceNote: 'В. В. Бартольд, «Тан шу»',
        },
      },
      figures: {
        'tm-barsbek': {
          name: 'Барсбек-каган',
          lifespanOrEra: 'Конец VII в. — около 711 г.',
          leadershipPeriod: 'Конец VII в. – ~711 г.',
          role: 'Каган Енисейского Кыргызского каганата (Ынанчу Алп Бильге)',
          summary:
            'Великий каган, правивший суверенным Кыргызским каганатом, создавший дипломатическую коалицию против Тюркского каганата и павший в битве при Сунга.',
          biographyNote: [
            'Достиг равноправного статуса с правителем Восточно-Тюркского каганата Капаган-каганом и женился на его племяннице.',
            'На стеле Алтын-Кёль высоко воспеты нравственность, отвага и верное служение Барсбека своему народу.',
          ],
          achievement:
            'Отстаивал независимость Кыргызского государства посредством международной дипломатии и вооружённого сопротивления.',
          significance:
            'Первый кыргызский каган, чьё имя золотыми строками сохранилось в рунических каменных памятниках.',
          relatedEvents: ['Подвиг Барсбек-кагана и битва при Сунга'],
          sourceNote: 'Рунические памятники Алтын-Кёль (Е-28, Е-29) и Кюль-Тегина',
        },
        'tm-ton-jabgu': {
          name: 'Тон-Ябгу-каган',
          lifespanOrEra: '1-я половина VII в. — ~630 г.',
          leadershipPeriod: '618–630 гг.',
          role: 'Каган Западно-Тюркского каганата (ставка Суяб)',
          summary:
            'Каган-реформатор, приведший Западно-Тюркский каганат со столицей в Суябе (Чуйская долина) к вершине его расцвета.',
          biographyNote: [
            'Тон-Ябгу-каган провёл налогово-административную реформу, жалуя местным племенным правителям титулы «эльтебер».',
            'В 629 году принял в Суябе китайского путешественника Сюаньцзана и выдал ему охранную грамоту.',
          ],
          achievement:
            'Превратил Суяб в Чуйской долине в крупнейший дипломатический и торговый центр Евразии.',
          significance:
            'Укрепил столичный статус территории Кыргызстана в Западно-Тюркской империи.',
          relatedEvents: ['Суяб — столица Западно-Тюркского каганата'],
          sourceNote: 'Записки Сюаньцзана и «Суй шу» / «Тан шу»',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Традиционная одежда',
          summary:
            'На каменных изваяниях балбалах чётко видны кафтаны тюркских воинов с левосторонним отворотом воротника, пояс с металлическими накладками (кемер) и заплетённые волосы.',
          details: [
            'Тюркские каганы и знать носили узорчатые шёлковые халаты с Шёлкового пути и золотые пояса.',
            'Женщины носили длинные платья, нарядные воротники и шёлковые платки.',
          ],
          evidenceNote: 'Каменные изваяния балбалы VI–X вв. в Чуе, Кочкоре и Таласе.',
          imageCaption: 'Одежда, пояс-кемер и ритуал держания чаши, запечатлённые на балбалах',
        },
        housing: {
          title: 'Жилище и города',
          summary:
            'Наряду с кочевыми юртами (сложилась полноценная форма 6–8-крылой юрты) выросли обнесённые стенами города, такие как Суяб, Невакет и Барсхан.',
          details: [
            'В городах сформировалась трёхчастная структура: цитадель (ордо), шахристан (жильё ремесленников и купцов) и рабад (пригород).',
            'В Ак-Бешиме (Суябе) найдены дома из жжёного и сырцового кирпича с системой обогрева суфа.',
          ],
          evidenceNote: 'Раскопки Ак-Бешима (Суяба) и Красной Речки.',
          imageCaption: 'Исторические памятники региона Суяб–Баласагун',
        },
        food: {
          title: 'Питание и быт',
          summary:
            'Наряду с мясом, молоком, кумысом и бозо в городских поселениях широко употреблялись пшеничный хлеб, виноград, грецкие орехи и фрукты.',
          details: [
            'В Ак-Бешиме обнаружены каменные винодельческие прессы, хумы для хранения зерна и очаги-тандыры.',
            'На джайлоо традиционным занятием было сбивание кумыса в сабаа и приготовление курута.',
          ],
          evidenceNote: 'Хозяйственные слои городищ Чуйской долины.',
          imageCaption: 'Средневековые керамические хумы и предметы быта (музей Бурана)',
        },
        traditions: {
          title: 'Обычаи и традиция балбалов',
          summary:
            'После гибели воина-героя существовал обычай высекать из камня его изваяние (балбал) с чашей в правой руке и мечом в левой.',
          details: [
            'Установленные рядом в ряд простые камни символизировали поверженных воином врагов.',
            'У кыргызов IX–X вв. в арабских источниках отмечены также обряды сожжения (кремации) или захоронения с конём.',
          ],
          evidenceNote: 'Каменные изваяния Чуя, Кочкора и Иссык-Куля и труд Гардизи.',
          imageCaption: 'Каменные памятники балбалы (музей под открытым небом Бурана)',
        },
        cultureReligion: {
          title: 'Культура, письменность и верования',
          summary:
            'Главной верой было поклонение Кёк-Тенгри; одновременно развивалась руническая письменность, а в городах распространились буддизм, несторианство и с VIII в. — ислам.',
          details: [
            'На керамике, дереве и камнях тюркским руническим алфавитом (38–40 знаков) вырезались стихи и эпитафии.',
            'Камни Айыртам-Ой в Таласе свидетельствуют о грамотности кыргызов.',
          ],
          evidenceNote: 'Таласские рунические надписи и храмы Ак-Бешима.',
          imageCaption: 'Доисламские и тюркские каменные памятники эпохи',
        },
        economyCrafts: {
          title: 'Хозяйство, торговля и ремёсла',
          summary:
            'На высоком уровне находились кочевое скотоводство, орошаемое земледелие, чеканка монет (тюргешские монеты), стеклоделие и обработка железа.',
          details: [
            'Тюргешский каганат выпускал в Чуйской долине собственные бронзовые монеты с согдийскими легендами.',
            'Железные доспехи и стальные мечи енисейских кыргызов высоко ценились у соседних народов.',
          ],
          evidenceNote: 'Тюргешские монеты (Красная Речка / Ак-Бешим) и раскопки НАН КР.',
          imageCaption: 'Предметы быта и ремесла в музее Бурана',
        },
        tools: {
          title: 'Орудия труда и изобретения',
          summary:
            'Использовались железные стремена (тюркское изобретение, совершившее переворот в мировом военном деле), жёсткие деревянные сёдла, железные орудия и обливная керамика.',
          details: [
            'Железные стремена позволяли твёрдо стоять на коне при ударе мечом и стрельбе из лука.',
            'Мельничные жернова и оросительные чигири развивали пригородное земледелие.',
          ],
          evidenceNote: 'Стремена и конское снаряжение из погребений VI–X вв.',
          imageCaption: 'Изделия средневекового кузнечного ремесла Тянь-Шаня',
        },
        military: {
          title: 'Военная организация (общая характеристика)',
          summary:
            'Тюркские и кыргызские войска состояли из дисциплинированных конных дружин в железных доспехах, делившихся на правое и левое крылья.',
          details: [
            'Основное вооружение: изогнутая сабля, длинное копьё, дальнобойный сложный лук, железный щит и шлем.',
            'Военная стратегия отличалась развитой разведкой, стремительными манёврами и искусством дальних походов.',
          ],
          evidenceNote: 'Орхонские надписи, записки Сюаньцзана и арабских географов.',
          imageCaption: 'Памятник Барсбек-кагану — символ тюрко-кыргызского воинского духа',
        },
      },
      locations: {
        'loc-suyab': {
          name: 'Суяб (Ак-Бешим)',
          modernName: 'Близ города Токмок, Чуйская область',
          region: 'Чуйская область',
          description:
            'Столичная ставка Западно-Тюркского и Тюргешского каганатов.',
        },
        'loc-talas-runes': {
          name: 'Памятники таласской рунической письменности',
          modernName: 'Таласская область',
          region: 'Таласская область',
          description:
            'Долина, где обнаружены древнетюркские и кыргызские рунические надписи VIII–X веков.',
        },
      },
      gallery: {
        'trk-g1': {
          title: 'Древнетюркские балбалы',
          caption: 'Древнетюркские балбалы — каменные изваяния воинов VI–X вв.',
          explanation:
            'Каменные скульптуры тюркской эпохи, собранные в Чуйской и Кочкорской долинах и установленные в заповеднике Бурана.',
          yearOrPeriod: 'VI–X вв.',
        },
        'trk-g2': {
          title: 'Памятник Барсбек-кагану (Ош)',
          caption: 'Монумент Барсбек-кагану',
          explanation:
            'Современный памятник в честь Барсбек-кагана, правившего Кыргызским каганатом на рубеже VII–VIII веков.',
          yearOrPeriod: 'Современный памятник',
        },
        'trk-g3': {
          title: 'Экспонаты музея Бурана',
          caption: 'Керамические сосуды, найденные на территории Суяба–Баласагуна',
          explanation:
            'Археологические предметы, отражающие средневековую городскую культуру Чуйской долины.',
          yearOrPeriod: 'VI–XII вв.',
        },
      },
      facts: [
        'После Таласской битвы 751 года технология изготовления бумаги распространилась через Самарканд по всему миру.',
        'Древние рунические надписи в Таласе были открыты в 1896 году В. А. Каллауром.',
        'Крупные статуи Будды VIII века, найденные в Ак-Бешиме (Суябе), подтверждают многокультурную городскую жизнь региона.',
      ],
      sources: [
        {
          title: 'В. В. Бартольд — «Киргизы. Исторический очерк»',
          note: 'Концепция «Кыргызского великодержавия» IX–X вв. и средневековые письменные источники.',
        },
        {
          title: 'С. Г. Кляшторный, Т. И. Султанов — «Государства и народы Евразийских степей»',
          note: 'Исследования о Барсбек-кагане, Западно-Тюркском и Тюргешском каганатах.',
        },
        {
          title: 'В. Д. Горячева — «Городская культура тюркских каганатов на Тянь-Шане»',
          note: 'Результаты раскопок городищ Суяб (Ак-Бешим) и Невакет.',
        },
      ],
    },
    EN: {
      title: 'Turkic Khaganates',
      shortTitle: 'Turkic Khaganates',
      exhibitionSubtitle:
        'From the Suyab court to Barsbek Khagan, the Battle of Talas, and the Great Kyrgyz Khaganate',
      periodLabel: '6th–10th centuries CE',
      startYearLabel: '552 CE',
      endYearLabel: '10th c. (~940 CE)',
      chronologyNote:
        'The 6th–10th centuries are firmly dated through Orkhon-Yenisei runic inscriptions, Xuanzang’s travelogue, Tang dynastic annals, and Chuy Valley archaeological sites.',
      ethnicContinuityNote:
        'Between the 6th and 10th centuries, the political and cultural presence of Turkic-speaking populations solidified across modern Kyrgyzstan. Kyrgyz statehood on the Yenisei under Barsbek Khagan (7th–8th centuries) expanded to the Tian Shan and Talas during the post-840 "Great Kyrgyz Power" era, leaving monuments of Turkic-Kyrgyz runic literacy.',
      summary:
        'Illustrious Turkic statehood spanning the Suyab capital in Chuy, the Western Turkic, Turgesh, and Karluk Khaganates, the Kyrgyz Khaganate led by Barsbek, and the 9th–10th century Great Kyrgyz Khaganate.',
      overview: [
        'After the founding of the First Turkic Khaganate in 552 and its split in 603, Suyab in today’s Chuy Valley (the Ak-Beshim site near Tokmok) became the chief capital of the Western Turkic Khaganate. Subsequently, the Turgesh (704–766) and Karluk (766–940) Khaganates also centered on Chuy, Talas, and Issyk-Kul, fostering Silk Road trading cities (Suyab, Nevaket, Taraz, Barskhan).',
        'At the heart of this era stood the rise of Kyrgyz statehood. Around the turn of the 7th–8th centuries, Barsbek Khagan of the Yenisei Kyrgyz Khaganate fought for sovereignty against the Second Eastern Turkic Khaganate (710–711). In 840, the Kyrgyz defeated the Uyghur Khaganate, establishing the imperial hegemony scholar V. V. Bartold termed the "Great Kyrgyz Power" (9th–10th centuries) and leaving Kyrgyz runic inscriptions in Talas and the Tian Shan.',
      ],
      politicalSituation:
        'Under the Turkic Khaganates, the territory of Kyrgyzstan served as the central military-administrative zone where "On Ok Budun" (Western Turkic), Turgesh, and Karluk tribes lived alongside Sogdian merchant colonies. In the 9th century, the Tian Shan entered the sphere of the Great Kyrgyz Khaganate.',
      politiesAndTribes: [
        'Western Turkic Khaganate ("On Ok Budun," 603–704) — capital at Suyab',
        'Turgesh (704–766) and Karluk (766–940) Khaganates',
        'Yenisei Kyrgyz Khaganate (Barsbek era) and Great Kyrgyz Khaganate (840–10th c.)',
      ],
      culturalTraditionsNote:
        'Orkhon-Yenisei-Talas runic script, stone balbal statues, Sogdian-Buddhist temples (Ak-Beshim), and the entry of early Islamic culture after the 751 Battle of Talas.',
      territories: [
        'Chuy Valley (Suyab / Ak-Beshim, Nevaket / Krasnaya Rechka)',
        'Talas Valley (Atlakh, Aiyrtam-Oi runic inscriptions)',
        'Issyk-Kul (Barskhan) and Central Tian Shan',
        'During the Great Kyrgyz Khaganate: historical expanse from the Yenisei to the Tian Shan',
      ],
      territoryDescription:
        'The political core of the Western Turkic and Turgesh Khaganates stood in the Chuy Valley, while after 840 the Kyrgyz extended hegemony from the Yenisei across Central Asia to the Tian Shan.',
      keyHighlights: [
        'Suyab (Ak-Beshim) — imperial capital of the Western Turkic Khaganate',
        'Barsbek Khagan — Kyrgyz ruler commemorated on the Altyn-Köl runic stelae',
        '751 Battle of Talas and establishment of the 840 Great Kyrgyz Khaganate',
      ],
      events: {
        'turk-suyab-629': {
          dateLabel: '6th–7th centuries (629–630)',
          title: 'Suyab — Capital of the Western Turkic Khaganate',
          summary:
            'Under Ton Yabghu Khagan, the Western Turkic capital Suyab flourished in the Chuy Valley as an international hub of trade and religious tolerance.',
          details: [
            'Chinese monk Xuanzang described Suyab’s bustling merchants, the Khagan’s green silk robe, and his mounted guards.',
            'Tengrism coexisted in the city alongside Buddhist, Nestorian Christian, and Zoroastrian communities.',
          ],
          significance:
            'Made the Chuy Valley the foremost urbanized crossroads of Central Asia.',
          consequences:
            'Suyab, Nevaket, and Barskhan strengthened the Sogdian-Turkic Silk Road network, forming a ready foundation for Karakhanid urbanism.',
          imageCaption: 'Ancient Turkic stone balbals in the Chuy Valley',
          location: 'Chuy Region · Suyab (Ak-Beshim)',
          relatedFigures: ['Ton Yabghu Khagan', 'Xuanzang (traveler)'],
          sourceNote: 'Xuanzang, "Great Tang Records on the Western Regions"',
        },
        'turk-barsbek-711': {
          dateLabel: 'Turn of the 7th–8th centuries (710–711)',
          title: 'Valor of Barsbek Khagan and the Battle of the Songa Forest',
          summary:
            'To defend Kyrgyz sovereignty, Kyrgyz ruler Barsbek Khagan forged an alliance with the Turgesh Khaganate and Tang Empire against the Eastern Turkic Khaganate.',
          details: [
            'In the winter of 710–711, Turkic commander Tonyukuk crossed the Sayan Mountains and launched a surprise strike in the Songa forest.',
            'Barsbek fell heroically, his memory immortalized in the Altyn-Köl runic epitaph.',
          ],
          significance:
            'The most vividly attested heroic chapter of Kyrgyz statehood in runic inscriptions.',
          consequences:
            'The tradition of political independence championed by Barsbek endured, inspiring the Kyrgyz rise to Central Asian dominance a century later in the 9th century.',
          imageCaption: 'Monument to Barsbek Khagan in Osh City',
          location: 'Osh (monument) · Yenisei Kyrgyz Khaganate',
          relatedFigures: ['Barsbek Khagan'],
          sourceNote: 'Altyn-Köl I–II (E-28, E-29) and Kül Tigin inscriptions',
        },
        'turk-talas-751': {
          dateLabel: 'July 751',
          title: 'Battle of Talas (Atlakh)',
          summary:
            'Near the city of Atlakh in the Talas Valley, Abbasid Caliphate forces backed by Karluk allies halted Tang imperial expansion.',
          details: [
            'Following this turning point, Tang China withdrew from Central Asia, opening the way for autonomous political development of the Tian Shan Turkic peoples.',
            'After the battle, papermaking technology spread via Central Asia across the Islamic world and into Europe.',
          ],
          significance:
            'Placed the Talas Valley at a decisive crossroads of world civilizations.',
          consequences:
            'Karluk rule took hold in Chuy and Talas, while Islamic culture and papermaking began peaceful diffusion across the region.',
          imageCaption: 'Historical landscape of the Talas Valley',
          location: 'Talas Region · Atlakh',
          relatedFigures: ['Ziyad ibn Salih', 'Karluk confederations'],
          sourceNote: 'Ibn al-Athir, "Tangshu" chronicles',
        },
        'turk-great-kyrgyz-840': {
          dateLabel: '840 – 9th–10th centuries',
          title: 'Era of the Great Kyrgyz Khaganate',
          summary:
            'In 840, the Kyrgyz overthrew the Uyghur Khaganate and established a vast empire stretching from the Yenisei to the Tian Shan and Eastern Turkestan.',
          details: [
            'During this era, Kyrgyz-Turkic stone runic monuments (Aiyrtam-Oi, etc.) were erected in the Talas Valley.',
            'Academician V. V. Bartold termed the 9th–10th centuries the "Great Kyrgyz Power."',
          ],
          significance:
            'Golden age that accelerated the political and cultural integration of the Yenisei and Tian Shan Kyrgyz.',
          consequences:
            'Kyrgyz tribes spread into the Tian Shan, providing a major impetus to the consolidation of the Kyrgyz people in the subsequent Karakhanid and Moghulistan eras.',
          imageCaption: 'Ancient Turkic inscribed stones at the Burana reserve',
          location: 'Yenisei – Tian Shan – Talas',
          relatedFigures: ['Kyrgyz Ajo-Khagan opposing Yaoluoge (recorded as Ajo in Chinese sources)'],
          sourceNote: 'V. V. Bartold, "Tangshu"',
        },
      },
      figures: {
        'tm-barsbek': {
          name: 'Barsbek Khagan',
          lifespanOrEra: 'Late 7th century – c. 711',
          leadershipPeriod: 'Late 7th c. – c. 711',
          role: 'Khagan of the Yenisei Kyrgyz Khaganate (Ynançu Alp Bilge)',
          summary:
            'Great Khagan who ruled the sovereign Kyrgyz state, organized a diplomatic coalition against the Turkic Khaganate, and fell at the Battle of Songa.',
          biographyNote: [
            'Attained equal sovereign status with Eastern Turkic ruler Qapaghan Khagan and wed his niece.',
            'The Altyn-Köl inscription praises Barsbek’s moral virtue, bravery, and devoted service to his people.',
          ],
          achievement:
            'Defended the independence of the Kyrgyz state through international diplomacy and armed resistance.',
          significance:
            'First Kyrgyz Khagan whose name survives inscribed in runic stone monuments.',
          relatedEvents: ['Valor of Barsbek Khagan and the Battle of Songa'],
          sourceNote: 'Altyn-Köl (E-28, E-29) and Kül Tigin runic monuments',
        },
        'tm-ton-jabgu': {
          name: 'Ton Yabghu Khagan',
          lifespanOrEra: 'First half of 7th century – c. 630',
          leadershipPeriod: '618–630',
          role: 'Khagan of the Western Turkic Khaganate (Suyab court)',
          summary:
            'Reforming Khagan who brought the Western Turkic Khaganate, centered at Suyab in the Chuy Valley, to the zenith of its power.',
          biographyNote: [
            'Carried out tax and administrative reforms, granting local subject rulers the title "elteber."',
            'In 629 hosted Chinese pilgrim Xuanzang in Suyab and issued him safe-conduct letters.',
          ],
          achievement:
            'Turned Suyab in the Chuy Valley into a premier diplomatic and commercial capital of Eurasia.',
          significance:
            'Cemented Kyrgyzstan’s central imperial status within the Western Turkic Empire.',
          relatedEvents: ['Suyab — Capital of the Western Turkic Khaganate'],
          sourceNote: 'Xuanzang’s records and "Suishu" / "Tangshu"',
        },
      },
      dailyLife: {
        clothing: {
          title: 'Traditional Clothing',
          summary:
            'Stone balbal statues clearly show Turkic warriors wearing left-lapel collared caftans, plaque-studded belts (kemer), and braided hair.',
          details: [
            'Khagans and nobles wore patterned Silk Road brocade caftans and gold belts.',
            'Women wore long gowns, embroidered collars, and silk kerchiefs.',
          ],
          evidenceNote: '6th–10th century stone balbals across Chuy, Kochkor, and Talas.',
          imageCaption: 'Attire, plaque belt, and cup-holding ritual carved on stone balbals',
        },
        housing: {
          title: 'Dwellings and Walled Cities',
          summary:
            'Alongside nomadic yurts (the classic six-to-eight-panel lattice yurt matured here), walled cities such as Suyab, Nevaket, and Barskhan grew rapidly.',
          details: [
            'Cities featured a tripartite layout: citadel (ordo), shahristan (artisans and merchants), and rabad (suburbs).',
            'Baked- and mud-brick houses with heated sufa flues have been excavated at Ak-Beshim (Suyab).',
          ],
          evidenceNote: 'Excavations at Ak-Beshim (Suyab) and Krasnaya Rechka.',
          imageCaption: 'Historical monuments of the Suyab–Balasagun region',
        },
        food: {
          title: 'Food and Daily Fare',
          summary:
            'Alongside meat, milk, kumis, and bozo, urban settlements widely consumed wheat bread, grapes, walnuts, and orchard fruit.',
          details: [
            'Stone wine presses, grain storage khums, and tandoor ovens have been uncovered at Ak-Beshim.',
            'Churning kumis in leather sabaa bags and drying kurut were everyday jailoo staples.',
          ],
          evidenceNote: 'Economic strata of Chuy Valley medieval town sites.',
          imageCaption: 'Medieval ceramic khums and household vessels (Burana Museum)',
        },
        traditions: {
          title: 'Customs and the Balbal Tradition',
          summary:
            'Upon a hero warrior’s death, a stone statue (balbal) depicting him holding a cup in the right hand and a sword in the left was erected.',
          details: [
            'Rowed plain stones placed beside the statue symbolized enemies defeated by the warrior.',
            'Arab sources also note cremation and horse-companion burials among the 9th–10th century Kyrgyz.',
          ],
          evidenceNote: 'Stone statues in Chuy, Kochkor, Issyk-Kul, and Gardizi’s account.',
          imageCaption: 'Stone balbal monuments (Burana open-air museum)',
        },
        cultureReligion: {
          title: 'Culture, Script, and Faiths',
          summary:
            'Reverence for Blue Sky (Kök Tengri) predominated alongside runic literacy, while Buddhism, Nestorian Christianity, and from the 8th century Islam spread through the cities.',
          details: [
            'Verses and epitaphs were incised on pottery, wood, and stone using the 38–40-letter Turkic runic alphabet.',
            'The Aiyrtam-Oi stones in Talas attest to Kyrgyz literacy.',
          ],
          evidenceNote: 'Talas runic inscriptions and Ak-Beshim temples.',
          imageCaption: 'Pre-Islamic and Turkic-era stone monuments',
        },
        economyCrafts: {
          title: 'Economy, Trade, and Crafts',
          summary:
            'Nomadic stockbreeding, irrigated farming, coin minting (Turgesh coins), glassblowing, and iron metallurgy reached high sophistication.',
          details: [
            'The Turgesh Khaganate minted its own bronze coins with Sogdian legends in the Chuy Valley.',
            'Iron armor and steel swords of the Yenisei Kyrgyz were prized among neighboring peoples.',
          ],
          evidenceNote: 'Turgesh coins (Krasnaya Rechka / Ak-Beshim) and NAS KR excavations.',
          imageCaption: 'Everyday and artisanal objects preserved in the Burana Museum',
        },
        tools: {
          title: 'Tools and Innovations',
          summary:
            'Iron stirrups (a Turkic innovation that revolutionized world cavalry warfare), rigid wooden saddles, iron implements, and fired pottery were standard.',
          details: [
            'Iron stirrups allowed riders to stand firmly in the saddle to wield swords and loose arrows.',
            'Millstones and water-lifting chigir wheels boosted suburban agriculture.',
          ],
          evidenceNote: 'Stirrups and horse gear from 6th–10th century graves.',
          imageCaption: 'Artifacts of medieval Tian Shan smithing',
        },
        military: {
          title: 'Military Organization (General Overview)',
          summary:
            'Turkic and Kyrgyz armies comprised armored, disciplined cavalry squadrons organized into left and right wings.',
          details: [
            'Primary weapons: curved sabers, long lances, long-range composite bows, iron shields, and helmets.',
            'Military strategy excelled in reconnaissance, rapid maneuver, and long-distance campaigns.',
          ],
          evidenceNote: 'Orkhon inscriptions, Xuanzang, and Arab geographers.',
          imageCaption: 'Monument to Barsbek Khagan — emblem of Turkic-Kyrgyz martial spirit',
        },
      },
      locations: {
        'loc-suyab': {
          name: 'Suyab (Ak-Beshim)',
          modernName: 'Near Tokmok City, Chuy Region',
          region: 'Chuy Region',
          description:
            'Central royal capital of the Western Turkic and Turgesh Khaganates.',
        },
        'loc-talas-runes': {
          name: 'Talas Runic Inscription Monuments',
          modernName: 'Talas Region',
          region: 'Talas Region',
          description:
            'Valley yielding 8th–10th century ancient Turkic-Kyrgyz runic stone inscriptions.',
        },
      },
      gallery: {
        'trk-g1': {
          title: 'Ancient Turkic Balbals',
          caption: 'Ancient Turkic balbals — 6th–10th century stone warrior statues',
          explanation:
            'Turkic-era stone sculptures gathered from the Chuy and Kochkor valleys and preserved at the Burana reserve.',
          yearOrPeriod: '6th–10th c. CE',
        },
        'trk-g2': {
          title: 'Monument to Barsbek Khagan (Osh)',
          caption: 'Barsbek Khagan monument',
          explanation:
            'Modern monument dedicated to Barsbek Khagan, who ruled the Kyrgyz Khaganate at the turn of the 7th–8th centuries.',
          yearOrPeriod: 'Modern monument',
        },
        'trk-g3': {
          title: 'Burana Museum Exhibits',
          caption: 'Ceramic vessels excavated from the Suyab–Balasagun area',
          explanation:
            'Archaeological artifacts illustrating medieval urban culture in the Chuy Valley.',
          yearOrPeriod: '6th–12th c. CE',
        },
      },
      facts: [
        'Following the 751 Battle of Talas, papermaking spread worldwide via Samarkand.',
        'The ancient runic inscriptions in Talas were discovered in 1896 by V. A. Kallaur.',
        'Large 8th-century Buddha statues unearthed at Ak-Beshim (Suyab) testify to the city’s multicultural urban life.',
      ],
      sources: [
        {
          title: 'V. V. Bartold — "The Kyrgyz: A Historical Essay"',
          note: 'The 9th–10th century "Great Kyrgyz Power" concept and medieval sources.',
        },
        {
          title: 'S. G. Klyashtorny, T. I. Sultanov — "States and Peoples of the Eurasian Steppes"',
          note: 'Studies on Barsbek Khagan and the Western Turkic and Turgesh Khaganates.',
        },
        {
          title: 'V. D. Goryacheva — "Urban Culture of the Turkic Khaganates in the Tian Shan"',
          note: 'Excavation findings from Suyab (Ak-Beshim) and Nevaket.',
        },
      ],
    },
  },
};
