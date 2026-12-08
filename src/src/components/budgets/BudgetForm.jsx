import React, { useState, useEffect } from 'react';
import { initialCategories } from '../../data/mockData';

const BudgetForm = ({
  initialData,
  onSubmit,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    category: 'Food',
    total: '',
    period: 'Monthly'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        category: initialData.category || 'Food',
        total: initialData.total || '',
        period: initialData.period || 'Monthly'
      });
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!formData.total || Number(formData.total) <= 0) {
      errs.total = 'Please enter a monthly budget limit greater than 0';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...formData,
      total: Number(formData.total),
      spent: initialData?.spent || 0
    });
  };

  return (
    <form onSubmit={handleSubmit} className="budget-form">
      <div className="form-group">
        <label className="form-label">Category</label>
        <select
          className="form-select"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        >
          {initialCategories.slice(0, 7).map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Monthly Limit / Target Amount</label>
        <input
          type="number"
          step="1"
          className="form-input"
          placeholder="e.g. 500"
          value={formData.total}
          onChange={(e) => setFormData({ ...formData, total: e.target.value })}
        />
        {errors.total && <span className="form-error">{errors.total}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Period</label>
        <select
          className="form-select"
          value={formData.period}
          onChange={(e) => setFormData({ ...formData, period: e.target.value })}
        >
          <option value="Monthly">Monthly</option>
          <option value="Weekly">Weekly</option>
          <option value="Quarterly">Quarterly</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initialData ? 'Update Budget' : 'Create Budget'}
        </button>
      </div>

      <style>{`
        .budget-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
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

export default BudgetForm;
