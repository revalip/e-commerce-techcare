import React from 'react';
import { motion } from 'framer-motion';
import { Home, LayoutGrid, Package, User, SlidersHorizontal } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * Apple Store iOS Liquid Glass 4-Tab Mobile Navigation Bar:
 * - Strictly 4 primary destinations (Beranda, Katalog, Pesanan, Akun/Admin)
 * - >= 48px tap targets & >= 11px legible labels
 * - Translucent frosted glass backdrop-blur-2xl surface with spring active indicator
 */
export default function MobileBottomNav({ currentPage, onNavigate }) {
  const { isAdmin, isGuest, openAuthModal } = useAuth();

  const items = [
    { key: 'home', label: 'Beranda', icon: Home, onClick: () => onNavigate('home') },
    {
      key: 'shop',
      label: 'Katalog',
      icon: LayoutGrid,
      onClick: () => onNavigate('shop'),
      activeMatch: ['shop', 'collections', 'product-detail']
    },
    {
      key: 'orders',
      label: 'Pesanan',
      icon: Package,
      onClick: () => onNavigate('orders'),
      activeMatch: ['orders', 'order-detail']
    },
    isAdmin
      ? {
          key: 'admin',
          label: 'Admin',
          icon: SlidersHorizontal,
          onClick: () => onNavigate('admin')
        }
      : {
          key: 'account',
          label: isGuest ? 'Masuk' : 'Akun',
          icon: User,
          onClick: () => (isGuest ? openAuthModal('login') : onNavigate('orders'))
        }
  ];

  return (
    <nav
      aria-label="Navigasi Mobile"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/70 backdrop-blur-2xl backdrop-saturate-150 border-t border-black/[0.08] shadow-[0_-4px_24px_rgba(0,0,0,0.05)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-[60px] max-w-md mx-auto px-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.activeMatch
            ? item.activeMatch.includes(currentPage)
            : currentPage === item.key;

          return (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] transition-colors cursor-pointer ${
                isActive ? 'text-[#0071E3]' : 'text-[#86868B] hover:text-[#1D1D1F]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobileNavActivePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-x-3 top-1.5 bottom-1.5 rounded-2xl bg-[#0071E3]/[0.09] -z-10"
                />
              )}
              <Icon size={20} strokeWidth={isActive ? 2.15 : 1.65} />
              <span className={`text-[11px] leading-none ${isActive ? 'font-semibold' : 'font-normal'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
