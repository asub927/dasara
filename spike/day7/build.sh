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

# The wasm stage needs a clang with the wasm32 backend and wasm-ld. Homebrew
# installs both keg-only, so point Blood at them unless the caller has set
# BLOOD_CC / BLOOD_WASM_LD already.
LLVM="${LLVM:-$(brew --prefix llvm 2>/dev/null || echo /opt/homebrew/opt/llvm)}"
LLD="${LLD:-$(brew --prefix lld 2>/dev/null || echo /opt/homebrew/opt/lld)}"
export BLOOD_CC="${BLOOD_CC:-$LLVM/bin/clang}"
export BLOOD_WASM_LD="${BLOOD_WASM_LD:-$LLD/bin/wasm-ld}"
if [ ! -x "$BLOOD_CC" ] || [ ! -x "$BLOOD_WASM_LD" ]; then
    echo "Wasm toolchain missing: need $BLOOD_CC and $BLOOD_WASM_LD" >&2
    echo "Install them with: brew install llvm lld" >&2
    exit 1
fi

out="${1:-out}"
mkdir -p "$out"
"$BLOOD" build day7.main -o "$out/day7"
"$out/day7" "$out"
"$BLOOD" build . --target wasm32-unknown-unknown --emit cdylib -o "$out/day7-ink.wasm"
chmod -R a+rX "$out"
ls -lh "$out/day7" "$out/day7.svg" "$out/day7-art.svg" "$out/day7.png" "$out/day7-ink.wasm"
