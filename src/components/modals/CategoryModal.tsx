import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Category, CategoryType } from '../../types';
import { EMOJI_LIST } from '../../constants/categories';

interface CategoryModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (category: Omit<Category, 'id'>) => void;
  editingCategory?: Category;
}

export const CategoryModal: React.FC<CategoryModalProps> = ({
  visible,
  onClose,
  onSubmit,
  editingCategory,
}) => {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('📦');
  const [type, setType] = useState<CategoryType>('expense');

  useEffect(() => {
    if (editingCategory) {
      setName(editingCategory.name);
      setIcon(editingCategory.icon);
      setType(editingCategory.type);
    } else {
      resetForm();
    }
  }, [editingCategory, visible]);

  const resetForm = () => {
    setName('');
    setIcon('📦');
    setType('expense');
  };

  const handleSubmit = () => {
    if (!name) return;

    onSubmit({
      name,
      icon,
      type,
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
            <Text style={styles.title}>
              {editingCategory ? 'Modifier catégorie' : 'Nouvelle catégorie'}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.section}>
              <Text style={styles.label}>Nom de la catégorie</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Ex: Famille"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.section}>
              <Text style={styles.label}>Type</Text>
              <View style={styles.typeSelector}>
                <TouchableOpacity
                  onPress={() => setType('expense')}
                  style={[
                    styles.typeButton,
                    type === 'expense' && styles.typeButtonExpense,
                  ]}
                >
                  <Text
                    style={[
                      styles.typeButtonText,
                      type === 'expense' && styles.typeButtonTextActive,
                    ]}
                  >
                    Dépense
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setType('income')}
                  style={[
                    styles.typeButton,
                    type === 'income' && styles.typeButtonIncome,
                  ]}
                >
                  <Text
                    style={[
                      styles.typeButtonText,
                      type === 'income' && styles.typeButtonTextActive,
                    ]}
                  >
                    Revenu
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setType('both')}
                  style={[
                    styles.typeButton,
                    type === 'both' && styles.typeButtonBoth,
                  ]}
                >
                  <Text
                    style={[
                      styles.typeButtonText,
                      type === 'both' && styles.typeButtonTextActive,
                    ]}
                  >
                    Mixte
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.label}>Choisir un emoji</Text>
              <View style={styles.iconPreview}>
                <Text style={styles.iconPreviewText}>{icon}</Text>
              </View>
              <View style={styles.emojiGrid}>
                {EMOJI_LIST.map((emoji) => (
                  <TouchableOpacity
                    key={emoji}
                    onPress={() => setIcon(emoji)}
                    style={[
                      styles.emojiButton,
                      icon === emoji && styles.emojiButtonSelected,
                    ]}
                  >
                    <Text style={styles.emoji}>{emoji}</Text>
                  </TouchableOpacity>
                ))}
              </View>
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
                  !name && styles.buttonDisabled,
                ]}
                disabled={!name}
              >
                <Text style={styles.submitButtonText}>
                  {editingCategory ? 'Modifier' : 'Créer'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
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
    marginBottom: 24,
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
  typeSelector: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 4,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  typeButtonExpense: {
    backgroundColor: '#DC2626',
  },
  typeButtonIncome: {
    backgroundColor: '#16A34A',
  },
  typeButtonBoth: {
    backgroundColor: '#2563EB',
  },
  typeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  typeButtonTextActive: {
    color: '#FFFFFF',
  },
  iconPreview: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 12,
  },
  iconPreviewText: {
    fontSize: 64,
  },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 8,
    maxHeight: 200,
  },
  emojiButton: {
    width: '12.5%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    margin: 2,
  },
  emojiButtonSelected: {
    backgroundColor: '#2563EB',
    transform: [{ scale: 1.1 }],
  },
  emoji: {
    fontSize: 24,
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