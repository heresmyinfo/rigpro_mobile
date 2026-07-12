import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet } from 'react-native';
import { useData } from '../context/DataContext';
import { globalStyles, theme } from '../theme';
import { quoteNetTotal } from '../lib/quoteCalc';

export default function QuoteScreen() {
  const { quotes = [], loading } = useData() || {};
  const [search, setSearch] = useState('');

  const filtered = quotes.filter(q => 
    q.client?.toLowerCase().includes(search.toLowerCase()) || 
    q.qn?.toLowerCase().includes(search.toLowerCase()) ||
    q.status?.toLowerCase().includes(search.toLowerCase()) ||
    q.desc?.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: any }) => (
    <View style={[globalStyles.card, { marginBottom: 12 }]}>
      <Text style={{ fontWeight: 'bold', fontSize: 16, color: theme.colors.text }}>{item.qn} - {item.desc || 'No Description'}</Text>
      <Text style={{ color: theme.colors.textMid }}>Customer: {item.client || 'N/A'}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
        <Text style={{ color: theme.colors.primary, fontWeight: 'bold' }}>{item.status}</Text>
        <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>${(item.netTotal || 0).toLocaleString()}</Text>
      </View>
    </View>
  );

  return (
    <View style={[globalStyles.container, { padding: 16 }]}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: theme.colors.text }}>Quotes</Text>
      
      <TextInput
        style={styles.searchInput}
        placeholder="Search quotes..."
        placeholderTextColor={theme.colors.textMid}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={{color: theme.colors.text}}>No quotes found.</Text>}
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
