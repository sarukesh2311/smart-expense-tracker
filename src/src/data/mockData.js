// Realistic mock data for Smart Expense Tracker

export const initialTransactions = [
  {
    id: 'tx-1',
    name: 'Tech Corp Monthly Salary',
    amount: 5400,
    type: 'income',
    category: 'Salary',
    date: '2026-11-01'
  },
  {
    id: 'tx-2',
    name: 'Downtown Modern Apartment Rent',
    amount: 1450,
    type: 'expense',
    category: 'Bills',
    date: '2026-11-02'
  },
  {
    id: 'tx-3',
    name: 'Whole Foods Market Groceries',
    amount: 215,
    type: 'expense',
    category: 'Food',
    date: '2026-11-04'
  },
  {
    id: 'tx-4',
    name: 'Freelance UI/UX Consulting',
    amount: 950,
    type: 'income',
    category: 'Freelance',
    date: '2026-11-06'
  },
  {
    id: 'tx-5',
    name: 'Electric & High-Speed Internet Bill',
    amount: 180,
    type: 'expense',
    category: 'Bills',
    date: '2026-11-08'
  },
  {
    id: 'tx-6',
    name: 'Uber Rides & City Commute',
    amount: 65,
    type: 'expense',
    category: 'Transport',
    date: '2026-11-10'
  },
  {
    id: 'tx-7',
    name: 'Apple Store Keyboard & Accessories',
    amount: 249,
    type: 'expense',
    category: 'Shopping',
    date: '2026-11-12'
  },
  {
    id: 'tx-8',
    name: 'Premium Fitness Club Membership',
    amount: 90,
    type: 'expense',
    category: 'Health',
    date: '2026-11-14'
  },
  {
    id: 'tx-9',
    name: 'Dinner with Colleagues at Bistro',
    amount: 120,
    type: 'expense',
    category: 'Food',
    date: '2026-11-16'
  },
  {
    id: 'tx-10',
    name: 'Netflix & Spotify Family Subscriptions',
    amount: 35,
    type: 'expense',
    category: 'Entertainment',
    date: '2026-11-18'
  },
  {
    id: 'tx-11',
    name: 'Online Fullstack Masterclass',
    amount: 199,
    type: 'expense',
    category: 'Education',
    date: '2026-11-19'
  },
  {
    id: 'tx-12',
    name: 'Dividend Payment - Bluechip Stocks',
    amount: 320,
    type: 'income',
    category: 'Investments',
    date: '2026-11-20'
  }
];

export const initialBudgets = [
  {
    id: 'b-1',
    category: 'Food',
    spent: 480,
    total: 700,
    period: 'Monthly'
  },
  {
    id: 'b-2',
    category: 'Transport',
    spent: 190,
    total: 300,
    period: 'Monthly'
  },
  {
    id: 'b-3',
    category: 'Shopping',
    spent: 420,
    total: 500,
    period: 'Monthly'
  },
  {
    id: 'b-4',
    category: 'Bills',
    spent: 1630,
    total: 1750,
    period: 'Monthly'
  },
  {
    id: 'b-5',
    category: 'Health',
    spent: 140,
    total: 250,
    period: 'Monthly'
  },
  {
    id: 'b-6',
    category: 'Entertainment',
    spent: 185,
    total: 200,
    period: 'Monthly'
  },
  {
    id: 'b-7',
    category: 'Education',
    spent: 199,
    total: 350,
    period: 'Monthly'
  }
];

export const initialSavingsGoals = [
  {
    id: 'g-1',
    title: 'Emergency Rainy Day Fund',
    target: 10000,
    current: 7800,
    deadline: '2026-12-31',
    category: 'Safety'
  },
  {
    id: 'g-2',
    title: 'MacBook Pro M4 Max',
    target: 3200,
    current: 2400,
    deadline: '2027-02-15',
    category: 'Gadgets'
  },
  {
    id: 'g-3',
    title: 'Summer Vacation to Tokyo',
    target: 5000,
    current: 2150,
    deadline: '2027-06-01',
    category: 'Travel'
  },
  {
    id: 'g-4',
    title: 'New Electric Commuter Bike',
    target: 1800,
    current: 1250,
    deadline: '2027-04-10',
    category: 'Lifestyle'
  }
];

export const initialMonthlyTrend = [
  { month: 'Jun', income: 5800, expense: 3200 },
  { month: 'Jul', income: 6100, expense: 3450 },
  { month: 'Aug', income: 5900, expense: 3100 },
  { month: 'Sep', income: 6400, expense: 3600 },
  { month: 'Oct', income: 6200, expense: 3300 },
  { month: 'Nov', income: 6670, expense: 3244 }
];

export const initialCategories = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Health',
  'Entertainment',
  'Education',
  'Salary',
  'Freelance',
  'Investments',
  'Other'
];

export const initialUserProfile = {
  name: 'Alex Morgan',
  email: 'alex.morgan@fintech.io',
  jobTitle: 'Senior Product Designer',
  currency: 'USD',
  dateFormat: 'MM/DD/YYYY',
  theme: 'Dark Electric Blue',
  notifications: {
    budgetAlerts: true,
    weeklyReport: true,
    goalReminders: true,
    securityAlerts: true
  }
};
