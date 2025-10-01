#!/bin/bash
set -e

echo "🚨 Apagando migrações antigas..."
rm -rf prisma/migrations

echo "📦 Gerando nova migração (vai falhar porque não existem migrações)..."
npx prisma migrate dev -n init || true

echo "🔄 Resetando banco..."
npx prisma migrate reset --force

echo "🛠️ Gerando migração novamente..."
npx prisma migrate dev -n db

echo "🐳 Subindo containers com Docker..."
docker compose up -d --build

echo "✅ Processo finalizado!"
