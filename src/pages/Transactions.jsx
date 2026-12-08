import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  Plus,
  Download,
  ReceiptText
} from 'lucide-react';
import TransactionTable from '../components/transactions/TransactionTable';
import EmptyState from '../components/common/EmptyState';
import { initialCategories } from '../data/mockData';
import { formatCurrency } from '../utils/formatters';

const Transactions = ({
  transactions,
  onOpenAdd,
  onEdit,
  onDelete,
  currency = 'USD'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [sortOption, setSortOption] = useState('newest');

  // Filter & sort logic
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((tx) => {
        // Search query match
        const matchesSearch =
          tx.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tx.category.toLowerCase().includes(searchQuery.toLowerCase());

        // Category filter
        const matchesCategory =
          selectedCategory === 'All' || tx.category === selectedCategory;

        // Type filter
        const matchesType =
          selectedType === 'All' || tx.type === selectedType;

        return matchesSearch && matchesCategory && matchesType;
      })
      .sort((a, b) => {
        if (sortOption === 'newest') {
          return new Date(b.date) - new Date(a.date);
        }
        if (sortOption === 'oldest') {
          return new Date(a.date) - new Date(b.date);
        }
        if (sortOption === 'amount-high') {
          return b.amount - a.amount;
        }
        if (sortOption === 'amount-low') {
          return a.amount - b.amount;
        }
        return 0;
      });
  }, [transactions, searchQuery, selectedCategory, selectedType, sortOption]);

  const totalFilteredAmount = filteredTransactions.reduce((sum, tx) => {
    return tx.type === 'income' ? sum + tx.amount : sum - tx.amount;
  }, 0);

  return (
    <div className="transactions-page">
      {/* Top Controls Card */}
      <div className="card controls-card">
        <div className="controls-row-top">
          {/* Search Input */}
          <div className="search-bar-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search by transaction name or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Action button */}
          <button className="btn btn-primary" onClick={onOpenAdd}>
            <Plus size={16} />
            <span>Add Transaction</span>
          </button>
        </div>

        {/* Filter Controls Row */}
        <div className="controls-row-bottom">
          <div className="filter-group">
            <span className="filter-label">Category:</span>
            <select
              className="filter-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {initialCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-label">Type:</span>
            <select
              className="filter-select"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="income">Income Only</option>
              <option value="expense">Expenses Only</option>
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-label">Sort:</span>
            <select
              className="filter-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="amount-high">Highest Amount</option>
              <option value="amount-low">Lowest Amount</option>
            </select>
          </div>

          {(searchQuery || selectedCategory !== 'All' || selectedType !== 'All') && (
            <button
              className="btn btn-secondary btn-sm reset-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedType('All');
                setSortOption('newest');
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Transaction Table / List View */}
      <div className="card table-card">
        <div className="table-card-header">
          <div>
            <h3>All Transactions ({filteredTransactions.length})</h3>
            <p>Net total of displayed records: {formatCurrency(totalFilteredAmount, currency)}</p>
          </div>
        </div>

        {filteredTransactions.length > 0 ? (
          <TransactionTable
            transactions={filteredTransactions}
            onEdit={onEdit}
            onDelete={onDelete}
            currency={currency}
          />
        ) : (
          <EmptyState
            icon={ReceiptText}
            title="No transactions match your filters"
            description="Try clearing your search terms or filters to view more records."
            action={
              <button className="btn btn-primary" onClick={onOpenAdd}>
                <Plus size={16} />
                <span>Add First Transaction</span>
              </button>
            }
          />
        )}
      </div>

      <style>{`
        .transactions-page {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .controls-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 20px 24px;
        }

        .controls-row-top {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .search-bar-wrapper {
          position: relative;
          flex: 1;
        }

        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--secondary-text);
        }

        .search-input {
          width: 100%;
          padding: 11px 14px 11px 42px;
          background-color: var(--input-bg);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--main-text);
          font-size: 14px;
          outline: none;
          transition: border-color 0.18s ease;
        }

        .search-input:focus {
          border-color: var(--primary-blue);
        }

        .controls-row-bottom {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          padding-top: 14px;
          border-top: 1px solid var(--border-color);
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--secondary-text);
        }

        .filter-select {
          padding: 7px 12px;
          background: #0F172A;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--main-text);
          font-size: 13px;
          outline: none;
        }

        .filter-select:focus {
          border-color: var(--primary-blue);
        }

        .reset-btn {
          margin-left: auto;
        }

        .table-card {
          padding: 0;
          overflow: hidden;
        }

        .table-card-header {
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .table-card-header h3 {
          font-size: 16px;
          font-weight: 700;
        }

        .table-card-header p {
          font-size: 13px;
          color: var(--secondary-text);
          margin-top: 2px;
        }

        @media (max-width: 768px) {
          .controls-row-top {
            flex-direction: column;
            align-items: stretch;
          }
          .reset-btn {
            margin-left: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Transactions;
