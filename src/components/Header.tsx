import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Radio, Shuffle } from 'lucide-react';
import { LangCode, TranslationBundle } from '../i18n/translations';
import { RadioStation } from '../types/radio';
import { SquareEmblem } from './DesignerLogo';

interface HeaderProps {
  lang: LangCode;
  t: TranslationBundle;
  currentStation: RadioStation | null;
  isPlaying: boolean;
  onNavigateFavorites: () => void;
  onRandomPlay: () => void;
}

export function Header({
  lang,
  t,
  currentStation,
  isPlaying,
  onNavigateFavorites,
  onRandomPlay,
}: HeaderProps) {
  const [showArabicBrand, setShowArabicBrand] = useState(false);
  const [bgError, setBgError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setShowArabicBrand((prev) => !prev);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const headerSlideItems = [
    'MEDJ-RADIO',
    'بن مجغاية محمد',
    'BENMEDJEGHAIA MOHAMED',
    t.explorer.randomStation,
    currentStation && isPlaying ? currentStation.name : 'Alger · Paris · Zurich · London · Tokyo',
  ];

  return (
    <header
      className="sticky top-0 z-40 h-16 overflow-hidden border-b backdrop-blur-md transition-colors"
      style={{
        borderColor: 'var(--border-hairline)',
      }}
    >
      {/* Subtle Atmospheric Header Banner Texture */}
      {!bgError && (
        <img
          src="./src/assets/images/radio_header_banner_1796547784789.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
        />
      )}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 84%, transparent)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-3 sm:gap-5 sm:px-6 lg:px-8">
        {/* Zone 1: Square 3D Rotating BM Logo + Sliding Dual Brand Name (MEDJ-RADIO <-> بن مجغاية محمد) */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="MEDJ-RADIO — بن مجغاية محمد"
        >
          <SquareEmblem size="sm" />

          <div className="relative flex h-9 w-[140px] items-center overflow-hidden sm:w-[168px]">
            <AnimatePresence mode="wait" initial={false}>
              {!showArabicBrand ? (
                <motion.span
                  key="medj-radio"
                  initial={{ x: 26, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -26, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="medj-3d-sm block whitespace-nowrap text-base tracking-wide sm:text-xl"
                  dir="ltr"
                >
                  MEDJ-RADIO
                </motion.span>
              ) : (
                <motion.span
                  key="benmedjeghaia-ar"
                  initial={{ x: 26, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -26, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="block whitespace-nowrap text-base font-black sm:text-lg"
                  style={{
                    color: 'var(--text-primary)',
                    fontFamily: '"Cairo", var(--font-display)',
                  }}
                  dir="rtl"
                >
                  بن مجغاية محمد
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </a>

        {/* Zone 2: Moving Slide Track Between MEDJ-RADIO & Radio aléatoire + Compact Desktop Nav */}
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div
            className="ticker-container flex min-w-0 flex-1 items-center overflow-hidden rounded-lg border px-2 py-1"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--bg-subtle) 88%, transparent)',
              borderColor: 'var(--border-hairline)',
            }}
            dir="ltr"
            aria-label="MEDJ-RADIO Live Header Marquee"
          >
            <Radio
              className="me-1.5 h-3.5 w-3.5 shrink-0"
              style={{ color: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1 overflow-hidden">
              <div className="ticker-track-fast items-center text-xs font-bold">
                {[...headerSlideItems, ...headerSlideItems].map((item, idx) => (
                  <span
                    key={idx}
                    dir={lang === 'ar' && item === 'بن مجغاية محمد' ? 'rtl' : 'ltr'}
                    className="inline-flex items-center gap-3 px-3 whitespace-nowrap"
                    style={{
                      color:
                        item === 'MEDJ-RADIO'
                          ? 'var(--accent-primary)'
                          : 'var(--text-primary)',
                      fontFamily:
                        item === 'بن مجغاية محمد'
                          ? '"Cairo", var(--font-display)'
                          : undefined,
                    }}
                  >
                    <span>{item}</span>
                    <span
                      aria-hidden="true"
                      className="text-[10px]"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      ✦
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <nav
            className="hidden shrink-0 items-center gap-5 text-sm font-medium xl:flex"
            style={{ color: 'var(--text-secondary)' }}
          >
            <a
              href="#slideshow"
              className="shrink-0 whitespace-nowrap underline-offset-8 transition-colors hover:underline"
            >
              {t.nav.featured}
            </a>
            <a
              href="#explorer"
              className="shrink-0 whitespace-nowrap underline-offset-8 transition-colors hover:underline"
            >
              {t.nav.stations}
            </a>
            <a
              href="#countries"
              className="shrink-0 whitespace-nowrap underline-offset-8 transition-colors hover:underline"
            >
              {t.nav.countries}
            </a>
            <button
              type="button"
              onClick={onNavigateFavorites}
              className="shrink-0 cursor-pointer whitespace-nowrap underline-offset-8 transition-colors hover:underline"
            >
              {t.nav.favorites}
            </button>
          </nav>
        </div>

        {/* Zone 3: Random Radio Action */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onRandomPlay}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-opacity hover:opacity-90 sm:px-3.5"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-fg)',
            }}
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.explorer.randomStation}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
