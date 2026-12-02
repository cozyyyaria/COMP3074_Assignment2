// screens/MainScreen.js
// The Main screen: the pay calculator.
// For now it's a placeholder so we can test navigation.
// Issues #4-#7 add the inputs, calculation, results and validation.

import { StyleSheet, Text, View } from 'react-native';

export default function MainScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Pay Calculator (coming soon)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // take up the whole screen
    alignItems: 'center', // center horizontally
    justifyContent: 'center', // center vertically
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 18,
  },
});
