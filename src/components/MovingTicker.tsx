import { useState } from 'react';
import { Check, Megaphone, Pencil, RotateCcw, X } from 'lucide-react';
import { LangCode, TranslationBundle } from '../i18n/translations';
import { RadioStation } from '../types/radio';

interface MovingTickerProps {
  lang: LangCode;
  t: TranslationBundle;
  currentStation: RadioStation | null;
  isPlaying: boolean;
  customMessage: string;
  onSaveCustomMessage: (msg: string) => void;
}

export function MovingTicker({
  lang,
  t,
  currentStation,
  isPlaying,
  customMessage,
  onSaveCustomMessage,
}: MovingTickerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(customMessage);

  const items: string[] = [];
  if (currentStation && isPlaying) {
    items.push(`${t.ticker.nowPlayingPrefix} ${currentStation.name}`);
  }
  if (customMessage.trim()) {
    items.push(customMessage.trim());
  }
  items.push(...t.ticker.defaultMessages);

  const handleOpenEdit = () => {
    setDraft(customMessage);
    setIsEditing(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveCustomMessage(draft.trim());
    setIsEditing(false);
  };

  const handleReset = () => {
    setDraft('');
    onSaveCustomMessage('');
    setIsEditing(false);
  };

  return (
    <section aria-label={t.ticker.badge} className="pt-3">
      <div
        className="overflow-hidden rounded-xl border transition-colors"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          {/* Fixed Lead Label */}
          <div
            className="flex shrink-0 items-center gap-2 px-3.5 py-2.5 text-xs font-bold"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-fg)',
            }}
          >
            <Megaphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{t.ticker.badge}</span>
          </div>

          {/* Scrolling Marquee Track */}
          <div className="ticker-container relative min-w-0 flex-1 overflow-hidden" dir="ltr">
            <div className="ticker-track py-2 text-xs font-medium sm:text-sm">
              {[...items, ...items].map((text, idx) => (
                <span
                  key={idx}
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className="inline-flex items-center gap-4 px-5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>{text}</span>
                  <span
                    aria-hidden="true"
                    className="text-[10px]"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    ◆
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Custom Text Edit Trigger */}
          <button
            type="button"
            onClick={() => (isEditing ? setIsEditing(false) : handleOpenEdit())}
            className="mx-2 inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <Pencil className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">{t.ticker.editBtn}</span>
          </button>
        </div>

        {/* Inline Custom Text Editor */}
        {isEditing && (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 border-t px-3.5 py-2.5 sm:flex-row sm:items-center"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t.ticker.placeholder}
              maxLength={180}
              autoFocus
              className="flex-1 rounded-lg border px-3 py-1.5 text-xs sm:text-sm focus:outline-none"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            />
            <div className="flex items-center gap-1.5">
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-primary-fg)',
                }}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.ticker.saveBtn}</span>
              </button>
              {customMessage && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{t.ticker.resetBtn}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                aria-label={t.ticker.cancelBtn}
                className="inline-flex cursor-pointer items-center justify-center rounded-lg border p-1.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
