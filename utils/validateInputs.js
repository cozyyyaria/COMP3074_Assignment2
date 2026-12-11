// utils/validateInputs.js
//
// WHAT THIS FILE DOES
// Checks the three text boxes BEFORE any math happens.
//
// WHY WE NEED IT
// A TextInput always gives us a STRING, and the user can type anything:
// nothing at all, "abc", "-5", or a tax rate of 500%. If we did math on
// those, the app would show "$NaN" or a wrong result. Validation turns
// each string into a clean number, or into a clear error message that
// the screen shows under that field.

/**
 * Validates ONE field.
 * Runs 4 checks in order and stops at the first problem it finds.
 *
 * @param {string} text      What the user typed
 * @param {string} fieldName Used in the message, e.g. "Hours worked"
 * @param {number} [max]     Optional highest allowed value
 * @returns {{ value: number|null, error: string|null }}
 *   Valid:   { value: 45,   error: null }
 *   Invalid: { value: null, error: "Hours worked is required." }
 */
function parseField(text, fieldName, max) {
  // CLEAN UP the text first:
  //   trim()             -> removes spaces, so " 45 " becomes "45"
  //   replace(',', '.')  -> "12,5" becomes "12.5" (the Android number
  //                         keyboard can type a comma as the decimal point)
  const cleaned = text.trim().replace(',', '.');

  // CHECK 1: Is it empty?
  if (cleaned === '') {
    return { value: null, error: `${fieldName} is required.` };
  }

  // CHECK 2: Is it a number?
  // Number("abc") and Number("1.2.3") give NaN ("Not a Number").
  // Number.isFinite() is false for NaN and Infinity, so both are rejected.
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, error: `${fieldName} must be a number.` };
  }

  // CHECK 3: Is it negative? Hours, rates and tax can't be below 0.
  if (value < 0) {
    return { value: null, error: `${fieldName} cannot be negative.` };
  }

  // CHECK 4: Is it too big? Only used when a max is given (tax rate: 100%).
  if (max !== undefined && value > max) {
    return { value: null, error: `${fieldName} cannot be more than ${max}.` };
  }

  // Passed all 4 checks: send back the number, with no error.
  return { value, error: null };
}

/**
 * Validates all three inputs at once. Called by MainScreen when
 * the Calculate button is pressed.
 *
 * @returns {{ isValid: boolean, values: object, errors: object }}
 *   isValid -> true only if ALL three fields passed
 *   values  -> { hours, hourlyRate, taxRate } as numbers (taxRate as a DECIMAL)
 *   errors  -> { hours, hourlyRate, taxRate } as messages (null = no error)
 */
export function validateInputs(hoursText, hourlyRateText, taxRateText) {
  // Check each field. All three are checked, so the user sees every
  // problem at once instead of fixing them one at a time.
  const hours = parseField(hoursText, 'Hours worked');
  const hourlyRate = parseField(hourlyRateText, 'Hourly rate');
  const taxRate = parseField(taxRateText, 'Tax rate', 100); // a % can't go over 100

  // Collect the error messages; the screen shows each one under its field.
  const errors = {
    hours: hours.error,
    hourlyRate: hourlyRate.error,
    taxRate: taxRate.error,
  };

  // The form is valid only if NONE of the fields has an error.
  const isValid = !errors.hours && !errors.hourlyRate && !errors.taxRate;

  return {
    isValid,
    errors,
    values: {
      hours: hours.value,
      hourlyRate: hourlyRate.value,
      // The user types a PERCENTAGE (13), but the formula needs a
      // DECIMAL (0.13), so divide by 100 here.
      taxRate: taxRate.value === null ? null : taxRate.value / 100,
    },
  };
}
