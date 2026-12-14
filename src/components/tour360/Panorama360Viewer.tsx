import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Glasses,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Minimize2,
  MoveHorizontal,
  Play,
  Pause,
  Info,
  ExternalLink,
  MapPin,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { Language } from '../../data/homepageData';
import {
  isAuthentic360Ready,
  PlaceTour360,
  TourScene,
  TOUR_360_UPCOMING_MESSAGE,
} from '../../data/placesData';
import { getPhotoCredit } from '../../data/photoCredits';
import HeritageImage from '../common/HeritageImage';
import { ShyrdakCorner } from '../KyrgyzOrnament';

export interface Panorama360ViewerProps {
  placeName: string;
  subtitle?: string;
  tour360: PlaceTour360;
  language?: Language;
  heightClassName?: string;
  onOpenPlaceDetail?: () => void;
  openPlaceLabel?: string;
  coordinates?: {
    lat: number;
    lng: number;
    latLabel: string;
    lngLabel: string;
    nearestCity: string;
  };
}

const VIEWER_COPY: Record<
  Language,
  {
    loading: string;
    dragHint: string;
    zoomIn: string;
    zoomOut: string;
    reset: string;
    fullscreen: string;
    exitFullscreen: string;
    autoRotate: string;
    pauseRotate: string;
    heading: string;
    zoomLabel: string;
    readyLabel: string;
    errorTitle: string;
    errorDetail: string;
    creditLabel: string;
    scenesHeading: string;
    mapHeading: string;
    openInGoogleMaps: string;
    panoramaTab: string;
    close: string;
    mapRouteNote: string;
  }
> = {
  KG: {
    loading: '360° панорама жүктөлүүдө...',
    dragHint: 'Айлананы көрүү үчүн сүрөттү сүйрөңүз же манжа менен жылдырыңыз',
    zoomIn: 'Чоңойтуу',
    zoomOut: 'Кичирейтүү',
    reset: 'Баштапкы абал',
    fullscreen: 'Толук экран',
    exitFullscreen: 'Кадимки абал',
    autoRotate: 'Айландыруу',
    pauseRotate: 'Токтотуу',
    heading: 'Багыт',
    zoomLabel: 'Масштаб',
    readyLabel: '360° эквидистанттык панорама',
    errorTitle: '360° панораманы жүктөөдө ката кетти',
    errorDetail:
      'Тандалган панорамалык файл окулбай калды же интернет байланышы үзүлдү.',
    creditLabel: 'Булак',
    scenesHeading: 'Көрүнүш чекиттери (Street View)',
    mapHeading: 'Жайгашкан жери',
    openInGoogleMaps: 'Google Maps-та ачуу',
    panoramaTab: '360° Панорама',
    close: 'Жабуу',
    mapRouteNote:
      'чекити бул географиялык координаттардын айланасындагы виртуалдык Street View маршрутунда жайгашкан.',
  },
  RU: {
    loading: 'Загрузка 360° панорамы...',
    dragHint: 'Перетаскивайте мышью или свайпайте для обзора на 360°',
    zoomIn: 'Приблизить',
    zoomOut: 'Отдалить',
    reset: 'Сбросить камеру',
    fullscreen: 'На весь экран',
    exitFullscreen: 'Обычный режим',
    autoRotate: 'Вращение',
    pauseRotate: 'Пауза',
    heading: 'Азимут',
    zoomLabel: 'Зум',
    readyLabel: '360° сферическая панорама',
    errorTitle: 'Не удалось загрузить 360° панораму',
    errorDetail:
      'Файл панорамы недоступен или возникла ошибка WebGL при отображении.',
    creditLabel: 'Источник',
    scenesHeading: 'Точки обзора (Street View)',
    mapHeading: 'Расположение',
    openInGoogleMaps: 'Открыть в Google Maps',
    panoramaTab: '360° Панорама',
    close: 'Закрыть',
    mapRouteNote:
      'расположена на виртуальном маршруте Street View вокруг этих географических координат.',
  },
  EN: {
    loading: 'Loading 360° panorama...',
    dragHint: 'Drag or swipe across the view to look around in 360°',
    zoomIn: 'Zoom In',
    zoomOut: 'Zoom Out',
    reset: 'Reset View',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit Fullscreen',
    autoRotate: 'Auto Rotate',
    pauseRotate: 'Pause',
    heading: 'Heading',
    zoomLabel: 'Zoom',
    readyLabel: '360° Equirectangular Panorama',
    errorTitle: 'Unable to load 360° panorama',
    errorDetail:
      'The equirectangular image could not be loaded or WebGL rendering was interrupted.',
    creditLabel: 'Source',
    scenesHeading: 'Viewpoints (Street View)',
    mapHeading: 'Location map',
    openInGoogleMaps: 'Open in Google Maps',
    panoramaTab: '360° Panorama',
    close: 'Close',
    mapRouteNote:
      'is positioned along the virtual Street View route near these geographic coordinates.',
  },
};

const MIN_HFOV = 45;
const MAX_HFOV = 120;
const DEFAULT_HFOV = 100;

function normalizeYaw(rawYaw: number): number {
  const mod = ((rawYaw % 360) + 360) % 360;
  return Math.round(mod);
}

export default function Panorama360Viewer({
  placeName,
  subtitle,
  tour360,
  language = 'KG',
  heightClassName = 'h-[44dvh] sm:h-[54dvh] min-h-[280px] max-h-[580px]',
  onOpenPlaceDetail,
  openPlaceLabel,
  coordinates,
}: Panorama360ViewerProps) {
  const t = VIEWER_COPY[language];
  const upcomingMessage = TOUR_360_UPCOMING_MESSAGE[language];

  const scenes: TourScene[] =
    tour360.scenes && tour360.scenes.length > 0
      ? tour360.scenes
      : [
          {
            id: 'main',
            title: tour360.title,
            description: tour360.statusNote,
            previewImage: tour360.previewImage,
            panoramaImage: tour360.panoramaImage,
          },
        ];

  const [activeSceneId, setActiveSceneId] = useState(scenes[0].id);
  const activeScene = scenes.find((s) => s.id === activeSceneId) || scenes[0];
  const hasActiveAuthentic = isAuthentic360Ready({
    ...tour360,
    available: Boolean(activeScene.panoramaImage),
    panoramaImage: activeScene.panoramaImage,
  });

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<Pannellum.Viewer | null>(null);

  const initialYaw = activeScene.initialYaw ?? tour360.initialYaw ?? 0;
  const initialPitch = activeScene.initialPitch ?? tour360.initialPitch ?? 0;
  const initialHfov = activeScene.initialHfov ?? tour360.initialHfov ?? DEFAULT_HFOV;

  const [isLoading, setIsLoading] = useState(hasActiveAuthentic);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [yawDeg, setYawDeg] = useState(() => normalizeYaw(initialYaw));
  const [hfov, setHfov] = useState(initialHfov);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const [isBrowserFullscreen, setIsBrowserFullscreen] = useState(false);
  const [isExpandedFallback, setIsExpandedFallback] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [viewMode, setViewMode] = useState<'panorama' | 'streetview'>('panorama');

  const isFullscreen = isBrowserFullscreen || isExpandedFallback;

  const syncTelemetry = useCallback(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    try {
      setYawDeg(normalizeYaw(viewer.getYaw()));
      setHfov(Math.round(viewer.getHfov()));
    } catch {
      // Viewer tearing down
    }
  }, []);

  useEffect(() => {
    if (!hasActiveAuthentic || !activeScene.panoramaImage) {
      setIsLoading(false);
      setLoadError(null);
      return;
    }

    const host = canvasHostRef.current;
    if (!host || typeof window === 'undefined' || !window.pannellum) {
      setIsLoading(false);
      setLoadError('Pannellum 360° viewer engine is unavailable.');
      return;
    }

    let disposed = false;
    setIsLoading(true);
    setLoadError(null);
    setIsAutoRotating(false);
    setYawDeg(normalizeYaw(initialYaw));
    setHfov(initialHfov);

    let instance: Pannellum.Viewer | null = null;
    try {
      instance = window.pannellum.viewer(host, {
        type: 'equirectangular',
        panorama: activeScene.panoramaImage,
        autoLoad: true,
        showControls: false,
        compass: true,
        draggable: true,
        mouseZoom: true,
        keyboardZoom: true,
        friction: 0.16,
        yaw: initialYaw,
        pitch: initialPitch,
        hfov: initialHfov,
        minHfov: MIN_HFOV,
        maxHfov: MAX_HFOV,
        crossOrigin: 'anonymous',
        strings: {
          loadingLabel: t.loading,
          noPanoramaError: t.errorDetail,
          fileAccessError: t.errorDetail,
          genericWebGLError: t.errorDetail,
        },
      });
      viewerRef.current = instance;

      instance.on('load', () => {
        if (disposed) return;
        setIsLoading(false);
        setLoadError(null);
        syncTelemetry();
      });

      instance.on('error', (errMsg: string) => {
        if (disposed) return;
        setIsLoading(false);
        setLoadError(errMsg || t.errorDetail);
      });

      instance.on('zoomchange', (nextHfov: number) => {
        if (!disposed) setHfov(Math.round(nextHfov));
      });

      instance.on('mouseup', syncTelemetry);
      instance.on('touchend', syncTelemetry);
      instance.on('animatefinished', syncTelemetry);
    } catch (err) {
      setIsLoading(false);
      setLoadError(err instanceof Error ? err.message : t.errorDetail);
    }

    return () => {
      disposed = true;
      viewerRef.current = null;
      if (instance) {
        try {
          instance.destroy();
        } catch {
          // Ignore
        }
      }
      if (host) {
        host.innerHTML = '';
      }
    };
  }, [
    hasActiveAuthentic,
    activeScene.panoramaImage,
    initialYaw,
    initialPitch,
    initialHfov,
    t.loading,
    t.errorDetail,
    syncTelemetry,
  ]);

  useEffect(() => {
    const onFullscreenChange = () => {
      const active = document.fullscreenElement === wrapperRef.current;
      setIsBrowserFullscreen(active);
      setTimeout(() => {
        try {
          viewerRef.current?.resize();
        } catch {
          // Ignore
        }
      }, 60);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isAutoRotating) return;
    const timer = window.setInterval(() => {
      syncTelemetry();
    }, 250);
    return () => window.clearInterval(timer);
  }, [isAutoRotating, syncTelemetry]);

  const handleZoomIn = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const next = Math.max(MIN_HFOV, viewer.getHfov() - 14);
    viewer.setHfov(next, 240);
    setHfov(Math.round(next));
  };

  const handleZoomOut = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const next = Math.min(MAX_HFOV, viewer.getHfov() + 14);
    viewer.setHfov(next, 240);
    setHfov(Math.round(next));
  };

  const handleResetView = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    if (isAutoRotating) {
      viewer.stopAutoRotate();
      setIsAutoRotating(false);
    }
    viewer.lookAt(initialPitch, initialYaw, initialHfov, 450);
    setYawDeg(normalizeYaw(initialYaw));
    setHfov(initialHfov);
  };

  const handleToggleAutoRotate = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    if (isAutoRotating) {
      viewer.stopAutoRotate();
      setIsAutoRotating(false);
    } else {
      viewer.startAutoRotate(-4);
      setIsAutoRotating(true);
    }
  };

  const handleToggleFullscreen = async () => {
    const el = wrapperRef.current;
    if (!el) return;

    if (document.fullscreenElement === el) {
      try {
        await document.exitFullscreen();
      } catch {
        setIsBrowserFullscreen(false);
      }
      return;
    }

    if (isExpandedFallback) {
      setIsExpandedFallback(false);
      setTimeout(() => viewerRef.current?.resize(), 60);
      return;
    }

    if (el.requestFullscreen) {
      try {
        await el.requestFullscreen();
        return;
      } catch {
        // Fallback
      }
    }
    setIsExpandedFallback(true);
    setTimeout(() => viewerRef.current?.resize(), 60);
  };

  const zoomPercent = Math.round(((MAX_HFOV - hfov) / (MAX_HFOV - MIN_HFOV)) * 100 + 100);
  const activeCredit = getPhotoCredit(activeScene.previewImage || tour360.previewImage);

  return (
    <div
      ref={wrapperRef}
      className={
        isExpandedFallback
          ? 'fixed inset-0 z-[70] bg-[#151416] text-[#E8DDC8] flex flex-col'
          : 'rounded-2xl overflow-hidden border border-[#C5A15B]/35 bg-[#151416] text-[#E8DDC8] shadow-2xl flex flex-col'
      }
    >
      {/* Street View Viewport / Placeholder */}
      <div
        className={`relative w-full bg-black select-none touch-none ${
          isFullscreen ? 'flex-1 min-h-[320px]' : heightClassName
        }`}
      >
        {viewMode === 'streetview' ? (
          tour360.hasStreetView === false ? (
            <div className="relative w-full h-full overflow-hidden bg-[#151416] flex flex-col items-center justify-center p-6 text-center">
              <HeritageImage
                src={activeScene.previewImage || tour360.previewImage}
                alt={activeScene.title}
                icon="place"
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/82 to-[#151416]/55" />
              <div className="relative z-10 max-w-md space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#641D29]/85 border border-[#C5A15B]/50 text-[#E0C58C] flex items-center justify-center mx-auto shadow-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#E8DDC8]">
                  {placeName}
                </h4>
                <p className="text-xs sm:text-sm text-[#A99F94] leading-relaxed">
                  {language === 'RU'
                    ? 'Панорама Google Street View для этого высокогорного исторического объекта пока недоступна в открытых базах. Вы можете открыть точное расположение на картах Google:'
                    : language === 'EN'
                    ? 'Google Street View is not currently available for this remote historical location. You can view its real photograph above and open its exact coordinates on Google Maps:'
                    : 'Бул бийик тоолуу тарыхый жай үчүн Google Street View панорамасы азырынча жеткиликтүү эмес. Чыныгы сүрөтүн жогорудан көрүп, так жайгашкан жерин Google Карты аркылуу ача аласыз:'}
                </p>
                <a
                  href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${tour360.googleLat || coordinates?.lat || 42.7464},${tour360.googleLng || coordinates?.lng || 75.2503}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl royal-glass-btn-gold text-xs font-semibold shadow-lg cursor-pointer"
                >
                  <span>{t.openInGoogleMaps}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full">
              <iframe
                title={`${placeName} — Google Maps Street View`}
                src={`https://maps.google.com/maps?q=&layer=c&cbll=${tour360.googleLat || coordinates?.lat || 42.7464},${tour360.googleLng || coordinates?.lng || 75.2503}&cbp=12,0,0,0,0&output=svembed`}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              />
              <div className="absolute top-3 right-3 z-30">
                <a
                  href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${tour360.googleLat || coordinates?.lat || 42.7464},${tour360.googleLng || coordinates?.lng || 75.2503}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#641D29] text-[#E8DDC8] border border-[#C5A15B]/50 text-xs font-semibold shadow-lg hover:bg-[#3D141B] transition-colors"
                >
                  <span>{t.openInGoogleMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )
        ) : hasActiveAuthentic && activeScene.panoramaImage && !loadError ? (
          <div
            ref={canvasHostRef}
            className="kg-pannellum-host w-full h-full"
            aria-label={`${placeName} — ${t.readyLabel}`}
          />
        ) : (
          <div className="relative w-full h-full overflow-hidden bg-[#151416]">
            <HeritageImage
              src={activeScene.previewImage || tour360.previewImage}
              alt={activeScene.title}
              icon="place"
              className="w-full h-full object-cover opacity-55"
            />
            <ShyrdakCorner className="pointer-events-none absolute top-0 left-0 w-10 h-10 opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/75 to-[#151416]/40" />

            <div className="absolute inset-0 z-10 p-5 sm:p-8 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#641D29]/75 border border-[#C5A15B]/55 text-[#E0C58C] flex items-center justify-center shadow-lg mb-3 backdrop-blur-md">
                <Glasses className="w-6 h-6" />
              </div>

              <div className="text-[11px] font-mono uppercase tracking-widest text-[#E0C58C] mb-1">
                {activeScene.title}
              </div>

              <h3 className="font-serif text-lg sm:text-2xl font-bold text-[#F6F1E7] max-w-xl">
                {placeName}
              </h3>

              <div className="mt-2.5 px-3.5 py-1.5 rounded-xl bg-[#211B1D]/88 border border-[#C5A15B]/40 backdrop-blur-md">
                <p className="font-serif text-sm sm:text-base font-semibold text-[#E0C58C]">
                  {loadError ? t.errorTitle : upcomingMessage}
                </p>
              </div>

              <p className="mt-2 text-xs sm:text-sm text-[#A99F94] max-w-lg leading-relaxed">
                {loadError ? t.errorDetail : activeScene.description || tour360.statusNote}
              </p>

              {onOpenPlaceDetail && openPlaceLabel && (
                <button
                  type="button"
                  onClick={onOpenPlaceDetail}
                  className="mt-4 min-h-[40px] px-4 py-2 rounded-xl royal-glass-btn-gold text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{openPlaceLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Top-left Scene & Place Metadata Ribbon */}
        <div className="pointer-events-none absolute top-3 left-3 right-16 flex flex-wrap items-center gap-2 z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#151416]/82 border border-[#C5A15B]/40 backdrop-blur-md text-[11px] sm:text-xs font-semibold text-[#E0C58C] shadow">
            <Glasses className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {placeName} · {activeScene.title}
            </span>
          </div>

          {coordinates && (
            <button
              type="button"
              onClick={() => setShowMapModal(true)}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#211B1D]/88 border border-[#C5A15B]/40 hover:bg-[#641D29] backdrop-blur-md text-[11px] font-semibold text-[#E8DDC8] shadow transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E0C58C]" />
              <span>{coordinates.nearestCity || t.mapHeading}</span>
            </button>
          )}
        </div>

        {/* Loading Overlay */}
        {isLoading && hasActiveAuthentic && (
          <div className="absolute inset-0 z-20 bg-[#151416]/90 backdrop-blur-sm flex flex-col items-center justify-center gap-3 p-6 text-center">
            <div
              aria-hidden="true"
              className="w-9 h-9 rounded-full border-2 border-[#C5A15B] border-t-transparent animate-spin"
            />
            <p className="text-xs sm:text-sm font-medium text-[#E8DDC8]">{t.loading}</p>
          </div>
        )}

        {/* Gesture Instruction */}
        {!isLoading && hasActiveAuthentic && !loadError && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-20 px-3.5 py-1.5 rounded-xl bg-[#151416]/78 border border-[#C5A15B]/30 backdrop-blur-md text-[11px] sm:text-xs text-[#E8DDC8] flex items-center gap-2 max-w-[92%] shadow">
            <MoveHorizontal className="w-3.5 h-3.5 text-[#E0C58C] shrink-0" />
            <span className="truncate">{t.dragHint}</span>
          </div>
        )}
      </div>

      {/* Street View Viewpoints Selector Ribbon (Connected Scenes) */}
      {scenes.length > 1 && (
        <div className="px-3 sm:px-5 py-2.5 bg-[#151416] border-t border-[#C5A15B]/20 flex items-center gap-2 overflow-x-auto chat-scroll">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-[#E0C58C] whitespace-nowrap shrink-0 mr-1">
            {t.scenesHeading}:
          </span>
          {scenes.map((scene, idx) => {
            const isActive = scene.id === activeSceneId;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => setActiveSceneId(scene.id)}
                className={`group inline-flex items-center gap-2 min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-[#641D29] text-[#E8DDC8] border border-[#C5A15B]/60 shadow'
                    : 'bg-[#211B1D]/80 text-[#A99F94] border border-[#C5A15B]/20 hover:text-[#E8DDC8] hover:border-[#C5A15B]/40'
                }`}
              >
                <span className="w-5 h-5 rounded-md overflow-hidden shrink-0 bg-black border border-[#C5A15B]/30">
                  <HeritageImage
                    src={scene.previewImage}
                    alt={scene.title}
                    compact
                    className="w-full h-full object-cover"
                  />
                </span>
                <span>
                  0{idx + 1}. {scene.title}
                </span>
                {idx < scenes.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-[#E0C58C]/60 ml-0.5" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Royal Heritage Viewer Controls Bar */}
      <div className="px-3.5 sm:px-5 py-3 border-t border-[#C5A15B]/25 bg-[#211B1D] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center rounded-xl bg-[#151416] border border-[#C5A15B]/30 p-0.5">
          <button
            type="button"
            onClick={() => setViewMode('panorama')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'panorama'
                ? 'bg-[#641D29] text-[#E8DDC8] shadow'
                : 'text-[#A99F94] hover:text-[#E8DDC8]'
            }`}
          >
            {t.panoramaTab}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('streetview')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'streetview'
                ? 'bg-[#641D29] text-[#E8DDC8] shadow'
                : 'text-[#A99F94] hover:text-[#E8DDC8]'
            }`}
          >
            Google Street View
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#E0C58C] tabular-nums">
          <span>
            {t.heading}: {yawDeg}°
          </span>
          <span aria-hidden="true" className="text-[#C5A15B]/40">
            |
          </span>
          <span>
            {t.zoomLabel}: {zoomPercent}%
          </span>
          {activeCredit && (
            <span className="hidden md:inline font-sans text-[11px] text-[#A99F94]">
              · {activeCredit.sourceName} ({activeCredit.author})
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label={t.zoomIn}
            title={t.zoomIn}
            className="royal-glass-btn min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
          >
            <ZoomIn className="w-4 h-4 text-[#E0C58C]" />
            <span className="hidden sm:inline">{t.zoomIn}</span>
          </button>

          <button
            type="button"
            onClick={handleZoomOut}
            aria-label={t.zoomOut}
            title={t.zoomOut}
            className="royal-glass-btn min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
          >
            <ZoomOut className="w-4 h-4 text-[#E0C58C]" />
            <span className="hidden sm:inline">{t.zoomOut}</span>
          </button>

          {hasActiveAuthentic && (
            <button
              type="button"
              onClick={handleToggleAutoRotate}
              aria-label={isAutoRotating ? t.pauseRotate : t.autoRotate}
              title={isAutoRotating ? t.pauseRotate : t.autoRotate}
              className="royal-glass-btn min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
            >
              {isAutoRotating ? (
                <Pause className="w-4 h-4 text-[#E0C58C]" />
              ) : (
                <Play className="w-4 h-4 text-[#E0C58C]" />
              )}
              <span className="hidden md:inline">
                {isAutoRotating ? t.pauseRotate : t.autoRotate}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleResetView}
            aria-label={t.reset}
            title={t.reset}
            className="royal-glass-btn min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
          >
            <RotateCcw className="w-4 h-4 text-[#E0C58C]" />
            <span className="hidden sm:inline">{t.reset}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleToggleFullscreen()}
            aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen}
            title={isFullscreen ? t.exitFullscreen : t.fullscreen}
            className="royal-glass-btn-gold min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? t.exitFullscreen : t.fullscreen}
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Location Map Modal when coordinates are opened */}
      {showMapModal && coordinates && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.mapHeading}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowMapModal(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[#C5A15B]/35 bg-[#151416] p-5 sm:p-6 text-[#E8DDC8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#C5A15B]/20">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#E0C58C]" />
                <h3 className="font-serif text-lg font-bold">{placeName} · {t.mapHeading}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowMapModal(false)}
                className="w-8 h-8 rounded-lg bg-[#211B1D] border border-[#C5A15B]/30 hover:bg-[#641D29] flex items-center justify-center text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-[#211B1D] border border-[#C5A15B]/20 space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#E0C58C]">
                  <MapPin className="w-4 h-4 text-[#C5A15B]" />
                  <span>{coordinates.nearestCity}</span>
                </div>
                <div className="font-mono text-sm tabular-nums text-[#F6F1E7]">
                  {coordinates.latLabel}, {coordinates.lngLabel}
                </div>
              </div>

              <div className="text-xs text-[#A99F94] leading-relaxed">
                {activeScene.title} {t.mapRouteNote}
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowMapModal(false)}
                className="royal-glass-btn-gold px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
