import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'pt' | 'en';

export interface Translations {
  // Navigation & General
  brandSub: string;
  accessWorkspace: string;
  features: string;
  compliance: string;
  finops: string;
  faq: string;
  presentationVideo: string;
  docsApi: string;
  trialDays: string;
  trialDaysLeft: string;
  trialBannerText: string;
  trialHowItWorks: string;
  registerCardActivate: string;
  registerCard: string;
  stepByStepGuide: string;
  graphSync: string;
  syncing: string;
  openAlerts: string;
  aiInsights: string;
  allTenantsConsolidated: string;
  
  // Sidebar Items
  navInstitutional: string;
  navDashboard: string;
  navAlertCenter: string;
  navAuditLogs: string;
  navMspTenants: string;
  navAiInsights: string;
  navAzureRules: string;
  navBilling: string;
  navTeam: string;
  navDocsTech: string;

  // Hero Section
  heroBadge: string;
  heroTitle1: string;
  heroTitle2: string;
  heroDesc: string;
  enterWorkspaceNow: string;
  viewTechnicalDocs: string;
  connGraph: string;
  dbSupabase: string;
  simThreats: string;
  openFullPanel: string;

  // Metrics labels
  metricHealth: string;
  metricActiveLicenses: string;
  metricSavingsYear: string;
  metricOpenIncidents: string;
  metricTenantsCount: string;
  metricIdleUnits: string;
  metricActionRequired: string;
  metricMonthDiff: string;
  
  // Pillars
  pillarsTitle: string;
  pillarsHeading: string;
  pillarsDesc: string;
  viewInPanel: string;

  // Showcase Video
  showcaseBadge: string;
  showcaseHeading: string;
  showcaseDesc: string;
  importStitchVideo: string;
  switchStitchVideo: string;
  externalMediaConnected: string;
  voiceoverAudioTrack: string;
  play: string;
  pause: string;
  restart: string;

  // Compliance
  complianceBadge: string;
  complianceHeading: string;
  complianceDesc: string;
  adherenceLevel: string;
  zeroTrustPlaybooks: string;
  realtimeMitigation: string;
  playbookTokenRevoke: string;
  playbookIpBlock: string;
  playbookMfaReset: string;
  testPlaybooksInPanel: string;

  // FAQ
  faqBadge: string;
  faqHeading: string;

  // Footer & CTA
  readyToControl: string;
  readyToControlDesc: string;
  footerRights: string;
  footerEdge: string;

  // Currency prefix
  currencyPrefix: string;
}

const translationsPt: Translations = {
  brandSub: 'ENTERPRISE MASTER',
  accessWorkspace: 'Acessar Área de Trabalho',
  features: 'Capacidades',
  compliance: 'Conformidade',
  finops: 'Economia M365',
  faq: 'Perguntas Frequentes',
  presentationVideo: 'Vídeo & Apresentação',
  docsApi: 'Documentação Técnica & API',
  trialDays: '14 Dias Grátis',
  trialDaysLeft: 'Restam {days} dias',
  trialBannerText: 'Período de Teste Gratuito de 14 Dias: Restam {days} dias. Garanta o monitoramento ininterrupto de seus clientes cadastrando seu cartão corporativo (R$ 0,00 cobrados hoje).',
  trialHowItWorks: 'Como funciona o teste?',
  registerCardActivate: 'Cadastrar Cartão & Ativar',
  registerCard: 'Cadastrar Cartão & Iniciar 14 Dias Grátis',
  stepByStepGuide: 'Guia Passo a Passo',
  graphSync: 'Graph Sync',
  syncing: 'Sincronizando...',
  openAlerts: 'Central de Alertas',
  aiInsights: 'IA Insights',
  allTenantsConsolidated: 'Todos os Locatários (Consolidado MSP)',

  navInstitutional: 'Página Institucional (Landing)',
  navDashboard: 'Visão Geral (Painel)',
  navAlertCenter: 'Central de Alertas',
  navAuditLogs: 'Logs de Auditoria',
  navMspTenants: 'Painel MSP Locatários',
  navAiInsights: 'IA Insights & Relatórios',
  navAzureRules: 'Conexão Azure & Regras',
  navBilling: 'Planos & Faturamento',
  navTeam: 'Equipe & Permissões',
  navDocsTech: 'Cartilha & Guia Técnico',

  heroBadge: 'Plataforma Unificada MSP • Microsoft Graph API & Entra ID',
  heroTitle1: 'Monitoramento Inteligente &',
  heroTitle2: 'Governança FinOps M365',
  heroDesc: 'Central de comando especializada para MSPs e gestores de TI: blindagem contra ataques de identidade, auditoria de Acesso Condicional e corte de custos com licenças ociosas.',
  enterWorkspaceNow: 'Acessar Área de Trabalho',
  viewTechnicalDocs: 'Documentação Técnica & API',
  connGraph: 'Conexão Microsoft Graph API v1.0',
  dbSupabase: 'Banco Supabase PostgreSQL (sa-east-1)',
  simThreats: 'Simulador de Ameaças Integrado',
  openFullPanel: 'Abrir Painel Completo',

  metricHealth: 'Índice de Saúde AD / M365',
  metricActiveLicenses: 'Contas & Licenças Ativas',
  metricSavingsYear: 'Economia em Licenças (Ano)',
  metricOpenIncidents: 'Incidentes Recentes de Segurança',
  metricTenantsCount: '5 Locatários MSP',
  metricIdleUnits: '360 unidades ociosas',
  metricActionRequired: 'Requer ação do analista SOC',
  metricMonthDiff: '▲ +4% vs mês ant.',

  pillarsTitle: 'Estrutura da Plataforma',
  pillarsHeading: 'Construído para Provedores de Serviços Gerenciados',
  pillarsDesc: 'Visibilidade em tempo real para múltiplos locatários sem alternar de sessão.',
  viewInPanel: 'Ver no Painel',

  showcaseBadge: 'Apresentação & Roteiro Interativo',
  showcaseHeading: 'Conheça o AD Sentinel em Ação',
  showcaseDesc: 'Apresentação estruturada em 6 cenas cobrindo detecção de ameaças, otimização de despesas e resposta automatizada a incidentes.',
  importStitchVideo: 'Importar Vídeo do Stitch',
  switchStitchVideo: 'Trocar Vídeo do Stitch',
  externalMediaConnected: 'Mídia Externa Conectada',
  voiceoverAudioTrack: 'Locução do Roteiro (Stitch Audio Track)',
  play: 'Reproduzir',
  pause: 'Pausar',
  restart: 'Reiniciar',

  complianceBadge: 'Conformidade & Frameworks',
  complianceHeading: 'Auditorias Contínuas para Auditorias Externas',
  complianceDesc: 'Scorecards automatizados e relatórios prontos para emissão executiva com base nos padrões regulatórios mais rigorosos do mercado.',
  adherenceLevel: 'Nível de Aderência',
  zeroTrustPlaybooks: 'Playbooks de Resposta Zero Trust',
  realtimeMitigation: 'Mitigação de incidentes em tempo real',
  playbookTokenRevoke: 'Revogação imediata de tokens OAuth e sessões ativas',
  playbookIpBlock: 'Bloqueio automático de endereços IP suspeitos no firewall',
  playbookMfaReset: 'Imposição de redefinição de credenciais via MFA FIDO2',
  testPlaybooksInPanel: 'Testar Playbooks no Painel',

  faqBadge: 'FAQ',
  faqHeading: 'Dúvidas Frequentes',

  readyToControl: 'Pronto para gerenciar seus locatários Microsoft 365?',
  readyToControlDesc: 'Acesse a área de trabalho do AD Sentinel Master para monitoramento de identidades e auditoria FinOps.',
  footerRights: '© 2026 AD Sentinel Master • Schermanx (contatoschermann@gmail.com)',
  footerEdge: 'Produção Netlify Edge (adsentinel.netlify.app) & Supabase PostgreSQL',

  currencyPrefix: 'R$'
};

const translationsEn: Translations = {
  brandSub: 'ENTERPRISE MASTER',
  accessWorkspace: 'Access Workspace',
  features: 'Capabilities',
  compliance: 'Compliance',
  finops: 'M365 FinOps',
  faq: 'Frequently Asked Questions',
  presentationVideo: 'Video & Presentation',
  docsApi: 'Technical Docs & API',
  trialDays: '14-Day Free Trial',
  trialDaysLeft: '{days} days remaining',
  trialBannerText: '14-Day Free Trial Period: {days} days remaining. Ensure uninterrupted monitoring for all client tenants by registering your corporate card ($0.00 charged today).',
  trialHowItWorks: 'How does the trial work?',
  registerCardActivate: 'Add Card & Activate',
  registerCard: 'Add Credit Card & Start 14-Day Free Trial',
  stepByStepGuide: 'Step-by-Step Guide',
  graphSync: 'Graph Sync',
  syncing: 'Syncing...',
  openAlerts: 'Alert Center',
  aiInsights: 'AI Insights',
  allTenantsConsolidated: 'All Tenants (Consolidated MSP)',

  navInstitutional: 'Home / Landing Page',
  navDashboard: 'Dashboard Overview',
  navAlertCenter: 'Security Alert Center',
  navAuditLogs: 'Audit Event Logs',
  navMspTenants: 'MSP Multi-Tenant Hub',
  navAiInsights: 'AI Insights & Reports',
  navAzureRules: 'Azure Connection & Rules',
  navBilling: 'Plans & Billing',
  navTeam: 'Team & RBAC Roles',
  navDocsTech: 'Technical Reference & Playbooks',

  heroBadge: 'Unified MSP Platform • Microsoft Graph API & Entra ID',
  heroTitle1: 'Intelligent Identity SOC &',
  heroTitle2: 'M365 FinOps Governance',
  heroDesc: 'Specialized command center for MSPs and IT security leaders: real-time identity threat defense, Conditional Access audits, and instant cost reduction for idle M365 licenses.',
  enterWorkspaceNow: 'Access Workspace',
  viewTechnicalDocs: 'Technical Docs & API',
  connGraph: 'Microsoft Graph API v1.0 Connection',
  dbSupabase: 'Supabase PostgreSQL Database (sa-east-1)',
  simThreats: 'Integrated Threat Simulator',
  openFullPanel: 'Open Full Dashboard',

  metricHealth: 'AD / M365 Health Score',
  metricActiveLicenses: 'Active Monitored Seats',
  metricSavingsYear: 'Annual License Savings',
  metricOpenIncidents: 'Recent Security Incidents',
  metricTenantsCount: '5 MSP Tenants',
  metricIdleUnits: '360 idle seats',
  metricActionRequired: 'Requires SOC analyst action',
  metricMonthDiff: '▲ +4% vs last mo.',

  pillarsTitle: 'Platform Architecture',
  pillarsHeading: 'Engineered for Managed Service Providers',
  pillarsDesc: 'Real-time multi-tenant visibility without tenant switching friction.',
  viewInPanel: 'View in Dashboard',

  showcaseBadge: 'Interactive Video Showcase',
  showcaseHeading: 'Experience AD Sentinel in Action',
  showcaseDesc: 'Structured 6-scene walkthrough covering identity threat detection, cost optimization, and automated incident response.',
  importStitchVideo: 'Import Stitch Video',
  switchStitchVideo: 'Change Stitch Video',
  externalMediaConnected: 'External Media Connected',
  voiceoverAudioTrack: 'Script Voiceover (Stitch Audio Track)',
  play: 'Play',
  pause: 'Pause',
  restart: 'Restart',

  complianceBadge: 'Compliance & Frameworks',
  complianceHeading: 'Continuous Auditing for External Compliance',
  complianceDesc: 'Automated scorecards and executive-ready reports mapped against the most demanding industry standards.',
  adherenceLevel: 'Adherence Level',
  zeroTrustPlaybooks: 'Zero Trust Response Playbooks',
  realtimeMitigation: 'Real-time automated mitigation',
  playbookTokenRevoke: 'Instant revocation of OAuth tokens and active sessions',
  playbookIpBlock: 'Automatic blocking of malicious IP addresses in firewall',
  playbookMfaReset: 'Mandatory password reset enforced with FIDO2 MFA',
  testPlaybooksInPanel: 'Test Playbooks in Dashboard',

  faqBadge: 'FAQ',
  faqHeading: 'Frequently Asked Questions',

  readyToControl: 'Ready to take control of your Microsoft 365 tenants?',
  readyToControlDesc: 'Enter the AD Sentinel Master workspace for proactive identity monitoring and FinOps audits.',
  footerRights: '© 2026 AD Sentinel Master • Schermanx (contatoschermann@gmail.com)',
  footerEdge: 'Production Netlify Edge (adsentinel.netlify.app) & Supabase PostgreSQL',

  currencyPrefix: '$'
};

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextProps>({
  language: 'pt',
  setLanguage: () => {},
  t: translationsPt
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('adsentinel_lang');
    return (saved === 'en' || saved === 'pt') ? saved : 'pt';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('adsentinel_lang', lang);
  };

  const t = language === 'en' ? translationsEn : translationsPt;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
