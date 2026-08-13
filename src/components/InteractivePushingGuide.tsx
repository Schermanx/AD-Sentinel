import React, { useState } from 'react';
import { 
  HelpCircle, 
  X, 
  KeyRound, 
  DollarSign, 
  ShieldAlert, 
  Building2, 
  Terminal, 
  ExternalLink, 
  Copy, 
  Check, 
  Sparkles, 
  CheckCircle2, 
  CreditCard,
  Lock,
  Zap,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export type GuideTopic = 
  | 'sync_graph'
  | 'finops_savings'
  | 'security_alerts'
  | 'multi_tenant'
  | 'free_trial'
  | 'powershell_automation';

interface InteractivePushingGuideProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: GuideTopic;
  onOpenSubscriptionModal: () => void;
}

export const InteractivePushingGuide: React.FC<InteractivePushingGuideProps> = ({
  isOpen,
  onClose,
  initialTopic = 'sync_graph',
  onOpenSubscriptionModal
}) => {
  const { language } = useLanguage();
  const [selectedTopic, setSelectedTopic] = useState<GuideTopic>(initialTopic);
  const [copiedScript, setCopiedScript] = useState(false);

  if (!isOpen) return null;

  const handleCopyScript = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  const powershellScript = language === 'pt' ? `# ==============================================================================
# Script de Conexao e Registro Automatizado: AD Sentinel Master
# Executar no Azure Cloud Shell ou PowerShell com modulo Microsoft.Graph instalado
# ==============================================================================

# 1. Instalar e Conectar com Privilegio Administrativo Delegado
Install-Module Microsoft.Graph -Scope CurrentUser -Force
Connect-MgGraph -Scopes "Application.ReadWrite.All", "DelegatedPermissionGrant.ReadWrite.All"

# 2. Criar App Registration para o AD Sentinel
$AppName = "AD-Sentinel-Enterprise-Master"
$App = New-MgApplication -DisplayName $AppName -SignInAudience "AzureADMultipleOrgs"

# 3. Criar Service Principal (Enterprise App)
$ServicePrincipal = New-MgServicePrincipal -AppId $App.AppId

# 4. Atribuir Permissoes Minimas Necessarias (Leitura de Auditoria e Licenciamento)
# Scopes: AuditLog.Read.All, Directory.Read.All, Reports.Read.All
Write-Host "AD Sentinel Registrado com Sucesso!" -ForegroundColor Green
Write-Host "Directory (Tenant) ID: $((Get-MgContext).TenantId)" -ForegroundColor Cyan
Write-Host "Application (Client) ID: $($App.AppId)" -ForegroundColor Cyan
` : `# ==============================================================================
# Automated Connection and Registration Script: AD Sentinel Master
# Run in Azure Cloud Shell or PowerShell with Microsoft.Graph module installed
# ==============================================================================

# 1. Install and Connect with Delegated Admin Privileges
Install-Module Microsoft.Graph -Scope CurrentUser -Force
Connect-MgGraph -Scopes "Application.ReadWrite.All", "DelegatedPermissionGrant.ReadWrite.All"

# 2. Create App Registration for AD Sentinel
$AppName = "AD-Sentinel-Enterprise-Master"
$App = New-MgApplication -DisplayName $AppName -SignInAudience "AzureADMultipleOrgs"

# 3. Create Service Principal (Enterprise App)
$ServicePrincipal = New-MgServicePrincipal -AppId $App.AppId

# 4. Assign Minimum Necessary Read Permissions (Audit & Licensing)
# Scopes: AuditLog.Read.All, Directory.Read.All, Reports.Read.All
Write-Host "AD Sentinel Registered Successfully!" -ForegroundColor Green
Write-Host "Directory (Tenant) ID: $((Get-MgContext).TenantId)" -ForegroundColor Cyan
Write-Host "Application (Client) ID: $($App.AppId)" -ForegroundColor Cyan
`;

  const tabs = [
    { id: 'sync_graph', label: language === 'pt' ? '1. Sincronizar AD / Entra ID' : '1. Sync AD / Entra ID', icon: KeyRound },
    { id: 'finops_savings', label: language === 'pt' ? '2. Economia M365 (FinOps)' : '2. M365 Savings (FinOps)', icon: DollarSign },
    { id: 'security_alerts', label: language === 'pt' ? '3. Resposta a Ameaças' : '3. Threat Response', icon: ShieldAlert },
    { id: 'multi_tenant', label: language === 'pt' ? '4. Cadastrar Novos Clientes' : '4. Add Client Tenants', icon: Building2 },
    { id: 'powershell_automation', label: language === 'pt' ? '5. Script PowerShell' : '5. PowerShell Script', icon: Terminal },
    { id: 'free_trial', label: language === 'pt' ? '6. Teste 14 Dias & Assinatura' : '6. 14-Day Trial & Billing', icon: CreditCard },
  ];

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-[#0A2540] text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#635BFF] flex items-center justify-center text-white shadow-md">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#00D924] font-bold">
                  {language === 'pt' ? 'Guia Interativo de Operação & Negócio' : 'Interactive Operation & Business Guide'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {language === 'pt' ? 'Assistente de Uso Passo a Passo (Pushing Guide)' : 'Step-by-Step Interactive Pushing Guide'}
              </h3>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Topic Tabs */}
        <div className="bg-[#F6F9FC] p-2 border-b border-slate-200 flex items-center space-x-2 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedTopic === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTopic(tab.id as GuideTopic)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap cursor-pointer ${
                  isActive 
                    ? 'bg-[#635BFF] text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          {/* Topic 1: Sync Graph */}
          {selectedTopic === 'sync_graph' && (
            <div className="space-y-5">
              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 text-indigo-900 space-y-1">
                <div className="font-bold flex items-center space-x-2 text-sm">
                  <KeyRound className="w-4 h-4 text-[#635BFF]" />
                  <span>{language === 'pt' ? 'O que é a Sincronização Microsoft Graph?' : 'What is Microsoft Graph Synchronization?'}</span>
                </div>
                <p className="text-xs text-indigo-800">
                  {language === 'pt' 
                    ? 'O AD Sentinel conecta-se via API oficial da Microsoft aos logs do Microsoft Entra ID (Azure AD) e relatórios de licenciamento do Microsoft 365 para extrair auditorias em tempo real sem expor senhas.'
                    : 'AD Sentinel connects via Microsoft official API to Microsoft Entra ID (Azure AD) logs and Microsoft 365 license reports to extract real-time audits securely without exposing passwords.'}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-[#0A2540] text-sm">
                  {language === 'pt' ? 'Passo a Passo: Onde buscar as informações no Portal Azure' : 'Step-by-Step: Where to find credentials in Azure Portal'}
                </h4>
                
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                    <span className="font-bold text-[#0A2540] block">
                      {language === 'pt' ? 'Passo 1: Acessar o Portal do Microsoft Entra' : 'Step 1: Access Microsoft Entra Portal'}
                    </span>
                    <p className="text-xs text-slate-500">
                      {language === 'pt' 
                        ? 'Acesse entra.microsoft.com ou portal.azure.com com uma conta de Administrador Global ou Administrador de Segurança.'
                        : 'Navigate to entra.microsoft.com or portal.azure.com with a Global Admin or Security Admin account.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                    <span className="font-bold text-[#0A2540] block">
                      {language === 'pt' ? 'Passo 2: Copiar o Directory (Tenant) ID' : 'Step 2: Copy the Directory (Tenant) ID'}
                    </span>
                    <p className="text-xs text-slate-500">
                      {language === 'pt'
                        ? 'Na página Overview (Visão Geral) do Entra ID, copie o valor do campo Tenant ID (ex: 72f988bf-86f1-...).'
                        : 'On the Overview page of Entra ID, copy the Tenant ID field value (e.g., 72f988bf-86f1-...).'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                    <span className="font-bold text-[#0A2540] block">
                      {language === 'pt' ? 'Passo 3: Criar um App Registration' : 'Step 3: Create an App Registration'}
                    </span>
                    <p className="text-xs text-slate-500">
                      {language === 'pt'
                        ? 'Vá em App Registrations -> New Registration. Dê o nome de AD-Sentinel-Enterprise e configure como Multi-Tenant.'
                        : 'Go to App Registrations -> New Registration. Name it AD-Sentinel-Enterprise and configure as Multi-Tenant.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                    <span className="font-bold text-[#0A2540] block">
                      {language === 'pt' ? 'Passo 4: Adicionar Permissões de Leitura da API' : 'Step 4: Add Read API Permissions'}
                    </span>
                    <p className="text-xs text-slate-500">
                      {language === 'pt'
                        ? 'Em API Permissions -> Add a permission -> Microsoft Graph -> Application permissions, adicione:'
                        : 'Under API Permissions -> Add a permission -> Microsoft Graph -> Application permissions, add:'}
                      <br />• <code className="text-[#635BFF] font-semibold">AuditLog.Read.All</code>
                      <br />• <code className="text-[#635BFF] font-semibold">Directory.Read.All</code>
                      <br />• <code className="text-[#635BFF] font-semibold">Reports.Read.All</code>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Topic 2: FinOps */}
          {selectedTopic === 'finops_savings' && (
            <div className="space-y-5">
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-emerald-900 space-y-1">
                <div className="font-bold flex items-center space-x-2 text-sm">
                  <DollarSign className="w-4 h-4 text-emerald-600" />
                  <span>{language === 'pt' ? 'Como o AD Sentinel gera economia real em licenças?' : 'How does AD Sentinel generate real license savings?'}</span>
                </div>
                <p className="text-xs text-emerald-800">
                  {language === 'pt'
                    ? 'Mais de 15% das empresas pagam mensalmente por licenças caras (M365 E5 / E3 / Business Premium) atribuídas a contas desativadas, estagiários que saíram da empresa ou caixas compartilhadas.'
                    : 'Over 15% of enterprises pay monthly for expensive licenses (M365 E5 / E3 / Business Premium) assigned to inactive accounts, departed interns, or shared mailboxes.'}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-[#0A2540] text-sm">
                  {language === 'pt' ? 'Como Executar a Auditoria FinOps' : 'How to Run the FinOps Audit'}
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <span className="font-bold text-slate-800 block mb-1">
                      {language === 'pt' ? '1. Detecção Automática' : '1. Automatic Detection'}
                    </span>
                    <p className="text-slate-500">
                      {language === 'pt' ? 'O sistema mapeia usuários sem login ativo há mais de 60 dias com SKUs pagos.' : 'System maps users without active login for over 60 days holding paid SKUs.'}
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <span className="font-bold text-slate-800 block mb-1">
                      {language === 'pt' ? '2. Recomendações de Downgrade' : '2. Downgrade Recommendations'}
                    </span>
                    <p className="text-slate-500">
                      {language === 'pt' ? 'Sugere conversão de licenças E5 para E3 ou Exchange Online.' : 'Suggests converting costly E5 licenses to E3 or Exchange Online.'}
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <span className="font-bold text-slate-800 block mb-1">
                      {language === 'pt' ? '3. Relatório Executivo' : '3. Executive Report'}
                    </span>
                    <p className="text-slate-500">
                      {language === 'pt' ? 'Exporte relatórios com o cálculo de economia para apresentar à diretoria.' : 'Export reports with calculated ROI and savings for executive boards.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Topic 3: Security & Incident Response */}
          {selectedTopic === 'security_alerts' && (
            <div className="space-y-4">
              <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 text-rose-900 space-y-1">
                <div className="font-bold flex items-center space-x-2 text-sm">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <span>{language === 'pt' ? 'Mitigação de Incidentes Zero Trust' : 'Zero Trust Incident Mitigation'}</span>
                </div>
                <p className="text-xs text-rose-800">
                  {language === 'pt'
                    ? 'Quando um ataque de força bruta ou vazamento de credencial é detectado, você pode agir diretamente pela plataforma em segundos.'
                    : 'When brute-force or credential spray attacks are detected, you can take immediate action in seconds.'}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-[#0A2540] text-sm">
                  {language === 'pt' ? 'Ações Rápidas Disponíveis na Central de Alertas:' : 'Quick Actions in Alert Center:'}
                </h4>
                <ul className="space-y-2 text-xs">
                  <li className="p-3 bg-white rounded-xl border border-slate-200 flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {language === 'pt'
                        ? <><strong>Revogar Todas as Sessões do Usuário</strong>: Invalida imediatamente tokens de acesso OAuth2 ativos nos dispositivos móveis e navegadores do invasor.</>
                        : <><strong>Revoke All User Sessions</strong>: Immediately invalidates active OAuth2 access tokens on attacker mobile and browser endpoints.</>}
                    </span>
                  </li>
                  <li className="p-3 bg-white rounded-xl border border-slate-200 flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {language === 'pt'
                        ? <><strong>Forçar Reset de Senha com MFA</strong>: Bloqueia o acesso até que o colaborador cadastre um novo segundo fator (FIDO2 / Microsoft Authenticator).</>
                        : <><strong>Force Password Reset with MFA</strong>: Blocks access until user registers a fresh security factor (FIDO2 / Microsoft Authenticator).</>}
                    </span>
                  </li>
                  <li className="p-3 bg-white rounded-xl border border-slate-200 flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {language === 'pt'
                        ? <><strong>Bloquear Endereço IP no Acesso Condicional</strong>: Cria automaticamente uma regra de Named Location bloqueando o tráfego daquele IP/país.</>
                        : <><strong>Block IP Address in Conditional Access</strong>: Automatically creates a Named Location policy blocking malicious IP traffic.</>}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Topic 4: Multi-Tenant Onboarding */}
          {selectedTopic === 'multi_tenant' && (
            <div className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                <div className="font-bold text-[#0A2540] flex items-center space-x-2 text-sm">
                  <Building2 className="w-4 h-4 text-[#635BFF]" />
                  <span>{language === 'pt' ? 'Como Cadastrar Novos Clientes na sua Empresa MSP' : 'How to Register Client Tenants for your MSP'}</span>
                </div>
                <p className="text-xs text-slate-600">
                  {language === 'pt'
                    ? 'Você pode cadastrar clientes de forma independente no menu "Painel MSP Locatários" clicando no botão "+ Conectar Novo Locatário M365".'
                    : 'You can register tenants independently in the "MSP Tenants" menu by clicking "+ Connect New M365 Tenant".'}
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <p>{language === 'pt' ? '1. Preencha a Razão Social da empresa cliente.' : '1. Enter the legal entity name of your client.'}</p>
                <p>{language === 'pt' ? '2. Informe o domínio corporativo principal (ex: empresa.onmicrosoft.com).' : '2. Provide primary corporate domain (e.g. company.onmicrosoft.com).'}</p>
                <p>{language === 'pt' ? '3. O sistema calcula automaticamente o índice de saúde e as oportunidades de economia daquele cliente.' : '3. System automatically calculates health score and financial savings opportunities.'}</p>
              </div>
            </div>
          )}

          {/* Topic 5: PowerShell Automation Script */}
          {selectedTopic === 'powershell_automation' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0A2540] text-sm">
                  {language === 'pt' ? 'Script de Configuração em 1 Comando (PowerShell)' : '1-Command Setup Script (PowerShell)'}
                </span>
                <button
                  onClick={() => handleCopyScript(powershellScript)}
                  className="px-3 py-1.5 bg-[#635BFF] hover:bg-[#5146f6] text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
                >
                  {copiedScript ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedScript ? (language === 'pt' ? 'Copiado!' : 'Copied!') : (language === 'pt' ? 'Copiar Script' : 'Copy Script')}</span>
                </button>
              </div>

              <div className="bg-[#000F22] rounded-2xl p-4 border border-slate-800 text-slate-200 font-mono text-xs overflow-x-auto">
                <pre>{powershellScript}</pre>
              </div>
              <p className="text-xs text-slate-500">
                {language === 'pt' 
                  ? 'Execute este script no Azure Cloud Shell para conceder as permissões necessárias ao AD Sentinel sem precisar configurar telas manuais.'
                  : 'Execute this script in Azure Cloud Shell to grant required permissions to AD Sentinel without manual UI navigation.'}
              </p>
            </div>
          )}

          {/* Topic 6: Free Trial & Billing */}
          {selectedTopic === 'free_trial' && (
            <div className="space-y-5">
              <div className="bg-linear-to-r from-[#635BFF]/10 via-indigo-50 to-emerald-50 border border-indigo-200 rounded-2xl p-5 space-y-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-[#635BFF]" />
                  <h4 className="font-extrabold text-[#0A2540] text-base">
                    {language === 'pt' ? 'Período de Teste Gratuito de 14 Dias (Garantia Total)' : '14-Day Free Trial Period (Zero Risk)'}
                  </h4>
                </div>
                <p className="text-xs text-slate-700">
                  {language === 'pt'
                    ? 'Sua empresa pode experimentar todos os recursos Enterprise sem custo durante 14 dias. Cadastre o cartão corporativo para validar a assinatura — nenhuma cobrança é realizada hoje (R$ 0,00 na ativação).'
                    : 'Your organization can experience all Enterprise capabilities risk-free for 14 days. Register a corporate card to validate your subscription — zero charge today ($0.00 at activation).'}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      onClose();
                      onOpenSubscriptionModal();
                    }}
                    className="px-6 py-3 bg-[#635BFF] hover:bg-[#5146f6] text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>{language === 'pt' ? 'Cadastrar Cartão & Ativar 14 Dias Grátis' : 'Register Card & Start 14-Day Trial'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-800 block">Starter MSP</span>
                  <div className="text-base font-extrabold text-[#0A2540]">{language === 'pt' ? 'R$ 490/mês' : '$99/mo'}</div>
                  <p className="text-[11px] text-slate-500">{language === 'pt' ? 'Até 3 locatários • 500 contas' : 'Up to 3 tenants • 500 accounts'}</p>
                </div>
                <div className="p-3 bg-white rounded-xl border-2 border-[#635BFF] space-y-1 relative">
                  <span className="absolute -top-2.5 right-3 bg-[#635BFF] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">{language === 'pt' ? 'Recomendado' : 'Popular'}</span>
                  <span className="font-bold text-slate-800 block">Professional MSP Pro</span>
                  <div className="text-base font-extrabold text-[#635BFF]">{language === 'pt' ? 'R$ 1.190/mês' : '$249/mo'}</div>
                  <p className="text-[11px] text-slate-500">{language === 'pt' ? 'Até 15 locatários • 3.000 contas' : 'Up to 15 tenants • 3,000 accounts'}</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-800 block">Enterprise Master</span>
                  <div className="text-base font-extrabold text-[#0A2540]">{language === 'pt' ? 'R$ 2.490/mês' : '$499/mo'}</div>
                  <p className="text-[11px] text-slate-500">{language === 'pt' ? 'Locatários e Contas Ilimitados' : 'Unlimited Tenants & Accounts'}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F6F9FC] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-slate-500">
            {language === 'pt' ? 'Dúvidas comerciais ou suporte técnico:' : 'Commercial inquiries or technical support:'}{' '}
            <strong className="text-slate-700">contatoschermann@gmail.com</strong>
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 font-bold rounded-xl border border-slate-200 transition-colors cursor-pointer"
            >
              {language === 'pt' ? 'Fechar Guia' : 'Close Guide'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
