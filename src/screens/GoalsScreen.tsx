import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GoalCard } from '../components/GoalCard';
import { AddGoalModal } from '../components/modals/AddGoalModal';
import { EditGoalModal } from '../components/modals/EditGoalModal';
import { AddAmountModal } from '../components/modals/AddAmountModal';
import { DeleteConfirmModal } from '../components/modals/DeleteConfirmModal';
import { Goal } from '../types';

interface GoalsScreenProps {
  goals: Goal[];
  currentBalance: number;
  onAddGoal: (goal: Omit<Goal, 'id' | 'current'>) => void;
  onUpdateGoal: (id: string, updates: Partial<Goal>) => void;
  onDeleteGoal: (id: string) => void;
  onAddAmountToGoal: (goalId: string, amount: number) => void;
}

export const GoalsScreen: React.FC<GoalsScreenProps> = ({ 
  goals, 
  currentBalance,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
  onAddAmountToGoal,
}) => {
  // États des modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showAddAmountModal, setShowAddAmountModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);

  // Handlers pour éditer un objectif
  const handleEditGoal = (goal: Goal) => {
    setSelectedGoal(goal);
    setShowEditModal(true);
  };

  const handleUpdateGoal = (id: string, updates: Partial<Goal>) => {
    onUpdateGoal(id, updates);
    setShowEditModal(false);
    setSelectedGoal(null);
  };

  // Handlers pour supprimer un objectif
  const handleDeleteGoal = (goal: Goal) => {
    setSelectedGoal(goal);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (selectedGoal) {
      onDeleteGoal(selectedGoal.id);
      setSelectedGoal(null);
    }
  };

  // Handlers pour ajouter un montant
  const handleAddAmount = (goal: Goal) => {
    setSelectedGoal(goal);
    setShowAddAmountModal(true);
  };

  const handleSubmitAmount = (goalId: string, amount: number) => {
    onAddAmountToGoal(goalId, amount);
    setShowAddAmountModal(false);
    setSelectedGoal(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setShowAddModal(true)}
          style={styles.addButton}
        >
          <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Nouvel</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {goals.map((goal) => (
          <GoalCard 
            key={goal.id} 
            goal={goal}
            showActions={true}
            onEdit={() => handleEditGoal(goal)}
            onDelete={() => handleDeleteGoal(goal)}
            onAddAmount={() => handleAddAmount(goal)}
          />
        ))}
        {goals.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>🎯</Text>
            <Text style={styles.emptyStateTitle}>Aucun objectif</Text>
            <Text style={styles.emptyStateText}>
              Créez votre premier objectif d'épargne
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Modal pour ajouter un nouvel objectif */}
      <AddGoalModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={onAddGoal}
      />

      {/* Modal pour éditer un objectif */}
      <EditGoalModal
        visible={showEditModal}
        goal={selectedGoal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedGoal(null);
        }}
        onSubmit={handleUpdateGoal}
      />

      {/* Modal de confirmation de suppression */}
      <DeleteConfirmModal
        visible={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedGoal(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Supprimer l'objectif ?"
        message={`Êtes-vous sûr de vouloir supprimer "${selectedGoal?.name}" ?`}
        warningMessage="Cette action est irréversible."
      />

      {/* Modal pour ajouter un montant */}
      <AddAmountModal
        visible={showAddAmountModal}
        goal={selectedGoal}
        currentBalance={currentBalance}
        onClose={() => {
          setShowAddAmountModal(false);
          setSelectedGoal(null);
        }}
        onSubmit={handleSubmitAmount}
      />
    </View>
  );
};

const styles = StyleSheet.create({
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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginLeft: -50,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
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
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});