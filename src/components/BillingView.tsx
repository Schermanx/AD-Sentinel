import React, { useState } from 'react';
import { 
  CreditCard, 
  Check, 
  ShieldCheck, 
  DollarSign, 
  TrendingDown, 
  Zap, 
  Download, 
  Lock,
  Building,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { PlanConfig } from '../types';

interface BillingViewProps {
  plans: PlanConfig[];
  currentPlanId: string;
  onChangePlan: (planId: string) => void;
}

export const BillingView: React.FC<BillingViewProps> = ({
  plans,
  currentPlanId,
  onChangePlan
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [monitoredSeats, setMonitoredSeats] = useState(1200);
  const [unusedLicensesPct, setUnusedLicensesPct] = useState(8);
  const [showCheckoutModal, setShowCheckoutModal] = useState<PlanConfig | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // License optimizer formula (Estimated average license price = R$ 140/mo)
  const avgMonthlyLicensePrice = 140;
  const estimatedUnusedSeats = Math.round(monitoredSeats * (unusedLicensesPct / 100));
  const estimatedYearlySavings = estimatedUnusedSeats * avgMonthlyLicensePrice * 12;

  const handleConfirmSubscription = () => {
    if (showCheckoutModal) {
      onChangePlan(showCheckoutModal.id);
      setCheckoutSuccess(true);
      setTimeout(() => {
        setCheckoutSuccess(false);
        setShowCheckoutModal(null);
      }, 2500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-[#635BFF] bg-[#635BFF]/10 px-2.5 py-0.5 rounded-full">
                Faturamento & Monetização MSP
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#0A2540] mt-1 tracking-tight">
              Planos de Assinatura & Calculadora de Economia
            </h2>
            <p className="text-sm text-slate-500">
              Gerencie a assinatura do seu MSP e comprove o ROI do AD Sentinel Master para seus clientes corporativos.
            </p>
          </div>

          {/* Billing cycle toggle */}
          <div className="flex items-center bg-[#F6F9FC] p-1 rounded-xl border border-[#E6EBF1] shrink-0 self-start md:self-auto">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                billingCycle === 'monthly' ? 'bg-white text-[#0A2540] shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 ${
                billingCycle === 'yearly' ? 'bg-[#635BFF] text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Anual</span>
              <span className="text-[10px] bg-emerald-400 text-slate-900 px-1 rounded-full font-extrabold">-20%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Plan Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isCurrent = plan.id === currentPlanId;
          const price = billingCycle === 'yearly' ? Math.round(plan.priceYearlyBrl / 12) : plan.priceMonthlyBrl;

          return (
            <div 
              key={plan.id}
              className={`bg-white rounded-2xl p-6 border transition-all relative flex flex-col justify-between ${
                plan.recommended 
                  ? 'border-[#635BFF] shadow-lg ring-2 ring-[#635BFF]/20' 
                  : 'border-[#E6EBF1] shadow-xs hover:border-slate-300'
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#635BFF] text-white text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                  Mais Popular MSP
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#0A2540]">{plan.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Até {plan.maxTenants} locatários • {plan.maxUsers.toLocaleString('pt-BR')} contas
                  </p>
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-xs text-slate-500 font-semibold">R$</span>
                  <span className="text-3xl font-black text-[#0A2540]">{price.toLocaleString('pt-BR')}</span>
                  <span className="text-xs text-slate-400 font-medium">/mês</span>
                </div>

                <div className="h-px bg-slate-100 my-2"></div>

                <ul className="space-y-2.5 text-xs text-slate-600">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                {isCurrent ? (
                  <div className="w-full text-center py-2.5 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl border border-emerald-200">
                    ✓ Plano Atual Ativo
                  </div>
                ) : (
                  <button
                    onClick={() => setShowCheckoutModal(plan)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      plan.recommended
                        ? 'bg-[#635BFF] hover:bg-[#4A3EE6] text-white shadow-xs'
                        : 'bg-[#0A2540] hover:bg-slate-800 text-white'
                    }`}
                  >
                    Fazer Upgrade
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive License Cost Savings ROI Calculator */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-[#0A2540]">
              Calculadora de Retorno sobre Investimento (ROI)
            </h3>
          </div>
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
            Motor de Expurgos M365
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>Total de Usuários Monitorados no MSP:</span>
                <span className="font-bold text-[#0A2540] text-sm">{monitoredSeats} usuários</span>
              </div>
              <input
                type="range"
                min="100"
                max="10000"
                step="50"
                value={monitoredSeats}
                onChange={(e) => setMonitoredSeats(Number(e.target.value))}
                className="w-full accent-[#635BFF] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>Taxa Estimada de Licenças Ociosas / Ex-colaboradores:</span>
                <span className="font-bold text-amber-600 text-sm">{unusedLicensesPct}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="25"
                step="1"
                value={unusedLicensesPct}
                onChange={(e) => setUnusedLicensesPct(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <p className="text-[11px] text-slate-500">
              * Baseado em licenças Microsoft 365 Business Premium / E3 médias de mercado a R$ 140/mês por usuário.
            </p>
          </div>

          <div className="bg-linear-to-br from-[#0A2540] to-[#17385C] rounded-2xl p-6 text-white text-center space-y-2">
            <span className="text-xs text-slate-300 font-medium">Economia Anual Gerada para seus Clientes:</span>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400">
              R$ {estimatedYearlySavings.toLocaleString('pt-BR')}
            </div>
            <p className="text-xs text-slate-300">
              Equivalente a <strong className="text-white">{estimatedUnusedSeats} licenças</strong> recuperadas sem perda de produtividade.
            </p>
          </div>
        </div>
      </div>

      {/* Invoice History */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
        <h3 className="text-sm font-bold text-[#0A2540] mb-3">Histórico de Faturas & Notas Fiscais</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F6F9FC] text-slate-500 text-[11px] uppercase font-semibold">
              <tr>
                <th className="px-4 py-2.5">Fatura ID</th>
                <th className="px-4 py-2.5">Competência</th>
                <th className="px-4 py-2.5">Plano</th>
                <th className="px-4 py-2.5">Valor (BRL)</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Recibo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-slate-600">FAT-2026-08</td>
                <td className="px-4 py-3 text-slate-800">Agosto / 2026</td>
                <td className="px-4 py-3 font-semibold text-slate-800">Professional MSP Pro</td>
                <td className="px-4 py-3 font-bold text-slate-900">R$ 1.190,00</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded text-[10px]">Pago</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="text-[#635BFF] font-semibold hover:underline">Download PDF</button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-slate-600">FAT-2026-07</td>
                <td className="px-4 py-3 text-slate-800">Julho / 2026</td>
                <td className="px-4 py-3 font-semibold text-slate-800">Professional MSP Pro</td>
                <td className="px-4 py-3 font-bold text-slate-900">R$ 1.190,00</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded text-[10px]">Pago</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="text-[#635BFF] font-semibold hover:underline">Download PDF</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => setShowCheckoutModal(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Lock className="w-4 h-4 text-[#635BFF]" />
                <h3 className="text-base font-bold text-[#0A2540]">Checkout Seguro Stripe MSP</h3>
              </div>
              <button 
                onClick={() => setShowCheckoutModal(null)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-[#F6F9FC] p-4 rounded-xl text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Plano Selecionado:</span>
                <span className="font-bold text-slate-800">{showCheckoutModal.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Ciclo:</span>
                <span className="font-bold text-slate-800">{billingCycle === 'yearly' ? 'Anual (-20%)' : 'Mensal'}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-[#0A2540] pt-2 border-t border-slate-200">
                <span>Total a Pagar:</span>
                <span>R$ {(billingCycle === 'yearly' ? showCheckoutModal.priceYearlyBrl : showCheckoutModal.priceMonthlyBrl).toLocaleString('pt-BR')},00</span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nome no Cartão Corporativo</label>
                <input
                  type="text"
                  defaultValue="SCHERMANX SUPORTE TI"
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-semibold"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Número do Cartão</label>
                <input
                  type="text"
                  defaultValue="•••• •••• •••• 4242"
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Validade</label>
                  <input type="text" defaultValue="12/28" className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono" />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">CVC</label>
                  <input type="text" defaultValue="•••" className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono" />
                </div>
              </div>
            </div>

            {checkoutSuccess ? (
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Assinatura atualizada com sucesso!</span>
              </div>
            ) : (
              <button
                onClick={handleConfirmSubscription}
                className="w-full py-3 bg-[#635BFF] hover:bg-[#4A3EE6] text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Confirmar Assinatura Segura
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
