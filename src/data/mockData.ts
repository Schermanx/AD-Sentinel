import { Tenant, SecurityAlert, AuditLog, AIReport, AlertRule, TeamMember, PlanConfig } from '../types';

export const initialTenants: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'TechCorp Brasil S.A.',
    domain: 'techcorpbrasil.onmicrosoft.com',
    status: 'warning',
    healthScore: 84,
    usersCount: 1420,
    activeLicenses: 1350,
    unassignedLicenses: 110,
    potentialSavingsYearlyBrl: 48500,
    mfaEnforcementPct: 92,
    lastSync: 'Há 4 minutos',
    primaryAdmin: 'carlos.moraes@techcorp.com.br',
    region: 'Brazil South (São Paulo)',
    azureTenantId: '72f988bf-86f1-41af-91ab-2d7cd011db47',
    securityIncidents24h: 3,
  },
  {
    id: 'tenant-2',
    name: 'FinSec Soluções Financeiras',
    domain: 'finsec.onmicrosoft.com',
    status: 'critical',
    healthScore: 68,
    usersCount: 680,
    activeLicenses: 650,
    unassignedLicenses: 45,
    potentialSavingsYearlyBrl: 26400,
    mfaEnforcementPct: 76,
    lastSync: 'Há 12 minutos',
    primaryAdmin: 'mariana.silva@finsec.com.br',
    region: 'Brazil South (São Paulo)',
    azureTenantId: '98d3a12b-23c4-4b56-8a71-3e4f5a6b7c8d',
    securityIncidents24h: 8,
  },
  {
    id: 'tenant-3',
    name: 'Hospital Santa Vida',
    domain: 'santavida.onmicrosoft.com',
    status: 'healthy',
    healthScore: 96,
    usersCount: 2350,
    activeLicenses: 2300,
    unassignedLicenses: 80,
    potentialSavingsYearlyBrl: 37200,
    mfaEnforcementPct: 98,
    lastSync: 'Há 1 minuto',
    primaryAdmin: 'roberto.almeida@santavida.med.br',
    region: 'Brazil South (São Paulo)',
    azureTenantId: '44a712cc-19ea-4f90-88bc-192837465abc',
    securityIncidents24h: 0,
  },
  {
    id: 'tenant-4',
    name: 'AgroCloud Logística',
    domain: 'agrocloud.onmicrosoft.com',
    status: 'healthy',
    healthScore: 91,
    usersCount: 430,
    activeLicenses: 410,
    unassignedLicenses: 30,
    potentialSavingsYearlyBrl: 14800,
    mfaEnforcementPct: 94,
    lastSync: 'Há 7 minutos',
    primaryAdmin: 'juliana.costa@agrocloud.com.br',
    region: 'Brazil South (São Paulo)',
    azureTenantId: '55b823dd-32fb-4a81-99cd-283948576def',
    securityIncidents24h: 1,
  },
  {
    id: 'tenant-5',
    name: 'VarejoMax E-commerce',
    domain: 'varejomax.onmicrosoft.com',
    status: 'warning',
    healthScore: 79,
    usersCount: 890,
    activeLicenses: 820,
    unassignedLicenses: 95,
    potentialSavingsYearlyBrl: 39600,
    mfaEnforcementPct: 81,
    lastSync: 'Há 15 minutos',
    primaryAdmin: 'felipe.santos@varejomax.com.br',
    region: 'Brazil South (São Paulo)',
    azureTenantId: '66c934ee-43ac-4b92-aafe-394059687fea',
    securityIncidents24h: 4,
  }
];

export const initialAlerts: SecurityAlert[] = [
  {
    id: 'alt-101',
    tenantId: 'tenant-2',
    tenantName: 'FinSec Soluções Financeiras',
    title: 'Ataque de Força Bruta Detectado (Brute Force)',
    severity: 'CRITICAL',
    status: 'OPEN',
    category: 'IDENTITY',
    timestamp: 'Hoje às 13:42',
    description: 'Mais de 148 tentativas de login com falha consecutivas para a conta privilegiada admin.sec@finsec.com.br originadas de IPs distribuídos na Europa Oriental.',
    affectedUser: 'admin.sec@finsec.com.br (Global Admin)',
    sourceIp: '185.220.101.45 (Tor Exit Node / Romênia)',
    location: 'Bucareste, Romênia',
    ruleTriggered: 'Regra Sentinel #04 - Brute Force Threshold (>50 falhas / 5min)',
    mitigationSteps: [
      'Bloquear IP de origem nas políticas de Conditional Access',
      'Forçar expiração imediata de tokens ativos e redefinição de credencial',
      'Habilitar proteção de Identity Protection com bloqueio de alto risco'
    ],
    aiAnalysis: 'O padrão de dispersão temporal sugere ataque automatizado com dicionário de credenciais voltado a obter hash de sessão de administrador global.'
  },
  {
    id: 'alt-102',
    tenantId: 'tenant-1',
    tenantName: 'TechCorp Brasil S.A.',
    title: 'Bypass de Acesso Condicional Suspeito',
    severity: 'HIGH',
    status: 'INVESTIGATING',
    category: 'ACCESS',
    timestamp: 'Hoje às 12:15',
    description: 'Autenticação bem-sucedida em Exchange Online sem satisfazer requisito de dispositivo corporativo em conformidade (MDM Intune).',
    affectedUser: 'fernando.lima@techcorp.com.br',
    sourceIp: '177.18.230.12',
    location: 'Florianópolis, SC, Brasil',
    ruleTriggered: 'Regra Sentinel #09 - Unmanaged Device Legacy Protocol Access',
    mitigationSteps: [
      'Bloquear autenticação legada (IMAP/POP3/SMTP básico)',
      'Revogar sessão do usuário afetado',
      'Verificar se houve registro de novo app OAuth não aprovado'
    ],
    aiAnalysis: 'Uso de cliente legado Thunderbird bypassou regra moderna de conformidade de dispositivo Intune.'
  },
  {
    id: 'alt-103',
    tenantId: 'tenant-2',
    tenantName: 'FinSec Soluções Financeiras',
    title: 'Nova Atribuição de Administrador Global (Global Admin)',
    severity: 'CRITICAL',
    status: 'OPEN',
    category: 'PRIVILEGE',
    timestamp: 'Hoje às 11:05',
    description: 'A conta suporte.externo@finsec.com.br foi promovida a Global Administrator por uma sessão sem MFA fora do horário comercial.',
    affectedUser: 'suporte.externo@finsec.com.br',
    sourceIp: '189.40.112.88',
    location: 'São Paulo, SP, Brasil',
    ruleTriggered: 'Regra Sentinel #01 - Global Admin Role Assignment without PIM/MFA',
    mitigationSteps: [
      'Remover privilégio de Global Admin imediatamente',
      'Auditar logs de ações executadas nos últimos 60 minutos',
      'Requisitar aprovação do SOC Lead'
    ],
    aiAnalysis: 'Elevação de privilégio crítica realizada sem ticket de mudança associado e sem fluxo PIM (Privileged Identity Management).'
  },
  {
    id: 'alt-104',
    tenantId: 'tenant-5',
    tenantName: 'VarejoMax E-commerce',
    title: 'Reset de MFA Suspeito via Suporte Telefônico',
    severity: 'MEDIUM',
    status: 'OPEN',
    category: 'IDENTITY',
    timestamp: 'Ontem às 18:30',
    description: 'Método de autenticação MFA (MS Authenticator) foi removido e substituído por SMS para o usuário diretor.comercial@varejomax.com.br.',
    affectedUser: 'diretor.comercial@varejomax.com.br',
    sourceIp: '201.86.14.99',
    location: 'Belo Horizonte, MG, Brasil',
    ruleTriggered: 'Regra Sentinel #14 - MFA Downgrade / Method Reset',
    mitigationSteps: [
      'Entrar em contato via canal out-of-band com o executivo',
      'Restaurar método FIDO2 / Authenticator com Number Matching',
      'Conferir se houve SIM Swap'
    ],
    aiAnalysis: 'Possível tentativa de engenharia social voltada para interceptação de SMS OTP.'
  },
  {
    id: 'alt-105',
    tenantId: 'tenant-1',
    tenantName: 'TechCorp Brasil S.A.',
    title: 'Consentimento de Aplicativo OAuth com Altas Permissões (Mail.ReadWrite.All)',
    severity: 'HIGH',
    status: 'RESOLVED',
    category: 'COMPLIANCE',
    timestamp: 'Ontem às 14:10',
    description: 'App "CalendarSync Pro Plus" solicitou permissão delegada de leitura e envio de e-mails em nome de todos os usuários da organização.',
    affectedUser: 'patricia.gerente@techcorp.com.br',
    sourceIp: '191.240.21.15',
    location: 'Campinas, SP, Brasil',
    ruleTriggered: 'Regra Sentinel #07 - Illicit Consent Grant Detection',
    mitigationSteps: [
      'App banido pelo painel de Enterprise Applications',
      'Permissões revogadas no Entra ID',
      'Política de User Consent restringida para Verified Publishers'
    ],
    aiAnalysis: 'Resolvido pelo SOC em 15 minutos. Aplicativo revogado e política de consentimento restrita aplicada.',
    resolvedAt: 'Ontem às 14:25',
    resolvedBy: 'Lucas SOC Analyst'
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log-5001',
    tenantId: 'tenant-2',
    tenantName: 'FinSec Soluções Financeiras',
    timestamp: '13/08/2026 13:42:19',
    actor: 'admin.sec@finsec.com.br',
    actorRole: 'Global Administrator',
    action: 'UserLoginFailed',
    category: 'Sign-in',
    targetResource: 'Azure Portal (portal.azure.com)',
    ipAddress: '185.220.101.45',
    location: 'Bucareste, Romênia',
    userAgent: 'Python-requests/2.31.0 (Automated)',
    status: 'FAILED',
    riskScore: 'CRITICAL',
    details: 'Erro 50126: Senha inválida fornecida repetidamente em curto intervalo.'
  },
  {
    id: 'log-5002',
    tenantId: 'tenant-2',
    tenantName: 'FinSec Soluções Financeiras',
    timestamp: '13/08/2026 11:05:02',
    actor: 'lucas.admin@finsec.com.br',
    actorRole: 'Privileged Role Admin',
    action: 'AddMemberToRole',
    category: 'Role Change',
    targetResource: 'Role: Company Administrator (Global Admin)',
    ipAddress: '189.40.112.88',
    location: 'São Paulo, SP, Brasil',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/128.0',
    status: 'SUCCESS',
    riskScore: 'CRITICAL',
    details: 'Adicionado membro suporte.externo@finsec.com.br na role Global Administrator.'
  },
  {
    id: 'log-5003',
    tenantId: 'tenant-1',
    tenantName: 'TechCorp Brasil S.A.',
    timestamp: '13/08/2026 12:15:44',
    actor: 'fernando.lima@techcorp.com.br',
    actorRole: 'User',
    action: 'UserLoginSuccess',
    category: 'Sign-in',
    targetResource: 'Exchange Online Service',
    ipAddress: '177.18.230.12',
    location: 'Florianópolis, SC, Brasil',
    userAgent: 'Thunderbird/115.8.0 IMAP Client',
    status: 'SUCCESS',
    riskScore: 'HIGH',
    details: 'Autenticação sem verificação de dispositivo MDM Intune.'
  },
  {
    id: 'log-5004',
    tenantId: 'tenant-3',
    tenantName: 'Hospital Santa Vida',
    timestamp: '13/08/2026 10:30:11',
    actor: 'roberto.almeida@santavida.med.br',
    actorRole: 'Global Administrator',
    action: 'UpdateConditionalAccessPolicy',
    category: 'Policy Update',
    targetResource: 'Policy: CAP-RequireMFA-AllUsers-v2',
    ipAddress: '200.180.90.14',
    location: 'São Paulo, SP, Brasil',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_6)',
    status: 'SUCCESS',
    riskScore: 'LOW',
    details: 'Habilitada política de bloqueio para protocolos de legado IMAP/POP3.'
  },
  {
    id: 'log-5005',
    tenantId: 'tenant-5',
    tenantName: 'VarejoMax E-commerce',
    timestamp: '12/08/2026 18:30:25',
    actor: 'helpdesk@varejomax.com.br',
    actorRole: 'Helpdesk Administrator',
    action: 'ResetAuthenticationMethod',
    category: 'MFA Update',
    targetResource: 'User: diretor.comercial@varejomax.com.br',
    ipAddress: '201.86.14.99',
    location: 'Belo Horizonte, MG, Brasil',
    userAgent: 'Microsoft Graph PowerShell SDK',
    status: 'SUCCESS',
    riskScore: 'MEDIUM',
    details: 'Removido método Microsoft Authenticator Push e adicionado telefone celular.'
  },
  {
    id: 'log-5006',
    tenantId: 'tenant-4',
    tenantName: 'AgroCloud Logística',
    timestamp: '12/08/2026 16:45:10',
    actor: 'juliana.costa@agrocloud.com.br',
    actorRole: 'Billing Administrator',
    action: 'RemoveLicenseFromUser',
    category: 'User Management',
    targetResource: '12 Contas Inativas (Ex-funcionários)',
    ipAddress: '179.184.20.7',
    location: 'Ribeirão Preto, SP, Brasil',
    userAgent: 'Microsoft 365 Admin Center',
    status: 'SUCCESS',
    riskScore: 'LOW',
    details: 'Revogadas 12 licenças Microsoft 365 E3 gerando economia mensal de R$ 2.640.'
  }
];

export const initialAIReports: AIReport[] = [
  {
    id: 'rep-2026-08',
    tenantId: 'all',
    tenantName: 'Todos os Locatários (Consolidado MSP)',
    generatedAt: '13 de Agosto de 2026, 13:00',
    period: 'Últimos 30 dias (Julho - Agosto 2026)',
    overallScore: 86,
    executiveSummary: 'A infraestrutura agregada monitorada pelo AD Sentinel Master apresenta postura de segurança resiliente (Índice de Saúde 86/100). Foram identificadas 3 contas com risco iminente de sequestro em FinSec Soluções e uma oportunidade imediata de economia financeira recorrente de R$ 166.500/ano através do expurgo de 360 licenças M365 não atribuídas ou retidas em contas inativas.',
    complianceScores: {
      iso27001: 89,
      lgpd: 92,
      cisM365: 84,
      soc2: 88,
    },
    keyFindings: [
      {
        type: 'critical',
        title: '3 Contas Globais sem MFA Hardware (FIDO2)',
        description: 'Administradores globais no locatário FinSec utilizam SMS OTP como segundo fator, vulnerável a SIM Swap e ataques de AiTM (Adversary-in-the-Middle).',
        impact: 'Comprometimento total da raiz do locatário e acesso irrestrito a caixas postais executivas.',
        recommendation: 'Ativar política de Conditional Access exigindo autenticação resistente a phishing (FIDO2 ou Windows Hello).'
      },
      {
        type: 'warning',
        title: 'Protocolos de Autenticação Legada Ativos em 2 Locatários',
        description: 'Serviços IMAP e POP3 permitiram 38 bypasses de regras de acesso condicional nas últimas 2 semanas.',
        impact: 'Permite autenticação direta de bots sem tela de desafio MFA.',
        recommendation: 'Criar regra de bloqueio total de Legacy Authentication no nível do Tenant.'
      },
      {
        type: 'positive',
        title: 'Adesão de 98% no Hospital Santa Vida',
        description: 'Implementação de Number Matching reduziu falsos alertas de MFA fatigue a zero no último trimestre.',
        impact: 'Conformidade plena com LGPD dados sensíveis de saúde.',
        recommendation: 'Replicar a política nos demais locatários clientes do MSP.'
      }
    ],
    costOptimization: {
      unassignedLicensesSavings: 94200,
      inactiveAccountsSavings: 42800,
      overprovisionedLicensesSavings: 29500,
      totalSavingsBrl: 166500,
      topRecommendations: [
        'Cancelar ou rebaixar 110 licenças Microsoft 365 E5 ociosas na TechCorp Brasil (Economia estimada: R$ 48.500/ano)',
        'Desvincular licenças de 38 contas bloqueadas/demitidas há mais de 60 dias (Economia estimada: R$ 26.400/ano)',
        'Migrar usuários de perfil básico de E3 para Business Standard (Economia: R$ 32.000/ano)'
      ]
    },
    remediationRoadmap: [
      {
        priority: 'Immediate',
        action: 'Aplicar Phishing-Resistant MFA para todos os Global Admins',
        targetDate: '15/08/2026',
        effort: 'Low'
      },
      {
        priority: 'Immediate',
        action: 'Bloquear Legacy Protocols no Entra ID Conditional Access',
        targetDate: '18/08/2026',
        effort: 'Low'
      },
      {
        priority: 'Short-term',
        action: 'Executar desatribuição automatizada de licenças em ex-funcionários',
        targetDate: '22/08/2026',
        effort: 'Medium'
      },
      {
        priority: 'Medium-term',
        action: 'Integrar Webhooks do SOC com Microsoft Teams e ServiceNow',
        targetDate: '30/08/2026',
        effort: 'High'
      }
    ]
  }
];

export const initialAlertRules: AlertRule[] = [
  {
    id: 'rule-1',
    name: 'Brute Force & Password Spraying',
    category: 'Identidade & Acesso',
    severity: 'CRITICAL',
    isEnabled: true,
    threshold: 30,
    timeWindowMin: 5,
    description: 'Dispara alerta quando mais de 30 falhas de autenticação ocorrem na mesma conta ou em múltiplas contas pelo mesmo IP em 5 minutos.',
    notificationChannels: { email: true, teams: true, slack: true, webhook: true }
  },
  {
    id: 'rule-2',
    name: 'Nova Atribuição de Global Admin / PIM Escalation',
    category: 'Privilégio & Governança',
    severity: 'CRITICAL',
    isEnabled: true,
    threshold: 1,
    timeWindowMin: 1,
    description: 'Alerta instantâneo quando uma conta recebe função administrativa máxima (Global Admin, Exchange Admin, Intune Admin).',
    notificationChannels: { email: true, teams: true, slack: true, webhook: true }
  },
  {
    id: 'rule-3',
    name: 'Bypass de Acesso Condicional (Legacy Auth)',
    category: 'Acesso & Rede',
    severity: 'HIGH',
    isEnabled: true,
    threshold: 1,
    timeWindowMin: 1,
    description: 'Detecta autenticações bem-sucedidas através de protocolos não suportados por MFA moderno.',
    notificationChannels: { email: true, teams: true, slack: false, webhook: true }
  },
  {
    id: 'rule-4',
    name: 'Consentimento Ilícito de App OAuth (Consent Grant)',
    category: 'Conformidade & Aplicações',
    severity: 'HIGH',
    isEnabled: true,
    threshold: 1,
    timeWindowMin: 5,
    description: 'Dispara quando usuários ou admins concedem permissões amplas (Mail.ReadWrite, Files.ReadWrite.All) a terceiros.',
    notificationChannels: { email: true, teams: true, slack: true, webhook: false }
  },
  {
    id: 'rule-5',
    name: 'Reset de Método MFA / Possível SIM Swap',
    category: 'Identidade & Acesso',
    severity: 'MEDIUM',
    isEnabled: true,
    threshold: 2,
    timeWindowMin: 15,
    description: 'Monitora exclusões de Microsoft Authenticator e substituições por número de SMS.',
    notificationChannels: { email: true, teams: false, slack: false, webhook: false }
  },
  {
    id: 'rule-6',
    name: 'Login Impossível (Impossible Travel)',
    category: 'Identidade & Acesso',
    severity: 'HIGH',
    isEnabled: true,
    threshold: 1,
    timeWindowMin: 30,
    description: 'Detecta logins consecutivos em localizações geograficamente incompatíveis no intervalo de tempo decorrido.',
    notificationChannels: { email: true, teams: true, slack: true, webhook: true }
  }
];

export const initialTeamMembers: TeamMember[] = [
  {
    id: 'usr-1',
    name: 'Schermanx (Proprietário)',
    email: 'contatoscherman@gmail.com',
    role: 'MSP_ADMIN',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    isMfaActive: true,
    lastActive: 'Online agora',
    status: 'ACTIVE'
  },
  {
    id: 'usr-2',
    name: 'Renan Cavalcanti',
    email: 'renan.soc@sentinelmaster.com.br',
    role: 'SOC_LEAD',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    isMfaActive: true,
    lastActive: 'Há 5 minutos',
    status: 'ACTIVE'
  },
  {
    id: 'usr-3',
    name: 'Beatriz Vasconcelos',
    email: 'beatriz.analyst@sentinelmaster.com.br',
    role: 'SECURITY_ANALYST',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    isMfaActive: true,
    lastActive: 'Há 22 minutos',
    status: 'ACTIVE'
  },
  {
    id: 'usr-4',
    name: 'Eduardo Martins',
    email: 'eduardo.auditor@sentinelmaster.com.br',
    role: 'IT_AUDITOR',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    isMfaActive: true,
    lastActive: 'Ontem às 17:40',
    status: 'ACTIVE'
  },
  {
    id: 'usr-5',
    name: 'Juliana Pires (Convidada)',
    email: 'juliana.suporte@parceiro.com.br',
    role: 'READ_ONLY',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    isMfaActive: false,
    lastActive: 'Convite pendente',
    status: 'INVITED'
  }
];

export const subscriptionPlans: PlanConfig[] = [
  {
    id: 'plan-starter',
    name: 'MSP Starter',
    tier: 'starter',
    priceMonthlyBrl: 490,
    priceYearlyBrl: 4900,
    maxTenants: 3,
    maxUsers: 500,
    features: [
      'Até 3 Locatários M365 / Azure AD',
      'Monitoramento de Alertas 24/7',
      'Retenção de Logs por 30 dias',
      'Notificações via E-mail e Teams',
      'Motor Básico de Otimização de Licenças'
    ]
  },
  {
    id: 'plan-pro',
    name: 'Professional MSP Pro',
    tier: 'pro',
    priceMonthlyBrl: 1190,
    priceYearlyBrl: 11900,
    maxTenants: 15,
    maxUsers: 5000,
    recommended: true,
    features: [
      'Até 15 Locatários M365 / Azure AD',
      'IA Gemini Security Insights & Auditoria Automática',
      'Retenção de Logs por 1 ano (LGPD / ISO 27001)',
      'Webhooks + Microsoft Teams & Slack Bot',
      'Automação de Resposta a Incidentes (1-Click Remediation)',
      'Relatórios Executivos com Marca Própria (White-label)'
    ]
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise Shield MSP',
    tier: 'enterprise',
    priceMonthlyBrl: 2890,
    priceYearlyBrl: 28900,
    maxTenants: 100,
    maxUsers: 50000,
    features: [
      'Locatários M365 Ilimitados',
      'Suporte a múltiplos Tenants Governamentais / GCC High',
      'Retenção de Logs por 5 anos (Cold Storage)',
      'Engenheiro de Segurança Dedicado (SLA 15min)',
      'Acesso completo à API REST & Webhooks Customizados',
      'Treinamento e Onboarding Assistido para Equipes'
    ]
  }
];
