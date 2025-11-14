import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Welcome_icon from './android/app/src/screens/welcome/Welcome_icon';
import Welcome_login from './android/app/src/screens/welcome/Welcome_login';
import Login from './android/app/src/screens/Login/Login';
import Dashboard from './android/app/src/screens/Dashboard/Dashboard';

const App = () => {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <SafeAreaView style={{ flex: 1 }}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="welcome" component={Welcome_icon} />
          <Stack.Screen name="Wel" component={Welcome_login} />
          <Stack.Screen name="login" component={Login} />
          <Stack.Screen name="Dashboard" component={Dashboard} />
        </Stack.Navigator>
      </SafeAreaView>
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({});
