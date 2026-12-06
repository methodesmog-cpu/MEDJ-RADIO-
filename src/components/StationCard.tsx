import { useState } from 'react';
import { Heart, Pause, Play, Radio } from 'lucide-react';
import { getCountryFlag } from '../data/radioCatalog';
import { TranslationBundle } from '../i18n/translations';
import { RadioStation } from '../types/radio';

interface StationCardProps {
  station: RadioStation;
  t: TranslationBundle;
  isCurrent: boolean;
  isPlaying: boolean;
  isFavorite: boolean;
  onSelect: (station: RadioStation) => void;
  onToggleFavorite: (station: RadioStation) => void;
}

export function StationCard({
  station,
  t,
  isCurrent,
  isPlaying,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: StationCardProps) {
  const [imgError, setImgError] = useState(false);
  const primaryTag = station.tags[0] || 'radio';
  const countryLabel =
    t.countries[station.countryCode.toUpperCase()] || station.countryCode.toUpperCase();

  return (
    <article
      onClick={() => onSelect(station)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(station);
        }
      }}
      className="group relative flex cursor-pointer flex-col justify-between rounded-xl border p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm"
      style={{
        backgroundColor: isCurrent ? 'var(--accent-soft)' : 'var(--bg-surface)',
        borderColor: isCurrent ? 'var(--accent-primary)' : 'var(--border-hairline)',
      }}
    >
      {/* Top Row: Cover + Title + Favorite */}
      <div className="flex items-start gap-3.5">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border text-xl"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {station.favicon && !imgError ? (
            <img
              src={station.favicon}
              alt={station.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <span aria-hidden="true" className="flex items-center justify-center">
              {station.countryCode ? (
                getCountryFlag(station.countryCode)
              ) : (
                <Radio className="h-5 w-5" style={{ color: 'var(--text-muted)' }} />
              )}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3
            className="line-clamp-2 text-sm font-semibold leading-snug"
            style={{ color: 'var(--text-primary)' }}
          >
            {station.name}
          </h3>
          <p
            className="mt-1 line-clamp-1 text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            {station.description || countryLabel}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(station);
          }}
          aria-label={isFavorite ? t.explorer.removeFavorite : t.explorer.addFavorite}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors"
          style={{
            color: isFavorite ? '#e11d48' : 'var(--text-muted)',
          }}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Row: Clean Unboxed Metadata + Play Button */}
      <div
        className="mt-4 flex items-center justify-between gap-3 border-t pt-3"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div
          className="flex min-w-0 items-center gap-1.5 text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="truncate">{primaryTag}</span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0 font-mono">{station.codec}</span>
          {station.bitrate > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="shrink-0 font-mono tabular-nums" dir="ltr">
                {station.bitrate}k
              </span>
            </>
          )}
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors"
          style={{
            backgroundColor:
              isCurrent && isPlaying ? 'var(--accent-primary)' : 'var(--bg-subtle)',
            color:
              isCurrent && isPlaying ? 'var(--accent-primary-fg)' : 'var(--text-primary)',
          }}
        >
          {isCurrent && isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 fill-current" />
          )}
        </span>
      </div>
    </article>
  );
}
