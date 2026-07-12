import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { globalStyles, theme } from '../theme';

import LoginScreen from '../screens/LoginScreen';
import CustomerScreen from '../screens/CustomerScreen';
import EquipmentScreen from '../screens/EquipmentScreen';
import QuoteScreen from '../screens/QuoteScreen';
import JobsScreen from '../screens/JobsScreen';
import TodaysScheduleWidget from '../components/TodaysScheduleWidget';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

import { useData } from '../context/DataContext';

const DashboardScreen = () => {
  const { user, signOut } = useAuth();
  const { quotes = [], jobs = [], loading } = useData() || {};

  // Basic KPI calculations
  const wonQuotes = quotes.filter(q => q.status === 'Won');
  const openQuotes = quotes.filter(q => q.status !== 'Won' && q.status !== 'Lost');
  const activeJobs = jobs.filter(j => j.status !== 'Complete' && j.status !== 'Cancelled');
  
  // Note: quoteNetTotal is currently stubbed out in lib/quoteCalc.js, so we rely on a fallback
  const quoteNetTotal = (q: any) => q.netTotal || 0;
  const totalSales = wonQuotes.reduce((sum, q) => sum + quoteNetTotal(q), 0);
  const pipeline = openQuotes.reduce((sum, q) => sum + quoteNetTotal(q), 0);

  return (
    <View style={[globalStyles.container, styles.container, { padding: 16, justifyContent: 'flex-start' }]}>
      <Text style={styles.title}>RigPro3 Dashboard</Text>
      <Text style={styles.subtitle}>Welcome back, {user?.first_name}</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 40 }} />
      ) : (
        <>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', width: '100%', marginBottom: 20 }}>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>${totalSales.toLocaleString()}</Text>
              <Text style={styles.kpiLabel}>Total Sales</Text>
            </View>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>${pipeline.toLocaleString()}</Text>
              <Text style={styles.kpiLabel}>Pipeline</Text>
            </View>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>{activeJobs.length}</Text>
              <Text style={styles.kpiLabel}>Active Jobs</Text>
            </View>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>{openQuotes.length}</Text>
              <Text style={styles.kpiLabel}>Open Leads</Text>
            </View>
          </View>
          <TodaysScheduleWidget />
        </>
      )}

      <TouchableOpacity style={[styles.button, { marginTop: 'auto', width: '100%' }]} onPress={signOut}>
        <Text style={styles.buttonText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSoft,
        tabBarStyle: { backgroundColor: theme.colors.surface }
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Customers" component={CustomerScreen} />
      <Tab.Screen name="Quotes" component={QuoteScreen} />
      <Tab.Screen name="Jobs" component={JobsScreen} />
      <Tab.Screen name="Equipment" component={EquipmentScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { user, loading } = useAuth();
  if (loading) return (
    <View style={[globalStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
    </View>
  );
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? <Stack.Screen name="Home" component={HomeTabs} /> : <Stack.Screen name="Login" component={LoginScreen} />}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: theme.colors.text, marginBottom: 8 },
  subtitle: { fontSize: 16, color: theme.colors.textMid, marginBottom: 24 },
  button: { backgroundColor: theme.colors.red, padding: 14, borderRadius: 6, alignItems: 'center' },
  buttonText: { color: theme.colors.surface, fontSize: 16, fontWeight: '600' },
  kpiCard: { 
    width: '48%', 
    backgroundColor: theme.colors.surface, 
    padding: 16, 
    borderRadius: 8, 
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  kpiValue: { fontSize: 20, fontWeight: 'bold', color: theme.colors.text, marginBottom: 4 },
  kpiLabel: { fontSize: 12, color: theme.colors.textMid },
});
