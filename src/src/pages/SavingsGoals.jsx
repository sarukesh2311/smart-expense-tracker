import React, { useState } from 'react';
import { Plus, Target, CheckCircle2, DollarSign, AlertCircle } from 'lucide-react';
import SavingsGoalCard from '../components/savings/SavingsGoalCard';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import { formatCurrency } from '../utils/formatters';

const SavingsGoals = ({
  savingsGoals,
  onOpenCreateGoal,
  onEditGoal,
  onDeleteGoal,
  onAddFundsToGoal,
  currency = 'USD'
}) => {
  const [activeGoalForFunds, setActiveGoalForFunds] = useState(null);
  const [fundsAmount, setFundsAmount] = useState('');
  const [fundsError, setFundsError] = useState('');
  const [goalToDelete, setGoalToDelete] = useState(null);

  const totalTarget = savingsGoals.reduce((sum, g) => sum + g.target, 0);
  const totalSaved = savingsGoals.reduce((sum, g) => sum + g.current, 0);
  const totalRemaining = Math.max(totalTarget - totalSaved, 0);
  const completedGoalsCount = savingsGoals.filter((g) => g.current >= g.target).length;

  const handleOpenAddFunds = (goal) => {
    setActiveGoalForFunds(goal);
    setFundsAmount('');
    setFundsError('');
  };

  const handleConfirmAddFunds = (e) => {
    e.preventDefault();
    const amt = Number(fundsAmount);

    if (!fundsAmount || isNaN(amt) || amt <= 0) {
      setFundsError('Please enter a deposit amount greater than 0');
      return;
    }

    const currentSaved = activeGoalForFunds.current || 0;
    const target = activeGoalForFunds.target || 0;
    const remaining = Math.max(target - currentSaved, 0);

    // Validation: saved amounts cannot exceed target amount
    if (amt > remaining) {
      setFundsError(
        `Amount cannot exceed remaining needed (${formatCurrency(remaining, currency)}).`
      );
      return;
    }

    onAddFundsToGoal(activeGoalForFunds.id, amt);
    setActiveGoalForFunds(null);
  };

  const handlePromptDelete = (goal) => {
    setGoalToDelete(goal);
  };

  const handleConfirmDelete = () => {
    if (goalToDelete) {
      onDeleteGoal(goalToDelete.id);
      setGoalToDelete(null);
    }
  };

  return (
    <div className="savings-goals-page">
      {/* Top Banner Summary */}
      <div className="card savings-summary-card">
        <div className="savings-summary-top">
          <div>
            <span className="savings-tag">FINANCIAL ASPIRATIONS</span>
            <h2 className="savings-hero-title">Dedicated Savings Milestones</h2>
            <p className="savings-hero-desc">
              Track progress toward major purchases, emergency funds, and vacation plans.
            </p>
          </div>
          <button className="btn btn-primary" onClick={onOpenCreateGoal}>
            <Plus size={16} />
            <span>Create New Goal</span>
          </button>
        </div>

        <div className="savings-metrics-grid">
          <div className="savings-metric-box">
            <span className="sm-label">Total Saved Target</span>
            <span className="sm-val">{formatCurrency(totalTarget, currency)}</span>
          </div>
          <div className="savings-metric-box">
            <span className="sm-label">Currently Accumulated</span>
            <span className="sm-val text-green">{formatCurrency(totalSaved, currency)}</span>
          </div>
          <div className="savings-metric-box">
            <span className="sm-label">Total Still Needed</span>
            <span className="sm-val text-cyan">{formatCurrency(totalRemaining, currency)}</span>
          </div>
          <div className="savings-metric-box">
            <span className="sm-label">Completed Goals</span>
            <span className="sm-val text-blue">
              {completedGoalsCount} of {savingsGoals.length}
            </span>
          </div>
        </div>
      </div>

      {/* Goals Cards Grid */}
      <div className="goals-section-header">
        <div>
          <h3>Active Goals ({savingsGoals.length})</h3>
          <p>Click "Add Savings" to deposit new amounts toward any goal</p>
        </div>
      </div>

      {savingsGoals.length > 0 ? (
        <div className="savings-grid">
          {savingsGoals.map((goal) => (
            <SavingsGoalCard
              key={goal.id}
              goal={goal}
              onAddFunds={handleOpenAddFunds}
              onEdit={onEditGoal}
              onDelete={handlePromptDelete}
              currency={currency}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Target}
          title="No savings milestones established yet"
          description="Create savings targets for emergency funds, vacations, or major tech purchases."
          action={
            <button className="btn btn-primary" onClick={onOpenCreateGoal}>
              <Plus size={16} />
              <span>Create First Goal</span>
            </button>
          }
        />
      )}

      {/* Quick Add Funds Modal */}
      <Modal
        isOpen={!!activeGoalForFunds}
        onClose={() => setActiveGoalForFunds(null)}
        title={`Add Savings: ${activeGoalForFunds?.title}`}
        subtitle={`Current saved: ${formatCurrency(activeGoalForFunds?.current || 0, currency)} / Target: ${formatCurrency(activeGoalForFunds?.target || 0, currency)}`}
      >
        <form onSubmit={handleConfirmAddFunds} className="add-funds-form">
          <div className="form-group">
            <div className="deposit-info-banner">
              <span>Remaining to goal:</span>
              <strong>
                {formatCurrency(
                  Math.max(
                    (activeGoalForFunds?.target || 0) - (activeGoalForFunds?.current || 0),
                    0
                  ),
                  currency
                )}
              </strong>
            </div>

            <label className="form-label">Deposit Amount *</label>
            <input
              type="number"
              step="1"
              min="1"
              max={Math.max(
                (activeGoalForFunds?.target || 0) - (activeGoalForFunds?.current || 0),
                0
              )}
              className="form-input"
              placeholder="e.g. 200"
              value={fundsAmount}
              onChange={(e) => {
                setFundsAmount(e.target.value);
                if (fundsError) setFundsError('');
              }}
              autoFocus
            />
            {fundsError && (
              <span className="form-error flex-error">
                <AlertCircle size={14} />
                <span>{fundsError}</span>
              </span>
            )}
          </div>

          <div className="quick-amount-buttons">
            {[50, 100, 250, 500].map((amt) => {
              const remaining = Math.max(
                (activeGoalForFunds?.target || 0) - (activeGoalForFunds?.current || 0),
                0
              );
              if (amt > remaining && remaining > 0) return null;
              return (
                <button
                  key={amt}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setFundsAmount(String(amt));
                    if (fundsError) setFundsError('');
                  }}
                >
                  +{formatCurrency(amt, currency)}
                </button>
              );
            })}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setActiveGoalForFunds(null)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Confirm Deposit
            </button>
          </div>
        </form>
      </Modal>

      {/* Confirmation Dialog on Delete */}
      <ConfirmDialog
        isOpen={!!goalToDelete}
        onClose={() => setGoalToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Savings Goal"
        message={`Are you sure you want to remove the goal "${goalToDelete?.title}"?`}
        confirmText="Delete Goal"
      />

      <style>{`
        .savings-goals-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .savings-summary-card {
          display: flex;
          flex-direction: column;
          gap: 20px;
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.98), rgba(15, 23, 42, 0.98));
          border-left: 4px solid var(--primary-blue);
        }

        .savings-summary-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          flex-wrap: wrap;
        }

        .savings-tag {
          font-size: 11px;
          font-weight: 700;
          color: var(--cyan-accent);
          letter-spacing: 0.6px;
        }

        .savings-hero-title {
          font-size: 22px;
          font-weight: 800;
          color: var(--main-text);
          margin-top: 2px;
        }

        .savings-hero-desc {
          font-size: 13px;
          color: var(--secondary-text);
          margin-top: 4px;
        }

        .savings-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          background: #0B1120;
          padding: 16px 20px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .savings-metric-box {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sm-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--secondary-text);
          text-transform: uppercase;
        }

        .sm-val {
          font-size: 20px;
          font-weight: 800;
          color: var(--main-text);
        }

        .text-green { color: var(--income-green); }
        .text-cyan { color: var(--cyan-accent); }
        .text-blue { color: var(--primary-blue); }

        .goals-section-header h3 {
          font-size: 17px;
          font-weight: 700;
        }

        .goals-section-header p {
          font-size: 13px;
          color: var(--secondary-text);
          margin-top: 2px;
        }

        .savings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 18px;
        }

        .add-funds-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .deposit-info-banner {
          display: flex;
          justify-content: space-between;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          background: rgba(6, 182, 212, 0.1);
          color: var(--cyan-accent);
          font-size: 13px;
          margin-bottom: 8px;
        }

        .flex-error {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 4px;
        }

        .quick-amount-buttons {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 8px;
          padding-top: 14px;
          border-top: 1px solid var(--border-color);
        }

        @media (max-width: 900px) {
          .savings-metrics-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .savings-metrics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default SavingsGoals;
