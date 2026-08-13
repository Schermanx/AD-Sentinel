import React, { useState } from 'react';
import { 
  Tenant, 
  SecurityAlert, 
  AuditLog, 
  AIReport, 
  AlertRule, 
  TeamMember, 
  PlanConfig, 
  ActiveView,
  UserRole,
  AlertStatus
} from './types';
import { 
  initialTenants, 
  initialAlerts, 
  initialAuditLogs, 
  initialAIReports, 
  initialAlertRules, 
  initialTeamMembers, 
  subscriptionPlans 
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { AlertCenterView } from './components/AlertCenterView';
import { AuditLogsView } from './components/AuditLogsView';
import { MspTenantsView } from './components/MspTenantsView';
import { AIInsightsView } from './components/AIInsightsView';
import { OnboardingView } from './components/OnboardingView';
import { BillingView } from './components/BillingView';
import { TeamView } from './components/TeamView';
import { DocsTechView } from './components/DocsTechView';
import { LandingPageView } from './components/LandingPageView';
import { InteractivePushingGuide, GuideTopic } from './components/InteractivePushingGuide';
import { SubscriptionCheckoutModal } from './components/SubscriptionCheckoutModal';
import { Menu, CheckCircle2, AlertTriangle, ShieldCheck, Sparkles, CreditCard, HelpCircle } from 'lucide-react';

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>('landing');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>('MSP_ADMIN');

  // Application State
  const [tenants, setTenants] = useState<Tenant[]>(initialTenants);
  const [selectedTenantId, setSelectedTenantId] = useState<string>('all');
  const [alerts, setAlerts] = useState<SecurityAlert[]>(initialAlerts);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);
  const [aiReport, setAiReport] = useState<AIReport>(initialAIReports[0]);
  const [alertRules, setAlertRules] = useState<AlertRule[]>(initialAlertRules);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers);
  const [currentPlanId, setCurrentPlanId] = useState<string>('msp_pro');

  // Subscription & Free Trial State
  const [subscriptionInfo, setSubscriptionInfo] = useState({
    status: 'TRIAL',
    trialDaysLeft: 14,
    planName: 'Professional MSP Pro',
    cardRegistered: false,
    last4: '4242'
  });
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [subscriptionTargetPlanId, setSubscriptionTargetPlanId] = useState('msp_pro');

  // Interactive Pushing Guide State
  const [isPushingGuideOpen, setIsPushingGuideOpen] = useState(false);
  const [pushingGuideTopic, setPushingGuideTopic] = useState<GuideTopic>('sync_graph');

  const [selectedAlertDetail, setSelectedAlertDetail] = useState<SecurityAlert | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenPushingGuide = (topic: GuideTopic = 'sync_graph') => {
    setPushingGuideTopic(topic);
    setIsPushingGuideOpen(true);
  };

  const handleOpenSubscriptionModal = (planId?: string) => {
    if (planId) setSubscriptionTargetPlanId(planId);
    setIsSubscriptionModalOpen(true);
  };

  const handleSubscriptionSuccess = (planId: string, subscriptionData: any) => {
    setCurrentPlanId(planId);
    setSubscriptionInfo({
      status: 'ACTIVE_TRIAL',
      trialDaysLeft: 14,
      planName: subscriptionData.planName || 'Professional MSP Pro',
      cardRegistered: true,
      last4: subscriptionData.cardLast4 || '4242'
    });
    showToast('🎉 Cartão validado com sucesso! Teste de 14 dias ativo com R$ 0,00 cobrados hoje.');
  };

  // Sync action with Graph API simulation
  const handleSyncNow = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setTenants(prev => prev.map(t => ({
        ...t,
        lastSync: 'Agora',
      })));
      showToast('Sincronização com Microsoft Graph API concluída com sucesso!');
    }, 1500);
  };

  // Threat simulation handlers
  const handleSimulateThreat = (type: 'brute_force' | 'privilege_escalation') => {
    const timestamp = 'Agora às ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const targetTenant = tenants[0];

    if (type === 'brute_force') {
      const newAlert: SecurityAlert = {
        id: `alt-${Date.now().toString().slice(-4)}`,
        tenantId: targetTenant.id,
        tenantName: targetTenant.name,
        title: 'Ataque de Força Bruta Detectado (Simulação)',
        severity: 'CRITICAL',
        status: 'OPEN',
        category: 'IDENTITY',
        timestamp,
        description: 'Múltiplas tentativas de login com credenciais incorretas via Tor IP 185.220.101.99 em curto intervalo.',
        affectedUser: 'diretoria.executiva@techcorp.com.br',
        sourceIp: '185.220.101.99',
        location: 'Frankfurt, Alemanha',
        ruleTriggered: 'Regra Sentinel #01 - Brute Force Threshold',
        mitigationSteps: [
          'Bloquear IP no Conditional Access',
          'Forçar redefinição de credencial imediata',
          'Revogar sessões ativas'
        ],
        aiAnalysis: 'Padrão clássico de tentativa de password spray distribuído contra contas do conselho executivo.'
      };

      const newLog: AuditLog = {
        id: `log-${Date.now().toString().slice(-4)}`,
        tenantId: targetTenant.id,
        tenantName: targetTenant.name,
        timestamp: new Date().toLocaleString('pt-BR'),
        actor: 'diretoria.executiva@techcorp.com.br',
        actorRole: 'User',
        action: 'UserLoginFailed',
        category: 'Sign-in',
        targetResource: 'Azure Portal',
        ipAddress: '185.220.101.99',
        location: 'Frankfurt, Alemanha',
        userAgent: 'Python-requests/2.31.0 (Automated)',
        status: 'FAILED',
        riskScore: 'CRITICAL',
        details: 'Erro 50126: Tentativa repetida de autenticação com falha de hash.'
      };

      setAlerts(prev => [newAlert, ...prev]);
      setAuditLogs(prev => [newLog, ...prev]);
      showToast('⚠️ Ameaça simulada! Novo alerta crítico de força bruta adicionado.');
    } else {
      const newAlert: SecurityAlert = {
        id: `alt-${Date.now().toString().slice(-4)}`,
        tenantId: targetTenant.id,
        tenantName: targetTenant.name,
        title: 'Elevação Anômala de Privilégio Global Admin (Simulação)',
        severity: 'CRITICAL',
        status: 'OPEN',
        category: 'PRIVILEGE',
        timestamp,
        description: 'Usuário não privilegiado recebeu a role de Administrador Global fora do fluxo PIM aprovado.',
        affectedUser: 'consultor.externo@techcorp.com.br',
        sourceIp: '179.184.22.10',
        location: 'São Paulo, SP, Brasil',
        ruleTriggered: 'Regra Sentinel #02 - Global Admin Role Assignment without PIM/MFA',
        mitigationSteps: [
          'Remover privilégio de Global Admin imediatamente',
          'Revogar tokens de acesso OAuth emitidos',
          'Exigir aprovação do SOC Lead'
        ],
        aiAnalysis: 'Atribuição direta de função de alto privilégio sem ticket de mudança e sem aprovação em duas etapas.'
      };

      const newLog: AuditLog = {
        id: `log-${Date.now().toString().slice(-4)}`,
        tenantId: targetTenant.id,
        tenantName: targetTenant.name,
        timestamp: new Date().toLocaleString('pt-BR'),
        actor: 'admin.geral@techcorp.com.br',
        actorRole: 'Privileged Role Administrator',
        action: 'AddMemberToRole',
        category: 'Role Change',
        targetResource: 'Role: Company Administrator',
        ipAddress: '179.184.22.10',
        location: 'São Paulo, SP, Brasil',
        userAgent: 'Microsoft Graph PowerShell SDK',
        status: 'SUCCESS',
        riskScore: 'CRITICAL',
        details: 'Adicionado membro consultor.externo@techcorp.com.br no grupo Global Administrators.'
      };

      setAlerts(prev => [newAlert, ...prev]);
      setAuditLogs(prev => [newLog, ...prev]);
      showToast('⚠️ Simulação concluída! Alerta de elevação de privilégio disparado.');
    }
  };

  // Update alert status
  const handleUpdateAlertStatus = (alertId: string, status: AlertStatus) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === alertId) {
        return {
          ...a,
          status,
          resolvedAt: status === 'RESOLVED' ? 'Hoje às ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : undefined,
          resolvedBy: status === 'RESOLVED' ? 'Schermanx (SOC Lead)' : undefined
        };
      }
      return a;
    }));
    showToast(`Status do alerta ${alertId} atualizado para "${status}".`);
  };

  // Execute mitigation
  const handleExecuteMitigation = (alertId: string, actionName: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === alertId) {
        return {
          ...a,
          status: 'RESOLVED',
          resolvedAt: 'Agora',
          resolvedBy: 'Mitigação Automática SOC'
        };
      }
      return a;
    }));
    showToast(`Ação executada: "${actionName}". Alerta mitigado e resolvido.`);
  };

  // Add new tenant
  const handleAddTenant = (tenantData: Omit<Tenant, 'id'>) => {
    const newTenant: Tenant = {
      ...tenantData,
      id: `tenant-${Date.now()}`
    };
    setTenants(prev => [newTenant, ...prev]);
    showToast(`Locatário "${newTenant.name}" conectado com sucesso!`);
  };

  // Generate new AI Report
  const handleGenerateReport = (tenantId: string, focus: string) => {
    setIsGeneratingReport(true);
    setTimeout(() => {
      setIsGeneratingReport(false);
      const tenantName = tenantId === 'all' 
        ? 'Todos os Locatários (Consolidado MSP)' 
        : tenants.find(t => t.id === tenantId)?.name || 'Locatário';

      setAiReport({
        id: `rep-${Date.now()}`,
        tenantId,
        tenantName,
        generatedAt: '13 de Agosto de 2026, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        period: 'Últimos 30 dias (Foco: ' + focus + ')',
        overallScore: 89,
        executiveSummary: `Auditoria IA executada com sucesso para ${tenantName}. A heurística identificou mitigação eficaz de ameaças recentes e oportunidade consolidada de economia financeira em licenças M365 calculada em R$ 178.400/ano. As políticas de Acesso Condicional estão 94% alinhadas com as diretrizes do CIS Benchmark Level 1.`,
        complianceScores: {
          iso27001: 91,
          lgpd: 94,
          cisM365: 87,
          soc2: 90
        },
        keyFindings: [
          {
            type: 'critical',
            title: 'Exigência de MFA Phishing-Resistant (FIDO2) em Contas VIP',
            description: '5 administradores utilizam SMS em vez de chaves de segurança FIDO2 / Windows Hello corporativo.',
            impact: 'Vulnerabilidade a ataques de engenharia social e SIM Swap.',
            recommendation: 'Ativar política de Conditional Access exigindo Authentication Strength "Phishing-Resistant MFA".'
          },
          {
            type: 'warning',
            title: '84 Licenças M365 E5 Ociosas sem Atribuição',
            description: 'Licenças pagas mensalmente sem usuários ativos correspondentes.',
            impact: 'Custo financeiro recorrente desnecessário de R$ 38.640/ano.',
            recommendation: 'Executar cancelamento junto ao CSP ou rebaixar para pacote Business Standard.'
          },
          {
            type: 'positive',
            title: 'Bloqueio de Autenticação Legada em 100% dos Locatários',
            description: 'Protocolos IMAP, POP3 e SMTP Básico foram desativados preventivamente.',
            impact: 'Imunidade total a ataques de password spraying sem MFA.',
            recommendation: 'Manter a política de conformidade contínua ativa.'
          }
        ],
        costOptimization: {
          unassignedLicensesSavings: 98000,
          inactiveAccountsSavings: 46400,
          overprovisionedLicensesSavings: 34000,
          totalSavingsBrl: 178400,
          topRecommendations: [
            'Revogar licenças de contas desligadas há mais de 30 dias (Economia: R$ 46.400/ano)',
            'Adequar plano E5 para E3 em usuários do departamento comercial (Economia: R$ 34.000/ano)',
            'Remover 84 assentos não atribuídos no próximo ciclo de renovação (Economia: R$ 98.000/ano)'
          ]
        },
        remediationRoadmap: [
          {
            priority: 'Immediate',
            action: 'Forçar FIDO2 para todos os Administradores Globais',
            targetDate: '15/08/2026',
            effort: 'Low'
          },
          {
            priority: 'Short-term',
            action: 'Desatribuição em lote de licenças em contas inativas',
            targetDate: '20/08/2026',
            effort: 'Low'
          },
          {
            priority: 'Medium-term',
            action: 'Implementar fluxo de PIM (Just-in-time Admin Access)',
            targetDate: '30/08/2026',
            effort: 'Medium'
          }
        ]
      });

      showToast('✨ Novo relatório de auditoria gerado pelo Gemini AI!');
    }, 2000);
  };

  // Toggle Alert Rule
  const handleToggleRule = (ruleId: string) => {
    setAlertRules(prev => prev.map(r => {
      if (r.id === ruleId) {
        return { ...r, isEnabled: !r.isEnabled };
      }
      return r;
    }));
    showToast('Regra de alerta atualizada.');
  };

  const handleUpdateRuleThreshold = (ruleId: string, threshold: number) => {
    setAlertRules(prev => prev.map(r => {
      if (r.id === ruleId) {
        return { ...r, threshold };
      }
      return r;
    }));
  };

  // Invite Team Member
  const handleInviteMember = (memberData: Omit<TeamMember, 'id'>) => {
    const newMember: TeamMember = {
      ...memberData,
      id: `usr-${Date.now()}`
    };
    setTeamMembers(prev => [...prev, newMember]);
    showToast(`Convite enviado para ${newMember.email}!`);
  };

  const handleRemoveMember = (id: string) => {
    setTeamMembers(prev => prev.filter(m => m.id !== id));
    showToast('Membro removido da equipe.');
  };

  if (activeView === 'landing') {
    return (
      <LandingPageView
        onEnterWorkspace={() => {
          setActiveView('dashboard');
          showToast('Bem-vindo à Área de Trabalho do AD Sentinel Master!');
        }}
        onNavigateToView={(view) => {
          setActiveView(view);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col antialiased text-[#091D2D]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0A2540] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center space-x-2 border border-slate-700 animate-in slide-in-from-bottom-5 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        tenants={tenants}
        selectedTenantId={selectedTenantId}
        onSelectTenant={setSelectedTenantId}
        alerts={alerts}
        currentUserRole={currentUserRole}
        onChangeUserRole={setCurrentUserRole}
        onSyncNow={handleSyncNow}
        isSyncing={isSyncing}
        onOpenAlerts={() => setActiveView('alerts')}
        onOpenAIInsights={() => setActiveView('ai_insights')}
        onOpenPushingGuide={() => handleOpenPushingGuide('sync_graph')}
        onOpenSubscriptionModal={() => handleOpenSubscriptionModal()}
        trialDaysLeft={subscriptionInfo.trialDaysLeft}
      />

      {/* Free Trial Status Notification Bar */}
      {!subscriptionInfo.cardRegistered && (
        <div className="bg-[#0A2540] text-slate-200 border-b border-slate-700 px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#00D924] animate-pulse shrink-0"></span>
            <span>
              <strong>Período de Teste Gratuito de 14 Dias:</strong> Restam <strong>{subscriptionInfo.trialDaysLeft} dias</strong>. Garanta o monitoramento ininterrupto de seus clientes cadastrando seu cartão corporativo (R$ 0,00 cobrados hoje).
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleOpenPushingGuide('free_trial')}
              className="text-[#635BFF] hover:underline font-bold text-[11px] cursor-pointer"
            >
              Como funciona o teste?
            </button>
            <button
              onClick={() => handleOpenSubscriptionModal()}
              className="bg-[#635BFF] hover:bg-[#5146f6] text-white px-3 py-1 rounded-lg font-bold text-[11px] shadow-xs transition-all cursor-pointer flex items-center space-x-1"
            >
              <CreditCard className="w-3 h-3" />
              <span>Cadastrar Cartão & Ativar</span>
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          alerts={alerts}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {/* Mobile hamburger button */}
          <div className="lg:hidden mb-4 flex items-center justify-between bg-white p-3 rounded-xl border border-[#E6EBF1]">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="flex items-center space-x-2 text-xs font-bold text-slate-800"
            >
              <Menu className="w-4 h-4 text-[#635BFF]" />
              <span>Abrir Menu de Navegação</span>
            </button>
            <span className="text-xs text-slate-400 font-mono">AD Sentinel</span>
          </div>

          {/* Dynamic Views Rendering */}
          {activeView === 'dashboard' && (
            <DashboardView
              tenants={tenants}
              selectedTenantId={selectedTenantId}
              alerts={alerts}
              auditLogs={auditLogs}
              setActiveView={setActiveView}
              onOpenAlertDetail={(alert) => {
                setSelectedAlertDetail(alert);
                setActiveView('alerts');
              }}
              onSimulateThreat={handleSimulateThreat}
            />
          )}

          {activeView === 'alerts' && (
            <AlertCenterView
              alerts={alerts}
              onUpdateAlertStatus={handleUpdateAlertStatus}
              onExecuteMitigation={handleExecuteMitigation}
              selectedAlertDetail={selectedAlertDetail}
              setSelectedAlertDetail={setSelectedAlertDetail}
            />
          )}

          {activeView === 'audit_logs' && (
            <AuditLogsView
              auditLogs={auditLogs}
            />
          )}

          {activeView === 'msp_tenants' && (
            <MspTenantsView
              tenants={tenants}
              onAddTenant={handleAddTenant}
              onSelectTenant={(id) => {
                setSelectedTenantId(id);
                setActiveView('dashboard');
              }}
              onSyncTenant={handleSyncNow}
            />
          )}

          {activeView === 'ai_insights' && (
            <AIInsightsView
              report={aiReport}
              tenants={tenants}
              onGenerateReport={handleGenerateReport}
              isGenerating={isGeneratingReport}
            />
          )}

          {activeView === 'onboarding' && (
            <OnboardingView
              rules={alertRules}
              onToggleRule={handleToggleRule}
              onUpdateRuleThreshold={handleUpdateRuleThreshold}
            />
          )}

          {activeView === 'billing' && (
            <BillingView
              plans={subscriptionPlans}
              currentPlanId={currentPlanId}
              onChangePlan={(newPlan) => {
                setCurrentPlanId(newPlan);
                showToast('Plano de assinatura atualizado com sucesso!');
              }}
              onOpenSubscriptionModal={handleOpenSubscriptionModal}
              subscriptionInfo={subscriptionInfo}
            />
          )}

          {activeView === 'team' && (
            <TeamView
              members={teamMembers}
              onInviteMember={handleInviteMember}
              onRemoveMember={handleRemoveMember}
            />
          )}

          {activeView === 'docs_tech' && (
            <DocsTechView />
          )}
        </main>
      </div>

      {/* Interactive Pushing & Azure AD Operations Guide Modal */}
      <InteractivePushingGuide
        isOpen={isPushingGuideOpen}
        onClose={() => setIsPushingGuideOpen(false)}
        initialTopic={pushingGuideTopic}
        onOpenSubscriptionModal={handleOpenSubscriptionModal}
      />

      {/* Subscription & Credit Card 14-Day Free Trial Checkout Modal */}
      <SubscriptionCheckoutModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
        plans={subscriptionPlans}
        currentPlanId={subscriptionTargetPlanId || currentPlanId}
        onSubscriptionSuccess={handleSubscriptionSuccess}
      />
    </div>
  );
}

export default App;
