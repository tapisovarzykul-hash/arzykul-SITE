export interface PlaceGalleryItem {
  id: string;
  image: string;
  caption: string;
  imageClassName?: string;
}

export interface TourScene {
  id: string;
  title: string;
  description: string;
  previewImage: string;
  panoramaImage?: string;
  initialYaw?: number;
  initialPitch?: number;
  initialHfov?: number;
}

export interface PlaceTour360 {
  /** True only when a genuine 2:1 equirectangular 360° panorama asset is configured */
  available: boolean;
  /** Authentic 2:1 equirectangular 360° photograph path or verified CORS URL */
  panoramaImage?: string;
  previewImage: string;
  previewImageClassName?: string;
  title: string;
  statusNote: string;
  /** Optional multi-scene connected viewpoints (Street View style) */
  scenes?: TourScene[];
  initialYaw?: number;
  initialPitch?: number;
  initialHfov?: number;
  /** Optional photographer / archival source attribution for the equirectangular image */
  panoramaCredit?: string;
  /** Optional Google Maps Street View coordinates */
  googleLat?: number;
  googleLng?: number;
  hasStreetView?: boolean;
}

export const TOUR_360_UPCOMING_MESSAGE = {
  KG: '360° панорама жакында кошулат',
  RU: '360° панорама скоро будет добавлена',
  EN: '360° Panorama Coming Soon',
} as const;

export function isAuthentic360Ready(tour360?: PlaceTour360 | null): boolean {
  return Boolean(tour360?.available && tour360?.panoramaImage?.trim());
}

export interface HistoricalPlaceDetail {
  slug: string;
  name: string;
  region: string;
  location: string;
  period: string;
  dimensionsOrElevation: string;
  unescoInfo?: string;
  shortDescription: string;
  heroImage: string;
  heroImageClassName?: string;
  background: string[];
  significance: string[];
  facts: string[];
  gallery: PlaceGalleryItem[];
  coordinates: {
    lat: number;
    lng: number;
    latLabel: string;
    lngLabel: string;
    /** Normalized SVG position on Kyrgyzstan map (0..1000 x 0..520) */
    mapX: number;
    mapY: number;
    nearestCity: string;
    distanceNote: string;
  };
  tour360: PlaceTour360;
}

export const PLACE_IMAGES = {
  buranaHero: '/photos/places/burana_tower_angle.jpg',
  buranaMountains: '/photos/places/burana_tower_mountains.jpg',
  buranaBalbals: '/photos/places/burana_balbals.jpg',
  buranaMuseum: '/photos/places/burana_museum.jpg',
  buranaPetroglyph: '/photos/places/burana_petroglyph.jpg',
  tashRabat: '/photos/places/tash_rabat_mountains.jpg',
  tashRabatCaravanserai: '/photos/places/tash_rabat_caravanserai.jpg',
  tashRabatValley: '/photos/places/tash_rabat_valley.jpg',
  tashRabatSep: '/photos/places/tash_rabat_sep.jpg',
  uzgen: '/photos/places/uzgen_minaret.jpg',
  uzgenFacade: '/photos/places/uzgen_mausoleum_facade.jpg',
  uzgenDetails: '/photos/places/uzgen_mausoleum_details.jpg',
  uzgenInterior: '/photos/places/uzgen_mausoleum_interior.jpg',
  sulaymanToo: '/photos/places/sulayman_too_mountain.jpg',
  sulaymanTooRocks: '/photos/places/sulayman_too_rocks.jpg',
  sulaymanTooCave: '/photos/places/sulayman_too_cave.jpg',
  sulaymanTooMuseum: '/photos/places/sulayman_too_museum.jpg',
  shahFazil: '/photos/places/shah_fazil_mausoleum_archival_1.jpg',
  shahFazil2: '/photos/places/shah_fazil_mausoleum_archival_2.jpg',
  safedBulanValley: '/photos/places/safed_bulan_valley.jpg',
  manasOrdo: '/photos/places/manas_ordo_kumbez.jpg',
  manasOrdoPanorama: '/photos/places/manas_ordo_panorama.jpg',
  manasOrdoArchival: '/photos/places/manas_kumbez_archival.jpg',
  petroglyphs: '/photos/places/saimaluu_tash_petroglyph.jpg',
} as const;

export const HISTORICAL_PLACES: HistoricalPlaceDetail[] = [
  {
    slug: 'burana',
    name: 'Бурана мунарасы',
    region: 'Чүй облусу',
    location: 'Чүй облусу, Чүй району (Токмок шаарынан 12 км түштүк-батышта)',
    period: 'X–XI кылымдар (Караханиддер доору)',
    dimensionsOrElevation: 'Азыркы бийиктиги ~24,6 м (баштапкы бийиктиги ~45 м)',
    unescoInfo: 'ЮНЕСКОнун Бүткүл дүйнөлүк мурастар тизмесине кирген (2014-ж.)',
    shortDescription:
      'Байыркы Баласагын шаарынын ордунда жайгашкан Караханид доорунун бышкан кыштан курулган уникалдуу мунарасы.',
    heroImage: PLACE_IMAGES.buranaHero,
    heroImageClassName: 'object-center',
    background: [
      'Бурана мунарасы — Борбордук Азиядагы эң байыркы мусулман архитектуралык эстеликтеринин бири. Ал X–XI кылымдарда гүлдөп турган Караханид каганатынын борбор шаарларынын бири — байыркы Баласагындын (Куз-Ордонун) чордонунда курулган.',
      'Тарыхый булактарда Баласагын Улуу Жибек Жолунун боюндагы ири соода, илим жана маданият борбору катары сүрөттөлөт. Бул шаарда улуу ойчул Жусуп Баласагын жарык дүйнөгө келип, «Кутадгу билиг» дастанын жараткан.',
      'XV кылымдагы катуу жер титирөөнүн кесепетинен мунаранын үстүңкү бөлүгү урап түшүп, азыркы 24,6 метрлик бийиктиги сакталып калган. 1970-жылдары архитекторлор жана археологдор тарабынан кылдат калыбына келтирилген.',
    ],
    significance: [
      'Бурана мунарасы кыргыз жериндеги орто кылымдык шаар маданиятынын, кирпич куруу чеберчилигинин жана астрономиялык-диний курулуш өнөрүнүн жогорку деңгээлин айгинелейт.',
      'Комплекстин аймагында байыркы түрк дооруна таандык балбал таштар, петроглифтер жана тегирмен таштары чогултулган ачык асман алдындагы музей иштейт. 2014-жылы «Жибек Жолу: Чанъань — Тянь-Шань коридору» номинациясынын алкагында ЮНЕСКОнун Бүткүл дүйнөлүк мурастарына кошулган.',
    ],
    facts: [
      'Баштапкы курулган мезгилинде мунаранын бийиктиги 45 метрге жакын болуп, алыстан соода кербендерине багыт берүүчү белги катары да кызмат кылган.',
      'Мунаранын ичинде жогорку аянтчага алып чыгуучу тар айланма тепкич сакталып калган.',
      'Сырткы дубалдарында бышкан кыштан геометриялык оймо-чиймелер ар кандай курчоо тилкелери түрүндө жасалгаланган.',
      'Анын айланасында VI–X кылымдарга таандык жүздөгөн таш балбалдар жана байыркы сепил чалдыбарлары табылган.',
    ],
    gallery: [
      {
        id: 'burana-1',
        image: PLACE_IMAGES.buranaHero,
        caption: 'Бурана мунарасы жана Кыргыз Ала-Тоосунун панорамасы',
        imageClassName: 'object-center',
      },
      {
        id: 'burana-2',
        image: PLACE_IMAGES.buranaBalbals,
        caption: 'Комплекс аймагындагы байыркы түрк доорунун балбал таштары',
        imageClassName: 'object-center',
      },
      {
        id: 'burana-3',
        image: PLACE_IMAGES.buranaMountains,
        caption: 'Бурана мунарасынын кирпич оймо-чиймелери жана боз үй',
        imageClassName: 'object-center',
      },
      {
        id: 'burana-4',
        image: PLACE_IMAGES.buranaMuseum,
        caption: 'Бурана тарыхый-археологиялык музейинин имараты',
        imageClassName: 'object-center',
      },
    ],
    coordinates: {
      lat: 42.7464,
      lng: 75.2503,
      latLabel: '42.7464° N',
      lngLabel: '75.2503° E',
      mapX: 525,
      mapY: 132,
      nearestCity: 'Токмок шаары (12 км)',
      distanceNote: 'Бишкек шаарынан ~80 км чыгыш тарапта',
    },
    tour360: {
      available: false,
      googleLat: 42.7464,
      googleLng: 75.2503,
      panoramaImage: undefined,
      previewImage: PLACE_IMAGES.buranaMountains,
      previewImageClassName: 'object-center',
      title: 'Бурана мунарасы — 360° виртуалдык панорама',
      statusNote:
        '360° панорама жакында кошулат. Бурана мунарасынын чыныгы 360° эквидистанттык панорама сүрөтү жүктөлгөндөн кийин толук интерактивдүү тур иштейт.',
      scenes: [
        {
          id: 'entrance',
          title: 'Баласагын дарбазасы',
          description: 'Байыркы Баласагын шаарынын кире бериши жана чалдыбарлар сепили.',
          previewImage: PLACE_IMAGES.buranaHero,
        },
        {
          id: 'exterior',
          title: 'Айлана жана балбалдар',
          description: 'Мунаранын айланасы жана байыркы түрк доорунун таш балбалдары.',
          previewImage: PLACE_IMAGES.buranaBalbals,
        },
        {
          id: 'tower',
          title: 'Мунаранын жогорку бөлүгү',
          description: 'Караханид доорундагы бышкан кыштан курулган мунара жана оймо-чиймелер.',
          previewImage: PLACE_IMAGES.buranaMountains,
        },
        {
          id: 'archaeology',
          title: 'Музей жана раскоп аймагы',
          description: 'Комплекстин ачык асман алдындагы музейи жана табылгалар чогултулган жер.',
          previewImage: PLACE_IMAGES.buranaMuseum,
        },
      ],
    },
  },
  {
    slug: 'tash-rabat',
    name: 'Таш-Рабат',
    region: 'Нарын облусу',
    location: 'Нарын облусу, Ат-Башы району (Кара-Коюн капчыгайы)',
    period: 'XV кылым (айрым булактарда X–XII кк. пайдубалы белгиленет)',
    dimensionsOrElevation: 'Деңиз деңгээлинен ~3200 м бийиктикте · 31 бөлмөлүү таш курулуш',
    shortDescription:
      'Тянь-Шань тоолорунун жүрөгүндө жайгашкан орто кылымдагы таш кербен сарай — Улуу Жибек Жолунун маанилүү түйүнү.',
    heroImage: PLACE_IMAGES.tashRabat,
    heroImageClassName: 'object-center',
    background: [
      'Таш-Рабат — Нарын облусунун Ат-Башы районунда, Кара-Коюн капчыгайынын 3200 метрден ашкан бийиктигинде курулган Борбордук Азиядагы эң мыкты сакталган орто кылымдык таш кербен сарай.',
      'Тарыхый маалыматтар боюнча, бул курулуш XV кылымда Моголстан доорунда Кашгар менен Фергана, Чүй өрөөндөрүн байланыштырган Улуу Жибек Жолунун катаал тоо ашуусундагы соода кербендерин, элчилерди жана жолоочуларды кар-бороондон, каракчылардан коргоо үчүн тургузулган.',
      'Айрым археологдор анын алгачкы бөлүктөрү X–XII кылымдардагы диний жай же кароол чеби болгон болушу мүмкүн экенин да изилдешкен, бирок учурдагы архитектуралык турпаты классикалык тоо кербен сарайы катары таанылган.',
    ],
    significance: [
      'Таш-Рабат Орто Азиянын бийик тоолуу аймактарындагы таш куруу өнөрүнүн теңдешсиз үлгүсү болуп саналат. Сырткы дубалдары жалпак тоо таштарынан ылай эритмеси менен өтө бекем тургузулган.',
      'Бул эстелик кыргыз жери аркылуу өткөн эл аралык соода-экономикалык жана маданий байланыштардын жандуу күбөсү катары мамлекеттик маанидеги тарыхый коргоого алынган.',
    ],
    facts: [
      'Кербен сарайдын ичинде борбордук куполдуу чоң зал жана аны курчаган 31 бөлмө, узун коридорлор жана уктоочу-сактоочу жайлар бар.',
      'Имараттын дубалдарынын калыңдыгы 1,5 метрге чейин жетип, катаал тоо суугунан ичиндеги жолоочуларды коргогон.',
      'Түндүк-батыш тарабында бекемделген кире бериш пештак дарбазасы жана эки бурчунда мунара сымал тирөөчтөрү бар.',
      'Жарык үстүңкү куполдогу кичинекей тешиктер аркылуу кирип турган; суу жогорудан аккан тоо булагынан алынган.',
    ],
    gallery: [
      {
        id: 'tash-rabat-1',
        image: PLACE_IMAGES.tashRabat,
        caption: 'Ат-Башы тоо өрөөнүндөгү Таш-Рабат таш кербен сарайы',
        imageClassName: 'object-center',
      },
      {
        id: 'tash-rabat-2',
        image: PLACE_IMAGES.tashRabatCaravanserai,
        caption: 'Кербен сарайдын аркалуу кире бериш пештагы жана таш дубалдары',
        imageClassName: 'object-center',
      },
      {
        id: 'tash-rabat-3',
        image: PLACE_IMAGES.tashRabatValley,
        caption: 'Кара-Коюн капчыгайынын бийик тоолуу табигый ландшафты',
        imageClassName: 'object-center',
      },
    ],
    coordinates: {
      lat: 40.8228,
      lng: 75.2819,
      latLabel: '40.8228° N',
      lngLabel: '75.2819° E',
      mapX: 530,
      mapY: 365,
      nearestCity: 'Ат-Башы айылы (~60 км)',
      distanceNote: 'Нарын шаарынан ~110 км түштүк-батышта',
    },
    tour360: {
      available: false,
      hasStreetView: false,
      googleLat: 40.8228,
      googleLng: 75.2819,
      panoramaImage: undefined,
      previewImage: PLACE_IMAGES.tashRabatSep,
      previewImageClassName: 'object-center',
      title: 'Таш-Рабат — 360° виртуалдык панорама',
      statusNote:
        '360° панорама жакында кошулат. Таш-Рабаттын ички бөлмөлөрүнүн жана өрөөнүнүн чыныгы 360° эквидистанттык сүрөтү жүктөлгөндө виртуалдык саякат жеткиликтүү болот.',
    },
  },
  {
    slug: 'uzgen',
    name: 'Өзгөн тарыхый комплекси',
    region: 'Ош облусу',
    location: 'Ош облусу, Өзгөн шаары',
    period: 'XI–XII кылымдар (Караханиддер доору)',
    dimensionsOrElevation: 'Мунаранын бийиктиги ~27,5 м · 1 мунара жана 3 күмбөз',
    shortDescription:
      'Караханиддер доорундагы мунарадан жана терракота оймо-чиймелери менен кооздолгон үч күмбөздөн турган архитектуралык ансамбль.',
    heroImage: PLACE_IMAGES.uzgen,
    heroImageClassName: 'object-center',
    background: [
      'Өзгөн тарыхый-архитектуралык комплекси XI–XII кылымдарда Караханиддер мамлекетинин батыш жана чыгыш бөлүктөрүн байланыштырган эң маанилүү саясий-экономикалык борборлордун бири — Өзгөн шаарында курулган.',
      'Ансамбль бирдиктүү архитектуралык комплекс катары XI кылымдагы бийик мунарадан жана бири-бирине улай тургузулган үч күмбөздөн турат: Ортоңку күмбөз (XI к.), Түндүк күмбөз (1152-ж.) жана Түштүк күмбөз (1186-ж.).',
      'Ар бир күмбөздүн фасады ошол доордогу курулуш мектебинин өнүгүшүн чагылдырып, оймолуу терракота такталары, эпиграфикалык куфи жана насх жазуулары менен айырмаланат.',
    ],
    significance: [
      'Өзгөн комплекси Борбордук Азиядагы караханиддик монументалдык архитектуранын эң мыкты сакталган ансамбли катары дүйнөлүк архитектурa тарыхында өзгөчө орун ээлейт.',
      'Күмбөздөрдүн пештактарындагы чебер оюлган терракота орнаменттери ошол кездеги Фергана өрөөнүндөгү кол өнөрчүлүк менен архитектуралык искусствонун туу чокусун көрсөтөт.',
    ],
    facts: [
      'Өзгөн мунарасы баштапкы абалында ~44 метр бийиктикте болгон; кийинки жер титирөөлөрдөн соң азыркы 27,5 метрлик бөлүгү сакталган.',
      'Комплекстеги үч күмбөз бир түз сызык боюнча катарынан курулуп, жалпы фасаддык ансамбль түзөт.',
      'Түндүк күмбөздүн кире беришиндеги тарыхый жазуулар анын 1152-жылы, ал эми Түштүк күмбөздүн жазуулары 1186-жылы курулганын так көрсөтөт.',
      'Караханиддер доорунда Өзгөн шаары өзүнүн тыйын чегүүчү сарайы бар ири башкалаа болгон.',
    ],
    gallery: [
      {
        id: 'uzgen-1',
        image: PLACE_IMAGES.uzgen,
        caption: 'XI кылымдагы бышкан кыштан курулган Өзгөн мунарасы',
        imageClassName: 'object-center',
      },
      {
        id: 'uzgen-2',
        image: PLACE_IMAGES.uzgenFacade,
        caption: 'Терракота оймо-чиймелери менен кооздолгон Караханид күмбөздөрүнүн фасады',
        imageClassName: 'object-center',
      },
      {
        id: 'uzgen-3',
        image: PLACE_IMAGES.uzgenDetails,
        caption: 'Күмбөз дубалдарындагы оюуланган кирпич жана эпиграфикалык орнаменттер',
        imageClassName: 'object-center',
      },
      {
        id: 'uzgen-4',
        image: PLACE_IMAGES.uzgenInterior,
        caption: 'Өзгөн күмбөздөрүнүн ички архитектуралык көрүнүшү',
        imageClassName: 'object-center',
      },
    ],
    coordinates: {
      lat: 40.7689,
      lng: 73.2983,
      latLabel: '40.7689° N',
      lngLabel: '73.2983° E',
      mapX: 312,
      mapY: 372,
      nearestCity: 'Өзгөн шаары (борбору)',
      distanceNote: 'Ош шаарынан ~54 км түндүк-чыгышта',
    },
    tour360: {
      available: false,
      googleLat: 40.7689,
      googleLng: 73.2983,
      panoramaImage: undefined,
      previewImage: PLACE_IMAGES.uzgen,
      previewImageClassName: 'object-center',
      title: 'Өзгөн тарыхый комплекси — 360° виртуалдык панорама',
      statusNote:
        '360° панорама жакында кошулат. Өзгөн мунарасы менен Караханид күмбөздөрүнүн чыныгы 360° панорамалык сүрөтү жүктөлгөндө бул жерден көрө аласыз.',
    },
  },
  {
    slug: 'sulayman-too',
    name: 'Сулайман-Тоо',
    region: 'Ош облусу',
    location: 'Ош облусу, Ош шаарынын борбордук бөлүгү',
    period: 'Байыркы доордон XVI–XIX кылымдарга чейин',
    dimensionsOrElevation: 'Бийиктиги деңиз деңгээлинен 1110 м ашат · 5 чокудан турат',
    unescoInfo: 'ЮНЕСКОнун Бүткүл дүйнөлүк мурастар тизмесине кирген (2009-ж.)',
    shortDescription:
      'Ош шаарынын ортосунда көк тиреп турган беш чокулуу ыйык тоо — Кыргызстандан ЮНЕСКОго кирген алгачкы тарыхый объект.',
    heroImage: PLACE_IMAGES.sulaymanToo,
    heroImageClassName: 'object-center',
    background: [
      'Сулайман-Тоо — Ош шаарынын жүрөгүндө жайгашкан акиташ тектеринен турган беш чокулуу ыйык тоо. Коло доорунан бери эле адамдар жашап, сыйынып келген байыркы маданий-руханий борбор.',
      'Фергана өрөөнүнүн чыгыш дарбазасында жайгашкандыктан, тоо Улуу Жибек Жолундагы кербендер үчүн алыстан көрүнгөн табигый багыттоочу маяк катары да кызмат кылган.',
      'XVI кылымда Захир ад-Дин Мухаммад Бабур тоонун үстүнө кичинекей хужра («Бабурдун үйү») курдурганы тарыхый эстеликтеринде («Бабур-наме») эскерилет.',
    ],
    significance: [
      '2009-жылы Сулайман-Тоо Кыргыз Республикасынан ЮНЕСКОнун Бүткүл дүйнөлүк маданий мурастар тизмесине кирген алгачкы объект болгон.',
      'Тоо боорундагы 100дөн ашык аска бетиндеги петроглифтер, байыркы үңкүрлөр жана тарыхый-этнографиялык музей-комплекси миңдеген жылдык үзгүлтүксүз тарыхты сактап турат.',
    ],
    facts: [
      'Тоонун беш негизги чокусу бар: Буура-Тоо, Шор-Тоо, Катта-Таш, Рушан-Тоо жана Ээр-Таш.',
      'Аска таштарында коло дооруна жана эрте темир дооруна таандык жүздөгөн петроглифтер (тоо теке, атчандар, күн белгилери) чегилген.',
      'Тоонун ичиндеги табигый үңкүрдө уникалдуу тарыхый-археологиялык музей жайгашкан.',
      'Чокусуна жакын жерде XVI кылымга таандык Тахти-Сулайман («Бабурдун үйү») мечити калыбына келтирилген.',
    ],
    gallery: [
      {
        id: 'sulayman-1',
        image: PLACE_IMAGES.sulaymanToo,
        caption: 'Ош шаарынын үстүнөн көтөрүлгөн Сулайман-Тоонун беш чокусу',
        imageClassName: 'object-center',
      },
      {
        id: 'sulayman-2',
        image: PLACE_IMAGES.sulaymanTooRocks,
        caption: 'Сулайман-Тоонун чокусундагы аскалар жана байкоо аянты',
        imageClassName: 'object-center',
      },
      {
        id: 'sulayman-3',
        image: PLACE_IMAGES.sulaymanTooCave,
        caption: 'Сулайман-Тоодогу тарыхый үңкүр жайы',
        imageClassName: 'object-center',
      },
      {
        id: 'sulayman-4',
        image: PLACE_IMAGES.sulaymanTooMuseum,
        caption: '«Сулайман-Тоо» улуттук тарыхый-археологиялык музей комплекси',
        imageClassName: 'object-center',
      },
    ],
    coordinates: {
      lat: 40.5306,
      lng: 72.7825,
      latLabel: '40.5306° N',
      lngLabel: '72.7825° E',
      mapX: 256,
      mapY: 392,
      nearestCity: 'Ош шаары (борбору)',
      distanceNote: 'Ош шаарынын так ортосунда жайгашкан',
    },
    tour360: {
      available: false,
      googleLat: 40.5306,
      googleLng: 72.7825,
      panoramaImage: undefined,
      previewImage: PLACE_IMAGES.sulaymanToo,
      previewImageClassName: 'object-center',
      title: 'Сулайман-Тоо — 360° виртуалдык панорама',
      statusNote:
        '360° панорама жакында кошулат. Сулайман-Тоонун чокусунан ачылган чыныгы 360° эквидистанттык сүрөт жүктөлгөндө интерактивдүү тур иштейт.',
    },
  },
  {
    slug: 'shah-fazil',
    name: 'Шах-Фазил күмбөзү',
    region: 'Жалал-Абад облусу',
    location: 'Жалал-Абад облусу, Ала-Бука району, Сафед-Булан айылы',
    period: 'XI кылым (Караханиддер доору)',
    dimensionsOrElevation: 'Күмбөздүн бийиктиги ~15,5 м · Негизги бөлүгү чарчы курулуш',
    shortDescription:
      '«Сафед-Булан» мемориалдык комплексиндеги XI кылымга таандык, ичи ганч оюулары менен кооздолгон Караханид күмбөзү.',
    heroImage: PLACE_IMAGES.shahFazil,
    heroImageClassName: 'object-center',
    background: [
      'Шах-Фазил күмбөзү Жалал-Абад облусунун Ала-Бука районундагы Сафед-Булан айылында жайгашкан «Сафед-Булан» тарыхый-мемориалдык комплексинин негизги эстелиги болуп саналат.',
      'Архитектуралык жактан XI кылымдагы Караханиддер доорунда курулган бул күмбөз чарчы негиздин үстүнө орнотулган бийик конус сымал мунара-күмбөз формасы менен өзгөчөлөнөт.',
      'Күмбөздүн ички дубалдары ак ганчка (гипске) чегилген өтө татаал геометриялык жана өсүмдүк оюулары, ошондой эле куфи арибиндеги жазуулар менен кооздолгон.',
    ],
    significance: [
      'Шах-Фазил күмбөзү Фергана өрөөнүндөгү Караханид доорунун эң сейрек сакталган архитектуралык жана декоративдик эстеликтеринин бири.',
      'Ал ислам маданиятынын Орто Азияга таралуу тарыхын жана жергиликтүү куруучулук каада-салтын изилдөөдө баа жеткис илимий-тарыхый мааниге ээ.',
    ],
    facts: [
      'Күмбөздүн ички жасалгасындагы ганч оюулары 800–900 жылдан бери бүгүнкү күнгө чейин жакшы сакталган.',
      'Эстелик айланасындагы «Сафед-Булан» комплекси менен бирге улуттук деңгээлдеги тарыхый-маданий корук болуп эсептелет.',
      'Күмбөздүн ичиндеги куфи жазууларында Караханид доорунун башкаруучуларына байланыштуу тарыхый маалыматтар кездешет.',
      'Конус формасындагы чатыры шамал-жаанга туруктуу бышкан кыштан чеберчилик менен тургузулган.',
    ],
    gallery: [
      {
        id: 'shah-fazil-1',
        image: PLACE_IMAGES.shahFazil,
        caption: 'Сафед-Булан өрөөнүндөгү Шах-Фазил күмбөзү (архивдик фото)',
        imageClassName: 'object-center',
      },
      {
        id: 'shah-fazil-2',
        image: PLACE_IMAGES.shahFazil2,
        caption: 'XI кылымдагы Шах-Фазил Караханид күмбөзүнүн маңдайы (архивдик фото)',
        imageClassName: 'object-center',
      },
      {
        id: 'shah-fazil-3',
        image: PLACE_IMAGES.safedBulanValley,
        caption: 'Чаткал тоо кыркаларынын этегиндеги Сафед-Булан комплексинин өрөөнү',
        imageClassName: 'object-center',
      },
    ],
    coordinates: {
      lat: 41.4044,
      lng: 71.4489,
      latLabel: '41.4044° N',
      lngLabel: '71.4489° E',
      mapX: 168,
      mapY: 286,
      nearestCity: 'Ала-Бука айылы (~28 км)',
      distanceNote: 'Жалал-Абад шаарынан түндүк-батышта жайгашкан',
    },
    tour360: {
      available: false,
      hasStreetView: false,
      googleLat: 41.4044,
      googleLng: 71.4489,
      panoramaImage: undefined,
      previewImage: PLACE_IMAGES.shahFazil,
      previewImageClassName: 'object-center',
      title: 'Шах-Фазил күмбөзү — 360° виртуалдык панорама',
      statusNote:
        '360° панорама жакында кошулат. Шах-Фазил күмбөзүнүн ички ганч оюуларын жана айланасын көрсөтүүчү чыныгы 360° панорама жүктөлгөндө бул жерде ачылат.',
    },
  },
  {
    slug: 'manas-ordo',
    name: 'Манас Ордо',
    region: 'Талас облусу',
    location: 'Талас облусу, Талас району, Таш-Арык айылы (Талас шаарынан ~15 км чыгышта)',
    period: 'Күмбөз XIV кылымга (болжол менен 1334-ж.) таандык',
    dimensionsOrElevation: 'Комплекс ~225 га аянтты ээлейт · Күмбөздүн бийиктиги ~11 м',
    shortDescription:
      'Улуу «Манас» эпосуна арналган улуттук тарыхый-маданий комплекс жана XIV кылымдагы атактуу Манастын күмбөзү.',
    heroImage: PLACE_IMAGES.manasOrdo,
    heroImageClassName: 'object-center',
    background: [
      '«Манас Ордо» кыргыз улуттук комплекси Талас өрөөнүндө, Кең-Кол капчыгайынын оозунда жайгашкан. Комплекстин өзөгүн XIV кылымда курулган архитектуралык шедевр — Манастын күмбөзү түзөт.',
      'Күмбөздүн маңдайындагы куфи жана насх арибиндеги тарыхый жазууларда анын 1334-жылдары Чагатай улусунун көрүнүктүү өкүлү Канизек-хатундун урматына курулганы окулганы менен, элдик эс-тутумда ал байыртан эл баатыры Манастын күмбөзү катары ыйык тутулуп келген.',
      'Бүгүнкү күндө Манас Ордо комплексинде «Манас» эпосуна арналган музей, таш балбалдар аянтчасы, кароол дөбөсү жана салттуу маданий иш-чаралар өтүүчү этно-шаарча жайгашкан.',
    ],
    significance: [
      'Манас Ордо кыргыз элинин руханий биримдигинин, эпикалык мурасынын жана тарыхый эс-тутумунун башкы символдорунун бири болуп саналат.',
      'Ал эми Манастын күмбөзү XIV кылымдагы Борбордук Азиянын кырдуу чатырлуу порталдуу күмбөз архитектурасынын сейрек кездешүүчү сакталган үлгүсү болуп эсептелет.',
    ],
    facts: [
      'Күмбөздүн пештагы 30га жакын ар түрдүү геометриялык жана өсүмдүк оюулары түшүрүлгөн терракота такталарынан куралган.',
      'Кырдуу конус сымал чатырчасы 16 кырдан турат жана бышкан кирпичтен бекем тургузулган.',
      'Комплекстин жанындагы Кароол-Чоку дөбөсүнөн Талас өрөөнүнүн кеңири панорамасы ачылат.',
      '1995-жылы «Манас» эпосунун 1000 жылдык мааракесине карата комплекс кеңейтилип, музейи жаңыланган.',
    ],
    gallery: [
      {
        id: 'manas-1',
        image: PLACE_IMAGES.manasOrdo,
        caption: 'Манас Ордо комплексиндеги XIV кылымдын Манас күмбөзү',
        imageClassName: 'object-center',
      },
      {
        id: 'manas-2',
        image: PLACE_IMAGES.manasOrdoPanorama,
        caption: 'Талас өрөөнүндөгү «Манас Ордо» тарыхый-маданий комплексинин панорамасы',
        imageClassName: 'object-center',
      },
      {
        id: 'manas-3',
        image: PLACE_IMAGES.manasOrdoArchival,
        caption: 'Манастын күмбөзүнүн тарыхый-архивдик фотосүрөтү',
        imageClassName: 'object-center',
      },
    ],
    coordinates: {
      lat: 42.5214,
      lng: 72.3717,
      latLabel: '42.5214° N',
      lngLabel: '72.3717° E',
      mapX: 222,
      mapY: 162,
      nearestCity: 'Талас шаары (~15 км)',
      distanceNote: 'Талас өрөөнүнүн чыгыш бөлүгүндө жайгашкан',
    },
    tour360: {
      available: false,
      hasStreetView: false,
      googleLat: 42.5214,
      googleLng: 72.3717,
      panoramaImage: undefined,
      previewImage: PLACE_IMAGES.manasOrdo,
      previewImageClassName: 'object-center',
      title: 'Манас Ордо — 360° виртуалдык панорама',
      statusNote:
        '360° панорама жакында кошулат. Манастын күмбөзү жана Талас өрөөнүнүн чыныгы 360° панорамалык сүрөттөрү жүктөлгөндө виртуалдык тур ушул бөлүмдө ачылат.',
    },
  },
  {
    slug: 'saimaluu-tash',
    name: 'Саймалуу-Таш',
    region: 'Жалал-Абад облусу',
    location: 'Жалал-Абад облусу, Тогуз-Торо району (Фергана кырка тоосу, Көгарт ашуусунун жаны)',
    period: 'Б.з.ч. III–I миң жылдыктар (коло жана эрте темир доорлорунан орто кылымдарга чейин)',
    dimensionsOrElevation: 'Деңиз деңгээлинен ~3000–3200 м бийиктикте · 90 000ден ашуун аска сүрөтү',
    unescoInfo: 'ЮНЕСКОнун Бүткүл дүйнөлүк мурастардын алдын ала тизмесине киргизилген (2001-ж.)',
    shortDescription:
      'Фергана кырка тоосунун бийик өрөөнүндө жайгашкан коло, сак жана түрк доорлорунун 90 миңден ашуун петроглифи топтолгон байыркы аска искусство галереясы.',
    heroImage: PLACE_IMAGES.petroglyphs,
    heroImageClassName: 'object-center',
    background: [
      'Саймалуу-Таш — Борбордук Азиядагы эң ири жана эң бийик тоолуу аска сүрөттөр (петроглифтер) галереясы. Ал Жалал-Абад облусунун Тогуз-Торо районунда, Казарман айылынан түштүк тарапта, Фергана тоо кыркасынын деңиз деңгээлинен 3000–3200 метр бийиктигиндеги кооз өрөөндөрүндө орун алган.',
      'Байыркы кара базальт таштардын бетине таш жана металл аспаптар менен чегилген сүрөттөрдүн эң алгачкы катмары б.з.ч. III–II миң жылдыктарга (коло дооруна) таандык. Кийинчерээк сак-скиф доорунда («айбанат стилиндеги» бугулар, илбирстер, тоо текелер) жана орто кылымдарда да сүрөттөр чегиле берген.',
      'Саймалуу-Таштагы сүрөттөрдүн арасында күн баштуу кудай сымал кейипкерлер, кош өгүз чегилген соко, эки дөңгөлөктүү арабалар, мергенчилик жана ритуалдык бий көрүнүштөрү өзгөчө орун ээлейт. Көгарт ашуусунун жогорку өрөөнү миңдеген жылдар бою Теңир-Тоо менен Фергана уруулары үчүн ыйык сыйынуу жайы болгон.',
    ],
    significance: [
      'Саймалуу-Таш Евразиядагы байыркы көчмөн жана дыйкан коомдорунун дүйнө таанымын, космологиясын, чарбасын жана көркөм өнөрүн изилдөөдө теңдешсиз тарыхый булак болуп саналат.',
      '2001-жылдан бери Кыргыз Республикасынын атынан ЮНЕСКОнун Бүткүл дүйнөлүк мурастар тизмесине талапкер катары катталган жана мамлекеттик табигый-тарыхый корук макамына ээ.',
    ],
    facts: [
      'Галереядагы сүрөт чегилген таштардын саны 10 миңден ашат, ал эми жалпы петроглифтердин эсеби 90 000ден 100 000ге чейин жетет.',
      'Өрөөнгө кар ээриген июль–август айларында гана атайын тоо жөө жолу аркылуу чыгууга мүмкүн; жылдын калган мезгилинде аймак калың кар астында жатат.',
      '1902-жылы аскердик топограф Н. Г. Хлудов тарабынан илимий чөйрөгө алгачкы жолу тааныштырылып, кийин А. Н. Бернштам, Г. А. Помаскина жана А. Н. Марьяшев тарабынан кеңири изилденген.',
      'Саймалуу-Таштагы «күн баштуу» каармандар жана кош өгүздүү соко сүрөттөрү коло доорунун кыргыз жериндеги агрардык-астрономиялык ишенимдерин айгинелейт.',
    ],
    gallery: [
      {
        id: 'saimaluu-tash-1',
        image: PLACE_IMAGES.petroglyphs,
        caption: 'Саймалуу-Таштагы базальт таш бетине чегилген байыркы петроглифтер',
        imageClassName: 'object-center',
      },
      {
        id: 'saimaluu-tash-2',
        image: '/photos/places/tian_shan_karakol.jpg',
        caption: 'Теңир-Тоонун бийик тоолуу мөңгүлүү ландшафты — петроглиф коруктарынын табигый чөйрөсү',
        imageClassName: 'object-center',
      },
    ],
    coordinates: {
      lat: 41.1806,
      lng: 73.8136,
      latLabel: '41.1806° N',
      lngLabel: '73.8136° E',
      mapX: 358,
      mapY: 325,
      nearestCity: 'Казарман айылы (~30 км)',
      distanceNote: 'Фергана кырка тоосу, Көгарт ашуусунун түндүк этеги',
    },
    tour360: {
      available: false,
      googleLat: 41.1806,
      googleLng: 73.8136,
      panoramaImage: undefined,
      previewImage: PLACE_IMAGES.petroglyphs,
      previewImageClassName: 'object-center',
      title: 'Саймалуу-Таш — 360° виртуалдык панорама',
      statusNote:
        '360° панорама жакында кошулат. Саймалуу-Таш өрөөнүнүн жана петроглиф таштарынын чыныгы 360° эквидистанттык панорама сүрөтү жүктөлгөндө виртуалдык тур иштейт.',
    },
  },
];

export const PLACE_REGIONS = [
  'Бардыгы',
  'Чүй облусу',
  'Нарын облусу',
  'Ош облусу',
  'Жалал-Абад облусу',
  'Талас облусу',
] as const;

export function getPlaceBySlug(slug: string): HistoricalPlaceDetail | undefined {
  return HISTORICAL_PLACES.find((place) => place.slug === slug);
}
