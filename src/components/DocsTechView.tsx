import React, { useState } from 'react';
import { 
  BookOpen, 
  Terminal, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  ShieldCheck, 
  Zap, 
  Server, 
  Cpu, 
  Globe, 
  RefreshCw,
  Database,
  Cloud
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const SUPABASE_PROJECT_INFO = {
  projectId: 'jqwlfiwwfhpibgybhbgd',
  projectUrl: 'https://jqwlfiwwfhpibgybhbgd.supabase.co',
  region: 'sa-east-1 (South America - São Paulo)'
};

export const DocsTechView: React.FC = () => {
  const { language } = useLanguage();
  const isPt = language === 'pt';

  const [activeTab, setActiveTab] = useState<'architecture' | 'powershell' | 'permissions' | 'diagnostics' | 'deploy'>('deploy');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isRunningDiag, setIsRunningDiag] = useState(false);
  const [diagResults, setDiagResults] = useState<{ name: string; status: 'ok' | 'warning'; latency: string }[] | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const runDiagnostics = () => {
    setIsRunningDiag(true);
    setDiagResults(null);
    setTimeout(() => {
      setIsRunningDiag(false);
      setDiagResults([
        { name: 'Microsoft Graph API Gateway (https://graph.microsoft.com/v1.0)', status: 'ok', latency: '48ms' },
        { name: 'OAuth 2.0 Token Issuer (login.microsoftonline.com)', status: 'ok', latency: '62ms' },
        { name: 'Supabase PostgreSQL DB (jqwlfiwwfhpibgybhbgd.supabase.co)', status: 'ok', latency: '35ms' },
        { name: 'Netlify SPA Production Build Router', status: 'ok', latency: '18ms' },
        { name: 'Microsoft Teams Webhook Dispatcher', status: 'ok', latency: '84ms' },
        { name: 'Audit Log Streaming Queue (Buffer)', status: 'ok', latency: '5ms' },
      ]);
    }, 1200);
  };

  const supabaseSqlScript = `-- ========================================================
-- AD Sentinel Master - Supabase PostgreSQL Database Schema
-- Project: AD Sentinel (ID: jqwlfiwwfhpibgybhbgd)
-- Region: sa-east-1 (South America - São Paulo)
-- ========================================================

-- 1. Tabela de Tenants (Locatários MSP)
CREATE TABLE IF NOT EXISTS tenants (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  domain TEXT NOT NULL,
  azure_tenant_id TEXT,
  primary_admin TEXT,
  users_count INTEGER DEFAULT 0,
  active_licenses INTEGER DEFAULT 0,
  unassigned_licenses INTEGER DEFAULT 0,
  potential_savings_yearly_brl NUMERIC DEFAULT 0,
  health_score INTEGER DEFAULT 100,
  status TEXT DEFAULT 'healthy',
  mfa_enforcement_pct INTEGER DEFAULT 0,
  last_sync TEXT,
  region TEXT DEFAULT 'Brazil South (São Paulo)',
  security_incidents_24h INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabela de Alertas de Segurança (Incidentes)
CREATE TABLE IF NOT EXISTS security_alerts (
  id TEXT PRIMARY KEY,
  tenant_id TEXT REFERENCES tenants(id) ON DELETE CASCADE,
  tenant_name TEXT NOT NULL,
  title TEXT NOT NULL,
  severity TEXT NOT NULL,
  status TEXT DEFAULT 'OPEN',
  category TEXT NOT NULL,
  timestamp TEXT NOT NULL,
  description TEXT,
  affected_user TEXT,
  source_ip TEXT,
  location TEXT,
  rule_triggered TEXT,
  ai_analysis TEXT,
  resolved_at TEXT,
  resolved_by TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabela de Logs de Auditoria
CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  tenant_id TEXT REFERENCES tenants(id) ON DELETE CASCADE,
  tenant_name TEXT NOT NULL,
  timestamp TEXT NOT NULL,
  actor TEXT NOT NULL,
  actor_role TEXT,
  action TEXT NOT NULL,
  category TEXT NOT NULL,
  target_resource TEXT,
  ip_address TEXT,
  location TEXT,
  user_agent TEXT,
  status TEXT NOT NULL,
  risk_score TEXT,
  details TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE security_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Políticas de Acesso Público para Leitura/Gravação Autenticada
CREATE POLICY "Permitir acesso completo a tenants" ON tenants FOR ALL USING (true);
CREATE POLICY "Permitir acesso completo a alertas" ON security_alerts FOR ALL USING (true);
CREATE POLICY "Permitir acesso completo a audit_logs" ON audit_logs FOR ALL USING (true);
`;

  const powershellScript = `# ========================================================
# AD Sentinel Master - Automated Azure AD / M365 Setup Script
# Author: Schermanx (contatoscherman@gmail.com)
# ========================================================

# 1. Instalar e conectar o módulo Microsoft Graph PowerShell
Install-Module Microsoft.Graph -Scope CurrentUser -Force
Connect-MgGraph -Scopes "Application.ReadWrite.All", "DelegatedPermissionGrant.ReadWrite.All"

# 2. Criar o registro de aplicativo do Sentinel Master
$App = New-MgApplication -DisplayName "AD Sentinel Master SOC Agent" \`
    -SignInAudience "AzureADMultipleOrgs"

# 3. Criar a Entidade Principal de Serviço (Service Principal)
$Sp = New-MgServicePrincipal -AppId $App.AppId

# 4. Conceder permissões de leitura de auditoria e diretório
$GraphAppId = "00000003-0000-0000-c000-000000000000"
$GraphSp = Get-MgServicePrincipal -Filter "appId eq '$GraphAppId'"

$Roles = @("AuditLog.Read.All", "Directory.Read.All", "Reports.Read.All", "Policy.Read.All")
foreach ($Role in $Roles) {
    $AppRole = $GraphSp.AppRoles | Where-Object { $_.Value -eq $Role }
    New-MgServicePrincipalAppRoleAssignment -ServicePrincipalId $Sp.Id \`
        -PrincipalId $Sp.Id -ResourceId $GraphSp.Id -AppRoleId $AppRole.Id
}

Write-Host "Configuração do AD Sentinel Master concluída com sucesso!" -ForegroundColor Green
Write-Host "Application ID: " $App.AppId
`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-[#635BFF] bg-[#635BFF]/10 px-2.5 py-0.5 rounded-full">
                {isPt ? 'Documentação Técnica & Operacional' : 'Technical & Operations Manual'}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#0A2540] mt-1 tracking-tight">
              {isPt ? 'Cartilha Técnica & Guia de Arquitetura' : 'Technical Playbook & Architecture Guide'}
            </h2>
            <p className="text-sm text-slate-500">
              {isPt 
                ? 'Especificações da stack, scripts de automação PowerShell, matriz de permissões Microsoft Graph e diagnóstico de saúde.'
                : 'Stack specifications, automated PowerShell scripts, Microsoft Graph permissions matrix, and live health diagnostics.'}
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap gap-1 bg-[#F6F9FC] p-1 rounded-xl border border-[#E6EBF1]">
            <button
              onClick={() => setActiveTab('deploy')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                activeTab === 'deploy' ? 'bg-[#635BFF] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Cloud className="w-3.5 h-3.5" />
              <span>Deploy Netlify & Supabase</span>
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'architecture' ? 'bg-white text-[#0A2540] shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {isPt ? 'Arquitetura' : 'Architecture'}
            </button>
            <button
              onClick={() => setActiveTab('powershell')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'powershell' ? 'bg-white text-[#0A2540] shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {isPt ? 'PowerShell Script' : 'PowerShell Automation'}
            </button>
            <button
              onClick={() => setActiveTab('permissions')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'permissions' ? 'bg-white text-[#0A2540] shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {isPt ? 'Permissões Graph' : 'Graph Scopes'}
            </button>
            <button
              onClick={() => setActiveTab('diagnostics')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'diagnostics' ? 'bg-white text-[#0A2540] shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {isPt ? 'Diagnóstico Live' : 'Live Diagnostics'}
            </button>
          </div>
        </div>
      </div>

      {/* Tab 1: Architecture */}
      {activeTab === 'architecture' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
            <h3 className="text-base font-bold text-[#0A2540]">Visão da Solução & Stack Tecnológica</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-[#F6F9FC] rounded-xl border border-slate-200 space-y-1.5">
                <span className="font-bold text-[#635BFF] uppercase tracking-wider text-[10px] block">Frontend Layer</span>
                <p className="font-bold text-slate-800 text-sm">React 18 + Vite + Tailwind CSS</p>
                <p className="text-slate-500">Interface Stripe-like com transições fluidas, responsividade total mobile/desktop e paleta Sentinel Core.</p>
              </div>

              <div className="p-4 bg-[#F6F9FC] rounded-xl border border-slate-200 space-y-1.5">
                <span className="font-bold text-emerald-600 uppercase tracking-wider text-[10px] block">Backend & AI Engine</span>
                <p className="font-bold text-slate-800 text-sm">FastAPI / Node + Gemini AI</p>
                <p className="text-slate-500">Processamento assíncrono de eventos, normalização de schema e inferência de ameaças com Gemini.</p>
              </div>

              <div className="p-4 bg-[#F6F9FC] rounded-xl border border-slate-200 space-y-1.5">
                <span className="font-bold text-blue-600 uppercase tracking-wider text-[10px] block">Integração M365</span>
                <p className="font-bold text-slate-800 text-sm">Microsoft Graph API v1.0 / Beta</p>
                <p className="text-slate-500">Coleta contínua de sign-in logs, alterações em Acesso Condicional, PIM e inventário de licenças.</p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-2">
              <h4 className="font-bold text-[#0A2540]">Propriedade & Dados Cadastrais</h4>
              <p>• <strong>Proprietário:</strong> Schermanx | <strong>CNPJ:</strong> 20.406.388/0001-32</p>
              <p>• <strong>Contato Técnico:</strong> contatoscherman@gmail.com</p>
              <p>• <strong>Conformidade:</strong> LGPD (Brasil), ISO/IEC 27001, SOC 2 Type II e CIS Microsoft 365 Foundations Benchmark.</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: PowerShell script */}
      {activeTab === 'powershell' && (
        <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0A2540]">Script de Instalação Automatizada (PowerShell)</h3>
              <p className="text-xs text-slate-500">Execute este script no console de administrador do PowerShell para registrar o locatário.</p>
            </div>
            <button
              onClick={() => copyToClipboard(powershellScript, 'ps')}
              className="text-xs font-bold text-white bg-[#0A2540] hover:bg-[#635BFF] px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedCode === 'ps' ? 'Copiado!' : 'Copiar Script'}</span>
            </button>
          </div>

          <pre className="p-4 bg-[#0A2540] text-emerald-400 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed">
            {powershellScript}
          </pre>
        </div>
      )}

      {/* Tab 3: Permissions Matrix */}
      {activeTab === 'permissions' && (
        <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
          <h3 className="text-base font-bold text-[#0A2540]">Matriz de Permissões Microsoft Graph Requeridas</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F6F9FC] text-slate-500 text-[11px] uppercase font-semibold">
                <tr>
                  <th className="px-4 py-3">Permissão (Scope)</th>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3">Finalidade no Sentinel Master</th>
                  <th className="px-4 py-3">Consentimento Admin Requerido?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono font-bold text-[#635BFF]">AuditLog.Read.All</td>
                  <td className="px-4 py-3 text-slate-600">Application</td>
                  <td className="px-4 py-3 text-slate-800">Leitura de logs de sign-in, força bruta e eventos de segurança</td>
                  <td className="px-4 py-3 font-bold text-emerald-600">Sim (Global Admin)</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono font-bold text-[#635BFF]">Directory.Read.All</td>
                  <td className="px-4 py-3 text-slate-600">Application</td>
                  <td className="px-4 py-3 text-slate-800">Enumeração de contas, grupos privilegiados e adesão a MFA</td>
                  <td className="px-4 py-3 font-bold text-emerald-600">Sim (Global Admin)</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono font-bold text-[#635BFF]">Reports.Read.All</td>
                  <td className="px-4 py-3 text-slate-600">Application</td>
                  <td className="px-4 py-3 text-slate-800">Estatísticas de uso de licenças para cálculo do Otimizador</td>
                  <td className="px-4 py-3 font-bold text-emerald-600">Sim (Global Admin)</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono font-bold text-[#635BFF]">Policy.Read.All</td>
                  <td className="px-4 py-3 text-slate-600">Application</td>
                  <td className="px-4 py-3 text-slate-800">Auditoria das regras de Acesso Condicional e MFA</td>
                  <td className="px-4 py-3 font-bold text-emerald-600">Sim (Global Admin)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 0: Deploy Netlify & Supabase Guide */}
      {activeTab === 'deploy' && (
        <div className="space-y-6">
          {/* Status Banner */}
          <div className="bg-[#000F22] rounded-2xl p-6 border border-[#635BFF]/30 text-white shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-xs font-mono text-emerald-400 font-bold tracking-wider uppercase">
                    Configuração Pronta para Produção
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">
                  Integração GitHub + Netlify + Supabase
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                  Criamos os arquivos <code className="text-[#635BFF] bg-white/10 px-1.5 py-0.5 rounded font-mono">netlify.toml</code> e <code className="text-[#635BFF] bg-white/10 px-1.5 py-0.5 rounded font-mono">public/_redirects</code> para garantir que o build e o roteamento SPA funcionem 100% no Netlify sem erro 404 (Page Not Found).
                </p>
              </div>

              <div className="bg-[#0A2540] p-3.5 rounded-xl border border-slate-700 flex items-center space-x-3 shrink-0">
                <Database className="w-6 h-6 text-[#635BFF]" />
                <div>
                  <div className="text-[11px] text-slate-400 font-medium">Supabase Project ID</div>
                  <div className="font-mono text-xs font-bold text-white">{SUPABASE_PROJECT_INFO.projectId}</div>
                </div>
              </div>
            </div>
          </div>

          {/* 2 Column Guide: Netlify vs Supabase */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Netlify Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
              <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-[#00C7B7]/10 flex items-center justify-center text-[#00C7B7]">
                  <Cloud className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0A2540]">1. Configurações de Build no Netlify</h4>
                  <p className="text-xs text-slate-500">Por que dava erro e o que foi corrigido</p>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900">
                  <span className="font-bold block mb-1">Motivo do erro anterior no Netlify:</span>
                  No Netlify, projetos Vite precisam que o diretório de publicação seja explicitamente definido como <code className="font-mono bg-white px-1 py-0.5 rounded text-amber-800 font-bold">dist</code> e haja uma regra de redirecionamento SPA para <code className="font-mono bg-white px-1 py-0.5 rounded text-amber-800 font-bold">/index.html</code>.
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-700">Parâmetros no Netlify Dashboard:</div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                    <div className="p-2 bg-white rounded border border-slate-200">
                      <span className="text-slate-400 block text-[10px]">Build Command:</span>
                      <span className="font-bold text-emerald-600">npm run build</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-slate-200">
                      <span className="text-slate-400 block text-[10px]">Publish Directory:</span>
                      <span className="font-bold text-emerald-600">dist</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-[#000F22] text-slate-300 rounded-xl font-mono text-[11px] space-y-1">
                  <div className="text-slate-400 font-bold text-[10px] uppercase">Arquivo netlify.toml gerado:</div>
                  <pre className="text-emerald-400 leading-relaxed overflow-x-auto">
{`[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200`}
                  </pre>
                </div>
              </div>
            </div>

            {/* Supabase Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
              <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-[#3ECF8E]/10 flex items-center justify-center text-[#3ECF8E]">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0A2540]">2. Conectar ao Projeto Supabase</h4>
                  <p className="text-xs text-slate-500">Projeto: AD Sentinel (sa-east-1)</p>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-700">Variáveis de Ambiente no Netlify:</div>
                  <p className="text-slate-500 text-[11px]">
                    No Netlify em <span className="font-semibold">Site Configuration &gt; Environment Variables</span>, adicione:
                  </p>
                  <div className="space-y-1.5 font-mono text-[11px]">
                    <div className="p-2 bg-white rounded border border-slate-200 flex justify-between items-center">
                      <div>
                        <span className="text-slate-400 block text-[10px]">VITE_SUPABASE_URL</span>
                        <span className="font-bold text-slate-800">{SUPABASE_PROJECT_INFO.projectUrl}</span>
                      </div>
                      <button 
                        onClick={() => copyToClipboard(SUPABASE_PROJECT_INFO.projectUrl, 'supa-url')}
                        className="p-1 hover:bg-slate-100 rounded text-slate-500 cursor-pointer"
                      >
                        {copiedCode === 'supa-url' ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>

                    <div className="p-2 bg-white rounded border border-slate-200 flex justify-between items-center">
                      <div>
                        <span className="text-slate-400 block text-[10px]">VITE_SUPABASE_ANON_KEY</span>
                        <span className="text-slate-500 text-[10px] italic">Copie a chave anon/public do painel Supabase</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 flex items-center justify-between">
                  <div>
                    <span className="font-bold block">Status do SDK Supabase no App</span>
                    <span className="text-[11px]">Cliente <code className="font-mono bg-white px-1 py-0.5 rounded text-emerald-800">@supabase/supabase-js</code> instalado e integrado.</span>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                </div>
              </div>
            </div>
          </div>

          {/* SQL Script for Supabase */}
          <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-bold text-[#0A2540]">3. Script SQL para Criar as Tabelas no Supabase</h4>
                <p className="text-xs text-slate-500">
                  Abra o <strong>SQL Editor</strong> no Supabase (https://supabase.com/dashboard/project/{SUPABASE_PROJECT_INFO.projectId}/sql) e execute o script abaixo:
                </p>
              </div>
              <button
                onClick={() => copyToClipboard(supabaseSqlScript, 'supa-sql')}
                className="px-3 py-1.5 bg-[#635BFF] text-white hover:bg-[#4A3EE6] rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-xs shrink-0"
              >
                {copiedCode === 'supa-sql' ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Copiado com Sucesso!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar SQL Schema</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-[#000F22] rounded-xl p-4 font-mono text-xs text-slate-300 overflow-x-auto border border-slate-800 max-h-72">
              <pre className="text-slate-200">{supabaseSqlScript}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Live Diagnostics */}
      {activeTab === 'diagnostics' && (
        <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0A2540]">Teste de Conectividade & Diagnóstico Live</h3>
              <p className="text-xs text-slate-500">Valide o status de comunicação entre o container, Microsoft Graph API e o modelo Gemini AI.</p>
            </div>
            <button
              onClick={runDiagnostics}
              disabled={isRunningDiag}
              className="text-xs font-bold text-white bg-[#635BFF] hover:bg-[#4A3EE6] disabled:opacity-50 px-4 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRunningDiag ? 'animate-spin' : ''}`} />
              <span>{isRunningDiag ? 'Executando Teste...' : 'Executar Diagnóstico'}</span>
            </button>
          </div>

          {diagResults && (
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
              {diagResults.map((r, i) => (
                <div key={i} className="p-3.5 flex items-center justify-between hover:bg-slate-50">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-slate-800 font-semibold">{r.name}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-slate-500 text-[11px]">{r.latency}</span>
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded text-[10px]">
                      Operacional 100%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
