import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ShieldAlert, 
  ShieldCheck, 
  DollarSign, 
  Sparkles, 
  Lock, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Upload,
  Link as LinkIcon,
  Layers,
  Flame
} from 'lucide-react';
import { CyberSecurityCoreCanvas } from './CyberSecurityCoreCanvas';
import { useLanguage } from '../context/LanguageContext';

interface Scene {
  id: number;
  timeRange: string;
  duration: number; // in seconds
  titlePt: string;
  titleEn: string;
  voiceoverPt: string;
  voiceoverEn: string;
  type: 'alert' | 'solution' | 'finops' | 'response' | 'ai' | 'cta';
}

const SCENES: Scene[] = [
  {
    id: 1,
    timeRange: '0:00 - 0:05',
    duration: 5,
    titlePt: 'Cena 1: O Desafio',
    titleEn: 'Scene 1: The Challenge',
    voiceoverPt: 'Gerenciar múltiplas identidades no Active Directory e proteger o Microsoft 365 é um desafio constante para qualquer MSP.',
    voiceoverEn: 'Managing multiple identities across Active Directory and securing Microsoft 365 is a constant challenge for modern MSPs.',
    type: 'alert'
  },
  {
    id: 2,
    timeRange: '0:05 - 0:12',
    duration: 7,
    titlePt: 'Cena 2: A Solução - AD Sentinel',
    titleEn: 'Scene 2: The Solution - AD Sentinel',
    voiceoverPt: 'Apresentamos o AD Sentinel. A central de comando definitiva para monitoramento de identidades e políticas de acesso em tempo real.',
    voiceoverEn: 'Introducing AD Sentinel. The definitive command center for real-time identity monitoring and access security enforcement.',
    type: 'solution'
  },
  {
    id: 3,
    timeRange: '0:12 - 0:18',
    duration: 6,
    titlePt: 'Cena 3: FinOps & Economia M365',
    titleEn: 'Scene 3: FinOps & M365 Savings',
    voiceoverPt: 'Identifique licenças E3 e E5 ociosas em segundos e reduza custos operacionais em até 30% em todos os seus locatários.',
    voiceoverEn: 'Identify unused E3 and E5 licenses in seconds and slash operational licensing costs by up to 30% across all tenants.',
    type: 'finops'
  },
  {
    id: 4,
    timeRange: '0:18 - 0:24',
    duration: 6,
    titlePt: 'Cena 4: Resposta a Incidentes Zero Trust',
    titleEn: 'Scene 4: Zero Trust Incident Response',
    voiceoverPt: 'Bloqueie ataques de força bruta, revogue tokens comprometidos e aplique Acesso Condicional com um único clique.',
    voiceoverEn: 'Block brute-force attacks, revoke compromised OAuth tokens, and enforce Conditional Access with a single click.',
    type: 'response'
  },
  {
    id: 5,
    timeRange: '0:24 - 0:30',
    duration: 6,
    titlePt: 'Cena 5: Auditoria com Inteligência Artificial',
    titleEn: 'Scene 5: AI-Powered Auditing',
    voiceoverPt: 'Gere relatórios executivos com mapeamento automático de conformidade CIS M365, ISO 27001 e LGPD orientados por IA.',
    voiceoverEn: 'Generate executive audit reports with automated AI mapping for CIS M365, ISO 27001, and GDPR/LGPD compliance.',
    type: 'ai'
  },
  {
    id: 6,
    timeRange: '0:30 - 0:35',
    duration: 5,
    titlePt: 'Cena 6: Chamada para Ação',
    titleEn: 'Scene 6: Call to Action',
    voiceoverPt: 'Proteja seu ambiente hoje. Não espere o incidente acontecer. Assuma o controle total.',
    voiceoverEn: 'Secure your environment today. Don’t wait for an incident. Take full operational control now.',
    type: 'cta'
  }
];

export const InteractiveVideoShowcase: React.FC<{ onEnterWorkspace: () => void }> = ({ onEnterWorkspace }) => {
  const { language } = useLanguage();
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [isEditingVideoUrl, setIsEditingVideoUrl] = useState(false);
  const [tempUrl, setTempUrl] = useState('');

  const currentScene = SCENES[currentSceneIndex];

  // Auto-play timer for interactive showcase
  useEffect(() => {
    if (!isPlaying || customVideoUrl) return;

    const intervalTime = 100;
    const step = (100 / (currentScene.duration * 10));

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentSceneIndex < SCENES.length - 1) {
            setCurrentSceneIndex((idx) => idx + 1);
            return 0;
          } else {
            setCurrentSceneIndex(0);
            return 0;
          }
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPlaying, currentSceneIndex, currentScene.duration, customVideoUrl]);

  const handleSelectScene = (index: number) => {
    setCurrentSceneIndex(index);
    setProgress(0);
  };

  const handleReset = () => {
    setCurrentSceneIndex(0);
    setProgress(0);
    setIsPlaying(true);
  };

  const sceneTitle = language === 'pt' ? currentScene.titlePt : currentScene.titleEn;
  const sceneVoiceover = language === 'pt' ? currentScene.voiceoverPt : currentScene.voiceoverEn;

  return (
    <div className="bg-[#051329] rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden">
      {/* Video Player Header */}
      <div className="p-4 sm:p-5 border-b border-slate-800 bg-[#000F22]/90 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">
              {customVideoUrl 
                ? (language === 'pt' ? 'Vídeo Apresentativo (Stitch Import)' : 'Showcase Video (Stitch Import)')
                : (language === 'pt' ? 'Showcase Interativo: Roteiro AD Sentinel MSP' : 'Interactive Showcase: AD Sentinel MSP Walkthrough')}
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              {customVideoUrl ? (language === 'pt' ? 'Mídia Externa Conectada' : 'External Media Connected') : `${sceneTitle} • ${currentScene.timeRange}`}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsEditingVideoUrl(!isEditingVideoUrl)}
            className="px-3 py-1.5 bg-slate-800/90 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer border border-slate-700"
          >
            <LinkIcon className="w-3.5 h-3.5 text-[#635BFF]" />
            <span>{customVideoUrl ? (language === 'pt' ? 'Trocar Vídeo do Stitch' : 'Change Stitch Video') : (language === 'pt' ? 'Importar Vídeo do Stitch' : 'Import Stitch Video')}</span>
          </button>
        </div>
      </div>

      {/* URL Input Bar if user wants to paste direct MP4 or Stitch link */}
      {isEditingVideoUrl && (
        <div className="p-4 bg-[#0A1E38] border-b border-slate-800 flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            placeholder={language === 'pt' ? 'Cole o link do vídeo exportado (ex: https://.../video.mp4 ou YouTube)' : 'Paste export video link (e.g., https://.../video.mp4 or YouTube)'}
            value={tempUrl}
            onChange={(e) => setTempUrl(e.target.value)}
            className="flex-1 w-full bg-[#000F22] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#635BFF]"
          />
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              onClick={() => {
                if (tempUrl.trim()) {
                  setCustomVideoUrl(tempUrl.trim());
                  setIsEditingVideoUrl(false);
                }
              }}
              className="px-4 py-2 bg-[#635BFF] hover:bg-[#5146f6] text-white rounded-xl text-xs font-bold transition-all cursor-pointer w-full sm:w-auto"
            >
              {language === 'pt' ? 'Aplicar Vídeo' : 'Apply Video'}
            </button>
            {customVideoUrl && (
              <button
                onClick={() => {
                  setCustomVideoUrl(null);
                  setTempUrl('');
                  setIsEditingVideoUrl(false);
                }}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium cursor-pointer"
              >
                {language === 'pt' ? 'Voltar ao Showcase Interativo' : 'Back to Interactive Showcase'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Showcase Stage */}
      <div className="relative min-h-[420px] sm:min-h-[480px] bg-[#000F22] flex flex-col justify-between overflow-hidden">
        {customVideoUrl ? (
          <div className="w-full h-full min-h-[440px] flex items-center justify-center bg-black">
            {customVideoUrl.includes('youtube.com') || customVideoUrl.includes('youtu.be') ? (
              <iframe
                src={customVideoUrl.replace('watch?v=', 'embed/')}
                title="Stitch Video Showcase"
                className="w-full h-full min-h-[440px] border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={customVideoUrl}
                controls
                autoPlay
                className="w-full h-full max-h-[480px] object-contain"
              />
            )}
          </div>
        ) : (
          <>
            {/* Background Interactive 3D Security Core Canvas */}
            <div className="absolute inset-0 opacity-40 pointer-events-none">
              <CyberSecurityCoreCanvas isAlertMode={currentScene.type === 'alert'} />
            </div>

            {/* Scene Content Overlay */}
            <div className="relative z-10 p-6 sm:p-10 flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full text-center">
              {currentScene.type === 'alert' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 flex items-center justify-center mx-auto shadow-lg shadow-rose-500/20">
                    <ShieldAlert className="w-8 h-8 animate-pulse" />
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {language === 'pt' ? 'Sua infraestrutura Microsoft 365 está realmente segura?' : 'Is your Microsoft 365 infrastructure genuinely secure?'}
                  </h4>
                  <div className="p-4 bg-rose-950/40 rounded-2xl border border-rose-800/60 max-w-xl mx-auto text-left text-xs font-mono text-rose-200 space-y-1">
                    <div className="flex items-center space-x-2 font-bold text-rose-400">
                      <Flame className="w-4 h-4" />
                      <span>{language === 'pt' ? 'Alerta Crítico: 148 Tentativas de Força Bruta Detectadas' : 'Critical Alert: 148 Brute Force Attempts Detected'}</span>
                    </div>
                    <p className="text-slate-300">{language === 'pt' ? 'Alvo: admin.sec@finsec.onmicrosoft.com (Global Admin)' : 'Target: admin.sec@finsec.onmicrosoft.com (Global Admin)'}</p>
                  </div>
                </div>
              )}

              {currentScene.type === 'solution' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-[#635BFF]/20 border border-[#635BFF]/50 text-[#635BFF] flex items-center justify-center mx-auto shadow-xl shadow-[#635BFF]/30">
                    <ShieldCheck className="w-8 h-8 text-[#635BFF]" />
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    AD Sentinel: {language === 'pt' ? 'A Central de Comando Definitiva' : 'The Definitive Command Center'}
                  </h4>
                  <p className="text-sm text-slate-300 max-w-lg mx-auto">
                    {language === 'pt' 
                      ? 'Visibilidade unificada multi-tenant, integração nativa via Microsoft Graph API v1.0 e telemetria contínua de identidades.'
                      : 'Unified multi-tenant visibility, native Microsoft Graph API v1.0 integration, and continuous identity telemetry.'}
                  </p>
                </div>
              )}

              {currentScene.type === 'finops' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                    <DollarSign className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {language === 'pt' ? 'FinOps & Otimizador de Licenças M365' : 'FinOps & M365 License Optimizer'}
                  </h4>
                  <div className="p-4 bg-emerald-950/40 rounded-2xl border border-emerald-800/60 max-w-md mx-auto text-center space-y-1">
                    <span className="text-xs text-slate-400 font-medium">
                      {language === 'pt' ? 'Economia Detectada em Tempo Real:' : 'Real-Time Detected Savings:'}
                    </span>
                    <div className="text-3xl font-extrabold text-emerald-400">
                      {language === 'pt' ? 'R$ 166.500 / ano' : '$34,500 / year'}
                    </div>
                    <span className="text-[11px] text-slate-300">
                      {language === 'pt' ? '360 licenças ociosas identificadas para desatribuição imediata' : '360 unused licenses identified for immediate deallocation'}
                    </span>
                  </div>
                </div>
              )}

              {currentScene.type === 'response' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {language === 'pt' ? 'Resposta a Incidentes Zero Trust em 1 Clique' : '1-Click Zero Trust Incident Response'}
                  </h4>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs">
                    <span className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200">
                      ✓ {language === 'pt' ? 'Revogação de Tokens OAuth' : 'OAuth Token Revocation'}
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200">
                      ✓ {language === 'pt' ? 'Bloqueio de IP Malicioso' : 'Malicious IP Blocking'}
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200">
                      ✓ {language === 'pt' ? 'Forçar Reset com MFA FIDO2' : 'Force Reset with FIDO2 MFA'}
                    </span>
                  </div>
                </div>
              )}

              {currentScene.type === 'ai' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center mx-auto">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {language === 'pt' ? 'Auditorias & Relatórios com Inteligência Artificial' : 'AI-Powered Audits & Compliance Reports'}
                  </h4>
                  <p className="text-xs text-slate-300 max-w-lg mx-auto">
                    {language === 'pt'
                      ? 'Análise heurística instantânea de postura de segurança, mapeamento de conformidade com ISO 27001, LGPD e CIS Benchmark Microsoft 365.'
                      : 'Instant heuristic security posture analysis, automated mapping to ISO 27001, GDPR, and CIS Benchmark for Microsoft 365.'}
                  </p>
                </div>
              )}

              {currentScene.type === 'cta' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    {language === 'pt' ? 'Proteja seu ambiente hoje.' : 'Protect your enterprise today.'}
                  </h4>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    {language === 'pt' ? 'Não espere o incidente acontecer. Assuma o controle total de todos os seus locatários agora.' : 'Do not wait for security breaches to occur. Take full operational control now.'}
                  </p>
                  <div>
                    <button
                      onClick={onEnterWorkspace}
                      className="px-8 py-3.5 bg-linear-to-r from-[#635BFF] to-[#4A3EE6] hover:from-[#5146f6] hover:to-[#3e32df] text-white font-bold rounded-xl shadow-xl shadow-[#635BFF]/30 transition-all inline-flex items-center space-x-2 text-sm cursor-pointer"
                    >
                      <span>{language === 'pt' ? 'Acessar Área de Trabalho Agora' : 'Access Workspace Now'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Voiceover Caption Banner */}
            <div className="relative z-10 p-4 sm:p-5 bg-[#000B1A]/95 border-t border-slate-800 text-center">
              <div className="flex items-center justify-center space-x-2 text-[11px] text-[#635BFF] font-mono font-bold uppercase mb-1">
                <Volume2 className="w-3.5 h-3.5" />
                <span>{language === 'pt' ? 'Locução do Roteiro (Stitch Audio Track)' : 'Audio Script Track (Stitch Voiceover)'}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 font-medium max-w-2xl mx-auto italic">
                &ldquo;{sceneVoiceover}&rdquo;
              </p>
            </div>
          </>
        )}
      </div>

      {/* Interactive Timeline & Player Controls */}
      <div className="p-4 bg-[#0A192F] border-t border-slate-800/80 space-y-3">
        {/* Progress Bar */}
        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-[#635BFF] h-full transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-9 h-9 rounded-xl bg-[#635BFF] hover:bg-[#5146f6] text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              title={isPlaying ? (language === 'pt' ? 'Pausar' : 'Pause') : (language === 'pt' ? 'Reproduzir' : 'Play')}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              onClick={handleReset}
              className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-all cursor-pointer border border-slate-700"
              title={language === 'pt' ? 'Reiniciar Showcase' : 'Restart Showcase'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Scene selector chips */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 max-w-full">
            {SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                onClick={() => handleSelectScene(idx)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  currentSceneIndex === idx
                    ? 'bg-[#635BFF] text-white shadow-xs'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {language === 'pt' ? scene.titlePt.split(':')[0] : scene.titleEn.split(':')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
