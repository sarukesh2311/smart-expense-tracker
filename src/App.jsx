import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Modal from './components/common/Modal';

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
  initialMonthlyTrend,
  initialUserProfile
} from './data/mockData';

function App() {
  // Navigation State
  const [activePage, setActivePage] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('November 2026');

  // Application Data States (Frontend demo state)
  const [transactions, setTransactions] = useState(initialTransactions);
  const [budgets, setBudgets] = useState(initialBudgets);
  const [savingsGoals, setSavingsGoals] = useState(initialSavingsGoals);
  const [monthlyTrend, setMonthlyTrend] = useState(initialMonthlyTrend);
  const [userProfile, setUserProfile] = useState(initialUserProfile);

  // Modal States
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  // --- Transactions Handlers ---
  const handleOpenAddTx = () => {
    setEditingTransaction(null);
    setIsTxModalOpen(true);
  };

  const handleEditTx = (tx) => {
    setEditingTransaction(tx);
    setIsTxModalOpen(true);
  };

  const handleDeleteTx = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleSaveTx = (txData) => {
    if (editingTransaction) {
      setTransactions((prev) =>
        prev.map((t) => (t.id === editingTransaction.id ? { ...txData, id: t.id } : t))
      );
    } else {
      const newTx = {
        ...txData,
        id: `tx-${Date.now()}`
      };
      setTransactions((prev) => [newTx, ...prev]);

      // If it's an expense, update corresponding budget category spent
      if (txData.type === 'expense') {
        setBudgets((prevBudgets) =>
          prevBudgets.map((b) =>
            b.category === txData.category ? { ...b, spent: b.spent + txData.amount } : b
          )
        );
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
    setBudgets((prev) => prev.filter((b) => b.id !== id));
  };

  const handleSaveBudget = (budgetData) => {
    if (editingBudget) {
      setBudgets((prev) =>
        prev.map((b) => (b.id === editingBudget.id ? { ...budgetData, id: b.id } : b))
      );
    } else {
      const newBudget = {
        ...budgetData,
        id: `b-${Date.now()}`
      };
      setBudgets((prev) => [...prev, newBudget]);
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
    setSavingsGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const handleSaveGoal = (goalData) => {
    if (editingGoal) {
      setSavingsGoals((prev) =>
        prev.map((g) => (g.id === editingGoal.id ? { ...goalData, id: g.id } : g))
      );
    } else {
      const newGoal = {
        ...goalData,
        id: `g-${Date.now()}`
      };
      setSavingsGoals((prev) => [...prev, newGoal]);
    }
    setIsGoalModalOpen(false);
  };

  const handleAddFundsToGoal = (goalId, amount) => {
    setSavingsGoals((prev) =>
      prev.map((g) =>
        g.id === goalId ? { ...g, current: Math.min(g.current + amount, g.target * 1.5) } : g
      )
    );
  };

  // Reset Sample Data
  const handleResetData = () => {
    setTransactions(initialTransactions);
    setBudgets(initialBudgets);
    setSavingsGoals(initialSavingsGoals);
    setMonthlyTrend(initialMonthlyTrend);
    setUserProfile(initialUserProfile);
  };

  return (
    <div className="app-container">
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
              monthlyTrend={monthlyTrend}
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
              onOpenAddBudget={handleOpenAddBudget}
              onEditBudget={handleEditBudget}
              onDeleteBudget={handleDeleteBudget}
              currency={userProfile.currency}
            />
          )}

          {activePage === 'analytics' && (
            <Analytics
              transactions={transactions}
              monthlyTrend={monthlyTrend}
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
        subtitle="Manage cashflow inflows and outflows"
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
        subtitle="Stay disciplined and monitor limits"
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
