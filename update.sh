#!/bin/bash
set -e

BRANCH="dev"
CONTAINER_NAME="api" # altere para o nome real do container da sua API

echo "📥 Atualizando branch $BRANCH..."
git pull origin $BRANCH

echo "📦 Instalando dependências..."
npm install

echo "🐳 Subindo Docker..."
docker compose up -d --build

# Espera um pouco para o container iniciar
echo "⏳ Aguardando inicialização do container..."
sleep 5

# Verifica se o container está rodando
if [ "$(docker ps -q -f name=$CONTAINER_NAME)" ]; then
  echo "✅ Container $CONTAINER_NAME rodando com sucesso!"
else
  echo "⚠️ Container $CONTAINER_NAME não subiu! Tentando reset:docker..."
  npm run reset:docker
fi
