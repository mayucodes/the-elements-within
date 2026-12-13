import test from "node:test";
import assert from "node:assert/strict";
import { rank, scenes, elements } from "./quiz.mjs";

test("every scene offers all four distinct choices", () => {
  for (const [, , options] of scenes) {
    assert.deepEqual(Object.keys(options).sort(), Object.keys(elements).sort());
    assert.equal(new Set(Object.values(options)).size, 4);
  }
});
test("every element can lead alone", () => {
  for (const key of Object.keys(elements)) {
    const [first, second] = rank(scenes.map(() => key));
    assert.deepEqual(first, { key, count: scenes.length });
    assert.equal(second.count, 0);
  }
});
test("frequency wins, then most recent choice", () => {
  const answers = [
    "earth",
    "water",
    "air",
    "fire",
    "earth",
    "water",
    "air",
    "earth",
    "water",
    "fire",
  ];
  const result = rank(answers);
  assert.deepEqual(
    result.map((x) => x.key),
    ["water", "earth", "fire", "air"],
  );
  assert.equal(
    result.reduce((total, x) => total + x.count, 0),
    answers.length,
  );
});
test("reject unknown answers", () =>
  assert.throws(() => rank(["metal"]), RangeError));

import { cast, companions, notes } from "./cast.mjs";
import { existsSync } from "node:fs";
test("each companion appears on the journey and has a portrait", () => {
  assert.equal(companions.length, scenes.length);
  assert.deepEqual(
    new Set(companions.map(([id]) => id)),
    new Set(Object.keys(cast)),
  );
  for (const id of Object.keys(cast))
    assert.ok(existsSync(new URL(`assets/cast/${id}.webp`, import.meta.url)));
});
test("each result has a note from a member of the cast", () => {
  for (const key of Object.keys(elements)) {
    const [person, note] = notes[key];
    assert.ok(cast[person] && note);
  }
});
