import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Stats } from '../types';
import { formatCurrency } from '../utils/format';

interface StatCardProps {
  stats: Stats;
}

export const StatCard: React.FC<StatCardProps> = ({ stats }) => {
  return (
    <View style={statStyles.container}>
      <Text style={statStyles.label}>Solde actuel</Text>
      <Text style={statStyles.balance}>{formatCurrency(stats.balance)}</Text>

      <View style={statStyles.row}>
        <View style={statStyles.stat}>
          <Ionicons name="arrow-up-circle" size={16} color="#FFFFFF" />
          <Text style={statStyles.statText}>{formatCurrency(stats.income)}</Text>
        </View>
        <View style={statStyles.stat}>
          <Ionicons name="arrow-down-circle" size={16} color="#FFFFFF" />
          <Text style={statStyles.statText}>{formatCurrency(stats.expenses)}</Text>
        </View>
      </View>
    </View>
  );
};

const statStyles = StyleSheet.create({
  container: {
    backgroundColor: '#2563EB',
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  label: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 8,
  },
  balance: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statText: {
    fontSize: 14,
    color: '#FFFFFF',
  },
});