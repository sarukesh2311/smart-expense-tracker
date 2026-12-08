import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const StatCard = ({
  title,
  amount,
  subtitle,
  icon: Icon,
  trend,
  trendType = 'neutral',
  accentColor = 'blue',
  currency = 'USD'
}) => {
  const getAccentClass = () => {
    switch (accentColor) {
      case 'green':
        return 'stat-green';
      case 'red':
        return 'stat-red';
      case 'cyan':
        return 'stat-cyan';
      case 'amber':
        return 'stat-amber';
      default:
        return 'stat-blue';
    }
  };

  return (
    <div className={`card stat-card ${getAccentClass()}`}>
      <div className="stat-card-header">
        <div>
          <span className="stat-card-title">{title}</span>
          <h3 className="stat-card-value">
            {typeof amount === 'number' ? formatCurrency(amount, currency) : amount}
          </h3>
        </div>
        {Icon && (
          <div className="stat-card-icon">
            <Icon size={22} />
          </div>
        )}
      </div>

      {(trend || subtitle) && (
        <div className="stat-card-footer">
          {trend && (
            <div className={`stat-trend trend-${trendType}`}>
              {trendType === 'up' && <TrendingUp size={14} />}
              {trendType === 'down' && <TrendingDown size={14} />}
              {trendType === 'neutral' && <Minus size={14} />}
              <span>{trend}</span>
            </div>
          )}
          {subtitle && <span className="stat-subtitle">{subtitle}</span>}
        </div>
      )}

      <style>{`
        .stat-card {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 140px;
          overflow: hidden;
        }
        .stat-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
        }
        .stat-card-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--secondary-text);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .stat-card-value {
          font-size: 26px;
          font-weight: 800;
          color: var(--main-text);
          margin-top: 6px;
          letter-spacing: -0.5px;
        }
        .stat-card-icon {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .stat-card-footer {
          margin-top: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          flex-wrap: wrap;
        }
        .stat-trend {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 4px;
        }
        .trend-up {
          color: var(--income-green);
          background: rgba(34, 197, 94, 0.1);
        }
        .trend-down {
          color: var(--expense-red);
          background: rgba(239, 68, 68, 0.1);
        }
        .trend-neutral {
          color: var(--cyan-accent);
          background: rgba(6, 182, 212, 0.1);
        }
        .stat-subtitle {
          color: var(--muted-text);
        }

        /* Color accent variations */
        .stat-blue .stat-card-icon {
          background: rgba(59, 130, 246, 0.15);
          color: var(--primary-blue);
        }
        .stat-green .stat-card-icon {
          background: rgba(34, 197, 94, 0.15);
          color: var(--income-green);
        }
        .stat-green .stat-card-value {
          color: var(--income-green);
        }
        .stat-red .stat-card-icon {
          background: rgba(239, 68, 68, 0.15);
          color: var(--expense-red);
        }
        .stat-red .stat-card-value {
          color: var(--expense-red);
        }
        .stat-cyan .stat-card-icon {
          background: rgba(6, 182, 212, 0.15);
          color: var(--cyan-accent);
        }
        .stat-cyan .stat-card-value {
          color: var(--cyan-accent);
        }
        .stat-amber .stat-card-icon {
          background: rgba(245, 158, 11, 0.15);
          color: var(--warning-amber);
        }
      `}</style>
    </div>
  );
};

export default StatCard;
