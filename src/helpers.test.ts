import assert from "node:assert/strict";
import { formatEur, isValidEmail } from "./helpers.js";
import { formatIsoDate } from "./date.js";

assert.equal(isValidEmail("test@example.test"), true);
assert.equal(isValidEmail("invalid-email"), false);
assert.equal(formatIsoDate("2026-12-15T10:00:00Z"), "2026-12-15");
assert.ok(formatEur(50000).includes("500"));
console.log("Helpers assertions passed.");
