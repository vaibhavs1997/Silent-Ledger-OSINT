import rawCountryGeoJson from '../data/natural-earth-admin0-countries.geojson?raw';
import rawKashmirGeoJson from '../data/kashmir-disputed-areas.geojson?raw';

interface GeoFeature {
  type: string;
  properties: { ADMIN?: string; NAME_EN?: string; ISO_A3?: string; ADM0_A3?: string };
  geometry: { type: string; coordinates: unknown } | null;
}

interface DisputedAreaFeature {
  properties: { name?: string };
  geometry: { type: string; coordinates: unknown } | null;
}

const width = 960;
const height = 480;
const project = (point: number[]) =>
  [((point[0]! + 180) / 360) * width, ((90 - point[1]!) / 180) * height] as const;

function ringPath(ring: number[][]): string {
  const parts: string[] = [];
  let active = false;
  let previousX = 0;
  for (const coordinate of ring) {
    const [x, y] = project(coordinate);
    if (active && Math.abs(x - previousX) > width / 2) active = false;
    parts.push(`${active ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`);
    active = true;
    previousX = x;
  }
  return parts.join('');
}

function polygonPath(polygon: number[][][]): string {
  return polygon.map(ringPath).join('');
}

function geometryPath(feature: { geometry: GeoFeature['geometry'] }): string {
  const geometry = feature.geometry;
  if (!geometry) return '';
  if (geometry.type === 'Polygon') return polygonPath(geometry.coordinates as number[][][]);
  if (geometry.type === 'MultiPolygon')
    return (geometry.coordinates as number[][][][]).map(polygonPath).join('');
  return '';
}

export const worldMapViewBox = `0 0 ${width} ${height}`;
const rawCountries = JSON.parse(rawCountryGeoJson) as { features: GeoFeature[] };
export const worldCountries = rawCountries.features
  .map((feature) => ({
    name: feature.properties.NAME_EN ?? feature.properties.ADMIN ?? 'Unspecified territory',
    code: feature.properties.ISO_A3 ?? feature.properties.ADM0_A3 ?? '',
    path: geometryPath(feature),
  }))
  .filter((country) => country.code && country.path)
  .sort((a, b) => a.name.localeCompare(b.name));

const rawKashmirAreas = JSON.parse(rawKashmirGeoJson) as {
  features: DisputedAreaFeature[];
};

export const kashmirDisputedAreas = rawKashmirAreas.features
  .map((feature) => ({
    name: feature.properties.name ?? 'Kashmir-related disputed area',
    path: geometryPath(feature),
  }))
  .filter((area) => area.path);
