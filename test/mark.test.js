const test = require("node:test");
const assert = require("node:assert/strict");
const { svgPathProperties } = require("../index.js");

test("straight stroke length and midpoint", () => {
  const stroke = new svgPathProperties("M0 0 L3 4");
  assert.equal(stroke.getTotalLength(), 5);
  const mid = stroke.getPointAtLength(2.5);
  assert.equal(mid.x, 1.5);
  assert.equal(mid.y, 2);
});

test("zero length stays at the start", () => {
  const stroke = new svgPathProperties("M1 2 L1 2");
  assert.equal(stroke.getTotalLength(), 0);
  const point = stroke.getPointAtLength(4);
  assert.equal(point.x, 1);
  assert.equal(point.y, 2);
});
