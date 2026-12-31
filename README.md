# websiste

[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/therealm-tech/websiste/badge)](https://scorecard.dev/viewer/?uri=github.com/therealm-tech/websiste)

The THEREALM marketing site: a static single-page app served by nginx and
packaged as a container image for Kubernetes.

## Description

A bilingual (EN/FR) single-page marketing site, in a light and a dark theme,
built with Vite, React, TypeScript and Tailwind / shadcn-ui. Both preferences
follow the reader's browser by default and are remembered on their machine. It
is entirely static: the app is compiled to files at build time and nginx serves
them.

The repository also carries everything needed to ship it: a `Dockerfile`
producing a non-root, read-only-filesystem image, a Helm chart to deploy it,
and GitHub Actions workflows that lint, build, scan and release both.

It ships its own Helm chart in [charts/therealm-website](charts/therealm-website),
which is versioned and released independently of the application.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the design and the reasoning behind
it.

## Getting started

### Prerequisites

- [mise](https://mise.jdx.dev/installing-mise.html), which installs Node.js
  and the other tools
- Docker ≥ 25 with Buildx, to build the image

### Installation

```sh
git clone git@github.com:therealm-tech/websiste.git
```

```sh
cd websiste
```

```sh
mise trust
```

```sh
mise install
```

```sh
task setup
```

### Configuration

The app takes no configuration. It is compiled to static files at build time,
so anything environment-specific has to be baked in by rebuilding.

The image it produces exposes this runtime contract, which a deployment has to
honour:

| Property | Value |
| --- | --- |
| Listen port | `8080`, plain HTTP — terminate TLS at the ingress |
| Health endpoint | `GET /healthz` → `200 ok` |
| User | `65532:65532`, non-root |
| Root filesystem | read-only, with a writable `/tmp` (an `emptyDir` is enough) |
| Document root | `/var/lib/realm/html` |

### Usage

Development server with hot reload, on <http://localhost:8080>:

```sh
task run
```

Production build into `dist/`, then a local preview of it:

```sh
task build
```

```sh
npm run preview
```

Build the image and run it the way Kubernetes will:

```sh
task image
```

```sh
docker run --rm -p 8080:8080 \
  --read-only --tmpfs /tmp \
  --cap-drop ALL --security-opt no-new-privileges \
  therealm-website:local
```

Scan it before pushing:

```sh
trivy image --severity HIGH,CRITICAL --exit-code 1 therealm-website:local
```

### Deployment

Deploy with the chart. It is published as an OCI artifact and defaults to the
image tag matching its own `appVersion`:

```sh
helm install therealm-website oci://ghcr.io/therealm-tech/charts/therealm-website \
  --version 0.2.0 \
  --namespace therealm --create-namespace \
  --set ingress.enabled=true \
  --set ingress.className=nginx \
  --set 'ingress.hosts[0].host=therealm.tech' \
  --set 'ingress.hosts[0].paths[0].path=/' \
  --set 'ingress.hosts[0].paths[0].pathType=Prefix'
```

The image and the chart carry a provenance attestation, which proves this
repository's CI built them. With the [GitHub CLI](https://cli.github.com),
check the image, by the version you deploy:

```sh
gh attestation verify oci://ghcr.io/therealm-tech/websiste:<version> --repo therealm-tech/websiste
```

and the chart:

```sh
gh attestation verify oci://ghcr.io/therealm-tech/charts/therealm-website:<version> --repo therealm-tech/websiste
```

Each release page also has the image's SBOM, in CycloneDX, and its attestation
as a Sigstore bundle.

Every value is documented in the chart's own
[README](charts/therealm-website/README.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
