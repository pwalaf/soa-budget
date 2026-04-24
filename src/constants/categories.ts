import { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'alimentation', name: 'Alimentation', icon: '🍔', type: 'expense' },
  { id: 'transport', name: 'Transport', icon: '🚗', type: 'expense' },
  { id: 'logement', name: 'Logement', icon: '🏠', type: 'expense' },
  { id: 'loisirs', name: 'Loisirs', icon: '🎮', type: 'expense' },
  { id: 'education', name: 'Éducation', icon: '📚', type: 'expense' },
  { id: 'sante', name: 'Santé', icon: '💊', type: 'expense' },
  { id: 'salaire', name: 'Salaire', icon: '💰', type: 'income' },
  { id: 'parents', name: 'Parents', icon: '👨‍👩‍👦', type: 'income' },
  { id: 'bourse', name: 'Bourse', icon: '🎓', type: 'income' },
  { id: 'petitboulot', name: 'Petit boulot', icon: '💼', type: 'income' },
  { id: 'autre', name: 'Autre', icon: '📦', type: 'both' },
];

export const EMOJI_LIST = [
  '💰', '🍔', '🚗', '🏠', '🎮', '📚', '💊', '✈️', '🎬', '☕',
  '👕', '📱', '💻', '🎓', '👨‍👩‍👦', '💼', '🎁', '💳', '📦', '⚡',
  '🔧', '🎨', '🏋️', '🎵', '📺', '🛒'
];

