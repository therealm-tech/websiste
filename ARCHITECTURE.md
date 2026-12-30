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
  `contexts/LanguageContext.tsx` the language switch. Tests sit next to what
  they cover, as `*.test.ts(x)`, with `test/setup.ts` holding what the jsdom
  environment needs. It owns all rendering, and the only thing it persists is
  the reader's language.
- **`public/`** — files copied verbatim into the document root, addressed by
  fixed URL: `robots.txt` and, under `images/`, the brand mark in two forms —
  `therealm-tile.svg`, the charcoal square the brand ships, used as the
  favicon, and `therealm-mark.svg`, the same paths without that tile, for
  placing on the page's own background. `og-card.png` is the link preview,
  rendered from `scripts/og-card.html`.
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

**Changing theme.** The toggle calls next-themes, which puts `class="dark"`
on `<html>` and stores the choice; `system` follows the OS and is the default.
An inline script in `index.html` reapplies the class before first paint,
because the provider only runs once React has mounted.

**Changing language.** The switch calls `i18n.changeLanguage`, updates
`document.documentElement.lang` and writes the choice to `localStorage`. Both
catalogues are bundled, so nothing is fetched. On the next load the stored
choice is read back; failing that the browser's `navigator.languages` decides,
and English is the fallback.

## State and persistence

There is none on the server. No store, no session, no cookie, no server-side
state of any kind; two replicas of this pod are indistinguishable and need no
coordination.

The only writable path is `/tmp`, and nginx owns it exclusively for its pid
file and its five request-buffering directories. Nothing there survives a
restart and nothing needs to — an `emptyDir` is the correct mount.

What outlives a page load is the reader's two preferences — language and
theme — in one `localStorage` key each, on their own machine. Neither reaches
the server, and every read and write is wrapped: a browser that blocks site
data throws rather than returning `null`, and the app has to render anyway.

## Design decisions

**nginx on Alpine, rather than a static binary on `scratch`.** A directory of
files could be served by a single static binary with no base image at all. The
site needs the SPA fallback, per-location cache headers and gzip, which nginx
expresses in a dozen lines that any reviewer already reads fluently. Alpine
also keeps a shell, so the container's health check uses the busybox `wget`
that is already present instead of adding a binary purely to probe itself.
The cost is an image of tens of megabytes where `scratch` would be a few; the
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

**The runtime stage starts from the `slim` nginx image and upgrades busybox
explicitly.** The slim variant leaves out the XSLT, image-filter and GeoIP
modules, none of which a static site uses, and with them libraries such as
libxml2 whose vulnerabilities would otherwise be ours to patch. The pinned
base ships a busybox that Trivy reports as HIGH, and Alpine carries the fix,
so the Dockerfile installs it rather than suppressing the finding.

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

**The palette is the mark's own colour, darkened where text sits on it.** The
brand mark is `#1AA5D8` — `hsl(196 79% 47%)` — and every token in the ramp
carries that hue and saturation, so nothing on the page reads as a second
blue. Lightness is what varies, and it varies for contrast rather than for
taste: white text needs 4.5:1, which `47%` does not give (2.9:1), so the light
theme puts text on `27%` and `35%` and keeps the mark's own value for surfaces
that carry none. The dark theme inverts the relationship — `47%` becomes the
primary and text on it goes dark.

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

- **The test suite covers logic, not appearance.** Vitest and Testing Library
  assert the translation catalogues, the language and theme switches, and the
  content of the deployment and community sections; the image's runtime contract is asserted by a smoke test
  in CI. Nothing checks that a page *looks* right — a layout that collapses on
  a narrow viewport fails no test here.
- **The busybox pin has no bot behind it.** It is annotated for Renovate,
  which is not configured, so it needs deleting by hand once the upstream
  image catches up — and it will break the build when Alpine drops that exact
  version from the repository.
- **The client bundle is a single ~480 kB chunk.** There is one real route, so
  there is nothing to split it along yet; the ceiling arrives when the site
  gains pages that do not share a dependency graph.
- **The chart has never been applied to a cluster.** It renders, validates
  against the Kubernetes schemas and passes the KSV checks, and its pod spec is
  asserted against the image's runtime contract — but nothing here has watched
  a pod reach `Ready`. The first real install is still the first real test.
- **The link preview is rendered by hand.** `public/images/og-card.png` comes
  from `scripts/og-card.html` through a `playwright screenshot` command
  written in that file's header. Nothing re-renders it, so editing the source
  without running the command leaves the two disagreeing — and the committed
  PNG is what social platforms fetch.
- **The card says the same thing in both languages.** It is one English image;
  a French reader sharing the site still gets the English tagline in the
  preview, because `og:image` is chosen by the crawler, not by the reader.
