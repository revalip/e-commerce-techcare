import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Sparkles, X } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || '/api';
const CURRENT_VERSION_CODE = Number(import.meta.env.VITE_APP_VERSION_CODE || 2);

/**
 * Checks /api/app-version when running inside Capacitor Android APK.
 * Shows an Apple-style frosted-glass update prompt if a newer versionCode is available.
 */
export default function AppUpdateModal() {
  const [updateInfo, setUpdateInfo] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const isNative =
      typeof window !== 'undefined' &&
      Boolean(window.Capacitor?.isNativePlatform?.());

    if (!isNative) return;

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API_URL}/app-version`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (
          !cancelled &&
          data?.success &&
          Number(data.versionCode) > CURRENT_VERSION_CODE &&
          data.apkUrl
        ) {
          setUpdateInfo(data);
        }
      } catch {
        // Ignore offline/network errors silently
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const show = Boolean(updateInfo) && (!dismissed || updateInfo?.forceUpdate);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/35 backdrop-blur-md flex items-end sm:items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pembaruan Aplikasi Tersedia"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="w-full max-w-sm rounded-3xl bg-white/90 backdrop-blur-2xl border border-white/60 shadow-2xl p-6 text-[#1D1D1F]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0071E3] text-white flex items-center justify-center shrink-0">
                <Sparkles size={20} strokeWidth={1.8} />
              </div>
              {!updateInfo.forceUpdate && (
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  className="w-8 h-8 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#6E6E73] hover:text-[#1D1D1F]"
                  aria-label="Tutup"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em]">
              Update Tersedia (v{updateInfo.versionName})
            </h3>
            <p className="mt-1.5 text-[13px] text-[#6E6E73] leading-relaxed">
              {updateInfo.notes || 'Versi terbaru TechCare sudah siap diunduh dengan perbaikan dan fitur baru.'}
            </p>

            <div className="mt-5 flex flex-col gap-2">
              <a
                href={updateInfo.apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-2xl bg-[#0071E3] text-white text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-[#0077ED] active:scale-[0.98] transition-all"
              >
                <Download size={17} strokeWidth={2} />
                <span>Download Update</span>
              </a>
              {!updateInfo.forceUpdate && (
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  className="w-full py-2.5 rounded-2xl text-[13px] font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  Nanti Saja
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
