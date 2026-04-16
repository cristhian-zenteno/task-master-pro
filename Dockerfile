FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --registry=https://registry.npmjs.org/ --no-audit --fund=false \
  || (echo "npm ci failed; printing npm debug logs" && cat /root/.npm/_logs/*-debug-0.log && exit 1)

FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate && npm run build

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser
EXPOSE 3000
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
