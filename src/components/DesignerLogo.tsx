import { useState } from 'react';

interface DesignerLogoProps {
  size?: 'sm' | 'lg';
}

const GLOBE_SRC = './src/assets/images/earth_globe_logo_1796548290635.jpg';

function GlobeFallbackSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="earthGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#082f49" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill="url(#earthGrad)" />
      <path
        d="M36 28 C48 22 68 24 78 36 C82 42 74 52 66 52 C56 52 50 44 42 44 C34 44 30 34 36 28 Z"
        fill="#22c55e"
        opacity="0.78"
      />
      <path
        d="M44 58 C58 56 76 62 82 76 C86 86 72 98 58 96 C46 94 38 78 40 66 Z"
        fill="#eab308"
        opacity="0.72"
      />
    </svg>
  );
}

export function EarthOrbitLogo({ size = 'lg' }: { size?: 'sm' | 'lg' }) {
  const [imgError, setImgError] = useState(false);
  const isSmall = size === 'sm';

  return (
    <div
      className={
        isSmall
          ? 'logo-3d-stage relative flex h-12 w-12 shrink-0 items-center justify-center'
          : 'logo-3d-stage relative flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32'
      }
      aria-label="MEDJ-RADIO — Planète Terre et B M en orbite"
      title="MEDJ-RADIO — B M"
    >
      {/* Realistic Floating 3D Planet Earth Sphere (No Square Frame) */}
      <div
        className={
          isSmall
            ? 'earth-sphere-3d relative h-8 w-8 overflow-hidden rounded-full'
            : 'earth-sphere-3d relative h-20 w-20 overflow-hidden rounded-full sm:h-24 sm:w-24'
        }
        style={{
          boxShadow: isSmall
            ? '0 0 12px rgba(56, 189, 248, 0.55), inset 0 0 6px rgba(186, 230, 253, 0.5)'
            : '0 0 24px rgba(56, 189, 248, 0.58), inset 0 0 12px rgba(186, 230, 253, 0.55)',
        }}
      >
        {!imgError ? (
          <img
            src={GLOBE_SRC}
            alt="Planète Terre — MEDJ-RADIO"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full scale-[1.24] object-cover object-center"
          />
        ) : (
          <GlobeFallbackSvg />
        )}

        {/* Realistic 3D Spherical Lighting & Atmosphere Rim */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 28% 25%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.03) 38%, rgba(2,6,23,0.42) 76%, rgba(2,6,23,0.82) 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Orbiting "B" & "M" Revolving Around the Planet Earth */}
      <div
        className={
          isSmall
            ? 'bm-orbit-ring pointer-events-none absolute inset-0.5 rounded-full border border-sky-300/40'
            : 'bm-orbit-ring pointer-events-none absolute inset-0.5 rounded-full border border-sky-300/45'
        }
        aria-hidden="true"
      >
        {/* Letter B at top pole of orbit */}
        <div
          className={
            isSmall
              ? 'bm-orbit-letter absolute -top-1.5 left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-amber-300 bg-slate-950/90 shadow-sm'
              : 'bm-orbit-letter absolute -top-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-amber-300 bg-slate-950/90 shadow-md sm:h-7 sm:w-7'
          }
        >
          <span
            className={isSmall ? 'text-[9px] font-black' : 'text-xs font-black sm:text-sm'}
            style={{
              fontFamily: '"Outfit", sans-serif',
              color: '#fcd34d',
              textShadow: '0 1px 4px rgba(0,0,0,0.8)',
            }}
            dir="ltr"
          >
            B
          </span>
        </div>

        {/* Letter M at bottom pole of orbit */}
        <div
          className={
            isSmall
              ? 'bm-orbit-letter absolute -bottom-1.5 left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-teal-300 bg-slate-950/90 shadow-sm'
              : 'bm-orbit-letter absolute -bottom-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-teal-300 bg-slate-950/90 shadow-md sm:h-7 sm:w-7'
          }
        >
          <span
            className={isSmall ? 'text-[9px] font-black' : 'text-xs font-black sm:text-sm'}
            style={{
              fontFamily: '"Outfit", sans-serif',
              color: '#5eead4',
              textShadow: '0 1px 4px rgba(0,0,0,0.8)',
            }}
            dir="ltr"
          >
            M
          </span>
        </div>
      </div>
    </div>
  );
}

export const SquareEmblem = EarthOrbitLogo;

export function DesignerLogo({ size = 'sm' }: DesignerLogoProps) {
  if (size === 'sm') {
    return (
      <div className="flex shrink-0 items-center gap-3">
        <EarthOrbitLogo size="sm" />
        <div className="flex flex-col leading-none">
          <span
            className="medj-3d-sm whitespace-nowrap text-lg tracking-wide sm:text-xl"
            dir="ltr"
          >
            MEDJ-RADIO
          </span>
        </div>
      </div>
    );
  }

  return <EarthOrbitLogo size="lg" />;
}
