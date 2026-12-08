import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import Modal from './Modal';

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed? This action cannot be undone.',
  confirmText = 'Delete',
  cancelText = 'Cancel',
  isDanger = true
}) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="440px">
      <div className="confirm-dialog-content">
        <div className="confirm-dialog-body">
          <div className={`confirm-icon-box ${isDanger ? 'icon-danger' : 'icon-info'}`}>
            <AlertTriangle size={24} />
          </div>
          <p className="confirm-message">{message}</p>
        </div>

        <div className="confirm-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            {cancelText}
          </button>
          <button
            type="button"
            className={`btn ${isDanger ? 'btn-danger' : 'btn-primary'}`}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>

      <style>{`
        .confirm-dialog-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .confirm-dialog-body {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .confirm-icon-box {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .icon-danger {
          background: rgba(239, 68, 68, 0.15);
          color: var(--expense-red);
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .icon-info {
          background: rgba(59, 130, 246, 0.15);
          color: var(--primary-blue);
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .confirm-message {
          font-size: 14px;
          color: var(--secondary-text);
          line-height: 1.5;
          margin-top: 2px;
        }

        .confirm-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          padding-top: 14px;
          border-top: 1px solid var(--border-color);
        }
      `}</style>
    </Modal>
  );
};

export default ConfirmDialog;
