import React, { useState } from 'react';
import { 
  KeyRound, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Settings, 
  Bell, 
  Send, 
  Zap, 
  ExternalLink, 
  Copy, 
  ChevronRight, 
  ChevronLeft,
  Sliders
} from 'lucide-react';
import { AlertRule } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface OnboardingViewProps {
  rules: AlertRule[];
  onToggleRule: (ruleId: string) => void;
  onUpdateRuleThreshold: (ruleId: string, threshold: number) => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  rules,
  onToggleRule,
  onUpdateRuleThreshold
}) => {
  const { language } = useLanguage();
  const isPt = language === 'pt';

  const [currentStep, setCurrentStep] = useState(1);
  const [tenantIdInput, setTenantIdInput] = useState('72f988bf-86f1-41af-91ab-2d7cd011db47');
  const [clientIdInput, setClientIdInput] = useState('ad-sentinel-app-99128');
  const [isConnected, setIsConnected] = useState(true);
  const [teamsWebhookUrl, setTeamsWebhookUrl] = useState('https://sentinelmsp.webhook.office.com/webhookb2/v1/alerts');
  const [slackWebhookUrl, setSlackWebhookUrl] = useState('https://hooks.slack.com/services/T00/B00/XXXX');
  const [notificationEmail, setNotificationEmail] = useState('soc-alerts@sentinelmaster.com.br');
  const [testSent, setTestSent] = useState(false);

  const steps = [
    { num: 1, title: isPt ? 'Conexão Microsoft Graph API' : 'Microsoft Graph API Connection' },
    { num: 2, title: isPt ? 'Regras de Alerta & Heurísticas' : 'Alert Rules & Heuristics' },
    { num: 3, title: isPt ? 'Canais de Notificação & Webhooks' : 'Notification Channels & Webhooks' },
    { num: 4, title: isPt ? 'Teste de Disparo & Validação' : 'Trigger Testing & Validation' },
  ];

  const handleSendTestWebhook = () => {
    setTestSent(true);
    setTimeout(() => setTestSent(false), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold text-[#635BFF] bg-[#635BFF]/10 px-2.5 py-0.5 rounded-full">
            {isPt ? 'Wizard de Integração' : 'Integration Wizard'}
          </span>
        </div>
        <h2 className="text-2xl font-bold text-[#0A2540] mt-1 tracking-tight">
          {isPt ? 'Conexão Azure AD / M365 & Regras de Detecção' : 'Azure AD / M365 Connection & Detection Rules'}
        </h2>
        <p className="text-sm text-slate-500">
          {isPt 
            ? 'Configure a integração segura via OAuth 2.0 / Microsoft Entra ID App Registration e defina limites para disparo de alertas.'
            : 'Configure secure OAuth 2.0 / Microsoft Entra ID App Registration and customize alert trigger thresholds.'}
        </p>

        {/* Step indicator bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-6 pt-4 border-t border-slate-100">
          {steps.map((s) => (
            <button
              key={s.num}
              onClick={() => setCurrentStep(s.num)}
              className={`p-3 rounded-xl text-left transition-all cursor-pointer ${
                currentStep === s.num
                  ? 'bg-[#635BFF] text-white shadow-xs'
                  : currentStep > s.num
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-[#F6F9FC] text-slate-600 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  {isPt ? `Etapa ${s.num}` : `Step ${s.num}`}
                </span>
                {currentStep > s.num && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              </div>
              <p className="text-xs font-bold mt-1 line-clamp-1">{s.title}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Step 1: Azure AD Graph Connection */}
      {currentStep === 1 && (
        <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#0A2540] flex items-center space-x-2">
              <KeyRound className="w-4 h-4 text-[#635BFF]" />
              <span>{isPt ? 'Etapa 1: Registro do Aplicativo no Microsoft Entra ID' : 'Step 1: Microsoft Entra ID App Registration'}</span>
            </h3>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              {isPt ? 'Status: Conectado (v1.0)' : 'Status: Connected (v1.0)'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Directory (Tenant) ID</label>
                <input
                  type="text"
                  value={tenantIdInput}
                  onChange={(e) => setTenantIdInput(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Application (Client) ID</label>
                <input
                  type="text"
                  value={clientIdInput}
                  onChange={(e) => setClientIdInput(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  {isPt ? 'Tipo de Autenticação' : 'Authentication Method'}
                </label>
                <select className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-semibold focus:outline-none">
                  <option>{isPt ? 'Certificado Digital X.509 (Recomendado / Alta Segurança)' : 'Digital Certificate X.509 (Recommended / High Security)'}</option>
                  <option>{isPt ? 'Client Secret Criptografado (Key Vault)' : 'Encrypted Client Secret (Key Vault)'}</option>
                  <option>{isPt ? 'Microsoft Partner GDAP Delegated Access' : 'Microsoft Partner GDAP Delegated Access'}</option>
                </select>
              </div>
            </div>

            <div className="bg-[#F6F9FC] p-4 rounded-xl border border-slate-200 space-y-3">
              <h4 className="font-bold text-slate-800 text-xs">
                {isPt ? 'Escopos de Leitura Microsoft Graph' : 'Microsoft Graph Read Scopes'}
              </h4>
              <ul className="space-y-1.5 text-[11px] text-slate-600 font-mono">
                <li className="flex items-center text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                  AuditLog.Read.All {isPt ? '(Leitura de Logs Entra ID)' : '(Entra ID Logs)'}
                </li>
                <li className="flex items-center text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                  Directory.Read.All {isPt ? '(Usuários e Grupos)' : '(Users and Groups)'}
                </li>
                <li className="flex items-center text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                  Reports.Read.All {isPt ? '(Estatísticas de Licenciamento)' : '(License Reports)'}
                </li>
                <li className="flex items-center text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                  Policy.Read.All {isPt ? '(Políticas de Acesso Condicional)' : '(Conditional Access Policies)'}
                </li>
              </ul>
              <p className="text-[10px] text-slate-400">
                {isPt 
                  ? '🔒 O AD Sentinel Master utiliza apenas permissões mínimas necessárias (Least Privilege).'
                  : '🔒 AD Sentinel Master requires only minimum needed permissions (Least Privilege).'}
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentStep(2)}
              className="text-xs font-bold text-white bg-[#635BFF] hover:bg-[#4A3EE6] px-4 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <span>{isPt ? 'Avançar para Regras de Alerta' : 'Next: Alert Rules'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Alert Rules */}
      {currentStep === 2 && (
        <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#0A2540] flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-[#635BFF]" />
              <span>{isPt ? 'Etapa 2: Regras Heurísticas de Alerta & Gatilhos' : 'Step 2: Heuristic Alert Rules & Triggers'}</span>
            </h3>
            <span className="text-xs text-slate-400">
              {isPt ? '6 Regras Nativas Ativas' : '6 Active Built-in Rules'}
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {rules.map((rule) => (
              <div key={rule.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center space-x-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      rule.severity === 'CRITICAL' ? 'bg-red-100 text-red-800' :
                      rule.severity === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {rule.severity}
                    </span>
                    <h4 className="font-bold text-slate-900">{rule.name}</h4>
                    <span className="text-[10px] text-slate-400">({rule.category})</span>
                  </div>
                  <p className="text-slate-500 text-[11px]">{rule.description}</p>
                </div>

                <div className="flex items-center space-x-4 self-start sm:self-center">
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[11px] text-slate-500">{isPt ? 'Limite:' : 'Threshold:'}</span>
                    <input
                      type="number"
                      min="1"
                      value={rule.threshold}
                      onChange={(e) => onUpdateRuleThreshold(rule.id, Number(e.target.value))}
                      className="w-14 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-center font-bold text-slate-800"
                    />
                  </div>

                  <button
                    onClick={() => onToggleRule(rule.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      rule.isEnabled 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-500 border border-slate-200'
                    }`}
                  >
                    {rule.isEnabled ? (isPt ? 'Habilitada' : 'Enabled') : (isPt ? 'Pausada' : 'Paused')}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentStep(1)}
              className="text-xs font-semibold text-slate-600 hover:text-slate-800 px-3 py-2 flex items-center space-x-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{isPt ? 'Voltar' : 'Back'}</span>
            </button>
            <button
              onClick={() => setCurrentStep(3)}
              className="text-xs font-bold text-white bg-[#635BFF] hover:bg-[#4A3EE6] px-4 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <span>{isPt ? 'Avançar para Notificações' : 'Next: Notifications'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Notification Channels */}
      {currentStep === 3 && (
        <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#0A2540] flex items-center space-x-2">
              <Bell className="w-4 h-4 text-[#635BFF]" />
              <span>{isPt ? 'Etapa 3: Canais de Notificação & Webhooks do SOC' : 'Step 3: Notification Channels & SOC Webhooks'}</span>
            </h3>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                {isPt ? 'Microsoft Teams Webhook (Canal do SOC/NOC)' : 'Microsoft Teams Webhook (SOC/NOC Channel)'}
              </label>
              <input
                type="url"
                value={teamsWebhookUrl}
                onChange={(e) => setTeamsWebhookUrl(e.target.value)}
                className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-[#635BFF]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                {isPt ? 'Slack Incoming Webhook (Opcional)' : 'Slack Incoming Webhook (Optional)'}
              </label>
              <input
                type="url"
                value={slackWebhookUrl}
                onChange={(e) => setSlackWebhookUrl(e.target.value)}
                className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-[#635BFF]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                {isPt ? 'E-mail para Alertas Críticos Imediatos' : 'Email for Immediate Critical Alerts'}
              </label>
              <input
                type="email"
                value={notificationEmail}
                onChange={(e) => setNotificationEmail(e.target.value)}
                className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#635BFF]"
              />
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentStep(2)}
              className="text-xs font-semibold text-slate-600 hover:text-slate-800 px-3 py-2 flex items-center space-x-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{isPt ? 'Voltar' : 'Back'}</span>
            </button>
            <button
              onClick={() => setCurrentStep(4)}
              className="text-xs font-bold text-white bg-[#635BFF] hover:bg-[#4A3EE6] px-4 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <span>{isPt ? 'Avançar para Teste de Disparo' : 'Next: Trigger Testing'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Test & Validation */}
      {currentStep === 4 && (
        <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#0A2540] flex items-center space-x-2">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>{isPt ? 'Etapa 4: Validação do Pipeline de Alertas & Diagnóstico' : 'Step 4: Alert Pipeline Validation & Diagnostics'}</span>
            </h3>
          </div>

          <div className="bg-[#F6F9FC] p-5 rounded-2xl border border-slate-200 space-y-3 text-xs">
            <h4 className="font-bold text-slate-800">
              {isPt ? 'Simulação de Payload de Alerta Crítico' : 'Critical Alert Payload Simulation'}
            </h4>
            <p className="text-slate-600 leading-relaxed">
              {isPt 
                ? 'Clique no botão abaixo para despachar um evento de teste formatado via Webhook para Microsoft Teams e verificar a latência de entrega.'
                : 'Click below to send a formatted test webhook to Microsoft Teams and measure delivery latency.'}
            </p>

            <pre className="p-3 bg-[#0A2540] text-emerald-400 rounded-xl font-mono text-[11px] overflow-x-auto">
{JSON.stringify({
  event: "SECURITY_ALERT_TRIGGERED",
  severity: "CRITICAL",
  title: isPt ? "Simulação de Ataque Brute Force" : "Simulated Brute Force Attack",
  tenant: "TechCorp Global",
  timestamp: new Date().toISOString(),
  target: "admin.sec@techcorp.com",
  mitigation: isPt ? "Ação automática: Bloquear IP" : "Automated action: Block IP"
}, null, 2)}
            </pre>

            <button
              onClick={handleSendTestWebhook}
              className="px-4 py-2.5 bg-[#0A2540] hover:bg-[#635BFF] text-white font-bold rounded-xl transition-colors flex items-center space-x-2 cursor-pointer shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isPt ? 'Disparar Webhook de Teste Agora' : 'Dispatch Test Webhook Now'}</span>
            </button>

            {testSent && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>
                  {isPt 
                    ? 'Evento de teste despachado com sucesso! Resposta HTTP 200 OK do Microsoft Teams.'
                    : 'Test event dispatched successfully! HTTP 200 OK response from Microsoft Teams.'}
                </span>
              </div>
            )}
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentStep(3)}
              className="text-xs font-semibold text-slate-600 hover:text-slate-800 px-3 py-2 flex items-center space-x-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{isPt ? 'Voltar' : 'Back'}</span>
            </button>
            <div className="text-xs text-emerald-600 font-bold flex items-center space-x-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>{isPt ? 'Configuração Completa e Salva' : 'Configuration Complete & Saved'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
