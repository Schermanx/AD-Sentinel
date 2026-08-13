import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Users, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldAlert, 
  Zap, 
  CheckCircle2, 
  Clock, 
  Server, 
  Lock, 
  Sparkles,
  ExternalLink,
  ChevronRight,
  TrendingDown,
  Activity,
  Layers
} from 'lucide-react';
import { Tenant, SecurityAlert, AuditLog, ActiveView } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface DashboardViewProps {
  tenants: Tenant[];
  selectedTenantId: string;
  alerts: SecurityAlert[];
  auditLogs: AuditLog[];
  setActiveView: (view: ActiveView) => void;
  onOpenAlertDetail: (alert: SecurityAlert) => void;
  onSimulateThreat: (type: 'brute_force' | 'privilege_escalation') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  tenants,
  selectedTenantId,
  alerts,
  auditLogs,
  setActiveView,
  onOpenAlertDetail,
  onSimulateThreat,
}) => {
  const { language } = useLanguage();
  const isPt = language === 'pt';
  const currencySymbol = isPt ? 'R$' : '$';
  const savingsMultiplier = isPt ? 1 : 0.2;

  const filteredTenants = selectedTenantId === 'all' 
    ? tenants 
    : tenants.filter(t => t.id === selectedTenantId);

  const filteredAlerts = selectedTenantId === 'all'
    ? alerts
    : alerts.filter(a => a.tenantId === selectedTenantId);

  const filteredLogs = selectedTenantId === 'all'
    ? auditLogs
    : auditLogs.filter(l => l.tenantId === selectedTenantId);

  // Compute aggregate statistics
  const totalUsers = filteredTenants.reduce((acc, t) => acc + t.usersCount, 0);
  const totalSavings = filteredTenants.reduce((acc, t) => acc + t.potentialSavingsYearlyBrl, 0);
  const avgHealth = Math.round(filteredTenants.reduce((acc, t) => acc + t.healthScore, 0) / (filteredTenants.length || 1));
  const avgMfa = Math.round(filteredTenants.reduce((acc, t) => acc + t.mfaEnforcementPct, 0) / (filteredTenants.length || 1));
  const unassignedLic = filteredTenants.reduce((acc, t) => acc + t.unassignedLicenses, 0);

  const openCriticalAlerts = filteredAlerts.filter(a => a.severity === 'CRITICAL' && a.status !== 'RESOLVED');
  const openHighAlerts = filteredAlerts.filter(a => a.severity === 'HIGH' && a.status !== 'RESOLVED');

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome with quick stats */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#635BFF] bg-[#635BFF]/10 px-2.5 py-0.5 rounded-full">
              Enterprise SOC Hub
            </span>
            <span className="text-xs text-slate-400">
              {isPt ? 'Microsoft Graph API Conectada' : 'Microsoft Graph API Connected'}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-[#0A2540] mt-1 tracking-tight">
            {selectedTenantId === 'all' 
              ? (isPt ? 'Painel de Controle Central MSP' : 'MSP Central Control Panel') 
              : filteredTenants[0]?.name}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {isPt 
              ? 'Monitorando identidades do Active Directory, políticas de Acesso Condicional e despesas com M365.'
              : 'Monitoring Active Directory identities, Conditional Access policies, and M365 license expenses.'}
          </p>
        </div>

        {/* Quick simulation controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onSimulateThreat('brute_force')}
            className="text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-3 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-red-600" />
            <span>{isPt ? 'Simular Força Bruta' : 'Simulate Brute Force'}</span>
          </button>

          <button
            onClick={() => onSimulateThreat('privilege_escalation')}
            className="text-xs font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 border border-orange-200 px-3 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-orange-600" />
            <span>{isPt ? 'Simular Elevação Admin' : 'Simulate Admin Elevation'}</span>
          </button>

          <button
            onClick={() => setActiveView('ai_insights')}
            className="text-xs font-semibold text-white bg-[#635BFF] hover:bg-[#4A3EE6] px-3.5 py-2 rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isPt ? 'Auditoria Gemini IA' : 'Gemini AI Audit'}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Health Score */}
        <div className="bg-white rounded-2xl p-5 border border-[#E6EBF1] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {isPt ? 'Índice de Saúde AD / M365' : 'AD / M365 Health Score'}
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <div className="flex items-baseline space-x-1">
              <span className="text-3xl font-extrabold text-[#0A2540]">{avgHealth}</span>
              <span className="text-sm font-semibold text-slate-400">/100</span>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center">
              <ArrowUpRight className="w-3 h-3 mr-0.5" /> {isPt ? '+4% vs mês ant.' : '+4% vs prev. mo.'}
            </span>
          </div>
          <div className="mt-3 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${
                avgHealth > 85 ? 'bg-emerald-500' : avgHealth > 70 ? 'bg-amber-500' : 'bg-red-500'
              }`}
              style={{ width: `${avgHealth}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            {isPt ? 'Adesão MFA global:' : 'Global MFA adoption:'} <span className="font-semibold text-slate-700">{avgMfa}%</span>
          </p>
        </div>

        {/* Card 2: Monitored Users */}
        <div className="bg-white rounded-2xl p-5 border border-[#E6EBF1] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {isPt ? 'Contas & Licenças Ativas' : 'Active Accounts & Seats'}
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#635BFF]/10 text-[#635BFF] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-[#0A2540]">
              {totalUsers.toLocaleString(isPt ? 'pt-BR' : 'en-US')}
            </span>
            <span className="text-xs font-semibold text-[#635BFF] bg-[#635BFF]/10 px-2 py-0.5 rounded-full">
              {filteredTenants.length} {isPt ? 'Tenants' : 'Tenants'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-3 flex items-center justify-between">
            <span>{isPt ? 'Licenças ociosas:' : 'Unused seats:'}</span>
            <span className="font-bold text-amber-600">{unassignedLic} {isPt ? 'unidades' : 'units'}</span>
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {isPt ? 'Sincronizado em tempo real' : 'Real-time synchronization'}
          </p>
        </div>

        {/* Card 3: License Cost Savings */}
        <div className="bg-white rounded-2xl p-5 border border-[#E6EBF1] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {isPt ? 'Economia em Licenças (Ano)' : 'Annual License Savings'}
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-emerald-600">
              {currencySymbol} {(totalSavings * savingsMultiplier).toLocaleString(isPt ? 'pt-BR' : 'en-US', { maximumFractionDigits: 0 })}
            </span>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              {isPt ? 'Oportunidade' : 'Opportunity'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-3">
            {isPt ? 'Baseado em desatribuição e downgrade M365 E5 → E3' : 'Based on unassigned seats & M365 E5 → E3 downgrade'}
          </p>
          <button 
            onClick={() => setActiveView('billing')}
            className="text-[11px] font-bold text-[#635BFF] hover:underline mt-1 block cursor-pointer"
          >
            {isPt ? 'Ver Detalhes do Otimizador →' : 'View FinOps Optimizer →'}
          </button>
        </div>

        {/* Card 4: Critical Incidents */}
        <div className="bg-white rounded-2xl p-5 border border-[#E6EBF1] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {isPt ? 'Alertas de Risco Alto/Crítico' : 'High/Critical Risk Alerts'}
            </span>
            <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-red-600">
              {openCriticalAlerts.length + openHighAlerts.length}
            </span>
            <span className="text-xs font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded-full">
              {openCriticalAlerts.length} {isPt ? 'Críticos' : 'Critical'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-3">
            {isPt ? 'Requer ação do analista de segurança' : 'Requires security analyst action'}
          </p>
          <button 
            onClick={() => setActiveView('alerts')}
            className="text-[11px] font-bold text-red-600 hover:underline mt-1 block cursor-pointer"
          >
            {isPt ? 'Investigar na Central →' : 'Investigate in SOC Center →'}
          </button>
        </div>
      </div>

      {/* Main 2-column Grid: Alerts Stream & Tenant Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Active Security Incidents */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-[#0A2540] flex items-center space-x-2">
                  <ShieldAlert className="w-4 h-4 text-red-500" />
                  <span>{isPt ? 'Incidentes Recentes de Segurança' : 'Recent Security Incidents'}</span>
                </h3>
                <p className="text-xs text-slate-500">
                  {isPt ? 'Análise heurística e correlação de eventos Entra ID' : 'Heuristic analysis and Entra ID event correlation'}
                </p>
              </div>
              <button
                onClick={() => setActiveView('alerts')}
                className="text-xs font-semibold text-[#635BFF] hover:underline flex items-center cursor-pointer"
              >
                <span>{isPt ? `Ver todos (${filteredAlerts.length})` : `View all (${filteredAlerts.length})`}</span>
                <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {filteredAlerts.slice(0, 4).map((alert) => (
                <div 
                  key={alert.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 rounded-xl px-2 -mx-2 transition-colors cursor-pointer"
                  onClick={() => onOpenAlertDetail(alert)}
                >
                  <div className="flex items-start space-x-3">
                    <span className={`mt-0.5 text-[10px] font-bold px-2 py-1 rounded-md shrink-0 ${
                      alert.severity === 'CRITICAL' ? 'bg-red-100 text-red-800' :
                      alert.severity === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                      alert.severity === 'MEDIUM' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {alert.severity}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 hover:text-[#635BFF] transition-colors">
                        {alert.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                        {alert.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[10px] text-slate-400">
                        <span className="font-medium text-slate-600">{alert.tenantName}</span>
                        <span>•</span>
                        <span>{alert.affectedUser}</span>
                        <span>•</span>
                        <span className="flex items-center text-slate-500">
                          <Clock className="w-3 h-3 mr-1" /> {alert.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0 sm:self-center">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      alert.status === 'OPEN' ? 'bg-red-50 text-red-600 border border-red-200' :
                      alert.status === 'INVESTIGATING' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
                      'bg-emerald-50 text-emerald-600 border border-emerald-200'
                    }`}>
                      {alert.status === 'OPEN' ? (isPt ? 'Aberto' : 'Open') : alert.status === 'INVESTIGATING' ? (isPt ? 'Em Análise' : 'Investigating') : (isPt ? 'Resolvido' : 'Resolved')}
                    </span>
                    <button
                      onClick={(e) => { e.stopPropagation(); onOpenAlertDetail(alert); }}
                      className="text-xs font-semibold text-white bg-[#0A2540] hover:bg-[#635BFF] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                    >
                      {isPt ? 'Investigar' : 'Investigate'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Logs Live Stream sample */}
          <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-[#0A2540] flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  <span>{isPt ? 'Fluxo em Tempo Real de Auditoria' : 'Real-time Audit Trail Stream'}</span>
                </h3>
                <p className="text-xs text-slate-500">
                  {isPt ? 'Eventos de Sign-in, Mudança de Funções e Políticas' : 'Sign-in, Role Escalation, and Policy Events'}
                </p>
              </div>
              <button
                onClick={() => setActiveView('audit_logs')}
                className="text-xs font-semibold text-[#635BFF] hover:underline flex items-center cursor-pointer"
              >
                <span>{isPt ? 'Painel Completo' : 'Full Trail'}</span>
                <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </button>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-100 text-[11px] uppercase">
                    <th className="pb-2 font-semibold">{isPt ? 'Horário' : 'Time'}</th>
                    <th className="pb-2 font-semibold">{isPt ? 'Usuário / Ator' : 'User / Actor'}</th>
                    <th className="pb-2 font-semibold">{isPt ? 'Ação Registrada' : 'Recorded Action'}</th>
                    <th className="pb-2 font-semibold">Status</th>
                    <th className="pb-2 font-semibold">{isPt ? 'Risco' : 'Risk'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLogs.slice(0, 4).map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/80">
                      <td className="py-2.5 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                        {log.timestamp.split(' ')[1] || log.timestamp}
                      </td>
                      <td className="py-2.5 font-medium text-slate-800">
                        {log.actor}
                      </td>
                      <td className="py-2.5 text-slate-600 font-mono text-[11px]">
                        {log.action}
                      </td>
                      <td className="py-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          log.status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-700' :
                          log.status === 'FAILED' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="py-2.5">
                        <span className={`text-[10px] font-bold ${
                          log.riskScore === 'CRITICAL' ? 'text-red-600' :
                          log.riskScore === 'HIGH' ? 'text-orange-600' :
                          log.riskScore === 'MEDIUM' ? 'text-amber-600' : 'text-slate-500'
                        }`}>
                          {log.riskScore}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Col: MSP Multi-Tenant Health & License Savings */}
        <div className="space-y-6">
          {/* Tenant Health Cards */}
          <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-[#0A2540] flex items-center space-x-2">
                <Layers className="w-4 h-4 text-[#635BFF]" />
                <span>{isPt ? 'Locatários MSP Gerenciados' : 'Managed MSP Tenants'}</span>
              </h3>
              <button
                onClick={() => setActiveView('msp_tenants')}
                className="text-xs font-semibold text-[#635BFF] hover:underline cursor-pointer"
              >
                {isPt ? 'Gerenciar' : 'Manage'}
              </button>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {tenants.map((t) => (
                <div key={t.id} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800">{t.name}</p>
                    <p className="text-[11px] text-slate-400">{t.domain}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-[10px] text-slate-500">{t.usersCount} {isPt ? 'usuários' : 'users'}</span>
                      <span className="text-[10px] text-slate-300">•</span>
                      <span className="text-[10px] text-emerald-600 font-semibold">
                        {currencySymbol} {((t.potentialSavingsYearlyBrl * savingsMultiplier) / 1000).toFixed(1)}k {isPt ? 'econ.' : 'sav.'}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                      t.healthScore >= 90 ? 'bg-emerald-100 text-emerald-800' :
                      t.healthScore >= 75 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {t.healthScore}%
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">{t.lastSync}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Security Assistant Quick Box */}
          <div className="bg-linear-to-br from-[#0A2540] to-[#1E3A5F] rounded-2xl p-6 text-white shadow-md">
            <div className="flex items-center space-x-2 text-[#635BFF] bg-white/10 w-fit px-2.5 py-1 rounded-lg text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-white">Gemini Security Engine</span>
            </div>

            <h4 className="text-base font-bold mt-3">
              {isPt ? 'Análise Preditiva de Risco' : 'Predictive Risk Intelligence'}
            </h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {isPt 
                ? 'Detectamos anomalia de login em FinSec e 110 licenças ociosas na TechCorp. O relatório de conformidade está pronto para exportação.'
                : 'Detected login anomaly in FinSec and 110 unassigned licenses in TechCorp. The compliance audit report is ready for export.'}
            </p>

            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-slate-300">
                {isPt ? 'Conformidade LGPD: 92%' : 'GDPR Compliance: 92%'}
              </span>
              <button
                onClick={() => setActiveView('ai_insights')}
                className="text-xs font-bold text-[#0A2540] bg-white hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                {isPt ? 'Abrir Relatório IA' : 'Open AI Report'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
