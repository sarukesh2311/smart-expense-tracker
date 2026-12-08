import React, { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Modal from './components/common/Modal';

import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Analytics from './pages/Analytics';
import SavingsGoals from './pages/SavingsGoals';
import Settings from './pages/Settings';
import Auth from './pages/Auth';

import TransactionForm from './components/transactions/TransactionForm';
import BudgetForm from './components/budgets/BudgetForm';
import SavingsGoalForm from './components/savings/SavingsGoalForm';

import { initialMonthlyTrend, initialUserProfile } from './data/mockData';
import {
  getStoredToken,
  setStoredToken,
  fetchCurrentUser,
  fetchTransactions,
  createTransactionApi,
  updateTransactionApi,
  deleteTransactionApi,
  fetchBudgets,
  createBudgetApi,
  updateBudgetApi,
  deleteBudgetApi,
  fetchSavingsGoals,
  createSavingsGoalApi,
  updateSavingsGoalApi,
  deleteSavingsGoalApi
} from './services/api';

const mapTransactionFromApi = (tx) => ({
  id: tx.id,
  name: tx.title,
  amount: Number(tx.amount),
  type: tx.type,
  category: tx.category,
  date: tx.transaction_date,
  description: tx.description || ''
});

const mapBudgetFromApi = (b) => ({
  id: b.id,
  category: b.category,
  total: Number(b.amount),
  month: b.month,
  year: b.year,
  period: 'Monthly'
});

const mapGoalFromApi = (g) => ({
  id: g.id,
  title: g.title,
  target: Number(g.target_amount),
  current: Number(g.current_amount),
  deadline: g.deadline,
  category: 'Savings'
});

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('December 2026');

  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(getStoredToken()));
  const [isLoading, setIsLoading] = useState(Boolean(getStoredToken()));
  const [apiError, setApiError] = useState('');
  const [modalError, setModalError] = useState('');

  const [transactions, setTransactions] = useState([]);
  const [rawBudgets, setRawBudgets] = useState([]);
  const [savingsGoals, setSavingsGoals] = useState([]);
  const [userProfile, setUserProfile] = useState(initialUserProfile);

  // Modal States
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  const loadDashboardData = async () => {
    setIsLoading(true);
    setApiError('');
    try {
      const [meRes, txRes, bRes, gRes] = await Promise.all([
        fetchCurrentUser(),
        fetchTransactions(),
        fetchBudgets(),
        fetchSavingsGoals()
      ]);

      if (meRes?.data) {
        setUserProfile((prev) => ({
          ...prev,
          name: meRes.data.name,
          email: meRes.data.email
        }));
      }
      setTransactions((txRes.data || []).map(mapTransactionFromApi));
      setRawBudgets((bRes.data || []).map(mapBudgetFromApi));
      setSavingsGoals((gRes.data || []).map(mapGoalFromApi));
      setIsAuthenticated(true);
    } catch (err) {
      if (err.status === 401) {
        setStoredToken(null);
        setIsAuthenticated(false);
      } else {
        setApiError(err.message || 'Failed to load data from server');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (getStoredToken()) {
      loadDashboardData();
    }
  }, []);

  const handleAuthSuccess = (user) => {
    if (user) {
      setUserProfile((prev) => ({ ...prev, name: user.name, email: user.email }));
    }
    setIsAuthenticated(true);
    loadDashboardData();
  };

  const handleLogout = () => {
    setStoredToken(null);
    setIsAuthenticated(false);
    setTransactions([]);
    setRawBudgets([]);
    setSavingsGoals([]);
  };

  // Compute budget spent dynamically from expense transactions
  const budgets = useMemo(() => {
    return rawBudgets.map((b) => {
      const spent = transactions
        .filter((t) => t.type === 'expense' && t.category === b.category)
        .reduce((sum, t) => sum + Number(t.amount || 0), 0);
      return { ...b, spent };
    });
  }, [rawBudgets, transactions]);

  // Compute monthly trend from transactions, falling back to baseline if empty
  const monthlyTrend = useMemo(() => {
    if (transactions.length === 0) return initialMonthlyTrend;

    const grouped = new Map();
    transactions.forEach((t) => {
      const d = new Date(t.date);
      if (Number.isNaN(d.getTime())) return;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = MONTH_NAMES[d.getMonth()];
      if (!grouped.has(key)) {
        grouped.set(key, { key, month: label, income: 0, expense: 0 });
      }
      const entry = grouped.get(key);
      if (t.type === 'income') entry.income += Number(t.amount || 0);
      else entry.expense += Number(t.amount || 0);
    });

    const sorted = Array.from(grouped.values()).sort((a, b) => a.key.localeCompare(b.key));
    return sorted.length > 0 ? sorted : initialMonthlyTrend;
  }, [transactions]);

  // --- Transactions Handlers ---
  const handleApiError = (err, inModal = false) => {
    if (err.status === 401) {
      handleLogout();
      return;
    }
    const msg = err.message || 'Unable to reach the backend server. Make sure backend is running on port 5000.';
    if (inModal) setModalError(msg);
    else setApiError(msg);
  };

  const handleOpenAddTx = () => {
    setEditingTransaction(null);
    setModalError('');
    setIsTxModalOpen(true);
  };

  const handleEditTx = (tx) => {
    setEditingTransaction(tx);
    setModalError('');
    setIsTxModalOpen(true);
  };

  const handleDeleteTx = async (id) => {
    try {
      await deleteTransactionApi(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleSaveTx = async (txData) => {
    setModalError('');
    try {
      if (editingTransaction) {
        const res = await updateTransactionApi(editingTransaction.id, txData);
        const updated = mapTransactionFromApi(res.data);
        setTransactions((prev) => prev.map((t) => (t.id === editingTransaction.id ? updated : t)));
      } else {
        const res = await createTransactionApi(txData);
        const created = mapTransactionFromApi(res.data);
        setTransactions((prev) => [created, ...prev]);
      }
      setIsTxModalOpen(false);
    } catch (err) {
      handleApiError(err, true);
    }
  };

  // --- Budget Handlers ---
  const handleOpenAddBudget = () => {
    setEditingBudget(null);
    setModalError('');
    setIsBudgetModalOpen(true);
  };

  const handleEditBudget = (budget) => {
    setEditingBudget(budget);
    setModalError('');
    setIsBudgetModalOpen(true);
  };

  const handleDeleteBudget = async (id) => {
    try {
      await deleteBudgetApi(id);
      setRawBudgets((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleSaveBudget = async (budgetData) => {
    setModalError('');
    try {
      if (editingBudget) {
        const res = await updateBudgetApi(editingBudget.id, {
          ...editingBudget,
          ...budgetData
        });
        const updated = mapBudgetFromApi(res.data);
        setRawBudgets((prev) => prev.map((b) => (b.id === editingBudget.id ? updated : b)));
      } else {
        const res = await createBudgetApi(budgetData);
        const created = mapBudgetFromApi(res.data);
        setRawBudgets((prev) => [...prev, created]);
      }
      setIsBudgetModalOpen(false);
    } catch (err) {
      handleApiError(err, true);
    }
  };

  // --- Savings Goal Handlers ---
  const handleOpenCreateGoal = () => {
    setEditingGoal(null);
    setModalError('');
    setIsGoalModalOpen(true);
  };

  const handleEditGoal = (goal) => {
    setEditingGoal(goal);
    setModalError('');
    setIsGoalModalOpen(true);
  };

  const handleDeleteGoal = async (id) => {
    try {
      await deleteSavingsGoalApi(id);
      setSavingsGoals((prev) => prev.filter((g) => g.id !== id));
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleSaveGoal = async (goalData) => {
    setModalError('');
    try {
      if (editingGoal) {
        const res = await updateSavingsGoalApi(editingGoal.id, goalData);
        const updated = mapGoalFromApi(res.data);
        setSavingsGoals((prev) => prev.map((g) => (g.id === editingGoal.id ? updated : g)));
      } else {
        const res = await createSavingsGoalApi(goalData);
        const created = mapGoalFromApi(res.data);
        setSavingsGoals((prev) => [...prev, created]);
      }
      setIsGoalModalOpen(false);
    } catch (err) {
      handleApiError(err, true);
    }
  };

  const handleAddFundsToGoal = async (goalId, amount) => {
    const goal = savingsGoals.find((g) => g.id === goalId);
    if (!goal) return;
    const nextAmount = Math.min(goal.current + amount, goal.target * 1.5);
    try {
      const res = await updateSavingsGoalApi(goalId, { ...goal, current: nextAmount });
      const updated = mapGoalFromApi(res.data);
      setSavingsGoals((prev) => prev.map((g) => (g.id === goalId ? updated : g)));
    } catch (err) {
      setApiError(err.message);
    }
  };

  const handleResetData = () => {
    loadDashboardData();
  };

  if (!isAuthenticated) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        userProfile={userProfile}
        onLogout={handleLogout}
      />

      <div className="main-wrapper">
        <Header
          activePage={activePage}
          onOpenAddTransaction={handleOpenAddTx}
          setIsMobileOpen={setIsMobileOpen}
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
        />

        <main className="main-content">
          {apiError && (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: '#fca5a5',
                padding: '10px 14px',
                borderRadius: '10px',
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{apiError}</span>
              <button
                onClick={() => setApiError('')}
                style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer' }}
              >
                Dismiss
              </button>
            </div>
          )}

          {isLoading ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
              Loading your financial data...
            </div>
          ) : (
            <>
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
            </>
          )}
        </main>
      </div>

      {/* Transaction Modal (Add / Edit) */}
      <Modal
        isOpen={isTxModalOpen}
        onClose={() => { setIsTxModalOpen(false); setModalError(''); }}
        title={editingTransaction ? 'Edit Transaction' : 'Record New Transaction'}
        subtitle="Manage cashflow inflows and outflows"
      >
        {modalError && (
          <div style={{ background: 'rgba(239,68,68,0.14)', border: '1px solid rgba(239,68,68,0.35)', color: '#fca5a5', padding: '10px 12px', borderRadius: '8px', marginBottom: '12px', fontSize: '0.88rem' }}>
            {modalError}
          </div>
        )}
        <TransactionForm
          initialData={editingTransaction}
          onSubmit={handleSaveTx}
          onCancel={() => { setIsTxModalOpen(false); setModalError(''); }}
        />
      </Modal>

      {/* Budget Modal (Add / Edit) */}
      <Modal
        isOpen={isBudgetModalOpen}
        onClose={() => { setIsBudgetModalOpen(false); setModalError(''); }}
        title={editingBudget ? 'Edit Category Budget' : 'Set Category Spending Limit'}
        subtitle="Stay disciplined and monitor limits"
      >
        {modalError && (
          <div style={{ background: 'rgba(239,68,68,0.14)', border: '1px solid rgba(239,68,68,0.35)', color: '#fca5a5', padding: '10px 12px', borderRadius: '8px', marginBottom: '12px', fontSize: '0.88rem' }}>
            {modalError}
          </div>
        )}
        <BudgetForm
          initialData={editingBudget}
          onSubmit={handleSaveBudget}
          onCancel={() => { setIsBudgetModalOpen(false); setModalError(''); }}
        />
      </Modal>

      {/* Savings Goal Modal (Create / Edit) */}
      <Modal
        isOpen={isGoalModalOpen}
        onClose={() => { setIsGoalModalOpen(false); setModalError(''); }}
        title={editingGoal ? 'Edit Savings Goal' : 'Create New Savings Milestone'}
        subtitle="Set target amount and completion deadline"
      >
        {modalError && (
          <div style={{ background: 'rgba(239,68,68,0.14)', border: '1px solid rgba(239,68,68,0.35)', color: '#fca5a5', padding: '10px 12px', borderRadius: '8px', marginBottom: '12px', fontSize: '0.88rem' }}>
            {modalError}
          </div>
        )}
        <SavingsGoalForm
          initialData={editingGoal}
          onSubmit={handleSaveGoal}
          onCancel={() => { setIsGoalModalOpen(false); setModalError(''); }}
        />
      </Modal>
    </div>
  );
}

export default App;
