import { ARAB_COUNTRY_CODES, CURATED_STATIONS } from '../data/radioCatalog';
import { RadioStation } from '../types/radio';

interface RadioBrowserStation {
  stationuuid: string;
  name: string;
  url: string;
  url_resolved: string;
  countrycode: string;
  tags: string;
  codec: string;
  bitrate: number;
  favicon: string;
  language: string;
}

const API_HOSTS = [
  'https://de1.api.radio-browser.info',
  'https://nl1.api.radio-browser.info',
  'https://at1.api.radio-browser.info',
  'https://fr1.api.radio-browser.info',
];

const cache = new Map<string, RadioStation[]>();

function mapApiStation(raw: RadioBrowserStation, fallbackCountry: string): RadioStation | null {
  const url = (raw.url_resolved || raw.url || '').trim();
  if (!url) return null;
  if (typeof window !== 'undefined' && window.location.protocol === 'https:' && !url.startsWith('https://')) {
    return null;
  }
  const name = (raw.name || '').trim();
  if (!name) return null;

  const tags = (raw.tags || '')
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 4);

  const cc = (raw.countrycode || fallbackCountry).toUpperCase();
  const group =
    cc === 'DZ' ? 'dz-regional' : ARAB_COUNTRY_CODES.has(cc) ? 'arab' : 'intl';

  return {
    id: raw.stationuuid || `${fallbackCountry}-${name.toLowerCase()}`,
    name,
    url,
    countryCode: cc,
    tags: tags.length ? tags : ['radio'],
    codec: (raw.codec || 'MP3').toUpperCase(),
    bitrate: raw.bitrate || 128,
    favicon: raw.favicon?.startsWith('https://') ? raw.favicon : undefined,
    language: raw.language || undefined,
    curated: false,
    group,
  };
}

export async function fetchStationsByCountry(countryCode: string): Promise<{
  stations: RadioStation[];
  fromFallback: boolean;
}> {
  if (countryCode === 'FEATURED') {
    return { stations: CURATED_STATIONS, fromFallback: false };
  }

  const cached = cache.get(countryCode);
  if (cached) {
    return { stations: cached, fromFallback: false };
  }

  // Arab All Collection: merge all curated Arab + Algerian stations + Arabic live stations from API
  if (countryCode === 'ARAB_ALL') {
    const curatedArab = CURATED_STATIONS.filter(
      (s) =>
        ARAB_COUNTRY_CODES.has(s.countryCode.toUpperCase()) ||
        s.language === 'arabic' ||
        s.tags.includes('arabic')
    );

    let apiData: RadioBrowserStation[] | null = null;
    for (const host of API_HOSTS) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(
          `${host}/json/stations/search?language=arabic&hidebroken=true&order=clickcount&reverse=true&limit=90`,
          { signal: controller.signal }
        );
        clearTimeout(timeout);
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json) && json.length > 0) {
            apiData = json;
            break;
          }
        }
      } catch {
        // Try next mirror
      }
    }

    if (!apiData) {
      return { stations: curatedArab, fromFallback: false };
    }

    const seen = new Set<string>(curatedArab.map((s) => s.name.toLowerCase()));
    const merged: RadioStation[] = [...curatedArab];
    for (const raw of apiData) {
      const mapped = mapApiStation(raw, raw.countrycode || 'DZ');
      if (!mapped) continue;
      const key = mapped.name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(mapped);
    }

    cache.set(countryCode, merged);
    return { stations: merged, fromFallback: false };
  }

  const curatedForCountry = CURATED_STATIONS.filter(
    (s) => s.countryCode.toUpperCase() === countryCode.toUpperCase()
  );

  let apiData: RadioBrowserStation[] | null = null;
  for (const host of API_HOSTS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(
        `${host}/json/stations/search?countrycode=${encodeURIComponent(
          countryCode
        )}&hidebroken=true&order=clickcount&reverse=true&limit=100`,
        { signal: controller.signal }
      );
      clearTimeout(timeout);
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json) && json.length > 0) {
          apiData = json;
          break;
        }
      }
    } catch {
      // Try next mirror
    }
  }

  if (!apiData) {
    const fallback = curatedForCountry.length > 0 ? curatedForCountry : CURATED_STATIONS;
    return { stations: fallback, fromFallback: curatedForCountry.length === 0 };
  }

  const seen = new Set<string>(curatedForCountry.map((s) => s.name.toLowerCase()));
  const mapped: RadioStation[] = [...curatedForCountry];

  for (const raw of apiData) {
    const station = mapApiStation(raw, countryCode);
    if (!station) continue;
    const key = station.name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    mapped.push(station);
  }

  cache.set(countryCode, mapped);
  return { stations: mapped, fromFallback: false };
}

export async function searchGlobalStations(query: string): Promise<RadioStation[]> {
  const clean = query.trim();
  if (!clean) return CURATED_STATIONS;

  const localMatches = CURATED_STATIONS.filter(
    (s) =>
      s.name.toLowerCase().includes(clean.toLowerCase()) ||
      s.tags.some((t) => t.includes(clean.toLowerCase())) ||
      (s.description && s.description.toLowerCase().includes(clean.toLowerCase()))
  );

  for (const host of API_HOSTS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(
        `${host}/json/stations/search?name=${encodeURIComponent(
          clean
        )}&hidebroken=true&order=clickcount&reverse=true&limit=60`,
        { signal: controller.signal }
      );
      clearTimeout(timeout);
      if (res.ok) {
        const json: RadioBrowserStation[] = await res.json();
        const seen = new Set<string>(localMatches.map((s) => s.name.toLowerCase()));
        const combined = [...localMatches];
        for (const raw of json) {
          const mapped = mapApiStation(raw, raw.countrycode || 'US');
          if (!mapped) continue;
          const k = mapped.name.toLowerCase();
          if (seen.has(k)) continue;
          seen.add(k);
          combined.push(mapped);
        }
        return combined;
      }
    } catch {
      // Try next mirror
    }
  }

  return localMatches;
}
