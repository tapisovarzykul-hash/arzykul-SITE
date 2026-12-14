import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  HISTORICAL_PLACES,
  HistoricalPlaceDetail,
  PLACE_IMAGES,
} from '../data/placesData';
import { CATEGORY_CARDS, IMAGES } from '../data/homepageData';

export type PublishStatus = 'published' | 'draft';
export type UserRole = 'user' | 'editor' | 'admin';

export interface FirestoreHistoricalPlace extends HistoricalPlaceDetail {
  status: PublishStatus;
  featured: boolean;
  displayOrder: number;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface FirestoreHistoricalFigure {
  slug: string;
  name: string;
  titleOrRole: string;
  era: string;
  region: string;
  shortBio: string;
  biography: string;
  image: string;
  status: PublishStatus;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface FirestoreWriter {
  slug: string;
  name: string;
  role: string;
  era: string;
  birthPlace: string;
  notableWorks: string[];
  shortBio: string;
  biography: string;
  image: string;
  status: PublishStatus;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface FirestoreCategory {
  slug: string;
  name: string;
  description: string;
  iconName: string;
  image: string;
  displayOrder: number;
  status: PublishStatus;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface FirestoreGalleryImage {
  id: string;
  title: string;
  caption: string;
  url: string;
  placeSlug: string;
  entityType: 'place' | 'figure' | 'writer' | 'general';
  status: PublishStatus;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface FirestoreVirtualTour {
  id: string;
  placeSlug: string;
  title: string;
  available: boolean;
  panoramaImage: string;
  previewImage: string;
  statusNote: string;
  status: PublishStatus;
  createdBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface UserProfileRecord {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: UserRole;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

// -----------------------------------------------------------------------------
// Defensive Sanitizers (Synchronized with firebase-blueprint.json)
// -----------------------------------------------------------------------------
const clampStr = (val: unknown, max: number): string =>
  typeof val === 'string' ? val.trim().slice(0, max) : '';

export function sanitizeSlug(input: string, fallbackPrefix = 'item'): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  if (cleaned.length >= 2) return cleaned;
  return `${fallbackPrefix}-${Date.now().toString(36)}`.slice(0, 80);
}

export function sanitizeId(input: string): string {
  const cleaned = input
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 128);
  return cleaned || `id-${Date.now().toString(36)}`;
}

const sanitizeStringArray = (
  arr: string[],
  minItems: number,
  maxItems: number,
  maxItemLen: number,
  fallbackItem: string
): string[] => {
  const filtered = arr
    .map((item) => clampStr(item, maxItemLen))
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
  if (filtered.length < minItems) {
    return [clampStr(fallbackItem, maxItemLen)];
  }
  return filtered;
};

export const BOOTSTRAP_ADMIN_EMAIL = 'tapisovarzykul@gmail.com';

// -----------------------------------------------------------------------------
// Users (Auth & RBAC)
// -----------------------------------------------------------------------------
export async function syncUserProfile(params: {
  uid: string;
  email: string;
  emailVerified: boolean;
  displayName: string;
  photoURL: string;
}): Promise<UserProfileRecord> {
  const userPath = `users/${params.uid}`;
  try {
    const ref = doc(db, 'users', params.uid);
    const snap = await getDoc(ref);
    const isBootstrap =
      params.emailVerified && params.email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL;

    if (!snap.exists()) {
      const initialProfile = {
        uid: clampStr(params.uid, 128),
        email: clampStr(params.email, 200),
        displayName: clampStr(params.displayName || 'Колдонуучу', 120),
        photoURL: clampStr(params.photoURL, 500),
        role: (isBootstrap ? 'admin' : 'user') as UserRole,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, initialProfile);
      return {
        uid: initialProfile.uid,
        email: initialProfile.email,
        displayName: initialProfile.displayName,
        photoURL: initialProfile.photoURL,
        role: initialProfile.role,
      };
    }

    const existing = snap.data() as UserProfileRecord;
    const nextDisplayName = clampStr(params.displayName || existing.displayName, 120);
    const nextPhotoURL = clampStr(params.photoURL || existing.photoURL, 500);
    const nextRole: UserRole =
      isBootstrap && existing.role !== 'admin' ? 'admin' : existing.role;

    if (
      nextDisplayName !== existing.displayName ||
      nextPhotoURL !== existing.photoURL ||
      nextRole !== existing.role
    ) {
      const updates: Record<string, unknown> = {
        displayName: nextDisplayName,
        photoURL: nextPhotoURL,
        updatedAt: serverTimestamp(),
      };
      if (nextRole !== existing.role && isBootstrap) {
        updates.role = nextRole;
      }
      await updateDoc(ref, updates);
    }

    return {
      ...existing,
      displayName: nextDisplayName,
      photoURL: nextPhotoURL,
      role: nextRole,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function listUsers(maxCount = 50): Promise<UserProfileRecord[]> {
  try {
    const q = query(collection(db, 'users'), limit(maxCount));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as UserProfileRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'users');
  }
}

export async function updateUserRole(userId: string, role: UserRole): Promise<void> {
  const path = `users/${userId}`;
  try {
    await updateDoc(doc(db, 'users', userId), {
      role,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// -----------------------------------------------------------------------------
// 1. historical_places
// -----------------------------------------------------------------------------
export async function listHistoricalPlaces(includeDrafts = false): Promise<FirestoreHistoricalPlace[]> {
  try {
    const colRef = collection(db, 'historical_places');
    const q = includeDrafts
      ? query(colRef, limit(50))
      : query(colRef, where('status', '==', 'published'), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as FirestoreHistoricalPlace)
      .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'historical_places');
  }
}

export async function getHistoricalPlaceBySlug(
  slug: string
): Promise<FirestoreHistoricalPlace | null> {
  const path = `historical_places/${slug}`;
  try {
    const snap = await getDoc(doc(db, 'historical_places', slug));
    return snap.exists() ? (snap.data() as FirestoreHistoricalPlace) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveHistoricalPlace(
  input: Omit<FirestoreHistoricalPlace, 'createdAt' | 'updatedAt' | 'createdBy'>,
  adminUid: string,
  isNew: boolean
): Promise<void> {
  const slug = sanitizeSlug(input.slug || input.name, 'place');
  const path = `historical_places/${slug}`;
  try {
    const ref = doc(db, 'historical_places', slug);
    const existingSnap = isNew ? null : await getDoc(ref);

    const payload = {
      slug,
      name: clampStr(input.name, 140),
      region: clampStr(input.region, 100),
      location: clampStr(input.location, 240),
      period: clampStr(input.period, 160),
      dimensionsOrElevation: clampStr(input.dimensionsOrElevation, 200),
      unescoInfo: clampStr(input.unescoInfo ?? '', 240),
      shortDescription: clampStr(input.shortDescription, 500),
      heroImage: clampStr(input.heroImage || PLACE_IMAGES.buranaHero, 500),
      heroImageClassName: clampStr(input.heroImageClassName ?? 'object-center', 80),
      background: sanitizeStringArray(input.background, 1, 10, 2000, input.shortDescription),
      significance: sanitizeStringArray(input.significance, 1, 10, 2000, input.shortDescription),
      facts: sanitizeStringArray(input.facts, 1, 12, 600, input.shortDescription),
      gallery: (input.gallery || []).slice(0, 12).map((g, idx) => ({
        id: sanitizeId(g.id || `${slug}-${idx + 1}`).slice(0, 80),
        image: clampStr(g.image || input.heroImage, 500),
        caption: clampStr(g.caption, 400),
        imageClassName: clampStr(g.imageClassName ?? 'object-center', 80),
      })),
      coordinates: {
        lat: Number(input.coordinates?.lat ?? 42.7464),
        lng: Number(input.coordinates?.lng ?? 75.2503),
        latLabel: clampStr(input.coordinates?.latLabel || '42.7464° N', 40),
        lngLabel: clampStr(input.coordinates?.lngLabel || '75.2503° E', 40),
        mapX: Math.min(1000, Math.max(0, Number(input.coordinates?.mapX ?? 500))),
        mapY: Math.min(520, Math.max(0, Number(input.coordinates?.mapY ?? 260))),
        nearestCity: clampStr(input.coordinates?.nearestCity ?? '', 140),
        distanceNote: clampStr(input.coordinates?.distanceNote ?? '', 200),
      },
      tour360: {
        available: Boolean(input.tour360?.available && input.tour360?.panoramaImage),
        panoramaImage: clampStr(input.tour360?.panoramaImage ?? '', 500),
        previewImage: clampStr(input.tour360?.previewImage || input.heroImage, 500),
        previewImageClassName: clampStr(input.tour360?.previewImageClassName ?? 'object-center', 80),
        title: clampStr(input.tour360?.title || `${input.name} — 360°`, 180),
        statusNote: clampStr(
          input.tour360?.statusNote ||
            '360° панорамалык сүрөт азырынча даярдалуу баскычында.',
          600
        ),
      },
      status: input.status,
      featured: Boolean(input.featured),
      displayOrder: Math.min(1000, Math.max(0, Number(input.displayOrder ?? 10))),
      createdBy: existingSnap?.exists()
        ? (existingSnap.data() as FirestoreHistoricalPlace).createdBy
        : clampStr(adminUid, 128),
      createdAt: existingSnap?.exists()
        ? (existingSnap.data() as FirestoreHistoricalPlace).createdAt
        : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    if (existingSnap?.exists()) {
      await updateDoc(ref, {
        name: payload.name,
        region: payload.region,
        location: payload.location,
        period: payload.period,
        dimensionsOrElevation: payload.dimensionsOrElevation,
        unescoInfo: payload.unescoInfo,
        shortDescription: payload.shortDescription,
        heroImage: payload.heroImage,
        heroImageClassName: payload.heroImageClassName,
        background: payload.background,
        significance: payload.significance,
        facts: payload.facts,
        gallery: payload.gallery,
        coordinates: payload.coordinates,
        tour360: payload.tour360,
        status: payload.status,
        featured: payload.featured,
        displayOrder: payload.displayOrder,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteHistoricalPlace(slug: string): Promise<void> {
  const path = `historical_places/${slug}`;
  try {
    await deleteDoc(doc(db, 'historical_places', slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// 2. historical_figures
// -----------------------------------------------------------------------------
export async function listHistoricalFigures(
  includeDrafts = false
): Promise<FirestoreHistoricalFigure[]> {
  try {
    const colRef = collection(db, 'historical_figures');
    const q = includeDrafts
      ? query(colRef, limit(50))
      : query(colRef, where('status', '==', 'published'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as FirestoreHistoricalFigure);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'historical_figures');
  }
}

export async function saveHistoricalFigure(
  input: Omit<FirestoreHistoricalFigure, 'createdAt' | 'updatedAt' | 'createdBy'>,
  adminUid: string,
  isNew: boolean
): Promise<void> {
  const slug = sanitizeSlug(input.slug || input.name, 'figure');
  const path = `historical_figures/${slug}`;
  try {
    const ref = doc(db, 'historical_figures', slug);
    const existingSnap = isNew ? null : await getDoc(ref);
    if (existingSnap?.exists()) {
      await updateDoc(ref, {
        name: clampStr(input.name, 140),
        titleOrRole: clampStr(input.titleOrRole, 160),
        era: clampStr(input.era, 100),
        region: clampStr(input.region, 100),
        shortBio: clampStr(input.shortBio, 500),
        biography: clampStr(input.biography, 4000),
        image: clampStr(input.image || IMAGES.warriorHorse, 500),
        status: input.status,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        slug,
        name: clampStr(input.name, 140),
        titleOrRole: clampStr(input.titleOrRole, 160),
        era: clampStr(input.era, 100),
        region: clampStr(input.region, 100),
        shortBio: clampStr(input.shortBio, 500),
        biography: clampStr(input.biography, 4000),
        image: clampStr(input.image || IMAGES.warriorHorse, 500),
        status: input.status,
        createdBy: clampStr(adminUid, 128),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteHistoricalFigure(slug: string): Promise<void> {
  const path = `historical_figures/${slug}`;
  try {
    await deleteDoc(doc(db, 'historical_figures', slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// 3. writers
// -----------------------------------------------------------------------------
export async function listWriters(includeDrafts = false): Promise<FirestoreWriter[]> {
  try {
    const colRef = collection(db, 'writers');
    const q = includeDrafts
      ? query(colRef, limit(50))
      : query(colRef, where('status', '==', 'published'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as FirestoreWriter);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'writers');
  }
}

export async function saveWriter(
  input: Omit<FirestoreWriter, 'createdAt' | 'updatedAt' | 'createdBy'>,
  adminUid: string,
  isNew: boolean
): Promise<void> {
  const slug = sanitizeSlug(input.slug || input.name, 'writer');
  const path = `writers/${slug}`;
  try {
    const ref = doc(db, 'writers', slug);
    const existingSnap = isNew ? null : await getDoc(ref);
    const notableWorks = (input.notableWorks || [])
      .map((w) => clampStr(w, 200))
      .filter(Boolean)
      .slice(0, 10);

    if (existingSnap?.exists()) {
      await updateDoc(ref, {
        name: clampStr(input.name, 140),
        role: clampStr(input.role, 160),
        era: clampStr(input.era, 100),
        birthPlace: clampStr(input.birthPlace, 120),
        notableWorks,
        shortBio: clampStr(input.shortBio, 500),
        biography: clampStr(input.biography, 4000),
        image: clampStr(input.image || IMAGES.booksQuill, 500),
        status: input.status,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        slug,
        name: clampStr(input.name, 140),
        role: clampStr(input.role, 160),
        era: clampStr(input.era, 100),
        birthPlace: clampStr(input.birthPlace, 120),
        notableWorks,
        shortBio: clampStr(input.shortBio, 500),
        biography: clampStr(input.biography, 4000),
        image: clampStr(input.image || IMAGES.booksQuill, 500),
        status: input.status,
        createdBy: clampStr(adminUid, 128),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteWriter(slug: string): Promise<void> {
  const path = `writers/${slug}`;
  try {
    await deleteDoc(doc(db, 'writers', slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// 4. categories
// -----------------------------------------------------------------------------
export async function listCategories(includeDrafts = false): Promise<FirestoreCategory[]> {
  try {
    const colRef = collection(db, 'categories');
    const q = includeDrafts
      ? query(colRef, limit(50))
      : query(colRef, where('status', '==', 'published'), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as FirestoreCategory)
      .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'categories');
  }
}

export async function saveCategory(
  input: Omit<FirestoreCategory, 'createdAt' | 'updatedAt' | 'createdBy'>,
  adminUid: string,
  isNew: boolean
): Promise<void> {
  const slug = sanitizeSlug(input.slug || input.name, 'category');
  const path = `categories/${slug}`;
  try {
    const ref = doc(db, 'categories', slug);
    const existingSnap = isNew ? null : await getDoc(ref);
    if (existingSnap?.exists()) {
      await updateDoc(ref, {
        name: clampStr(input.name, 120),
        description: clampStr(input.description, 400),
        iconName: clampStr(input.iconName || 'Landmark', 60),
        image: clampStr(input.image || IMAGES.heroBurana, 500),
        displayOrder: Math.min(100, Math.max(0, Number(input.displayOrder ?? 1))),
        status: input.status,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        slug,
        name: clampStr(input.name, 120),
        description: clampStr(input.description, 400),
        iconName: clampStr(input.iconName || 'Landmark', 60),
        image: clampStr(input.image || IMAGES.heroBurana, 500),
        displayOrder: Math.min(100, Math.max(0, Number(input.displayOrder ?? 1))),
        status: input.status,
        createdBy: clampStr(adminUid, 128),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteCategory(slug: string): Promise<void> {
  const path = `categories/${slug}`;
  try {
    await deleteDoc(doc(db, 'categories', slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// 5. images
// -----------------------------------------------------------------------------
export async function listGalleryImages(includeDrafts = false): Promise<FirestoreGalleryImage[]> {
  try {
    const colRef = collection(db, 'images');
    const q = includeDrafts
      ? query(colRef, limit(50))
      : query(colRef, where('status', '==', 'published'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<FirestoreGalleryImage, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'images');
  }
}

export async function saveGalleryImage(
  input: Omit<FirestoreGalleryImage, 'createdAt' | 'updatedAt' | 'createdBy'>,
  adminUid: string,
  isNew: boolean
): Promise<void> {
  const id = sanitizeId(input.id || `img-${Date.now().toString(36)}`);
  const path = `images/${id}`;
  try {
    const ref = doc(db, 'images', id);
    const existingSnap = isNew ? null : await getDoc(ref);
    if (existingSnap?.exists()) {
      await updateDoc(ref, {
        title: clampStr(input.title, 160),
        caption: clampStr(input.caption, 400),
        url: clampStr(input.url, 500),
        placeSlug: clampStr(input.placeSlug, 80),
        entityType: input.entityType,
        status: input.status,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        title: clampStr(input.title, 160),
        caption: clampStr(input.caption, 400),
        url: clampStr(input.url, 500),
        placeSlug: clampStr(input.placeSlug, 80),
        entityType: input.entityType,
        status: input.status,
        createdBy: clampStr(adminUid, 128),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteGalleryImage(id: string): Promise<void> {
  const path = `images/${id}`;
  try {
    await deleteDoc(doc(db, 'images', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// 6. virtual_tours
// -----------------------------------------------------------------------------
export async function listVirtualTours(includeDrafts = false): Promise<FirestoreVirtualTour[]> {
  try {
    const colRef = collection(db, 'virtual_tours');
    const q = includeDrafts
      ? query(colRef, limit(50))
      : query(colRef, where('status', '==', 'published'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<FirestoreVirtualTour, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'virtual_tours');
  }
}

export async function saveVirtualTour(
  input: Omit<FirestoreVirtualTour, 'createdAt' | 'updatedAt' | 'createdBy'>,
  adminUid: string,
  isNew: boolean
): Promise<void> {
  const placeSlug = sanitizeSlug(input.placeSlug, 'burana');
  const id = sanitizeId(input.id || placeSlug);
  const path = `virtual_tours/${id}`;
  try {
    const ref = doc(db, 'virtual_tours', id);
    const existingSnap = isNew ? null : await getDoc(ref);
    if (existingSnap?.exists()) {
      await updateDoc(ref, {
        placeSlug,
        title: clampStr(input.title, 180),
        available: Boolean(input.available && input.panoramaImage),
        panoramaImage: clampStr(input.panoramaImage ?? '', 500),
        previewImage: clampStr(input.previewImage || PLACE_IMAGES.buranaHero, 500),
        statusNote: clampStr(input.statusNote, 600),
        status: input.status,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        placeSlug,
        title: clampStr(input.title, 180),
        available: Boolean(input.available && input.panoramaImage),
        panoramaImage: clampStr(input.panoramaImage ?? '', 500),
        previewImage: clampStr(input.previewImage || PLACE_IMAGES.buranaHero, 500),
        statusNote: clampStr(input.statusNote, 600),
        status: input.status,
        createdBy: clampStr(adminUid, 128),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteVirtualTour(id: string): Promise<void> {
  const path = `virtual_tours/${id}`;
  try {
    await deleteDoc(doc(db, 'virtual_tours', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// Explicit One-Time Admin Seeding (<= 10 docs per batch)
// -----------------------------------------------------------------------------
export async function seedInitialDatabase(adminUid: string): Promise<{ seededCount: number }> {
  let seededCount = 0;

  // Batch 1: historical_places (6 docs)
  try {
    const batch1 = writeBatch(db);
    HISTORICAL_PLACES.forEach((place, idx) => {
      const ref = doc(db, 'historical_places', place.slug);
      batch1.set(ref, {
        slug: place.slug,
        name: clampStr(place.name, 140),
        region: clampStr(place.region, 100),
        location: clampStr(place.location, 240),
        period: clampStr(place.period, 160),
        dimensionsOrElevation: clampStr(place.dimensionsOrElevation, 200),
        unescoInfo: clampStr(place.unescoInfo ?? '', 240),
        shortDescription: clampStr(place.shortDescription, 500),
        heroImage: clampStr(place.heroImage, 500),
        heroImageClassName: clampStr(place.heroImageClassName ?? 'object-center', 80),
        background: place.background.slice(0, 10),
        significance: place.significance.slice(0, 10),
        facts: place.facts.slice(0, 12),
        gallery: place.gallery.slice(0, 12).map((g) => ({
          id: g.id,
          image: g.image,
          caption: g.caption,
          imageClassName: g.imageClassName ?? 'object-center',
        })),
        coordinates: place.coordinates,
        tour360: {
          available: place.tour360.available,
          panoramaImage: place.tour360.panoramaImage ?? '',
          previewImage: place.tour360.previewImage,
          previewImageClassName: place.tour360.previewImageClassName ?? 'object-center',
          title: place.tour360.title,
          statusNote: place.tour360.statusNote,
        },
        status: 'published',
        featured: idx < 3,
        displayOrder: idx + 1,
        createdBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      seededCount++;
    });
    await batch1.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'historical_places');
  }

  // Batch 2: categories (4) + historical_figures (3) + writers (3) = 10 docs
  try {
    const batch2 = writeBatch(db);
    CATEGORY_CARDS.forEach((cat, idx) => {
      batch2.set(doc(db, 'categories', cat.id), {
        slug: cat.id,
        name: clampStr(cat.title.KG, 120),
        description: clampStr(cat.description.KG, 400),
        iconName: cat.id === 'monuments' ? 'Landmark' : cat.id === 'heroes' ? 'Users' : cat.id === 'writers' ? 'BookOpen' : 'MapPin',
        image: clampStr(cat.image, 500),
        displayOrder: idx + 1,
        status: 'published',
        createdBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      seededCount++;
    });

    const initialFigures: Omit<FirestoreHistoricalFigure, 'createdBy' | 'createdAt' | 'updatedAt'>[] = [
      {
        slug: 'kurmanjan-datka',
        name: 'Курманжан Датка',
        titleOrRole: 'Алай ханышасы · Мамлекеттик ишмер',
        era: '1811–1907',
        region: 'Ош облусу (Алай)',
        shortBio: 'XIX кылымдагы кыргыз элинин көрүнүктүү мамлекеттик ишмери, дипломат жана тынчтыктын символу.',
        biography:
          'Курманжан Датка (Маматбай кызы) — кыргыз тарыхындагы эң көрүнүктүү мамлекеттик ишмер айым. Алай кыргыздарын башкарып, татаал тарыхый доордо элдин биримдигин, тынчтыгын сактоодо зор дипломатиялык акылмандык көрсөткөн.',
        image: IMAGES.warriorHorse,
        status: 'published',
      },
      {
        slug: 'barsbek-kagan',
        name: 'Барсбек каган',
        titleOrRole: 'Энесай кыргыз каганатынын башкаруучусу',
        era: 'VII–VIII кылымдар',
        region: 'Энесай доору',
        shortBio: 'Кыргыз мамлекеттүүлүгүнүн бекемделишине негиз салган улуу каган жана кол башчы.',
        biography:
          'Барсбек каган VII кылымдын аягы — VIII кылымдын башында Энесай кыргыздарынын мамлекетин башкарып, анын эл аралык аброюн көтөргөн тарыхый инсан.',
        image: IMAGES.warriorHorse,
        status: 'published',
      },
      {
        slug: 'tailak-baatyr',
        name: 'Тайлак баатыр',
        titleOrRole: 'Улуттук баатыр · Кол башчы',
        era: '1796–1838',
        region: 'Нарын облусу',
        shortBio: 'XIX кылымдын башында кыргыз жеринин көз карандысыздыгын коргогон атактуу баатыр.',
        biography:
          'Тайлак Рыскул уулу Нарын өрөөнүндө элдик боштондук кыймылын жетектеп, Ата Журтун коргоодо эрдик көрсөткөн тарыхый баатыр.',
        image: IMAGES.warriorHorse,
        status: 'published',
      },
    ];
    initialFigures.forEach((fig) => {
      batch2.set(doc(db, 'historical_figures', fig.slug), {
        ...fig,
        createdBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      seededCount++;
    });

    const initialWriters: Omit<FirestoreWriter, 'createdBy' | 'createdAt' | 'updatedAt'>[] = [
      {
        slug: 'chyngyz-aitmatov',
        name: 'Чыңгыз Айтматов',
        role: 'Кыргыз Эл жазуучусу · Дүйнөлүк классик',
        era: '1928–2008',
        birthPlace: 'Талас облусу, Шекер айылы',
        notableWorks: ['Жамийла', 'Ак кеме', 'Кылым карытар бир күн', 'Саманчынын жолу'],
        shortBio: '«Жамийла», «Ак кеме» чыгармалары аркылуу кыргыз адабиятын дүйнөгө тааныткан улуу жазуучу.',
        biography:
          'Чыңгыз Төрөкулович Айтматов — XX кылымдын дүйнөлүк адабиятынын ири өкүлү. Анын чыгармалары 170тен ашуун тилге которулуп, кыргыз руханий дүйнөсүн бүткүл адамзатка тааныткан.',
        image: IMAGES.booksQuill,
        status: 'published',
      },
      {
        slug: 'jusup-balasagyn',
        name: 'Жусуп Баласагын',
        role: 'Орто кылымдык ойчул · Акын',
        era: 'XI кылым (~1015–1070)',
        birthPlace: 'Байыркы Баласагын (Чүй өрөөнү)',
        notableWorks: ['Кутадгу билиг (Кут алчу билим)'],
        shortBio: 'Баласагын шаарында төрөлүп, түрк элдеринин алгачкы энциклопедиялык поэмасын жараткан ойчул.',
        biography:
          'Жусуп Баласагын 1069–1070-жылдары «Кутадгу билиг» дастанын жазып, мамлекетти акылмандык, адилеттүүлүк менен башкаруу философиясын калтырган.',
        image: IMAGES.booksQuill,
        status: 'published',
      },
      {
        slug: 'alykul-osmonov',
        name: 'Алыкул Осмонов',
        role: 'Классик акын · Драматург',
        era: '1915–1950',
        birthPlace: 'Чүй облусу, Каптал-Арык айылы',
        notableWorks: ['Махабат', 'Жаңы ырлар', 'Менин жерим — ырдын жери'],
        shortBio: 'Кыргыз поэзиясына жаңы дем берген улуу лирик акын.',
        biography:
          'Алыкул Осмонов кыргыз поэзиясынын классикалык бийиктигин түзүп, Ысык-Көл, Ата Мекен жана адам тагдыры тууралуу өлбөс ырларды жараткан.',
        image: IMAGES.booksQuill,
        status: 'published',
      },
    ];
    initialWriters.forEach((w) => {
      batch2.set(doc(db, 'writers', w.slug), {
        ...w,
        createdBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      seededCount++;
    });

    await batch2.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'categories/figures/writers');
  }

  // Batch 3: virtual_tours (6 docs)
  try {
    const batch3 = writeBatch(db);
    HISTORICAL_PLACES.forEach((place) => {
      batch3.set(doc(db, 'virtual_tours', place.slug), {
        placeSlug: place.slug,
        title: clampStr(place.tour360.title, 180),
        available: place.tour360.available,
        panoramaImage: clampStr(place.tour360.panoramaImage ?? '', 500),
        previewImage: clampStr(place.tour360.previewImage, 500),
        statusNote: clampStr(place.tour360.statusNote, 600),
        status: 'published',
        createdBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      seededCount++;
    });
    await batch3.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'virtual_tours');
  }

  // Batch 4: images (6 primary photos)
  try {
    const batch4 = writeBatch(db);
    HISTORICAL_PLACES.forEach((place) => {
      batch4.set(doc(db, 'images', `${place.slug}-main`), {
        title: clampStr(place.name, 160),
        caption: clampStr(place.gallery[0]?.caption || place.shortDescription, 400),
        url: clampStr(place.heroImage, 500),
        placeSlug: place.slug,
        entityType: 'place',
        status: 'published',
        createdBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      seededCount++;
    });
    await batch4.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'images');
  }

  return { seededCount };
}
