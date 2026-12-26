// Run with `pnpm test`. This file is printed on the site, so it had better be
// right.
import assert from "node:assert/strict";
import { test } from "node:test";
import { checkClaim, LIMIT } from "./claim.ts";

test("a claim needs a receipt first, then a small enough amount", () => {
  assert.equal(checkClaim({ amount: 100, receipt: false }), "Add a receipt");
  assert.equal(checkClaim({ amount: LIMIT, receipt: true }), "Approved");
  assert.equal(
    checkClaim({ amount: LIMIT + 1, receipt: true }),
    "Needs a manager"
  );
});
