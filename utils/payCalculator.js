// utils/payCalculator.js
//
// WHAT THIS FILE DOES
// Holds the pay rules: pay, overtime pay, total pay and tax.
//
// WHY IT'S SEPARATE FROM THE SCREEN
// It's a "pure function": it only does math. Same inputs always give the
// same outputs, and it never touches the screen. So:
//   - the screen (MainScreen.js) stays short and only handles the UI
//   - the rules can be unit tested on their own (npm test)
//   - changing a rule (like the tax change) means editing ONE place

// Named constants instead of "magic numbers" in the formulas.
// To change the overtime rules, change these two lines.
export const REGULAR_HOURS_LIMIT = 40; // hours paid at the normal rate
export const OVERTIME_MULTIPLIER = 1.5; // overtime is "time and a half"

/**
 * Calculates pay, overtime pay, total pay and tax.
 *
 * The numbers coming in are already validated (see validateInputs.js),
 * so this function doesn't need to check for empty or negative values.
 *
 * @param {number} hours      Hours worked, e.g. 45
 * @param {number} hourlyRate Pay per hour, e.g. 20
 * @param {number} taxRate    Tax rate as a DECIMAL, e.g. 0.13 for 13%
 * @returns {{ pay: number, overtimePay: number, totalPay: number, tax: number }}
 *
 * Example: calculatePay(45, 20, 0.13)
 *   pay = 40 x 20 = 800
 *   overtimePay = 5 x 20 x 1.5 = 150
 *   totalPay = 800 + 150 = 950
 *   tax = 950 x 0.13 = 123.50
 */
export function calculatePay(hours, hourlyRate, taxRate) {
  let pay;
  let overtimePay;

  if (hours <= REGULAR_HOURS_LIMIT) {
    // RULE 1: 40 hours or less -> all hours are regular, no overtime.
    pay = hours * hourlyRate;
    overtimePay = 0;
  } else {
    // RULE 2: more than 40 hours -> the first 40 are regular,
    // and every hour AFTER 40 is paid at 1.5x the hourly rate.
    pay = REGULAR_HOURS_LIMIT * hourlyRate;
    overtimePay = (hours - REGULAR_HOURS_LIMIT) * hourlyRate * OVERTIME_MULTIPLIER;
  }

  // RULE 3: total pay is regular pay plus overtime pay.
  const totalPay = pay + overtimePay;

  // RULE 4: tax is calculated on TOTAL pay (regular + overtime).
  // (Changed from `pay * taxRate`, which only taxed regular pay.)
  // This line must come AFTER totalPay, because it uses that value.
  const tax = totalPay * taxRate;

  // Return all four results in one object; the screen reads
  // result.pay, result.overtimePay, result.totalPay and result.tax.
  return { pay, overtimePay, totalPay, tax };
}
