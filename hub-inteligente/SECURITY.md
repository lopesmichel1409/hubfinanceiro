# 🔐 CONFIGURAÇÃO DE SEGURANÇA - HUB INTELIGENTE

## ⚠️ ANTES DE PUBLICAR

### 1. NUNCA EXPONHA SUAS CHAVES DE API

❌ **NÃO FAÇA ISSO:**
```javascript
const API_KEY = "AIzaSyBeNduVK5ZaGK-Z3sPt1ASOGyoGus1ngIk"; // Chave exposta no código!
```

✅ **FAÇA ISSO:**
```javascript
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY; // Chave em variável de ambiente
```

### 2. CONFIGURAR VARIÁVEIS DE AMBIENTE NO VERCEL

**Passo a passo:**
1. Acesse seu projeto no Vercel
2. Vá em **Settings** → **Environment Variables**
3. Adicione cada variável:
   - Nome: `VITE_SHEET_ID`
   - Valor: `1tDIlX2_3Fs5kvyU3OT7FLmR_s5o8UV9TJw_-qOgjNrg`
   - Environment: **Production, Preview, Development**

4. Repita para:
   - `VITE_GOOGLE_API_KEY`
   - `VITE_GEMINI_API_KEY`

5. **Redesploy** após adicionar variáveis

### 3. RESTRINGIR API KEYS NO GOOGLE CLOUD

**Para Google Sheets API Key:**
1. Acesse [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Clique na sua API Key
3. Em **Application restrictions**, escolha:
   - **HTTP referrers (web sites)**
   - Adicione: `https://seu-dominio.vercel.app/*`
4. Em **API restrictions**:
   - Selecione **"Restrict key"**
   - Marque apenas **Google Sheets API**
5. Salve

**Para Gemini API Key:**
1. Acesse [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Configure restrições semelhantes

### 4. ALTERAR CREDENCIAIS DE LOGIN

No arquivo `src/App.jsx`, procure:
```javascript
if (user === 'admin' && pass === 'clinica2024') {
```

**Altere para credenciais mais seguras:**
```javascript
// Recomendação: Senha forte com letras, números e símbolos
if (user === 'admin' && pass === 'SuaSenhaForte2024!@#') {
```

### 5. PERMISSÕES DA PLANILHA DO GOOGLE SHEETS

**Opção 1: Planilha pública (mais simples)**
- Compartilhar → "Qualquer pessoa com o link pode **visualizar**"
- ⚠️ Não use "editar", apenas "visualizar"

**Opção 2: Service Account (mais seguro)**
1. Crie uma Service Account no Google Cloud
2. Baixe o arquivo JSON de credenciais
3. Compartilhe a planilha com o email da service account
4. Configure autenticação OAuth no código

### 6. HTTPS E CERTIFICADO SSL

✅ O Vercel já fornece SSL automático  
✅ Seu site terá o cadeado verde (HTTPS)  
✅ Não precisa configurar nada!

### 7. LOGS E MONITORAMENTO

**Nunca registre informações sensíveis:**
```javascript
// ❌ NÃO FAÇA:
console.log('API Key:', apiKey);

// ✅ FAÇA:
console.log('API chamada com sucesso');
```

**Configure alertas de erro no Vercel:**
1. Vá em **Settings** → **Integrations**
2. Adicione **Sentry** ou **LogRocket**

### 8. GITIGNORE - ARQUIVOS QUE NUNCA DEVEM IR PARA O GIT

O arquivo `.gitignore` já está configurado para proteger:
```
.env              # Suas chaves de API
.env.local        # Configurações locais
.env.production   # Configurações de produção
node_modules      # Dependências
dist              # Build de produção
```

### 9. BACKUP DE SEGURANÇA

**Antes de fazer mudanças importantes:**
```bash
# Fazer backup do código
git add .
git commit -m "Backup antes de mudanças"
git push

# Fazer backup das variáveis de ambiente
vercel env pull .env.backup
```

### 10. CHECKLIST DE SEGURANÇA FINAL

Antes de considerar o deploy seguro:

- [ ] Arquivo `.env` NÃO está no Git
- [ ] Chaves de API configuradas como variáveis de ambiente no Vercel
- [ ] API Keys restritas no Google Cloud (HTTP referrers)
- [ ] Credenciais de login alteradas
- [ ] Planilha do Google Sheets com permissões corretas
- [ ] HTTPS ativo (cadeado verde no navegador)
- [ ] Logs não expõem informações sensíveis
- [ ] `.gitignore` configurado corretamente
- [ ] Backup do código feito
- [ ] Alertas de erro configurados (opcional)

---

## 🚨 O QUE FAZER SE VOCÊ EXPÔS UMA CHAVE

1. **Regenere imediatamente** a chave no Google Cloud
2. **Revogue** a chave antiga
3. **Atualize** as variáveis de ambiente no Vercel
4. **Redesploy** a aplicação
5. **Verifique** se a chave antiga não está em nenhum commit do Git

---

## 📚 RECURSOS ADICIONAIS

- [Vercel Security Best Practices](https://vercel.com/docs/security)
- [Google Cloud API Security](https://cloud.google.com/docs/security)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

---

**🔒 Mantenha seus dados e sua aplicação seguros!**
