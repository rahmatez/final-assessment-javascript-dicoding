import { test } from "node:test";
import assert from "node:assert";
import { sum } from "./index.js";

test("sum should add two positive numbers correctly", () => {
  const result = sum(2, 3);
  assert.strictEqual(result, 5);
});

test("sum should add two negative numbers correctly", () => {
  const result = sum(-2, -3);
  assert.strictEqual(result, -5);
});

test("sum should add positive and negative numbers correctly", () => {
  const result = sum(5, -3);
  assert.strictEqual(result, 2);
});

test("sum should handle zero correctly", () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});

test("sum should handle both parameters as zero", () => {
  const result = sum(0, 0);
  assert.strictEqual(result, 0);
});

test("sum should handle decimal numbers correctly", () => {
  const result = sum(2.5, 3.7);
  assert.strictEqual(result, 6.2);
});

test("sum should handle large numbers correctly", () => {
  const result = sum(1000000, 2000000);
  assert.strictEqual(result, 3000000);
});
