import 'react-native-gesture-handler'; // This must be at the VERY top
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import GoalScreen from './src/screens/GoalScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ 
          headerStyle: { backgroundColor: '#3949AB' }, 
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' } 
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'GPA Calculator' }} 
        />
        <Stack.Screen 
          name="Goals" 
          component={GoalScreen} 
          options={{ title: 'Academic Goals' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}