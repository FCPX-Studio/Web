# syntax=docker/dockerfile:1

# Built in CI (.github/workflows/deploy.yml), never on the VPS: `next build` needs ~2 GB of RAM.
# Runs as the `web` service of the FCPX-Studio/deploy stack, behind Caddy.

# ---- Dependencies: cached until package-lock.json changes ----
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ---- Build ----
FROM node:22-alpine AS builder
WORKDIR /app

# NEXT_PUBLIC_* are inlined into the browser bundle at build time: they can't be changed at runtime.
# None of them is secret (the Paddle client token is public by design).
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_DOWNLOAD_URL
ARG NEXT_PUBLIC_MEDIA_URL
ARG NEXT_PUBLIC_PADDLE_CLIENT_TOKEN
ARG NEXT_PUBLIC_PADDLE_ENVIRONMENT
ARG NEXT_PUBLIC_GA_ID
# Read at build time to prerender the product pages (generateStaticParams). The build fails if
# DataAPI doesn't answer, rather than publishing an empty catalog. At runtime env/web.env sets it again
ARG DATA_API_URL

ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    NEXT_PUBLIC_DOWNLOAD_URL=$NEXT_PUBLIC_DOWNLOAD_URL \
    NEXT_PUBLIC_MEDIA_URL=$NEXT_PUBLIC_MEDIA_URL \
    NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=$NEXT_PUBLIC_PADDLE_CLIENT_TOKEN \
    NEXT_PUBLIC_PADDLE_ENVIRONMENT=$NEXT_PUBLIC_PADDLE_ENVIRONMENT \
    NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID \
    DATA_API_URL=$DATA_API_URL \
    NEXT_TELEMETRY_DISABLED=1

COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- Runtime: the standalone server only (no node_modules, no sources) ----
FROM node:22-alpine
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# The `node` user (uid 1000) of the base image, as the other services' appuser.
# .next must be writable: Next.js keeps its cache there
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
USER node

EXPOSE 3000

CMD ["node", "server.js"]
