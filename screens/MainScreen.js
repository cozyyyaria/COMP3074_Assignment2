// screens/MainScreen.js
// The Main screen: the pay calculator.
// This step (Issue #4) adds the three inputs, each stored in React state.

import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function MainScreen() {
  // ---------- STATE ----------
  // useState returns [currentValue, functionToChangeIt].
  // Whenever a setter is called, React re-renders this screen with the new value.
  // We keep the inputs as STRINGS because that's what TextInput gives us
  // (and a half-typed value like "12." isn't a valid number yet).
  const [hours, setHours] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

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
});
