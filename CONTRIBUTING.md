# Contributing

Branch off `main`, keep `pre-commit` green, open a pull request. Everything
below is the detail.

## Development setup

See [README.md](README.md#getting-started) for running the site itself; this
section covers what a contributor needs on top of that.

Tooling, beyond Node.js ≥ 22 and npm:

| Tool | Why it is needed |
| --- | --- |
| `pre-commit` | runs the gate |
| `hadolint` | the `hadolint` hook shells out to it |
| `trivy` | the `trivy config` hooks shell out to it |
| `helm` | the `helm lint` and chart-scanning hooks |
| `helm-docs` | regenerates the chart README from `values.yaml` |
| `shellcheck` | lints the scripts under `scripts/` |
| Docker ≥ 25 with Buildx | building and smoke-testing the image |

The `actionlint`, `yamllint` and `pre-commit-hooks` hooks manage their own
environments and need nothing installed.

```sh
brew install pre-commit hadolint trivy helm norwoodj/tap/helm-docs shellcheck
```

From a fresh clone:

```sh
npm ci
```

```sh
pre-commit install
```

The setup is good when this passes:

```sh
pre-commit run --all-files
```

## Pre-commit hooks

Hooks must pass before a commit is pushed. The same configuration runs in CI,
so skipping locally only moves the failure somewhere slower.

```sh
pre-commit run --all-files
```

While iterating on one finding:

```sh
pre-commit run <hook-id> --all-files
```

| Hook | What it checks | How to fix |
| --- | --- | --- |
| `trailing-whitespace`, `end-of-file-fixer` | whitespace hygiene | fixes itself; re-stage and re-run |
| `check-yaml`, `check-json` | the files parse | fix the syntax by hand |
| `check-added-large-files` | nothing oversized gets committed | keep binaries out of the repo |
| `check-merge-conflict` | no conflict markers | finish the merge |
| `detect-private-key` | no key material committed | remove it, and rotate the key |
| `yamllint` | YAML style — block style, no `---` opener | fix by hand; config in `.yamllint.yaml` |
| `hadolint` | `Dockerfile` lint, including ShellCheck on `RUN` | fix at the source |
| `actionlint` | workflow syntax, expressions, action inputs | fix by hand |
| `shellcheck` | the scripts under `scripts/` | fix at the source |
| `trivy config (Dockerfile)` | `Dockerfile` misconfiguration (`DS-xxxx`) | fix at the source |
| `helm lint` | every chart renders and is well formed | fix the template or `values-lint.yaml` |
| `helm-docs` | the chart README matches `values.yaml` | re-run it and stage the result |
| `trivy config (charts)` | rendered-chart misconfiguration (`KSV-xxxx`) | fix at the source |
| `tsc --noEmit` | type errors across the project | fix the types |
| `eslint` | lint errors in `.ts`/`.tsx` | `npx eslint --fix` handles most |
| `vitest` | failing unit tests | `npm test`, or `npm run test:watch` while fixing |

`--no-verify` and `SKIP=` are not the fix. A red hook is a real finding; if a
rule is genuinely wrong for this repository, change the configuration in the
same pull request and say why.

## Continuous integration

| Workflow | Triggers on | What it does | Reproduce locally |
| --- | --- | --- | --- |
| `quality.yaml` | every push and PR, unfiltered | `pre-commit run --all-files` | `pre-commit run --all-files` |
| `build.yaml` | PR and `main`, when app or image inputs change; `workflow_dispatch`; called by `release.yaml` | builds the image, smoke-tests it, scans it with Trivy, and pushes only when asked | `docker build -t therealm-website:local .` |
| `release.yaml` | a `v*` tag | calls `build.yaml` with `push: true`, then creates the GitHub release | — |
| `chart.yaml` | a `chart-*` tag; `workflow_dispatch` | packages the chart at the tag's version and pushes it to GHCR as an OCI artifact | `helm package charts/therealm-website --version <v>` |

`quality` and `build` both block a merge. `release` and `chart` have no local
equivalent past packaging: they publish to GHCR. Neither runs on a pull
request — chart changes are validated by the `helm lint`, `helm-docs` and
`trivy config (charts)` hooks inside `quality`.

The smoke test in `build.yaml` starts the image with a read-only root
filesystem and no capabilities, then asserts the runtime contract documented
in the [README](README.md#configuration) — health endpoint, routing fallback,
real 404s under `/assets/`, non-root UID. Reproduce it with the `docker run`
command in the README.

`build.yaml` produces `linux/amd64` and `linux/arm64`. Only the amd64 image is
smoke-tested and scanned, because that is the one the runner can execute
natively.

The pipeline needs no configured secrets. It authenticates to GHCR with the
automatic `GITHUB_TOKEN`, which is why the push jobs request
`packages: write`. Pull requests from forks cannot push and will skip that
step.

Actions are pinned by commit SHA with the tag in a trailing comment.
`.github/dependabot.yaml` bumps the actions, the npm dependencies and the
Dockerfile base images weekly; the apk pin in the runtime stage has no bot
behind it and is updated by hand.

## Submitting a change

- Branch off `main`.
- Commit subjects are imperative, lowercase, no trailing period, ~50
  characters — `add contact form validation`. An `area:` prefix is fine when
  it sharpens the scope: `docker: drop the openssl pin`. Check
  `git log --oneline` for the established style. Explain *why* in the body
  only when the diff does not already show it.
- Update `README.md` and `ARCHITECTURE.md` in the same pull request as the
  change they describe.
- Label the pull request so the release notes categorise it — `feature`,
  `bug`, `security`, `dependencies` or `breaking`. The mapping is in
  [.github/release.yaml](.github/release.yaml).

### Cutting a release

Use `scripts/release.sh`. It bumps the version stored in the repository,
commits it, and creates the tag — keeping the two in step, which the release
workflows verify and refuse to publish without.

The application:

```sh
scripts/release.sh 1.2.3
```

That writes `1.2.3` into `package.json` and `package-lock.json`, commits it and
tags `v1.2.3`. Pushing that tag publishes
`ghcr.io/therealm-tech/websiste:1.2.3` and writes the GitHub release.

The chart:

```sh
scripts/release.sh --chart 0.2.0
```

That sets the chart's `version` to `0.2.0`, sets `appVersion` to the most
recent `v*` tag, regenerates the chart README whose badges carry both, commits
and tags `chart-0.2.0`. Pushing that tag publishes the chart to
`oci://ghcr.io/therealm-tech/charts`.

Pin a specific application release instead of the newest with
`--app-version 1.2.3`, and use `--dry-run` to report what would change without
touching anything.

Neither mode pushes on its own: once the commit and the tag exist the script
asks, and only pushes on an explicit yes. Decline and the release stays local
with the push command printed. Run without a terminal — a pipe, a CI job — and
it never pushes at all.

To publish an image without cutting a release, run `build.yaml` manually with
`push: true`.
