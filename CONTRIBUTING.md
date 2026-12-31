# Contributing

Report a bug or ask for a feature in the
[issue tracker](https://github.com/therealm-tech/websiste/issues). To change
the code: branch off `main`, keep `task lint` and `task test` green, open a
pull request.

## Development setup

See [README.md](README.md#getting-started) for running the site itself; this
section covers what a contributor needs on top of that.

[mise](https://mise.jdx.dev/installing-mise.html) installs every tool the
hooks and the tasks call, at the versions pinned in [mise.toml](mise.toml).
Building and smoke-testing the image also needs Docker ≥ 25 with Buildx.

From a fresh clone:

```sh
mise trust
```

```sh
mise install
```

```sh
task setup
```

With [mise activated](https://mise.jdx.dev/getting-started.html) in your
shell, entering the repository runs `task setup` again, so the dependencies
and the git hooks follow each pull.

The setup is good when this passes:

```sh
task lint
```

`task --list` shows the other commands.

## Running the tests

The whole suite, which must be green before a pull request:

```sh
task test
```

One file, or the tests whose name matches:

```sh
task test -- src/components/ThemeToggle.test.tsx
```

```sh
task test -- -t "remembers the choice"
```

Tests run on every save with:

```sh
npm run test:watch
```

Coverage is printed at the end of the run, with an HTML report in `coverage/`:

```sh
task coverage
```

The tests are unit and component tests in jsdom and need no service. New
behaviour comes with a test, and a fix with the test that would have caught
it.

## Pre-commit hooks

Hooks must pass before a commit is pushed. CI runs the same ones, so skipping
them locally only moves the failure somewhere slower. They are listed in
[.pre-commit-config.yaml](.pre-commit-config.yaml).

The whole repository:

```sh
task lint
```

One hook, while iterating on a finding:

```sh
pre-commit run <hook-id> --all-files
```

These are the ones whose failure needs explaining:

| Hook | What it checks | How to fix |
| --- | --- | --- |
| `no-co-authors` | no co-author or attribution line in the commit message; `--all-files` skips it | rewrite the message |
| `detect-private-key` | no key material committed | remove it, and rotate the key |
| `helm-lint` | every chart renders and is well formed | fix the template or `values-lint.yaml` |
| `helm-docs` | the chart README matches `values.yaml` | stage the file the hook regenerated |
| `trivy-config-chart` | rendered-chart misconfiguration (`KSV-xxxx`) | fix at the source |
| `zizmor` | workflow syntax and security | fix at the source |
| `tsc` | type errors | fix the type; run it alone with `npm run typecheck` |
| `eslint` | lint errors in `.ts` and `.tsx` files | `npx eslint --fix` handles most |

`--no-verify` and `SKIP=` are not the fix. A red hook is a real finding; if a
rule is genuinely wrong for this repository, change the configuration in the
same pull request and say why.

## Continuous integration

| Workflow | Purpose | Reproduce locally |
| --- | --- | --- |
| [`quality.yaml`](.github/workflows/quality.yaml) | the quality gate: hooks and tests | `task lint` and `task test` |
| [`security.yaml`](.github/workflows/security.yaml) | CVE and secret scan of the repository, and a daily scan of the latest released image | `trivy fs --severity HIGH,CRITICAL --ignore-unfixed .` |
| [`coverage.yaml`](.github/workflows/coverage.yaml) | test coverage report | `task coverage` |
| [`build.yaml`](.github/workflows/build.yaml) | build, smoke test and scan of the image on amd64 and arm64 | `task image` |
| [`release.yaml`](.github/workflows/release.yaml) | publishes the image and the release notes from a `v*` tag | — |
| [`chart.yaml`](.github/workflows/chart.yaml) | publishes the chart from a `chart-*` tag | `helm package charts/therealm-website` |
| [`renovate.yaml`](.github/workflows/renovate.yaml) | opens the dependency update pull requests | — |

The jobs of `quality` and `security` are the ones a merge needs. `security` can
turn red with no change of yours, when a new CVE is published against a
dependency. `coverage` is a report: its summary is on the run's page and its
HTML version among the artifacts. `build` runs only when an input of the image
changes, so it is never required, but a red one is a broken image.

The smoke test of `build` starts the image with a read-only root filesystem and
no capabilities, then checks the runtime contract documented in the
[README](README.md#configuration). Reproduce it with the `docker run` command
given there.

The workflows authenticate to GHCR with the automatic `GITHUB_TOKEN`, which is
why the push jobs request `packages: write`. The one configured secret is
`RENOVATE_TOKEN`: Renovate opens its pull requests with it, because one opened
with `GITHUB_TOKEN` would trigger no workflow.

Renovate updates every pinned version, from [renovate.json](renovate.json).
Read the release notes before merging one of its pull requests; none merges by
itself. Run the `renovate` workflow by hand with `dryRun` and the `debug` log
level to see what a configuration change would do.

## Submitting a change

- Branch off `main`.
- Commit subjects are imperative, lowercase, no trailing period, ~50
  characters — `add contact form validation`. An `area:` prefix is fine when
  it sharpens the scope: `docker: drop the openssl pin`. Check
  `git log --oneline` for the established style. Explain *why* in the body
  only when the diff does not already show it.
- Update `README.md` and `ARCHITECTURE.md` in the same pull request as the
  change they describe.
- Label the pull request so the release notes categorise it, with one of the
  labels mapped in [.github/release.yaml](.github/release.yaml), plus
  `breaking` when it breaks something for a user.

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
