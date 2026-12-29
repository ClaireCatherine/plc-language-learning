const { test } = require("node:test");
const assert = require("node:assert/strict");
const { visitStreak, visitTree, startLesson, isDead, dayNumber } = require("../garden.js");

test("a tree grows once per visited day and stops at 365", () => {
  let tree = visitTree(undefined, 100);
  tree = visitTree(tree, 100);
  assert.equal(tree.days, 1);
  assert.equal(visitTree(tree, 101).days, 2);
  assert.equal(visitTree({ days: 365, last: 100, seed: 1 }, 101).days, 365);
});

test("a tree survives seven days away but dies after that until a lesson starts", () => {
  const tree = { days: 40, last: 100, seed: 1 };
  assert.equal(isDead(tree, 107), false);
  assert.equal(isDead(tree, 108), true);
  assert.deepEqual(visitTree(tree, 108), tree);
  assert.deepEqual(startLesson(tree, 108), { days: 1, last: 108, seed: 2 });
});

test("the streak counts consecutive calendar days across month boundaries", () => {
  const first = visitStreak(undefined, dayNumber(new Date(2025, 0, 31, 23)));
  const second = visitStreak(first, dayNumber(new Date(2025, 1, 1, 1)));
  assert.equal(second.count, 2);
  assert.deepEqual(visitStreak(second, second.last + 2), { count: 1, best: 2, last: second.last + 2 });
});
