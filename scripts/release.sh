#!/usr/bin/env bash
# Cuts a release: bumps the version stored in the repository, commits it, and
# creates the tag CI releases from. Pushing that tag is what actually triggers
# a publish, so the script asks first and never pushes on its own.
set -euo pipefail

readonly CHART_DIR=charts/therealm-website
readonly CHART_FILE="${CHART_DIR}/Chart.yaml"
readonly README_VERSION='^  --version [^ ]+ \\$'
readonly SEMVER='^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?$'

usage() {
    cat <<'USAGE'
Usage:
  scripts/release.sh app   (<version> | --major | --minor | --patch) [--dry-run]
  scripts/release.sh chart (<version> | --major | --minor | --patch)
                           [--app-version <version>] [--dry-run]

Cuts a release by bumping the version stored in the repository, committing it,
and creating the tag CI releases from.

app:
  - sets "version" in package.json and package-lock.json
  - tags v<version>, which builds and pushes the image and writes the release

chart:
  - sets "version" in Chart.yaml
  - sets "appVersion" to the most recent v* tag, or to --app-version
  - regenerates the chart README, which embeds both
  - sets the version the README installs, unless it is a pre-release
  - tags chart-<version>, which publishes the chart to GHCR

--major, --minor and --patch increment the committed version. They are refused
on a pre-release: give the version instead.

Pushing the tag is what publishes, so the script asks before doing it. Decline
and the release stays local; the push command is printed so you can run it
later. Without a terminal to ask on, it never pushes.

Options:
  --app-version <x.y.z>   appVersion to pin (chart only); default: latest v* tag
  -n, --dry-run           report what would change, touch nothing
  -h, --help              show this message

Examples:
  scripts/release.sh app 1.2.3
  scripts/release.sh app --minor
  scripts/release.sh chart --patch
  scripts/release.sh chart 0.2.0 --app-version 1.2.3
USAGE
}

die() {
    echo "error: $*" >&2
    exit 1
}

usage_error() {
    usage >&2
    echo >&2
    die "$@"
}

require_tool() {
    command -v "$1" >/dev/null 2>&1 || die "$1 is not installed"
}

chart_field() {
    # Reads a top-level scalar out of Chart.yaml, unquoted.
    sed -n "s/^$1: *//p" "$CHART_FILE" | head -1 | tr -d '"'
}

set_chart_field() {
    local key=$1 value=$2 quoted=$3 replacement
    if [ "$quoted" = quoted ]; then
        replacement="${key}: \"${value}\""
    else
        replacement="${key}: ${value}"
    fi
    # Anchored so it can only ever match the top-level key.
    sed -i.bak "s|^${key}: .*|${replacement}|" "$CHART_FILE"
    rm -f "${CHART_FILE}.bak"
}

bump() {
    local current=$1 level=$2 major minor patch
    [[ $current =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] ||
        die "cannot bump the pre-release ${current}; give the version instead"
    IFS=. read -r major minor patch <<<"$current"
    case "$level" in
        major) echo "$((major + 1)).0.0" ;;
        minor) echo "${major}.$((minor + 1)).0" ;;
        patch) echo "${major}.${minor}.$((patch + 1))" ;;
    esac
}

# Pushing the tag is what triggers the publish, so it is never automatic.
# With no terminal to ask on — a pipe, a CI job — the answer is no.
confirm_push() {
    local branch=$1 tag=$2 reply

    if [ ! -t 0 ]; then
        echo "not a terminal, so not pushing."
        return 1
    fi

    printf 'push %s and %s to origin? this publishes the release. [y/N] ' "$branch" "$tag"
    read -r reply
    case "$reply" in
        [Yy] | [Yy][Ee][Ss]) return 0 ;;
        *) return 1 ;;
    esac
}

main() {
    local artefact="" dry_run=false version="" level="" app_version=""

    case "${1:-}" in
        app | chart)
            artefact=$1
            shift
            ;;
        -h | --help)
            usage
            return 0
            ;;
        "") usage_error "say what to release: app or chart" ;;
        *) usage_error "unknown artefact: $1 (app or chart)" ;;
    esac

    while [ $# -gt 0 ]; do
        case "$1" in
            --major | --minor | --patch)
                [ -z "$level" ] || usage_error "give only one of --major, --minor and --patch"
                level=${1#--}
                ;;
            --app-version)
                [ $# -ge 2 ] || usage_error "--app-version needs a value"
                app_version=$2
                shift
                ;;
            -n | --dry-run) dry_run=true ;;
            -h | --help)
                usage
                return 0
                ;;
            -*) usage_error "unknown option: $1" ;;
            *)
                [ -z "$version" ] || usage_error "version given twice: $version and $1"
                version=$1
                ;;
        esac
        shift
    done

    [ -n "$version" ] || [ -n "$level" ] || usage_error "no version given"
    [ -z "$version" ] || [ -z "$level" ] || usage_error "give a version or --${level}, not both"
    [ -z "$version" ] || [[ $version =~ $SEMVER ]] || die "not a semver version: $version"
    [ -z "$app_version" ] || [ "$artefact" = chart ] || usage_error "--app-version only applies to chart"
    [ -z "$app_version" ] || [[ $app_version =~ $SEMVER ]] || die "not a semver version: $app_version"

    require_tool git
    cd "$(git rev-parse --show-toplevel)"

    local current tag
    if [ "$artefact" = chart ]; then
        require_tool helm-docs
        current=$(chart_field version)
    else
        require_tool npm
        current=$(node -p 'require("./package.json").version')
    fi
    [ -z "$level" ] || version=$(bump "$current" "$level")
    if [ "$artefact" = chart ]; then
        tag="chart-${version}"
    else
        tag="v${version}"
    fi

    [ -z "$(git status --porcelain)" ] || die "working tree is dirty; commit or stash first"
    git rev-parse -q --verify "refs/tags/${tag}" >/dev/null && die "tag already exists: ${tag}"

    local branch
    branch=$(git rev-parse --abbrev-ref HEAD)
    [ "$branch" = main ] || die "releases are cut from main, not ${branch}"

    git fetch --quiet origin "$branch" --tags
    local behind
    behind=$(git rev-list --count "HEAD..origin/${branch}")
    [ "$behind" -eq 0 ] || die "local ${branch} is ${behind} commit(s) behind origin; pull first"

    local subject
    if [ "$artefact" = chart ]; then
        if [ -z "$app_version" ]; then
            # The chart pins the application build it was tested against, so an
            # appVersion with no released image behind it is a broken default.
            app_version=$(git tag -l 'v*' --sort=-v:refname | head -1 | sed 's/^v//')
            [ -n "$app_version" ] ||
                die "no v* tag exists to derive appVersion from; release the app first or pass --app-version"
        else
            git rev-parse -q --verify "refs/tags/v${app_version}" >/dev/null ||
                die "no such application tag: v${app_version}"
        fi

        echo "chart ${CHART_DIR}"
        echo "  version:    ${current} -> ${version}"
        echo "  appVersion: $(chart_field appVersion) -> ${app_version}"
        subject="release chart ${version}"
    else
        echo "application"
        echo "  version: ${current} -> ${version}"
        subject="release ${version}"
    fi
    echo "  commit:  ${subject}"
    echo "  tag:     ${tag}"

    if [ "$dry_run" = true ]; then
        echo
        echo "dry run: nothing changed"
        return 0
    fi

    if [ "$artefact" = chart ]; then
        set_chart_field version "$version" bare
        set_chart_field appVersion "$app_version" quoted
        # The generated README carries both in its badges.
        helm-docs --chart-search-root=charts --sort-values-order=file --log-level warning
        # What the README tells people to install is a stable release.
        if [[ $version != *-* ]]; then
            grep -Eq "$README_VERSION" README.md || die "README.md has no chart version to update"
            sed -E -i.bak "s|${README_VERSION}|  --version ${version} \\\\|" README.md
            rm -f README.md.bak
        fi
        git add "$CHART_DIR" README.md
    else
        npm version "$version" --no-git-tag-version --allow-same-version >/dev/null
        git add package.json package-lock.json
    fi

    git commit --quiet -m "$subject"
    git tag --annotate "$tag" --message "$tag"

    echo
    echo "committed and tagged ${tag}"

    if confirm_push "$branch" "$tag"; then
        git push --quiet origin "$branch"
        git push --quiet origin "$tag"
        echo "pushed ${branch} and ${tag}"
    else
        echo "not pushed. to publish:"
        echo "    git push origin ${branch} && git push origin ${tag}"
    fi
}

main "$@"
