import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Key, 
  ShieldCheck, 
  ShieldAlert, 
  Trash2, 
  CheckCircle2, 
  Copy, 
  Plus,
  Lock,
  Mail,
  Shield
} from 'lucide-react';
import { TeamMember, UserRole } from '../types';

interface TeamViewProps {
  members: TeamMember[];
  onInviteMember: (member: Omit<TeamMember, 'id'>) => void;
  onRemoveMember: (id: string) => void;
}

export const TeamView: React.FC<TeamViewProps> = ({
  members,
  onInviteMember,
  onRemoveMember
}) => {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('SECURITY_ANALYST');
  const [copiedKey, setCopiedKey] = useState(false);

  const [apiKeys, setApiKeys] = useState([
    { id: 'key-1', name: 'ServiceNow SOC Automation', key: 'ad_live_99824ab87201cff3819e', created: '10/08/2026', lastUsed: 'Há 12 min' },
    { id: 'key-2', name: 'Zabbix NOC Monitor', key: 'ad_live_44719bb23187cff1928a', created: '01/08/2026', lastUsed: 'Há 1 hora' },
  ]);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    onInviteMember({
      name,
      email,
      role,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`,
      isMfaActive: true,
      lastActive: 'Convite enviado',
      status: 'INVITED'
    });

    setName('');
    setEmail('');
    setShowInviteModal(false);
  };

  const copyApiKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2500);
  };

  const roleBadgeMap: Record<UserRole, { label: string; bg: string }> = {
    MSP_ADMIN: { label: 'MSP Admin (Master)', bg: 'bg-[#635BFF]/10 text-[#635BFF]' },
    SOC_LEAD: { label: 'Líder SOC', bg: 'bg-red-100 text-red-700' },
    SECURITY_ANALYST: { label: 'Analista Segurança', bg: 'bg-amber-100 text-amber-700' },
    IT_AUDITOR: { label: 'Auditor TI', bg: 'bg-blue-100 text-blue-700' },
    READ_ONLY: { label: 'Visualizador', bg: 'bg-slate-100 text-slate-700' },
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-[#635BFF] bg-[#635BFF]/10 px-2.5 py-0.5 rounded-full">
              Controle de Acesso Baseado em Funções (RBAC)
            </span>
          </div>
          <h2 className="text-2xl font-bold text-[#0A2540] mt-1 tracking-tight">
            Gestão de Equipe & Chaves de API
          </h2>
          <p className="text-sm text-slate-500">
            Administre analistas do SOC, auditores de conformidade e tokens de autenticação para automações REST.
          </p>
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="text-xs font-bold text-white bg-[#635BFF] hover:bg-[#4A3EE6] px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center space-x-2 cursor-pointer shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          <span>Convidar Membro da Equipe</span>
        </button>
      </div>

      {/* Team Members List */}
      <div className="bg-white rounded-2xl border border-[#E6EBF1] shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#0A2540] flex items-center space-x-2">
            <Users className="w-4 h-4 text-[#635BFF]" />
            <span>Membros Ativos & Convidados ({members.length})</span>
          </h3>
          <span className="text-xs text-slate-400">Autenticação com 2FA Obrigatório</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F6F9FC] text-slate-500 text-[11px] uppercase font-semibold">
              <tr>
                <th className="px-5 py-3">Membro</th>
                <th className="px-4 py-3">Função (Role)</th>
                <th className="px-4 py-3">2FA (MFA)</th>
                <th className="px-4 py-3">Última Atividade</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 flex items-center space-x-3">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-slate-900">{member.name}</p>
                      <p className="text-[11px] text-slate-400">{member.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${roleBadgeMap[member.role].bg}`}>
                      {roleBadgeMap[member.role].label}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    {member.isMfaActive ? (
                      <span className="flex items-center text-emerald-600 font-semibold text-[11px]">
                        <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Ativo (FIDO2)
                      </span>
                    ) : (
                      <span className="flex items-center text-amber-600 font-semibold text-[11px]">
                        <ShieldAlert className="w-3.5 h-3.5 mr-1" /> Pendente
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500">{member.lastActive}</td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      member.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' :
                      member.status === 'INVITED' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {member.status === 'ACTIVE' ? 'Ativo' : 'Convidado'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    {member.role !== 'MSP_ADMIN' && (
                      <button
                        onClick={() => onRemoveMember(member.id)}
                        className="text-slate-400 hover:text-red-600 p-1 transition-colors"
                        title="Remover acesso"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* API Keys Generator */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <Key className="w-4 h-4 text-[#635BFF]" />
            <h3 className="text-sm font-bold text-[#0A2540]">Chaves de API do AD Sentinel Master (REST v1)</h3>
          </div>
          <button
            onClick={() => {
              const newKey = {
                id: `key-${Date.now()}`,
                name: `Nova Chave Webhook #${apiKeys.length + 1}`,
                key: `ad_live_${Math.random().toString(36).substring(2, 12)}${Math.random().toString(36).substring(2, 8)}`,
                created: 'Hoje',
                lastUsed: 'Nunca'
              };
              setApiKeys([...apiKeys, newKey]);
            }}
            className="text-xs font-bold text-[#635BFF] hover:underline flex items-center space-x-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Gerar Nova Chave</span>
          </button>
        </div>

        <div className="space-y-2">
          {apiKeys.map((k) => (
            <div key={k.id} className="p-3 bg-[#F6F9FC] rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-bold text-slate-800">{k.name}</p>
                <span className="font-mono text-slate-500 text-[11px]">{k.key}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-[10px] text-slate-400">Criada em: {k.created}</span>
                <button
                  onClick={() => copyApiKey(k.key)}
                  className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold rounded-lg flex items-center space-x-1 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copiar</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {copiedKey && (
          <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Chave copiada para a área de transferência!</span>
          </div>
        )}
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => setShowInviteModal(false)}
        >
          <div 
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0A2540]">Convidar Novo Analista / Membro</h3>
              <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleInvite} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nome Completo</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Carlos Eduardo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">E-mail Corporativo</label>
                <input
                  type="email"
                  required
                  placeholder="carlos@seumsp.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Função / Nível de Permissão (RBAC)</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="SECURITY_ANALYST">Analista de Segurança (Triagem & Mitigação)</option>
                  <option value="SOC_LEAD">Líder SOC (Todas as Ações de Segurança)</option>
                  <option value="IT_AUDITOR">Auditor de TI (Acesso a Logs e Relatórios IA)</option>
                  <option value="READ_ONLY">Visualizador (Somente Leitura)</option>
                  <option value="MSP_ADMIN">MSP Admin (Acesso Completo + Faturamento)</option>
                </select>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-3 py-2 text-slate-600 hover:text-slate-800 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#635BFF] hover:bg-[#4A3EE6] text-white font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Enviar Convite por E-mail
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
