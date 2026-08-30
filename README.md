# websiste

The THEREALM marketing site: a static single-page app served by nginx and
packaged as a container image for Kubernetes.

## Description

A bilingual (EN/FR) single-page marketing site built with Vite, React,
TypeScript and Tailwind / shadcn-ui. It is entirely static — there is no
backend, no database and no runtime configuration; the app is compiled to
files at build time and nginx serves them.

The repository also carries everything needed to ship it: a `Dockerfile`
producing a non-root, read-only-filesystem image, and GitHub Actions workflows
that lint, build, scan and release it.

It does **not** contain the Kubernetes manifests or the Helm chart that deploy
the image — those live elsewhere.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the design and the reasoning behind
it.

## Getting started

### Prerequisites

- Node.js ≥ 22 and npm
- Docker ≥ 25 with Buildx, to build the image
- `pre-commit`, `hadolint` and `trivy`, to run the quality gate

```sh
brew install pre-commit hadolint trivy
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

There is no test suite yet — see [ARCHITECTURE.md](ARCHITECTURE.md#limitations).
The quality gate is lint and type-check:

```sh
pre-commit run --all-files
```

Individual checks, when the full gate is too slow:

```sh
npm run lint
npx tsc --noEmit
hadolint Dockerfile
```

### Deployment

Releases are cut from a git tag; nothing in the repository carries the version.

```sh
git tag v1.2.3
git push origin v1.2.3
```

The `release` workflow builds `linux/amd64` and `linux/arm64`, pushes
`ghcr.io/therealm-tech/websiste:1.2.3` and creates the GitHub release. Deploy
that tag with a `Deployment`, a `Service` on port 8080 and an `Ingress`; point
the probes at `/healthz`, mount an `emptyDir` at `/tmp`, and set the pod
security context to `runAsNonRoot: true`, `runAsUser: 65532`,
`readOnlyRootFilesystem: true`, `allowPrivilegeEscalation: false` and
`capabilities.drop: [ALL]`.

To publish an image without cutting a release, run the `build` workflow
manually with `push: true`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
