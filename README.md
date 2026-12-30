# websiste

The THEREALM marketing site: a static single-page app served by nginx and
packaged as a container image for Kubernetes.

## Description

A bilingual (EN/FR) single-page marketing site, in a light and a dark theme,
built with Vite, React, TypeScript and Tailwind / shadcn-ui. Both preferences
follow the reader's browser by default and are remembered on their machine. It is entirely static — there is no
backend, no database and no runtime configuration; the app is compiled to
files at build time and nginx serves them.

The repository also carries everything needed to ship it: a `Dockerfile`
producing a non-root, read-only-filesystem image, a Helm chart to deploy it,
and GitHub Actions workflows that lint, build, scan and release both.

It ships its own Helm chart in [charts/therealm-website](charts/therealm-website),
which is versioned and released independently of the application.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the design and the reasoning behind
it.

## Getting started

### Prerequisites

- Node.js ≥ 22 and npm
- Docker ≥ 25 with Buildx, to build the image
- `pre-commit`, `hadolint`, `trivy`, `helm`, `helm-docs` and `shellcheck`, to
  run the quality gate

```sh
brew install pre-commit hadolint trivy helm norwoodj/tap/helm-docs shellcheck
```

### Installation

```sh
git clone git@github.com:therealm-tech/websiste.git
cd websiste
npm ci
pre-commit install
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
npm run dev
```

Production build into `dist/`, then a local preview of it:

```sh
npm run build
npm run preview
```

Build the image and run it the way Kubernetes will:

```sh
docker build -t therealm-website:local .
docker run --rm -p 8080:8080 \
  --read-only --tmpfs /tmp \
  --cap-drop ALL --security-opt no-new-privileges \
  therealm-website:local
```

Scan it before pushing:

```sh
trivy image --severity HIGH,CRITICAL --exit-code 1 therealm-website:local
```

### Testing

The whole gate — lint, type-check, unit tests, image and chart checks:

```sh
pre-commit run --all-files
```

Individual checks, when the full gate is too slow:

```sh
npm test              # vitest, once
npm run test:watch    # vitest, watching
npm run lint
npx tsc --noEmit
hadolint Dockerfile
helm lint charts/therealm-website
```

The suite covers the parts with logic in them: the two translation catalogues
staying in step, the language and theme switches persisting, and the deployment
and community sections rendering the tools and projects they claim to. The
rendered page itself is not snapshotted — see [ARCHITECTURE.md](ARCHITECTURE.md#limitations).

### Deployment

Deploy with the chart. It is published as an OCI artifact and defaults to the
image tag matching its own `appVersion`:

```sh
helm install therealm-website oci://ghcr.io/therealm-tech/charts/therealm-website \
  --namespace therealm --create-namespace \
  --set ingress.enabled=true \
  --set ingress.className=nginx \
  --set 'ingress.hosts[0].host=therealm.tech' \
  --set 'ingress.hosts[0].paths[0].path=/' \
  --set 'ingress.hosts[0].paths[0].pathType=Prefix'
```

Every value is documented in the chart's own
[README](charts/therealm-website/README.md).

The application and the chart release independently, each cut by
`scripts/release.sh`. It bumps the version the repository stores, commits it,
and creates the tag CI publishes from:

```sh
scripts/release.sh 1.2.3          # package.json + tag v1.2.3
scripts/release.sh --chart 0.2.0  # Chart.yaml version + appVersion + tag chart-0.2.0
```

`--chart` pins `appVersion` to the most recent `v*` tag, so a chart release
targets the newest application release by default; pass `--app-version` to pin
a different one. `--dry-run` reports what would change without touching
anything.

Pushing the tag is what publishes, so the script asks before doing it. Decline
and the release stays on your machine, with the push command printed for later.

To publish an image without cutting a release, run the `build` workflow
manually with `push: true`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
