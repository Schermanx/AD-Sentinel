export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type AlertStatus = 'OPEN' | 'INVESTIGATING' | 'RESOLVED';
export type LogStatus = 'SUCCESS' | 'FAILED' | 'BLOCKED';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type UserRole = 'MSP_ADMIN' | 'SOC_LEAD' | 'SECURITY_ANALYST' | 'IT_AUDITOR' | 'READ_ONLY';

export interface Tenant {
  id: string;
  name: string;
  domain: string;
  status: 'healthy' | 'warning' | 'critical';
  healthScore: number;
  usersCount: number;
  activeLicenses: number;
  unassignedLicenses: number;
  potentialSavingsYearlyBrl: number;
  mfaEnforcementPct: number;
  lastSync: string;
  primaryAdmin: string;
  region: string;
  azureTenantId: string;
  securityIncidents24h: number;
}

export interface SecurityAlert {
  id: string;
  tenantId: string;
  tenantName: string;
  title: string;
  severity: Severity;
  status: AlertStatus;
  category: 'IDENTITY' | 'PRIVILEGE' | 'ACCESS' | 'COMPLIANCE' | 'MALWARE';
  timestamp: string;
  description: string;
  affectedUser: string;
  sourceIp: string;
  location: string;
  ruleTriggered: string;
  mitigationSteps: string[];
  aiAnalysis?: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface AuditLog {
  id: string;
  tenantId: string;
  tenantName: string;
  timestamp: string;
  actor: string;
  actorRole: string;
  action: string;
  category: 'Sign-in' | 'Role Change' | 'User Management' | 'Policy Update' | 'Resource Access' | 'MFA Update';
  targetResource: string;
  ipAddress: string;
  location: string;
  userAgent: string;
  status: LogStatus;
  riskScore: RiskLevel;
  details: string;
}

export interface AIReport {
  id: string;
  tenantId: string;
  tenantName: string;
  generatedAt: string;
  period: string;
  overallScore: number;
  executiveSummary: string;
  complianceScores: {
    iso27001: number;
    lgpd: number;
    cisM365: number;
    soc2: number;
  };
  keyFindings: {
    type: 'critical' | 'warning' | 'positive';
    title: string;
    description: string;
    impact: string;
    recommendation: string;
  }[];
  costOptimization: {
    unassignedLicensesSavings: number;
    inactiveAccountsSavings: number;
    overprovisionedLicensesSavings: number;
    totalSavingsBrl: number;
    topRecommendations: string[];
  };
  remediationRoadmap: {
    priority: 'Immediate' | 'Short-term' | 'Medium-term';
    action: string;
    targetDate: string;
    effort: 'Low' | 'Medium' | 'High';
  }[];
}

export interface AlertRule {
  id: string;
  name: string;
  category: string;
  severity: Severity;
  isEnabled: boolean;
  threshold: number;
  timeWindowMin: number;
  description: string;
  notificationChannels: {
    email: boolean;
    teams: boolean;
    slack: boolean;
    webhook: boolean;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  isMfaActive: boolean;
  lastActive: string;
  status: 'ACTIVE' | 'INVITED' | 'SUSPENDED';
}

export interface PlanConfig {
  id: string;
  name: string;
  tier: 'starter' | 'pro' | 'enterprise';
  priceMonthlyBrl: number;
  priceYearlyBrl: number;
  maxTenants: number;
  maxUsers: number;
  features: string[];
  recommended?: boolean;
}

export type ActiveView = 
  | 'landing'
  | 'dashboard'
  | 'alerts'
  | 'audit_logs'
  | 'msp_tenants'
  | 'ai_insights'
  | 'onboarding'
  | 'billing'
  | 'team'
  | 'docs_tech'
  | 'settings';
