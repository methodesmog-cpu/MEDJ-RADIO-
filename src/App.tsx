import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioPlayerBar, PlaybackStatus } from './components/AudioPlayerBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlideshow } from './components/HeroSlideshow';
import { MovingTicker } from './components/MovingTicker';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { ExplorerTab, StationExplorer } from './components/StationExplorer';
import { ThemeLanguageStrip } from './components/ThemeLanguageStrip';
import { TopBrandBanner } from './components/TopBrandBanner';
import { CURATED_STATIONS } from './data/radioCatalog';
import { APP_THEMES, ThemeId } from './data/themes';
import { usePWAInstall } from './hooks/usePWAInstall';
import { LANGUAGES, LangCode, TRANSLATIONS } from './i18n/translations';
import { fetchStationsByCountry, searchGlobalStations } from './services/radioApi';
import { RadioStation } from './types/radio';

const FAVORITES_KEY = 'global_radio_favorites_v1';
const RECENT_KEY = 'global_radio_recent_v1';
const THEME_KEY = 'global_radio_theme_v2';
const LANG_KEY = 'global_radio_lang_v1';
const TICKER_KEY = 'global_radio_custom_ticker_v1';

function readStoredStations(key: string): RadioStation[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return 'nordic-light';
    const saved = localStorage.getItem(THEME_KEY) as ThemeId | null;
    return APP_THEMES.some((t) => t.id === saved) ? (saved as ThemeId) : 'nordic-light';
  });

  const [lang, setLang] = useState<LangCode>(() => {
    if (typeof window === 'undefined') return 'ar';
    const saved = localStorage.getItem(LANG_KEY) as LangCode | null;
    return LANGUAGES.some((l) => l.code === saved) ? (saved as LangCode) : 'ar';
  });

  const [customTicker, setCustomTicker] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem(TICKER_KEY) || '';
  });

  const [activeTab, setActiveTab] = useState<ExplorerTab>('browse');
  const [activeCountry, setActiveCountry] = useState<string>('FEATURED');
  const [stations, setStations] = useState<RadioStation[]>(CURATED_STATIONS);
  const [loading, setLoading] = useState<boolean>(false);
  const [fromFallback, setFromFallback] = useState<boolean>(false);
  const [isGlobalSearchActive, setIsGlobalSearchActive] = useState<boolean>(false);

  const [favorites, setFavorites] = useState<RadioStation[]>(() =>
    readStoredStations(FAVORITES_KEY)
  );
  const [recentStations, setRecentStations] = useState<RadioStation[]>(() =>
    readStoredStations(RECENT_KEY)
  );

  const [currentStation, setCurrentStation] = useState<RadioStation | null>(null);
  const [queue, setQueue] = useState<RadioStation[]>(CURATED_STATIONS);
  const [status, setStatus] = useState<PlaybackStatus>('idle');
  const [volume, setVolume] = useState<number>(0.85);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const t = TRANSLATIONS[lang];

  const { isInstallable, isInstalled, isIOS, isMobile, install } = usePWAInstall();
  const [showInstallModal, setShowInstallModal] = useState(false);

  useEffect(() => {
    if (isInstalled || !isMobile) return;
    try {
      if (sessionStorage.getItem('medj_pwa_prompt_dismissed') === '1') {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setShowInstallModal(true);
    }, 850);

    return () => window.clearTimeout(timer);
  }, [isInstalled, isMobile]);

  const handleCloseInstallModal = useCallback(() => {
    setShowInstallModal(false);
    try {
      sessionStorage.setItem('medj_pwa_prompt_dismissed', '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const themeMeta = APP_THEMES.find((item) => item.id === theme) || APP_THEMES[0];
    root.setAttribute('data-theme', themeMeta.id);
    if (themeMeta.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_KEY, themeMeta.id);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    const langMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
    root.lang = langMeta.code;
    root.dir = langMeta.dir;
    localStorage.setItem(LANG_KEY, langMeta.code);
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(TICKER_KEY, customTicker);
    } catch {
      // Ignore quota errors
    }
  }, [customTicker]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentStations));
    } catch {
      // Ignore quota errors
    }
  }, [recentStations]);

  const loadCountry = useCallback(async (countryCode: string) => {
    if (countryCode === 'FEATURED') {
      setStations(CURATED_STATIONS);
      setFromFallback(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    setFromFallback(false);
    const result = await fetchStationsByCountry(countryCode);
    setStations(result.stations);
    setFromFallback(result.fromFallback);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isGlobalSearchActive) {
      loadCountry(activeCountry);
    }
  }, [activeCountry, isGlobalSearchActive, loadCountry]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlaying = () => setStatus('playing');
    const handlePause = () => setStatus((prev) => (prev === 'error' ? 'error' : 'paused'));
    const handleWaiting = () => setStatus('loading');
    const handleError = () => setStatus('error');

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const playStation = useCallback(
    (station: RadioStation, newQueue?: RadioStation[]) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (newQueue && newQueue.length > 0) {
        setQueue(newQueue);
      }

      if (currentStation?.url === station.url) {
        if (audio.paused) {
          setStatus('loading');
          audio.play().catch(() => setStatus('error'));
        } else {
          audio.pause();
        }
        return;
      }

      setCurrentStation(station);
      setStatus('loading');
      audio.src = station.url;
      audio.load();
      audio.play().catch(() => {
        setStatus('error');
      });

      setRecentStations((prev) => {
        const filtered = prev.filter((item) => item.url !== station.url);
        return [station, ...filtered].slice(0, 16);
      });
    },
    [currentStation]
  );

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentStation) return;

    if (audio.paused) {
      setStatus('loading');
      audio.play().catch(() => setStatus('error'));
    } else {
      audio.pause();
    }
  }, [currentStation]);

  const handlePrevStation = useCallback(() => {
    if (!currentStation || queue.length === 0) return;
    const idx = queue.findIndex((s) => s.url === currentStation.url);
    const prevIdx = idx <= 0 ? queue.length - 1 : idx - 1;
    playStation(queue[prevIdx]);
  }, [currentStation, queue, playStation]);

  const handleNextStation = useCallback(() => {
    if (!currentStation || queue.length === 0) return;
    const idx = queue.findIndex((s) => s.url === currentStation.url);
    const nextIdx = idx === -1 || idx >= queue.length - 1 ? 0 : idx + 1;
    playStation(queue[nextIdx]);
  }, [currentStation, queue, playStation]);

  const handleRandomPlay = useCallback(() => {
    const pool = stations.length > 0 ? stations : CURATED_STATIONS;
    const idx = Math.floor(Math.random() * pool.length);
    playStation(pool[idx], pool);
  }, [stations, playStation]);

  const handleToggleFavorite = useCallback((station: RadioStation) => {
    setFavorites((prev) => {
      const exists = prev.some((s) => s.url === station.url);
      if (exists) {
        return prev.filter((s) => s.url !== station.url);
      }
      return [station, ...prev];
    });
  }, []);

  const handleGlobalSearch = useCallback(async (query: string) => {
    setIsGlobalSearchActive(true);
    setLoading(true);
    setFromFallback(false);
    const results = await searchGlobalStations(query);
    setStations(results);
    setLoading(false);
  }, []);

  const handleClearGlobalSearch = useCallback(() => {
    setIsGlobalSearchActive(false);
  }, []);

  const handleNavigateFavorites = () => {
    setActiveTab('favorites');
    const el = document.getElementById('explorer');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const isCurrentFavorite = currentStation
    ? favorites.some((s) => s.url === currentStation.url)
    : false;

  return (
    <div id="top" className="min-h-screen">
      <Header
        lang={lang}
        t={t}
        currentStation={currentStation}
        isPlaying={status === 'playing'}
        onNavigateFavorites={handleNavigateFavorites}
        onRandomPlay={handleRandomPlay}
      />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TopBrandBanner />

        <MovingTicker
          lang={lang}
          t={t}
          currentStation={currentStation}
          isPlaying={status === 'playing'}
          customMessage={customTicker}
          onSaveCustomMessage={setCustomTicker}
        />

        <ThemeLanguageStrip
          theme={theme}
          onSelectTheme={setTheme}
          lang={lang}
          onSelectLang={setLang}
          t={t}
          canShowInstall={!isInstalled}
          onOpenInstall={() => setShowInstallModal(true)}
        />

        <HeroSlideshow
          lang={lang}
          t={t}
          currentStation={currentStation}
          isPlaying={status === 'playing' || status === 'loading'}
          onPlayStation={(station) => playStation(station, CURATED_STATIONS)}
          onTogglePlay={handleTogglePlay}
        />

        <StationExplorer
          t={t}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          activeCountry={activeCountry}
          onCountryChange={setActiveCountry}
          stations={stations}
          favorites={favorites}
          recentStations={recentStations}
          loading={loading}
          fromFallback={fromFallback}
          currentStation={currentStation}
          isPlaying={status === 'playing' || status === 'loading'}
          onSelectStation={playStation}
          onToggleFavorite={handleToggleFavorite}
          onGlobalSearch={handleGlobalSearch}
          isGlobalSearchActive={isGlobalSearchActive}
          onClearGlobalSearch={handleClearGlobalSearch}
        />
      </main>

      <Footer t={t} />

      <AudioPlayerBar
        lang={lang}
        t={t}
        station={currentStation}
        status={status}
        volume={volume}
        isMuted={isMuted}
        isFavorite={isCurrentFavorite}
        onTogglePlay={handleTogglePlay}
        onPrev={handlePrevStation}
        onNext={handleNextStation}
        onVolumeChange={(val) => {
          setVolume(val);
          if (val > 0 && isMuted) setIsMuted(false);
        }}
        onToggleMute={() => setIsMuted((prev) => !prev)}
        onToggleFavorite={() => currentStation && handleToggleFavorite(currentStation)}
      />

      <PWAInstallPrompt
        t={t}
        isOpen={showInstallModal && !isInstalled}
        isInstallable={isInstallable}
        isIOS={isIOS}
        onInstall={install}
        onClose={handleCloseInstallModal}
      />

      <audio ref={audioRef} preload="none" />
    </div>
  );
}
