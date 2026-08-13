# AD Sentinel Master: Documentação Técnica e de Negócio

**Proprietário:** Schermanx
**CNPJ:** 20.406.388/0001-32
**Contato:** contatoscherman@gmail.com
**Data:** Outubro de 2024

---

## 1. Visão do Negócio
O **AD Sentinel Master** é uma plataforma SaaS multilocatária projetada para Provedores de Serviços Gerenciados (MSPs) e Administradores de TI que precisam de visibilidade total sobre infraestruturas de Active Directory e Microsoft 365. O foco é segurança proativa, conformidade e otimização de custos de licenciamento.

### Proposta de Valor
- **Segurança:** Monitoramento de anomalias em tempo real com IA.
- **Eficiência:** Painel MSP centralizado para gerenciar centenas de clientes em uma única tela.
- **Rentabilidade:** Motor de economia de licenças que identifica gastos desnecessários no M365.

---

## 2. Especificações Técnicas (Arquitetura)
A plataforma utiliza uma stack moderna e resiliente:
- **Frontend:** React + Vite + TypeScript (Interface Stripe-like).
- **Backend:** FastAPI (Processamento de dados) + Gemini AI (Insights de Auditoria).
- **Banco de Dados:** PostgreSQL com Supabase (Segurança via Row Level Security - RLS).
- **Integração:** Microsoft Graph API (OAuth 2.0) para coleta de logs e metadados.
- **Deploy:** Pipeline de CI/CD automatizado via GitHub e Netlify.

---

## 3. Guia de Configuração (Passo a Passo)

### Passo 1: Conexão do Tenant
Acesse o painel de Onboarding e clique em "Conectar Tenant M365". Você será redirecionado para o consentimento da Microsoft. As permissões necessárias incluem leitura de diretório, logs de auditoria e perfis de usuários.

### Passo 2: Configuração de Alertas
Ative os templates de segurança pré-configurados:
- **Brute Force Detection:** Monitora falhas de login sequenciais.
- **Conditional Access Bypass:** Detecta quando políticas críticas são ignoradas.
- **New Global Admin:** Alerta instantâneo quando uma nova conta de alta permissão é criada.

### Passo 3: Canais de Notificação
Configure Webhooks para Microsoft Teams e endereços de e-mail da equipe de SOC/NOC para recebimento de alertas críticos.

---

## 4. Análise Crítica (Pontos Fortes e Riscos)

### Pontos Fortes
- **Arquitetura Multi-tenant nativa:** Escalabilidade imediata para novos clientes.
- **IA Integrada:** Redução do ruído de alertas através de análise contextual do Gemini.
- **Interface Mobile:** Gestão de crises e logs na palma da mão.

### Pontos Críticos e Riscos
- **Dependência de API Externa:** Mudanças na Microsoft Graph API podem exigir atualizações rápidas.
- **Privacidade de Dados:** Como lidamos com logs sensíveis, a configuração correta do RLS no Supabase é vital.
- **Latência de Sincronização:** Logs do M365 podem ter um atraso (delay) natural da própria Microsoft.

---

## 5. Estratégia de Monetização
- **Modelo MSP:** Cobrança por Tenant gerenciado ou por volume de usuários monitorados.
- **Add-on de IA:** Nível premium para relatórios executivos gerados automaticamente.
- **White-labeling:** Opção para MSPs aplicarem sua própria marca para seus clientes finais.