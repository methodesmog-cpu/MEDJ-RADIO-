import { TranslationBundle } from '../i18n/translations';
import { DesignerLogo } from './DesignerLogo';

interface FooterProps {
  t: TranslationBundle;
}

export function Footer({ t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer id="designer" className="mt-16 pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-3xl border p-8 sm:p-12"
          style={{
            background:
              'linear-gradient(135deg, color-mix(in srgb, var(--accent-primary) 16%, var(--bg-surface)) 0%, var(--bg-surface) 52%, color-mix(in srgb, var(--accent-primary) 10%, var(--bg-subtle)) 100%)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
            viewBox="0 0 900 320"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <circle cx="760" cy="160" r="145" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="760" cy="160" r="105" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="760" cy="160" r="65" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 240 Q 220 150 450 240 T 900 220" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 270 Q 220 180 450 270 T 900 250" stroke="currentColor" strokeWidth="1" />
          </svg>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <DesignerLogo size="lg" />

              <div>
                <p
                  className="text-xs font-bold tracking-wider"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {t.designer.kicker}
                </p>

                <h2
                  className="mt-2 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                  style={{
                    color: 'var(--text-primary)',
                    fontFamily: '"Cairo", var(--font-display)',
                  }}
                >
                  {t.designer.name}
                </h2>

                <div className="medj-3d-sm mt-2 text-lg sm:text-xl" dir="ltr">
                  MEDJ-RADIO
                </div>

                <p
                  className="mt-2 text-sm font-semibold sm:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t.designer.role}
                </p>
              </div>
            </div>

            <div
              className="max-w-md border-t pt-5 lg:border-t-0 lg:border-s lg:ps-8 lg:pt-0"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.designer.bio}
              </p>
              <p
                className="mt-3 font-mono text-sm font-bold tracking-wide"
                style={{ color: 'var(--accent-primary)' }}
              >
                {t.designer.latinName}
              </p>
            </div>
          </div>
        </div>

        <p
          className="mt-6 text-center text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          © <span className="font-mono tabular-nums">{year}</span> {t.designer.copyright}
        </p>
      </div>
    </footer>
  );
}
