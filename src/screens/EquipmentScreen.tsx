import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';
import { globalStyles, theme } from '../theme';

export default function EquipmentScreen() {
  const { equipment = [], loading } = useData() || {};
  const [search, setSearch] = useState('');

  const filtered = equipment.filter(e => 
    e.name?.toLowerCase().includes(search.toLowerCase()) || 
    e.code?.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: any }) => (
    <View style={[globalStyles.card, { marginBottom: 12 }]}>
      <Text style={{ fontWeight: 'bold', fontSize: 16, color: theme.colors.text }}>[{item.code}] {item.name}</Text>
      <Text style={{ color: theme.colors.textMid }}>Rate: ${item.daily_rate}/day</Text>
    </View>
  );

  return (
    <View style={[globalStyles.container, { padding: 16 }]}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: theme.colors.text }}>Equipment Warehouse</Text>
      
      <TextInput
        style={styles.searchInput}
        placeholder="Search equipment..."
        placeholderTextColor={theme.colors.textMid}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={{color: theme.colors.text}}>No equipment found.</Text>}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchInput: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 16
  }
});
