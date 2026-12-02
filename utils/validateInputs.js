// utils/validateInputs.js
// Checks the three text inputs BEFORE we calculate, so bad input shows a
// friendly message instead of crashing or showing "$NaN".

/**
 * Turns one text input into a number, or explains what's wrong with it.
 * @returns {{ value: number|null, error: string|null }}
 */
function parseField(text, fieldName, max) {
  // trim() removes spaces; replace(',', '.') accepts "12,5" as 12.5
  // (the Android number keyboard has a comma key).
  const cleaned = text.trim().replace(',', '.');

  if (cleaned === '') {
    return { value: null, error: `${fieldName} is required.` };
  }

  // Number("abc") -> NaN, Number("1.2.3") -> NaN.
  // Number.isFinite rejects NaN and Infinity.
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, error: `${fieldName} must be a number.` };
  }

  if (value < 0) {
    return { value: null, error: `${fieldName} cannot be negative.` };
  }

  if (max !== undefined && value > max) {
    return { value: null, error: `${fieldName} cannot be more than ${max}.` };
  }

  return { value, error: null };
}

/**
 * Validates all three inputs at once.
 * @returns {{ isValid: boolean, values: object, errors: object }}
 *   values -> { hours, hourlyRate, taxRate } as numbers (taxRate as a DECIMAL)
 *   errors -> { hours, hourlyRate, taxRate } as messages (or null if OK)
 */
export function validateInputs(hoursText, hourlyRateText, taxRateText) {
  const hours = parseField(hoursText, 'Hours worked');
  const hourlyRate = parseField(hourlyRateText, 'Hourly rate');
  const taxRate = parseField(taxRateText, 'Tax rate', 100); // a % can't exceed 100

  const errors = {
    hours: hours.error,
    hourlyRate: hourlyRate.error,
    taxRate: taxRate.error,
  };

  // Valid only if NONE of the fields has an error.
  const isValid = !errors.hours && !errors.hourlyRate && !errors.taxRate;

  return {
    isValid,
    errors,
    values: {
      hours: hours.value,
      hourlyRate: hourlyRate.value,
      // The user types a percentage (13); the formula needs a decimal (0.13).
      taxRate: taxRate.value === null ? null : taxRate.value / 100,
    },
  };
}
