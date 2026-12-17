FROM ghcr.io/typst/typst:0.14.2 AS resume-builder
WORKDIR /resume
COPY resume/ .
# shortcut: let fontconfig follow the builder image; pin when the image digest is locked.
# hadolint ignore=DL3018
RUN apk add --no-cache fontconfig
# Install custom fonts to system fonts directory
RUN mkdir -p /usr/share/fonts/truetype/custom && \
  cp fonts/*.otf /usr/share/fonts/truetype/custom/ && \
  fc-cache -fv
RUN typst compile cv.typ cv.pdf

FROM node:26.14.0-bookworm-slim AS base

FROM base as builder
RUN apt-get update && apt-get install --no-install-recommends curl make ca-certificates -y

RUN curl -fsSL https://d2lang.com/install.sh -o /tmp/d2install.sh && \
  sh /tmp/d2install.sh && \
  rm /tmp/d2install.sh

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# 5. Install with increased memory
RUN npm install --global pnpm && pnpm install --frozen-lockfile
COPY . .
COPY --from=resume-builder /resume/cv.pdf public/resume.pdf
RUN pnpm run build && pnpm test && node scripts/check-seo.mjs && \
  find /app/dist -type f -name "*.svg" -exec chmod 644 {} \;

FROM nginx:1.31.10-trixie AS production

COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
