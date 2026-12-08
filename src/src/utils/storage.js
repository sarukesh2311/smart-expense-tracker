// LocalStorage helper utilities with safe error handling

export const STORAGE_KEYS = {
  TRANSACTIONS: 'smart_expense_transactions',
  BUDGETS: 'smart_expense_budgets',
  SAVINGS: 'smart_expense_savings',
  PROFILE: 'smart_expense_profile',
  FILTERS: 'smart_expense_filters'
};

export const loadFromStorage = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    const parsed = JSON.parse(item);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch (error) {
    console.warn(`[localStorage] Error reading key "${key}":`, error);
    return fallback;
  }
};

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`[localStorage] Error saving key "${key}":`, error);
  }
};

export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.warn(`[localStorage] Error removing key "${key}":`, error);
  }
};

export const clearAllAppStorage = () => {
  Object.values(STORAGE_KEYS).forEach((k) => removeFromStorage(k));
};
