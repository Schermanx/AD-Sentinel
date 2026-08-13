import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Download, 
  Filter, 
  Clock, 
  User, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  ChevronRight,
  Code,
  Terminal,
  RefreshCw
} from 'lucide-react';
import { AuditLog, RiskLevel } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface AuditLogsViewProps {
  auditLogs: AuditLog[];
  onAddSimulatedLog?: (log: Partial<AuditLog>) => void;
}

export const AuditLogsView: React.FC<AuditLogsViewProps> = ({
  auditLogs,
}) => {
  const { language } = useLanguage();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [riskFilter, setRiskFilter] = useState('ALL');
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = 
      log.actor.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.targetResource.toLowerCase().includes(search.toLowerCase()) ||
      log.ipAddress.includes(search) ||
      log.tenantName.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = categoryFilter === 'ALL' || log.category === categoryFilter;
    const matchesRisk = riskFilter === 'ALL' || log.riskScore === riskFilter;

    return matchesSearch && matchesCategory && matchesRisk;
  });

  const exportAsCSV = () => {
    const headers = language === 'pt' 
      ? ['ID', 'Data/Hora', 'Locatário', 'Ator', 'Função', 'Ação', 'Categoria', 'Recurso Alvo', 'IP', 'Localização', 'Status', 'Risco']
      : ['ID', 'Timestamp', 'Tenant', 'Actor', 'Role', 'Action', 'Category', 'Target Resource', 'IP', 'Location', 'Status', 'Risk'];
    const rows = filteredLogs.map(l => [
      l.id,
      `"${l.timestamp}"`,
      `"${l.tenantName}"`,
      `"${l.actor}"`,
      `"${l.actorRole}"`,
      `"${l.action}"`,
      `"${l.category}"`,
      `"${l.targetResource}"`,
      l.ipAddress,
      `"${l.location}"`,
      l.status,
      l.riskScore
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `audit_logs_sentinel_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportAsJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `audit_logs_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6">
      {/* Header and Action controls */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {language === 'pt' ? 'Streaming Contínuo Microsoft Entra ID' : 'Microsoft Entra ID Continuous Streaming'}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#0A2540] mt-1 tracking-tight">
              {language === 'pt' ? 'Logs de Auditoria & Trilha de Conformidade' : 'Audit Logs & Compliance Trail'}
            </h2>
            <p className="text-sm text-slate-500">
              {language === 'pt' 
                ? 'Registro imutável de eventos de autenticação, mudanças de permissão e alterações em políticas M365 (ISO 27001 / LGPD).'
                : 'Immutable record of authentication events, role escalations, and M365 policy changes (ISO 27001 / GDPR).'}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={exportAsCSV}
              className="text-xs font-semibold text-slate-700 bg-[#F6F9FC] hover:bg-slate-100 border border-[#E6EBF1] px-3 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{language === 'pt' ? 'Exportar CSV' : 'Export CSV'}</span>
            </button>

            <button
              onClick={exportAsJSON}
              className="text-xs font-semibold text-white bg-[#0A2540] hover:bg-[#635BFF] px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Code className="w-3.5 h-3.5" />
              <span>{language === 'pt' ? 'Exportar JSON' : 'Export JSON'}</span>
            </button>
          </div>
        </div>

        {/* Filter bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 pt-4 border-t border-slate-100">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder={language === 'pt' ? 'Buscar em todos os campos de logs...' : 'Search across all log fields...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#635BFF]"
            />
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-500 shrink-0">{language === 'pt' ? 'Categoria:' : 'Category:'}</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="ALL">{language === 'pt' ? 'Todas as Categorias' : 'All Categories'}</option>
              <option value="Sign-in">Sign-in ({language === 'pt' ? 'Autenticação' : 'Authentication'})</option>
              <option value="Role Change">Role Change ({language === 'pt' ? 'Funções Privilegiadas' : 'Privileged Roles'})</option>
              <option value="Policy Update">Policy Update ({language === 'pt' ? 'Acesso Condicional' : 'Conditional Access'})</option>
              <option value="User Management">User Management ({language === 'pt' ? 'Usuários' : 'Users'})</option>
              <option value="MFA Update">MFA Update ({language === 'pt' ? 'Métodos' : 'Methods'})</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-500 shrink-0">{language === 'pt' ? 'Nível Risco:' : 'Risk Level:'}</span>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="ALL">{language === 'pt' ? 'Todos os Níveis' : 'All Levels'}</option>
              <option value="CRITICAL">🔴 {language === 'pt' ? 'Crítico' : 'Critical'}</option>
              <option value="HIGH">🟠 {language === 'pt' ? 'Alto' : 'High'}</option>
              <option value="MEDIUM">🟡 {language === 'pt' ? 'Médio' : 'Medium'}</option>
              <option value="LOW">🟢 {language === 'pt' ? 'Baixo' : 'Low'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-2xl border border-[#E6EBF1] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F6F9FC] text-slate-500 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-5 py-3.5">{language === 'pt' ? 'Data / Hora' : 'Date / Time'}</th>
                <th className="px-4 py-3.5">{language === 'pt' ? 'Locatário' : 'Tenant'}</th>
                <th className="px-4 py-3.5">{language === 'pt' ? 'Usuário (Ator)' : 'User (Actor)'}</th>
                <th className="px-4 py-3.5">{language === 'pt' ? 'Ação / Operação' : 'Action / Operation'}</th>
                <th className="px-4 py-3.5">{language === 'pt' ? 'Recurso Alvo' : 'Target Resource'}</th>
                <th className="px-4 py-3.5">{language === 'pt' ? 'IP & Local' : 'IP & Location'}</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">{language === 'pt' ? 'Risco' : 'Risk'}</th>
                <th className="px-4 py-3.5 text-right">{language === 'pt' ? 'Detalhe' : 'Detail'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr 
                  key={log.id} 
                  className="hover:bg-slate-50 transition-colors cursor-pointer"
                  onClick={() => setSelectedLog(log)}
                >
                  <td className="px-5 py-3.5 font-mono text-slate-600 whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-slate-800 whitespace-nowrap">
                    {log.tenantName}
                  </td>
                  <td className="px-4 py-3.5 text-slate-900 font-medium">
                    <div>{log.actor}</div>
                    <span className="text-[10px] text-slate-400 font-normal">{log.actorRole}</span>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[#0A2540] font-semibold">
                    {log.action}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 max-w-[180px] truncate" title={log.targetResource}>
                    {log.targetResource}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap">
                    <span className="font-mono text-slate-700 block">{log.ipAddress}</span>
                    <span className="text-[10px] text-slate-400">{log.location}</span>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      log.status === 'FAILED' ? 'bg-red-50 text-red-700 border border-red-200' :
                      'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span className={`text-[10px] font-bold ${
                      log.riskScore === 'CRITICAL' ? 'text-red-600' :
                      log.riskScore === 'HIGH' ? 'text-orange-600' :
                      log.riskScore === 'MEDIUM' ? 'text-amber-600' : 'text-slate-500'
                    }`}>
                      {log.riskScore}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedLog(log); }}
                      className="text-slate-400 hover:text-[#635BFF] p-1 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Side / Modal Detailed Event Inspector */}
      {selectedLog && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-end"
          onClick={() => setSelectedLog(null)}
        >
          <div 
            className="bg-white w-full max-w-xl h-full shadow-2xl p-6 overflow-y-auto space-y-6 animate-in slide-in-from-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-bold text-[#635BFF] uppercase tracking-wider font-mono">
                  {selectedLog.id}
                </span>
                <h3 className="text-lg font-bold text-[#0A2540]">{selectedLog.action}</h3>
              </div>
              <button 
                onClick={() => setSelectedLog(null)}
                className="text-slate-400 hover:text-slate-700 text-lg font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Event Summary Grid */}
            <div className="space-y-3 text-xs">
              <div className="bg-[#F6F9FC] p-4 rounded-xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">{language === 'pt' ? 'Locatário:' : 'Tenant:'}</span>
                  <span className="font-bold text-slate-800">{selectedLog.tenantName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Timestamp:</span>
                  <span className="font-mono text-slate-800">{selectedLog.timestamp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{language === 'pt' ? 'Ator:' : 'Actor:'}</span>
                  <span className="font-semibold text-slate-800">{selectedLog.actor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{language === 'pt' ? 'Função:' : 'Role:'}</span>
                  <span className="text-slate-700">{selectedLog.actorRole}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{language === 'pt' ? 'Recurso Alvo:' : 'Target Resource:'}</span>
                  <span className="font-mono text-slate-800">{selectedLog.targetResource}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{language === 'pt' ? 'IP de Origem:' : 'Source IP:'}</span>
                  <span className="font-mono text-slate-800">{selectedLog.ipAddress} ({selectedLog.location})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">User Agent:</span>
                  <span className="font-mono text-slate-600 text-[11px] truncate max-w-[280px]">{selectedLog.userAgent}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-[#0A2540] uppercase tracking-wider text-[11px] mb-1">
                  {language === 'pt' ? 'Detalhes da Mensagem do Log' : 'Log Message Details'}
                </h4>
                <p className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 font-mono text-[11px] leading-relaxed">
                  {selectedLog.details}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-[#0A2540] uppercase tracking-wider text-[11px] mb-1">
                  {language === 'pt' ? 'Payload JSON Bruto (Microsoft Graph Schema)' : 'Raw JSON Payload (Microsoft Graph Schema)'}
                </h4>
                <pre className="p-3 bg-[#0A2540] text-emerald-400 rounded-xl font-mono text-[10px] overflow-x-auto">
{JSON.stringify({
  id: selectedLog.id,
  createdDateTime: selectedLog.timestamp,
  userPrincipalName: selectedLog.actor,
  activityDisplayName: selectedLog.action,
  category: selectedLog.category,
  result: selectedLog.status,
  riskLevel: selectedLog.riskScore,
  targetResources: [{ displayName: selectedLog.targetResource }],
  initiatedBy: { user: { userPrincipalName: selectedLog.actor } },
  clientAppUsed: selectedLog.userAgent,
  location: { city: selectedLog.location, ipAddress: selectedLog.ipAddress }
}, null, 2)}
                </pre>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedLog(null)}
                className="w-full text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                {language === 'pt' ? 'Fechar Painel de Inspeção' : 'Close Inspection Panel'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
