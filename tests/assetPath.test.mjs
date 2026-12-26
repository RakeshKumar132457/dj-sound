import assert from "node:assert/strict";
import test from "node:test";
import { withBasePath } from "../src/lib/assetPath.ts";

test("withBasePath leaves local root paths untouched", () => {
  assert.equal(
    withBasePath("/images/mahadev/shadi-stage.webp", ""),
    "/images/mahadev/shadi-stage.webp"
  );
});

test("withBasePath prefixes subpath deployments without double-prefixing", () => {
  assert.equal(
    withBasePath("/images/logo.svg", "/mahadev-dj-sound"),
    "/mahadev-dj-sound/images/logo.svg"
  );
  assert.equal(
    withBasePath("/mahadev-dj-sound/images/logo.svg", "/mahadev-dj-sound"),
    "/mahadev-dj-sound/images/logo.svg"
  );
});
