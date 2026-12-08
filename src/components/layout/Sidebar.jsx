import React from 'react';
import {
  LayoutDashboard,
  ReceiptText,
  PieChart,
  BarChart3,
  Target,
  Settings,
  X,
  CreditCard,
  ChevronRight,
  LogOut
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ReceiptText },
  { id: 'budgets', label: 'Budgets', icon: PieChart },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'savings', label: 'Savings Goals', icon: Target },
  { id: 'settings', label: 'Settings', icon: Settings }
];

const Sidebar = ({ activePage, setActivePage, isMobileOpen, setIsMobileOpen, userProfile, onLogout }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside className={`app-sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-brand">
          <div className="brand-logo">
            <CreditCard size={22} className="brand-icon" />
          </div>
          <div className="brand-text">
            <h2>SmartExpense</h2>
            <span className="brand-badge">PRO FINTECH</span>
          </div>
          <button
            className="mobile-close-btn"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Section */}
        <div className="sidebar-nav-container">
          <span className="nav-group-title">MAIN MENU</span>
          <nav className="sidebar-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setActivePage(item.id);
                    if (setIsMobileOpen) setIsMobileOpen(false);
                  }}
                >
                  <Icon size={19} className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                  {isActive && <ChevronRight size={15} className="active-arrow" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Profile Card */}
        <div className="sidebar-footer">
          <div className="user-mini-card">
            <div className="user-avatar">
              {userProfile?.name?.charAt(0) || 'A'}
            </div>
            <div className="user-info">
              <span className="user-name">{userProfile?.name || 'Alex Morgan'}</span>
              <span className="user-email">{userProfile?.email || 'alex@fintech.io'}</span>
            </div>
            {onLogout && (
              <button
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                style={{
                  marginLeft: 'auto',
                  background: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  padding: '6px'
                }}
              >
                <LogOut size={17} />
              </button>
            )}
          </div>
        </div>
      </aside>

      <style>{`
        .sidebar-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(5, 9, 20, 0.7);
          backdrop-filter: blur(4px);
          z-index: 998;
          display: none;
        }

        .app-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: var(--sidebar-width);
          background-color: var(--sidebar-bg);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          z-index: 999;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sidebar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 24px 20px;
          border-bottom: 1px solid var(--border-color);
        }

        .brand-logo {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--primary-blue), #1D4ED8);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.35);
        }

        .brand-text h2 {
          font-size: 17px;
          font-weight: 800;
          letter-spacing: -0.3px;
          color: var(--main-text);
        }

        .brand-badge {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.6px;
          color: var(--cyan-accent);
          background: rgba(6, 182, 212, 0.12);
          padding: 2px 6px;
          border-radius: 4px;
          display: inline-block;
          margin-top: 2px;
        }

        .mobile-close-btn {
          display: none;
          margin-left: auto;
          background: transparent;
          border: none;
          color: var(--secondary-text);
          cursor: pointer;
          padding: 6px;
          border-radius: 6px;
        }

        .sidebar-nav-container {
          flex: 1;
          padding: 24px 16px;
          overflow-y: auto;
        }

        .nav-group-title {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.8px;
          color: var(--muted-text);
          padding-left: 12px;
          margin-bottom: 12px;
          display: block;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border-radius: var(--radius-md);
          background: transparent;
          border: none;
          color: var(--secondary-text);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.18s ease;
          width: 100%;
          text-align: left;
        }

        .nav-item:hover {
          background: rgba(255, 255, 255, 0.04);
          color: var(--main-text);
        }

        .nav-item.active {
          background: var(--sidebar-active-bg);
          color: var(--primary-blue);
          border-left: 3px solid var(--primary-blue);
        }

        .nav-item.active .nav-icon {
          color: var(--primary-blue);
        }

        .active-arrow {
          margin-left: auto;
          color: var(--primary-blue);
        }

        .sidebar-footer {
          padding: 18px 16px;
          border-top: 1px solid var(--border-color);
        }

        .user-mini-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          background: #0B1120;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
        }

        .user-avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(59, 130, 246, 0.2);
          color: var(--primary-blue);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          border: 1px solid rgba(59, 130, 246, 0.35);
        }

        .user-info {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .user-name {
          font-size: 13px;
          font-weight: 700;
          color: var(--main-text);
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }

        .user-email {
          font-size: 11px;
          color: var(--muted-text);
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }

        @media (max-width: 1024px) {
          .app-sidebar {
            transform: translateX(-100%);
          }
          .app-sidebar.mobile-open {
            transform: translateX(0);
          }
          .sidebar-backdrop {
            display: block;
          }
          .mobile-close-btn {
            display: block;
          }
        }
      `}</style>
    </>
  );
};

export default Sidebar;
