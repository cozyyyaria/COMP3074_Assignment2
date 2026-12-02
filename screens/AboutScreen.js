// screens/AboutScreen.js
// The About screen: shows my full name and student ID (assignment requirement).
// It can be opened from the drawer menu, and has a button to go back to Main.

import { Pressable, StyleSheet, Text, View } from 'react-native';

// React Navigation automatically passes a `navigation` prop to every screen
// registered with <Drawer.Screen>. We "destructure" it: { navigation }
// is shorthand for props.navigation.
export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Full name</Text>
        <Text style={styles.value}>Ariana Cruz</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>101346000</Text>
      </View>

      {/* Pressable = a touchable area. onPress runs when it's tapped.
          navigation.navigate('Main') switches to the screen named "Main"
          in App.js. This is a second way back besides the drawer menu. */}
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>Back to Calculator</Text>
      </Pressable>
    </View>
  );
}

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
