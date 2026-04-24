import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Goal } from '../types';
import { formatCurrency } from '../utils/format';

interface GoalCardProps {
  goal: Goal;
  showActions?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onAddAmount?: () => void;
}

export const GoalCard: React.FC<GoalCardProps> = ({ 
  goal, 
  showActions = true,
  onEdit, 
  onDelete, 
  onAddAmount 
}) => {
  const progress = (goal.current / goal.target) * 100;
  const remaining = goal.target - goal.current;

  return (
    <View style={goalStyles.container}>
      <View style={goalStyles.header}>
        <View>
          <Text style={goalStyles.name}>{goal.name}</Text>
          <Text style={goalStyles.amounts}>
            {formatCurrency(goal.current)} / {formatCurrency(goal.target)}
          </Text>
        </View>
        <View style={goalStyles.progressContainer}>
          <Text style={goalStyles.percentage}>{Math.round(progress)}%</Text>
        </View>
      </View>

      <View style={goalStyles.progressBar}>
        <View
          style={[goalStyles.progressFill, { width: `${Math.min(progress, 100)}%` }]}
        />
      </View>

      {goal.createdAt && goal.deadline && (
        <View style={goalStyles.dateRow}>
          <Text style={goalStyles.dateText}>
            {new Date(goal.createdAt).toLocaleDateString('fr-MG')}
          </Text>
          <Text style={goalStyles.dateText}>
            {new Date(goal.deadline).toLocaleDateString('fr-MG')}
          </Text>
        </View>
      )}

      <Text style={goalStyles.remaining}>
        Encore {formatCurrency(remaining)} à économiser
      </Text>

      {showActions && (
        <View style={goalStyles.actions}>
          <TouchableOpacity onPress={onAddAmount} style={goalStyles.actionButton}>
            <Ionicons name="add-circle" size={20} color="#2563EB" />
          </TouchableOpacity>
          <TouchableOpacity onPress={onEdit} style={goalStyles.actionButton}>
            <Ionicons name="pencil" size={20} color="#2563EB" />
          </TouchableOpacity>
          <TouchableOpacity onPress={onDelete} style={goalStyles.actionButton}>
            <Ionicons name="trash" size={20} color="#DC2626" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export const goalStyles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  amounts: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  progressContainer: {
    alignItems: 'flex-end',
  },
  percentage: {
    fontSize: 25,
    fontWeight: '700',
    color: '#2563EB',
  },
  progressBar: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 6,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 4,
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
  },
  remaining: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  actionButton: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});