import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Transaction, Category, Goal } from '../types';

interface SearchResultsScreenProps {
  transactions: Transaction[];
  categories: Category[];
  goals: Goal[];
  searchQuery: string;
  onTransactionPress: (transaction: Transaction) => void;
  getCategoryByName: (name: string) => Category | undefined;
}

export const SearchResultsView: React.FC<SearchResultsScreenProps> = ({
  transactions,
  categories,
  goals,
  searchQuery,
  onTransactionPress,
  getCategoryByName,
}) => {
  if (!searchQuery.trim()) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="search" size={64} color="#D1D5DB" />
        <Text style={styles.emptyText}>Commencez à taper</Text>
        <Text style={styles.emptyText}>pour rechercher</Text>
      </View>
    );
  }

  const hasNoResults = transactions.length === 0 && categories.length === 0 && goals.length === 0;

  if (hasNoResults) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="search-outline" size={64} color="#D1D5DB" />
        <Text style={styles.emptyText}>Aucun résultat pour</Text>
        <Text style={styles.emptyTextBold}>"{searchQuery}"</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Transactions */}
      {transactions.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            💸 Transactions ({transactions.length})
          </Text>
          {transactions.map((transaction) => {
            const category = getCategoryByName(transaction.category);
            const isIncome = transaction.type === 'income';

            return (
              <TouchableOpacity
                key={transaction.id}
                style={styles.transactionItem}
                onPress={() => onTransactionPress(transaction)}
              >
                <View style={styles.transactionIcon}>
                  <Text style={styles.categoryIconText}>
                    {category?.icon || '📝'}
                  </Text>
                </View>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionCategory}>
                    {transaction.category}
                  </Text>
                  <Text style={styles.transactionDate}>
                    {new Date(transaction.date).toLocaleDateString('fr-MG')}
                  </Text>
                  {transaction.note && (
                    <Text style={styles.transactionNote} numberOfLines={1}>
                      {transaction.note}
                    </Text>
                  )}
                </View>
                <Text
                  style={[
                    styles.transactionAmount,
                    isIncome ? styles.incomeAmount : styles.expenseAmount,
                  ]}
                >
                  {isIncome ? '+' : '-'}
                  {transaction.amount.toLocaleString('fr-MG')} Ar
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Catégories */}
      {categories.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            🏷️ Catégories ({categories.length})
          </Text>
          {categories.map((category) => (
            <View key={category.id} style={styles.categoryItem}>
              <View style={styles.categoryIcon}>
                <Text style={styles.categoryIconText}>{category.icon}</Text>
              </View>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.categoryType}>
                  {category.type === 'both'
                    ? 'Mixte'
                    : category.type === 'income'
                    ? 'Revenu'
                    : 'Dépense'}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Objectifs */}
      {goals.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            🎯 Objectifs ({goals.length})
          </Text>
          {goals.map((goal) => {
            const progress = (goal.current / goal.target) * 100;
            return (
              <View key={goal.id} style={styles.goalItem}>
                <View style={styles.goalHeader}>
                  <Text style={styles.goalName}>{goal.name}</Text>
                  <Text style={styles.goalAmount}>
                    {goal.current.toLocaleString('fr-MG')} /{' '}
                    {goal.target.toLocaleString('fr-MG')} Ar
                  </Text>
                </View>
                <View style={styles.progressBarContainer}>
                  <View
                    style={[styles.progressBar, { width: `${Math.min(progress, 100)}%` }]}
                  />
                </View>
                <Text style={styles.goalProgress}>{progress.toFixed(0)}%</Text>
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
    marginTop: 16,
    textAlign: 'center',
  },
  emptyTextBold: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 8,
  },
  section: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryIconText: {
    fontSize: 24,
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 12,
  },
  transactionCategory: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  transactionDate: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  transactionNote: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
    fontStyle: 'italic',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  incomeAmount: {
    color: '#10B981',
  },
  expenseAmount: {
    color: '#EF4444',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  categoryType: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  goalItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  goalName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  goalAmount: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 8,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 4,
  },
  goalProgress: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'right',
  },
});