import { useState } from 'react';
import { ChevronLeft, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';

export function AuthScreen({
  initialMode = 'signin',
  brandConfig,
  onBack,
  onSuccess,
}) {
  const [mode, setMode] = useState(initialMode);
  const [fullName, setFullName] = useState('Jennifer Taylor');
  const [email, setEmail] = useState('jennifer.taylor@youvegotclass.com');
  const [password, setPassword] = useState('Etiquette2025!');
  const [showPassword, setShowPassword] = useState(false);

  const isSignUp = mode === 'signup';

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess(mode, { fullName, email });
  };

  return (
    <div className="splash-screen" style={{ justifyContent: 'flex-start' }}>
      <div className="auth-top-bar" style={{ marginBottom: 14 }}>
        <button
          type="button"
          className="header-btn"
          aria-label="Back to intro"
          onClick={onBack}
          style={{ background: 'rgba(255,255,255,0.75)' }}
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 18 }}>
        <img
          src={brandConfig?.logoUrl || '/images/ygc-logo.png'}
          alt="Company logo"
          className="auth-logo-badge"
        />
        <div className="auth-brand-name">You&apos;ve Got Class</div>
        <h1 className="splash-title" style={{ fontSize: 25 }}>
          {isSignUp ? 'Create your account' : 'Welcome back!'}
        </h1>
        <p className="splash-subtitle" style={{ marginBottom: 0 }}>
          {isSignUp
            ? 'Demo details are pre-filled for instant access.'
            : 'Sign in with the pre-filled demo credentials below.'}
        </p>
      </div>

      <div className="auth-mode-tabs">
        <button
          type="button"
          className={`auth-mode-tab ${!isSignUp ? 'active' : ''}`}
          onClick={() => setMode('signin')}
        >
          Sign In
        </button>
        <button
          type="button"
          className={`auth-mode-tab ${isSignUp ? 'active' : ''}`}
          onClick={() => setMode('signup')}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="auth-form-card">
        {isSignUp && (
          <div className="auth-input-wrap">
            <User size={16} color="#64748b" />
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full name"
              required
            />
          </div>
        )}

        <div className="auth-input-wrap">
          <Mail size={16} color="#64748b" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            required
          />
        </div>

        <div className="auth-input-wrap">
          <Lock size={16} color="#64748b" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          <button
            type="button"
            className="header-btn"
            style={{ width: 28, height: 28 }}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((s) => !s)}
          >
            {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>

        <button
          type="submit"
          className="btn splash-cta-btn"
          style={{ maxWidth: '100%', marginTop: 6 }}
        >
          {isSignUp ? 'Create Account' : 'Sign In'}
        </button>
      </form>

      <div className="splash-signin-row" style={{ textAlign: 'center', marginTop: 18 }}>
        <span>
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
        </span>
        <button
          type="button"
          className="splash-signin-link"
          onClick={() => setMode(isSignUp ? 'signin' : 'signup')}
        >
          {isSignUp ? 'Sign in!' : 'Sign up!'}
        </button>
      </div>
    </div>
  );
}
