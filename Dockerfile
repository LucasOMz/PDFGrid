# syntax=docker/dockerfile:1
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --ignore-scripts --no-audit --no-fund

COPY next.config.js postcss.config.js tsconfig.json .htaccess ./
COPY messages ./messages
COPY public ./public
COPY scripts ./scripts
COPY src ./src
ARG BASE_PATH=""
ARG APP_VERSION=""
ARG PDFGRID_BUILD_WORKERS=3
ARG NEXT_PUBLIC_SITE_URL="http://localhost:8080"
ARG NEXT_PUBLIC_RELEASE_REPOSITORY=""
ARG NEXT_PUBLIC_CONTACT_EMAIL=""
ARG NEXT_PUBLIC_SOCIAL_URL=""
ENV BASE_PATH=$BASE_PATH \
    NEXT_PUBLIC_BASE_PATH=$BASE_PATH \
    APP_VERSION=$APP_VERSION \
    PDFGRID_BUILD_WORKERS=$PDFGRID_BUILD_WORKERS \
    NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_RELEASE_REPOSITORY=$NEXT_PUBLIC_RELEASE_REPOSITORY \
    NEXT_PUBLIC_CONTACT_EMAIL=$NEXT_PUBLIC_CONTACT_EMAIL \
    NEXT_PUBLIC_SOCIAL_URL=$NEXT_PUBLIC_SOCIAL_URL \
    NEXT_PUBLIC_DIRECT_ASSETS=true \
    NEXT_TELEMETRY_DISABLED=1 \
    DOCKER_BUILD=true
# Empty routing files let Nginx resolve paths backed by gzip-only assets.
RUN --mount=type=cache,target=/app/.next/cache \
    node -e 'const p = process.env.BASE_PATH; if (p && !/^(\/[a-zA-Z0-9_-]+)+$/.test(p)) throw new Error("Invalid BASE_PATH");' \
    && npm run build \
    && mkdir -p "/site${BASE_PATH}" \
    && mv out/* "/site${BASE_PATH}/" \
    && if [ -n "$BASE_PATH" ]; then cp "/site${BASE_PATH}/404.html" /site/404.html; fi \
    && find /site -type f \( -name '*.html' -o -name '*.txt' \) -size +1024c \
       -exec sh -c 'for file do gzip -f "$file" && touch "$file" || exit 1; done' sh {} +

FROM nginx:stable-alpine AS production
LABEL org.opencontainers.image.title="PDFGrid" \
      org.opencontainers.image.description="Self-hosted, browser-based PDF tools" \
      org.opencontainers.image.licenses="AGPL-3.0"

RUN rm /usr/share/nginx/html/index.html /usr/share/nginx/html/50x.html
COPY docker/nginx-main.conf /etc/nginx/nginx.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY security-headers.conf /etc/nginx/security-headers.conf
COPY LICENSE /usr/share/licenses/pdfgrid/LICENSE
COPY --from=build /site/ /usr/share/nginx/html/

USER nginx
RUN nginx -t
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
ENTRYPOINT ["nginx"]
CMD ["-g", "daemon off;"]
