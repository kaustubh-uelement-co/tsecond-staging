# Multi-stage Dockerfile for Next.js (SSR) app using Node 22
# Builds the app in a builder stage and runs it with `next start` in production.

# --- Dependencies stage ---
## Use Debian Bookworm (newer) to avoid known Bullseye CVEs (db5.3, zlib)
FROM node:22-bookworm-slim AS deps
WORKDIR /app

# Update npm and ensure patch-package is available for postinstall scripts
RUN npm install -g npm@latest && npm cache clean --force
RUN npm install -g patch-package@latest

# Copy package files and install all deps (including dev) needed for build
COPY package*.json ./
RUN npm ci

# --- Build stage ---
FROM node:22-bookworm-slim AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Ensure next-env.d.ts exists so final stage COPY won't fail (no-op if present)
RUN [ -f next-env.d.ts ] || touch next-env.d.ts

# Enforce case-sensitivity during build to catch path issues early
ENV NODE_ENV=production
ENV NEXT_FORCE_CASE_SENSITIVITY=true

# Build the Next.js app
RUN npm run build || (echo "Build failed. See logs above for errors." && exit 1)

# --- Production (runner) stage ---
FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

# Apply OS-level security updates (fix Debian CVEs like db5.3 / zlib)
RUN apt-get update \
	&& apt-get upgrade -y --no-install-recommends \
	&& rm -rf /var/lib/apt/lists/*

# Copy package files and install only production deps
COPY package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# Copy built Next.js output and public assets
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.mjs ./next.config.mjs
COPY --from=builder /app/next-env.d.ts ./next-env.d.ts

# Expose port for Cloud Run
ENV PORT=8080
EXPOSE 8080

# Start the Next.js production server
CMD ["npm", "start"]
