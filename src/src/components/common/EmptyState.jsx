import React from 'react';
import { Inbox } from 'lucide-react';

const EmptyState = ({
  icon: Icon = Inbox,
  title = 'No items found',
  description = 'Try adjusting your filters or adding a new record to get started.',
  action
}) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={32} />
      </div>
      <h4 className="empty-state-title">{title}</h4>
      <p className="empty-state-desc">{description}</p>
      {action && <div className="empty-state-action">{action}</div>}

      <style>{`
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 48px 24px;
          text-align: center;
          width: 100%;
        }
        .empty-state-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: rgba(59, 130, 246, 0.08);
          color: var(--primary-blue);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          border: 1px dashed rgba(59, 130, 246, 0.3);
        }
        .empty-state-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--main-text);
          margin-bottom: 6px;
        }
        .empty-state-desc {
          font-size: 13px;
          color: var(--secondary-text);
          max-width: 360px;
          line-height: 1.5;
        }
        .empty-state-action {
          margin-top: 18px;
        }
      `}</style>
    </div>
  );
};

export default EmptyState;
