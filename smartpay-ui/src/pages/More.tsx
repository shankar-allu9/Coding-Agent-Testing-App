import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Users,
  Calendar,
  Settings,
  HelpCircle,
  Info,
  FileText,
  Shield,
  Bell,
  ChevronRight,
} from 'lucide-react';

export default function More() {
  const { t } = useTranslation();
  
  const menuItems = [
    {
      section: t('more.payments'),
      items: [
        { path: '/beneficiaries', icon: Users, label: t('more.beneficiaries'), description: t('more.beneficiariesDesc') },
        { path: '/scheduled', icon: Calendar, label: t('more.scheduledPayments'), description: t('more.scheduledPaymentsDesc') },
      ],
    },
    {
      section: t('more.account'),
      items: [
        { path: '/settings', icon: Settings, label: t('more.settings'), description: t('more.settingsDesc') },
        { path: '/notifications', icon: Bell, label: t('more.notifications'), description: t('more.notificationsDesc') },
        { path: '/security', icon: Shield, label: t('more.security'), description: t('more.securityDesc') },
      ],
    },
    {
      section: t('more.support'),
      items: [
        { path: '/help', icon: HelpCircle, label: t('more.helpSupport'), description: t('more.helpSupportDesc') },
        { path: '/about', icon: Info, label: t('more.about'), description: t('more.aboutDesc') },
        { path: '/terms', icon: FileText, label: t('more.termsPrivacy'), description: t('more.termsPrivacyDesc') },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">{t('more.title')}</h1>
        <p className="text-slate-500 mt-1">{t('more.subtitle')}</p>
      </div>

      {menuItems.map((section) => (
        <div key={section.section} className="card">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
            {section.section}
          </h2>
          <div className="space-y-1">
            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </NavLink>
            ))}
          </div>
        </div>
      ))}

      {/* App Version */}
      <div className="text-center py-6">
        <p className="text-sm text-slate-400">{t('more.appVersion')}</p>
        <p className="text-xs text-slate-400 mt-1">{t('more.copyright')}</p>
      </div>
    </div>
  );
}
