#!/bin/bash

echo "🚀 Iniciando deploy do Hub Inteligente DLINEA..."
echo ""

# Verificar se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Instale em: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js detectado: $(node -v)"
echo ""

# Instalar dependências
echo "📦 Instalando dependências..."
npm install
echo ""

# Verificar se o arquivo .env existe
if [ ! -f .env ]; then
    echo "⚠️  Arquivo .env não encontrado!"
    echo "📝 Criando .env a partir do .env.example..."
    cp .env.example .env
    echo ""
    echo "⚠️  IMPORTANTE: Edite o arquivo .env com suas chaves de API antes de continuar!"
    echo ""
    read -p "Pressione ENTER após configurar o arquivo .env..."
fi

# Perguntar método de deploy
echo ""
echo "Escolha o método de deploy:"
echo "1) Deploy via Vercel CLI (recomendado)"
echo "2) Testar localmente primeiro"
echo "3) Criar build de produção"
echo ""
read -p "Digite sua escolha (1, 2 ou 3): " choice

case $choice in
    1)
        echo ""
        echo "🔧 Verificando Vercel CLI..."
        if ! command -v vercel &> /dev/null; then
            echo "📥 Instalando Vercel CLI..."
            npm install -g vercel
        fi
        echo ""
        echo "🚀 Iniciando deploy no Vercel..."
        echo "⚠️  Não esqueça de configurar as variáveis de ambiente no dashboard do Vercel!"
        vercel
        ;;
    2)
        echo ""
        echo "🧪 Iniciando servidor local..."
        echo "📱 Acesse: http://localhost:5173"
        npm run dev
        ;;
    3)
        echo ""
        echo "🏗️  Criando build de produção..."
        npm run build
        echo ""
        echo "✅ Build criado na pasta 'dist'!"
        echo "💡 Para testar: npm run preview"
        ;;
    *)
        echo "❌ Opção inválida!"
        exit 1
        ;;
esac
