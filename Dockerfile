# Build frontend
FROM node:22-bookworm-slim AS frontend-build
WORKDIR /app
COPY package.json package-lock.json ./
COPY frontend/package.json ./frontend/
COPY backend/package.json ./backend/
RUN npm ci --workspace=sturdy-frontend --include-workspace-root
COPY frontend ./frontend
RUN npm run build -w sturdy-frontend

# Install backend deps + generate Prisma client
FROM node:22-bookworm-slim AS backend-deps
WORKDIR /app
RUN apt-get update -y && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
COPY package.json package-lock.json ./
COPY frontend/package.json ./frontend/
COPY backend/package.json ./backend/
RUN npm ci --workspace=sturdy-backend --include-workspace-root --omit=dev
COPY backend ./backend
WORKDIR /app/backend
RUN npx prisma generate

# Runtime image
FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=4000
RUN apt-get update -y && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=backend-deps /app/node_modules ./node_modules
COPY --from=backend-deps /app/backend ./backend
COPY --from=backend-deps /app/package.json ./package.json
COPY --from=frontend-build /app/frontend/dist ./frontend/dist
WORKDIR /app/backend
EXPOSE 4000
CMD ["sh", "-c", "npx prisma migrate deploy && npx tsx src/index.ts"]
