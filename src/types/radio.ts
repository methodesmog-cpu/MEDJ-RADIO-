import { LangCode } from '../i18n/translations';

export type StationGroup = 'dz-national' | 'dz-regional' | 'arab' | 'intl';

export interface RadioStation {
  id: string;
  name: string;
  url: string;
  countryCode: string;
  countryName?: string;
  tags: string[];
  codec: string;
  bitrate: number;
  favicon?: string;
  language?: string;
  curated?: boolean;
  description?: string;
  group?: StationGroup;
}

export interface CountryOption {
  code: string;
  region: 'featured' | 'europe' | 'arab' | 'americas' | 'asia';
}

export interface GenreOption {
  id: 'all' | 'news' | 'music' | 'jazz' | 'classical' | 'electronic' | 'rock' | 'culture';
  keywords: string[];
}

export interface LocalizedSlideCopy {
  kicker: string;
  title: string;
  subtitle: string;
  city: string;
}

export interface HeroSlide {
  id: string;
  copy: Record<LangCode, LocalizedSlideCopy>;
  frequency: string;
  accentHex: string;
  accentSecondaryHex: string;
  motif: 'waves' | 'vinyl' | 'skyline' | 'aurora' | 'classical' | 'tokyo' | 'maghreb';
  imageUrl?: string;
  station: RadioStation;
}
