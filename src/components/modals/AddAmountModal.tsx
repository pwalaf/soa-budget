import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Goal } from '../../types';
import { styles } from './GoalModal';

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

  // Protection contre undefined avec || 0
  const remaining = goal ? (goal.target || 0) - (goal.current || 0) : 0;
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
                  {(goal.current || 0).toLocaleString()} / {(goal.target || 0).toLocaleString()} Ar
                </Text>
                <Text style={styles.goalRemaining}>
                  Reste: {remaining.toLocaleString()} Ar
                </Text>
              </View>

              <View style={styles.balanceInfo}>
                <Ionicons name="wallet" size={20} color="#2563EB" />
                <Text style={styles.balanceText}>
                  Solde disponible: {(currentBalance || 0).toLocaleString()} Ar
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
                {numAmount > remaining && numAmount <= currentBalance && (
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