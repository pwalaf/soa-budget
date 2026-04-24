import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { StatCard } from '../components/StatCard';
import { TransactionCard } from '../components/TransactionCard';
import { Stats, Transaction, Category, TimeRange } from '../types';

interface HomeScreenProps {
  stats: Stats;
  transactions: Transaction[];
  timeRange: TimeRange;
  onTimeRangeChange: (range: TimeRange) => void;
  getCategoryByName: (name: string) => Category | undefined;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  stats,
  transactions,
  timeRange,
  onTimeRangeChange,
  getCategoryByName,
}) => {
  const timeRanges: { value: TimeRange; label: string }[] = [
    { value: 'day', label: "Aujourd'hui" },
    { value: 'week', label: 'Semaine' },
    { value: 'month', label: 'Mois' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatCard stats={stats} />

      {/* Time Range Selector */}
      <View style={styles.timeRangeContainer}>
        {timeRanges.map((range) => (
          <TouchableOpacity
            key={range.value}
            onPress={() => onTimeRangeChange(range.value)}
            style={[
              styles.timeRangeButton,
              timeRange === range.value && styles.timeRangeButtonActive,
            ]}
          >
            <Text
              style={[
                styles.timeRangeText,
                timeRange === range.value && styles.timeRangeTextActive,
              ]}
            >
              {range.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>


      {/* Transactions */}
      <View style={styles.section}>
        {transactions.map((transaction) => (
          <TransactionCard
            key={transaction.id}
            transaction={transaction}
            category={getCategoryByName(transaction.category)}
          />
        ))}
        {transactions.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>Aucune transaction</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 16,
  },
  timeRangeContainer: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  timeRangeButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  timeRangeButtonActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  timeRangeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  timeRangeTextActive: {
    color: '#2563EB',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
});
