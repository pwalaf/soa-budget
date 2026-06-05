import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TransactionCard } from '../components/TransactionCard';
import { DeleteConfirmModal } from '../components/modals/DeleteConfirmModal';
import { Transaction, Category, TimeRange } from '../types';

interface HistoryScreenProps {
  transactions: Transaction[];
  timeRange: TimeRange;
  onTimeRangeChange: (range: TimeRange) => void;
  onEditTransaction: (transaction: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
  getCategoryByName: (name: string) => Category | undefined;
  onExport: () => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  transactions,
  timeRange,
  onTimeRangeChange,
  onEditTransaction,
  onDeleteTransaction,
  getCategoryByName,
  onExport,
}) => {
  const [deleteModal, setDeleteModal] = useState<{
    visible: boolean;
    id: string;
    name: string;
  }>({ visible: false, id: '', name: '' });

  const timeRanges: { value: TimeRange; label: string }[] = [
    { value: 'day', label: 'Jour' },
    { value: 'week', label: 'Semaine' },
    { value: 'month', label: 'Mois' },
  ];

  return (
    <View style={historyStyles.container}>
      <View style={historyStyles.header}>
        <TouchableOpacity onPress={onExport} style={historyStyles.exportButton}>
          <Ionicons name="download-outline" size={20} color="#FFFFFF" />
          <Text style={historyStyles.exportButtonText}>Export</Text>
        </TouchableOpacity>
      </View>

      <View style={historyStyles.timeRangeContainer}>
        {timeRanges.map((range) => (
          <TouchableOpacity
            key={range.value}
            onPress={() => onTimeRangeChange(range.value)}
            style={[
              historyStyles.timeRangeButton,
              timeRange === range.value && historyStyles.timeRangeButtonActive,
            ]}
          >
            <Text
              style={[
                historyStyles.timeRangeText,
                timeRange === range.value && historyStyles.timeRangeTextActive,
              ]}
            >
              {range.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={historyStyles.list} showsVerticalScrollIndicator={false}>
        {transactions.map((transaction) => (
          <TransactionCard
            key={transaction.id}
            transaction={transaction}
            category={getCategoryByName(transaction.category)}
            showActions
            onEdit={() => onEditTransaction(transaction)}
            onDelete={() =>
              setDeleteModal({
                visible: true,
                id: transaction.id,
                name: transaction.category,
              })
            }
          />
        ))}
        {transactions.length === 0 && (
          <View style={historyStyles.emptyState}>
            <Text style={historyStyles.emptyStateText}>Aucune transaction</Text>
          </View>
        )}
      </ScrollView>

      <DeleteConfirmModal
        visible={deleteModal.visible}
        onClose={() => setDeleteModal({ visible: false, id: '', name: '' })}
        onConfirm={() => onDeleteTransaction(deleteModal.id)}
        title="Confirmer la suppression"
        message={`Êtes-vous sûr de vouloir supprimer cette transaction "${deleteModal.name}" ?`}
      />
    </View>
  );
};

const historyStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    marginLeft: 275,
    padding: 16,
    paddingTop: 8,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563EB',
    paddingVertical: 8,
    borderRadius: 12,
    marginLeft: -32,
    paddingHorizontal: 12,
  },
  exportButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  timeRangeContainer: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 4,
    marginHorizontal: 16,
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
  list: {
    flex: 1,
    paddingHorizontal: 16,
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    marginTop: 20,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
});