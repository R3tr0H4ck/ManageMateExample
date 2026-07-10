import test from "node:test";
import assert from "node:assert/strict";
import { greeting } from "../src/greeting.mjs";

test("greets the requested name", () => {
  assert.equal(greeting("ManageMateExample"), "Hello, ManageMateExample!");
});

test("uses the ManageMate default", () => {
  assert.equal(greeting(), "Hello, ManageMate!");
});

