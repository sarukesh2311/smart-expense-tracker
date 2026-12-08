import React, { useState } from 'react';
import {
  User,
  Shield,
  Palette,
  Bell,
  Coins,
  Check,
  CheckCircle,
  Database,
  RefreshCw
} from 'lucide-react';
import ConfirmDialog from '../components/common/ConfirmDialog';

const Settings = ({
  userProfile,
  onUpdateProfile,
  onResetData
}) => {
  const [profileForm, setProfileForm] = useState({
    name: userProfile?.name || 'Alex Morgan',
    email: userProfile?.email || 'alex.morgan@fintech.io',
    jobTitle: userProfile?.jobTitle || 'Senior Product Designer',
    currency: userProfile?.currency || 'USD'
  });

  const [notificationState, setNotificationState] = useState({
    budgetAlerts: userProfile?.notifications?.budgetAlerts ?? true,
    weeklyReport: userProfile?.notifications?.weeklyReport ?? true,
    goalReminders: userProfile?.notifications?.goalReminders ?? true,
    securityAlerts: userProfile?.notifications?.securityAlerts ?? true
  });

  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile({
      ...userProfile,
      ...profileForm,
      notifications: notificationState
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const toggleNotif = (key) => {
    const updated = {
      ...notificationState,
      [key]: !notificationState[key]
    };
    setNotificationState(updated);
    onUpdateProfile({
      ...userProfile,
      ...profileForm,
      notifications: updated
    });
  };

  const handleCurrencyChange = (newCurrency) => {
    setProfileForm((prev) => ({ ...prev, currency: newCurrency }));
    onUpdateProfile({
      ...userProfile,
      ...profileForm,
      currency: newCurrency,
      notifications: notificationState
    });
  };

  return (
    <div className="settings-page">
      {saveSuccess && (
        <div className="save-toast">
          <CheckCircle size={18} />
          <span>Profile and settings saved successfully!</span>
        </div>
      )}

      {/* Grid: Left Column (Profile & Currency), Right Column (Theme & Notifications) */}
      <div className="settings-grid">
        {/* Personal Details Card */}
        <div className="card settings-card">
          <div className="settings-card-header">
            <div className="settings-icon-pill">
              <User size={18} />
            </div>
            <div>
              <h3>Personal Profile</h3>
              <p>Manage your account identity and email</p>
            </div>
          </div>

          <form onSubmit={handleProfileSubmit} className="settings-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Professional Role</label>
              <input
                type="text"
                className="form-input"
                value={profileForm.jobTitle}
                onChange={(e) => setProfileForm({ ...profileForm, jobTitle: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Preferred Currency (Applies Globally)</label>
              <select
                className="form-select"
                value={profileForm.currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
              >
                <option value="USD">USD ($) - US Dollar</option>
                <option value="EUR">EUR (€) - Euro</option>
                <option value="GBP">GBP (£) - British Pound</option>
                <option value="INR">INR (₹) - Indian Rupee</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary save-btn">
              <Check size={16} />
              <span>Save Profile Changes</span>
            </button>
          </form>
        </div>

        {/* Theme & Design Aesthetics Card */}
        <div className="card settings-card">
          <div className="settings-card-header">
            <div className="settings-icon-pill icon-palette">
              <Palette size={18} />
            </div>
            <div>
              <h3>Design & Theme Palette</h3>
              <p>Active fintech dark color architecture</p>
            </div>
          </div>

          <div className="theme-info-box">
            <div className="active-theme-banner">
              <span className="theme-title">Active Theme: Dark Electric Blue</span>
              <span className="badge badge-blue">Active</span>
            </div>
            <p className="theme-desc">
              Tailored for high readability, modern SaaS visual balance, and zero eye fatigue.
            </p>

            {/* Swatch palette preview */}
            <div className="swatches-grid">
              <div className="swatch-item">
                <div className="swatch-color" style={{ background: '#3B82F6' }} />
                <span>Primary Blue (#3B82F6)</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-color" style={{ background: '#0B1120' }} />
                <span>Background (#0B1120)</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-color" style={{ background: '#1E293B' }} />
                <span>Card BG (#1E293B)</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-color" style={{ background: '#06B6D4' }} />
                <span>Cyan Accent (#06B6D4)</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-color" style={{ background: '#22C55E' }} />
                <span>Income Green (#22C55E)</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-color" style={{ background: '#EF4444' }} />
                <span>Expense Red (#EF4444)</span>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="notif-settings-section">
            <h4 className="sub-section-title">Notification Preferences</h4>

            <div className="notif-toggle-list">
              <div className="toggle-row">
                <div>
                  <span className="toggle-title">Budget Threshold Alerts</span>
                  <p className="toggle-desc">Notify when category spending reaches 80%</p>
                </div>
                <input
                  type="checkbox"
                  className="toggle-checkbox"
                  checked={notificationState.budgetAlerts}
                  onChange={() => toggleNotif('budgetAlerts')}
                />
              </div>

              <div className="toggle-row">
                <div>
                  <span className="toggle-title">Weekly Digest Report</span>
                  <p className="toggle-desc">Summary of weekly cashflow & savings</p>
                </div>
                <input
                  type="checkbox"
                  className="toggle-checkbox"
                  checked={notificationState.weeklyReport}
                  onChange={() => toggleNotif('weeklyReport')}
                />
              </div>

              <div className="toggle-row">
                <div>
                  <span className="toggle-title">Savings Milestone Reminders</span>
                  <p className="toggle-desc">Pings on upcoming savings goal deadlines</p>
                </div>
                <input
                  type="checkbox"
                  className="toggle-checkbox"
                  checked={notificationState.goalReminders}
                  onChange={() => toggleNotif('goalReminders')}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Account Data & Danger Zone */}
      <div className="card danger-card">
        <div className="danger-left">
          <Database size={20} className="danger-icon" />
          <div>
            <h4>Reset All Sample Data</h4>
            <p>Restore default transactions, budgets, and savings goals into localStorage.</p>
          </div>
        </div>
        <button
          className="btn btn-secondary"
          onClick={() => setShowResetConfirm(true)}
        >
          <RefreshCw size={15} />
          <span>Reset Sample Data</span>
        </button>
      </div>

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showResetConfirm}
        onClose={() => setShowResetConfirm(false)}
        onConfirm={onResetData}
        title="Reset All Application Data?"
        message="This will overwrite your stored transactions, budgets, and savings goals with the default fintech starter data. Continue?"
        confirmText="Confirm Reset"
        isDanger={false}
      />

      <style>{`
        .settings-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .save-toast {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(34, 197, 94, 0.12);
          border: 1px solid rgba(34, 197, 94, 0.3);
          color: var(--income-green);
          padding: 12px 18px;
          border-radius: var(--radius-md);
          font-size: 14px;
          font-weight: 600;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .settings-card {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .settings-card-header {
          display: flex;
          align-items: center;
          gap: 14px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border-color);
        }

        .settings-icon-pill {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: rgba(59, 130, 246, 0.12);
          color: var(--primary-blue);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .icon-palette {
          background: rgba(6, 182, 212, 0.12);
          color: var(--cyan-accent);
        }

        .settings-card-header h3 {
          font-size: 16px;
          font-weight: 700;
        }

        .settings-card-header p {
          font-size: 13px;
          color: var(--secondary-text);
          margin-top: 2px;
        }

        .settings-form {
          display: flex;
          flex-direction: column;
        }

        .save-btn {
          margin-top: 10px;
          align-self: flex-start;
        }

        .theme-info-box {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 16px;
          background: #0B1120;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .active-theme-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .theme-title {
          font-weight: 700;
          font-size: 14px;
          color: var(--main-text);
        }

        .theme-desc {
          font-size: 12px;
          color: var(--secondary-text);
          line-height: 1.4;
        }

        .swatches-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-top: 8px;
        }

        .swatch-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 10px;
          color: var(--secondary-text);
          font-weight: 600;
        }

        .swatch-color {
          width: 18px;
          height: 18px;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          flex-shrink: 0;
        }

        .notif-settings-section {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding-top: 10px;
          border-top: 1px solid var(--border-color);
        }

        .sub-section-title {
          font-size: 14px;
          font-weight: 700;
        }

        .notif-toggle-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .toggle-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 12px;
          background: #0B1120;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .toggle-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--main-text);
        }

        .toggle-desc {
          font-size: 11px;
          color: var(--muted-text);
          margin-top: 2px;
        }

        .toggle-checkbox {
          width: 18px;
          height: 18px;
          accent-color: var(--primary-blue);
          cursor: pointer;
        }

        .danger-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 24px;
          border-color: rgba(51, 65, 85, 0.8);
          flex-wrap: wrap;
          gap: 14px;
        }

        .danger-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .danger-icon {
          color: var(--primary-blue);
        }

        .danger-left h4 {
          font-size: 15px;
          font-weight: 700;
        }

        .danger-left p {
          font-size: 12px;
          color: var(--secondary-text);
          margin-top: 2px;
        }

        @media (max-width: 900px) {
          .settings-grid {
            grid-template-columns: 1fr;
          }
          .swatches-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default Settings;
