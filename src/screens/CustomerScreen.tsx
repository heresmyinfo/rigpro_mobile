import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';
import { globalStyles, theme } from '../theme';

export default function CustomerScreen() {
  const { customers = [], loading } = useData() || {};
  const [search, setSearch] = useState('');

  const filtered = customers.filter(c => 
    c.name?.toLowerCase().includes(search.toLowerCase()) || 
    c.industry?.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: any }) => (
    <View style={[globalStyles.card, { marginBottom: 12 }]}>
      <Text style={{ fontWeight: 'bold', fontSize: 16, color: theme.colors.text }}>{item.name}</Text>
      <Text style={{ color: theme.colors.textMid }}>{item.industry || 'No Industry'}</Text>
      <Text style={{ color: theme.colors.textMid, fontSize: 12, marginTop: 4 }}>
        Status: {item.status || 'Active'}
      </Text>
    </View>
  );

  return (
    <View style={[globalStyles.container, { padding: 16 }]}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: theme.colors.text }}>Customers</Text>
      
      <TextInput
        style={styles.searchInput}
        placeholder="Search customers..."
        placeholderTextColor={theme.colors.textMid}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={{color: theme.colors.text}}>No customers found.</Text>}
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
