import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, MoreVertical, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface PWAInstallPromptProps {
  t: TranslationBundle;
  isOpen: boolean;
  isInstallable: boolean;
  isIOS: boolean;
  onInstall: () => Promise<boolean>;
  onClose: () => void;
}

export function PWAInstallPrompt({
  t,
  isOpen,
  isInstallable,
  isIOS,
  onInstall,
  onClose,
}: PWAInstallPromptProps) {
  const [platformTab, setPlatformTab] = useState<'android' | 'ios'>(isIOS ? 'ios' : 'android');

  useEffect(() => {
    setPlatformTab(isIOS ? 'ios' : 'android');
  }, [isIOS]);

  const steps = platformTab === 'ios' ? t.pwa.iosSteps : t.pwa.androidSteps;

  const handleNativeInstall = async () => {
    const accepted = await onInstall();
    if (accepted) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-xs sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 28, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-2xl border p-5 shadow-2xl sm:p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            {/* Header Row with App Icon + Title + Close */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border shadow-sm"
                  style={{
                    backgroundColor: '#090e17',
                    borderColor: 'var(--accent-primary)',
                  }}
                >
                  <img
                    src="./pwa-192x192.png"
                    alt="MEDJ-RADIO"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <div>
                  <h2
                    id="pwa-install-title"
                    className="text-base font-bold leading-snug sm:text-lg"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {t.pwa.modalTitle}
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    MEDJ-RADIO — بن مجغاية محمد
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.pwa.closeAria}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t.pwa.modalSubtitle}
            </p>

            {/* 1-Tap Native Install CTA when supported by Chromium/Android */}
            {isInstallable && (
              <button
                type="button"
                onClick={handleNativeInstall}
                className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99]"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-primary-fg)',
                }}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.pwa.installNowBtn}</span>
              </button>
            )}

            {/* Step-by-Step Guide for Android & iPhone */}
            <div
              className="mt-4 rounded-xl border p-3.5"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Smartphone className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                  <span>{t.pwa.guideTitle}</span>
                </span>
              </div>

              {/* Android / iOS Platform Switcher */}
              <div
                className="mt-2.5 grid grid-cols-2 gap-1 rounded-lg p-1"
                style={{ backgroundColor: 'var(--bg-surface)' }}
                role="tablist"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={platformTab === 'android'}
                  onClick={() => setPlatformTab('android')}
                  className="cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: platformTab === 'android' ? 'var(--accent-primary)' : 'transparent',
                    color: platformTab === 'android' ? 'var(--accent-primary-fg)' : 'var(--text-secondary)',
                  }}
                >
                  {t.pwa.androidTab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={platformTab === 'ios'}
                  onClick={() => setPlatformTab('ios')}
                  className="cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: platformTab === 'ios' ? 'var(--accent-primary)' : 'transparent',
                    color: platformTab === 'ios' ? 'var(--accent-primary-fg)' : 'var(--text-secondary)',
                  }}
                >
                  {t.pwa.iosTab}
                </button>
              </div>

              <ol className="mt-3 space-y-2.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold tabular-nums"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {index + 1}
                    </span>
                    <span className="flex-1">{step}</span>
                    {index === 0 && platformTab === 'android' && (
                      <MoreVertical className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                    )}
                    {index === 0 && platformTab === 'ios' && (
                      <Share className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                    )}
                    {index === 1 && (
                      <PlusSquare className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                {t.pwa.laterBtn}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
