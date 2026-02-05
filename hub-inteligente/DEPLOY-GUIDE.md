# 🎯 GUIA COMPLETO DE DEPLOY - HUB INTELIGENTE DLINEA

## 📋 O QUE VOCÊ PRECISA

✅ **Conta no Vercel** (gratuita) - [https://vercel.com](https://vercel.com)  
✅ **Conta no GitHub** (opcional, mas recomendado)  
✅ **Node.js instalado** (baixe em [nodejs.org](https://nodejs.org))  
✅ **Suas chaves de API do Google**

---

## 🚀 MÉTODO 1: DEPLOY RÁPIDO (5 minutos)

### **Passo 1: Baixar o projeto**
Faça o download do arquivo `hub-inteligente-deploy.tar.gz` e extraia em uma pasta.

### **Passo 2: Abrir terminal na pasta**
- **Windows**: Shift + Clique direito na pasta → "Abrir janela do PowerShell aqui"
- **Mac/Linux**: Clique direito → "Abrir no Terminal"

### **Passo 3: Instalar dependências**
```bash
npm install
```

### **Passo 4: Configurar API Keys**
Crie um arquivo `.env` na raiz do projeto:
```bash
VITE_SHEET_ID=1tDIlX2_3Fs5kvyU3OT7FLmR_s5o8UV9TJw_-qOgjNrg
VITE_GOOGLE_API_KEY=SUA_CHAVE_GOOGLE_AQUI
VITE_GEMINI_API_KEY=SUA_CHAVE_GEMINI_AQUI
```

### **Passo 5: Testar localmente (opcional)**
```bash
npm run dev
```
Acesse `http://localhost:5173` para testar.

### **Passo 6: Deploy no Vercel**

#### Opção A: Via Vercel CLI (Terminal)
```bash
# Instalar Vercel CLI
npm install -g vercel

# Fazer login
vercel login

# Deploy
vercel
```

#### Opção B: Via Interface Web (Mais fácil)
1. Acesse [vercel.com/new](https://vercel.com/new)
2. Clique em **"+ Add New Project"**
3. Escolha **"Import Git Repository"** ou **"Upload Files"**
4. Faça upload da pasta do projeto
5. Configure as variáveis de ambiente:
   - Clique em **"Environment Variables"**
   - Adicione: `VITE_SHEET_ID`, `VITE_GOOGLE_API_KEY`, `VITE_GEMINI_API_KEY`
6. Clique em **"Deploy"**

---

## 🔐 COMO OBTER AS API KEYS

### **Google Sheets API Key**
1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um projeto novo
3. Ative a **Google Sheets API**
4. Vá em **Credenciais** → **Criar credenciais** → **Chave de API**
5. Copie a chave gerada

### **Google Gemini API Key**
1. Acesse [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Clique em **"Get API Key"**
3. Copie a chave gerada

### **⚠️ IMPORTANTE: Configurar permissões da planilha**
1. Abra sua planilha do Google Sheets
2. Clique em **"Compartilhar"**
3. Altere para **"Qualquer pessoa com o link pode visualizar"**
4. Ou adicione o e-mail da service account (se usar OAuth)

---

## 📦 MÉTODO 2: DEPLOY VIA GITHUB (Recomendado para equipes)

### **Passo 1: Criar repositório no GitHub**
```bash
# Na pasta do projeto
git init
git add .
git commit -m "Initial commit - Hub Inteligente DLINEA"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/hub-inteligente.git
git push -u origin main
```

### **Passo 2: Conectar com Vercel**
1. Acesse [vercel.com/dashboard](https://vercel.com/dashboard)
2. Clique em **"Import Project"**
3. Conecte sua conta do GitHub
4. Selecione o repositório `hub-inteligente`
5. Configure as variáveis de ambiente
6. Clique em **"Deploy"**

### **Vantagens deste método:**
✅ Deploy automático a cada push no GitHub  
✅ Histórico de versões  
✅ Fácil colaboração em equipe  
✅ Rollback instantâneo se algo der errado

---

## 🎨 PERSONALIZAÇÕES COMUNS

### **Mudar cores do tema**
Edite `src/App.jsx` e procure por classes como:
- `bg-blue-600` → cor principal
- `text-emerald-500` → cor de receitas
- `text-rose-500` → cor de despesas

### **Mudar credenciais de login**
Procure no `src/App.jsx`:
```javascript
if (user === 'admin' && pass === 'clinica2024') {
```

### **Adicionar mais meses**
Edite o array `MONTHS` em `src/App.jsx`.

---

## 🐛 RESOLUÇÃO DE PROBLEMAS

### ❌ "API key inválida"
- Verifique se copiou a chave completa
- Confirme se a API está ativada no Google Cloud
- Aguarde 2-3 minutos após criar a chave

### ❌ "Erro ao buscar dados da planilha"
- Verifique o ID da planilha (URL: `sheets/d/SEU_ID/edit`)
- Confirme que a planilha está pública ou compartilhada
- Teste a API manualmente: `https://sheets.googleapis.com/v4/spreadsheets/SEU_ID?key=SUA_CHAVE`

### ❌ "Build failed no Vercel"
- Verifique se todas as variáveis de ambiente foram configuradas
- Confirme que o arquivo `vercel.json` está na raiz
- Revise os logs de erro no dashboard do Vercel

### ❌ "Página em branco após deploy"
- Abra o Console do navegador (F12)
- Verifique erros de CORS ou API
- Confirme que as variáveis de ambiente foram salvas corretamente

---

## 📱 DOMÍNIO PERSONALIZADO

### **Vercel (gratuito):**
Seu app ficará em: `seu-projeto.vercel.app`

### **Domínio próprio:**
1. Compre um domínio (Registro.br, GoDaddy, Namecheap)
2. No Vercel: **Settings** → **Domains**
3. Adicione seu domínio
4. Configure os DNS conforme instruções

---

## 🎯 CHECKLIST FINAL

Antes de considerar o deploy concluído:

- [ ] Site carrega sem erros
- [ ] Login funciona (admin / clinica2024)
- [ ] Dados da planilha aparecem corretamente
- [ ] Seletor de meses funciona
- [ ] Botão "Sincronizar" busca dados atualizados
- [ ] Análise de IA funciona (se configurada)
- [ ] Layout responsivo no mobile
- [ ] HTTPS ativo (cadeado verde)
- [ ] Variáveis de ambiente configuradas
- [ ] Backup do código feito

---

## 💡 PRÓXIMOS PASSOS

Após o deploy bem-sucedido:

1. **Compartilhe o link** com sua equipe
2. **Configure backup automático** dos dados
3. **Adicione Google Analytics** (opcional)
4. **Configure alertas** de erro (Vercel → Integrations → Sentry)
5. **Documente processos** internos de uso

---

## 📞 SUPORTE

Se encontrar problemas:
1. Revise este guia
2. Consulte a [documentação do Vercel](https://vercel.com/docs)
3. Verifique os logs de erro no dashboard
4. Teste em modo desenvolvimento (`npm run dev`) primeiro

---

**✨ Boa sorte com seu deploy! Seu sistema financeiro estará no ar em minutos!**
