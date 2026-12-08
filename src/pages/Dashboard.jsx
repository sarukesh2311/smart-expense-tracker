import React from 'react';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  PiggyBank,
  TrendingUp,
  PieChart as PieIcon,
  Clock,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import StatCard from '../components/common/StatCard';
import ChartCard from '../components/common/ChartCard';
import CategoryBadge from '../components/common/CategoryBadge';
import ProgressBar from '../components/common/ProgressBar';
import { formatCurrency, formatDate } from '../utils/formatters';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = ({
  transactions,
  budgets,
  savingsGoals,
  monthlyTrend,
  onOpenAddTransaction,
  setActivePage,
  currency = 'USD'
}) => {
  // Calculations
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  // Chart 1: Income vs Expense Trend
  const barChartData = {
    labels: monthlyTrend.map((m) => m.month),
    datasets: [
      {
        label: 'Income',
        data: monthlyTrend.map((m) => m.income),
        backgroundColor: '#22C55E',
        borderRadius: 6,
        barThickness: 16
      },
      {
        label: 'Expense',
        data: monthlyTrend.map((m) => m.expense),
        backgroundColor: '#EF4444',
        borderRadius: 6,
        barThickness: 16
      }
    ]
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#94A3B8',
          font: { family: 'Plus Jakarta Sans', size: 12, weight: '600' },
          boxWidth: 12,
          boxHeight: 12,
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: '#1E293B',
        titleColor: '#F8FAFC',
        bodyColor: '#94A3B8',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 10,
        boxPadding: 6,
        usePointStyle: true
      }
    },
    scales: {
      x: {
        grid: { display: false, drawBorder: false },
        ticks: { color: '#64748B', font: { family: 'Plus Jakarta Sans', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(51, 65, 85, 0.4)', drawBorder: false },
        ticks: { color: '#64748B', font: { family: 'Plus Jakarta Sans', size: 11 } }
      }
    }
  };

  // Chart 2: Category Breakdown
  const expenseByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const catLabels = Object.keys(expenseByCategory);
  const catValues = Object.values(expenseByCategory);
  const catPalette = ['#3B82F6', '#06B6D4', '#F59E0B', '#EF4444', '#EC4899', '#8B5CF6', '#10B981'];

  const doughnutData = {
    labels: catLabels.length ? catLabels : ['Food', 'Bills', 'Transport'],
    datasets: [
      {
        data: catValues.length ? catValues : [400, 1400, 250],
        backgroundColor: catPalette.slice(0, catLabels.length || 3),
        borderColor: '#1E293B',
        borderWidth: 2,
        hoverOffset: 6
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#94A3B8',
          font: { family: 'Plus Jakarta Sans', size: 11, weight: '500' },
          boxWidth: 10,
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: '#1E293B',
        titleColor: '#F8FAFC',
        bodyColor: '#94A3B8',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 10
      }
    },
    cutout: '72%'
  };

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="dashboard-page">
      {/* Financial Health Welcome Banner */}
      <div className="welcome-banner card">
        <div className="banner-content">
          <div className="banner-badge">
            <ShieldCheck size={14} />
            <span>Monthly Financial Health: Optimal</span>
          </div>
          <h2>Smart Financial Overview</h2>
          <p>
            You have saved <strong>{savingsRate}%</strong> of your income this month. Keep up your discipline to meet your MacBook Pro savings milestone!
          </p>
        </div>
        <div className="banner-action">
          <button className="btn btn-primary" onClick={onOpenAddTransaction}>
            Record New Expense
          </button>
        </div>
      </div>

      {/* Top 4 Stat Cards */}
      <div className="stat-grid">
        <StatCard
          title="Total Net Balance"
          amount={netBalance}
          icon={Wallet}
          trend="+14.2% vs last month"
          trendType="up"
          accentColor="blue"
          currency={currency}
        />
        <StatCard
          title="Total Income"
          amount={totalIncome}
          icon={ArrowUpRight}
          trend="+8.5% this cycle"
          trendType="up"
          accentColor="green"
          currency={currency}
        />
        <StatCard
          title="Total Expenses"
          amount={totalExpense}
          icon={ArrowDownRight}
          trend="-3.1% reduction"
          trendType="down"
          accentColor="red"
          currency={currency}
        />
        <StatCard
          title="Monthly Savings Rate"
          amount={`${savingsRate}%`}
          subtitle="Target: 40% of income"
          icon={PiggyBank}
          trend="Strong"
          trendType="neutral"
          accentColor="cyan"
          currency={currency}
        />
      </div>

      {/* Charts Section: 2 columns */}
      <div className="charts-grid">
        <ChartCard
          title="Income vs. Expense History"
          subtitle="6-Month historical cashflow trend"
          height="280px"
        >
          <Bar data={barChartData} options={barChartOptions} />
        </ChartCard>

        <ChartCard
          title="Expense by Category"
          subtitle="Monthly breakdown percentage"
          height="280px"
        >
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </ChartCard>
      </div>

      {/* Lower Section: Recent Transactions & Budget Overview */}
      <div className="dashboard-bottom-grid">
        {/* Recent Transactions List */}
        <div className="card recent-tx-card">
          <div className="section-header">
            <div>
              <h3>Recent Transactions</h3>
              <p>Latest inflows and outflows</p>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setActivePage('transactions')}
            >
              <span>View All</span>
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="recent-tx-list">
            {recentTransactions.map((tx) => {
              const isIncome = tx.type === 'income';
              return (
                <div key={tx.id} className="recent-tx-item">
                  <div className="recent-tx-left">
                    <div className={`recent-tx-icon ${isIncome ? 'icon-inc' : 'icon-exp'}`}>
                      {isIncome ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    </div>
                    <div>
                      <h4 className="recent-tx-name">{tx.name}</h4>
                      <div className="recent-tx-meta">
                        <CategoryBadge category={tx.category} size="sm" />
                        <span className="recent-tx-date">{formatDate(tx.date)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="recent-tx-right">
                    <span className={`recent-tx-amount ${isIncome ? 'text-income' : 'text-expense'}`}>
                      {isIncome ? '+' : '-'} {formatCurrency(tx.amount, currency)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Budget Progress Quick Widget */}
        <div className="card budget-quick-card">
          <div className="section-header">
            <div>
              <h3>Budget Allocation</h3>
              <p>Top category limits</p>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setActivePage('budgets')}
            >
              <span>Manage</span>
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="budget-quick-list">
            {budgets.slice(0, 4).map((b) => {
              const percent = Math.min(Math.round((b.spent / b.total) * 100), 100);
              const isAlert = percent >= 85;
              return (
                <div key={b.id} className="budget-quick-item">
                  <div className="budget-quick-header">
                    <span className="budget-cat-name">{b.category}</span>
                    <span className="budget-cat-values">
                      {formatCurrency(b.spent, currency)} / {formatCurrency(b.total, currency)}
                    </span>
                  </div>
                  <ProgressBar
                    value={b.spent}
                    max={b.total}
                    variant={isAlert ? 'amber' : 'blue'}
                    size="sm"
                  />
                </div>
              );
            })}
          </div>

          {/* Quick Savings Goal Highlight */}
          {savingsGoals.length > 0 && (
            <div className="savings-highlight-box">
              <div className="savings-highlight-header">
                <div>
                  <span className="sh-subtitle">TOP SAVINGS GOAL</span>
                  <h4 className="sh-title">{savingsGoals[0].title}</h4>
                </div>
                <span className="sh-percent">
                  {Math.round((savingsGoals[0].current / savingsGoals[0].target) * 100)}%
                </span>
              </div>
              <ProgressBar
                value={savingsGoals[0].current}
                max={savingsGoals[0].target}
                variant="cyan"
                size="sm"
              />
            </div>
          )}
        </div>
      </div>

      <style>{`
        .dashboard-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .welcome-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 28px;
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.95));
          border-left: 4px solid var(--primary-blue);
          gap: 20px;
          flex-wrap: wrap;
        }

        .banner-content {
          max-width: 650px;
        }

        .banner-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(59, 130, 246, 0.12);
          color: var(--primary-blue);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
          padding: 3px 8px;
          border-radius: 4px;
          margin-bottom: 8px;
        }

        .banner-content h2 {
          font-size: 20px;
          font-weight: 800;
          color: var(--main-text);
          letter-spacing: -0.3px;
        }

        .banner-content p {
          font-size: 13px;
          color: var(--secondary-text);
          margin-top: 4px;
          line-height: 1.5;
        }

        .banner-content strong {
          color: var(--income-green);
        }

        .stat-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .charts-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 18px;
        }

        .dashboard-bottom-grid {
          display: grid;
          grid-template-columns: 3fr 2fr;
          gap: 18px;
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .section-header h3 {
          font-size: 16px;
          font-weight: 700;
          color: var(--main-text);
        }

        .section-header p {
          font-size: 12px;
          color: var(--secondary-text);
          margin-top: 2px;
        }

        .btn-sm {
          font-size: 12px;
          padding: 6px 12px;
        }

        /* Recent Transactions list */
        .recent-tx-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .recent-tx-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          background: #0B1120;
          border: 1px solid var(--border-color);
          transition: border-color 0.15s ease;
        }

        .recent-tx-item:hover {
          border-color: rgba(59, 130, 246, 0.35);
        }

        .recent-tx-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .recent-tx-icon {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .icon-inc {
          background: rgba(34, 197, 94, 0.12);
          color: var(--income-green);
        }

        .icon-exp {
          background: rgba(239, 68, 68, 0.12);
          color: var(--expense-red);
        }

        .recent-tx-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--main-text);
        }

        .recent-tx-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 3px;
        }

        .recent-tx-date {
          font-size: 11px;
          color: var(--muted-text);
        }

        .recent-tx-amount {
          font-size: 14px;
          font-weight: 700;
        }

        .text-income {
          color: var(--income-green);
        }

        .text-expense {
          color: var(--expense-red);
        }

        /* Budget Quick List */
        .budget-quick-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .budget-quick-item {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .budget-quick-header {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
        }

        .budget-cat-name {
          font-weight: 600;
          color: var(--main-text);
        }

        .budget-cat-values {
          font-size: 12px;
          color: var(--secondary-text);
        }

        .savings-highlight-box {
          margin-top: 20px;
          padding: 14px;
          background: #0B1120;
          border-radius: var(--radius-md);
          border: 1px dashed rgba(6, 182, 212, 0.3);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .savings-highlight-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .sh-subtitle {
          font-size: 10px;
          font-weight: 700;
          color: var(--cyan-accent);
          letter-spacing: 0.6px;
        }

        .sh-title {
          font-size: 14px;
          font-weight: 700;
          color: var(--main-text);
          margin-top: 2px;
        }

        .sh-percent {
          font-weight: 700;
          font-size: 14px;
          color: var(--cyan-accent);
        }

        @media (max-width: 1200px) {
          .stat-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .charts-grid {
            grid-template-columns: 1fr;
          }
          .dashboard-bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .stat-grid {
            grid-template-columns: 1fr;
          }
          .welcome-banner {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
