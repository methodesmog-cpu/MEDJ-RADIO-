import { useMemo, useState } from 'react';
import { Globe, Heart, History, Layers, Radio, Search, Shuffle, X } from 'lucide-react';
import { ARAB_COUNTRY_CODES, COUNTRIES, GENRES, getCountryFlag } from '../data/radioCatalog';
import { TranslationBundle } from '../i18n/translations';
import { RadioStation, StationGroup } from '../types/radio';
import { StationCard } from './StationCard';

export type ExplorerTab = 'browse' | 'favorites' | 'recent';

interface StationExplorerProps {
  t: TranslationBundle;
  activeTab: ExplorerTab;
  onTabChange: (tab: ExplorerTab) => void;
  activeCountry: string;
  onCountryChange: (code: string) => void;
  stations: RadioStation[];
  favorites: RadioStation[];
  recentStations: RadioStation[];
  loading: boolean;
  fromFallback: boolean;
  currentStation: RadioStation | null;
  isPlaying: boolean;
  onSelectStation: (station: RadioStation, queue: RadioStation[]) => void;
  onToggleFavorite: (station: RadioStation) => void;
  onGlobalSearch: (query: string) => void;
  isGlobalSearchActive: boolean;
  onClearGlobalSearch: () => void;
}

const REGION_IDS = ['all', 'arab', 'europe', 'americas', 'asia'] as const;
const GROUP_ORDER: StationGroup[] = ['dz-national', 'dz-regional', 'arab', 'intl'];
const PAGE_SIZE = 120;

function inferGroup(station: RadioStation): StationGroup {
  if (station.group) return station.group;
  const cc = station.countryCode.toUpperCase();
  if (cc === 'DZ') return 'dz-regional';
  if (ARAB_COUNTRY_CODES.has(cc) || station.language === 'arabic') return 'arab';
  return 'intl';
}

export function StationExplorer({
  t,
  activeTab,
  onTabChange,
  activeCountry,
  onCountryChange,
  stations,
  favorites,
  recentStations,
  loading,
  fromFallback,
  currentStation,
  isPlaying,
  onSelectStation,
  onToggleFavorite,
  onGlobalSearch,
  isGlobalSearchActive,
  onClearGlobalSearch,
}: StationExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState<(typeof GENRES)[number]['id']>('all');
  const [activeRegion, setActiveRegion] = useState<(typeof REGION_IDS)[number]>('all');
  const [groupedView, setGroupedView] = useState<boolean>(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const favoriteIds = useMemo(() => new Set(favorites.map((s) => s.url)), [favorites]);

  const visibleCountries = useMemo(() => {
    if (activeRegion === 'all') return COUNTRIES;
    return COUNTRIES.filter(
      (c) => c.code === 'FEATURED' || c.code === 'ARAB_ALL' || c.region === activeRegion
    );
  }, [activeRegion]);

  const sourceList = useMemo(() => {
    if (activeTab === 'favorites') return favorites;
    if (activeTab === 'recent') return recentStations;
    return stations;
  }, [activeTab, favorites, recentStations, stations]);

  const filteredStations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const genreObj = GENRES.find((g) => g.id === activeGenre);

    return sourceList.filter((station) => {
      const matchesSearch =
        !q ||
        station.name.toLowerCase().includes(q) ||
        station.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        (station.description && station.description.toLowerCase().includes(q));

      if (!matchesSearch) return false;
      if (!genreObj || genreObj.id === 'all') return true;

      return (
        station.tags.some((tag) => genreObj.keywords.some((kw) => tag.includes(kw))) ||
        genreObj.keywords.some((kw) => station.name.toLowerCase().includes(kw))
      );
    });
  }, [sourceList, searchQuery, activeGenre]);

  const displayedStations = useMemo(
    () => filteredStations.slice(0, visibleCount),
    [filteredStations, visibleCount]
  );

  // Organize displayed stations into categorized sections
  const groupedSections = useMemo(() => {
    const buckets: Record<StationGroup, RadioStation[]> = {
      'dz-national': [],
      'dz-regional': [],
      arab: [],
      intl: [],
    };
    for (const st of displayedStations) {
      buckets[inferGroup(st)].push(st);
    }
    return GROUP_ORDER.filter((g) => buckets[g].length > 0).map((g) => ({
      group: g,
      title: t.stationGroups[g],
      items: buckets[g],
    }));
  }, [displayedStations, t.stationGroups]);

  const handleCountryClick = (code: string) => {
    setVisibleCount(PAGE_SIZE);
    onClearGlobalSearch();
    onTabChange('browse');
    onCountryChange(code);
  };

  const handleRandomPlay = () => {
    const pool = filteredStations.length > 0 ? filteredStations : stations;
    if (pool.length === 0) return;
    const randomIndex = Math.floor(Math.random() * pool.length);
    onSelectStation(pool[randomIndex], pool);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim().length >= 2) {
      onTabChange('browse');
      onGlobalSearch(searchQuery.trim());
    }
  };

  const headingLabel =
    activeTab === 'favorites'
      ? t.explorer.favoritesHeading
      : activeTab === 'recent'
        ? t.explorer.recentHeading
        : isGlobalSearchActive
          ? `${t.explorer.globalSearchHeading} "${searchQuery}"`
          : t.countries[activeCountry] || activeCountry;

  const shouldRenderGrouped = groupedView && groupedSections.length > 1;

  return (
    <section id="explorer" className="space-y-6">
      {/* Toolbar Container */}
      <div
        className="flex flex-col gap-4 rounded-2xl border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Segmented View Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl p-1"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
            role="tablist"
            aria-label={t.nav.stations}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'browse'}
              onClick={() => onTabChange('browse')}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: activeTab === 'browse' ? 'var(--bg-surface)' : 'transparent',
                color: activeTab === 'browse' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.explorer.tabBrowse}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'favorites'}
              onClick={() => onTabChange('favorites')}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: activeTab === 'favorites' ? 'var(--bg-surface)' : 'transparent',
                color: activeTab === 'favorites' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.explorer.tabFavorites}</span>
              <span className="font-mono text-[11px] opacity-75 tabular-nums">
                ({favorites.length})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'recent'}
              onClick={() => onTabChange('recent')}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: activeTab === 'recent' ? 'var(--bg-surface)' : 'transparent',
                color: activeTab === 'recent' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.explorer.tabRecent}</span>
              <span className="font-mono text-[11px] opacity-75 tabular-nums">
                ({recentStations.length})
              </span>
            </button>
          </div>

          {/* Search Form + Random Station */}
          <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center lg:max-w-xl">
            <form onSubmit={handleSearchSubmit} className="relative flex-1">
              <Search
                className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--text-muted)' }}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                  if (!e.target.value.trim() && isGlobalSearchActive) {
                    onClearGlobalSearch();
                  }
                }}
                placeholder={t.explorer.searchPlaceholder}
                className="w-full rounded-xl border py-2.5 ps-10 pe-28 text-sm transition-colors focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              />
              {searchQuery.trim().length >= 2 && (
                <button
                  type="submit"
                  className="absolute end-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-primary-fg)',
                  }}
                >
                  {t.explorer.globalSearchBtn}
                </button>
              )}
            </form>

            <button
              type="button"
              onClick={handleRandomPlay}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.explorer.randomStation}</span>
            </button>
          </div>
        </div>

        {/* Region & Countries Selector */}
        {activeTab === 'browse' && (
          <div
            id="countries"
            className="space-y-3 border-t pt-4"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {REGION_IDS.map((regionId) => {
                  const active = activeRegion === regionId;
                  return (
                    <button
                      key={regionId}
                      type="button"
                      onClick={() => setActiveRegion(regionId)}
                      className="cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--text-primary)' : 'transparent',
                        color: active ? 'var(--bg-canvas)' : 'var(--text-secondary)',
                      }}
                    >
                      {t.regions[regionId]}
                    </button>
                  );
                })}
              </div>

              {isGlobalSearchActive && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    onClearGlobalSearch();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium hover:underline"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.explorer.clearGlobalSearch}</span>
                </button>
              )}
            </div>

            <div className="no-scrollbar flex flex-wrap gap-2">
              {visibleCountries.map((country) => {
                const isSelected = !isGlobalSearchActive && activeCountry === country.code;
                return (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => handleCountryClick(country.code)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-transform duration-150 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: isSelected ? 'var(--accent-primary)' : 'var(--bg-subtle)',
                      borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-hairline)',
                      color: isSelected ? 'var(--accent-primary-fg)' : 'var(--text-secondary)',
                    }}
                  >
                    <span aria-hidden="true">{getCountryFlag(country.code)}</span>
                    <span>{t.countries[country.code] || country.code}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Genre Filter Row + Group Organization Toggle */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {GENRES.map((genre) => {
              const active = activeGenre === genre.id;
              return (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() => {
                    setActiveGenre(genre.id);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  {t.genres[genre.id]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setGroupedView((prev) => !prev)}
            aria-pressed={groupedView}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: groupedView ? 'var(--accent-soft)' : 'var(--bg-subtle)',
              borderColor: groupedView ? 'var(--accent-primary)' : 'var(--border-hairline)',
              color: groupedView ? 'var(--accent-primary)' : 'var(--text-secondary)',
            }}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.stationGroups.groupedToggle}</span>
          </button>
        </div>
      </div>

      {/* Section Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div
          className="flex items-center gap-2 text-sm font-semibold"
          style={{ color: 'var(--text-primary)' }}
        >
          <span>{headingLabel}</span>
          <span
            className="font-mono text-xs font-normal tabular-nums"
            style={{ color: 'var(--text-muted)' }}
          >
            ({filteredStations.length} {t.explorer.stationCountUnit})
          </span>
        </div>

        {fromFallback && activeTab === 'browse' && (
          <p className="text-xs text-amber-600 dark:text-amber-400">
            {t.explorer.fallbackNotice}
          </p>
        )}
      </div>

      {/* Stations Display: Organized Sections OR Unified Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-xl border p-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="h-12 w-12 rounded-lg"
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                />
                <div className="flex-1 space-y-2">
                  <div
                    className="h-4 w-3/4 rounded"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  />
                  <div
                    className="h-3 w-1/2 rounded"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : displayedStations.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-14 text-center"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <Radio className="mb-3 h-8 w-8" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
          <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {activeTab === 'favorites'
              ? t.explorer.emptyFavoritesTitle
              : activeTab === 'recent'
                ? t.explorer.emptyRecentTitle
                : t.explorer.emptyBrowseTitle}
          </p>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            {activeTab === 'favorites'
              ? t.explorer.emptyFavoritesSub
              : activeTab === 'recent'
                ? t.explorer.emptyRecentSub
                : t.explorer.emptyBrowseSub}
          </p>
        </div>
      ) : shouldRenderGrouped ? (
        <div className="space-y-8">
          {groupedSections.map((section) => (
            <div key={section.group} className="space-y-3.5">
              <div
                className="flex items-center justify-between border-b pb-2"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <h2
                  className="text-base font-bold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {section.title}
                </h2>
                <span
                  className="font-mono text-xs tabular-nums"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {section.items.length} {t.explorer.stationCountUnit}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {section.items.map((station) => (
                  <StationCard
                    key={station.id}
                    station={station}
                    t={t}
                    isCurrent={currentStation?.url === station.url}
                    isPlaying={isPlaying}
                    isFavorite={favoriteIds.has(station.url)}
                    onSelect={(st) => onSelectStation(st, filteredStations)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayedStations.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              t={t}
              isCurrent={currentStation?.url === station.url}
              isPlaying={isPlaying}
              isFavorite={favoriteIds.has(station.url)}
              onSelect={(st) => onSelectStation(st, filteredStations)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}

      {!loading && visibleCount < filteredStations.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="cursor-pointer rounded-xl border px-6 py-2.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            {t.explorer.showMore} ({filteredStations.length - visibleCount} {t.explorer.remaining})
          </button>
        </div>
      )}
    </section>
  );
}
