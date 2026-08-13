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
import { useLanguage } from '../context/LanguageContext';

interface BillingViewProps {
  plans: PlanConfig[];
  currentPlanId: string;
  onChangePlan: (planId: string) => void;
  onOpenSubscriptionModal: (planId?: string) => void;
  subscriptionInfo?: {
    status: string;
    trialDaysLeft: number;
    planName: string;
    cardRegistered: boolean;
  };
}

export const BillingView: React.FC<BillingViewProps> = ({
  plans,
  currentPlanId,
  onChangePlan,
  onOpenSubscriptionModal,
  subscriptionInfo = {
    status: 'TRIAL',
    trialDaysLeft: 14,
    planName: 'Professional MSP Pro',
    cardRegistered: false
  }
}) => {
  const { language, t } = useLanguage();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [monitoredSeats, setMonitoredSeats] = useState(1200);
  const [unusedLicensesPct, setUnusedLicensesPct] = useState(8);
  const [showCheckoutModal, setShowCheckoutModal] = useState<PlanConfig | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // License optimizer formula (Estimated average license price = R$ 140/mo or $28/mo)
  const avgMonthlyLicensePrice = language === 'pt' ? 140 : 28;
  const currencySymbol = language === 'pt' ? 'R$' : '$';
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
      {/* 14-Day Free Trial Active Banner */}
      <div className="bg-linear-to-r from-[#0A2540] via-[#17385C] to-[#0A2540] rounded-2xl p-6 text-white border border-slate-700 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-[#00D924]/20 text-[#00D924] border border-[#00D924]/30 px-2.5 py-0.5 rounded-full flex items-center space-x-1">
              <Sparkles className="w-3 h-3 mr-1" /> {language === 'pt' ? 'Período de Teste Gratuito de 14 Dias' : '14-Day Free Trial Period'}
            </span>
            <span className="text-xs text-slate-300">
              {language === 'pt' ? 'Restam ' : 'Remaining: '}<strong>{subscriptionInfo.trialDaysLeft} {language === 'pt' ? 'dias' : 'days'}</strong>
            </span>
          </div>
          <h3 className="text-xl font-black text-white tracking-tight">
            {language === 'pt' 
              ? 'Teste todos os recursos do AD Sentinel Master sem cobrança imediata'
              : 'Test all AD Sentinel Master enterprise features with zero upfront charge'}
          </h3>
          <p className="text-xs text-slate-300 max-w-2xl">
            {language === 'pt'
              ? 'Cadastre o cartão de crédito corporativo da sua empresa para validar a conta (R$ 0,00 cobrados hoje). Após o 14º dia, a assinatura é debitada automaticamente com nota fiscal e suporte prioritário.'
              : 'Register your company credit card to validate the account ($0.00 charged today). After the 14th day, subscription charges automatically with invoice and priority support.'}
          </p>
        </div>

        <button
          onClick={() => onOpenSubscriptionModal()}
          className="px-5 py-3 bg-[#635BFF] hover:bg-[#5146f6] text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer shrink-0 self-start md:self-center"
        >
          <CreditCard className="w-4 h-4" />
          <span>{t.registerCard}</span>
        </button>
      </div>

      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-[#635BFF] bg-[#635BFF]/10 px-2.5 py-0.5 rounded-full">
                {language === 'pt' ? 'Faturamento & Monetização MSP' : 'MSP Billing & Monetization'}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#0A2540] mt-1 tracking-tight">
              {language === 'pt' ? 'Planos de Assinatura & Calculadora de Economia' : 'Subscription Plans & ROI Cost Calculator'}
            </h2>
            <p className="text-sm text-slate-500">
              {language === 'pt' 
                ? 'Gerencie a assinatura do seu MSP e comprove o ROI do AD Sentinel Master para seus clientes corporativos.'
                : 'Manage your MSP subscription and prove the direct ROI of AD Sentinel Master for enterprise tenants.'}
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
              {language === 'pt' ? 'Mensal' : 'Monthly'}
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 ${
                billingCycle === 'yearly' ? 'bg-[#635BFF] text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>{language === 'pt' ? 'Anual' : 'Annual'}</span>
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
                  {language === 'pt' ? 'Mais Popular MSP' : 'Most Popular MSP'}
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#0A2540]">{plan.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {language === 'pt' 
                      ? `Até ${plan.maxTenants} locatários • ${plan.maxUsers.toLocaleString('pt-BR')} contas`
                      : `Up to ${plan.maxTenants} tenants • ${plan.maxUsers.toLocaleString('en-US')} accounts`}
                  </p>
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-xs text-slate-500 font-semibold">{currencySymbol}</span>
                  <span className="text-3xl font-black text-[#0A2540]">{price.toLocaleString(language === 'pt' ? 'pt-BR' : 'en-US')}</span>
                  <span className="text-xs text-slate-400 font-medium">/{language === 'pt' ? 'mês' : 'mo'}</span>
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
                  <div className="space-y-2">
                    <div className="w-full text-center py-2 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl border border-emerald-200">
                      {language === 'pt' ? '✓ Plano Atual Ativo' : '✓ Current Active Plan'}
                    </div>
                    <button
                      onClick={() => onOpenSubscriptionModal(plan.id)}
                      className="w-full py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      {language === 'pt' ? 'Cadastrar/Atualizar Cartão' : 'Register/Update Card'}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => onOpenSubscriptionModal(plan.id)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      plan.recommended
                        ? 'bg-[#635BFF] hover:bg-[#4A3EE6] text-white shadow-xs'
                        : 'bg-[#0A2540] hover:bg-slate-800 text-white'
                    }`}
                  >
                    {language === 'pt' ? 'Iniciar Teste de 14 Dias Grátis' : 'Start 14-Day Free Trial'}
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
              {language === 'pt' ? 'Calculadora de Retorno sobre Investimento (ROI)' : 'Return on Investment (ROI) Calculator'}
            </h3>
          </div>
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
            {language === 'pt' ? 'Motor de Expurgos M365' : 'M365 License Purge Engine'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>{language === 'pt' ? 'Total de Usuários Monitorados no MSP:' : 'Total Monitored Users in MSP:'}</span>
                <span className="font-bold text-[#0A2540] text-sm">{monitoredSeats} {language === 'pt' ? 'usuários' : 'users'}</span>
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
                <span>{language === 'pt' ? 'Taxa Estimada de Licenças Ociosas / Ex-colaboradores:' : 'Estimated Idle / Ex-Employee License Rate:'}</span>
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
              {language === 'pt'
                ? '* Baseado em licenças Microsoft 365 Business Premium / E3 médias de mercado a R$ 140/mês por usuário.'
                : '* Based on average market Microsoft 365 Business Premium / E3 licenses at $28/mo per user.'}
            </p>
          </div>

          <div className="bg-linear-to-br from-[#0A2540] to-[#17385C] rounded-2xl p-6 text-white text-center space-y-2">
            <span className="text-xs text-slate-300 font-medium">
              {language === 'pt' ? 'Economia Anual Gerada para seus Clientes:' : 'Annual Cost Savings Generated for Clients:'}
            </span>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400">
              {currencySymbol} {estimatedYearlySavings.toLocaleString(language === 'pt' ? 'pt-BR' : 'en-US')}
            </div>
            <p className="text-xs text-slate-300">
              {language === 'pt' 
                ? <>Equivalente a <strong className="text-white">{estimatedUnusedSeats} licenças</strong> recuperadas sem perda de produtividade.</>
                : <>Equivalent to <strong className="text-white">{estimatedUnusedSeats} licenses</strong> reclaimed with zero productivity loss.</>}
            </p>
          </div>
        </div>
      </div>

      {/* Invoice History */}
      <div className="bg-white rounded-2xl p-6 border border-[#E6EBF1] shadow-xs">
        <h3 className="text-sm font-bold text-[#0A2540] mb-3">
          {language === 'pt' ? 'Histórico de Faturas & Notas Fiscais' : 'Invoice & Receipts History'}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F6F9FC] text-slate-500 text-[11px] uppercase font-semibold">
              <tr>
                <th className="px-4 py-2.5">{language === 'pt' ? 'Fatura ID' : 'Invoice ID'}</th>
                <th className="px-4 py-2.5">{language === 'pt' ? 'Competência' : 'Billing Period'}</th>
                <th className="px-4 py-2.5">{language === 'pt' ? 'Plano' : 'Plan'}</th>
                <th className="px-4 py-2.5">{language === 'pt' ? 'Valor' : 'Amount'}</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">{language === 'pt' ? 'Recibo' : 'Receipt'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-slate-600">FAT-2026-08</td>
                <td className="px-4 py-3 text-slate-800">{language === 'pt' ? 'Agosto / 2026' : 'August / 2026'}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">Professional MSP Pro</td>
                <td className="px-4 py-3 font-bold text-slate-900">{currencySymbol} {language === 'pt' ? '1.190,00' : '240.00'}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded text-[10px]">
                    {language === 'pt' ? 'Pago' : 'Paid'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="text-[#635BFF] font-semibold hover:underline">Download PDF</button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-slate-600">FAT-2026-07</td>
                <td className="px-4 py-3 text-slate-800">{language === 'pt' ? 'Julho / 2026' : 'July / 2026'}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">Professional MSP Pro</td>
                <td className="px-4 py-3 font-bold text-slate-900">{currencySymbol} {language === 'pt' ? '1.190,00' : '240.00'}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded text-[10px]">
                    {language === 'pt' ? 'Pago' : 'Paid'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="text-[#635BFF] font-semibold hover:underline">Download PDF</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
