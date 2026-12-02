// __tests__/payCalculator.test.mjs
// Unit tests for the pay rules. Run with:  npm test
// Uses Node's built-in test runner, so no extra libraries are needed.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculatePay } from '../utils/payCalculator.js';

test('40 hours or less: no overtime', () => {
  const result = calculatePay(35, 20, 0.1);
  assert.equal(result.pay, 700); // 35 x 20
  assert.equal(result.overtimePay, 0);
  assert.equal(result.totalPay, 700);
  assert.equal(result.tax, 70); // 700 x 0.10
});

test('exactly 40 hours counts as regular (boundary case)', () => {
  const result = calculatePay(40, 20, 0.1);
  assert.equal(result.pay, 800);
  assert.equal(result.overtimePay, 0);
});

test('more than 40 hours: overtime at 1.5x', () => {
  const result = calculatePay(45, 20, 0.1);
  assert.equal(result.pay, 800); // 40 x 20
  assert.equal(result.overtimePay, 150); // 5 x 20 x 1.5
  assert.equal(result.totalPay, 950); // 800 + 150
  assert.equal(result.tax, 80); // tax is on regular pay: 800 x 0.10
});

test('zero hours gives zero pay', () => {
  const result = calculatePay(0, 20, 0.1);
  assert.deepEqual(result, { pay: 0, overtimePay: 0, totalPay: 0, tax: 0 });
});
