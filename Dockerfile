# syntax=docker/dockerfile:1

# Pinned to the build host's own architecture. This stage only emits
# architecture-independent static files, so emulating it for a foreign target
# would spend minutes of emulated npm and vite to produce an identical dist/.
FROM --platform=$BUILDPLATFORM node:26.15.1-alpine3.24@sha256:dd6f241b9c59c6b93629e3b597f4581a834bce342b9834a68cd6cb264abe113f AS builder

WORKDIR /usr/local/src/realm-website

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build


FROM nginx:1.31.11-alpine3.24-slim@sha256:16e1ee2677b0d3bd86f318c5d92e53e77fd84ee60a51313f712b805367059865 AS runtime

# The base image ships busybox 1.37.0-r31, which trivy flags HIGH for
# CVE-2026-124747, CVE-2026-140044 and CVE-2026-38754. Drop this upgrade once
# the upstream nginx image ships 1.37.0-r35 or later.
# renovate: datasource=repology depName=alpine_3_24/busybox versioning=loose
ARG BUSYBOX_VERSION=1.37.0-r35
RUN apk add --no-cache --upgrade \
      busybox="${BUSYBOX_VERSION}" \
      busybox-binsh="${BUSYBOX_VERSION}" \
      ssl_client="${BUSYBOX_VERSION}" \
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
