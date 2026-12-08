import React, { useState } from 'react';
import {
  Menu,
  Bell,
  Search,
  Plus,
  Calendar,
  CheckCircle2
} from 'lucide-react';

const pageTitles = {
  dashboard: { title: 'Financial Dashboard', subtitle: 'Welcome back! Here is your real-time financial health overview.' },
  transactions: { title: 'Transactions Management', subtitle: 'Monitor, filter, and organize all your income and expenses.' },
  budgets: { title: 'Budgets & Spending Limits', subtitle: 'Set monthly limits across categories to stay disciplined.' },
  analytics: { title: 'Financial Analytics & Insights', subtitle: 'Deep dive into your monthly spending trends and ratios.' },
  savings: { title: 'Savings Goals', subtitle: 'Track and accomplish your target milestones for the future.' },
  settings: { title: 'Settings & Preferences', subtitle: 'Manage your profile, currency preference, and notifications.' }
};

const Header = ({
  activePage,
  onOpenAddTransaction,
  setIsMobileOpen,
  selectedMonth,
  setSelectedMonth
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const pageInfo = pageTitles[activePage] || { title: 'Dashboard', subtitle: 'Manage your finances' };

  return (
    <header className="app-header">
      <div className="header-left">
        <button
          className="btn-icon mobile-menu-toggle"
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="header-page-info">
          <h1 className="header-title">{pageInfo.title}</h1>
          <p className="header-subtitle">{pageInfo.subtitle}</p>
        </div>
      </div>

      <div className="header-right">
        {/* Month Selector */}
        {activePage === 'dashboard' && (
          <div className="month-selector-wrapper">
            <Calendar size={16} className="calendar-icon" />
            <select
              className="month-select"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              <option value="November 2026">November 2026</option>
              <option value="October 2026">October 2026</option>
              <option value="September 2026">September 2026</option>
              <option value="August 2026">August 2026</option>
            </select>
          </div>
        )}

        {/* Quick Add Button */}
        <button className="btn btn-primary quick-add-btn" onClick={onOpenAddTransaction}>
          <Plus size={16} />
          <span>Add Transaction</span>
        </button>

        {/* Notification Bell */}
        <div className="notification-dropdown-container">
          <button
            className="btn-icon notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="notification-dot" />
          </button>

          {showNotifications && (
            <div className="notification-popover">
              <div className="notification-popover-header">
                <h4>Notifications</h4>
                <span className="badge badge-blue">2 New</span>
              </div>
              <div className="notification-list">
                <div className="notification-item">
                  <CheckCircle2 size={16} className="notif-icon-success" />
                  <div>
                    <p className="notif-text">Tech Corp Salary of $5,400 deposited.</p>
                    <span className="notif-time">2 hours ago</span>
                  </div>
                </div>
                <div className="notification-item">
                  <span className="notif-dot-amber" />
                  <div>
                    <p className="notif-text">Bills budget reached 93% of limit.</p>
                    <span className="notif-time">Yesterday</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .app-header {
          height: var(--header-height);
          background-color: var(--card-bg);
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          position: sticky;
          top: 0;
          z-index: 997;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .mobile-menu-toggle {
          display: none;
        }

        .header-title {
          font-size: 19px;
          font-weight: 800;
          color: var(--main-text);
          letter-spacing: -0.3px;
        }

        .header-subtitle {
          font-size: 12px;
          color: var(--secondary-text);
          margin-top: 1px;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .month-selector-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .calendar-icon {
          position: absolute;
          left: 12px;
          color: var(--primary-blue);
          pointer-events: none;
        }

        .month-select {
          padding: 8px 14px 8px 36px;
          background: #0F172A;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--main-text);
          font-size: 13px;
          font-weight: 600;
          outline: none;
          cursor: pointer;
        }

        .month-select:focus {
          border-color: var(--primary-blue);
        }

        .notification-dropdown-container {
          position: relative;
        }

        .notification-btn {
          position: relative;
        }

        .notification-dot {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--cyan-accent);
          box-shadow: 0 0 6px var(--cyan-accent);
        }

        .notification-popover {
          position: absolute;
          right: 0;
          top: calc(100% + 10px);
          width: 300px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-popup);
          padding: 14px;
          z-index: 1000;
          animation: popoverFade 0.18s ease-out;
        }

        .notification-popover-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 10px;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 10px;
        }

        .notification-popover-header h4 {
          font-size: 14px;
          font-weight: 700;
        }

        .notification-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .notification-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 12px;
          padding: 8px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.02);
        }

        .notif-icon-success {
          color: var(--income-green);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .notif-dot-amber {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--warning-amber);
          margin-top: 5px;
          flex-shrink: 0;
        }

        .notif-text {
          color: var(--main-text);
          line-height: 1.4;
        }

        .notif-time {
          color: var(--muted-text);
          font-size: 11px;
        }

        @keyframes popoverFade {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1024px) {
          .app-header {
            padding: 0 16px;
          }
          .mobile-menu-toggle {
            display: inline-flex;
          }
          .header-subtitle {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .month-selector-wrapper {
            display: none;
          }
          .quick-add-btn span {
            display: none;
          }
          .quick-add-btn {
            padding: 8px 10px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
