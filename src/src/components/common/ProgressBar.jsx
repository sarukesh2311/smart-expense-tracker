import React from 'react';

const ProgressBar = ({
  value = 0,
  max = 100,
  variant = 'auto', // 'auto' | 'blue' | 'cyan' | 'green' | 'red' | 'amber'
  size = 'md', // 'sm' | 'md' | 'lg'
  showLabel = false
}) => {
  const percentage = Math.min(Math.max(Math.round((value / max) * 100) || 0, 0), 100);

  const getBarColor = () => {
    if (variant === 'auto') {
      if (percentage >= 90) return 'var(--expense-red)';
      if (percentage >= 75) return 'var(--warning-amber)';
      if (percentage >= 40) return 'var(--primary-blue)';
      return 'var(--cyan-accent)';
    }
    switch (variant) {
      case 'blue':
        return 'var(--primary-blue)';
      case 'cyan':
        return 'var(--cyan-accent)';
      case 'green':
        return 'var(--income-green)';
      case 'red':
        return 'var(--expense-red)';
      case 'amber':
        return 'var(--warning-amber)';
      default:
        return 'var(--primary-blue)';
    }
  };

  const getHeight = () => {
    if (size === 'sm') return '6px';
    if (size === 'lg') return '12px';
    return '8px';
  };

  return (
    <div className="progress-container">
      {showLabel && (
        <div className="progress-header">
          <span className="progress-text">Progress</span>
          <span className="progress-percentage">{percentage}%</span>
        </div>
      )}
      <div className="progress-track" style={{ height: getHeight() }}>
        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`,
            backgroundColor: getBarColor()
          }}
        />
      </div>

      <style>{`
        .progress-container {
          width: 100%;
        }
        .progress-header {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          margin-bottom: 6px;
        }
        .progress-text {
          color: var(--secondary-text);
        }
        .progress-percentage {
          font-weight: 600;
          color: var(--main-text);
        }
        .progress-track {
          width: 100%;
          background-color: #0F172A;
          border-radius: 999px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .progress-fill {
          height: 100%;
          border-radius: 999px;
          transition: width 0.4s ease;
        }
      `}</style>
    </div>
  );
};

export default ProgressBar;
