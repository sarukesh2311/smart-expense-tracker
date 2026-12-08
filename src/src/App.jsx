import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Modal from './components/common/Modal';
import Toast from './components/common/Toast';

import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Analytics from './pages/Analytics';
import SavingsGoals from './pages/SavingsGoals';
import Settings from './pages/Settings';

import TransactionForm from './components/transactions/TransactionForm';
import BudgetForm from './components/budgets/BudgetForm';
import SavingsGoalForm from './components/savings/SavingsGoalForm';

import {
  initialTransactions,
  initialBudgets,
  initialSavingsGoals,
  initialUserProfile
} from './data/mockData';

import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  clearAllAppStorage
} from './utils/storage';

function App() {
  // Navigation State
  const [activePage, setActivePage] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('November 2026');

  // --- LocalStorage State Initialization ---
  const [transactions, setTransactions] = useState(() => {
    return loadFromStorage(STORAGE_KEYS.TRANSACTIONS, initialTransactions);
  });

  const [budgets, setBudgets] = useState(() => {
    return loadFromStorage(STORAGE_KEYS.BUDGETS, initialBudgets);
  });

  const [savingsGoals, setSavingsGoals] = useState(() => {
    return loadFromStorage(STORAGE_KEYS.SAVINGS, initialSavingsGoals);
  });

  const [userProfile, setUserProfile] = useState(() => {
    return loadFromStorage(STORAGE_KEYS.PROFILE, initialUserProfile);
  });

  // --- Toast Notification State ---
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ title, message, type = 'success' }) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    const newToast = { id, title, message, type };
    setToasts((prev) => [...prev, newToast]);

    // Auto dismiss after 3.5 seconds
    setTimeout(() => {
      setToasts((current) => current.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const handleDismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // --- LocalStorage Persistence Effects ---
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions);
  }, [transactions]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.BUDGETS, budgets);
  }, [budgets]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SAVINGS, savingsGoals);
  }, [savingsGoals]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROFILE, userProfile);
  }, [userProfile]);

  // --- Modal States ---
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  // --- Transaction Handlers ---
  const handleOpenAddTx = () => {
    setEditingTransaction(null);
    setIsTxModalOpen(true);
  };

  const handleEditTx = (tx) => {
    setEditingTransaction(tx);
    setIsTxModalOpen(true);
  };

  const handleDeleteTx = (id) => {
    const tx = transactions.find((t) => t.id === id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    addToast({
      title: 'Transaction Deleted',
      message: `"${tx?.name || 'Item'}" removed successfully.`,
      type: 'info'
    });
  };

  const handleSaveTx = (txData) => {
    if (editingTransaction) {
      setTransactions((prev) =>
        prev.map((t) => (t.id === editingTransaction.id ? { ...txData, id: t.id } : t))
      );
      addToast({
        title: 'Transaction Updated',
        message: `Changes to "${txData.name}" were saved.`,
        type: 'success'
      });
    } else {
      const newTx = {
        ...txData,
        id: `tx-${Date.now()}`
      };
      setTransactions((prev) => [newTx, ...prev]);

      addToast({
        title: 'Transaction Recorded',
        message: `${txData.type === 'income' ? 'Income' : 'Expense'} "${txData.name}" added successfully.`,
        type: 'success'
      });

      // Budget alert check if expense added
      if (txData.type === 'expense') {
        const matchingBudget = budgets.find(
          (b) => b.category.toLowerCase().trim() === txData.category.toLowerCase().trim()
        );
        if (matchingBudget && matchingBudget.total > 0) {
          const currentCategorySpent = transactions
            .filter(
              (t) =>
                t.type === 'expense' &&
                t.category.toLowerCase().trim() === txData.category.toLowerCase().trim()
            )
            .reduce((sum, t) => sum + t.amount, 0);

          const newTotalSpent = currentCategorySpent + txData.amount;
          const ratio = (newTotalSpent / matchingBudget.total) * 100;

          if (ratio >= 100) {
            addToast({
              title: 'Budget Exceeded!',
              message: `Expenses in "${matchingBudget.category}" exceeded the set cap!`,
              type: 'error'
            });
          } else if (ratio >= 80) {
            addToast({
              title: 'Budget Alert (80%+)',
              message: `"${matchingBudget.category}" is at ${Math.round(ratio)}% of your limit.`,
              type: 'warning'
            });
          }
        }
      }
    }
    setIsTxModalOpen(false);
  };

  // --- Budget Handlers ---
  const handleOpenAddBudget = () => {
    setEditingBudget(null);
    setIsBudgetModalOpen(true);
  };

  const handleEditBudget = (budget) => {
    setEditingBudget(budget);
    setIsBudgetModalOpen(true);
  };

  const handleDeleteBudget = (id) => {
    const budget = budgets.find((b) => b.id === id);
    setBudgets((prev) => prev.filter((b) => b.id !== id));
    addToast({
      title: 'Budget Removed',
      message: `Category cap for "${budget?.category}" was deleted.`,
      type: 'info'
    });
  };

  const handleSaveBudget = (budgetData) => {
    if (editingBudget) {
      setBudgets((prev) =>
        prev.map((b) => (b.id === editingBudget.id ? { ...budgetData, id: b.id } : b))
      );
      addToast({
        title: 'Budget Updated',
        message: `Limit for "${budgetData.category}" modified.`,
        type: 'success'
      });
    } else {
      // Check if category already has a budget
      const existing = budgets.find(
        (b) => b.category.toLowerCase().trim() === budgetData.category.toLowerCase().trim()
      );
      if (existing) {
        setBudgets((prev) =>
          prev.map((b) => (b.id === existing.id ? { ...b, total: budgetData.total } : b))
        );
        addToast({
          title: 'Budget Updated',
          message: `Existing limit for "${budgetData.category}" adjusted.`,
          type: 'info'
        });
      } else {
        const newBudget = {
          ...budgetData,
          id: `b-${Date.now()}`
        };
        setBudgets((prev) => [...prev, newBudget]);
        addToast({
          title: 'Budget Created',
          message: `Monthly cap of $${budgetData.total} set for ${budgetData.category}.`,
          type: 'success'
        });
      }
    }
    setIsBudgetModalOpen(false);
  };

  // --- Savings Goal Handlers ---
  const handleOpenCreateGoal = () => {
    setEditingGoal(null);
    setIsGoalModalOpen(true);
  };

  const handleEditGoal = (goal) => {
    setEditingGoal(goal);
    setIsGoalModalOpen(true);
  };

  const handleDeleteGoal = (id) => {
    const goal = savingsGoals.find((g) => g.id === id);
    setSavingsGoals((prev) => prev.filter((g) => g.id !== id));
    addToast({
      title: 'Goal Removed',
      message: `Savings target "${goal?.title}" was deleted.`,
      type: 'info'
    });
  };

  const handleSaveGoal = (goalData) => {
    if (editingGoal) {
      setSavingsGoals((prev) =>
        prev.map((g) => (g.id === editingGoal.id ? { ...goalData, id: g.id } : g))
      );
      addToast({
        title: 'Goal Updated',
        message: `Milestone "${goalData.title}" updated.`,
        type: 'success'
      });
    } else {
      const newGoal = {
        ...goalData,
        id: `g-${Date.now()}`
      };
      setSavingsGoals((prev) => [...prev, newGoal]);
      addToast({
        title: 'Goal Created',
        message: `Target of $${goalData.target} set for "${goalData.title}".`,
        type: 'success'
      });
    }
    setIsGoalModalOpen(false);
  };

  const handleAddFundsToGoal = (goalId, amount) => {
    setSavingsGoals((prev) =>
      prev.map((g) => {
        if (g.id === goalId) {
          const newCurrent = Math.min(g.current + amount, g.target);
          return { ...g, current: newCurrent };
        }
        return g;
      })
    );

    const goal = savingsGoals.find((g) => g.id === goalId);
    addToast({
      title: 'Savings Deposited',
      message: `Added funds toward "${goal?.title || 'Goal'}". Keep it up!`,
      type: 'success'
    });
  };

  // --- Reset Sample Data ---
  const handleResetData = () => {
    clearAllAppStorage();
    setTransactions(initialTransactions);
    setBudgets(initialBudgets);
    setSavingsGoals(initialSavingsGoals);
    setUserProfile(initialUserProfile);

    addToast({
      title: 'Default Data Restored',
      message: 'All transactions, budgets, and goals were reset to sample data.',
      type: 'info'
    });
  };

  return (
    <div className="app-container">
      {/* Toast Notification Container */}
      <Toast toasts={toasts} onDismiss={handleDismissToast} />

      {/* Sidebar Navigation */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        userProfile={userProfile}
      />

      {/* Main Content Area */}
      <div className="main-wrapper">
        <Header
          activePage={activePage}
          onOpenAddTransaction={handleOpenAddTx}
          setIsMobileOpen={setIsMobileOpen}
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
        />

        <main className="main-content">
          {activePage === 'dashboard' && (
            <Dashboard
              transactions={transactions}
              budgets={budgets}
              savingsGoals={savingsGoals}
              onOpenAddTransaction={handleOpenAddTx}
              setActivePage={setActivePage}
              currency={userProfile.currency}
            />
          )}

          {activePage === 'transactions' && (
            <Transactions
              transactions={transactions}
              onOpenAdd={handleOpenAddTx}
              onEdit={handleEditTx}
              onDelete={handleDeleteTx}
              currency={userProfile.currency}
            />
          )}

          {activePage === 'budgets' && (
            <Budgets
              budgets={budgets}
              transactions={transactions}
              onOpenAddBudget={handleOpenAddBudget}
              onEditBudget={handleEditBudget}
              onDeleteBudget={handleDeleteBudget}
              currency={userProfile.currency}
            />
          )}

          {activePage === 'analytics' && (
            <Analytics
              transactions={transactions}
              currency={userProfile.currency}
            />
          )}

          {activePage === 'savings' && (
            <SavingsGoals
              savingsGoals={savingsGoals}
              onOpenCreateGoal={handleOpenCreateGoal}
              onEditGoal={handleEditGoal}
              onDeleteGoal={handleDeleteGoal}
              onAddFundsToGoal={handleAddFundsToGoal}
              currency={userProfile.currency}
            />
          )}

          {activePage === 'settings' && (
            <Settings
              userProfile={userProfile}
              onUpdateProfile={setUserProfile}
              onResetData={handleResetData}
            />
          )}
        </main>
      </div>

      {/* Transaction Modal (Add / Edit) */}
      <Modal
        isOpen={isTxModalOpen}
        onClose={() => setIsTxModalOpen(false)}
        title={editingTransaction ? 'Edit Transaction' : 'Record New Transaction'}
        subtitle="Manage cashflow inflows and outflows with real-time calculations"
      >
        <TransactionForm
          initialData={editingTransaction}
          onSubmit={handleSaveTx}
          onCancel={() => setIsTxModalOpen(false)}
        />
      </Modal>

      {/* Budget Modal (Add / Edit) */}
      <Modal
        isOpen={isBudgetModalOpen}
        onClose={() => setIsBudgetModalOpen(false)}
        title={editingBudget ? 'Edit Category Budget' : 'Set Category Spending Limit'}
        subtitle="Establish monthly allocation to monitor limits and warnings"
      >
        <BudgetForm
          initialData={editingBudget}
          onSubmit={handleSaveBudget}
          onCancel={() => setIsBudgetModalOpen(false)}
        />
      </Modal>

      {/* Savings Goal Modal (Create / Edit) */}
      <Modal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        title={editingGoal ? 'Edit Savings Goal' : 'Create New Savings Milestone'}
        subtitle="Set target amount and completion deadline"
      >
        <SavingsGoalForm
          initialData={editingGoal}
          onSubmit={handleSaveGoal}
          onCancel={() => setIsGoalModalOpen(false)}
        />
      </Modal>
    </div>
  );
}

export default App;
