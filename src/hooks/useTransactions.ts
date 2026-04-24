import { useState, useMemo, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction, Stats, TimeRange } from '../types';
import { getDateRange } from '../utils/format';

const TRANSACTION_STORAGE_KEY = '@soabudget_transactions';

const INITIAL_TRANSACTIONS: Transaction[] = [];

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [timeRange, setTimeRange] = useState<TimeRange>('month');
  const [isLoading, setIsLoading] = useState(true);

  // Charger les transactions au démarrage
  useEffect(() => {
      loadTransactions();
  }, [])

 // Sauvegarder automatiquement quand les objectifs changent
  useEffect(() => {
    if (!isLoading) {
      saveTransactions(transactions);
    }
  }, [transactions, isLoading]);

  const saveTransactions = async (transactionsToSave: Transaction[]) => {
    try {
      await AsyncStorage.setItem(TRANSACTION_STORAGE_KEY, JSON.stringify(transactionsToSave));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des objectifs:', error);
    }
  };


  const loadTransactions = async () => {
    try {
      const storedTransactions = await AsyncStorage.getItem(TRANSACTION_STORAGE_KEY);
      if (storedTransactions) {
        setTransactions(JSON.parse(storedTransactions));
      } else {
        // Première utilisation : utiliser les données initiales
        setTransactions(INITIAL_TRANSACTIONS);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des objectifs:', error);
      setTransactions(INITIAL_TRANSACTIONS);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredTransactions = useMemo(() => {
    const { start, end } = getDateRange(timeRange);
    return transactions
      .filter((t) => {
        const tDate = new Date(t.date);
        return tDate >= start && tDate <= end;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, timeRange]);

  const stats = useMemo((): Stats => {
    const income = filteredTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = filteredTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expenses, balance: income - expenses };
  }, [filteredTransactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const updateTransaction = (id: string, transaction: Omit<Transaction, 'id'>) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...transaction, id } : t))
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return {
    transactions: filteredTransactions,
    allTransactions: transactions,
    stats,
    timeRange,
    setTimeRange,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };
};
