import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, Alert, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';

// Hooks
import { useTransactions } from './src/hooks/useTransactions';
import { useGoals } from './src/hooks/useGoals';
import { useCategories } from './src/hooks/useCategories';
import { useSearch } from './src/hooks/useSearch';

// Components
import { SearchHeader } from './src/components/SearchHeader';
import { SearchResultsView } from './src/components/SearchResultsView';

// Screens
import { HomeScreen } from './src/screens/HomeScreen';
import { HistoryScreen } from './src/screens/HistoryScreen';
import { GoalsScreen } from './src/screens/GoalsScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';

// Modals
import { AddTransactionModal } from './src/components/modals/AddTransactionModal';

// Types
import { Transaction } from './src/types';

const Tab = createBottomTabNavigator();

export default function App() {
const {
  transactions,
  allTransactions,
  stats,
  timeRange,
  setTimeRange,
  addTransaction,
  updateTransaction,
  deleteTransaction,
} = useTransactions();

const { goals, addGoal, updateGoal, deleteGoal, addAmountToGoal } = useGoals({
  onAddTransaction: addTransaction,
});

  const {
    categories,
    expenseCategories,
    incomeCategories,
    getAvailableCategories,
    getCategoryByName,
    addCategory,
    updateCategory,
    deleteCategory,
  } = useCategories();

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>();
  const [isSearching, setIsSearching] = useState(false);
  const [currentTab, setCurrentTab] = useState<string>('Accueil');

  // Déterminer le type de recherche selon l'onglet actif
  const getSearchType = () => {
    switch (currentTab) {
      case 'Accueil':
      case 'Historique':
        return 'transactions';
      case 'Objectifs':
        return 'goals';
      case 'Réglages':
        return 'categories';
      default:
        return 'all';
    }
  };

  const getSearchPlaceholder = () => {
    switch (currentTab) {
      case 'Accueil':
      case 'Historique':
        return 'Rechercher des transactions...';
      case 'Objectifs':
        return 'Rechercher des objectifs...';
      case 'Réglages':
        return 'Rechercher des catégories...';
      default:
        return 'Rechercher...';
    }
  };

  const { searchQuery, setSearchQuery, results, hasResults } = useSearch(
    allTransactions,
    categories,
    goals,
    getSearchType() as any
  );


 const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transaction);
      setEditingTransaction(undefined);
    } else {
      addTransaction(transaction);
    }
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setShowAddModal(true);
    setIsSearching(false);
  };

  const exportToPDF = async () => {
    try {
      const totalIncome = allTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const totalExpense = allTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      let html = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { 
              font-family: Arial, sans-serif; 
              padding: 20px;
              color: #1F2937;
            }
            h1 { 
              color: #2563EB; 
              border-bottom: 3px solid #2563EB;
              padding-bottom: 10px;
              margin-bottom: 20px;
            }
            .summary {
              background: #F3F4F6;
              padding: 15px;
              border-radius: 8px;
              margin: 20px 0;
            }
            .summary p {
              margin: 8px 0;
            }
            .transaction {
              border: 1px solid #E5E7EB;
              padding: 15px;
              margin: 10px 0;
              border-radius: 8px;
              background: white;
            }
            .income { border-left: 4px solid #10B981; }
            .expense { border-left: 4px solid #EF4444; }
            .amount {
              font-size: 18px;
              font-weight: bold;
              margin: 8px 0;
            }
            .date { 
              color: #6B7280; 
              font-size: 12px;
              margin-bottom: 5px;
            }
            .category { 
              background: #DBEAFE;
              padding: 4px 12px;
              border-radius: 12px;
              display: inline-block;
              font-size: 12px;
              margin-top: 5px;
            }
            .note {
              margin-top: 8px;
              color: #6B7280;
              font-style: italic;
            }
            h2 {
              color: #374151;
              margin-top: 30px;
              margin-bottom: 15px;
            }
          </style>
        </head>
        <body>
          <h1>💰 SoaBudget - Export des Transactions</h1>
          <div class="summary">
            <p><strong>📅 Date d'export:</strong> ${new Date().toLocaleDateString('fr-MG')}</p>
            <p><strong>📊 Total transactions:</strong> ${allTransactions.length}</p>
            <p><strong>💵 Revenus totaux:</strong> ${totalIncome.toLocaleString('fr-MG')} Ar</p>
            <p><strong>💸 Dépenses totales:</strong> ${totalExpense.toLocaleString('fr-MG')} Ar</p>
            <p><strong>💰 Solde:</strong> ${(totalIncome - totalExpense).toLocaleString('fr-MG')} Ar</p>
          </div>
          <h2>📋 Liste des transactions</h2>
      `;

      allTransactions.forEach((t) => {
        const typeClass = t.type === 'income' ? 'income' : 'expense';
        const typeLabel = t.type === 'income' ? '💵 Revenu' : '💸 Dépense';
        
        html += `
          <div class="transaction ${typeClass}">
            <div class="date">${new Date(t.date).toLocaleString('fr-MG')}</div>
            <div style="margin: 5px 0;">
              <strong>${typeLabel}</strong>
              <span class="category">${t.category}</span>
            </div>
            <div class="amount">${t.amount.toLocaleString('fr-MG')} Ar</div>
            ${t.note ? `<div class="note">${t.note}</div>` : ''}
          </div>
        `;
      });

      html += `
        </body>
        </html>
      `;

      const { uri } = await Print.printToFileAsync({ html });

      Alert.alert(
        '✅ PDF généré avec succès',
        `${allTransactions.length} transactions exportées`,
        [
          {
            text: '👍 OK',
            style: 'cancel',
          },
          {
            text: '📂 Ouvrir',
            onPress: async () => {
              try {
                if (await Sharing.isAvailableAsync()) {
                  await Sharing.shareAsync(uri, {
                    mimeType: 'application/pdf',
                    UTI: 'com.adobe.pdf',
                  });
                }
              } catch (error) {
                console.error('Open PDF error:', error);
                Alert.alert('Erreur', "Impossible d'ouvrir le PDF");
              }
            },
          },
          {
            text: '📤 Partager',
            onPress: async () => {
              try {
                if (await Sharing.isAvailableAsync()) {
                  await Sharing.shareAsync(uri, {
                    mimeType: 'application/pdf',
                    dialogTitle: 'Partager vos transactions',
                    UTI: 'com.adobe.pdf',
                  });
                }
              } catch (error) {
                console.error('Share PDF error:', error);
                Alert.alert('Erreur', 'Impossible de partager le PDF');
              }
            },
          },
        ],
        { cancelable: true }
      );
    } catch (error) {
      console.error('Export PDF error:', error);
      Alert.alert('Erreur', "Impossible de générer le PDF");
    }
  };

return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <NavigationContainer>
          {isSearching ? (
            <View style={styles.searchContainer}>
              <SearchHeader
                onSearch={setSearchQuery}
                onClose={() => {
                  setIsSearching(false);
                  setSearchQuery('');
                }}
                placeholder={getSearchPlaceholder()}
              />
              <SearchResultsView
                transactions={results.transactions}
                categories={results.categories}
                goals={results.goals}
                searchQuery={searchQuery}
                onTransactionPress={handleEditTransaction}
                getCategoryByName={getCategoryByName}
              />
            </View>
          ) : (
            <Tab.Navigator
              screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                  let iconName: keyof typeof Ionicons.glyphMap;

                  if (route.name === 'Accueil') {
                    iconName = focused ? 'wallet' : 'wallet-outline';
                  } else if (route.name === 'Historique') {
                    iconName = focused ? 'time' : 'time-outline';
                  } else if (route.name === 'Objectifs') {
                    iconName = focused ? 'flag' : 'flag-outline';
                  } else {
                    iconName = focused ? 'settings' : 'settings-outline';
                  }

                  return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#2563EB',
                tabBarInactiveTintColor: '#9CA3AF',
                tabBarStyle: {
                  backgroundColor: '#F9FAFB',
                  borderTopWidth: 1,
                  borderTopColor: '#E5E7EB',
                  paddingTop: 12,
                  height: 120,
                  shadowOffset: { width: 0, height: -2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                },
                tabBarLabelStyle: {
                  fontSize: 12,
                  fontWeight: '600',
                  marginBottom: 4,
                },
                headerShown: true,
                headerStyle: {
                  backgroundColor: '#F9FAFB',
                  elevation: 1,
                  shadowOpacity: 0,
                  borderBottomWidth: 1,
                  borderBottomColor: '#E5E7EB',
                },
                headerTitleStyle: {
                  fontSize: 24,
                  fontWeight: '700',
                  color: '#1F2937',
                },
                headerTitle: route.name,
                headerTitleAlign: 'left',
                headerRight: () => (
                  <TouchableOpacity
                    onPress={() => setIsSearching(true)}
                    style={styles.searchButton}
                  >
                    <Ionicons name="search" size={28} color="#2563EB" />
                  </TouchableOpacity>
                ),
              })}
              screenListeners={{
                state: (e) => {
                  const state = e.data.state;
                  if (state) {
                    const currentRoute = state.routes[state.index];
                    setCurrentTab(currentRoute.name);
                  }
                },
              }}
            >
              <Tab.Screen name="Accueil">
                {() => (
                  <HomeScreen
                    stats={stats}
                    transactions={transactions}
                    timeRange={timeRange}
                    onTimeRangeChange={setTimeRange}
                    getCategoryByName={getCategoryByName}
                  />
                )}
              </Tab.Screen>

              <Tab.Screen name="Historique">
                {() => (
                  <HistoryScreen
                    transactions={transactions}
                    timeRange={timeRange}
                    onTimeRangeChange={setTimeRange}
                    onEditTransaction={handleEditTransaction}
                    onDeleteTransaction={deleteTransaction}
                    getCategoryByName={getCategoryByName}
                    onExport={exportToPDF}
                  />
                )}
              </Tab.Screen>

              <Tab.Screen name="Objectifs">
                {() => (
                  <GoalsScreen 
                    goals={goals} 
                    currentBalance={stats.balance}
                    onAddGoal={addGoal}
                    onUpdateGoal={updateGoal}
                    onDeleteGoal={deleteGoal}
                    onAddAmountToGoal={addAmountToGoal}
                  />
                )}
              </Tab.Screen>

              <Tab.Screen name="Réglages">
                {() => (
                  <SettingsScreen
                    expenseCategories={expenseCategories}
                    incomeCategories={incomeCategories}
                    onAddCategory={addCategory}
                    onUpdateCategory={updateCategory}
                    onDeleteCategory={deleteCategory}
                  />
                )}
              </Tab.Screen>
            </Tab.Navigator>
          )}
        </NavigationContainer>

        {/* Floating Action Button */}
        {!isSearching && (
          <TouchableOpacity
            onPress={() => setShowAddModal(true)}
            style={styles.fab}
          >
            <Ionicons name="add" size={32} color="#FFFFFF" />
          </TouchableOpacity>
        )}

        {/* Add Transaction Modal */}
        <AddTransactionModal
          visible={showAddModal}
          onClose={() => {
            setShowAddModal(false);
            setEditingTransaction(undefined);
          }}
          onSubmit={handleAddTransaction}
          categories={categories}
          editingTransaction={editingTransaction}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  searchContainer: {
    flex: 1,
  },
  searchButton: {
    marginRight: 16,
    padding: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 130,
    right: 20,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});