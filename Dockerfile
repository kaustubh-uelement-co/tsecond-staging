# Multi-stage Dockerfile for Next.js 14 app
# Builds the app and runs it with `next start` in production mode.

# --- Install dependencies (including dev for build) ---
FROM node:20-bullseye-slim AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# --- Build the application ---
FROM node:20-bullseye-slim AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Ensure environment variable for any build-time needs
ENV NODE_ENV=production
RUN npm run build

# --- Production image ---
FROM node:20-bullseye-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copy package files and install only production deps
COPY package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# Copy built Next.js output and public assets
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.mjs ./next.config.mjs
COPY --from=builder /app/next-env.d.ts ./next-env.d.ts
# If your build produces other output directories (like .vercel_build_output),
# copy them explicitly here. Omit or add lines as needed for your setup.

# Expose the port Cloud Run expects (can be overridden by PORT env)
ENV PORT=8080
EXPOSE 8080

# Use the npm start script which runs `next start` as declared in package.json
CMD ["npm", "start"]
