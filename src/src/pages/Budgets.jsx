import React, { useState } from 'react';
import { Plus, PiggyBank, AlertTriangle, CheckCircle, Wallet } from 'lucide-react';
import BudgetCard from '../components/budgets/BudgetCard';
import ProgressBar from '../components/common/ProgressBar';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import { formatCurrency } from '../utils/formatters';

const Budgets = ({
  budgets,
  transactions,
  onOpenAddBudget,
  onEditBudget,
  onDeleteBudget,
  currency = 'USD'
}) => {
  const [budgetToDelete, setBudgetToDelete] = useState(null);

  // Dynamically calculate category-wise spending from actual expense transactions
  const calculatedBudgets = budgets.map((b) => {
    const categorySpent = transactions
      .filter(
        (t) =>
          t.type === 'expense' &&
          t.category.toLowerCase().trim() === b.category.toLowerCase().trim()
      )
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      ...b,
      spent: categorySpent
    };
  });

  const totalBudget = calculatedBudgets.reduce((sum, b) => sum + b.total, 0);
  const totalSpent = calculatedBudgets.reduce((sum, b) => sum + b.spent, 0);
  const totalRemaining = Math.max(totalBudget - totalSpent, 0);
  const overallPercentage = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  // Alerts breakdown:
  // - >= 100%: Exceeded
  // - >= 80% and < 100%: Warning
  const overBudgetCategories = calculatedBudgets.filter((b) => b.spent >= b.total);
  const warningCategories = calculatedBudgets.filter(
    (b) => b.spent >= b.total * 0.8 && b.spent < b.total
  );

  const handlePromptDelete = (b) => {
    setBudgetToDelete(b);
  };

  const handleConfirmDelete = () => {
    if (budgetToDelete) {
      onDeleteBudget(budgetToDelete.id);
      setBudgetToDelete(null);
    }
  };

  return (
    <div className="budgets-page">
      {/* Monthly Budget Summary Card */}
      <div className="card budget-summary-card">
        <div className="summary-top">
          <div>
            <span className="summary-tag">DYNAMIC BUDGET TRACKING</span>
            <h2 className="summary-title">Monthly Category Spending Caps</h2>
            <p className="summary-desc">
              Category spending is automatically calculated from your recorded expense transactions.
            </p>
          </div>
          <button className="btn btn-primary" onClick={onOpenAddBudget}>
            <Plus size={16} />
            <span>Create New Budget</span>
          </button>
        </div>

        {/* 3 Metric Pillars */}
        <div className="summary-metrics-row">
          <div className="summary-metric">
            <span className="metric-label">Total Allocated</span>
            <span className="metric-val">{formatCurrency(totalBudget, currency)}</span>
          </div>
          <div className="summary-metric">
            <span className="metric-label">Total Spent</span>
            <span className="metric-val text-expense">{formatCurrency(totalSpent, currency)}</span>
          </div>
          <div className="summary-metric">
            <span className="metric-label">Remaining Safe Spend</span>
            <span className="metric-val text-cyan">{formatCurrency(totalRemaining, currency)}</span>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="summary-bar-wrapper">
          <div className="summary-bar-labels">
            <span>Overall Spending: {overallPercentage}%</span>
            <span>
              {totalRemaining > 0
                ? `${formatCurrency(totalRemaining, currency)} remaining`
                : 'Allocated limit reached'}
            </span>
          </div>
          <ProgressBar
            value={totalSpent}
            max={totalBudget}
            variant={overallPercentage >= 100 ? 'red' : overallPercentage >= 80 ? 'amber' : 'blue'}
            size="lg"
          />
        </div>

        {/* Alerts if any categories are exceeded or near limit */}
        {overBudgetCategories.length > 0 && (
          <div className="budget-warning-banner banner-exceeded">
            <AlertTriangle size={16} />
            <span>
              <strong>Budget Exceeded:</strong> {overBudgetCategories.map((c) => c.category).join(', ')} (100%+ spent)
            </span>
          </div>
        )}

        {warningCategories.length > 0 && (
          <div className="budget-warning-banner banner-warning">
            <AlertTriangle size={16} />
            <span>
              <strong>Approaching Limit:</strong> {warningCategories.map((c) => c.category).join(', ')} (80% - 99% spent)
            </span>
          </div>
        )}
      </div>

      {/* Category Budgets Grid */}
      <div className="budgets-section-header">
        <div>
          <h3>Category Spending Caps ({calculatedBudgets.length})</h3>
          <p>Real-time tracking computed directly from your live expense transactions</p>
        </div>
      </div>

      {calculatedBudgets.length > 0 ? (
        <div className="budget-cards-grid">
          {calculatedBudgets.map((budget) => (
            <BudgetCard
              key={budget.id}
              budget={budget}
              onEdit={onEditBudget}
              onDelete={handlePromptDelete}
              currency={currency}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={PiggyBank}
          title="No category budgets created yet"
          description="Establish monthly spending caps to stay financially disciplined and avoid overspending."
          action={
            <button className="btn btn-primary" onClick={onOpenAddBudget}>
              <Plus size={16} />
              <span>Create First Budget</span>
            </button>
          }
        />
      )}

      {/* Confirmation Dialog on Delete */}
      <ConfirmDialog
        isOpen={!!budgetToDelete}
        onClose={() => setBudgetToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Budget"
        message={`Are you sure you want to remove the monthly budget for "${budgetToDelete?.category}"?`}
        confirmText="Delete Budget"
      />

      <style>{`
        .budgets-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .budget-summary-card {
          display: flex;
          flex-direction: column;
          gap: 20px;
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.98), rgba(15, 23, 42, 0.98));
          border-left: 4px solid var(--primary-blue);
        }

        .summary-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          flex-wrap: wrap;
        }

        .summary-tag {
          font-size: 11px;
          font-weight: 700;
          color: var(--cyan-accent);
          letter-spacing: 0.6px;
        }

        .summary-title {
          font-size: 22px;
          font-weight: 800;
          color: var(--main-text);
          margin-top: 2px;
        }

        .summary-desc {
          font-size: 13px;
          color: var(--secondary-text);
          margin-top: 4px;
        }

        .summary-metrics-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          background: #0B1120;
          padding: 16px 20px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .summary-metric {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .metric-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--secondary-text);
          text-transform: uppercase;
        }

        .metric-val {
          font-size: 22px;
          font-weight: 800;
          color: var(--main-text);
        }

        .text-expense {
          color: var(--expense-red);
        }

        .text-cyan {
          color: var(--cyan-accent);
        }

        .summary-bar-wrapper {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .summary-bar-labels {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          font-weight: 600;
          color: var(--secondary-text);
        }

        .budget-warning-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          border-radius: var(--radius-md);
          font-size: 13px;
        }

        .banner-exceeded {
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #F87171;
        }

        .banner-warning {
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.35);
          color: var(--warning-amber);
        }

        .budgets-section-header h3 {
          font-size: 17px;
          font-weight: 700;
        }

        .budgets-section-header p {
          font-size: 13px;
          color: var(--secondary-text);
          margin-top: 2px;
        }

        .budget-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 18px;
        }

        @media (max-width: 768px) {
          .summary-metrics-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Budgets;
