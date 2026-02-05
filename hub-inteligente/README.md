# 🦷 Hub Inteligente DLINEA

Sistema de Gestão Financeira para Clínica Odontológica integrado com Google Sheets e AI.

## 🚀 Deploy Rápido no Vercel

### Opção 1: Deploy via Vercel CLI (Recomendado)

1. **Instalar Vercel CLI**:
```bash
npm install -g vercel
```

2. **Fazer login**:
```bash
vercel login
```

3. **Deploy**:
```bash
cd hub-inteligente
vercel
```

4. **Configurar variáveis de ambiente** no dashboard do Vercel:
   - `VITE_SHEET_ID` - ID da planilha Google Sheets
   - `VITE_GOOGLE_API_KEY` - Chave da API do Google
   - `VITE_GEMINI_API_KEY` - Chave da API do Gemini

5. **Deploy em produção**:
```bash
vercel --prod
```

### Opção 2: Deploy via GitHub + Vercel Dashboard

1. **Criar repositório no GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/seu-usuario/hub-inteligente.git
git push -u origin main
```

2. **Importar no Vercel**:
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "New Project"
   - Importe o repositório do GitHub
   - Configure as variáveis de ambiente
   - Clique em "Deploy"

## 🔧 Desenvolvimento Local

1. **Instalar dependências**:
```bash
npm install
```

2. **Configurar variáveis de ambiente**:
```bash
cp .env.example .env
# Edite o arquivo .env com suas chaves
```

3. **Iniciar servidor de desenvolvimento**:
```bash
npm run dev
```

## 📦 Tecnologias

- **React 18** - Interface
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones
- **Google Sheets API** - Dados
- **Google Gemini AI** - Análises inteligentes

## 🔐 Segurança

- ⚠️ **NUNCA** comite o arquivo `.env` no Git
- Use variáveis de ambiente para todas as chaves sensíveis
- Configure as variáveis de ambiente diretamente no Vercel

## 📱 Credenciais de Login

- **Usuário**: admin
- **Senha**: clinica2024

## 🎯 Funcionalidades

✅ Dashboard financeiro completo  
✅ Integração com Google Sheets em tempo real  
✅ Análise de receitas e despesas  
✅ Histórico de movimentações  
✅ Conselhos financeiros com IA (Gemini)  
✅ Visualização por mês  
✅ Interface responsiva e moderna  

## 📄 Licença

Proprietário - DLINEA Clínica Odontológica
