// ============================================
// AddGoalModal.tsx
// ============================================
import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Goal } from '../../types';

interface AddGoalModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (goal: Omit<Goal, 'id' | 'current'>) => void;
}

export const AddGoalModal: React.FC<AddGoalModalProps> = ({
  visible,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [deadline, setDeadline] = useState('');

  const resetForm = () => {
    setName('');
    setTarget('');
    setDeadline('');
  };

  const handleSubmit = () => {
    if (!name || !target || parseFloat(target) <= 0) return;

    onSubmit({
      name,
      target: parseFloat(target),
      deadline: deadline || undefined,
    });

    resetForm();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Nouvel objectif</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Nom de l'objectif</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Ex: Nouveau laptop"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Montant cible (Ar)</Text>
            <TextInput
              style={styles.amountInput}
              value={target}
              onChangeText={setTarget}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Date limite (optionnel)</Text>
            <TextInput
              style={styles.input}
              value={deadline}
              onChangeText={setDeadline}
              placeholder="AAAA-MM-JJ"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              onPress={() => {
                resetForm();
                onClose();
              }}
              style={[styles.button, styles.cancelButton]}
            >
              <Text style={styles.cancelButtonText}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSubmit}
              style={[
                styles.button,
                styles.submitButton,
                (!name || !target || parseFloat(target) <= 0) &&
                  styles.buttonDisabled,
              ]}
              disabled={!name || !target || parseFloat(target) <= 0}
            >
              <Text style={styles.submitButtonText}>Créer l'objectif</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};


// ============================================
// Note: Pour supprimer un objectif, utilisez le composant 
// DeleteConfirmModal existant comme ceci:
//
// <DeleteConfirmModal
//   visible={deleteModalVisible}
//   onClose={() => setDeleteModalVisible(false)}
//   onConfirm={() => deleteGoal(selectedGoal.id)}
//   title="Supprimer l'objectif ?"
//   message={`Êtes-vous sûr de vouloir supprimer "${selectedGoal?.name}" ?`}
//   warningMessage="Cette action est irréversible."
// />
// ============================================

// ============================================
// AddAmountModal.tsx
// ============================================
interface AddAmountModalProps {
  visible: boolean;
  goal: Goal | null;
  currentBalance: number;
  onClose: () => void;
  onSubmit: (goalId: string, amount: number) => void;
}

export const AddAmountModal: React.FC<AddAmountModalProps> = ({
  visible,
  goal,
  currentBalance,
  onClose,
  onSubmit,
}) => {
  const [amount, setAmount] = useState('');

  const resetForm = () => {
    setAmount('');
  };

  const handleSubmit = () => {
    const numAmount = parseFloat(amount);
    if (!goal || !amount || numAmount <= 0) return;

    if (numAmount > currentBalance) {
      alert('Solde insuffisant !');
      return;
    }

    onSubmit(goal.id, numAmount);
    resetForm();
    onClose();
  };

  const remaining = goal ? goal.target - goal.current : 0;
  const numAmount = parseFloat(amount) || 0;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Ajouter un montant</Text>
            <TouchableOpacity onPress={() => { resetForm(); onClose(); }}>
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {goal && (
            <>
              <View style={styles.goalInfo}>
                <Text style={styles.goalName}>{goal.name}</Text>
                <Text style={styles.goalProgress}>
                  {goal.current.toLocaleString()} / {goal.target.toLocaleString()} Ar
                </Text>
                <Text style={styles.goalRemaining}>
                  Reste: {remaining.toLocaleString()} Ar
                </Text>
              </View>

              <View style={styles.balanceInfo}>
                <Ionicons name="wallet" size={20} color="#2563EB" />
                <Text style={styles.balanceText}>
                  Solde disponible: {currentBalance.toLocaleString()} Ar
                </Text>
              </View>

              <View style={styles.section}>
                <Text style={styles.label}>Montant à ajouter (Ar)</Text>
                <TextInput
                  style={styles.amountInput}
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor="#9CA3AF"
                />
                {numAmount > currentBalance && (
                  <Text style={styles.errorText}>
                    Le montant dépasse votre solde disponible
                  </Text>
                )}
                {numAmount > remaining && (
                  <Text style={styles.warningText}>
                    Le montant dépasse ce qu'il reste à économiser
                  </Text>
                )}
              </View>

              <View style={styles.quickAmounts}>
                <Text style={styles.quickAmountsLabel}>Montants rapides:</Text>
                <View style={styles.quickAmountsButtons}>
                  {[10000, 25000, 50000, 100000].map((quickAmount) => (
                    <TouchableOpacity
                      key={quickAmount}
                      onPress={() => setAmount(quickAmount.toString())}
                      style={styles.quickAmountButton}
                      disabled={quickAmount > currentBalance}
                    >
                      <Text style={[
                        styles.quickAmountText,
                        quickAmount > currentBalance && styles.quickAmountDisabled
                      ]}>
                        {(quickAmount / 1000).toFixed(0)}k
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </>
          )}

          <View style={styles.actions}>
            <TouchableOpacity
              onPress={() => { resetForm(); onClose(); }}
              style={[styles.button, styles.cancelButton]}
            >
              <Text style={styles.cancelButtonText}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSubmit}
              style={[
                styles.button,
                styles.submitButton,
                (!amount || numAmount <= 0 || numAmount > currentBalance) &&
                  styles.buttonDisabled,
              ]}
              disabled={!amount || numAmount <= 0 || numAmount > currentBalance}
            >
              <Text style={styles.submitButtonText}>Ajouter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

// ============================================
// Styles communs
// ============================================
export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '90%',
  },
  deleteContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 24,
    alignItems: 'center',
  },
  deleteIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  deleteTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  deleteMessage: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
  },
  amountInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  goalInfo: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  goalName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  goalProgress: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  goalRemaining: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
  balanceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  balanceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
    marginLeft: 8,
  },
  errorText: {
    fontSize: 12,
    color: '#DC2626',
    marginTop: 4,
  },
  warningText: {
    fontSize: 12,
    color: '#F59E0B',
    marginTop: 4,
  },
  quickAmounts: {
    marginBottom: 20,
  },
  quickAmountsLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  quickAmountsButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  quickAmountButton: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
  quickAmountDisabled: {
    color: '#9CA3AF',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#E5E7EB',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
  },
  submitButton: {
    backgroundColor: '#2563EB',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  deleteButton: {
    backgroundColor: '#DC2626',
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});