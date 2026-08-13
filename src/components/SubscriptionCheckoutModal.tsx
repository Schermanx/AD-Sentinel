import React, { useState } from 'react';
import { 
  Lock, 
  CreditCard, 
  CheckCircle2, 
  ShieldCheck, 
  Calendar, 
  FileText, 
  Sparkles, 
  X, 
  Building2, 
  AlertCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { PlanConfig } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface SubscriptionCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  plans: PlanConfig[];
  currentPlanId: string;
  onSubscriptionSuccess: (planId: string, subscriptionData: any) => void;
}

export const SubscriptionCheckoutModal: React.FC<SubscriptionCheckoutModalProps> = ({
  isOpen,
  onClose,
  plans,
  currentPlanId,
  onSubscriptionSuccess
}) => {
  const { language, t } = useLanguage();
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    currentPlanId || (plans.find(p => p.recommended)?.id || plans[0]?.id || 'msp_pro')
  );
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  
  // Card and Fiscal Information State
  const [cardHolder, setCardHolder] = useState(language === 'pt' ? 'SCHERMANX SOLUCOES EM TI LTDA' : 'SCHERMANX IT SOLUTIONS LLC');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [companyTaxId, setCompanyTaxId] = useState(language === 'pt' ? '20.406.388/0001-32' : 'US-EIN-98-7654321');
  const [invoiceEmail, setInvoiceEmail] = useState('contatoschermann@gmail.com');
  
  // Processing States
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const selectedPlan = plans.find(p => p.id === selectedPlanId) || plans[0];
  const price = billingCycle === 'yearly' ? selectedPlan.priceYearlyBrl : selectedPlan.priceMonthlyBrl;
  const currencySymbol = language === 'pt' ? 'R$' : '$';

  // Format Card Number
  const handleCardNumberChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '').substring(0, 16);
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    setCardNumber(formatted);
  };

  // Format Expiry
  const handleExpiryChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '').substring(0, 4);
    if (cleaned.length >= 3) {
      setCardExpiry(`${cleaned.substring(0, 2)}/${cleaned.substring(2, 4)}`);
    } else {
      setCardExpiry(cleaned);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (cardNumber.replace(/\s/g, '').length < 13) {
      setErrorMessage(language === 'pt' ? 'Por favor, informe um número de cartão de crédito válido.' : 'Please enter a valid credit card number.');
      return;
    }

    if (cardExpiry.length < 5) {
      setErrorMessage(language === 'pt' ? 'Por favor, informe a data de validade (MM/AA).' : 'Please enter the expiration date (MM/YY).');
      return;
    }

    if (cardCvc.length < 3) {
      setErrorMessage(language === 'pt' ? 'Por favor, informe o código CVC de 3 dígitos.' : 'Please enter the 3-digit CVC security code.');
      return;
    }

    setIsProcessing(true);

    // Simulate Payment Gateway Card Verification (R$ 0,00 Pre-auth)
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');

      const trialEndDate = new Date();
      trialEndDate.setDate(trialEndDate.getDate() + 14);

      onSubscriptionSuccess(selectedPlan.id, {
        planName: selectedPlan.name,
        billingCycle,
        price,
        companyTaxId,
        invoiceEmail,
        cardLast4: cardNumber.replace(/\s/g, '').slice(-4) || '4242',
        trialEndsAt: trialEndDate.toLocaleDateString(language === 'pt' ? 'pt-BR' : 'en-US'),
        status: 'ACTIVE_TRIAL'
      });
    }, 1800);
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 bg-[#0A2540] text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#635BFF] flex items-center justify-center text-white shadow-md">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#00D924] font-bold">
                  {language === 'pt' ? 'Gateway de Pagamento Seguro' : 'Secure Payment Gateway'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {language === 'pt' ? 'Ativação do AD Sentinel • 14 Dias Grátis' : 'AD Sentinel Activation • 14 Days Free'}
              </h3>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-xs">
            {/* Trial Guarantee Highlight Banner */}
            <div className="bg-linear-to-r from-emerald-50 to-indigo-50 border border-emerald-200 p-4 rounded-2xl flex items-start space-x-3">
              <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 text-xs block">
                  {language === 'pt' ? 'Período de Teste Gratuito de 14 Dias (Garantia Zero Risco)' : '14-Day Free Trial Period (Zero Risk Guarantee)'}
                </span>
                <p className="text-slate-600 text-[11px] mt-0.5">
                  <strong>{language === 'pt' ? 'Cobrança Hoje: R$ 0,00' : 'Charge Today: $0.00'}</strong>. {language === 'pt' ? 'Testamos a autenticidade do seu cartão sem debitar nada. Você pode cancelar a qualquer momento antes do 14º dia no painel.' : 'We verify your card authenticity with zero charge. You can cancel anytime before day 14 in the dashboard.'}
                </p>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl font-bold flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Plan Selector */}
            <div className="space-y-2">
              <label className="font-bold text-slate-800 block text-xs">
                {language === 'pt' ? 'Selecione o Plano da sua Empresa' : 'Select your Company Plan'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {plans.map((p) => {
                  const isSelected = selectedPlanId === p.id;
                  return (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setSelectedPlanId(p.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected 
                          ? 'border-[#635BFF] bg-[#635BFF]/5 ring-2 ring-[#635BFF]/20 shadow-xs' 
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800 text-xs">{p.name}</span>
                        {p.recommended && (
                          <span className="text-[9px] font-bold bg-[#635BFF] text-white px-1.5 py-0.5 rounded-full">
                            MSP
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-extrabold text-[#0A2540] mt-1">
                        {currencySymbol} {p.priceMonthlyBrl.toLocaleString(language === 'pt' ? 'pt-BR' : 'en-US')}
                        <span className="text-[10px] text-slate-400 font-normal">/{language === 'pt' ? 'mês' : 'mo'}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1">
                        {language === 'pt' ? `Até ${p.maxTenants} locatários` : `Up to ${p.maxTenants} tenants`}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Billing Cycle Toggle */}
            <div className="flex items-center justify-between bg-[#F6F9FC] p-2.5 rounded-xl border border-slate-200">
              <span className="font-semibold text-slate-700">
                {language === 'pt' ? 'Frequência de Faturamento:' : 'Billing Frequency:'}
              </span>
              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    billingCycle === 'monthly' ? 'bg-white shadow-xs text-[#0A2540]' : 'text-slate-500'
                  }`}
                >
                  {language === 'pt' ? 'Mensal' : 'Monthly'}
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center space-x-1 ${
                    billingCycle === 'yearly' ? 'bg-[#635BFF] text-white shadow-xs' : 'text-slate-500'
                  }`}
                >
                  <span>{language === 'pt' ? 'Anual' : 'Annual'}</span>
                  <span className="text-[9px] bg-emerald-400 text-slate-900 px-1 rounded-full">-20%</span>
                </button>
              </div>
            </div>

            {/* Credit Card Input Form */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-slate-800 text-xs border-b border-slate-100 pb-1 flex items-center space-x-1.5">
                <Lock className="w-3.5 h-3.5 text-[#635BFF]" />
                <span>{language === 'pt' ? 'Dados do Cartão Corporativo (Criptografia TLS 1.3)' : 'Corporate Card Details (TLS 1.3 Encryption)'}</span>
              </h4>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  {language === 'pt' ? 'Nome Impresso no Cartão' : 'Cardholder Name'}
                </label>
                <input
                  type="text"
                  required
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-semibold focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  {language === 'pt' ? 'Número do Cartão de Crédito' : 'Credit Card Number'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="4000 1234 5678 9010"
                  value={cardNumber}
                  onChange={(e) => handleCardNumberChange(e.target.value)}
                  className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-[#635BFF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    {language === 'pt' ? 'Validade (MM/AA)' : 'Expiry (MM/YY)'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="12/28"
                    value={cardExpiry}
                    onChange={(e) => handleExpiryChange(e.target.value)}
                    className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-[#635BFF]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">CVC / CVV</label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    placeholder="•••"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-[#635BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    {language === 'pt' ? 'CNPJ ou CPF da Empresa' : 'Company Tax ID / EIN'}
                  </label>
                  <input
                    type="text"
                    required
                    value={companyTaxId}
                    onChange={(e) => setCompanyTaxId(e.target.value)}
                    className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 font-mono focus:outline-none focus:border-[#635BFF]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    {language === 'pt' ? 'E-mail para Faturas e NF-e' : 'Email for Invoices'}
                  </label>
                  <input
                    type="email"
                    required
                    value={invoiceEmail}
                    onChange={(e) => setInvoiceEmail(e.target.value)}
                    className="w-full bg-[#F6F9FC] border border-[#E6EBF1] rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-[#635BFF]"
                  />
                </div>
              </div>
            </div>

            {/* Total / Trial Summary */}
            <div className="bg-[#0A2540] text-white p-4 rounded-2xl space-y-2">
              <div className="flex justify-between text-slate-300 text-xs">
                <span>{language === 'pt' ? 'Plano Escolhido:' : 'Selected Plan:'}</span>
                <span className="font-bold text-white">
                  {selectedPlan.name} ({billingCycle === 'yearly' ? (language === 'pt' ? 'Anual' : 'Annual') : (language === 'pt' ? 'Mensal' : 'Monthly')})
                </span>
              </div>
              <div className="flex justify-between text-slate-300 text-xs">
                <span>{language === 'pt' ? 'Valor após 14 dias de teste:' : 'Amount after 14-day trial:'}</span>
                <span className="font-bold text-white">{currencySymbol} {price.toLocaleString(language === 'pt' ? 'pt-BR' : 'en-US')},00/{billingCycle === 'yearly' ? (language === 'pt' ? 'ano' : 'year') : (language === 'pt' ? 'mês' : 'mo')}</span>
              </div>
              <div className="pt-2 border-t border-slate-700 flex justify-between items-center text-sm font-bold">
                <span>{language === 'pt' ? 'Valor a pagar hoje:' : 'Amount to pay today:'}</span>
                <span className="text-emerald-400 text-base font-extrabold">{currencySymbol} 0.00 ({language === 'pt' ? '14 Dias Grátis' : '14 Days Free'})</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 bg-[#635BFF] hover:bg-[#5146f6] disabled:bg-slate-400 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer"
            >
              {isProcessing ? (
                <span>{language === 'pt' ? 'Validando Cartão no Gateway Seguro...' : 'Validating Card with Secure Gateway...'}</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t.registerCard}</span>
                </>
              )}
            </button>
          </form>
        ) : (
          /* Success Screen */
          <div className="p-8 text-center space-y-6 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-[#0A2540]">
                {language === 'pt' ? 'Período de Teste Ativado com Sucesso!' : 'Trial Period Activated Successfully!'}
              </h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                {language === 'pt' ? (
                  <>Seu cartão final <strong className="text-slate-800">••• {cardNumber.replace(/\s/g, '').slice(-4) || '4242'}</strong> foi verificado com R$ 0,00 de cobrança. O plano <strong className="text-[#635BFF]">{selectedPlan.name}</strong> está desbloqueado por 14 dias.</>
                ) : (
                  <>Your card ending in <strong className="text-slate-800">••• {cardNumber.replace(/\s/g, '').slice(-4) || '4242'}</strong> was verified with $0.00 charged. The <strong className="text-[#635BFF]">{selectedPlan.name}</strong> plan is unlocked for 14 days.</>
                )}
              </p>
            </div>

            <div className="bg-[#F6F9FC] p-4 rounded-2xl border border-slate-200 max-w-md mx-auto text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  {language === 'pt' ? 'Período de Teste Ativo' : 'Active Trial Period'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{language === 'pt' ? 'Validade do Teste Gratuito:' : 'Trial Validity:'}</span>
                <span className="font-bold text-slate-800">{language === 'pt' ? '14 Dias Restantes' : '14 Days Remaining'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{language === 'pt' ? 'Primeira Fatura Estimada:' : 'Estimated First Invoice:'}</span>
                <span className="font-bold text-slate-800">{currencySymbol} {price.toLocaleString(language === 'pt' ? 'pt-BR' : 'en-US')},00</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-8 py-3 bg-[#0A2540] hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
              >
                {language === 'pt' ? 'Acessar Área de Trabalho Desbloqueada' : 'Access Workspace'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
