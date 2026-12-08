import React, { useState, useEffect } from 'react';

const SavingsGoalForm = ({
  initialData,
  onSubmit,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    title: '',
    target: '',
    current: '0',
    deadline: '',
    category: 'Lifestyle'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        target: initialData.target !== undefined ? String(initialData.target) : '',
        current: initialData.current !== undefined ? String(initialData.current) : '0',
        deadline: initialData.deadline || '',
        category: initialData.category || 'Lifestyle'
      });
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) {
      errs.title = 'Goal title is required';
    }
    const targetNum = Number(formData.target);
    if (!formData.target || isNaN(targetNum) || targetNum <= 0) {
      errs.target = 'Please enter a target amount greater than 0';
    }
    const currentNum = Number(formData.current);
    if (isNaN(currentNum) || currentNum < 0) {
      errs.current = 'Saved amount cannot be negative';
    } else if (targetNum > 0 && currentNum > targetNum) {
      errs.current = 'Saved amount cannot exceed target amount';
    }
    if (!formData.deadline) {
      errs.deadline = 'Target deadline date is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...formData,
      target: Number(formData.target),
      current: Number(formData.current) || 0
    });
  };

  return (
    <form onSubmit={handleSubmit} className="savings-form">
      <div className="form-group">
        <label className="form-label">Goal Title *</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g. New Electric Bike, Emergency Fund"
          value={formData.title}
          onChange={(e) => {
            setFormData({ ...formData, title: e.target.value });
            if (errors.title) setErrors({ ...errors, title: null });
          }}
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className="form-row">
        <div className="form-group flex-1">
          <label className="form-label">Target Amount *</label>
          <input
            type="number"
            step="1"
            min="1"
            className="form-input"
            placeholder="5000"
            value={formData.target}
            onChange={(e) => {
              setFormData({ ...formData, target: e.target.value });
              if (errors.target) setErrors({ ...errors, target: null });
            }}
          />
          {errors.target && <span className="form-error">{errors.target}</span>}
        </div>

        <div className="form-group flex-1">
          <label className="form-label">Current Saved Amount</label>
          <input
            type="number"
            step="1"
            min="0"
            className="form-input"
            placeholder="0"
            value={formData.current}
            onChange={(e) => {
              setFormData({ ...formData, current: e.target.value });
              if (errors.current) setErrors({ ...errors, current: null });
            }}
          />
          {errors.current && <span className="form-error">{errors.current}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group flex-1">
          <label className="form-label">Target Deadline *</label>
          <input
            type="date"
            className="form-input"
            value={formData.deadline}
            onChange={(e) => {
              setFormData({ ...formData, deadline: e.target.value });
              if (errors.deadline) setErrors({ ...errors, deadline: null });
            }}
          />
          {errors.deadline && <span className="form-error">{errors.deadline}</span>}
        </div>

        <div className="form-group flex-1">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="Safety">Safety & Emergency</option>
            <option value="Travel">Travel & Vacation</option>
            <option value="Gadgets">Gadgets & Tech</option>
            <option value="Lifestyle">Lifestyle & Vehicle</option>
            <option value="Education">Education & Courses</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initialData ? 'Update Goal' : 'Create Goal'}
        </button>
      </div>

      <style>{`
        .savings-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .form-row {
          display: flex;
          gap: 14px;
        }

        .flex-1 {
          flex: 1;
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

export default SavingsGoalForm;
