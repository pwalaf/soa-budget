import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Goal } from '../types';

const GOALS_STORAGE_KEY = '@soabudget_goals';

const INITIAL_GOALS: Goal[] = [];

interface UseGoalsProps {
  onAddTransaction?: (transaction: {
    amount: number;
    type: 'expense';
    category: string;
    note: string;
    date: string;
  }) => void;
}

export const useGoals = ({ onAddTransaction }: UseGoalsProps = {}) => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Charger les objectifs au démarrage
  useEffect(() => {
    loadGoals();
  }, []);

  // Sauvegarder automatiquement quand les objectifs changent
  useEffect(() => {
    if (!isLoading) {
      saveGoals(goals);
    }
  }, [goals, isLoading]);

  const loadGoals = async () => {
    try {
      const storedGoals = await AsyncStorage.getItem(GOALS_STORAGE_KEY);
      if (storedGoals) {
        setGoals(JSON.parse(storedGoals));
      } else {
        // Première utilisation : utiliser les données initiales
        setGoals(INITIAL_GOALS);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des objectifs:', error);
      setGoals(INITIAL_GOALS);
    } finally {
      setIsLoading(false);
    }
  };

  const saveGoals = async (goalsToSave: Goal[]) => {
    try {
      await AsyncStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(goalsToSave));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des objectifs:', error);
    }
  };

  const addGoal = (goal: Omit<Goal, 'id' | 'current'>) => {
    const newGoal: Goal = {
      ...goal,
      id: Date.now().toString(),
      current: 0,
      createdAt: new Date().toISOString(),
    };
    setGoals((prev) => [...prev, newGoal]);
  };

  const updateGoal = (id: string, updates: Partial<Goal>) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...updates } : g))
    );
  };

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const addAmountToGoal = (goalId: string, amount: number) => {
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;

    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId
          ? { ...g, current: (g.current || 0) + amount }
          : g
      )
    );

    if (onAddTransaction) {
      onAddTransaction({
        amount,
        type: 'expense',
        category: 'Épargne',
        note: `Ajouté à: ${goal.name}`,
        date: new Date().toISOString(),
      });
    }
  };

  return {
    goals,
    isLoading,
    addGoal,
    updateGoal,
    deleteGoal,
    addAmountToGoal,
  };
};