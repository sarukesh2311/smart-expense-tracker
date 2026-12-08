import React, { useState, useEffect } from 'react';
import { initialCategories } from '../../data/mockData';

const TransactionForm = ({
  initialData,
  onSubmit,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    type: 'expense',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        amount: initialData.amount !== undefined ? String(initialData.amount) : '',
        type: initialData.type || 'expense',
        category: initialData.category || 'Food',
        date: initialData.date || new Date().toISOString().split('T')[0],
        description: initialData.description || ''
      });
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Transaction title is required';
    }
    if (!formData.amount || isNaN(Number(formData.amount)) || Number(formData.amount) <= 0) {
      errs.amount = 'Please enter a valid amount greater than 0';
    }
    if (!formData.date) {
      errs.date = 'Date is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...formData,
      amount: Number(formData.amount),
      description: formData.description.trim()
    });
  };

  return (
    <form onSubmit={handleSubmit} className="transaction-form">
      {/* Type Selector Tabs */}
      <div className="type-toggle-container">
        <button
          type="button"
          className={`type-btn ${formData.type === 'expense' ? 'active-expense' : ''}`}
          onClick={() => setFormData({ ...formData, type: 'expense' })}
        >
          Expense
        </button>
        <button
          type="button"
          className={`type-btn ${formData.type === 'income' ? 'active-income' : ''}`}
          onClick={() => setFormData({ ...formData, type: 'income' })}
        >
          Income
        </button>
      </div>

      {/* Transaction Name */}
      <div className="form-group">
        <label className="form-label">Transaction Title *</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g. Whole Foods Groceries, Tech Corp Salary"
          value={formData.name}
          onChange={(e) => {
            setFormData({ ...formData, name: e.target.value });
            if (errors.name) setErrors({ ...errors, name: null });
          }}
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      {/* Amount & Date in 2 columns */}
      <div className="form-row">
        <div className="form-group flex-1">
          <label className="form-label">Amount *</label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            className="form-input"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => {
              setFormData({ ...formData, amount: e.target.value });
              if (errors.amount) setErrors({ ...errors, amount: null });
            }}
          />
          {errors.amount && <span className="form-error">{errors.amount}</span>}
        </div>

        <div className="form-group flex-1">
          <label className="form-label">Date *</label>
          <input
            type="date"
            className="form-input"
            value={formData.date}
            onChange={(e) => {
              setFormData({ ...formData, date: e.target.value });
              if (errors.date) setErrors({ ...errors, date: null });
            }}
          />
          {errors.date && <span className="form-error">{errors.date}</span>}
        </div>
      </div>

      {/* Category */}
      <div className="form-group">
        <label className="form-label">Category</label>
        <select
          className="form-select"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        >
          {initialCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Optional Description / Notes */}
      <div className="form-group">
        <label className="form-label">Description / Notes (Optional)</label>
        <textarea
          rows={3}
          className="form-textarea"
          placeholder="Add any additional details or receipts reference..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      {/* Action Buttons */}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initialData ? 'Update Transaction' : 'Save Transaction'}
        </button>
      </div>

      <style>{`
        .transaction-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .type-toggle-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          background: #0F172A;
          padding: 4px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .type-btn {
          padding: 9px;
          border-radius: 6px;
          border: none;
          background: transparent;
          color: var(--secondary-text);
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.18s ease;
        }

        .type-btn.active-expense {
          background: var(--expense-red);
          color: #FFFFFF;
        }

        .type-btn.active-income {
          background: var(--income-green);
          color: #FFFFFF;
        }

        .form-row {
          display: flex;
          gap: 14px;
        }

        .flex-1 {
          flex: 1;
        }

        .form-textarea {
          resize: vertical;
          min-height: 70px;
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 8px;
          padding-top: 14px;
          border-top: 1px solid var(--border-color);
        }
      `}</style>
    </form>
  );
};

export default TransactionForm;
