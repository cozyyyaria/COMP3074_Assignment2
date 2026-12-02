// App.js
// The ROOT component of the app. index.js loads this file first.
// Its only job is to set up NAVIGATION: which screens exist and how
// the user moves between them. The screens themselves live in /screens.

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StatusBar } from 'expo-status-bar';

import MainScreen from './screens/MainScreen';
import AboutScreen from './screens/AboutScreen';

// createDrawerNavigator() returns an object with two components:
//   Drawer.Navigator -> the side menu itself (the "container")
//   Drawer.Screen    -> one entry in that menu (one screen)
const Drawer = createDrawerNavigator();

export default function App() {
  return (
    // GestureHandlerRootView: lets the drawer respond to swipe gestures
    // (swipe from the left edge to open it). It must wrap the whole app.
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* NavigationContainer: keeps track of WHICH screen is showing
          (the navigation "state"). Every app using React Navigation needs
          exactly one, at the top. */}
      <NavigationContainer>
        {/* initialRouteName: the screen shown when the app first opens.
            screenOptions.drawerStyle: a FIXED drawer width. Without it, the
            drawer library sometimes measures the screen as 0px wide on the
            first render and keeps the drawer panel hidden (you'd only see the
            grey overlay). Giving width + maxWidth avoids that bug. */}
        <Drawer.Navigator
          initialRouteName="Main"
          screenOptions={{ drawerStyle: { width: 280, maxWidth: 280 } }}
        >
          {/* name    -> the ID we use in code: navigation.navigate('Main')
              options.title -> the text shown in the header and drawer menu */}
          <Drawer.Screen
            name="Main"
            component={MainScreen}
            options={{ title: 'Pay Calculator' }}
          />
          <Drawer.Screen
            name="About"
            component={AboutScreen}
            options={{ title: 'About' }}
          />
        </Drawer.Navigator>
      </NavigationContainer>

      {/* Makes the phone's status bar (clock, battery) readable. */}
      <StatusBar style="auto" />
    </GestureHandlerRootView>
  );
}
