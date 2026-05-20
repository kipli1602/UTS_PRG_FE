import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Dashboard from '../pages/Dashboard';
import TambahLaporan from '../pages/TambahLaporan';
import ListLaporan from '../pages/ListLaporan';
import DetailLaporan from '../pages/DetailLaporan';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Dashboard"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4CAF50',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen 
          name="Dashboard" 
          component={Dashboard} 
          options={{ title: 'FindIt' }}
        />
        <Stack.Screen 
          name="TambahLaporan" 
          component={TambahLaporan} 
          options={{ title: 'Tambah Laporan' }}
        />
        <Stack.Screen 
          name="ListLaporan" 
          component={ListLaporan} 
          options={{ title: 'Daftar Laporan' }}
        />
        <Stack.Screen 
          name="DetailLaporan" 
          component={DetailLaporan} 
          options={{ title: 'Detail Barang' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}