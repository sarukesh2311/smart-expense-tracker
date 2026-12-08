import React, { useState } from 'react';
import { CreditCard, Lock, Mail, User, ArrowRight } from 'lucide-react';
import { loginUser, registerUser } from '../services/api';

const Auth = ({ onAuthSuccess }) => {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const res =
        mode === 'login'
          ? await loginUser(email, password)
          : await registerUser(name, email, password);
      onAuthSuccess(res.data);
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setError('');
    setIsSubmitting(true);
    try {
      const res = await loginUser('alex.morgan@fintech.io', 'Password123!');
      onAuthSuccess(res.data);
    } catch (err) {
      setError(err.message || 'Demo login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-logo">
            <CreditCard size={24} className="brand-icon" />
          </div>
          <div>
            <h2>SmartExpense</h2>
            <span className="brand-badge">PRO FINTECH</span>
          </div>
        </div>

        <h1 className="auth-title">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="auth-subtitle">
          {mode === 'login'
            ? 'Sign in to access your saved transactions, budgets, and goals.'
            : 'Start tracking your finances with persistent cloud storage.'}
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <label className="auth-field">
              <span>Full Name</span>
              <div className="auth-input-wrap">
                <User size={17} />
                <input
                  type="text"
                  placeholder="Alex Morgan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </label>
          )}

          <label className="auth-field">
            <span>Email Address</span>
            <div className="auth-input-wrap">
              <Mail size={17} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </label>

          <label className="auth-field">
            <span>Password</span>
            <div className="auth-input-wrap">
              <Lock size={17} />
              <input
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>
          </label>

          <button type="submit" className="auth-submit-btn" disabled={isSubmitting}>
            <span>{isSubmitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}</span>
            <ArrowRight size={17} />
          </button>
        </form>

        {mode === 'login' && (
          <button
            type="button"
            className="auth-demo-btn"
            onClick={handleDemoLogin}
            disabled={isSubmitting}
          >
            Sign in with Demo Account (alex.morgan@fintech.io)
          </button>
        )}

        <div className="auth-switch">
          {mode === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <button type="button" onClick={() => { setMode('register'); setError(''); }}>
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button type="button" onClick={() => { setMode('login'); setError(''); }}>
                Sign in
              </button>
            </>
          )}
        </div>
      </div>

      <style>{`
        .auth-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: radial-gradient(circle at top right, rgba(59, 130, 246, 0.16), transparent 45%), #070b14;
          color: #f8fafc;
        }
        .auth-card {
          width: 100%;
          max-width: 420px;
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 20px;
          padding: 32px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
        }
        .auth-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }
        .auth-brand h2 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
        }
        .auth-title {
          margin: 0 0 6px;
          font-size: 1.5rem;
          font-weight: 700;
        }
        .auth-subtitle {
          margin: 0 0 22px;
          font-size: 0.9rem;
          color: #94a3b8;
        }
        .auth-error {
          background: rgba(239, 68, 68, 0.14);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #fca5a5;
          padding: 10px 12px;
          border-radius: 10px;
          font-size: 0.86rem;
          margin-bottom: 16px;
        }
        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .auth-field span {
          display: block;
          font-size: 0.82rem;
          color: #cbd5e1;
          margin-bottom: 6px;
          font-weight: 500;
        }
        .auth-input-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(148, 163, 184, 0.22);
          border-radius: 10px;
          padding: 10px 12px;
          color: #94a3b8;
        }
        .auth-input-wrap input {
          background: transparent;
          border: none;
          outline: none;
          color: #f8fafc;
          width: 100%;
          font-size: 0.92rem;
        }
        .auth-submit-btn {
          margin-top: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: #fff;
          font-weight: 600;
          cursor: pointer;
          font-size: 0.94rem;
        }
        .auth-submit-btn:disabled, .auth-demo-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .auth-demo-btn {
          width: 100%;
          margin-top: 12px;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid rgba(59, 130, 246, 0.35);
          background: rgba(59, 130, 246, 0.1);
          color: #93c5fd;
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
        }
        .auth-switch {
          margin-top: 20px;
          text-align: center;
          font-size: 0.88rem;
          color: #94a3b8;
        }
        .auth-switch button {
          background: none;
          border: none;
          color: #60a5fa;
          font-weight: 600;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default Auth;
