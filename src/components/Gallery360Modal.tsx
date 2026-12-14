import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Images,
  Glasses,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { Language } from '../data/homepageData';
import { HistoricalPlaceDetail, isAuthentic360Ready } from '../data/placesData';
import { getLocalizedPlace } from '../data/translations/placesTranslations';
import { useFirebase } from '../context/FirebaseContext';
import HeritageImage from './common/HeritageImage';
import Panorama360Viewer from './tour360/Panorama360Viewer';
import { ShyrdakCorner } from './KyrgyzOrnament';

interface Gallery360ModalProps {
  open: boolean;
  initialTab?: 'gallery' | '360';
  language: Language;
  onClose: () => void;
  onNavigatePlace: (slug: string) => void;
}

interface LocalizedPlaceMeta {
  title: Record<Language, string>;
  region: Record<Language, string>;
  era: Record<Language, string>;
  caption: Record<Language, string>;
}

const LOCALIZED_META_BY_SLUG: Record<string, LocalizedPlaceMeta> = {
  burana: {
    title: {
      KG: 'Бурана мунарасы',
      RU: 'Башня Бурана',
      EN: 'Burana Tower',
    },
    region: {
      KG: 'Чүй облусу · Баласагын',
      RU: 'Чуйская обл. · Баласагун',
      EN: 'Chuy Region · Balasagun',
    },
    era: { KG: 'X–XI кк.', RU: 'X–XI вв.', EN: '10th–11th c.' },
    caption: {
      KG: 'Улуу Жибек Жолундагы Караханид доорунун улуу мунарасы жана балбал таштар музейи.',
      RU: 'Великий минарет эпохи Караханидов на Шёлковом пути и музей балбалов под открытым небом.',
      EN: 'Iconic 11th-century Karakhanid minaret and open-air balbal stone collection.',
    },
  },
  'tash-rabat': {
    title: {
      KG: 'Таш-Рабат',
      RU: 'Караван-сарай Таш-Рабат',
      EN: 'Tash-Rabat Caravanserai',
    },
    region: {
      KG: 'Нарын облусу · Ат-Башы',
      RU: 'Нарынская обл. · Ат-Баши',
      EN: 'Naryn Region · At-Bashy',
    },
    era: { KG: 'XV кылым', RU: 'XV век', EN: '15th century' },
    caption: {
      KG: 'Тянь-Шань тоолорунун жүрөгүндөгү 3200 метр бийиктиктеги таш кербен сарай.',
      RU: 'Высокогорный каменный караван-сарай XV века на высоте свыше 3200 метров в горах Тянь-Шаня.',
      EN: 'Stone fortress and Silk Road shelter nestled high in the Tian Shan passes.',
    },
  },
  uzgen: {
    title: {
      KG: 'Өзгөн тарыхый комплекси',
      RU: 'Узгенский исторический комплекс',
      EN: 'Uzgen Historical Complex',
    },
    region: {
      KG: 'Ош облусу · Өзгөн',
      RU: 'Ошская обл. · Узген',
      EN: 'Osh Region · Uzgen',
    },
    era: { KG: 'XI–XII кк.', RU: 'XI–XII вв.', EN: '11th–12th c.' },
    caption: {
      KG: 'Оймолонгон терракота кирпичи менен белгилүү Караханид мунарасы жана үч күмбөз.',
      RU: 'Минарет и три мавзолея Караханидов, украшенные тончайшей резной терракотой.',
      EN: 'Karakhanid minaret and three terracotta-carved royal mausoleums.',
    },
  },
  'sulayman-too': {
    title: {
      KG: 'Сулайман-Тоо',
      RU: 'Сулайман-Тоо',
      EN: 'Sulaiman-Too',
    },
    region: {
      KG: 'Ош шаары · ЮНЕСКО',
      RU: 'г. Ош · ЮНЕСКО',
      EN: 'Osh City · UNESCO',
    },
    era: { KG: 'ЮНЕСКО (2009)', RU: 'ЮНЕСКО (2009)', EN: 'UNESCO (2009)' },
    caption: {
      KG: 'Байыркы Ош шаарынын ыйык беш чокулуу тоосу, петроглифтер жана үңкүр музейи.',
      RU: 'Священная пятиглавая гора в Оше с древними петроглифами и пещерным музеем.',
      EN: 'Sacred five-peaked limestone mountain and petroglyph sanctuary overlooking Osh.',
    },
  },
  'shah-fazil': {
    title: {
      KG: 'Шах-Фазил күмбөзү',
      RU: 'Мавзолей Шах-Фазил',
      EN: 'Shah-Fazil Mausoleum',
    },
    region: {
      KG: 'Жалал-Абад · Сафед-Булан',
      RU: 'Джалал-Абад · Сафед-Булан',
      EN: 'Jalal-Abad · Safed-Bulan',
    },
    era: { KG: 'XI кылым', RU: 'XI век', EN: '11th century' },
    caption: {
      KG: 'Сафед-Булан мемориалдык комплексиндеги ганч оюулары менен кооздолгон Караханид күмбөзү.',
      RU: 'Мавзолей эпохи Караханидов XI века с резным ганчевым интерьером в Сафед-Булане.',
      EN: '11th-century Karakhanid mausoleum noted for intricate carved ganch interiors.',
    },
  },
  'manas-ordo': {
    title: {
      KG: 'Манас Ордо',
      RU: 'Манас Ордо',
      EN: 'Manas Ordo',
    },
    region: {
      KG: 'Талас облусу',
      RU: 'Таласская область',
      EN: 'Talas Region',
    },
    era: { KG: 'XIV к. (1334-ж.)', RU: 'XIV в. (1334 г.)', EN: '14th c. (1334)' },
    caption: {
      KG: 'Улуу «Манас» эпосуна арналган улуттук мемориалдык комплекс жана Манастын күмбөзү.',
      RU: 'Национальный культурный комплекс и мавзолей Манаса XIV века в Таласской долине.',
      EN: 'Monumental complex celebrating the Epic of Manas and 14th-century Mausoleum of Manas.',
    },
  },
  'saimaluu-tash': {
    title: {
      KG: 'Саймалуу-Таш',
      RU: 'Петроглифы Саймалуу-Таш',
      EN: 'Saimaluu-Tash Petroglyphs',
    },
    region: {
      KG: 'Жалал-Абад · Тогуз-Торо',
      RU: 'Джалал-Абад · Тогуз-Торо',
      EN: 'Jalal-Abad · Toguz-Toro',
    },
    era: {
      KG: 'Б.з.ч. III–I миң ж.',
      RU: 'III–I тыс. до н.э.',
      EN: '3rd–1st mil. BCE',
    },
    caption: {
      KG: 'Борбордук Азиядагы коло жана темир доорундагы 90 миңден ашуун петроглиф топтолгон аска галереясы.',
      RU: 'Одна из крупнейших в Центральной Азии высокогорных галерей из 90 000 наскальных рисунков.',
      EN: 'One of Central Asia’s largest high-altitude Bronze and Iron Age rock art sanctuaries.',
    },
  },
};

const MODAL_TEXT: Record<
  Language,
  {
    title: string;
    subtitle: string;
    tabGallery: string;
    tab360: string;
    open360Btn: string;
    openSite: string;
    readyTag: string;
  }
> = {
  KG: {
    title: 'Галерея жана 360° Турлар',
    subtitle: 'Кыргызстандын тарыхый эстеликтеринин фотоархиви жана 360° панорамалык саякаты',
    tabGallery: 'Сүрөт галереясы',
    tab360: '360° Панорама',
    open360Btn: '360° КӨРҮҮ',
    openSite: 'Толук маалымат',
    readyTag: '360° даяр',
  },
  RU: {
    title: 'Галерея и 360° Туры',
    subtitle: 'Фотоархив памятников Кыргызстана и сферические 360° виртуальные туры',
    tabGallery: 'Фотогалерея',
    tab360: '360° Панорама',
    open360Btn: '360° Обзор',
    openSite: 'Подробнее об объекте',
    readyTag: '360° готово',
  },
  EN: {
    title: 'Gallery & 360° Tours',
    subtitle: 'Curated historical monument archive and interactive 360° panoramic tours',
    tabGallery: 'Photo Gallery',
    tab360: '360° Panorama',
    open360Btn: '360° View',
    openSite: 'Open full profile',
    readyTag: '360° ready',
  },
};

function resolveLocalizedPlace(place: HistoricalPlaceDetail, language: Language) {
  const override = LOCALIZED_META_BY_SLUG[place.slug];
  if (!override) {
    return {
      title: place.name,
      region: place.region,
      era: place.period,
      caption: place.shortDescription,
    };
  }
  return {
    title: override.title[language],
    region: override.region[language],
    era: override.era[language],
    caption: override.caption[language],
  };
}

export default function Gallery360Modal({
  open,
  initialTab = 'gallery',
  language,
  onClose,
  onNavigatePlace,
}: Gallery360ModalProps) {
  const { places } = useFirebase();
  const t = MODAL_TEXT[language];
  const [tab, setTab] = useState<'gallery' | '360'>(initialTab);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = useMemo(() => places, [places]);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (selectedIndex >= items.length && items.length > 0) {
      setSelectedIndex(0);
    }
  }, [items.length, selectedIndex]);

  useEffect(() => {
    if (!open || items.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) onClose();
      if (tab === 'gallery') {
        if (e.key === 'ArrowRight') {
          setSelectedIndex((prev) => (prev + 1) % items.length);
        }
        if (e.key === 'ArrowLeft') {
          setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, items.length, tab]);

  if (!open || items.length === 0) return null;

  const activePlace = items[selectedIndex] ?? items[0];
  const localizedPlace = getLocalizedPlace(activePlace, language);
  const localized = resolveLocalizedPlace(activePlace, language);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/82 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto chat-scroll rounded-2xl border border-[#C5A15B]/35 bg-[#151416] text-[#E8DDC8] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        <ShyrdakCorner className="pointer-events-none absolute top-0 left-0 w-10 h-10 opacity-45" />

        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-[#C5A15B]/20 bg-[#211B1D]/90 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#E8DDC8] truncate">
              {t.title}
            </h2>
            <p className="mt-0.5 text-xs sm:text-[13px] text-[#A99F94] truncate">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex rounded-xl bg-[#151416]/80 border border-[#C5A15B]/25 p-1">
              <button
                type="button"
                onClick={() => setTab('gallery')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  tab === 'gallery'
                    ? 'bg-[#641D29] text-[#E8DDC8] border border-[#C5A15B]/50 shadow-sm'
                    : 'text-[#A99F94] hover:text-[#E8DDC8]'
                }`}
              >
                <Images className="w-3.5 h-3.5 text-[#E0C58C]" />
                <span>{t.tabGallery}</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('360')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  tab === '360'
                    ? 'bg-[#641D29] text-[#E8DDC8] border border-[#C5A15B]/50 shadow-sm'
                    : 'text-[#A99F94] hover:text-[#E8DDC8]'
                }`}
              >
                <Glasses className="w-3.5 h-3.5 text-[#E0C58C]" />
                <span>{t.tab360}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={
                language === 'RU'
                  ? 'Закрыть'
                  : language === 'EN'
                  ? 'Close'
                  : 'Жабуу'
              }
              className="w-10 h-10 rounded-xl bg-[#211B1D] border border-[#C5A15B]/30 hover:bg-[#641D29] text-[#E8DDC8] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5">
          {tab === 'gallery' ? (
            <div className="relative rounded-2xl overflow-hidden border border-[#C5A15B]/25 bg-[#211B1D]">
              <div className="relative h-[38dvh] sm:h-[48dvh] min-h-[240px] max-h-[480px] bg-black">
                <HeritageImage
                  src={activePlace.heroImage}
                  alt={localized.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/25 to-transparent" />

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev - 1 + items.length) % items.length)
                  }
                  aria-label={
                    language === 'RU'
                      ? 'Предыдущий объект'
                      : language === 'EN'
                      ? 'Previous site'
                      : 'Мурунку объект'
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-[#151416]/75 backdrop-blur-md border border-[#C5A15B]/35 text-[#E8DDC8] hover:bg-[#641D29] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % items.length)}
                  aria-label={
                    language === 'RU'
                      ? 'Следующий объект'
                      : language === 'EN'
                      ? 'Next site'
                      : 'Кийинки объект'
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-[#151416]/75 backdrop-blur-md border border-[#C5A15B]/35 text-[#E8DDC8] hover:bg-[#641D29] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C5A15B]/15">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#E0C58C]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A15B]" />
                      {localized.region}
                    </span>
                    <span className="text-[#C5A15B]/50">·</span>
                    <span>{localized.era}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#E8DDC8]">
                    {localized.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#A99F94] leading-relaxed">
                    {localized.caption}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setTab('360')}
                    className="royal-glass-btn min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Glasses className="w-4 h-4 text-[#E0C58C]" />
                    <span>{t.open360Btn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigatePlace(activePlace.slug);
                    }}
                    className="royal-glass-btn-gold min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{t.openSite}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Panorama360Viewer
              key={activePlace.slug}
              placeName={localized.title}
              subtitle={`${localized.region} · ${localized.era}`}
              tour360={localizedPlace.tour360}
              coordinates={localizedPlace.coordinates}
              language={language}
              heightClassName="h-[44dvh] sm:h-[52dvh] min-h-[280px] max-h-[560px]"
              onOpenPlaceDetail={() => {
                onClose();
                onNavigatePlace(activePlace.slug);
              }}
              openPlaceLabel={t.openSite}
            />
          )}

          {/* Location Selector Strip (Synchronized with central monument catalog) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {items.map((place, idx) => {
              const active = idx === selectedIndex;
              const itemMeta = resolveLocalizedPlace(place, language);
              const has360 = isAuthentic360Ready(place.tour360);
              return (
                <button
                  key={place.slug}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`group relative rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#E0C58C] ring-2 ring-[#C5A15B]/45'
                      : 'border-[#C5A15B]/20 opacity-80 hover:opacity-100 hover:border-[#C5A15B]/50'
                  }`}
                >
                  <div className="relative aspect-[16/10] bg-black">
                    <HeritageImage
                      src={place.heroImage}
                      alt={itemMeta.title}
                      compact
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {has360 && (
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-[#151416]/85 border border-[#C5A15B]/50 text-[9px] font-mono font-bold text-[#E0C58C]">
                        {t.readyTag}
                      </span>
                    )}
                  </div>
                  <div className="p-1.5 bg-[#211B1D] text-[10.5px] font-medium text-[#E8DDC8] truncate">
                    {itemMeta.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
