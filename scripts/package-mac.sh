#!/bin/bash
# Builds desktop/out/FRIENDMEET-<version>-mac-{apple,intel}.zip, on Linux or a Mac. Needs `npm install` in desktop/ and RCODESIGN, the path of rcodesign.
# The signature isn't tied to anyone (that needs Apple's paid membership), but Apple's own chips won't run an app without one.
set -eu
cd "$(dirname "$0")/../desktop"
V=$(node -p "require('./package.json').version"); OUT=${OUT:-$PWD/out/mac}
rm -rf "$OUT"; mkdir -p "$OUT"
npx electron-builder --mac dir --arm64 --x64 --publish never "-c.directories.output=$OUT"
for pair in mac-arm64:apple mac:intel; do (
  cd "$OUT/${pair%%:*}"; "$RCODESIGN" sign --binary-identifier app.friendmeet FRIENDMEET.app >"$OUT/${pair##*:}.log" 2>&1
  zip -qry "$OUT/FRIENDMEET-$V-mac-${pair##*:}.zip" FRIENDMEET.app
) & done; wait
ls -la "$OUT"/*.zip
