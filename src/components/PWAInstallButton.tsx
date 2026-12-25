import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ variant?: 'compact' | 'card' }> = ({
  variant = 'compact',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        id="btn-install-pwa"
        onClick={install}
        className={
          variant === 'card'
            ? 'w-full min-h-[46px] flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer'
            : 'min-h-[40px] px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer'
        }
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>دابەزاندنا ئەپی</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          id="btn-install-ios"
          onClick={() => setShowIOSGuide(true)}
          className={
            variant === 'card'
              ? 'w-full min-h-[46px] flex items-center justify-center gap-2 rounded-xl border border-stone-300 dark:border-[#2A3140] text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-[#1B202C] font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer'
              : 'min-h-[40px] px-3 inline-flex items-center gap-1.5 rounded-xl border border-stone-300 dark:border-[#2A3140] text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-[#1B202C] font-bold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer'
          }
        >
          <Share className="w-3.5 h-3.5 shrink-0" />
          <span>دانانا سەر شاشێ</span>
        </button>

        <AnimatePresence>
          {showIOSGuide && (
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-sm p-4">
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#141821] border border-[#E6E2D9] dark:border-[#232936] p-6 text-right shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-extrabold text-stone-900 dark:text-stone-100">
                    دامەزراندنا <span dir="ltr">BARGARAY-e</span> ل سەر ئایفۆنێ
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowIOSGuide(false)}
                    aria-label="داخستن"
                    className="w-9 h-9 rounded-full flex items-center justify-center text-stone-500 hover:bg-stone-100 dark:hover:bg-[#1B202C] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <ol className="space-y-3 text-sm text-stone-600 dark:text-stone-300 leading-relaxed list-decimal list-inside">
                  <li>
                    د ناڤ Safari دا کلیکی ل سەر دوگمەیا <strong>Share</strong>{' '}
                    بکە.
                  </li>
                  <li>
                    بهێ خوارێ و <strong>Add to Home Screen</strong> هەلبژێرە.
                  </li>
                  <li>
                    پاشی <strong>Add</strong> بکە دا وەک ئەپ لسەر مۆبایلێ کار
                    بکەت.
                  </li>
                </ol>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="mt-6 w-full min-h-[46px] rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  باشە
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </>
    );
  }

  return null;
};
