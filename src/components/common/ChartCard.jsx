import React from 'react';

const ChartCard = ({
  title,
  subtitle,
  action,
  children,
  height = '300px'
}) => {
  return (
    <div className="card chart-card">
      <div className="chart-card-header">
        <div>
          <h3 className="chart-card-title">{title}</h3>
          {subtitle && <p className="chart-card-subtitle">{subtitle}</p>}
        </div>
        {action && <div className="chart-card-action">{action}</div>}
      </div>

      <div className="chart-card-body" style={{ height }}>
        {children}
      </div>

      <style>{`
        .chart-card {
          display: flex;
          flex-direction: column;
          width: 100%;
        }
        .chart-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          gap: 12px;
          flex-wrap: wrap;
        }
        .chart-card-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--main-text);
        }
        .chart-card-subtitle {
          font-size: 13px;
          color: var(--secondary-text);
          margin-top: 2px;
        }
        .chart-card-body {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </div>
  );
};

export default ChartCard;
