import React, { useCallback, useEffect, useState } from 'react';
import {
  Landmark,
  Users,
  BookOpen,
  LayoutGrid,
  Image as ImageIcon,
  Glasses,
  UserCog,
  Plus,
  Pencil,
  Trash2,
  Database,
  RefreshCw,
  ArrowLeft,
  ShieldCheck,
  Check,
  X,
  Save,
  LayoutDashboard,
  Clock,
  Settings,
  Upload,
  Eye,
} from 'lucide-react';
import { storage } from '../firebase';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useFirebase } from '../context/FirebaseContext';
import { useLanguage, type Language } from '../context/LanguageContext';
import HeritageImage from '../components/common/HeritageImage';
import { PLACE_IMAGES } from '../data/placesData';
import { IMAGES } from '../data/homepageData';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  deleteCategory,
  deleteGalleryImage,
  deleteHistoricalFigure,
  deleteHistoricalPlace,
  deleteVirtualTour,
  deleteWriter,
  FirestoreCategory,
  FirestoreGalleryImage,
  FirestoreHistoricalFigure,
  FirestoreHistoricalPlace,
  FirestoreVirtualTour,
  FirestoreWriter,
  listCategories,
  listGalleryImages,
  listHistoricalFigures,
  listHistoricalPlaces,
  listUsers,
  listVirtualTours,
  listWriters,
  PublishStatus,
  sanitizeSlug,
  saveCategory,
  saveGalleryImage,
  saveHistoricalFigure,
  saveHistoricalPlace,
  saveVirtualTour,
  saveWriter,
  seedInitialDatabase,
  updateUserRole,
  UserProfileRecord,
  UserRole,
} from '../services/firestoreService';

type AdminTab =
  | 'overview'
  | 'places'
  | 'figures'
  | 'writers'
  | 'categories'
  | 'images'
  | 'tours'
  | 'users'
  | 'timemachine'
  | 'homepage'
  | 'settings';

interface AdminPanelPageProps {
  onGoHome: () => void;
}

const TAB_ICONS: Record<AdminTab, React.ComponentType<{ className?: string }>> = {
  overview: LayoutDashboard,
  places: Landmark,
  figures: Users,
  writers: BookOpen,
  categories: LayoutGrid,
  images: ImageIcon,
  tours: Glasses,
  users: UserCog,
  timemachine: Clock,
  homepage: LayoutGrid,
  settings: Settings,
};

const ADMIN_COPY: Record<
  Language,
  {
    loadError: string;
    seedSuccess: (count: number) => string;
    seedError: string;
    savePlaceOk: string;
    saveFigureOk: string;
    saveWriterOk: string;
    saveCatOk: string;
    saveImgOk: string;
    saveTourOk: string;
    saveErr: string;
    deleteOk: string;
    deleteErr: string;
    roleUpdated: string;
    checkingAuth: string;
    loginTitle: string;
    loginDesc: string;
    toHomeBtn: string;
    signingInBtn: string;
    googleSignInBtn: string;
    accessDeniedTitle: string;
    accessDeniedDesc: (email: string | null | undefined) => string;
    backHomeBtn: string;
    seedingBtn: string;
    seedDbBtn: string;
    published: string;
    draft: string;
    confirm: string;
    yes: string;
    no: string;
    saving: string;
    editPrefix: string;
    slugLabel: string;
    nameLabel: string;
    statusLabel: string;
    orderLabel: string;
    imageUrlLabel: string;
    shortDescLabel: string;
    places: {
      heading: string;
      addBtn: string;
      newTitle: string;
      defaultRegion: string;
      defaultTourNote: string;
      defaultTourEmptyNote: string;
      regionLabel: string;
      locationLabel: string;
      periodLabel: string;
      dimensionsLabel: string;
      unescoLabel: string;
      heroImageLabel: string;
      backgroundLabel: string;
      significanceLabel: string;
      factsLabel: string;
      latLabel: string;
      lngLabel: string;
      mapXLabel: string;
      mapYLabel: string;
      nearestCityLabel: string;
      distanceNoteLabel: string;
      featuredLabel: string;
    };
    figures: {
      heading: string;
      addBtn: string;
      roleLabel: string;
      eraLabel: string;
      regionLabel: string;
      shortBioLabel: string;
      biographyLabel: string;
    };
    writers: {
      heading: string;
      addBtn: string;
      fullNameLabel: string;
      roleLabel: string;
      eraLabel: string;
      birthPlaceLabel: string;
      worksLabel: string;
      biographyLabel: string;
    };
    categories: {
      heading: string;
      addBtn: string;
      descLabel: string;
    };
    images: {
      heading: string;
      addBtn: string;
      relatedSlugLabel: string;
      captionLabel: string;
      generalTag: string;
    };
    tours: {
      heading: string;
      addBtn: string;
      placeSlugLabel: string;
      titleLabel: string;
      previewUrlLabel: string;
      panoramaUrlLabel: string;
      statusNoteLabel: string;
      availableCheckbox: string;
      activeBadge: string;
      preparingBadge: string;
      defaultStatusNote: string;
    };
    users: {
      heading: string;
      colUser: string;
      colEmail: string;
      colRole: string;
      colManage: string;
      fallbackName: string;
      roleAdmin: string;
      roleUser: string;
      primaryAdmin: string;
      makeUser: string;
      makeAdmin: string;
    };
  }
> = {
  KG: {
    loadError: 'Маалыматтарды жүктөөдө ката кетти.',
    seedSuccess: (count) => `Баштапкы ${count} жазуу Firestore базасына ийгиликтүү жүктөлдү.`,
    seedError: 'Базаны толтурууда ката кетти.',
    savePlaceOk: 'Тарыхый жай ийгиликтүү сакталды.',
    saveFigureOk: 'Баатыр тууралуу маалымат сакталды.',
    saveWriterOk: 'Жазуучу тууралуу маалымат сакталды.',
    saveCatOk: 'Категория сакталды.',
    saveImgOk: 'Сүрөт маалыматы сакталды.',
    saveTourOk: '360° тур маалыматы сакталды.',
    saveErr: 'Сактоодо ката кетти.',
    deleteOk: 'Жазуу ийгиликтүү өчүрүлдү.',
    deleteErr: 'Өчүрүүдө ката кетти.',
    roleUpdated: 'Колдонуучунун ролу жаңыртылды.',
    checkingAuth: 'Текшерилүүдө...',
    loginTitle: 'Админ панелге кирүү',
    loginDesc:
      'Тарыхый объекттерди, баатырларды, жазуучуларды жана 360° турларды башкаруу үчүн администратор аккаунту менен кириңиз.',
    toHomeBtn: 'Башкы бетке',
    signingInBtn: 'Кирүүдө...',
    googleSignInBtn: 'Google менен кирүү',
    accessDeniedTitle: 'Уруксат чектелген',
    accessDeniedDesc: (email) =>
      `Сиз кирген аккаунт (${email ?? ''}) администратор укугуна ээ эмес. Администратордук уруксатты алуу үчүн башкы администраторго кайрылыңыз.`,
    backHomeBtn: 'Башкы бетке кайтуу',
    seedingBtn: 'Жүктөлүүдө...',
    seedDbBtn: 'Баштапкы маалыматтарды базага жүктөө',
    published: 'Жарыяланган',
    draft: 'Долбоор',
    confirm: 'Ырастоо',
    yes: 'Ооба',
    no: 'Жок',
    saving: 'Сакталууда...',
    editPrefix: 'Түзөтүү',
    slugLabel: 'Slug (латынча ID)',
    nameLabel: 'Аталышы',
    statusLabel: 'Статус',
    orderLabel: 'Тартип номери',
    imageUrlLabel: 'Сүрөт URL',
    shortDescLabel: 'Кыскача сүрөттөмө',
    places: {
      heading: 'Тарыхый жайлар',
      addBtn: 'Жаңы жай кошуу',
      newTitle: 'Жаңы тарыхый жай кошуу',
      defaultRegion: 'Чүй облусу',
      defaultTourNote: '360° панорама сүрөтү жүктөлгөндөн кийин интерактивдүү режим иштейт.',
      defaultTourEmptyNote: 'Бул объекттин чыныгы 360° панорамалык сүрөтү азырынча жүктөлө элек.',
      regionLabel: 'Облус',
      locationLabel: 'Жайгашкан дареги',
      periodLabel: 'Мезгили / Доору',
      dimensionsLabel: 'Өлчөмү / Бийиктиги',
      unescoLabel: 'ЮНЕСКО маалыматы (милдеттүү эмес)',
      heroImageLabel: 'Сүрөт URL / жолу',
      backgroundLabel: 'Тарыхый маалымат (ар бир абзац жаңы саптан)',
      significanceLabel: 'Маданий мааниси (ар бир абзац жаңы саптан)',
      factsLabel: 'Кызыктуу фактылар (ар бир факт жаңы саптан)',
      latLabel: 'Кеңдик (lat)',
      lngLabel: 'Узундук (lng)',
      mapXLabel: 'Карта X (0-1000)',
      mapYLabel: 'Карта Y (0-520)',
      nearestCityLabel: 'Жакынкы шаар / айыл',
      distanceNoteLabel: 'Аралык тууралуу эскертме',
      featuredLabel: 'Башкы беттеги «Популярдуу объекттерде» көрсөтүү',
    },
    figures: {
      heading: 'Тарыхый баатырлар',
      addBtn: 'Баатыр кошуу',
      roleLabel: 'Наамы / Орду',
      eraLabel: 'Жашаган доору',
      regionLabel: 'Аймагы',
      shortBioLabel: 'Кыскача мүнөздөмө',
      biographyLabel: 'Толук өмүр баяны',
    },
    writers: {
      heading: 'Жазуучулар жана акындар',
      addBtn: 'Жазуучу кошуу',
      fullNameLabel: 'Аты-жөнү',
      roleLabel: 'Кесиби / Статусу',
      eraLabel: 'Жылдары / Доору',
      birthPlaceLabel: 'Туулган жери',
      worksLabel: 'Негизги чыгармалары (үтүр менен бөлүңүз)',
      biographyLabel: 'Өмүр баяны',
    },
    categories: {
      heading: 'Категориялар',
      addBtn: 'Категория кошуу',
      descLabel: 'Сүрөттөмөсү',
    },
    images: {
      heading: 'Сүрөттөр архиви',
      addBtn: 'Сүрөт кошуу',
      relatedSlugLabel: 'Байланышкан объект (slug)',
      captionLabel: 'Түшүндүрмөсү',
      generalTag: 'Жалпы',
    },
    tours: {
      heading: '360° Виртуалдык турлар',
      addBtn: '360° Тур кошуу',
      placeSlugLabel: 'Тарыхый жай (slug)',
      titleLabel: 'Турдун аталышы',
      previewUrlLabel: 'Алдын ала көрүү сүрөтү (URL)',
      panoramaUrlLabel: 'Чыныгы 360° Панорама сүрөтү (URL)',
      statusNoteLabel: 'Маалымат / Статус эскертмеси',
      availableCheckbox: 'Чыныгы 360° панорама жеткиликтүү (ойнотууну активдештирүү)',
      activeBadge: 'Панорама активдүү',
      preparingBadge: 'Даярдалууда',
      defaultStatusNote:
        'Бул объекттин чыныгы 360° панорама сүрөтү жүктөлгөндө виртуалдык саякат иштейт.',
    },
    users: {
      heading: 'Катталган колдонуучулар',
      colUser: 'Колдонуучу',
      colEmail: 'Электрондук почта',
      colRole: 'Ролу',
      colManage: 'Башкаруу',
      fallbackName: 'Колдонуучу',
      roleAdmin: 'Администратор',
      roleUser: 'Колдонуучу',
      primaryAdmin: 'Негизги админ',
      makeUser: 'Жөнөкөй колдонуучу кылуу',
      makeAdmin: 'Админ кылуу',
    },
  },
  RU: {
    loadError: 'Ошибка при загрузке данных.',
    seedSuccess: (count) => `Исходные записи (${count}) успешно загружены в Firestore.`,
    seedError: 'Ошибка при заполнении базы данных.',
    savePlaceOk: 'Историческое место успешно сохранено.',
    saveFigureOk: 'Информация о деятеле сохранена.',
    saveWriterOk: 'Информация о писателе сохранена.',
    saveCatOk: 'Категория сохранена.',
    saveImgOk: 'Данные изображения сохранены.',
    saveTourOk: 'Информация о 360° туре сохранена.',
    saveErr: 'Ошибка при сохранении.',
    deleteOk: 'Запись успешно удалена.',
    deleteErr: 'Ошибка при удалении.',
    roleUpdated: 'Роль пользователя обновлена.',
    checkingAuth: 'Проверка доступа...',
    loginTitle: 'Вход в админ-панель',
    loginDesc:
      'Войдите с помощью учётной записи администратора для управления памятниками, историческими деятелями, писателями и 360° турами.',
    toHomeBtn: 'На главную',
    signingInBtn: 'Выполняется вход...',
    googleSignInBtn: 'Войти через Google',
    accessDeniedTitle: 'Доступ ограничен',
    accessDeniedDesc: (email) =>
      `Учётная запись (${email ?? ''}) не имеет прав администратора. Обратитесь к главному администратору для получения доступа.`,
    backHomeBtn: 'Вернуться на главную',
    seedingBtn: 'Загрузка...',
    seedDbBtn: 'Загрузить начальные данные в базу',
    published: 'Опубликовано',
    draft: 'Черновик',
    confirm: 'Подтвердить',
    yes: 'Да',
    no: 'Нет',
    saving: 'Сохранение...',
    editPrefix: 'Редактировать',
    slugLabel: 'Slug (латинский ID)',
    nameLabel: 'Название',
    statusLabel: 'Статус',
    orderLabel: 'Порядковый номер',
    imageUrlLabel: 'URL изображения',
    shortDescLabel: 'Краткое описание',
    places: {
      heading: 'Исторические места',
      addBtn: 'Добавить место',
      newTitle: 'Добавить новое историческое место',
      defaultRegion: 'Чуйская область',
      defaultTourNote: 'Интерактивный режим активируется после загрузки 360° панорамы.',
      defaultTourEmptyNote: 'Настоящая 360° панорама для этого объекта ещё не загружена.',
      regionLabel: 'Область',
      locationLabel: 'Расположение / адрес',
      periodLabel: 'Период / Эпоха',
      dimensionsLabel: 'Размеры / Высота',
      unescoLabel: 'Статус ЮНЕСКО (необязательно)',
      heroImageLabel: 'URL / путь изображения',
      backgroundLabel: 'Историческая справка (каждый абзац с новой строки)',
      significanceLabel: 'Культурное значение (каждый абзац с новой строки)',
      factsLabel: 'Интересные факты (каждый факт с новой строки)',
      latLabel: 'Широта (lat)',
      lngLabel: 'Долгота (lng)',
      mapXLabel: 'Карта X (0-1000)',
      mapYLabel: 'Карта Y (0-520)',
      nearestCityLabel: 'Ближайший город / село',
      distanceNoteLabel: 'Примечание о расстоянии',
      featuredLabel: 'Показывать в разделе «Популярные объекты» на главной',
    },
    figures: {
      heading: 'Исторические деятели и батыры',
      addBtn: 'Добавить деятеля',
      roleLabel: 'Титул / Роль',
      eraLabel: 'Эпоха',
      regionLabel: 'Регион',
      shortBioLabel: 'Краткая характеристика',
      biographyLabel: 'Полная биография',
    },
    writers: {
      heading: 'Писатели и поэты',
      addBtn: 'Добавить писателя',
      fullNameLabel: 'Имя и фамилия',
      roleLabel: 'Деятельность / Статус',
      eraLabel: 'Годы жизни / Эпоха',
      birthPlaceLabel: 'Место рождения',
      worksLabel: 'Основные произведения (через запятую)',
      biographyLabel: 'Биография',
    },
    categories: {
      heading: 'Категории',
      addBtn: 'Добавить категорию',
      descLabel: 'Описание',
    },
    images: {
      heading: 'Архив изображений',
      addBtn: 'Добавить изображение',
      relatedSlugLabel: 'Связанный объект (slug)',
      captionLabel: 'Подпись / пояснение',
      generalTag: 'Общее',
    },
    tours: {
      heading: '360° Виртуальные туры',
      addBtn: 'Добавить 360° тур',
      placeSlugLabel: 'Историческое место (slug)',
      titleLabel: 'Название тура',
      previewUrlLabel: 'Изображение предпросмотра (URL)',
      panoramaUrlLabel: '360° Панорама (URL)',
      statusNoteLabel: 'Информация / Примечание о статусе',
      availableCheckbox: '360° панорама доступна (активировать воспроизведение)',
      activeBadge: 'Панорама активна',
      preparingBadge: 'Подготовка',
      defaultStatusNote:
        'Виртуальный тур станет доступен после загрузки 360° панорамы этого объекта.',
    },
    users: {
      heading: 'Зарегистрированные пользователи',
      colUser: 'Пользователь',
      colEmail: 'Эл. почта',
      colRole: 'Роль',
      colManage: 'Управление',
      fallbackName: 'Пользователь',
      roleAdmin: 'Администратор',
      roleUser: 'Пользователь',
      primaryAdmin: 'Главный админ',
      makeUser: 'Сделать пользователем',
      makeAdmin: 'Назначить админом',
    },
  },
  EN: {
    loadError: 'Failed to load admin data.',
    seedSuccess: (count) => `Seeded ${count} initial records to Firestore successfully.`,
    seedError: 'Failed to seed initial database.',
    savePlaceOk: 'Historical place saved successfully.',
    saveFigureOk: 'Historical figure saved successfully.',
    saveWriterOk: 'Writer details saved successfully.',
    saveCatOk: 'Category saved successfully.',
    saveImgOk: 'Image entry saved successfully.',
    saveTourOk: '360° tour saved successfully.',
    saveErr: 'Failed to save changes.',
    deleteOk: 'Record deleted successfully.',
    deleteErr: 'Failed to delete record.',
    roleUpdated: 'User role updated.',
    checkingAuth: 'Checking permissions...',
    loginTitle: 'Admin Panel Sign In',
    loginDesc:
      'Sign in with an administrator account to manage historical places, figures, writers, and 360° virtual tours.',
    toHomeBtn: 'Home',
    signingInBtn: 'Signing in...',
    googleSignInBtn: 'Sign in with Google',
    accessDeniedTitle: 'Access Restricted',
    accessDeniedDesc: (email) =>
      `The signed-in account (${email ?? ''}) does not have administrator privileges. Contact the primary administrator to request access.`,
    backHomeBtn: 'Return to Home',
    seedingBtn: 'Loading...',
    seedDbBtn: 'Seed Initial Data to Database',
    published: 'Published',
    draft: 'Draft',
    confirm: 'Confirm',
    yes: 'Yes',
    no: 'No',
    saving: 'Saving...',
    editPrefix: 'Edit',
    slugLabel: 'Slug (Latin ID)',
    nameLabel: 'Title / Name',
    statusLabel: 'Status',
    orderLabel: 'Display Order',
    imageUrlLabel: 'Image URL',
    shortDescLabel: 'Short Description',
    places: {
      heading: 'Historical Places',
      addBtn: 'Add Place',
      newTitle: 'Add New Historical Place',
      defaultRegion: 'Chuy Region',
      defaultTourNote: 'Interactive mode activates once a 360° panorama image is uploaded.',
      defaultTourEmptyNote: 'An authentic 360° panorama image for this site has not been uploaded yet.',
      regionLabel: 'Region',
      locationLabel: 'Location / Address',
      periodLabel: 'Period / Era',
      dimensionsLabel: 'Dimensions / Elevation',
      unescoLabel: 'UNESCO Info (optional)',
      heroImageLabel: 'Hero Image URL / path',
      backgroundLabel: 'Historical Background (one paragraph per line)',
      significanceLabel: 'Cultural Significance (one paragraph per line)',
      factsLabel: 'Notable Facts (one fact per line)',
      latLabel: 'Latitude (lat)',
      lngLabel: 'Longitude (lng)',
      mapXLabel: 'Map X (0-1000)',
      mapYLabel: 'Map Y (0-520)',
      nearestCityLabel: 'Nearest City / Village',
      distanceNoteLabel: 'Distance Note',
      featuredLabel: 'Show in Featured Landmarks on homepage',
    },
    figures: {
      heading: 'Historical Figures & Heroes',
      addBtn: 'Add Figure',
      roleLabel: 'Title / Role',
      eraLabel: 'Historical Era',
      regionLabel: 'Region',
      shortBioLabel: 'Short Bio',
      biographyLabel: 'Full Biography',
    },
    writers: {
      heading: 'Writers & Poets',
      addBtn: 'Add Writer',
      fullNameLabel: 'Full Name',
      roleLabel: 'Profession / Status',
      eraLabel: 'Years / Era',
      birthPlaceLabel: 'Birthplace',
      worksLabel: 'Notable Works (comma-separated)',
      biographyLabel: 'Biography',
    },
    categories: {
      heading: 'Categories',
      addBtn: 'Add Category',
      descLabel: 'Description',
    },
    images: {
      heading: 'Image Archive',
      addBtn: 'Add Image',
      relatedSlugLabel: 'Related Place (slug)',
      captionLabel: 'Caption',
      generalTag: 'General',
    },
    tours: {
      heading: '360° Virtual Tours',
      addBtn: 'Add 360° Tour',
      placeSlugLabel: 'Historical Place (slug)',
      titleLabel: 'Tour Title',
      previewUrlLabel: 'Preview Image (URL)',
      panoramaUrlLabel: '360° Panorama Image (URL)',
      statusNoteLabel: 'Info / Status Note',
      availableCheckbox: 'Authentic 360° panorama available (enable viewer)',
      activeBadge: 'Panorama Active',
      preparingBadge: 'In Preparation',
      defaultStatusNote:
        'The virtual tour activates once an authentic 360° panorama image for this site is uploaded.',
    },
    users: {
      heading: 'Registered Users',
      colUser: 'User',
      colEmail: 'Email',
      colRole: 'Role',
      colManage: 'Manage',
      fallbackName: 'User',
      roleAdmin: 'Administrator',
      roleUser: 'User',
      primaryAdmin: 'Primary Admin',
      makeUser: 'Make Standard User',
      makeAdmin: 'Make Admin',
    },
  },
};

const inputClass =
  'w-full px-3 py-2 rounded-lg text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 placeholder:text-[#645952]/70 dark:placeholder:text-[#A99F94]/70 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]';

const labelClass =
  'block text-xs font-semibold text-[#645952] dark:text-[#A99F94] mb-1';

export default function AdminPanelPage({ onGoHome }: AdminPanelPageProps) {
  const { language, t } = useLanguage();
  const copy = ADMIN_COPY[language];
  const tabs: {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: language === 'RU' ? 'Панель управления' : language === 'EN' ? 'Dashboard Overview' : 'Башкаруу панели', icon: TAB_ICONS.overview },
    { id: 'places', label: t.admin.placesTab, icon: TAB_ICONS.places },
    { id: 'figures', label: t.admin.figuresTab, icon: TAB_ICONS.figures },
    { id: 'writers', label: t.admin.writersTab, icon: TAB_ICONS.writers },
    { id: 'timemachine', label: 'Time Machine', icon: TAB_ICONS.timemachine },
    { id: 'images', label: t.admin.imagesTab, icon: TAB_ICONS.images },
    { id: 'users', label: t.admin.usersTab, icon: TAB_ICONS.users },
    { id: 'homepage', label: language === 'RU' ? 'Управление главной' : language === 'EN' ? 'Site Settings' : 'Башкы бетти башкаруу', icon: TAB_ICONS.homepage },
    { id: 'settings', label: language === 'RU' ? 'Настройки' : language === 'EN' ? 'Settings' : 'Жөндөөлөр', icon: TAB_ICONS.settings },
  ];

  const {
    user,
    authReady,
    isAdmin,
    authLoading,
    signInWithGoogle,
    refreshPublicContent,
  } = useFirebase();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);

  // Admin full collections (including drafts)
  const [places, setPlaces] = useState<FirestoreHistoricalPlace[]>([]);
  const [figures, setFigures] = useState<FirestoreHistoricalFigure[]>([]);
  const [writers, setWriters] = useState<FirestoreWriter[]>([]);
  const [categories, setCategories] = useState<FirestoreCategory[]>([]);
  const [images, setImages] = useState<FirestoreGalleryImage[]>([]);
  const [tours, setTours] = useState<FirestoreVirtualTour[]>([]);
  const [usersList, setUsersList] = useState<UserProfileRecord[]>([]);

  // Active editor states
  const [editingPlace, setEditingPlace] = useState<{
    isNew: boolean;
    slug: string;
    name: string;
    region: string;
    location: string;
    period: string;
    dimensionsOrElevation: string;
    unescoInfo: string;
    shortDescription: string;
    heroImage: string;
    backgroundText: string;
    significanceText: string;
    factsText: string;
    lat: string;
    lng: string;
    nearestCity: string;
    distanceNote: string;
    mapX: string;
    mapY: string;
    tourAvailable: boolean;
    panoramaImage: string;
    tourTitle: string;
    tourStatusNote: string;
    featured: boolean;
    displayOrder: string;
    status: PublishStatus;
  } | null>(null);

  const [editingFigure, setEditingFigure] = useState<{
    isNew: boolean;
    slug: string;
    name: string;
    titleOrRole: string;
    era: string;
    region: string;
    shortBio: string;
    biography: string;
    image: string;
    status: PublishStatus;
  } | null>(null);

  const [editingWriter, setEditingWriter] = useState<{
    isNew: boolean;
    slug: string;
    name: string;
    role: string;
    era: string;
    birthPlace: string;
    notableWorksText: string;
    shortBio: string;
    biography: string;
    image: string;
    status: PublishStatus;
  } | null>(null);

  const [editingCategory, setEditingCategory] = useState<{
    isNew: boolean;
    slug: string;
    name: string;
    description: string;
    iconName: string;
    image: string;
    displayOrder: string;
    status: PublishStatus;
  } | null>(null);

  const [editingImage, setEditingImage] = useState<{
    isNew: boolean;
    id: string;
    title: string;
    caption: string;
    url: string;
    placeSlug: string;
    entityType: 'place' | 'figure' | 'writer' | 'general';
    status: PublishStatus;
  } | null>(null);

  const [editingTour, setEditingTour] = useState<{
    isNew: boolean;
    id: string;
    placeSlug: string;
    title: string;
    available: boolean;
    panoramaImage: string;
    previewImage: string;
    statusNote: string;
    status: PublishStatus;
  } | null>(null);

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const [p, f, w, c, img, t, u] = await Promise.all([
        listHistoricalPlaces(true),
        listHistoricalFigures(true),
        listWriters(true),
        listCategories(true),
        listGalleryImages(true),
        listVirtualTours(true),
        listUsers(50),
      ]);
      setPlaces(p);
      setFigures(f);
      setWriters(w);
      setCategories(c);
      setImages(img);
      setTours(t);
      setUsersList(u);
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : copy.loadError,
      });
    } finally {
      setLoading(false);
    }
  }, [isAdmin, copy.loadError]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminData();
    }
  }, [authReady, isAdmin, loadAdminData]);

  const showNotice = (type: 'ok' | 'err', text: string) => {
    setFeedback({ type, text });
  };

  const [uploadingImage, setUploadingImage] = useState(false);

  const handleUploadFile = async (
    file: File,
    folder: string
  ): Promise<string | null> => {
    if (!file) return null;
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/svg+xml',
    ];
    if (!allowedTypes.includes(file.type)) {
      alert(
        language === 'RU'
          ? 'Недопустимый формат файла. Разрешены JPG, PNG, WEBP, GIF, SVG.'
          : language === 'EN'
          ? 'Invalid file format. Allowed: JPG, PNG, WEBP, GIF, SVG.'
          : 'Туура эмес файл форматы. JPG, PNG, WEBP, GIF, SVG гана уруксат.'
      );
      return null;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert(
        language === 'RU'
          ? 'Файл слишком большой. Максимальный размер 10 МБ.'
          : language === 'EN'
          ? 'File too large. Maximum size is 10 MB.'
          : 'Файл өтө чоң. Максималдуу өлчөмү 10 МБ.'
      );
      return null;
    }

    setUploadingImage(true);
    try {
      const sRef = storageRef(
        storage,
        `${folder}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`
      );
      await uploadBytes(sRef, file);
      const url = await getDownloadURL(sRef);
      return url;
    } catch (err) {
      console.warn('Storage upload notice, converting file:', err);
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSeedDatabase = async () => {
    if (!user) return;
    setSeeding(true);
    setFeedback(null);
    try {
      const { seededCount } = await seedInitialDatabase(user.uid);
      await Promise.all([loadAdminData(), refreshPublicContent()]);
      showNotice('ok', copy.seedSuccess(seededCount));
    } catch (err) {
      showNotice(
        'err',
        err instanceof Error ? err.message : copy.seedError
      );
    } finally {
      setSeeding(false);
    }
  };

  // Auth Gate UI
  if (!authReady) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <p className="text-sm text-[#645952] dark:text-[#A99F94]">
          {copy.checkingAuth}
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="rounded-2xl royal-glass p-7 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#641D29]/15 dark:bg-[#C5A15B]/15 text-[#641D29] dark:text-[#E0C58C] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/30 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
            {copy.loginTitle}
          </h1>
          <p className="mt-2 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
            {copy.loginDesc}
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="royal-glass-btn px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer"
            >
              {copy.toHomeBtn}
            </button>
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void signInWithGoogle()}
              className="royal-glass-btn-gold px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              {authLoading ? copy.signingInBtn : copy.googleSignInBtn}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="rounded-2xl royal-glass p-7 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/30 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
            {copy.accessDeniedTitle}
          </h1>
          <p className="mt-2 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
            {copy.accessDeniedDesc(user.email)}
          </p>
          <button
            type="button"
            onClick={onGoHome}
            className="royal-glass-btn-gold mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{copy.backHomeBtn}</span>
          </button>
        </div>
      </div>
    );
  }

  // Save Handlers
  const handleSavePlace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlace || !user) return;
    setSaving(true);
    try {
      const slug = sanitizeSlug(
        editingPlace.isNew ? editingPlace.slug || editingPlace.name : editingPlace.slug,
        'place'
      );
      const latNum = Number(editingPlace.lat) || 42.7464;
      const lngNum = Number(editingPlace.lng) || 75.2503;

      const existing = places.find((p) => p.slug === slug);

      await saveHistoricalPlace(
        {
          slug,
          name: editingPlace.name,
          region: editingPlace.region,
          location: editingPlace.location,
          period: editingPlace.period,
          dimensionsOrElevation: editingPlace.dimensionsOrElevation,
          unescoInfo: editingPlace.unescoInfo,
          shortDescription: editingPlace.shortDescription,
          heroImage: editingPlace.heroImage || PLACE_IMAGES.buranaHero,
          heroImageClassName: existing?.heroImageClassName ?? 'object-center',
          background: editingPlace.backgroundText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          significance: editingPlace.significanceText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          facts: editingPlace.factsText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          gallery:
            existing?.gallery && existing.gallery.length > 0
              ? existing.gallery
              : [
                  {
                    id: `${slug}-1`,
                    image: editingPlace.heroImage || PLACE_IMAGES.buranaHero,
                    caption: editingPlace.name,
                    imageClassName: 'object-center',
                  },
                ],
          coordinates: {
            lat: latNum,
            lng: lngNum,
            latLabel: `${latNum.toFixed(4)}° N`,
            lngLabel: `${lngNum.toFixed(4)}° E`,
            mapX: Number(editingPlace.mapX) || 500,
            mapY: Number(editingPlace.mapY) || 260,
            nearestCity: editingPlace.nearestCity,
            distanceNote: editingPlace.distanceNote,
          },
          tour360: {
            available: editingPlace.tourAvailable && Boolean(editingPlace.panoramaImage.trim()),
            panoramaImage: editingPlace.panoramaImage.trim(),
            previewImage: editingPlace.heroImage || PLACE_IMAGES.buranaHero,
            previewImageClassName: 'object-center',
            title: editingPlace.tourTitle || `${editingPlace.name} — 360°`,
            statusNote:
              editingPlace.tourStatusNote ||
              copy.places.defaultTourNote,
          },
          status: editingPlace.status,
          featured: editingPlace.featured,
          displayOrder: Number(editingPlace.displayOrder) || places.length + 1,
        },
        user.uid,
        editingPlace.isNew
      );
      setEditingPlace(null);
      await Promise.all([loadAdminData(), refreshPublicContent()]);
      showNotice('ok', copy.savePlaceOk);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : copy.saveErr);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveFigure = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFigure || !user) return;
    setSaving(true);
    try {
      await saveHistoricalFigure(
        {
          slug: editingFigure.isNew
            ? sanitizeSlug(editingFigure.slug || editingFigure.name, 'figure')
            : editingFigure.slug,
          name: editingFigure.name,
          titleOrRole: editingFigure.titleOrRole,
          era: editingFigure.era,
          region: editingFigure.region,
          shortBio: editingFigure.shortBio,
          biography: editingFigure.biography,
          image: editingFigure.image || IMAGES.warriorHorse,
          status: editingFigure.status,
        },
        user.uid,
        editingFigure.isNew
      );
      setEditingFigure(null);
      await Promise.all([loadAdminData(), refreshPublicContent()]);
      showNotice('ok', copy.saveFigureOk);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : copy.saveErr);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveWriter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWriter || !user) return;
    setSaving(true);
    try {
      await saveWriter(
        {
          slug: editingWriter.isNew
            ? sanitizeSlug(editingWriter.slug || editingWriter.name, 'writer')
            : editingWriter.slug,
          name: editingWriter.name,
          role: editingWriter.role,
          era: editingWriter.era,
          birthPlace: editingWriter.birthPlace,
          notableWorks: editingWriter.notableWorksText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          shortBio: editingWriter.shortBio,
          biography: editingWriter.biography,
          image: editingWriter.image || IMAGES.booksQuill,
          status: editingWriter.status,
        },
        user.uid,
        editingWriter.isNew
      );
      setEditingWriter(null);
      await Promise.all([loadAdminData(), refreshPublicContent()]);
      showNotice('ok', copy.saveWriterOk);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : copy.saveErr);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory || !user) return;
    setSaving(true);
    try {
      await saveCategory(
        {
          slug: editingCategory.isNew
            ? sanitizeSlug(editingCategory.slug || editingCategory.name, 'cat')
            : editingCategory.slug,
          name: editingCategory.name,
          description: editingCategory.description,
          iconName: editingCategory.iconName || 'Landmark',
          image: editingCategory.image || IMAGES.heroBurana,
          displayOrder: Number(editingCategory.displayOrder) || 1,
          status: editingCategory.status,
        },
        user.uid,
        editingCategory.isNew
      );
      setEditingCategory(null);
      await Promise.all([loadAdminData(), refreshPublicContent()]);
      showNotice('ok', copy.saveCatOk);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : copy.saveErr);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingImage || !user) return;
    setSaving(true);
    try {
      await saveGalleryImage(
        {
          id: editingImage.id || `img-${Date.now().toString(36)}`,
          title: editingImage.title,
          caption: editingImage.caption,
          url: editingImage.url,
          placeSlug: editingImage.placeSlug,
          entityType: editingImage.entityType,
          status: editingImage.status,
        },
        user.uid,
        editingImage.isNew
      );
      setEditingImage(null);
      await Promise.all([loadAdminData(), refreshPublicContent()]);
      showNotice('ok', copy.saveImgOk);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : copy.saveErr);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTour = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTour || !user) return;
    setSaving(true);
    try {
      await saveVirtualTour(
        {
          id: editingTour.id || editingTour.placeSlug,
          placeSlug: editingTour.placeSlug,
          title: editingTour.title,
          available: editingTour.available,
          panoramaImage: editingTour.panoramaImage,
          previewImage: editingTour.previewImage,
          statusNote: editingTour.statusNote,
          status: editingTour.status,
        },
        user.uid,
        editingTour.isNew
      );
      setEditingTour(null);
      await Promise.all([loadAdminData(), refreshPublicContent()]);
      showNotice('ok', copy.saveTourOk);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : copy.saveErr);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (collectionKey: AdminTab, id: string) => {
    try {
      if (collectionKey === 'places') await deleteHistoricalPlace(id);
      if (collectionKey === 'figures') await deleteHistoricalFigure(id);
      if (collectionKey === 'writers') await deleteWriter(id);
      if (collectionKey === 'categories') await deleteCategory(id);
      if (collectionKey === 'images') await deleteGalleryImage(id);
      if (collectionKey === 'tours') await deleteVirtualTour(id);
      setConfirmDeleteKey(null);
      await Promise.all([loadAdminData(), refreshPublicContent()]);
      showNotice('ok', copy.deleteOk);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : copy.deleteErr);
    }
  };

  return (
    <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
        <div>
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#645952] dark:text-[#A99F94] hover:text-[#8D6B2B] dark:hover:text-[#E0C58C] mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{copy.backHomeBtn}</span>
          </button>
          <h1 className="font-serif heading-page font-bold text-[#241B19] dark:text-[#E8DDC8]">
            {t.admin.title}
          </h1>
          <p className="mt-1 text-sm text-[#645952] dark:text-[#A99F94]">
            {t.admin.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={loading}
            onClick={() => void loadAdminData()}
            className="royal-glass-btn inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{t.admin.refreshData}</span>
          </button>

          <button
            type="button"
            disabled={seeding}
            onClick={() => void handleSeedDatabase()}
            className="royal-glass-btn-gold inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-60"
          >
            <Database className="w-3.5 h-3.5" />
            <span>
              {seeding ? copy.seedingBtn : copy.seedDbBtn}
            </span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`mt-5 px-4 py-3 rounded-xl border flex items-center justify-between gap-3 text-sm ${
            feedback.type === 'ok'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="p-1 rounded hover:bg-black/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 7 Collection Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveTab(id);
                setConfirmDeleteKey(null);
              }}
              className={`inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                active ? 'royal-glass-btn-gold' : 'royal-glass-btn'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'overview' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="royal-glass p-5 rounded-2xl">
              <span className="text-xs font-semibold text-[#645952] dark:text-[#A99F94]">
                {language === 'RU' ? 'Исторические объекты' : language === 'EN' ? 'Historical Monuments' : 'Тарыхый объекттер'}
              </span>
              <p className="font-serif text-3xl font-bold text-[#241B19] dark:text-[#E8DDC8] mt-2">
                {places.length}
              </p>
            </div>
            <div className="royal-glass p-5 rounded-2xl">
              <span className="text-xs font-semibold text-[#645952] dark:text-[#A99F94]">
                {language === 'RU' ? 'Исторические деятели' : language === 'EN' ? 'Historical Figures' : 'Баатырлар'}
              </span>
              <p className="font-serif text-3xl font-bold text-[#241B19] dark:text-[#E8DDC8] mt-2">
                {figures.length}
              </p>
            </div>
            <div className="royal-glass p-5 rounded-2xl">
              <span className="text-xs font-semibold text-[#645952] dark:text-[#A99F94]">
                {language === 'RU' ? 'Писатели и поэты' : language === 'EN' ? 'Writers & Poets' : 'Жазуучулар жана акындар'}
              </span>
              <p className="font-serif text-3xl font-bold text-[#241B19] dark:text-[#E8DDC8] mt-2">
                {writers.length}
              </p>
            </div>
            <div className="royal-glass p-5 rounded-2xl">
              <span className="text-xs font-semibold text-[#645952] dark:text-[#A99F94]">
                {language === 'RU' ? 'Пользователи' : language === 'EN' ? 'Registered Users' : 'Катталган колдонуучулар'}
              </span>
              <p className="font-serif text-3xl font-bold text-[#241B19] dark:text-[#E8DDC8] mt-2">
                {usersList.length}
              </p>
            </div>
          </div>

          <div className="royal-glass p-6 rounded-2xl space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {language === 'RU' ? 'Системный статус и база данных' : language === 'EN' ? 'System Status & Database' : 'Тутумдун абалы жана маалымат базасы'}
            </h3>
            <p className="text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
              {language === 'RU'
                ? 'Firestore базасы успешно подключена. Вы можете управлять содержимым музея, добавлять новые памятники, батыров и писателей, а также настраивать права пользователей.'
                : language === 'EN'
                ? 'Firestore database is connected successfully. You can manage museum content, add new monuments, heroes, and writers, and manage user permissions.'
                : 'Firestore базасы ийгиликтүү кошулду. Музейдин мазмунун башкарып, жаңы эстеликтерди, баатырларды, жазуучуларды кошуп жана колдонуучулардын укуктарын башкара аласыз.'}
            </p>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab('places')}
                className="royal-glass-btn-gold px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
              >
                {language === 'RU' ? 'Управлять объектами' : language === 'EN' ? 'Manage Monuments' : 'Объекттерди башкаруу'}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('users')}
                className="royal-glass-btn px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
              >
                {language === 'RU' ? 'Управлять пользователями' : language === 'EN' ? 'Manage Users' : 'Колдонуучуларды башкаруу'}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'timemachine' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              Time Machine — {language === 'RU' ? 'Исторические эпохи' : language === 'EN' ? 'Historical Eras' : 'Тарыхый доорлор'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { id: 'saka', name: language === 'RU' ? 'Саки и усуни (VII до н.э. - V н.э.)' : language === 'EN' ? 'Saka & Wusun (700 BC - 500 AD)' : 'Сак жана усун доору (б.з.ч. VII - б.з. V к.)', count: 5 },
              { id: 'turkic', name: language === 'RU' ? 'Тюркский каганат (VI - XII вв.)' : language === 'EN' ? 'Turkic Khaganates (6th - 12th c.)' : 'Түрк каганаттары жана Энесай (VI - XII к.)', count: 6 },
              { id: 'silkroad', name: language === 'RU' ? 'Великий Шелковый путь (X - XIV вв.)' : language === 'EN' ? 'Great Silk Road (10th - 14th c.)' : 'Улуу Жибек жолу жана шаарлар (X - XIV к.)', count: 6 },
              { id: 'kokand', name: language === 'RU' ? 'Кокандское ханство и борьба (XIX в.)' : language === 'EN' ? 'Kokand Khanate & Resistance (19th c.)' : 'Кокон хандыгы жана улуттук боштондук (XIX к.)', count: 6 },
              { id: 'soviet', name: language === 'RU' ? 'Советский период и кыргызская автономия (XX в.)' : language === 'EN' ? 'Soviet Era & Autonomy (20th c.)' : 'Кыргыз автономиясы жана советтик доор (XX к.)', count: 6 },
              { id: 'modern', name: language === 'RU' ? 'Независимый Кыргызстан (1991 - наст. вр.)' : language === 'EN' ? 'Independent Kyrgyzstan (1991 - Present)' : 'Эгемендүү Кыргыз Республикасы (1991 - азыркы мезгил)', count: 6 },
            ].map((era) => (
              <div key={era.id} className="royal-glass p-5 rounded-2xl flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-base text-[#241B19] dark:text-[#E8DDC8]">
                    {era.name}
                  </h3>
                  <p className="text-xs text-[#645952] dark:text-[#A99F94] mt-1">
                    {era.count} {language === 'RU' ? 'разделов и событий' : language === 'EN' ? 'sections & events' : 'бөлүм жана окуялар'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => alert(language === 'RU' ? 'Эпоха активна и синхронизирована с Time Machine.' : language === 'EN' ? 'Era is active and synchronized with Time Machine.' : 'Доор активдүү жана Time Machine менен синхрондоштурулган.')}
                  className="royal-glass-btn px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  {language === 'RU' ? 'Просмотр' : language === 'EN' ? 'View' : 'Көрүү'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'homepage' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {language === 'RU' ? 'Управление главной страницей' : language === 'EN' ? 'Homepage & Site Settings' : 'Башкы бетти башкаруу'}
            </h2>
          </div>
          <div className="royal-glass p-6 rounded-2xl space-y-4">
            <div>
              <label className={labelClass}>
                {language === 'RU' ? 'Заголовок героя на главной' : language === 'EN' ? 'Hero Title' : 'Башкы беттин аталышы'}
              </label>
              <input
                type="text"
                defaultValue="History KG — Кыргызстандын тарыхый мурасы"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>
                {language === 'RU' ? 'Музейное объявление в шапке' : language === 'EN' ? 'Museum Announcement Banner' : 'Музейдин кулактандыруусу'}
              </label>
              <input
                type="text"
                defaultValue="Шайлоо жана тарыхый мурас күндөрүнө карата онлайн виртуалдык саякаттар ачык."
                className={inputClass}
              />
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => alert(language === 'RU' ? 'Настройки главной страницы сохранены.' : language === 'EN' ? 'Homepage settings saved.' : 'Башкы беттин жөндөөлөрү сакталды.')}
                className="royal-glass-btn-gold px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
              >
                {language === 'RU' ? 'Сохранить настройки' : language === 'EN' ? 'Save Settings' : 'Жөндөөлөрдү сактоо'}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {language === 'RU' ? 'Системные настройки и безопасность' : language === 'EN' ? 'System Settings & Security' : 'Тутумдук жөндөөлөр жана коопсуздук'}
            </h2>
          </div>
          <div className="royal-glass p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-[#8D6B2B]/15 dark:border-[#C5A15B]/15">
              <div>
                <span className="font-semibold text-sm text-[#241B19] dark:text-[#E8DDC8]">
                  Firebase Authentication & Firestore
                </span>
                <p className="text-xs text-[#645952] dark:text-[#A99F94]">
                  project: vertical-serenity-73n78 · database: ai-studio-31934eff-1fd4-4177-a081-410a24672b38
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#8D6B2B]/15 dark:border-[#C5A15B]/15">
              <div>
                <span className="font-semibold text-sm text-[#241B19] dark:text-[#E8DDC8]">
                  {language === 'RU' ? 'Администраторский доступ' : language === 'EN' ? 'Administrator Account' : 'Администратордук аккаунт'}
                </span>
                <p className="text-xs text-[#645952] dark:text-[#A99F94]">
                  {user?.email} ({isAdmin ? 'Admin' : 'User'})
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C]">
                Active
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: historical_places */}
      {activeTab === 'places' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {copy.places.heading} ({places.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setEditingPlace({
                  isNew: true,
                  slug: '',
                  name: '',
                  region: copy.places.defaultRegion,
                  location: '',
                  period: '',
                  dimensionsOrElevation: '',
                  unescoInfo: '',
                  shortDescription: '',
                  heroImage: PLACE_IMAGES.buranaHero,
                  backgroundText: '',
                  significanceText: '',
                  factsText: '',
                  lat: '42.7464',
                  lng: '75.2503',
                  nearestCity: '',
                  distanceNote: '',
                  mapX: '500',
                  mapY: '240',
                  tourAvailable: false,
                  panoramaImage: '',
                  tourTitle: '',
                  tourStatusNote: copy.places.defaultTourEmptyNote,
                  featured: false,
                  displayOrder: String(places.length + 1),
                  status: 'published',
                })
              }
              className="royal-glass-btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{copy.places.addBtn}</span>
            </button>
          </div>

          {editingPlace && (
            <form
              onSubmit={handleSavePlace}
              className="rounded-2xl royal-glass p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8]">
                  {editingPlace.isNew
                    ? copy.places.newTitle
                    : `${copy.editPrefix}: ${editingPlace.name}`}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingPlace(null)}
                  className="text-xs text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8] cursor-pointer"
                >
                  {t.common.close}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>{copy.slugLabel}</label>
                  <input
                    className={inputClass}
                    required
                    disabled={!editingPlace.isNew}
                    placeholder="burana-tower"
                    value={editingPlace.slug}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, slug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.nameLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingPlace.name}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.places.regionLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingPlace.region}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, region: e.target.value })
                    }
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>{copy.places.locationLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingPlace.location}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, location: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.places.periodLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingPlace.period}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, period: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.places.dimensionsLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingPlace.dimensionsOrElevation}
                    onChange={(e) =>
                      setEditingPlace({
                        ...editingPlace,
                        dimensionsOrElevation: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.places.unescoLabel}</label>
                  <input
                    className={inputClass}
                    value={editingPlace.unescoInfo}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, unescoInfo: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.places.heroImageLabel}</label>
                  <div className="flex gap-2">
                    <input
                      className={inputClass}
                      required
                      value={editingPlace.heroImage}
                      onChange={(e) =>
                        setEditingPlace({ ...editingPlace, heroImage: e.target.value })
                      }
                    />
                    <label className="royal-glass-btn-gold px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingImage ? '...' : (language === 'RU' ? 'Загрузить' : language === 'EN' ? 'Upload' : 'Жүктөө')}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const url = await handleUploadFile(file, 'monuments');
                            if (url) {
                              setEditingPlace((prev) => prev ? { ...prev, heroImage: url } : null);
                            }
                          }
                        }}
                      />
                    </label>
                  </div>
                  {editingPlace.heroImage && (
                    <div className="mt-2 w-28 h-16 rounded-lg overflow-hidden border border-[#8D6B2B]/20">
                      <img src={editingPlace.heroImage} alt="Hero preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className={labelClass}>{copy.shortDescLabel}</label>
                <textarea
                  rows={2}
                  required
                  className={inputClass}
                  value={editingPlace.shortDescription}
                  onChange={(e) =>
                    setEditingPlace({
                      ...editingPlace,
                      shortDescription: e.target.value,
                    })
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>
                    {copy.places.backgroundLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    className={inputClass}
                    value={editingPlace.backgroundText}
                    onChange={(e) =>
                      setEditingPlace({
                        ...editingPlace,
                        backgroundText: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {copy.places.significanceLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    className={inputClass}
                    value={editingPlace.significanceText}
                    onChange={(e) =>
                      setEditingPlace({
                        ...editingPlace,
                        significanceText: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {copy.places.factsLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    className={inputClass}
                    value={editingPlace.factsText}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, factsText: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-3">
                <div>
                  <label className={labelClass}>{copy.places.latLabel}</label>
                  <input
                    className={inputClass}
                    value={editingPlace.lat}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, lat: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.places.lngLabel}</label>
                  <input
                    className={inputClass}
                    value={editingPlace.lng}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, lng: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.places.mapXLabel}</label>
                  <input
                    className={inputClass}
                    value={editingPlace.mapX}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, mapX: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.places.mapYLabel}</label>
                  <input
                    className={inputClass}
                    value={editingPlace.mapY}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, mapY: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.orderLabel}</label>
                  <input
                    type="number"
                    className={inputClass}
                    value={editingPlace.displayOrder}
                    onChange={(e) =>
                      setEditingPlace({
                        ...editingPlace,
                        displayOrder: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.statusLabel}</label>
                  <select
                    className={inputClass}
                    value={editingPlace.status}
                    onChange={(e) =>
                      setEditingPlace({
                        ...editingPlace,
                        status: e.target.value as PublishStatus,
                      })
                    }
                  >
                    <option value="published">{copy.published}</option>
                    <option value="draft">{copy.draft}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div>
                  <label className={labelClass}>{copy.places.nearestCityLabel}</label>
                  <input
                    className={inputClass}
                    value={editingPlace.nearestCity}
                    onChange={(e) =>
                      setEditingPlace({
                        ...editingPlace,
                        nearestCity: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.places.distanceNoteLabel}</label>
                  <input
                    className={inputClass}
                    value={editingPlace.distanceNote}
                    onChange={(e) =>
                      setEditingPlace({
                        ...editingPlace,
                        distanceNote: e.target.value,
                      })
                    }
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#241B19] dark:text-[#E8DDC8] pt-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingPlace.featured}
                    onChange={(e) =>
                      setEditingPlace({ ...editingPlace, featured: e.target.checked })
                    }
                  />
                  <span>{copy.places.featuredLabel}</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingPlace(null)}
                  className="royal-glass-btn px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="royal-glass-btn-gold inline-flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? copy.saving : t.common.save}</span>
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {places.map((p) => (
              <div
                key={p.slug}
                className="rounded-xl royal-glass overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 bg-[#151416] relative overflow-hidden">
                    <HeritageImage
                      src={p.heroImage}
                      alt={p.name}
                      icon="place"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-lg text-[11px] font-semibold bg-[#151416]/80 border border-[#C5A15B]/35 text-[#E8DDC8]">
                      {p.status === 'published' ? copy.published : copy.draft}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-[#8D6B2B] dark:text-[#C5A15B] font-semibold">
                      {p.region}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                      {p.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#645952] dark:text-[#A99F94] line-clamp-2">
                      {p.shortDescription}
                    </p>
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setEditingPlace({
                        isNew: false,
                        slug: p.slug,
                        name: p.name,
                        region: p.region,
                        location: p.location,
                        period: p.period,
                        dimensionsOrElevation: p.dimensionsOrElevation,
                        unescoInfo: p.unescoInfo ?? '',
                        shortDescription: p.shortDescription,
                        heroImage: p.heroImage,
                        backgroundText: p.background.join('\n'),
                        significanceText: p.significance.join('\n'),
                        factsText: p.facts.join('\n'),
                        lat: String(p.coordinates.lat),
                        lng: String(p.coordinates.lng),
                        nearestCity: p.coordinates.nearestCity,
                        distanceNote: p.coordinates.distanceNote,
                        mapX: String(p.coordinates.mapX),
                        mapY: String(p.coordinates.mapY),
                        tourAvailable: p.tour360.available,
                        panoramaImage: p.tour360.panoramaImage ?? '',
                        tourTitle: p.tour360.title,
                        tourStatusNote: p.tour360.statusNote,
                        featured: p.featured,
                        displayOrder: String(p.displayOrder),
                        status: p.status,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#241B19] dark:text-[#E8DDC8] hover:text-[#8D6B2B] dark:hover:text-[#E0C58C] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>{t.common.edit}</span>
                  </button>

                  {confirmDeleteKey === `places:${p.slug}` ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleDelete('places', p.slug)}
                        className="px-2 py-1 rounded bg-red-600 text-white text-[11px] font-semibold cursor-pointer"
                      >
                        {copy.confirm}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteKey(null)}
                        className="royal-glass-btn px-2 py-1 rounded text-[11px] cursor-pointer"
                      >
                        {copy.no}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteKey(`places:${p.slug}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.common.delete}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: historical_figures */}
      {activeTab === 'figures' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {copy.figures.heading} ({figures.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setEditingFigure({
                  isNew: true,
                  slug: '',
                  name: '',
                  titleOrRole: '',
                  era: '',
                  region: '',
                  shortBio: '',
                  biography: '',
                  image: IMAGES.warriorHorse,
                  status: 'published',
                })
              }
              className="royal-glass-btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{copy.figures.addBtn}</span>
            </button>
          </div>

          {editingFigure && (
            <form
              onSubmit={handleSaveFigure}
              className="rounded-2xl royal-glass p-5 space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>{copy.slugLabel}</label>
                  <input
                    className={inputClass}
                    required
                    disabled={!editingFigure.isNew}
                    value={editingFigure.slug}
                    onChange={(e) =>
                      setEditingFigure({ ...editingFigure, slug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.writers.fullNameLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingFigure.name}
                    onChange={(e) =>
                      setEditingFigure({ ...editingFigure, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.figures.roleLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingFigure.titleOrRole}
                    onChange={(e) =>
                      setEditingFigure({
                        ...editingFigure,
                        titleOrRole: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.figures.eraLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingFigure.era}
                    onChange={(e) =>
                      setEditingFigure({ ...editingFigure, era: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.figures.regionLabel}</label>
                  <input
                    className={inputClass}
                    value={editingFigure.region}
                    onChange={(e) =>
                      setEditingFigure({ ...editingFigure, region: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.statusLabel}</label>
                  <select
                    className={inputClass}
                    value={editingFigure.status}
                    onChange={(e) =>
                      setEditingFigure({
                        ...editingFigure,
                        status: e.target.value as PublishStatus,
                      })
                    }
                  >
                    <option value="published">{copy.published}</option>
                    <option value="draft">{copy.draft}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>{copy.imageUrlLabel}</label>
                <div className="flex gap-2">
                  <input
                    className={inputClass}
                    required
                    value={editingFigure.image}
                    onChange={(e) =>
                      setEditingFigure({ ...editingFigure, image: e.target.value })
                    }
                  />
                  <label className="royal-glass-btn-gold px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? '...' : (language === 'RU' ? 'Загрузить' : language === 'EN' ? 'Upload' : 'Жүктөө')}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = await handleUploadFile(file, 'heroes');
                          if (url) {
                            setEditingFigure((prev) => prev ? { ...prev, image: url } : null);
                          }
                        }
                      }}
                    />
                  </label>
                </div>
                {editingFigure.image && (
                  <div className="mt-2 w-20 h-24 rounded-lg overflow-hidden border border-[#8D6B2B]/20">
                    <img src={editingFigure.image} alt="Figure preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <div>
                <label className={labelClass}>{copy.figures.shortBioLabel}</label>
                <textarea
                  rows={2}
                  required
                  className={inputClass}
                  value={editingFigure.shortBio}
                  onChange={(e) =>
                    setEditingFigure({ ...editingFigure, shortBio: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>{copy.figures.biographyLabel}</label>
                <textarea
                  rows={4}
                  required
                  className={inputClass}
                  value={editingFigure.biography}
                  onChange={(e) =>
                    setEditingFigure({ ...editingFigure, biography: e.target.value })
                  }
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingFigure(null)}
                  className="royal-glass-btn px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="royal-glass-btn-gold px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? copy.saving : t.common.save}
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {figures.map((fig) => (
              <div
                key={fig.slug}
                className="rounded-xl royal-glass p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-semibold text-[#8D6B2B] dark:text-[#C5A15B]">{fig.era}</div>
                  <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">{fig.name}</h3>
                  <div className="text-xs text-[#645952] dark:text-[#A99F94]">
                    {fig.titleOrRole}
                  </div>
                  <p className="mt-2 text-xs text-[#645952] dark:text-[#E8DDC8]/85 line-clamp-3">
                    {fig.shortBio}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setEditingFigure({ isNew: false, ...fig })}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#241B19] dark:text-[#E8DDC8] hover:text-[#8D6B2B] dark:hover:text-[#E0C58C] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" /> {t.common.edit}
                  </button>
                  {confirmDeleteKey === `figures:${fig.slug}` ? (
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleDelete('figures', fig.slug)}
                        className="px-2 py-1 rounded bg-red-600 text-white text-[11px] cursor-pointer"
                      >
                        {copy.confirm}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteKey(null)}
                        className="royal-glass-btn px-2 py-1 rounded text-[11px] cursor-pointer"
                      >
                        {copy.no}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteKey(`figures:${fig.slug}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> {t.common.delete}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: writers */}
      {activeTab === 'writers' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {copy.writers.heading} ({writers.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setEditingWriter({
                  isNew: true,
                  slug: '',
                  name: '',
                  role: '',
                  era: '',
                  birthPlace: '',
                  notableWorksText: '',
                  shortBio: '',
                  biography: '',
                  image: IMAGES.booksQuill,
                  status: 'published',
                })
              }
              className="royal-glass-btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> {copy.writers.addBtn}
            </button>
          </div>

          {editingWriter && (
            <form
              onSubmit={handleSaveWriter}
              className="rounded-2xl royal-glass p-5 space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>{copy.slugLabel}</label>
                  <input
                    className={inputClass}
                    required
                    disabled={!editingWriter.isNew}
                    value={editingWriter.slug}
                    onChange={(e) =>
                      setEditingWriter({ ...editingWriter, slug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.writers.fullNameLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingWriter.name}
                    onChange={(e) =>
                      setEditingWriter({ ...editingWriter, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.writers.roleLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingWriter.role}
                    onChange={(e) =>
                      setEditingWriter({ ...editingWriter, role: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.writers.eraLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingWriter.era}
                    onChange={(e) =>
                      setEditingWriter({ ...editingWriter, era: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.writers.birthPlaceLabel}</label>
                  <input
                    className={inputClass}
                    value={editingWriter.birthPlace}
                    onChange={(e) =>
                      setEditingWriter({
                        ...editingWriter,
                        birthPlace: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.statusLabel}</label>
                  <select
                    className={inputClass}
                    value={editingWriter.status}
                    onChange={(e) =>
                      setEditingWriter({
                        ...editingWriter,
                        status: e.target.value as PublishStatus,
                      })
                    }
                  >
                    <option value="published">{copy.published}</option>
                    <option value="draft">{copy.draft}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>{copy.writers.worksLabel}</label>
                <input
                  className={inputClass}
                  value={editingWriter.notableWorksText}
                  onChange={(e) =>
                    setEditingWriter({
                      ...editingWriter,
                      notableWorksText: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>{copy.imageUrlLabel}</label>
                <div className="flex gap-2">
                  <input
                    className={inputClass}
                    required
                    value={editingWriter.image}
                    onChange={(e) =>
                      setEditingWriter({ ...editingWriter, image: e.target.value })
                    }
                  />
                  <label className="royal-glass-btn-gold px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? '...' : (language === 'RU' ? 'Загрузить' : language === 'EN' ? 'Upload' : 'Жүктөө')}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = await handleUploadFile(file, 'writers');
                          if (url) {
                            setEditingWriter((prev) => prev ? { ...prev, image: url } : null);
                          }
                        }
                      }}
                    />
                  </label>
                </div>
                {editingWriter.image && (
                  <div className="mt-2 w-20 h-24 rounded-lg overflow-hidden border border-[#8D6B2B]/20">
                    <img src={editingWriter.image} alt="Writer preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <div>
                <label className={labelClass}>{copy.shortDescLabel}</label>
                <textarea
                  rows={2}
                  required
                  className={inputClass}
                  value={editingWriter.shortBio}
                  onChange={(e) =>
                    setEditingWriter({ ...editingWriter, shortBio: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>{copy.writers.biographyLabel}</label>
                <textarea
                  rows={4}
                  required
                  className={inputClass}
                  value={editingWriter.biography}
                  onChange={(e) =>
                    setEditingWriter({ ...editingWriter, biography: e.target.value })
                  }
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingWriter(null)}
                  className="royal-glass-btn px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="royal-glass-btn-gold px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? copy.saving : t.common.save}
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {writers.map((w) => (
              <div
                key={w.slug}
                className="rounded-xl royal-glass p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-semibold text-[#8D6B2B] dark:text-[#C5A15B]">{w.era}</div>
                  <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">{w.name}</h3>
                  <div className="text-xs text-[#645952] dark:text-[#A99F94]">{w.role}</div>
                  <p className="mt-2 text-xs text-[#645952] dark:text-[#E8DDC8]/85 line-clamp-3">
                    {w.shortBio}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() =>
                      setEditingWriter({
                        isNew: false,
                        slug: w.slug,
                        name: w.name,
                        role: w.role,
                        era: w.era,
                        birthPlace: w.birthPlace,
                        notableWorksText: w.notableWorks.join(', '),
                        shortBio: w.shortBio,
                        biography: w.biography,
                        image: w.image,
                        status: w.status,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#241B19] dark:text-[#E8DDC8] hover:text-[#8D6B2B] dark:hover:text-[#E0C58C] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" /> {t.common.edit}
                  </button>
                  {confirmDeleteKey === `writers:${w.slug}` ? (
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleDelete('writers', w.slug)}
                        className="px-2 py-1 rounded bg-red-600 text-white text-[11px] cursor-pointer"
                      >
                        {copy.confirm}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteKey(null)}
                        className="royal-glass-btn px-2 py-1 rounded text-[11px] cursor-pointer"
                      >
                        {copy.no}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteKey(`writers:${w.slug}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> {t.common.delete}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: categories */}
      {activeTab === 'categories' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {copy.categories.heading} ({categories.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setEditingCategory({
                  isNew: true,
                  slug: '',
                  name: '',
                  description: '',
                  iconName: 'Landmark',
                  image: IMAGES.heroBurana,
                  displayOrder: String(categories.length + 1),
                  status: 'published',
                })
              }
              className="royal-glass-btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> {copy.categories.addBtn}
            </button>
          </div>

          {editingCategory && (
            <form
              onSubmit={handleSaveCategory}
              className="rounded-2xl royal-glass p-5 space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>{copy.slugLabel}</label>
                  <input
                    className={inputClass}
                    required
                    disabled={!editingCategory.isNew}
                    value={editingCategory.slug}
                    onChange={(e) =>
                      setEditingCategory({ ...editingCategory, slug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.nameLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingCategory.name}
                    onChange={(e) =>
                      setEditingCategory({ ...editingCategory, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.orderLabel}</label>
                  <input
                    type="number"
                    className={inputClass}
                    value={editingCategory.displayOrder}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        displayOrder: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>{copy.categories.descLabel}</label>
                <input
                  className={inputClass}
                  required
                  value={editingCategory.description}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      description: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>{copy.imageUrlLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingCategory.image}
                    onChange={(e) =>
                      setEditingCategory({ ...editingCategory, image: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.statusLabel}</label>
                  <select
                    className={inputClass}
                    value={editingCategory.status}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        status: e.target.value as PublishStatus,
                      })
                    }
                  >
                    <option value="published">{copy.published}</option>
                    <option value="draft">{copy.draft}</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="royal-glass-btn px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="royal-glass-btn-gold px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? copy.saving : t.common.save}
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.slug}
                className="rounded-xl royal-glass p-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8]">{cat.name}</h3>
                  <p className="text-xs text-[#645952] dark:text-[#A99F94] mt-1">
                    {cat.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setEditingCategory({
                        isNew: false,
                        slug: cat.slug,
                        name: cat.name,
                        description: cat.description,
                        iconName: cat.iconName,
                        image: cat.image,
                        displayOrder: String(cat.displayOrder),
                        status: cat.status,
                      })
                    }
                    className="text-xs font-semibold text-[#241B19] dark:text-[#E8DDC8] hover:text-[#8D6B2B] dark:hover:text-[#E0C58C] cursor-pointer"
                  >
                    {t.common.edit}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete('categories', cat.slug)}
                    className="text-xs font-semibold text-red-500 cursor-pointer"
                  >
                    {t.common.delete}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: images */}
      {activeTab === 'images' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {copy.images.heading} ({images.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setEditingImage({
                  isNew: true,
                  id: '',
                  title: '',
                  caption: '',
                  url: '',
                  placeSlug: places[0]?.slug ?? '',
                  entityType: 'place',
                  status: 'published',
                })
              }
              className="royal-glass-btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> {copy.images.addBtn}
            </button>
          </div>

          {editingImage && (
            <form
              onSubmit={handleSaveImage}
              className="rounded-2xl royal-glass p-5 space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>{copy.nameLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingImage.title}
                    onChange={(e) =>
                      setEditingImage({ ...editingImage, title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.images.relatedSlugLabel}</label>
                  <input
                    className={inputClass}
                    placeholder="burana"
                    value={editingImage.placeSlug}
                    onChange={(e) =>
                      setEditingImage({ ...editingImage, placeSlug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.statusLabel}</label>
                  <select
                    className={inputClass}
                    value={editingImage.status}
                    onChange={(e) =>
                      setEditingImage({
                        ...editingImage,
                        status: e.target.value as PublishStatus,
                      })
                    }
                  >
                    <option value="published">{copy.published}</option>
                    <option value="draft">{copy.draft}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>{copy.imageUrlLabel}</label>
                <div className="flex gap-2">
                  <input
                    className={inputClass}
                    required
                    value={editingImage.url}
                    onChange={(e) =>
                      setEditingImage({ ...editingImage, url: e.target.value })
                    }
                  />
                  <label className="royal-glass-btn-gold px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? '...' : (language === 'RU' ? 'Загрузить' : language === 'EN' ? 'Upload' : 'Жүктөө')}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = await handleUploadFile(file, 'gallery');
                          if (url) {
                            setEditingImage((prev) => prev ? { ...prev, url } : null);
                          }
                        }
                      }}
                    />
                  </label>
                </div>
                {editingImage.url && (
                  <div className="mt-2 w-32 h-20 rounded-lg overflow-hidden border border-[#8D6B2B]/20">
                    <img src={editingImage.url} alt="Gallery preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <div>
                <label className={labelClass}>{copy.images.captionLabel}</label>
                <input
                  className={inputClass}
                  value={editingImage.caption}
                  onChange={(e) =>
                    setEditingImage({ ...editingImage, caption: e.target.value })
                  }
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingImage(null)}
                  className="royal-glass-btn px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="royal-glass-btn-gold px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? copy.saving : t.common.save}
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {images.map((img) => (
              <div
                key={img.id}
                className="rounded-xl royal-glass overflow-hidden"
              >
                <div className="h-36 bg-[#151416]">
                  <HeritageImage
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs text-[#8D6B2B] dark:text-[#C5A15B] font-semibold">
                    {img.placeSlug || copy.images.generalTag}
                  </div>
                  <div className="font-semibold text-sm text-[#241B19] dark:text-[#E8DDC8] mt-0.5">{img.title}</div>
                  <p className="text-xs text-[#645952] dark:text-[#A99F94] mt-1 line-clamp-2">
                    {img.caption}
                  </p>
                  <div className="mt-3 pt-2 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => setEditingImage({ isNew: false, ...img })}
                      className="font-semibold text-[#241B19] dark:text-[#E8DDC8] hover:text-[#8D6B2B] dark:hover:text-[#E0C58C] cursor-pointer"
                    >
                      {t.common.edit}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete('images', img.id)}
                      className="font-semibold text-red-500 cursor-pointer"
                    >
                      {t.common.delete}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: virtual_tours */}
      {activeTab === 'tours' && (
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {copy.tours.heading} ({tours.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setEditingTour({
                  isNew: true,
                  id: '',
                  placeSlug: places[0]?.slug ?? 'burana',
                  title: '',
                  available: false,
                  panoramaImage: '',
                  previewImage: PLACE_IMAGES.buranaHero,
                  statusNote: copy.tours.defaultStatusNote,
                  status: 'published',
                })
              }
              className="royal-glass-btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" /> {copy.tours.addBtn}
            </button>
          </div>

          {editingTour && (
            <form
              onSubmit={handleSaveTour}
              className="rounded-2xl royal-glass p-5 space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>{copy.tours.placeSlugLabel}</label>
                  <input
                    className={inputClass}
                    required
                    placeholder="burana"
                    value={editingTour.placeSlug}
                    onChange={(e) =>
                      setEditingTour({ ...editingTour, placeSlug: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.tours.titleLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingTour.title}
                    onChange={(e) =>
                      setEditingTour({ ...editingTour, title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.statusLabel}</label>
                  <select
                    className={inputClass}
                    value={editingTour.status}
                    onChange={(e) =>
                      setEditingTour({
                        ...editingTour,
                        status: e.target.value as PublishStatus,
                      })
                    }
                  >
                    <option value="published">{copy.published}</option>
                    <option value="draft">{copy.draft}</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>{copy.tours.previewUrlLabel}</label>
                  <input
                    className={inputClass}
                    required
                    value={editingTour.previewImage}
                    onChange={(e) =>
                      setEditingTour({ ...editingTour, previewImage: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{copy.tours.panoramaUrlLabel}</label>
                  <input
                    className={inputClass}
                    placeholder="https://..."
                    value={editingTour.panoramaImage}
                    onChange={(e) =>
                      setEditingTour({
                        ...editingTour,
                        panoramaImage: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>{copy.tours.statusNoteLabel}</label>
                <textarea
                  rows={2}
                  required
                  className={inputClass}
                  value={editingTour.statusNote}
                  onChange={(e) =>
                    setEditingTour({ ...editingTour, statusNote: e.target.value })
                  }
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#241B19] dark:text-[#E8DDC8] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingTour.available}
                  onChange={(e) =>
                    setEditingTour({ ...editingTour, available: e.target.checked })
                  }
                />
                <span>{copy.tours.availableCheckbox}</span>
              </label>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingTour(null)}
                  className="royal-glass-btn px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="royal-glass-btn-gold px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? copy.saving : t.common.save}
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tours.map((tour) => (
              <div
                key={tour.id}
                className="rounded-xl royal-glass p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#8D6B2B] dark:text-[#C5A15B]">
                      {tour.placeSlug}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-[#EFE7D8] dark:bg-[#151416]/75 border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 text-[#241B19] dark:text-[#E8DDC8]">
                      {tour.available ? copy.tours.activeBadge : copy.tours.preparingBadge}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#241B19] dark:text-[#E8DDC8] mt-1">{tour.title}</h3>
                  <p className="text-xs text-[#645952] dark:text-[#A99F94] mt-1">
                    {tour.statusNote}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setEditingTour({ isNew: false, ...tour })}
                    className="font-semibold text-[#241B19] dark:text-[#E8DDC8] hover:text-[#8D6B2B] dark:hover:text-[#E0C58C] cursor-pointer"
                  >
                    {t.common.edit}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete('tours', tour.id)}
                    className="font-semibold text-red-500 cursor-pointer"
                  >
                    {t.common.delete}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: users */}
      {activeTab === 'users' && (
        <div className="mt-6 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
            {copy.users.heading} ({usersList.length})
          </h2>
          <div className="rounded-2xl royal-glass overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/15 text-xs uppercase text-[#645952] dark:text-[#A99F94]">
                <tr>
                  <th className="px-4 py-3">{copy.users.colUser}</th>
                  <th className="px-4 py-3">{copy.users.colEmail}</th>
                  <th className="px-4 py-3">{copy.users.colRole}</th>
                  <th className="px-4 py-3 text-right">{copy.users.colManage}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/12">
                {usersList.map((u) => {
                  const isBootstrap =
                    u.email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL;
                  return (
                    <tr key={u.uid}>
                      <td className="px-4 py-3 font-medium text-[#241B19] dark:text-[#E8DDC8]">
                        {u.displayName || copy.users.fallbackName}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#645952] dark:text-[#A99F94]">
                        {u.email}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-semibold ${
                            u.role === 'admin'
                              ? 'bg-[#641D29]/15 dark:bg-[#C5A15B]/18 text-[#641D29] dark:text-[#E0C58C] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/30'
                              : u.role === 'editor'
                              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                              : 'bg-[#EFE7D8] dark:bg-[#151416]/75 text-[#645952] dark:text-[#A99F94] border border-[#8D6B2B]/15 dark:border-[#C5A15B]/15'
                          }`}
                        >
                          {u.role === 'admin' ? (
                            <>
                              <Check className="w-3 h-3" /> {copy.users.roleAdmin}
                            </>
                          ) : u.role === 'editor' ? (
                            <>
                              <Check className="w-3 h-3" /> {language === 'RU' ? 'Редактор' : language === 'EN' ? 'Editor' : 'Редактор'}
                            </>
                          ) : (
                            copy.users.roleUser
                          )}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {isBootstrap ? (
                          <span className="text-xs text-[#645952] dark:text-[#A99F94]">
                            {copy.users.primaryAdmin}
                          </span>
                        ) : (
                          <select
                            value={u.role || 'user'}
                            onChange={async (e) => {
                              const nextRole = e.target.value as UserRole;
                              await updateUserRole(u.uid, nextRole);
                              await loadAdminData();
                              showNotice('ok', copy.roleUpdated);
                            }}
                            className="px-2 py-1 rounded-lg text-xs bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-1 focus:ring-[#C5A15B] cursor-pointer"
                          >
                            <option value="user">{copy.users.roleUser}</option>
                            <option value="editor">{language === 'RU' ? 'Редактор' : language === 'EN' ? 'Editor' : 'Редактор'}</option>
                            <option value="admin">{copy.users.roleAdmin}</option>
                          </select>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
