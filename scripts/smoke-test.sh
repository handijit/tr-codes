#!/bin/sh
# The gate measures the source; this measures the tarball a consumer installs. It packs the built
# package, installs the tarball into an empty project with its two peers from npm, and loads it by
# its published name as an ES module and as CommonJS, then runs a lookup, the holiday calendar and
# a berat deadline through each. Run it after `npm run build`. Network access is needed for the
# peers.
set -e

ROOT="$(pwd)"
TARBALL="$ROOT/$(npm pack --silent | tail -n 1)"

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"; rm -f "$TARBALL"' EXIT
cd "$WORK"
npm init -y >/dev/null
npm install --ignore-scripts --no-audit --no-fund --loglevel=error \
  "$TARBALL" @handijitcom/tr@^1.1.0 @handijitcom/date@^1.0.0

cat > esm.mjs <<'JS'
import { DISTRICTS, eLedgerDeadline, findCode, rollToBusinessDay } from "@handijitcom/tr-codes";

if (findCode(DISTRICTS, "34-sile")?.name !== "ŞİLE") {
  throw new Error("ESM: the lookup is broken");
}
if (rollToBusinessDay("2027-03-10") !== "2027-03-12") {
  throw new Error("ESM: the holiday calendar is broken");
}
if (eLedgerDeadline("2026-02", { taxpayer: "corporate" }).lastDay !== "2026-06-15") {
  throw new Error("ESM: the berat deadline is broken");
}
console.log("@handijitcom/tr-codes: ESM OK");
JS

cat > cjs.cjs <<'JS'
const { countBusinessDays, findDistrict, minorUnitOf } = require("@handijitcom/tr-codes");

if (findDistrict("01", "cukurova")?.code !== "01-ÇUKUROVA" || minorUnitOf("KWD") !== 3) {
  throw new Error("CJS: the lookups are broken");
}
if (countBusinessDays("2026-01-01", "2027-01-01") !== 251) {
  throw new Error("CJS: the holiday calendar is broken");
}
console.log("@handijitcom/tr-codes: CJS OK");
JS

node esm.mjs
node cjs.cjs
