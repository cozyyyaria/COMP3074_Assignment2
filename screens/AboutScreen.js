// screens/AboutScreen.js
//
// WHAT THIS FILE DOES
// The About screen: shows my full name and student ID (assignment requirement).
//
// HOW YOU GET HERE AND BACK
//   - Open it:  drawer menu (☰) -> "About"   (set up in App.js)
//   - Go back:  the "Back to Calculator" button below,
//               OR the drawer menu -> "Pay Calculator"
//
// It has no state and no logic: it only DISPLAYS information,
// so it's a simple component that returns the layout.

import { Pressable, StyleSheet, Text, View } from 'react-native';

// THE `navigation` PROP:
// Every screen registered with <Drawer.Screen> in App.js automatically
// receives a `navigation` prop from React Navigation. It's the object used
// to change screens. `{ navigation }` "destructures" it, which is shorthand
// for writing props.navigation.
export default function AboutScreen({ navigation }) {
  return (
    // 1. Whole screen (this is still JavaScript, so // works here)
    <View style={styles.container}>
      {/* 2. White card with my info */}
      <View style={styles.card}>
        {/* label = small grey text, value = big bold text */}
        <Text style={styles.label}>Full name</Text>
        <Text style={styles.value}>Ariana Cruz</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>101346000</Text>
      </View>

      {/* BACK TO CALCULATOR BUTTON
          - Pressable: a touchable area; onPress runs when it's tapped.
          - navigation.navigate('Main') switches to the screen whose
            name="Main" in App.js (the calculator).
          - The calculator keeps what was typed: the drawer keeps screens
            alive, so going back doesn't reset the inputs or results.
          - The style function gets `pressed` (true while the finger is down)
            and adds buttonPressed (opacity 0.7) as visual feedback. */}
      <Pressable // 3. the button
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>Back to Calculator</Text>
      </Pressable>
    </View>
  );
}

// ---------- STYLES ----------
// Same look as the Main screen: light background, white card with a
// shadow (elevation), and the same blue button.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f4f6fb',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    elevation: 2, // Android shadow
  },
  label: {
    fontSize: 14,
    color: '#666',
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#1e6fd9',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.7, // visual feedback while the finger is down
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
