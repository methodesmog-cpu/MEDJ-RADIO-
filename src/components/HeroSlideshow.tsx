import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2 } from 'lucide-react';
import { HERO_SLIDES, getCountryFlag } from '../data/radioCatalog';
import { LangCode, TranslationBundle } from '../i18n/translations';
import { HeroSlide, RadioStation } from '../types/radio';

interface HeroSlideshowProps {
  lang: LangCode;
  t: TranslationBundle;
  currentStation: RadioStation | null;
  isPlaying: boolean;
  onPlayStation: (station: RadioStation) => void;
  onTogglePlay: () => void;
}

function SlideArtwork({
  slide,
  lang,
  t,
  isActivePlaying,
}: {
  slide: HeroSlide;
  lang: LangCode;
  t: TranslationBundle;
  isActivePlaying: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const copy = slide.copy[lang];

  return (
    <div
      className="relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl p-6 text-white lg:min-h-[340px]"
      style={{
        background: `linear-gradient(135deg, ${slide.accentHex} 0%, ${slide.accentSecondaryHex} 100%)`,
      }}
    >
      {/* Destination / Studio Photography */}
      {slide.imageUrl && !imgError && (
        <img
          src={slide.imageUrl}
          alt={copy.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="ken-burns-slow absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Contrast Scrim for WCAG AA Foreground Readability */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            slide.imageUrl && !imgError
              ? 'linear-gradient(180deg, rgba(8, 12, 20, 0.55) 0%, rgba(8, 12, 20, 0.35) 42%, rgba(8, 12, 20, 0.88) 100%)'
              : 'transparent',
        }}
        aria-hidden="true"
      />

      {(!slide.imageUrl || imgError) && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          viewBox="0 0 600 400"
          fill="none"
          aria-hidden="true"
        >
          {slide.motif === 'vinyl' && (
            <>
              <circle cx="460" cy="200" r="170" stroke="white" strokeWidth="1.5" />
              <circle cx="460" cy="200" r="130" stroke="white" strokeWidth="1" strokeDasharray="6 6" />
              <circle cx="460" cy="200" r="90" stroke="white" strokeWidth="1.5" />
              <circle cx="460" cy="200" r="42" stroke="white" strokeWidth="2" />
              <circle cx="460" cy="200" r="12" fill="white" />
            </>
          )}
          {slide.motif === 'waves' && (
            <>
              <path d="M0 240 Q 150 140 300 240 T 600 240" stroke="white" strokeWidth="2" />
              <path d="M0 270 Q 150 170 300 270 T 600 270" stroke="white" strokeWidth="1.5" />
              <path d="M0 300 Q 150 200 300 300 T 600 300" stroke="white" strokeWidth="1" />
              <path d="M0 210 Q 150 110 300 210 T 600 210" stroke="white" strokeWidth="1" />
            </>
          )}
          {slide.motif === 'skyline' && (
            <>
              <line x1="60" y1="360" x2="60" y2="180" stroke="white" strokeWidth="8" strokeLinecap="round" />
              <line x1="95" y1="360" x2="95" y2="120" stroke="white" strokeWidth="8" strokeLinecap="round" />
              <line x1="130" y1="360" x2="130" y2="210" stroke="white" strokeWidth="8" strokeLinecap="round" />
              <line x1="165" y1="360" x2="165" y2="90" stroke="white" strokeWidth="8" strokeLinecap="round" />
              <line x1="200" y1="360" x2="200" y2="155" stroke="white" strokeWidth="8" strokeLinecap="round" />
              <circle cx="470" cy="120" r="80" stroke="white" strokeWidth="1.5" />
              <circle cx="470" cy="120" r="115" stroke="white" strokeWidth="1" strokeDasharray="4 8" />
            </>
          )}
          {slide.motif === 'aurora' && (
            <>
              <rect x="340" y="60" width="210" height="210" rx="105" stroke="white" strokeWidth="1.5" />
              <rect x="375" y="95" width="140" height="140" rx="70" stroke="white" strokeWidth="1.5" />
              <path d="M40 320 C 180 220, 320 340, 560 160" stroke="white" strokeWidth="2" />
            </>
          )}
          {slide.motif === 'classical' && (
            <>
              <line x1="0" y1="120" x2="600" y2="120" stroke="white" strokeWidth="1" />
              <line x1="0" y1="150" x2="600" y2="150" stroke="white" strokeWidth="1" />
              <line x1="0" y1="180" x2="600" y2="180" stroke="white" strokeWidth="1" />
              <line x1="0" y1="210" x2="600" y2="210" stroke="white" strokeWidth="1" />
              <line x1="0" y1="240" x2="600" y2="240" stroke="white" strokeWidth="1" />
              <circle cx="420" cy="180" r="76" stroke="white" strokeWidth="2" />
            </>
          )}
          {slide.motif === 'maghreb' && (
            <>
              <polygon points="440,60 530,150 440,240 350,150" stroke="white" strokeWidth="1.5" />
              <polygon points="440,95 495,150 440,205 385,150" stroke="white" strokeWidth="1.5" />
              <circle cx="440" cy="150" r="120" stroke="white" strokeWidth="1" strokeDasharray="5 5" />
            </>
          )}
          {slide.motif === 'tokyo' && (
            <>
              <circle cx="450" cy="180" r="110" stroke="white" strokeWidth="2" />
              <line x1="250" y1="180" x2="580" y2="180" stroke="white" strokeWidth="1" />
              <line x1="280" y1="220" x2="580" y2="220" stroke="white" strokeWidth="1" />
              <line x1="310" y1="260" x2="580" y2="260" stroke="white" strokeWidth="1" />
            </>
          )}
        </svg>
      )}

      <div className="relative z-10 flex items-center justify-between text-xs font-semibold text-white/95">
        <span className="flex items-center gap-2 rounded-lg bg-black/35 px-2.5 py-1 backdrop-blur-sm">
          <span className="text-base" aria-hidden="true">
            {getCountryFlag(slide.station.countryCode)}
          </span>
          <span>{copy.city}</span>
        </span>
        <span
          className="rounded-lg bg-black/35 px-2.5 py-1 font-mono tracking-wider tabular-nums backdrop-blur-sm"
          dir="ltr"
        >
          {slide.frequency}
        </span>
      </div>

      <div className="relative z-10 mt-auto mb-3 flex items-center gap-4 pt-12">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-black/40 backdrop-blur-md">
          {isActivePlaying ? (
            <div className="flex h-6 items-end gap-1" aria-hidden="true">
              {[0, 0.2, 0.4, 0.15].map((delay, i) => (
                <span
                  key={i}
                  className="eq-bar h-6 w-1 rounded-full bg-white"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </div>
          ) : (
            <Volume2 className="h-7 w-7 text-white" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0">
          <div className="text-xs font-medium text-white/85">{t.slideshow.highDefStream}</div>
          <div
            className="truncate text-xl font-bold tracking-tight text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {slide.station.name}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/25 pt-3 text-xs text-white/90">
        <span>{slide.station.tags.slice(0, 2).join(' · ')}</span>
        <span className="font-mono tabular-nums" dir="ltr">
          {slide.station.codec} · {slide.station.bitrate} kbps
        </span>
      </div>
    </div>
  );
}

function SlideThumbnail({ slide, city }: { slide: HeroSlide; city: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="relative mb-2 aspect-video w-full overflow-hidden rounded-md"
      style={{
        background: `linear-gradient(135deg, ${slide.accentHex} 0%, ${slide.accentSecondaryHex} 100%)`,
      }}
    >
      {slide.imageUrl && !imgError ? (
        <img
          src={slide.imageUrl}
          alt={city}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-lg">
          {getCountryFlag(slide.station.countryCode)}
        </div>
      )}
    </div>
  );
}

export function HeroSlideshow({
  lang,
  t,
  currentStation,
  isPlaying,
  onPlayStation,
  onTogglePlay,
}: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);

  const slide = HERO_SLIDES[activeIndex];
  const copy = slide.copy[lang];
  const isCurrentSlideActive = currentStation?.id === slide.station.id;
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (isHoverPaused || isManualPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isHoverPaused, isManualPaused]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleSelectSlide = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handlePrimaryPlay = () => {
    if (isCurrentSlideActive) {
      onTogglePlay();
    } else {
      onPlayStation(slide.station);
    }
  };

  return (
    <section
      id="slideshow"
      className="pt-4 pb-7 sm:pt-5 sm:pb-9"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      aria-label={t.slideshow.ariaLabel}
    >
      <div
        className={`overflow-hidden rounded-2xl border p-5 transition-all duration-300 sm:p-7 ${
          isCurrentSlideActive && isPlaying ? 'player-glow-active' : 'shadow-xs'
        }`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor:
            isCurrentSlideActive && isPlaying ? 'var(--accent-primary)' : 'var(--border-hairline)',
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: direction * (isRtl ? -24 : 24) }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * (isRtl ? 24 : -24) }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
          >
            {/* Editorial Copy & Controls */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p
                  className="text-xs font-semibold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {copy.kicker}
                </p>
                <h1
                  className="mt-3 max-w-2xl text-2xl font-bold leading-tight tracking-tight sm:text-4xl"
                  style={{ textWrap: 'balance', color: 'var(--text-primary)' }}
                >
                  {copy.title}
                </h1>
                <p
                  className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {copy.subtitle}
                </p>
              </div>

              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrimaryPlay}
                    className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition-transform duration-150 hover:scale-[1.02] hover:opacity-95 active:scale-[0.98]"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-primary-fg)',
                    }}
                  >
                    {isCurrentSlideActive && isPlaying ? (
                      <>
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                        <span>{t.slideshow.pauseNow}</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        <span>{t.slideshow.listenNow}</span>
                      </>
                    )}
                  </button>

                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {copy.city}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsManualPaused((prev) => !prev)}
                    aria-label={isManualPaused ? t.slideshow.resumeAuto : t.slideshow.pauseAuto}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {isManualPaused ? (
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.slideshow.prevSlide}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {isRtl ? (
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  <span
                    className="px-2 font-mono text-xs tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                    dir="ltr"
                  >
                    {activeIndex + 1} / {HERO_SLIDES.length}
                  </span>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.slideshow.nextSlide}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {isRtl ? (
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SlideArtwork
                key={slide.id}
                slide={slide}
                lang={lang}
                t={t}
                isActivePlaying={isCurrentSlideActive && isPlaying}
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Interactive 7-Slide Selector Strip */}
        <div
          className="mt-5 grid grid-cols-2 gap-2 border-t pt-4 sm:grid-cols-4 lg:grid-cols-7"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {HERO_SLIDES.map((item, idx) => {
            const active = idx === activeIndex;
            const itemCopy = item.copy[lang];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSlide(idx)}
                className="group flex cursor-pointer flex-col items-start rounded-lg px-2 py-2 text-start transition-colors"
                style={{
                  backgroundColor: active ? 'var(--bg-subtle)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                <SlideThumbnail slide={item} city={itemCopy.city} />
                <span className="flex w-full items-center justify-between text-[11px] font-medium">
                  <span className="truncate">{itemCopy.city}</span>
                  <span aria-hidden="true">{getCountryFlag(item.station.countryCode)}</span>
                </span>
                <span className="mt-0.5 w-full truncate text-xs font-semibold">
                  {item.station.name}
                </span>
                <span
                  className="mt-2 h-0.5 w-full rounded-full transition-colors"
                  style={{
                    backgroundColor: active
                      ? 'var(--accent-primary)'
                      : 'var(--border-hairline)',
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
