# syntax=docker/dockerfile:1

# Pinned to the build host's own architecture. This stage only emits
# architecture-independent static files, so emulating it for a foreign target
# would spend minutes of QEMU-ed npm and vite to produce an identical dist/.
FROM --platform=$BUILDPLATFORM node:26.13.1-alpine3.24@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS builder

WORKDIR /usr/local/src/realm-website

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build


FROM nginx:1.31.4-alpine3.24@sha256:db35bfc6b2951e7f8a72db5db120288c127ffaeeb4a6d4b95a26fead017d5913 AS runtime

# The base image ships openssl 3.5.7-r0, which trivy flags HIGH for
# CVE-2026-14456; alpine 3.24 already carries the fix. Drop this upgrade once
# the upstream nginx image rebuilds on 3.5.8-r0 or later.
# renovate: datasource=repology depName=alpine_3_24/openssl versioning=loose
RUN apk add --no-cache --upgrade libcrypto3=3.5.8-r0 libssl3=3.5.8-r0 \
 && addgroup --system --gid 65532 realm \
 && adduser  --system --uid 65532 --ingroup realm \
      --home /var/lib/realm --shell /sbin/nologin --disabled-password realm

COPY docker/nginx.conf /etc/nginx/nginx.conf

# Serve from our own directory rather than /usr/share/nginx/html: the base
# image's default 50x.html lives there and would be served alongside the app.
COPY --from=builder --chown=realm:realm \
     /usr/local/src/realm-website/dist /var/lib/realm/html

USER 65532:65532

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD ["wget", "--quiet", "--spider", "http://127.0.0.1:8080/healthz"]

ENTRYPOINT ["nginx", "-g", "daemon off;"]
