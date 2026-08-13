import React, { useState } from 'react';
import { 
  Building2, 
  Plus, 
  Search, 
  ShieldCheck, 
  ShieldAlert, 
  DollarSign, 
  Users, 
  RefreshCw, 
  ExternalLink, 
  CheckCircle2,
  Trash2,
  Lock,
  Globe,
  Sliders
} from 'lucide-react';
import { Tenant } from '../types';

interface MspTenantsViewProps {
  tenants: Tenant[];
  onAddTenant: (tenant: Omit<Tenant, 'id'>) => void;
  onSelectTenant: (tenantId: string) => void;
  onSyncTenant: (tenantId: string) => void;
}

export const MspTenantsView: React.FC<MspTenantsViewProps> = ({
  tenants,
  onAddTenant,
  onSelectTenant,
  onSyncTenant
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // New tenant form state
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [azureTenantId, setAzureTenantId] = useState('');
  const [primaryAdmin, setPrimaryAdmin] = useState('');
  const [usersCount, setUsersCount] = useState(150);

  const filteredTenants = tenants.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.primaryAdmin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !domain) return;

    onAddTenant({
      name,
      domain: domain.endsWith('.onmicrosoft.com') ? domain : `${domain}.onmicrosoft.com`,
      azureTenantId: azureTenantId || `${Math.random().toString(36).substring(2, 10)}-${Math.random().toString(36).substring(2, 6)}`,
      primaryAdmin: primaryAdmin || `admin@${domain}`,
      usersCount: Number(usersCount) || 100,
      activeLicenses: Math.floor(Number(usersCount) * 0.95),
      unassignedLicenses: 15,
      potentialSavingsYearlyBrl: 18000,
      healthScore: 88,
      status: 'healthy',
      mfaEnforcementPct: 90,
      lastSync: 'Agora',
      region: 'Brazil South (São Paulo)',
      securityIncidents24h: 0
    });

    setName('');
    setDomain('');
    setAzureTenantId('');
    setPrimaryAdmin('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-[#635BFF] bg-[#635BFF]/10 px-2.5 py-0.5 rounded-full">
              Multi-Tenant Architecture (MSP)
            </span>
          </div>
          <h2 className="text-2xl font-bold text-[#0A2540] mt-1 tracking-tight">
            Gerenciamento de Locatários Clientes
          </h2>
          <p className="text-sm text-slate-500">
            Painel unificado para monitorar clientes corporativos através de credenciais delegadas Microsoft Graph CSP / GDAP.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="text-xs font-bold text-white bg-[#635BFF] hover:bg-[#4A3EE6] px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center space-x-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Conectar Novo Locatário M365</span>
        </button>
      </div>

      {/* Search and Summary */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Buscar por nome, domínio ou admin..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#E6EBF1] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#635BFF]"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium self-end sm:self-center">
          Total de <span className="font-bold text-slate-800">{tenants.length}</span> locatários gerenciados
        </div>
      </div>

      {/* Tenants Grid / Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredTenants.map((t) => (
          <div 
            key={t.id}
            className="bg-white rounded-2xl p-5 border border-[#E6EBF1] shadow-xs hover:border-[#635BFF]/40 transition-all space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-base font-bold text-[#0A2540]">{t.name}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    t.status === 'healthy' ? 'bg-emerald-100 text-emerald-800' :
                    t.status === 'warning' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {t.status === 'healthy' ? 'Saudável' : t.status === 'warning' ? 'Atenção' : 'Risco Crítico'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5">{t.domain}</p>
              </div>

              <div className="text-right">
                <span className={`text-sm font-extrabold px-2.5 py-1 rounded-xl inline-block ${
                  t.healthScore >= 90 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                  t.healthScore >= 75 ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                  'bg-red-50 text-red-700 border border-red-200'
                }`}>
                  {t.healthScore}% Saúde
                </span>
              </div>
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-3 gap-2 bg-[#F6F9FC] p-3 rounded-xl text-xs">
              <div>
                <span className="text-slate-400 text-[10px] block font-semibold">Usuários</span>
                <span className="font-bold text-slate-800">{t.usersCount.toLocaleString('pt-BR')}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block font-semibold">Adesão MFA</span>
                <span className="font-bold text-slate-800">{t.mfaEnforcementPct}%</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block font-semibold">Econ. Potencial</span>
                <span className="font-bold text-emerald-600">R$ {(t.potentialSavingsYearlyBrl / 1000).toFixed(1)}k/ano</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 pt-1">
              <div>
                <span>Admin: <span className="font-semibold text-slate-700">{t.primaryAdmin}</span></span>
              </div>
              <div className="flex items-center space-x-2">
                <span>Último Sync: {t.lastSync}</span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                onClick={() => onSyncTenant(t.id)}
                className="text-xs font-semibold text-slate-600 hover:text-[#0A2540] flex items-center space-x-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Sincronizar</span>
              </button>

              <button
                onClick={() => onSelectTenant(t.id)}
                className="text-xs font-bold text-white bg-[#0A2540] hover:bg-[#635BFF] px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Visualizar Locatário →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Tenant Modal */}
      {showAddModal && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => setShowAddModal(false)}
        >
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-[#635BFF]/10 text-[#635BFF] flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#0A2540]">Conectar Novo Locatário M365</h3>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Razão Social / Nome Fantasia</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Grupo Alpha Logística"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Domínio Microsoft 365 Primário</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: alphalog.onmicrosoft.com"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Azure Tenant ID (GUID)</label>
                <input
                  type="text"
                  placeholder="Ex: 83f7a14c-4912-40ae-811c-99a34bc12345"
                  value={azureTenantId}
                  onChange={(e) => setAzureTenantId(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">E-mail do Administrador Global</label>
                <input
                  type="email"
                  placeholder="admin.ti@alphalog.com.br"
                  value={primaryAdmin}
                  onChange={(e) => setPrimaryAdmin(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Quantidade Estimada de Usuários</label>
                <input
                  type="number"
                  min="5"
                  value={usersCount}
                  onChange={(e) => setUsersCount(Number(e.target.value))}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div className="bg-[#F6F9FC] p-3 rounded-xl text-[11px] text-slate-500 space-y-1 border border-slate-200">
                <p className="font-bold text-slate-700">Permissões Microsoft Graph Solicitadas:</p>
                <p>• Directory.Read.All, AuditLog.Read.All, Reports.Read.All, User.Read.All</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-2 text-slate-600 hover:text-slate-800 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#635BFF] hover:bg-[#4A3EE6] text-white font-bold rounded-xl transition-colors"
                >
                  Adicionar & Sincronizar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
