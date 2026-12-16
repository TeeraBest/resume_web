#!/bin/sh
set -e

echo "Applying database migrations..."
npx prisma migrate deploy

if [ "${SEED_DATABASE:-false}" = "true" ]; then
  echo "Seeding database with mock data..."
  npx prisma db seed
fi

echo "Starting backend..."
exec node dist/main.js
