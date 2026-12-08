import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

const Toast = ({ toasts, onDismiss }) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => {
        const { id, type = 'success', message, title } = toast;

        const getIcon = () => {
          switch (type) {
            case 'success':
              return <CheckCircle2 size={18} className="toast-icon icon-success" />;
            case 'error':
              return <XCircle size={18} className="toast-icon icon-error" />;
            case 'warning':
              return <AlertTriangle size={18} className="toast-icon icon-warning" />;
            default:
              return <Info size={18} className="toast-icon icon-info" />;
          }
        };

        return (
          <div key={id} className={`toast-card toast-${type}`}>
            <div className="toast-left">
              {getIcon()}
              <div className="toast-content">
                {title && <span className="toast-title">{title}</span>}
                <p className="toast-message">{message}</p>
              </div>
            </div>
            <button
              className="toast-close-btn"
              onClick={() => onDismiss(id)}
              aria-label="Close notification"
            >
              <X size={15} />
            </button>
          </div>
        );
      })}

      <style>{`
        .toast-container {
          position: fixed;
          top: 84px;
          right: 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          z-index: 1050;
          max-width: 380px;
          width: calc(100% - 48px);
          pointer-events: none;
        }

        .toast-card {
          pointer-events: auto;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          padding: 12px 16px;
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          animation: toastSlideIn 0.25s ease-out;
          gap: 12px;
        }

        .toast-left {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .toast-icon {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .icon-success {
          color: var(--income-green);
        }
        .icon-error {
          color: var(--expense-red);
        }
        .icon-warning {
          color: var(--warning-amber);
        }
        .icon-info {
          color: var(--primary-blue);
        }

        .toast-success {
          border-left: 4px solid var(--income-green);
        }
        .toast-error {
          border-left: 4px solid var(--expense-red);
        }
        .toast-warning {
          border-left: 4px solid var(--warning-amber);
        }
        .toast-info {
          border-left: 4px solid var(--primary-blue);
        }

        .toast-content {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .toast-title {
          font-size: 13px;
          font-weight: 700;
          color: var(--main-text);
        }

        .toast-message {
          font-size: 12px;
          color: var(--secondary-text);
          line-height: 1.4;
        }

        .toast-close-btn {
          background: transparent;
          border: none;
          color: var(--muted-text);
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .toast-close-btn:hover {
          color: var(--main-text);
          background: rgba(255, 255, 255, 0.05);
        }

        @keyframes toastSlideIn {
          from {
            transform: translateX(30px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Toast;
