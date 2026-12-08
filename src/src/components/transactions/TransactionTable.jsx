import React from 'react';
import { Edit2, Trash2, ArrowUpRight, ArrowDownRight, FileText } from 'lucide-react';
import CategoryBadge from '../common/CategoryBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

const TransactionTable = ({
  transactions,
  onEdit,
  onDelete,
  currency = 'USD'
}) => {
  return (
    <div className="transaction-table-container">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Transaction</th>
            <th>Type</th>
            <th>Category</th>
            <th>Date</th>
            <th className="text-right">Amount</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => {
            const isIncome = tx.type === 'income';
            return (
              <tr key={tx.id} className="transaction-row">
                <td>
                  <div className="tx-name-wrapper">
                    <div className={`tx-type-icon ${isIncome ? 'icon-income' : 'icon-expense'}`}>
                      {isIncome ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    </div>
                    <div className="tx-details">
                      <span className="tx-name" title={tx.name}>{tx.name}</span>
                      {tx.description && (
                        <span className="tx-desc" title={tx.description}>
                          {tx.description}
                        </span>
                      )}
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`badge ${isIncome ? 'badge-income' : 'badge-expense'}`}>
                    {tx.type}
                  </span>
                </td>
                <td>
                  <CategoryBadge category={tx.category} size="sm" />
                </td>
                <td>
                  <span className="tx-date">{formatDate(tx.date)}</span>
                </td>
                <td className="text-right">
                  <span className={`tx-amount ${isIncome ? 'amount-income' : 'amount-expense'}`}>
                    {isIncome ? '+' : '-'} {formatCurrency(tx.amount, currency)}
                  </span>
                </td>
                <td className="text-center">
                  <div className="tx-actions">
                    <button
                      className="btn-icon action-btn-edit"
                      onClick={() => onEdit(tx)}
                      title="Edit transaction"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      className="btn-icon action-btn-delete"
                      onClick={() => onDelete(tx)}
                      title="Delete transaction"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <style>{`
        .transaction-table-container {
          width: 100%;
          overflow-x: auto;
        }

        .transaction-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }

        .transaction-table th {
          text-align: left;
          padding: 12px 16px;
          color: var(--secondary-text);
          font-weight: 600;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border-color);
        }

        .transaction-table td {
          padding: 14px 16px;
          border-bottom: 1px solid rgba(51, 65, 85, 0.5);
          color: var(--main-text);
        }

        .transaction-row {
          transition: background-color 0.15s ease;
        }

        .transaction-row:hover {
          background-color: rgba(255, 255, 255, 0.02);
        }

        .text-right {
          text-align: right !important;
        }

        .text-center {
          text-align: center !important;
        }

        .tx-name-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .tx-details {
          display: flex;
          flex-direction: column;
          gap: 2px;
          max-width: 260px;
        }

        .tx-type-icon {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .icon-income {
          background: rgba(34, 197, 94, 0.12);
          color: var(--income-green);
        }

        .icon-expense {
          background: rgba(239, 68, 68, 0.12);
          color: var(--expense-red);
        }

        .tx-name {
          font-weight: 600;
          color: var(--main-text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .tx-desc {
          font-size: 11px;
          color: var(--muted-text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .tx-date {
          color: var(--secondary-text);
          font-size: 13px;
        }

        .tx-amount {
          font-weight: 700;
          font-size: 15px;
        }

        .amount-income {
          color: var(--income-green);
        }

        .amount-expense {
          color: var(--expense-red);
        }

        .tx-actions {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .action-btn-edit:hover {
          color: var(--primary-blue);
          border-color: var(--primary-blue);
        }

        .action-btn-delete:hover {
          color: var(--expense-red);
          border-color: var(--expense-red);
        }
      `}</style>
    </div>
  );
};

export default TransactionTable;
