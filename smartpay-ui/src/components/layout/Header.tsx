import { Bell, Menu, Search, User, ChevronDown, Globe } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { changeLanguage, getCurrentLanguage } from '../../i18n';

interface HeaderProps {
  onMenuClick: () => void;
  customerName: string;
  customerId: string;
}

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
];

export default function Header({ onMenuClick, customerName, customerId }: HeaderProps) {
  const { t } = useTranslation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const currentLang = getCurrentLanguage();

  const notifications = [
    { id: 1, title: t('transfers.transferSuccess'), message: '€5.000 → Marco Rossi', time: '2 min', unread: true },
    { id: 2, title: t('bills.paymentSuccess'), message: t('bills.electricity'), time: '1h', unread: true },
    { id: 3, title: t('beneficiaries.addSuccess'), message: 'Giulia Bianchi', time: '3h', unread: false },
  ];

  const handleLanguageChange = (langCode: string) => {
    changeLanguage(langCode);
    setShowLanguageMenu(false);
    window.location.reload();
  };

  const currentLanguage = languages.find(l => l.code === currentLang) || languages[0];

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-20">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-slate-100 rounded-lg lg:hidden transition-colors"
        >
          <Menu className="w-6 h-6 text-slate-600" />
        </button>
        
        {/* Search bar - hidden on mobile */}
        <div className="hidden md:flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-2.5 w-80 border border-slate-200 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={t('header.searchPlaceholder')}
            className="bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-400 w-full"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-1 md:gap-2">
        {/* Mobile search */}
        <button className="p-2 hover:bg-slate-100 rounded-lg md:hidden transition-colors">
          <Search className="w-5 h-5 text-slate-600" />
        </button>

        {/* Language Toggle */}
        <div className="relative">
          <button
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="flex items-center gap-2 px-3 py-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <span className="text-lg">{currentLanguage.flag}</span>
            <span className="hidden sm:inline text-sm font-medium text-slate-700">{currentLanguage.code.toUpperCase()}</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {showLanguageMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowLanguageMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-elevated border border-slate-100 z-50 animate-slide-up overflow-hidden">
                <div className="p-2">
                  <p className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5" />
                    {t('settings.language')}
                  </p>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors ${
                        currentLang === lang.code
                          ? 'bg-primary-50 text-primary-700 font-medium'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span>{lang.name}</span>
                      {currentLang === lang.code && (
                        <span className="ml-auto text-primary-600">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 hover:bg-slate-100 rounded-lg relative transition-colors"
          >
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>

          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-elevated border border-slate-100 z-50 animate-slide-up overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-semibold text-slate-800">{t('header.notifications')}</h3>
                  <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                    {t('header.markAllRead')}
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 hover:bg-slate-50 cursor-pointer border-b border-slate-50 last:border-0 transition-colors ${
                        notification.unread ? 'bg-primary-50/30' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-slate-800 text-sm">
                          {notification.title}
                        </h4>
                        {notification.unread && (
                          <span className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-1.5"></span>
                        )}
                      </div>
                      <p className="text-slate-500 text-sm mt-1">
                        {notification.message}
                      </p>
                      <p className="text-slate-400 text-xs mt-2">
                        {notification.time}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-3 p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center ring-2 ring-white shadow-sm">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-slate-800">{customerName}</p>
              <p className="text-xs text-slate-500">{customerId}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 hidden md:block" />
          </button>

          {showProfileMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowProfileMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-elevated border border-slate-100 z-50 animate-slide-up overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50">
                  <p className="font-semibold text-slate-800">{customerName}</p>
                  <p className="text-sm text-slate-500">{customerId}</p>
                </div>
                <div className="p-2">
                  <button className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                    {t('nav.profile')}
                  </button>
                  <button className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                    {t('nav.settings')}
                  </button>
                  <button className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                    {t('settings.security')}
                  </button>
                  <hr className="my-2 border-slate-100" />
                  <button className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium">
                    {t('common.logout')}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
