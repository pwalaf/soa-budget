import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Category } from '../types';

interface CategoryButtonProps {
  category: Category;
  selected: boolean;
  onPress: () => void;
  color?: string;
}

export const CategoryButton: React.FC<CategoryButtonProps> = ({
  category,
  selected,
  onPress,
  color = '#2563EB',
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        catStyles.button,
        selected && { backgroundColor: color, transform: [{ scale: 1.05 }] },
      ]}
    >
      <Text style={catStyles.icon}>{category.icon}</Text>
      <Text
        style={[catStyles.name, selected && { color: '#FFFFFF' }]}
        numberOfLines={1}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );
};

const catStyles = StyleSheet.create({
  button: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,
  },
  icon: {
    fontSize: 28,
    marginBottom: 4,
  },
  name: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
});
