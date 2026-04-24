import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CategoryModal } from '../components/modals/CategoryModal';
import { DeleteConfirmModal } from '../components/modals/DeleteConfirmModal';
import { Category } from '../types';

interface SettingsScreenProps {
  expenseCategories: Category[];
  incomeCategories: Category[];
  onAddCategory: (category: Omit<Category, 'id'>) => void;
  onUpdateCategory: (id: string, updates: Partial<Category>) => void;
  onDeleteCategory: (id: string) => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  expenseCategories,
  incomeCategories,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
}) => {
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | undefined>();
  const [deleteModal, setDeleteModal] = useState<{
    visible: boolean;
    id: string;
    name: string;
  }>({ visible: false, id: '', name: '' });

  const handleSubmitCategory = (category: Omit<Category, 'id'>) => {
    if (editingCategory) {
      onUpdateCategory(editingCategory.id, category);
    } else {
      onAddCategory(category);
    }
    setEditingCategory(undefined);
  };

  const CategoryItem: React.FC<{ category: Category }> = ({ category }) => (
    <View style={settingsStyles.categoryItem}>
      <View style={settingsStyles.categoryIcon}>
        <Text style={settingsStyles.categoryIconText}>{category.icon}</Text>
      </View>
      <View style={settingsStyles.categoryInfo}>
        <Text style={settingsStyles.categoryName}>{category.name}</Text>
        <Text style={settingsStyles.categoryType}>
          {category.type === 'both' ? 'Mixte' : category.type === 'income' ? 'Revenu' : 'Dépense'}
        </Text>
      </View>
      <View style={settingsStyles.categoryActions}>
        <TouchableOpacity
          onPress={() => {
            setEditingCategory(category);
            setShowCategoryModal(true);
          }}
          style={settingsStyles.actionButton}
        >
          <Ionicons name="pencil" size={16} color="#2563EB" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            setDeleteModal({
              visible: true,
              id: category.id,
              name: category.name,
            })
          }
          style={settingsStyles.actionButton}
        >
          <Ionicons name="trash" size={16} color="#DC2626" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={settingsStyles.container}>
    <View style={settingsStyles.header}>
      <Text style={settingsStyles.title}>Catégories</Text>
      <TouchableOpacity
        onPress={() => {
          setEditingCategory(undefined);
          setShowCategoryModal(true);
        }}
        style={settingsStyles.addButton}
      >
        <Ionicons name="add-circle-outline" size={24} color="#FFFFFF" />
        <Text style={settingsStyles.addButtonText}>Nouvelle</Text>
      </TouchableOpacity>
    </View>

    <ScrollView style={settingsStyles.content} showsVerticalScrollIndicator={false}>
      <View style={settingsStyles.section}>
        <Text style={settingsStyles.sectionTitle}>Catégories de dépenses</Text>
        {expenseCategories.map((cat) => (
          <CategoryItem key={cat.id} category={cat} />
        ))}
      </View>

      <View style={settingsStyles.section}>
        <Text style={settingsStyles.sectionTitle}>Catégories de revenus</Text>
        {incomeCategories.map((cat) => (
          <CategoryItem key={cat.id} category={cat} />
        ))}
      </View>
    </ScrollView>

      <CategoryModal
        visible={showCategoryModal}
        onClose={() => {
          setShowCategoryModal(false);
          setEditingCategory(undefined);
        }}
        onSubmit={handleSubmitCategory}
        editingCategory={editingCategory}
      />

      <DeleteConfirmModal
        visible={deleteModal.visible}
        onClose={() => setDeleteModal({ visible: false, id: '', name: '' })}
        onConfirm={() => onDeleteCategory(deleteModal.id)}
        title="Confirmer la suppression"
        message={`Êtes-vous sûr de vouloir supprimer cette catégorie "${deleteModal.name}" ?`}
        warningMessage="Les transactions associées ne seront pas supprimées"
      />
    </View>
  );
};

const settingsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 12,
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
  categoryIconText: {
    fontSize: 28,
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
  categoryActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 8,
  },
});