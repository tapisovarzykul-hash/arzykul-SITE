import type { Language } from './homepageData';

export interface HistoryChallengeQuestion {
  id: string;
  eraLabel: Record<Language, string>;
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correctIndex: number;
  explanation: Record<Language, string>;
  learnMoreHash: string;
  learnMoreLabel: Record<Language, string>;
}

export const HISTORY_CHALLENGE_QUESTIONS: HistoryChallengeQuestion[] = [
  {
    id: 'q-burana',
    eraLabel: {
      KG: 'Караханид доору · X–XI кк.',
      RU: 'Эпоха Караханидов · X–XI вв.',
      EN: 'Karakhanid Era · 10th–11th c.',
    },
    question: {
      KG: 'Бурана мунарасы орто кылымдагы кайсы атактуу шаардын ордунда жайгашкан?',
      RU: 'На месте какого знаменитого средневекового города расположена башня Бурана?',
      EN: 'Which famous medieval Silk Road capital stood around Burana Tower?',
    },
    options: {
      KG: ['Баласагын', 'Суяб', 'Кашгар', 'Самарканд'],
      RU: ['Баласагун', 'Суяб', 'Кашгар', 'Самарканд'],
      EN: ['Balasagun', 'Suyab', 'Kashgar', 'Samarkand'],
    },
    correctIndex: 0,
    explanation: {
      KG: 'Бурана мунарасы Чүй өрөөнүндөгү байыркы Баласагын шаарынын борбордук мунарасы болгон (X–XI кылымдар).',
      RU: 'Башня Бурана была главным минаретом древнего города Баласагун — одной из столиц Караханидов в Чуйской долине.',
      EN: 'Burana Tower stood in Balasagun, a major Karakhanid capital along the Silk Road in the Chuy Valley.',
    },
    learnMoreHash: '#/places/burana',
    learnMoreLabel: {
      KG: 'Бурана мунарасын көрүү',
      RU: 'Открыть башню Бурана',
      EN: 'Explore Burana Tower',
    },
  },
  {
    id: 'q-balasaguni',
    eraLabel: {
      KG: 'Адабият жана илим · 1069-ж.',
      RU: 'Литература и мысль · 1069 г.',
      EN: 'Literature & Philosophy · 1069',
    },
    question: {
      KG: 'Улуу ойчул Жусуп Баласагын 1069-жылы кайсы белгилүү эмгегин жазган?',
      RU: 'Какой знаменитый труд написал великий мыслитель Юсуф Баласагуни в 1069 году?',
      EN: 'Which landmark literary work did Yusuf Balasaguni complete in 1069?',
    },
    options: {
      KG: ['Кутадгу билиг (Куттуу билим)', 'Дивани лугат ат-түрк', 'Манас эпосу', 'Жамийла'],
      RU: ['Кутадгу билиг (Благодатное знание)', 'Дивани лугат ат-тюрк', 'Эпос Манас', 'Джамиля'],
      EN: ['Kutadgu Bilig (Wisdom of Royal Glory)', 'Diwan Lughat al-Turk', 'Epic of Manas', 'Jamilya'],
    },
    correctIndex: 0,
    explanation: {
      KG: 'Жусуп Баласагын 1069–1070-жылдары түрк тилиндеги алгачкы философиялык-дидактикалык поэма — «Кутадгу билиг» эмгегин жазган.',
      RU: 'В 1069–1070 гг. Юсуф Баласагуни завершил «Кутадгу билиг» — первый крупный философско-политический памятник тюркской литературы.',
      EN: 'Written in 1069–1070, Kutadgu Bilig ("Wisdom of Royal Glory") is the foundational work of Karakhanid Turkic literature.',
    },
    learnMoreHash: '#/writers/yusuf-balasaguni',
    learnMoreLabel: {
      KG: 'Жусуп Баласагын өмүр баяны',
      RU: 'Профиль Юсуфа Баласагуни',
      EN: 'View Yusuf Balasaguni',
    },
  },
  {
    id: 'q-barsbek',
    eraLabel: {
      KG: 'Эне-Сай Кыргыз каганаты · VII–VIII кк.',
      RU: 'Енисейский Кыргызский каганат · VII–VIII вв.',
      EN: 'Yenisei Kyrgyz Khaganate · 7th–8th c.',
    },
    question: {
      KG: 'VIII кылымдын башында Эне-Сай Кыргыз каганатын башкарган улуу каган ким болгон?',
      RU: 'Кто был великим правителем Енисейского Кыргызского каганата в начале VIII века?',
      EN: 'Who ruled the Yenisei Kyrgyz Khaganate at the turn of the 8th century?',
    },
    options: {
      KG: ['Барсбек каган', 'Ормон хан', 'Тайлак баатыр', 'Алымбек датка'],
      RU: ['Барсбек каган', 'Ормон хан', 'Тайлак батыр', 'Алымбек датка'],
      EN: ['Barsbek Kagan', 'Ormon Khan', 'Tailak Baatyr', 'Alymbek Datka'],
    },
    correctIndex: 0,
    explanation: {
      KG: 'Барсбек каган (693–711-жж.) Кыргыз каганатынын көз карандысыздыгын коргоп, Орхон-Эне-Сай жазмаларында даңазаланган.',
      RU: 'Барсбек каган отстаивал независимость Кыргызского каганата; его подвиги запечатлены в орхоно-енисейских рунических памятниках.',
      EN: 'Barsbek Kagan defended Kyrgyz sovereignty in the early 8th century and is commemorated in Orkhon-Yenisei runic inscriptions.',
    },
    learnMoreHash: '#/figures/barsbek-kagan',
    learnMoreLabel: {
      KG: 'Барсбек каган жөнүндө',
      RU: 'Подробнее о Барсбеке',
      EN: 'Read about Barsbek Kagan',
    },
  },
  {
    id: 'q-tash-rabat',
    eraLabel: {
      KG: 'Улуу Жибек Жолу · XV к.',
      RU: 'Великий Шёлковый путь · XV в.',
      EN: 'Silk Road · 15th Century',
    },
    question: {
      KG: 'Нарын облусундагы 3000 метрден бийик тоодо жайгашкан таш кербен сарай кайсы?',
      RU: 'Какой каменный караван-сарай XV века расположен в горах Нарынской области на высоте более 3000 метров?',
      EN: 'Which 15th-century stone caravanserai stands above 3,000 m in Naryn Region?',
    },
    options: {
      KG: ['Таш-Рабат', 'Өзгөн комплекси', 'Манас Ордо', 'Шах-Фазил'],
      RU: ['Таш-Рабат', 'Узгенский комплекс', 'Манас Ордо', 'Шах-Фазил'],
      EN: ['Tash Rabat', 'Uzgen Complex', 'Manas Ordo', 'Shah-Fazil'],
    },
    correctIndex: 0,
    explanation: {
      KG: 'Таш-Рабат XV кылымда курулуп, Улуу Жибек Жолундагы соода кербендери үчүн коопсуз жай катары кызмат кылган.',
      RU: 'Таш-Рабат был возведён в XV веке на одном из высокогорных маршрутов Великого Шёлкового пути через Тянь-Шань.',
      EN: 'Built in the 15th century, Tash Rabat sheltered Silk Road caravans crossing the high Tian Shan passes.',
    },
    learnMoreHash: '#/places/tash-rabat',
    learnMoreLabel: {
      KG: 'Таш-Рабатка саякат',
      RU: 'Открыть Таш-Рабат',
      EN: 'Explore Tash Rabat',
    },
  },
  {
    id: 'q-kurmanjan',
    eraLabel: {
      KG: 'XIX кылым · Кокон жана Алай доору',
      RU: 'XIX век · Эпоха Коканда и Алая',
      EN: '19th Century · Alay Era',
    },
    question: {
      KG: 'Тарыхта «Алай ханышасы» деген ардактуу наамга ээ болгон көрүнүктүү мамлекеттик ишмер ким?',
      RU: 'Кто из выдающихся политических деятелей XIX века вошёл в историю как «Алайская царица»?',
      EN: 'Which 19th-century Kyrgyz diplomat and stateswoman is honored as the "Queen of Alay"?',
    },
    options: {
      KG: ['Курманжан Датка', 'Жаңыл Мырза', 'Уркуя Салиева', 'Бүбүсара Бейшеналиева'],
      RU: ['Курманжан Датка', 'Жаныл Мырза', 'Уркуя Салиева', 'Бубусара Бейшеналиева'],
      EN: ['Kurmanjan Datka', 'Janyl Myrza', 'Urkuya Salieva', 'Bubusara Beishenalieva'],
    },
    correctIndex: 0,
    explanation: {
      KG: 'Курманжан Датка (1811–1907) — Алай кыргыздарынын башчысы, элинин биримдиги жана тынчтыгы үчүн акылман саясат жүргүзгөн инсан.',
      RU: 'Курманжан Датка (1811–1907) — правительница Алая, символ мудрой дипломатии и единства кыргызского народа.',
      EN: 'Kurmanjan Datka (1811–1907) led the Alay Kyrgyz with diplomacy and courage during a pivotal era of Central Asian history.',
    },
    learnMoreHash: '#/figures/kurmanjan-datka',
    learnMoreLabel: {
      KG: 'Курманжан Датка жөнүндө',
      RU: 'Профиль Курманжан Датки',
      EN: 'View Kurmanjan Datka',
    },
  },
  {
    id: 'q-sulayman',
    eraLabel: {
      KG: 'ЮНЕСКО Дүйнөлүк мурасы · Ош',
      RU: 'Всемирное наследие ЮНЕСКО · Ош',
      EN: 'UNESCO Heritage · Osh',
    },
    question: {
      KG: '2009-жылы Кыргызстандан алгачкы болуп ЮНЕСКОнун Бүткүл дүйнөлүк мурастар тизмесине кирген ыйык тоо кайсы?',
      RU: 'Какая священная гора в городе Ош первой в Кыргызстане вошла в список Всемирного наследия ЮНЕСКО в 2009 году?',
      EN: 'Which sacred mountain in Osh became Kyrgyzstan’s first UNESCO World Heritage Site in 2009?',
    },
    options: {
      KG: ['Сулайман-Тоо', 'Хан-Теңири', 'Саймалуу-Таш', 'Жети-Өгүз'],
      RU: ['Сулайман-Тоо', 'Хан-Тенгри', 'Саймалуу-Таш', 'Джети-Огуз'],
      EN: ['Sulayman-Too', 'Khan Tengri', 'Saimaluu-Tash', 'Jeti-Oguz'],
    },
    correctIndex: 0,
    explanation: {
      KG: 'Ош шаарынын ортосундагы беш чокулуу Сулайман-Тоо 2009-жылы ЮНЕСКО тизмесине ыйык тоо катары кирген.',
      RU: 'Пятиглавая гора Сулайман-Тоо в Оше на протяжении тысячелетий служила маяком на Шёлковом пути и включена в список ЮНЕСКО в 2009 году.',
      EN: 'Sulayman-Too rises above the ancient city of Osh and was inscribed on the UNESCO World Heritage List in 2009.',
    },
    learnMoreHash: '#/places/sulayman-too',
    learnMoreLabel: {
      KG: 'Сулайман-Тоону көрүү',
      RU: 'Открыть Сулайман-Тоо',
      EN: 'Explore Sulayman-Too',
    },
  },
  {
    id: 'q-independence',
    eraLabel: {
      KG: 'Эгемен Кыргызстан · 1991-ж.',
      RU: 'Независимый Кыргызстан · 1991 г.',
      EN: 'Independent Kyrgyzstan · 1991',
    },
    question: {
      KG: 'Кыргыз Республикасы мамлекеттик көз карандысыздыгын кайсы күнү жарыялаган?',
      RU: 'В какой день была провозглашена государственная независимость Кыргызской Республики?',
      EN: 'On which historic date did the Kyrgyz Republic declare its independence?',
    },
    options: {
      KG: ['1991-жыл, 31-август', '1992-жыл, 3-март', '1993-жыл, 5-май', '1990-жыл, 15-декабрь'],
      RU: ['31 августа 1991 года', '3 марта 1992 года', '5 мая 1993 года', '15 декабря 1990 года'],
      EN: ['August 31, 1991', 'March 3, 1992', 'May 5, 1993', 'December 15, 1990'],
    },
    correctIndex: 0,
    explanation: {
      KG: '1991-жылдын 31-августунда Жогорку Кеңеш «Кыргыз Республикасынын мамлекеттик көз карандысыздыгы жөнүндө декларацияны» кабыл алган.',
      RU: '31 августа 1991 года была принята Декларация о государственной независимости Кыргызской Республики.',
      EN: 'On August 31, 1991, the Supreme Council adopted the Declaration of State Independence of the Kyrgyz Republic.',
    },
    learnMoreHash: '#/time-machine/independence',
    learnMoreLabel: {
      KG: 'Эгемендик доорун ачуу',
      RU: 'Открыть эпоху Независимости',
      EN: 'Open Independence Era',
    },
  },
];
