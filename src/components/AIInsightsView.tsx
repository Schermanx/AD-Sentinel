import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle, 
  DollarSign, 
  FileCheck, 
  Download, 
  RefreshCw, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Sliders, 
  Zap,
  TrendingDown,
  Lock,
  ChevronDown
} from 'lucide-react';
import { AIReport, Tenant } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface AIInsightsViewProps {
  report: AIReport;
  tenants: Tenant[];
  onGenerateReport: (tenantId: string, focus: string) => void;
  isGenerating: boolean;
}

export const AIInsightsView: React.FC<AIInsightsViewProps> = ({
  report,
  tenants,
  onGenerateReport,
  isGenerating
}) => {
  const { language } = useLanguage();
  const [selectedTenant, setSelectedTenant] = useState('all');
  const [focusArea, setFocusArea] = useState('Geral & Redução de Custos');

  const handleTriggerGenerate = () => {
    onGenerateReport(selectedTenant, focusArea);
  };

  const downloadReportPdf = () => {
    window.print();
  };

  const isPt = language === 'pt';
  const currencySymbol = isPt ? 'R$' : '$';
  const savingsMultiplier = isPt ? 1 : 0.2; // roughly R$ to USD equivalent for display

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-linear-to-r from-[#0A2540] via-[#112F50] to-[#1E3A5F] rounded-2xl p-6 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-300 bg-white/10 w-fit px-2.5 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gemini 2.5 Security & Cost Intelligence Engine</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              {isPt ? 'Relatórios de Auditoria & Insights Executivos IA' : 'AI Security Audit & Executive Insights'}
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              {isPt 
                ? 'Consolidação automática de eventos do Microsoft Graph API, heurísticas de segurança proativa e matriz de conformidade regulatória (LGPD, ISO 27001 e CIS Benchmarks).'
                : 'Automated consolidation of Microsoft Graph API telemetry, proactive threat heuristics, and regulatory compliance mapping (GDPR, ISO 27001, and CIS Benchmarks).'}
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={downloadReportPdf}
              className="text-xs font-bold text-[#0A2540] bg-white hover:bg-slate-100 px-3.5 py-2.5 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-[#0A2540]" />
              <span>{isPt ? 'Imprimir / Salvar PDF' : 'Print / Save PDF'}</span>
            </button>
          </div>
        </div>

        {/* Generator Controls */}
        <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-[11px] text-slate-300 block mb-1 font-semibold">
              {isPt ? 'Locatário Alvo:' : 'Target Tenant:'}
            </label>
            <select
              value={selectedTenant}
              onChange={(e) => setSelectedTenant(e.target.value)}
              className="w-full bg-[#0d2847] border border-[#234b75] text-white rounded-xl px-3 py-1.5 text-xs focus:outline-none cursor-pointer"
            >
              <option value="all">
                {isPt ? '🏢 Todos os Locatários (Consolidado MSP)' : '🏢 All Tenants (Consolidated MSP)'}
              </option>
              {tenants.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] text-slate-300 block mb-1 font-semibold">
              {isPt ? 'Foco da Auditoria:' : 'Audit Focus Area:'}
            </label>
            <select
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value)}
              className="w-full bg-[#0d2847] border border-[#234b75] text-white rounded-xl px-3 py-1.5 text-xs focus:outline-none cursor-pointer"
            >
              <option value="Geral & Redução de Custos">
                {isPt ? 'Visão Geral & Otimização de Custos' : 'Overview & FinOps License Optimization'}
              </option>
              <option value="Conformidade LGPD & ISO 27001">
                {isPt ? 'Conformidade LGPD & ISO 27001' : 'GDPR & ISO 27001 Regulatory Compliance'}
              </option>
              <option value="Identidades Privilegiadas & PIM">
                {isPt ? 'Identidades Privilegiadas & Global Admins' : 'Privileged Roles & Global Admins'}
              </option>
              <option value="Acesso Condicional & Bypass">
                {isPt ? 'Acesso Condicional & Autenticação Legada' : 'Conditional Access & Legacy Auth'}
              </option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleTriggerGenerate}
              disabled={isGenerating}
              className="w-full text-xs font-bold text-white bg-[#635BFF] hover:bg-[#4A3EE6] disabled:opacity-50 py-2 px-3 rounded-xl transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>
                {isGenerating 
                  ? (isPt ? 'Analisando Graph Logs...' : 'Analyzing Graph Logs...') 
                  : (isPt ? 'Gerar Relatório IA' : 'Generate AI Report')}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Compliance Framework Scorecards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-[#E6EBF1] shadow-xs text-center">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">CIS Microsoft 365</span>
          <div className="text-2xl font-extrabold text-[#0A2540] mt-1">{report.complianceScores.cisM365}%</div>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">
            {isPt ? 'Nível 1 Benchmark' : 'Level 1 Benchmark'}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-[#E6EBF1] shadow-xs text-center">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">ISO/IEC 27001</span>
          <div className="text-2xl font-extrabold text-[#0A2540] mt-1">{report.complianceScores.iso27001}%</div>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">
            {isPt ? 'Controles de Acesso A.9' : 'Access Controls A.9'}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-[#E6EBF1] shadow-xs text-center">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            {isPt ? 'Conformidade LGPD' : 'GDPR / LGPD Compliance'}
          </span>
          <div className="text-2xl font-extrabold text-[#0A2540] mt-1">{report.complianceScores.lgpd}%</div>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">
            {isPt ? 'Trilha de Auditoria DPO' : 'DPO Audit Trail'}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-[#E6EBF1] shadow-xs text-center">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">SOC 2 Type II</span>
          <div className="text-2xl font-extrabold text-[#0A2540] mt-1">{report.complianceScores.soc2}%</div>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Security & Confidentiality</p>
        </div>
      </div>

      {/* Executive Summary Card */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <FileCheck className="w-5 h-5 text-[#635BFF]" />
            <h3 className="text-base font-bold text-[#0A2540]">
              {isPt ? 'Sumário Executivo da Auditoria' : 'Executive Audit Summary'}
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            {isPt ? 'Gerado em:' : 'Generated at:'} {report.generatedAt}
          </span>
        </div>

        <p className="text-xs text-slate-700 leading-relaxed bg-[#F6F9FC] p-4 rounded-xl border border-slate-100">
          {report.executiveSummary}
        </p>
      </div>

      {/* 2-Column: Key Security Findings & License Savings Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Security Findings */}
        <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-[#0A2540] flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{isPt ? 'Descobertas Críticas de Segurança' : 'Key Security Findings'}</span>
            </h3>
            <span className="text-xs text-slate-400">{report.keyFindings.length} {isPt ? 'itens' : 'items'}</span>
          </div>

          <div className="space-y-3">
            {report.keyFindings.map((finding, idx) => (
              <div 
                key={idx}
                className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                  finding.type === 'critical' ? 'bg-red-50/50 border-red-200' :
                  finding.type === 'warning' ? 'bg-amber-50/50 border-amber-200' :
                  'bg-emerald-50/50 border-emerald-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    finding.type === 'critical' ? 'bg-red-100 text-red-800' :
                    finding.type === 'warning' ? 'bg-amber-100 text-amber-800' :
                    'bg-emerald-100 text-emerald-800'
                  }`}>
                    {finding.type === 'critical' 
                      ? (isPt ? 'Crítico' : 'Critical') 
                      : finding.type === 'warning' 
                      ? (isPt ? 'Alerta' : 'Warning') 
                      : (isPt ? 'Conformidade' : 'Compliant')}
                  </span>
                  <span className="font-bold text-slate-900">{finding.title}</span>
                </div>

                <p className="text-slate-600 mt-1">{finding.description}</p>
                
                <div className="pt-2 mt-2 border-t border-slate-200/60 flex flex-col gap-1">
                  <p className="text-slate-500">
                    <strong className="text-slate-700">{isPt ? 'Impacto:' : 'Impact:'}</strong> {finding.impact}
                  </p>
                  <p className="text-slate-700 font-semibold">
                    <strong className="text-[#635BFF]">{isPt ? 'Recomendação:' : 'Recommendation:'}</strong> {finding.recommendation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Cost Optimization Engine */}
        <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-[#0A2540] flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <span>{isPt ? 'Motor de Otimização Financeira M365' : 'M365 FinOps Optimization Engine'}</span>
            </h3>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              {isPt 
                ? `Economia Total: R$ ${report.costOptimization.totalSavingsBrl.toLocaleString('pt-BR')}/ano`
                : `Total Savings: $${(report.costOptimization.totalSavingsBrl * 0.2).toLocaleString('en-US', { maximumFractionDigits: 0 })}/year`}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-[#F6F9FC] p-3 rounded-xl">
              <span className="text-slate-400 text-[10px] block">{isPt ? 'Licenças Ociosas' : 'Unused Seats'}</span>
              <span className="font-extrabold text-[#0A2540] text-sm">
                {currencySymbol} {((report.costOptimization.unassignedLicensesSavings * savingsMultiplier) / 1000).toFixed(1)}k
              </span>
            </div>
            <div className="bg-[#F6F9FC] p-3 rounded-xl">
              <span className="text-slate-400 text-[10px] block">{isPt ? 'Contas Inativas' : 'Inactive Users'}</span>
              <span className="font-extrabold text-[#0A2540] text-sm">
                {currencySymbol} {((report.costOptimization.inactiveAccountsSavings * savingsMultiplier) / 1000).toFixed(1)}k
              </span>
            </div>
            <div className="bg-[#F6F9FC] p-3 rounded-xl">
              <span className="text-slate-400 text-[10px] block">{isPt ? 'Downgrade E5→E3' : 'E5→E3 Downgrade'}</span>
              <span className="font-extrabold text-[#0A2540] text-sm">
                {currencySymbol} {((report.costOptimization.overprovisionedLicensesSavings * savingsMultiplier) / 1000).toFixed(1)}k
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              {isPt ? 'Plano de Ação para Redução de Custos' : 'Cost Reduction Action Plan'}
            </h4>
            {report.costOptimization.topRecommendations.map((rec, i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 flex items-start space-x-2">
                <TrendingDown className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{rec}</span>
              </div>
            ))}
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between">
            <span>{isPt ? 'ROI estimado do Sentinel Master:' : 'Estimated Sentinel Master ROI:'} <strong className="font-bold">480%</strong></span>
            <span className="font-mono text-[11px] font-bold">{isPt ? 'Auto-Liquidável' : 'Self-Funding'}</span>
          </div>
        </div>
      </div>

      {/* Remediation Roadmap */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
        <h3 className="text-sm font-bold text-[#0A2540] mb-3">
          {isPt ? 'Cronograma de Remediação & Plano de Ação' : 'Remediation Roadmap & Action Timeline'}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F6F9FC] text-slate-500 text-[11px] uppercase font-semibold">
              <tr>
                <th className="px-4 py-2.5">{isPt ? 'Prioridade' : 'Priority'}</th>
                <th className="px-4 py-2.5">{isPt ? 'Ação Recomendada' : 'Recommended Action'}</th>
                <th className="px-4 py-2.5">{isPt ? 'Prazo Sugerido' : 'Suggested Timeline'}</th>
                <th className="px-4 py-2.5">{isPt ? 'Nível Esforço' : 'Effort Level'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {report.remediationRoadmap.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.priority === 'Immediate' ? 'bg-red-100 text-red-800' :
                      item.priority === 'Short-term' ? 'bg-amber-100 text-amber-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {item.priority === 'Immediate' 
                        ? (isPt ? 'Imediato (48h)' : 'Immediate (48h)') 
                        : item.priority === 'Short-term' 
                        ? (isPt ? 'Curto Prazo' : 'Short-Term') 
                        : (isPt ? 'Médio Prazo' : 'Medium-Term')}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-800">
                    {item.action}
                  </td>
                  <td className="px-4 py-3 text-slate-500 font-mono">
                    {item.targetDate}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {item.effort === 'Low' ? (isPt ? '🟢 Baixo' : '🟢 Low') : item.effort === 'Medium' ? (isPt ? '🟡 Médio' : '🟡 Medium') : (isPt ? '🔴 Alto' : '🔴 High')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
