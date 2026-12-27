import test from "node:test";
import assert from "node:assert/strict";
import { prepareGuide } from "../src/guide.js";

test("trims a guide before it is posted", () => {
  assert.deepEqual(prepareGuide({ author: " Ada ", title: " A lesson ", body: " First\nSecond " }), {
    author: "Ada",
    title: "A lesson",
    body: "First\nSecond",
  });
});

test("rejects empty or whitespace-only fields", () => {
  for (const field of ["author", "title", "body"]) {
    assert.throws(() => prepareGuide({ author: "Ada", title: "Lesson", body: "Advice", [field]: "  " }), /fill in/);
  }
});

test("enforces each field's length limit", () => {
  const valid = { author: "a".repeat(60), title: "t".repeat(120), body: "b".repeat(5000) };
  assert.deepEqual(prepareGuide(valid), valid);
  for (const field of Object.keys(valid)) {
    assert.throws(() => prepareGuide({ ...valid, [field]: valid[field] + "x" }), /length/);
  }
});
