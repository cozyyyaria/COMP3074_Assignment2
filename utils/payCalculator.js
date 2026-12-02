// utils/payCalculator.js
// The pay calculation rules from the assignment, as a PURE FUNCTION.
//
// "Pure" means: same input -> always the same output, and it doesn't touch
// the screen, state, or anything else. That makes it easy to test on its own
// (see __tests__/payCalculator.test.mjs) and keeps MainScreen.js short.

// Named constants instead of "magic numbers" scattered in the code.
export const REGULAR_HOURS_LIMIT = 40; // hours paid at the normal rate
export const OVERTIME_MULTIPLIER = 1.5; // "time and a half"

/**
 * Calculates pay, overtime pay, total pay and tax.
 *
 * @param {number} hours      Number of hours worked (e.g. 45)
 * @param {number} hourlyRate Pay per hour (e.g. 20)
 * @param {number} taxRate    Tax rate as a DECIMAL (e.g. 0.13 for 13%)
 * @returns {{ pay: number, overtimePay: number, totalPay: number, tax: number }}
 */
export function calculatePay(hours, hourlyRate, taxRate) {
  let pay;
  let overtimePay;

  if (hours <= REGULAR_HOURS_LIMIT) {
    // Rule 1: 40 hours or less -> everything is regular pay, no overtime.
    pay = hours * hourlyRate;
    overtimePay = 0;
  } else {
    // Rule 2: more than 40 hours -> first 40 are regular,
    // every hour AFTER 40 is paid at 1.5x the hourly rate.
    pay = REGULAR_HOURS_LIMIT * hourlyRate;
    overtimePay = (hours - REGULAR_HOURS_LIMIT) * hourlyRate * OVERTIME_MULTIPLIER;
  }

  const totalPay = pay + overtimePay;

  // The assignment says: tax = pay x tax_rate
  // (tax is based on REGULAR pay, exactly as the spec states).
  const tax = pay * taxRate;

  return { pay, overtimePay, totalPay, tax };
}
