import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import ExpensesScreen from '../screens/ExpensesScreen';
import SavingsScreen from '../screens/SavingsScreen';
import AddRecordScreen from '../screens/AddRecordScreen';
import AIInsightsScreen from '../screens/AIInsightsScreen';
import SplashScreen from '../screens/SplashScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#2E7D32',
        tabBarInactiveTintColor: 'gray',
        headerStyle: { backgroundColor: '#F1F8E9' },
        headerTitleStyle: { color: '#2E7D32', fontWeight: 'bold' },
      }}
    >
      <Tab.Screen name="Expenses" component={ExpensesScreen} />
      <Tab.Screen name="Savings" component={SavingsScreen} />
      <Tab.Screen name="Add New" component={AddRecordScreen} />
      <Tab.Screen name="AI Insights" component={AIInsightsScreen} />
    </Tab.Navigator>
  );
};

const MainNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Main" component={MainTabs} />
    </Stack.Navigator>
  );
};

export default MainNavigator;
