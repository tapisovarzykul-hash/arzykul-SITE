import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  User,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import {
  HISTORICAL_PLACES,
  HistoricalPlaceDetail,
} from '../data/placesData';
import {
  BOOTSTRAP_ADMIN_EMAIL,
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
  listVirtualTours,
  listWriters,
  syncUserProfile,
  UserProfileRecord,
} from '../services/firestoreService';

interface FirebaseContextValue {
  user: User | null;
  profile: UserProfileRecord | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<boolean>;
  signInWithEmail: (email: string, pass: string) => Promise<boolean>;
  signUpWithEmail: (email: string, pass: string, name: string) => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
  verifyEmail: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;

  // Connected Heritage Data
  places: HistoricalPlaceDetail[];
  firestorePlaces: FirestoreHistoricalPlace[];
  figures: FirestoreHistoricalFigure[];
  writers: FirestoreWriter[];
  categories: FirestoreCategory[];
  images: FirestoreGalleryImage[];
  virtualTours: FirestoreVirtualTour[];
  placesFromFirestore: boolean;
  dataLoading: boolean;
  refreshPublicContent: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [firestorePlaces, setFirestorePlaces] = useState<FirestoreHistoricalPlace[]>([]);
  const [figures, setFigures] = useState<FirestoreHistoricalFigure[]>([]);
  const [writers, setWriters] = useState<FirestoreWriter[]>([]);
  const [categories, setCategories] = useState<FirestoreCategory[]>([]);
  const [images, setImages] = useState<FirestoreGalleryImage[]>([]);
  const [virtualTours, setVirtualTours] = useState<FirestoreVirtualTour[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  const isAdmin = useMemo(() => {
    if (!user) return false;
    if (user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL) return true;
    return profile?.role === 'admin';
  }, [user, profile]);

  const refreshPublicContent = useCallback(async () => {
    setDataLoading(true);
    try {
      const [
        placesRes,
        figuresRes,
        writersRes,
        categoriesRes,
        imagesRes,
        toursRes,
      ] = await Promise.all([
        listHistoricalPlaces(false),
        listHistoricalFigures(false),
        listWriters(false),
        listCategories(false),
        listGalleryImages(false),
        listVirtualTours(false),
      ]);
      setFirestorePlaces(placesRes);
      setFigures(figuresRes);
      setWriters(writersRes);
      setCategories(categoriesRes);
      setImages(imagesRes);
      setVirtualTours(toursRes);
    } catch (err) {
      console.warn('Public Firestore fetch notice:', err);
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          const synced = await syncUserProfile({
            uid: nextUser.uid,
            email: nextUser.email ?? '',
            emailVerified: nextUser.emailVerified,
            displayName: nextUser.displayName ?? 'Колдонуучу',
            photoURL: nextUser.photoURL ?? '',
          });
          setProfile(synced);
        } catch (err) {
          console.error('Failed to sync user profile:', err);
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    void refreshPublicContent();
  }, [refreshPublicContent]);

  const signInWithGoogle = useCallback(async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Кирүүдө ката кетти.';
      if (message.includes('popup-closed-by-user')) {
        setAuthError('Кирүү терезеси жабылды. Кайра аракет кылыңыз.');
      } else {
        setAuthError('Google аккаунту аркылуу кирүү ишке ашкан жок.');
      }
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const formatAuthError = useCallback((err: unknown): string => {
    if (!(err instanceof Error)) return 'Кирүүдө ката кетти.';
    const message = err.message;
    if (message.includes('auth/operation-not-allowed')) {
      return 'auth/operation-not-allowed: В Firebase Console выключен способ входа по Email/Password. Войдите через кнопку «Google менен кирүү / Войти через Google» (уже настроена для вашего аккаунта) или включите Email/Password в Firebase Console -> Authentication -> Sign-in method.';
    }
    if (
      message.includes('auth/invalid-credential') ||
      message.includes('auth/wrong-password') ||
      message.includes('auth/user-not-found')
    ) {
      return 'Электрондук почта же сыр сөз туура эмес. (Неверный email или пароль)';
    }
    if (message.includes('auth/email-already-in-use')) {
      return 'Бул электрондук почта мурунтан катталган. (Этот email уже зарегистрирован)';
    }
    if (message.includes('auth/weak-password')) {
      return 'Сыр сөз өтө жөнөкөй, минималдуу 6 белги болушу керек. (Пароль слишком простой, минимум 6 символов)';
    }
    if (message.includes('auth/invalid-email')) {
      return 'Электрондук почта дареги туура эмес жазылды. (Некорректный email адрес)';
    }
    return message;
  }, []);

  const signInWithEmail = useCallback(async (email: string, pass: string) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      return true;
    } catch (err) {
      const msg = formatAuthError(err);
      setAuthError(msg);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, [formatAuthError]);

  const signUpWithEmail = useCallback(async (email: string, pass: string, name: string) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      if (cred.user) {
        await updateProfile(cred.user, { displayName: name });
        try {
          await sendEmailVerification(cred.user);
        } catch (e) {
          console.warn('Verification email notice:', e);
        }
        await syncUserProfile({
          uid: cred.user.uid,
          email: cred.user.email ?? email,
          emailVerified: cred.user.emailVerified,
          displayName: name,
          photoURL: '',
        });
      }
      return true;
    } catch (err) {
      const msg = formatAuthError(err);
      setAuthError(msg);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, [formatAuthError]);

  const resetPassword = useCallback(async (email: string) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (err) {
      const msg = formatAuthError(err);
      setAuthError(msg);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, [formatAuthError]);

  const verifyEmail = useCallback(async () => {
    if (!auth.currentUser) return false;
    try {
      await sendEmailVerification(auth.currentUser);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthLoading(true);
    try {
      await signOut(auth);
      setProfile(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  // Merge Firestore places & virtual_tours/images seamlessly; fall back to local baseline when DB is unseeded or missing newly added monuments
  const places: HistoricalPlaceDetail[] = useMemo(() => {
    const baseBySlug = new Map(HISTORICAL_PLACES.map((p) => [p.slug, p]));
    const source: HistoricalPlaceDetail[] =
      firestorePlaces.length > 0
        ? [
            ...firestorePlaces,
            ...HISTORICAL_PLACES.filter(
              (base) => !firestorePlaces.some((fp) => fp.slug === base.slug)
            ),
          ]
        : HISTORICAL_PLACES;

    return source.map((place) => {
      const basePlace = baseBySlug.get(place.slug);
      const matchingTour = virtualTours.find((t) => t.placeSlug === place.slug);
      const matchingExtraImages = images.filter(
        (img) => img.placeSlug === place.slug && img.entityType === 'place'
      );

      const mergedGallery =
        matchingExtraImages.length > 0 && firestorePlaces.length > 0
          ? [
              ...place.gallery,
              ...matchingExtraImages
                .filter((img) => !place.gallery.some((g) => g.image === img.url))
                .map((img) => ({
                  id: img.id,
                  image: img.url,
                  caption: img.caption || img.title,
                  imageClassName: 'object-center',
                })),
            ]
          : place.gallery;

      const resolvedPanorama = matchingTour
        ? matchingTour.panoramaImage?.trim() || undefined
        : place.tour360?.panoramaImage?.trim() || undefined;

      return {
        ...place,
        gallery: mergedGallery,
        tour360: matchingTour
          ? {
              ...basePlace?.tour360,
              available: Boolean(matchingTour.available && resolvedPanorama),
              panoramaImage: resolvedPanorama,
              previewImage: matchingTour.previewImage || place.heroImage,
              previewImageClassName:
                place.tour360?.previewImageClassName ??
                basePlace?.tour360?.previewImageClassName,
              title: matchingTour.title,
              statusNote: matchingTour.statusNote,
            }
          : {
              ...basePlace?.tour360,
              ...place.tour360,
              available: Boolean(
                place.tour360?.available && resolvedPanorama
              ),
              panoramaImage: resolvedPanorama,
            },
      };
    });
  }, [firestorePlaces, virtualTours, images]);

  const value: FirebaseContextValue = {
    user,
    profile,
    authReady,
    authLoading,
    authError,
    isAdmin,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    resetPassword,
    verifyEmail,
    signOutUser,
    clearAuthError,
    places,
    firestorePlaces,
    figures,
    writers,
    categories,
    images,
    virtualTours,
    placesFromFirestore: firestorePlaces.length > 0,
    dataLoading,
    refreshPublicContent,
  };

  return (
    <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
}
