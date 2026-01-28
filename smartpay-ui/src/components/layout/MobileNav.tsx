import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  FileText,
  MoreHorizontal,
} from 'lucide-react';

export default function MobileNav() {
  const { t } = useTranslation();

  const navItems = [
    { path: '/', icon: LayoutDashboard, labelKey: 'nav.dashboard' },
    { path: '/accounts', icon: Wallet, labelKey: 'nav.accounts' },
    { path: '/transfers', icon: ArrowLeftRight, labelKey: 'nav.transfers' },
    { path: '/bills', icon: FileText, labelKey: 'nav.billPayments' },
    { path: '/more', icon: MoreHorizontal, labelKey: 'nav.more' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 lg:hidden z-30 safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${
                isActive
                  ? 'text-primary-600 bg-primary-50'
                  : 'text-slate-500 hover:text-slate-700'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-semibold tracking-wide">{t(item.labelKey)}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
