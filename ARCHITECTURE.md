# Architecture

Why the site is built the way it is, for someone about to change it. Commands
live in the [README](README.md); contributor tooling and CI live in
[CONTRIBUTING.md](CONTRIBUTING.md).

## Overview

A static single-page app. Everything the browser needs is produced at build
time by Vite and baked into a container image; at runtime nginx does nothing
but serve files off a read-only filesystem. There is no backend, no database
and no runtime configuration — the image is a sealed artefact, identical in
every environment.

```mermaid
flowchart LR
    subgraph build["build time (Dockerfile)"]
        src["src/, public/,<br>index.html"] -->|"vite build"| dist["dist/<br>hashed bundles"]
        dist -->|COPY| img["image layer<br>/var/lib/realm/html"]
    end

    subgraph run["run time (pod)"]
        browser(["browser"]) -->|"HTTPS"| ing["ingress<br>TLS terminates here"]
        ing -->|"HTTP :8080"| nginx["nginx<br>uid 65532, read-only rootfs"]
        nginx -->|"read"| html["/var/lib/realm/html"]
        nginx -->|"write scratch"| tmp["/tmp<br>emptyDir"]
        kubelet(["kubelet"]) -->|"HTTP GET /healthz"| nginx
    end

    img -.->|"pushed, then pulled"| nginx
```

## Components

- **`src/`** — the React application. `pages/` holds the two routes,
  `components/` the page sections, `components/ui/` the shadcn primitives they
  are assembled from, `i18n/` the EN/FR translation catalogues, and
  `contexts/LanguageContext.tsx` the language switch. It owns all rendering
  and owns no persistence.
- **`public/`** — files copied verbatim into the document root, addressed by
  fixed URL: the favicon, `robots.txt`, and the images under
  `lovable-uploads/` that the components reference by path.
- **`Dockerfile`** — two stages. The builder owns the Node toolchain and
  produces `dist/`; the runtime owns nginx and the unprivileged user. Nothing
  from the builder except `dist/` crosses into the runtime.
- **`docker/nginx.conf`** — the entire server configuration: the listen
  socket, the routing fallback, the cache policy and the health endpoint. It
  replaces the base image's default config wholesale.
- **`charts/therealm-website/`** — the Helm chart. It owns the Kubernetes
  objects (`Deployment`, `Service`, `ServiceAccount`, `PodDisruptionBudget`
  and an optional `Ingress`) and nothing else: it creates no ingress
  controller, no `IngressClass` and no namespace, because those are cluster
  infrastructure owned outside the application.

## Data flow

**Serving a page.** The ingress terminates TLS and forwards plain HTTP to port
8080. nginx resolves the path with `try_files $uri $uri/ /index.html`: a
request matching a real file is served directly, anything else returns
`index.html` and react-router takes over in the browser. The one exception is
`/assets/`, which is a real directory — a miss there is a genuine 404 rather
than a fallback, so a stale bundle reference fails loudly instead of silently
rendering the app shell.

**Health.** The kubelet probes `GET /healthz`, which nginx answers from its
own config with a literal `200 ok`. It never touches the filesystem, so it
reports on the server process rather than on the content.

**Changing language.** The switch calls `i18n.changeLanguage` and updates
`document.documentElement.lang`. Both catalogues are bundled, so nothing is
fetched.

## State and persistence

There is none. No store, no session, no cookie, no server-side state of any
kind; two replicas of this pod are indistinguishable and need no coordination.

The only writable path is `/tmp`, and nginx owns it exclusively for its pid
file and its five request-buffering directories. Nothing there survives a
restart and nothing needs to — an `emptyDir` is the correct mount.

The selected language lives in React state alone.

## Design decisions

**nginx on Alpine, rather than a static binary on `scratch`.** A directory of
files could be served by a single static binary with no base image at all. The
site needs the SPA fallback, per-location cache headers and gzip, which nginx
expresses in a dozen lines that any reviewer already reads fluently. Alpine
also keeps a shell, so the container's health check uses the busybox `wget`
that is already present instead of adding a binary purely to probe itself.
The cost is a 69 MB image where `scratch` would be a few megabytes; the
vulnerability surface, which is what the size rule is really about, is zero
HIGH or CRITICAL findings.

**nginx runs unprivileged from PID 1.** The usual arrangement — start as root,
bind port 80, drop to a worker user — cannot satisfy a restricted
PodSecurityStandard. Instead the whole process runs as UID/GID 65532 on port
8080 with no privileged master. This is what forces the `/tmp` redirection and
the custom document root described under invariants; both exist solely to make
a read-only root filesystem viable.

**The document root is `/var/lib/realm/html`.** Copying `dist/` over the base
image's `/usr/share/nginx/html` leaves its default `50x.html` in the served
tree. Owning the directory outright means the image serves exactly what was
built and nothing else.

**npm is the package manager.** `npm ci` fails loudly when `package-lock.json`
and `package.json` disagree, which is the property that makes an image build
reproducible, and the lockfile is reviewable in a diff.

**The builder stage is pinned to `$BUILDPLATFORM`.** `dist/` is a pile of
JavaScript, CSS and images — byte-identical whatever architecture produced it.
Pinning the builder to the host architecture means npm and Vite always run
natively and their output is shared by every target image, leaving only the
runtime stage's `apk add` and `adduser` to be emulated. A multi-arch build
therefore costs seconds of QEMU rather than minutes, and needs only one
machine. This matters because arm64 hosted runners are not available to a
private repository on a free organisation plan, so the conventional
one-runner-per-architecture split is not an option here.

**`/assets/` is immutable, `index.html` is never cached.** Vite emits
content-hashed filenames, so an asset URL identifies its content for all time
and earns a one-year `immutable`. `index.html` is the one file whose name never
changes and which points at those hashed bundles; caching it would leave a
deploy invisible until browser caches expired. Getting this pair backwards is
the classic way to ship an SPA that silently serves stale code.

**The runtime stage upgrades openssl explicitly.** The pinned nginx base image
ships a version of `libcrypto3`/`libssl3` that Trivy reports as HIGH, and
Alpine already carries the fix, so the Dockerfile installs it rather than
suppressing the finding.

**The chart's pod spec restates the image's contract rather than deriving
it.** `containerPort`, `runAsUser` and the `/tmp` mount are values in
`values.yaml` that happen to match what the `Dockerfile` bakes in. Nothing
enforces the match mechanically, so the two move together by hand — the chart
is the deployment-side half of the contract listed in the
[README](README.md#configuration), and changing the image's port or UID means
changing both.

**The chart versions independently of the application.** Each has its own tag
namespace — `vX.Y.Z` and `chart-X.Y.Z` — so a packaging fix does not force an
application release, or the reverse. The image tag defaults to `appVersion`,
which means a chart release pins the application build it targets while
remaining overridable at install time.

**The version is written in two places, and one tool writes both.** The tag is
what CI publishes from, but `package.json` and `Chart.yaml` carry the same
number so the repository is not lying about what it is — an npm project whose
version is permanently `0.0.0` misleads every tool that reads it.
`scripts/release.sh` is the only supported way to cut a release precisely
because it edits the file and creates the tag in one step, and the `release`
and `chart` workflows refuse to publish when the two disagree. Hand-tagging is
what the guard exists to catch.

**`global` carries the cross-cutting defaults even though one component uses
them today.** Security context, resources, scheduling and the `extra*` escape
hatches live in `global` and are deep-merged with each component's own block,
so a second component inherits them rather than copying them. The merge is
partial: overriding `resources.requests.cpu` in a component keeps the rest of
the shared block.

**Two Trivy checks are refused chart-wide, and one is configured rather than
silenced.** `KSV-0011` wants a CPU limit, which buys throttling rather than
protection on a compressible resource. `KSV-0110` wants `metadata.namespace`
in the templates, which defeats `helm install --namespace`. Both sit in
`.trivyignore` with their reasoning. `KSV-0125` — untrusted registry — is a
real finding and is fixed instead: the check trusts only Azure, ECR and GCR by
default, so `.trivy/data/` declares GHCR as this project's registry. Setting
that list replaces the defaults rather than extending them, which is the
intent: images come from GHCR and nowhere else.

**eslint stays; Biome is not adopted.** The project has a working flat eslint
config and no accumulated lint debt. Replacing the linter would churn
configuration for no change in what is actually enforced.

## Invariants and constraints

- **Every writable nginx path is redirected to `/tmp`** — the pid file and all
  five `*_temp_path` directories. nginx creates these at startup; left at
  their defaults under `/var/cache/nginx` and `/var/run` the process dies on a
  read-only root filesystem. A deployment must therefore mount something
  writable at `/tmp`.
- **The container runs as UID/GID 65532** and never as root. Anything the
  image needs to own is chowned at build time, because nothing can be chowned
  at runtime.
- **`index.html` is never cached and `/assets/` always is.** See above.
- **The image takes no configuration.** Any environment-specific value has to
  be compiled in, which means a different environment is a different build —
  not a different set of environment variables.
- **The `/healthz` path is reserved.** It is answered by the server config and
  never reaches the document root, so the app cannot route on it.

## Limitations

- **There is no test suite.** The image's runtime contract is asserted by a
  smoke test in CI; the application code has no coverage at all. Closing this
  means Vitest and Testing Library, most usefully once the site grows logic
  beyond static content.
- **The repository carries two lockfiles.** `bun.lockb` and
  `package-lock.json` pin different resolutions of the same `^`-ranged
  dependencies, so `bun install` and `npm ci` do not produce the same
  `node_modules`. Only the npm one is used to build the image. Deleting the
  other is the fix; keeping both is how they drift.
- **The language choice does not survive a reload.** `i18n` is initialised
  with a fixed `lng: 'en'` and nothing reads the browser's `Accept-Language`
  or persists the switch, so a French reader is back to English on every page
  load.
- **The openssl pin has no bot behind it.** It is annotated for Renovate,
  which is not configured, so it needs deleting by hand once the upstream
  image catches up — and it will break the build when Alpine drops that exact
  version from the repository.
- **The client bundle is a single ~480 kB chunk.** There is one real route, so
  there is nothing to split it along yet; the ceiling arrives when the site
  gains pages that do not share a dependency graph.
- **`src/assets/` is referenced by nothing.** Vite drops it, so it never
  reaches `dist/` or the image — it costs repository size only.
- **The chart has never been applied to a cluster.** It renders, validates
  against the Kubernetes schemas and passes the KSV checks, and its pod spec is
  asserted against the image's runtime contract — but nothing here has watched
  a pod reach `Ready`. The first real install is still the first real test.
- **The social preview metadata points at `lovable.dev`.** The Open Graph and
  Twitter card images in `index.html`, and the `@lovable_dev` site handle, are
  what link previews show.
