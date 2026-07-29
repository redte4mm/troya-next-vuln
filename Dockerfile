FROM node:20-bookworm-slim

# openssl untuk Prisma engine
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY . .
RUN npm install --no-audit --no-fund
RUN npx prisma generate
RUN npm run build

EXPOSE 8985

# Tunggu DB siap -> buat skema -> seed -> start.
CMD ["sh", "-c", "for i in $(seq 1 40); do npx prisma db push --skip-generate --accept-data-loss && break; echo 'menunggu database...'; sleep 3; done; npx tsx prisma/seed.ts || true; npm run start"]
