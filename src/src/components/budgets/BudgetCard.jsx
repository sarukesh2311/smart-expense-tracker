import React from 'react';
import { Edit2, Trash2, AlertTriangle, CheckCircle } from 'lucide-react';
import CategoryBadge from '../common/CategoryBadge';
import ProgressBar from '../common/ProgressBar';
import { formatCurrency } from '../../utils/formatters';

const BudgetCard = ({
  budget,
  onEdit,
  onDelete,
  currency = 'USD'
}) => {
  const { category, spent = 0, total = 0, period = 'Monthly' } = budget;
  const remaining = Math.max(total - spent, 0);
  const percentage = total > 0 ? Math.round((spent / total) * 100) : 0;

  // Strict Budget alert rules:
  // - Below 80%: Normal
  // - 80% to 99%: Warning
  // - 100% or above: Budget exceeded
  const isBudgetExceeded = percentage >= 100;
  const isBudgetWarning = percentage >= 80 && percentage < 100;
  const isBudgetNormal = percentage < 80;

  return (
    <div className={`card budget-card ${isBudgetExceeded ? 'border-danger' : isBudgetWarning ? 'border-warning' : ''}`}>
      <div className="budget-card-header">
        <CategoryBadge category={category} />
        <div className="budget-card-actions">
          <button
            className="btn-icon btn-action-edit"
            onClick={() => onEdit(budget)}
            title="Edit budget"
          >
            <Edit2 size={13} />
          </button>
          <button
            className="btn-icon btn-action-delete"
            onClick={() => onDelete(budget)}
            title="Delete budget"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      <div className="budget-figures">
        <div>
          <span className="figure-label">Spent</span>
          <p className={`figure-value-spent ${isBudgetExceeded ? 'text-danger' : ''}`}>
            {formatCurrency(spent, currency)}
          </p>
        </div>
        <div className="text-right">
          <span className="figure-label">Total Limit</span>
          <p className="figure-value-total">{formatCurrency(total, currency)}</p>
        </div>
      </div>

      <div className="budget-progress-section">
        <ProgressBar
          value={spent}
          max={total}
          variant={isBudgetExceeded ? 'red' : isBudgetWarning ? 'amber' : 'blue'}
          size="md"
        />
        <div className="budget-progress-meta">
          <span className={`meta-percent ${isBudgetExceeded ? 'text-danger' : isBudgetWarning ? 'text-warning' : ''}`}>
            {percentage}% spent
          </span>
          <span className={`meta-remaining ${isBudgetExceeded ? 'text-danger' : ''}`}>
            {isBudgetExceeded
              ? `Exceeded by ${formatCurrency(spent - total, currency)}`
              : `${formatCurrency(remaining, currency)} left`}
          </span>
        </div>
      </div>

      {/* Budget Status Alert Pill */}
      {isBudgetExceeded && (
        <div className="budget-alert alert-over">
          <AlertTriangle size={14} />
          <span>Budget exceeded (100%+)!</span>
        </div>
      )}
      {isBudgetWarning && (
        <div className="budget-alert alert-near">
          <AlertTriangle size={14} />
          <span>Warning: Approaching limit (80% - 99%)</span>
        </div>
      )}
      {isBudgetNormal && (
        <div className="budget-alert alert-good">
          <CheckCircle size={14} />
          <span>Normal: On track (&lt; 80%)</span>
        </div>
      )}

      <style>{`
        .budget-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .border-danger {
          border-color: rgba(239, 68, 68, 0.45) !important;
        }

        .border-warning {
          border-color: rgba(245, 158, 11, 0.45) !important;
        }

        .budget-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .budget-card-actions {
          display: flex;
          gap: 6px;
        }

        .btn-action-edit:hover {
          color: var(--primary-blue);
          border-color: var(--primary-blue);
        }

        .btn-action-delete:hover {
          color: var(--expense-red);
          border-color: var(--expense-red);
        }

        .budget-figures {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .figure-label {
          font-size: 11px;
          color: var(--secondary-text);
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .figure-value-spent {
          font-size: 20px;
          font-weight: 800;
          color: var(--main-text);
          margin-top: 2px;
        }

        .text-danger {
          color: var(--expense-red) !important;
        }

        .text-warning {
          color: var(--warning-amber) !important;
        }

        .figure-value-total {
          font-size: 15px;
          font-weight: 700;
          color: var(--secondary-text);
          margin-top: 2px;
        }

        .budget-progress-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .budget-progress-meta {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
        }

        .meta-percent {
          font-weight: 600;
          color: var(--secondary-text);
        }

        .meta-remaining {
          font-weight: 600;
          color: var(--cyan-accent);
        }

        .budget-alert {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          font-size: 12px;
          font-weight: 600;
        }

        .alert-over {
          background: rgba(239, 68, 68, 0.12);
          color: var(--expense-red);
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .alert-near {
          background: rgba(245, 158, 11, 0.12);
          color: var(--warning-amber);
          border: 1px solid rgba(245, 158, 11, 0.3);
        }

        .alert-good {
          background: rgba(59, 130, 246, 0.08);
          color: var(--primary-blue);
          border: 1px solid rgba(59, 130, 246, 0.2);
        }
      `}</style>
    </div>
  );
};

export default BudgetCard;
