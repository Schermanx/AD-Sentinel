import React, { useState } from 'react';
import { 
  Shield, 
  Bell, 
  Search, 
  RefreshCw, 
  ChevronDown, 
  Building2, 
  CheckCircle2, 
  AlertTriangle,
  Flame,
  User,
  SlidersHorizontal,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { Tenant, SecurityAlert, UserRole } from '../types';

interface NavbarProps {
  tenants: Tenant[];
  selectedTenantId: string;
  onSelectTenant: (tenantId: string) => void;
  alerts: SecurityAlert[];
  currentUserRole: UserRole;
  onChangeUserRole: (role: UserRole) => void;
  onSyncNow: () => void;
  isSyncing: boolean;
  onOpenAlerts: () => void;
  onOpenAIInsights: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  tenants,
  selectedTenantId,
  onSelectTenant,
  alerts,
  currentUserRole,
  onChangeUserRole,
  onSyncNow,
  isSyncing,
  onOpenAlerts,
  onOpenAIInsights
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const openAlerts = alerts.filter(a => a.status !== 'RESOLVED');
  const criticalCount = openAlerts.filter(a => a.severity === 'CRITICAL').length;
  const currentTenant = tenants.find(t => t.id === selectedTenantId);

  const roleLabels: Record<UserRole, { label: string; badge: string }> = {
    MSP_ADMIN: { label: 'MSP Admin (Master)', badge: 'bg-[#635BFF]/10 text-[#635BFF]' },
    SOC_LEAD: { label: 'Líder SOC Security', badge: 'bg-red-500/10 text-red-600' },
    SECURITY_ANALYST: { label: 'Analista de Segurança', badge: 'bg-amber-500/10 text-amber-600' },
    IT_AUDITOR: { label: 'Auditor de Conformidade', badge: 'bg-blue-500/10 text-blue-600' },
    READ_ONLY: { label: 'Visualizador (Read-Only)', badge: 'bg-slate-500/10 text-slate-600' },
  };

  return (
    <header className="h-16 bg-white border-b border-[#E6EBF1] sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between shadow-xs">
      {/* Left section: Tenant Switcher */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        <div className="flex items-center space-x-2 text-[#0A2540] font-semibold text-sm">
          <div className="w-8 h-8 rounded-lg bg-[#0A2540] text-white flex items-center justify-center font-bold text-xs shadow-xs">
            AD
          </div>
          <span className="hidden md:inline font-bold tracking-tight text-[#0A2540]">
            AD Sentinel <span className="text-[#635BFF]">Master</span>
          </span>
        </div>

        <div className="h-5 w-px bg-slate-200 hidden sm:block"></div>

        {/* Tenant Selector Dropdown */}
        <div className="relative">
          <label htmlFor="tenant-select" className="sr-only">Selecionar Locatário</label>
          <div className="flex items-center bg-[#F6F9FC] border border-[#E6EBF1] rounded-lg px-2.5 py-1.5 hover:border-slate-300 transition-colors">
            <Building2 className="w-4 h-4 text-[#635BFF] mr-2 shrink-0" />
            <select
              id="tenant-select"
              value={selectedTenantId}
              onChange={(e) => onSelectTenant(e.target.value)}
              className="bg-transparent text-xs font-semibold text-[#091D2D] focus:outline-none cursor-pointer pr-4"
            >
              <option value="all">🏢 Todos os Locatários (Consolidado MSP)</option>
              {tenants.map(t => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.domain})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Health status badge */}
        {currentTenant && (
          <div className="hidden lg:flex items-center space-x-1.5 text-xs bg-emerald-50 text-emerald-700 font-medium px-2.5 py-1 rounded-full border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Saúde: {currentTenant.healthScore}%</span>
          </div>
        )}
      </div>

      {/* Right section: Sync, Search, AI, Notifications, User */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Sync Button */}
        <button
          onClick={onSyncNow}
          disabled={isSyncing}
          className="flex items-center space-x-1.5 text-xs font-medium text-slate-700 hover:text-[#0A2540] bg-[#F6F9FC] hover:bg-slate-100 border border-[#E6EBF1] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
          title="Sincronizar dados com Microsoft Graph API"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-slate-600 ${isSyncing ? 'animate-spin text-[#635BFF]' : ''}`} />
          <span className="hidden sm:inline">{isSyncing ? 'Sincronizando...' : 'Graph Sync'}</span>
        </button>

        {/* AI Insights Quick Trigger */}
        <button
          onClick={onOpenAIInsights}
          className="flex items-center space-x-1.5 text-xs font-semibold text-white bg-linear-to-r from-[#635BFF] to-[#4A3EE6] hover:opacity-95 px-3 py-1.5 rounded-lg shadow-xs transition-opacity cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden md:inline">IA Insights</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-600 hover:text-[#0A2540] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Ver alertas"
          >
            <Bell className="w-5 h-5" />
            {openAlerts.length > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DF1B41] text-[10px] font-bold text-white shadow-xs">
                {openAlerts.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Flame className="w-4 h-4 text-red-500" />
                  <span className="text-xs font-bold text-[#0A2540]">Alertas Ativos ({openAlerts.length})</span>
                </div>
                <span className="text-[11px] font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                  {criticalCount} Críticos
                </span>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {openAlerts.slice(0, 4).map((alert) => (
                  <div 
                    key={alert.id} 
                    onClick={() => { setShowNotifications(false); onOpenAlerts(); }}
                    className="p-3 hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        alert.severity === 'CRITICAL' ? 'bg-red-100 text-red-700' :
                        alert.severity === 'HIGH' ? 'bg-orange-100 text-orange-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {alert.severity}
                      </span>
                      <span className="text-[10px] text-slate-400">{alert.timestamp}</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800 mt-1 line-clamp-1">{alert.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{alert.tenantName} • {alert.affectedUser}</p>
                  </div>
                ))}
              </div>

              <div className="p-2 border-t border-slate-100 bg-slate-50 text-center">
                <button
                  onClick={() => { setShowNotifications(false); onOpenAlerts(); }}
                  className="text-xs font-semibold text-[#635BFF] hover:underline"
                >
                  Abrir Central de Alertas Completa →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Role Demo Switcher & Avatar */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center space-x-2 p-1.5 rounded-lg hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-linear-to-tr from-[#0A2540] to-[#635BFF] text-white flex items-center justify-center font-bold text-xs shadow-xs">
              SX
            </div>
            <div className="text-left hidden xl:block">
              <p className="text-xs font-bold text-[#0A2540] leading-tight">Schermanx</p>
              <p className="text-[10px] text-slate-500">{roleLabels[currentUserRole].label}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-[#0A2540]">Simulador de Perfil (RBAC)</p>
                <p className="text-[11px] text-slate-500">Alterne funções para testar permissões</p>
              </div>
              <div className="p-1">
                {(Object.keys(roleLabels) as UserRole[]).map((role) => (
                  <button
                    key={role}
                    onClick={() => { onChangeUserRole(role); setShowRoleMenu(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      currentUserRole === role ? 'bg-[#635BFF]/10 text-[#635BFF] font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{roleLabels[role].label}</span>
                    {currentUserRole === role && <CheckCircle2 className="w-3.5 h-3.5 text-[#635BFF]" />}
                  </button>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-slate-100 text-[11px] text-slate-400">
                Tenant: contatoscherman@gmail.com
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
