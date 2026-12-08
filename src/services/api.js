const TOKEN_KEY = 'smart_expense_token';
const API_BASE = import.meta.env.VITE_API_URL || '/api';

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY);

export const setStoredToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
};

const request = async (path, options = {}) => {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || payload.success === false) {
    const error = new Error(payload.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return payload;
};

// Auth API
export const loginUser = async (email, password) => {
  const res = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  if (res.token) setStoredToken(res.token);
  return res;
};

export const registerUser = async (name, email, password) => {
  const res = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password })
  });
  if (res.token) setStoredToken(res.token);
  return res;
};

export const fetchCurrentUser = () => request('/auth/me');

// Transactions API
export const fetchTransactions = () => request('/transactions');

export const createTransactionApi = (tx) =>
  request('/transactions', {
    method: 'POST',
    body: JSON.stringify({
      title: tx.name,
      amount: Number(tx.amount),
      type: tx.type,
      category: tx.category,
      transaction_date: tx.date,
      description: tx.description || ''
    })
  });

export const updateTransactionApi = (id, tx) =>
  request(`/transactions/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      title: tx.name,
      amount: Number(tx.amount),
      type: tx.type,
      category: tx.category,
      transaction_date: tx.date,
      description: tx.description || ''
    })
  });

export const deleteTransactionApi = (id) =>
  request(`/transactions/${id}`, { method: 'DELETE' });

// Budgets API
export const fetchBudgets = () => request('/budgets');

export const createBudgetApi = (budget) => {
  const now = new Date();
  return request('/budgets', {
    method: 'POST',
    body: JSON.stringify({
      category: budget.category,
      amount: Number(budget.total),
      month: budget.month || now.getMonth() + 1,
      year: budget.year || now.getFullYear()
    })
  });
};

export const updateBudgetApi = (id, budget) =>
  request(`/budgets/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      category: budget.category,
      amount: Number(budget.total),
      month: budget.month,
      year: budget.year
    })
  });

export const deleteBudgetApi = (id) =>
  request(`/budgets/${id}`, { method: 'DELETE' });

// Savings Goals API
export const fetchSavingsGoals = () => request('/savings-goals');

export const createSavingsGoalApi = (goal) =>
  request('/savings-goals', {
    method: 'POST',
    body: JSON.stringify({
      title: goal.title,
      target_amount: Number(goal.target),
      current_amount: Number(goal.current || 0),
      deadline: goal.deadline
    })
  });

export const updateSavingsGoalApi = (id, goal) =>
  request(`/savings-goals/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      title: goal.title,
      target_amount: Number(goal.target),
      current_amount: Number(goal.current || 0),
      deadline: goal.deadline
    })
  });

export const deleteSavingsGoalApi = (id) =>
  request(`/savings-goals/${id}`, { method: 'DELETE' });
