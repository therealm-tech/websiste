#!/usr/bin/env bash
# Lints every chart under charts/ with its lint-only placeholder values.
set -euo pipefail

for chart in charts/*/; do
    [ -f "${chart}Chart.yaml" ] || continue

    args=("$chart")
    if [ -f "${chart}values-lint.yaml" ]; then
        args+=(--values "${chart}values-lint.yaml")
    fi

    helm lint "${args[@]}"
done
