import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// api/ask.js reads api/profile-context.json on the server while the
// terminal imports src/data/profile-context.json in the browser. They are
// two copies of one ground-truth document and must never drift apart.
test("profile-context copies are identical", () => {
  const serverCopy = readFileSync(join(root, "api/profile-context.json"), "utf8");
  const clientCopy = readFileSync(join(root, "src/data/profile-context.json"), "utf8");
  assert.equal(clientCopy, serverCopy);
});

test("profile-context is valid JSON with content", () => {
  const parsed = JSON.parse(
    readFileSync(join(root, "api/profile-context.json"), "utf8"),
  );
  assert.equal(typeof parsed, "object");
  assert.ok(Object.keys(parsed).length > 0);
});
