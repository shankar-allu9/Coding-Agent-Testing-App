import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  FileText,
  Users,
  Calendar,
  Settings,
  HelpCircle,
  LogOut,
  Landmark,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { t } = useTranslation();

  const navItems = [
    { path: '/', icon: LayoutDashboard, labelKey: 'nav.dashboard' },
    { path: '/accounts', icon: Wallet, labelKey: 'nav.accounts' },
    { path: '/transfers', icon: ArrowLeftRight, labelKey: 'nav.transfers' },
    { path: '/bills', icon: FileText, labelKey: 'nav.billPayments' },
    { path: '/beneficiaries', icon: Users, labelKey: 'nav.beneficiaries' },
    { path: '/scheduled', icon: Calendar, labelKey: 'nav.scheduledPayments' },
  ];

  const bottomNavItems = [
    { path: '/settings', icon: Settings, labelKey: 'nav.settings' },
    { path: '/help', icon: HelpCircle, labelKey: 'nav.support' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-72 bg-white border-r border-slate-200
          transform transition-transform duration-300 ease-in-out overflow-y-auto
          ${isOpen ? 'translate-x-0 z-50' : '-translate-x-full lg:translate-x-0 z-40'}
          lg:z-30
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center shadow-md">
            <Landmark className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">{t('common.appName')}</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">Digital Banking</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col h-[calc(100%-4rem)] py-4">
          <div className="flex-1 px-3 space-y-1">
            <p className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Menu
            </p>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{t(item.labelKey)}</span>
              </NavLink>
            ))}
          </div>

          {/* Bottom navigation */}
          <div className="px-3 space-y-1 border-t border-slate-100 pt-4">
            <p className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              {t('nav.support')}
            </p>
            {bottomNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{t(item.labelKey)}</span>
              </NavLink>
            ))}
            <button className="nav-item w-full text-red-600 hover:bg-red-50 hover:text-red-700">
              <LogOut className="w-5 h-5" />
              <span>{t('common.logout')}</span>
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
