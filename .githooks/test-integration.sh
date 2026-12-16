#!/usr/bin/env bash
set -euo pipefail

if [[ ! -d tests/integration ]] || ! find tests/integration -type f \( -name '*.test.*' -o -name '*.spec.*' -o -name '*_test_*' -o -name '*_spec_*' \) -print -quit | grep -q .; then
  echo "No integration tests found; skipping."
  exit 0
fi

bun test tests/integration
