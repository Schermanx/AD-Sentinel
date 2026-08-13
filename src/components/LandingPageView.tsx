import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  DollarSign, 
  Building2, 
  Activity, 
  CheckCircle2, 
  FileText, 
  Globe, 
  Cpu, 
  Zap,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Layers,
  BarChart3,
  Server,
  Key,
  Database,
  Terminal,
  Shield,
  Clock
} from 'lucide-react';
import { ActiveView } from '../types';
import { InteractiveVideoShowcase } from './InteractiveVideoShowcase';

interface LandingPageViewProps {
  onEnterWorkspace: () => void;
  onNavigateToView: (view: ActiveView) => void;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({
  onEnterWorkspace,
  onNavigateToView
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const keyPillars = [
    {
      title: 'SOC & Telemetria de Identidades',
      desc: 'Detecção e resposta automatizada a ataques de força bruta, anomalias de login e bypass de Acesso Condicional via Microsoft Graph API v1.0.',
      icon: Activity,
      tag: 'Entra ID SOC'
    },
    {
      title: 'FinOps de Licenças Microsoft 365',
      desc: 'Auditoria contínua de planos E3/E5 não atribuídos e contas inativas, gerando economia média de R$ 166.500/ano por locatário gerenciado.',
      icon: DollarSign,
      tag: 'Otimização de Custos'
    },
    {
      title: 'Arquitetura Multi-Tenant para MSPs',
      desc: 'Gestão unificada de múltiplos locatários com isolamento estrito de permissões, pontuações de saúde e relatórios consolidados.',
      icon: Building2,
      tag: 'Gestão Centralizada'
    }
  ];

  const complianceStandards = [
    { name: 'CIS Microsoft 365 Benchmark', score: '87%', status: 'Nível 1 & 2 Auditados' },
    { name: 'LGPD (Lei 13.709/2018)', score: '94%', status: 'Proteção de Identidade e Logs' },
    { name: 'ISO/IEC 27001:2022', score: '91%', status: 'Controle de Acesso A.9' },
    { name: 'SOC 2 Type II Compliance', score: '90%', status: 'Trilhas de Auditoria Imutáveis' }
  ];

  const faqs = [
    {
      q: 'Como o AD Sentinel se conecta aos locatários Microsoft 365 dos clientes?',
      a: 'A conexão é estabelecida utilizando registros de aplicativo delegados (Azure App Registrations) com escopos estritos de privilégio mínimo via Microsoft Graph API. Nenhuma senha de usuário ou credencial permanente é armazenada em texto plano.'
    },
    {
      q: 'Qual é o diferencial em relação ao portal nativo do Microsoft Entra ID?',
      a: 'O portal nativo exige alternar entre múltiplos portais para cada cliente. O AD Sentinel unifica a visualização multi-tenant, correlaciona incidentes com FinOps de licenças e automatiza playbooks de resposta a incidentes em um clique.'
    },
    {
      q: 'Como funciona o cálculo de economia em licenças?',
      a: 'O módulo FinOps analisa a data do último logon interativo e não-interativo de cada conta e correlaciona com o SKU da licença (como M365 E5 ou E3). Contas desativadas ou sem logon há mais de 60 dias com licenças pagas são destacadas para desatribuição imediata.'
    },
    {
      q: 'Onde o AD Sentinel está hospedado e como os dados são protegidos?',
      a: 'A aplicação web é executada na infraestrutura Netlify Edge, integrada ao banco de dados PostgreSQL no Supabase (região sa-east-1, São Paulo), com políticas estritas de Row Level Security (RLS) e criptografia TLS 1.3.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#000F22] text-slate-100 font-sans selection:bg-[#635BFF] selection:text-white">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-[#000F22]/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#635BFF] flex items-center justify-center text-white shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="font-extrabold text-white text-lg tracking-tight">AD Sentinel</span>
              <span className="text-[10px] text-[#635BFF] font-mono tracking-widest uppercase block font-bold">Enterprise Master</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm text-slate-300 font-medium">
            <a href="#showcase" className="hover:text-white transition-colors">Vídeo & Apresentação</a>
            <a href="#pilares" className="hover:text-white transition-colors">Capacidades</a>
            <a href="#conformidade" className="hover:text-white transition-colors">Conformidade</a>
            <a href="#faq" className="hover:text-white transition-colors">Perguntas Frequentes</a>
          </nav>

          <div className="flex items-center space-x-3">
            <button
              onClick={onEnterWorkspace}
              className="px-5 py-2.5 bg-[#635BFF] hover:bg-[#5146f6] text-white text-sm font-bold rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>Acessar Área de Trabalho</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#0A192F] border border-slate-700 text-slate-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Plataforma Unificada MSP • Microsoft Graph API & Entra ID</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Monitoramento Inteligente & Governança FinOps M365
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Central de comando especializada para MSPs e gestores de TI: blindagem contra ataques de identidade, auditoria de Acesso Condicional e corte de custos com licenças ociosas.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onEnterWorkspace}
                className="w-full sm:w-auto px-8 py-4 bg-[#635BFF] hover:bg-[#5146f6] text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center space-x-3 cursor-pointer text-base"
              >
                <span>Acessar Área de Trabalho</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigateToView('docs_tech')}
                className="w-full sm:w-auto px-6 py-4 bg-[#0A192F] hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer text-base"
              >
                <FileText className="w-5 h-5 text-slate-400" />
                <span>Documentação Técnica & API</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Video & Interactive Showcase Section (From Stitch Project) */}
      <section id="showcase" className="py-16 bg-[#00132B] border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#635BFF] font-bold">
                Apresentação & Roteiro Interativo
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Conheça o AD Sentinel em Ação
              </h2>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Apresentação estruturada em 6 cenas cobrindo detecção de ameaças, otimização de despesas e resposta automatizada a incidentes.
            </p>
          </div>

          {/* Interactive Video Showcase Component */}
          <InteractiveVideoShowcase onEnterWorkspace={onEnterWorkspace} />
        </div>
      </section>

      {/* 3 Pillars Section */}
      <section id="pilares" className="py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#635BFF] font-bold">
              Estrutura da Plataforma
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Construído para Provedores de Serviços Gerenciados</h2>
            <p className="text-sm text-slate-400 mt-2">Visibilidade em tempo real para múltiplos locatários sem alternar de sessão.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {keyPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="bg-[#0A192F] p-8 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#000F22] border border-slate-700 text-[#635BFF] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono text-[#635BFF] font-bold uppercase tracking-wider block">
                      {pillar.tag}
                    </span>
                    <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{pillar.desc}</p>
                  </div>

                  <button
                    onClick={onEnterWorkspace}
                    className="text-xs font-bold text-slate-300 hover:text-white flex items-center space-x-1.5 transition-colors pt-4 border-t border-slate-800"
                  >
                    <span>Ver no Painel</span>
                    <ChevronRight className="w-4 h-4 text-[#635BFF]" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compliance & Standards */}
      <section id="conformidade" className="py-20 border-b border-slate-800 bg-[#00132B]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
                Conformidade & Frameworks
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Auditorias Contínuas para Auditorias Externas
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Scorecards automatizados e relatórios prontos para emissão executiva com base nos padrões regulatórios mais rigorosos do mercado.
              </p>

              <div className="space-y-3 pt-2">
                {complianceStandards.map((std, i) => (
                  <div key={i} className="bg-[#0A192F] p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-white">{std.name}</div>
                      <div className="text-xs text-slate-400">{std.status}</div>
                    </div>
                    <span className="text-base font-mono font-bold text-emerald-400 bg-[#000F22] px-3 py-1 rounded-lg border border-slate-700">
                      {std.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0A192F] p-8 rounded-2xl border border-slate-700 space-y-5">
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-[#000F22] border border-slate-700 flex items-center justify-center text-[#635BFF]">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Playbooks de Resposta Zero Trust</h4>
                  <p className="text-xs text-slate-400">Mitigação de incidentes em tempo real</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="p-3 bg-[#000F22] rounded-xl border border-slate-800 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Revogação imediata de tokens OAuth e sessões ativas</span>
                </div>
                <div className="p-3 bg-[#000F22] rounded-xl border border-slate-800 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Bloqueio automático de endereços IP suspeitos no firewall</span>
                </div>
                <div className="p-3 bg-[#000F22] rounded-xl border border-slate-800 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Imposição de redefinição de credenciais via MFA FIDO2</span>
                </div>
              </div>

              <button
                onClick={onEnterWorkspace}
                className="w-full py-3 bg-[#635BFF] hover:bg-[#5146f6] text-white rounded-xl text-xs font-bold transition-all text-center cursor-pointer"
              >
                Testar Playbooks no Painel
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#635BFF] font-bold">FAQ</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Dúvidas Frequentes</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className="bg-[#0A192F] rounded-xl border border-slate-800 overflow-hidden cursor-pointer"
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              >
                <div className="p-5 flex items-center justify-between">
                  <span className="text-sm font-bold text-white">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${activeFaq === i ? 'rotate-180 text-[#635BFF]' : ''}`} />
                </div>
                {activeFaq === i && (
                  <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-14 bg-[#000B1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Pronto para gerenciar seus locatários Microsoft 365?
          </h2>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            Acesse a área de trabalho do AD Sentinel Master para monitoramento de identidades e auditoria FinOps.
          </p>
          <div>
            <button
              onClick={onEnterWorkspace}
              className="px-8 py-3.5 bg-[#635BFF] hover:bg-[#5146f6] text-white font-bold rounded-xl shadow-lg transition-all inline-flex items-center space-x-2 text-sm cursor-pointer"
            >
              <span>Acessar Área de Trabalho</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
            <p>© 2026 AD Sentinel Master • Schermanx (contatoschermann@gmail.com)</p>
            <p>Produção Netlify Edge (adsentinel.netlify.app) & Supabase PostgreSQL</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
