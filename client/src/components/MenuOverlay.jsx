// Full-screen mobile/tablet navigation overlay menu
import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  LogOut,
  Home,
  Laptop,
  PackageSearch,
  Wrench,
  ShieldCheck,
  Heart,
  Shield,
  User,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

/**
 * Apple-style Fullscreen Menu Overlay:
 * Clean card-based navigation with icons, subtitles, active state indicator,
 * and account status card for mobile & tablet.
 */
export default function MenuOverlay({ isOpen, onClose, onNavigate, currentPage }) {
  const { user, isAdmin, isGuest, logout, openAuthModal } = useAuth();
  const { wishlistCount, setIsWishlistOpen } = useWishlist();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const items = [
    {
      label: 'Beranda',
      subtitle: 'Sorotan produk & promo terbaru',
      icon: Home,
      page: 'home',
      onClick: () => { onNavigate('home'); onClose(); }
    },
    {
      label: 'Katalog',
      subtitle: 'Laptop bisnis, RAM, SSD & peripheral',
      icon: Laptop,
      page: 'shop',
      onClick: () => { onNavigate('shop'); onClose(); }
    },
    {
      label: 'Pesanan',
      subtitle: 'Lacak pengiriman & riwayat transaksi',
      icon: PackageSearch,
      page: 'orders',
      onClick: () => { onNavigate('orders'); onClose(); }
    },
    {
      label: 'Jasa IT',
      subtitle: 'Upgrade hardware & workshop Depok',
      icon: Wrench,
      page: 'about',
      onClick: () => { onNavigate('about'); onClose(); }
    },
    {
      label: 'Standar QC',
      subtitle: 'Inspeksi ketat 32 titik & garansi 60 hari',
      icon: ShieldCheck,
      page: 'learn',
      onClick: () => { onNavigate('learn'); onClose(); }
    },
    {
      label: 'Favorit',
      subtitle: 'Daftar perangkat yang kamu simpan',
      badge: wishlistCount > 0 ? wishlistCount : null,
      icon: Heart,
      page: 'wishlist',
      onClick: () => { onClose(); setIsWishlistOpen(true); }
    },
    ...(isAdmin
      ? [{
          label: 'Dashboard Admin',
          subtitle: 'Kelola produk, pesanan & verifikasi',
          icon: Shield,
          page: 'admin',
          onClick: () => { onNavigate('admin'); onClose(); }
        }]
      : [])
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#F5F5F7]/82 backdrop-blur-2xl backdrop-saturate-150 flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi Utama"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32, mass: 0.85 }}
            className="flex-1 flex flex-col"
          >
          {/* Sticky Frosted Glass Top Bar */}
          <div className="sticky top-0 z-10 bg-white/70 backdrop-blur-2xl backdrop-saturate-150 border-b border-black/[0.06] px-4 sm:px-6">
            <div className="h-14 flex items-center justify-between max-w-[720px] w-full mx-auto">
              <div className="flex flex-col">
                <span className="text-[17px] font-semibold tracking-[-0.02em] text-[#1D1D1F] leading-tight">
                  TechCare
                </span>
                <span className="text-[11px] font-medium text-[#6E6E73] leading-tight">
                  Retail IT &amp; Hardware Studio
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white border border-[#E5E5EA] flex items-center justify-center text-[#1D1D1F] hover:bg-[#E8E8ED] active:scale-95 transition-all shadow-xs"
                aria-label="Tutup Menu"
              >
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Content */}
          <nav className="flex-1 max-w-[720px] w-full mx-auto px-4 sm:px-6 pt-4 pb-8 flex flex-col gap-4">
            {/* Account Card */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-white border border-[#E5E5EA] p-4 flex items-center justify-between gap-3 shadow-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center shrink-0 font-semibold text-[15px]">
                  {isGuest ? <User size={18} strokeWidth={1.8} /> : (user?.name?.[0]?.toUpperCase() || 'U')}
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#1D1D1F] truncate">
                    {isGuest ? 'Masuk ke Akun TechCare' : user?.name || 'Pengguna'}
                  </p>
                  <p className="text-[12px] text-[#6E6E73] truncate">
                    {isGuest
                      ? 'Simpan favorit, lacak pesanan & checkout cepat'
                      : `${isAdmin ? 'Administrator' : 'Member'} • ${user?.email || ''}`}
                  </p>
                </div>
              </div>
              {isGuest ? (
                <button
                  type="button"
                  onClick={() => { onClose(); openAuthModal('login'); }}
                  className="shrink-0 px-3.5 py-2 rounded-full bg-[#0071E3] text-white text-[13px] font-medium hover:bg-[#0077ED] active:scale-95 transition-all"
                >
                  Masuk
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => { logout(); onClose(); }}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-[12px] font-medium hover:bg-[#E8E8ED] active:scale-95 transition-all"
                >
                  <LogOut size={14} strokeWidth={1.8} />
                  <span>Keluar</span>
                </button>
              )}
            </motion.div>

            {/* Menu List */}
            <div className="rounded-2xl bg-white border border-[#E5E5EA] overflow-hidden divide-y divide-[#F0F0F5] shadow-xs">
              {items.map((item, idx) => {
                const isActive = currentPage === item.page;
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: shouldReduceMotion ? 0 : idx * 0.03,
                      ease: [0.25, 0.1, 0.25, 1]
                    }}
                  >
                    <button
                      type="button"
                      onClick={item.onClick}
                      className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors active:bg-[#F5F5F7] ${
                        isActive ? 'bg-[#0071E3]/[0.06]' : 'hover:bg-[#FAFAFC]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-[#0071E3] text-white'
                              : 'bg-[#F5F5F7] text-[#1D1D1F]'
                          }`}
                        >
                          <Icon size={18} strokeWidth={1.8} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[15px] font-semibold tracking-[-0.01em] ${
                                isActive ? 'text-[#0071E3]' : 'text-[#1D1D1F]'
                              }`}
                            >
                              {item.label}
                            </span>
                            {item.badge && (
                              <span className="px-1.5 py-0.5 rounded-full bg-[#0071E3] text-white text-[11px] font-semibold leading-none">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[12px] text-[#6E6E73] truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <ChevronRight
                        size={17}
                        strokeWidth={1.8}
                        className={isActive ? 'text-[#0071E3] shrink-0' : 'text-[#AEAEB2] shrink-0'}
                      />
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Trust Footer */}
            <div className="mt-auto pt-2 flex items-center justify-center gap-2 text-[12px] text-[#6E6E73]">
              <CheckCircle2 size={14} className="text-[#0071E3]" strokeWidth={2} />
              <span>Lulus 32 Titik QC &amp; Garansi Toko 60 Hari</span>
            </div>
          </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
