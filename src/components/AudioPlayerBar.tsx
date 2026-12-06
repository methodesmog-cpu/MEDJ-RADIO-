import {
  Heart,
  Pause,
  Play,
  Radio,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getCountryFlag } from '../data/radioCatalog';
import { LangCode, TranslationBundle } from '../i18n/translations';
import { RadioStation } from '../types/radio';

export type PlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

interface AudioPlayerBarProps {
  lang: LangCode;
  t: TranslationBundle;
  station: RadioStation | null;
  status: PlaybackStatus;
  volume: number;
  isMuted: boolean;
  isFavorite: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onToggleFavorite: () => void;
}

export function AudioPlayerBar({
  lang,
  t,
  station,
  status,
  volume,
  isMuted,
  isFavorite,
  onTogglePlay,
  onPrev,
  onNext,
  onVolumeChange,
  onToggleMute,
  onToggleFavorite,
}: AudioPlayerBarProps) {
  const countryName = station
    ? t.countries[station.countryCode.toUpperCase()] || station.countryCode.toUpperCase()
    : '';
  const isRtl = lang === 'ar';

  const statusText = (() => {
    if (!station) return t.player.idleSubtitle;
    switch (status) {
      case 'loading':
        return t.player.loading;
      case 'playing':
        return `${countryName} · ${t.player.liveSuffix}`;
      case 'paused':
        return t.player.paused;
      case 'error':
        return t.player.error;
      default:
        return countryName;
    }
  })();

  return (
    <div className="fixed inset-x-0 bottom-3 z-50 px-3 sm:bottom-4 sm:px-6">
      <div
        className={`mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 rounded-2xl border px-3.5 shadow-lg backdrop-blur-md transition-all duration-200 sm:h-[72px] sm:gap-5 sm:px-5 ${
          status === 'playing' ? 'player-glow-active' : ''
        }`}
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
          borderColor: status === 'playing' ? 'var(--accent-primary)' : 'var(--border-hairline)',
        }}
      >
        {/* Station Info */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="relative shrink-0">
            {status === 'playing' && (
              <span
                aria-hidden="true"
                className="live-wave-ring pointer-events-none absolute inset-0 rounded-xl border-2"
                style={{ borderColor: 'var(--accent-primary)' }}
              />
            )}
            <div
              className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border text-lg"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: status === 'playing' ? 'var(--accent-primary)' : 'var(--border-hairline)',
              }}
            >
              {station ? (
                station.favicon ? (
                  <img
                    src={station.favicon}
                    alt={station.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <span aria-hidden="true">{getCountryFlag(station.countryCode)}</span>
                )
              ) : (
                <Radio className="h-5 w-5" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
              )}
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div
              className="truncate text-sm font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {station ? station.name : t.brandName}
            </div>
            <div
              className="truncate text-xs"
              style={{
                color:
                  status === 'error'
                    ? '#e11d48'
                    : status === 'playing'
                      ? 'var(--accent-primary)'
                      : 'var(--text-muted)',
              }}
            >
              {statusText}
            </div>
          </div>

          {/* Equalizer */}
          <div className="hidden h-5 items-end gap-0.5 sm:flex" aria-hidden="true">
            {[0, 0.2, 0.4, 0.15, 0.35].map((delay, idx) => (
              <span
                key={idx}
                className={`w-1 rounded-full transition-all ${status === 'playing' ? 'eq-bar h-5' : 'h-1.5'}`}
                style={{
                  backgroundColor:
                    status === 'playing' ? 'var(--accent-primary)' : 'var(--border-hairline)',
                  animationDelay: status === 'playing' ? `${delay}s` : undefined,
                }}
              />
            ))}
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={!station}
            aria-label={t.player.prev}
            className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-colors disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
            style={{ color: 'var(--text-secondary)' }}
          >
            {isRtl ? (
              <SkipForward className="h-4 w-4" aria-hidden="true" />
            ) : (
              <SkipBack className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            disabled={!station}
            aria-label={status === 'playing' ? t.player.pause : t.player.play}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl transition-transform duration-150 hover:scale-105 hover:opacity-95 active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:scale-100"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-fg)',
            }}
          >
            {status === 'playing' || status === 'loading' ? (
              <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-5 w-5 fill-current" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!station}
            aria-label={t.player.next}
            className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-colors disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
            style={{ color: 'var(--text-secondary)' }}
          >
            {isRtl ? (
              <SkipBack className="h-4 w-4" aria-hidden="true" />
            ) : (
              <SkipForward className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {station && (
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label={isFavorite ? t.explorer.removeFavorite : t.explorer.addFavorite}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-colors"
              style={{ color: isFavorite ? '#e11d48' : 'var(--text-muted)' }}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Volume */}
        <div className="hidden items-center gap-2 md:flex" dir="ltr">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? t.player.unmute : t.player.mute}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label={t.player.volume}
            className="h-1.5 w-24 cursor-pointer"
            style={{ accentColor: 'var(--accent-primary)' }}
          />
        </div>
      </div>
    </div>
  );
}
