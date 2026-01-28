import { NavLink } from 'react-router-dom';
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

const menuItems = [
  {
    section: 'Payments',
    items: [
      { path: '/beneficiaries', icon: Users, label: 'Beneficiaries', description: 'Manage saved payees' },
      { path: '/scheduled', icon: Calendar, label: 'Scheduled Payments', description: 'Recurring payments' },
    ],
  },
  {
    section: 'Account',
    items: [
      { path: '/settings', icon: Settings, label: 'Settings', description: 'App preferences' },
      { path: '/notifications', icon: Bell, label: 'Notifications', description: 'Alert preferences' },
      { path: '/security', icon: Shield, label: 'Security', description: 'PIN & passwords' },
    ],
  },
  {
    section: 'Support',
    items: [
      { path: '/help', icon: HelpCircle, label: 'Help & Support', description: 'FAQs and contact' },
      { path: '/about', icon: Info, label: 'About', description: 'App information' },
      { path: '/terms', icon: FileText, label: 'Terms & Privacy', description: 'Legal documents' },
    ],
  },
];

export default function More() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">More</h1>
        <p className="text-slate-500 mt-1">Additional features and settings</p>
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
        <p className="text-sm text-slate-400">SmartPay Banking v1.0.0</p>
        <p className="text-xs text-slate-400 mt-1">© 2024 SmartPay Technologies</p>
      </div>
    </div>
  );
}
