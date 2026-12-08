import React from 'react';
import { Target, Calendar, PlusCircle, Edit2, Trash2 } from 'lucide-react';
import ProgressBar from '../common/ProgressBar';
import { formatCurrency, formatDate } from '../../utils/formatters';

const SavingsGoalCard = ({
  goal,
  onAddFunds,
  onEdit,
  onDelete,
  currency = 'USD'
}) => {
  const { title, target, current, deadline, category } = goal;
  const remaining = Math.max(target - current, 0);
  const percentage = Math.round((current / target) * 100) || 0;
  const isCompleted = current >= target;

  return (
    <div className={`card savings-card ${isCompleted ? 'goal-completed' : ''}`}>
      <div className="savings-header">
        <div className="savings-title-area">
          <div className="savings-icon-wrapper">
            <Target size={20} />
          </div>
          <div>
            <h4 className="savings-title">{title}</h4>
            <span className="savings-category">{category}</span>
          </div>
        </div>

        <div className="savings-actions">
          <button
            className="btn-icon"
            onClick={() => onEdit(goal)}
            title="Edit goal"
          >
            <Edit2 size={13} />
          </button>
          <button
            className="btn-icon"
            onClick={() => onDelete(goal.id)}
            title="Delete goal"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      <div className="savings-amounts">
        <div>
          <span className="savings-amount-label">Saved</span>
          <p className="savings-saved">{formatCurrency(current, currency)}</p>
        </div>
        <div className="text-right">
          <span className="savings-amount-label">Target</span>
          <p className="savings-target">{formatCurrency(target, currency)}</p>
        </div>
      </div>

      <div className="savings-progress-block">
        <ProgressBar
          value={current}
          max={target}
          variant={isCompleted ? 'green' : 'blue'}
          size="md"
        />
        <div className="savings-meta">
          <span className="savings-percent">{percentage}% completed</span>
          <span className="savings-remaining">
            {isCompleted ? 'Goal reached!' : `${formatCurrency(remaining, currency)} remaining`}
          </span>
        </div>
      </div>

      <div className="savings-footer">
        <div className="savings-deadline">
          <Calendar size={14} />
          <span>Target: {formatDate(deadline)}</span>
        </div>

        <button
          className="btn btn-secondary btn-sm add-funds-btn"
          onClick={() => onAddFunds(goal)}
        >
          <PlusCircle size={14} />
          <span>Add Savings</span>
        </button>
      </div>

      <style>{`
        .savings-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .goal-completed {
          border-color: rgba(34, 197, 94, 0.4) !important;
        }

        .savings-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .savings-title-area {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .savings-icon-wrapper {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: rgba(59, 130, 246, 0.12);
          color: var(--primary-blue);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .goal-completed .savings-icon-wrapper {
          background: rgba(34, 197, 94, 0.12);
          color: var(--income-green);
        }

        .savings-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--main-text);
        }

        .savings-category {
          font-size: 11px;
          color: var(--muted-text);
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .savings-actions {
          display: flex;
          gap: 6px;
        }

        .savings-amounts {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .savings-amount-label {
          font-size: 11px;
          color: var(--secondary-text);
          text-transform: uppercase;
          font-weight: 600;
        }

        .savings-saved {
          font-size: 20px;
          font-weight: 800;
          color: var(--main-text);
          margin-top: 2px;
        }

        .goal-completed .savings-saved {
          color: var(--income-green);
        }

        .savings-target {
          font-size: 15px;
          font-weight: 700;
          color: var(--secondary-text);
          margin-top: 2px;
        }

        .savings-progress-block {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .savings-meta {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
        }

        .savings-percent {
          font-weight: 600;
          color: var(--secondary-text);
        }

        .savings-remaining {
          font-weight: 600;
          color: var(--cyan-accent);
        }

        .savings-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 14px;
          border-top: 1px solid var(--border-color);
          margin-top: 4px;
          flex-wrap: wrap;
          gap: 10px;
        }

        .savings-deadline {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--muted-text);
        }

        .add-funds-btn {
          font-size: 12px;
          padding: 6px 12px;
        }

        .add-funds-btn:hover {
          color: var(--primary-blue);
          border-color: var(--primary-blue);
        }
      `}</style>
    </div>
  );
};

export default SavingsGoalCard;
