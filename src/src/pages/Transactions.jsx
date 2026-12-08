import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  Plus,
  Calendar,
  X,
  ReceiptText
} from 'lucide-react';
import TransactionTable from '../components/transactions/TransactionTable';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';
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
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortOption, setSortOption] = useState('newest');

  // Delete confirmation state
  const [txToDelete, setTxToDelete] = useState(null);

  // Multi-filter and multi-sort logic
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((tx) => {
        // Search query: match title or description
        const query = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !query ||
          tx.name.toLowerCase().includes(query) ||
          (tx.description && tx.description.toLowerCase().includes(query)) ||
          tx.category.toLowerCase().includes(query);

        // Category filter
        const matchesCategory =
          selectedCategory === 'All' || tx.category === selectedCategory;

        // Type filter (income or expense)
        const matchesType =
          selectedType === 'All' || tx.type === selectedType;

        // Date range filter
        let matchesDate = true;
        if (startDate && tx.date < startDate) matchesDate = false;
        if (endDate && tx.date > endDate) matchesDate = false;

        return matchesSearch && matchesCategory && matchesType && matchesDate;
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
  }, [transactions, searchQuery, selectedCategory, selectedType, startDate, endDate, sortOption]);

  const totalFilteredAmount = filteredTransactions.reduce((sum, tx) => {
    return tx.type === 'income' ? sum + tx.amount : sum - tx.amount;
  }, 0);

  const hasActiveFilters =
    searchQuery ||
    selectedCategory !== 'All' ||
    selectedType !== 'All' ||
    startDate ||
    endDate ||
    sortOption !== 'newest';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedType('All');
    setStartDate('');
    setEndDate('');
    setSortOption('newest');
  };

  const handlePromptDelete = (tx) => {
    setTxToDelete(tx);
  };

  const handleConfirmDelete = () => {
    if (txToDelete) {
      onDelete(txToDelete.id);
      setTxToDelete(null);
    }
  };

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
              placeholder="Search by transaction title, notes, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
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

          {/* Date range filters */}
          <div className="filter-group date-range-group">
            <span className="filter-label">From:</span>
            <input
              type="date"
              className="filter-date-input"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              title="Filter from date"
            />
            <span className="filter-label">To:</span>
            <input
              type="date"
              className="filter-date-input"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              title="Filter to date"
            />
          </div>

          <div className="filter-group">
            <span className="filter-label">Sort:</span>
            <select
              className="filter-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="newest">Newest to Oldest</option>
              <option value="oldest">Oldest to Newest</option>
              <option value="amount-high">Highest Amount</option>
              <option value="amount-low">Lowest Amount</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              className="btn btn-secondary btn-sm reset-btn"
              onClick={handleClearFilters}
            >
              Clear All Filters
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
            onDelete={handlePromptDelete}
            currency={currency}
          />
        ) : (
          <EmptyState
            icon={ReceiptText}
            title="No transactions match your search criteria"
            description="Try modifying your keywords, date range, or category filter to discover records."
            action={
              hasActiveFilters ? (
                <button className="btn btn-secondary" onClick={handleClearFilters}>
                  Clear All Filters
                </button>
              ) : (
                <button className="btn btn-primary" onClick={onOpenAdd}>
                  <Plus size={16} />
                  <span>Add First Transaction</span>
                </button>
              )
            }
          />
        )}
      </div>

      {/* Confirmation Dialog on Delete */}
      <ConfirmDialog
        isOpen={!!txToDelete}
        onClose={() => setTxToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Transaction"
        message={`Are you sure you want to delete "${txToDelete?.name}" (${formatCurrency(txToDelete?.amount || 0, currency)})? This will automatically recalculate your total balance and budgets.`}
        confirmText="Delete Transaction"
      />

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
          padding: 11px 36px 11px 42px;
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

        .clear-search-btn {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          color: var(--muted-text);
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .clear-search-btn:hover {
          color: var(--main-text);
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

        .date-range-group {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .filter-date-input {
          padding: 6px 10px;
          background: #0F172A;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--main-text);
          font-size: 12px;
          outline: none;
          font-family: inherit;
        }

        .filter-date-input:focus {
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

        @media (max-width: 900px) {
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
