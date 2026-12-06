import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DesignerLogo } from './DesignerLogo';

export function TopBrandBanner() {
  const [showMedjLabel, setShowMedjLabel] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setShowMedjLabel((prev) => !prev);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const bannerMarquee = [
    'BROADCAST & GLOBAL WAVES',
    'MEDJ-RADIO',
    'BENMEDJEGHAIA MOHAMED',
  ];

  return (
    <section aria-label="MEDJ-RADIO — بن مجغاية محمد" className="pt-4">
      <div
        className="relative overflow-hidden rounded-2xl border px-5 py-7 shadow-sm sm:px-8 sm:py-8"
        style={{
          background:
            'linear-gradient(125deg, #090e17 0%, #11262b 52%, #1c1917 100%)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        {/* Attractive Studio Banner Photography */}
        {!imgError && (
          <img
            src="./src/assets/images/radio_header_banner_1796547784789.jpg"
            alt="MEDJ-RADIO Broadcast Studio Banner"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        {/* High-Contrast Studio Gradient Scrim + Ambient Accent Aura */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(7, 11, 18, 0.90) 0%, rgba(7, 11, 18, 0.68) 50%, rgba(7, 11, 18, 0.88) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-20 start-10 h-64 w-64 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: 'var(--accent-primary)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center justify-between gap-6 lg:flex-row">
          {/* Square 3D Rotating BM Logo + 3D MEDJ-RADIO + Bold Arabic Name */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            <DesignerLogo size="lg" />

            <div className="text-center sm:text-start">
              <div
                className="medj-3d-text text-3xl tracking-wider sm:text-5xl"
                style={{ color: '#fcd34d' }}
                dir="ltr"
              >
                MEDJ-RADIO
              </div>
              <div
                className="mt-2 text-2xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]"
                style={{
                  fontFamily: '"Cairo", var(--font-display)',
                  textShadow: '0 2px 12px rgba(0,0,0,0.6)',
                }}
              >
                بن مجغاية محمد
              </div>
            </div>
          </div>

          {/* Right/End Zone: Slide Movement Between BROADCAST & GLOBAL WAVES and MEDJ-RADIO + Corrected Name */}
          <div className="flex w-full max-w-sm flex-col items-center lg:items-end">
            <div className="relative flex h-8 w-full items-center justify-center overflow-hidden lg:justify-end">
              <AnimatePresence mode="wait" initial={false}>
                {!showMedjLabel ? (
                  <motion.p
                    key="broadcast-waves"
                    initial={{ x: 28, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -28, opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="whitespace-nowrap text-xs font-extrabold tracking-[0.2em] text-amber-300 sm:text-sm"
                    dir="ltr"
                  >
                    BROADCAST &amp; GLOBAL WAVES
                  </motion.p>
                ) : (
                  <motion.p
                    key="medj-radio-tag"
                    initial={{ x: 28, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -28, opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="whitespace-nowrap text-sm font-black tracking-[0.22em] text-teal-300 sm:text-base"
                    style={{ fontFamily: '"Outfit", sans-serif' }}
                    dir="ltr"
                  >
                    MEDJ-RADIO
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Continuous Moving Slide Between BROADCAST & GLOBAL WAVES and MEDJ-RADIO */}
            <div
              className="ticker-container mt-1.5 w-full overflow-hidden rounded-lg border border-white/20 bg-black/45 px-2 py-1 backdrop-blur-sm"
              dir="ltr"
            >
              <div className="ticker-track-fast items-center text-[11px] font-bold text-white/95">
                {[...bannerMarquee, ...bannerMarquee].map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-3 px-2.5 whitespace-nowrap">
                    <span className={item === 'MEDJ-RADIO' ? 'text-amber-300' : 'text-white'}>
                      {item}
                    </span>
                    <span aria-hidden="true" className="text-teal-300">
                      ◆
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <p
              className="mt-2 font-mono text-sm font-bold tracking-wider text-white sm:text-base"
              style={{ textShadow: '0 1px 8px rgba(0,0,0,0.65)' }}
              dir="ltr"
            >
              BENMEDJEGHAIA MOHAMED
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
