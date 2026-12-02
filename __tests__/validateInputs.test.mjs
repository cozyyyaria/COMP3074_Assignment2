// __tests__/validateInputs.test.mjs
// Unit tests for input validation. Run with:  npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateInputs } from '../utils/validateInputs.js';

test('valid input is converted to numbers (tax % -> decimal)', () => {
  const result = validateInputs('45', '20', '13');
  assert.equal(result.isValid, true);
  assert.deepEqual(result.values, { hours: 45, hourlyRate: 20, taxRate: 0.13 });
});

test('empty fields are reported as required', () => {
  const result = validateInputs('', '  ', '');
  assert.equal(result.isValid, false);
  assert.equal(result.errors.hours, 'Hours worked is required.');
  assert.equal(result.errors.hourlyRate, 'Hourly rate is required.');
  assert.equal(result.errors.taxRate, 'Tax rate is required.');
});

test('text that is not a number is rejected', () => {
  const result = validateInputs('abc', '1.2.3', '10');
  assert.equal(result.isValid, false);
  assert.equal(result.errors.hours, 'Hours worked must be a number.');
  assert.equal(result.errors.hourlyRate, 'Hourly rate must be a number.');
  assert.equal(result.errors.taxRate, null);
});

test('negative numbers are rejected', () => {
  const result = validateInputs('-5', '20', '10');
  assert.equal(result.errors.hours, 'Hours worked cannot be negative.');
});

test('tax rate above 100% is rejected', () => {
  const result = validateInputs('40', '20', '150');
  assert.equal(result.errors.taxRate, 'Tax rate cannot be more than 100.');
});

test('a comma works as a decimal point', () => {
  const result = validateInputs('37,5', '20', '10');
  assert.equal(result.values.hours, 37.5);
});
