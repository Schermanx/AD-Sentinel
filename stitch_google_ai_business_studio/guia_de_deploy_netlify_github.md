# Guia de Deploy: AD Sentinel Master (Netlify + GitHub)

Para garantir o funcionamento total e a sincronização contínua do seu SaaS, siga este padrão de implantação.

## 1. Preparação do Repositório (GitHub)
- Crie um novo repositório privado no GitHub.
- Suba a estrutura de pastas do projeto (React + Vite + TypeScript).
- Certifique-se de que o arquivo `netlify.toml` esteja na raiz para configurações de build.

## 2. Configuração no Netlify
1. Conecte sua conta do GitHub ao Netlify.
2. Selecione o repositório `ad-sentinel-master`.
3. Configure os comandos de build:
   - **Build Command:** `npm run build` ou `vite build`
   - **Publish directory:** `dist`
4. **Variáveis de Ambiente (.env):**
   Adicione as chaves essenciais para o funcionamento (Supabase, Microsoft Graph API, Gemini API):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_GEMINI_API_KEY`
   - `VITE_AZURE_CLIENT_ID`

## 3. Fluxo de Integração Contínua (CI/CD)
- Cada `push` para a branch `main` disparará automaticamente um novo deploy.
- Utilize "Deploy Previews" para testar Pull Requests antes de mesclar na branch principal.

## 4. Domínios e SSL
- O Netlify fornecerá automaticamente um certificado SSL Let's Encrypt.
- Configure seu domínio personalizado (ex: app.adsentinel.com) nas configurações de domínio do Netlify.

---
Este padrão garante que o frontend esteja sempre sincronizado com o código mais recente, pronto para escala internacional.