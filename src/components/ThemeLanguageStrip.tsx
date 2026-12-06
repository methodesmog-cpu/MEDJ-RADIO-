import {
  Coffee,
  Compass,
  Crown,
  Download,
  Flame,
  Gem,
  Globe,
  Leaf,
  Moon,
  MoonStar,
  Palette,
  Sparkles,
  Sun,
  Waves,
} from 'lucide-react';
import { APP_THEMES, ThemeId } from '../data/themes';
import { LANGUAGES, LangCode, TranslationBundle } from '../i18n/translations';

interface ThemeLanguageStripProps {
  theme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  lang: LangCode;
  onSelectLang: (lang: LangCode) => void;
  t: TranslationBundle;
  canShowInstall?: boolean;
  onOpenInstall?: () => void;
}

function ThemeIcon({ id }: { id: ThemeId }) {
  switch (id) {
    case 'nordic-light':
      return <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'ivory-amber':
      return <Coffee className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'ocean-breeze':
      return <Waves className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'rose-quartz':
      return <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'sahara-sand':
      return <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'midnight-slate':
      return <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'emerald-night':
      return <Leaf className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'indigo-night':
      return <MoonStar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'crimson-velvet':
      return <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'royal-plum':
      return <Crown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'obsidian-gold':
      return <Gem className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function ThemeLanguageStrip({
  theme,
  onSelectTheme,
  lang,
  onSelectLang,
  t,
  canShowInstall = false,
  onOpenInstall,
}: ThemeLanguageStripProps) {
  return (
    <section
      aria-label={`${t.appearanceBar.themeLabel} & ${t.appearanceBar.languageLabel}`}
      className="pt-4"
    >
      <div
        className="flex flex-col justify-between gap-3 rounded-2xl border px-4 py-3 lg:flex-row lg:items-center"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        {/* Themes Picker with Icons + Color Swatches */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: 'var(--text-muted)' }}
          >
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.appearanceBar.themeLabel}:</span>
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {APP_THEMES.map((item) => {
              const active = item.id === theme;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTheme(item.id)}
                  aria-pressed={active}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all duration-150"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                    color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  }}
                >
                  <ThemeIcon id={item.id} />
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                    style={{ backgroundColor: item.swatchPrimary }}
                    aria-hidden="true"
                  />
                  <span>{t.themes[item.id]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Language Picker */}
        <div
          className="flex flex-wrap items-center gap-2 border-t pt-2.5 lg:border-t-0 lg:pt-0"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: 'var(--text-muted)' }}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.appearanceBar.languageLabel}:</span>
          </span>

          <div
            className="inline-flex items-center gap-1 rounded-lg p-0.5"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
            role="group"
            aria-label={t.appearanceBar.languageLabel}
          >
            {LANGUAGES.map((l) => {
              const active = l.code === lang;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => onSelectLang(l.code)}
                  aria-pressed={active}
                  className="cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-all duration-150"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                    color: active ? 'var(--accent-primary-fg)' : 'var(--text-secondary)',
                  }}
                >
                  {l.label}
                </button>
              );
            })}
          </div>

          {canShowInstall && onOpenInstall && (
            <button
              type="button"
              onClick={onOpenInstall}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold shadow-xs transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-primary-fg)',
              }}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.pwa.installButton}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
