import React from 'react';
import { 
  LayoutDashboard, 
  AlertOctagon, 
  FileText, 
  Building, 
  Sparkles, 
  KeyRound, 
  CreditCard, 
  Users, 
  BookOpen, 
  ShieldCheck,
  ChevronRight,
  Headphones,
  Sliders,
  Globe
} from 'lucide-react';
import { ActiveView, SecurityAlert } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  alerts: SecurityAlert[];
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView,
  alerts,
  isMobileOpen,
  setIsMobileOpen
}) => {
  const { language, t } = useLanguage();
  const openAlertsCount = alerts.filter(a => a.status !== 'RESOLVED').length;

  const navItems = [
    {
      id: 'landing' as ActiveView,
      label: t.navInstitutional,
      icon: Globe,
      badge: 'Home',
      badgeColor: 'bg-indigo-100 text-indigo-700',
    },
    {
      id: 'dashboard' as ActiveView,
      label: t.navDashboard,
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'alerts' as ActiveView,
      label: t.navAlertCenter,
      icon: AlertOctagon,
      badge: openAlertsCount > 0 ? openAlertsCount : null,
      badgeColor: 'bg-[#DF1B41] text-white',
    },
    {
      id: 'audit_logs' as ActiveView,
      label: t.navAuditLogs,
      icon: FileText,
      badge: 'Live',
      badgeColor: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: 'msp_tenants' as ActiveView,
      label: t.navMspTenants,
      icon: Building,
      badge: null,
    },
    {
      id: 'ai_insights' as ActiveView,
      label: t.navAiInsights,
      icon: Sparkles,
      badge: 'Gemini',
      badgeColor: 'bg-[#635BFF]/10 text-[#635BFF]',
    },
    {
      id: 'onboarding' as ActiveView,
      label: t.navAzureRules,
      icon: KeyRound,
      badge: null,
    },
    {
      id: 'billing' as ActiveView,
      label: t.navBilling,
      icon: CreditCard,
      badge: null,
    },
    {
      id: 'team' as ActiveView,
      label: t.navTeam,
      icon: Users,
      badge: null,
    },
    {
      id: 'docs_tech' as ActiveView,
      label: t.navDocsTech,
      icon: BookOpen,
      badge: null,
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside className={`
        fixed lg:static top-0 bottom-0 left-0 z-40
        w-64 bg-[#0A2540] text-slate-300 flex flex-col justify-between
        transition-transform duration-200 ease-in-out border-r border-[#1B3857]
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div>
          {/* Logo & Brand Header */}
          <div className="h-16 px-6 flex items-center justify-between border-b border-[#1B3857]">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-[#635BFF] to-[#4A3EE6] flex items-center justify-center text-white shadow-md">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-extrabold text-white text-base tracking-tight leading-tight">
                  AD Sentinel
                </h1>
                <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
                  {t.brandSub}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="p-3">
            <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'pt' ? 'Menu Principal' : 'Main Navigation'}
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveView(item.id);
                      setIsMobileOpen(false);
                    }}
                    className={`
                      w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold
                      transition-all duration-150 cursor-pointer
                      ${isActive 
                        ? 'bg-[#635BFF] text-white shadow-md shadow-[#635BFF]/30' 
                        : 'text-slate-300 hover:bg-[#133353] hover:text-white'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-700 text-slate-200'}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Footer info & SOC status */}
        <div className="p-4 border-t border-[#1B3857]">
          <div className="bg-[#0e2c4b] rounded-xl p-3 border border-[#1d436a]">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[11px] font-bold text-slate-200">
                  {language === 'pt' ? 'SOC Motor Ativo' : 'SOC Engine Active'}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">v2.4.0</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1 leading-snug">
              {language === 'pt' ? 'Monitorando 5 Locatários M365 • Graph API v1.0' : 'Monitoring 5 M365 Tenants • Graph API v1.0'}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
            <span>CNPJ: 20.406.388/0001-32</span>
            <span>Schermanx</span>
          </div>
        </div>
      </aside>
    </>
  );
};

