# ✅ CHECKLIST DE DEPLOY - HUB INTELIGENTE DLINEA

Use esta lista para garantir que nada foi esquecido!

---

## 📦 FASE 1: PREPARAÇÃO

- [ ] ✅ Baixei o arquivo `hub-inteligente-completo.tar.gz`
- [ ] ✅ Extraí os arquivos em uma pasta
- [ ] ✅ Tenho o Node.js instalado (verificar: `node -v`)
- [ ] ✅ Tenho uma conta no Vercel
- [ ] ✅ Tenho acesso à planilha do Google Sheets

---

## 🔑 FASE 2: CHAVES DE API

- [ ] ✅ Obtive a Google Sheets API Key
- [ ] ✅ Obtive a Google Gemini API Key
- [ ] ✅ Configurei permissões da planilha (pública ou compartilhada)
- [ ] ✅ Testei a API Key (abri a URL de teste no navegador)
- [ ] ✅ Restrições de API configuradas no Google Cloud (opcional)

**URLs de teste:**
```
https://sheets.googleapis.com/v4/spreadsheets/SEU_SHEET_ID?key=SUA_API_KEY
```

---

## 💻 FASE 3: CONFIGURAÇÃO LOCAL

- [ ] ✅ Abri o terminal na pasta do projeto
- [ ] ✅ Executei `npm install`
- [ ] ✅ Copiei `.env.example` para `.env`
- [ ] ✅ Editei o `.env` com minhas chaves
- [ ] ✅ Testei localmente com `npm run dev`
- [ ] ✅ Verifiquei que os dados carregam corretamente
- [ ] ✅ Testei login (admin / clinica2024)

---

## 🚀 FASE 4: DEPLOY NO VERCEL

### Método CLI (Terminal)
- [ ] ✅ Instalei Vercel CLI (`npm install -g vercel`)
- [ ] ✅ Fiz login (`vercel login`)
- [ ] ✅ Executei `vercel` (deploy de teste)
- [ ] ✅ Testei a URL de preview
- [ ] ✅ Executei `vercel --prod` (deploy final)

### Método Web (Dashboard)
- [ ] ✅ Acessei vercel.com/new
- [ ] ✅ Fiz upload da pasta do projeto
- [ ] ✅ Configurei as variáveis de ambiente
- [ ] ✅ Iniciei o deploy

---

## 🔧 FASE 5: CONFIGURAÇÃO DO VERCEL

- [ ] ✅ Adicionei `VITE_SHEET_ID` nas variáveis de ambiente
- [ ] ✅ Adicionei `VITE_GOOGLE_API_KEY` nas variáveis de ambiente
- [ ] ✅ Adicionei `VITE_GEMINI_API_KEY` nas variáveis de ambiente
- [ ] ✅ Marquei todas as opções (Production, Preview, Development)
- [ ] ✅ Salvei as configurações
- [ ] ✅ Fiz redesploy após adicionar variáveis

---

## ✨ FASE 6: TESTES EM PRODUÇÃO

- [ ] ✅ Site carrega sem erros
- [ ] ✅ HTTPS ativo (cadeado verde)
- [ ] ✅ Login funciona
- [ ] ✅ Dados da planilha aparecem
- [ ] ✅ Seletor de meses funciona
- [ ] ✅ Botão "Sincronizar" funciona
- [ ] ✅ Abas (Overview, Cashflow, Transações) funcionam
- [ ] ✅ Análise IA funciona (se configurada)
- [ ] ✅ Layout responsivo no celular
- [ ] ✅ Sem erros no Console do navegador (F12)

---

## 🔐 FASE 7: SEGURANÇA

- [ ] ✅ Arquivo `.env` NÃO está no Git
- [ ] ✅ Chaves de API configuradas apenas como variáveis de ambiente
- [ ] ✅ API Keys restritas no Google Cloud (opcional)
- [ ] ✅ Planilha com permissões corretas (apenas visualização)
- [ ] ✅ Credenciais de login alteradas (opcional)
- [ ] ✅ Logs não expõem informações sensíveis

---

## 📱 FASE 8: COMPARTILHAMENTO

- [ ] ✅ Copiei a URL do site (ex: seu-projeto.vercel.app)
- [ ] ✅ Testei a URL em modo anônimo
- [ ] ✅ Compartilhei com a equipe
- [ ] ✅ Documentei as credenciais de acesso
- [ ] ✅ Configurei domínio personalizado (opcional)

---

## 🔄 FASE 9: BACKUP E MANUTENÇÃO

- [ ] ✅ Fiz backup do código
- [ ] ✅ Salvei as variáveis de ambiente em local seguro
- [ ] ✅ Documentei o processo de deploy
- [ ] ✅ Configurei alertas de erro (opcional)
- [ ] ✅ Agendei revisão periódica de segurança

---

## 🐛 RESOLUÇÃO DE PROBLEMAS

### ❌ Site não carrega dados
- [ ] Verifiquei variáveis de ambiente no Vercel
- [ ] Testei API Key manualmente no navegador
- [ ] Confirme que planilha está compartilhada
- [ ] Verifiquei Console do navegador (F12)

### ❌ Erro de autenticação
- [ ] Regenerei a API Key no Google Cloud
- [ ] Atualizei variáveis de ambiente no Vercel
- [ ] Fiz redesploy após atualizar

### ❌ Build falhou
- [ ] Revisei logs de erro no Vercel
- [ ] Verifiquei se `vercel.json` está correto
- [ ] Confirme que todas as dependências estão no `package.json`

---

## 🎉 DEPLOY CONCLUÍDO!

Se todos os itens estão marcados, **parabéns!** 🎊

Seu sistema financeiro está online e funcionando!

**Próximos passos:**
1. Monitorar logs nos primeiros dias
2. Coletar feedback da equipe
3. Planejar melhorias futuras
4. Considerar adicionar funcionalidades

---

**📞 Precisa de ajuda?**
- Revise o `DEPLOY-GUIDE.md`
- Consulte o `SECURITY.md`
- Verifique a documentação do Vercel

**✨ Boa sorte com seu projeto!**
