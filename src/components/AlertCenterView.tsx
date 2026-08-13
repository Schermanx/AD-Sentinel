import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Search, 
  Filter, 
  Clock, 
  MapPin, 
  Globe, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  UserX, 
  Lock, 
  Sparkles, 
  ExternalLink,
  Zap,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  RefreshCw,
  Eye
} from 'lucide-react';
import { SecurityAlert, Severity, AlertStatus } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface AlertCenterViewProps {
  alerts: SecurityAlert[];
  onUpdateAlertStatus: (alertId: string, status: AlertStatus, resolutionNote?: string) => void;
  onExecuteMitigation: (alertId: string, actionName: string) => void;
  selectedAlertDetail: SecurityAlert | null;
  setSelectedAlertDetail: (alert: SecurityAlert | null) => void;
}

export const AlertCenterView: React.FC<AlertCenterViewProps> = ({
  alerts,
  onUpdateAlertStatus,
  onExecuteMitigation,
  selectedAlertDetail,
  setSelectedAlertDetail
}) => {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [mitigationMessage, setMitigationMessage] = useState<string | null>(null);

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = 
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.affectedUser.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.tenantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.sourceIp.includes(searchTerm);

    const matchesSeverity = severityFilter === 'ALL' || alert.severity === severityFilter;
    const matchesStatus = statusFilter === 'ALL' || alert.status === statusFilter;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const handleMitigate = (alertId: string, action: string) => {
    onExecuteMitigation(alertId, action);
    setMitigationMessage(
      language === 'pt' 
        ? `Ação executada com sucesso: "${action}"`
        : `Action executed successfully: "${action}"`
    );
    setTimeout(() => setMitigationMessage(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header and Filter Bar */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200">
                {language === 'pt' ? 'Central de Resposta a Incidentes (SOC)' : 'Incident Response Command Center (SOC)'}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#0A2540] mt-1 tracking-tight">
              {language === 'pt' ? 'Central de Alertas & Triagem de Ameaças' : 'Security Alert Center & Threat Triage'}
            </h2>
            <p className="text-sm text-slate-500">
              {language === 'pt' 
                ? 'Detecção em tempo real de violações de políticas Entra ID, ataques de força bruta e bypasses de acesso condicional.'
                : 'Real-time detection of Entra ID policy violations, brute force bursts, and Conditional Access bypass attempts.'}
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">{filteredAlerts.length}</span> {language === 'pt' ? 'alertas encontrados' : 'alerts found'}
          </div>
        </div>

        {/* Filter controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 pt-4 border-t border-slate-100">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder={language === 'pt' ? 'Buscar por usuário, IP, locatário ou regra...' : 'Search by user, IP, tenant, or rule...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#635BFF]"
            />
          </div>

          {/* Severity Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-500 shrink-0">{language === 'pt' ? 'Severidade:' : 'Severity:'}</span>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="ALL">{language === 'pt' ? 'Todas as Severidades' : 'All Severities'}</option>
              <option value="CRITICAL">🔴 {language === 'pt' ? 'Crítica' : 'Critical'}</option>
              <option value="HIGH">🟠 {language === 'pt' ? 'Alta' : 'High'}</option>
              <option value="MEDIUM">🟡 {language === 'pt' ? 'Média' : 'Medium'}</option>
              <option value="LOW">🔵 {language === 'pt' ? 'Baixa' : 'Low'}</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-500 shrink-0">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="ALL">{language === 'pt' ? 'Todos os Status' : 'All Statuses'}</option>
              <option value="OPEN">{language === 'pt' ? 'Abertos' : 'Open'}</option>
              <option value="INVESTIGATING">{language === 'pt' ? 'Em Investigação' : 'Investigating'}</option>
              <option value="RESOLVED">{language === 'pt' ? 'Resolvidos' : 'Resolved'}</option>
            </select>
          </div>
        </div>
      </div>

      {mitigationMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs font-semibold flex items-center justify-between animate-in fade-in">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{mitigationMessage}</span>
          </div>
          <button onClick={() => setMitigationMessage(null)} className="text-emerald-600 hover:text-emerald-900 cursor-pointer">
            ✕
          </button>
        </div>
      )}

      {/* Alert Cards List */}
      <div className="space-y-3">
        {filteredAlerts.map((alert) => (
          <div
            key={alert.id}
            onClick={() => setSelectedAlertDetail(alert)}
            className={`bg-white rounded-2xl p-5 border transition-all duration-150 hover:shadow-md cursor-pointer ${
              alert.severity === 'CRITICAL' ? 'border-red-200 hover:border-red-300' :
              alert.severity === 'HIGH' ? 'border-orange-200 hover:border-orange-300' :
              'border-[#E6EBF1] hover:border-slate-300'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    alert.severity === 'CRITICAL' ? 'bg-red-100 text-red-800' :
                    alert.severity === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                    alert.severity === 'MEDIUM' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {alert.severity}
                  </span>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    alert.status === 'OPEN' ? 'bg-red-50 text-red-600 border border-red-200' :
                    alert.status === 'INVESTIGATING' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
                    'bg-emerald-50 text-emerald-600 border border-emerald-200'
                  }`}>
                    {alert.status === 'OPEN' 
                      ? (language === 'pt' ? 'Aberto' : 'Open') 
                      : alert.status === 'INVESTIGATING' 
                      ? (language === 'pt' ? 'Em Análise' : 'Investigating') 
                      : (language === 'pt' ? 'Resolvido' : 'Resolved')}
                  </span>

                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    {alert.tenantName}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#0A2540] hover:text-[#635BFF] transition-colors">
                  {alert.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {alert.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 pt-1">
                  <span className="font-medium text-slate-800">
                    {language === 'pt' ? 'Alvo:' : 'Target:'} <span className="font-mono text-slate-600">{alert.affectedUser}</span>
                  </span>
                  <span>•</span>
                  <span>IP: <span className="font-mono text-slate-600">{alert.sourceIp}</span></span>
                  <span>•</span>
                  <span>{language === 'pt' ? 'Origem:' : 'Location:'} {alert.location}</span>
                  <span>•</span>
                  <span className="flex items-center text-slate-400">
                    <Clock className="w-3 h-3 mr-1" /> {alert.timestamp}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 shrink-0 self-start lg:self-center">
                {alert.status !== 'RESOLVED' ? (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateAlertStatus(alert.id, alert.status === 'OPEN' ? 'INVESTIGATING' : 'RESOLVED');
                      }}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
                    >
                      {alert.status === 'OPEN' 
                        ? (language === 'pt' ? 'Marcar Em Análise' : 'Mark Investigating') 
                        : (language === 'pt' ? 'Resolver' : 'Resolve')}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAlertDetail(alert);
                      }}
                      className="text-xs font-semibold text-white bg-[#0A2540] hover:bg-[#635BFF] px-3.5 py-1.5 rounded-xl transition-colors flex items-center space-x-1 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>{language === 'pt' ? 'Investigação IA' : 'AI Investigation'}</span>
                    </button>
                  </>
                ) : (
                  <div className="flex items-center space-x-1 text-xs text-emerald-600 font-semibold bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{language === 'pt' ? 'Resolvido' : 'Resolved'}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredAlerts.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#E6EBF1]">
            <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto" />
            <h3 className="text-base font-bold text-[#0A2540] mt-3">
              {language === 'pt' ? 'Nenhum alerta para os filtros selecionados' : 'No alerts match the selected filters'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'pt' ? 'Todos os locatários monitorados estão em conformidade.' : 'All monitored client tenants are currently compliant.'}
            </p>
          </div>
        )}
      </div>

      {/* Incident Deep Investigation & AI Remediation Modal */}
      {selectedAlertDetail && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedAlertDetail(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    selectedAlertDetail.severity === 'CRITICAL' ? 'bg-red-100 text-red-800' :
                    selectedAlertDetail.severity === 'HIGH' ? 'bg-orange-100 text-orange-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {selectedAlertDetail.severity}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    ID: {selectedAlertDetail.id}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0A2540] mt-1">
                  {selectedAlertDetail.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedAlertDetail(null)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Context details */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[#F6F9FC] p-4 rounded-xl text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{language === 'pt' ? 'Locatário' : 'Tenant'}</span>
                <span className="font-bold text-slate-800">{selectedAlertDetail.tenantName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{language === 'pt' ? 'Usuário Afetado' : 'Target User'}</span>
                <span className="font-mono text-slate-800 truncate block">{selectedAlertDetail.affectedUser}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{language === 'pt' ? 'IP de Origem' : 'Source IP'}</span>
                <span className="font-mono text-slate-800">{selectedAlertDetail.sourceIp}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{language === 'pt' ? 'Localização' : 'Location'}</span>
                <span className="text-slate-800">{selectedAlertDetail.location}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{language === 'pt' ? 'Horário' : 'Timestamp'}</span>
                <span className="text-slate-800">{selectedAlertDetail.timestamp}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{language === 'pt' ? 'Regra Disparada' : 'Triggered Rule'}</span>
                <span className="text-slate-800 truncate block">{selectedAlertDetail.ruleTriggered}</span>
              </div>
            </div>

            {/* AI Security Engine Analysis */}
            <div className="bg-linear-to-br from-[#0A2540] to-[#16385C] rounded-xl p-4 text-white">
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-300">
                <Sparkles className="w-4 h-4" />
                <span>{language === 'pt' ? 'Diagnóstico Heurístico Gemini AI' : 'Gemini AI Threat Diagnostic'}</span>
              </div>
              <p className="text-xs text-slate-200 mt-2 leading-relaxed">
                {selectedAlertDetail.aiAnalysis || (language === 'pt' ? 'Ataque direcionado detectado com padrão de anomalia comportamental. Sugere-se bloqueio preventivo de IP e renovação de credenciais.' : 'Targeted attack pattern detected with behavioral anomaly. Precautionary IP block and credential reset recommended.')}
              </p>
            </div>

            {/* Recommended 1-Click Mitigation Actions */}
            <div>
              <h4 className="text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-2">
                {language === 'pt' ? 'Ações de Mitigação Automatizadas (1-Click Remediation)' : 'Automated 1-Click Remediation Actions'}
              </h4>
              <div className="space-y-2">
                {selectedAlertDetail.mitigationSteps.map((step, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex items-center space-x-2 text-xs font-medium text-slate-800">
                      <Zap className="w-3.5 h-3.5 text-[#635BFF]" />
                      <span>{step}</span>
                    </div>
                    <button
                      onClick={() => handleMitigate(selectedAlertDetail.id, step)}
                      className="text-xs font-bold text-white bg-[#635BFF] hover:bg-[#4A3EE6] px-3 py-1 rounded-lg transition-colors cursor-pointer"
                    >
                      {language === 'pt' ? 'Executar' : 'Execute'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer controls */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    onUpdateAlertStatus(selectedAlertDetail.id, 'RESOLVED');
                    setSelectedAlertDetail(null);
                  }}
                  className="text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-xl transition-colors cursor-pointer flex items-center space-x-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'pt' ? 'Marcar como Resolvido' : 'Mark as Resolved'}</span>
                </button>

                <button
                  onClick={() => {
                    onUpdateAlertStatus(selectedAlertDetail.id, 'INVESTIGATING');
                    setSelectedAlertDetail(null);
                  }}
                  className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  {language === 'pt' ? 'Em Investigação' : 'Under Investigation'}
                </button>
              </div>

              <button
                onClick={() => setSelectedAlertDetail(null)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                {language === 'pt' ? 'Fechar' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
