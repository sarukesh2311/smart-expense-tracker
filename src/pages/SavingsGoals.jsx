import React, { useState } from 'react';
import { Plus, Target, CheckCircle2, DollarSign } from 'lucide-react';
import SavingsGoalCard from '../components/savings/SavingsGoalCard';
import Modal from '../components/common/Modal';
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
    if (!amt || amt <= 0) {
      setFundsError('Please enter an amount greater than 0');
      return;
    }
    onAddFundsToGoal(activeGoalForFunds.id, amt);
    setActiveGoalForFunds(null);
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

      <div className="savings-grid">
        {savingsGoals.map((goal) => (
          <SavingsGoalCard
            key={goal.id}
            goal={goal}
            onAddFunds={handleOpenAddFunds}
            onEdit={onEditGoal}
            onDelete={onDeleteGoal}
            currency={currency}
          />
        ))}
      </div>

      {/* Quick Add Funds Modal */}
      <Modal
        isOpen={!!activeGoalForFunds}
        onClose={() => setActiveGoalForFunds(null)}
        title={`Add Savings: ${activeGoalForFunds?.title}`}
        subtitle={`Current balance: ${formatCurrency(activeGoalForFunds?.current || 0, currency)}`}
      >
        <form onSubmit={handleConfirmAddFunds} className="add-funds-form">
          <div className="form-group">
            <label className="form-label">Deposit Amount</label>
            <input
              type="number"
              step="1"
              className="form-input"
              placeholder="e.g. 200"
              value={fundsAmount}
              onChange={(e) => setFundsAmount(e.target.value)}
              autoFocus
            />
            {fundsError && <span className="form-error">{fundsError}</span>}
          </div>

          <div className="quick-amount-buttons">
            {[50, 100, 250, 500].map((amt) => (
              <button
                key={amt}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setFundsAmount(String(amt))}
              >
                +{formatCurrency(amt, currency)}
              </button>
            ))}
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
