// screens/MainScreen.js
//
// WHAT THIS FILE DOES
// The Main screen: the pay calculator UI.
//
// HOW IT WORKS (the flow when Calculate is pressed)
//   1. The user types hours, hourly rate and tax rate (%).
//   2. VALIDATE  -> validateInputs()  (utils/validateInputs.js)
//   3. If invalid -> show a red message under each bad field, STOP.
//   4. CALCULATE -> calculatePay()    (utils/payCalculator.js)
//   5. Save the result in state -> React re-renders -> results card shows.
//
// This file only handles the SCREEN. The rules (validation and math) live
// in /utils, so each part has one job.

import { useState } from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { calculatePay } from '../utils/payCalculator';
import { validateInputs } from '../utils/validateInputs';

// FIELD: one labelled input with an error message underneath (if any).
// A reusable component: used 3 times below, so the code isn't repeated.
function Field({ label, value, onChangeText, placeholder, error }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      {/* A "controlled input": value comes FROM state, and every keystroke
          calls onChangeText, which updates state -> React re-renders. */}
      <TextInput
        // Style arrays: later styles override earlier ones, so a field with
        // an error gets a red border on top of the normal input style.
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType="decimal-pad" // shows the number keyboard on Android
      />
      {/* VALIDATION ON SCREEN: `error && ...` only draws the red text
          when this field HAS an error (error is null when it's fine). */}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

// Formats a number as money, e.g. 950 -> "$950.00"
function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

// RESULT ROW: one line of the results card (label left, amount right).
// Props are a component's "inputs": <ResultRow label="Pay" value={800} />
//
// STYLING: colours match my Assignment 1 results card. Only the AMOUNT is
// coloured (overtime = orange, total = green, tax = red); labels stay grey.
//   - `variant` is the NAME of a colour style: 'overtime', 'total' or 'tax'.
//   - styles[variant] looks that style up by name, e.g. styles['tax'].
//   - It goes LAST in the style array, so its colour overrides the default.
//   - Pay has no variant -> styles[undefined] is undefined, which React
//     Native ignores, so Pay keeps the default dark colour.
function ResultRow({ label, value, variant }) {
  const isTotal = variant === 'total';
  return (
    <View style={styles.resultRow}>
      <Text style={[styles.resultLabel, isTotal && styles.totalLabel]}>{label}</Text>
      <Text style={[styles.resultValue, styles[variant]]}>
        {formatMoney(value)}
      </Text>
    </View>
  );
}

export default function MainScreen() {
  // ---------- STATE ----------
  // useState returns [currentValue, functionToChangeIt].
  // Whenever a setter is called, React re-renders this screen with the new value.
  // We keep the inputs as STRINGS because that's what TextInput gives us
  // (and a half-typed value like "12." isn't a valid number yet).
  const [hours, setHours] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // The calculated values. null = "nothing calculated yet", so the
  // results card stays hidden until the user presses Calculate.
  const [result, setResult] = useState(null);

  // Error message for each field (null = no error).
  const [errors, setErrors] = useState({});

  // Runs when the Calculate button is pressed.
  function handleCalculate() {
    // Close the on-screen keyboard so it doesn't cover the results.
    Keyboard.dismiss();

    // STEP 1) VALIDATE: turn the text into numbers, or get error messages.
    //         (Tax % -> decimal, e.g. 13 -> 0.13, happens inside validateInputs.)
    const { isValid, values, errors: newErrors } = validateInputs(
      hours,
      hourlyRate,
      taxRate
    );
    // Save the messages in state so each Field shows its own error
    // (or clears an old one once the user fixes it).
    setErrors(newErrors);

    // STEP 2) If anything is wrong, hide old results and STOP here.
    //         This "early return" means calculatePay never gets bad data,
    //         so the app can't show $NaN or crash.
    if (!isValid) {
      setResult(null);
      return;
    }

    // STEP 3) CALCULATE with clean numbers. Saving to state makes React
    //         re-render and show the results card.
    setResult(calculatePay(values.hours, values.hourlyRate, values.taxRate));
  }

  return (
    // ScrollView: lets the screen scroll when the keyboard covers part of it.
    // keyboardShouldPersistTaps="handled": tapping a button while the keyboard
    // is open presses the button (instead of only closing the keyboard).
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Field
        label="Hours worked"
        value={hours}
        onChangeText={setHours}
        placeholder="e.g. 45"
        error={errors.hours}
      />
      <Field
        label="Hourly rate ($)"
        value={hourlyRate}
        onChangeText={setHourlyRate}
        placeholder="e.g. 20"
        error={errors.hourlyRate}
      />
      <Field
        label="Tax rate (%)"
        value={taxRate}
        onChangeText={setTaxRate}
        placeholder="e.g. 13"
        error={errors.taxRate}
      />

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={handleCalculate}
      >
        <Text style={styles.buttonText}>Calculate</Text>
      </Pressable>

      {/* Conditional rendering: `result && (...)` only draws the card
          when result is not null, i.e. after Calculate was pressed. */}
      {result && (
        <View style={styles.resultsCard}>
          <Text style={styles.resultsTitle}>Results</Text>
          <ResultRow label="Pay" value={result.pay} />
          <ResultRow label="Overtime pay" value={result.overtimePay} variant="overtime" />
          {/* Divider line above the total, like Assignment 1 */}
          <View style={styles.divider} />
          <ResultRow label="Total pay" value={result.totalPay} variant="total" />
          <ResultRow label="Tax" value={result.tax} variant="tax" />
        </View>
      )}
    </ScrollView>
  );
}

// ---------- STYLES ----------
// StyleSheet.create works like CSS, but property names are camelCase
// (backgroundColor, fontSize) and sizes are plain numbers (no "px").
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccd3e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#d93025', // red border when the field is invalid
  },
  errorText: {
    color: '#d93025',
    fontSize: 13,
    marginTop: 4,
  },
  button: {
    backgroundColor: '#1e6fd9',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginTop: 24,
    elevation: 2,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  resultRow: {
    flexDirection: 'row', // label on the left, value on the right
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  resultLabel: {
    fontSize: 15,
    color: '#475569', // grey label
  },
  resultValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A', // default amount colour (Pay)
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 8,
  },
  // Amount colours, same as Assignment 1's colors.xml
  overtime: {
    color: '#D97706', // orange
  },
  total: {
    color: '#059669', // green
    fontSize: 18,
  },
  tax: {
    color: '#DC2626', // red
  },
});
