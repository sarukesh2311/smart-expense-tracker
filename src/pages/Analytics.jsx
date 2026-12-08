import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  PieChart as PieIcon,
  BarChart2,
  Calendar,
  Zap,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import ChartCard from '../components/common/ChartCard';
import StatCard from '../components/common/StatCard';
import { formatCurrency } from '../utils/formatters';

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
import { Line, Bar, Doughnut } from 'react-chartjs-2';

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

const Analytics = ({
  transactions,
  monthlyTrend,
  currency = 'USD'
}) => {
  // Expense by category calculation
  const expenseByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const totalExpense = Object.values(expenseByCategory).reduce((a, b) => a + b, 0);

  // Highest spending category
  let highestCategory = 'None';
  let highestAmount = 0;
  Object.entries(expenseByCategory).forEach(([cat, amt]) => {
    if (amt > highestAmount) {
      highestAmount = amt;
      highestCategory = cat;
    }
  });

  const avgMonthlySpending = Math.round(
    monthlyTrend.reduce((sum, m) => sum + m.expense, 0) / monthlyTrend.length
  );

  const avgDailySpending = Math.round(totalExpense / 30);

  // Line Chart: Monthly Spending & Income Trend
  const lineChartData = {
    labels: monthlyTrend.map((m) => m.month),
    datasets: [
      {
        label: 'Income Trend',
        data: monthlyTrend.map((m) => m.income),
        borderColor: '#22C55E',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#22C55E',
        pointBorderColor: '#1E293B',
        pointHoverRadius: 6
      },
      {
        label: 'Expense Trend',
        data: monthlyTrend.map((m) => m.expense),
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.08)',
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#EF4444',
        pointBorderColor: '#1E293B',
        pointHoverRadius: 6
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#94A3B8',
          font: { family: 'Plus Jakarta Sans', size: 12, weight: '600' },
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
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#64748B', font: { family: 'Plus Jakarta Sans', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(51, 65, 85, 0.4)' },
        ticks: { color: '#64748B', font: { family: 'Plus Jakarta Sans', size: 11 } }
      }
    }
  };

  // Category Doughnut Data
  const catLabels = Object.keys(expenseByCategory);
  const catValues = Object.values(expenseByCategory);
  const catPalette = ['#3B82F6', '#06B6D4', '#F59E0B', '#EF4444', '#EC4899', '#8B5CF6', '#10B981'];

  const doughnutData = {
    labels: catLabels,
    datasets: [
      {
        data: catValues,
        backgroundColor: catPalette.slice(0, catLabels.length),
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
          font: { family: 'Plus Jakarta Sans', size: 11 },
          usePointStyle: true
        }
      }
    },
    cutout: '70%'
  };

  // Bar Chart: Category Amounts Comparison
  const barData = {
    labels: catLabels,
    datasets: [
      {
        label: 'Spent Amount',
        data: catValues,
        backgroundColor: '#3B82F6',
        borderRadius: 6,
        barThickness: 24
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1E293B',
        titleColor: '#F8FAFC',
        bodyColor: '#94A3B8',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 10
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#64748B', font: { family: 'Plus Jakarta Sans', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(51, 65, 85, 0.4)' },
        ticks: { color: '#64748B', font: { family: 'Plus Jakarta Sans', size: 11 } }
      }
    }
  };

  return (
    <div className="analytics-page">
      {/* 4 Stat Cards */}
      <div className="analytics-stats-grid">
        <StatCard
          title="Highest Expense Category"
          amount={highestCategory}
          subtitle={`Total: ${formatCurrency(highestAmount, currency)}`}
          icon={Zap}
          accentColor="amber"
          currency={currency}
        />
        <StatCard
          title="Average Monthly Spending"
          amount={avgMonthlySpending}
          subtitle="Calculated over 6 months"
          icon={Calendar}
          accentColor="blue"
          currency={currency}
        />
        <StatCard
          title="Average Daily Burn Rate"
          amount={avgDailySpending}
          subtitle="Estimated per diem"
          icon={TrendingDown}
          accentColor="red"
          currency={currency}
        />
        <StatCard
          title="Savings Velocity"
          amount="+52%"
          subtitle="Net cash retention rate"
          icon={TrendingUp}
          accentColor="green"
          currency={currency}
        />
      </div>

      {/* Main Trend Line Chart */}
      <ChartCard
        title="Income vs Expenses Trajectory"
        subtitle="Continuous 6-month financial performance curve"
        height="320px"
      >
        <Line data={lineChartData} options={lineChartOptions} />
      </ChartCard>

      {/* 2-column breakdown */}
      <div className="analytics-split-grid">
        <ChartCard
          title="Category Distribution Breakdown"
          subtitle="Proportional expense allocation"
          height="300px"
        >
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </ChartCard>

        <ChartCard
          title="Category Expenditure Volume"
          subtitle="Absolute spending per category"
          height="300px"
        >
          <Bar data={barData} options={barOptions} />
        </ChartCard>
      </div>

      {/* Insight Summary Box */}
      <div className="card analytics-insights-card">
        <h3>Fintech Health Insights</h3>
        <div className="insights-list">
          <div className="insight-item">
            <span className="insight-dot dot-blue" />
            <p>
              Your <strong>Bills & Housing</strong> category accounts for <strong>44%</strong> of total monthly expenses, standard for modern urban lifestyles.
            </p>
          </div>
          <div className="insight-item">
            <span className="insight-dot dot-green" />
            <p>
              Your <strong>Freelance & Investment</strong> income streams added <strong>+$1,270</strong> this month, giving you a 19% income boost.
            </p>
          </div>
          <div className="insight-item">
            <span className="insight-dot dot-cyan" />
            <p>
              At your current monthly savings pace ($3,426/mo), your <strong>Emergency Fund</strong> goal will be reached in under 3 weeks.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .analytics-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .analytics-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .analytics-split-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .analytics-insights-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .analytics-insights-card h3 {
          font-size: 16px;
          font-weight: 700;
        }

        .insights-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .insight-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px 14px;
          background: #0B1120;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          font-size: 13px;
        }

        .insight-item p {
          color: var(--main-text);
          line-height: 1.5;
        }

        .insight-item strong {
          color: var(--primary-blue);
        }

        .insight-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-top: 6px;
          flex-shrink: 0;
        }

        .dot-blue { background-color: var(--primary-blue); box-shadow: 0 0 6px var(--primary-blue); }
        .dot-green { background-color: var(--income-green); box-shadow: 0 0 6px var(--income-green); }
        .dot-cyan { background-color: var(--cyan-accent); box-shadow: 0 0 6px var(--cyan-accent); }

        @media (max-width: 1200px) {
          .analytics-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .analytics-split-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .analytics-stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Analytics;
