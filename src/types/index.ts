export type TransactionType = 'income' | 'expense';
export type CategoryType = 'income' | 'expense' | 'both';
export type TimeRange = 'day' | 'week' | 'month';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  note: string;
  date: string;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  createdAt?: string;
  deadline?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  type: CategoryType;
}

export interface Stats {
  income: number;
  expenses: number;
  balance: number;
}