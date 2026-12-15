const test = require("node:test");
const assert = require("node:assert/strict");
const {
  CLOTHES,
  formatPeso,
  filterClothesByCategory,
  calculateBagTotal
} = require("./script.js");

test("filters clothing items by category", () => {
  const tops = filterClothesByCategory(CLOTHES, "Tops");
  assert.equal(tops.length, 2);
  assert.ok(tops.every((item) => item.category === "Tops"));
});

test("calculates bag total and formats Philippine peso", () => {
  const total = calculateBagTotal([CLOTHES[0], CLOTHES[1]]);
  assert.equal(total, 1700);
  assert.equal(formatPeso(total), "₱1,700");
});