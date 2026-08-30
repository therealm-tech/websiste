#!/usr/bin/env bash
# Scans every chart under charts/ with trivy.
#
# A chart that fails to render is reported as "Not scanned" and trivy still
# exits 0, so the exit code alone would let a broken chart through a green
# gate. Every chart is therefore asserted to have produced a report.
set -euo pipefail

for chart in charts/*/; do
    [ -f "${chart}Chart.yaml" ] || continue

    args=(config --exit-code 1 --config-data .trivy/data --ignorefile .trivyignore)
    if [ -f "${chart}values-lint.yaml" ]; then
        args+=(--helm-values "${chart}values-lint.yaml")
    fi

    report="$(mktemp)"
    trivy "${args[@]}" --format json --output "$report" "$chart"
    trivy "${args[@]}" "$chart"

    if [ "$(jq '.Results | length' "$report")" -eq 0 ]; then
        echo "trivy produced an empty report for $chart — it likely failed to render" >&2
        rm -f "$report"
        exit 1
    fi
    rm -f "$report"
done
