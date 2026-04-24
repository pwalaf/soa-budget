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
        style={goalStyles.overlay}
      >
        <View style={goalStyles.container}>
          <View style={goalStyles.header}>
            <Text style={goalStyles.title}>Nouvel objectif</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View style={goalStyles.section}>
            <Text style={goalStyles.label}>Nom de l'objectif</Text>
            <TextInput
              style={goalStyles.input}
              value={name}
              onChangeText={setName}
              placeholder="Ex: Nouveau laptop"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={goalStyles.section}>
            <Text style={goalStyles.label}>Montant cible (Ar)</Text>
            <TextInput
              style={goalStyles.amountInput}
              value={target}
              onChangeText={setTarget}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={goalStyles.section}>
            <Text style={goalStyles.label}>Date limite (optionnel)</Text>
            <TextInput
              style={goalStyles.input}
              value={deadline}
              onChangeText={setDeadline}
              placeholder="AAAA-MM-JJ"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={goalStyles.actions}>
            <TouchableOpacity
              onPress={() => {
                resetForm();
                onClose();
              }}
              style={[goalStyles.button, goalStyles.cancelButton]}
            >
              <Text style={goalStyles.cancelButtonText}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSubmit}
              style={[
                goalStyles.button,
                goalStyles.submitButton,
                (!name || !target || parseFloat(target) <= 0) &&
                  goalStyles.buttonDisabled,
              ]}
              disabled={!name || !target || parseFloat(target) <= 0}
            >
              <Text style={goalStyles.submitButtonText}>Créer l'objectif</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const goalStyles = StyleSheet.create({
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
  buttonDisabled: {
    opacity: 0.5,
  },
});