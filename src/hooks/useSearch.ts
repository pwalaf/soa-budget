import { useState, useMemo } from 'react';
import { Transaction, Category, Goal } from '../types';

type SearchType = 'all' | 'transactions' | 'categories' | 'goals';

interface SearchResults {
  transactions: Transaction[];
  categories: Category[];
  goals: Goal[];
}

export const useSearch = (
  transactions: Transaction[],
  categories: Category[],
  goals: Goal[],
  searchType: SearchType = 'all'
) => {
  const [searchQuery, setSearchQuery] = useState('');

  const results: SearchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return {
        transactions: [],
        categories: [],
        goals: [],
      };
    }

    const query = searchQuery.toLowerCase();

    const filteredTransactions =
      searchType === 'all' || searchType === 'transactions'
        ? transactions.filter(
            (t) =>
              t.category.toLowerCase().includes(query) ||
              t.note.toLowerCase().includes(query) ||
              t.amount.toString().includes(query)
          )
        : [];

    const filteredCategories =
      searchType === 'all' || searchType === 'categories'
        ? categories.filter((c) => c.name.toLowerCase().includes(query))
        : [];

    const filteredGoals =
      searchType === 'all' || searchType === 'goals'
        ? goals.filter(
            (g) =>
              g.name.toLowerCase().includes(query) ||
              g.target.toString().includes(query) || 
              g.current.toString().includes(query)
          )
        : [];

    return {
      transactions: filteredTransactions,
      categories: filteredCategories,
      goals: filteredGoals,
    };
  }, [searchQuery, transactions, categories, goals, searchType]);

  return {
    searchQuery,
    setSearchQuery,
    results,
    hasResults:
      results.transactions.length > 0 ||
      results.categories.length > 0 ||
      results.goals.length > 0,
  };
};