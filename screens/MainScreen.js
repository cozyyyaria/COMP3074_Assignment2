// screens/MainScreen.js
// The Main screen: the pay calculator.
// Flow: user types 3 values -> taps Calculate -> results card appears.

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

// Formats a number as money, e.g. 950 -> "$950.00"
function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

// A small reusable component for one line of the results card.
// Props are the "inputs" of a component: <ResultRow label="Pay" value={...} />
function ResultRow({ label, value, highlight }) {
  return (
    <View style={styles.resultRow}>
      <Text style={[styles.resultLabel, highlight && styles.highlight]}>{label}</Text>
      <Text style={[styles.resultValue, highlight && styles.highlight]}>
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

  // Runs when the Calculate button is pressed.
  function handleCalculate() {
    // Close the on-screen keyboard so it doesn't cover the results.
    Keyboard.dismiss();

    // Convert the text from the inputs into numbers.
    // Tax is typed as a percentage (13), but the formula needs a decimal (0.13).
    const hoursNumber = Number(hours);
    const rateNumber = Number(hourlyRate);
    const taxDecimal = Number(taxRate) / 100;

    // Saving to state makes React re-render and show the results card.
    setResult(calculatePay(hoursNumber, rateNumber, taxDecimal));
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
      <Text style={styles.label}>Hours worked</Text>
      {/* A "controlled input": value comes FROM state, and every keystroke
          calls onChangeText, which updates state -> React re-renders. */}
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={setHours}
        placeholder="e.g. 45"
        keyboardType="decimal-pad" // shows the number keyboard on Android
      />

      <Text style={styles.label}>Hourly rate ($)</Text>
      <TextInput
        style={styles.input}
        value={hourlyRate}
        onChangeText={setHourlyRate}
        placeholder="e.g. 20"
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Tax rate (%)</Text>
      <TextInput
        style={styles.input}
        value={taxRate}
        onChangeText={setTaxRate}
        placeholder="e.g. 13"
        keyboardType="decimal-pad"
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
          <ResultRow label="Overtime pay" value={result.overtimePay} />
          <ResultRow label="Total pay" value={result.totalPay} highlight />
          <ResultRow label="Tax" value={result.tax} />
        </View>
      )}
    </ScrollView>
  );
}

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
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eef0f5',
  },
  resultLabel: {
    fontSize: 16,
    color: '#444',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  highlight: {
    color: '#1e6fd9',
    fontWeight: 'bold',
  },
});
