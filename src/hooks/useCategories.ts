import { useState, useMemo, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category, TransactionType } from '../types';
import { DEFAULT_CATEGORIES } from '../constants/categories';

const CATEGORIES_STORAGE_KEY = "@soabudget_categories";


export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
      loadCategories();
  }, []);

  useEffect(() => {
    if (!isLoading) {
        saveCategories(categories);
    }
  }, [categories, isLoading]);

  const saveCategories = async (categoriesToSave: Category[]) => {
    try {
        await AsyncStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categoriesToSave));
    } catch (error) {
        console.error('Erreur lors de la sauvegarde des catégories:', error);   
    }
  }

  const loadCategories = async () => {
    try {
        const storedCategories = await AsyncStorage.getItem(CATEGORIES_STORAGE_KEY);
      if (storedCategories) {
        setCategories(JSON.parse(storedCategories));
      } else {
        // Première utilisation : utiliser les données initiales
        setCategories(DEFAULT_CATEGORIES);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des catégories:', error);
      setCategories(DEFAULT_CATEGORIES);
    } finally {
      setIsLoading(false);
    }
  }

  const getAvailableCategories = (transactionType: TransactionType): Category[] => {
    return categories.filter(
      (c) => c.type === transactionType || c.type === 'both'
    );
  };

  const addCategory = (category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
    };
    setCategories((prev) => [...prev, newCategory]);
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const getCategoryByName = (name: string): Category | undefined => {
    return categories.find((c) => c.name === name);
  };

  const expenseCategories = useMemo(
    () => categories.filter((c) => c.type === 'expense' || c.type === 'both'),
    [categories]
  );

  const incomeCategories = useMemo(
    () => categories.filter((c) => c.type === 'income' || c.type === 'both'),
    [categories]
  );

  return {
    categories,
    expenseCategories,
    incomeCategories,
    getAvailableCategories,
    getCategoryByName,
    addCategory,
    updateCategory,
    deleteCategory,
  };
};