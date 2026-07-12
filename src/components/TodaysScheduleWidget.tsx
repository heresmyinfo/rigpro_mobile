import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { apiClient } from '../api/client';
import { theme } from '../theme';

interface ScheduleItem {
  id: string;
  title: string;
  time?: string;
}

export default function TodaysScheduleWidget() {
  const [loading, setLoading] = useState(true);
  const [personalEvents, setPersonalEvents] = useState<ScheduleItem[]>([]);
  const [workforceEvents, setWorkforceEvents] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];
        const [persRes, workRes] = await Promise.all([
          apiClient.get(`/api/calendar/personal?from=${today}&to=${today}`),
          apiClient.get(`/api/calendar/workforce?from=${today}&to=${today}`)
        ]);
        setPersonalEvents(persRes.data || []);
        setWorkforceEvents(workRes.data || []);
      } catch (e) {
        console.error('Failed to fetch schedule:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchSchedule();
  }, []);

  if (loading) {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Schedule</Text>
        <ActivityIndicator size="small" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Today's Schedule</Text>
      
      <Text style={styles.sectionHeader}>Personal Events</Text>
      {personalEvents.length === 0 ? (
        <Text style={styles.emptyText}>No personal events today.</Text>
      ) : (
        personalEvents.map((ev, i) => (
          <Text key={i} style={styles.eventText}>• {ev.title}</Text>
        ))
      )}

      <Text style={[styles.sectionHeader, { marginTop: 12 }]}>Workforce Shifts</Text>
      {workforceEvents.length === 0 ? (
        <Text style={styles.emptyText}>No workforce shifts assigned today.</Text>
      ) : (
        workforceEvents.map((ev, i) => (
          <Text key={i} style={styles.eventText}>• {ev.title}</Text>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
    width: '100%',
    marginBottom: 20
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 12
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 4
  },
  eventText: {
    fontSize: 14,
    color: theme.colors.text,
    marginBottom: 2
  },
  emptyText: {
    fontSize: 14,
    color: theme.colors.textMid,
    fontStyle: 'italic'
  }
});
