import type { FeatureCollection, Geometry } from 'geojson';
import adm0Raw from './geo/kgz-adm0.json';
import adm1Raw from './geo/kgz-adm1.json';

export interface RegionProperties {
  shapeName: string;
  shapeISO: string;
  shapeID: string;
  shapeGroup: string;
  shapeType: string;
}

export interface RegionMeta {
  iso: string;
  kyrgyzName: string;
  color: string;
  borderColor: string;
  centerLat: number;
  centerLng: number;
}

export interface MajorCity {
  id: string;
  name: string;
  subtitle: string;
  lat: number;
  lng: number;
}

export const KYRGYZSTAN_ADM0 = adm0Raw as FeatureCollection<Geometry>;
export const KYRGYZSTAN_ADM1 = adm1Raw as FeatureCollection<Geometry, RegionProperties>;

export const KYRGYZSTAN_BOUNDS: [[number, number], [number, number]] = [
  [39.15, 69.2],
  [43.28, 80.32],
];

export const REGION_META_BY_ISO: Record<string, RegionMeta> = {
  'KG-C': {
    iso: 'KG-C',
    kyrgyzName: 'Чүй облусу',
    color: '#d97706',
    borderColor: '#92400e',
    centerLat: 42.72,
    centerLng: 74.92,
  },
  'KG-T': {
    iso: 'KG-T',
    kyrgyzName: 'Талас облусу',
    color: '#0284c7',
    borderColor: '#075985',
    centerLat: 42.45,
    centerLng: 72.15,
  },
  'KG-Y': {
    iso: 'KG-Y',
    kyrgyzName: 'Ысык-Көл облусу',
    color: '#0d9488',
    borderColor: '#115e59',
    centerLat: 42.18,
    centerLng: 77.72,
  },
  'KG-N': {
    iso: 'KG-N',
    kyrgyzName: 'Нарын облусу',
    color: '#4f46e5',
    borderColor: '#3730a3',
    centerLat: 41.38,
    centerLng: 75.65,
  },
  'KG-J': {
    iso: 'KG-J',
    kyrgyzName: 'Жалал-Абад облусу',
    color: '#16a34a',
    borderColor: '#166534',
    centerLat: 41.52,
    centerLng: 72.72,
  },
  'KG-O': {
    iso: 'KG-O',
    kyrgyzName: 'Ош облусу',
    color: '#b92b3a',
    borderColor: '#881337',
    centerLat: 40.05,
    centerLng: 73.28,
  },
  'KG-B': {
    iso: 'KG-B',
    kyrgyzName: 'Баткен облусу',
    color: '#9333ea',
    borderColor: '#6b21a8',
    centerLat: 39.88,
    centerLng: 70.65,
  },
};

export const ORDERED_REGIONS: RegionMeta[] = [
  REGION_META_BY_ISO['KG-C'],
  REGION_META_BY_ISO['KG-T'],
  REGION_META_BY_ISO['KG-Y'],
  REGION_META_BY_ISO['KG-N'],
  REGION_META_BY_ISO['KG-J'],
  REGION_META_BY_ISO['KG-O'],
  REGION_META_BY_ISO['KG-B'],
];

export const MAJOR_CITIES: MajorCity[] = [
  {
    id: 'bishkek',
    name: 'Бишкек',
    subtitle: 'Борбор шаар',
    lat: 42.8746,
    lng: 74.5698,
  },
  {
    id: 'osh',
    name: 'Ош',
    subtitle: 'Түштүк борбор',
    lat: 40.514,
    lng: 72.8161,
  },
];
