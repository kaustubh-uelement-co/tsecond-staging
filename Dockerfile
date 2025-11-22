# --- Dependencies stage ---
FROM node:22-bookworm-slim AS deps
WORKDIR /app

RUN npm install -g npm@latest && npm cache clean --force

COPY package*.json ./
RUN npm ci

# --- Build stage ---
FROM node:22-bookworm-slim AS builder
WORKDIR /app

# Build-time environment variables
ARG NEXT_PUBLIC_API_BASE_URL
ARG NEXT_PUBLIC_INTERNAL_SECRET
ARG NEXT_PUBLIC_RECAPTCHA_SITE_KEY

ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL
ENV NEXT_PUBLIC_INTERNAL_SECRET=$NEXT_PUBLIC_INTERNAL_SECRET
ENV NEXT_PUBLIC_RECAPTCHA_SITE_KEY=$NEXT_PUBLIC_RECAPTCHA_SITE_KEY
ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# --- Production stage ---
FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

# Security updates and envsubst for runtime env injection
RUN apt-get update && apt-get upgrade -y && \
    apt-get install -y --no-install-recommends gettext-base && \
    rm -rf /var/lib/apt/lists/*

# Install production dependencies
COPY package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# Copy Next.js build output
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.mjs ./next.config.mjs
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs && \
    chown -R nextjs:nodejs /app

USER nextjs

# Expose port for Cloud Run
ENV PORT=8080
EXPOSE 8080

# Start Next.js production server
ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["npm", "start"]
