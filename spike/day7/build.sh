#!/bin/sh
# Build and run the Blood Day 7 spike. Outputs stay generated, never committed.
set -eu
cd "$(dirname "$0")"
BLOOD="${BLOOD:-$HOME/.blood/toolchains/v0.0.28/blood}"
if [ ! -x "$BLOOD" ]; then
    echo "Blood 0.0.28 is not installed at $BLOOD" >&2
    echo "Install it with: blood toolchain install 0.0.28" >&2
    exit 1
fi
out="${1:-out}"
mkdir -p "$out"
"$BLOOD" build day7.main -o "$out/day7"
"$out/day7" "$out"
chmod -R a+rX "$out"
ls -lh "$out/day7" "$out/day7.svg" "$out/day7.png"
