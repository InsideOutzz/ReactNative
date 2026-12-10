import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import JOJOScreen from './screens/JOJOScreen';
import DonjeScreen from './screens/DonjeScreen';
import ListScreen from './screens/ListScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Main">

        <Stack.Screen
          name="Main"
          component={JOJOScreen}
        />

        <Stack.Screen
          name="Donje"
          component={DonjeScreen}
        />

          <Stack.Screen
          name="List"
          component={ListScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}