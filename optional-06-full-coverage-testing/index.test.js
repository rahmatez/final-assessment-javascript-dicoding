import { test } from "node:test";
import assert from "node:assert";
import sum from "./index.js";

// Uji bilangan positif yang valid
test("sum should add two positive numbers correctly", () => {
  const result = sum(2, 3);
  assert.strictEqual(result, 5);
});

test("sum should add two positive decimal numbers correctly", () => {
  const result = sum(2.5, 3.7);
  assert.strictEqual(result, 6.2);
});

test("sum should handle zero correctly", () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});

test("sum should handle both parameters as zero", () => {
  const result = sum(0, 0);
  assert.strictEqual(result, 0);
});

// Uji bilangan negatif (harus mengembalikan 0)
test("sum should return 0 when first parameter is negative", () => {
  const result = sum(-1, 5);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when second parameter is negative", () => {
  const result = sum(5, -3);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when both parameters are negative", () => {
  const result = sum(-2, -3);
  assert.strictEqual(result, 0);
});

// Uji tipe data non-number (harus mengembalikan 0)
test("sum should return 0 when first parameter is string", () => {
  const result = sum("hello", 5);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when second parameter is string", () => {
  const result = sum(5, "world");
  assert.strictEqual(result, 0);
});

test("sum should return 0 when both parameters are strings", () => {
  const result = sum("hello", "world");
  assert.strictEqual(result, 0);
});

test("sum should return 0 when first parameter is null", () => {
  const result = sum(null, 5);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when second parameter is null", () => {
  const result = sum(5, null);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when first parameter is undefined", () => {
  const result = sum(undefined, 5);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when second parameter is undefined", () => {
  const result = sum(5, undefined);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when first parameter is boolean", () => {
  const result = sum(true, 5);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when second parameter is boolean", () => {
  const result = sum(5, false);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when first parameter is array", () => {
  const result = sum([1, 2], 5);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when second parameter is array", () => {
  const result = sum(5, [3, 4]);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when first parameter is object", () => {
  const result = sum({ a: 1 }, 5);
  assert.strictEqual(result, 0);
});

test("sum should return 0 when second parameter is object", () => {
  const result = sum(5, { b: 2 });
  assert.strictEqual(result, 0);
});

// Uji kasus ekstrem dengan bilangan besar
test("sum should handle large positive numbers correctly", () => {
  const result = sum(1000000, 2000000);
  assert.strictEqual(result, 3000000);
});

// Uji presisi floating point
test("sum should handle small decimal numbers correctly", () => {
  const result = sum(0.1, 0.2);
  assert.strictEqual(result, 0.1 + 0.2);
});
