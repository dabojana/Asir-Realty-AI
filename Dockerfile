FROM node:20-alpine AS builder
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY artifacts/api-server/package.json ./artifacts/api-server/
COPY artifacts/aseer-real-estate/package.json ./artifacts/aseer-real-estate/
COPY lib/ ./lib/
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm --filter ./artifacts/aseer-real-estate build
RUN pnpm --filter ./artifacts/api-server build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/artifacts/api-server/dist ./dist
COPY --from=builder /app/artifacts/aseer-real-estate/dist/public ./public

EXPOSE 3000
CMD ["node", "dist/index.mjs"]
